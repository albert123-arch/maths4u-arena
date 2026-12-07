# Arena content review

## Scope

Inventory the package registry by syllabus, course, chapter and lesson. Reconcile the [November teaching audit](../ARENA-TEACHING-AUDIT-REPORT-20261122.md), [0580 follow-up](../ARENA-AUDIT-0580-REPORT-20261122.md) and source audits in the repository. The older Codex ZIP provides sampled findings A01–A24. Its sample counts do not establish all-course correctness.

## Baseline

- 140 packages cover 13 course registries and 699 lesson IDs. A separate Book 2 course appears in the live catalogue.
- All 8,825 authored checkpoints accepted the stored key and rejected malformed input. The 7,676 short and fresh bank variants passed with their expected response format. Three Normal distribution fields require 4 d.p. Their worked answers `0.7000`, `0.5000` and `0.0000` were accepted, and shorter decimals got the specific 4 d.p. instruction. The grading rule is appropriate.
- Rendered 208,567 fragments across 24,744 bank prompts, hints, answers, solutions and criteria. No KaTeX errors, empty support or missing referenced asset files were found. All 17,068 written rubrics sum to the stated marks. The separate Pure 1 cross-topic revision page returned HTTP 200.
- Re-ran 17 independent 9709 Pure 1 and Statistics 1 verifiers covering 4,642 assertions, and 25 independent 9231 verifiers reporting 26,210 assertions. Four 0580 verifiers reproduced 2,299 existing JSON and SVG outputs read-only and recalculated 222 worked examples and 438 study checks. Acceptance of a stored key tests compatibility; independent recomputation or editorial reading establishes the mathematics.

## Package inventory

| Course | Chapters | Lessons with theory | Checkpoints | Quick and fresh | Written bank |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0862 Stage 7 | 9 | 31 | 405 | 744 | 624 |
| 0862 Stage 8 | 10 | 24 | 342 | 576 | 560 |
| 0862 Stage 9 | 11 | 33 | 455 | 792 | 704 |
| 0580 IGCSE Mathematics | 38 | 231 | 2,813 | 2,310 | 4,628 |
| 0606 Additional Mathematics | 16 | 107 | 1,563 | 1,070 | 5,624 |
| 9709 Pure 1 | 9 | 45 | 563 | 360 | 1,800 |
| 9709 Pure 3 | 10 | 47 | 523 | 376 | 141 |
| 9709 Mechanics 1 | 5 | 25 | 275 | 200 | 75 |
| 9709 Statistics 1 | 8 | 40 | 494 | 320 | 1,600 |
| 9231 Further Pure 1 | 7 | 33 | 396 | 264 | 420 |
| 9231 Further Pure 2 | 6 | 35 | 420 | 280 | 434 |
| 9231 Further Mechanics | 6 | 24 | 288 | 192 | 241 |
| 9231 Further Statistics | 5 | 24 | 288 | 192 | 217 |

The package table excludes the separate cross-topic lesson and versioned Book 2 and olympiad catalogue entries. The sitemap includes only the publicly discoverable portion of that catalogue.

## Corrections verified on the isolated preview

