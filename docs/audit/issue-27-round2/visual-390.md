# Issue 27：390×844 最终视觉验收

**结论：FAIL。** 已逐张打开并观察 13 张 `readable-390x844-{区域}.png` 的 preview P0 / before / after 三层，另逐张查看 13 张 `after-agent-390x844-{区域}.png` 和 `after-index-390x844-top.png`。截图比较以自然 CSS 像素区域为依据；数值仅以 `visual-difference-matrix-final.md` 的 390×844 段辅助，不以矩阵代替目视。

## 待修正

- **review：序号颜色不匹配。** `readable-390x844-review.png` 的 preview P0 中复习题序号 1、2 为蓝色，after 中为深色正文色；`readable-390x844-code.png` 也可见同一差异。应将复习有序列表的 `::marker` 色设为与 preview P0 相同的蓝色，保留正文色不变，并在该视口复验两项序号；矩阵没有此角色的精确颜色，不能仅凭截图声称具体色值。此差异不能归因于文案、换行或抗锯齿。

## 三层逐区检查

|区域|结果|观察|
|---|---|---|
|top|PASS|after 的移动单栏、标题、蓝色眉题、说明、引导和目标层次与 P0 对齐；before 的灰色体系已改变。|
|introduction|PASS|标题两行、简介灰蓝色与引导区和目标的阅读密度符合 P0。|
|guide|PASS|蓝色细左线、蓝色标签、正文及目标间隔与 P0 一致。|
|objectives|PASS|蓝色项目符号、目标条目行距和机制正文层级一致。|
|mechanism|PASS|正文与小标题密度、结论卡浅蓝底和蓝色左线一致。|
|takeaway|PASS|结论卡、图标题及决策节点呈现一致；标题换行由文案不同造成。|
|figure|PASS|节点、蓝色决策框、连线、拒绝路径、图注和文字说明视觉语言一致。|
|caption|PASS|图注及文字说明位置、后续实验正文和表单布局一致。|
|handout|PASS|连续讲义的标题、正文宽度、行距和段间节奏一致。|
|code|FAIL|代码框、等宽文本及滚动提示一致；下方复习序号颜色不一致，见待修正。|
|review|FAIL|复习标题、正文和折叠行相近，但 P0 蓝色序号在 after 变为深色。|
|toc|PASS|展开目录的活动项蓝色边线、文字和层级符合 P0。|
|toc-hover|PASS|第二项 hover 浅蓝背景、活动项和目录结构符合 P0。|

## 其他页面逐图检查

|截图|结果|观察|
|---|---|---|
|after-index-390x844-top|PASS|移动单栏、长中英标题自然换行，链接和折叠目录可见，无截图内横向截断。|
|after-agent-390x844-top|PASS|标题、引导和目标形成清晰的移动阅读层级。|
|after-agent-390x844-introduction|PASS|眉题、标题、简介与引导的间距和密度一致。|
|after-agent-390x844-guide|PASS|蓝色引导左线和标签、项目列表清晰。|
|after-agent-390x844-objectives|PASS|项目、机制标题和结论卡层级清楚。|
|after-agent-390x844-mechanism|PASS|机制、蓝色结论卡及 Figure 的 MAR/MBI 视觉语言连贯。|
|after-agent-390x844-takeaway|PASS|重点卡与下方 Figure 之间分隔清楚。|
|after-agent-390x844-figure|PASS|决策框、普通节点、分支箭头、图注和文字说明清楚。|
|after-agent-390x844-caption|PASS|图注和文字说明后接连续讲义，段落可读。|
|after-agent-390x844-handout|PASS|长段落在移动宽度下自然换行，段间层级清晰。|
|after-agent-390x844-code|PASS|代码框显示等宽文本并提供横向滚动提示；长行在框内被裁切，截图本身不能证明滚动操作。|
|after-agent-390x844-review|PASS|复习问题、要点框和前后导航均在视口内可读；该页内容结构不同，不作为 P0 序号颜色对照。|
|after-agent-390x844-toc|PASS|展开目录有清楚的当前项和层级。|
|after-agent-390x844-toc-hover|PASS|hover 项浅蓝底与当前项蓝色标识可区分。|

## 单列差异及风险

- P0 与正式页的标题、结论、图题、图注和底部导航文案不同；导致的内容换行及整体高度变化不单独判失败。P0 临时页头与正式页头不同；DOM 和伪元素结构不同亦不要求逐像素等同。抗锯齿微差不作为失败依据。
- 390×844 矩阵记录的指定色、字号、字重、行高及所列关键尺寸与 P0 相同，除 `figureOpen` 字号 P0 为 0px、正式 DOM 为 14px：P0 的图标由伪元素呈现，按钮均为 44×44px，目视图标一致，属于 DOM 表达差异而非可见字号差异。矩阵未覆盖复习序号颜色，不能据此判定它匹配。
- 普通 Figure 节点描边 `#919BAB` 对白约 2.74:1，保留为对比度风险；匹配 P0 不等于可访问性达标。
- 本次仅依据 Chromium、DPR 1 静态截图和矩阵，不证明实际滚动、键盘操作、屏幕阅读器、其他浏览器或真机表现。
