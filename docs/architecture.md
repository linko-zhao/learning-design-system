# 架构

当前交付 R1 Foundations、R2 Page Shell/Layout、Basic Controls 与内容组件：

```text
tokens/tokens.json          唯一 Token 来源
styles/tokens.css           生成产物，不手改
styles/foundations.css      基础排版、提示与全局可访问性
styles/layout.template.css Page Shell 与容器源（构建时 Token 占位）
styles/layout.css           生成的共享布局 CSS，不手改
styles/controls.template.css 基础控件与交互状态源
styles/controls.css         生成的共享控件 CSS，不手改
styles/components.template.css Disclosure、Code Block 与 Table 源
styles/components.css       生成的共享内容组件 CSS，不手改
runtime/page-shell.js       Header/TOC 状态、当前章节与原生深链接
runtime/controls.js         aria-disabled 激活阻断与 Select 当前值全文同步
showcase/index.template.html Showcase 源
showcase/index.html         内嵌 Token/CSS/JS 的离线产物
scripts/build.mjs           确定性生成与 --check
scripts/check.mjs           固定色、对比度和布局契约
docs/audit/                 审计、真实截图和几何
docs/decisions/             架构决策
issues/                     后续 Issue 的本地索引
```

后续 R2–R4 才按实现增加 `components/`、`learning/`、`diagrams/` 与浏览器测试。没有空组件目录、占位资源或通用课程执行引擎。

## 数据流

Token JSON → 构建脚本 → tokens.css / 独立 Showcase → Release 资源 → 课程 vendor → 各课程现有构建器 → 独立课程 HTML。

Token 引用在构建时解析；生成 CSS 无外部依赖。`npm run check` 验证固定值和已声明对比度，`node scripts/build.mjs --check` 验证产物同步。两者都不代替真实浏览器视觉检查。

详细发布边界见 [ADR 0001](decisions/0001-architecture-and-release.md)。
