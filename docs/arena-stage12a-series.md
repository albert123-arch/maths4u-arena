# Stage 12A · 9709 Pure 1 Series

10 December 2026 · Local QA release `9709-p1-series@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|
| 5 | 16 | 14 | 5 | 240 |

The edition preserves the five lesson IDs, existing notes, A4 sheets, marking, task histories and 216 diagram placements. The [pinned Stage 11 master bank](arena-content-import-manifest.json) contains 94 Series items and 86 Binomial Expansion items. The converter reads the master once, selects 35 Series items with their source IDs, and checks IDs and normalised question statements against the installed bank. The other 59 Series items, including assessment variants, proofs and visual tasks, remain in the archive. Binomial Expansion retains version 1.0.0.

The selected tasks cover arithmetic and geometric progressions, relationships between terms and partial sums, strict convergence bounds, and modelling. Short-answer fields distinguish both ratios from a single sign, and fractions from truncated decimals. Written problems retain subpart marks and dependencies. [Cambridge 9709 syllabus §1.6](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=21)

The existing URLs now use CourseReader and QuestionViewer. The Geometric progressions lesson and its Classroom Mode deck load the Series convergence explorer from the source package. The unit-square view shows exactly how much of the area a finite sum fills. The signed view shows discrete partial sums, alternating convergence, the zero series, and the boundary cases `r = ±1`.

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.0 with 240 skips. The 1.1.0 dry run proposed 35 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The isolated loopback import used the matching plan token. A repeat dry run returned `ALREADY_APPLIED` with 275 skips.

All 32 before-and-after fingerprints matched across 7,024 existing rows, including IDs, immutable versions, lesson and import mappings, assets, assignments, answers, bookmarks, archive records and progress. A synthetic student's correct answer recorded on 1.0.0 stayed visible after the import. The isolated file store was missing 207 existing SVG files. The original bytes were restored locally after matching their recorded size and SHA-256.

Run `python -X utf8 scripts/content/prepare-p1-series-stage12a.py` to verify the archive and bank hashes and reproduce the selected JSON. The [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-series#validate-content) uses a synthetic administrator on the isolated fixture. On 1.0.0 it should propose 35 creates and 240 skips. Scripts and redacted receipts are under `.local/stage12a-series-*`. See the [local restart instructions](arena-stage-status.md#restart-on-this-checkout).

## Local preview

- [Series chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/series)
- [Convergence explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_series_geometric#geometric-progressions-convergence)
- [Strict convergence bounds in Practice](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_series_trig_geometric?item=9709-p1-series-short-014#practice)
- [Written convergence problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_series_trig_geometric?exam=9709-p1-series-exam-010#challenge)

## Verification

The supplied master-bank QA passed 1,691 checks, including 70 independently checked parts. The source interactive engine passed 1,898 checks. The standalone Webpack build, TypeScript, focused ESLint and all 41 focused native tests passed, including the existing Binomial Expansion package tests.

All five chapter Playwright tests passed. Additional browser checks at 375 and 1280 px covered the five lessons, fractional fill, signed remainders, the boundary ratios and zero series, exact grading, old progress, bookmarks, both question modes, Classroom Mode and worked solutions in View as student. Binomial Expansion kept its prior layout. Worked steps rendered with JavaScript disabled, all five revision sheets printed to one A4 page each, and local health returned HTTP 200.

## Changed files

- [Chapter data](../content/original/9709-p1/series-stage12a.json) and the [reproducible converter](../scripts/content/prepare-p1-series-stage12a.py).
- [Convergence explorer](../src/components/series-convergence-explorer.tsx), chapter rollout, study dispatch and Classroom Mode explorer registration.
- [Current edition tests](../tests/p1-series-stage12a.test.ts), [historical package tests](../tests/p1-series-package.test.ts), [browser tests](../tests/ux-browser/p1-series.spec.ts) and earlier Stage 12A scope assertions.
