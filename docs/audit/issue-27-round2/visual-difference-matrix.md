# Issue 27 第二轮：修改前视觉差异矩阵

实测 Chromium 159.0.8154.6；`file://`；设备像素比 1、reduced motion；每页实际打开并断言 preview 的 html.p0 和 P0 按钮 aria-pressed=true。对照列为 **infrastructure 修改前 → preview P0**；差值 = P0 − 修改前；“超过”严格指绝对值 > 2 px，颜色/字重/对齐不适用。原始 computed style、RGB 与 hex、几何、全部滚动偏移和截图路径见 [metrics-before.json](metrics-before.json)。命令：`node docs/audit/issue-27-round2/audit.mjs && node docs/audit/issue-27-round2/toc.mjs && node docs/audit/issue-27-round2/matrix.mjs`。修改后重跑会覆盖修改前证据，应先备份本目录。

截图命名 `{preview|before}-{宽}x{高}-{区域}.png`；agent 和 index 仅首屏（`agent-...-top.png`、`index-...-top.png`）。同内容区域按相同目标元素顶端 100px 对齐，关键结论以前方 figure 顶端 500px 对齐，页面顶端或底部受滚动边界约束时不能达到，实际位置见 JSON；非同一绝对 scrollY。TOC 原生 details 在窄屏打开后截图，hover 通过真实鼠标；正文代码通过原生 details 打开。

**可比性限制**：preview 的临时头部带 P0 切换，文本和页头高于/不同于正式页，首屏及绝对文档 Y 不可直接当布局偏差；takeaway 文案和 DOM 不同（伪元素标签/单段 vs 独立段落），figure 标题、图号、图注文案、图注/替代说明 DOM 次序不同，review 导航内容不同：仅比较角色样式，不将文本换行、元素高度或绝对 Y 当作等内容偏差。figureOpen 的 preview 0px 字号用于伪元素图标而非不可见按钮，尺寸仍为 44px。辅助文字角色：introDescription 与 introMeta；此外普通次级色和 tinted token 原值在 JSON 的 tokens。截图不注入视觉状态。移动端目录先打开再截图；移动端 hover 是模拟鼠标，不代表触屏悬停。

**未采集**：agent/index 除首屏外的细部，实验交互状态、图放大后的弹层、浏览器非 Chromium、物理设备、字体加载失败与无障碍审计；不将本记录称为最终验收。

## 1920x1080

| 角色 / 属性 | 修改前 infrastructure | P0 preview | 差值 / >2px |
|---|---|---|---|
| page · backgroundColor | rgb(250, 250, 250) #fafafa | rgb(252, 252, 253) #fcfcfd | — |
| page · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| h1 · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| h1 · fontSize | 34px | 34px | 0.00 px / 否 |
| h1 · fontWeight | 650 | 650 | 相同 |
| h1 · lineHeight | 44.2px | 47.6px | +3.40 px / 是 |
| h1 · marginBottom | 16px | 16px | 0.00 px / 否 |
| introMeta · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| introMeta · fontSize | 13px | 14px | +1.00 px / 否 |
| introMeta · fontWeight | 400 | 650 | — |
| introMeta · lineHeight | 19.5px | 21px | +1.50 px / 否 |
| introMeta · marginBottom | 16px | 8px | -8.00 px / 是 |
| introDescription · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| introDescription · fontSize | 17px | 15px | -2.00 px / 否 |
| introDescription · fontWeight | 400 | 400 | 相同 |
| introDescription · lineHeight | 31.45px | 27.75px | -3.70 px / 是 |
| introDescription · marginBottom | 16px | 16px | 0.00 px / 否 |
| h2 · fontSize | 24px | 24px | 0.00 px / 否 |
| h2 · fontWeight | 600 | 600 | 相同 |
| h2 · lineHeight | 33.6px | 33.6px | 0.00 px / 否 |
| h2 · marginTop | 48px | 48px | 0.00 px / 否 |
| h2 · marginBottom | 16px | 16px | 0.00 px / 否 |
| reading · rect.width | 696 | 696 | 0.00 px / 否 |
| reading · fontSize | 17px | 17px | 0.00 px / 否 |
| reading · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| reading · marginTop | 48px | 48px | 0.00 px / 否 |
| handout · rect.width | 696 | 696 | 0.00 px / 否 |
| handout · fontSize | 18px | 18px | 0.00 px / 否 |
| handout · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| handoutText · fontSize | 18px | 18px | 0.00 px / 否 |
| handoutText · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| bodyText · fontSize | 17px | 17px | 0.00 px / 否 |
| bodyText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| bodyText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyHeading · fontSize | 20px | 20px | 0.00 px / 否 |
| bodyHeading · lineHeight | 28px | 28px | 0.00 px / 否 |
| bodyHeading · marginTop | 32px | 32px | 0.00 px / 否 |
| bodyHeading · marginBottom | 16px | 16px | 0.00 px / 否 |
| inlineCode · fontSize | 15px | 15px | 0.00 px / 否 |
| inlineCode · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| code · fontSize | 15px | 15px | 0.00 px / 否 |
| code · lineHeight | 24px | 24px | 0.00 px / 否 |
| guide · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| guide · marginTop | 32px | 24px | -8.00 px / 是 |
| guide · marginBottom | 32px | 32px | 0.00 px / 否 |
| guide · paddingTop | 0px | 0px | 0.00 px / 否 |
| guide · paddingLeft | 16px | 18px | +2.00 px / 否 |
| guide · borderLeftWidth | 1px | 2px | +1.00 px / 否 |
| guide · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(166, 180, 229) #a6b4e5 | — |
| guideLabel · color | rgb(47, 47, 47) #2f2f2f | rgb(64, 87, 167) #4057a7 | — |
| guideLabel · fontSize | 17px | 14px | -3.00 px / 是 |
| guideLabel · fontWeight | 600 | 650 | — |
| guideLabel · lineHeight | 23.8px | 19.6px | -4.20 px / 是 |
| guideLabel · marginBottom | 8px | 8px | 0.00 px / 否 |
| guideText · fontSize | 17px | 17px | 0.00 px / 否 |
| guideText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · fontSize | 17px | 17px | 0.00 px / 否 |
| objectivesItem · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · marginTop | 0px | 8px | +8.00 px / 是 |
| objectivesItem · marginBottom | 0px | 8px | +8.00 px / 是 |
| tocSummary · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| tocSummary · fontSize | 15px | 14px | -1.00 px / 否 |
| tocSummary · fontWeight | 500 | 600 | — |
| tocNormal · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocNormal · fontSize | 15px | 15px | 0.00 px / 否 |
| tocNormal · fontWeight | 400 | 400 | 相同 |
| tocNormal · paddingLeft | 12px | 16px | +4.00 px / 是 |
| tocNormal · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocNormal · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocNormal · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| tocCurrent · color | rgb(47, 47, 47) #2f2f2f | rgb(55, 78, 159) #374e9f | — |
| tocCurrent · fontSize | 15px | 15px | 0.00 px / 否 |
| tocCurrent · fontWeight | 600 | 650 | — |
| tocCurrent · paddingLeft | 11px | 15px | +4.00 px / 是 |
| tocCurrent · borderLeftWidth | 2px | 2px | 0.00 px / 否 |
| tocCurrent · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| tocCurrent · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| takeaway · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(239, 243, 252) #eff3fc | — |
| takeaway · marginTop | 32px | 28px | -4.00 px / 是 |
| takeaway · marginBottom | 32px | 38px | +6.00 px / 是 |
| takeaway · paddingTop | 12px | 15px | +3.00 px / 是 |
| takeaway · paddingLeft | 16px | 20px | +4.00 px / 是 |
| takeaway · borderLeftWidth | 3px | 3px | 0.00 px / 否 |
| takeaway · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(83, 107, 189) #536bbd | — |
| takeawayLabel · color | rgb(64, 91, 112) #405b70 | rgb(59, 81, 158) #3b519e | — |
| takeawayLabel · fontSize | 14px | 14px | 0.00 px / 否 |
| takeawayLabel · fontWeight | 600 | 650 | — |
| takeawayLabel · marginBottom | 4px | 4px | 0.00 px / 否 |
| takeawayKey · color | rgb(56, 56, 56) #383838 | rgb(36, 55, 103) #243767 | — |
| takeawayKey · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayKey · fontWeight | 700 | 650 | — |
| takeawayExplanation · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| takeawayExplanation · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayExplanation · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| figure · marginTop | 32px | 36px | +4.00 px / 是 |
| figure · marginBottom | 32px | 36px | +4.00 px / 是 |
| figure · paddingTop | 0px | 22px | +22.00 px / 是 |
| figure · borderTopWidth | 0px | 1px | +1.00 px / 否 |
| figure · borderTopColor | rgb(56, 56, 56) #383838 | rgb(223, 227, 235) #dfe3eb | — |
| figureHeader · gap | 8px | 12px | +4.00 px / 是 |
| figureHeader · marginBottom | 12px | 22px | +10.00 px / 是 |
| figureHeader · paddingRight | 0px | 46px | +46.00 px / 是 |
| figureNumber · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| figureNumber · fontSize | 14px | 14px | 0.00 px / 否 |
| figureNumber · fontWeight | 400 | 650 | — |
| figureNumber · marginBottom | 0px | 8px | +8.00 px / 是 |
| figureTitle · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| figureTitle · fontSize | 20px | 18px | -2.00 px / 否 |
| figureTitle · fontWeight | 600 | 600 | 相同 |
| figureTitle · lineHeight | 28px | 27.9px | -0.10 px / 否 |
| figureOpen · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| figureOpen · fontSize | 14px | 0px | -14.00 px / 是 |
| figureOpen · position | static | absolute | — |
| figureOpen · rect.width | 44 | 44 | 0.00 px / 否 |
| figureOpen · rect.height | 44 | 44 | 0.00 px / 否 |
| figureMedia · paddingTop | 0px | 10px | +10.00 px / 是 |
| figureMedia · paddingBottom | 0px | 18px | +18.00 px / 是 |
| node · stroke | rgb(102, 102, 102) #666666 | rgb(145, 155, 171) #919bab | — |
| node · strokeWidth | 1px | 1.25px | +0.25 px / 否 |
| node · fill | rgb(255, 255, 255) #ffffff | rgb(255, 255, 255) #ffffff | 相同 |
| decision · stroke | rgb(83, 105, 121) #536979 | rgb(82, 104, 177) #5268b1 | — |
| decision · strokeWidth | 2px | 2px | 0.00 px / 否 |
| decision · fill | rgb(237, 241, 244) #edf1f4 | rgb(238, 242, 255) #eef2ff | — |
| flow · stroke | rgb(102, 102, 102) #666666 | rgb(120, 131, 152) #788398 | — |
| flow · strokeWidth | 2px | 1.6px | -0.40 px / 否 |
| errorFlow · stroke | rgb(139, 97, 89) #8b6159 | rgb(139, 97, 89) #8b6159 | 相同 |
| errorFlow · strokeWidth | 2px | 2px | 0.00 px / 否 |
| figureCaption · color | rgb(102, 102, 102) #666666 | rgb(71, 83, 107) #47536b | — |
| figureCaption · fontSize | 14px | 15px | +1.00 px / 否 |
| figureCaption · fontWeight | 500 | 500 | 相同 |
| figureCaption · lineHeight | 21px | 25.5px | +4.50 px / 是 |
| figureCaption · textAlign | start | center | — |
| figureCaption · marginTop | 0px | 0px | 0.00 px / 否 |
| figureCaption · marginBottom | 0px | 0px | 0.00 px / 否 |
| figureAlternative · color | rgb(102, 102, 102) #666666 | rgb(90, 102, 130) #5a6682 | — |
| figureAlternative · fontSize | 14px | 14px | 0.00 px / 否 |
| figureAlternative · textAlign | start | center | — |
| link · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| link · fontSize | 17px | 17px | 0.00 px / 否 |
| link · fontWeight | 400 | 400 | 相同 |
| tocHover · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocHover · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(242, 244, 250) #f2f4fa | — |
| tocHover · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocHover · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocHover · fontWeight | 400 | 400 | 相同 |

