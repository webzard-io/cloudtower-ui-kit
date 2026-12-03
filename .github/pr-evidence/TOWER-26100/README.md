# TOWER-26100 组件自测证据

修复源码提交：`91ea204b`，基于 `v4110-dev` 的 `4b2afaec`。

- A：修复后实际构建并 `npm pack --ignore-scripts` 的 Eagle；包内版本沿用 `4110.0.11`，仅作为本地评审包，未发布 npm。
- B：npm 已发布的 `@cloudtower/eagle@4110.0.6`，使用其中的实际 `dist/token.css`。
- 两套 CSS 均通过 Upgrade Center !208 提交 `6594af5fe6dac46dcacfe0fd6ead46ad11862ff3` 的原始 `transformPostcssPrefixSelector` 转换，分别使用 `.upgradeCenterIsland` 和 `.otherIsland`。
- 图标来自本次工作区实际构建的 Icons React：`CheckmarkAddedCircleFill24PrimaryIcon` 与 `DownIcon`。B 使用相同图标探针来检查旧 token CSS 与宿主变量的继承是否受到 A 影响，并未加载 B 版本的 Icons React。
- Chromium，视口 1360 × 1120。宿主与 Island 容器为模拟 DOM；body 弹层为直接挂载在 body 下的作用域容器，未启动真实 Upgrade Center 或弹窗业务。暗色中性色是验证变量传播的显式 fixture，不代表正式暗色色板验收。

`browser-results.json` 保留默认、浅色、暗色与两种 CSS 加载顺序的实际计算值。各组宿主 html、宿主图标、B 页面和 B body 弹层的值保持不变；A 默认与浅色保留图标原色，暗色页面与 body 弹层均使用 A 的中性色。另验证局部主题从浅色切换到暗色。

| 截图                | 操作与可见结果                                            |
| ------------------- | --------------------------------------------------------- |
| 01-default.png      | 移除 html 的 data-theme，A 使用原色且不继承宿主兼容 token |
| 02-light.png        | 点击浅色，A 页面和 body 弹层保留原色                      |
| 03-dark.png         | 点击暗色，只有 A 页面和 body 弹层切为其暗色中性色         |
| 04-dark-reverse.png | 交换为 B → A，宿主、B、A 页面和 body 弹层的值保持一致     |
| 05-local-dark.png   | 在全局暗色下把 A 内局部浅色容器切为暗色，中性色正确更新   |

`build-evidence.json` 记录包内 CSS 的 SHA-256、上游转换函数的 SHA-256 和最终兼容 token 选择器。
`packages/eagle-TOWER-26100-91ea204b.tgz` 可用于依赖方本地集成验证，不能作为已发布修复版本使用。

待修复正式发布后，Upgrade Center 仍需更新依赖及锁文件、重新构建，并在真实 Tower 页面验收。

本地复查截图页面：在本目录启动 HTTP 服务，以 `index.html` 为入口。页面已内嵌实际 scoped CSS；`verify-browser.js` 记录对应浏览器断言和截图步骤。
