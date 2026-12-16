# Issue #28 — fresh P1 visual re-acceptance

## Verdict

**Infrastructure: FAIL. MAR: FAIL.** The fresh build fixes the previously reported mobile title and panel heights, empty-slot outlines, state captions and symbols, and mobile status/control instability, but the remaining differences below do not meet the requested strict acceptance bar. This report is independent of the retained [previous FAIL report](p1-visual-acceptance.md).

Playwright Chromium ran headless in newly created offline contexts against local `file://` pages, device scale factor 1, default system fonts and default 100% zoom. The preview at both comparison sizes had `html.className = "p0 p1"` and P1 pressed. State screenshots were taken with animations disabled so transitions settle; scenario and step were matched. Screenshots, not the previous after set, were opened for visual inspection.

## Three-set screenshot index

- **Target and before:** [`p1/baseline/`](p1/baseline/): `preview-SIZExSIZE-{full,viewport}.png` and `{infrastructure,agent-runtime,index}-SIZExSIZE-{full,viewport}.png`. Size denotes the actual width and height, e.g. `390x844`.
- **Final:** [`p1/final/`](p1/final/): 42 fresh `{infrastructure,agent-runtime,index}-WIDTHxHEIGHT-{full,viewport}.png` files, at 1920×1080, 1440×900, 1366×768, 768×1024, 390×844, 375×812 and 320×568.
- **Fresh matched regions and states:** [`p1/states-final/`](p1/states-final/), `preview-` and `infrastructure-` at 1366×768 and 390×844 with `first`, `section02`, `figure`, `matrix`, `anchor-initial`, `initial`, `wait`, `success`, `error`, `empty`, and `unknown`; also 390 mobile full pages. `agent-runtime-` has `anchor-initial`, `initial`, `wait`, `success` at both sizes. Contact sheets cover the first screens and state comparisons. [`final-measurements.json`](p1/final-measurements.json) records bounding boxes, computed colors and borders, labels, controls, and document overflow. State boxes are viewport-relative at the time of measurement; `documentY` is also recorded.

All seven first-screen widths for all three final pages and preview were inspected using contact sheets; target, before and final 390 full infrastructure pages and before/final MAR mobile pages were opened. Matched figure, section 02, matrix, anchor and state images were inspected, including settled terminal images. The contact sheets are overview aids; individual state files are the detailed evidence.

## Final difference matrix

| Area | Target / before | Final / result |
|---|---|---|
| Header and first screen | Preview compact shell and centered axis; before tall full-name header. | Final compact shell and centered reading axis visible at all seven widths. Switch and compact navigation differences are exclusions below. |
| H1 | Preview 696×50.391 at 1366, 354×76.297 at 390. | Infrastructure exactly matches these dimensions and positions. MAR wording differs and is not a same-content size comparison. |
| Section 02 / figure | Numbered section, blue guide, bordered figure. Before lacked numbered shell and had transparent media. | Structure visually close; no duplicate title or extra card observed. Takeaway wording and consequent following document position differ legitimately; do not treat their document-y difference as a same-content geometry failure. |
| Panel geometry | Target 696×462.766 at 1366 and 354×428.969 at 390. | Infrastructure matches exactly at both sizes; MAR panel matches these dimensions in its initial state. |
| Queue states | Target uses state-specific captions and symbols, dashed empty slots. Before used textual stage. | Initial, wait, success, error, empty, unknown captions and outcome symbols match; rejected/no-input arrivals are `–`. Success and empty slot outlines are dashed. Labels are 27px high in every measured state at both sizes, and controls retain document y. **FAIL:** the occupied C in wait has `border-style: solid` rather than preview `dashed` (`.lds-workbench-slots .lds-workbench-node`, third slot); compare [target](p1/states-final/preview-390x844-wait.png) and [final](p1/states-final/infrastructure-390x844-wait.png). Its background and border are both blue, making the difference subtle. |
| Success color | Target success result border is `rgb(186, 223, 206)` (`#badfce`). | **FAIL:** final success result node border is `rgb(186, 221, 206)` (`#baddce`), including MAR success; measured `.lds-workbench-flow-part:last-child .lds-workbench-node`. See [preview success](p1/states-final/preview-1366x768-success.png), [infrastructure success](p1/states-final/infrastructure-1366x768-success.png), [MAR success](p1/states-final/agent-runtime-1366x768-success.png). The small color difference is still outside the specified exact-color rule. |
| MAR mobile heading | A numbered heading should retain a horizontal section number. | **FAIL:** at 390, `#experiment h2::before` is only 15.703px wide and 42px high, so `04` breaks vertically into `0` and `4`; the 390 target `03` is 17.984×21px. See [MAR anchor](p1/states-final/agent-runtime-390x844-anchor-initial.png). This is not a course-content wording difference. |
| MAR status and controls | Previous mobile success shifted controls by 27px. | Initial/wait/success status labels each measure 27px high. Controls document y is 2542.266 throughout at 1366 and 2885.516 throughout at 390: no shift for these states. MAR domain content is intentionally different. |
| Anchor positioning | At 390 target canvas top 247.703 and controls top 524.484. | **FAIL:** infrastructure canvas top 249.953 and controls top 526.734, a 2.25px viewport-position difference for the same anchor and content. At 1366 the respective difference is 0.844px. Both anchor images show canvas and controls fully visible. MAR canvas and controls also fit at both sizes. |
| Matrix and index | Target table has pale blue header and local horizontal scroll; index has no separate P1 target. | Matrix visually matches its intended structure; the mobile table remains locally scrollable. Index first screens were inspected as a shell regression comparison, not a full index certification. |

## Overflow and limits

At all seven requested widths and 1199, 1200 and 1201 CSS px, `document.documentElement.scrollWidth === clientWidth` on infrastructure, MAR and index in the fresh offline context. This check does not prove absence of clipped descendants. A real browser UI 200% zoom was **not verified** in this headless run; CSS zoom is not presented as equivalent. Keyboard/focus, no-script, reduced motion, playback, prediction, reset, exhaustive color/geometry across every element and full regression tests were not independently verified here.

## Intentional exclusions

No P0/P1 switch in generated pages. Compact select/link 44px targets and 5rem select width; enabled Workbench select/secondary control borders `#777` for contrast; empty-node text `#626b77`; and shared #27 status symbols are intentional. Compact selector retains the `目录` placeholder and current-section title. MAR domain content differs from the queue model. Existing #27 wording outside P1 overrides may remain. These are not failures and legitimate course wording must not be changed merely to equalize its geometry.