## 1440x900

| 角色 / 属性 | 修改前 infrastructure | P0 preview | 差值 / >2px |
|---|---|---|---|
| page · backgroundColor | rgb(250, 250, 250) #fafafa | rgb(252, 252, 253) #fcfcfd | — |
| page · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| h1 · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| h1 · fontSize | 34px | 34px | 0.00 px / 否 |
| h1 · fontWeight | 650 | 650 | 相同 |
| h1 · lineHeight | 44.2px | 47.6px | +3.40 px / 是 |
| h1 · marginBottom | 16px | 16px | 0.00 px / 否 |
| introMeta · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| introMeta · fontSize | 13px | 14px | +1.00 px / 否 |
| introMeta · fontWeight | 400 | 650 | — |
| introMeta · lineHeight | 19.5px | 21px | +1.50 px / 否 |
| introMeta · marginBottom | 16px | 8px | -8.00 px / 是 |
| introDescription · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| introDescription · fontSize | 17px | 15px | -2.00 px / 否 |
| introDescription · fontWeight | 400 | 400 | 相同 |
| introDescription · lineHeight | 31.45px | 27.75px | -3.70 px / 是 |
| introDescription · marginBottom | 16px | 16px | 0.00 px / 否 |
| h2 · fontSize | 24px | 24px | 0.00 px / 否 |
| h2 · fontWeight | 600 | 600 | 相同 |
| h2 · lineHeight | 33.6px | 33.6px | 0.00 px / 否 |
| h2 · marginTop | 48px | 48px | 0.00 px / 否 |
| h2 · marginBottom | 16px | 16px | 0.00 px / 否 |
| reading · rect.width | 696 | 696 | 0.00 px / 否 |
| reading · fontSize | 17px | 17px | 0.00 px / 否 |
| reading · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| reading · marginTop | 48px | 48px | 0.00 px / 否 |
| handout · rect.width | 696 | 696 | 0.00 px / 否 |
| handout · fontSize | 18px | 18px | 0.00 px / 否 |
| handout · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| handoutText · fontSize | 18px | 18px | 0.00 px / 否 |
| handoutText · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| bodyText · fontSize | 17px | 17px | 0.00 px / 否 |
| bodyText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| bodyText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyHeading · fontSize | 20px | 20px | 0.00 px / 否 |
| bodyHeading · lineHeight | 28px | 28px | 0.00 px / 否 |
| bodyHeading · marginTop | 32px | 32px | 0.00 px / 否 |
| bodyHeading · marginBottom | 16px | 16px | 0.00 px / 否 |
| inlineCode · fontSize | 15px | 15px | 0.00 px / 否 |
| inlineCode · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| code · fontSize | 15px | 15px | 0.00 px / 否 |
| code · lineHeight | 24px | 24px | 0.00 px / 否 |
| guide · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| guide · marginTop | 32px | 24px | -8.00 px / 是 |
| guide · marginBottom | 32px | 32px | 0.00 px / 否 |
| guide · paddingTop | 0px | 0px | 0.00 px / 否 |
| guide · paddingLeft | 16px | 18px | +2.00 px / 否 |
| guide · borderLeftWidth | 1px | 2px | +1.00 px / 否 |
| guide · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(166, 180, 229) #a6b4e5 | — |
| guideLabel · color | rgb(47, 47, 47) #2f2f2f | rgb(64, 87, 167) #4057a7 | — |
| guideLabel · fontSize | 17px | 14px | -3.00 px / 是 |
| guideLabel · fontWeight | 600 | 650 | — |
| guideLabel · lineHeight | 23.8px | 19.6px | -4.20 px / 是 |
| guideLabel · marginBottom | 8px | 8px | 0.00 px / 否 |
| guideText · fontSize | 17px | 17px | 0.00 px / 否 |
| guideText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · fontSize | 17px | 17px | 0.00 px / 否 |
| objectivesItem · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · marginTop | 0px | 8px | +8.00 px / 是 |
| objectivesItem · marginBottom | 0px | 8px | +8.00 px / 是 |
| tocSummary · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| tocSummary · fontSize | 15px | 14px | -1.00 px / 否 |
| tocSummary · fontWeight | 500 | 600 | — |
| tocNormal · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocNormal · fontSize | 15px | 15px | 0.00 px / 否 |
| tocNormal · fontWeight | 400 | 400 | 相同 |
| tocNormal · paddingLeft | 12px | 16px | +4.00 px / 是 |
| tocNormal · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocNormal · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocNormal · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| tocCurrent · color | rgb(47, 47, 47) #2f2f2f | rgb(55, 78, 159) #374e9f | — |
| tocCurrent · fontSize | 15px | 15px | 0.00 px / 否 |
| tocCurrent · fontWeight | 600 | 650 | — |
| tocCurrent · paddingLeft | 11px | 15px | +4.00 px / 是 |
| tocCurrent · borderLeftWidth | 2px | 2px | 0.00 px / 否 |
| tocCurrent · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| tocCurrent · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| takeaway · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(239, 243, 252) #eff3fc | — |
| takeaway · marginTop | 32px | 28px | -4.00 px / 是 |
| takeaway · marginBottom | 32px | 38px | +6.00 px / 是 |
| takeaway · paddingTop | 12px | 15px | +3.00 px / 是 |
| takeaway · paddingLeft | 16px | 20px | +4.00 px / 是 |
| takeaway · borderLeftWidth | 3px | 3px | 0.00 px / 否 |
| takeaway · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(83, 107, 189) #536bbd | — |
| takeawayLabel · color | rgb(64, 91, 112) #405b70 | rgb(59, 81, 158) #3b519e | — |
| takeawayLabel · fontSize | 14px | 14px | 0.00 px / 否 |
| takeawayLabel · fontWeight | 600 | 650 | — |
| takeawayLabel · marginBottom | 4px | 4px | 0.00 px / 否 |
| takeawayKey · color | rgb(56, 56, 56) #383838 | rgb(36, 55, 103) #243767 | — |
| takeawayKey · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayKey · fontWeight | 700 | 650 | — |
| takeawayExplanation · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| takeawayExplanation · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayExplanation · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| figure · marginTop | 32px | 36px | +4.00 px / 是 |
| figure · marginBottom | 32px | 36px | +4.00 px / 是 |
| figure · paddingTop | 0px | 22px | +22.00 px / 是 |
| figure · borderTopWidth | 0px | 1px | +1.00 px / 否 |
| figure · borderTopColor | rgb(56, 56, 56) #383838 | rgb(223, 227, 235) #dfe3eb | — |
| figureHeader · gap | 8px | 12px | +4.00 px / 是 |
| figureHeader · marginBottom | 12px | 22px | +10.00 px / 是 |
| figureHeader · paddingRight | 0px | 46px | +46.00 px / 是 |
| figureNumber · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| figureNumber · fontSize | 14px | 14px | 0.00 px / 否 |
| figureNumber · fontWeight | 400 | 650 | — |
| figureNumber · marginBottom | 0px | 8px | +8.00 px / 是 |
| figureTitle · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| figureTitle · fontSize | 20px | 18px | -2.00 px / 否 |
| figureTitle · fontWeight | 600 | 600 | 相同 |
| figureTitle · lineHeight | 28px | 27.9px | -0.10 px / 否 |
| figureOpen · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| figureOpen · fontSize | 14px | 0px | -14.00 px / 是 |
| figureOpen · position | static | absolute | — |
| figureOpen · rect.width | 44 | 44 | 0.00 px / 否 |
| figureOpen · rect.height | 44 | 44 | 0.00 px / 否 |
| figureMedia · paddingTop | 0px | 10px | +10.00 px / 是 |
| figureMedia · paddingBottom | 0px | 18px | +18.00 px / 是 |
| node · stroke | rgb(102, 102, 102) #666666 | rgb(145, 155, 171) #919bab | — |
| node · strokeWidth | 1px | 1.25px | +0.25 px / 否 |
| node · fill | rgb(255, 255, 255) #ffffff | rgb(255, 255, 255) #ffffff | 相同 |
| decision · stroke | rgb(83, 105, 121) #536979 | rgb(82, 104, 177) #5268b1 | — |
| decision · strokeWidth | 2px | 2px | 0.00 px / 否 |
| decision · fill | rgb(237, 241, 244) #edf1f4 | rgb(238, 242, 255) #eef2ff | — |
| flow · stroke | rgb(102, 102, 102) #666666 | rgb(120, 131, 152) #788398 | — |
| flow · strokeWidth | 2px | 1.6px | -0.40 px / 否 |
| errorFlow · stroke | rgb(139, 97, 89) #8b6159 | rgb(139, 97, 89) #8b6159 | 相同 |
| errorFlow · strokeWidth | 2px | 2px | 0.00 px / 否 |
| figureCaption · color | rgb(102, 102, 102) #666666 | rgb(71, 83, 107) #47536b | — |
| figureCaption · fontSize | 14px | 15px | +1.00 px / 否 |
| figureCaption · fontWeight | 500 | 500 | 相同 |
| figureCaption · lineHeight | 21px | 25.5px | +4.50 px / 是 |
| figureCaption · textAlign | start | center | — |
| figureCaption · marginTop | 0px | 0px | 0.00 px / 否 |
| figureCaption · marginBottom | 0px | 0px | 0.00 px / 否 |
| figureAlternative · color | rgb(102, 102, 102) #666666 | rgb(90, 102, 130) #5a6682 | — |
| figureAlternative · fontSize | 14px | 14px | 0.00 px / 否 |
| figureAlternative · textAlign | start | center | — |
| link · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| link · fontSize | 17px | 17px | 0.00 px / 否 |
| link · fontWeight | 400 | 400 | 相同 |
| tocHover · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocHover · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(242, 244, 250) #f2f4fa | — |
| tocHover · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocHover · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocHover · fontWeight | 400 | 400 | 相同 |

