# Issue 27 第二轮最终差异矩阵

实测 Chromium、file://、DPR 1；preview P0 在每视口重新打开并断言。列依次为旧值 → 修正后 → 当前 preview P0；差值 = 修正后 − preview，绝对值 >2px 标记 ⚠，颜色/字重等为精确字符串比较。文案导致的换行及容器高度不可单凭几何判失败；preview 的伪元素与正式 DOM 不完全可比。原始几何、滚动和截图路径： [before](metrics-before.json)、[after](metrics-after.json)。

## 1920x1080

|角色·属性|before|after|preview P0|after − preview|
|---|---|---|---|---|
|page · backgroundColor|rgb(250, 250, 250)|rgb(252, 252, 253)|rgb(252, 252, 253)|相同|
|page · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|h1 · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|h1 · fontSize|34px|34px|34px|0px|
|h1 · fontWeight|650|650|650|相同|
|h1 · lineHeight|44.2px|47.6px|47.6px|0px|
|h1 · marginBottom|16px|16px|16px|0px|
|introMeta · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|introMeta · fontSize|13px|14px|14px|0px|
|introMeta · fontWeight|400|650|650|相同|
|introMeta · lineHeight|19.5px|21px|21px|0px|
|introMeta · marginBottom|16px|8px|8px|0px|
|introDescription · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|introDescription · fontSize|17px|15px|15px|0px|
|introDescription · fontWeight|400|400|400|相同|
|introDescription · lineHeight|31.45px|27.75px|27.75px|0px|
|introDescription · marginBottom|16px|16px|16px|0px|
|h2 · fontSize|24px|24px|24px|0px|
|h2 · fontWeight|600|600|600|相同|
|h2 · lineHeight|33.6px|33.6px|33.6px|0px|
|h2 · marginTop|48px|48px|48px|0px|
|h2 · marginBottom|16px|16px|16px|0px|
|reading · rect.width|696|696|696|0px|
|reading · fontSize|17px|17px|17px|0px|
|reading · lineHeight|31.45px|31.45px|31.45px|0px|
|reading · marginTop|48px|48px|48px|0px|
|handout · rect.width|696|696|696|0px|
|handout · fontSize|18px|18px|18px|0px|
|handout · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|handoutText · fontSize|18px|18px|18px|0px|
|handoutText · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · marginBottom|16px|16px|16px|0px|
|bodyText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|bodyText · fontSize|17px|17px|17px|0px|
|bodyText · lineHeight|31.45px|31.45px|31.45px|0px|
|bodyText · marginBottom|16px|16px|16px|0px|
|bodyHeading · fontSize|20px|20px|20px|0px|
|bodyHeading · lineHeight|28px|28px|28px|0px|
|bodyHeading · marginTop|32px|32px|32px|0px|
|bodyHeading · marginBottom|16px|16px|16px|0px|
|inlineCode · fontSize|15px|15px|15px|0px|
|inlineCode · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|code · fontSize|15px|15px|15px|0px|
|code · lineHeight|24px|24px|24px|0px|
|guide · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|guide · marginTop|32px|24px|24px|0px|
|guide · marginBottom|32px|32px|32px|0px|
|guide · paddingTop|0px|0px|0px|0px|
|guide · paddingLeft|16px|18px|18px|0px|
|guide · borderLeftWidth|1px|2px|2px|0px|
|guide · borderLeftColor|rgb(212, 212, 212)|rgb(166, 180, 229)|rgb(166, 180, 229)|相同|
|guideLabel · color|rgb(47, 47, 47)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|guideLabel · fontSize|17px|14px|14px|0px|
|guideLabel · fontWeight|600|650|650|相同|
|guideLabel · lineHeight|23.8px|19.6px|19.6px|0px|
|guideLabel · marginBottom|8px|8px|8px|0px|
|guideText · fontSize|17px|17px|17px|0px|
|guideText · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · fontSize|17px|17px|17px|0px|
|objectivesItem · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · marginTop|0px|8px|8px|0px|
|objectivesItem · marginBottom|0px|8px|8px|0px|
|tocSummary · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|tocSummary · fontSize|15px|14px|14px|0px|
|tocSummary · fontWeight|500|600|600|相同|
|tocNormal · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocNormal · fontSize|15px|15px|15px|0px|
|tocNormal · fontWeight|400|400|400|相同|
|tocNormal · paddingLeft|12px|16px|16px|0px|
|tocNormal · borderLeftWidth|1px|1px|1px|0px|
|tocNormal · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocNormal · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|tocCurrent · color|rgb(47, 47, 47)|rgb(55, 78, 159)|rgb(55, 78, 159)|相同|
|tocCurrent · fontSize|15px|15px|15px|0px|
|tocCurrent · fontWeight|600|650|650|相同|
|tocCurrent · paddingLeft|11px|15px|15px|0px|
|tocCurrent · borderLeftWidth|2px|2px|2px|0px|
|tocCurrent · borderLeftColor|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|tocCurrent · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|takeaway · backgroundColor|rgb(244, 244, 244)|rgb(239, 243, 252)|rgb(239, 243, 252)|相同|
|takeaway · marginTop|32px|28px|28px|0px|
|takeaway · marginBottom|32px|38px|38px|0px|
|takeaway · paddingTop|12px|15px|15px|0px|
|takeaway · paddingLeft|16px|20px|20px|0px|
|takeaway · borderLeftWidth|3px|3px|3px|0px|
|takeaway · borderLeftColor|rgb(64, 91, 112)|rgb(83, 107, 189)|rgb(83, 107, 189)|相同|
|takeawayLabel · color|rgb(64, 91, 112)|rgb(59, 81, 158)|rgb(59, 81, 158)|相同|
|takeawayLabel · fontSize|14px|14px|14px|0px|
|takeawayLabel · fontWeight|600|650|650|相同|
|takeawayLabel · marginBottom|4px|4px|4px|0px|
|takeawayKey · color|rgb(56, 56, 56)|rgb(36, 55, 103)|rgb(36, 55, 103)|相同|
|takeawayKey · fontSize|17px|17px|17px|0px|
|takeawayKey · fontWeight|700|650|650|相同|
|takeawayExplanation · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|takeawayExplanation · fontSize|17px|17px|17px|0px|
|takeawayExplanation · lineHeight|31.45px|31.45px|31.45px|0px|
|figure · marginTop|32px|36px|36px|0px|
|figure · marginBottom|32px|36px|36px|0px|
|figure · paddingTop|0px|22px|22px|0px|
|figure · borderTopWidth|0px|1px|1px|0px|
|figure · borderTopColor|rgb(56, 56, 56)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|figureHeader · gap|8px|12px|12px|0px|
|figureHeader · marginBottom|12px|22px|22px|0px|
|figureHeader · paddingRight|0px|46px|46px|0px|
|figureNumber · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureNumber · fontSize|14px|14px|14px|0px|
|figureNumber · fontWeight|400|650|650|相同|
|figureNumber · marginBottom|0px|8px|8px|0px|
|figureTitle · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|figureTitle · fontSize|20px|18px|18px|0px|
|figureTitle · fontWeight|600|600|600|相同|
|figureTitle · lineHeight|28px|27.9px|27.9px|0px|
|figureOpen · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureOpen · fontSize|14px|14px|0px|14px ⚠|
|figureOpen · position|static|absolute|absolute|相同|
|figureOpen · rect.width|44|44|44|0px|
|figureOpen · rect.height|44|44|44|0px|
|figureMedia · paddingTop|0px|10px|10px|0px|
|figureMedia · paddingBottom|0px|18px|18px|0px|
|node · stroke|rgb(102, 102, 102)|rgb(145, 155, 171)|rgb(145, 155, 171)|相同|
|node · strokeWidth|1px|1.25px|1.25px|0px|
|node · fill|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(255, 255, 255)|相同|
|decision · stroke|rgb(83, 105, 121)|rgb(82, 104, 177)|rgb(82, 104, 177)|相同|
|decision · strokeWidth|2px|2px|2px|0px|
|decision · fill|rgb(237, 241, 244)|rgb(238, 242, 255)|rgb(238, 242, 255)|相同|
|flow · stroke|rgb(102, 102, 102)|rgb(120, 131, 152)|rgb(120, 131, 152)|相同|
|flow · strokeWidth|2px|1.6px|1.6px|0px|
|errorFlow · stroke|rgb(139, 97, 89)|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|errorFlow · strokeWidth|2px|2px|2px|0px|
|figureCaption · color|rgb(102, 102, 102)|rgb(71, 83, 107)|rgb(71, 83, 107)|相同|
|figureCaption · fontSize|14px|15px|15px|0px|
|figureCaption · fontWeight|500|500|500|相同|
|figureCaption · lineHeight|21px|25.5px|25.5px|0px|
|figureCaption · textAlign|start|center|center|相同|
|figureCaption · marginTop|0px|0px|0px|0px|
|figureCaption · marginBottom|0px|0px|0px|0px|
|figureAlternative · color|rgb(102, 102, 102)|rgb(90, 102, 130)|rgb(90, 102, 130)|相同|
|figureAlternative · fontSize|14px|14px|14px|0px|
|figureAlternative · textAlign|start|center|center|相同|
|link · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|link · fontSize|17px|17px|17px|0px|
|link · fontWeight|400|400|400|相同|
|marker · fill|缺失|rgb(102, 102, 102)|rgb(102, 102, 102)|相同|
|markerError · fill|缺失|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|tocHover · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocHover · backgroundColor|rgb(244, 244, 244)|rgb(242, 244, 250)|rgb(242, 244, 250)|相同|
|tocHover · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocHover · borderLeftWidth|1px|1px|1px|0px|
|tocHover · fontWeight|400|400|400|相同|

