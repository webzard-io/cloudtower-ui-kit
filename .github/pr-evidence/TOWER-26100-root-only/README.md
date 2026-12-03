# TOWER-26100 根主题隔离验证

源码提交：3be68d496f710c3bb9c370a38575c14fcb4a6463

本轮移除局部 data-theme 选择器后重新构建 Eagle，并使用实际 dist/token.css、实际 Icons React 图标和 Upgrade Center !208 的原始转换函数（6594af5f）验证。

- 默认、浅色、暗色，分别以 A → B 与 B → A 顺序加载 CSS，共 6 组断言通过。
- A 页面和 body 下的作用域容器使用自身兼容图标 token；宿主、B 页面及 B 的容器计算值不变。
- 4 张截图重新采集，已移除局部主题控件和场景。
- 使用 npm pack --ignore-scripts 验证包内 token.css 与本轮构建结果字节一致；未发布 npm。

边界：页面为模拟 DOM，body 弹层为直接挂载的作用域容器；暗色中性色仅用于传播验证。未启动真实 Upgrade Center 或验收正式色板。
