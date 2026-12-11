# Stage 12G · IGCSE 0580 Chapter 31 · Functions

`0580-functions@1.1.0` integrates `0580_Chapter31_Functions_Codex.zip` with SHA-256 `2b7f0f4950e2382666ceae525312b7b968702d5cf1191ac42ed856bd66d06ce8`. The Extended E2.13 lessons cover function notation, domain and range, inverses and composition. All 120 new practice items work without a calculator and are offered on Papers 2 and 4. [Cambridge Mathematics 0580 syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=42)

| Lesson | Existing Arena ID | MC | Short | Written |
| --- | --- | ---: | ---: | ---: |
| Function notation | `igcse-0580-functions-notation` | 0 | 20 | 0 |
| Domain and range | `igcse-0580-functions-domain-range` | 0 | 20 | 0 |
| Linear inverses and reflection | `igcse-0580-functions-inverse-linear` | 0 | 16 | 4 |
| Restricted inverses | `igcse-0580-functions-inverse-restrictions` | 0 | 12 | 8 |
| Composition | `igcse-0580-functions-composition` | 0 | 12 | 8 |
| Equations with functions | `igcse-0580-functions-combining-functions` | 0 | 20 | 0 |
| **Added** | **180 existing tasks retained, 300 total** | **0** | **100** | **20** |

Learners make a prediction in each of the six models before revealing the worked steps. The models cover signed inputs, included and excluded endpoints, reflection on equally scaled axes, inverse branches, composition order and intersections. The six existing lesson routes, notes and checkpoint IDs are preserved. The new notes add six figures, twelve worked examples and six A4 revision sheets.

The exact checker accepts equivalent polynomials and fractions. It requires each distinct range value, preserves coordinate and explicitly requested root order, and accepts either order for the lab’s complete root set. Written assessments retain the supplied rubrics. Required fraction form, radical inverse branches and explanations use teacher review, while short checks award points per final field. Composite domain and range stay outside the new assessed material.

Teachers and administrators can open Test A and Test B from the notation lesson. Each has 12 questions for 28 marks and uses non-calculator arithmetic. Both papers, their source mapping diagrams and their worked solutions load separately from the learner lesson and are unavailable in student preview.

The source checker passed 1,755 input assertions and ran 48 prototype states. Independent checks verified all 156 source items and all six mapping SVGs against their arrow data. The local deduplication compared normalized prompts and 348 legacy rule occurrences. Two equations already appeared in earlier composition exercises and were retained here for different skills. The isolated import retained 180 tasks and compared 31 preservation snapshots covering 9,661 rows. Its post-apply plan reported `ALREADY_APPLIED`.

Webpack, TypeScript, targeted ESLint, 1,171 strict KaTeX renders and 185 native tests passed. Thirteen Chromium cases covered widths from 360 to 1440 px, keyboard controls, emulated touch, accessible mappings, paper filters, Classroom, View as student, staff permissions and the six single-page A4 revisions. Three browser regressions for Chapters 28–30 passed. The local chapter and health routes returned HTTP 200, and the static client bundle contained no held-out question IDs.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --functions`. The guarded local apply flag is `--igcse-functions`.
