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

  it("rejects root defaults that cannot be safely overridden by the other theme", () => {
    expect(() =>
      mergeScopedThemes({
        light: "html { --wave: red !important; }",
        dark: "html { --wave: blue; }",
      }),
    ).toThrow("matching properties and importance");
  });
});
