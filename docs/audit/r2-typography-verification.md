# R2 Typography 与 Spacing 实际验证

日期：2026-12-08。环境：Linux x64、Node.js 26.8.1、omp managed Chromium。Showcase 通过 `file://` 离线打开。

## 已执行

| 检查 | 操作 | 实际结果 |
|---|---|---|
| Token 与生成产物 | `npm test`（调用 `npm run check` 和 `scripts/build.mjs --check`） | 通过：100 个 Token；25 个固定色、41 组文字、11 组非文字、21 个颜色绑定；排版、布局与生成产物同步断言通过 |
| 标题角色 | Chromium computed style | H1/H2/H3/H4 分别为 32/24/20/17px；H1 650、其余 600；H1 行高 1.3，其余 1.4 |
| 正文角色 | Chromium computed style | Reading 16px/28.8px；Handout 17px/30.6px，均为 1.8 |
| 间距角色 | Chromium computed style | 标题和段落下边距 16px；Section 48px；Figure 32px；图注 14px/21px、上间距 8px |
| 英文行长 | 对 `#reading-measure` 的每个字符建立 Range，按实际行分组 | 640px Reading 在真实字体下三行分别为 66、75、46 个英文字符；单行容量测量为 74 字符，满足 60–75 上限 |
| 响应式与中心轴 | 2560/1920/1440/1280/768/390/320px | 七档 document/body 宽度均等于视口，无页面横溢；Reading 中心均等于视口中心 |
| 长内容与标题 | 长中文、英文长 ID、页面唯一的长 H1 | 320px 真实 H1 自然换行，长 ID 断行，无裁切或页面横溢 |
| 200% 字体 | 320px 视口，根字号改为 32px | Reading computed font-size 32px；document/body 均保持 320px，无页面横溢 |
| 标题层级 | Typography 示例 DOM 与 computed style | 研究问题为 H3、局部对象为 H4；图注为 `figcaption`，不占标题层级 |
| 视觉复核 | [1440px](screenshots/typography-1440.png)、[320px](screenshots/typography-320.png) 全页截图 | 已查看桌面和窄屏排版、长 ID 换行、研究问题 H3 与局部 H4、图注；另查看 200% 字体截图 |

## 未验证

Safari、Firefox、真实移动设备、实体读屏和完整 WCAG 2.2 AA 认证未执行；课程页面、SVG 内部布局及课程领域回归不在本 Issue 范围。
