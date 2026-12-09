# R2 Layout 实际验证

日期：2026-12-08。环境：Linux x64、omp managed Chromium。Showcase 通过 `file://` 离线打开。原始几何见 [layout-browser-check.json](layout-browser-check.json)。

## 已执行

| 检查 | 操作 | 实际结果 |
|---|---|---|
| 完整静态测试 | `npm test` | 通过：25 个固定色、41 组文字、11 组非文字、21 个颜色绑定、共享布局断点、布局契约与生成产物同步 |
| 共享中心轴 | 2560/1920/1440/1280/768/390/320px，另测 1200px | 八档 Reading/Handout/Wide/Workbench 中心均等于 viewport/2；章节导读也在 Reading 轴 |
| 目录两态 | 每个视口展开、收起原生 `details` | 桌面正文 x/y 均不位移，目录不与 Reading 导读或首组 Wide 内容相交；窄屏只发生自然纵向重排，水平中心不变 |
| 1200/1280 防碰撞 | 实测目录宽度及与导读、色板的矩形相交 | 1200px 目录收窄至 208px；1280px 为 232px；无内容重叠 |
| 页面与局部溢出 | 每档比较 document/viewport 与滚动区域 client/scroll 宽度 | 页面无横向溢出；320px 长 ID 区域 client 258px、scroll 639px，表格区域 client 260px、scroll 768px |
| 200% 等效缩放 | 1440 物理像素对应 720 CSS px | document 720px；四容器中心 360px；长 ID 和表格仅局部滚动 |
| 200% 字体 | 320px 视口临时设置根字号 200% | 根字号 32px，document 保持 320px，无页面横溢 |
| 键盘与焦点 | Space 切换 `summary`，方向键滚动长 ID 区域 | 目录收起且正文中心保持 160px；焦点轮廓为 solid；局部 scrollLeft 34px |
| 离线与视觉复核 | `file://`、请求/错误记录、全页截图 | 无外部请求、无浏览器错误；复核桌面、1200px 边界与窄屏截图 |

截图：`screenshots/layout-{2560,1920,1440,1280,1200,768,390,320}.png`。

## 未验证

浏览器原生缩放快捷键在 headless Chromium 中未改变缩放级别，因此只验证了 200% 等效 CSS 视口和 200% 字体，未宣称真实浏览器 200% 缩放通过。Layout 未新增动画或过渡，reduced-motion 对本变更为不适用；Foundations 的 reduced-motion 检查沿用既有验证。Safari、Firefox、真实移动设备、实体读屏和完整 WCAG 2.2 AA 认证未执行；课程接入、目录跟踪、真实 Workbench 行为和课程领域回归不在本 Issue 范围。
