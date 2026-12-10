# Stage 12B · 9709 Mechanics · Friction

10 December 2026 · Local QA editions `9709-m1-forces-and-equilibrium@1.2.0` and `9709-m1-newtons-laws@1.2.0`

| Arena chapter | Lessons extended | Multiple choice | Short answer | Written | Retained tasks |
|---|---:|---:|---:|---:|---:|
| Forces and Equilibrium | 2 | 18 | 20 | 23 | 111 |
| Newton’s Laws | 1 | 9 | 13 | 17 | 97 |
| Total | 3 | 27 | 33 | 40 | 208 |

The pinned Friction archive and question bank match the [Stage 11 manifest](arena-content-import-manifest.json). The 180 bank questions and 50 worked examples carry the package author’s original-content declaration. The three existing lessons now include ten Friction modules, ten worked examples, ten formative checks and 12 prerequisite checks. Angle of friction and optimisation have a separate optional section. [Cambridge 9709 syllabus, Paper 4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=31)

The converter compares normalised statements with the installed banks in both chapters. It selects one numeric or written instance per module, model and question format, with up to three distinct conceptual questions per core module. Proofs and longer exercises use authored criteria and paper self-study. The wire practice uses an interval union where the equilibrium set has two components. The answer checker accepts exact and correctly rounded endpoints, enforces open and closed boundaries, and rejects answers that fill the gap between the components.

The eight labs cover static friction, ramp thresholds, total contact force, push and pull, equilibrium ranges, uphill motion and return, rough wire contact, and multi-stage sliding. Students can play, pause and scrub time, jump to a boundary, and compare displacement, velocity and acceleration graphs. The contact lab includes a force-diagram check. Classroom Mode uses a Friction explorer in each of the three lessons. The existing A4 revision sheets remain linked from Review.

This batch uses the existing lesson and paper practice workflows. The two 30-mark timed papers and the additional source examples and practice variants remain in the source archive.

## Import and preservation

Starting from both Forces releases at 1.1.0, the dry runs added 61 and 39 tasks, with 111 and 97 skips, respectively. Both had zero updates, retirements, lesson changes and progress resets. The matching plans applied both releases to the isolated curriculum QA database. Repeat dry runs returned `ALREADY_APPLIED` with 172 and 136 skips. All 31 before-and-after digests matched across 10,543 checked rows, including previous releases, task IDs and versions, earlier assets, lesson records, assignments, answers, bookmarks, archives and progress.

```powershell
python -X utf8 scripts/content/prepare-m1-friction-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --friction
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --friction --apply
```

Use the import commands with both baseline packages at 1.1.0. The importer verifies the QA schema and loopback MariaDB. The plan and preservation receipts are under `.local`. The [preview restart instructions](arena-stage-status.md#restart-on-this-checkout) use the existing standalone launcher.

## Preview

- [Introducing friction](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_rough_equilibrium#arena9709m1-ch04-module-01)
- [Equilibrium ranges](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_equilibrium_ranges#arena9709m1-ch04-module-05)
- [Reversal and multi-stage motion](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_incline#arena9709m1-ch04-module-08)
- [Rough-wire interval union](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_forces_rough_equilibrium?item=arena9709m1-ch04-short-033#practice)

## Verification

Source QA checked 244 records, 431 parts, 285 numerical answers, 35 interval components, 76 manual rubric parts and 28 SVGs. The supplied model tests passed 9,828 checks. All 779 source expressions rendered in Arena’s KaTeX. The original demo passed 50 Edge checks using the supplied scenarios at four viewport widths.

Webpack, TypeScript, focused ESLint and 30 native tests passed. The 12 browser scenarios covered Friction and the Forces and Kinematics regressions. The Friction scenarios checked all eight models at 375, 390, 768 and 1280 px, focus and fullscreen, interval grading, progress and bookmark persistence, both question modes, solution figures, Classroom Mode and View as student. All three lessons rendered worked steps without JavaScript and each revision sheet printed on one A4 page. The local health endpoint returned HTTP 200.

The browser retest confirmed the exact turning-point jump on a 1° incline with coefficient 0.01. It also measured the diagram artwork at 25%, 100% and 300% on mobile and confirmed that enlargement keeps horizontal scrolling inside the diagram.

## Changed files

- [Versioned banks, study modules and private solution figures](../content/original/9709-m1), [source converter](../scripts/content/prepare-m1-friction-stage12b.py) and [guarded importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Friction explorer](../src/components/friction-explorer.tsx), [analytic models](../src/lib/friction-lab-model.ts), shared diagram components, interval grading and Classroom Mode registration.
- [Native tests](../tests/m1-friction-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-friction-stage12b.spec.ts).