## 1440x900

|角色·属性|before|after|preview P0|after − preview|
|---|---|---|---|---|
|page · backgroundColor|rgb(250, 250, 250)|rgb(252, 252, 253)|rgb(252, 252, 253)|相同|
|page · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|h1 · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|h1 · fontSize|34px|34px|34px|0px|
|h1 · fontWeight|650|650|650|相同|
|h1 · lineHeight|44.2px|47.6px|47.6px|0px|
|h1 · marginBottom|16px|16px|16px|0px|
|introMeta · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|introMeta · fontSize|13px|14px|14px|0px|
|introMeta · fontWeight|400|650|650|相同|
|introMeta · lineHeight|19.5px|21px|21px|0px|
|introMeta · marginBottom|16px|8px|8px|0px|
|introDescription · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|introDescription · fontSize|17px|15px|15px|0px|
|introDescription · fontWeight|400|400|400|相同|
|introDescription · lineHeight|31.45px|27.75px|27.75px|0px|
|introDescription · marginBottom|16px|16px|16px|0px|
|h2 · fontSize|24px|24px|24px|0px|
|h2 · fontWeight|600|600|600|相同|
|h2 · lineHeight|33.6px|33.6px|33.6px|0px|
|h2 · marginTop|48px|48px|48px|0px|
|h2 · marginBottom|16px|16px|16px|0px|
|reading · rect.width|696|696|696|0px|
|reading · fontSize|17px|17px|17px|0px|
|reading · lineHeight|31.45px|31.45px|31.45px|0px|
|reading · marginTop|48px|48px|48px|0px|
|handout · rect.width|696|696|696|0px|
|handout · fontSize|18px|18px|18px|0px|
|handout · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|handoutText · fontSize|18px|18px|18px|0px|
|handoutText · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · marginBottom|16px|16px|16px|0px|
|bodyText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|bodyText · fontSize|17px|17px|17px|0px|
|bodyText · lineHeight|31.45px|31.45px|31.45px|0px|
|bodyText · marginBottom|16px|16px|16px|0px|
|bodyHeading · fontSize|20px|20px|20px|0px|
|bodyHeading · lineHeight|28px|28px|28px|0px|
|bodyHeading · marginTop|32px|32px|32px|0px|
|bodyHeading · marginBottom|16px|16px|16px|0px|
|inlineCode · fontSize|15px|15px|15px|0px|
|inlineCode · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|code · fontSize|15px|15px|15px|0px|
|code · lineHeight|24px|24px|24px|0px|
|guide · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|guide · marginTop|32px|24px|24px|0px|
|guide · marginBottom|32px|32px|32px|0px|
|guide · paddingTop|0px|0px|0px|0px|
|guide · paddingLeft|16px|18px|18px|0px|
|guide · borderLeftWidth|1px|2px|2px|0px|
|guide · borderLeftColor|rgb(212, 212, 212)|rgb(166, 180, 229)|rgb(166, 180, 229)|相同|
|guideLabel · color|rgb(47, 47, 47)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|guideLabel · fontSize|17px|14px|14px|0px|
|guideLabel · fontWeight|600|650|650|相同|
|guideLabel · lineHeight|23.8px|19.6px|19.6px|0px|
|guideLabel · marginBottom|8px|8px|8px|0px|
|guideText · fontSize|17px|17px|17px|0px|
|guideText · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · fontSize|17px|17px|17px|0px|
|objectivesItem · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · marginTop|0px|8px|8px|0px|
|objectivesItem · marginBottom|0px|8px|8px|0px|
|tocSummary · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|tocSummary · fontSize|15px|14px|14px|0px|
|tocSummary · fontWeight|500|600|600|相同|
|tocNormal · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocNormal · fontSize|15px|15px|15px|0px|
|tocNormal · fontWeight|400|400|400|相同|
|tocNormal · paddingLeft|12px|16px|16px|0px|
|tocNormal · borderLeftWidth|1px|1px|1px|0px|
|tocNormal · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocNormal · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|tocCurrent · color|rgb(47, 47, 47)|rgb(55, 78, 159)|rgb(55, 78, 159)|相同|
|tocCurrent · fontSize|15px|15px|15px|0px|
|tocCurrent · fontWeight|600|650|650|相同|
|tocCurrent · paddingLeft|11px|15px|15px|0px|
|tocCurrent · borderLeftWidth|2px|2px|2px|0px|
|tocCurrent · borderLeftColor|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|tocCurrent · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|takeaway · backgroundColor|rgb(244, 244, 244)|rgb(239, 243, 252)|rgb(239, 243, 252)|相同|
|takeaway · marginTop|32px|28px|28px|0px|
|takeaway · marginBottom|32px|38px|38px|0px|
|takeaway · paddingTop|12px|15px|15px|0px|
|takeaway · paddingLeft|16px|20px|20px|0px|
|takeaway · borderLeftWidth|3px|3px|3px|0px|
|takeaway · borderLeftColor|rgb(64, 91, 112)|rgb(83, 107, 189)|rgb(83, 107, 189)|相同|
|takeawayLabel · color|rgb(64, 91, 112)|rgb(59, 81, 158)|rgb(59, 81, 158)|相同|
|takeawayLabel · fontSize|14px|14px|14px|0px|
|takeawayLabel · fontWeight|600|650|650|相同|
|takeawayLabel · marginBottom|4px|4px|4px|0px|
|takeawayKey · color|rgb(56, 56, 56)|rgb(36, 55, 103)|rgb(36, 55, 103)|相同|
|takeawayKey · fontSize|17px|17px|17px|0px|
|takeawayKey · fontWeight|700|650|650|相同|
|takeawayExplanation · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|takeawayExplanation · fontSize|17px|17px|17px|0px|
|takeawayExplanation · lineHeight|31.45px|31.45px|31.45px|0px|
|figure · marginTop|32px|36px|36px|0px|
|figure · marginBottom|32px|36px|36px|0px|
|figure · paddingTop|0px|22px|22px|0px|
|figure · borderTopWidth|0px|1px|1px|0px|
|figure · borderTopColor|rgb(56, 56, 56)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|figureHeader · gap|8px|12px|12px|0px|
|figureHeader · marginBottom|12px|22px|22px|0px|
|figureHeader · paddingRight|0px|46px|46px|0px|
|figureNumber · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureNumber · fontSize|14px|14px|14px|0px|
|figureNumber · fontWeight|400|650|650|相同|
|figureNumber · marginBottom|0px|8px|8px|0px|
|figureTitle · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|figureTitle · fontSize|20px|18px|18px|0px|
|figureTitle · fontWeight|600|600|600|相同|
|figureTitle · lineHeight|28px|27.9px|27.9px|0px|
|figureOpen · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureOpen · fontSize|14px|14px|0px|14px ⚠|
|figureOpen · position|static|absolute|absolute|相同|
|figureOpen · rect.width|44|44|44|0px|
|figureOpen · rect.height|44|44|44|0px|
|figureMedia · paddingTop|0px|10px|10px|0px|
|figureMedia · paddingBottom|0px|18px|18px|0px|
|node · stroke|rgb(102, 102, 102)|rgb(145, 155, 171)|rgb(145, 155, 171)|相同|
|node · strokeWidth|1px|1.25px|1.25px|0px|
|node · fill|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(255, 255, 255)|相同|
|decision · stroke|rgb(83, 105, 121)|rgb(82, 104, 177)|rgb(82, 104, 177)|相同|
|decision · strokeWidth|2px|2px|2px|0px|
|decision · fill|rgb(237, 241, 244)|rgb(238, 242, 255)|rgb(238, 242, 255)|相同|
|flow · stroke|rgb(102, 102, 102)|rgb(120, 131, 152)|rgb(120, 131, 152)|相同|
|flow · strokeWidth|2px|1.6px|1.6px|0px|
|errorFlow · stroke|rgb(139, 97, 89)|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|errorFlow · strokeWidth|2px|2px|2px|0px|
|figureCaption · color|rgb(102, 102, 102)|rgb(71, 83, 107)|rgb(71, 83, 107)|相同|
|figureCaption · fontSize|14px|15px|15px|0px|
|figureCaption · fontWeight|500|500|500|相同|
|figureCaption · lineHeight|21px|25.5px|25.5px|0px|
|figureCaption · textAlign|start|center|center|相同|
|figureCaption · marginTop|0px|0px|0px|0px|
|figureCaption · marginBottom|0px|0px|0px|0px|
|figureAlternative · color|rgb(102, 102, 102)|rgb(90, 102, 130)|rgb(90, 102, 130)|相同|
|figureAlternative · fontSize|14px|14px|14px|0px|
|figureAlternative · textAlign|start|center|center|相同|
|link · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|link · fontSize|17px|17px|17px|0px|
|link · fontWeight|400|400|400|相同|
|marker · fill|缺失|rgb(102, 102, 102)|rgb(102, 102, 102)|相同|
|markerError · fill|缺失|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|tocHover · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocHover · backgroundColor|rgb(244, 244, 244)|rgb(242, 244, 250)|rgb(242, 244, 250)|相同|
|tocHover · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocHover · borderLeftWidth|1px|1px|1px|0px|
|tocHover · fontWeight|400|400|400|相同|

