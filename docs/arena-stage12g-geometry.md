# Stage 12G · IGCSE 0580 Chapter 33 · Geometry

`0580-geometry@1.1.0` integrates `0580_Chapter33_Geometry_Codex.zip` with SHA-256 `b00aa64d135bb13ac36942771fc6349c8b86df912ffa813f858db6157a2feae2`. Core uses shared work on figures, solid and circle vocabulary, construction, nets, scale and bearings, similar lengths, plane symmetry, angle facts and the two Core circle theorems. Extended also uses area and volume similarity, solid symmetry, irregular polygons and further circle theorems. [Cambridge Core syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=21) · [Cambridge Extended syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=45)

| Lesson | Existing Arena ID | Short | Written |
| --- | --- | ---: | ---: |
| Plane figures | `igcse-0580-geometry-plane-figures` | 7 | 0 |
| Solids and circle vocabulary | `igcse-0580-geometry-solids-circle-terms` | 5 | 0 |
| Geometrical constructions | `igcse-0580-geometry-geometrical-constructions` | 7 | 9 |
| Nets of solids | `igcse-0580-geometry-nets-of-solids` | 10 | 4 |
| Scale and bearings | `igcse-0580-geometry-scale-and-bearings` | 10 | 5 |
| Similar lengths | `igcse-0580-geometry-similar-lengths` | 14 | 0 |
| Similar areas and volumes | `igcse-0580-geometry-similar-areas-volumes` | 15 | 0 |
| Plane symmetry | `igcse-0580-geometry-plane-symmetry` | 14 | 3 |
| Solid symmetry | `igcse-0580-geometry-solid-symmetry` | 14 | 0 |
| Angle facts | `igcse-0580-geometry-angle-facts` | 18 | 0 |
| Angles in parallel lines | `igcse-0580-geometry-parallel-line-angles` | 14 | 0 |
| Polygon angles | `igcse-0580-geometry-polygon-angles` | 10 | 0 |
| Core circle theorems | `igcse-0580-geometry-circle-core-theorems` | 7 | 0 |
| Circle-angle theorems | `igcse-0580-geometry-circle-angle-theorems` | 17 | 0 |
| Chords and tangents | `igcse-0580-geometry-circle-chords-tangents` | 15 | 0 |
| **Added** | **450 existing tasks retained, 648 total** | **177** | **21** |

The edition adds zero multiple-choice items and 30 worked examples. It uses 138 selectable model states for prediction and reveal, including cube-net overlays. The construction model links to eight actual-size A4 worksheets with a 5 cm calibration bar, labelled base and working space. Students create the compass arcs on paper. Nets use the supplied face overlays and constructions use the supplied reference arcs.

The checker accepts exact fractions, agreed terms and the appropriate unit suffix, and requires three digits when entering a bearing. Measurement fields use the source tolerances. Quick checks award points per final field. The written criteria retain the marks for explanation and construction. The twenty-one drawing tasks remain manual.

Teachers and administrators can open Tests A and B from the Plane figures lesson. Each has 15 questions and 35 marks, including 25 shared marks and 10 additional Extended marks. Paper filtering retains the legacy IDs and excludes historical Extended vocabulary and irregular polygons from the Core practice list. The two assessment keys and their images are served only to staff outside preview mode.

The package preflight passed 1,079 checks and the source checker passed 1,386 assertions. Independent checks verified 12 model cube nets, 10 question nets and eight pairs of SSS construction arcs. The production adapter retained 198 of the 241 practice records after comparing normalized questions, geometry, numeric givens and the existing question parts. It omitted 43 matches in vocabulary, construction, angle or circle-theorem tasks. The practice edition uses 108 diagram placements across 105 distinct SVG files.

The isolated `1.0.2` to `1.1.0` import preserved the chapter and all fifteen lesson routes, 450 mapped tasks and historical versions. Thirty-one before-and-after snapshots covering 11,767 rows matched. The replay reported `ALREADY_APPLIED`.

Webpack, TypeScript, targeted ESLint, 1,311 strict KaTeX renders and 193 native tests passed. Nineteen Chromium cases covered all fifteen lessons from 360 to 1440 px, keyboard input, emulated touch, bearings, paper filters, Classroom, View as student and both staff assessments. Each revision sheet and the calibrated compass worksheet printed as a single A4 page. Three browser regressions for Chapters 30–32 passed. The label audit covered 219 model drawings and overlays. Separating the two north labels at 355° resolved the only overlap detected. The chapter and health routes returned HTTP 200, and the static client bundle contained no held-out question IDs.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --geometry`. The guarded local apply flag is `--igcse-geometry`.
