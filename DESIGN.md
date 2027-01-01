# Learning Design System · DESIGN

状态：R2 Layout + UI Components 与 R3 教材组件、Figure 容器、Workbench 公共表现层已实现。0.3.1 候选包含页壳导航修复。当前实现 Foundations、Page Shell/Layout、基础 UI 控件、Disclosure、Code Block、Table、Figure、Learning 与 Workbench；通用实验执行引擎和课程领域模型不属于共享实现。唯一机器可读来源为 [`tokens/tokens.json`](tokens/tokens.json)。本文说明角色与使用约束，不复制色值或尺度表。

## 1. 定位与优先级

现代技术教材，不是 Dashboard、监控台、营销页或组件库宣传页。阅读优先；近白背景、灰度主导、低饱和、扁平、适度留白、稳定中心轴。通过标题、行长、字重和留白组织知识，不通过减少内容或逐段套卡减轻阅读。

规范优先级：用户明确约束 → 本文与固定版本共享实现 → 有记录的项目扩展 → 单课必要展示配置。单课不得覆盖全局基础 UI。

课程从固定 Tag Release 选择共享版本，依据 [版本集成契约](docs/integration.md) 记录并校验 ZIP 摘要，构建时内嵌，不跟随 `main` 或 `latest`。升级或回滚不得重写历史 HTML。

## 2. 色彩

基础 25 色及 P1 扩展语义色以当前 Token 为准，具体值只读 Token JSON。`bg-*`、`text-*`、`border-*` 是基础角色；theory、architecture、practice、warning、extension 是教学内容语义，不是重要程度。P1 主动作、链接、焦点、当前目录、章节编号统一使用靛蓝强调色；成功、等待、错误状态文字使用独立状态角色，正文与教学语义色保持不变。

- `bg-page` 是页面底色，`bg-surface` 是独立表面，`bg-subtle` 是次级表面，`bg-hover` 只表示悬停反馈。
- `text-heading`、`text-primary` 用于组件内强调和常规文字；阅读标题和正文用本节的阅读角色。`text-secondary` 是保留的次级文字角色，当前仅展示于色板；现有辅助文字使用 `text-secondary-tinted`。`text-disabled` 只用于真正不可操作的控件，不用于必要信息。
- 教学语义组的 `bg`、`border`、`text` 分别表达内容底色、装饰边界和语义文字。长正文保持中性色；浅装饰边界不得承担唯一状态。
- `border-default` 用于普通表面分隔，`border-strong` 用于需要强调的单条边界，`border-control` 用于可操作控件的必要边界；不以装饰边界单独表达状态。
- success（成功）复用 theory，wait（等待）复用 practice，error（错误）复用 warning，running（运行）复用 architecture；unknown（未知）使用中性 subtle 背景和 primary 文字。背景与文字成对使用；状态必须另有文字或符号，颜色不是唯一线索。
- `action-*` 区分主动作默认、悬停、按下与前景；`link-text` 配下划线；`focus-ring` 只表示可见焦点。`toc-*`、`guide-*`、`takeaway-*`、`diagram-*` 和 `figure-*` 服务各自的共享组件；图解中成功、等待、错误仍保持独立语义。
- 不新增渐变、高饱和主题色或全局绿色。P1 仅 Workbench 面板使用 `shadow.workbench` 的极轻阴影；其他组件不使用装饰阴影。`workbench-*` 定义面板、画布和节点角色，控件必要边界仍使用对比达标的 `border-control`。新增语义角色必须有真实消费者，并验证实际渲染对比度；普通文字至少 4.5:1，必要非文字至少 3:1，装饰线不独自表达状态。
- P0 普通节点边线 `diagram-node` 对页面背景约 2.74:1，未达必要非文字 3:1；不得作为唯一状态线索或文字替代。保留该预览色并另用文字、形状或其他足够对比的线索，此限制尚未解决，不代表 WCAG 通过。
- 阅读角色 `reading-body`、`reading-heading`、`reading-emphasis` 分别使用正文、标题和链接强调色；正文与标题保留 P0 中性色，强调角色使用 P1 靛蓝。

