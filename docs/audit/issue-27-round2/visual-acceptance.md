# Issue 27 第二轮独立视觉验收

**结论：FAIL。** 在实际截图中普通流程箭头头部颜色与权威 P0 不一致；此外，未逐张人工观察全部视口截图，也未实际执行浏览器页面缩放，因此不能声称完成全部验收。

## 待修正项（按严重度）

1. **视觉一致性：普通箭头标记色未还原。** 在 1366×768 和 390×844 的 Figure 对比中，preview 的普通箭头头部呈灰色，正式页呈蓝灰色。Chromium `getComputedStyle`：preview `.lds-diagram-marker` fill `rgb(102, 102, 102)` / `#666666`；infrastructure `rgb(120, 131, 152)` / `#788398`。普通流程线本身两者均为 `#788398`，错误箭头两者均为 `#8b6159`；因此仅需对照 P0 修正普通 marker 的 fill，不应改变 flow、error marker 或普通节点色。修正后重生成静态正式页并重新截图比较；同时检查 Agent 中对应普通 marker。六视口值见[最终矩阵](visual-difference-matrix-final.md)；before 没采集 marker，故该列标缺失，不能反推数值。
2. **验收覆盖缺口：** 以下截图已生成但未逐张人工查看；不能将自动截图或 computed style 等同视觉判定。需按六视口各区域逐张查看，并实测浏览器 200% 页面缩放后重新判定。根字号 200% 的结果不能替代浏览器缩放。

## 实测范围与结果

真实 Playwright Chromium，`file://`、离线上下文、DPR 1、reduced motion。每个视口重新打开权威 preview，断言 `html.p0` 和 P0 按钮 `aria-pressed=true`；三正式页分别为 [Infrastructure](../../../showcase/infrastructure.html)、[Agent runtime](../../../showcase/agent-runtime.html)、[Index](../../../showcase/index.html)，均为相对路径，支持离线打开。六视口为 1920×1080、1440×900、1366×768、768×1024、390×844、375×812。监听到的非 file/data 网络请求与 pageerror 均为 0（仅限采集过程）。

**人工查看的实际截图：** 1366 桌面 infrastructure 首屏、Figure、handout、TOC hover 及对应 preview 首屏/Figure/TOC；390 手机 infrastructure guide、takeaway、Figure、code 及相应 preview guide/takeaway/Figure；Agent 1366 Figure、390 guide/takeaway/Figure/code；Index 390 首屏。桌面阅读列、层级、TOC 与主体组合接近 P0；手机 guide 和正文密度接近。两参考页的引导线、蓝色结论块、图示节点和阅读列属于同一设计语言；观察不是对每个区段的全面视觉签核。

**实际值：** [最终差异矩阵](visual-difference-matrix-final.md)逐视口列出 before → after → P0、数值差；[metrics-after.json](metrics-after.json)保留 computed style、矩形、滚动与交互、边界测量；[metrics-before.json](metrics-before.json) 为原始基线。图节点描边均 `#919bab`；标题、正文、Guide、Takeaway、Figure 图号及常规 flow 等选定属性可在矩阵核查。放大按钮是 44×44px；`font-size` 14px 对 preview 0px 是 SVG 图标按钮的 DOM 差别，并非可见文本字号差；移动 caption `start` 和 `left` 在此 LTR 页面同向。文案、图号格式、Figure 标题长短、原生元素、preview 临时页头分别不同；手机标题额外换行和下方内容下移不能直接认定为布局失败。截图中的字体抗锯齿受系统/Chromium 渲染影响。

**边界和交互：** 三页 320、600、601、767、768、1199、1200、1201px 的页面 `scrollWidth=clientWidth`；1199 为静态目录、1200/1201 为 sticky。390px 下将根字号设为 32px 后三页仍无页面横溢；两参考页 Figure 长标题和放大按钮不相交，按钮在根字号翻倍时 88×88px。键盘 Enter 打开 Figure、Escape 关闭后焦点回触发器且 scrollY 恢复；Enter 展开图说明和来源 details；TOC 锚点进入 `#mechanism` 且当前项正确；两页 Workbench 下一步从 `0 / 2` 到 `1 / 2`，复位回 `0 / 2`。这些为指定操作的 Chromium 实测，不等于完整键盘或辅助技术审计。

**风险单列：** 普通节点 `#919BAB` 对页面约 2.74:1，是指定 P0 精确色，不建议在本验收中擅自改色；如果节点边界属于理解图表所需非文字图形，存在未达到 3:1 的风险。未声称 WCAG 认证。未验证 Safari、Firefox、物理设备、屏幕阅读器或全量回归；未执行完整 npm test。

## 截图索引和复跑

每个视口以 `{宽}x{高}` 表示：

- 基线：`preview-{视口}-{区域}.png`、`before-{视口}-{区域}.png`，例如 [preview 390 figure](preview-390x844-figure.png)、[before 390 figure](before-390x844-figure.png)。这些文件未被覆盖。
- 当前：`after-preview-{视口}-{区域}.png`、`after-after-{视口}-{区域}.png`，例如 [当前 preview 390 figure](after-preview-390x844-figure.png)、[当前正式页 390 figure](after-after-390x844-figure.png)、[当前正式页 1366 figure](after-after-1366x768-figure.png)。区域：top、introduction、guide、objectives、mechanism、takeaway、figure、caption、handout、code、review、toc、toc-hover。目标通常置于 y=100px；takeaway 以 figure y=500px 采样，页面边界限制时见 JSON 的实际坐标和 scrollY。代码使用原生 details 展开。
- 双参考页：`after-agent-{视口}-top.png`、`after-index-{视口}-top.png`；Agent 1366 和 390 另有上述详细区域，例如 [Agent 390 figure](after-agent-390x844-figure.png)、[Agent 390 code](after-agent-390x844-code.png)、[Index 390 top](after-index-390x844-top.png)。

复跑：`node docs/audit/issue-27-round2/acceptance-after.mjs && node docs/audit/issue-27-round2/interaction-after.mjs && node docs/audit/issue-27-round2/matrix-after.mjs`。脚本只覆盖 `after-` 截图、after 指标和最终矩阵，不覆盖 preview/before 基线。请在保留当前证据的前提下复验。
