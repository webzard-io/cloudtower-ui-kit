# PR #1433 E2E 自测资料

- 日期：2026-12-02（Asia/Shanghai）。
- 被测提交：`ddbe3da7239032b08e1edaa031a8c83e894962e2`。
- 环境：Playwright CLI + Chrome 158（Chromium 引擎），1360 × 1000。
- 主题输入：PR #1421 的 `31b910e58bf7304898fdec6bb26535ee9f28d9b2`，使用其 light.json、themes.json.dark 和 Antd 映射。
- 被测构建：PR #1433 的原始 Less 编译与 mergeScopedThemes；fixture 中的原始编译脚本与 #1433 完全相同。
- Island CSS 使用现有 SRE Island 的前缀处理契约；`.EvidenceIsland` 同时用于内容区域和挂在 body 下的弹层容器。

这是临时原生 Antd 4.5.0 页面上的构建兼容性与交互验证，未启动真实 SRE Island 应用，也不作为 #1421 配色设计验收。页面外框为自测辅助布局；截图未经图像编辑。

## 操作与结果

1. 独立页面输入资源名称，切换 Switch 关闭/开启，确认状态变化；亮色卡片背景为 `rgb(255, 255, 255)`。
2. 切换深色，确认 Card/Menu 背景为 `rgb(24, 34, 48)`，wave 变量为 `#0f6cdd`，输入内容保持。
3. 切换 Island 作用域，确认 Island 深色和宿主浅色同时显示，宿主 Card/Button/Input 的背景、文字、边框保持浅色。
4. 打开 Select，确认下拉层位于 body 下的 Island 容器且应用深色；选择华北区域。
5. 打开 Modal，确认 body 弹层应用深色且包含最新输入和所选区域；点击确认可关闭。
6. 悬停 Tooltip，确认内容可见且位于 body 下的 Island 容器。
7. Island 切回浅色，确认宿主 Card/Button/Input 三种计算样式与深色时完全一致；资源名称、所选区域和 Switch 状态保持；资源管理菜单选中，禁用按钮/输入框仍为 disabled。
8. 移除 data-theme 属性，确认默认浅色背景与显式 light 一致。

8 组记录均通过。页面当前控制台为 0 errors / 0 warnings。计算样式和状态记录见 [results.json](results.json)。

## 截图

| 文件 | 场景 |
| --- | --- |
| [01-standalone-light.png](01-standalone-light.png) | 独立页面浅色 |
| [02-standalone-dark.png](02-standalone-dark.png) | 独立页面深色 |
| [03-island-dark-dropdown.png](03-island-dark-dropdown.png) | Island 深色下拉框与浅色宿主 |
| [04-island-dark-modal.png](04-island-dark-modal.png) | Island 深色确认弹窗 |
| [05-island-dark-tooltip.png](05-island-dark-tooltip.png) | Island 深色 Tooltip |
| [06-island-light-restored.png](06-island-light-restored.png) | 切回浅色与状态保持 |
