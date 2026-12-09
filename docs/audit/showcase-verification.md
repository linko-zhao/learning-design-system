# Showcase 状态与压力索引（#12）

直接打开 [`showcase/index.html`](../../showcase/index.html)，使用页面目录或下表锚点。示例均为合成内容，不是课程证据。截图按对应的状态取证，并不代替操作验证。

| 示例入口 | 可达状态 / 操作 | 压力场景与截图 |
| --- | --- | --- |
| [Foundations](../../showcase/index.html#color-title) · [排版](../../showcase/index.html#type-title) · [尺寸](../../showcase/index.html#space-title) | 色板、标题层级、正文/讲义/图注/代码角色、间距、圆角、图标。纯展示，无禁用或加载。 | 混排、长标题、长标识符：[320px](screenshots/foundations-320.png) · [排版 320px](screenshots/typography-320.png) |
| [Header、目录与四类容器](../../showcase/index.html#layout-title) | 展开/收起原生目录；用键盘选章节，窄屏自动收起并聚焦目标；关闭 JS 时仍可展开和跳转。 | 七档同轴；目录 [1440 展开](screenshots/showcase-directory-1440-open.png) / [收起](screenshots/showcase-directory-1440-closed.png)，[320 展开](screenshots/showcase-directory-320-open.png) / [收起](screenshots/showcase-directory-320-closed.png) |
| [Button / Icon Button / Input](../../showcase/index.html#demo-actions-title) | Tab 查看焦点；两种按钮都能检查标题。留空或只填空白提交看错误，再输入标题看成功。旁边保留真正禁用与不可激活的加载样例；支持悬停的设备可试 hover/active。 | 长标题、空值、错误与修正、减少动态效果：[320px + 200% 文字错误态](screenshots/showcase-controls-error-320-text200.png) |
| [Select / Checkbox / Radio / Segmented](../../showcase/index.html#demo-select) | 原生选择与禁用状态。Select 选择最长选项，查看完整当前值；Checkbox 用 Space、Radio 与 Segmented 用方向键。无 JS 时原生选择仍可用，不显示会过期的同步文字。 | 长选项、长标签与禁用项同列见[控件压力图](screenshots/showcase-controls-error-320-text200.png)。此前的悬停、触控尺寸与移动输入记录见 [R2 控件验证](r2-controls-verification.md)。 |
| [Status / Progress](../../showcase/index.html#components-title) | 静态状态有成功、等待、错误、运行和未知；标题检查提供动态文字。Progress 有确定值和不确定值。两者不是动作控件，无禁用态。 | 同见[控件压力图](screenshots/showcase-controls-error-320-text200.png)。 |
| [Disclosure / Answer / Code / Table](../../showcase/index.html#content-components-title) | 核心解释常显，源码和答案可原生开合；焦点移入代码或表格即可横向滚动，关闭 JS 仍可操作。 | 长不可断行代码与六列表：[320px](screenshots/content-components-320.png) · [R2 验证](r2-content-components-verification.md) |
| [Learning / Reference](../../showcase/index.html#learning-components) | Guide、Objectives、Mechanism、Evidence、Comparison、Handout、Review 为静态阅读；Source Anatomy 与 Answer 可原生开合，Lesson Navigation 用真实链接。[Reference](../../showcase/index.html#learning-reference) 复用这些组件，不是完整课页。 | 长源码、混合内容、讲义和导航重排：[320px](screenshots/learning-320.png) · [验证及七档截图](r3-learning-verification.md) |
| [Figures / Diagrams](../../showcase/index.html#diagrams) | 普通图、Wide、多图对照、状态机、时序与生命周期；当前/背景、同步/异步、成功、等待、空、异常。图常显，可键盘滚动宽图并展开等价文本。 | 长短分支、长标签、空/异常，在 320px 不隐藏图：[320px](screenshots/figure-320.png) · [验证及七档截图](r3-figure-verification.md) |
| [Workbench](../../showcase/index.html#workbench-matrix-title) | 默认静止；步进进入等待、成功、失败、空或未知。播放/暂停、复位、参数变化与禁用原因见页内矩阵。输入 0 或 100000 检查边界；选择“长轨迹与未知状态”并步进。无 JS 可读初始画布和矩阵，控制禁用。 | [默认 320px](screenshots/workbench-320.png) · [长轨迹 320px + 200% 文字](screenshots/showcase-workbench-long-320-text200.png) · [浏览器验证数据](workbench-browser-check.json) |

## 复现

- `npm run check`：固定色、对比度、共享契约及生成产物同步。
- `npm test`：运行 Chromium 浏览器用例，直接加载离线 `file://`；目录两态在 2560/1920/1440/1280/768/390/320px 对齐且页面无横溢。320px + 200% 根字号覆盖控件反馈、无脚本原生阅读路径和长工作台；减少动态效果保留步进、取消加载旋转。Figure、Learning、Workbench 的组件用例覆盖更多状态，详见各组验证记录。
- 原生页面缩放、构建及候选发布包的自动化结果见 [R5 回归记录](r5-regression.md)。[人工截图复核](r5-visual-review.md) 与自动断言分开。
- `SHOWCASE_UPDATE_ARTIFACTS=1 node --test tests/showcase.browser.mjs`：只更新本索引新增的 Chromium 截图。旧图是对应组件当时的专项记录。
- 原生页面缩放：Chromium 159 离线 `file://`，浏览器标签通过 `chrome.tabs.setZoom(2)` 设置并回读 200%（不是 CSS 或根字号模拟）。640 CSS px、DPR 1 变为 320 CSS px、DPR 2；实测空标题错误与修正、最长选项、未知预测和 12 项轨迹，无页面横溢。可用 Chromium 菜单调整页面缩放后执行上表操作复现。

未验证：Safari/Firefox 实机、实体读屏、完整 WCAG 认证及课程领域回归。静态组件不硬造交互、禁用、错误或空态。
