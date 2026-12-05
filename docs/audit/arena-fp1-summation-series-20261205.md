# FP1 Summation of series: checked answers, solutions and text MS

Date: 5 December 2026. Local-only stage. Commit title: Review FP1 Summation of series and digitise remaining mark schemes.

## Scope and result

Reviewed all 71 existing canonical cards linked to the two Summation of series archive topics (72 topic links): The summation formulae and Converging series. No new examination questions, papers, imports or public bank versions were created.

All 71 cards have complete whole-question Answer and Solution blocks and text MS. There are 185 answer groups. The 43 remaining raster MS were transcribed into 296 HTML marking rows; the existing 28 native verified HTML MS remain byte for byte unchanged. The three previously absent stored solutions are supplied. Formulae use KaTeX, including matrices, finite/infinite sums, factorials, logarithms and piecewise convergence answers. HTML tables retain source marking codes, follow-through, alternatives, merged cells and totals. None of these questions requires a drawing; no formula screenshots or decorative SVGs were added.

The private owner preview is .local/archive-support-20261205/summation-series/fp1-summation-series-review.html. It uses the application renderers, shared MS CSS and local KaTeX assets, with separate Answer, Solution and MS controls. A Hint button is not invented when the source contains no hint.

## Confirmed problems and corrections

| Affected record/component | Evidence and impact | Correction/status |
| --- | --- | --- |
| June 2025 /11 and /12 Q1 | Stored Solution(c) gives a positive infinite sum although the finite sum tends to a negative value. | Checked answer is −1/6; difference identity, finite sums and limit verified independently. |
| November 2023 /11 and /13 Q1 | Stored rearrangement of the square-difference proof is wrong. | Corrected the subtraction and complete proof in an appended support revision. |
| Incomplete answers and three missing solutions | Earlier answer fields cover only initial paragraphs or parts. | Explicit complete answers and worked solutions for every printed part in all 71 cards. |
| Strict error bounds | Equality at the preceding integer must fail. | Verified least integers and predecessors, including 99, 6, 100000000, 1110 and 55 for their respective questions. |
| June 2025 /13 Q4 and November 2024 /12 Q5 | Boundary values can give identically zero terms although the generic power-limit argument excludes them. | Solutions test endpoints separately and give complete piecewise convergence answers. |
| June 2022 /13 Q4 | Splitting the squared logarithm into 2 ln(e^x−1) is invalid for negative x. | Checked solution uses 2 ln|e^x−1|; the non-zero condition and logarithm domain are explicit. |
| November 2015 /11 Q4 statement | OCR left empty radical braces and moved the radicands outside the root. | Source-correct statement override in the new support revision; immutable original stays untouched. |
| Other source OCR | A stray “monisinatin” word and missing “find” occur in two statements. | Three bounded statement overrides in total; no bank-wide rewrite. |
| Old three-column MS headed Part Marks | Criterion codes were classified as totals on narrow screens. | Preserve the original header, classify the actual M/A/B code cells as Marks, and retain real totals separately. Regression test added. |

Question labels, source references and canonical identities are retained. The complete June 2018 /11 Q11 EITHER/OR record retains both alternatives and matching whole-question answers, solutions and MS. Its maximum is 14 per alternative, not the sum of both choices. This stage does not silently remap the historical complex-number alternative into another chapter; wider alternative classification remains under AQ-14/AQ-16.

## Printed-source discrepancies

Official source transcription and independently checked solutions are separate resources.

- June 2008 /1 Q2: the first printed MS logarithm omits the exponent n in its second term. The MS row is retained as printed; the checked Solution uses the correct logarithm and telescoping identity.
- November 2018 /12 Q7: the last printed limit row has 3N²+16N+9 rather than the preceding 3N²+12N+13. The typed MS retains that line; the checked Solution uses the correct polynomial. The limit remains 36.
- June 2015 /13 Q4: the given arctangent identity needs x ≠ 0; the checked Solution explains the undefined expression at zero and its limiting angle. The subsequent sum uses positive integers.
- June 2018 /11 Q11: the printed MS calls the triangular matrix diagonal. Its original wording is retained in MS; the checked Solution uses its triangular structure. A final source comparison restored the exact printed vector product in the MS rather than substituting an equivalent calculation.

Source notes stay in private review evidence; no Maths4U source-note block is inserted into the question card.

## Local implementation and preservation

The existing support and MS importers are reused. No schema, permission, task, topic or public-course redesign is required. Source-bound support revisions and source/PDF/asset-checked MS revisions are appended atomically; old rows are not replaced.

The isolated loopback QA database retains all 20 protected table counts, three original-content CRC sums, all 207 preceding support revisions, all four topic-view revisions and the exact question-topic mappings. The 178 added revisions include initial support, MS transcription and later local editorial corrections. Accounts, original statements, versions, questions, assignments, submitted work, grades, attempts, answers, reviews, grants and learning progress are not removed or rewritten. Test grants are restored after local API checks.

Private examination text, PDFs, source images, review packages and the HTML preview remain in ignored .local storage and the isolated QA database. The committed JSON companion contains only identifiers, counts and verification fingerprints. They are excluded from public assets and standalone output. No production data was read for import, and no production mutation, push or deployment was performed. maths4u.sbs was not changed.

## Verification

- 389 question-linked symbolic/numerical verification records: telescoping identities, direct finite sums, polynomial coefficients, factorial differences, complex roots, matrix diagonalisation, limits, convergence cases and strict least-integer boundaries.
- All 71 cards compared to full locally supplied original MS PDFs, including continuation pages and available native-source hashes. Exact file hashes and checked pages are retained in private evidence.
- 49 focused unit regressions passed: source pins, answers, grants, passive SVGs, whole-question/topic alternatives, HTML/KaTeX validation and marking-table grids.
- Two guarded isolated-database integration rehearsals passed: append-only imports, exact source-file checks, wrong scope/parent/paper/assets, rollback and idempotent replay. Re-running older support cannot demote a verified MS.
- All 71 Answer, Solution and MS API bodies matched the prepared content; 20 representative application cards at 375/1280 px passed. The final Q11 source correction and 2020 index-consistency correction receive additional focused checks.
- Guests, users without grants, wrong-syllabus, expired and revoked grants are denied. Active 9231 grants work. Private source paths are absent from responses; no-store/noindex headers remain in place.
- All 71 offline cards passed at 375/1280 px with external networking blocked. Final all-MS three-width sweep: passed for all 71 tables at 375, 768 and 1280 px: no split mark codes, formula errors, whole-table mobile scrolling or page overflow.
- Supported Node 22 Webpack/TypeScript build, focused ESLint and whitespace checks passed. The large all-MS browser test now has a card-count-scaled timeout; its earlier 120-second harness limit expired after the first two widths although no layout defect was found.

## Reuse and remaining work

Private files: source.json, before.json, originals.json, prepare-support.py, algebra-checks.json, prepare-ms.py, editorial.json, ms-editorial.json, support.json, mark-schemes.json, preservation.json, browser-report.json, browser-focused-report.json, offline-report.json and fp1-summation-series-review.html.

Any later approved publication must re-read the destination source hashes, import/reuse checked support, and regenerate exact MS parent pins against that destination state before applying the resulting dry-run hash. These local pins must not be blindly applied to another database. No deployment is requested in this stage.

Other FP1 archive chapters remain under AQ-14. This stage claims completion of Summation of series support/MS only.