## 1366x768

|角色·属性|before|after|preview P0|after − preview|
|---|---|---|---|---|
|page · backgroundColor|rgb(250, 250, 250)|rgb(252, 252, 253)|rgb(252, 252, 253)|相同|
|page · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|h1 · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|h1 · fontSize|34px|34px|34px|0px|
|h1 · fontWeight|650|650|650|相同|
|h1 · lineHeight|44.2px|47.6px|47.6px|0px|
|h1 · marginBottom|16px|16px|16px|0px|
|introMeta · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|introMeta · fontSize|13px|14px|14px|0px|
|introMeta · fontWeight|400|650|650|相同|
|introMeta · lineHeight|19.5px|21px|21px|0px|
|introMeta · marginBottom|16px|8px|8px|0px|
|introDescription · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|introDescription · fontSize|17px|15px|15px|0px|
|introDescription · fontWeight|400|400|400|相同|
|introDescription · lineHeight|31.45px|27.75px|27.75px|0px|
|introDescription · marginBottom|16px|16px|16px|0px|
|h2 · fontSize|24px|24px|24px|0px|
|h2 · fontWeight|600|600|600|相同|
|h2 · lineHeight|33.6px|33.6px|33.6px|0px|
|h2 · marginTop|48px|48px|48px|0px|
|h2 · marginBottom|16px|16px|16px|0px|
|reading · rect.width|696|696|696|0px|
|reading · fontSize|17px|17px|17px|0px|
|reading · lineHeight|31.45px|31.45px|31.45px|0px|
|reading · marginTop|48px|48px|48px|0px|
|handout · rect.width|696|696|696|0px|
|handout · fontSize|18px|18px|18px|0px|
|handout · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|handoutText · fontSize|18px|18px|18px|0px|
|handoutText · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · marginBottom|16px|16px|16px|0px|
|bodyText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|bodyText · fontSize|17px|17px|17px|0px|
|bodyText · lineHeight|31.45px|31.45px|31.45px|0px|
|bodyText · marginBottom|16px|16px|16px|0px|
|bodyHeading · fontSize|20px|20px|20px|0px|
|bodyHeading · lineHeight|28px|28px|28px|0px|
|bodyHeading · marginTop|32px|32px|32px|0px|
|bodyHeading · marginBottom|16px|16px|16px|0px|
|inlineCode · fontSize|15px|15px|15px|0px|
|inlineCode · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|code · fontSize|15px|15px|15px|0px|
|code · lineHeight|24px|24px|24px|0px|
|guide · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|guide · marginTop|32px|24px|24px|0px|
|guide · marginBottom|32px|32px|32px|0px|
|guide · paddingTop|0px|0px|0px|0px|
|guide · paddingLeft|16px|18px|18px|0px|
|guide · borderLeftWidth|1px|2px|2px|0px|
|guide · borderLeftColor|rgb(212, 212, 212)|rgb(166, 180, 229)|rgb(166, 180, 229)|相同|
|guideLabel · color|rgb(47, 47, 47)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|guideLabel · fontSize|17px|14px|14px|0px|
|guideLabel · fontWeight|600|650|650|相同|
|guideLabel · lineHeight|23.8px|19.6px|19.6px|0px|
|guideLabel · marginBottom|8px|8px|8px|0px|
|guideText · fontSize|17px|17px|17px|0px|
|guideText · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · fontSize|17px|17px|17px|0px|
|objectivesItem · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · marginTop|0px|8px|8px|0px|
|objectivesItem · marginBottom|0px|8px|8px|0px|
|tocSummary · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|tocSummary · fontSize|15px|14px|14px|0px|
|tocSummary · fontWeight|500|600|600|相同|
|tocNormal · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocNormal · fontSize|15px|15px|15px|0px|
|tocNormal · fontWeight|400|400|400|相同|
|tocNormal · paddingLeft|12px|16px|16px|0px|
|tocNormal · borderLeftWidth|1px|1px|1px|0px|
|tocNormal · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocNormal · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|tocCurrent · color|rgb(47, 47, 47)|rgb(55, 78, 159)|rgb(55, 78, 159)|相同|
|tocCurrent · fontSize|15px|15px|15px|0px|
|tocCurrent · fontWeight|600|650|650|相同|
|tocCurrent · paddingLeft|11px|15px|15px|0px|
|tocCurrent · borderLeftWidth|2px|2px|2px|0px|
|tocCurrent · borderLeftColor|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|tocCurrent · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|takeaway · backgroundColor|rgb(244, 244, 244)|rgb(239, 243, 252)|rgb(239, 243, 252)|相同|
|takeaway · marginTop|32px|28px|28px|0px|
|takeaway · marginBottom|32px|38px|38px|0px|
|takeaway · paddingTop|12px|15px|15px|0px|
|takeaway · paddingLeft|16px|20px|20px|0px|
|takeaway · borderLeftWidth|3px|3px|3px|0px|
|takeaway · borderLeftColor|rgb(64, 91, 112)|rgb(83, 107, 189)|rgb(83, 107, 189)|相同|
|takeawayLabel · color|rgb(64, 91, 112)|rgb(59, 81, 158)|rgb(59, 81, 158)|相同|
|takeawayLabel · fontSize|14px|14px|14px|0px|
|takeawayLabel · fontWeight|600|650|650|相同|
|takeawayLabel · marginBottom|4px|4px|4px|0px|
|takeawayKey · color|rgb(56, 56, 56)|rgb(36, 55, 103)|rgb(36, 55, 103)|相同|
|takeawayKey · fontSize|17px|17px|17px|0px|
|takeawayKey · fontWeight|700|650|650|相同|
|takeawayExplanation · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|takeawayExplanation · fontSize|17px|17px|17px|0px|
|takeawayExplanation · lineHeight|31.45px|31.45px|31.45px|0px|
|figure · marginTop|32px|36px|36px|0px|
|figure · marginBottom|32px|36px|36px|0px|
|figure · paddingTop|0px|22px|22px|0px|
|figure · borderTopWidth|0px|1px|1px|0px|
|figure · borderTopColor|rgb(56, 56, 56)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|figureHeader · gap|8px|12px|12px|0px|
|figureHeader · marginBottom|12px|22px|22px|0px|
|figureHeader · paddingRight|0px|46px|46px|0px|
|figureNumber · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureNumber · fontSize|14px|14px|14px|0px|
|figureNumber · fontWeight|400|650|650|相同|
|figureNumber · marginBottom|0px|8px|8px|0px|
|figureTitle · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|figureTitle · fontSize|20px|18px|18px|0px|
|figureTitle · fontWeight|600|600|600|相同|
|figureTitle · lineHeight|28px|27.9px|27.9px|0px|
|figureOpen · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureOpen · fontSize|14px|14px|0px|14px ⚠|
|figureOpen · position|static|absolute|absolute|相同|
|figureOpen · rect.width|44|44|44|0px|
|figureOpen · rect.height|44|44|44|0px|
|figureMedia · paddingTop|0px|10px|10px|0px|
|figureMedia · paddingBottom|0px|18px|18px|0px|
|node · stroke|rgb(102, 102, 102)|rgb(145, 155, 171)|rgb(145, 155, 171)|相同|
|node · strokeWidth|1px|1.25px|1.25px|0px|
|node · fill|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(255, 255, 255)|相同|
|decision · stroke|rgb(83, 105, 121)|rgb(82, 104, 177)|rgb(82, 104, 177)|相同|
|decision · strokeWidth|2px|2px|2px|0px|
|decision · fill|rgb(237, 241, 244)|rgb(238, 242, 255)|rgb(238, 242, 255)|相同|
|flow · stroke|rgb(102, 102, 102)|rgb(120, 131, 152)|rgb(120, 131, 152)|相同|
|flow · strokeWidth|2px|1.6px|1.6px|0px|
|errorFlow · stroke|rgb(139, 97, 89)|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|errorFlow · strokeWidth|2px|2px|2px|0px|
|figureCaption · color|rgb(102, 102, 102)|rgb(71, 83, 107)|rgb(71, 83, 107)|相同|
|figureCaption · fontSize|14px|15px|15px|0px|
|figureCaption · fontWeight|500|500|500|相同|
|figureCaption · lineHeight|21px|25.5px|25.5px|0px|
|figureCaption · textAlign|start|center|center|相同|
|figureCaption · marginTop|0px|0px|0px|0px|
|figureCaption · marginBottom|0px|0px|0px|0px|
|figureAlternative · color|rgb(102, 102, 102)|rgb(90, 102, 130)|rgb(90, 102, 130)|相同|
|figureAlternative · fontSize|14px|14px|14px|0px|
|figureAlternative · textAlign|start|center|center|相同|
|link · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|link · fontSize|17px|17px|17px|0px|
|link · fontWeight|400|400|400|相同|
|marker · fill|缺失|rgb(102, 102, 102)|rgb(102, 102, 102)|相同|
|markerError · fill|缺失|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|tocHover · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocHover · backgroundColor|rgb(244, 244, 244)|rgb(242, 244, 250)|rgb(242, 244, 250)|相同|
|tocHover · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocHover · borderLeftWidth|1px|1px|1px|0px|
|tocHover · fontWeight|400|400|400|相同|

