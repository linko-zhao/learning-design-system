# R5 双参考页综合验收 · #17

[Infrastructure](../../showcase/infrastructure.html) 用有界队列说明接纳、等待与拒绝；[Agent Runtime](../../showcase/agent-runtime.html) 先给连续讲义，再以观察快照验证定稿条件。两页共用原生 HTML、Page Shell、语义 Token、Figure、Learning 和 Workbench，不引入课程章节契约、课程数据或运行引擎。[组件 Showcase](../../showcase/index.html) 保留组件与状态的独立读法。

## 浏览器与候选包

Chromium 159.0.8154.6 / Playwright 1.65.2。`npm test` 运行静态检查、确定性生成与 ZIP 回归、离线 Chromium 用例。参考页用例可单独运行 `node --test tests/references.browser.mjs tests/showcase.browser.mjs tests/zoom.browser.mjs`；用 `REFERENCE_UPDATE_ARTIFACTS=1 node --test tests/references.browser.mjs` 重拍参考页截图。

| 验收 | 实测结果 |
| --- | --- |
| 七档响应式 | 两页在 2560 / 1920 / 1440 / 1280 / 768 / 390 / 320px 高 900px，目录初始态和键盘翻转态均测量。Reading、Handout、Workbench 等被测容器中心距视口中心 ≤1px，无页面横溢。 |
| 深链 | `#experiment` 在 1440 → 1280 → 1199 → 768 → 390 → 320px 保持在 Header 下方 16px（允许 1px 舍入），目录位置仍指向实验。主动滚离后，即使同一帧触发重排也不回跳；保留原 hash。组件页另测原生历史及显式滚动恢复模式。 |
| Figure、讲义和折叠 | 320px 实际以方向键滚动命名图区域、Enter 打开文字替代；连续讲义直接可读，源码和答案默认关闭，可键盘展开。无 JS 时仍保留阅读路径，步进不可用并有说明。 |
| Workbench | 两页键盘复核初始、往返步进、执行、暂停、等待、成功、失败、空、未知、场景变化及复位；步进保留预测，场景变化清空预测，复位保留所选场景并回到第 0 步。页面隐藏自动暂停由组件级用例覆盖。 |
| 放大与减少动态效果 | 真正 Chromium 标签页 200%（CSS 视口 640→320px、DPR 1→2），活动深链保持定位且步进可操作。另在 320px 独立测 200% 根字号，禁用自动播放但保留步进、状态和原生折叠；不把根字号替代浏览器缩放。 |
| 离线及候选包 | 两页由 Showcase 链接打开并以离线 `file://` 运行，不加载额外资源，不报脚本异常。候选 ZIP 另行解包，在离线 Chromium 从包内 Showcase 打开两页并步进至等待。验证生成字节、两次打包一致、锁文件校验、升级和回滚。 |

| 取证 | Infrastructure | Agent Runtime |
| --- | --- | --- |
| 1440px | [展开](screenshots/reference-infrastructure-1440-open.png) · [收起](screenshots/reference-infrastructure-1440-closed.png) | [展开](screenshots/reference-agent-runtime-1440-open.png) · [收起](screenshots/reference-agent-runtime-1440-closed.png) |
| 320px | [展开](screenshots/reference-infrastructure-320-open.png) · [收起](screenshots/reference-infrastructure-320-closed.png) | [展开](screenshots/reference-agent-runtime-320-open.png) · [收起](screenshots/reference-agent-runtime-320-closed.png) |
| 320px 局部图滚动、200% 根字号的未知状态 | [Figure](screenshots/reference-infrastructure-320-figure.png) · [Workbench](screenshots/reference-infrastructure-320-text200-unknown.png) | [Figure](screenshots/reference-agent-runtime-320-figure.png) · [Workbench](screenshots/reference-agent-runtime-320-text200-unknown.png) |

## 独立界面审查

独立审查者按 `AGENTS.md`、`DESIGN.md` 和七个界面领域检查两份实际渲染的页面；组件级人工截图另见 [R5 人工截图复核](r5-visual-review.md)。

| 领域 | 审查与复核证据 |
| --- | --- |
| 可访问性 | 实操跳转、Esc、目录收起及 2px 可见焦点；键盘复位在两页清空预测、保留场景并回到第 0 步；无 JS 仍可打开源码与答案。 |
| 布局 | 七档目录两态不移动中心轴；Agent Runtime 原先靠视口左缘的标题已回到 Reading；1440/320px 两态复验标题和阅读列同宽。 |
| 文案 | 修正 Agent Runtime 图中「没有剩余工作即可定稿」的暗示，现在图与文字替代都要求无待处理工作、完成信号明确且结果可用。 |
| 排版 | 实测 H1/H2/正文 32/24/16px；窄屏不压缩 SVG 文字，只在有名称的图区域内滚动。 |
| 色彩 | 取样正文对比度 7.49:1；Workbench 状态文字取样 4.63–7.10:1，另有符号和状态名。 |
| 表面与控件 | 阅读提示用单侧规则，Workbench 画布单边框、无阴影；控件有独立标签与边界。 |
| 动效 | 手动播放与暂停可用；减少动态效果时停用自动播放，状态反馈和键盘步进仍可用。 |

**Approve：首轮两项 HIGH（离线生成页的复位、图与定稿条件冲突）和一项 MEDIUM（Agent Runtime 开篇失去中心轴）均修复，独立审查者已对构建后的文件复验；无未解决 HIGH。**

未验证：Safari、Firefox、实体移动设备、实体读屏、完整 WCAG 认证，以及用此次候选重新运行两个课程的领域回归。R4 的隔离证据见 [集成方案](../integration.md)；不把历史证据当作此次重跑。此交付仅准备本地 0.1.0 候选包，不创建 Tag、不发布 v1.0.0、不迁移正式课件。