## 1366x768

| 角色 / 属性 | 修改前 infrastructure | P0 preview | 差值 / >2px |
|---|---|---|---|
| page · backgroundColor | rgb(250, 250, 250) #fafafa | rgb(252, 252, 253) #fcfcfd | — |
| page · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| h1 · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| h1 · fontSize | 34px | 34px | 0.00 px / 否 |
| h1 · fontWeight | 650 | 650 | 相同 |
| h1 · lineHeight | 44.2px | 47.6px | +3.40 px / 是 |
| h1 · marginBottom | 16px | 16px | 0.00 px / 否 |
| introMeta · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| introMeta · fontSize | 13px | 14px | +1.00 px / 否 |
| introMeta · fontWeight | 400 | 650 | — |
| introMeta · lineHeight | 19.5px | 21px | +1.50 px / 否 |
| introMeta · marginBottom | 16px | 8px | -8.00 px / 是 |
| introDescription · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| introDescription · fontSize | 17px | 15px | -2.00 px / 否 |
| introDescription · fontWeight | 400 | 400 | 相同 |
| introDescription · lineHeight | 31.45px | 27.75px | -3.70 px / 是 |
| introDescription · marginBottom | 16px | 16px | 0.00 px / 否 |
| h2 · fontSize | 24px | 24px | 0.00 px / 否 |
| h2 · fontWeight | 600 | 600 | 相同 |
| h2 · lineHeight | 33.6px | 33.6px | 0.00 px / 否 |
| h2 · marginTop | 48px | 48px | 0.00 px / 否 |
| h2 · marginBottom | 16px | 16px | 0.00 px / 否 |
| reading · rect.width | 696 | 696 | 0.00 px / 否 |
| reading · fontSize | 17px | 17px | 0.00 px / 否 |
| reading · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| reading · marginTop | 48px | 48px | 0.00 px / 否 |
| handout · rect.width | 696 | 696 | 0.00 px / 否 |
| handout · fontSize | 18px | 18px | 0.00 px / 否 |
| handout · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| handoutText · fontSize | 18px | 18px | 0.00 px / 否 |
| handoutText · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| bodyText · fontSize | 17px | 17px | 0.00 px / 否 |
| bodyText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| bodyText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyHeading · fontSize | 20px | 20px | 0.00 px / 否 |
| bodyHeading · lineHeight | 28px | 28px | 0.00 px / 否 |
| bodyHeading · marginTop | 32px | 32px | 0.00 px / 否 |
| bodyHeading · marginBottom | 16px | 16px | 0.00 px / 否 |
| inlineCode · fontSize | 15px | 15px | 0.00 px / 否 |
| inlineCode · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| code · fontSize | 15px | 15px | 0.00 px / 否 |
| code · lineHeight | 24px | 24px | 0.00 px / 否 |
| guide · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| guide · marginTop | 32px | 24px | -8.00 px / 是 |
| guide · marginBottom | 32px | 32px | 0.00 px / 否 |
| guide · paddingTop | 0px | 0px | 0.00 px / 否 |
| guide · paddingLeft | 16px | 18px | +2.00 px / 否 |
| guide · borderLeftWidth | 1px | 2px | +1.00 px / 否 |
| guide · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(166, 180, 229) #a6b4e5 | — |
| guideLabel · color | rgb(47, 47, 47) #2f2f2f | rgb(64, 87, 167) #4057a7 | — |
| guideLabel · fontSize | 17px | 14px | -3.00 px / 是 |
| guideLabel · fontWeight | 600 | 650 | — |
| guideLabel · lineHeight | 23.8px | 19.6px | -4.20 px / 是 |
| guideLabel · marginBottom | 8px | 8px | 0.00 px / 否 |
| guideText · fontSize | 17px | 17px | 0.00 px / 否 |
| guideText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · fontSize | 17px | 17px | 0.00 px / 否 |
| objectivesItem · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · marginTop | 0px | 8px | +8.00 px / 是 |
| objectivesItem · marginBottom | 0px | 8px | +8.00 px / 是 |
| tocSummary · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| tocSummary · fontSize | 15px | 14px | -1.00 px / 否 |
| tocSummary · fontWeight | 500 | 600 | — |
| tocNormal · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocNormal · fontSize | 15px | 15px | 0.00 px / 否 |
| tocNormal · fontWeight | 400 | 400 | 相同 |
| tocNormal · paddingLeft | 12px | 16px | +4.00 px / 是 |
| tocNormal · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocNormal · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocNormal · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| tocCurrent · color | rgb(47, 47, 47) #2f2f2f | rgb(55, 78, 159) #374e9f | — |
| tocCurrent · fontSize | 15px | 15px | 0.00 px / 否 |
| tocCurrent · fontWeight | 600 | 650 | — |
| tocCurrent · paddingLeft | 11px | 15px | +4.00 px / 是 |
| tocCurrent · borderLeftWidth | 2px | 2px | 0.00 px / 否 |
| tocCurrent · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| tocCurrent · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| takeaway · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(239, 243, 252) #eff3fc | — |
| takeaway · marginTop | 32px | 28px | -4.00 px / 是 |
| takeaway · marginBottom | 32px | 38px | +6.00 px / 是 |
| takeaway · paddingTop | 12px | 15px | +3.00 px / 是 |
| takeaway · paddingLeft | 16px | 20px | +4.00 px / 是 |
| takeaway · borderLeftWidth | 3px | 3px | 0.00 px / 否 |
| takeaway · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(83, 107, 189) #536bbd | — |
| takeawayLabel · color | rgb(64, 91, 112) #405b70 | rgb(59, 81, 158) #3b519e | — |
| takeawayLabel · fontSize | 14px | 14px | 0.00 px / 否 |
| takeawayLabel · fontWeight | 600 | 650 | — |
| takeawayLabel · marginBottom | 4px | 4px | 0.00 px / 否 |
| takeawayKey · color | rgb(56, 56, 56) #383838 | rgb(36, 55, 103) #243767 | — |
| takeawayKey · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayKey · fontWeight | 700 | 650 | — |
| takeawayExplanation · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| takeawayExplanation · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayExplanation · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| figure · marginTop | 32px | 36px | +4.00 px / 是 |
| figure · marginBottom | 32px | 36px | +4.00 px / 是 |
| figure · paddingTop | 0px | 22px | +22.00 px / 是 |
| figure · borderTopWidth | 0px | 1px | +1.00 px / 否 |
| figure · borderTopColor | rgb(56, 56, 56) #383838 | rgb(223, 227, 235) #dfe3eb | — |
| figureHeader · gap | 8px | 12px | +4.00 px / 是 |
| figureHeader · marginBottom | 12px | 22px | +10.00 px / 是 |
| figureHeader · paddingRight | 0px | 46px | +46.00 px / 是 |
| figureNumber · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| figureNumber · fontSize | 14px | 14px | 0.00 px / 否 |
| figureNumber · fontWeight | 400 | 650 | — |
| figureNumber · marginBottom | 0px | 8px | +8.00 px / 是 |
| figureTitle · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| figureTitle · fontSize | 20px | 18px | -2.00 px / 否 |
| figureTitle · fontWeight | 600 | 600 | 相同 |
| figureTitle · lineHeight | 28px | 27.9px | -0.10 px / 否 |
| figureOpen · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| figureOpen · fontSize | 14px | 0px | -14.00 px / 是 |
| figureOpen · position | static | absolute | — |
| figureOpen · rect.width | 44 | 44 | 0.00 px / 否 |
| figureOpen · rect.height | 44 | 44 | 0.00 px / 否 |
| figureMedia · paddingTop | 0px | 10px | +10.00 px / 是 |
| figureMedia · paddingBottom | 0px | 18px | +18.00 px / 是 |
| node · stroke | rgb(102, 102, 102) #666666 | rgb(145, 155, 171) #919bab | — |
| node · strokeWidth | 1px | 1.25px | +0.25 px / 否 |
| node · fill | rgb(255, 255, 255) #ffffff | rgb(255, 255, 255) #ffffff | 相同 |
| decision · stroke | rgb(83, 105, 121) #536979 | rgb(82, 104, 177) #5268b1 | — |
| decision · strokeWidth | 2px | 2px | 0.00 px / 否 |
| decision · fill | rgb(237, 241, 244) #edf1f4 | rgb(238, 242, 255) #eef2ff | — |
| flow · stroke | rgb(102, 102, 102) #666666 | rgb(120, 131, 152) #788398 | — |
| flow · strokeWidth | 2px | 1.6px | -0.40 px / 否 |
| errorFlow · stroke | rgb(139, 97, 89) #8b6159 | rgb(139, 97, 89) #8b6159 | 相同 |
| errorFlow · strokeWidth | 2px | 2px | 0.00 px / 否 |
| figureCaption · color | rgb(102, 102, 102) #666666 | rgb(71, 83, 107) #47536b | — |
| figureCaption · fontSize | 14px | 15px | +1.00 px / 否 |
| figureCaption · fontWeight | 500 | 500 | 相同 |
| figureCaption · lineHeight | 21px | 25.5px | +4.50 px / 是 |
| figureCaption · textAlign | start | center | — |
| figureCaption · marginTop | 0px | 0px | 0.00 px / 否 |
| figureCaption · marginBottom | 0px | 0px | 0.00 px / 否 |
| figureAlternative · color | rgb(102, 102, 102) #666666 | rgb(90, 102, 130) #5a6682 | — |
| figureAlternative · fontSize | 14px | 14px | 0.00 px / 否 |
| figureAlternative · textAlign | start | center | — |
| link · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| link · fontSize | 17px | 17px | 0.00 px / 否 |
| link · fontWeight | 400 | 400 | 相同 |
| tocHover · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocHover · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(242, 244, 250) #f2f4fa | — |
| tocHover · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocHover · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocHover · fontWeight | 400 | 400 | 相同 |

