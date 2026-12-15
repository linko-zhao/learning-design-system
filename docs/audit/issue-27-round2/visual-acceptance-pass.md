# Issue #27 D5 独立最终视觉验收

## 结论：PASS（限定本次视觉验收范围）

六个视口的 13 个区域均有可读的 preview P0 / before / after 三层视觉证据。其他区域采用六份独立视口报告的逐区域观察；本次重新采集后，亲自逐张查看六视口最新 figure、review 的三层图，以及 1440 takeaway、1440/390 code 中与原失败重叠的区域。两项修正均通过，六份旧报告中没有其他未解决的 FAIL；未见本次目标区域新增视觉差异。报告中的内容、DOM 和临时页头差异仍然存在，不是逐像素复刻结论。

**纠正早期字重推测：** 不以父 `<g>` 的 650 作为 P0 或最终目标。现在直接测量实际 SVG `<text>`：六视口 preview P0 与 infrastructure 的“检查容量”均为 `fontWeight: 400`；视觉上 after 与 P0 均为常规字重，before 明显更粗。此前曾把 650 误作目标的结论已被本次直接文字测量纠正。六视口两侧两个复习 `li::marker` 均为 `rgb(100, 122, 191)`；图中 after 的蓝色序号与 P0 对应、正文保持深色。选择器、文字、每个 marker 及各视口实测值见 [final-text-check.json](final-text-check.json)。

## 六视口 × 13 区域覆盖

P：引用对应视口独立报告中原有逐图通过的观察；R：本次实际复看最新三层图并通过。旧报告记录的是当时的 after，保留历史结论，不代表最新截图。

|视口|top|introduction|guide|objectives|mechanism|takeaway|figure|caption|handout|code|review|toc|toc-hover|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|[1920×1080](visual-1920.md)|P|P|P|P|P|P|R|P|P|P|R|P|P|
|[1440×900](visual-1440.md)|P|P|P|P|P|R|R|P|P|R|R|P|P|
|[1366×768](visual-1366.md)|P|P|P|P|P|P|R|P|P|P|R|P|P|
|[768×1024](visual-768.md)|P|P|P|P|P|P|R|P|P|P|R|P|P|
|[390×844](visual-390.md)|P|P|P|P|P|P|R|P|P|R|R|P|P|
|[375×812](visual-375.md)|P|P|P|P|P|P|R|P|P|P|R|P|P|

旧报告的 FAIL 均为 decision 常规字重或 review marker，1440 takeaway/code 与 390 code 为同一问题的重叠截图。本次复看这些重叠图后通过。1440 和 375 的 takeaway 图定位在图开头，结论卡另由 mechanism 证据覆盖。桌面为目录与正文分列；768 与手机为单列、折叠目录；各区域具体原始观察见对应报告。

## 证据索引与方法

- 权威预览 `/Users/linko/Downloads/LDS-P0-preview.html`；正式离线 HTML：[infrastructure](../../../showcase/infrastructure.html)、[agent-runtime](../../../showcase/agent-runtime.html)、[index](../../../showcase/index.html)。Chromium 159.0.8154.6，`file://`、offline、DPR 1；每个视口重新启用并断言 P0。
- [最终差异矩阵](visual-difference-matrix-final.md)、[最新 metrics 和交互缩放数据](metrics-after.json)、[冻结 before metrics](metrics-before.json)、[实际文字和 marker 检查](final-text-check.json)。矩阵本身未覆盖 SVG 文字和 `::marker`，这两项由单独的直接测量及图片判断，不能从父节点推断。
- 三组原图分别为 `after-preview-{视口}-{区域}.png`、`before-{视口}-{区域}.png`、`after-after-{视口}-{区域}.png`；冻结 preview 另为 `preview-{视口}-{区域}.png`。`readable-{视口}-{区域}.png` 的三层自上而下为冻结 preview P0、冻结 before、本次 after；共 78 组，文件名中的视口和区域对应上表。示例：[1920 figure](readable-1920x1080-figure.png)、[1440 takeaway](readable-1440x900-takeaway.png)、[1366 review](readable-1366x768-review.png)、[768 figure](readable-768x1024-figure.png)、[390 code](readable-390x844-code.png)、[375 review](readable-375x812-review.png)。采集保留冻结 preview/before。
- MAR（infrastructure）是与 P0 同内容区域的对照；MBI（agent-runtime）检查共享视觉语言，不把不同领域内容当作同页像素对照。六份报告已查看 agent/index 各视口 top，1366 和 390 的 agent 13 区域亦有逐图观察；本次另查看最新 [agent 1366 figure](after-agent-1366x768-figure.png)、[review](after-agent-1366x768-review.png)、[agent 390 figure](after-agent-390x844-figure.png)、[review](after-agent-390x844-review.png)：决策框、节点和蓝色序号清楚，领域内容及复习结构不同。index 仅覆盖各视口 top。

