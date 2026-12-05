# FP1 Rational functions: checked answers, solutions and text MS

Date: 5 December 2026. Local-only stage. Commit title: Review FP1 Rational functions and digitise remaining mark schemes.

## Scope and result

Reviewed all 56 existing canonical questions linked to the four Rational functions archive topics: Vertical asymptotes, Oblique asymptotes, Inequalities and Relationships between curves. No new questions or papers were imported.

All 56 cards now have complete whole-question Answer and Solution blocks and text MS. The remaining 31 raster MS were transcribed into 376 HTML marking rows; the existing 25 native text MS were retained byte for byte. There are 211 answer groups, 1,764 formula occurrences across answers, solutions and MS, and 92 private reviewed SVG entries. Three previously missing stored solutions are supplied. Formulae render through KaTeX; marking grids use HTML, not screenshots.

The source comparison binds 56 questions to 54 full original local PDFs and the retained source image hashes. Full continuation pages were checked, including graphs/criteria omitted by cropped images. Original paper/question references, printed marking codes, alternative methods, guidance and totals are retained. The two complete EITHER/OR records retain both alternatives with matching whole-question answers, solutions and MS; their historical topic mappings were not changed by this stage. Further topic-specific separation of those older alternatives remains a distinct taxonomy review, not an automatic classification.

The owner preview is .local/archive-support-20261205/rational-functions/fp1-rational-functions-review.html. It uses the shared application renderer and MS stylesheet, local KaTeX assets, separate Answer/Solution/MS controls and resizable SVG figures. No network access is required.

## Confirmed defects and corrections

| Area | Evidence | Correction |
| --- | --- | --- |
| Existing solutions | June 2025 /11 and /12 Q7 incorrectly gave a stationary ordinate 25/3 and inconsistent inequality endpoints. | Independently differentiated and substituted; ordinate is 25/27. Exact boundaries and excluded poles are supplied. |
| Incomplete support | Three missing stored solutions and short answers covering only some printed parts. | Explicit complete answers and worked solutions, pinned to immutable source content. |
| Missing MS | 31 questions still required raster source images. Several crops omitted the following page. | Source-checked HTML transcriptions, including continuation graphs and marking criteria. |
| Reciprocal comparisons | The November 2023 /11 and /13 Q7 inequality is less-than; the November 2023 /12 Q7 comparison is greater-than. | Separate sign-chart directions and independent expected-interval checks. A correction was appended during local review; earlier test revisions remain in history. |
| MS validation | Unescaped inequalities such as 0<y<8 could be parsed as HTML tags while validating a marking grid. | Protect delimited mathematical content before HTML parsing and validate the full decoded TeX. |
| Reviewed graphs | Source-pinned Answer/Solution revisions could not own new SVGs; native MS markers were not resolved in the reviewed-support path. | Validated revision-owned passive SVGs, authenticated asset URLs and diagram-reference checks on both import stages. |
| Two-curve illustration | The second curve in June 2019 /11 Q10 needs its own oblique asymptote. | Completed the second asymptote in the reviewed sketch and appended a graphical correction. |

## Printed-source discrepancies

These are distinguished from transcription errors. The original bank rows and official MS are not silently rewritten.

- June 2008 /1 Q9: the general vertical-asymptote claim omits the cancellation case lambda = −3. The solution explicitly describes the removable hole.
- November 2015 /11 Q8: the printed MS gives k > 2, overlooking k = 2, where the expression is 2x with a hole. The checked answer is k ≥ 2 and explains this.
- November 2021 /12 Q6: the MS gives c < −3. The checked inequality also has no solution at c = −3 because the relevant infimum is not attained. The answer includes this endpoint and the solution proves it.
- June 2023 /11 and /12 Q6(d): the printed numerator has −2x, whereas the MS sketches the modulus of the preceding curve with +2x. The answer and solution follow the printed part; the existing native MS and its explanatory comparison remain unchanged.
- November 2008 /1 Q12: the printed intermediate expansion contains an inconsistent coefficient. The official row is retained; the worked derivative is checked independently.
- Other historical MS wording/guidance slips are recorded in the private source notes, including the complementary discriminant wording in November 2014 Q4 and a guidance factor in June 2022 /13 Q3.

