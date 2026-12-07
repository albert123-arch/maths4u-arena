# Arena quality audit

Audit date: 22 November 2026. Local starting point: `f94fd02a`. Live observations and tests on the isolated database are recorded separately.

## Architecture and scope

- Next.js with site and Russian-language catch-all routes, React learning and workspace components and a shared API dispatcher. Public metadata, robots and sitemap are generated from the public inventory.
- Prisma and MariaDB store lesson and task versions, course follows, learning evidence, assignments, answers and teacher reviews. Published package receipts select the precise active bank version. Teaching layouts, diagrams and exact-answer keys live under `content/original` and `public/assets`.
- The public lesson combines Notes, Examples, Practice, Exam-style and Review. Older practice, legacy bank routes and A4 views are separate entry points. Answer checking and resource access run through the existing server, with independent device and signed-in evidence.
- Live sitemap returned 872 entries and the homepage returned HTTP 200. The package registry contains 140 packages, 699 lesson IDs in 13 courses and 24,744 questions. Book 2 is served through a separate catalogue.
- Reviewed the roadmap, content policy, lesson standard, November teaching audit and its 0580 follow-up. The requested Reaudit filename was absent from the repository, Downloads and attachments. The November Codex audit ZIP contains `Arena_Codex_Backlog_2026-11-22.json`, coverage and sample evidence.

## Confirmed problems and acceptance

| ID | Live route or component | Evidence and impact | Local correction |
| --- | --- | --- | --- |
| AQ-01 | `/courses/maths4u-0862-stage-9/topics/lower-0862-s9-compare-and-question#review` | The live page contains two elements with `id=review`. The learning navigation, URL fragment and checkpoint recovery can land in a theory subsection instead of the learner's review queue. | Give the investigation section a distinct anchor. Keep the existing `#review` entry to the queue. |
| AQ-02 | `QuestionSupport` on Stage 9, Pure 1 and 0606 lessons | In HTML, Hint, Worked solution and Marking guidance point to missing IDs until opened. Keyboard and assistive-technology clients cannot resolve these controls in the initial state. | Keep empty hidden panels mounted, retain authorization and fetch content on demand. |
| AQ-03 | Login, account menu and legacy practice | Reproduced a lost `view=legacy#practice` when switching to short answers on the Pure 1 composite functions page. Account and bank sign-in links discarded the lesson or selected question. | Keep local return destinations with the query and fragment, preserve the current view and support Back and Forward across activity and chapter state. Account switches reuse the destination from the auth form. |
| AQ-04 | Legacy topic and malformed public URLs | A legacy Advanced GCD topic resolved with self-canonicals under unrelated and nonexistent course slugs. Malformed suffixes of topic and library routes returned indexable duplicates. | Verify a route's exact shape and resolve public aliases to their owning topic. |
| AQ-06 | Lesson navigation and 9709 Statistics 1 back-to-back diagrams | Navigation after Review stopped at the old work links. At 390 px the lesson put ten fitting equations in the tab order while a wide example table had no explicit focus target. | Link to the following lesson beside Review. Keep wide tables and display equations keyboard-scrollable when the content exceeds its available width. |
| AQ-07 | Programme search and public metadata | Code searches placed inherited matches before the course. The 51-route live guest sample had `og:title` without an image. | Rank syllabus codes and exact titles, announce each course once and add a shared preview image with descriptive page metadata. |
| AQ-09 | Public discovery, language availability and course catalogue | On the isolated database the course query rechecked public task criteria for the same lessons, and course catalogue selected an unused task count per lesson. English-only public shapes fetched all Russian availability. | Apply the same visibility test in the selected lessons, discard empty courses, skip provably unnecessary translation reads and remove the unused catalogue count. Verify complete role payloads and the Russian URL set. |

The older audit already recorded fixes to Stage 7 mixed numbers, the theory-checkpoint Review loop, programme discovery, 0580 graph activities and the prior 0606 bank. These are regression targets. The local calculus revision is a separate commit from the latest deployed release.

