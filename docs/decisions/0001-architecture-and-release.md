# ADR 0001：共享教材表现层的架构与发布

状态：Accepted（R0 基线，未发布 v1.0.0）

## 背景

两个课程已有独立教学契约、课程数据、领域模型与构建器。MBI 已能构建内嵌独立 HTML，MAR 使用本地多文件资源。共享目标是视觉和通用交互，不是统一课程结构或运行时。

## 决策

1. 独立仓库，以原生 HTML、CSS Custom Properties、原生 JS、SVG 和 Node.js 脚本实现；课件零网络运行依赖，不引入前端框架。
2. `tokens/tokens.json` 是唯一 Token 来源。构建生成 CSS 与独立 Showcase；组件只引用语义变量。`DESIGN.md` 解释角色，不复制第二份色值表。
3. 共享层分为 foundations、layout/components、learning、diagrams、workbench；只随真实实现增加目录。R1 仅 foundations 与 Showcase。
4. 专业 SVG、课程 manifest、教学章节、知识 ID、实验状态机、真实证据和各项目构建器留在课程仓库。
5. 采用 **GitHub Release + Vendor + Build-time Inline**。Release 包含固定版本 tokens、CSS、JS、组件说明、SHA-256 清单与构建证明。课程仓库 vendor 固定版本并记录来源、版本和摘要，在各自构建时内嵌。
6. 不使用运行时 CDN、git main 浮动依赖、共享在线服务或自动更新。历史 HTML 不随后续 Release 改变；各项目独立升级、回滚和发布。
7. 规范优先级：用户明确约束 → 共享 DESIGN → 有记录的项目扩展 → 单课必要展示配置。单课不得覆盖全局基础 UI。

## 后果

- 课程可离线使用，升级可审计，构建器保持独立。
- Vendor 会产生有意的副本，但由发布包和完整性清单限定，不是第二份手工维护的 Token 来源。
- R4 只在隔离预览验证；正式迁移属于 R6，不由本仓库自动执行。
- 共享工作台只拥有 DOM 表现、通用控制与可访问性；不定义“适用于所有课程”的领域执行接口。
