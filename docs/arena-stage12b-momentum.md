# Stage 12B · 9709 Mechanics · Momentum

10 December 2026 · Local QA edition `9709-m1-momentum@1.1.0`

| Arena lesson | Multiple choice | Short answer | Written | Retained tasks |
|---|---:|---:|---:|---:|
| Signed linear momentum | 8 | 6 | 5 | 11 |
| Direct collisions and missing velocities | 8 | 6 | 7 | 11 |
| Coalescence and common velocity | 4 | 3 | 5 | 11 |
| Approach, separation and compatible collision data | 8 | 5 | 7 | 11 |
| Successive impacts on one line | 8 | 6 | 8 | 11 |
| Total | 36 | 26 | 32 | 55 |

The split Chapter 7 archive and bank match the [Stage 11 import manifest](arena-content-import-manifest.json). The 180 questions and 44 examples all declare original Maths4U authorship. The edition extends the five existing lessons with nine modules and worked examples, nine formative checks and twelve prerequisite checks. The optional elastic case and velocity-interval derivation sit in expandable applications. The two optional bank tasks, both 30-mark papers and unused variants remain in the archive. [Cambridge syllabus, §4.3](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=32)

The converter compares normalised stems with existing Momentum tasks and includes one representative per module and written or short-answer model. A separate check found zero exact stem matches with 738 existing Mechanics stems. Momentum uses the shared CourseReader and QuestionViewer. It keeps ordered A and B speeds in separate fields, checks signed values and equivalent SI momentum units, and keeps the part marks and worked rubrics for written answers. Twelve solution-only SVGs use the existing protected file flow.

The six native explorers cover signed momentum, floor rebound, direct collision, coalescence and internal release, physical compatibility and successive contact. The successive model charts exact phase segments, checks approaching and separating velocities, and stops at simultaneous contact or an unspecified outcome. At maximum kinetic-energy loss the native calculation yields equal outgoing velocities exactly. The source reference can exhibit a floating-point residual at that boundary. Permanent attachment still requires an explicit condition.

## Import and preservation

The dry run from 1.0.1 proposed 94 creations and 55 skips, with zero updates, retirements, lesson edits or progress resets. The matching plan applied in the isolated QA database. A repeat plan returned `ALREADY_APPLIED` with 149 skips. All 31 before-and-after digests matched across 8,742 checked rows, including task versions, previous releases, assignments, responses, reviews, bookmarks, archives and progress.

```powershell
python -X utf8 scripts/content/prepare-m1-momentum-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --momentum
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --momentum --apply
```

## Preview

- [Momentum chapter](http://127.0.0.1:3196/courses/maths4u-9709-m1/chapters/momentum)
- [Signed momentum and rebound](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_mom_signed#arena9709m1-ch07-module-02)
- [Successive collisions](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_mom_successive#arena9709m1-ch07-module-07)
- [A4 revision sheet](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_mom_direct?view=revision)

## Verification

Source validation checked 180 bank records, 44 worked examples, nine modules, 39 SVGs and both test mark totals. The supplied mathematics checks covered 234 unique records, 404 parts, 334 numerical fields, 122 collision invariants, four interval endpoints and one symbolic identity. The supplied engine passed 95,201 assertions. The six Momentum labs passed 1,480 offline Edge assertions at four widths, and KaTeX rendered all 867 distinct source expressions. Native and source model comparisons passed 169,660 checks, with the maximum-loss boundary checked separately against exact equality and momentum conservation.

Webpack, TypeScript, focused ESLint and 64 native tests passed. Edge passed 21 regression scenarios on the preceding Mechanics chapters and five Momentum scenarios on the final build. The latter checked the 375px and 1280px layouts, SVG scaling, exact contact times, separate A and B answers, Classroom Mode and protected solution access in View as student. All five revision routes printed to one A4 page with JavaScript disabled. The course and chapter links returned HTTP 200 in the local preview.

## Changed files

- [Versioned bank, study modules and protected plots](../content/original/9709-m1), [worked diagrams](../public/assets/study/9709/stage12b-momentum), [source converter](../scripts/content/prepare-m1-momentum-stage12b.py) and [local importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Momentum explorer](../src/components/m1-momentum-explorer.tsx), [collision model](../src/lib/m1-momentum-model.ts) and shared lesson, Classroom Mode, SVG and answer registration.
- [Native tests](../tests/m1-momentum-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-momentum-stage12b.spec.ts).
