# Stage 12G · IGCSE 0580 Chapter 24 · Inequalities

`0580-algebra-inequalities@1.1.0` uses Chapter 24 from `0580_Chapters22-24_Codex.zip`, SHA-256 `3d55bc140901708eec79c757d7dc899eb247c2709ec0c3496f36cc6ab1b64c4d`. Core covers representing and interpreting inequalities on number lines. Extended adds solving linear and compound inequalities, graphing half-planes, and interpreting regions that satisfy several inequalities. [Cambridge C2.6](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=18) · [Cambridge E2.6](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=39)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Strict and inclusive endpoints and the direction of a ray | `igcse-0580-inequalities-one-sided-number-line` |
| Bounded ranges and complete lists of integers | `igcse-0580-inequalities-bounded-number-line` |
| Linear inequalities and reversing the sign during negative division | `igcse-0580-inequalities-solving-linear` |
| Chained inequalities and whole-number decisions | `igcse-0580-inequalities-chained-inequalities` |
| Solid or dashed boundaries and test points | `igcse-0580-inequalities-graph-one-boundary` |
| Intersections of half-planes and lattice-point checks | `igcse-0580-inequalities-graph-regions` |

| Format | Added |
| --- | ---: |
| Multiple choice | 24 |
| Short answer with automatic grading | 24 |
| Written and manually reviewed | 41 |
| Existing mappings retained | 180 |
| Total mapped tasks | 269 |

The edition adds 24 worked examples, seven interactive models and six A4 revision sheets. Seventeen source short-answer items retain written review for drawing or explaining regions, endpoints and integer choices. Four multipart items preserve their original marks and criteria. Source item 071 matches an existing number-line exercise for `[0,6]` and was deduplicated.

The bank attaches 24 statement figures and 12 solution figures. Drawing questions show the blank number line or coordinate grid. Completed bank figures follow Arena's existing worked-solution file grants. Three figures also appear as statements for separate interpretation questions and retain that public statement placement. Test sheets use their own statement figures and return completed drawings in the worked-solution response. The diagnostic has five Core and ten Extended questions. Mixed practice has 12 Core and 30 Extended questions. Test A runs on Papers 1–4 and Test B on Papers 2 and 4. Both have ten questions, 30 marks and 40 minutes.

All 104 chapter manifest entries matched. Source QA passed for 120 records, 53 oracle checks, 138 marking criteria and browser widths of 360, 390 and 1440 px. Arena predictions matched all 48,428 source model configurations. The isolated apply added 89 mappings and retained 180. It verified 31 preservation snapshots covering 9,687 rows and confirmed idempotence. All 157 native tests and targeted lint passed.

The standalone Webpack and TypeScript build passed and local `/api/health` returned HTTP 200. All 11 chapter Chromium cases passed, covering the six lessons at 375 and 1280 px, Classroom, View as student, guest answer restoration, Core and Extended paper modes, worked-solution file grants and six one-page A4 sheets. The chapter link, Focus mode, all seven model SVG requests and 18 additional views at 360, 390 and 1440 px passed. Three browser regressions passed for Chapters 21–23.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --inequalities`. The guarded local apply flag is `--igcse-algebra-inequalities`.
