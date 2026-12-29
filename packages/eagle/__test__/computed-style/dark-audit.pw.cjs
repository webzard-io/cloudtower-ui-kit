const { test, expect } = require("@playwright/test");
const scenarios = require("./component-scenarios.cjs");
const { writeFileSync } = require("node:fs");
const baseline = require("./dark-audit-baseline.json");
const {
  collectPaints,
  findings,
  regressions,
  signature,
} = require("./dark-audit.cjs");

test.describe.configure({ mode: "parallel" });
for (const [id, { prepare, viewport, targets, empty }] of Object.entries(
  scenarios,
)) {
  test(id, async ({ page }, testInfo) => {
    if (viewport) await page.setViewportSize(viewport);
    await page.clock.setFixedTime(new Date("2026-01-15T04:00:00Z"));
    await page.goto(
      `/iframe.html?id=${encodeURIComponent(id)}&viewMode=story&globals=locale:zh-CN;theme:dark`,
    );
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.addStyleTag({
      content:
        "html body.sb-show-main {transition:none!important;background-color:var(--pagebackground-primary) !important;}",
    });
    await expect(page.locator("#storybook-root > *").first()).toBeVisible();
    await prepare?.(page);
    await page.addStyleTag({
      content:
        "*,*::before,*::after{animation:none!important;transition:none!important}",
    });
    await Promise.all(
      Object.entries(targets).map(([name, selector]) =>
        expect(
          page.locator(selector).and(page.locator(":visible")).first(),
          name,
        ).toBeVisible({ timeout: 5000 }),
      ),
    );
    for (const selector of Object.values(empty ?? {}))
      await expect(page.locator(selector)).toBeEmpty();
    await page.evaluate(() => document.fonts.ready);
    const paints = await page.evaluate(collectPaints);
    const issues = findings(paints);
    const added = regressions(issues, baseline[id]);
    const report = {
      id,
      targets: Object.keys(targets),
      empty: Object.keys(empty ?? {}),
      texts: paints.filter((p) => p.text && p.bg).length,
      surfaces: paints.filter((p) => p.surface && p.bg).length,
      unresolved: paints.filter((p) => !p.bg),
      issues,
      added,
    };
    writeFileSync(
      testInfo.outputPath("dark-audit.json"),
      JSON.stringify(report, null, 2),
    );
    expect(added, id + " has new dark theme findings").toEqual([]);
  });
}

test("detects low contrast and white portal surfaces through transparent layers", async ({
  page,
}) => {
  await page.setContent(`
    <body style="background:black;color:white">
      <div id="storybook-root">
        <span>Readable</span>
        <span style="color:rgba(255,255,255,.2)">Muted</span>
        <span hidden style="color:black">Hidden</span>
      </div>
      <div style="background:white;width:140px;height:40px">
        <span>Portal</span>
      </div>
    <div class="ant-tooltip-inner">Floating text</div>
    </body>
  `);
  const issues = findings(await page.evaluate(collectPaints));
  const known = { [signature(issues[0])]: 1 };
  expect(regressions([issues[0], ...issues], known)).toEqual(issues);
  expect(issues.map(({ label, kind, text }) => [label, kind, text])).toEqual([
    ["story", "contrast", "Muted"],
    ["portal", "white", ""],
    ["portal", "contrast", "Portal"],
    ["portal", "transparent", "Floating text"],
  ]);
});
