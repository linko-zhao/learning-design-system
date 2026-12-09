# R5 回归记录（#13）

## 干净检出复现

先安装 Node.js 22+ 和 `unzip`（发布回归解包用）。

```sh
npm ci
npx playwright install chromium
npm test
```

使用 Node.js 22+ 和锁定的 Playwright Chromium。Linux 缺少 Chromium 系统库时用 `npx playwright install --with-deps chromium`。安装可联网，浏览器用例直接加载本地独立 HTML，无需 Web 服务。`npm test` 依次运行静态校验、发布回归、浏览器回归；断言失败、缺失依赖或启动失败均非零退出，不能记为通过。用例失败时保留命令输出中的测试名、断言和实际值。

## 结果记录

记录词汇：**通过**＝已执行且满足断言；**失败**＝已执行但不满足；**不适用**＝场景不属于契约；**未验证**＝没有对应实测。截图记录独立于此，见 [人工复核](r5-visual-review.md)。

2026-12-09，Linux x64、Node.js 26.8.1、Playwright 1.65.2。从不含 `.git` 和 `node_modules` 的检出副本执行上述命令：静态检查通过；发布 2 项、Chromium 23 项通过，失败 0 项。

审查修正后复跑 `npm run check`、`npm run test:release`（2 项）和 `node --test tests/showcase.browser.mjs`（6 项），均通过。候选包的 `sha256sum -c` 和 `unzip -tq` 通过。

Issue #14 的发布回归可在支持用户和网络命名空间的 Linux 上断网复现：安装依赖后运行 `unshare -Urn npm run test:release`。断网范围包括校验、解包、构建及 Chromium `file://` 运行；用例同时比对跨时区的 ZIP 字节、检测篡改，并断言回滚恢复旧输出且历史 HTML 不变。

| 范围 | 可重复证据 | 结果 |
| --- | --- | --- |
| Token、对比度、静态语义 | `npm run check`；25 个固定色、41 组文字和 11 组非文字对比度、23 个渲染绑定；Chromium 回读正文前景和背景 | 通过 |
| 七档视口：2560/1920/1440/1280/768/390/320px | Chromium：Showcase 目录两态和四种容器同轴；Figure、Learning、Workbench 的几何及页面无横溢 | 通过 |
| DOM、键盘、焦点和关键状态 | Chromium：命名控件、错误修正、原生折叠和六列表格局部键盘滚动、目录深链和焦点恢复、工作台步进/暂停/复位 | 通过 |
| 图的可读性 | Chromium：实际 SVG 文字尺寸、窄屏保留、宽图局部键盘滚动和文本替代 | 通过 |
| 窄屏、200% 和 reduced-motion | Chromium：分别测根字号 200% 和真实标签页 200%；Chromium 159.0.8154.6 实测 CSS 视口 640 → 320px、DPR 1 → 2 | 通过 |
| 离线 `file://` | Chromium：有脚本的表单验证与无脚本阅读、原生折叠；不加载外部资源 | 通过 |
| 构建、完整性与退出码 | 从源文件重建并按字节比对；污染临时产物验证退出码 1；两次本地 ZIP、版本、文件、SHA-256、文档相对链接；在离线 Chromium 加载使用包内脚本的 vendor 页面并验证桌面与窄屏目录 | 通过；故意制造的过期产物按预期失败 |
| 禁用/加载状态用于静态图注、正文 | 不是控件，不造交互状态 | 不适用 |
| Firefox / Safari / 其他浏览器引擎 | 无引擎实测 | 未验证 |
| 实体读屏 | DOM、浏览器角色与 live region 断言不等于读屏结果 | 未验证 |
| 真实移动设备、完整 WCAG 2.2 AA、课程领域回归 | 不以自动化代替实机或认证；不修改课程测试 | 未验证 |
