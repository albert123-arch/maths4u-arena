# Stage 12G · IGCSE 0580 Chapter 26 · Direct and Inverse Proportion

`0580-algebra-proportion@1.1.0` uses Chapter 26 from `0580_Chapters25-27_Codex.zip`, SHA-256 `bf6cfe109a9e2cd5f3aca07c547e9a5579849e4616473139d60342b293510bc1`. The six Extended lessons use direct and inverse relationships involving first powers, squares, cubes, square roots and cube roots. [Cambridge E2.8](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=40)

| Lesson | Existing lesson ID |
| --- | --- |
| Direct proportion | `igcse-0580-proportion-direct-linear` |
| Inverse proportion | `igcse-0580-proportion-inverse-linear` |
| Direct proportion with powers | `igcse-0580-proportion-direct-powers` |
| Inverse proportion with powers | `igcse-0580-proportion-inverse-powers` |
| Square-root proportion | `igcse-0580-proportion-square-root-proportion` |
| Cube-root proportion | `igcse-0580-proportion-cube-root-proportion` |

| Format | Count |
| --- | ---: |
| Multiple choice added | 0 |
| Short answer added | 96 |
| Written reasoning added | 24 |
| Existing mappings retained | 180 |
| Total mapped tasks | 300 |

The edition adds 12 worked examples, six interactive graph models and six revision retrieval questions. Exact checks accept equivalent fractions, powers and radicals on the stated domain `x > 0`, with an optional `y =` in formula answers. Structured practice gives one point for the checked final answer and keeps the full source rubric. The written tasks retain all source marks for manual review.

Paper 2 includes 72 non-calculator practice items and 18 curated mixed items. Paper 4 includes all 120 practice items, including 48 calculator items, and 30 curated mixed items. Each source chapter test combines six non-calculator and six calculator items, so both complete tests are on Paper 4. Each has 12 questions, 36 marks and gated worked solutions. Arena suggests 45 minutes per test.

Independent checks verified all 144 source questions and assessment mark totals. The source demo passed at 360, 390 and 1440 px. Arena verified 3,600 graph configurations and all 96 structured answers. Targeted lint and 165 native tests passed. The isolated apply created 120 mappings and retained 180. It matched 31 preservation snapshots covering 9,631 rows, and a repeat plan returned `ALREADY_APPLIED`.

The standalone Webpack and TypeScript build passed. Local `/api/health` and the chapter page returned HTTP 200. All ten chapter Chromium cases passed, including the six lessons at 375 and 1280 px, Classroom, View as student, six single-page A4 sheets, guest answer restoration and Paper 4 solution access. The six graph models passed 18 additional views at 360, 390 and 1440 px, and Focus mode passed. Three browser regressions passed for Chapters 23–25.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --algebra-proportion`. The guarded local apply flag is `--igcse-algebra-proportion`.
