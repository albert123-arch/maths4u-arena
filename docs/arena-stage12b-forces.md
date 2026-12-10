# Stage 12B · 9709 Mechanics · Forces

10 December 2026 · Local QA editions `9709-m1-forces-and-equilibrium@1.1.0` and `9709-m1-newtons-laws@1.1.0`

| Arena chapter | Lessons extended | Multiple choice | Short answer | Written | Retained tasks |
|---|---:|---:|---:|---:|---:|
| Forces and Equilibrium | 3 | 10 | 26 | 20 | 55 |
| Newton’s Laws | 3 | 7 | 21 | 14 | 55 |
| Total | 6 | 17 | 47 | 34 | 110 |

The combined Chapters 2–3 archive and both question banks match the [Stage 11 manifest](arena-content-import-manifest.json). All 320 bank questions and 90 worked examples carry the package author’s original-content declaration. The six existing routes now also teach the supplied 18 modules with 18 worked examples and 19 formative checks. The force triangle and Lami’s theorem are marked optional and their tasks stay outside the chapter practice pool. [Cambridge 9709 Paper 4, sections 4.1–4.4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=31)

The converter checks normalised statements against both installed banks and selects one model per module and question format in the bounded practice set. It uses distinct source instances for the first formative check and the corresponding practice problems. The edition retains the original written marking criteria and three question-specific solution diagrams. Automatic numeric checks use Arena’s bounded exact-expression and rounding checker. Written solutions follow the existing paper self-study flow. The existing A4 revision sheets remain linked from Review.

The 11 supplied labs use Arena’s explorer controls and expose the applicable boundaries. The time-dependent labs use manual scrubbing and buttons for key events. The standalone demo’s playback controls were omitted. Classroom Mode uses the first relevant explorer for each lesson. The four timed tests and the mixed Chapters 1–3 review are separate assessment work. Additional authored variants and examples remain in the source archive.

## Import and preservation

The dry runs proposed 56 and 42 new tasks respectively, with 55 skips for each package. Both had zero question updates, retirements, lesson changes and progress resets. The matching tokens applied both editions to the isolated curriculum QA database. Repeat dry runs reported `ALREADY_APPLIED` with 111 and 97 skips. All 31 before-and-after digests matched across 9,728 checked rows, including previous releases, old task content and IDs, lesson records, assignments, answers, bookmarks, archives and progress.

```powershell
python -X utf8 scripts/content/prepare-m1-forces-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --apply
```

Use the import commands with the baseline versions 1.0.2 and 1.0.1. The importer verifies the local QA schema and loopback MariaDB and checks the plan again before writing. It stores the plan and preservation receipts under `.local`. The [preview restart instructions](arena-stage-status.md#restart-on-this-checkout) use the existing standalone launcher.

## Preview

- [Forces and Equilibrium](http://127.0.0.1:3196/courses/maths4u-9709-m1/chapters/forces-and-equilibrium)
- [Newton’s Laws](http://127.0.0.1:3196/courses/maths4u-9709-m1/chapters/newtons-laws)
- [Free-body diagram builder](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_force_models#arena9709m1-ch02-module-02)
- [Lift reaction explorer](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_vertical#arena9709m1-ch02-module-07)
- [Written problem with a solution diagram](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_force_models?exam=arena9709m1-ch02-exam-003#challenge)

## Verification

The supplied math QA checked 439 records, 827 mark allocations and 41 SVGs. It independently recalculated 652 numerical parts and reported 36 outside its automated reference coverage. The supplied models passed 904 numerical checks. Arena’s KaTeX rendered all 1,067 distinct source expressions. Native tests covered both releases, every installed task’s answer or marking rules, formative bearing precision, source asset validation, all lesson modules and explorer boundaries.

Webpack, TypeScript, focused ESLint and 25 native tests passed. The original demo passed 60 checks in Edge using the supplied scenarios. All eight Arena browser scenarios passed across the main run and a focused retest of the solution-image assertion. Checks covered the six lessons and all explorers at 375, 390, 768 and 1280 px, search, focus, fullscreen, both question modes, exact and rounded grading, reload persistence, bookmarks, protected diagrams, Classroom Mode and View as student. Kinematics passed its four regression scenarios. All six Forces lesson examples rendered without JavaScript, the existing revision sheets each printed to one A4 page, and `/api/health` returned HTTP 200.

## Changed files

- [Versioned chapter data and study sections](../content/original/9709-m1), [source converter](../scripts/content/prepare-m1-forces-stage12b.py) and [guarded QA importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Explorer component](../src/components/force-explorer.tsx), [force models](../src/lib/force-lab-model.ts), shared reader, study and Classroom Mode registration.
- [Native tests](../tests/m1-forces-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-forces-stage12b.spec.ts).
