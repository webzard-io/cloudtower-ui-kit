const { expect, test } = require("@playwright/test");
const scenarios = require("./component-scenarios.cjs");
const { channels, contrastRatio } = require("./contrast.cjs");

// These stories use solid CSS backgrounds. Composite translucent layers over
// the browser's white canvas, from the document down to the text node.
async function measure(locator) {
  await expect(locator).toBeVisible();
  // xterm can replace spans during fit. Resolve and read in the same browser task.
  let paint;
  await expect
    .poll(async () => {
      paint = await locator.evaluateAll(([element]) => {
        if (!element?.getClientRects().length) return null;
        const layers = [];
        for (let node = element; node; node = node.parentElement) {
          layers.unshift(getComputedStyle(node).backgroundColor);
          // xterm paints the viewport behind the screen as a sibling.
          if (node.classList.contains("xterm-screen")) {
            const viewport =
              node.parentElement.querySelector(".xterm-viewport");
            layers.unshift(getComputedStyle(viewport).backgroundColor);
          }
        }
        return { fg: getComputedStyle(element).color, layers };
      });
      return paint !== null;
    })
    .toBe(true);
  const { fg, layers } = paint;
  const bg = layers.reduce(
    (backdrop, css) => {
      const [r, g, b, alpha = 1] = channels(css);
      return [r, g, b].map(
        (value, i) => value * alpha + backdrop[i] * (1 - alpha),
      );
    },
    [255, 255, 255],
  );
  const luma = bg[0] * 0.2126 + bg[1] * 0.7152 + bg[2] * 0.0722;
  const ratio = contrastRatio(fg, bg);
  return { fg, bg, luma, ratio };
}

const fixed = {
  KubeConfigModal: (root) => root.getByText(/^apiVersion: v1/),
  LogView: (root) =>
    root.locator(".xterm-rows span").filter({ hasText: /INFO/ }).first(),
  Tooltip: (root) => root.getByText("hello tooltip", { exact: true }),
  UnderlineTooltip: (root) => root,
};

const adaptive = {
  BlankState: [".title"],
  MediumDialog: ["text=中等尺寸对话框", ".ant-modal-body p"],
  ImmersiveDialog: ["text=Title", "text=Content area"],
  WizardDialog: ["text=Title", ".step-item-title", "text=Step1 area"],
  DeleteDialog: [
    "text=删除虚拟机",
    "text=确定要删除虚拟机吗？",
    "text=删除后将无法恢复",
    "button.ant-btn-dangerous span",
  ],
};

for (const name of [...Object.keys(fixed), ...Object.keys(adaptive)]) {
  const [id, scenario] = Object.entries(scenarios).find(
    ([, item]) => item.name === name,
  );
  async function openStory(page, theme) {
    await page.goto(
      `/iframe.html?id=${id}&viewMode=story&globals=locale:zh-CN;theme:${theme}`,
    );
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    if (name === "BlankState") {
      // The transparent story needs a themed host instead of Storybook's white canvas.
      await page.addStyleTag({
        content:
          "#storybook-root { background-color: var(--pagebackground-primary); }",
      });
    }
    await scenario.prepare?.(page);
    return page.locator(scenario.targets[name]).first();
  }

  if (fixed[name]) {
    for (const theme of ["light", "dark"]) {
      test(`${name} • ${theme} • ${id}`, async ({ page }) => {
        const surface = fixed[name](await openStory(page, theme));
        await expect(surface).toHaveText(/\S/);
        const metrics = await measure(surface);
        const info = `${name} ${theme} ${JSON.stringify(metrics)}`;
        expect.soft(metrics.luma, info).toBeLessThanOrEqual(90);
        expect.soft(metrics.ratio, info).toBeGreaterThanOrEqual(4.5);
      });
    }
    continue;
  }

  test(`${name} • ${id}`, async ({ page }) => {
    const { luma: lightLuma } = await measure(await openStory(page, "light"));
    const root = await openStory(page, "dark");
    const metrics = await measure(root);
    const info = `${name} dark ${JSON.stringify(metrics)}`;
    expect.soft(metrics.luma, info).toBeLessThanOrEqual(65);
    expect.soft(lightLuma - metrics.luma, info).toBeGreaterThanOrEqual(120);
    for (const selector of adaptive[name]) {
      const text = root.locator(selector).first();
      await expect(text).toHaveText(/\S/);
      const sample = await measure(text);
      const detail = `${name} dark ${selector} ${JSON.stringify(sample)}`;
      // The destructive action has its own colored fill.
      if (!selector.startsWith("button")) {
        expect.soft(sample.luma, detail).toBeLessThanOrEqual(65);
      }
      expect.soft(sample.ratio, detail).toBeGreaterThanOrEqual(4.5);
    }
  });
}
