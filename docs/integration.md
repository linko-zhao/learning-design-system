# 集成方案

本阶段不修改课程仓库。正式接入前按以下契约实施和验证。

## 生成本地候选包

安装 `unzip` 后运行 `npm test`，再执行 `npm run release:pack -- <空输出目录>`。命令校验生成产物以及 `package.json`、`package-lock.json`、Token 的版本一致性，不打 Tag、不上传文件。

- `learning-design-system-<version>.zip`：Token、生成后的 CSS、运行时 JS、独立组件 Showcase 与双参考页、设计和版本说明、校验脚本、构建与浏览器验收记录。无需共享仓库源码或模板即可消费。
- `learning-design-system-<version>.zip.sha256`：ZIP 的 SHA-256 清单；可在输出目录执行 `sha256sum -c learning-design-system-<version>.zip.sha256`。
- `learning-design-system-<version>.vendor-lock.json`：可直接保存为课程的 `vendor-lock.json` 的元数据样例，包含 `version`、`releaseUrl`（预定的 `v<version>` Tag 页面）及 ZIP 的 `sha256`。本地候选包生成该 URL 不代表对应 Release 已发布。

经单独授权发布时，将同一组产物附到匹配 `v<version>` 的 Release。已发布版本不重新打包或替换资产；内容变化使用新版本。

## 固定版本与离线构建

1. 从选定的固定 Tag Release 取得 ZIP、清单和锁文件样例，通过可信来源核对 SHA-256。课程仓库一并保存 ZIP 与 `vendor-lock.json`，保留上一个可用版本（或确保其 ZIP 与锁文件仍能从课程仓库的历史检出）。不跟随 `main` 或 `latest`。
2. 将审阅过的 `scripts/verify-vendor.mjs` 随课程构建工具保存。构建前从锁定版本取本地 ZIP，校验通过后才能解包；校验器无需下载或安装依赖：

   ```sh
   node tools/verify-vendor.mjs vendor/vendor-lock.json "$archive" &&
     unzip -q "$archive" -d "$fresh_assets_dir"
   ```

   `archive` 是锁文件版本对应的本地 ZIP，`fresh_assets_dir` 是本次构建专用的空目录。非零退出时停止构建，不使用旧缓存或部分解包资源。锁文件是从可信发布渠道取得的固定摘要；若 ZIP 与锁文件一起被替换，单靠 SHA-256 不能证明发布者身份。
3. 各项目自己的构建器只从该目录读取所需资源，在构建时内嵌 CSS、JS、SVG；课件运行时不访问共享仓库、CDN、字体或图标服务。不统一课程 manifest、知识组织、专业模型接口或发布流程。

## 内嵌阅读页壳

从校验后的 ZIP 按顺序内嵌 `styles/tokens.css`、`styles/foundations.css`、`styles/layout.css`，在正文之后内嵌 `runtime/page-shell.js`。只取生成文件，不取 Showcase 或模板。页面级 Shell 一页一份：

```html
<a class="lds-skip-link" href="#content">跳到正文</a>
<div class="lds-page-shell">
  <details class="lds-toc">
    <summary>目录</summary>
    <nav aria-label="目录"><ul><li><a href="#overview">概览</a></li></ul></nav>
  </details>
  <main id="content" class="lds-page-content" tabindex="-1">
    <section class="lds-reading"><h1 id="overview">概览</h1></section>
    <section class="lds-wide"><h2>宽内容</h2></section>
  </main>
</div>
```

可在 Shell 前加 `.lds-page-header`（内层 `.lds-header-inner`）；无页首时可通过 `--lds-header-height: 0px` 消除预留。目录链接用与文档顺序一致的本页 ID。每个目标只列一次，不得同时列出同一目标的原文和百分号编码链接。目录及深链只由一个运行时控制，不同时启用课程自己的目录脚本；课程领域交互仍由课程提供。省略脚本时，原生目录与链接仍可用。桌面目录纵向吸附，横向位置由 Reading 左缘和 `layout.tocGap` 决定。将 Wide、Workbench 放在正文内，允许内部重排。桌面侧栏占位时两者最大宽度与 Reading 相同，目录收起后仍保留安全间距。流式目录或无目录时可用各自的宽度上限。

## 正文插图