## Earlier audit reconciliation

| November ZIP IDs | Status and evidence |
| --- | --- |
| A01–A03 | The corrected force answer, checkpoint-to-Review loop and reproducible t-test are present. Ran existing answer and Review checks and re-ran independent 9231 inference verification. |
| A04–A08, A17, A19 | Previous stage fixed angle examples, practical graphs, views, rotations, data displays, probability trees and Pythagoras diagrams. This pass verified package assets and re-ran 0580 diagram and answer scripts. See the [teaching audit report](../ARENA-TEACHING-AUDIT-REPORT-20261122.md) for the individual diagrams and activities. |
| A09–A16, A20 | Previous stage corrected the sampled Further and 9709 diagrams and generated notation. No missing referenced assets or unrendered command fragments were found in the registry scan. Diagram interpretation and phrasing still need independent editorial review beyond the sampled items. |
| A18, A21 | The source has quantity- and age-dependent response guidance. Eight Stage 7 probability fields still had generic labels, now replaced with the actual quantities. Five Normal distribution topics have structured study sessions. Exact, rounded and mixed-number regressions passed. |
| A22 | Cambridge levels appear on the homepage. Browser navigation from the level selector through course and chapter to a real topic passed at both widths. |
| A23 | The Further Statistics preparation route was present but its Paper 6 match was too general. The follow-up identifies actual links and remaining preparation by syllabus section. |
| A24 | The four originally cited lessons now have distinct sample worked examples. Current registry scan found and corrected three other exact duplicate example prompts. Near-duplicate banks remain an editorial sampling item. |

See [execution backlog](arena-fix-backlog.md), [content review](arena-content-review.md), [SEO and growth](arena-seo-growth-plan.md) and [implementation history](arena-implementation-log.md).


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

Completed a source-bound review of all 56 existing archive cards. Confirmed incomplete support, incorrect stored algebra, 31 remaining raster MS, omitted continuation-page criteria and an HTML-validation defect affecting unescaped inequalities. All cards now have complete answers/solutions and text MS; existing native MS and source rows are preserved. Added authenticated revision-owned SVG support. Full evidence, source discrepancies and tested scope: [Rational functions stage](arena-fp1-rational-functions-20261205.md). Local commit title: Review FP1 Rational functions and digitise remaining mark schemes. No production mutation.


## FP1 Summation of series · 5 December 2026

Completed the local review of 71 existing archive cards: 185 complete answer groups, checked solutions and text MS. The remaining 43 raster MS are now 296 HTML rows, with the previous 28 native MS unchanged. Confirmed and corrected wrong infinite-sum signs, missing solution parts, strict-boundary handling and damaged radical OCR. All 71 source MS were compared to originals. [Source discrepancies, preservation and verification](arena-fp1-summation-series-20261205.md). Commit title: Review FP1 Summation of series and digitise remaining mark schemes. No push or production change.


## FP1 Matrices · 5 December 2026

Completed the local review of 25 existing archive cards. Added complete support for 23, preserving the two previously checked Q11 records and all four topic views. Transcribed 16 remaining MS into 201 HTML rows; nine existing text MS remain unchanged. Four source-confirmed statement repairs restore missing vector entries and radicals. Verified MS errata are recorded explicitly; marking allocations and original source files are retained. [Evidence](arena-fp1-matrices-20261205.md). Commit title: Review FP1 Matrices and digitise remaining mark schemes. No production changes.


## FP1 Polar coordinates · 5 December 2026

Completed the local review of all 66 existing cards: 200 complete answer groups, checked solutions and 40 remaining MS transcribed into 391 HTML rows. The 26 native text MS are unchanged. Source-confirmed statement repairs, exact paired SVG replacement and 63 reviewed private SVGs preserve original bank identities and progress. Original marking inconsistencies are documented explicitly. [Evidence](arena-fp1-polar-coordinates-20261205.md). Commit title: Review FP1 Polar coordinates and digitise remaining mark schemes. No production changes.


