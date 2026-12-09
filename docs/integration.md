# 集成方案

本阶段不修改课程仓库。正式接入前按以下契约实施和验证。

## 版本固定

1. 共享仓库发布带 Tag 的 Release；附 `learning-design-system-<version>.zip`、SHA-256 清单、Token 构建与浏览器验收记录。
2. 课程仓库保存 vendor 包或必要发布资源，并在设计文档记录共享版本、Release URL 和摘要。不得直接跟随 main。
3. 各项目自己的构建器读取 vendor 资源并在构建时内嵌 CSS/JS/SVG；产物运行时不请求共享仓库、CDN、字体或图标服务。
4. 升级是课程仓库中的显式变更：更新固定版本、重建授权样板、运行课程回归与视觉对比。回滚只恢复上一固定版本。
5. 不统一课程 manifest、知识组织、专业模型接口或发布流程。历史独立 HTML 保持不变。

本地候选包：先运行 `npm test`，再执行 `npm run release:pack -- <空输出目录>`。在输出目录执行 `sha256sum -c learning-design-system-<version>.zip.sha256`。打包不发布 Release、不打 Tag，也不接入课程仓库。

## 项目规范收缩

正式接入时，MBI `design.md` 和 MAR `DESIGN.md` 只保留：使用版本、项目专用内容/图语义、经记录的覆盖与迁移状态。共享规则链接到固定 Release，不复制完整 Token 表。

## R4 隔离验证

- MBI：现有 02A source 与 template-demo，保留课程事实、模拟、证据和构建器。
- MAR：L01 与必要的候选预览，保留课程结构、Go fixture、回放和附件。
- 在临时 worktree 或独立预览分支构建；不覆盖正式课件、不更新发布清单。
- 验收正文中心轴、目录、Figure、Workbench、源码/讲义/答案、390/320px、离线、键盘和领域回归后，才提出 R6 迁移。
