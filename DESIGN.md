# Learning Design System · DESIGN

状态：R1 初始规范，版本 0.1.0。当前只实现 Foundations；后文组件是约束与建设方向，不代表已交付。唯一机器可读来源为 [`tokens/tokens.json`](tokens/tokens.json)，禁止在本文或课程中维护另一份独立 Token 表。

## 1. 定位与优先级

现代技术教材，不是 Dashboard、监控台、营销页或组件库宣传页。阅读优先；近白背景、灰度主导、低饱和、扁平、适度留白、稳定中心轴。通过标题、行长、字重和留白组织知识，不通过减少内容或逐段套卡减轻阅读。

规范优先级：用户明确约束 → 本文与固定版本共享实现 → 有记录的项目扩展 → 单课必要展示配置。单课不得覆盖全局基础 UI。

## 2. 色彩

保留用户给出的 25 个固定色，具体值只读 Token JSON。`bg-*`、`text-*`、`border-*` 是中性角色；theory、architecture、practice、warning、extension 是教学内容语义，不是重要程度。

- 页面为 `bg-page`，独立工作面为 `bg-surface`；普通正文不加底色。
- 功能块背景/装饰边界/标题用对应三色，长正文仍为 `text-primary`。
- 成功复用 theory，运行复用 architecture，等待复用 practice，错误复用 warning；状态必须有文本/符号，颜色不是唯一线索。
- `text-secondary` 只用于 page/surface；其他浅底使用 `text-secondary-tinted`。`text-disabled` 仅用于真正不可操作控件，不用于必要信息。
- `action-*` 是中性深灰主动作；`link-text` 配下划线；`control-border` 标识必要控件边界；`focus-ring` 只用于焦点。装饰性浅边界不承担唯一状态。
- 不新增渐变、装饰阴影、高饱和主题色或全局绿色。新增角色必须说明用途、验证实际渲染对比度；普通文字至少 4.5:1，必要非文字至少 3:1。

## 3. Typography

系统无衬线用于正文和 UI，系统等宽用于代码、日志和变化数值。不加载远程字体，根字号 100%，不禁止缩放。

| 角色 | Token / 默认根字号 | 字重 | 行高 | 用途 |
|---|---|---:|---:|---|
| Page title | 32px | 650 | 1.3 | 单一 H1；不用巨型营销标题 |
| Section | 24px | 600 | 1.4 | H2 主章节 |
| Subsection | 20px | 600 | 1.4 | H3 研究问题/机制 |
| Detail heading | 17px | 600 | 1.4 | H4 局部对象、约束、异常；不与 H3 同级竞争 |
| Reading body | 16px | 400 | 1.8 | 连续技术正文 |
| Handout | 17px | 400 | 1.8 | 独立连续文章；窄屏可回退 16px |
| Support | 14px | 400/500 | 1.5 | 控件、图注、简短辅助 |
| Meta | 13px | 400 | 1.5 | 版本、编号、日期；不承载必要解释 |
| Code | 14px | 400 | 1.6 | 代码与日志，保留 pre 空白 |

字号使用 rem，行高无单位。H1 可 -0.01em；正文 letter-spacing 为 0。段落不 justify；标题可 balance，段落可 pretty；长 ID/URL 可断行。正文段间 16px，小标题上 32px，主章节间 48px。移动输入/select 16px，避免 iOS 自动缩放。数字指标、表格数值、计时使用 tabular numerals。

## 4. Spacing、形状、图标

- Spacing：4、8、12、16、24、32、48、64px。组间留白至少明显大于组内；不以多层边框替代分组。
- Radius：small 6、control 8、panel 12px。边框 1px；不使用装饰阴影。嵌套表面先考虑删除边界。
- 控件：触控基线 44×44px，组内通常 8px、组间 12–16px；40px 只作为桌面紧凑候选，不能低于 WCAG 24px 要求。
- 图标：16/20/24px，SVG currentColor，默认 1.5 stroke；装饰图标隐藏于辅助技术，独立图标按钮有可访问名称。无 emoji 图标和在线图标依赖。

## 5. 布局契约

**正文自身始终位于浏览器视口水平中心；目录独立位于左侧。目录展开、收起、恢复不得移动正文中心轴。** 不用目录与正文组合居中，也不把正文居中于目录剩余区域。

