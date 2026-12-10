# Stage 12B · 9709 Mechanics · General Motion

10 December 2026 · Local QA edition `9709-m1-kinematics@1.2.0`

| Lessons extended | Multiple choice | Short answer | Written | Retained tasks |
|---:|---:|---:|---:|---:|
| 2 | 18 | 22 | 61 | 121 |

The archive and bank match the [Stage 11 import manifest](arena-content-import-manifest.json). All 220 bank items and 60 examples carry the source declaration of original Maths4U authorship. Twelve modules extend the existing variable-acceleration and piecewise-motion lessons. The final module, variable resultant force, is optional and connects syllabus sections 4.2 and 4.4. [Cambridge 9709 syllabus, Paper 4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=32)

The converter keeps a representative task per model and format within each module, checks stems against the previous Kinematics editions, and limits quick practice to the existing 40-question capacity. The lessons include twelve worked examples, twelve formative checks, fifteen automatic prerequisite checks and three manual prerequisite self-checks. The chapter's revision sheet uses a semantic event-and-method table on both lesson routes. Both 30-mark papers, the cumulative playlist and additional variants remain in the source archive.

The source plots keep their mathematical data and labels. The converter expands local SVG references and maps presentation styles into reviewed SVG attributes. The written solution graph is served through the existing versioned, permission-checked file flow. Written parts keep their criterion weights, including M2 marks and conditional follow-through.

General Motion formula fields compare rational expressions and the chapter's affine square and cube root forms symbolically. The checker validates the original expression's domain before cancellation. If its bounded sign check cannot establish that a denominator stays nonzero, the input is rejected. Numeric fields, root sets and interval unions reuse Arena's existing answer checks.

The nine native explorers use analytical primitives and isolate roots only for interactive navigation. They distinguish rest and reversal, signed displacement and distance, velocity and speed, ordinary joins and impact jumps, and signed gap and separation. The piecewise lab includes a check of the velocity needed at the first join. Velocity and acceleration use separate traces at each phase.

## Local import and preservation

The dry run proposed 101 creations and 121 skips with zero changes to prior tasks, lessons or progress. The matching plan applied in the isolated QA database. A repeat plan returned `ALREADY_APPLIED` with 222 skips. All 31 before-and-after digests matched over 9,439 checked rows, including prior task versions, release records, archived tasks, assignments, responses, reviews, bookmarks and learning progress.

```powershell
python -X utf8 scripts/content/prepare-m1-general-motion-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --general-motion
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --general-motion --apply
```

Use the import commands with the QA baseline at 1.1.0. See the [local preview launch instructions](arena-stage-status.md#restart-on-this-checkout).

## Preview

- [General Motion · Calculus of Motion](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_variable#arena9709m1-ch06-module-01)
- [General Motion · Piecewise Motion](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_piecewise#arena9709m1-ch06-module-09)
- [General Motion · A4 revision sheet](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_variable?view=revision)

## Verification

The supplied mathematics QA checked 291 records and 487 parts. The companion checks covered the remaining 18 numeric and five piecewise interval results. The source model passed 36,018 assertions. A comparison of the native and source models passed 166,395 checks, including positions, roots, reversal times, distances, joins, speed and separation. The offline demo passed 1,548 Edge assertions across four widths. KaTeX rendered all 1,257 distinct source expressions.

Webpack, TypeScript, focused ESLint and 59 native tests passed. The local preview responded with HTTP 200 on `/api/health`. The broad pilot study integration test requires its own Maths4U pilot fixture and was excluded from the focused regression run. Exam self-study and permission checks for this chapter use the curriculum QA fixture.

Edge passed 16 browser regression scenarios for Chapters 1–5 and five General Motion scenarios. General Motion checks covered 375px and 1280px layouts, diagram scaling, keyboard controls, motion and phase events, exact formula and interval grading, Classroom Mode and View as student. Both revision routes printed to one A4 page with client JavaScript disabled.

## Changed files

- [Kinematics bank, study modules and protected SVGs](../content/original/9709-m1), [source plots](../public/assets/study/9709/stage12b-general-motion), [source converter](../scripts/content/prepare-m1-general-motion-stage12b.py) and [guarded importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Native explorer](../src/components/general-motion-explorer.tsx), [motion model](../src/lib/general-motion-model.ts), [formula checker](../src/lib/general-motion-answer.ts) and shared lesson, Classroom Mode and answer registration.
- [Native tests](../tests/m1-general-motion-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-general-motion-stage12b.spec.ts).
