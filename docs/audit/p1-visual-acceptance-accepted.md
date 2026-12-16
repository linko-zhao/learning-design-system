# Issue #28 — third independent P1 visual acceptance

## Verdict

**Infrastructure: PASS. MAR: PASS** for the specified visual acceptance scope. No concrete non-excluded difference meeting the failure criteria was found. This is a fresh review of the current generated pages; the two earlier [FAIL](p1-visual-acceptance.md) and [FAIL](p1-visual-acceptance-final.md) reports remain historical records of earlier builds.

Playwright Chromium ran headless against local `file://` pages in newly created offline contexts, device scale factor 1, default system fonts and default 100% zoom. At 1366 and 390 the preview had `html.className = "p0 p1"` and P1 pressed. Fonts were awaited, matching scenarios and steps used, and screenshot animations disabled. The target, before and accepted images were opened; state and first-screen contact sheets and individual anchors, figure and terminal states were inspected.

## Three-set evidence index

- **Target and before:** [`p1/baseline/`](p1/baseline/), `preview-WIDTHxHEIGHT-{full,viewport}.png` and `{infrastructure,agent-runtime,index}-WIDTHxHEIGHT-{full,viewport}.png` respectively.
- **Accepted:** [`p1/accepted/`](p1/accepted/), 42 fresh `{infrastructure,agent-runtime,index}-WIDTHxHEIGHT-{full,viewport}.png` captures at 1920×1080, 1440×900, 1366×768, 768×1024, 390×844, 375×812 and 320×568.
- **Matched regions and states:** [`p1/states-accepted/`](p1/states-accepted/), preview and infrastructure at 1366×768 and 390×844 for `first`, `section02`, `figure`, `matrix`, `anchor-initial`, `initial`, `wait`, `success`, `error`, `empty`, `unknown`, plus 390 mobile full pages. MAR has `anchor-initial`, `initial`, `wait`, `success` at both sizes. Contact sheets cover the seven first-screen widths and matched states. [Measurements](p1/accepted-measurements.json) include viewport-relative boxes, document y, styles, captions, status heights, marker styles and overflow.

## Final difference matrix

| Area | Target / before | Accepted assessment |
|---|---|---|
| Shell and first screen | Preview compact shell and centered reading axis; before tall header. | Compact shell and centered axis visible across all seven sizes. Index has no separate preview target and is a shell comparison, not complete certification. |
| H1 | Target 696×50.391 at 1366 and 354×76.297 at 390. | Infrastructure matches exact x, y, width and height at both widths. MAR has different domain wording. |
| Section 02 and figure | Numbered section, blue guide and bordered diagram; before had no numbered shell and transparent media. | Matched images show the intended structure, without duplicate title or extra card. Retained course wording and resulting document positions are not same-content differences. |
| Initial panel | Target 696×462.766 at 1366 and 354×428.969 at 390. | Infrastructure and MAR initial panel dimensions match exactly at both sizes. |
| Queue states | Target supplies state captions and symbols, dashed empty slots. | Initial, wait, success, error, empty and unknown captions and node symbols match. Empty slots are dashed; occupied C in wait is also **dashed**, matching target. Shared status-label symbols and contrast changes are exclusions below. |
| Success border | Target result border `rgb(186, 223, 206)` / `#badfce`. | Infrastructure and MAR success result border is exactly `rgb(186, 223, 206)` at both widths. |
| Status and stability | Previous round found wrapping and control movement. | All measured status labels are 27px high and one line. Infrastructure controls retain document y across all six captured states; MAR controls retain document y across initial, wait and success at both widths. |
| MAR heading | Previous mobile `04` wrapped vertically. | At 390, `#experiment h2::before` is 17.984×21px, `white-space: nowrap` and `flex-shrink: 0`; the [anchor image](p1/states-accepted/agent-runtime-390x844-anchor-initial.png) shows horizontal `04`. |
| Anchors | Same fragment navigation and viewport. | Infrastructure canvas/control top offsets relative to target are 0px at 1366 and 0.563px at 390, within 2px. Canvas and controls are fully visible for preview, Infrastructure and MAR at both sizes. |
| Matrix | Pale blue table header and local horizontal scrolling. | Structure and header visually match; mobile remains locally scrollable rather than expanding the page. |

### Anchor coordinates

Viewport-relative top–bottom CSS pixels, initial state:

| Page | Size | Canvas | Controls |
|---|---|---|---|
| Preview | 1366×768 | 241.656–375.047 | 536.234–580.234 |
| Infrastructure | 1366×768 | 241.656–375.047 | 536.234–580.234 |
| MAR | 1366×768 | 241.844–375.234 | 536.422–580.422 |
| Preview | 390×844 | 247.703–353.297 | 524.484–568.484 |
| Infrastructure | 390×844 | 248.266–353.859 | 525.047–569.047 |
| MAR | 390×844 | 278.047–383.641 | 554.828–598.828 |

## Overflow and unverified items

At all seven screenshot widths and 1199, 1200 and 1201 CSS px, document `scrollWidth` equaled `clientWidth` for Infrastructure, MAR and index. This check does not prove every descendant is unclipped. Real browser UI **200% zoom was not verified**; CSS zoom is not presented as equivalent. Keyboard/focus, no-script, reduced motion, playback, prediction, reset, exhaustive colors and geometry, and full regression tests were not independently verified in this visual acceptance. The measured state stability applies to the listed scenarios and steps, not every possible interaction.

## Intentional exclusions

Generated pages have no preview P0/P1 switch. Compact select/link 44px targets and 5rem select width, enabled Workbench select/secondary control borders `#777`, empty-node text `#626b77`, and shared #27 status symbols are intentional accessibility or product corrections. The compact selector retains the `目录` placeholder and current-section title. MAR domain wording differs from the queue model, and existing #27 wording outside P1 overrides may remain. These and legitimate content-dependent geometry differences are not failures.

## Main-agent final repository verification

- `npm run build`: passed; 154 tokens and three standalone offline Showcase pages generated deterministically.
- `npm run check`: passed; 25 base colors, 31 P1 visual roles, 75 text contrast pairs, 26 non-text contrast pairs and 36 rendered color bindings checked.
- `npm test`: passed; 2 release tests and 80 browser tests, 0 failures. This includes offline `file://`, keyboard/focus, no-script, reduced motion, all Workbench scenarios and controls, Figure zoom/focus restoration, 1199/1200/1201 navigation and native Chromium 200% page zoom (`640 → 320 CSS px`, DPR `1 → 2`).

These repository checks complement, but do not replace, the independent visual inspection above.
