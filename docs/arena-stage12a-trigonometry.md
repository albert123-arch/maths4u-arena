# Stage 12A · 9709 Pure 1 Trigonometry

10 December 2026 · Local QA release `9709-p1-trigonometry@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 5 | 33 | 15 | 5 | 240 |

The edition keeps the five lesson IDs, existing notes, A4 sheets, marking, and 224 diagram placements. The 53 additions retain their IDs from the [pinned Stage 11 archive](arena-content-import-manifest.json). The converter checks selected IDs and normalised statements against the installed bank. The other 147 items remain in the source archive, including assessments, graph tasks, proofs, and items with overlapping skills or answer types requiring manual review. The identity practice item asks for the same expression using `u = cos x`, which allows Arena's existing polynomial checker to verify equivalent forms. Written subpart marks and dependencies are retained.

The chapter uses CourseReader and QuestionViewer on the existing URLs. The unit-circle explorer adapts one of the source labs for the Ratios lesson and Classroom Mode. Its angle range is −720° to 720° in steps of 15°. It links the signed projections to sine and cosine plots and gives exact trigonometric values, including undefined tangent on the vertical axis. The selected material covers exact values, graphs and principal values, identities, and complete solution sets in specified intervals. [Cambridge 9709 syllabus §1.5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=21)

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.1 with 240 skips. The 1.1.0 dry run proposed 53 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The isolated loopback import used the matching plan token. The repeat dry run returned `ALREADY_APPLIED` with 293 skips.

All 32 before-and-after fingerprints matched across 7,016 existing rows, including IDs, immutable versions, lesson and import mappings, assets, assignments, bookmarks, archive records and progress. A synthetic student's correct answer recorded on 1.0.1 remained visible on 1.1.0. The isolated file store was missing 223 existing SVG files. Their original bytes were restored locally after matching the recorded size and SHA-256.

Run `python -X utf8 scripts/content/prepare-p1-trigonometry-stage12a.py` from the repository root to verify the archive and bank hashes and reproduce the selected JSON. The [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-trigonometry#validate-content) uses a synthetic administrator on the isolated fixture. On 1.0.1 it should propose 53 creates and 240 skips. The guarded local scripts and receipts are under `.local/stage12a-trig-*`. See [local preview restart instructions](arena-stage-status.md#restart-on-this-checkout).

## Local preview

- [Trigonometry chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/trigonometry)
- [Unit-circle explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_trigonometry_ratios#ratios-unit-circle)
- [Exact solutions with both interval endpoints](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_trigonometry_quadratic_equations?item=9709-p1-trig-short-029#practice)
- [Written problem on avoiding lost roots](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_trigonometry_quadratic_equations?exam=9709-p1-trig-exam-024#challenge)

## Verification

The source QA passed 1,220 checks across 200 items, with independent calculations for 87 parts and 46 solution-set completeness checks. The source interactive engine passed 512 assertions. The standalone Webpack build, TypeScript, focused ESLint and all 35 focused native tests passed.

All five chapter Playwright cases passed across the initial run and focused rerun. The browser checks covered all lessons at 375 and 1280 px, the unit-circle model and its limits, output units, diagram access, exact answer equivalence, endpoint inclusion, existing progress, bookmarks, both question modes, Classroom Mode and worked solutions in View as student. Worked steps remained readable without JavaScript. Each of the five revision sheets printed to one A4 page. Local health returned HTTP 200.

## Changed files

- [Chapter data](../content/original/9709-p1/trigonometry-stage12a.json) and the [reproducible converter](../scripts/content/prepare-p1-trigonometry-stage12a.py).
- [Unit-circle explorer](../src/components/unit-circle-explorer.tsx), chapter rollout, study dispatch and Classroom Mode explorer registration.
- [Current edition tests](../tests/p1-trigonometry-stage12a.test.ts), [legacy package tests](../tests/p1-trigonometry-package.test.ts), [browser tests](../tests/ux-browser/p1-trigonometry.spec.ts) and the earlier Stage 12A scope assertions.