## 768x1024

|角色·属性|before|after|preview P0|after − preview|
|---|---|---|---|---|
|page · backgroundColor|rgb(250, 250, 250)|rgb(252, 252, 253)|rgb(252, 252, 253)|相同|
|page · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|h1 · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|h1 · fontSize|29.76px|28px|28px|0px|
|h1 · fontWeight|650|650|650|相同|
|h1 · lineHeight|38.688px|39.2px|39.2px|0px|
|h1 · marginBottom|16px|16px|16px|0px|
|introMeta · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|introMeta · fontSize|13px|14px|14px|0px|
|introMeta · fontWeight|400|650|650|相同|
|introMeta · lineHeight|19.5px|21px|21px|0px|
|introMeta · marginBottom|16px|8px|8px|0px|
|introDescription · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|introDescription · fontSize|17px|15px|15px|0px|
|introDescription · fontWeight|400|400|400|相同|
|introDescription · lineHeight|31.45px|27.75px|27.75px|0px|
|introDescription · marginBottom|16px|16px|16px|0px|
|h2 · fontSize|24px|24px|24px|0px|
|h2 · fontWeight|600|600|600|相同|
|h2 · lineHeight|33.6px|33.6px|33.6px|0px|
|h2 · marginTop|48px|48px|48px|0px|
|h2 · marginBottom|16px|16px|16px|0px|
|reading · rect.width|696|696|696|0px|
|reading · fontSize|17px|17px|17px|0px|
|reading · lineHeight|31.45px|31.45px|31.45px|0px|
|reading · marginTop|48px|48px|48px|0px|
|handout · rect.width|696|696|696|0px|
|handout · fontSize|18px|18px|18px|0px|
|handout · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|handoutText · fontSize|18px|18px|18px|0px|
|handoutText · lineHeight|33.3px|33.3px|33.3px|0px|
|handoutText · marginBottom|16px|16px|16px|0px|
|bodyText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|bodyText · fontSize|17px|17px|17px|0px|
|bodyText · lineHeight|31.45px|31.45px|31.45px|0px|
|bodyText · marginBottom|16px|16px|16px|0px|
|bodyHeading · fontSize|20px|20px|20px|0px|
|bodyHeading · lineHeight|28px|28px|28px|0px|
|bodyHeading · marginTop|32px|32px|32px|0px|
|bodyHeading · marginBottom|16px|16px|16px|0px|
|inlineCode · fontSize|15px|15px|15px|0px|
|inlineCode · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|code · fontSize|15px|15px|15px|0px|
|code · lineHeight|24px|24px|24px|0px|
|guide · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|guide · marginTop|32px|24px|24px|0px|
|guide · marginBottom|32px|32px|32px|0px|
|guide · paddingTop|0px|0px|0px|0px|
|guide · paddingLeft|16px|18px|18px|0px|
|guide · borderLeftWidth|1px|2px|2px|0px|
|guide · borderLeftColor|rgb(212, 212, 212)|rgb(166, 180, 229)|rgb(166, 180, 229)|相同|
|guideLabel · color|rgb(47, 47, 47)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|guideLabel · fontSize|17px|14px|14px|0px|
|guideLabel · fontWeight|600|650|650|相同|
|guideLabel · lineHeight|23.8px|19.6px|19.6px|0px|
|guideLabel · marginBottom|8px|8px|8px|0px|
|guideText · fontSize|17px|17px|17px|0px|
|guideText · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · fontSize|17px|17px|17px|0px|
|objectivesItem · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · marginTop|0px|8px|8px|0px|
|objectivesItem · marginBottom|0px|8px|8px|0px|
|tocSummary · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|tocSummary · fontSize|15px|14px|14px|0px|
|tocSummary · fontWeight|500|600|600|相同|
|tocNormal · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocNormal · fontSize|15px|15px|15px|0px|
|tocNormal · fontWeight|400|400|400|相同|
|tocNormal · paddingLeft|12px|16px|16px|0px|
|tocNormal · borderLeftWidth|1px|1px|1px|0px|
|tocNormal · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocNormal · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|tocCurrent · color|rgb(47, 47, 47)|rgb(55, 78, 159)|rgb(55, 78, 159)|相同|
|tocCurrent · fontSize|15px|15px|15px|0px|
|tocCurrent · fontWeight|600|650|650|相同|
|tocCurrent · paddingLeft|11px|15px|15px|0px|
|tocCurrent · borderLeftWidth|2px|2px|2px|0px|
|tocCurrent · borderLeftColor|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|tocCurrent · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|takeaway · backgroundColor|rgb(244, 244, 244)|rgb(239, 243, 252)|rgb(239, 243, 252)|相同|
|takeaway · marginTop|32px|28px|28px|0px|
|takeaway · marginBottom|32px|38px|38px|0px|
|takeaway · paddingTop|12px|15px|15px|0px|
|takeaway · paddingLeft|16px|20px|20px|0px|
|takeaway · borderLeftWidth|3px|3px|3px|0px|
|takeaway · borderLeftColor|rgb(64, 91, 112)|rgb(83, 107, 189)|rgb(83, 107, 189)|相同|
|takeawayLabel · color|rgb(64, 91, 112)|rgb(59, 81, 158)|rgb(59, 81, 158)|相同|
|takeawayLabel · fontSize|14px|14px|14px|0px|
|takeawayLabel · fontWeight|600|650|650|相同|
|takeawayLabel · marginBottom|4px|4px|4px|0px|
|takeawayKey · color|rgb(56, 56, 56)|rgb(36, 55, 103)|rgb(36, 55, 103)|相同|
|takeawayKey · fontSize|17px|17px|17px|0px|
|takeawayKey · fontWeight|700|650|650|相同|
|takeawayExplanation · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|takeawayExplanation · fontSize|17px|17px|17px|0px|
|takeawayExplanation · lineHeight|31.45px|31.45px|31.45px|0px|
|figure · marginTop|32px|36px|36px|0px|
|figure · marginBottom|32px|36px|36px|0px|
|figure · paddingTop|0px|22px|22px|0px|
|figure · borderTopWidth|0px|1px|1px|0px|
|figure · borderTopColor|rgb(56, 56, 56)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|figureHeader · gap|8px|12px|12px|0px|
|figureHeader · marginBottom|12px|22px|22px|0px|
|figureHeader · paddingRight|0px|46px|46px|0px|
|figureNumber · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureNumber · fontSize|14px|14px|14px|0px|
|figureNumber · fontWeight|400|650|650|相同|
|figureNumber · marginBottom|0px|8px|8px|0px|
|figureTitle · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|figureTitle · fontSize|20px|18px|18px|0px|
|figureTitle · fontWeight|600|600|600|相同|
|figureTitle · lineHeight|28px|27.9px|27.9px|0px|
|figureOpen · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureOpen · fontSize|14px|14px|0px|14px ⚠|
|figureOpen · position|static|absolute|absolute|相同|
|figureOpen · rect.width|44|44|44|0px|
|figureOpen · rect.height|44|44|44|0px|
|figureMedia · paddingTop|0px|10px|10px|0px|
|figureMedia · paddingBottom|0px|18px|18px|0px|
|node · stroke|rgb(102, 102, 102)|rgb(145, 155, 171)|rgb(145, 155, 171)|相同|
|node · strokeWidth|1px|1.25px|1.25px|0px|
|node · fill|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(255, 255, 255)|相同|
|decision · stroke|rgb(83, 105, 121)|rgb(82, 104, 177)|rgb(82, 104, 177)|相同|
|decision · strokeWidth|2px|2px|2px|0px|
|decision · fill|rgb(237, 241, 244)|rgb(238, 242, 255)|rgb(238, 242, 255)|相同|
|flow · stroke|rgb(102, 102, 102)|rgb(120, 131, 152)|rgb(120, 131, 152)|相同|
|flow · strokeWidth|2px|1.6px|1.6px|0px|
|errorFlow · stroke|rgb(139, 97, 89)|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|errorFlow · strokeWidth|2px|2px|2px|0px|
|figureCaption · color|rgb(102, 102, 102)|rgb(71, 83, 107)|rgb(71, 83, 107)|相同|
|figureCaption · fontSize|14px|15px|15px|0px|
|figureCaption · fontWeight|500|500|500|相同|
|figureCaption · lineHeight|21px|25.5px|25.5px|0px|
|figureCaption · textAlign|start|center|center|相同|
|figureCaption · marginTop|0px|0px|0px|0px|
|figureCaption · marginBottom|0px|0px|0px|0px|
|figureAlternative · color|rgb(102, 102, 102)|rgb(90, 102, 130)|rgb(90, 102, 130)|相同|
|figureAlternative · fontSize|14px|14px|14px|0px|
|figureAlternative · textAlign|start|center|center|相同|
|link · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|link · fontSize|17px|17px|17px|0px|
|link · fontWeight|400|400|400|相同|
|marker · fill|缺失|rgb(102, 102, 102)|rgb(102, 102, 102)|相同|
|markerError · fill|缺失|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|tocHover · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocHover · backgroundColor|rgb(244, 244, 244)|rgb(242, 244, 250)|rgb(242, 244, 250)|相同|
|tocHover · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocHover · borderLeftWidth|1px|1px|1px|0px|
|tocHover · fontWeight|400|400|400|相同|