## 最新缩放、交互与离线结果

从仓库根目录依次运行 `node docs/audit/issue-27-round2/acceptance-after.mjs`、`node docs/audit/issue-27-round2/independent-zoom.mjs`、`node docs/audit/issue-27-round2/independent-interactions.mjs`、`node docs/audit/issue-27-round2/matrix-after.mjs`，然后 `PYTHONPATH=/tmp/lds-pillow python3 docs/audit/issue-27-round2/readable-crops.py`；成功生成 78 组三层裁切。

- **真实页面 200% 缩放**：Chromium 扩展使用 `chrome.tabs.setZoom(..., 2)`，infrastructure 和 agent 均从 640 CSS px / DPR 1 变为 320 / DPR 2，无页面横溢；`#experiment` 与 TOC current 对应。图标题与 44×44 按钮不重叠；Enter 打开对话框时焦点进入，Esc 关闭后焦点返回按钮且滚动位置保持。测量见 `metrics-after.json` 的 `nativeZoom`。另测三页 390px 根字号 200% 时页面无横溢；根字号测试不替代真实页面缩放。
- **交互与断点**：三页在 320、600、601、767、768、1199、1200、1201px 下未测到页面横溢；TOC 在 1199 及以下 static、1200 及以上 sticky。两参考页的 `#mechanism` 锚点与 current 对应；文字说明和来源可键盘展开；Workbench 为 0/2 → 1/2 → 0/2。记录的 pageerror 与非 file/data 请求为空，仅覆盖实际触发的路径。此前另一交互脚本在 agent 重开 dialog 后点击 TOC 超时且未产出 checks；这次独立隔离脚本结果不抹去那次失败。

## 保留差异与边界

P0 临时页头与正式站点页头不同；图号、标题、结论、图注、替代说明及底部导航有内容/DOM 差异，因文案长度产生的换行和后续高度也不同。P0 放大图标由伪元素呈现，正式页为 DOM 控件，不能直接以矩阵中的 0px/14px 字号比较；两侧按钮均为 44×44。LTR 下 caption 的 `start`/`left` 视觉等价，不推断双向文字；抗锯齿和滚动裁切差异不等同于指定色差。

普通节点描边 `#919BAB` 对页面背景约 **2.74:1**、对白色背景约 **2.81:1**，保留潜在非文本对比度风险。未验证 Safari、Firefox、物理设备、屏幕阅读器、完整 WCAG 或 R5 课程域回归；本视觉验收不等于无障碍认证。

## 主控最终回归

在最后一次实现修正后执行：

- `npm run build`：通过，生成 129 个 Token 和三份独立离线 Showcase HTML。
- `npm run check`：通过；P0 色彩契约、75 组文字对比度、24 组非文字对比度、36 项渲染颜色绑定、布局与控件约束通过。
- `npm test`：发布包 **2/2** 通过；浏览器 **67/68** 通过。唯一失败为 `tests/fragment-encoding.browser.mjs` 的 Unicode/编码锚点等待超时；该既有失败已在首轮 #27 的未修改 `v0.2.0` 运行时上复现，本轮未改对应运行时，也不将其计为通过。

真实 Chromium 200% 页面缩放包含在全量浏览器测试中并通过；其详细证据见上一节。
