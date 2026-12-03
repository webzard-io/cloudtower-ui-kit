import { defineConfig } from "vitest/config";

export default defineConfig({
  root: __dirname,
  test: {
    globals: true,
    environment: "node",
    include: [
      "__test__/antd-theme-build.browser.ts",
      "__test__/icon-token-scope.browser.ts",
    ],
    testTimeout: 30000,
  },
});