## 390x844

|角色·属性|before|after|preview P0|after − preview|
|---|---|---|---|---|
|page · backgroundColor|rgb(250, 250, 250)|rgb(252, 252, 253)|rgb(252, 252, 253)|相同|
|page · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|h1 · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|h1 · fontSize|28px|28px|28px|0px|
|h1 · fontWeight|650|650|650|相同|
|h1 · lineHeight|36.4px|39.2px|39.2px|0px|
|h1 · marginBottom|16px|16px|16px|0px|
|introMeta · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|introMeta · fontSize|13px|14px|14px|0px|
|introMeta · fontWeight|400|650|650|相同|
|introMeta · lineHeight|19.5px|21px|21px|0px|
|introMeta · marginBottom|16px|8px|8px|0px|
|introDescription · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|introDescription · fontSize|17px|15px|15px|0px|
|introDescription · fontWeight|400|400|400|相同|
|introDescription · lineHeight|31.45px|27.75px|27.75px|0px|
|introDescription · marginBottom|16px|16px|16px|0px|
|h2 · fontSize|24px|22px|22px|0px|
|h2 · fontWeight|600|600|600|相同|
|h2 · lineHeight|33.6px|30.8px|30.8px|0px|
|h2 · marginTop|48px|48px|48px|0px|
|h2 · marginBottom|16px|16px|16px|0px|
|reading · rect.width|358|358|358|0px|
|reading · fontSize|17px|17px|17px|0px|
|reading · lineHeight|31.45px|31.45px|31.45px|0px|
|reading · marginTop|48px|26px|26px|0px|
|handout · rect.width|358|358|358|0px|
|handout · fontSize|17px|17px|17px|0px|
|handout · lineHeight|31.45px|31.45px|31.45px|0px|
|handoutText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|handoutText · fontSize|17px|17px|17px|0px|
|handoutText · lineHeight|31.45px|31.45px|31.45px|0px|
|handoutText · marginBottom|16px|16px|16px|0px|
|bodyText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|bodyText · fontSize|17px|17px|17px|0px|
|bodyText · lineHeight|31.45px|31.45px|31.45px|0px|
|bodyText · marginBottom|16px|16px|16px|0px|
|bodyHeading · fontSize|20px|20px|20px|0px|
|bodyHeading · lineHeight|28px|28px|28px|0px|
|bodyHeading · marginTop|32px|32px|32px|0px|
|bodyHeading · marginBottom|16px|16px|16px|0px|
|inlineCode · fontSize|15px|15px|15px|0px|
|inlineCode · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|code · fontSize|15px|15px|15px|0px|
|code · lineHeight|24px|24px|24px|0px|
|guide · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|guide · marginTop|32px|24px|24px|0px|
|guide · marginBottom|32px|32px|32px|0px|
|guide · paddingTop|0px|0px|0px|0px|
|guide · paddingLeft|16px|18px|18px|0px|
|guide · borderLeftWidth|1px|2px|2px|0px|
|guide · borderLeftColor|rgb(212, 212, 212)|rgb(166, 180, 229)|rgb(166, 180, 229)|相同|
|guideLabel · color|rgb(47, 47, 47)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|guideLabel · fontSize|17px|14px|14px|0px|
|guideLabel · fontWeight|600|650|650|相同|
|guideLabel · lineHeight|23.8px|19.6px|19.6px|0px|
|guideLabel · marginBottom|8px|8px|8px|0px|
|guideText · fontSize|17px|17px|17px|0px|
|guideText · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · fontSize|17px|17px|17px|0px|
|objectivesItem · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · marginTop|0px|8px|8px|0px|
|objectivesItem · marginBottom|0px|8px|8px|0px|
|tocSummary · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|tocSummary · fontSize|15px|14px|14px|0px|
|tocSummary · fontWeight|500|600|600|相同|
|tocNormal · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocNormal · fontSize|15px|15px|15px|0px|
|tocNormal · fontWeight|400|400|400|相同|
|tocNormal · paddingLeft|12px|16px|16px|0px|
|tocNormal · borderLeftWidth|1px|1px|1px|0px|
|tocNormal · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocNormal · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|tocCurrent · color|rgb(47, 47, 47)|rgb(55, 78, 159)|rgb(55, 78, 159)|相同|
|tocCurrent · fontSize|15px|15px|15px|0px|
|tocCurrent · fontWeight|600|650|650|相同|
|tocCurrent · paddingLeft|11px|15px|15px|0px|
|tocCurrent · borderLeftWidth|2px|2px|2px|0px|
|tocCurrent · borderLeftColor|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|tocCurrent · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|takeaway · backgroundColor|rgb(244, 244, 244)|rgb(239, 243, 252)|rgb(239, 243, 252)|相同|
|takeaway · marginTop|32px|28px|28px|0px|
|takeaway · marginBottom|32px|38px|38px|0px|
|takeaway · paddingTop|12px|14px|14px|0px|
|takeaway · paddingLeft|16px|14px|14px|0px|
|takeaway · borderLeftWidth|3px|3px|3px|0px|
|takeaway · borderLeftColor|rgb(64, 91, 112)|rgb(83, 107, 189)|rgb(83, 107, 189)|相同|
|takeawayLabel · color|rgb(64, 91, 112)|rgb(59, 81, 158)|rgb(59, 81, 158)|相同|
|takeawayLabel · fontSize|14px|14px|14px|0px|
|takeawayLabel · fontWeight|600|650|650|相同|
|takeawayLabel · marginBottom|4px|4px|4px|0px|
|takeawayKey · color|rgb(56, 56, 56)|rgb(36, 55, 103)|rgb(36, 55, 103)|相同|
|takeawayKey · fontSize|17px|17px|17px|0px|
|takeawayKey · fontWeight|700|650|650|相同|
|takeawayExplanation · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|takeawayExplanation · fontSize|17px|17px|17px|0px|
|takeawayExplanation · lineHeight|31.45px|31.45px|31.45px|0px|
|figure · marginTop|32px|36px|36px|0px|
|figure · marginBottom|32px|36px|36px|0px|
|figure · paddingTop|0px|22px|22px|0px|
|figure · borderTopWidth|0px|1px|1px|0px|
|figure · borderTopColor|rgb(56, 56, 56)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|figureHeader · gap|8px|12px|12px|0px|
|figureHeader · marginBottom|12px|22px|22px|0px|
|figureHeader · paddingRight|0px|46px|46px|0px|
|figureNumber · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureNumber · fontSize|14px|14px|14px|0px|
|figureNumber · fontWeight|400|650|650|相同|
|figureNumber · marginBottom|0px|8px|8px|0px|
|figureTitle · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|figureTitle · fontSize|20px|18px|18px|0px|
|figureTitle · fontWeight|600|600|600|相同|
|figureTitle · lineHeight|28px|27.9px|27.9px|0px|
|figureOpen · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureOpen · fontSize|14px|14px|0px|14px ⚠|
|figureOpen · position|static|absolute|absolute|相同|
|figureOpen · rect.width|44|44|44|0px|
|figureOpen · rect.height|44|44|44|0px|
|figureMedia · paddingTop|0px|10px|10px|0px|
|figureMedia · paddingBottom|0px|18px|18px|0px|
|node · stroke|rgb(102, 102, 102)|rgb(145, 155, 171)|rgb(145, 155, 171)|相同|
|node · strokeWidth|1px|1.25px|1.25px|0px|
|node · fill|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(255, 255, 255)|相同|
|decision · stroke|rgb(83, 105, 121)|rgb(82, 104, 177)|rgb(82, 104, 177)|相同|
|decision · strokeWidth|2px|2px|2px|0px|
|decision · fill|rgb(237, 241, 244)|rgb(238, 242, 255)|rgb(238, 242, 255)|相同|
|flow · stroke|rgb(102, 102, 102)|rgb(120, 131, 152)|rgb(120, 131, 152)|相同|
|flow · strokeWidth|2px|1.6px|1.6px|0px|
|errorFlow · stroke|rgb(139, 97, 89)|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|errorFlow · strokeWidth|2px|2px|2px|0px|
|figureCaption · color|rgb(102, 102, 102)|rgb(71, 83, 107)|rgb(71, 83, 107)|相同|
|figureCaption · fontSize|14px|15px|15px|0px|
|figureCaption · fontWeight|500|500|500|相同|
|figureCaption · lineHeight|21px|25.5px|25.5px|0px|
|figureCaption · textAlign|start|start|left|不同|
|figureCaption · marginTop|0px|0px|0px|0px|
|figureCaption · marginBottom|0px|0px|0px|0px|
|figureAlternative · color|rgb(102, 102, 102)|rgb(90, 102, 130)|rgb(90, 102, 130)|相同|
|figureAlternative · fontSize|14px|14px|14px|0px|
|figureAlternative · textAlign|start|center|center|相同|
|link · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|link · fontSize|17px|17px|17px|0px|
|link · fontWeight|400|400|400|相同|
|marker · fill|缺失|rgb(102, 102, 102)|rgb(102, 102, 102)|相同|
|markerError · fill|缺失|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|tocHover · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocHover · backgroundColor|rgb(244, 244, 244)|rgb(242, 244, 250)|rgb(242, 244, 250)|相同|
|tocHover · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocHover · borderLeftWidth|1px|1px|1px|0px|
|tocHover · fontWeight|400|400|400|相同|

