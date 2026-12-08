# Changelog

## Unreleased

- R3：实现 Workbench 公共 DOM/CSS 与快照播放控制，覆盖初始、执行、暂停、等待、成功、失败、空数据、参数变化和复位；预测与教学模拟结果分离。
- 增加页面隐藏自动暂停、reduced-motion 步进替代、七档视口、键盘、长内容、极端参数和 200% 文本测试及截图。

- R3：实现 Guide、Objectives、Mechanism、Source Anatomy、Evidence、Comparison、Handout、Review、Answer Disclosure 与 Lesson Navigation 的共享 HTML/CSS 表现层及 Reference 组合骨架；源码和答案使用无 JS 原生折叠。
- 增加教材组件七档视口、中心轴、长内容、键盘、焦点、200% 根字号、离线和 reduced-motion 测试及截图。
- R3：定义图解节点、分组、关系线、状态机、时序与生命周期的共享视觉类；增加长短分支、长标签、空/异常和同步/异步压力示例。
- R3：实现 Figure 壳、普通/SVG/宽图、多图对照、图例与文字替代；窄屏保留图和原始文字尺寸，局部滚动支持键盘与可见焦点。
- 增加七档视口 Chromium 几何、SVG 字号、页面溢出、局部滚动、键盘和图注测试及截图。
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
