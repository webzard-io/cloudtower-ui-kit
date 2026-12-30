import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";
import postcss from "postcss";
import { gzipSync } from "zlib";

import { compileAntd4Raw } from "../tools/antd-theme";
import { mergeScopedThemes } from "../tools/scope-antd-theme";

// 沿用 Island 的前缀契约，包括对裸 :root 的特殊处理。
const scopeIslandCss = (css: string) => {
  const prefixed = postcss.parse(css);
  prefixed.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name))
      return;
    rule.selectors = rule.selectors.map((selector) => {
      const root =
        /^(:root(?:\[data-theme=["'](?:light|dark)["']\])?)(.*)$/s.exec(
          selector,
        );
      if (root) {
        if (root[2]) return `:where(${root[1]}) .island${root[2]}`;
        return root[1] === ":root"
          ? ":where(.island)"
          : `:where(${root[1]}) :where(.island)`;
      }
      return [".", "#", ":", ">"].every(
        (symbol) => !selector.includes(symbol),
      )
        ? selector
        : `.island ${selector}`;
    });
  });
  return prefixed.toString();
};

it("preserves real Antd styles and matches Island-prefixed dark rules", async () => {
  const lightTokens = JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, "../src/styles/token/light.json"),
      "utf8",
    ),
  );
  const darkTokens = {
    ...lightTokens,
    "fill-outstanding-base": "#4d9aff",
    "link-outstandingnormal": "#80bcff",
    "pagebackground-primary": "#101722",
    "fill-neutral-white": "#182230",
  };
  const light = await compileAntd4Raw(lightTokens, "light");
  const dark = await compileAntd4Raw(darkTokens, "dark");
  const merged = mergeScopedThemes({ light, dark });
  expect(gzipSync(merged).length).toBeLessThan(
    gzipSync(light + dark).length * 0.8,
  );

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const markup =
      '<div class="rem-probe" style="width:1rem"></div><div class="island"><button class="ant-btn ant-btn-primary">Button</button><ul class="ant-menu"><li class="ant-menu-item">Menu</li></ul><input class="ant-input" placeholder="Placeholder"><div class="ant-select ant-select-single"><div class="ant-select-selector">Select</div></div></div>';
    const read = async (css: string, theme?: string, hostCss = "") => {
      await page.setContent(
        `<html${theme ? ` data-theme="${theme}"` : ""}><head><style>${hostCss}</style><style>${css}</style></head><body>${markup}</body></html>`,
      );
      return page.evaluate(() => {
        const result: Record<string, string[]> = {};
        for (const selector of [
          "html",
          "body",
          ".rem-probe",
          ".ant-btn",
          ".ant-menu",
          ".ant-input",
          ".ant-select-selector",
        ]) {
          const style = getComputedStyle(document.querySelector(selector)!);
          result[selector] = [
            style.color,
            style.backgroundColor,
            style.borderColor,
            style.lineHeight,
            style.boxShadow,
            style.fontSize,
            style.fontFamily,
            style.margin,
            style.width,
          ];
        }
        result.wave = [
          getComputedStyle(document.querySelector(".island")!)
            .getPropertyValue("--antd-wave-shadow-color")
            .trim(),
        ];
        return result;
      });
    };
    expect(await read(merged)).toEqual(await read(light));
    expect(await read(merged, "light")).toEqual(await read(light, "light"));
    expect(await read(merged, "dark")).toEqual(await read(dark, "dark"));
    for (const theme of ["light", "dark"]) {
      expect(await read(merged, theme, "html { font-size: 20px; }")).toEqual(
        await read(
          theme === "dark" ? dark : light,
          theme,
          "html { font-size: 20px; }",
        ),
      );
    }

    const expected = await read(merged, "dark");
    const scoped = await read(scopeIslandCss(merged), "dark");
    for (const selector of [
      "html",
      ".ant-btn",
      ".ant-menu",
      ".ant-input",
      ".ant-select-selector",
      "wave",
    ]) {
      expect(scoped[selector]).toEqual(expected[selector]);
    }
    expect(scoped[".rem-probe"][8]).toBe(expected[".rem-probe"][8]);
  } finally {
    await browser.close();
  }
}, 30000);

it("matches conditional root selectors without changing their specificity", async () => {
  const light =
    'html[dir="rtl"] { --direction-color: red; } :root.foo { --class-color: green; } html::before { content: "light"; }';
  const dark =
    'html[dir="rtl"] { --direction-color: blue; } :root.foo { --class-color: yellow; } html::before { content: "dark"; }';
  const merged = mergeScopedThemes({ light, dark });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const read = async (css: string, theme: string) => {
      await page.setContent(
        `<html dir="rtl" class="foo" data-theme="${theme}"><head><style>${css}</style></head><body></body></html>`,
      );
      return page.evaluate(() => {
        const root = document.documentElement;
        const style = getComputedStyle(root);
        return [
          style.getPropertyValue("--direction-color"),
          style.getPropertyValue("--class-color"),
          getComputedStyle(root, "::before").content,
        ];
      });
    };
    expect(await read(merged, "light")).toEqual(await read(light, "light"));
    expect(await read(merged, "dark")).toEqual(await read(dark, "dark"));
  } finally {
    await browser.close();
  }
});

it.each(["components", "style"])(
  "%s.css uses Message tokens from the page and body popup scope",
  async (bundle) => {
    const dist = path.resolve(__dirname, "../dist");
    const css = scopeIslandCss(
      fs.readFileSync(path.join(dist, `${bundle}.css`), "utf8") +
        fs.readFileSync(path.join(dist, "token.css"), "utf8"),
    );
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage();
      const message =
        '<div class="ant-message"><div class="ant-message-notice-content">Message</div></div>';
      await page.setContent(`<html><head><style>
        .ant-message-notice-content { background: white; color: #00122e; }
        </style><style>${css}</style></head><body>
        <section id="host">${message}</section>
        <main class="island" id="page">${message}</main>
        <section class="island" id="popup">${message}</section>
        </body></html>`);
      const read = (id: string) =>
        page.locator(`#${id} .ant-message-notice-content`).evaluate((node) => {
          const style = getComputedStyle(node);
          return [style.backgroundColor, style.color];
        });
      const host = await read("host");
      for (const theme of ["", "light", "dark", "light"]) {
        await page.evaluate((theme) => {
          if (theme) document.documentElement.dataset.theme = theme;
          else delete document.documentElement.dataset.theme;
        }, theme);
        for (const id of ["page", "popup"]) {
          const tokens = await page.locator(`#${id}`).evaluate((node) => {
            const style = getComputedStyle(node);
            const probe = document.createElement("span");
            probe.style.backgroundColor = style.getPropertyValue(
              "--fill-neutral-white",
            );
            probe.style.color = style.getPropertyValue(
              "--text-neutral-primary",
            );
            node.append(probe);
            const actual = getComputedStyle(probe);
            const colors = [actual.backgroundColor, actual.color];
            probe.remove();
            return colors;
          });
          expect(await read(id)).toEqual(tokens);
        }
        expect(await read("host")).toEqual(host);
      }
      await page.locator("#popup").evaluate((node) => {
        node.style.setProperty("--fill-neutral-white", "#123456");
        node.style.setProperty("--text-neutral-primary", "#fedcba");
      });
      expect(await read("popup")).toEqual([
        "rgb(18, 52, 86)",
        "rgb(254, 220, 186)",
      ]);
      expect(await read("host")).toEqual(host);
    } finally {
      await browser.close();
    }
  },
);
