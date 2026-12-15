# Issue 27：1366×768 独立视觉验收

**结论：FAIL。** 逐张查看了下列 13 张 `readable-1366x768-{区域}.png` 的 preview P0 / before / after 三层，并逐一查看 13 张 `after-agent-1366x768-{区域}.png` 和 `after-index-1366x768-top.png`。图片为 Chromium、DPR 1 静态证据；以 [最终差异矩阵](visual-difference-matrix-final.md#1366x768) 辅助核对数值。

## MAR 对照

| 区域 | 结果 | 实际观察 |
|---|---|---|
| top | PASS | after 的标题、导语、目录和蓝色强调恢复 preview 的层级；before 明显更灰。页头另列。 |
| introduction | PASS | 标题、元信息、描述、引导区与目标的视觉层级一致。 |
| guide | PASS | 蓝色细竖线、小号蓝色标签和正文间距与 preview 相符，before 是灰线黑标签。 |
| objectives | PASS | 蓝色项目符号、行距及目标区层级与 preview 相符。 |
| mechanism | PASS | 正文、标题及结论区的整体视觉相符；结论和图标题文案不同另列。 |
| takeaway | PASS | 浅蓝底、左侧蓝线、蓝色标签及强调文字匹配；内容不同另列。 |
| figure | FAIL | preview 中「检查容量」是常规字重，after 明显加粗。将该节点文字字重调回与 preview 一致的常规字重；保留蓝色边框与填充。 |
| caption | PASS | 图整体、居中图注和文字说明位置、色调与 preview 一致，before 左对齐。 |
| handout | PASS | 连续讲义的正文大小、行距、标题及分隔视觉与 preview 相符。 |
| code | PASS | 灰底代码框、等宽字、提示及相邻复习区布局相符；底部导航内容另列。 |
| review | FAIL | preview 的有序列表序号为蓝色，after 序号为深色正文色；将复习列表 marker 颜色改为 preview 的蓝色，同时保留正文深色。 |
| toc | PASS | 当前项蓝字和蓝色竖线、普通项灰蓝文字与 preview 相符。 |
| toc-hover | PASS | 悬停项浅蓝灰底、普通字色与当前项区分符合 preview。 |

## Agent 与首页

逐图对照 MAR 的共享视觉语言，非逐字或同一领域图形的像素比较：

| Agent 区域 | 结果 | 观察 |
|---|---|---|
| top | PASS | 居中阅读列、标题和目录层级一致。 |
| introduction | PASS | 蓝色元信息、灰色摘要、深色标题一致。 |
| guide | PASS | 蓝色标签与左竖线一致。 |
| objectives | PASS | 蓝色项目符号和正文层级一致。 |
| mechanism | PASS | 正文及蓝色结论框一致。 |
| takeaway | PASS | 浅蓝底、蓝边及重点文字一致。 |
| figure | PASS | 标题、放大图标、蓝色决策节点及流程语言一致；领域内容不同。 |
| caption | PASS | 图注及说明折叠项居中。 |
| handout | PASS | 正文列、段落与折叠分隔保持同一阅读语言。 |
| code | PASS | 等宽代码框、提示、复习区可辨。 |
| review | PASS | 标题、列表及底部导航保持页面整体语言；与 MAR 的复习内容和组件不同。 |
| toc | PASS | 当前项蓝色竖线和普通项区分一致。 |
| toc-hover | PASS | 悬停浅色底与当前项并存。 |

`after-index-1366x768-top.png`：PASS。可见首页标题、居中阅读列、左侧目录、蓝色链接与同一视觉体系协调；首页内容结构不同，不要求与 MAR 一一对齐。

## 单列差异与限制

- 文案／DOM：图标题、图注、结论内容与 preview 不同；结论文本换行及页面后续高度随内容变化。复习末尾正式页是上下页链接，preview 是页内导航，不能按字面或位置判作同构。
- 临时页头：preview 是 LDS 阅读预览，正式页是 Learning Design System；不作为视觉失败项。截图裁切与滚动位置不同也不能直接比较全局纵坐标。
- 矩阵中指定色、已测字号、字重、行高及关键尺寸均相同或 0px，唯一标记为 figureOpen 字号 14px 对 0px；preview 为伪元素，正式 DOM 不同，图标可见大小和 44×44 点击框相符，不能把该字体值直接当图标差异。矩阵未覆盖上述节点字重及复习序号颜色，因此不能覆盖图片中发现的问题。
- 字体抗锯齿可能产生边缘像素差异，不把它当作指定色不一致。普通图节点描边 `#919BAB` 对白底约 2.74:1，保留对比度风险；与 preview 匹配不等于无障碍通过。
- 仅检查所给截图及矩阵，未操作交互或验证其他浏览器、设备、屏幕阅读器。