## FP1 Vectors В· 5 December 2026

Completed locally: 87 existing cards, 268 complete answer groups, checked solutions and 43 remaining MS transcribed into 449 HTML rows. The 44 native MS remain unchanged. Source-confirmed statement repairs and independently checked geometric/parameter cases preserve bank and progress. [Evidence](arena-fp1-vectors-20261205.md). Commit title: Review FP1 Vectors and digitise remaining mark schemes. No production changes.


## FP1 Proof by induction - 5 December 2026

Completed locally: 66 cards, 104 complete answer groups, checked proofs and 41 remaining MS transcribed into 356 HTML rows. The 25 native MS and one previously reviewed support card are unchanged. Seven source-confirmed statement repairs; whole Q11 alternatives retained. [Evidence](arena-fp1-proof-induction-20261205.md). Commit title: Review FP1 Proof by induction and digitise remaining mark schemes. No production change.

## FP1 Roots owner edition v3 - 5 December 2026

The owner requested eight replacement teaching lessons from the supplied v3 review while retaining the current site design, 62 original examination questions and the private Cambridge archive. Confirmed gaps addressed locally: the old four-lesson structure, missing self-study checkpoints for the new material, monic-form assessment and unavailable worked help after a failed complex check. Immutable originals and old training versions remain intact. [Scope, checking design and evidence](arena-fp1-roots-learning-v3-20261205.md). Commit subject: Rebuild FP1 Roots teaching from owner review v3.


## FP1 Rational functions: owner edition v2 - 6 December 2026

Implemented the owner-requested teaching replacement locally: ten lessons, all 35 source examples plus one supplement, 92 source checkpoints, 62 fresh practice/review tasks and ten A4 summaries. Site design preserved; graph colours follow the supplied files. Confirmed mobile-panel glyph loss was prevented by retaining shared SVG definitions; source example numbers remain visible. All 53 authored examination tasks and the closed archive are unchanged. [Scope, sources and evidence](arena-fp1-rational-learning-v2-20261206.md). No push or deploy.

## 2026-12-06 — FP1 Summation owner v2

Owner-approved Summation v2 is rebuilt locally: seven source-complete lessons; bounded exact rational expressions; existing examination questions and protected learner/archive tables preserved. See [verification](fp1-summation-owner-v2-20261206.md).

## 2026-12-06 — FP1 Matrices owner edition

Matrices owner edition: complete source mapping, exact ordered matrix input, native SVG geometry and readable independent matrix equations. Source A/B slips corrected; nonzero conditions explicitly checked. [Evidence](fp1-matrices1-owner-v1-20261206.md).


## 2026-12-06 — FP1 Polar and combined release

Polar owner edition addresses the exact exponential/log/pi input gap, retains non-negative-radius geometry and full question parts, and keeps the authored bank and private archive intact. [Detailed evidence](fp1-polar-owner-v1-20261206.md).

## 2026-12-06 — Partial chapter release with active archive navigation

Confirmed defect, high publication impact: `/admin/content-packages` rolled back a reviewed teaching edition because archive navigation recognised only notation revisions of its still-installed siblings. Reproduced the exact Polar-first state: Polar current, Rational/Summation/Matrices at their verified predecessors, archive navigation enabled. No half-imported batch was retained.

Correction: accept only the declared bank-revision predecessor with an exact current-catalogue hash, exact predecessor version/fingerprint and matching APPLIED receipt, and only in the existing course-scoped published-release path. Keep the archive navigation in place until all siblings are current; unknown versions, DRAFT states, modified catalogues and invalid receipts still fail closed. This does not grant notation-only mastery compatibility to replacement questions.

