# R0 双项目设计审计与差异矩阵

日期：2026-12-07。审计基线为 Modern Backend Infrastructure（下称 MBI）`bc403147fa220c83cad0f17c06513fe6385241708aad60d938216007b9145b43`、Mini Agent Runtime（下称 MAR）`991ffbd383e876bbf8b20b4c5ea557273fc9c3b2`。只读审计，不修改课程仓库。

## 范围与证据

- 规范：MBI `design.md`、`AGENT.md`、`lesson-spec.md`；MAR `DESIGN.md`、`AGENTS.md`、Learning System V2 Plan、TEACHING-GUIDE。
- 实现：MBI `templates/lesson/`、02A source 与构建脚本；MAR `docs/course-v2/l01/`、`docs/samples/l01/` 与共享 CSS/JS。
- 历史证据：MBI V2.1 验收与 #17；MAR L01/L02 REVIEW 与 #18/#31/#33。
- 本轮真实 Chromium：两个 main 上的实际 02A、L01，通过 `file://` 查看 2560/1920/1440/1280/768/390/320px；保存首屏、图和工作台截图，并采集几何、控件字号及 SVG 可见性。原始结果见 [MBI](mbi-browser-audit.json)、[MAR](agent-browser-audit.json)，截图见 [screenshots/](screenshots/)。
- 边界：这是共享系统建设前的界面审查，不是后续变更的 `interface-review`；未做实体读屏、Safari/Firefox、完整 WCAG 认证、课程事实或领域模型复核。

### 领域覆盖

| 领域 | 实际证据 | 结论 |
|---|---|---|
| Accessibility | 两页源码、原生控件、焦点样式、目录 DOM、390/320px；已有键盘/axe 记录 | 有可复用基础；移动输入、隐藏图与组合导航仍需统一验证 |
| Layout | 七档几何、桌面/移动截图、目录两态规范 | MBI 中心轴合规；MAR 组合居中；超宽目录邻近性与图布局待收敛 |
| Writing | 现有课程控件、状态、错误与导航文案 | 动词按钮和具体状态已形成基线，无新增跨项目文案问题 |
| Typography | computed font、标题规范、长文与图注截图 | 共享系统字体；正文 16/17px、H1 32/42px 等角色冲突 |
| Colors | 两份固定色板、共享 CSS、规范级对比度脚本 | 25 色规范一致；实现完整度、控件边界及辅助色别名不一致 |
| UI | 按钮、选择器、折叠、边框、圆角、工作台截图 | 中性控件一致；尺寸、边框层级、hover 与图节点规则不一致 |
| Motion | CSS reduced-motion、交互规范、现状无必要位移动画 | 保持少动；当前无需动画方案对比 |

## 已排序的共性问题

