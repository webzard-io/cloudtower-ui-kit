import postcss from "postcss";
import { calculate } from "specificity";

import { mergeScopedThemes, scopeTheme } from "../tools/scope-antd-theme";

describe("Ant Design theme CSS", () => {
  it("leaves a single light theme unchanged", () => {
    const css = "html { --wave: blue; } .ant-btn { color: red; }";
    expect(mergeScopedThemes({ light: css })).toBe(css);
  });

  it("deduplicates shared declarations and keyframes", () => {
    const animation = "@keyframes spin { to { transform: rotate(360deg); } }";
    const css = mergeScopedThemes({
      light: `.ant-btn { display: block; color: red; } ${animation}`,
      dark: `.ant-btn { display: block; color: blue; } ${animation}`,
    });
    expect(css.match(/display: block/g)).toHaveLength(1);
    expect(css.match(/@keyframes spin/g)).toHaveLength(1);
    expect(css).toContain('.ant-btn:where(:root[data-theme="dark"] *)');
    expect(css).not.toContain(
      '.ant-btn:where(:root:not([data-theme="dark"]) *)',
    );
  });

  it.each([
    ".ant-btn:hover",
    ".ant-menu > .ant-menu-item",
    ".ant-btn::before",
    ".ant-btn:after",
    '.ant-input:not([type="search"]):is(:hover, :focus)',
    "body",
    'html[dir="rtl"]',
    ":root.foo",
    "html:not(.no-theme)",
    "html::before",
  ])("keeps the original specificity of %s", (selector) => {
    const css = scopeTheme(`${selector} { color: blue; }`, "dark", [
      "light",
      "dark",
    ]);
    const rule = postcss.parse(css).first as postcss.Rule;
    expect(calculate(rule.selector)).toEqual(calculate(selector));
    expect(rule.selector).not.toMatch(/::(?:before|after):where/);
  });

  it("preserves the order of shorthand and longhand declarations", () => {
    const css = mergeScopedThemes({
      light:
        ".ant-btn { border-color: red; border: 1px solid black; color: red; }",
      dark: ".ant-btn { border-color: blue; border: 1px solid black; color: blue; }",
    });
    const declarations: string[] = [];
    postcss.parse(css).walkDecls((decl) => {
      declarations.push(`${decl.prop}:${decl.value}`);
    });
    expect(declarations).toEqual([
      "border-color:red",
      "border-color:blue",
      "border:1px solid black",
      "color:red",
      "color:blue",
    ]);
  });

  it("keeps theme-exclusive rules in cascade order", () => {
    const css = mergeScopedThemes({
      light: ".a { color: red; } .b { color: green; }",
      dark: ".a { color: blue; } .extra { color: yellow; } .b { color: green; }",
    });
    expect(css.indexOf("color: yellow")).toBeLessThan(
      css.indexOf("color: green"),
    );
  });

  it("keeps light important declarations out of the dark theme", () => {
    const css = mergeScopedThemes({
      light: ".ant-btn { color: red !important; }",
      dark: ".ant-btn { color: blue; }",
    });
    expect(css).toContain('.ant-btn:where(:root:not([data-theme="dark"]) *)');
  });

  it("merges media rules without scoping keyframe steps", () => {
    const css = mergeScopedThemes({
      light:
        "@media (min-width: 1px) { .ant-btn { display: block; color: red; } }",
      dark: "@media (min-width: 1px) { .ant-btn { display: block; color: blue; } }",
    });
    expect(css.match(/@media/g)).toHaveLength(1);
    expect(css.match(/display: block/g)).toHaveLength(1);
    expect(
      scopeTheme("@keyframes spin { to { opacity: 1; } }", "dark"),
    ).toContain("to {");
  });

  it("emits root variables using the same selectors as token.css", () => {
    const css = mergeScopedThemes({
      light: "html { --wave: red; }",
      dark: "html { --wave: blue; }",
    });
    expect(css).toContain(":root {");
    expect(css).toContain(':root[data-theme="dark"] {');
  });

  it("keeps body declarations on body and shares unchanged declarations", () => {
    const css = mergeScopedThemes({
      light: "body { font-size: 14px; color: red; }",
      dark: "body { font-size: 14px; color: blue; }",
    });
    const selectors: string[] = [];
    postcss.parse(css).walkRules((rule) => selectors.push(rule.selector));
    expect(selectors).toEqual([
      "body",
      'body:where(:root:not([data-theme="dark"]) *)',
      'body:where(:root[data-theme="dark"] *)',
    ]);
    expect(css.match(/font-size: 14px/g)).toHaveLength(1);
  });

  it("ignores declaration formatting when comparing root rules", () => {
    const css = mergeScopedThemes({
      light: "html { --wave: red; }",
      dark: "html{--wave:red}",
    });
    const rule = postcss.parse(css).first as postcss.Rule;
    expect(rule.selector).toBe("html");
    expect(css.match(/--wave/g)).toHaveLength(1);
  });

  it("keeps shared html declarations at their original specificity", () => {
    const css = mergeScopedThemes({
      light: "html { font-size: 14px; --wave: red; }",
      dark: "html { font-size: 14px; --wave: blue; }",
    });
    const rules = postcss.parse(css).nodes as postcss.Rule[];
    expect(rules[0].selector).toBe("html");
    expect(
      rules[0].nodes.map((node) => node.type === "decl" && node.prop),
    ).toEqual(["font-size"]);
    expect(css.match(/font-size: 14px/g)).toHaveLength(1);
  });

  it.each(['html[dir="rtl"]', ":root.foo", "html::before"])(
    "matches the root itself when scoping %s",
    (selector) => {
      const css = scopeTheme(`${selector} { color: blue; }`, "dark", [
        "light",
        "dark",
      ]);
      expect(css).toContain(':where(:root[data-theme="dark"])');
      expect(css).not.toContain('[data-theme="dark"] *');
    },
  );

  it.each([
    { light: "html { --light-only: red; }", dark: "" },
    {
      light: ":root { --light-only: red; } .a { color: red; }",
      dark: ".a { color: red; }",
    },
    {
      light: "@media (min-width: 1px) { html { --light-only: red; } }",
      dark: "",
    },
  ])("rejects light-only root defaults: %o", (themes) => {
    expect(() => mergeScopedThemes(themes)).toThrow("Light-only root");
  });

  it("keeps mixed html and body selectors distinct", () => {
    const css = mergeScopedThemes({
      light: "html, body { color: red; }",
      dark: "html, body { color: blue; }",
    });
    const selectors: string[][] = [];
    postcss.parse(css).walkRules((rule) => selectors.push(rule.selectors));
    expect(selectors).toEqual([
      [":root", 'body:where(:root:not([data-theme="dark"]) *)'],
      [':root[data-theme="dark"]', 'body:where(:root[data-theme="dark"] *)'],
    ]);
  });

  it("rejects root defaults that cannot be safely overridden by the other theme", () => {
    expect(() =>
      mergeScopedThemes({
        light: "html { --wave: red !important; }",
        dark: "html { --wave: blue; }",
      }),
    ).toThrow("matching properties and importance");
  });
});
