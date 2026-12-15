# #27 阅读体验复验

离线 Chromium `file://`，默认根字号。调整前为 `v0.2.0` 标签（`9a24346`）中的原始参考页，调整后为本次构建；桌面与手机均按相同章节取样，不修改页面。截图展示默认桌面展开、手机收起的目录状态。

| 页面 | 视口 | 正文、目录与引导问题 | 机制与关键结论 | 图头、图解与图注 |
| --- | --- | --- | --- | --- |
| Infrastructure | 1366×768 | [前](screenshots/issue-27/infrastructure-1366-intro-before.png) / [后](screenshots/issue-27/infrastructure-1366-intro-after.png) | [前](screenshots/issue-27/infrastructure-1366-mechanism-before.png) / [后](screenshots/issue-27/infrastructure-1366-mechanism-after.png) | [前](screenshots/issue-27/infrastructure-1366-figure-before.png) / [后](screenshots/issue-27/infrastructure-1366-figure-after.png) |
| Infrastructure | 390×844 | [前](screenshots/issue-27/infrastructure-390-intro-before.png) / [后](screenshots/issue-27/infrastructure-390-intro-after.png) | [前](screenshots/issue-27/infrastructure-390-mechanism-before.png) / [后](screenshots/issue-27/infrastructure-390-mechanism-after.png) | [前](screenshots/issue-27/infrastructure-390-figure-before.png) / [后](screenshots/issue-27/infrastructure-390-figure-after.png) |
| Agent Runtime | 1366×768 | [前](screenshots/issue-27/agent-runtime-1366-intro-before.png) / [后](screenshots/issue-27/agent-runtime-1366-intro-after.png) | [前](screenshots/issue-27/agent-runtime-1366-mechanism-before.png) / [后](screenshots/issue-27/agent-runtime-1366-mechanism-after.png) | [前](screenshots/issue-27/agent-runtime-1366-figure-before.png) / [后](screenshots/issue-27/agent-runtime-1366-figure-after.png) |
| Agent Runtime | 390×844 | [前](screenshots/issue-27/agent-runtime-390-intro-before.png) / [后](screenshots/issue-27/agent-runtime-390-intro-after.png) | [前](screenshots/issue-27/agent-runtime-390-mechanism-before.png) / [后](screenshots/issue-27/agent-runtime-390-mechanism-after.png) | [前](screenshots/issue-27/agent-runtime-390-figure-before.png) / [后](screenshots/issue-27/agent-runtime-390-figure-after.png) |

桌面机制截图可见卡片退为细线，正文保持居中，关键结论单独标注。手机图解截图可见编号与标题同排、放大入口移至图头、图注先于折叠入口。固定色与 P0 预览的差异见 [DESIGN](../../DESIGN.md#2-色彩)。

独立复验检查了 24 张截图及两版离线页面：1200/1201px 目录左缘为 32px，与正文相隔 40px；1199px 与 390px 回到文档流。两页放大按钮热区为 44×44px，Esc 后焦点返回按钮且滚动差为 0px。按复验修正后，Infrastructure 的「检查容量」保留原有 current 色，图号过长时允许换行；另补齐图文等价说明、嵌套来源读取与 SVG 可读性断言。

布局边界（含 1199/1200/1201px）与滚动数据见[双参考页逐帧验收](v0.2.0-scroll.md)。原生 200% 浏览器缩放见 `tests/zoom.browser.mjs`；独立 200% 根字号、键盘目录和图解查看及工作台步骤见 `tests/references.browser.mjs`、`tests/toc.browser.mjs`、`tests/figure-viewer.browser.mjs`。未覆盖 Safari/Firefox、真机、实体读屏、WCAG 认证或正式课程。

已知既有失败：`fragment-encoding.browser.mjs` 离线链接锚点等待超时；用标签 `v0.2.0` 原测试与原运行时在同环境可复现。本次未改锚点运行时。