Verification: six tree tests pass, including partial-release orders, invalid fingerprints and receipts; actual loopback DB scenario with active archive and a Polar-first release passes and is completely rolled back. TypeScript/ESLint pass. Add the regression to Linux CI. Production deployment and application are checked separately. Commit subject: Allow reviewed chapter releases with active archive navigation.

## 2026-12-06 — Rational practice domain erratum

Confirmed while checking the live owner-edition release: eight new practice questions in lessons 3 and 10 accepted all real x despite a genuine pole at 1 or 2. Corrected the domain, answer and corresponding solution paragraph in a separate 1.1.1 revision. The original owner manuscript, immutable 1.1.0 release, 53 authored exam questions, lesson URLs, illustrations and marks are unchanged.

The release registry now retains the exact three-version Rational lineage. Unchanged task descriptors keep their original source version, and only eight task versions change. Apply guards accept only the prior receipt plus explicitly retired historical teaching records. Existing grades and guest evidence retain their original version and time; archived teaching evidence is excluded from new exercises.

Local verification: 35 focused regression tests pass. Semantic validation checks all 46 domains and 44 excluded poles/holes across 62 fresh tasks. Isolated apply creates zero identities, updates eight versions and skips 107 questions. All 155 task IDs, all old version contents, the 1.1.0 receipt and 21 protected table hashes are preserved; historical guest import and current rejection of the all-real domain pass. Test-only user/check rows were removed and the original protected hashes restored. Fresh production backup verified. Final browser sweep and publication follow; see [erratum evidence](fp1-rational-domain-erratum-20261206.md).


## 2026-12-06 — FP1 owner editions published and verified

All four reviewed editions are published: Rational 1.1.1; Summation, Matrices and Polar 1.1.0. Confirmed eight-pole-domain erratum corrected in immutable versions. All 74 native live desktop/mobile flows pass; all 21 protected row counts remain unchanged. See [publication evidence](fp1-polar-owner-v1-20261206.md).


### 2026-12-06 — Legacy guest-import preservation

The approved notation-only predecessor now resolves for guest imports while retaining the original version, task ID, date and result. Unknown versions or missing receipt aliases remain denied; public URLs and content are unchanged. Fifty-four focused regressions and two real loopback import fixtures pass, with all 21 protected hashes restored. Full predecessor CI 47584088581 is successful. See [verification](fp1-polar-owner-v1-20261206.md).


## 2026-12-06 — FP1 Vectors, local owner edition

Confirmed: the old checker could not accept three-variable plane equations or equivalent complete spatial parametrisations. Added opt-in exact spatial checks and ten complete owner lessons; fixed overlapping source labels and the parallel-line diagram. Source 94 checks, 60 fresh practice tasks, 29 geometry SVGs, ten A4 sheets. Old 84 authored exam objects and 124 task/version records are preserved. Local browser and isolated database checks pass. Publication is held by the owner's latest instruction; Induction waits for a replacement manuscript. Evidence and commit subject: [Vectors stage](fp1-vectors-owner-v1-20261206.md).

## 2026-12-06 — FP1 Induction owner v2, local only

Revised owner source received and fully integrated: eight lessons, 24 worked examples, 74 source checkpoints and 48 fresh practice/review tasks. Corrected three confirmed source slips in divisibility wording and matrix names. Complete proofs remain available separately; named-result checks do not claim to grade the whole argument. Existing design, 30 authored exams, closed archive and prior learner evidence are preserved. Seventy-six focused tests, desktop/mobile flows, one-page A4 checks, production build and isolated preservation pass. [Stage evidence and commit subject](fp1-induction-owner-v2-20261206.md). Publication remains on hold.


## 2026-12-06 — FP1 Vectors and Induction published

Published the reviewed FP1 Vectors and revised Induction editions under the owner’s latest instruction. All 18 lessons and 18 A4 pages pass live desktop/mobile checks; 168 source checks and 108 practice keys pass. No confirmed release defect remains in this scope. [Publication evidence](fp1-vectors-induction-publication-20261206.md). Source commit: 55e2db48 (Vectors: 9d6bf917).


