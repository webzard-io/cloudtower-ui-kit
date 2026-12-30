const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");

async function run() {
  const stylelint = (await import("stylelint")).default;
  // --ignore-scripts leaves an npm shim which exits successfully without scanning.
  const version = execFileSync("ast-grep", ["--version"], { encoding: "utf8" });
  assert.match(version, /^ast-grep \d+\.\d+\.\d+\s*$/);
  const configFile = path.resolve(__dirname, "../../stylelint.config.cjs");
  const lint = (code, extension) =>
    stylelint.lint({
      code,
      codeFilename: `src/color-fixture.${extension}`,
      configFile,
    });
  for (const value of [
    "#fff",
    "red",
    "rgba(1,2,3,.8)",
    "hsl(0 100% 50%)",
    "oklch(50% .2 20)",
    "color(display-p3 1 0 0)",
  ]) {
    const result = await lint(`.fixture { color: ${value}; }`, "scss");
    assert.ok(
      result.results[0].warnings.length > 0,
      `Missing color diagnostic: ${value}`,
    );
    assert.ok(
      result.results[0].warnings.every((item) => item.severity === "error"),
    );
    assert.ok(result.errored, `Hardcoded color must fail lint: ${value}`);
  }
  const valid = await lint(
    ".fixture { color: $text-light-primary; background: var(--fill); border-color: currentColor; }",
    "scss",
  );
  assert.equal(valid.results[0].warnings.length, 0);
  const linaria = await lint(
    "const S = css`\n// Sass\n$prefix: button;\n&.#{$prefix} { color: #123456; background: ${Color.fill}; }\n`;",
    "tsx",
  );
  assert.ok(
    linaria.results[0].warnings.some((item) => item.rule === "color-no-hex"),
  );
  const exception = await lint(
    "const S = css`\n/* stylelint-disable-next-line color-no-hex -- Test suppression for a color with an equivalent token. */\ncolor: #00122e;\nbackground: #00122e;\n`;",
    "tsx",
  );
  assert.equal(exception.results[0].warnings.length, 1);
  assert.equal(exception.results[0].warnings[0].line, 4);
  assert.ok(exception.errored, "The next declaration must still fail lint");
  const broken = await lint('const S = css`color: "unterminated`;', "tsx");
  assert.ok(broken.errored, "Syntax errors must remain errors");

  // cloudtower/no-ontint-inverting-background checks (TOWER-26819 / TOWER-26820)
  for (const bg of [
    "background-color: var(--fill-neutral-opaque-8);",
    "background: var(--text-neutral-primary);",
    "background: var(--fill-neutral-trans-8);",
  ]) {
    const badOntint = await lint(
      `const S = css\`\n  ${bg}\n  color: var(--text-neutral-ontint);\n\`;`,
      "tsx",
    );
    assert.ok(
      badOntint.results[0].warnings.some(
        (item) => item.rule === "cloudtower/no-ontint-inverting-background",
      ),
      `Expected ontint-inverting-background error for: ${bg}`,
    );
    assert.ok(badOntint.errored);
  }

  const badNested = await lint(
    "const S = css`\n  .slot {\n    background: linear-gradient(90deg, var(--fill-neutral-opaque-7) 0%, var(--fill-neutral-opaque-8) 100%);\n    .label {\n      color: var(--text-neutral-ontint);\n    }\n  }\n`;",
    "tsx",
  );
  assert.ok(
    badNested.results[0].warnings.some(
      (item) => item.rule === "cloudtower/no-ontint-inverting-background",
    ),
    "Expected nested ancestor ontint error",
  );

  const validFixedDark = await lint(
    "const S = css`\n  .logs {\n    background-color: var(--fill-neutral-tooltip);\n    color: var(--text-neutral-ontint);\n  }\n  .slot {\n    background: var(--fill-neutral-tooltip);\n    background: linear-gradient(90deg, color-mix(in srgb, var(--text-neutral-ontint) 18%, var(--fill-neutral-tooltip)) 0%, var(--fill-neutral-tooltip) 100%);\n    .label {\n      color: var(--text-neutral-ontint);\n    }\n  }\n  .card {\n    background: var(--fill-neutral-white);\n    &.active {\n      background: var(--gradient-blue-2);\n      .name { color: var(--text-neutral-ontint); }\n    }\n  }\n`;",
    "tsx",
  );
  assert.equal(validFixedDark.results[0].warnings.length, 0);

  const suppressedOntint = await lint(
    "const S = css`\n  /* stylelint-disable-next-line cloudtower/no-ontint-inverting-background -- Intentional test exception. */\n  background-color: var(--fill-neutral-opaque-8);\n  color: var(--text-neutral-ontint);\n`;",
    "tsx",
  );
  assert.equal(suppressedOntint.results[0].warnings.length, 0);

  console.log(`Color lint checks passed (${version.trim()})`);
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
