# R2 Basic Controls 实际验证

日期：2026-12-08。环境：Linux x64、omp managed Chromium 与 headless WebKit，直接打开本地 `showcase/index.html`。

## 已执行

| 检查 | 操作 | 实际结果 |
|---|---|---|
| 静态与完整测试 | `npm test` | 25 个固定色、41 组文字、11 组非文字、23 个颜色绑定、布局/控件契约和生成产物同步通过 |
| 七档几何 | 2560/1920/1440/1280/768/390/320px | 所有可用操作目标宽、高均至少 44px；无页面横溢；长 Segmented 标签不裁切；Reading 中心误差均为 0 |
| 移动字号 | 390px、320px computed style | Input/Select 均为 16px；桌面为 14px |
| 长 Select 当前值 | 320px 选择最长选项 | 可见全文区域同步为“包含一个很长选项标签的完整复习范围”，自然换行、无裁切或页面横溢 |
| 键盘 | Chromium 原生输入 | Button Enter 激活；Checkbox Space 切换；Radio/Segmented 方向键切换；Select 方向键选择；Input 可输入 |
| Loading | pointer、Enter、Space 与焦点检查 | 三种激活均被阻断，焦点保留；文字 `rgb(82,82,82)`、背景 `rgb(244,244,244)`、边界 `rgb(119,119,119)` |
| Focus / active | Chromium 键盘焦点、reduced-motion 下按下 | `focus-visible` 为 2px solid；Button、Icon Button、Segmented active 均使用 `rgb(47,47,47)`，不会被 hover/selected 覆盖 |
| Hover | WebKit `hover: hover`、`pointer: fine` | Button 与已选 Segmented 均从 default `rgb(69,69,69)` 变为 hover `rgb(56,56,56)`；Chromium 默认 `hover:none`，不错误套用 hover |
| 渲染边界对比度 | Chromium computed style，控件与相邻实际背景 | Button/Segmented 填充 9.186:1；Icon Button/Input/Select 边界 4.478:1；原生 Checkbox/Radio 边界 20.119:1，均达到 3:1 |
| Accessible names | Chromium accessibility tree | Button/Icon Button/Input/Select/Checkbox/Radio/Segmented 名称和 disabled 状态正确；Progress 名称为“复习进度”“检查进度”；静态 Status 不使用 live region |
| 200% 字体与缩放 | 320px 根字号 200%；640px CSS zoom 200% | 两种路径均无页面横溢，长标签不裁切 |
| Reduced motion | 模拟 `prefers-reduced-motion: reduce` | transition duration 为 0s，active 状态仍清晰 |
| 离线与错误 | 直接加载 `file://`，读取 console errors | 页面成功加载，CSS/JS 内嵌；无控制台错误 |
| 视觉复核 | 1440px、320px 实际截图 | 控件边界、状态、换行与中心轴可读；长标签未省略 |

截图：`screenshots/controls-1440.png`、`screenshots/controls-320.png`。

## 未验证与限制

Chromium 后台合成的 active 在过渡期间不推进计算颜色，因此 active 的最终颜色在 reduced-motion 下实测；hover 在 WebKit 实测。Safari/Firefox 桌面实机、iOS 真机缩放、实体读屏、完整 WCAG 2.2 AA 认证和课程领域回归未执行。