## 768x1024

| 角色 / 属性 | 修改前 infrastructure | P0 preview | 差值 / >2px |
|---|---|---|---|
| page · backgroundColor | rgb(250, 250, 250) #fafafa | rgb(252, 252, 253) #fcfcfd | — |
| page · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| h1 · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| h1 · fontSize | 29.76px | 28px | -1.76 px / 否 |
| h1 · fontWeight | 650 | 650 | 相同 |
| h1 · lineHeight | 38.688px | 39.2px | +0.51 px / 否 |
| h1 · marginBottom | 16px | 16px | 0.00 px / 否 |
| introMeta · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| introMeta · fontSize | 13px | 14px | +1.00 px / 否 |
| introMeta · fontWeight | 400 | 650 | — |
| introMeta · lineHeight | 19.5px | 21px | +1.50 px / 否 |
| introMeta · marginBottom | 16px | 8px | -8.00 px / 是 |
| introDescription · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| introDescription · fontSize | 17px | 15px | -2.00 px / 否 |
| introDescription · fontWeight | 400 | 400 | 相同 |
| introDescription · lineHeight | 31.45px | 27.75px | -3.70 px / 是 |
| introDescription · marginBottom | 16px | 16px | 0.00 px / 否 |
| h2 · fontSize | 24px | 24px | 0.00 px / 否 |
| h2 · fontWeight | 600 | 600 | 相同 |
| h2 · lineHeight | 33.6px | 33.6px | 0.00 px / 否 |
| h2 · marginTop | 48px | 48px | 0.00 px / 否 |
| h2 · marginBottom | 16px | 16px | 0.00 px / 否 |
| reading · rect.width | 696 | 696 | 0.00 px / 否 |
| reading · fontSize | 17px | 17px | 0.00 px / 否 |
| reading · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| reading · marginTop | 48px | 48px | 0.00 px / 否 |
| handout · rect.width | 696 | 696 | 0.00 px / 否 |
| handout · fontSize | 18px | 18px | 0.00 px / 否 |
| handout · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| handoutText · fontSize | 18px | 18px | 0.00 px / 否 |
| handoutText · lineHeight | 33.3px | 33.3px | 0.00 px / 否 |
| handoutText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| bodyText · fontSize | 17px | 17px | 0.00 px / 否 |
| bodyText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| bodyText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyHeading · fontSize | 20px | 20px | 0.00 px / 否 |
| bodyHeading · lineHeight | 28px | 28px | 0.00 px / 否 |
| bodyHeading · marginTop | 32px | 32px | 0.00 px / 否 |
| bodyHeading · marginBottom | 16px | 16px | 0.00 px / 否 |
| inlineCode · fontSize | 15px | 15px | 0.00 px / 否 |
| inlineCode · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| code · fontSize | 15px | 15px | 0.00 px / 否 |
| code · lineHeight | 24px | 24px | 0.00 px / 否 |
| guide · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| guide · marginTop | 32px | 24px | -8.00 px / 是 |
| guide · marginBottom | 32px | 32px | 0.00 px / 否 |
| guide · paddingTop | 0px | 0px | 0.00 px / 否 |
| guide · paddingLeft | 16px | 18px | +2.00 px / 否 |
| guide · borderLeftWidth | 1px | 2px | +1.00 px / 否 |
| guide · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(166, 180, 229) #a6b4e5 | — |
| guideLabel · color | rgb(47, 47, 47) #2f2f2f | rgb(64, 87, 167) #4057a7 | — |
| guideLabel · fontSize | 17px | 14px | -3.00 px / 是 |
| guideLabel · fontWeight | 600 | 650 | — |
| guideLabel · lineHeight | 23.8px | 19.6px | -4.20 px / 是 |
| guideLabel · marginBottom | 8px | 8px | 0.00 px / 否 |
| guideText · fontSize | 17px | 17px | 0.00 px / 否 |
| guideText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · fontSize | 17px | 17px | 0.00 px / 否 |
| objectivesItem · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · marginTop | 0px | 8px | +8.00 px / 是 |
| objectivesItem · marginBottom | 0px | 8px | +8.00 px / 是 |
| tocSummary · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| tocSummary · fontSize | 15px | 14px | -1.00 px / 否 |
| tocSummary · fontWeight | 500 | 600 | — |
| tocNormal · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocNormal · fontSize | 15px | 15px | 0.00 px / 否 |
| tocNormal · fontWeight | 400 | 400 | 相同 |
| tocNormal · paddingLeft | 12px | 16px | +4.00 px / 是 |
| tocNormal · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocNormal · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocNormal · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| tocCurrent · color | rgb(47, 47, 47) #2f2f2f | rgb(55, 78, 159) #374e9f | — |
| tocCurrent · fontSize | 15px | 15px | 0.00 px / 否 |
| tocCurrent · fontWeight | 600 | 650 | — |
| tocCurrent · paddingLeft | 11px | 15px | +4.00 px / 是 |
| tocCurrent · borderLeftWidth | 2px | 2px | 0.00 px / 否 |
| tocCurrent · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| tocCurrent · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| takeaway · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(239, 243, 252) #eff3fc | — |
| takeaway · marginTop | 32px | 28px | -4.00 px / 是 |
| takeaway · marginBottom | 32px | 38px | +6.00 px / 是 |
| takeaway · paddingTop | 12px | 15px | +3.00 px / 是 |
| takeaway · paddingLeft | 16px | 20px | +4.00 px / 是 |
| takeaway · borderLeftWidth | 3px | 3px | 0.00 px / 否 |
| takeaway · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(83, 107, 189) #536bbd | — |
| takeawayLabel · color | rgb(64, 91, 112) #405b70 | rgb(59, 81, 158) #3b519e | — |
| takeawayLabel · fontSize | 14px | 14px | 0.00 px / 否 |
| takeawayLabel · fontWeight | 600 | 650 | — |
| takeawayLabel · marginBottom | 4px | 4px | 0.00 px / 否 |
| takeawayKey · color | rgb(56, 56, 56) #383838 | rgb(36, 55, 103) #243767 | — |
| takeawayKey · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayKey · fontWeight | 700 | 650 | — |
| takeawayExplanation · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| takeawayExplanation · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayExplanation · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| figure · marginTop | 32px | 36px | +4.00 px / 是 |
| figure · marginBottom | 32px | 36px | +4.00 px / 是 |
| figure · paddingTop | 0px | 22px | +22.00 px / 是 |
| figure · borderTopWidth | 0px | 1px | +1.00 px / 否 |
| figure · borderTopColor | rgb(56, 56, 56) #383838 | rgb(223, 227, 235) #dfe3eb | — |
| figureHeader · gap | 8px | 12px | +4.00 px / 是 |
| figureHeader · marginBottom | 12px | 22px | +10.00 px / 是 |
| figureHeader · paddingRight | 0px | 46px | +46.00 px / 是 |
| figureNumber · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| figureNumber · fontSize | 14px | 14px | 0.00 px / 否 |
| figureNumber · fontWeight | 400 | 650 | — |
| figureNumber · marginBottom | 0px | 8px | +8.00 px / 是 |
| figureTitle · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| figureTitle · fontSize | 20px | 18px | -2.00 px / 否 |
| figureTitle · fontWeight | 600 | 600 | 相同 |
| figureTitle · lineHeight | 28px | 27.9px | -0.10 px / 否 |
| figureOpen · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| figureOpen · fontSize | 14px | 0px | -14.00 px / 是 |
| figureOpen · position | static | absolute | — |
| figureOpen · rect.width | 44 | 44 | 0.00 px / 否 |
| figureOpen · rect.height | 44 | 44 | 0.00 px / 否 |
| figureMedia · paddingTop | 0px | 10px | +10.00 px / 是 |
| figureMedia · paddingBottom | 0px | 18px | +18.00 px / 是 |
| node · stroke | rgb(102, 102, 102) #666666 | rgb(145, 155, 171) #919bab | — |
| node · strokeWidth | 1px | 1.25px | +0.25 px / 否 |
| node · fill | rgb(255, 255, 255) #ffffff | rgb(255, 255, 255) #ffffff | 相同 |
| decision · stroke | rgb(83, 105, 121) #536979 | rgb(82, 104, 177) #5268b1 | — |
| decision · strokeWidth | 2px | 2px | 0.00 px / 否 |
| decision · fill | rgb(237, 241, 244) #edf1f4 | rgb(238, 242, 255) #eef2ff | — |
| flow · stroke | rgb(102, 102, 102) #666666 | rgb(120, 131, 152) #788398 | — |
| flow · strokeWidth | 2px | 1.6px | -0.40 px / 否 |
| errorFlow · stroke | rgb(139, 97, 89) #8b6159 | rgb(139, 97, 89) #8b6159 | 相同 |
| errorFlow · strokeWidth | 2px | 2px | 0.00 px / 否 |
| figureCaption · color | rgb(102, 102, 102) #666666 | rgb(71, 83, 107) #47536b | — |
| figureCaption · fontSize | 14px | 15px | +1.00 px / 否 |
| figureCaption · fontWeight | 500 | 500 | 相同 |
| figureCaption · lineHeight | 21px | 25.5px | +4.50 px / 是 |
| figureCaption · textAlign | start | center | — |
| figureCaption · marginTop | 0px | 0px | 0.00 px / 否 |
| figureCaption · marginBottom | 0px | 0px | 0.00 px / 否 |
| figureAlternative · color | rgb(102, 102, 102) #666666 | rgb(90, 102, 130) #5a6682 | — |
| figureAlternative · fontSize | 14px | 14px | 0.00 px / 否 |
| figureAlternative · textAlign | start | center | — |
| link · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| link · fontSize | 17px | 17px | 0.00 px / 否 |
| link · fontWeight | 400 | 400 | 相同 |
| tocHover · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocHover · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(242, 244, 250) #f2f4fa | — |
| tocHover · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocHover · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocHover · fontWeight | 400 | 400 | 相同 |