| 严重度 | 领域 | 位置与证据 | 当前状态 | 共享改进 | 用户影响 |
|---|---|---|---|---|---|
| HIGH | Accessibility / Layout | MBI `base.css` `.figure .map-wide`，[390px 图位置](screenshots/mbi-390-1-figure.png) | 小于 48rem 时唯一系统 SVG 被隐藏，只剩说明 | Figure 不得用 `display:none` 删除唯一信息；提供局部滚动、真实窄版或等价可见静态替代 | 窄屏失去教学内容；WCAG 1.1.1/1.4.10 风险 |
| HIGH | Accessibility | MBI 控件在 390px computed 14px | 输入/select 未升到 16px | 可编辑输入与 select 在窄屏 16px，或经验证的等效方案 | iOS 聚焦可能缩放并打断实验 |
| HIGH | Layout | MAR `.layout`，[1440px](screenshots/agent-1440-top.png)、[1920px 几何](agent-browser-audit.json) | 1440/1920/2560 主区中心 843/1083/1403，而非视口中心 720/960/1280 | Page Shell 让正文独立视口居中；目录不参与居中计算 | 不满足已确认的共享中心轴契约 |
| MEDIUM | Layout | MBI 1920/2560 目录右缘 360/680，正文左缘 576/896 | 中心轴正确，但目录到 Hero 固定相距 216px | 保持中心轴，目录靠近实际 Reading 左缘，碰撞时退让 | 超宽屏导航与内容视觉关联弱 |
| MEDIUM | Layout / UI | MBI 02A 宽图 lane-grid、[工作台](screenshots/mbi-1440-2-workbench.png) | 等高短分支空白；外框、控制、预测、画布等重复边框 | Figure 网格按内容分组；Workbench 用留白与少量分隔，不删信息 | 长页面视觉噪声和滚动成本 |
| MEDIUM | Typography | MBI `design.md` 与 MAR `course.css` | 正文 16/1.8 对 17/1.85；H1 32 对 29–42；H2 24 对 25；圆角 6/8/12 对 4/7/8/10 | 采用 MBI 已验证阅读尺度为候选，MAR 保留文章感通过 Handout 17px，而非第二套正文 | 跨项目角色难以识别与复用 |
| MEDIUM | Colors / UI | MAR `course.css :root` 仅声明实际使用的部分固定色；两边 action/focus/control 别名不同 | 文档一致但实现 token 不完整，控件边界有 #D4D4D4 与 #777 两种策略 | JSON 唯一来源，保留 25 色；加入已验证的动作、焦点、控件与状态角色 | 课程扩展时重新发明色值或状态 |
| MEDIUM | UI / Accessibility | 两边普通 `:hover` 均在 `(hover:hover)` 外 | 触控可能粘滞；状态定义粒度不同 | hover 能力媒体查询；统一默认/hover/active/focus/disabled/loading 状态契约 | 控件反馈不一致 |
| MEDIUM | Diagram | MBI D1 隐藏；MAR SVG 最小 620px 局部滚动；各自 DOM/SVG 样式 | 都是局部解法，尚无共同 Figure 容器/编号/图注/滚动语义 | 统一 Figure 壳与图内视觉 token，不统一专业绘制算法 | 图解响应式和图注质量依赖单课经验 |
| LOW | Layout | MAR 无独立 Handout/Wide/Workbench 容器；MBI 有 Reading/Wide 但 Canvas 未定型 | 容器职责与命名未共享 | 建立 Reading、Handout、Wide、Workbench；Canvas 待真实需求，R1 不实现空组件 | 防止所有内容挤进同一栏或任意扩宽 |

> MBI #17 已独立确认 Figure、lane 留白、工作台边框、目录邻近性、排版和输入问题。本审计在最新 main 的实际页面再次观察；不将其重复解释为新的课程功能任务。

## 设计差异矩阵