| ID and affected lesson | Confirmed problem and impact | Correction and verification |
| --- | --- | --- |
| AQ-05a · [0580 Recurring decimals](https://arena.maths4u.sbs/courses/maths4u-0580/topics/igcse-0580-fdp-recurring) | A learner was told to choose a notation twice without a list of options. | Ask for the shortest repeating block directly. Show the exact bar placement and use `x` consistently in the subtraction table. |
| AQ-05b · [0606 Group choices](https://arena.maths4u.sbs/courses/maths4u-0606/topics/addmaths-0606-count-group-choices), [Reverse counts](https://arena.maths4u.sbs/courses/maths4u-0606/topics/addmaths-0606-count-reverse-counts) and [Infinite series](https://arena.maths4u.sbs/courses/maths4u-0606/topics/addmaths-0606-series-infinite-series) | Three exact duplicate prompts gave learners no new decision. A convergence example omitted its proposed ratios. | Introduce a compulsory choice, recover a group size from adjacent counts and compare partial sums of an alternating series. Include the convergence cases and explain each. |
| AQ-05c · [9231 FP2 Hyperbolic graphs](https://arena.maths4u.sbs/courses/maths4u-9231-fp2/topics/fp2_hyperbolic_graphs) | A question about the reciprocal hyperbolic curve asked learners to choose a statement without offering any. | Ask for the domain, range, maximum and asymptote. Derive all four using the positive reciprocal of cosh. |

All five corrected lessons and their A4 routes rendered at 390 and 1280 px. All seven edited worked examples expanded and displayed cleanly. An independent calculation checked the new steps and values. Lesson and example positions, existing questions, grading keys, checkpoints and revision sheets were preserved. Commit `2ae5d8cf`.

The follow-up wording scan confirmed two more incomplete prompts. The 9231 FP2 geometry lesson now asks for the tangent and derives `x = 1` from the vertical derivative vector through `(1, −2)`. In the 9709 P1 sequences lesson, E04 now presents the three AP, GP and proof parts with their marks. The AP solution is `x = 6` and the GP solutions are `x = −2` and `x = 8`. The last part asks for the proof directly and keeps the same two marks and criteria. Exact source comparisons and both viewport checks passed in `9bc27e10`. [9231 FP2 differentiation geometry](https://arena.maths4u.sbs/courses/maths4u-9231-fp2/topics/fp2_differentiation_geometry) · [9709 P1 sequences](https://arena.maths4u.sbs/courses/maths4u-9709-p1/topics/orig_series_trig_arithmetic)

## Book 2 · Advanced GCD Problems

The separate public catalogue has one lesson and 20 original written questions with English and Russian text. The audit found no Cambridge or unknown-origin tasks in that lesson.

- The proof for the sum of squares now rules out a second factor of two with a modulo-4 argument. The factorial example specifies positive integers because \(n=0\) gives a counterexample.
- P009 now uses a direct integer identity, valid at \(n=-2\). P017 works modulo a common divisor, so the argument also covers \(x+y=0\). P006, P010, P015 and P016 make the required domains explicit. Statements, hints and solutions retain their original marks and intent.
- Independent integer-model checks passed 12,258 assertions over all 20 problems and additional boundary cases. A guarded rehearsal appended one lesson version and six task versions. Before-and-after snapshots preserved all 21 original versions, four existing work-item references to old versions and two practice records. The correction script requires a current dry-run fingerprint and a loopback test database. A mismatched fingerprint was refused and a fresh repeat did no writes. Commit `80e22a8e`.
- All six English and Russian landing, course and lesson routes passed at 390 and 1280 px. The guest catalogue retained all 20 original one-mark manual questions in both locales. All 80 gated hint and solution responses rendered, and the Cambridge catalogue filter was rejected for guests.

## Manual review still required

Sample solutions and diagrams with the highest instructional impact first. Prioritise conditions in proof and modelling, independent verification of each exemplar in new or substantially revised lessons and near-duplicate practice families. Existing byte-for-byte render checks establish that assets load. An editor still needs to judge whether each prompt supplies enough information and uses the appropriate diagram.

## Editorial standard

Use the [Arena lesson standard](../ARENA-LESSON-STANDARD.md) and the Cambridge syllabus for each course. Choose examples that make assumptions and restrictions visible. Give hints and original worked steps, then let an independently answered check drive Review. Keep equations in accessible mathematical markup and diagrams tied to the actual data. Preserve historical keys and immutable assignments when replacing any question.

Benchmark the way established resources connect a short topic explanation to worked examples and matching question sets. [Save My Exams Pure 1 topic notes](https://www.savemyexams.com/a-level/maths/cie/20/pure-1/revision-notes/)


## FP1 Roots support pilot · 5 December 2026

Confirmed the short-answer truncation defect and reviewed the complete solutions for all 65 existing Roots cards. Added versioned, explicit whole-question support with 144 answer groups. Fixed inconsistent algebra and omitted steps while retaining the imported source and all 21 existing text MS unchanged; 44 MS remain on their original asset path. No new hints or papers were added.

The local database rehearsal, 24 focused tests, 110 symbolic assertions, KaTeX validation, production-mode build and 375/1280 px browser checks passed. All 65 API answers and solutions matched the reviewed package. Protected source content, task versions and progress were preserved. No push, deployment or production mutation.

Evidence, private package location, exact scope, remaining MS transcription and commands: [FP1 Roots stage](arena-fp1-roots-support-20261205.md). Commit title: `Store reviewed whole-question support for FP1 Roots`.


## FP1 Roots: remaining 44 MS · 5 December 2026

Completed AQ-13 locally. The remaining 44 existing MS are transcribed into 421 HTML table rows with 504 KaTeX formula occurrences. Compared against the retained source assets and full local PDF originals; restored cropped mark allocations and alternative methods. Separate editorial source notes distinguish printed source errors from transcription corrections. The 21 earlier text MS are unchanged, so all 65 existing chapter cards now have text MS.

The new local-only importer verifies exact source files and hashes, paper identity, chapter scope, the immutable source fingerprint and the expected reviewed support revision. It appends an MS revision while retaining the whole-question Answer, Hint, Solution and part metadata. Earlier support packages cannot demote the typed MS. Source-verified maximum marks are used in the card display, resolving historical either/or totals without changing the original bank record.

Verification: 33 focused tests, including two isolated-database integrations; all 65 MS API responses; 11 varied cards at 375 and 1280 px; all 65 offline review cards at both widths; 110 independent algebra assertions rerun. No formula errors, raster MS, page overflow, duplicate control IDs or missing control targets in checked cases. Twenty protected table counts and three original-content CRC checks still match the previous baseline. Original task versions, source content, assignments, attempts and learner progress remain intact.

Private question/MS content stays outside Git and public deployment assets. Only code, tests, this report and a metadata-only manifest are committed. No push, deployment or production mutation. [Detailed evidence and local commands](arena-fp1-roots-ms-20261205.md). Commit title: `Digitise remaining FP1 Roots mark schemes`.


## FP1 MS responsive display follow-up · 5 December 2026

Owner review reproduced a real defect in the offline preview: the 2013 November /11 Q2 table wrapped “Commentary” and marking codes into vertical fragments. Previous no-overflow/KaTeX checks did not detect that readability failure. The preview and application had diverging MS styles.

A shared source-table adapter and stylesheet now serve both paths. Desktop retains original columns and merged cells. At 720 px and below, each criterion is a readable full-width step with its part, working, mark code, guidance and relevant totals together. Only an intrinsically wide matrix/array may scroll inside its own mathematical cell; the whole mobile MS table fits. Source-note blocks are omitted from displayed MS as requested; their provenance remains in the immutable revision history.

Six previously documented source typography defects are restored in new local MS revisions so hiding source notes cannot leave an unexplained wrong formula. Mark allocations, question identities, original sources, native text MS, answers and solutions remain intact. The importer keeps the underlying answer/solution fingerprint across MS-only corrections, preventing an older support pack from creating a spurious revision or demoting the correction.

The matrix OR alternative is a separate topic-classification recommendation: show the relevant alternative in Roots or Matrices and retain complete EITHER/OR in Past Papers. This follow-up preserves whole-question source records; it does not claim that topic-specific alternative routing has been implemented.

Commit title: `Make archive mark schemes readable on narrow screens`. Local only; no push or deployment. [Details](arena-fp1-ms-layout-20261205.md).


## FP1 Q11 topic alternatives · 5 December 2026

Completed the confirmed AQ-16 case locally: the two November 2014 /11 and /12 Q11 records have Roots-only and Matrices-only topic views with matching complete Answer, Solution and MS. Past Papers retains both full alternatives. Explicit source-bound selections are stored as four additive view revisions, sharing the original question IDs; only two Matrices topic links are added. The owner review HTML is updated.

43 focused unit tests and the real transactional database integration passed, followed by six API contexts, all four topic views at 375/1280 px, offline comparisons and the full 65-question API/twelve-card browser regression. Source/support guards, rollback, idempotency, grants, marks filters and context navigation passed. Nineteen protected-table counts, three original-content CRCs and all 117 existing support revisions remain unchanged; the only existing-table delta is the intended two topic mappings.

Local commit title: `Separate FP1 alternatives by topic while preserving full papers`. [Detailed implementation, migration, evidence and remaining scope](arena-fp1-topic-alternatives-20261205.md). No push, deploy or production writes.


## FP1 Rational functions · 5 December 2026

Reviewed all 56 existing chapter cards against 54 original PDFs. Added 211 answer groups, complete solutions, 31 source-faithful MS transcriptions (376 HTML rows) and reviewed SVGs. The existing 25 native text MS remain unchanged. 375 independent algebra/expected-result assertions passed. Exceptional cancellation cases and printed QP/MS disagreements are explicitly distinguished from transcription errors. The two historical EITHER/OR records stay complete; no topic remapping is claimed. [Source cases and evidence](arena-fp1-rational-functions-20261205.md). Local only; bank and progress preserved.


## FP1 Summation of series · 5 December 2026

Reviewed 71 existing cards and their original MS; added 185 complete answer groups and checked worked solutions. Transcribed 43 remaining MS (296 HTML rows), preserving 28 earlier native MS. Recorded 389 question-linked algebra/numerical checks. Endpoint convergence, strict inequalities and logarithm domains are explicit. Three statement OCR repairs are source-bound overrides; immutable statements and mappings remain unchanged. Printed MS discrepancies are distinguished from checked solutions. No drawings are required for these algebraic questions. [Detailed chapter evidence](arena-fp1-summation-series-20261205.md). Local only, bank and progress preserved.


## FP1 Matrices · 5 December 2026

Reviewed all 25 existing cards against 24 original MS PDFs. Added 67 complete answer groups and detailed solutions for 23 cards; retained the earlier four answer groups and full support for two Q11 cards. Transcribed 16 MS (201 HTML rows), keeping seven native and two earlier reviewed MS unchanged. 261 question-linked symbolic/numerical checks cover ranks, bases, inverse matrices, powers, transformations and exceptional cases. Original MS sign/case errata are explicitly documented, and four broken statements are repaired by source-bound overrides. [Chapter evidence](arena-fp1-matrices-20261205.md). Local only; bank and progress preserved.


## FP1 Polar coordinates · 5 December 2026

Reviewed 66 existing cards, 200 answer groups and all corresponding original MS pages. Transcribed 40 remaining MS into 391 HTML rows; 26 native text MS remain unchanged. 209 question-linked independent checks cover polar-Cartesian conversions, integrals, extrema, domains, intersections, brackets and rounding. Calculations use KaTeX, marking tables use HTML and 63 reviewed private SVGs show actual curves/regions. Missing given figures and complete answer extraction are repaired without rewriting original source rows. [Chapter evidence](arena-fp1-polar-coordinates-20261205.md). Local only; bank and progress preserved.


## FP1 Vectors В· 5 December 2026

Reviewed 87 cards, 268 answer groups and original MS. Transcribed 43 MS into 449 HTML rows; 44 native MS unchanged. 867 checks cover normals, projections, closest endpoints, angle types, parameter cases, bases and matrices. KaTeX formulae and HTML tables; mixed-topic links and full alternatives retained. [Evidence](arena-fp1-vectors-20261205.md). Local only; bank and progress preserved.


## FP1 Proof by induction - 5 December 2026

Reviewed all 66 cards and 104 answer groups. 41 MS typed into 356 source-layout HTML rows; 25 native MS unchanged. 168 question-linked checks plus editorial proof review cover hypotheses, base cases, algebra, domains and complete conclusions. All formulae use KaTeX; tables use HTML. [Evidence](arena-fp1-proof-induction-20261205.md). Local only; bank and progress preserved.

## FP1 Roots - supplied v3 teaching edition, 5 December 2026

Eight lessons preserve all supplied methods, 18 source examples and 57 independent exercises. Six supplementary examples and paired practice variants are independently authored. Exact numerical and whole-equation fields check requested results; monic is an explicit immutable constraint. Higher/negative powers, denominator exclusions, degree and repeated occurrences are retained. Proofs require written reasoning and comparison; a correct checkpoint is not a proof mark. Formulae use KaTeX and tables use HTML, with no site font/CSS changes.

The 62 authored examination question objects remain verbatim, and old training task versions remain stored. The Cambridge archive is unchanged. [Mathematical checks, source references and assessment map](arena-fp1-roots-learning-v3-20261205.md). Commit subject: Rebuild FP1 Roots teaching from owner review v3.


## FP1 Rational functions - supplied v2 teaching, 6 December 2026

Reviewed all supplied methods, examples and solutions against the owner's 77-page reference. The ten-lesson sequence retains the full theory, 35 source examples, all 62 independent tasks, 20 Your turn and ten Stop and Think checks. One supplementary reconstruction example and 62 fresh practice/review tasks are original. Domain exclusions, poles/holes, range endpoints, degenerate equations, reciprocals, both modulus mappings and both square-root branches are explicit. Result fields accept exact equivalent equations, inequalities, interval unions, fractions and coordinate sets; freehand sketches and proofs require paper comparison with full solutions. KaTeX formulae, HTML tables, SVG plots, and original graph colours. [Evidence and assessment map](arena-fp1-rational-learning-v2-20261206.md). The 53 authored examination tasks and private archive remain unchanged.

## 2026-12-06 — FP1 Summation owner v2

Summation §1.3: all 21 source worked examples, 14 Your Turn and 50 independent questions retained; proof checks are explicitly result checkpoints. New practice: 21 families plus 21 fresh variants. All 68 authored exams retained verbatim. [Review](fp1-summation-owner-v2-20261206.md).

## 2026-12-06 — FP1 Matrices owner edition

Matrices: 10 lessons, 31 worked examples, 20 Your Turn, 66 independent questions and 30 fresh practice pairs. 60 authored exams preserved. All geometric figures SVG; calculation illustrations are KaTeX/HTML. [Review](fp1-matrices1-owner-v1-20261206.md).


## 2026-12-06 — FP1 Polar and combined release

Polar §1.5: 10 full lessons, 32 worked examples, 94 source checks and 30 fresh practice pairs; source geometry and all exact calculations reviewed. KaTeX/HTML calculations; SVG geometry only. [Detailed evidence](fp1-polar-owner-v1-20261206.md).

## 2026-12-06 — Partial chapter release with active archive navigation

Confirmed defect, high publication impact: `/admin/content-packages` rolled back a reviewed teaching edition because archive navigation recognised only notation revisions of its still-installed siblings. Reproduced the exact Polar-first state: Polar current, Rational/Summation/Matrices at their verified predecessors, archive navigation enabled. No half-imported batch was retained.

Correction: accept only the declared bank-revision predecessor with an exact current-catalogue hash, exact predecessor version/fingerprint and matching APPLIED receipt, and only in the existing course-scoped published-release path. Keep the archive navigation in place until all siblings are current; unknown versions, DRAFT states, modified catalogues and invalid receipts still fail closed. This does not grant notation-only mastery compatibility to replacement questions.

Verification: six tree tests pass, including partial-release orders, invalid fingerprints and receipts; actual loopback DB scenario with active archive and a Polar-first release passes and is completely rolled back. TypeScript/ESLint pass. Add the regression to Linux CI. Production deployment and application are checked separately. Commit subject: Allow reviewed chapter releases with active archive navigation.

## 2026-12-06 — Rational practice domain erratum

Confirmed while checking the live owner-edition release: eight new practice questions in lessons 3 and 10 accepted all real x despite a genuine pole at 1 or 2. Corrected the domain, answer and corresponding solution paragraph in a separate 1.1.1 revision. The original owner manuscript, immutable 1.1.0 release, 53 authored exam questions, lesson URLs, illustrations and marks are unchanged.

The release registry now retains the exact three-version Rational lineage. Unchanged task descriptors keep their original source version, and only eight task versions change. Apply guards accept only the prior receipt plus explicitly retired historical teaching records. Existing grades and guest evidence retain their original version and time; archived teaching evidence is excluded from new exercises.

Local verification: 35 focused regression tests pass. Semantic validation checks all 46 domains and 44 excluded poles/holes across 62 fresh tasks. Isolated apply creates zero identities, updates eight versions and skips 107 questions. All 155 task IDs, all old version contents, the 1.1.0 receipt and 21 protected table hashes are preserved; historical guest import and current rejection of the all-real domain pass. Test-only user/check rows were removed and the original protected hashes restored. Fresh production backup verified. Final browser sweep and publication follow; see [erratum evidence](fp1-rational-domain-erratum-20261206.md).


## 2026-12-06 — FP1 chapters 2-5 live content check

Published Rational, Summation, Matrices and Polar retain 244 authored exams and add 224 teaching identities. Thirty-seven source checkpoints and 37 primary tasks, their fresh variants, help and Review were checked at each of two widths. Source geometry and professional formula rendering pass. All 37 A4 sheets were locally verified to print on one page. See [publication evidence](fp1-polar-owner-v1-20261206.md).


### 2026-12-06 — Legacy guest-import preservation

The approved notation-only predecessor now resolves for guest imports while retaining the original version, task ID, date and result. Unknown versions or missing receipt aliases remain denied; public URLs and content are unchanged. Fifty-four focused regressions and two real loopback import fixtures pass, with all 21 protected hashes restored. Full predecessor CI 47584088581 is successful. See [verification](fp1-polar-owner-v1-20261206.md).


## 2026-12-06 — Vectors source review

Chapter 06 now has ten owner lessons, all 30 worked examples, 20 Your Turn, 64 independent tasks, ten reasoning stops, and 30 fresh practice/review pairs. SymPy verifies products, areas, line/plane ranks, intersections, feet, reflections and common perpendiculars. Exact normal signs, alternate anchors/bases, degenerate objects and zero line-plane angles are checked explicitly. Formulae remain KaTeX; geometry alone is SVG. All 84 authored exams and the closed archive are retained. Chapter 07 is on hold for the owner's edited source. See [complete local evidence](fp1-vectors-owner-v1-20261206.md).

## 2026-12-06 — Induction v2 review

Complete owner source: 8 lessons; 24 worked examples; 16 Your Turn, 50 independent tasks and 8 reasoning stops (74 source checkpoints). Practice/review adds 24 primary/fresh pairs. Each proof retains its starting domain, arbitrary hypothesis, forward bridge and conclusion. Source errata are recorded and corrected only in the new presentation; excluded inequality/strong-induction additions are absent. Sequence bounds are distinguished from monotonicity. Matrix order and complete derivative contributions are checked symbolically. KaTeX/HTML carry formulae and tables; one exact-data SVG carries the sequence graph. All 30 authored exams remain unchanged. [Detailed review and commit subject](fp1-induction-owner-v2-20261206.md).

Separate Polar query during this stage: for r = exp(-theta), 0 <= theta <= pi, the correct named results are no pole, maximum radius 1 and maximising angle 0. Entering pi in the last field should be rejected. This mathematical explanation requires no answer-key change.


## 2026-12-06 — FP1 Vectors and Induction published

Vectors: ten lessons, 94 source checkpoints and 60 fresh teaching tasks. Induction: eight lessons, 74 source checkpoints and 48 fresh teaching tasks. Live checks confirm correct keys, worked help and all 30 reviewed SVG hashes. The 114 authored examination objects and private archive remain intact. [Publication evidence](fp1-vectors-induction-publication-20261206.md). Source commit: 55e2db48 (Vectors: 9d6bf917).


## 2026-12-06 — FP2 Hyperbolic archive, local only

Reviewed all eight Hyperbolic cards and eight native text MS against complete original pages, including shared /21 and /23 Q7. Thirty-seven exact mathematical checks pass. Five displayed native MS are unchanged; all eight source originals remain stored. [Evidence](arena-fp2-hyperbolic-functions-20261206.md). Commit subject: Review FP2 Hyperbolic functions and verify native mark schemes.


## 2026-12-06 — Hostinger cold-start availability

Ready FP2 Hyperbolic source review remains complete (eight cards and three additive native-MS corrections). The current availability correction changes no teaching/question content, source IDs or answer checking. Publication requires source/parent reconciliation and bank/progress preservation readback. [Availability evidence](arena-availability-20261206.md).


## 2026-12-06 — Availability and Hyperbolic publication verified

Eight reviewed FP2 Hyperbolic cards are published as 11 additive revisions; exact source/mapping and support readback matches. All 24 live Answer/Solution/MS panels, eight HTML marking tables, secure SVG and KaTeX pass. Original bank, canonical source MS and learner data unchanged. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — FP2 Hyperbolic owner v2

FP2 Hyperbolic owner v2: 29 examples, 16 Your turn, 52 independent questions and eight Stop and Think. Symbolic identity/root/branch checks plus full UI/API grading checks. Source PDF and ZIP agree; no confirmed mathematical source erratum.


## 2026-12-06 — FP2 Matrices 2 owner v2

FP2 Matrices 2: MD/ZIP bytes agree and 41-page PDF reviewed. All 40 examples and 107 source exercises retained; complete solutions checked with independent symbolic system/eigenvector/power/inverse calculations. Twelve native geometry panels; calculation diagrams are KaTeX/HTML. No confirmed source mathematical erratum.


## 2026-12-06 — FP2 Integration owner review

Integration review: 50 PDF pages and complete manuscript checked; 112 independent symbolic checks include all 43 worked examples. Full source statements/solutions retained. Structured final-result checks explicitly require complete written proofs and derivations. [Evidence](fp2-integration-owner-v1-20261206.md).


## 2026-12-06 — FP2 Complex Numbers owner review

Read the matching manuscript and teacher appendix; rendered/inspected all 43 PDF pages. Retain all 38 worked examples, 20 Your turn and 66 independent exercises, including twelve complete mixed multipart questions. Cambridge 9231 §2.5 is the scope authority; SME de Moivre/applications/roots pages provide explanation benchmarks only. Formulae and two calculation diagrams are real KaTeX/HTML; 27 geometric diagrams become 28 native responsive SVG files. Independent worked-example checks and 70 fresh-task checks supplement full-key tests. Proofs/sketches retain written reasoning and explicit named-result checks. Preserve the authored and private examination banks unchanged. [Source hashes and evidence](fp2-complex-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differential Equations owner review

Reviewed the complete matching MD/ZIP and all 55 PDF pages. Retain forty worked examples, 24 Your turn, 78 independent questions and twelve Stop and Think. Independently checked all forty worked solutions, all 102 source exercises and all 72 fresh tasks; the ledger has 385 exact assertions for residuals, data, roots, extrema and domains, distinct from grading-key tests. Correct product parentheses and use cot(x) on the interval containing pi/2. Existing cube-root differentiability restrictions remain. Cambridge 9231 section 2.6 defines scope; SME first/second-order, modelling and substitution pages are explanation benchmarks only. Live KaTeX/HTML replaces five procedural pictures; 33 native SVG geometry files retain the owner's colours. [Hashes and evidence](fp2-ode-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differentiation owner review

Owner Chapter03 MD/ZIP agree; all 38 source PDF pages reviewed. Retain 29 worked examples, 18 Your turn, 58 independent questions and nine Stop and Think. Independent symbolic ledger contains 328 assertions covering every example, all 76 source exercises and all 54 fresh tasks. Cambridge 9231 section 2.3/MF19 define scope; SME implicit, parametric, inverse, hyperbolic and series explanations were checked as benchmarks only. No confirmed source mathematical erratum. Formulas remain KaTeX, tables HTML, and geometric figures SVG. [Evidence](fp2-differentiation-owner-v1-20261206.md).

## 2026-12-06 — 9231 CRV reviewed manuscript

All 39 worked examples and 86 source exercises independently recalculated; all source text, solutions, probability gaps, exterior CDF branches, quantile order and simple multiple inverse branches retained. All 59 source PDF pages visually checked. Derived notation corrections are recorded without changing the owner's source. Formulae/steps are KaTeX, tables HTML and geometry native SVG. 30 Practice + 30 Review partners and ten matching one-page A4 sheets verified. See [review ledger](fs-crv-owner-v1-20261206.md). Commit: containing local implementation commit.


## 2026-12-06 — 9231 Inferential statistics reviewed manuscript

All 62 source PDF pages rendered/visually reviewed; complete manuscript and solution appendix checked. All 42 worked examples (38 numerical, four reasoning), 102 exercises (83 numerical, 19 conceptual), twelve checkpoints and 72 fresh tasks retained. Independent numerical fixtures and explicit reasoning-review entries distinguish mathematical checks from answer-key replay. Pooled, paired, known-variance/large-sample normal models and intervals follow Cambridge 9231 section 4.2/MF19. SME resources serve as clarity benchmarks only; AP unpooled/conservative-df rules are not imported. Corrected interval half-width and explicit trailing zeroes only in derived content. Formulae/steps are KaTeX, tables HTML, geometry native SVG. [Source hashes and ledger](fs-inference-owner-v1-20261206.md).


## 2026-12-07 — 9231 Chi-squared tests manuscript

Matched Markdown/ZIP and all 79 PDF pages reviewed. Retain 39 worked examples, 20 Your turn, 66 independent questions and ten Stop and Think checkpoints. Independently verify every worked example and exercise, 409 printed expected-count cells, 20 MF19 reference quantiles and all 60 fresh tasks; nine conceptual reviews are distinguished from numerical assertions. Cambridge 9231 section 4.3/MF19 governs final E >= 5, complete support, fitted-parameter constraints, whole-row/column pooling and no Yates correction. SME resources benchmark explanations only. Record the two valid pooling alternatives, tied largest Video contributions and positive-E condition without changing the source manuscript. Formulae/steps remain KaTeX, tables HTML, 33 diagrams native SVG. [Source hashes and evidence](fs-chi2-owner-v1-20261207.md).

## 2026-12-07 — Further Statistics, Non-parametric tests

Complete owner Markdown/72-page Review/ZIP reviewed, with byte-exact manuscript retention. All 39 worked examples and 86 source exercises are checked: 102 numerical models/arguments and 23 separate conceptual reviews. Exact sign/subset/pooled-allocation distributions, 947 source rank cells, 70 official MF19 entries and 16 independent enumerations corroborate the keys; all 60 fresh tasks also verify. Directional tails, equality, selected smaller group B, same-sample reflection, individual-statistic normal moments and inverse cutoffs are covered explicitly. No numerical source-answer error was found. Cambridge governs scope; source/benchmark availability and conventions are recorded honestly in [FS Non-parametric owner report](fs-nonparam-owner-v1-20261207.md). Live KaTeX, HTML tables and 30 native SVG panels retain the Arena design and supplied colours. Historical authored-bank verification passes 1,077 assertions. Commit: containing local implementation commit. No push/deploy.

## 2026-12-07 — Probability generating functions

Reviewed owner Markdown, 16-page PDF, Codex ZIP and interactive prototype. Covered all eight lessons and the diagnostic/mixed appendix. Independent computations cover all 190 automatic keys, 38 full written models and 30 examples; original bank verification remains separate. All formulas are KaTeX and tables HTML. Source SVGs are cropped/redrawn as geometry; four interaction types are native Arena components. Authored criteria are distinct from official MS. No source answer error was found; three formatting repairs and A4 diagram alignment are documented in the [PGF report](fs-pgf-owner-v1-20261207.md). All 90 prior bank records and immutable historical editions are retained. Commit: containing local implementation commit.

## 2026-12-08 — Circular Motion source and mathematics review

Read the complete supplied README, acceptance checklist, ten lessons, diagnostic, examples, bank and checker fixtures; verified 81 retained source hashes. Official Cambridge 9231 2026–2027 Version 5, printed p25 section 3.3 and MF19 p37 define scope. Retain all 21 source examples and add nine independently recomputed examples. Review covers horizontal linked particles and true radii, sphere/cone normal geometry, both bank-friction directions, arbitrary starting angle, signed rod/wire force, first-event physical feasibility, k=2/5 string thresholds, asymptotic k=4 rod motion, strict crest passing, release/projectile/re-tension and peg/strength limits. Section 3.1 applications are linked; 3.4/3.6 prerequisites are optional. All 227 additions are checked; normalized statements and model/parameter/target signatures find no duplicates, with 13 nearest historical model pairs manually reviewed. Eight proof/justification parts keep authored manual marking criteria. KaTeX, HTML and 47 SVGs replace no old valid bank material. [Detailed coverage and evidence](circular-owner-20261208.md). Commit: containing local acceptance commit. No push/deploy.