## 390x844

| 角色 / 属性 | 修改前 infrastructure | P0 preview | 差值 / >2px |
|---|---|---|---|
| page · backgroundColor | rgb(250, 250, 250) #fafafa | rgb(252, 252, 253) #fcfcfd | — |
| page · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| h1 · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| h1 · fontSize | 28px | 28px | 0.00 px / 否 |
| h1 · fontWeight | 650 | 650 | 相同 |
| h1 · lineHeight | 36.4px | 39.2px | +2.80 px / 是 |
| h1 · marginBottom | 16px | 16px | 0.00 px / 否 |
| introMeta · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| introMeta · fontSize | 13px | 14px | +1.00 px / 否 |
| introMeta · fontWeight | 400 | 650 | — |
| introMeta · lineHeight | 19.5px | 21px | +1.50 px / 否 |
| introMeta · marginBottom | 16px | 8px | -8.00 px / 是 |
| introDescription · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| introDescription · fontSize | 17px | 15px | -2.00 px / 否 |
| introDescription · fontWeight | 400 | 400 | 相同 |
| introDescription · lineHeight | 31.45px | 27.75px | -3.70 px / 是 |
| introDescription · marginBottom | 16px | 16px | 0.00 px / 否 |
| h2 · fontSize | 24px | 22px | -2.00 px / 否 |
| h2 · fontWeight | 600 | 600 | 相同 |
| h2 · lineHeight | 33.6px | 30.8px | -2.80 px / 是 |
| h2 · marginTop | 48px | 48px | 0.00 px / 否 |
| h2 · marginBottom | 16px | 16px | 0.00 px / 否 |
| reading · rect.width | 358 | 358 | 0.00 px / 否 |
| reading · fontSize | 17px | 17px | 0.00 px / 否 |
| reading · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| reading · marginTop | 48px | 26px | -22.00 px / 是 |
| handout · rect.width | 358 | 358 | 0.00 px / 否 |
| handout · fontSize | 17px | 17px | 0.00 px / 否 |
| handout · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| handoutText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| handoutText · fontSize | 17px | 17px | 0.00 px / 否 |
| handoutText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| handoutText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| bodyText · fontSize | 17px | 17px | 0.00 px / 否 |
| bodyText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| bodyText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyHeading · fontSize | 20px | 20px | 0.00 px / 否 |
| bodyHeading · lineHeight | 28px | 28px | 0.00 px / 否 |
| bodyHeading · marginTop | 32px | 32px | 0.00 px / 否 |
| bodyHeading · marginBottom | 16px | 16px | 0.00 px / 否 |
| inlineCode · fontSize | 15px | 15px | 0.00 px / 否 |
| inlineCode · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| code · fontSize | 15px | 15px | 0.00 px / 否 |
| code · lineHeight | 24px | 24px | 0.00 px / 否 |
| guide · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| guide · marginTop | 32px | 24px | -8.00 px / 是 |
| guide · marginBottom | 32px | 32px | 0.00 px / 否 |
| guide · paddingTop | 0px | 0px | 0.00 px / 否 |
| guide · paddingLeft | 16px | 18px | +2.00 px / 否 |
| guide · borderLeftWidth | 1px | 2px | +1.00 px / 否 |
| guide · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(166, 180, 229) #a6b4e5 | — |
| guideLabel · color | rgb(47, 47, 47) #2f2f2f | rgb(64, 87, 167) #4057a7 | — |
| guideLabel · fontSize | 17px | 14px | -3.00 px / 是 |
| guideLabel · fontWeight | 600 | 650 | — |
| guideLabel · lineHeight | 23.8px | 19.6px | -4.20 px / 是 |
| guideLabel · marginBottom | 8px | 8px | 0.00 px / 否 |
| guideText · fontSize | 17px | 17px | 0.00 px / 否 |
| guideText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · fontSize | 17px | 17px | 0.00 px / 否 |
| objectivesItem · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · marginTop | 0px | 8px | +8.00 px / 是 |
| objectivesItem · marginBottom | 0px | 8px | +8.00 px / 是 |
| tocSummary · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| tocSummary · fontSize | 15px | 14px | -1.00 px / 否 |
| tocSummary · fontWeight | 500 | 600 | — |
| tocNormal · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocNormal · fontSize | 15px | 15px | 0.00 px / 否 |
| tocNormal · fontWeight | 400 | 400 | 相同 |
| tocNormal · paddingLeft | 12px | 16px | +4.00 px / 是 |
| tocNormal · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocNormal · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocNormal · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| tocCurrent · color | rgb(47, 47, 47) #2f2f2f | rgb(55, 78, 159) #374e9f | — |
| tocCurrent · fontSize | 15px | 15px | 0.00 px / 否 |
| tocCurrent · fontWeight | 600 | 650 | — |
| tocCurrent · paddingLeft | 11px | 15px | +4.00 px / 是 |
| tocCurrent · borderLeftWidth | 2px | 2px | 0.00 px / 否 |
| tocCurrent · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| tocCurrent · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| takeaway · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(239, 243, 252) #eff3fc | — |
| takeaway · marginTop | 32px | 28px | -4.00 px / 是 |
| takeaway · marginBottom | 32px | 38px | +6.00 px / 是 |
| takeaway · paddingTop | 12px | 14px | +2.00 px / 否 |
| takeaway · paddingLeft | 16px | 14px | -2.00 px / 否 |
| takeaway · borderLeftWidth | 3px | 3px | 0.00 px / 否 |
| takeaway · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(83, 107, 189) #536bbd | — |
| takeawayLabel · color | rgb(64, 91, 112) #405b70 | rgb(59, 81, 158) #3b519e | — |
| takeawayLabel · fontSize | 14px | 14px | 0.00 px / 否 |
| takeawayLabel · fontWeight | 600 | 650 | — |
| takeawayLabel · marginBottom | 4px | 4px | 0.00 px / 否 |
| takeawayKey · color | rgb(56, 56, 56) #383838 | rgb(36, 55, 103) #243767 | — |
| takeawayKey · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayKey · fontWeight | 700 | 650 | — |
| takeawayExplanation · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| takeawayExplanation · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayExplanation · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| figure · marginTop | 32px | 36px | +4.00 px / 是 |
| figure · marginBottom | 32px | 36px | +4.00 px / 是 |
| figure · paddingTop | 0px | 22px | +22.00 px / 是 |
| figure · borderTopWidth | 0px | 1px | +1.00 px / 否 |
| figure · borderTopColor | rgb(56, 56, 56) #383838 | rgb(223, 227, 235) #dfe3eb | — |
| figureHeader · gap | 8px | 12px | +4.00 px / 是 |
| figureHeader · marginBottom | 12px | 22px | +10.00 px / 是 |
| figureHeader · paddingRight | 0px | 46px | +46.00 px / 是 |
| figureNumber · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| figureNumber · fontSize | 14px | 14px | 0.00 px / 否 |
| figureNumber · fontWeight | 400 | 650 | — |
| figureNumber · marginBottom | 0px | 8px | +8.00 px / 是 |
| figureTitle · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| figureTitle · fontSize | 20px | 18px | -2.00 px / 否 |
| figureTitle · fontWeight | 600 | 600 | 相同 |
| figureTitle · lineHeight | 28px | 27.9px | -0.10 px / 否 |
| figureOpen · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| figureOpen · fontSize | 14px | 0px | -14.00 px / 是 |
| figureOpen · position | static | absolute | — |
| figureOpen · rect.width | 44 | 44 | 0.00 px / 否 |
| figureOpen · rect.height | 44 | 44 | 0.00 px / 否 |
| figureMedia · paddingTop | 0px | 10px | +10.00 px / 是 |
| figureMedia · paddingBottom | 0px | 18px | +18.00 px / 是 |
| node · stroke | rgb(102, 102, 102) #666666 | rgb(145, 155, 171) #919bab | — |
| node · strokeWidth | 1px | 1.25px | +0.25 px / 否 |
| node · fill | rgb(255, 255, 255) #ffffff | rgb(255, 255, 255) #ffffff | 相同 |
| decision · stroke | rgb(83, 105, 121) #536979 | rgb(82, 104, 177) #5268b1 | — |
| decision · strokeWidth | 2px | 2px | 0.00 px / 否 |
| decision · fill | rgb(237, 241, 244) #edf1f4 | rgb(238, 242, 255) #eef2ff | — |
| flow · stroke | rgb(102, 102, 102) #666666 | rgb(120, 131, 152) #788398 | — |
| flow · strokeWidth | 2px | 1.6px | -0.40 px / 否 |
| errorFlow · stroke | rgb(139, 97, 89) #8b6159 | rgb(139, 97, 89) #8b6159 | 相同 |
| errorFlow · strokeWidth | 2px | 2px | 0.00 px / 否 |
| figureCaption · color | rgb(102, 102, 102) #666666 | rgb(71, 83, 107) #47536b | — |
| figureCaption · fontSize | 14px | 15px | +1.00 px / 否 |
| figureCaption · fontWeight | 500 | 500 | 相同 |
| figureCaption · lineHeight | 21px | 25.5px | +4.50 px / 是 |
| figureCaption · textAlign | start | left | — |
| figureCaption · marginTop | 0px | 0px | 0.00 px / 否 |
| figureCaption · marginBottom | 0px | 0px | 0.00 px / 否 |
| figureAlternative · color | rgb(102, 102, 102) #666666 | rgb(90, 102, 130) #5a6682 | — |
| figureAlternative · fontSize | 14px | 14px | 0.00 px / 否 |
| figureAlternative · textAlign | start | center | — |
| link · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| link · fontSize | 17px | 17px | 0.00 px / 否 |
| link · fontWeight | 400 | 400 | 相同 |
| tocHover · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocHover · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(242, 244, 250) #f2f4fa | — |
| tocHover · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocHover · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocHover · fontWeight | 400 | 400 | 相同 |