| 容器 | 上限 | 用途 |
|---|---:|---|
| Reading | 48rem / 768px | 正文、课程讲解、普通图、复习 |
| Handout | 40rem / 640px | 独立连续文字讲义 |
| Wide | 70rem / 1120px | 复杂架构图、多图、对比表格 |
| Workbench | 70rem / 1120px | 局部实验工作台；内部可按可用宽度双栏 |
| Canvas | 待真实内容校准 | 确实需独立宽幅的运行机制画布；R1 不设虚构实现 |

所有容器同轴、宽度为可用范围内的上限，不强制子内容铺满。桌面目录 14.5rem，安全间距至少 2.5rem；超宽屏靠近实际 Reading 左缘而不是漂在外框尽头，碰撞时优先保持中心轴与内容不重叠。

- 75rem 起可使用独立 sticky 桌面目录；48rem 以下默认紧凑收纳；30rem 处理窄屏重排。断点由实际内容承压复核，不是设备型号。
- 768–1199px 保持正文居中并收纳目录；1200/1280px 可收窄主区避免碰撞。
- 页面 gutter 默认 32px，紧凑 24/16px；子项 `min-inline-size:0`，网格轨道使用 `minmax(0,1fr)`。
- 320px 和 200% 缩放无页面级横向滚动。复杂图、表、代码只在有名称、可键盘聚焦的局部区域滚动，并提供可读替代。
- sticky 顶栏/目录必须设置锚点与焦点偏移；短视口取消或限制 sticky，不遮挡正文。

## 6. 基础交互契约

优先原生 `button`、`a href`、表单控件、`details/summary`。动作是按钮，导航是链接；禁止 clickable div、正 tabindex、无名称图标按钮和 placeholder-only label。

所有控件按实际场景定义 default、hover、active、focus-visible、disabled、loading。hover 只放在 `@media (hover:hover)`；active 不引起布局位移；disabled 使用原生语义并在控件外说明必要原因；loading 保留稳定标签/区域并给状态反馈。

焦点使用 2px `focus-ring`、3px offset，邻近色达到 3:1；不移除浏览器焦点而无替代。键盘顺序与 DOM/视觉顺序一致。折叠内容有明显 cue；源码、答案、长附件默认关闭，核心机制可见。无 JS 时正文与原生折叠仍可读。

## 7. Figure / Diagram 契约（R3 实现）

Figure 共享壳包括：研究问题/标题、可选编号、图本体、图注、必要图例、来源/抽象状态。普通图留在 Reading；只有复杂内容进入 Wide。图题和图注贴近图，不重复边框，不强制图像拉伸铺满。

- 默认节点中性；当前节点/路径用 architecture；异常 warning；等待 practice；成功 theory；进阶 extension。每种状态另有文字、线型或符号。
- 实线/虚线区分同步/异步或当前/背景，但具体含义必须在图例中说明；箭头表达明确关系，未核实关系不画成事实。
- 多图、lane 和状态轨迹按内容自然分组，避免无意义等高、巨大空白、过小文字和嵌套面板。
- 窄屏不得 `display:none` 删除唯一图解。选择可读缩放、真实窄版、局部横向滚动或等价静态替代；不能只留一句“桌面可见”。
- 共享视觉 token 和 Figure 壳；订单拓扑、Agent 生命周期、专业状态机与绘制算法由课程项目负责。

## 8. 教材与 Workbench 边界（R2/R3 实现）

共享教材组件只提供视觉和通用交互：Guide、Objectives、Mechanism、Figure、Source、Evidence、Comparison、State Track、Handout、Review、Answer Disclosure、Lesson Navigation。章节名、课程 ID、固定七段或六段结构均不写入共享系统。

Workbench 表现层顺序：目标/假设 → 场景与必要参数 → 预测 → 步进/播放/复位及当前步骤 → 运行画布/状态/指标 → 当前解释 → 对照/进阶。默认静止，可暂停，改变参数和复位的语义清楚；真实证据与教学模拟分开。共享层不实现通用实验引擎，不拥有课程算法、状态定义或数据。

## 9. Showcase 与验收

Showcase 本身使用共享系统，不做营销首页。R1 为 Foundations；后续补 Layout、组件全状态、Diagrams、Workbench 状态及两个 Reference Pages。

每个组件和完整页面检查 2560/1920/1440/1280/768/390/320px，必要时保存截图。验证中心轴、容器、目录、正文/图注、控件、长内容、320px、200% 字体/缩放、reduced-motion、离线 file://、确定性构建与版本完整性。键盘和焦点需真实操作；自动 axe/静态测试不能等同完整可访问性认证。

实际执行、失败、不适用和未验证分别记录。正式发布 v1.0.0 需独立授权，不在 R1 宣称。
