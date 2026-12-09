# R4 · MBI Infrastructure 02A 隔离接入验证

[#15](https://github.com/linko-zhao/learning-design-system/issues/15) 的结论：真实 02A 与 template-demo 均由原构建器接入固定共享候选包。样板验收完成，**不作为正式迁移许可**。跨断点保留长页深链位置有一项回归，已交给共享综合验收 [#17](https://github.com/linko-zhao/learning-design-system/issues/17#issuecomment-7544537487)。

## 基线与接入边界

- 课程基线：[MBI `bc403147`](https://github.com/linko-zhao/modern-backend-infrastructure/commit/bc403147fa220c83cad0f17c06513fe6385241708aad60d938216007b9145b43)（与当时远端 `main` 一致）。对照 [V2.1 验收](https://github.com/linko-zhao/modern-backend-infrastructure/tree/bc403147fa220c83cad0f17c06513fe6385241708aad60d938216007b9145b43/docs/v2/acceptance-v2.1)、[MBI #17](https://github.com/linko-zhao/modern-backend-infrastructure/issues/17) 和 [R0 差异矩阵](r0-dual-project-audit.md)。
- 固定共享包：从 LDS `abe983010c61431bd46ca8b4c574613b582f23b1c025a6be9ceeaea45e1eff4f` 生成本地 `learning-design-system-0.1.0.zip`，SHA-256 `736cf59818d77547c4ef1ea5c253f2fa360548a85d09a394d50d67a4e000fae4`。预定 Tag 为 `v0.1.0`，不是已发布的 Release。按[集成契约](../integration.md)用清单和锁文件校验后，才解包到空目录供构建使用。
- 课程通过 `git archive` 导出到临时目录。只有导出副本的模板、构建入口和校验器使用的 Token 来源发生变化；原 `build-lesson.mjs` 继续解析同一 `lesson.json`、运行静态校验并自包含内嵌。新输出分别为 `samples/v2/week-02/lds-r4.html` 和 `samples/v2/template-demo/lds-r4.html`。未改源片段、模型、证据、原样板、正式课、索引或定时任务；无课程提交。

| 接入面 | 共享部分 | MBI 保留／扩展 |
| --- | --- | --- |
| Header / TOC | Token、Page Shell、原生目录与当前章节跟踪 | 原目录目标、课程返回与讲义链接。窄屏目录改为页首原生折叠，不再有旧 Header 浮层入口。 |
| D1–D6 | Figure 壳与图题、图注、D1 滚动区域和图内语义样式 | D1 八个节点、八条路径及文字替代不变；D2–D6 保留专业 DOM、标签及分支关系，lane 不再拉伸等高。D3/D4 使用宽容器；本地机制标签降为 H4。 |
| Workbench | 共享宽度、控制与分组样式、画布边界 | 保留 MBI 播放器而非换成共享快照控制器：原复位保留预测与暂存，换参数清预测；原诊断卡、逐请求明细与 L1/L2 分界不变。reduced-motion 下原播放键只手动前进一步，不起定时器。 |
| 源码 / 讲义 / 答案 | 原生 Disclosure、共享表面与 Handout 排版 | 保留折叠内容、链接、默认关闭和项目专用的直接展开链接。 |

## 浏览器与对照证据

Chromium 159.0.8154.6，`file://`，离线 context。以下 02A 中心为 CSS px；两态的正文、Hero 和工作台同轴，宽度不变，无页面横溢。正文宽取第一块正文；逐一测量所有直接容纳段落的正文章块，两态中心误差均小于 1px。template-demo 同样逐档检查；见[几何、缩放与深链原始记录](r4-mbi-browser-check.json)。首屏图每张上排 02A、下排 demo，左原版、右隔离版。

| 视口 | 展开中心 | 收起中心 | 正文宽 | 工作台宽 | 截图 |
| ---: | ---: | ---: | ---: | ---: | --- |
| 2560 | 1280 | 1280 | 640 | 720 | [首屏](screenshots/r4-mbi/header-2560.png) |
| 1920 | 960 | 960 | 640 | 720 | [首屏](screenshots/r4-mbi/header-1920.png) |
| 1440 | 720 | 720 | 640 | 720 | [首屏](screenshots/r4-mbi/header-1440.png) · [目录收起](screenshots/r4-mbi/02a-1440-toc-toggled.png) |
| 1280 | 640 | 640 | 640 | 720 | [首屏](screenshots/r4-mbi/header-1280.png) |
| 768 | 384 | 384 | 640 | 704 | [首屏](screenshots/r4-mbi/header-768.png) |
| 390 | 195 | 195 | 358 | 358 | [首屏](screenshots/r4-mbi/header-390.png) · [目录展开](screenshots/r4-mbi/02a-390-toc-toggled.png) |
| 320 | 160 | 160 | 288 | 288 | [首屏](screenshots/r4-mbi/header-320.png) · [目录展开](screenshots/r4-mbi/02a-320-toc-toggled.png) |

| 内容 | 1440px 原版／隔离版 | 390px 原版／隔离版 |
| --- | --- | --- |
| 图解 | [D1](screenshots/r4-mbi/02a-1440-d1.png) · [D2](screenshots/r4-mbi/02a-1440-d2.png) · [D3](screenshots/r4-mbi/02a-1440-d3.png) · [D4](screenshots/r4-mbi/02a-1440-d4.png) · [D5](screenshots/r4-mbi/02a-1440-d5.png) · [D6](screenshots/r4-mbi/02a-1440-d6.png) | [D1](screenshots/r4-mbi/02a-390-d1.png) · [D2](screenshots/r4-mbi/02a-390-d2.png) · [D3](screenshots/r4-mbi/02a-390-d3.png) · [D4](screenshots/r4-mbi/02a-390-d4.png) · [D5](screenshots/r4-mbi/02a-390-d5.png) · [D6](screenshots/r4-mbi/02a-390-d6.png) |
| 工作台 | [初态对照](screenshots/r4-mbi/02a-1440-bench.png) · [隔离终态](screenshots/r4-mbi/02a-1440-bench-final.png) | [初态对照](screenshots/r4-mbi/02a-390-bench.png) |
| 折叠展开 | — | [源码](screenshots/r4-mbi/02a-390-source.png) · [讲义](screenshots/r4-mbi/02a-390-handout.png) · [答案](screenshots/r4-mbi/02a-390-answer.png) |

- **图与内容保留：通过。** 浏览器逐份比对章节正文、目录目标、证据正文及链接、源码/答案/讲义、图注、D1 几何、路径说明、内嵌模型与场景配置。原 D1 在 390/320px 隐藏；隔离版保留 750px SVG、可见滚动提示、带名称的局部区域和八条路径的等价文字。用键盘横向滚动并打开文字说明；[320px D1](screenshots/r4-mbi/02a-320-d1-after.png)。
- **工作台与证据：通过。** 原 `test-02a.mjs` 在未接入基线上通过 144 配置、2216 快照与 V1 一致、9 个黄金场景、77 条固定源码链接；原证据归档 5 项及 4/96 发布索引检查通过。隔离版复用课程浏览器 smoke，仅适配目录恢复入口与 Header sticky 读取，原断言覆盖 9 场景、步进/播放/暂停/复位、参数、终态、暂存与对照、明细哨兵、导出两态及 L1 操作不改 L2。demo 独立 smoke 通过。页面隐藏以受控事件测试。
- **键盘、缩放、离线：通过（所测范围）。** 原生目录 Enter/Space、Esc 恢复可见焦点、选择后关闭并聚焦目标，唯一当前项；工作台 Enter 步进、讲义/源码/答案折叠，320px select 为 16px。320px 下实际 32px 根字号，无页面横溢且仍可步进（[截图](screenshots/r4-mbi/02a-320-text200.png)）。02A 另用 Chrome `tabs.setZoom(2)` 实测 640→320 CSS px、DPR 1→2，按键仍可步进且无横溢；缩放截图未取到有效画面，不用空白截图作证。两份预览均零外部请求、失败资源与运行时错误，禁用 JS 仍可阅读正文、D1 和讲义。
- **跨断点长页深链：失败。** 不滚动，直接开 `#experiment`，宽度按 1440→1280→1199→768→390→320→1440px 变化，记录目标顶边减去 Header 底边。原版目标一直在 Header 下 16px；隔离版 1199px 被 Header 盖住，390px 目标距 Header 5579px 且当前项误指 `#cache`。直接进入和普通目录选择仍通过。复现数据已回报共享 [#17](https://github.com/linko-zhao/learning-design-system/issues/17#issuecomment-7544537487)，正式迁移前应保住仍在使用的深链，不把已主动滚离的读者拉回旧 hash。

## 复核与重建

- 预览均执行两次 `node scripts/build-lesson.mjs --source <原 lesson.json> --output <隔离 lds-r4.html>`。其内部 `validate-lesson.py` 通过（02A 34 个 ID，demo 18 个 ID），`sha256sum -c` 两份均相同：02A `8cffa3c206412b6e0d5ca5e671c7e90102fc21b65e96338117c4a5e5b35f37fe`，demo `3ad1450ff4a235d21bf93bc861764e8b91b3d61bea08d495f656a81f244a5e0f`。
- [复核脚本归档](r4-mbi-replay.tar.gz)（SHA-256 `bffb12bb46e876f43f6933d7347d4b37a8e6e382eb9a9be2999a8a3d2759b590`）仅含隔离适配和浏览器取证脚本，不含课程源或生成课件。以下命令从共享仓库根目录运行，假设课程检出在 `../modern-backend-infrastructure`：

  ```sh
  set -e
  R4=$(mktemp -d)
  mkdir "$R4/lds" "$R4/course"
  git archive abe983010c61431bd46ca8b4c574613b582f23b1c025a6be9ceeaea45e1eff4f | tar -x -C "$R4/lds"
  git -C ../modern-backend-infrastructure archive bc403147fa220c83cad0f17c06513fe6385241708aad60d938216007b9145b43 | tar -x -C "$R4/course"
  tar -xzf docs/audit/r4-mbi-replay.tar.gz -C "$R4"
  cd "$R4/lds"
  npm ci
  npx playwright install chromium
  npm run release:pack -- "$R4/vendor"
  (cd "$R4/vendor" && sha256sum -c learning-design-system-0.1.0.zip.sha256)
  node "$R4/adapt.mjs" "$R4/course" "$R4/vendor/learning-design-system-0.1.0.zip" "$R4/vendor/learning-design-system-0.1.0.vendor-lock.json"
  ln -s "$R4/lds/node_modules" "$R4/course/node_modules"
  cd "$R4/course"
  node scripts/build-lesson.mjs --source samples/v2/week-02/02a-source/lesson.json --output samples/v2/week-02/lds-r4.html
  node scripts/build-lesson.mjs --source samples/v2/template-demo/lesson.json --output samples/v2/template-demo/lds-r4.html
  R4_ZOOM_EXTENSION="$R4/lds/tests/zoom-extension" node "$R4/audit.mjs"
  ```

  `browser.json` 包含两态正文几何、原生缩放及深链偏移；`screens/` 保存原始截图。复跑原工作台 smoke 时，在隔离副本中把脚本用于重开目录的 `[data-toc-toggle]` 点击换成 `#lesson-toc summary` 的 Enter，并用 `.topbar` 的 computed `position === 'sticky'` 替代旧 `data-nav-sticky` 判断；分别运行 `node scripts/smoke-lesson.mjs <lds-r4.html> --02a` / `--demo`。
- 未验证：实体读屏、Firefox/Safari、实际 iOS 聚焦、完整 WCAG、真实中间件复测。课程已有证据原样保留，不把 L1 模拟当作生产测量。
