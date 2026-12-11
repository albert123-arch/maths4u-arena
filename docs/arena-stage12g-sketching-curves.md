# Stage 12G · IGCSE 0580 Chapter 29 · Sketching Curves

`0580-algebra-sketching-curves@1.1.0` uses `0580_Chapter29_Sketching_curves_Codex.zip`, SHA-256 `5df94548e19098942354b9c4055ee31396318cc317900a3edfb41b046b01541c`. Core covers sketching lines and parabolas with roots and symmetry. Extended adds completing the square, cubic shapes, reciprocal curves and exponentials. [Cambridge C2.11](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=19) · [Cambridge E2.11](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=41)

| Lesson | Existing lesson ID |
| --- | --- |
| Straight lines | `igcse-0580-sketch-lines` |
| Parabolas | `igcse-0580-sketch-parabolas` |
| Turning points by completing the square | `igcse-0580-sketch-turning-points` |
| Cubic curves | `igcse-0580-sketch-cubics` |
| Reciprocal curves | `igcse-0580-sketch-reciprocals` |
| Exponential curves | `igcse-0580-sketch-exponentials` |

| Format | Count |
| --- | ---: |
| Multiple-choice-only tasks added | 0 |
| Structured feature checks added | 44 |
| Written sketch and method tasks added | 76 |
| Existing mappings retained | 180 |
| Total mapped tasks | 300 |

The edition adds 12 worked sketches and 60 interactive cases. Each case uses the same feature checker as the lesson, and the reference curve appears only when the learner reveals it. The drawing area supports separate mouse and touch strokes, undo, clear and Arena’s diagram zoom. Feature prediction is keyboard accessible. The full sketch and completing-square method keep their source rubrics for teacher review.

Exact checks accept equivalent fractions and radicals, accept roots in any order, and preserve the order in a coordinate pair. Each structured feature has a separate one-point assignment part. The comparison against 903 legacy rule occurrences in Chapters 28 and 29 found overlaps in equations used for a different task, such as plotting a scale or reading a supplied graph. All 120 new sketch and feature tasks were retained.

The task bank uses 72 statement and 96 solution placements across 137 distinct SVGs. Interpretation tasks can reuse their statement sketch in the solution. The two held-out tests keep their worked drawings behind the existing finished-test control. Test A has 6 questions for 25 marks and is available on Papers 1–4. Test B has 16 questions for 79 marks and is available on Papers 2 and 4. Both are non-calculator tests. Arena suggests 30 and 95 minutes respectively.

The source validator verified 154 cases, 421 structured fields, 60,779 graph coordinates, 247 labelled features and 326 SVGs. The source answer checker passed 1,566 additional assertions across all 741 field instances. An independent calculation verified 188 numeric features across all 60 interactive cases and confirmed the two separate reciprocal paths. The offline prototype passed all 24 browser interactions and showed horizontal overflow in five mobile views. The guarded apply added 120 mappings, retained 180 and matched 31 preservation snapshots covering 9,651 rows. The repeat plan returned `ALREADY_APPLIED`.

Webpack, TypeScript, targeted lint, 2,391 strict KaTeX renderings and 177 native tests passed. Thirteen chapter Chromium cases passed, covering the six lessons at 375 and 1280 px, keyboard feature checks, mouse and touch strokes, zoom, solution access, Classroom, View as student, guest response restoration and six single-page A4 sheets. All 16 held-out statement figures rendered and returned HTTP 200. The local chapter and health check returned HTTP 200. Focus mode, 24 additional views at 360, 390, 768 and 1440 px, and three regressions for Chapters 26–28 passed.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --sketching-curves`. The guarded local apply flag is `--igcse-algebra-sketching-curves`.
