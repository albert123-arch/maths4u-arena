# Stage 12B · 9709 Mechanics · Velocity and Acceleration

10 December 2026 · Local QA release `9709-m1-kinematics@1.1.0`

| Lessons with additions | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 4 | 39 | 21 | 6 | 55 |

The source archive and its question bank match both SHA-256 values in the [Stage 11 manifest](arena-content-import-manifest.json). All 180 source questions have an item-level `origin` declaration. Stage 11's automated inventory missed this field. The supplied authorship notes describe how exam models informed the choice of skills and how the authors wrote their own statements, numbers and marking guidance.

| Existing lesson | Source units in this batch |
|---|---|
| Distance, displacement and position–time graphs | Scalars and vectors, average speed, displacement–time graphs |
| Velocity–time graphs | Acceleration from gradients, signed areas, total distance |
| Constant acceleration and vertical motion | Acceleration, constant-acceleration equations, vertical motion under gravity |
| Piecewise motion and two particles | Multi-stage motion, relative motion, meeting times and minimum separation |

The converter checks IDs and normalised statements. The selection keeps one source instance per numeric or written model and omits near-duplicates of installed stems from the shortlisted items. Short answers use the existing Mechanics exact or three-significant-figure checker, with each unit stated in its input label. Written work stays manually assessed. The two chapter tests, rebound material, additional variants and enrichment remain in the source package. The existing Variable acceleration lesson and its question bank were retained for the later General Motion batch. [Cambridge 9709 syllabus §4.2](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=32)

CourseReader and QuestionViewer use the existing Kinematics routes. The constant-acceleration lesson and its Classroom Mode deck offer an adapted explorer with the supplied parameter ranges. It shows selectable velocity, displacement and acceleration graphs and separates distance from signed displacement across a reversal. The Arena explorer uses direct controls in place of the demo's playback and prediction widgets.

## Dry run and preservation

The 1.0.1 baseline returned `ALREADY_APPLIED` with 55 skips. The 1.1.0 dry run proposed 66 additions and 55 skips, with zero updates, retirements, progress deletions or lesson changes. The isolated import used the matching plan token. A repeat dry run reported 121 skips and zero changes.

All 32 before-and-after digests matched across 5,310 checked rows. They covered task IDs and versions, lesson records, assignments, attempts, answers, bookmarks, archives, progress and other packages. The previously recorded synthetic answer remained visible on 1.1.0.

Run `python -X utf8 scripts/content/prepare-m1-velocity-stage12b.py` to verify source hashes and reproduce the versioned JSON. The guarded local scripts and receipts are under `.local/stage12b-velocity-*`. The [local restart instructions](arena-stage-status.md#restart-on-this-checkout) describe the preview.

## Local preview

- [Kinematics chapter](http://127.0.0.1:3196/courses/maths4u-9709-m1/chapters/kinematics)
- [Uniform acceleration explorer](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_constant#start-and-end-velocities)
- [Average speed practice](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_motion?item=arena9709m1-ch01-short-005#practice)
- [Written velocity–time graph problem](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_velocity_graphs?exam=arena9709m1-ch01-exam-009#challenge)

## Verification

The supplied QA checked 248 records and independently recalculated 281 numerical answer fields. The supplied engine passed its boundary checks and 180 parameter sets. Its browser scenario ran through Node Playwright at four widths. The package's 550 expressions were checked with Arena's KaTeX because the offline MathJax dependency was unavailable. The standalone Webpack build, TypeScript, focused ESLint and 44 native tests passed.

All four Arena Playwright scenarios passed. Browser checks covered all five lessons at 375 and 1280 px, Focus and Fullscreen, signed graph areas after a turnaround, exact and rounded answers, search, prior progress, bookmarks, both question modes, the Classroom Mode deck and worked solutions in View as student. The five lessons also displayed worked steps without JavaScript, and each revision sheet printed to one A4 page.

## Changed files

- [Chapter data](../content/original/9709-m1/kinematics-stage12b-velocity.json) and [converter](../scripts/content/prepare-m1-velocity-stage12b.py).
- [Uniform acceleration explorer](../src/components/uniform-acceleration-explorer.tsx), version-scoped study dispatch, chapter rollout and Classroom Mode registration.
- [Native tests](../tests/m1-velocity-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-velocity-stage12b.spec.ts).
