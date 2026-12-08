# Changelog

## Unreleased

- R2：实现原生 Disclosure/Answer Disclosure、Code Block、Table 与局部滚动提示；源码和答案默认关闭，代码与五列以上表格使用有名称、可键盘聚焦的独立滚动区域。
- R2：实现 Button、Icon Button、Input、Select、Checkbox、Radio、Segmented、Status 与 Progress；统一 44px 目标、完整状态、原生键盘交互、loading 激活阻断和窄屏 16px 输入字号。

- R2：实现轻 Header、Hero、sticky/响应式原生目录、唯一当前章节、深链接和移动键盘交互；短视口取消 sticky，目录两态保持正文中心轴。
- R2：实现 Page Shell、独立原生目录与 Reading/Handout/Wide/Workbench 同轴容器；目录两态不移动正文，长表格使用有名称的局部滚动区域。
- R2：收敛 Reading/Handout、标题、段落与章节间距，增加共享 Section 和图注样式；Reading 英文行长收敛至 60–75 字符级。

## 0.1.0 — 2026-12-07

R0/R1 基础建设，未发布正式版本。

- 审计 MBI 与 MAR 最新 main 的规范、实现、Issues 和实际页面。
- 保存七档视口几何与桌面/移动截图，建立设计差异矩阵。
- 确定原生、离线、Release + Vendor + Build-time Inline 架构。
- 建立唯一 Token JSON、确定性生成和固定色/对比度校验。
- R1：完整展示颜色角色，扩展语义对比度检查，并从生成 CSS 中排除元数据变量。
- 编写初始 DESIGN、AGENTS 和最小 Foundations Showcase。
- R2–R6、正式课程接入和 v1.0.0 均未实施。
