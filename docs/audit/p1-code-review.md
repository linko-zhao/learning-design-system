# Issue #28 — independent code review record

## Scope

An independent reviewer inspected the P1 diff and connected Workbench, Page Shell, build and browser-test code. The review was read-only; it did not run builds, tests or browser acceptance. Findings below were addressed by the main implementation agent and covered by subsequent repository checks.

| Finding | Required correction | Implemented result |
|---|---|---|
| MAR treated “等待：继续观察” as a correct prediction for terminal success | Remove the queue-specific wait-to-success exception from MAR | MAR only matches the actual terminal status; Infrastructure retains its explicit “等待后完成” mapping. The shared controller remains domain-neutral. |
| Enabled Workbench select and secondary-button borders were below 3:1 | Restore a contrast-compliant control boundary | Both roles reference `border-control`; static contrast checks include the actual rendered pairs. The visual acceptance records this as an accessibility exclusion from the preview. |
| Compact selector could not jump again to the already selected section | Keep the selector on its placeholder between jumps | The selector returns to “目录”, exposes the current section in `title`, and reuses the original TOC link for every jump. Browser tests repeat a same-section jump after scrolling. |
| Desktop-only rail test left 320px release screenshots stale | Exercise the no-script native TOC in both states | Showcase and both references capture 320px open/closed no-script states under the existing release artifact names. |
| Reference updates removed typography, guide, takeaway, Figure and caption assertions | Adapt assertions to explicit P1 values | Both references assert P1 desktop/mobile heading and number sizes, accent guide/number, takeaway, Figure media and caption alignment. |
| Pause test waited less than the new 1750ms interval | Wait beyond one complete interval | The paused step is checked after 2000ms without advancement. |

## Follow-up visual corrections

Two fresh visual reviewers independently found and rechecked consumer-visible issues not evident from DOM tests: mobile status wrapping and control movement, terminal queue symbols/captions, mobile panel/title geometry, section-number wrapping, waiting/success border styles and the experiment anchor offset. Each round retained its FAIL evidence; new regression assertions cover the fixes and the final acceptance is recorded separately.

## Verification boundary

The independent code reviewer did not certify visual appearance, screen readers, WCAG or course-domain behavior. Repository build/test results and real-Chromium visual acceptance are separate evidence; no unrun check is reported as passed here.
