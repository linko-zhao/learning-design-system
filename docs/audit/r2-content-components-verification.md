# R2 Disclosure、Code Block 与 Table 实际验证

日期：2026-12-08。环境：Linux x64、omp managed Chromium，直接打开本地 `showcase/index.html`。

## 已执行

| 检查 | 操作 | 实际结果 |
|---|---|---|
| 静态与完整测试 | `npm test` | 固定色、对比度、Disclosure/滚动区域公开 DOM 契约和生成产物同步通过 |
| Disclosure 键盘 | 聚焦答案 summary，按 Enter、Space | Enter 展开、Space 收起；使用原生交互，无组件 JavaScript |
| 无 JS | 禁用 JavaScript、重新加载、按 Enter | 答案正常展开，核心解释仍直接可见 |
| 可见焦点 | 键盘输入后聚焦 summary | 焦点位于 summary；outline 为 2px solid `rgb(73, 89, 103)` |
| 长代码 | 390px 展开源码，聚焦代码区域并按方向键 | `scrollLeft` 从 0 增至 40；原始空白保留，页面不滚动 |
| 六列表格 | 390px 聚焦表格区域并按方向键 | `scrollLeft` 从 0 增至 40；页面不横向滚动 |
| 七档视口 | 2560/1920/1440/1280/768/390/320px | 页面 `scrollWidth` 均等于视口宽度；Reading 中心误差均为 0；summary 最小高度 44px |
| 普通表格 | 320px 插入带长正文的两列 `table.lds-table` | 表格与容器均宽 288px，正文换行且页面无横溢； intrinsic 宽度只用于局部滚动表格 |
| 局部溢出 | 390/320px 几何 | 代码区域宽 356/286px、内容宽 884px；表格区域宽 358/288px、内容宽 523px，溢出留在局部 |
| 可访问名称与替代 | 读取 region 名称、`aria-describedby` 和可见文字 | 代码与表格均有独立中文名称、可见滚动说明及等价说明；提示使用 Support 字重 |
| 200% 字体 | 320px 下根字号 200% | 页面宽保持 320px，无页面横溢；Header 允许换行 |
| 200% 浏览器缩放 | 640px 物理窗口对应 320 CSS px、DPR 2 | 页面宽保持 320 CSS px，紧凑导航媒体查询生效，无页面横溢 |
| Reduced motion | 模拟 `prefers-reduced-motion: reduce` | Disclosure transition duration 为 0s，交互与焦点仍可用 |
| 离线与错误 | `file://` 加载并读取浏览器错误 | 页面成功加载，无控制台错误 |
| 视觉复核 | 320px 组件截图、1440px 全页截图 | 轻分隔、代码、表格和滚动提示可读，无内容裁切 |

截图：`screenshots/content-components-320.png`、`screenshots/content-components-1440.png`。机器结果：`content-components-browser-check.json`。

## 未验证与限制

Safari/Firefox 桌面实机、iOS 真机缩放、实体读屏、完整 WCAG 2.2 AA 认证和课程领域回归未执行。未实现复制按钮：Issue 仅要求真实需要时提供，本次 Showcase 无该需求；未实现通用 Markdown 引擎。
