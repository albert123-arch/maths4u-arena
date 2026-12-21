# 0862 public lesson pilots · 21 December 2026

Stage 4 adds one English, eight-step, 60-minute sequence to each of two existing topics. Both use the same teaching state in Read and Presentation. A reload clears the experiment. The questions, drawings, worked examples and printable summaries are original Maths4U material. These checks award no credit and send no progress events.

## Curriculum decisions

Checked the local 0862 Mathematics Curriculum Framework v3.0 (PDF pages 17, 20–21, 23 and 26) and the Stage 7 and Stage 8 Mathematics Scheme of Work documents in `D:/2026-2027/sow`. Locations count top-level Word tables and rows from one, including the heading. The [existing topic map](arena-0862-objective-coverage.md) remains authoritative for the original tasks.

| Lesson and version | Objective and source | What to observe | Independent evidence and scope |
|---|---|---|---|
| [Stage 7 · Regular polygons and symmetry](/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry#fold-lesson) · 1.1.4 | 7Gg.10 · Stage 7 table 19 row 4 | Fold a non-square rectangle. Count matches while turning a rectangle and a square. Explain why the starting position is excluded. | Steps 1 and 4 check two lines and order four. A rectangle matches at 180° and 360°. The examples cover shapes. Pattern work remains in the existing sequence. |
| Same lesson, steps 2–3 and 5–8 | 7Gp.04 · Stage 7 table 54 row 2 | Measure perpendicular distances. Reflect in the y-axis, then construct the image of a triangle in the x-axis. Check that corresponding lengths agree. | A′ (−3, −1), B′ (1, −1), C′ (−2, −3). The axis check gives −3. The moving mirror, diagonal challenge (4, 1) and missing mirror x = 4 extend the axis work. The original Transformations lesson keeps its objective and tasks. |
| [Stage 8 · 3D views, area and volume](/courses/maths4u-0862-stage-8/topics/lower-0862-s8-solids#layers-lesson) · 1.1.1 | 8Gg.06 and TWM.02 · Stage 8 table 21 row 3 | Make a cuboid from two complementary prisms. Hold the 12 cm² end fixed. Compare 60 and 120 cm³ at 5 and 10 cm. Generalise from equal layers to area times perpendicular length. | Steps 5–8 use the 8 by 6 right triangle to obtain 24 cm² and 216 cm³. Reverse division gives 7 cm. Equal volumes require 10 cm. Correct the extra halving to give 90 cm³. Full technical drawing and net work are outside this experiment. |

The model uses 3D vertices and an orthogonal camera with three views. Rotation and zoom do not change the measurements. The grid stores integer coordinates, independent of screen pixels. Both models work without WebGL. The separate Practice entry remains limited to its existing scope.

## Local verification against 5df968d7

- TypeScript, ESLint on the changed TS/TSX files, Webpack and local health passed. The read-only test database preserved 22 table checksums and 92 task associations with their versions (44 and 48). Guest, synthetic student and simulated View as student returned the same question data as before, including a worked solution check in each lesson for each role.
- Compared guest deep links, drafts after reload, wrong and right answers, solution access and next-question behaviour at 375 and 1280 px against the previous build. No changes to the practice components, question packages, grading, access or database schema.
- 27 native tests and 32 headless Edge scenarios passed. Eight cover these pilots, six cover the existing symmetry flow and 18 cover shared controls in earlier pilots. Both A4 handouts printed on one page and were visually inspected. Verified all ten numeric checks in both modes. A double click sent one request. Submitting a progress event was rejected.
- On a simulated 1366 × 768 touch panel, checked Board, full screen, Check, return to Read and recovery with native dialog and full screen disabled. Simulated a failed request and a retry. Chrome checks covered all 16 steps in Academic, Night, Graphite and Paper, reduced motion and reading at 150% zoom. The prism comparison has 3 px of scrollable bottom spacing at 768 px height. The full table and prompt are visible.
- Actual classroom hardware, school network, live accounts and pupil comprehension remain unverified. No publication, deployment or live data access.

## Local timing

Headless Chrome on loopback. Ten fresh contexts per width, each followed by a repeat visit. First view measures navigation to an interactive notes section with the lesson controls enabled and a diagram present, then one animation frame. Turn time measures a scripted click through the next frame after the step changed, over 30 warm transitions per width. All timings are milliseconds.

| Lesson | Width | First view median / max | Repeat median / max | Turn median / p95 |
|---|---:|---:|---:|---:|
| Symmetry | 375 | 540 / 597 | 283 / 316 | 12 / 15 |
| Symmetry | 1280 | 568 / 659 | 306 / 338 | 12 / 14 |
| Triangular prisms | 375 | 501 / 519 | 239 / 289 | 12 / 15 |
| Triangular prisms | 1280 | 502 / 552 | 252 / 289 | 12 / 14 |