## 3. Typography

系统无衬线用于正文和 UI，系统等宽用于代码、日志和变化数值。不加载远程字体，根字号 100%，不禁止缩放。`font.size.*`、`font.weight.*`、`font.leading.*` 的具体值只在 Token JSON 定义。

- Page title：单一 H1，`clamp(1.8rem, 3.1vw, 2.25rem)`、行高 1.4、字距 -0.03em；导读元信息 14px/650、字距 0.08em，简介 15px。`#introduction` 桌面上间距 42px，紧凑视口 28px；作者可用通用 `.lds-title-break` 显式标记紧凑视口换行，不按课名写断行规则。
- Section、Subsection、Detail heading：H2 为 26px，H3 为 20.48px，H4 为 17.6px；紧凑视口 H1/H2 为 28px/21.6px。顶层章节可由作者在 H2 提供 `data-n="01"` 等两位编号；编号使用等宽字体、15.36px/600 和 14px 间距，紧凑视口 14px 和 9px。未提供 `data-n` 的 H2 不生成编号，图号与工作台内部标题不计入章节。
- Reading body：连续技术正文，默认 17px、行高 1.85；大章节纵向间距 60px、首章节 42px，正文段落间距 20px，H2 下间距 22px；紧凑视口章节 48px、H2 下间距 18px。英文行长以真实字体实测为准。
- Handout：独立连续文章，同一行高，桌面默认 18px，紧凑视口回到 17px。
- Support 与 Meta 默认 14px；短图注为 15px/1.7，不进入标题层级。Meta 用于版本、日期等，不承载必要解释。
- Code：默认 15px，保留 `pre` 空白；等宽字体和等宽数字用于源码、日志、指标与计时。
- Weight：regular 用于正文，medium 用于辅助/UI，heading 用于章节层级，page 用于 H1 和需要 650 字重的阅读强调角色。
- Leading：body 用于 Reading，article 用于 Handout，heading 用于章节标题，page 用于 H1，ui 用于短标签/控件，code 用于多行源码与日志。按内容角色组合，不按组件独立扩展。

字号使用 rem，行高无单位。SVG 外框需要随根字号整体缩放时使用 rem；内部 `font.size.diagram` 与 `font.size.diagramMeta` 是 viewBox 坐标单位，因此使用 px，避免文字在固定节点内二次放大。正文不 justify；长 ID/URL 可断行。移动输入/select 至少 16px，避免 iOS 自动缩放。

## 4. Spacing、形状、图标

- `space.5` 用于 P1 正文段落间距，`space.8` 用于小节分隔；章节使用 60px 分组，紧凑视口使用 `space.12`。留白按层级递增，不以多层边框替代分组。
- `radius.small`、`radius.control`、`radius.panel` 分别用于小型表面、控件和 Figure 媒体；Workbench 使用 `radius.workbench`，内部画布使用 `radius.canvas`。`border.width` 是基础边界宽度；除 Workbench 的轻阴影外不使用装饰阴影，嵌套表面先考虑删除边界。
- `control.min` 是触控尺寸基线；`control.compactMin` 仅是需审查的紧凑候选；`control.font` 是控件文字角色。桌面紧凑控件仍不得低于 WCAG 最小目标尺寸。
- `icon.sm`、`icon.md`、`icon.lg` 和 `icon.stroke` 定义图标尺寸与线宽。SVG 使用 currentColor；装饰图标隐藏于辅助技术，独立图标按钮有可访问名称。无 emoji 图标和在线图标依赖。

## 5. 布局契约

**正文自身始终位于浏览器视口水平中心；目录独立位于左侧。目录展开、收起、恢复不得移动正文中心轴。** 不用目录与正文组合居中，也不把正文居中于目录剩余区域。

