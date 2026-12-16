# Changelog

## 0.3.0

- #27 统一正文和讲义宽度，更新目录、引导问题、关键结论、图注与图解放大入口。修正单选和复选控件与标签首行的垂直对齐。

- #28 P1 统一靛蓝强调色、章节编号和阅读节奏；Figure 增加白色边界媒体容器。Workbench 改为对象与画布优先，支持可选预测锁定、1750ms 播放和稳定操作区；双参考页保留各自队列与定稿语义。紧凑视口提供短课名、实验直达和原生章节 Select，无 JS 保留原生目录。

[0.3.0 发布说明与迁移建议](docs/releases/v0.3.0.md)

## 0.2.0

- #20、#21 目录使用圆角链接卡片。页壳支持中文与百分号编码的章节锚点。桌面目录仅纵向吸附，正文同轴，横向空间不足时工作台和宽内容在容器内重排。
- #22、#23 普通图改用等比媒体容器，可选离线放大查看。原始尺寸模式允许图内滚动，关闭后恢复焦点。
- #24 工作台按实际可用宽度分列，步进边界保留可用焦点。
- #26 增加[逐帧滚动回归](docs/audit/v0.2.0-scroll.md)和五个独立负样本，覆盖目录横移、SVG 超宽、整幅图超宽、目录隐藏和当前链接隐藏。[版本说明](docs/releases/v0.2.0.md)列出接入变化与验证边界。

## 0.1.0

首个供课程仓库固定引用的版本。版本范围、资产和已验证环境见 [v0.1.0 发布说明](docs/releases/v0.1.0.md)。

- Page Shell 支持独立内嵌，目录在宽图、表格和工作台经过时向外让位，并保留阅读中心轴和焦点。

- R5：加入 Infrastructure 和 Agent Runtime 独立离线参考页；长页的活动深链在跨断点重排后仍定位原章节，读者滚离后不再拉回。

- R5：候选 ZIP 生成 Vendor 锁文件样例；课程可离线验证固定 Release 的摘要，在不改写历史 HTML 的情况下升级或回滚。

- R5：将原生 200% 页面缩放、目录焦点恢复、干净构建与候选 ZIP/SHA-256 纳入可重复回归；独立记录截图复核与未验证范围。

- Showcase：补齐可操作的标题检查、无脚本说明与长轨迹，新增状态、压力验证和截图索引。

- R2：实现原生 Disclosure/Answer Disclosure、Code Block、Table 与局部滚动提示；源码和答案默认关闭，代码与五列以上表格使用有名称、可键盘聚焦的独立滚动区域。
- R2：实现 Button、Icon Button、Input、Select、Checkbox、Radio、Segmented、Status 与 Progress；统一 44px 目标、完整状态、原生键盘交互、loading 激活阻断和窄屏 16px 输入字号。

- R2：实现轻 Header、Hero、sticky/响应式原生目录、唯一当前章节、深链接和移动键盘交互；短视口取消 sticky，目录两态保持正文中心轴。
- R2：实现 Page Shell、独立原生目录与 Reading/Handout/Wide/Workbench 同轴容器；目录两态不移动正文，长表格使用有名称的局部滚动区域。
- R3：实现 Workbench 公共 DOM/CSS 与快照播放控制，覆盖初始、执行、暂停、等待、成功、失败、空数据、参数变化和复位；预测与教学模拟结果分离。
- 增加页面隐藏自动暂停、reduced-motion 步进替代、七档视口、键盘、长内容、极端参数和 200% 文本测试及截图。

- R3：实现 Guide、Objectives、Mechanism、Source Anatomy、Evidence、Comparison、Handout、Review、Answer Disclosure 与 Lesson Navigation 的共享 HTML/CSS 表现层及 Reference 组合骨架；源码和答案使用无 JS 原生折叠。
- 增加教材组件七档视口、中心轴、长内容、键盘、焦点、200% 根字号、离线和 reduced-motion 测试及截图。
- R3：定义图解节点、分组、关系线、状态机、时序与生命周期的共享视觉类；增加长短分支、长标签、空/异常和同步/异步压力示例。
- R3：实现 Figure 壳、普通/SVG/宽图、多图对照、图例与文字替代；窄屏保留图和原始文字尺寸，局部滚动支持键盘与可见焦点。
- 增加七档视口 Chromium 几何、SVG 字号、页面溢出、局部滚动、键盘和图注测试及截图。
- R2：收敛 Reading/Handout、标题、段落与章节间距，增加共享 Section 和图注样式；Reading 英文行长收敛至 60–75 字符级。

### R0/R1 基础建设

- 审计 MBI 与 MAR 最新 main 的规范、实现、Issues 和实际页面。
- 保存七档视口几何与桌面/移动截图，建立设计差异矩阵。
- 确定原生、离线、Release + Vendor + Build-time Inline 架构。
- 建立唯一 Token JSON、确定性生成和固定色/对比度校验。
- R1：完整展示颜色角色，扩展语义对比度检查，并从生成 CSS 中排除元数据变量。
- 编写初始 DESIGN、AGENTS 和最小 Foundations Showcase。