## 375x812

|角色·属性|before|after|preview P0|after − preview|
|---|---|---|---|---|
|page · backgroundColor|rgb(250, 250, 250)|rgb(252, 252, 253)|rgb(252, 252, 253)|相同|
|page · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|h1 · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|h1 · fontSize|28px|28px|28px|0px|
|h1 · fontWeight|650|650|650|相同|
|h1 · lineHeight|36.4px|39.2px|39.2px|0px|
|h1 · marginBottom|16px|16px|16px|0px|
|introMeta · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|introMeta · fontSize|13px|14px|14px|0px|
|introMeta · fontWeight|400|650|650|相同|
|introMeta · lineHeight|19.5px|21px|21px|0px|
|introMeta · marginBottom|16px|8px|8px|0px|
|introDescription · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|introDescription · fontSize|17px|15px|15px|0px|
|introDescription · fontWeight|400|400|400|相同|
|introDescription · lineHeight|31.45px|27.75px|27.75px|0px|
|introDescription · marginBottom|16px|16px|16px|0px|
|h2 · fontSize|24px|22px|22px|0px|
|h2 · fontWeight|600|600|600|相同|
|h2 · lineHeight|33.6px|30.8px|30.8px|0px|
|h2 · marginTop|48px|48px|48px|0px|
|h2 · marginBottom|16px|16px|16px|0px|
|reading · rect.width|343|343|343|0px|
|reading · fontSize|17px|17px|17px|0px|
|reading · lineHeight|31.45px|31.45px|31.45px|0px|
|reading · marginTop|48px|26px|26px|0px|
|handout · rect.width|343|343|343|0px|
|handout · fontSize|17px|17px|17px|0px|
|handout · lineHeight|31.45px|31.45px|31.45px|0px|
|handoutText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|handoutText · fontSize|17px|17px|17px|0px|
|handoutText · lineHeight|31.45px|31.45px|31.45px|0px|
|handoutText · marginBottom|16px|16px|16px|0px|
|bodyText · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|bodyText · fontSize|17px|17px|17px|0px|
|bodyText · lineHeight|31.45px|31.45px|31.45px|0px|
|bodyText · marginBottom|16px|16px|16px|0px|
|bodyHeading · fontSize|20px|20px|20px|0px|
|bodyHeading · lineHeight|28px|28px|28px|0px|
|bodyHeading · marginTop|32px|32px|32px|0px|
|bodyHeading · marginBottom|16px|16px|16px|0px|
|inlineCode · fontSize|15px|15px|15px|0px|
|inlineCode · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|code · fontSize|15px|15px|15px|0px|
|code · lineHeight|24px|24px|24px|0px|
|guide · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|guide · marginTop|32px|24px|24px|0px|
|guide · marginBottom|32px|32px|32px|0px|
|guide · paddingTop|0px|0px|0px|0px|
|guide · paddingLeft|16px|18px|18px|0px|
|guide · borderLeftWidth|1px|2px|2px|0px|
|guide · borderLeftColor|rgb(212, 212, 212)|rgb(166, 180, 229)|rgb(166, 180, 229)|相同|
|guideLabel · color|rgb(47, 47, 47)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|guideLabel · fontSize|17px|14px|14px|0px|
|guideLabel · fontWeight|600|650|650|相同|
|guideLabel · lineHeight|23.8px|19.6px|19.6px|0px|
|guideLabel · marginBottom|8px|8px|8px|0px|
|guideText · fontSize|17px|17px|17px|0px|
|guideText · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · fontSize|17px|17px|17px|0px|
|objectivesItem · lineHeight|31.45px|31.45px|31.45px|0px|
|objectivesItem · marginTop|0px|8px|8px|0px|
|objectivesItem · marginBottom|0px|8px|8px|0px|
|tocSummary · color|rgb(56, 56, 56)|rgb(96, 105, 122)|rgb(96, 105, 122)|相同|
|tocSummary · fontSize|15px|14px|14px|0px|
|tocSummary · fontWeight|500|600|600|相同|
|tocNormal · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocNormal · fontSize|15px|15px|15px|0px|
|tocNormal · fontWeight|400|400|400|相同|
|tocNormal · paddingLeft|12px|16px|16px|0px|
|tocNormal · borderLeftWidth|1px|1px|1px|0px|
|tocNormal · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocNormal · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|tocCurrent · color|rgb(47, 47, 47)|rgb(55, 78, 159)|rgb(55, 78, 159)|相同|
|tocCurrent · fontSize|15px|15px|15px|0px|
|tocCurrent · fontWeight|600|650|650|相同|
|tocCurrent · paddingLeft|11px|15px|15px|0px|
|tocCurrent · borderLeftWidth|2px|2px|2px|0px|
|tocCurrent · borderLeftColor|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|tocCurrent · backgroundColor|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|rgba(0, 0, 0, 0)|相同|
|takeaway · backgroundColor|rgb(244, 244, 244)|rgb(239, 243, 252)|rgb(239, 243, 252)|相同|
|takeaway · marginTop|32px|28px|28px|0px|
|takeaway · marginBottom|32px|38px|38px|0px|
|takeaway · paddingTop|12px|14px|14px|0px|
|takeaway · paddingLeft|16px|14px|14px|0px|
|takeaway · borderLeftWidth|3px|3px|3px|0px|
|takeaway · borderLeftColor|rgb(64, 91, 112)|rgb(83, 107, 189)|rgb(83, 107, 189)|相同|
|takeawayLabel · color|rgb(64, 91, 112)|rgb(59, 81, 158)|rgb(59, 81, 158)|相同|
|takeawayLabel · fontSize|14px|14px|14px|0px|
|takeawayLabel · fontWeight|600|650|650|相同|
|takeawayLabel · marginBottom|4px|4px|4px|0px|
|takeawayKey · color|rgb(56, 56, 56)|rgb(36, 55, 103)|rgb(36, 55, 103)|相同|
|takeawayKey · fontSize|17px|17px|17px|0px|
|takeawayKey · fontWeight|700|650|650|相同|
|takeawayExplanation · color|rgb(56, 56, 56)|rgb(55, 59, 66)|rgb(55, 59, 66)|相同|
|takeawayExplanation · fontSize|17px|17px|17px|0px|
|takeawayExplanation · lineHeight|31.45px|31.45px|31.45px|0px|
|figure · marginTop|32px|36px|36px|0px|
|figure · marginBottom|32px|36px|36px|0px|
|figure · paddingTop|0px|22px|22px|0px|
|figure · borderTopWidth|0px|1px|1px|0px|
|figure · borderTopColor|rgb(56, 56, 56)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|figureHeader · gap|8px|12px|12px|0px|
|figureHeader · marginBottom|12px|22px|22px|0px|
|figureHeader · paddingRight|0px|46px|46px|0px|
|figureNumber · color|rgb(102, 102, 102)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureNumber · fontSize|14px|14px|14px|0px|
|figureNumber · fontWeight|400|650|650|相同|
|figureNumber · marginBottom|0px|8px|8px|0px|
|figureTitle · color|rgb(47, 47, 47)|rgb(32, 36, 43)|rgb(32, 36, 43)|相同|
|figureTitle · fontSize|20px|18px|18px|0px|
|figureTitle · fontWeight|600|600|600|相同|
|figureTitle · lineHeight|28px|27.9px|27.9px|0px|
|figureOpen · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|figureOpen · fontSize|14px|14px|0px|14px ⚠|
|figureOpen · position|static|absolute|absolute|相同|
|figureOpen · rect.width|44|44|44|0px|
|figureOpen · rect.height|44|44|44|0px|
|figureMedia · paddingTop|0px|10px|10px|0px|
|figureMedia · paddingBottom|0px|18px|18px|0px|
|node · stroke|rgb(102, 102, 102)|rgb(145, 155, 171)|rgb(145, 155, 171)|相同|
|node · strokeWidth|1px|1.25px|1.25px|0px|
|node · fill|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(255, 255, 255)|相同|
|decision · stroke|rgb(83, 105, 121)|rgb(82, 104, 177)|rgb(82, 104, 177)|相同|
|decision · strokeWidth|2px|2px|2px|0px|
|decision · fill|rgb(237, 241, 244)|rgb(238, 242, 255)|rgb(238, 242, 255)|相同|
|flow · stroke|rgb(102, 102, 102)|rgb(120, 131, 152)|rgb(120, 131, 152)|相同|
|flow · strokeWidth|2px|1.6px|1.6px|0px|
|errorFlow · stroke|rgb(139, 97, 89)|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|errorFlow · strokeWidth|2px|2px|2px|0px|
|figureCaption · color|rgb(102, 102, 102)|rgb(71, 83, 107)|rgb(71, 83, 107)|相同|
|figureCaption · fontSize|14px|15px|15px|0px|
|figureCaption · fontWeight|500|500|500|相同|
|figureCaption · lineHeight|21px|25.5px|25.5px|0px|
|figureCaption · textAlign|start|start|left|不同|
|figureCaption · marginTop|0px|0px|0px|0px|
|figureCaption · marginBottom|0px|0px|0px|0px|
|figureAlternative · color|rgb(102, 102, 102)|rgb(90, 102, 130)|rgb(90, 102, 130)|相同|
|figureAlternative · fontSize|14px|14px|14px|0px|
|figureAlternative · textAlign|start|center|center|相同|
|link · color|rgb(64, 91, 112)|rgb(64, 87, 167)|rgb(64, 87, 167)|相同|
|link · fontSize|17px|17px|17px|0px|
|link · fontWeight|400|400|400|相同|
|marker · fill|缺失|rgb(102, 102, 102)|rgb(102, 102, 102)|相同|
|markerError · fill|缺失|rgb(139, 97, 89)|rgb(139, 97, 89)|相同|
|tocHover · color|rgb(82, 82, 82)|rgb(89, 97, 115)|rgb(89, 97, 115)|相同|
|tocHover · backgroundColor|rgb(244, 244, 244)|rgb(242, 244, 250)|rgb(242, 244, 250)|相同|
|tocHover · borderLeftColor|rgb(212, 212, 212)|rgb(223, 227, 235)|rgb(223, 227, 235)|相同|
|tocHover · borderLeftWidth|1px|1px|1px|0px|
|tocHover · fontWeight|400|400|400|相同|

