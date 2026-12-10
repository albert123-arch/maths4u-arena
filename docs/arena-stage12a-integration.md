# Stage 12A · 9709 Pure 1 Integration

10 December 2026 · Local QA release `9709-p1-integration@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 5 | 29 | 15 | 5 | 240 |

The edition retains the five lessons, A4 revision sheets and 304 existing SVG placements. The converter selects 49 practice questions from the [pinned Stage 11 package](arena-content-import-manifest.json) and checks their IDs and normalised statements against the existing bank.

| Existing lesson | Source units |
|---|---|
| Power integrals | Indefinite, definite and simple improper integrals |
| Curve equations | Curve reconstruction |
| Areas | Geometric areas and further area problems |
| Volumes | Volumes of revolution |
| Accumulation | Reverse differentiation |

The new practice uses the existing exact-answer checker for equivalent curve equations, signed definite integrals, geometric areas and exact multiples of pi. Written questions preserve their shared statements, subpart marks and marking dependencies. The remaining 151 items stay in the archive, including assessment banks, diagram-based tasks and answers requiring unsupported symbolic forms. The cumulative calculus assessment and full Paper 1 mock are separate resources. [Cambridge 9709 syllabus §1.8](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=22)

CourseReader and QuestionViewer use the existing URLs. In the Areas lesson and Classroom Mode, the signed area explorer uses the supplied line and slider range. Its graph shades the two sides of the x-axis separately and reports each contribution, the net integral and total area.

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.1 with 240 skips. The dry run for 1.1.0 proposed 49 additions and 240 skips, with zero updates, retirements, progress deletions or lesson changes.

The isolated import used the matching plan token. The repeat dry run returned `ALREADY_APPLIED` with 289 skips. All 32 before-and-after digests matched across 7,225 rows in the preservation checks, covering task IDs and versions, lessons, assignments, answers, bookmarks, archives and progress. A synthetic student's correct answer recorded before the import was visible on 1.1.0. The preview's missing 282 original SVG files were restored from bytes that matched the recorded size and SHA-256.

Run `python -X utf8 scripts/content/prepare-p1-integration-stage12a.py` to verify both source hashes and reproduce the selected JSON. The [admin package page](http://127.0.0.1:3196/admin/content-packages/9709-p1-integration#validate-content) uses a synthetic administrator on the isolated local preview. Scripts and receipts are under `.local/stage12a-integration-*`. See the [local restart instructions](arena-stage-status.md#restart-on-this-checkout).

## Local preview

- [Integration chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/integration)
- [Signed area explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_integration_areas#signed-versus-area)
- [Reversed integral limits](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_integration_power_integrals?item=9709-p1-int-short-023#practice)
- [Written tangent and area problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_integration_areas?exam=9709-p1-int-exam-023#challenge)

## Verification

The supplied package QA passed 2,746 assertions, and its interactive engine passed 364 assertions. The supplied browser scenario passed 256 checks through Node Playwright because Python Playwright was unavailable. The standalone Webpack build, TypeScript, focused ESLint and all 45 focused native tests passed.

All seven chapter Playwright tests passed. Additional browser checks at 375 and 1280 px covered all five lesson URLs, written questions, the sign change at the x-axis, slider endpoints, exact answers, retained progress, bookmarks, both question modes, the Classroom Mode deck and worked solutions in View as student. Worked steps remained visible with JavaScript disabled. The five revision sheets each printed to one A4 page, and the local health endpoint returned HTTP 200.

## Changed files

- [Chapter data](../content/original/9709-p1/integration-stage12a.json) and [converter](../scripts/content/prepare-p1-integration-stage12a.py).
- [Signed area explorer](../src/components/signed-area-explorer.tsx), chapter rollout, study dispatch and Classroom Mode registration.
- [Current edition tests](../tests/p1-integration-stage12a.test.ts), [historical package tests](../tests/p1-integration-package.test.ts), [browser tests](../tests/ux-browser/p1-integration.spec.ts) and previous Stage 12A rollout assertions.
