# Stage 12G · IGCSE 0580 Chapter 27 · Practical Graphs

`0580-algebra-practical-graphs@1.1.0` uses Chapter 27 from `0580_Chapters25-27_Codex.zip`, SHA-256 `bf6cfe109a9e2cd5f3aca07c547e9a5579849e4616473139d60342b293510bc1`. The Core lessons cover conversion graphs, journeys and constant rates. The Extended lessons add acceleration, distance from area, and instantaneous rate estimated using a tangent. [Cambridge C2.9](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=18) · [Cambridge E2.9](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=40)

| Lesson | Existing lesson ID |
| --- | --- |
| Conversion graphs and scales | `igcse-0580-practical-graphs-conversion` |
| Distance–time and journey graphs | `igcse-0580-practical-graphs-distance` |
| Straight-line graphs and rates of change | `igcse-0580-practical-graphs-straight-rates` |
| Speed–time graphs | `igcse-0580-practical-graphs-speed` |
| Tangents and instantaneous rates | `igcse-0580-practical-graphs-tangents` |

| Format | Count |
| --- | ---: |
| Multiple choice added | 0 |
| Short answer added | 84 |
| Written drawing or reasoning added | 36 |
| Existing mappings retained | 150 |
| Total mapped tasks | 270 |

The edition adds ten worked examples and five graph models with labelled axes, keyboard controls and accessible tables. Four practice tasks and one held-out assessment item use the authored graphical tolerance, ranging from ±1 to ±1.8 m/s. Calculations from supplied coordinates use exact rational checking. Practice awards one automatic point per final field and keeps the full source rubric. Drawings and explanations retain their full marks for manual review.

The task bank has 120 statement and 20 solution placements across 129 distinct SVG files. Five completed graphs also appear as statements in separate interpretation exercises. The 18 held-out question figures use static lesson paths. Their three completed drawings are delivered in the worked-solution response.

Paper 1 has 64 new practice items, Paper 2 has 96, Paper 3 has 72 and Paper 4 has 120. Mixed practice contains 13, 22, 15 and 25 questions respectively. Test A runs on all four papers and has nine questions for 20 marks. Test B runs on Paper 4 because it combines calculator items with Extended content. It has nine questions for 23 marks. Arena suggests 25 and 30 minutes respectively.

Independent QA verified 138 source records, their marks and 161 drawings. The source demo passed all five models and representative answers at 360, 390 and 1440 px. The Arena models passed 41,424 combinations, including zero stop or cruise time, coincident or parallel lines, intersections outside the visible range and the tangent limit. A comparison against the legacy tables and tangent coordinates found no duplicate exercises. The guarded apply added 120 mappings, retained 150, matched 31 preservation snapshots covering 9,411 rows and returned `ALREADY_APPLIED` on its repeat plan.

Standalone Webpack and TypeScript, targeted lint, 620 strict KaTeX renderings and all 169 native tests passed. Ten chapter Chromium cases passed, including the five lessons at 375 and 1280 px, Classroom and View as student, guest answer restoration, calculator filtering, worked-solution grants and five single-page A4 sheets. All 18 test figures were rendered and served as SVG. The chapter page and health check returned HTTP 200. All five graph models passed a further 15 views at 360, 390 and 1440 px. Focus mode and three browser regressions for Chapters 24–26 also passed.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --practical-graphs`. The guarded local apply flag is `--igcse-algebra-practical-graphs`.
