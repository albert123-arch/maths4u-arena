# Stage 12G · IGCSE 0580 Chapter 30 · Differentiation

`0580-differentiation@1.1.0` integrates `0580_Chapter30_Differentiation_Codex.zip` with SHA-256 `e36b502cf129158fbb5bb7bf3b652a9999796320570850e6c0dc40b0dad51c6a`. The chapter covers tangent gradients, polynomial derivatives, stationary coordinates and classification under Extended E2.12. Tangent equations connect to coordinate geometry. [Cambridge Mathematics 0580 syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=41)

| Lesson | Existing Arena ID | MC | Short | Written |
| --- | --- | ---: | ---: | ---: |
| Estimate gradients of curves | `igcse-0580-diff-tangent-estimates` | 0 | 0 | 24 |
| Differentiate powers and sums | `igcse-0580-diff-power-rule` | 0 | 24 | 0 |
| Find stationary coordinates | `igcse-0580-diff-stationary-coordinates` | 0 | 24 | 0 |
| Classify maxima and minima | `igcse-0580-diff-classify-turns` | 0 | 0 | 24 |
| Use differentiation to sketch curves | `igcse-0580-diff-sketching-with-turns` | 0 | 6 | 18 |
| **Added** | **150 existing tasks retained, 270 total** | **0** | **54** | **66** |

The five existing routes, notes sections and checkpoint IDs are preserved. The new notes add ten worked examples, five models and a revision sheet for each lesson. Learners can draw tangents and cubic sketches over calibrated axes, reveal reference curves, undo strokes and download a PNG for teacher review. The downloaded drawing omits the revealed model.

Arena checks equivalent polynomials, exact fractions, ordered stationary coordinates and the full tangent intercept pair. A short-answer task awards one point per final field and includes the supplied written criteria in its worked solution. Tangent estimates, drawings and explanations use the manual rubrics. The 24 new graphical estimates are offered on Paper 4 in accordance with their source calculator flags. The other 96 new tasks are available on Papers 2 and 4.

Test A contains 10 questions for 45 marks and permits a calculator for graphical estimates as needed. Test B contains 10 questions for 44 marks and permits a calculator throughout. Both papers and their worked solutions load only for teachers and administrators outside preview mode. The client bundles and ordinary lesson responses contain no held-out item IDs.

The source checker passed 3,806 field assertions. Independent SymPy checks verified all 150 derivatives, 128 stationary coordinates, 82 classifications, 22 root sets and eight tangent equations. The deduplication comparison checked the prompts and 214 polynomial occurrences in the existing chapter. The asset check verified 118 source SVGs. The task bank uses 90 diagram placements across 82 distinct SVGs. Git now keeps the 48 legacy source figures in their hash-matching LF format on Windows.

The isolated database dry run added 120 items and retained 150 without lesson changes. The before-and-after comparison matched 31 snapshots covering 9,495 rows, and the post-apply plan reported `ALREADY_APPLIED`. The local chapter and health routes returned HTTP 200.

Webpack, TypeScript, targeted ESLint, 2,035 strict KaTeX renders and 181 native tests passed. Ten Chromium cases covered 360, 375, 390 and 1280 px, mouse input, emulated touch, keyboard controls, PNG export, paper filtering, staff permissions, Classroom, View as student and five single-page A4 revisions. Three Classroom and learner-view regression cases passed for Chapters 27–29.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --differentiation`. The guarded local apply flag is `--igcse-differentiation`.