内嵌 `diagrams/figure.css`。已有 Reading 时直接放入 Figure，否则给 Figure 加 `lds-reading`。在 `.lds-figure-header` 内依次放可选的 `.lds-figure-number` 和图题 H3。用 `<div class="lds-figure-media">` 直接包裹带 `alt` 的内嵌数据图片或带 `role="img"` 和可访问名称的内联 SVG。末尾 `figcaption` 先放短图注 `<p class="lds-figure-caption" id="…">`（由 Figure 的 `aria-describedby` 引用），再放原生 `<details class="lds-figure-alternative">`，内含“文字说明与来源”入口、等价文字和 `.lds-figure-source`。保留 viewBox 和等比缩放，避免内联样式锁死高度。外部图片内容不继承页面 CSS。
顶层 Figure 带轻顶线；多图对照使用 `.lds-figure-grid`，其直接子 Figure 不重复边框。短图注桌面居中、600px 及以下左对齐，说明摘要始终居中且说明行高 1.8；需同时内嵌 `styles/layout.css` 才能应用共享断点规则。

在 696px 正文和 390、320px 视口记录实际宽度与截图。标注显示字号约为原字号乘以显示宽度再除以 viewBox 宽度。1200 单位宽图中的 14px 字缩至 696px 只剩约 8.1px，必须重排评审。以实际字号至少 14px 为目标，优先分阶段、长标签分行、图例移到图外，并检查箭头方向和虚实线可辨。

仅须保留原尺寸的例外移至 Wide，将媒体容器替换为 `<div class="lds-figure-scroll" role="region" tabindex="0" aria-label="具体图名">`，给图明确宽度，在图注后的折叠区完整描述各分支。两种类不叠加。用 Tab 和方向键验证局部滚动、焦点和目录间距。

升级旧图时，保留图题与图号，将原文字替代和来源移入短图注后的折叠区。放大查看优先显示本图来源；对照子图未提供独立来源时，使用外层对照图的来源。

需要放大时，在 Figure CSS 前内嵌 `styles/controls.css`，在正文后内嵌一次 `runtime/figure.js`。每个媒体容器直接放一幅静态图，给 Figure 写具体图题和图注。内联 SVG 的 ID 在全页唯一，标记和名称引用放在本图内。使用共享类，避免用 ID 选择器设置图形样式。原始尺寸按位图固有宽度或 SVG 声明宽度显示，只有 viewBox 的内联 SVG 或 SVG 数据图片按 viewBox 宽度显示。离线 CSP 需允许内嵌的共享脚本和样式，使用数据图片时允许 `img-src data:`。无需额外网络权限。

## 升级与回滚

从 0.2.0 升至 0.3.0 时，同步更新模板、CSS 和运行脚本。参照[升级说明](releases/v0.3.0.md)核对目录、图注与工作台结构。用同一 ZIP 和同一摘要分别构建 [MAR 首课](https://github.com/linko-zhao/mini-agent-runtime/issues/39) 和 [MBI 首课](https://github.com/linko-zhao/modern-backend-infrastructure/issues/23) 隔离预览。R4 历史记录不能替代本轮首课验收。

从 0.1.0 升级时一并切换布局 CSS、页壳脚本与模板，清除旧的目录横移规则。只保留一个目录控制器，保留项目专属的内容展开逻辑，验证中文锚点和浏览器前进后退。普通图改用媒体容器后仍须按上节实测标注字号，放大功能不能替代正文可读性。桌面侧栏旁的工作台须在 Reading 宽度内验证操作和焦点。回退时同步还原模板与脚本引用，移除旧包没有的放大脚本入口。


- **升级**：在隔离预览同时更新 ZIP 和锁文件，只把获授权的样板构建至新输出位置，验证离线、视觉和课程回归。记录旧／新版本、Release URL、摘要及预览结果。
- **回滚**：同时恢复上一版本的 ZIP 和锁文件，重新校验并构建同一批预览。不能只改版本号或在原解包目录覆盖文件。
- 已发布的独立历史 HTML 不重新生成、不覆盖；它们不引用可随升级变动的 vendor 路径。

## 项目规范收缩

正式接入时，MBI `design.md` 和 MAR `DESIGN.md` 只保留：使用版本、项目专用内容/图语义、经记录的覆盖与迁移状态。共享规则链接到固定 Release，不复制完整 Token 表。

## R4 隔离验证

- MBI：02A source 与 template-demo 的 [隔离验收 #15](https://github.com/linko-zhao/learning-design-system/issues/15)（仓库报告 `docs/audit/r4-mbi-02a.md`）记录固定共享候选、响应式、图、工作台和课程验证；正式课件未替换。
- MAR：L01 [隔离验收 #16](https://github.com/linko-zhao/learning-design-system/issues/16)（仓库报告 `docs/audit/r4-mar-l01-verification.md`）记录固定共享候选、七档中心轴、原回放／Go 对照及附件验证。课程 checkout 不变；此结果不授权正式迁移。
- 在临时 worktree 或独立预览分支构建；不覆盖正式课件、不更新发布清单。
- 验收正文中心轴、目录、Figure、Workbench、源码/讲义/答案、390/320px、离线、键盘和领域回归后，才提出 R6 迁移。
