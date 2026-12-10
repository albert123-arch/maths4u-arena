# Stage 12A · 9709 Pure 1 Coordinate Geometry

10 December 2026 · Local QA release `9709-p1-coordinate-geometry@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 5 | 28 | 13 | 5 | 240 |

The edition preserves the five existing lesson identities, notes, diagrams, A4 sheets and written workflows. The 46 reviewed additions keep their IDs from the [pinned Stage 11 archive](arena-content-import-manifest.json). The converter checks selected IDs and normalised question statements for overlap with the installed bank. The 126 unselected questions stay in the archive, including cumulative assessments, other test banks, graph tasks, proofs and overlapping practice. Short-answer grading recognises equivalent equations, requires both coordinate pairs or all interval bounds where asked, and checks the explicitly rounded distance against the requested three-significant-figure answer. The five written problems retain the supplied marks and criterion dependencies.

The chapter uses the shared CourseReader and QuestionViewer. The line–circle explorer adapts one of the nine source labs for the lesson and Classroom Mode. It retains the source control ranges and lets the learner compare distance, chord length and the discriminant for secants, tangents, vertical lines and lines with no intersection. The selected scope maps to §1.3 of the [Cambridge 9709 syllabus](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=20).

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.0 with 240 skips. The 1.1.0 dry run proposed 46 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The guarded apply matched that plan token on the isolated loopback database. A repeat dry run returned `ALREADY_APPLIED` with 286 skips.

All 32 fingerprints matched across 6,675 existing rows, including IDs, immutable task versions, assets, lesson and import mappings, work, bookmarks, archive records and progress. A synthetic student's correct answer from 1.0.0 remained available after the import. The QA file store was missing 99 existing SVGs. The original files were restored locally after matching size and SHA-256 against existing file records.

1. Run `python -X utf8 scripts/content/prepare-p1-coordinate-stage12a.py` from the repository root. It checks the archive and bank SHA-256 against the manifest and reproduces the selected JSON.
2. Use the isolated QA fixture in `.local/arena-curriculum-release-20261204/qa.env` on MariaDB loopback port 33317. An authenticated synthetic administrator can use the [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-coordinate-geometry#validate-content). On an unmodified 1.0.0 fixture the expected result is 46 creates and 240 skips.
3. The guarded local scripts and redacted receipts are under `.local/stage12a-coordinate-*`. The [preview restart instructions](arena-stage-status.md#restart-on-this-checkout) reuse the isolated fixture.

## Verified local routes

- [Coordinate Geometry chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/coordinate-geometry)
- [Line–circle explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_coordinate_geometry_line_circle#classify-lines-with-a-discriminant)
- [Both intersection points](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_coordinate_geometry_line_circle?item=9709-p1-cg-short-026#practice)
- [New written problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_coordinate_geometry_line_circle?exam=9709-p1-cg-exam-020#challenge)

## Verification

The source QA passed 676 assertions, including independent calculations for 126 question parts. The Webpack standalone build, TypeScript, focused ESLint and 30 native tests passed. All eight chapter Playwright cases passed across the initial run and focused reruns. Chromium at 1280 and 375 px verified all five lessons, the contents drawer, focus, native fullscreen, the model's boundary values, legacy figures and both question modes.

Browser checks also covered rounding, equivalent equations, complete pairs, strict intervals, older answers, bookmarks, written solution access including View as student and the Classroom Mode deck. The five existing revision sheets each printed to one A4 page. Local health returned HTTP 200.

## Changed files

- Chapter data and conversion in [coordinate-geometry-stage12a.json](../content/original/9709-p1/coordinate-geometry-stage12a.json) and [prepare-p1-coordinate-stage12a.py](../scripts/content/prepare-p1-coordinate-stage12a.py).
- Scope and dispatch in [learning-rollout.ts](../src/lib/learning-rollout.ts), [authored-study.ts](../src/lib/authored-study.ts), the package registry, and shared study and Classroom Mode components. The model is in [line-circle-explorer.tsx](../src/components/line-circle-explorer.tsx).
- Chapter, historical package and reader regression checks in [p1-coordinate-stage12a.test.ts](../tests/p1-coordinate-stage12a.test.ts), [p1-coordinate-geometry-package.test.ts](../tests/p1-coordinate-geometry-package.test.ts), and [p1-coordinate-geometry.spec.ts](../tests/ux-browser/p1-coordinate-geometry.spec.ts).
