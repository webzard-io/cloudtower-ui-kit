# PR #1450 自测截图

验证源码：`b5c6449285124891148e628d91166cb14c572d95`，Eagle `4110.0.14`。

- `screenshots/light.png`：浅色，Tower 前缀；area 固定 648×88、100px 高度和 small 最大宽度。
- `screenshots/dark.png`：暗色，同一组组件参数，gray 背景正确切换为 rgba(166,188,218,0.06)。
- `screenshots/local-light.png`：暗色宿主内，浅色 ConfigProvider 与局部浅色 token 边界；另含 white 和无背景的回归对照。
- `screenshots/prefixes.png`：原始 CSS、Tower prefixer、SRE Island prefixer 对照。

截图由实际构建组件的 React SSR DOM，以及 style.css 中对应组件、按钮、字体和 reset 规则与 token.css 生成。Inter 字体从构建产物嵌入；截图上的 PASS 来自浏览器 getComputedStyle / getBoundingClientRect 比对。验证页布局会取消页面级 min-width，以便容纳 iframe；组件规则未手写替换。

Tower prefixer 基线：`6ac7296da087c0114e33cccca4fa4082f1d40458`。`background-checks.json` 记录 style.css / components.css 在三种加载方式下的 24 条背景色断言。

这是组件验证页，不是已部署 Tower / Island 业务页截图。真实业务页及设计验收仍需另行完成。
