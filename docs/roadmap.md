# 后续路线

| 阶段 | 交付 | 进入条件 |
|---|---|---|
| R0 | 双项目审计、差异矩阵、架构与职责边界 | 本次完成 |
| R1 | Token、DESIGN、AGENTS、最小 Foundations Showcase | 本次基础建设；未宣称完整系统 |
| R2 | Page Shell、Header、目录、Reading/Wide、基础控件、折叠、表格、代码 | 按独立 Issue 逐项实施，先排版/控件/布局 |
| R3 | Figure/Diagram、Source、Evidence、Handout、Review、State Track、Workbench 表现层 | R2 基础稳定 |
| R4 | MBI 与 MAR 隔离样板接入 | 对应组件完成；不改正式课件 |
| R5 | 双完整参考页、独立界面审查、响应式/离线/回归、本地 Release 候选 | 基于两份 R4 隔离验证；v1.0.0 需另行授权 |
| R6 | 两个课程正式接入与迁移 | 不在本仓库本次范围 |

实施原则：一个 Issue 一个内聚组件域；先公共契约再单课图内部；创建 Issue 后不自动批量开发。状态验证覆盖初始、hover/active/focus/disabled、空/错误/长内容、320px、200% 缩放和 reduced-motion。浏览器测试是必要证据，不冒充完整 WCAG 认证。