## 375x812

| 角色 / 属性 | 修改前 infrastructure | P0 preview | 差值 / >2px |
|---|---|---|---|
| page · backgroundColor | rgb(250, 250, 250) #fafafa | rgb(252, 252, 253) #fcfcfd | — |
| page · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| h1 · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| h1 · fontSize | 28px | 28px | 0.00 px / 否 |
| h1 · fontWeight | 650 | 650 | 相同 |
| h1 · lineHeight | 36.4px | 39.2px | +2.80 px / 是 |
| h1 · marginBottom | 16px | 16px | 0.00 px / 否 |
| introMeta · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| introMeta · fontSize | 13px | 14px | +1.00 px / 否 |
| introMeta · fontWeight | 400 | 650 | — |
| introMeta · lineHeight | 19.5px | 21px | +1.50 px / 否 |
| introMeta · marginBottom | 16px | 8px | -8.00 px / 是 |
| introDescription · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| introDescription · fontSize | 17px | 15px | -2.00 px / 否 |
| introDescription · fontWeight | 400 | 400 | 相同 |
| introDescription · lineHeight | 31.45px | 27.75px | -3.70 px / 是 |
| introDescription · marginBottom | 16px | 16px | 0.00 px / 否 |
| h2 · fontSize | 24px | 22px | -2.00 px / 否 |
| h2 · fontWeight | 600 | 600 | 相同 |
| h2 · lineHeight | 33.6px | 30.8px | -2.80 px / 是 |
| h2 · marginTop | 48px | 48px | 0.00 px / 否 |
| h2 · marginBottom | 16px | 16px | 0.00 px / 否 |
| reading · rect.width | 343 | 343 | 0.00 px / 否 |
| reading · fontSize | 17px | 17px | 0.00 px / 否 |
| reading · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| reading · marginTop | 48px | 26px | -22.00 px / 是 |
| handout · rect.width | 343 | 343 | 0.00 px / 否 |
| handout · fontSize | 17px | 17px | 0.00 px / 否 |
| handout · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| handoutText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| handoutText · fontSize | 17px | 17px | 0.00 px / 否 |
| handoutText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| handoutText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyText · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| bodyText · fontSize | 17px | 17px | 0.00 px / 否 |
| bodyText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| bodyText · marginBottom | 16px | 16px | 0.00 px / 否 |
| bodyHeading · fontSize | 20px | 20px | 0.00 px / 否 |
| bodyHeading · lineHeight | 28px | 28px | 0.00 px / 否 |
| bodyHeading · marginTop | 32px | 32px | 0.00 px / 否 |
| bodyHeading · marginBottom | 16px | 16px | 0.00 px / 否 |
| inlineCode · fontSize | 15px | 15px | 0.00 px / 否 |
| inlineCode · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| code · fontSize | 15px | 15px | 0.00 px / 否 |
| code · lineHeight | 24px | 24px | 0.00 px / 否 |
| guide · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| guide · marginTop | 32px | 24px | -8.00 px / 是 |
| guide · marginBottom | 32px | 32px | 0.00 px / 否 |
| guide · paddingTop | 0px | 0px | 0.00 px / 否 |
| guide · paddingLeft | 16px | 18px | +2.00 px / 否 |
| guide · borderLeftWidth | 1px | 2px | +1.00 px / 否 |
| guide · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(166, 180, 229) #a6b4e5 | — |
| guideLabel · color | rgb(47, 47, 47) #2f2f2f | rgb(64, 87, 167) #4057a7 | — |
| guideLabel · fontSize | 17px | 14px | -3.00 px / 是 |
| guideLabel · fontWeight | 600 | 650 | — |
| guideLabel · lineHeight | 23.8px | 19.6px | -4.20 px / 是 |
| guideLabel · marginBottom | 8px | 8px | 0.00 px / 否 |
| guideText · fontSize | 17px | 17px | 0.00 px / 否 |
| guideText · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · fontSize | 17px | 17px | 0.00 px / 否 |
| objectivesItem · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| objectivesItem · marginTop | 0px | 8px | +8.00 px / 是 |
| objectivesItem · marginBottom | 0px | 8px | +8.00 px / 是 |
| tocSummary · color | rgb(56, 56, 56) #383838 | rgb(96, 105, 122) #60697a | — |
| tocSummary · fontSize | 15px | 14px | -1.00 px / 否 |
| tocSummary · fontWeight | 500 | 600 | — |
| tocNormal · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocNormal · fontSize | 15px | 15px | 0.00 px / 否 |
| tocNormal · fontWeight | 400 | 400 | 相同 |
| tocNormal · paddingLeft | 12px | 16px | +4.00 px / 是 |
| tocNormal · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocNormal · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocNormal · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| tocCurrent · color | rgb(47, 47, 47) #2f2f2f | rgb(55, 78, 159) #374e9f | — |
| tocCurrent · fontSize | 15px | 15px | 0.00 px / 否 |
| tocCurrent · fontWeight | 600 | 650 | — |
| tocCurrent · paddingLeft | 11px | 15px | +4.00 px / 是 |
| tocCurrent · borderLeftWidth | 2px | 2px | 0.00 px / 否 |
| tocCurrent · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| tocCurrent · backgroundColor | rgba(0, 0, 0, 0) #00000000 | rgba(0, 0, 0, 0) #00000000 | 相同 |
| takeaway · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(239, 243, 252) #eff3fc | — |
| takeaway · marginTop | 32px | 28px | -4.00 px / 是 |
| takeaway · marginBottom | 32px | 38px | +6.00 px / 是 |
| takeaway · paddingTop | 12px | 14px | +2.00 px / 否 |
| takeaway · paddingLeft | 16px | 14px | -2.00 px / 否 |
| takeaway · borderLeftWidth | 3px | 3px | 0.00 px / 否 |
| takeaway · borderLeftColor | rgb(64, 91, 112) #405b70 | rgb(83, 107, 189) #536bbd | — |
| takeawayLabel · color | rgb(64, 91, 112) #405b70 | rgb(59, 81, 158) #3b519e | — |
| takeawayLabel · fontSize | 14px | 14px | 0.00 px / 否 |
| takeawayLabel · fontWeight | 600 | 650 | — |
| takeawayLabel · marginBottom | 4px | 4px | 0.00 px / 否 |
| takeawayKey · color | rgb(56, 56, 56) #383838 | rgb(36, 55, 103) #243767 | — |
| takeawayKey · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayKey · fontWeight | 700 | 650 | — |
| takeawayExplanation · color | rgb(56, 56, 56) #383838 | rgb(55, 59, 66) #373b42 | — |
| takeawayExplanation · fontSize | 17px | 17px | 0.00 px / 否 |
| takeawayExplanation · lineHeight | 31.45px | 31.45px | 0.00 px / 否 |
| figure · marginTop | 32px | 36px | +4.00 px / 是 |
| figure · marginBottom | 32px | 36px | +4.00 px / 是 |
| figure · paddingTop | 0px | 22px | +22.00 px / 是 |
| figure · borderTopWidth | 0px | 1px | +1.00 px / 否 |
| figure · borderTopColor | rgb(56, 56, 56) #383838 | rgb(223, 227, 235) #dfe3eb | — |
| figureHeader · gap | 8px | 12px | +4.00 px / 是 |
| figureHeader · marginBottom | 12px | 22px | +10.00 px / 是 |
| figureHeader · paddingRight | 0px | 46px | +46.00 px / 是 |
| figureNumber · color | rgb(102, 102, 102) #666666 | rgb(64, 87, 167) #4057a7 | — |
| figureNumber · fontSize | 14px | 14px | 0.00 px / 否 |
| figureNumber · fontWeight | 400 | 650 | — |
| figureNumber · marginBottom | 0px | 8px | +8.00 px / 是 |
| figureTitle · color | rgb(47, 47, 47) #2f2f2f | rgb(32, 36, 43) #20242b | — |
| figureTitle · fontSize | 20px | 18px | -2.00 px / 否 |
| figureTitle · fontWeight | 600 | 600 | 相同 |
| figureTitle · lineHeight | 28px | 27.9px | -0.10 px / 否 |
| figureOpen · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| figureOpen · fontSize | 14px | 0px | -14.00 px / 是 |
| figureOpen · position | static | absolute | — |
| figureOpen · rect.width | 44 | 44 | 0.00 px / 否 |
| figureOpen · rect.height | 44 | 44 | 0.00 px / 否 |
| figureMedia · paddingTop | 0px | 10px | +10.00 px / 是 |
| figureMedia · paddingBottom | 0px | 18px | +18.00 px / 是 |
| node · stroke | rgb(102, 102, 102) #666666 | rgb(145, 155, 171) #919bab | — |
| node · strokeWidth | 1px | 1.25px | +0.25 px / 否 |
| node · fill | rgb(255, 255, 255) #ffffff | rgb(255, 255, 255) #ffffff | 相同 |
| decision · stroke | rgb(83, 105, 121) #536979 | rgb(82, 104, 177) #5268b1 | — |
| decision · strokeWidth | 2px | 2px | 0.00 px / 否 |
| decision · fill | rgb(237, 241, 244) #edf1f4 | rgb(238, 242, 255) #eef2ff | — |
| flow · stroke | rgb(102, 102, 102) #666666 | rgb(120, 131, 152) #788398 | — |
| flow · strokeWidth | 2px | 1.6px | -0.40 px / 否 |
| errorFlow · stroke | rgb(139, 97, 89) #8b6159 | rgb(139, 97, 89) #8b6159 | 相同 |
| errorFlow · strokeWidth | 2px | 2px | 0.00 px / 否 |
| figureCaption · color | rgb(102, 102, 102) #666666 | rgb(71, 83, 107) #47536b | — |
| figureCaption · fontSize | 14px | 15px | +1.00 px / 否 |
| figureCaption · fontWeight | 500 | 500 | 相同 |
| figureCaption · lineHeight | 21px | 25.5px | +4.50 px / 是 |
| figureCaption · textAlign | start | left | — |
| figureCaption · marginTop | 0px | 0px | 0.00 px / 否 |
| figureCaption · marginBottom | 0px | 0px | 0.00 px / 否 |
| figureAlternative · color | rgb(102, 102, 102) #666666 | rgb(90, 102, 130) #5a6682 | — |
| figureAlternative · fontSize | 14px | 14px | 0.00 px / 否 |
| figureAlternative · textAlign | start | center | — |
| link · color | rgb(64, 91, 112) #405b70 | rgb(64, 87, 167) #4057a7 | — |
| link · fontSize | 17px | 17px | 0.00 px / 否 |
| link · fontWeight | 400 | 400 | 相同 |
| tocHover · color | rgb(82, 82, 82) #525252 | rgb(89, 97, 115) #596173 | — |
| tocHover · backgroundColor | rgb(244, 244, 244) #f4f4f4 | rgb(242, 244, 250) #f2f4fa | — |
| tocHover · borderLeftColor | rgb(212, 212, 212) #d4d4d4 | rgb(223, 227, 235) #dfe3eb | — |
| tocHover · borderLeftWidth | 1px | 1px | 0.00 px / 否 |
| tocHover · fontWeight | 400 | 400 | 相同 |

