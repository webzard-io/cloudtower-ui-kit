const { test, expect } = require("@playwright/test");

// The HTTP server can respond before Vite finishes preparing the preview.
// Wait for a real story to mount before starting the component assertions.
test("Storybook renders the preview", async ({ page }) => {
  await page.goto("/iframe.html?id=core-button--basic&viewMode=story");
  await expect(page.locator("#storybook-root .ant-btn").first()).toBeVisible({
    timeout: 90000,
  });
});
