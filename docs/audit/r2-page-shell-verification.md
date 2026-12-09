# R2 Header 与 Responsive TOC 实际验证

日期：2026-12-08。环境：Linux x64、omp managed Chromium。原始七档几何见 [page-shell-browser-check.json](page-shell-browser-check.json)。

## 已执行

| 检查 | 操作 | 实际结果 |
|---|---|---|
| 静态与完整测试 | `npm run check` / `npm test` | 25 个固定色、41 组文字、11 组非文字、22 个颜色绑定、布局契约和生成产物同步通过 |
| 七档两态 | 2560/1920/1440/1280/768/390/320px，目录展开与收起 | 14 组 Reading/Handout/Wide/Workbench 中心误差均为 0；无页面横溢；目录与 Reading、Wide、Workbench、色板及 Token 网格均无交叠 |
| 当前章节与滚动 | 正向、反向、直接跳转、快速到页尾 | 始终仅一个 `aria-current="location"`；短末章在页底正确选中 |
| Deep link 与 sticky | 打开 `#layout-title` | hash 与当前项一致；1440px sticky 顶位置 80px；目标获得焦点 |
| 移动键盘 | 390px 下 Space/Enter 展开，Esc 关闭，Enter 选择链接 | 初始收起；Esc 后焦点回 `summary`；选择后关闭、目标标题聚焦；hash 新增一条 history；跨到桌面断点恢复展开 |
| 短视口 | 1440×500 | Header 为 static，目录为 absolute，无 sticky 遮挡和高度限制 |
| 长目录 | 1440×700，向目录加入 30 个测试项 | 目录 clientHeight 603px、scrollHeight 1200px、overflow auto；页面无横溢 |
| 200% 字体 | 320px 视口、根字号 200% | computed 32px；页面保持 305px clientWidth，无页面横溢；动态 Header 高度与锚点偏移一致，深链接当前项正确 |
| 200% 等效缩放 | 1440 物理像素对应 720 CSS px | document/clientWidth 均 705px（含滚动条），Reading 中心不变，无页面横溢 |
| Reduced motion | 模拟 `prefers-reduced-motion: reduce` | scrollBehavior auto、animation none、transition 0s |
| 无 JS | Chromium 禁用 JavaScript 后加载 | 原生目录默认展开，4 个链接和完整正文可读 |
| 视觉复核 | 1440px 桌面展开、390px 移动展开 | Header/Hero/目录/正文层级清楚，无目录覆盖内容 |

截图：`screenshots/page-shell-1440-open.png`、`screenshots/page-shell-390-open.png`。

## 未验证与限制

受管 Chromium 无法访问宿主的 `file://` 路径（`ERR_FILE_NOT_FOUND`），本次未宣称真实 file:// 通过；Showcase 的 CSS/JS 均内嵌且无远程依赖。真实浏览器原生 200% 缩放未执行，只测 200% 字体与 720 CSS px 等效视口。Safari、Firefox、真实移动设备、实体读屏、完整 WCAG 2.2 AA 认证和课程领域回归未执行。
