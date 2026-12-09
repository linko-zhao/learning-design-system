# R3 Figure / Diagram 验证

日期：2026-12-08。范围：Issue #8、#9；共享 Figure 容器、图解内部视觉语言与通用 Showcase 压力示例。

## 已执行

- `npm run build && npm run test:browser:update`：25 个固定色、41 组文字对比度、11 组非文字对比度、21 个渲染颜色绑定、布局契约和确定性产物检查通过。
- `tests/figure.browser.mjs`：Chromium 5/5 通过。覆盖普通图、宽图、多图对照、分层状态机、时序/生命周期、离线 file://、200% 文字缩放和 reduced-motion。
- 2560/1920/1440/1280/768/390/320px：所有图保持可见，无页面级横向溢出；普通图、对照图及新增内部语言示例的 SVG 实际渲染文字不小于 14px。
- 长短 lane 使用 100/240 视图单位的自然高度；长标识符分行后保持在节点内。空状态有虚线框与“空”，异常有文字、叉号与点线，异步有虚线，不依赖颜色。
- 200% 文字缩放额外断言长标签仍在节点内；新增 SVG 外框以 rem 整体缩放，内部文字保持 viewBox 坐标单位。
- 已人工复核更新后的 `figure-320.png`、`figure-768.png` 与 `figure-1440.png`；七档截图及完整几何见 `figure-browser-check.json` 和 `screenshots/figure-*.png`。
- 320/390px：宽图溢出限制在局部区域；320px 实测 Tab 依次进入普通图、宽图、状态图、时序图和两幅对照图滚动区域，焦点轮廓至少 2px，ArrowRight 改变六处 `scrollLeft`。
- 七档视口均测量 Reading 图和介绍文字的中心轴，偏移不超过 1px；320px 超长技术图例标识符可断行且无页面溢出。
- 宽图文字替代可通过原生 `details/summary` 展开，无 JavaScript 依赖。
- 多图在 320px 为单列、1440px 为双列；图注不小于 14px，子图无重复边框。
- 200% 文字缩放下图保持可见且无页面溢出；reduced-motion 下图解无动画。
- 已人工复核 `figure-320.png` 与 `figure-1440.png`；七档截图及完整几何见 `figure-browser-check.json` 和 `screenshots/figure-*.png`。

## 未验证

- 未执行 Safari、Firefox、读屏器测试或完整 WCAG 认证。
- 未执行课程专业领域回归；本变更不迁移课程拓扑或绘图算法。
- 其余四档视口布局通过实时 DOM 几何断言；对应截图已捕获，但未逐张人工视觉复核。
