# Issue 27：1920×1080 视觉验收

**结论：FAIL。** 已逐张查看 13 张自然 CSS 像素区域图的 preview P0、before、after 三层，以及两张参考页顶部图；矩阵仅辅助核对计算值。复习有序列表序号的颜色仍与 preview 明显不同。

| 区域 | 三层观察与判定 |
|---|---|
| top | before 的说明文字偏大偏深、导语和目录偏灰；after 的标题、蓝色元信息、浅色描述及目录更接近 preview。正式页头文字与 preview 临时页头不同，单独记为页头差异。**PASS** |
| introduction | before 描述更深更大；after 的标题、元信息、描述和正文列的视觉层级与 preview 对齐。矩阵列宽均为 696px，标题 34px/650/47.6px、描述 15px/400/27.75px 一致。**PASS** |
| guide | before 引导线较灰且细、标签较大较黑；after 的蓝色小标签和浅蓝竖线与 preview 对应。矩阵线宽 2px、左内边距 18px，标签 14px/650/19.6px 一致。**PASS** |
| objectives | before 列表更紧凑、项目符号偏灰；after 的蓝色项目符号及三项间距接近 preview。矩阵项目 17px/31.45px、上下 margin 8px 一致。**PASS** |
| mechanism | before 结论框为灰色、图题缺上分隔线；after 正文标题和段落、蓝色结论框及后续图的分隔结构与 preview 对应。文案不同造成结论框内换行差异。**PASS** |
| takeaway | before 灰底、较深灰蓝竖线，标题与解释分段；after 浅蓝底、蓝色竖线和深蓝重点与 preview 对应，内容不同导致行内排布不同。矩阵背景 #EFF3FC、左边框 #536BBD、内边距上 15px/左 20px 一致。**PASS** |
| figure | before 图头和节点偏灰、图注左对齐；after 上分隔线、蓝色编号、右上放大图标、居中流程图、蓝色判断节点与 preview 对应。图题及图注文案不同。矩阵图按钮均 44×44px；font-size 14px 对 0px 的警告是正式 DOM 图标与 preview 伪元素不可直接比较，图中可见图标外观接近。**PASS** |
| caption | before 图注与说明链接左对齐；after 居中、蓝灰色图注和折叠说明与 preview 对应。矩阵图注 15px/500/25.5px 且居中一致；下方实验表单布局可见部分相近。**PASS** |
| handout | before 正文颜色较灰、底部导航内容不同；after 连续讲义的标题、段落宽度和行距与 preview 对应。矩阵讲义宽 696px、正文 18px/33.3px 一致。底部导航属于内容/DOM 差异。**PASS** |
| code | before 与 after 都显示相同代码结构；after 代码框、等宽文本和提示与 preview 对应。矩阵代码 15px/24px 一致；截图下方复习序号颜色问题见 review。**PASS** |
| review | 标题、问题、折叠答案与分隔线布局接近；但 preview 的“1.”和“2.”为蓝色，before 与 after 的序号仍为深色。**FAIL**：将正式页复习有序列表 marker 的颜色设为与 preview 相同的蓝色，并保持现有编号、缩进和行距。导航文案/结构差异另记，不作为此失败原因。 |
| toc | before 当前项为深灰、目录边线偏灰；after 当前项蓝色加粗并配蓝色竖线，普通项灰蓝，与 preview 对应。矩阵当前项 15px/650、左边框 2px，一般项 15px/400、左边框 1px 一致。**PASS** |
| toc-hover | before 悬停底色灰，after 的浅蓝灰悬停背景、普通文字及边线与 preview 对应。矩阵 hover 背景 #F2F4FA、文字 #596173、左边框 #DFE3EB 一致。**PASS** |

## 参考页顶部

- `after-agent-1920x1080-top.png`：**PASS（截图内观察）**。主阅读列与左侧目录分离，标题、蓝色元信息、引导线、目标列表和浅蓝结论框呈现一致的视觉语言；页面自身内容和图题不同。
- `after-index-1920x1080-top.png`：**PASS（截图内观察）**。长标题自然换行，目录与正文分列，色板卡片整齐；首页结构及文案与参考课程页不同，不按内容一致性判失败。两张参考页仅提供 after 顶部截图，不能据此声称逐像素比对 preview 或验证其他滚动位置。

## 单列差异和风险

- 内容/DOM：图编号及标题、结论文案、图注与替代说明文案、页尾导航不完全相同；由文本长度产生的换行及容器高度差不直接判失败。
- 临时页头：preview 顶部为 LDS 阅读预览，正式页为 Learning Design System；不将其当作课程组件视觉差异。
- 抗锯齿与截图裁切/滚动位置可能造成字边及上下位置细微差异；不据此判失败。
- 普通流程节点描边 #919BAB 对白色约 2.74:1，仍保留非文本对比度风险；与 preview 一致不等于该风险消失。
- 本次仅按提供的 Chromium、file://、DPR 1 截图及矩阵验收；不推断其他浏览器、真实设备或屏幕阅读器结果。
