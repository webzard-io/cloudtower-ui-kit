# PR #1433 E2E 自测资料

日期：2026-12-02（Asia/Shanghai）；被测提交：`d7b47681e77628d2965f9fd250d48a47edfbd423`。

Playwright CLI + Chrome 158（Chromium 引擎），1360 × 1000。临时页面采用 PR #1421 `31b910e58bf7304898fdec6bb26535ee9f28d9b2` 的 light.json、themes.json.dark 与 Antd 映射，使用 PR #1433 的编译脚本和原生 Antd 4.5.0 控件。Island CSS 沿用现有 SRE Island 的前缀处理契约，内容和 body 下的弹层容器均带 `.EvidenceIsland`。

该页面验证构建兼容性与交互，未启动真实 SRE Island 应用，也不作为 #1421 配色设计验收。页面外框为自测辅助布局；截图未经图像编辑。

## 操作与结果

1. 独立页面浅色：输入资源名称，Switch 关闭/开启正常；根字号及 1rem 均为 16px。
2. 切换深色：Card/Menu 背景为 `rgb(24, 34, 48)`，wave 为 `#0f6cdd`；根字号及 1rem 仍为 16px。
3. Island 深色：左侧宿主 Card/Button/Input 保持原生浅色，Island 内应用深色，根字号及 rem 不变。
4. Select 下拉层位于 body 下的 Island 容器，应用深色；选择华北区域。
5. Modal 位于 body 下的 Island 容器，应用深色并显示最新资源名称及区域；点击确认可关闭。
6. Tooltip 内容可见，位于 body 下的 Island 容器。
7. Island 切回浅色：宿主 Card/Button/Input 的背景、文字、边框与切换前完全一致；输入、区域、Switch 状态保持；资源管理菜单选中，禁用控件保持 disabled。
8. 移除 data-theme 属性：默认浅色与显式 light 一致，根字号及 1rem 仍为 16px。
9. 添加宿主 `html { font-size: 20px }`：根字号和 1rem 均为 20px；移除后均恢复 16px。

9 组记录通过；当前页面控制台 0 errors / 0 warnings。测试等待控件主题过渡完成后取样，计算样式与状态见 [results.json](results.json)。

独立 Chromium 回归命令：`yarn workspace @cloudtower/eagle test:antd-theme`。该命令还对比 html 的字号、颜色、背景、行高及真实 rem 宽度，验证默认/亮/暗主题、宿主 20px 字号、带属性/类/伪元素的根选择器和真实 Antd 的 Island 前缀契约。

## 截图

| 文件 | 场景 |
| --- | --- |
| [01-standalone-light.png](01-standalone-light.png) | 独立页面浅色，根字号与 rem 保持 16px |
| [02-standalone-dark.png](02-standalone-dark.png) | 独立页面深色，根字号与 rem 保持 16px |
| [03-island-dark-dropdown.png](03-island-dark-dropdown.png) | 深色 Island 下拉框和浅色宿主 |
| [04-island-dark-modal.png](04-island-dark-modal.png) | 深色 Island 确认弹窗 |
| [05-island-dark-tooltip.png](05-island-dark-tooltip.png) | 深色 Island Tooltip |
| [06-island-light-restored.png](06-island-light-restored.png) | 恢复浅色、状态保持及菜单选择 |
