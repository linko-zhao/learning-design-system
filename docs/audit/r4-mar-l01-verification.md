# R4 · Mini Agent Runtime L01 隔离接入验证

[#16](https://github.com/linko-zhao/learning-design-system/issues/16) · 通过 L01 隔离预览验收；不是正式课件、Release 或 R6 迁移。

## 版本与接入边界

| 输入 | 固定版本 |
|---|---|
| 共享候选 | 0.1.0，`1044b585c21b52269b0683b6ccfcc30e98ad35996769e73b71244f1b06eba67a`；无 Release 包，使用 Git 对象导出 vendor，不跟随分支 |
| MAR 教材与样式 | `991ffbd383e876bbf8b20b4c5ea557273fc9c3b2` 的 `docs/course-v2/l01/index.html`、`lesson.js`、`assets/course.css`、`assets/lesson-controls.js` 及本地附件 |
| Go 对照 | [R0 Gate A 固定源码](https://github.com/linko-zhao/mini-agent-runtime/tree/78be98ad43752c007767bf1e66d4d8bd3e09ab59)，与 MAR manifest 一致 |

分别以 `git archive <SHA>` 导出共享 `styles diagrams learning tokens`、课程资源和 Go 基线。在独立副本中，构建器将课程 CSS、vendor 的 `styles/tokens.css`、`styles/foundations.css`、`diagrams/figure.css` 和 `learning/learning.css` 按顺序内嵌，再内嵌预览专用适配和既有课程脚本。只生成同目录 `r4-preview.html`，保留原 `index.html` 作对照；重复构建得到相同 SHA-256：`8648d5964ebfeed1285fad341337b1ba2371c6c4815c5b1328cc992ff13c0241`。

- 页首和连续正文用 Reading；知识地图、三方案对比及字段变化表用 Wide，两表在四档桌面视口均无需横向滚动。两轮请求机制图仍在 Reading，实践说明用 Handout；实验沿用课程表单、画布和步进，只接 Workbench 宽度。源码和答案复用原生折叠及共享样式。保留六节、K/L ID、关系图、Go 摘录和证据链接；不套用 MBI 的章节结构。
- 桌面两侧留等宽轨道，目录独立占左轨；小屏目录回到文档流。CSS 与课程目录默认展开共用共享 `wideNavigation`；只在隔离副本替换该阈值，保留既有滚动跟踪。知识地图保留原 SVG 几何和标签，接入共享节点、分组和关系线样式，另有说明节点和依赖方向的可展开文字版。320px、200% 根字号的原双列参数区曾横溢至 399px；预览使用共享窄断点改为单列，限制选择器宽度后复验为 320px。
- 本候选没有独立可内嵌的 Shell/目录模块。预览优先避让 Wide，1920/2560px 桌面目录距 Wide 40px、距 Reading 280px。将目录靠近 Reading 又不遮挡 Wide 的通用布局及可内嵌模块，另由 [#18](https://github.com/linko-zhao/learning-design-system/issues/18) 跟踪；不把预览适配当成共享 API。

## 真浏览器证据

Chromium 159.0.8154.6 / Playwright 1.65.2。900px 高，测量页首、首段、Wide 对比表、Handout、Workbench 的水平中心；每档以 Enter 翻转目录，重新测量。完整实测数据：[JSON](mar-l01-browser-check.json)。

| 视口宽度 | 原版正文中心 | 预览五区共同中心 | 目录翻转偏移 | 页面滚动宽度 | 预览 |
|---:|---:|---:|---:|---:|---|
| 2560 | 1403 | 1280 | 0 | 2560 | [截图](screenshots/mar-l01-2560.png) |
| 1920 | 1083 | 960 | 0 | 1920 | [截图](screenshots/mar-l01-1920.png) |
| 1440 | 843 | 720 | 0 | 1440 | [原版](screenshots/mar-l01-1440-baseline.png) · [预览](screenshots/mar-l01-1440.png) |
| 1280 | 763 | 640 | 0 | 1280 | [截图](screenshots/mar-l01-1280.png) |
| 768 | 384 | 384 | 0 | 768 | [截图](screenshots/mar-l01-768.png) |
| 390 | 195 | 195 | 0 | 390 | [截图](screenshots/mar-l01-390.png) |
| 320 | 160 | 160 | 0 | 320 | [截图](screenshots/mar-l01-320.png) |

- `file://` 从首次加载就处于离线，且启用 reduced-motion 偏好。无 HTTP(S) 请求或页面 JS 异常。另用 JS 禁用的离线上下文从 320px 加载：交互区隐藏，阅读提示可见，Enter 能打开静态时序。
- 320px：Enter 打开目录并跳转 `#practice`；源码与答案初始关闭，Enter 可展开。方向键推动命名图与代码区域局部滚动，焦点指示可见：[地图](screenshots/mar-l01-320-map.png) · [源码](screenshots/mar-l01-320-source.png)。200% 根字号复验无页面横溢；不是浏览器菜单缩放实测。
- 离线 `file://` 以 Enter 复制 `run` 摘录，剪贴板与 DOM 源码逐字一致。原版与预览均实点本地附件：离开课页、未产生下载事件；直接打开本地附件均可读取完整原文。以仅监听本机的 HTTP 服务分别在原版与预览以 Enter 下载，两份 `r0-source-excerpts.txt` 均与原附件逐字节相同（SHA-256 `b3aea34318497f02592e4215add618c0a5302186008a0e4e74a7997c7d339bd6`）。

## 回放与 Go 对照

390px 的原版和预览以及 320px 的预览，四条轨迹逐帧对照位置、事件、模型／工具计数、历史与 payload。回退还原首帧，复位清空预测与轨迹、保留场景。A 故意填错四项，反馈列出四个差值；B–D 填对获一致反馈。[390px A 终态](screenshots/mar-l01-390-replay.png)。

另在 320px 原版和预览对默认 A 走全键盘路径：从页首 Tab 到场景和预测，通过选项首字符输入四项预测，Enter 提交、步进、回退、运行到结束和复位，Shift+Tab 回到可用开始按钮。两版均获得正确反馈，焦点可继续操作；其余场景选择使用 Playwright 原生表单 API。

| 场景 | 模型／工具 | 历史 | 停止 | 帧数 |
|---|---|---:|---|---:|
| R0-X01A · actual | 2／1 | 4 | final，包含工具正文 | 8 |
| R0-X01B | 1／0 | 2 | final，`direct answer` | 4 |
| R0-X02 | 1／0 | 1 | protocol | 4 |
| R0-X03 | 1／0 | 1 | budget | 4 |

在固定 Go 导出副本以 Go 1.27.0 执行 `GOPROXY=off go test -count=1 -v ./integration -run 'TestR0X(01A|01B|02|03)'`，全部匹配测试及子场景通过，包括原始／替换正文、未知工具及 `no_next_model`。浏览器回放仍是教学模拟，不是 Go 执行引擎；没有更改 Runtime、fixture、附件、manifest、L02 或自动化。未测 Safari、Firefox、实体读屏、浏览器菜单缩放或完整 WCAG。

## #18 · 共享页壳复验

从上述同一 MAR 提交用 `git archive` 导出 `docs/course-v2` 到临时目录。基于原 L01 单独生成 `r4-shell-preview.html`：只替换目录和容器标记，将知识图和两张对比表标为 Wide，从本地候选 ZIP 按[内嵌契约](../integration.md#内嵌阅读页壳)读取共享资源。预览仅移除课程脚本的目录跟踪段；原回放 JS、复制处理和附件保持原样。未修改课程 checkout。

最终复验使用未发布的本地 0.1.0 候选 `learning-design-system-0.1.0.zip`，SHA-256 `672fc7712fa6d36765335c5b5f3ded6ad226b5b619fb3a239a769902360471f4`；vendor lock 校验通过。

Chromium 159.0.8154.6，离线 `file://`，reduced-motion。以下各档另以 480px 高复测：目录和页首不悬停，目录前置，正文仍同轴且无页面横溢。900px 高时，目录距相邻 Reading 或获焦 Wide 对比表均为 40px（桌面四档）。[1920px 键盘聚焦对比表](screenshots/mar-l01-shell-wide-1920.png)。

| 视口宽度 | 正文中心（目录开／关） | 页面滚动宽度 | 900px 高时 Wide 对比表宽度 |
|---:|---:|---:|---:|
| 2560 | 1280 | 2560 | 1120 |
| 1920 | 960 | 1920 | 1120 |
| 1440 | 720 | 1440 | 832 |
| 1280 | 640 | 1280 | 704 |
| 768 | 384 | 768 | 704 |
| 390 | 195 | 390 | 358 |
| 320 | 160 | 320 | 288 |

两档高度、七档宽度均以 Enter 翻转目录、从目录跳转并检查目标焦点，再以 Tab 聚焦知识图和对比表；390px / 320px 以方向键滚动表格，四档桌面表格无局部横溢，未捕获脚本错误。本次只复验页壳，不重复上文的回放、附件或 Go 对照。
