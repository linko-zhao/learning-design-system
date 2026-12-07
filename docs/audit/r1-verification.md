# R1 实际验证记录

日期：2026-12-07。环境：macOS arm64、Node.js 24.13.0、omp managed Chromium。Showcase 从 `file://` 直接打开，页面 CSS 全内嵌。

## 已执行

| 检查 | 命令 / 操作 | 实际结果 |
|---|---|---|
| Token 与固定色 | `npm run check` | 通过：25 个固定色、11 组普通文字、2 组必要非文字、Reading/Handout/Wide 契约 |
| 产物同步 | `node scripts/build.mjs --check`（由 check 调用） | 通过；102 个生成 token，无过期产物 |
| 确定性 | 连续两次 `npm run build`，`cmp` Showcase | 通过，字节相同 |
| 双项目审计 | 真实 Chromium 打开 main 上 02A 与 L01 | 已检查七档视口并保存桌面/移动截图和 JSON 几何 |
| Foundations 响应式 | 2560/1920/1440/1280/768/390/320px 全页截图与几何 | 全部无页面横溢；Reading、Handout、Wide 中心均等于 viewport/2 |
| 离线 | Showcase `file://`，offline context | 无外部 HTTP(S) 请求；页面和交互可读 |
| 键盘焦点 | Tab 到首个跳转链接 | `outline: solid 2px`，焦点可见 |
| 200% 文字 | 320px 视口、根字号 32px | 页面宽仍为 320px，无横向溢出 |
| reduced-motion | 浏览器 reducedMotion=reduce | media query 生效，无控制台/page errors |
| 人工视觉复核 | [1440px](screenshots/foundations-1440.png)、[390px](screenshots/foundations-390.png) 等七张全页图 | 已查看；灰度、标题、间距、色板和容器在窄屏自然重排 |

原始结果：[foundations-browser-check.json](foundations-browser-check.json)。Showcase 所有截图：[screenshots/foundations-*.png](screenshots/)。

## 未执行 / 待后续

- R2–R6 组件、完整 Diagrams/Workbench、双 Reference Pages 和课程正式接入均未实施。
- Safari、Firefox、真实移动设备、实体读屏、完整 WCAG 2.2 AA 认证未验证。
- 200% 项实测的是 200% 根文字大小，不是操作系统或浏览器 UI 缩放；后续仍需浏览器缩放等效视口。
- Foundations 没有动画或复杂交互，因此未做动画反转、完整键盘任务流、组件状态和极端领域数据验证。
- 课程教学事实、Go/Redis 模型及真实实验不在本轮重跑范围。
- v1.0.0 未发布；0.1.0 仅表示本地/主分支基础草稿。
