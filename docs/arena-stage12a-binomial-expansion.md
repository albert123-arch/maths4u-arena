# Stage 12A · 9709 Pure 1 Binomial Expansion

10 December 2026 · Local QA release `9709-p1-binomial-expansion@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 5 | 16 | 15 | 5 | 240 |

The edition preserves the five lesson IDs, existing notes and A4 sheets, marking, histories and 200 SVG placements. The [pinned Stage 11 master bank](arena-content-import-manifest.json) contains 86 Binomial Expansion items and 94 Series items. The converter selects 36 Binomial Expansion questions with their source IDs and checks both IDs and normalised stems against the installed bank. The other 50 items remain in the archive, including assessment variants, proofs and visual tasks. Series retains its published 1.1.0 edition.

The additions cover finite expansions, general terms, coefficient products, parameter choices, and truncation at a specified degree. Short-answer grading checks negative coefficients, the required multiplied-out form, both signs of a parameter and the requested finite estimate. The written problems retain subpart marks and follow-through guidance. [Cambridge 9709 syllabus §1.6](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=21)

CourseReader and QuestionViewer use the existing chapter and lesson URLs. The Expansions lesson and its Classroom Mode deck use the adapted Pascal’s triangle explorer. Students choose the number of brackets and selections of the second term, then predict or reveal the highlighted coefficient. The explorer retains the source range of one to eight brackets and relates the result to its term and the preceding row.

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.0 with 240 skips. The 1.1.0 dry run proposed 36 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The isolated loopback import used the matching plan token. A repeat dry run returned `ALREADY_APPLIED` with 276 skips.

All 32 before-and-after fingerprints matched across 7,022 existing rows, including IDs, immutable versions, lesson and import mappings, assets, assignments, answers, bookmarks, archive records and progress. A synthetic student's correct answer from 1.0.0 stayed visible after the import. The isolated file store was missing 200 existing SVGs. Their original bytes were restored locally after matching the recorded size and SHA-256.

Run `python -X utf8 scripts/content/prepare-p1-binomial-stage12a.py` to verify the archive and bank hashes and reproduce the selected JSON. The [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-binomial-expansion#validate-content) uses a synthetic administrator on the isolated fixture. On 1.0.0 it should propose 36 creates and 240 skips. The scripts and redacted receipts are under `.local/stage12a-binomial-*`. See the [local preview restart instructions](arena-stage-status.md#restart-on-this-checkout).

## Local preview

- [Binomial Expansion chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/binomial-expansion)
- [Pascal’s triangle explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_binomial_expansion_expansion#binomial-expansions-theorem)
- [Multiplied-out expansion practice](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_binomial_expansion_expansion?item=9709-p1-binomial-expansion-short-009#practice)
- [Written constant-term problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_binomial_expansion_products?exam=9709-p1-binomial-expansion-exam-005#challenge)

## Verification

The supplied master-bank QA passed 1,691 checks, including 70 independently checked parts. The source interactive engine passed 1,898 checks. The standalone Webpack build, TypeScript, focused ESLint and all 44 focused native tests passed, including the neighbouring Series package regressions.

All five chapter Playwright tests passed. Additional browser checks at 375 and 1280 px covered all five lessons, the Pascal explorer’s hidden entries and prediction feedback, symmetry and edge values, grading, old progress, bookmarks, both question modes, Classroom Mode and worked solutions in View as student. Worked steps were readable with JavaScript disabled. All five revision sheets printed to one A4 page each. Local health returned HTTP 200.

## Changed files

- [Chapter data](../content/original/9709-p1/binomial-expansion-stage12a.json) and the [reproducible converter](../scripts/content/prepare-p1-binomial-stage12a.py).
- [Pascal’s triangle explorer](../src/components/pascal-binomial-explorer.tsx), chapter rollout, study dispatch and Classroom Mode explorer registration.
- [Current edition tests](../tests/p1-binomial-stage12a.test.ts), [historical package tests](../tests/p1-binomial-expansion-package.test.ts), [browser tests](../tests/ux-browser/p1-binomial-expansion.spec.ts) and earlier Stage 12A scope assertions.
