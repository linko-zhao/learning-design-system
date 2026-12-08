# R3 Figure 验证

日期：2026-12-08。范围：Issue #8；仅共享 Figure 容器与通用 Showcase 示例。

## 已执行

- `npm run build && npm test`：25 个固定色、41 组文字对比度、11 组非文字对比度、21 个渲染颜色绑定、布局契约和确定性产物检查通过。
- `tests/figure.browser.mjs`：Chromium 4/4 通过。覆盖普通图、宽图、多图对照、离线 file://、200% 文字缩放和 reduced-motion。
- 2560/1920/1440/1280/768/390/320px：所有图保持可见，无页面级横向溢出；普通图与对照图 SVG 实际渲染文字不小于 14px。
- 320/390px：宽图溢出限制在局部区域；320px 实测 Tab 依次进入普通图与宽图滚动区域，焦点轮廓至少 2px，ArrowRight 改变两处 `scrollLeft`。
- 七档视口均测量 Reading 图和介绍文字的中心轴，偏移不超过 1px；320px 超长技术图例标识符可断行且无页面溢出。
- 宽图文字替代可通过原生 `details/summary` 展开，无 JavaScript 依赖。
- 多图在 320px 为单列、1440px 为双列；图注不小于 14px，子图无重复边框。
- 200% 文字缩放下图保持可见且无页面溢出；reduced-motion 下图解无动画。
- 已人工复核 `figure-320.png` 与 `figure-1440.png`；七档截图及完整几何见 `figure-browser-check.json` 和 `screenshots/figure-*.png`。

## 未验证

- 未执行 Safari、Firefox、读屏器测试或完整 WCAG 认证。
- 未执行课程专业领域回归；本变更不迁移课程拓扑或绘图算法。
- 其余五档截图由自动几何断言检查，未逐张人工视觉复核。
