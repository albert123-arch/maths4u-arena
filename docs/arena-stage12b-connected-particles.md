# Stage 12B · 9709 Mechanics · Connected Particles

10 December 2026 · Local QA editions `9709-m1-forces-and-equilibrium@1.3.0` and `9709-m1-newtons-laws@1.3.0`

| Arena chapter | Lessons extended | Multiple choice | Short answer | Written | Retained tasks |
|---|---:|---:|---:|---:|---:|
| Forces and Equilibrium | 1 | 2 | 1 | 0 | 172 |
| Newton’s Laws | 3 | 20 | 33 | 42 | 136 |
| Total | 4 | 22 | 34 | 42 | 308 |

The archive and question bank match the [Stage 11 import manifest](arena-content-import-manifest.json). The 220 source bank items and 60 examples carry the author’s original-content declaration. The twelve modules extend Force diagrams and Newton’s third law, Connected particles in a straight line, Pulley models and changes of constraint, and Vertical motion and lift forces. The movable-pulley module is available as optional study. [Cambridge 9709 syllabus, Paper 4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=33)

The converter selects one source instance per module, model and numeric or written format. It compares normalised stems with the installed banks, caps core practice at two conceptual questions and four short-answer questions per module, and gives illustrated written problems priority among model variants. The edition includes twelve worked examples, twelve formative checks, and all 18 diagnostic checks, including three with multiple answer fields. The existing numeric checker handles exact expressions and permitted rounding. Written problems retain their part marks, rubrics and solutions. Six diagrams accompany the question statements, and one protected free-body diagram opens with its worked solution.

The nine explorers use the existing controls, diagram tools and friction calculation. The time-controlled labs have separate particle graphs and use the computed event time for boundary jumps. They distinguish compression from slack, show static tension intervals and independent string tensions, and stop at an unsupported re-tension event. Classroom Mode adds a connected-particle explorer while retaining the earlier model where the deck already used one.

The two timed papers, the suggested mixed Chapters 1–5 playlist and additional variants and examples remain in the source archive. The installed written practice uses the existing paper self-study flow.

## Import and preservation

Dry runs from 1.2.0 proposed three and 95 new tasks with 172 and 136 skips, respectively. Both plans had zero updates, retirements, lesson changes and progress resets. The matching plans applied both editions in the isolated QA database. Repeat dry runs returned `ALREADY_APPLIED` with 175 and 231 skips. All 31 before-and-after digests matched across 11,396 checked rows. They covered previous releases, tasks and their versions, lesson records, assignments, answers, bookmarks, archives and progress. The importer records the plan and preservation checks under `.local`.

```powershell
python -X utf8 scripts/content/prepare-m1-connected-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --connected
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --connected --apply
```

Use the import commands with both baseline packages at 1.2.0. The [preview launcher instructions](arena-stage-status.md#restart-on-this-checkout) use the existing local fixture and standalone server.

## Preview

- [Modelling connections](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_connections#arena9709m1-ch05-module-02)
- [Two hanging particles](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_pulleys#arena9709m1-ch05-module-06)
- [Changes of constraint](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_pulleys#arena9709m1-ch05-module-10)
- [Lift and stacked loads](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_dyn_vertical#arena9709m1-ch05-module-11)

## Verification

Source mathematics QA checked 290 records, 492 numerical answers, 16 exact interval endpoints, 588 intermediate or feasibility checks, 1,141 mark units and 85 manual rubric parts. The supplied model suite passed 93,137 assertions. The original demo passed 1,524 assertions in offline Edge across nine labs and four widths. KaTeX rendered all 1,157 distinct source expressions. During integration, the converter was corrected to preserve display-math delimiters in the supplied notes. The previous Forces and Friction converters still reproduce their original edition files.

The implemented models passed 36,292 comparisons against the pinned analytical source. The comparison exposed a rounding error at the floor impact after a string cut. The model now compares the clock with the absolute event time, and a regression test verifies that the hanging mass is at rest at the floor. All four lessons displayed worked steps without JavaScript and each revision sheet printed to one A4 page.

Webpack, TypeScript, focused ESLint and the 35 native scenarios passed. The browser suite covered 16 scenarios across Connected Particles, Friction, Forces and Kinematics. The final build passed all four Connected Particles scenarios at the relevant widths, including exact and rounded answers, progress and bookmarks, statement and protected solution diagrams, diagram scaling, motion controls, focus and fullscreen, Classroom Mode and View as student. The restarted local preview returned HTTP 200 on `/api/health`.

## Changed files

- [Versioned banks, study modules and diagrams](../content/original/9709-m1), [source converter](../scripts/content/prepare-m1-connected-stage12b.py) and [guarded importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Connected-particle explorer](../src/components/connected-explorer.tsx), [analytical models](../src/lib/connected-lab-model.ts), [shared motion controls](../src/components/mechanics-motion-controls.tsx), and shared lesson and Classroom Mode registration.
- [Native tests](../tests/m1-connected-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-connected-stage12b.spec.ts).
