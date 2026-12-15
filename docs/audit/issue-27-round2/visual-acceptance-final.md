# Issue #27 第二轮独立复验

## 结论：FAIL（证据覆盖不足，不等同于已发现实现缺陷）

**不能以本报告宣称全视口视觉验收通过。** 已重新采集全部指定截图及计算样式，完成真实 Chromium 200% 页面缩放与交互测量；但本次仅以可读分辨率逐区检查了 390×844 的 infrastructure 三列联系表，1366×768 和 1920×1080 的整页联系表虽已打开，缩小后细节不可读，不可算作充分检查；1440×900、768×1024、375×812 的联系表尚未逐区视觉检查。agent/index 也仅检查了下面列出的原图，不能声称全覆盖。补验需在可读分辨率逐一查看其余联系表、可疑位置打开原图，并检查 agent/index 规定截图后再裁定；这些是验收缺口，不能推断需要修改实现。

## 证据与截图索引

- [最终矩阵](visual-difference-matrix-final.md)：各视口 before → after → P0；[冻结 before 测量](metrics-before.json)、[本次 after 测量及缩放交互](metrics-after.json)。
- 三组 infrastructure 原图命名分别为 `preview-{视口}-{区域}.png`、`before-{视口}-{区域}.png`、`after-after-{视口}-{区域}.png`；截图路径及实际 scrollY/目标位置见上述两个 JSON。视口为 1920x1080、1440x900、1366x768、768x1024、390x844、375x812；区域为 top、introduction、guide、objectives、mechanism、takeaway、figure、caption、handout、code、review、toc、toc-hover。preview/before 冻结基线未改写。
- 三列联系表 `after-contact-{视口}-{区域}.jpg`（从左到右 preview/before/after）：[390 guide](after-contact-390x844-guide.jpg)、[390 figure](after-contact-390x844-figure.jpg)、[1366 top](after-contact-1366x768-top.jpg)、[1920 figure](after-contact-1920x1080-figure.jpg)。全部 78 组均已生成，实际检查情况如下，不以生成代替检查。
- agent/index 首屏 `after-agent-{视口}-top.png`、`after-index-{视口}-top.png`；agent 1366/390 全区域 `after-agent-{视口}-{区域}.png`。例如 [agent desktop figure](after-agent-1366x768-figure.png)、[agent mobile figure](after-agent-390x844-figure.png)、[index mobile top](after-index-390x844-top.png)。
- 离线最终 HTML：`showcase/infrastructure.html`、`showcase/agent-runtime.html`、`showcase/index.html`；权威 P0：`/Users/linko/Downloads/LDS-P0-preview.html`，P0 每视口通过按钮真实启用并断言。

## 视觉观察与尚未观察

- 已按三列逐区检查 **390×844 全部 13 组**：top、introduction、guide、objectives、mechanism、takeaway、figure、caption、handout、code、review、toc、toc-hover。对比可见 after 的浅灰背景、正文层级、蓝色 Guide/Takeaway、TOC current/hover 和 Figure 相比 before 更接近 P0，移动端未见明显挤压。Figure 与 Takeaway 的实际文字不同，换行和高度不能按像素当成样式回归。
- 已打开 **1366×768 和 1920×1080 全部 13 组缩略联系表**，可观察总体排版和蓝灰层级；图中文字过小，不能称为可用分辨率下的细节复验。额外打开 [1920 after figure 原图](after-after-1920x1080-figure.png)。
- 已打开 agent 1366/390 figure 和 index 390 top 原图；agent 图示层级、缩放按钮和流向可见，不能据此推断其余区域。**1440、768、375 各区域以及 agent/index 剩余指定图未逐张检查。**
- 文案、DOM、临时 preview 页头、抗锯齿与内容换行单列：preview 与正式页 Figure 标题、caption、Takeaway、页头和底部导航内容不完全相同；浏览器文本栅格化不是 CSS 色值差异。Figure 按钮 preview 的 `font-size:0` 用伪元素绘制，而正式页 14px 配真实 SVG，不是可见文字差异。caption 的 `left` 与 `start` 在当前左到右布局视觉等价，但双向文字场景未验证。
- 普通节点 `#919BAB` 对 page 背景约 **2.74:1**：低于 3:1 的潜在非文本对比风险，必须保留，不能因复刻 P0 而视为无障碍合格。

## 计算样式与尺寸

矩阵中逐视口保存角色色值、字号、字重、行高与尺寸。已采集的普通 marker fill 六视口均为 P0/after `#666666`；flow stroke 为 `#788398`；error marker 独立为 `#8B6159`。矩阵中的 >2px 标记只出现 Figure 按钮的上述 DOM 字号不可比项；`caption text-align` 为 `start`/`left` 的值差异。其余矩阵列出的可比值相同，不能据此覆盖未测角色或未视觉检查的图像细节。

## Chromium 离线、交互与两种 200%

- 真实页面缩放通过扩展 `chrome.tabs.setZoom(tab.id, 2)` 执行并读取 `getZoom()=2`，不是根字号。两参考页均从 `innerWidth=640, DPR=1` 变为 `innerWidth=320, DPR=2`，scrollWidth/clientWidth 均为 320/320。`#experiment` 深链 current 均为 `#experiment`，目标 top 85.24/85.62px，scroll-margin 85.45px。Figure 长标题与按钮不相交，按钮均为 44×44 CSS px；Enter 打开后焦点进入对话框，Esc 关闭后焦点返回按钮且 scrollY 分别保持 1507、1213.5。截图：[infrastructure](after-native-zoom-infrastructure.png)、[agent](after-native-zoom-agent-runtime.png)。
- 单独的 **root font-size 200%** 检查：三页根字号 32px，innerWidth 390、DPR 1，scrollWidth/clientWidth 390/390；它不是页面缩放的替代证据。
- 320、600/601、767/768、1199/1200/1201 三页离线测量均无页面横溢；TOC 到 1199 为 static，1200/1201 为 sticky。双参考页机制锚点 Enter 后 hash/current 均为 `#mechanism`；Figure alternative 和 handout source 均可用 Enter 展开；Workbench 下一步 0/2 → 1/2，复位 0/2。未跑完整 npm test。
- 本次采集及交互的 file:// 离线上下文未观察到外网请求或 pageerror；不代表所有未触发路径均已测试。最初复用的 `interaction-after.mjs` 在 agent 页焦点步骤后再次打开 dialog，随后点击 TOC 超时；该次脚本未产出 checks，改用独立页面隔离交互的 `independent-interactions.mjs` 完成以上观测，不隐藏失败。

## 复跑

```sh
node docs/audit/issue-27-round2/acceptance-after.mjs
node docs/audit/issue-27-round2/independent-zoom.mjs
node docs/audit/issue-27-round2/independent-interactions.mjs
node docs/audit/issue-27-round2/matrix-after.mjs
# Pillow 已安装时：
python3 docs/audit/issue-27-round2/independent-contacts.py
```

第一条会覆盖 after 截图和 `metrics-after.json`，后两条测量脚本依次补入真实缩放及交互；不会覆盖冻结 preview/before 原图。未验证 Safari、Firefox、物理设备、屏幕阅读器或完整 WCAG 合规。