| 项目 | MBI 当前规范/实现 | MAR 当前规范/实现 | 一致性 | 建议共享基线 | 方案对比 / 项目扩展 |
|---|---|---|---|---|---|
| 定位 | 现代技术教材，机制、源码、证据、实验 | 现代技术教材，机制、生命周期、Go 实践 | 一致 | 阅读优先、克制灰度、功能色有教学语义 | 无 |
| 固定色 | 25 色完整，另有 action/link/focus 等 | DESIGN 同为 25 色；CSS 只实现使用子集 | 规范一致、实现差异 | 固定 25 色不改；新增角色来自 MBI 已验证扩展 | 无 |
| 正文字体 | 16px/1.8；Handout 17px | 17px/1.85，窄屏 16px | 差异 | Reading 16/1.8；Handout 17/1.8；窄屏不低于 16 | R2 用双样板复核 |
| 标题 | H1 32/30；H2 24/22；H3 20/18 | H1 clamp 29–42；H2 25/22；H3 20/18 | 大部分接近 | 32/24/20/17，字重 650/600/600/600，行高 1.3/1.4 | 不需要视觉 variant |
| Header / Hero | 53px 轻顶栏与独立 Hero | 无全局顶栏，大标题与目标组成页首 | 差异 | Header 只导航；Hero 承载课题、导读、目标 | 项目可有无全局顶栏，不变样式 |
| 桌面目录 | 232px，独立 sticky，可收起，当前跟踪 | 198px，sticky，当前跟踪，无独立开关 | 差异 | 232px、sticky、当前项；目录状态不移动正文 | 超宽邻近位置需实测，不改中心轴 |
| 移动目录 | 顶栏开关，覆盖式收纳，Esc/选择后关闭 | Hero 后原生 details 默认折叠 | 差异 | R2 比较两种现有方式；优先简单原生流程与可达性 | 需要小范围行为对比 |
| 中心轴 | 正文视口居中，目录对称安全预留 | 目录与正文组合居中 | 明确冲突 | 采用用户确认的 MBI 中心轴 | 无 |
| 容器 | Reading 768 / Handout 640 / Wide 1120 | 阅读 760；图/工作台同栏 | 差异 | 768 / 640 / 1120 / 1120；按内容选容器 | Canvas 待复杂运行图真实需求 |
| 控件 | 44px、14px、8px 圆角、强边界 | 桌面 40/移动 44、继承字号、7px 圆角 | 差异 | 44px 触控基线、14px UI、移动输入 16、8px 圆角 | 40px 紧凑桌面作为受控候选 |
| Disclosure | 默认有边界/圆角面板 | 轻分隔线，原生 details | 差异 | 原生 details；普通正文优先分隔线，独立操作面板才加边界 | 无 |
| Figure | system-map / flow / lane 等构建期组件，普通与 wide | figure、SVG 滚动、DOM flow | 共性不足 | 共享 Figure 壳、标题/编号/图注/图例/多图/局部滚动 | 专业 SVG 与拓扑归课程仓库 |
| 图内视觉 | active、async、状态色、控制边界较完整 | current、planned、包依赖等局部规则 | 可抽象 | 中性节点、功能色当前/状态、实虚线与文字冗余 | 绘图算法不统一 |
| 教材组件 | source/evidence/review/handout/workbench 已有构建器 | L01/L02 有相近静态结构与回放 | 高度重合 | 抽视觉/交互，保留各自 manifest 与教学结构 | MBI 固定订单图、MAR Agent 拓扑均项目专用 |
| 工作台 | 通用播放控制 + 领域模型，双栏证据 | 场景/预测/步进 + 领域回放 | 共性高 | 共享目标、参数、预测、控制、画布、状态、解释表现层 | 不建立通用实验执行引擎 |
| 离线发布 | 构建时 inline 独立 HTML，CSP 禁网 | 多文件 CSS/JS，本地加载 | 差异 | Release + Vendor + Build-time Inline；历史产物不变 | 项目构建器保持独立 |
| Token 来源 | 从 design.md 代码块构建提取 | DESIGN 与 CSS 分别维护 | 均需迁移 | `tokens/tokens.json` 唯一来源，生成 CSS 并校验 | 课程只声明使用版本与扩展 |
| 验收 | 完整静态/真实 Chromium/几何/离线记录 | 结构/Go/浏览器/axe/固定源码记录 | 可复用 | Showcase 状态 + 七档视口 + 离线 + 确定性 + 视觉审查 | 自动测试不等于完整 AA |

## 共享与专用边界

共享：色板、字体与尺度、容器和中心轴、Header/目录通用交互、基础控件、Figure 壳和图内语义、教材组件外观、Workbench 表现层、离线构建资源、Showcase 与验证规则。

MBI 专用：订单系统节点和边、Redis/Envoy 等机制图、K/W 编号、七段教学语义、证据字段和领域模拟、正式课程 manifest 与发布。

MAR 专用：Agent/Model/Driver/Tool 拓扑、K0–K14 与 L 单元、生命周期/Run 状态、Go fixture 与源码证据、课程发布状态。

## 决策

不引入 UI UX Pro Max 输出的营销 Hero、推荐配色、远程字体或滚动动画；只采用其系统分层、语义 token、响应式和可访问性检查。`variant`、`state-machine`、`break`、`interface-review` 未以该名称安装：本阶段不伪造技能调用。移动目录的差异与状态/极端场景需求记录到后续 Issue，届时用实际状态矩阵和压力输入验证；实施后独立审查留给 R5。