- Reading（`layout.reading`）：正文、课程讲解、普通图、复习；默认上限 43.5rem（696px）。
- Handout（`layout.handout`）：独立连续文字讲义，与 Reading 同上限、同轴。
- Wide（`layout.wide`）：复杂架构图、多图、对比表格。
- Workbench（`layout.workbench`）：局部实验工作台；内部可按可用宽度双栏。
- `layout.toc` 与 `layout.tocGap` 只约束独立目录的宽度和安全间距。目录使用原生 `details.lds-toc`，与 `main.lds-page-content` 同为 `div.lds-page-shell` 的直接子元素；`runtime/page-shell.js` 提供唯一 `aria-current="location"`、反向/快速滚动跟踪与深链接同步。Canvas 需真实内容校准，不设虚构实现。
- 目录透明且无外框，summary 为 14px/600；链接默认 15px、保留整行 44px 点击热区，左右内距分别为 16px/12px。悬停仅加极浅底色；当前项使用 2px 标记和 650 字重，起始内距减为 15px 以固定文字起点。键盘焦点另用内收描边，与标记同时可见，不被滚动容器裁切。正文链接保留下划线。
- 轻 Header 使用 `.lds-page-header` 与 `.lds-header-inner`，桌面高 56px、紧凑视口 50px，Hero 保留单一 H1。`.lds-brand` 显示短课名；有实验的页面可提供 `.lds-header-lab` 直达锚点。宽屏目录与正文同网格区域并 sticky；小于 75rem 时，运行时启用原生 `select.lds-compact-nav` 并隐藏原目录，通过对应目录链接触发同一套 hash、当前项与焦点逻辑。Select 保持“目录”占位以允许重复跳回当前章节，当前章节写入 `title`；不同时展示两套目录。无 JS 时 Select 保持隐藏和禁用，原生 `details.lds-toc` 留在正文前，目录与实验链接仍可离线使用。
  初始桌面展开、紧凑收起；Esc 关闭桌面目录并返回 `summary`，断点切换把隐藏目录内焦点移到紧凑 Select 或 `summary`。目标保留原生 hash/history 并可编程聚焦。当前深链在断点或缩放重排后保持目标与目录当前位置；读者滚离目标后以实际阅读位置为准，保留原 hash 但不重新跳转。
  刷新或跨文档历史返回时，等待浏览器恢复位置。可见目标与实际位置对齐时，用该目标更新目录，包括页末无法顶对齐时的合法夹紧。恢复位置与旧目标不对齐时，目录按实际可读位置更新。刷新与历史恢复沿用浏览器的滚动与焦点行为。
  已记录读者滚离锚点时，在该浏览器历史条目内保留实际阅读语义。之后自然滚回页末并刷新，目录仍跟随最后一章。重新选择锚点可以恢复跟踪。放弃跟踪的记录依赖浏览器历史条目标识及会话存储，缺少这些能力时按恢复后的几何位置判断。
- 桌面目录最大高度受视口约束并可独立滚动；视口高度不超过 40rem 时，Header 取消 sticky，目录回到正文前的文档流并取消高度限制。锚点与目标焦点使用 Header 高度加安全间距的 `scroll-margin`。

`styles/layout.css` 提供 `.lds-page-shell`、`.lds-page-content`、`.lds-reading`、`.lds-handout`、`.lds-wide`、`.lds-workbench` 与 `.lds-local-scroll`。Page Shell 只提供对称 gutter 和定位上下文，不以最大宽度包裹正文；四类容器自身使用 `margin-inline: auto` 居中。局部滚动区域必须有可访问名称并支持键盘聚焦。

所有容器同轴。桌面目录内侧边界固定在 Reading 左缘外一个 `layout.tocGap`，仅沿纵向吸附。Wide 和 Workbench 从中心向两侧对称预留目录占用空间和同等安全间距，因此在侧栏模式下以 Reading 为宽度上限。开合目录、滚动或禁用脚本均不改变这一上限。内部内容优先重排。紧凑或短视口下，目录回到文档流。桌面视口下，若传统滚动条占用宽度或文字放大导致页面容不下侧栏，目录也回到文档流。与短视口一样，回到文档流不改变由视口宽度决定的开合默认值。流式布局和无目录页面使用各容器自身上限。