These cases do not justify a new restriction on the archive or any change to student history.

## Implementation and preservation

No database schema change is required. Reviewed SVGs are stored in the existing immutable support revision review metadata. Only passive, self-contained SVGs are accepted. Whole-paragraph markers must resolve to an unchanged original diagram or an approved revision-owned diagram. Missing references, ID collisions, active SVG content, raw embedded images and raw SVG in support HTML are rejected.

The authenticated asset route checks the existing archive grant before returning any SVG. Review-only diagrams disappear when the source pin becomes stale. Old source diagrams with extra provenance metadata retain their earlier compatibility. Both normal and topic-alternative support use the same renderer. Private diagrams are absent from public storage, search and sitemap.

The local rehearsal kept all 20 protected table counts, three original-content CRC sums, the existing question-topic mappings, all 117 previous support revisions and all four previous topic-view revisions unchanged. No task/version, account, question ID, source content, assignment, attempt, answer, review or learning-progress record was replaced or deleted. The added revisions include the initial reviewed support, 31 transcriptions and three later local editorial corrections. Access/authentication tests created only normal local audit/session records and restored the test grant.

Private question text, MS, originals, SVG payloads and the owner preview stay in the ignored .local folder and local QA database. They are excluded from Git and standalone/public build output. The committed JSON companion contains only identifiers, counts and verification hashes.

## Verification

- 375 independent symbolic/expected-result assertions, including exceptional parameter cases, reciprocal comparison direction, stationary coordinates and exact missing endpoints.
- 49 focused automated tests passed, including passive SVG security, source pins, HTML/KaTeX validation, table grids, original archive backend behavior and topic alternatives.
- Two guarded isolated-database integration rehearsals passed: append-only imports, exact-file checks, source and parent mismatches, wrong scope/paper/assets, transaction rollback and idempotent replay.
- Every one of the 56 Answer, Solution and MS API bodies matched the reviewed content. Referenced SVG assets returned the protected SVG content type.
- Guests, users without a grant, wrong-syllabus grants, expired grants and revoked grants were denied. An active 9231 grant was allowed. Responses retained no-store/noindex headers.
- 17 representative application cards at 375/1280 px, followed by the final two-curve sketch at both widths: independent disclosures, complete formulae, SVG loading, no duplicate control IDs/missing targets and no page overflow.
- All 56 offline cards at 375/1280 px with external networking blocked; all 56 MS additionally checked for readable mark codes and table layout at 375/768/1280 px. The final SVG-only correction received a focused application check.
- Previous Roots/Matrices/full-Q11 regression: six API contexts and both widths passed.
- Supported Node 22 Webpack build, TypeScript, focused ESLint and diff whitespace checks passed.

## Local evidence and reuse

All private artefacts are in .local/archive-support-20261205/rational-functions:

- source.json, before.json and originals.json: immutable source inventory, pre-edit preservation snapshot and original-file hashes/pages.
- prepare-support.py and algebra-checks.json: independent algebra, expected results and SVG construction.
- prepare-ms.py and ms-editorial.json: source-layout transcription data.
- support.json and mark-schemes.json: strict source-bound support/MS packages.
- preservation.json, browser-report.json, browser-focused-report.json and offline-report.json: local verification evidence.
- fp1-rational-functions-review.html: owner review.

The MS package contains exact parent hashes from this QA rehearsal. It must not be blindly applied to a different database or revision state. Any later approved publication must re-read target source hashes and regenerate the MS parent pins after preparing the reviewed support stage; then dry-run and apply only the resulting hash. No push, deployment, live database writes or changes to maths4u.sbs occurred in this stage.

Other archive chapters remain under AQ-14. This stage does not claim a complete bank-wide editorial review.
