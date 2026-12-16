# Issue #28 — independent P1 visual acceptance

## Verdict

**Infrastructure: FAIL. MAR: FAIL.** These verdicts describe the captured build, not subsequent edits. The P1 visual reference is the local preview, not the prior implementation. Headless Playwright Chromium used `file://`, offline contexts, device scale factor 1, default system fonts and default 100% zoom. At both 1366 and 390 the preview opened with `html.className` `p0 p1` and P1 pressed. Screenshots were opened and visually inspected; the measurements alone are not the verdict.

## Screenshot index

- **Target preview:** [`p1/baseline/`](p1/baseline/), `preview-WIDTHxHEIGHT-{full,viewport}.png`.
- **Before:** same directory, `{infrastructure,agent-runtime,index}-WIDTHxHEIGHT-{full,viewport}.png`.
- **After:** [`p1/after/`](p1/after/), same names; 42 images at 1920×1080, 1440×900, 1366×768, 768×1024, 390×844, 375×812, 320×568.
- **Matched detail/state:** [`p1/states/`](p1/states/), `{preview,infrastructure}-SIZE-{first,section02,figure,matrix,anchor-initial,initial,wait,success,error,empty,unknown}.png`, plus 390 mobile full pages. The two MAR sizes have `agent-runtime-SIZE-{anchor-initial,initial,wait,success}.png`. Element captures show the complete section or panel; viewport anchor captures use `#experiment` on navigation. Both pages use the same scenario and step for each named state.
- [Measurements](p1/after-measurements.json); [original baseline audit](p1-preview-audit.md) and [baseline measurements](p1/baseline/measurements.json). Initial measurement boxes in the new file are viewport-relative **after navigating to the experiment anchor**, not document-relative; compare dimensions rather than y against baseline initial boxes.

## Visual difference matrix

| Area | Before | P1 target | After / result |
|---|---|---|---|
| Header / first screen | Tall full-name header, unnumbered sections | Compact brand, centered reading axis, numbered sections | Desktop screenshots visually align; preview-only P0/P1 switch intentionally absent. Mobile 44px targets and 5rem selector intentionally differ. |
| H1 / intro | 34px desktop, 28px mobile | 36px desktop, 28px mobile | Desktop H1 box 696×50.39 matches; mobile H1 height 78.375 vs 76.297px (**2.08px difference**, FAIL). Preview forces a course-specific line break; product does not. |
| Section 02 / body / guide / takeaway | No numbering, pale guide | Numbered H2, blue guide, pale takeaway | Numbering, body and guide visually close. Takeaway wording differs under retained #27 course wording; therefore its height and following figure position cannot be treated as same-content spacing comparison. See section02 images. |
| Figure | Transparent media | White bordered rounded media | 696×354 desktop and 354×334 mobile match; diagram visually matches. Disclosure wording differs under retained #27 wording. |
| Workbench initial | Tall text-first lab | Compact object-first panel | Desktop panel 696×462.77 matches target. Mobile panel **420.97px vs 428.97px** (8px shorter, FAIL), visible in initial panel images; compact controls' darker enabled borders are intentional accessibility exclusion. |
| Canvas, wait and terminal | Text list | Nodes and state-specific result | FAIL: desktop success loses the three dashed empty-slot outlines; wait result shows `–` instead of `…`, and result captions remain generic `结果` instead of the target's state-specific captions. Error terminal shows a red `D` where target shows `–`; empty terminal uses `空` where target uses `–` / `∅`. Compare matched wait/success/error/empty images. Empty-node text color intentionally differs for contrast. |
| Status and feedback | Separate textual stage | Concise horizontal label and explanation | FAIL: on mobile error and unknown status labels wrap symbol and text onto separate lines; MAR initial and success labels wrap vertically. Shared #27 status symbols are intentional; broken wrapping is not. |
| Forms and controls | Stacked forms | Two columns and four controls | Structure matches at 390 and 1366. 44px control heights and #777 enabled borders intentionally differ from preview. |
| Matrix | Neutral table header | Pale blue header and local scroll | Desktop target and after matrix screenshots visually align in structure and header color. Mobile retains local scrolling rather than page overflow. |
| MAR | Text-first domain workbench | Same P1 language, MAR domain semantics | FAIL: mobile status wrapping and 27px controls shift between initial and success. Domain content legitimately differs from queue target. |
| Index regression | Old header and separate TOC | No index-specific P1 target | Compared before and after mobile first screens: compact shell and content remain visible; this is not a full index regression certification. |

Relevant implementation locations for fixes: `showcase/infrastructure.template.html` snapshot data and canvas output; `workbench/workbench.css` node, line/status, panel spacing; `styles/foundations.css` and token-backed typography for H1. The screenshots above are the rendered evidence; do not infer a precise CSS root cause solely from the images.

## Experiment anchors and stability

At `#experiment`, canvas, both selects, and all four controls fit fully in the first viewport in both reference pages. Bounding boxes are viewport-relative CSS pixels:

| Page | Viewport | Canvas top–bottom | Controls top–bottom |
|---|---:|---:|---:|
| Infrastructure | 1366×768 | 242.50–375.89 | 537.08–581.08 |
| Infrastructure | 390×844 | 246.03–351.63 | 518.81–562.81 |
| MAR | 1366×768 | 242.69–376.08 | 537.27–581.27 |
| MAR | 390×844 | 275.73–381.33 | 548.52–592.52 |

Infrastructure controls' document y was unchanged across initial, wait, success, rejected, empty and unknown at both sizes. MAR controls were unchanged across initial/wait/success at 1366, but at 390 moved from document y 2877.52 to 2904.52 on success (**27px shift**, FAIL). These measurements apply to the named scenarios, not all combinations or playback.

At all seven screenshot widths and 1199/1200/1201, the document `scrollWidth` equaled `clientWidth` on all three pages. At a 1366px viewport with CSS `zoom: 200%` on body, the same equality held on all three pages. This is an approximation, **not a verified browser UI 200% zoom**, and does not establish keyboard access or absence of clipped descendants.

## Limits / unverified

The screenshot files cover all requested sizes, but only the representative images and states described above were individually opened; remaining captured widths were not individually visually adjudicated. Exact colors and ≤2px geometry were not exhaustively measured for every requested element/state. After measurements use baseline selector names and core style fields where selectors exist; preview-only selectors and baseline detail records have no direct equivalents and are not a full replacement for the baseline schema. Preview and after region screenshots can include differently worded #27 material. This review did not independently verify keyboard, no-script, reduced motion, zoomed clipping, figure focus restoration, prediction, reset, playback, contrast ratios, or the complete automated suite. No baselines or implementation sources were changed.
