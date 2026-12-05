# FP1 Matrices: checked answers, solutions and text MS

Date: 5 December 2026. Local-only stage. Commit title: Review FP1 Matrices and digitise remaining mark schemes.

## Scope and result

Reviewed all 25 existing canonical cards associated with the three Matrices archive topics: Matrix operations, The inverse matrix and Matrix transformations. These have 26 chapter-topic links. No examination questions, papers, public bank versions or question-topic mappings were added or removed.

The two November 2014 /11 and /12 Q11 cards were already checked in the earlier Roots/Matrices partition stage. Their complete support and all four topic views are retained exactly. The current work adds complete answers and detailed solutions to the other 23 cards, with 67 answer groups; the combined owner preview contains 71 answer groups across all 25 cards. Three previously absent stored solutions are supplied.

Transcribed the 16 remaining MS into 201 HTML marking rows. Seven existing native text MS and the two earlier reviewed Q11 MS are unchanged. All cards now have text MS. KaTeX renders full matrices, vectors, determinants, powers, trigonometric formulae and fractions. HTML retains the original marking columns, row groups, alternatives, follow-through, criteria and totals. The source questions contain no diagrams needing conversion; matrices are mathematical notation, not raster images or SVGs.

The private owner preview is .local/archive-support-20261205/matrices/fp1-matrices-review.html. It reuses the application renderer, shared MS stylesheet and local KaTeX assets, with independent whole-question Answer, Solution and MS controls. Absent hints do not create empty Hint buttons.

## Confirmed defects and changes

| Affected record/component | Evidence and impact | Correction/status |
| --- | --- | --- |
| June 2010 /13 Q12 statement | The particular vector lost its fourth component; the distance radical is malformed. | Source-correct statement override restores the fourth entry 0 and the radical. QP and MS both checked. |
| November 2013 /11 and /12 Q6 statements | The right-hand vector is printed with a blank fourth row. The literal system has the wrong dimension. | New statement overrides restore the original fourth entry 22. Original immutable rows remain unchanged. |
| June 2009 /1 Q12 statement | Empty radical braces put 3 and 1−x² outside their square roots. | Source-confirmed radical repairs in a bounded statement override. |
| Incomplete short-answer extraction | Earlier answers frequently include only the first part; three solutions are absent. | Explicit complete answers and worked solutions for all parts, including both branches of full alternative questions. |
| Cropped historical MS | The retained sources for 2010 /13 Q12 and 2009 /1 Q12 omit continuation material. | Transcription includes the additional full original MS pages 13 and 15 respectively, with alternative methods. |
| Basis/parameter reasoning | Final bases without sufficient explanation cannot demonstrate span, independence or exceptional cases. | Row operations, reduced equations, pivot columns of the original matrix, kernel checks and rank-nullity are made explicit. |
| Invariant-line cases | A slope quadratic alone can omit vertical lines and boundary angles. | Solutions explicitly handle vertical lines and θ = 0, π where relevant, and justify every division. |
| Either/or maximum | A combined source record must not add both alternative allocations. | Both historical Q12 cards have a source-checked maximum of 13 per alternative in the archive display. Source task/assignment totals are not rewritten. |

Four statements receive source-bound overrides. No bulk rewriting of existing question text or taxonomy was performed.

## Verified MS errata

The original PDFs and source assets remain unchanged. The new transcriptions correct these unambiguous typographic errors while preserving marking codes, allocations and table structure. Each change is explicitly recorded in the private source-comparison evidence.

- November 2013 /11 and /12 Q6: the optional printed vector (1,0,−3,2) is not in the null space; its final entry is corrected to −2. The primary printed basis is already correct and is retained.
- June 2013 /13 Q6: the optional printed vector (0,10,9,−23) is not in the zero-parameter kernel; its second entry is corrected to −10. The final transpose-method case is labelled α = 0 in the transcription. The source labels that zero-row case α ≠ 0.
- June 2011 /11 Q3 and November 2019 /11 Q8: inconsistent matrix lettering A is corrected to the question's M.

