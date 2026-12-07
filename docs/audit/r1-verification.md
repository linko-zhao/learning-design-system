# R1 实际验证记录

日期：2026-12-07。环境：macOS arm64、Node.js 24.13.0、omp managed Chromium。Showcase 从 `file://` 直接打开，页面 CSS 全内嵌。

## 已执行

| 检查 | 命令 / 操作 | 实际结果 |
|---|---|---|
| Token 与固定色 | `npm run check` | 通过：25 个固定色、41 组普通文字、11 组必要非文字（含图解中性色相对 page/surface）、21 个 Showcase CSS 颜色绑定、Reading/Handout/Wide 契约；100 个生成变量（元数据不输出为 CSS 变量） |
| 产物同步 | `node scripts/build.mjs --check`（由 check 调用） | 通过；100 个 Token 变量，CSS 与 Showcase 均由唯一来源生成 |
| 确定性 | 连续两次 `npm run build`，比较 Token CSS 与 Showcase SHA-256 | 两次一致；CSS `5d46d26737fd3be8d3d8ba07aa27dced0b8bfcd6dbe28637df1a487deeb7a126`；Showcase `37b1bbf4c997f2a0b6f3b978ef7517ed50012ae7d1e5d6d62cd03787ec3680dd` |
| 双项目审计 | 真实 Chromium 打开 main 上 02A 与 L01 | 已检查七档视口并保存桌面/移动截图和 JSON 几何 |
| Foundations 响应式 | 2560/1920/1440/1280/768/390/320px 全页截图与几何 | 全部无页面横溢；Reading、Handout、Wide、Workbench 中心均等于 viewport/2 |
| 实际颜色对比度 | Chromium computed styles 与相邻背景 | 13 组文字最小 5.50:1；9 组必要非文字最小 4.48:1；原始结果保存在 JSON |
| 离线 | Showcase `file://`，Chromium offline context | 页面加载；无外部 HTTP(S) 请求 |
| 键盘跳过链接 | Tab 聚焦、Enter 激活首个跳转链接 | `outline: solid 2px` 可见；焦点移动至 `main#foundations`，`location.hash` 为 `#foundations` |
| 200% 文字 | 320px 视口、根字号 32px | 图标样例换行，保持在卡片内；页面和后代无横向溢出 |
| 200% 浏览器缩放 | Chromium View → Zoom In 至 200%（1440→720 CSS px） | documentWidth/bodyWidth 均 720；`pre` client/scrollWidth 均 686；后代无横溢 |
| reduced-motion | 比较 no-preference 与 reduce | reduce 匹配；`transition-property` 从 `all` 变为 `none`，无控制台/page errors |
| 人工视觉复核 | [2560px](screenshots/foundations-2560.png) 至 [320px](screenshots/foundations-320.png) 七张全页图 | 已查看窄屏、紧凑屏和桌面截图；颜色、文字、尺度与容器自然重排 |

原始结果：[foundations-browser-check.json](foundations-browser-check.json)。Showcase 所有截图：[screenshots/foundations-*.png](screenshots/)。

## Token 角色审查

- 102 个叶节点中，`name`/`version` 是元数据，不生成 CSS 变量；保留 JSON 元数据和 100 个样式变量。25 个固定色值全部不变，未新增颜色值或色阶。
- 保留已有中性色、教学语义及 `action`/`link`/`focus`/`control` 命名：R0 双项目审计记录了这些角色的消费者；Foundations 直接使用链接、焦点与控件边界，不实现 R2 动作控件。
- `state.*` 是成功/等待/错误/未知/运行的语义别名，复用现有色值；本轮验证其成对文字对比度。`graph.neutral` 保留为单一中性图形色，已用于 Showcase 尺寸示意，不扩展空色阶；教学图解消费留待 R3。
- `layout.toc`/`layout.tocGap` 是 R2 独立目录约束，R1 不实现目录。`breakpoint.compactNavigation` 供 Showcase 构建时媒体查询使用；`wideNavigation` 定义桌面目录阈值，`narrow` 定义窄屏重排阈值，分别对应不同内容布局阶段。
- `motion.feedback` 表示短暂可逆反馈，`motion.state` 表示语义状态变化，`motion.ease` 是共用曲线。三者作为共享组件的跨课程契约保留；R1 默认静止，无动画组件消费。
- `border.default`/`strong`/`control` 分别用于普通分隔、强调边缘、必要控件边界；`font.weight.*` 与 `font.leading.*` 按正文/讲义/标题/辅助/代码角色组合。区分规则见 DESIGN，不复制 Token 值。
- 字体、间距、圆角、边框、控件、图标与核心布局角色由 Foundations/Showcase 直接使用。未发现需重命名的现有角色。

## 未执行 / 待后续

- R2–R6 组件、完整 Diagrams/Workbench、双 Reference Pages 和课程正式接入均未实施。
- Safari、Firefox、真实移动设备、实体读屏、完整 WCAG 2.2 AA 认证未验证。
- 200% 字体放大（320px）和 Chromium 200% 页面缩放（1440 CSS px 初始视口缩至 720）均实测；macOS 系统缩放未单独验证。
- Foundations 没有动画或复杂交互，因此未做动画反转、完整键盘任务流、组件状态和极端领域数据验证。
- 课程教学事实、Go/Redis 模型及真实实验不在本轮重跑范围。
- v1.0.0 未发布；0.1.0 仅表示本地/主分支基础草稿。