## 2026-12-06 — FP2 Hyperbolic archive, local only

Confirmed and fixed locally: incomplete whole-question FP2 Hyperbolic support, three printed-source MS typography defects and the unrecognised Partial Marks heading. Eight cards now have 17 complete answer groups and source-compared native MS. [Evidence](arena-fp2-hyperbolic-functions-20261206.md). Commit subject: Review FP2 Hyperbolic functions and verify native mark schemes.


## 2026-12-06 — Hostinger cold-start availability

Confirmed high-impact cold-start defect: Hostinger exits idle workers after 300 seconds and the old gate returns bare 503 JSON to the first page. Added bounded safe-page waiting and retryable HTML fallback; API/write readiness remains closed. Fourteen HTTP regressions, focused startup/archive tests and standalone artifact validation pass. [Evidence](arena-availability-20261206.md). Actual ChatGPT tool access is a separate unresolved observation pending post-release verification.


## 2026-12-06 — Availability and Hyperbolic publication verified

Published source d8beb4a1 plus availability fix 61728628. Hostinger Completed / Current; full Linux CI successful. All 140 chapters pass (179 public HTTP checks); eight private Hyperbolic cards pass 24 support-panel checks. Preserved 20 unaffected hashes and 24 counts. Actual ChatGPT fetch remains unverified and still returns its generic inaccessible result. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — FP2 Hyperbolic owner v2

Confirmed local update: owner FP2 Hyperbolic v2, eight complete lessons and functioning separate self-study help. 76 source checks and 48 new-data tasks verified; all 50 authored exams preserved.


## 2026-12-06 — FP2 Matrices 2 owner v2

Confirmed local update: complete owner FP2 Matrices 2 v2. Ten lessons, 40 worked examples, 107 source checks and 60 fresh practice/variant tasks. Two-dimensional eigendirections accept every nonzero multiple. All 70 existing authored exams remain unchanged.


## 2026-12-06 — FP2 Integration owner review

Integration owner edition implemented locally: all 12 lessons and 43 worked examples retained, 114 source checkpoints, 72 fresh Practice/Review tasks and 45 native SVG panels. Preservation rehearsal and focused tests pass; final browser/print results in the linked report. [Evidence](fp2-integration-owner-v1-20261206.md).


## 2026-12-06 — FP2 Complex Numbers owner review

Confirmed scope gap: the baseline five-topic teaching edition is shorter than the owner's ten-lesson review. Replace only its short teaching content with the complete manuscript, native geometry, exact checks, Practice/Review and A4; preserve all 59 authored examination tasks and the private archive. Local implementation verified: 45 selected tests, 60 API flows, 20 desktop/mobile lesson runs, ten one-page A4 sheets and unchanged hashes for 21 QA tables. No live-site writes. [Evidence](fp2-complex-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differential Equations owner review

