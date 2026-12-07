## 背景与问题

基于 MBI `bc403147` 与 MAR `991ffbd3` 的 R0 审计，建立跨技术课程的共享 Learning Design System。统一视觉与交互，不统一教学结构、课程 manifest、专业知识或实验模型。

- 审计与差异矩阵：`docs/audit/r0-dual-project-audit.md`
- 共享规范：`DESIGN.md`
- 架构与发布：`docs/decisions/0001-architecture-and-release.md`
- 路线：`docs/roadmap.md`

本 Issue 是总跟踪，不直接批量实施子任务。当前只交付 R0 与 R1 Foundations；R2–R6、正式课件迁移和 v1.0.0 均需按依赖逐项执行。

## 共同验收

每个子任务必须同步 DESIGN/AGENTS、实现、Showcase 与必要测试；真实浏览器覆盖受影响组件和状态。布局任务验证 2560/1920/1440/1280/768/390/320px、正文中心轴和无页面横溢；交互任务验证键盘、焦点、320px、200% 缩放、reduced-motion 与离线。自动检查不等于完整 WCAG 认证。

## 范围边界

不修改两个课程仓库的正式文件，不替换正式课件，不改变课程事实、领域模型、实验数据或发布流程，不恢复自动课程任务。R4 只用隔离预览；R6 与 v1.0.0 另行授权。
