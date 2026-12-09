# Learning Design System

面向技术学习项目的共享 UI 设计系统。统一视觉与交互，不统一课程内容、专业知识组织或领域运行逻辑。

当前为 **R5 发布准备 · v0.1.0**，包含 Page Shell、Figure、Learning、Workbench 和两个完整参考页；不是 v1.0.0，也尚未接入正式课件。

## 查看

直接用浏览器打开 [组件 Showcase](showcase/index.html)、[Infrastructure 参考页](showcase/infrastructure.html) 或 [Agent Runtime 参考页](showcase/agent-runtime.html)。CSS 和交互脚本均内嵌，无网络、字体或框架依赖。

```sh
npm ci          # 按锁文件安装开发依赖
npm run build   # 从 Token 与源文件重新生成
npm run check   # 固定色、对比度、布局契约与产物同步
npx playwright install chromium  # 首次运行浏览器测试前
npm test        # 静态、构建、候选包完整性和 Chromium 回归
npm run test:browser:update  # 全量检查并显式更新截图与几何证据
npm run release:pack -- /path/to/fresh-output  # 本地 ZIP、SHA-256 与 vendor 锁文件样例
```

Node.js 22+；发布回归另需 `unzip`。无 npm 运行依赖。

课程通过 [固定 Tag、ZIP 与摘要](docs/integration.md) 选择共享版本，校验后内嵌，不跟随 `main` 或 `latest`。

## 文档

- [双项目审计与差异矩阵](docs/audit/r0-dual-project-audit.md)
- [共享设计规范](DESIGN.md)
- [Showcase 状态、压力验证与截图](docs/audit/showcase-verification.md)
- [R5 回归与结果记录](docs/audit/r5-regression.md) / [独立截图复核](docs/audit/r5-visual-review.md)
- [R5 双参考页综合验收与独立审查](docs/audit/r5-acceptance.md)
- [AI 使用规则](AGENTS.md)
- [架构](docs/architecture.md) / [ADR 0001](docs/decisions/0001-architecture-and-release.md)
- [版本集成](docs/integration.md) / [路线](docs/roadmap.md)
- [变更记录](CHANGELOG.md)

基线：MBI `bc403147`、MAR `991ffbd3`。实际浏览器截图和几何保存在 `docs/audit/`。后续任务通过 GitHub Issues 独立实施，不在创建后自动批量开发。
