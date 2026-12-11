# Stage 12G · IGCSE 0580 Chapter 32 · Coordinate geometry

`0580-coordinate-geometry@1.2.0` integrates `0580_Chapter32_Coordinate_geometry_Codex.zip` with SHA-256 `09fa24698b82b9d06a66a65eee729d75786fbd74b32fd9cf26cf770785cc6da6`. Core uses Cartesian coordinates, drawing from a table or slope–intercept equation, grid gradients, line equations and parallel lines. Extended adds gradients from coordinate pairs, midpoint and length, general form, perpendiculars and bisectors. [Cambridge Core syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=20) · [Cambridge Extended syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=43)

| Lesson | Existing Arena ID | MC | Short | Written |
| --- | --- | ---: | ---: | ---: |
| Coordinates | `igcse-0580-coordinate-coordinates` | 0 | 12 | 4 |
| Drawing lines | `igcse-0580-coordinate-drawing-lines` | 0 | 0 | 16 |
| Grid gradients | `igcse-0580-coordinate-grid-gradients` | 0 | 16 | 0 |
| Gradients from coordinates | `igcse-0580-coordinate-coordinate-gradients` | 0 | 16 | 0 |
| Midpoint and length | `igcse-0580-coordinate-midpoint-length` | 0 | 16 | 0 |
| Equations of lines | `igcse-0580-coordinate-equations` | 0 | 18 | 0 |
| General form | `igcse-0580-coordinate-general-form-lines` | 0 | 12 | 4 |
| Parallel lines | `igcse-0580-coordinate-parallel` | 0 | 18 | 0 |
| Perpendicular lines | `igcse-0580-coordinate-perpendicular` | 0 | 18 | 0 |
| Perpendicular bisectors | `igcse-0580-coordinate-perpendicular-bisectors` | 0 | 18 | 0 |
| **Added** | **300 existing tasks retained, 468 total** | **0** | **144** | **24** |

Ten interactive grids support ordered point reading, line construction with two distinct points and a third-point check, independent vertical scaling on the grid-gradient lesson, and equal scales for perpendicular geometry. Twenty examples and ten A4 revision sheets extend the original lessons. The practice bank uses 118 image placements across 95 distinct SVGs and the new notes use 14 source figures.

The production symbolic checker distinguishes zero from undefined gradient and enforces the requested slope–intercept, vertical or primitive integer equation form. It accepts exact fractions, exact lengths and complete ordered coordinate pairs. Four calculator length items require two decimal places and appear on Paper 4. Shared questions appear on Papers 1–4. Other Extended questions appear on Papers 2 and 4. The 24 drawing questions keep their manual rubrics.

Two calculator chapter tests each have 13 questions for 33 marks. They each contain 12 shared marks and 21 additional Extended marks. Teachers and administrators can open the tests and worked diagrams from the Coordinates lesson. The learner and preview routes omit the held-out records and keys.

The source checker passed 2,068 assertions. The source models passed 180 states and four axis-aligned edge cases. Independent analytic checks covered all 214 source records, including 98 line answers, 70 point incidences and 46 perpendicular constructions. The local deduplication compared 350 prior prompts and 304 line occurrences. Thirty-four line equations also appeared in Chapter 28 materials for other skills, supplied tables or different plotting intervals. All 168 new tasks were retained.

The isolated import preserved 300 tasks and matched 31 before-and-after snapshots covering 10,515 rows. The post-apply plan reported `ALREADY_APPLIED`. The existing chapter ID, ten lesson IDs, task IDs, prior versions, progress and assignments were preserved.

Webpack, TypeScript, targeted ESLint, 1,214 strict KaTeX renders and 189 native tests passed. Fourteen Chromium cases covered 360–1440 px, keyboard input, emulated touch, plotting and scale changes, Core redirects, calculator filtering, Classroom, View as student, staff permissions and ten single-page A4 revisions. Four browser regressions for Chapters 29–31 passed. The local chapter and health routes returned HTTP 200, and the static client bundle contained no held-out question IDs.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --coordinate-geometry`. The guarded local apply flag is `--igcse-coordinate-geometry`.