The 2010 /13 Q12 combined vector method uses a reversed vector orientation in the source, which does not change its length or perpendicularity; the checked worked solution uses its P-to-Q direction consistently. The 2019 /11 Q8 source guidance wording concerning zero eigenvectors is retained, while the checked Answer/Solution explicitly construct non-zero independent eigenvectors and prove P invertible.

Source-comparison notes are private metadata, not Maths4U source-note blocks inserted into displayed MS.

## Mathematical checks

261 question-linked symbolic and numerical checks cover actual row reductions, ranks, null-space membership and independence, original-column spans, exceptional parameters, inverse products in both orders, matrix powers/induction, diagonalisation, affine solution sets, composite transformations, geometric progression identities and invariant lines.

The worked solutions show intermediate mathematical decisions. They distinguish range-basis columns from row-reduced columns, preserve matrix multiplication order, check parameter restrictions before dividing, and prove that the displayed affine solution forms contain every solution. All corrected optional MS vectors were multiplied by the original matrices independently.

The complete 2010 and 2009 Q12 records retain both alternatives and corresponding whole-question support in Past Papers. Their wider topic-specific alternative classification is not changed by this stage; it remains under AQ-14/AQ-16. Existing Roots-only/Matrix-only Q11 views remain current and unchanged.

## Preservation and private storage

The existing support/MS importers are reused with exact source hashes, original-file checks and parent fingerprints. No schema or application code changed. Only immutable support revisions are appended.

The isolated loopback QA database retains all 20 protected table counts, three original-content CRC sums, all 385 preceding support revisions, all four preceding topic views and the exact question-topic mappings. There are 47 additional revisions: initial support, source-compared MS and subsequent editorial/layout corrections. Task identities, versions, accounts, assignments, submissions, grades, attempts, answers, reviews and learning progress are retained. Local test grants are restored after access tests.

Private questions, solutions, MS, PDFs, inspection images and the owner preview remain in ignored .local storage and the isolated QA database. The committed JSON companion contains only identifiers, counts and verification hashes. No private file, source path, question payload or credential is placed in public assets or standalone output. The already validated Node 22 Webpack application build is reused because this is a content-only revision.

No push, deployment, production database mutation or maths4u.sbs modification occurred.

## Verification

- 49 focused unit regressions passed.
- Both guarded isolated-database integrations passed: append-only changes, native MS retention, exact file checks, scope/source/parent/paper/asset rejection, transaction rollback and idempotent replay.
- All 25 Answer, Solution and MS API bodies matched the prepared content. All 25 application cards passed at 375/1280 px; the final two annotation changes and single condition-layout change received additional focused checks.
- Six existing Q11 API contexts, all four Roots/Matrices topic views at 375/1280 px, switching to the full paper, access filters and the existing offline alternative preview passed unchanged.
- Guests, unapproved users, wrong-syllabus, expired and revoked grants were denied; active 9231 grants worked. No-store/noindex headers and absence of private proof paths were verified.
- All 25 offline cards passed at 375/1280 px with external networking blocked. Final annotation changes were also checked offline.
- All 25 MS passed the three-width layout sweep at 375/768/1280 px: no formula errors, split mark codes, whole-table mobile scrolling or page overflow. Representative final application screenshots were inspected.
- Strict package, KaTeX and passive HTML validation passed. Source/mapping/revision preservation and diff checks passed. No new dependencies or public routes were introduced.

## Local evidence and later publication

Private evidence: source.json, before.json, originals.json, editorial.json, algebra-checks.json, ms-editorial.json, support.json, mark-schemes.json, review.json, preservation.json, browser-report.json, focused reports, offline-report.json, topic-views-browser-report.json and fp1-matrices-review.html.

The import support package intentionally contains only the 23 new cards. review.json is an editor-only combined preview, not an import package. The two previously reviewed Q11 support records must not be reimported under the new batch key, since their topic views are bound to their existing fingerprints.

Any later approved publication must read the destination source state, import/reuse the 23 checked support records, regenerate the 16 MS parent pins against that destination, and apply only the resulting dry-run hash. These local QA parent pins are not portable by assumption. Other archive chapters remain under AQ-14.
