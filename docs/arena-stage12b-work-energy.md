# Stage 12B · 9709 Mechanics · Work and Energy

10 December 2026 · Local QA edition `9709-m1-energy-work-power@1.1.0`

| Arena lesson | Multiple choice | Short answer | Written | Retained tasks |
|---|---:|---:|---:|---:|
| Work done by a force | 13 | 9 | 9 | 11 |
| Kinetic and potential energy | 13 | 8 | 10 | 11 |
| Energy principle | 6 | 7 | 9 | 11 |
| Energy in stages | 0 | 0 | 0 | 11 |
| Power | 0 | 0 | 0 | 11 |
| Total | 32 | 24 | 28 | 55 |

The split Chapter 8 archive and bank match the [Stage 11 import manifest](arena-content-import-manifest.json). All 140 bank items and 36 worked examples carry the source declaration of original Maths4U authorship. The edition extends three existing Arena lessons with seven modules and worked examples, seven formative checks and twelve prerequisite checks. Shared CourseReader and QuestionViewer are enabled on those three routes. The existing Energy in Stages and Power routes retain their previous teaching, practice and presentation. The two 30-mark papers and unused variants remain in the source archive. [Cambridge syllabus, §4.5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=33)

The converter keeps representative short and written tasks per module and model, preferring illustrated written variants. A separate check found zero matching normalised stems among 832 previous Mechanics stems. Angle fields use the source's nearest-tenth convention, and signed work, radical speeds and permitted rounding use Arena's existing checks. The twelve written solution SVGs use the existing permission-checked file flow.

The four new explorers cover force projection, smooth-slope energy, equal vertical drops along different paths, and driving work and resistance on a track. The collision-energy module reuses the Momentum lab. The balance stops at the first reachable rest point, distinguishes rest at the target and accounts for work and height change only over actual travel. At the boundary, the energy balance evaluates work over the full displacement directly so rounding cannot turn rest into a spurious small speed. Moving the datum shifts GPE by a constant while the trajectory and kinetic energy stay the same.

## Local import and preservation

The dry run from 1.0.1 proposed 84 creations and 55 skips, with zero updates, retirements, lesson edits or progress resets. The matching plan applied on the isolated QA database. A repeat plan returned `ALREADY_APPLIED` with 139 skips. All 31 before-and-after digests matched across 8,751 checked rows, covering prior task versions, release records, assignments, responses, reviews, archive records, bookmarks and progress.

```powershell
python -X utf8 scripts/content/prepare-m1-work-energy-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --work-energy
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --work-energy --apply
```

## Preview

- [Energy, work and power chapter](http://127.0.0.1:3196/courses/maths4u-9709-m1/chapters/energy-work-power)
- [Work at an angle](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_work_done#arena9709m1-ch08-module-02)
- [Work, friction and changes in energy](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_energy_principle#arena9709m1-ch08-module-06)
- [A4 revision sheet](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_energy_principle?view=revision)

## Verification

Source validation checked 140 bank records, 36 worked examples, seven modules, 33 SVGs and both 30-mark papers. The supplied mathematics suite checked 187 unique records, 306 parts and 252 numerical fields. The supplied engine passed 95,201 assertions, and 98,148 native-model comparisons passed against its results and the energy identities. The five relevant offline labs passed 1,068 Edge assertions at four widths. KaTeX rendered all 635 distinct source expressions.

Webpack, TypeScript, focused ESLint and 76 native tests passed. Edge passed nine regression scenarios for Momentum and Connected Particles and five Work and Energy scenarios on the final build. The latter covered 375px and 1280px layouts, SVG scaling, rest exactly at the target, signed work, angle and radical grading, Classroom Mode, and solution access in View as student. Each updated revision route printed to one A4 page with JavaScript disabled. The course, chapter and health checks returned HTTP 200 in the local preview.

## Changed files

- [Versioned bank, study modules and protected plots](../content/original/9709-m1), [worked diagrams](../public/assets/study/9709/stage12b-work-energy), [converter](../scripts/content/prepare-m1-work-energy-stage12b.py) and [guarded importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Work and energy explorers](../src/components/m1-work-energy-explorer.tsx), [energy model](../src/lib/m1-work-energy-model.ts) and shared lesson, timeline, SVG and question registration.
- [Native tests](../tests/m1-work-energy-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-work-energy-stage12b.spec.ts).
