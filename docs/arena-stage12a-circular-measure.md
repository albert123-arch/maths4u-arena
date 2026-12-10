# Stage 12A · 9709 Pure 1 Circular Measure

10 December 2026 · Local QA release `9709-p1-circular-measure@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 5 | 22 | 14 | 5 | 240 |

The edition keeps the five lesson IDs, existing notes, A4 sheets, questions, marking, and 200 diagram placements. The 41 additions retain their IDs, suggested lesson mappings and marks from the [pinned Stage 11 archive](arena-content-import-manifest.json). The converter checks selected IDs and normalised stems against the installed bank. The 99 other items, including assessments, graph tasks, proofs and overlapping practice, remain in the source archive. Exact short answers accept equivalent forms involving fractions, surds and π. The question requesting a three-significant-figure angle checks the rounded value. Each new written problem keeps its subpart marks and criterion dependencies.

CourseReader and QuestionViewer use the existing chapter and lesson URLs. The segments lesson and its Classroom Mode deck load the arc–chord explorer, adapted from one of nine source labs. Its five diagram views use the same circle to compare arc and chord lengths, sector area and both segment areas. It retains the source radius and angle ranges, with the last angle slider position representing π. The selected material covers skills from §1.4 of the [Cambridge 9709 syllabus](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=20).

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.0 with 240 skips. The 1.1.0 plan proposed 41 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The isolated loopback import used the matching plan token. A repeat dry run returned `ALREADY_APPLIED` with 281 skips.

All 32 before-and-after fingerprints matched across 6,907 existing rows, including old task IDs and versions, lesson and import mappings, assets, work assignments, bookmarks, archive records and progress. A synthetic student's correct answer recorded on 1.0.0 remained visible after the import. The isolated file store was missing 152 distinct existing SVGs. Their original bytes were restored locally after matching the recorded size and SHA-256.

1. Run `python -X utf8 scripts/content/prepare-p1-circular-measure-stage12a.py` from the repository root. It validates the archive and bank hashes and reproduces the selected JSON.
2. Use the verified isolated QA fixture in `.local/arena-curriculum-release-20261204/qa.env` at MariaDB loopback port 33317. A synthetic administrator can run the [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-circular-measure#validate-content). On a 1.0.0 fixture expect 41 creates and 240 skips.
3. The guarded scripts and receipts are under `.local/stage12a-circular-measure-*`. Use the [local preview restart instructions](arena-stage-status.md#restart-on-this-checkout) for the same fixture.

## Local preview

- [Circular Measure chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/circular-measure)
- [Arc–chord explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_circular_measure_segments#segments-minor-segment-area)
- [Exact arc length practice](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_circular_measure_arc_length?item=9709-p1-cm-short-005#practice)
- [Written tangent-gap problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_circular_measure_composite_sectors?exam=9709-p1-cm-exam-013#challenge)

## Verification

The supplied mathematics QA passed 779 checks, including independent scalar checks for 124 parts. The source model engine passed 406 invariant checks. The standalone Webpack build, TypeScript, focused ESLint and all 31 focused native tests passed.

All six chapter Playwright tests passed. Separate browser checks at 1280 and 375 px covered the five lessons, model views and endpoint values, contents drawer, focus, and native fullscreen. They also covered the old saved result, new multiple choice, exact and rounded grading, bookmarks, both question modes, Classroom Mode and worked solutions in View as student. All five lessons rendered worked steps with JavaScript disabled. Each revision sheet printed to a single A4 page, and local health returned HTTP 200.

## Changed files

- [Chapter data](../content/original/9709-p1/circular-measure-stage12a.json) and the [reproducible converter](../scripts/content/prepare-p1-circular-measure-stage12a.py).
- [Arc–chord explorer](../src/components/arc-chord-explorer.tsx), chapter rollout, versioned study dispatch and the shared Classroom Mode explorer registration.
- [Current edition tests](../tests/p1-circular-measure-stage12a.test.ts), [legacy package tests](../tests/p1-circular-measure-package.test.ts), [browser tests](../tests/ux-browser/p1-circular-measure.spec.ts) and earlier Stage 12A scope assertions.