- 桌面宽断点由 `breakpoint.wideNavigation` 控制；`breakpoint.compactNavigation` 控制流内目录宽度；`breakpoint.narrow` 控制窄屏 gutter。共享 CSS 和 JS 的媒体查询在构建时从 Token 解析。独立内嵌见 [Shell 接入方式](docs/integration.md#内嵌阅读页壳)。
- 断点代表内容布局阶段，不是设备型号；阈值由实际内容承压复核。
- 320px 和 200% 缩放无页面级横向滚动。复杂图、表、代码只在有名称、可键盘聚焦的局部区域滚动，并提供可读替代。
- sticky 顶栏/目录必须设置锚点与焦点偏移；短视口取消或限制 sticky，不遮挡正文。

## 6. 基础交互契约

优先原生 `button`、`a href`、表单控件、`details/summary`。动作是按钮，导航是链接；禁止 clickable div、正 tabindex、无名称图标按钮和 placeholder-only label。

所有控件按实际场景定义 default、hover、active、focus-visible、disabled、loading。hover 只放在 `(hover:hover)`；active 不引起布局位移；disabled 使用原生语义并在控件外说明必要原因；loading 保留稳定标签/区域并给状态反馈。

焦点使用 `focus.width`、`focus.offset` 与 `focus-ring`，邻近背景对比达到 3:1；不移除浏览器焦点而无替代。键盘顺序与 DOM/视觉顺序一致。折叠内容有明显 cue；源码、答案、长附件默认关闭，核心机制可见。无 JS 时正文与原生折叠仍可读。

`motion.feedback` 用于短暂、可逆的交互反馈；`motion.state` 用于语义状态变化；`motion.ease` 是两类过渡共用的缓动。只在运动能解释反馈时使用；reduced-motion 取消非必要运动。

### 6.1 基础 UI 控件（已实现）

共享源为 `styles/controls.template.css`，构建生成 `styles/controls.css` 并内嵌 Showcase；`runtime/controls.js` 阻断 `aria-disabled` 按钮激活，并把标记 `data-value-output` 的原生 Select 当前选项同步到可见全文区域。所有可操作控件最小目标为 `control.min`，圆角为 `radius.control`；default、hover、active、focus-visible、disabled 按角色定义，hover 受 `(hover: hover)` 限定。

| 控件 | Accessible name / label | 键盘 | disabled / loading |
| --- | --- | --- | --- |
| Button | 可见文本即名称，使用原生 `button` | Enter / Space | 原生 `disabled`；loading 用 `aria-disabled="true"` + `aria-busy="true"` 保持焦点并阻断激活 |
| Icon Button | 原生 `button` + 描述动作的 `aria-label`；SVG 隐藏于辅助技术 | Enter / Space | 同 Button |
| Input | 显式 `label for`；placeholder 不是名称 | 原生编辑与 Tab | 原生 `disabled`；异步校验在关联状态区反馈 |
| Select | 显式 `label for`，原生 `select` | 原生选择、方向键与 Tab | 原生 `disabled`；异步选项在关联状态区反馈 |
| Checkbox | 原生 input 与 wrapping `label` | Space、Tab | 原生 `disabled`，标签同步弱化；不内置 loading，异步状态在外部状态区反馈 |
| Radio | 同名原生 radio、分组 `fieldset/legend` 与独立 label | 方向键切换、Tab 进出组 | 原生 `disabled`，标签同步弱化；不内置 loading，异步状态在外部状态区反馈 |
| Segmented | radio group 实现；`fieldset/legend` 命名，选项用独立 label | 方向键切换、Tab 进出组 | 原生 `disabled`；不内置 loading，异步状态在外部状态区反馈；选中另有下划线，不只靠颜色 |
| Status | 状态文字提供名称与第二线索；仅动态非紧急更新用 `role="status"` | 不进入 Tab 顺序 | 非操作控件，不定义 disabled/loading；等待用 `data-state="wait"` |
| Progress | 显式 label 以 `aria-labelledby` 关联原生 `progress`，可见数值用 output | 不进入 Tab 顺序 | 非操作控件；无 `value` 表示不确定进度 |

窄屏断点内 Input/Select 使用 `control.inputFont`（16px），其余控件保持 `control.font`；Workbench 输入也用独立的 `control.inputFont`。所有标签允许换行且控件以 `min-block-size` 增高。320px 下长标签不裁切，200% 缩放不限制页面缩放。

### 6.2 Disclosure、代码与表格（已实现）

共享源为 `styles/components.template.css`，构建生成 `styles/components.css` 并内嵌 Showcase。`.lds-disclosure` 使用原生 `details/summary` 和轻分隔；`data-kind="answer"` 标识 Answer Disclosure，不增加额外面板边界。源码、答案与长附件默认关闭，核心解释不得放入可收起区域，原生 Enter/Space、无 JS 和焦点行为不依赖运行时。

Code Block 使用 `pre.lds-code.lds-local-scroll`，保留原始空白。五列以上或其他超宽表格使用 `div.lds-table-scroll.lds-local-scroll` 包裹 `table.lds-table`，表头使用 `th scope="col"`。滚动区域必须有 `tabindex="0"`、`role="region"`、可访问名称，并通过 `aria-describedby` 关联可见滚动提示 `.lds-scroll-cue`。只滚动局部区域，不裁切代码、表格或隐藏内容，不添加复制按钮或 Markdown 引擎。

## 7. Figure / Diagram 契约（R3 实现）

Figure 共享壳包括：研究问题/标题、可选编号、图本体、图注、必要图例、来源/抽象状态。普通图留在 Reading；只有复杂内容进入 Wide。图题和图注贴近图，不重复边框，不强制图像拉伸铺满。

使用 `diagrams/figure.css` 的 `figure.lds-figure`，图像容器二选一，禁止叠加。多图对照用 `.lds-figure-grid`。

编号与 H3 放在 `.lds-figure-header` 同排，标题可自然换行，放大按钮位于右上。顶层 Figure 用 1px 顶线、22px 上内距及 36px 纵向间距；对照网格内子 Figure 不重复顶线。末尾 `figcaption` 先放短图注 `.lds-figure-caption`，再放默认收起的 `details.lds-figure-alternative`（“文字说明与来源”）；`aria-describedby` 指向短图注，不指向整个折叠内容。

- 正文图放在 Reading，`.lds-figure-media` 直接包裹 `img` 或内联 `svg`，最大宽度 100%，高度自动。P1 媒体容器使用白色背景、1px `figure-border`、12px 圆角、桌面 24px 上下内距，并与图注相隔 14px；紧凑视口为 14px 上下、5px 左右内距。短图注桌面居中、紧凑视口左对齐，说明摘要始终居中，说明行高 1.8。普通图无需滚动区或 Tab 停靠点。
- 只有必须保留原尺寸和空间关系的复杂图才在 Wide 使用 `.lds-figure-scroll`，提供 `tabindex="0"`、`role="region"`、具体 `aria-label` 和包含完整等价文字的原生 `details`。Wide 本身不保证足够宽，保持固定目录的安全间距。
- SVG 保留正确的 viewBox。按实际显示宽度复核标注、箭头、连线和图例。密集图优先拆分阶段、分行或改用纵向流程，见[插图接入](docs/integration.md#正文插图)。
- 离线放大是可选增强。引入 `styles/controls.css` 和 `runtime/figure.js` 后，图头尾端提供带可访问名称和可见焦点的“放大查看”本地 SVG 图标按钮，热区至少 44×44px。原生 dialog 默认适屏，显示本图图注和来源，切到原始尺寸后用方向键或触控在图内滚动。关闭、Esc 或点遮罩返回触发按钮，视口不变时恢复原阅读位置。没有脚本或浏览器不支持 dialog 时保留正文图和文字替代。

- 普通节点、连线与箭头标记分别使用图解中性色 `diagram-node`、`diagram-flow`、`diagram-marker`；判断节点叠加 `.lds-diagram-decision`，文字使用常规字重，即使同时为 current 也保持判断视觉。其他当前节点/路径用 architecture；异常 warning；等待 practice；成功 theory；进阶 extension。每种状态另有文字、线型或符号。
- `diagrams/figure.css` 的内部类以 `.lds-diagram-node[data-state]` 表达 current/success/wait/error/empty，以 `.lds-diagram-group` 表达分组，以 `.lds-diagram-flow`、`.lds-diagram-current`、`.lds-diagram-async`、`.lds-diagram-error` 组合关系线；时序生命线使用 `.lds-diagram-lifeline`，箭头标记使用对应 marker 类。状态机和生命周期复用状态节点，不另建领域状态类。
- 实线/虚线区分同步/异步或当前/背景，但具体含义必须在图例中说明；异常同时有点线和 `×`/“异常”文字，空状态同时有虚线框和“空”文字。箭头表达明确关系，未核实关系不画成事实。
- 多图、lane 和状态轨迹按内容自然分组；lane 高度由本分支内容决定，不与最长分支强制等高。长标签在 SVG 内主动分行并保留节点内边距；空/异常状态显示明确文字，不用空白或颜色代替解释。
- 示例必须标注“教学抽象”或真实来源；教学抽象不得伪装为实测证据。真实证据的名称、数值与关系由课程提供，共享 Showcase 不推断专业事实。
- 窄屏不得 `display:none` 删除唯一图解。选择可读缩放、真实窄版、局部横向滚动或等价静态替代；不能只留一句“桌面可见”。
- 共享视觉 token 和 Figure 壳；订单拓扑、Agent 生命周期、专业状态机与绘制算法由课程项目负责。

## 8. 教材与 Workbench 边界（Learning / Workbench 已实现）

实现入口为 `learning/learning.css`，组合原生 HTML 与 Foundations，不需要 JavaScript。组件可独立使用，不规定章节顺序、课程 ID、知识编号或固定证据字段。

- Guide 使用有标题的 `aside` 提供阅读提示；Objectives 使用列表；Mechanism 的核心解释直接可见，研究问题与局部对象分别使用 H3/H4。
- Guide 透明底、2px 左线与小标题；阅读列表标记使用共享强调色，Objectives 列表保留明确的项目间距。关键结论使用 `.lds-takeaway` 和 3px 左线，作者显式写入 `.lds-takeaway-label` 和 `<strong>` 核心句，解释与核心句同段且保持正文字重。两者均不按段落顺序或文案自动套用。
- Source Anatomy 与 Answer Disclosure 使用原生 `details/summary`，默认关闭；Summary 保留触控尺寸和可见焦点。长源码只在有名称、可聚焦的 `pre` 区域局部滚动。
- Evidence 使用 `figure`、`figcaption` 与课程提供的通用标签/值，状态与来源直接可见；不得把教学抽象写成实测证据。
- Comparison 使用自然重排的网格，复杂对照进入 Wide；Handout 使用 `article.lds-handout` 保持连续文章节奏；Review 使用列表组织问题，不与 Answer 强绑定固定数量。
- Lesson Navigation 使用有名称的 `nav` 和真实 `a href`；`rel=prev/next` 可选，不实现路由、历史存储或课程 manifest。

Workbench 表现层顺序：实验章节标题与简短问题 → 实验对象和当前步数 → 可视化运行画布 → 当前状态与解释 → 场景与可选预测 → 上一步/下一步/播放或暂停/复位 → 操作与预测反馈 → 场景对照表。进入实验首先看到观察对象，不显示重复研究标题、场景回显或冗余表单层级。默认静止，可暂停，改变参数和复位的语义清楚；真实证据与教学模拟分开。共享层不实现通用实验引擎，不拥有课程算法、状态定义或数据。

P1 面板与 Reading 同宽，使用单层轻边界、16px 桌面圆角、22px 内距和 16px 区域间距；紧凑视口为 12px 圆角、14px 内距和 12px 区域间距。画布使用 `workbench-canvas-bg`，对象横向排列，状态另有文字或符号。场景与预测优先双栏，小于等于 22.5rem 时单列；四个操作按钮等宽且保持 44px 目标，播放为主操作。解释和反馈保留稳定最小高度，状态切换不得移动操作区。表现层不为领域节点增加嵌套卡片。

重排沿用原控件与快照，若当前按钮在步进边界被禁用，焦点转到可用的步进按钮或复位。轨迹和指标中的连续标识符允许折行，但正常中文状态词不得逐字断行。保留行结构的代码使用 `.lds-code.lds-local-scroll`，状态矩阵使用 `.lds-table-scroll.lds-local-scroll` 包裹，均提供可访问名称、region 角色和键盘焦点，并通过 `aria-describedby` 关联可见提示 `.lds-scroll-cue`。

实现入口为 `workbench/workbench.css` 与 `workbench/workbench.js`。课程通过 `LearningWorkbench.create(root, { steps, interval, feedback, comparePrediction, onChange })` 提供有序快照、默认反馈、课程自己的预测匹配规则和画布渲染；`comparePrediction` 可选，只在终态且学习者已预测时调用。`steps` 只包含通用 `status`、`explanation` 及课程自有字段，共享控制器不解释课程字段。控制器只拥有上一步、下一步、播放/暂停、复位和 `replaceSteps` 快照替换，不执行课程算法。默认播放间隔为 1750ms。

- 状态使用 `initial/running/paused/wait/success/error/empty/changed/unknown`，状态文字与符号始终可见；预测表单与执行结果分区，教学模拟不得标为真实证据。
- 修改参数停止播放、回到第 0 步并清空预测；课程在场景变化时调用 `replaceSteps` 提供新快照。复位保留参数、清空预测与轨迹。
- 页面隐藏自动暂停；reduced-motion 禁用自动播放但保留步进。反馈通过 live region 表达，按钮保持原生键盘操作和可见焦点。
- 表现层用分隔线分组，只给必要画布保留单层边界；参数和指标自然重排，320px 与 200% 文本不得产生页面横溢。

## 9. Showcase 与验收

Showcase 本身使用共享系统，不做营销首页。组件页与两个完整参考页可独立离线打开：[Infrastructure](showcase/infrastructure.html) 与 [Agent Runtime](showcase/agent-runtime.html) 用不同教学抽象和章节组织展示组件组合，不是正式课程或固定课件模板。组件状态、压力用例和截图见 [Showcase 状态与压力索引](docs/audit/showcase-verification.md)。

Issue #28 的预览/修改前基准、独立代码审查和最终 Chromium 双参考页验收分别记录于 `docs/audit/p1-preview-audit.md`、`docs/audit/p1-code-review.md` 与 `docs/audit/p1-visual-acceptance-accepted.md`。这些仓库审计及截图不进入课程 Release 资产；历史 FAIL 记录仅用于追踪修复，不作为最终通过证据。

本轮按[双参考页连续滚动记录](docs/audit/v0.2.0-scroll.md)逐帧验证。固定视口下桌面目录 left 极差与各正文中心偏差均不得超过 1 CSS px。逐帧检查目录不遮挡内容、插图保持比例且位于正文内、当前项唯一且符合阅读位置。保留 [R5 综合验收与独立审查](docs/audit/r5-acceptance.md) 作为历史记录。

每个组件和完整页面检查 2560/1920/1440/1280/768/390/320px，必要时保存截图。验证中心轴、容器、目录、正文/图注、控件、长内容、320px、200% 字体/缩放、reduced-motion、离线 file://、确定性构建与版本完整性。键盘和焦点需真实操作；自动 axe/静态测试不能等同完整可访问性认证。

准备好 `unzip` 后，从干净检出执行 `npm ci`、`npx playwright install chromium` 和 `npm test`。自动验收覆盖七档视口、离线 `file://`、真实 Chromium 页面缩放与独立的 200% 文本重排；工程验收重建生成产物并校验本地候选 ZIP 和 SHA-256。不用截图相等代替语义或操作。结果按通过、失败、不适用、未验证记录，实体读屏和其他引擎单列。详见 [R5 回归记录](docs/audit/r5-regression.md) 和 [独立截图复核](docs/audit/r5-visual-review.md)。正式发布 v1.0.0 需独立授权。
