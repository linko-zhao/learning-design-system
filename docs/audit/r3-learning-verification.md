# R3 Learning Components 验证

日期：2026-12-08。范围：Issue #10；教材专用组件公共表现层、Showcase Components 与 Reference 自由组合骨架。

## 已执行

- `npm run build && npm run test:browser:update`：25 个固定色、41 组文字对比度、11 组非文字对比度、21 个渲染颜色绑定、布局契约和确定性产物检查通过。
- 完整 Chromium 回归 10/10 通过，其中 `tests/learning.browser.mjs` 5/5 通过；既有 Figure 回归 5/5 通过。
- 无 JavaScript、离线 `file://` 下，Guide、Objectives、Mechanism、Source Anatomy、Evidence、Comparison、Handout、Review、Answer Disclosure、Lesson Navigation 均存在且可独立组合；Mechanism 正文直接可见，源码与答案默认关闭。
- Evidence 直接显示状态与“教学抽象”来源；Source Anatomy 用两个列表项连接表达式与等价解释；Reference 骨架复用有独立可访问名称的 Mechanism，不依赖页面脚本或固定章节顺序。
- 2560/1920/1440/1280/768/390/320px：展开源码与答案后仍无页面级横向溢出，Learning Components 内所有 Reading/Handout 组件中心轴偏移不超过 1px，折叠目标至少 44px。
- 320px Comparison 为单列，1440px 为双列且两块内容填满网格行、无空白预留列；320px 长源码只在有名称、可聚焦的局部区域滚动，长讲义标识符与 180 字符课程名自然断行，课程链接和页面均无横溢。
- 键盘实测 Enter 展开源码、Space 展开/收起答案、Tab 到达课程导航、Enter 跟随真实链接；Summary 焦点轮廓至少 2px，ArrowRight 改变源码区域 `scrollLeft`。
- 640px 视口配合 200% 根字号：Handout 字号实际为 34px，长源码保持局部滚动，折叠目标保持可用且无页面溢出；reduced-motion 下组件无动画。
- 已人工复核 `learning-320.png`、`learning-768.png` 与 `learning-1440.png`；七档截图与完整几何见 `learning-browser-check.json` 和 `screenshots/learning-*.png`。

## 未验证

- 未执行 Safari、Firefox、实体读屏器测试或完整 WCAG 认证。
- 未执行课程专业领域回归；本变更不迁移课程内容，不建立 manifest，也不实现 Workbench 执行逻辑。
- 其余四档视口通过实时 DOM 几何断言并捕获截图，未逐张人工视觉复核。