FP2 Differential Equations owner edition implemented locally: twelve full lessons, forty worked examples, 114 source checks, 36+36 fresh tasks and twelve A4 sheets. Confirmed corrections: undefined reciprocal-tangent notation at the supplied pi/2 initial point, two lost product parentheses, three clipped SVG edge strokes and two narrow-screen formula-reference tables. All are fixed and verified. Preserve all 69 authored exams, five existing topic URLs, the private archive and progress. Production-build desktop/mobile, API, print and protected-data checks pass. No push/deploy. [Evidence](fp2-ode-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differentiation owner review

Confirmed local gap: FP2 Differentiation still had six teaching lessons. Implemented the complete nine-lesson owner edition, retaining all 29 examples and 85 source checkpoints. Corrected five clipped SVG drawing viewports and matched every A4 illustration to its example. Preserve all 77 authored examination tasks, six existing URLs, the private archive and stored progress. [Evidence](fp2-differentiation-owner-v1-20261206.md).

## 2026-12-06 — FS continuous variables owner edition

Implemented the supplied full 10-lesson edition locally. Confirmed defects fixed: exact nonlinear log keys previously failed, three-significant-figure display 1.3 lacked the final zero, and one integrand needed grouping. All 38 authored exams, historical CDF corrections, private archive and progress retained. See [scope and evidence](fs-crv-owner-v1-20261206.md). Commit: containing local implementation commit.


## 2026-12-06 — FS Inferential statistics owner edition

Complete twelve-lesson owner edition implemented locally. Confirmed medium-impact converter defect: ordinary prose and graphs after MF19 inset boxes were lost; an opt-in fix preserves all three affected tails and leaves the committed CRV output identical. All 42 examples, 114 source forms, 36+36 new Practice/Review tasks and 34 native SVG diagrams retained. Preserved all 67 authored examination tasks, old editions, private archive and progress. Final verification tracked in the [chapter report](fs-inference-owner-v1-20261206.md). Commit: containing local implementation commit.


## 2026-12-07 — FS Chi-squared tests owner edition

Complete ten-lesson manuscript replaces only the former four-lesson teaching edition. All 39 worked examples, 96 source forms, 30+30 fresh Practice/Review tasks and 33 native SVG figures are retained or implemented. Confirmed clarifications cover alternative valid pooling, tied largest contributions and the positive-expectation condition. Authored exams, archive and progress are preserved. Local-only verification and evidence: [chapter report](fs-chi2-owner-v1-20261207.md). Commit: containing local implementation commit.

## 2026-12-07 — FS Non-parametric tests owner edition

Confirmed local improvements for /courses/maths4u-9231-statistics/chapters/non-parametric-tests: all ten supplied lessons, 39 examples, 96 source forms, 30+30 fresh Practice/Review tasks and ten A4 sheets implemented. A confirmed 375 px overflow in the two-sided sign-tail table is fixed with an equivalent two-line definition, without smaller fonts. An immutable opt-in 3 s.f. descriptor fixes rejection of legitimate rounded large variances without widening historical tolerances. Strict throwing KaTeX checks catch unknown commands that the error-class check alone misses. All 27 authored exam tasks remain intact; only 32 older teaching tasks retire reversibly. Evidence, complete mathematical coverage and actual verification: [FS Non-parametric owner report](fs-nonparam-owner-v1-20261207.md). Commit: containing local implementation commit. No production publication.

## 2026-12-07 — FS PGF owner edition

Complete local eight-lesson owner edition for /courses/maths4u-9231-statistics/chapters/probability-generating-functions. Retains all 30 examples and 55 source forms; adds 228 owner tasks while preserving all existing 90. Confirmed source defects: three broken inline-math delimiters. Confirmed print-review defects: two diagram/example mismatches. Both categories are corrected. Symbolic PGF checking and native explorations are opt-in; no private-archive or historical-key changes. Verification and evidence: [PGF owner report](fs-pgf-owner-v1-20261207.md). Commit: containing local implementation commit. No push/deploy.

## 2026-12-08 — Circular Motion owner edition

Local-only update of /courses/maths4u-9231-mechanics/chapters/circular-motion, Cambridge 9231 section 3.3. Confirmed high-impact defects fixed: physical unit input rejected correct squared-speed spellings; dark-theme SVG labels were unreadable; long lab equations clipped on a 360 px viewport; an invalid strength branch continued past capture. Scoped corrections preserve old bank descriptors and other chapter content. All ten owner lessons, 227 new tasks, 47 SVGs, ten native explorations and ten A4 sheets are integrated. All 103 old tasks, prior immutable versions and 21 protected table checksums are unchanged; historical test-student progress is verified. No unresolved blocking chapter defect remains. [Evidence and acceptance](circular-owner-20261208.md). Commit: containing local acceptance commit. No push/deploy.
