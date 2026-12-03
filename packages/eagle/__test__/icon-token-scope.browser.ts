import {
  CheckmarkAddedCircleFill24PrimaryIcon,
  DownIcon,
} from "@cloudtower/icons-react";
import { Browser, chromium, Page } from "@playwright/test";
import fs from "fs";
import path from "path";
import postcss from "postcss";
import atImport from "postcss-import";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const icons = renderToStaticMarkup(
  React.createElement(
    "div",
    { className: "icons" },
    React.createElement(CheckmarkAddedCircleFill24PrimaryIcon),
    React.createElement(DownIcon),
  ),
);
const fallback = ["rgb(6, 16, 31)", "rgba(62, 70, 82, 0.6)"];
const dark = ["rgb(211, 222, 235)", "rgb(168, 184, 205)"];
const host = ["rgb(9, 29, 49)", "rgb(19, 39, 59)"];
const other = ["rgb(61, 81, 101)", "rgb(71, 91, 111)"];
const rootDir = path.resolve(__dirname, "..");
const css: Record<string, string> = {};
let browser: Browser;
let page: Page;

// Upgrade Center !208 的现有前缀契约；这里只处理 token.css 用到的根选择器。
const scope = (input: string) => {
  const parsed = postcss.parse(input);
  parsed.walkRules((rule) => {
    rule.selectors = rule.selectors.map((selector) => {
      if (selector === ":root") return ":where(.upgradeCenterIsland)";
      if (/^:root\[data-theme="(?:light|dark)"\]$/.test(selector)) {
        return `:where(${selector}) :where(.upgradeCenterIsland)`;
      }
      return [".", "#", ":", ">"].every((symbol) => !selector.includes(symbol))
        ? selector
        : `.upgradeCenterIsland ${selector}`;
    });
  });
  return parsed.toString();
};

const fills = (selector: string) =>
  page
    .locator(`${selector} .icons svg`)
    .evaluateAll((nodes) =>
      nodes.map((svg) => getComputedStyle(svg.querySelector("path")!).fill),
    );

beforeAll(async () => {
  const entry = path.join(rootDir, "src/styles/token/index.css");
  css.source = (
    await postcss([atImport()]).process(fs.readFileSync(entry, "utf8"), {
      from: entry,
    })
  ).css;
  css.dist = fs.readFileSync(path.join(rootDir, "dist/token.css"), "utf8");
  browser = await chromium.launch();
});
beforeEach(async () => {
  page = await browser.newPage();
});
afterEach(async () => {
  await page.close();
});
afterAll(async () => {
  await browser?.close();
});

describe.each(["source", "dist"])("%s", (input) => {
  it.each(
    ["", "light", "dark"].flatMap((theme) =>
      [false, true].map((reverse) => ({ theme, reverse })),
    ),
  )(
    "$theme isolates page and body portal tokens (reverse=$reverse)",
    async ({ theme, reverse }) => {
      // 宿主和另一版本的 token 使用不同哨兵值，检测覆盖与继承泄漏。
      const hostCss = `:root {
          --icon-neutral-legacy-primary: ${host[0]};
          --icon-neutral-legacy-tertiary: ${host[1]};
        }`;
      const otherCss = `:where(.otherIsland) {
          --icon-neutral-legacy-primary: ${other[0]};
          --icon-neutral-legacy-tertiary: ${other[1]};
        }`;
      const sheets = [scope(css[input]), otherCss];
      if (reverse) sheets.reverse();
      await page.setContent(`<html${theme ? ` data-theme="${theme}"` : ""}>
          <head><style>${hostCss}</style><style>${sheets.join("\n")}</style>
          <style>.upgradeCenterIsland {
            --text-neutral-primary: ${dark[0]};
            --text-neutral-tertiary: ${dark[1]};
          }</style></head><body>
          <section id="host">${icons}</section>
          <main><section id="page" class="upgradeCenterIsland">${icons}</section>
          <section id="other" class="otherIsland">${icons}</section></main>
          <section id="portal" class="upgradeCenterIsland">${icons}</section>
          <section id="other-portal" class="otherIsland">${icons}</section>
          </body></html>`);
      expect(await fills("#host")).toEqual(host);
      expect(await fills("#other")).toEqual(other);
      expect(await fills("#other-portal")).toEqual(other);
      const expected = theme === "dark" ? dark : fallback;
      expect(await fills("#page")).toEqual(expected);
      expect(await fills("#portal")).toEqual(expected);
      expect(
        await page.locator("html").evaluate((node) => {
          const style = getComputedStyle(node);
          return ["primary", "tertiary"].map((level) =>
            style.getPropertyValue(`--icon-neutral-legacy-${level}`).trim(),
          );
        }),
      ).toEqual(host);
    },
  );

  it.each(["", "light", "dark"])(
    "preserves standalone %s root theme",
    async (theme) => {
      await page.setContent(`<html${theme ? ` data-theme="${theme}"` : ""} style="
      --text-neutral-primary: ${dark[0]};
      --text-neutral-tertiary: ${dark[1]};"><head>
      <style>${css[input]}</style></head><body><section id="standalone">${icons}</section></body></html>`);
      expect(await fills("#standalone")).toEqual(
        theme === "dark" ? dark : fallback,
      );
    },
  );

  it.each([false, true])(
    "preserves nested local themes (scoped=%s)",
    async (scoped) => {
      await page.setContent(`<html data-theme="dark"><head>
        <style>${scoped ? scope(css[input]) : css[input]}</style>
        </head><body><main class="upgradeCenterIsland">
        <section id="local" data-theme="light" style="
          --text-neutral-primary: ${dark[0]};
          --text-neutral-tertiary: ${dark[1]};">${icons}</section>
        </main></body></html>`);
      expect(await fills("#local")).toEqual(fallback);
      await page.locator("#local").evaluate((node) => {
        node.setAttribute("data-theme", "dark");
      });
      expect(await fills("#local")).toEqual(dark);
      await page.locator("#local").evaluate((node) => {
        node.setAttribute("data-theme", "light");
      });
      expect(await fills("#local")).toEqual(fallback);
    },
  );
});
