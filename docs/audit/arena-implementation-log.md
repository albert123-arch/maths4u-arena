# Arena implementation log

Local branch `audit/arena-learning-20261122`. The starting commit is `f94fd02a`. Releases and website observations are separate from local verification. The isolated preview at `http://127.0.0.1:3127` uses a rehearsal database already restored from an Arena backup.

## Stage 1 · Stabilise Review and question-support controls

Confirmed two live defects before editing. The Stage 9 investigation heading now has its own fragment, and `#review` remains the learning queue. Empty, hidden support panels now match their controls while closed. Resource fetching remains on demand.

Verification covers the exact conflicting fragment, unique DOM IDs, hidden and empty initial panels, keyboard activation, loaded guidance, collapse and focus at 390 and 1280 px.

Commit: `f3139571`, `Fix lesson Review anchors and support accessibility`.

## Stage 2 · Check course packages and repair worked examples

Checked 140 packages, 699 lessons, 8,825 interactive checkpoints and 24,744 bank questions. Independent verifiers ran for 9709 Pure 1 and Statistics 1, 9231 and four IGCSE chapters. The package checks and independent mathematical coverage are recorded separately in the [content review](arena-content-review.md).

Corrected incomplete or repeated worked examples in IGCSE recurring decimals, Additional Mathematics counting and series and Further Pure 2 hyperbolic graphs. Each edited example was checked on the isolated preview, including 390 and 1280 px and the corresponding A4 routes.

Commit: `2ae5d8cf`, `Repair incomplete and repeated worked examples`.

## Stage 3 · Retain practice and account destinations

Kept local return destinations on the account menu, signup and login forms, course sign-in and direct question practice and bookmark links. Protected routes keep their query and fragment. Plain course signups still take the learner to their dashboard once courses are chosen.

Notes, multiple choice, short answers and written practice now preserve `view=legacy`, filters and fragment. Changing modes clears pagination and the prior mode's pinned review task. The selected mode follows Back, Forward and reload. The chapter state follows navigation on older course routes too.

Six targeted unit tests passed. At 390 and 1280 px, the local browser verified mode switching, chapter changes, Back, Forward, reload and the auth destination. Mocked login and signup responses exercised the form submission return without writing new accounts. Earlier practice and revision returned HTTP 200 with the expected practice anchor or A4 controls.

Commit: `a5231f30`, `Preserve learning routes through sign-in and practice`.

## Stage 4 · Complete two missing prompts

Rewrote an incomplete vertical tangent prompt in 9231 FP2 and the AP/GP starter E04 in 9709 P1. Independently checked the tangent equation, AP and GP solutions and proof. On the local preview at 390 and 1280 px, the vertical tangent example expanded and E04 showed the three correctly weighted parts with its existing solution. Identifiers, marking criteria and quick checks remain compatible.

Commit: `9bc27e10`, `Make tangent and sequence prompts self-contained`.

## Stage 5 · Repair public discovery and crawl signals

Checked 51 representative live URLs and parsed the full sitemap. Public legacy aliases now point to the owning course and retain query state. Unsupported route suffixes return 404. Search ranks 9709 paper names and syllabus codes above lesson context matches. Course and directory metadata and share previews were updated.

Removed redundant reads in public discovery, language eligibility and catalogue counts. Ordered discovery output stayed identical for all 14 public courses and 705 lessons. Paired rehearsal timings fell from 57.0 s to 0.34 s and 42.1 s to 0.30 s for that database query. All nine complete catalogue payload comparisons matched across guest, student, teacher, admin and archive cases. The guest course directory median fell from 1.96 s to 1.60 s in that fixture. These are local query measurements.

Seven metadata and discovery tests, targeted ESLint and three browser scenarios passed, including 390 and 1280 px. The local and live sitemap URL sets matched exactly at 872, and all three Russian canonicals and alternates were confirmed. The [90-day growth plan](arena-seo-growth-plan.md) states how to measure organic discovery and learning completion. Search Console and field Core Web Vitals remain unavailable for the baseline.

Commit: `a728968a`, `Improve Arena public discovery, search and crawl paths`.

## Stage 6 · Improve keyboard reading and lesson progression

Display equations and maths tables enter the keyboard tab order only when they have horizontal overflow. Size and content changes update those targets. The learner can advance from Review to the next lesson, with a chapter or course link at the end. Long titles wrap on smaller screens.

The keyboard test moved the scroll position of a wide equation and an example table. It also checked fitting content after resizing. The 390 and 1280 px journey followed the homepage to 9709 Pure 1, Functions and the inverse lesson. A wrong domain answer entered Review, the independently corrected answer cleared the entry, the A4 print controls worked, and the next lesson opened. Three actual browser print samples from Pure 1, Statistics 1 and 0606 each exported one A4 page with the answer check, examination tip and footer.

A static scan of 27,422 generated anchors across 704 study entries found no remaining duplicate anchors in the scoped templates. A read-only comparison of 20 rehearsal tables matched the post-calculus baseline, including user accounts, classes, assignments, progress, answers, reviews and presentations.

The combined pass passed 74 focused unit regressions, another 58 student and teacher workspace and permission tests, and eight Playwright cases. ESLint and scoped TypeScript checking passed. The legacy fixture-specific tests require their own preloaded database schemas and were outside the verified automated set.

Commit: `c4b3418f`, `Make lesson maths scrollable by keyboard and link the next topic`.

## Stage 7 · Make prerequisites and answer quantities explicit

Reconciled A01–A24 from the earlier ZIP with the current lessons and published verification. The two remaining concrete navigation and labelling gaps concerned Further Statistics and Stage 7 probability. The Further Statistics page now maps the five Paper 6 groups to actual Arena lessons and names the additional preparation needed. Each Stage 7 field now identifies its probability or outcome count. Prompts and grading keys are unchanged. [9231 syllabus](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf) · [9709 syllabus](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf)

The five groups and their links passed at 390 and 1280 px, and all 11 unique targets returned HTTP 200. All eight checked answers were accepted at each width with their new accessible labels.

Commit: `9be3ed8e`, `Clarify probability answers and Further Statistics prerequisites`.

## Stage 8 · Correct and rehearse the Book 2 proofs

Reviewed the full public Advanced GCD Problems set of 20 bilingual problems. Corrected a missing parity argument, zero-modulus arguments and implicit integer domains. A guarded dry run produced an exact plan for one lesson version and six task versions. Applying it on the isolated preview left earlier versions, four work references and two practice records intact. Re-running with the current fingerprint did not add versions.

Two unit tests cover stale and duplicate text fragments, idempotency and boundary cases. Independent model checks passed 12,258 assertions. Browser checks passed for all six English and Russian public routes at 390 and 1280 px. All 80 gated hint and solution responses rendered. The final read-only comparison matched all 20 rehearsal tables after accounting for the six Book 2 task versions.

Run `node --import tsx scripts/content/revise-book2-gcd.mts <isolated-env>` to obtain the local dry-run fingerprint. Repeat with `--apply=<fresh fingerprint>` to apply to that isolated test database. Production data requires a separate approved release.

Commit: `80e22a8e`, `Correct Book 2 GCD proofs with versioned bilingual revisions`.

The final local pass covers 134 focused Node tests, eight retained browser regressions and the additional Stage 7, Further Statistics and Book 2 walkthroughs. The live audit was read-only. The remaining independent editorial coverage and unavailable search metrics are tracked in the [backlog](arena-fix-backlog.md) and [growth plan](arena-seo-growth-plan.md).

## Follow-up · Compact public navigation

The desktop and mobile lesson pages now share one keyboard-operable lesson selector. At 375 px, mobile breadcrumbs use the syllabus code and chapter title. Five sticky lesson links fit without clipping, and compact value tables fit the reading column. Wider mathematical content retains keyboard scrolling.

The public catalogue uses compact cards with lesson totals. Course pages place the back link first, group chapters in a full-width desktop grid and show the selected chapter's lessons below. The repeated guest banner is gone. Guest navigation omits Practice, while lesson practice and the public question bank keep their existing URLs.

The shared language control opens an exact counterpart when it exists. Otherwise, the Russian materials entry resolves an available direction from the published catalogue. It creates no additional translated lesson URLs or language alternates. The footer links to learning levels, account help and the new About page with the existing support address and privacy information. Sign-in keeps its original return target, and username guidance appears only at registration. A returning guest sees one Continue card linking to the last available lesson.

On the isolated preview, browser checks at 375 and 1280 px covered the 0580 lesson, course grid, guest return and language navigation. The six-column value table fit on mobile. The selected 38th chapter of 0580 remained visible after reload. The learner journey opened the A4 sheet, corrected an answer and continued to the next lesson. The sitemap still lists 872 URLs, including three Russian pages.


## Archive follow-up · Separate support and resize diagrams · 5 December 2026

Confirmed that the archive's Solution button fetched and displayed both the worked solution and MS. Replaced it with independent Answer, Hint, Solution and MS toggles, with one selected panel per question. Answers are read from explicit existing summaries or complete saved version answers; hints are shown only when a saved hint exists. Selected resources use distinct grant-checked API routes and are fetched on demand. No stored question text or educational records are rewritten.

Added compact diagram limits, per-card size controls and a keyboard-operated zoom dialog. A mobile browser check caught a first-step shrink that did not change a width-constrained image; corrected the responsive limits and verified an immediate decrease at both widths.

The production build, TypeScript compilation, targeted lint and 20 Node tests passed. Browser verification at 375 and 1280 px covered separate API requests, exclusive panels, conditional Hint, SVG shrinking/reset/zoom, Enter/Space/Escape, focus return, unique IDs, control targets and page width. API checks confirmed active scoped access and denial for guests, ungranted users, other syllabuses, expiry and revocation. The temporary local hint and grant fixtures were restored, and all 12 protected-table counts matched the baseline.

The [archive implementation notes](../ARENA-INTERNAL-EXAM-ARCHIVE-20261122.md) describe the data sources and exact limits. Local implementation only: no push, deployment, production writes, new variants or resumed digitisation.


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


Verified results: 38 focused unit/database tests plus the all-65 offline browser regression passed (39 total). The offline regression checked 375/768/1280 px; the application rehearsal checked all 65 API bodies and twelve cards at 375/1280 px. Production Webpack/TypeScript build, exact-code ESLint and diff checks passed. The final preservation report confirms twenty protected table counts and three original-content CRCs unchanged, with 117 support revisions. The MS renderer also explicitly rejects otherwise permitted raw images; approved diagram placeholders retain their grant-checked serving path.


## FP1 Q11 topic alternatives · 5 December 2026

Completed the confirmed AQ-16 case locally: the two November 2014 /11 and /12 Q11 records have Roots-only and Matrices-only topic views with matching complete Answer, Solution and MS. Past Papers retains both full alternatives. Explicit source-bound selections are stored as four additive view revisions, sharing the original question IDs; only two Matrices topic links are added. The owner review HTML is updated.

43 focused unit tests and the real transactional database integration passed, followed by six API contexts, all four topic views at 375/1280 px, offline comparisons and the full 65-question API/twelve-card browser regression. Source/support guards, rollback, idempotency, grants, marks filters and context navigation passed. Nineteen protected-table counts, three original-content CRCs and all 117 existing support revisions remain unchanged; the only existing-table delta is the intended two topic mappings.

Local commit title: `Separate FP1 alternatives by topic while preserving full papers`. [Detailed implementation, migration, evidence and remaining scope](arena-fp1-topic-alternatives-20261205.md). No push, deploy or production writes.


## FP1 Rational functions: checked support and MS · 5 December 2026

Completed the next chapter locally: 56 existing cards, 211 whole-question answer groups, checked worked solutions and text MS throughout. Transcribed the remaining 31 MS into 376 HTML rows and preserved the earlier 25 native MS. Added private revision-owned SVGs without changing immutable source rows or the schema. Independent symbolic/expected-result checks: 375.

49 focused tests, two isolated import integrations, all-56 support API checks, desktop/mobile application cards, all-56 offline cards and three-width MS readability checks passed. The prior Roots/Matrices/full-Q11 regression also passed. Twenty protected table counts, three original-content CRCs, previous support/topic-view revisions and mappings remain intact. Build, TypeScript, lint and diff checks passed.

Commit title: Review FP1 Rational functions and digitise remaining mark schemes. [Detailed source discrepancies, preservation, private package locations and verification](arena-fp1-rational-functions-20261205.md). No push, deployment, production changes or maths4u.sbs writes.


## FP1 Summation of series: checked support and MS · 5 December 2026

Completed locally: 71 cards, 185 answer groups, checked solutions, 43 source-faithful MS transcriptions (296 HTML rows), and 28 unchanged native MS. Added the narrow-screen Part Marks code-cell correction. Source tables use HTML, all mathematical working uses KaTeX.

The local rehearsal preserves 20 protected table counts, three source CRC sums, all 207 preceding support revisions, four topic-view revisions and original mappings. 178 additive review revisions include the initial support, MS and later editorial corrections. Guarded import integrations, all-71 API checks, sampled desktop/mobile application checks and offline reviews are recorded in the [detailed evidence](arena-fp1-summation-series-20261205.md). No push, deployment, production write or maths4u.sbs change.

Commit title: Review FP1 Summation of series and digitise remaining mark schemes.


## FP1 Matrices: checked support and MS · 5 December 2026

Completed locally: 25 cards, 23 new complete support records, 16 newly transcribed MS (201 HTML rows), nine unchanged existing text MS and 261 question-linked mathematical checks. Restored four damaged statements and corrected verified MS typography without changing source files or mark allocations. The previous Roots/Matrices Q11 support and all four topic views are retained exactly.

Both guarded import integrations, 49 unit tests, all-25 API/application checks at 375/1280 px, offline checks and the three-width MS layout sweep passed. The existing Q11 regression also passed in six API contexts and both application widths. Twenty protected-table counts, three source CRC sums, all 385 previous support revisions and old mappings remain unchanged.

Commit title: Review FP1 Matrices and digitise remaining mark schemes. [Full evidence, private package paths and publication safeguards](arena-fp1-matrices-20261205.md). No push, deploy, production write or maths4u.sbs change.


## FP1 Polar coordinates: checked support and MS · 5 December 2026

Completed locally: 66 existing cards, 200 answer groups, 40 new text MS (391 HTML rows), 26 unchanged native MS and 209 mathematical checks. Added accurate private SVGs, missing given diagrams and narrowly paired raster replacement while retaining source files, versions, topic mappings and learner data. Original MS errata/conventions are documented.

Both isolated integrations, 50 unit tests, Node 22 Webpack build, all-card API/UI checks at 375/1280 px, offline checks, three-width MS layout and existing Q11 regressions passed. Twenty protected-table counts, three source CRC sums, all earlier support/view revisions and mappings are unchanged.

Commit title: Review FP1 Polar coordinates and digitise remaining mark schemes. [Full evidence and later-publication safeguards](arena-fp1-polar-coordinates-20261205.md). No push, deploy, production write or maths4u.sbs modification.


## FP1 Vectors: checked support and MS В· 5 December 2026

Completed locally: 87 cards, 268 answer groups, 43 new text MS (449 rows), 44 unchanged native MS, 867 mathematical checks. Source-confirmed repairs and documented ambiguities retain original files, versions, mappings and learner data.

Two isolated integrations, 50 unit tests, all-card API/UI at 375/1280 px, offline and three-width MS layout passed. Twenty protected-table counts, three CRC sums, all 667 preceding support revisions and four topic views unchanged. Existing validated standalone reused; no application code changed.

Commit title: Review FP1 Vectors and digitise remaining mark schemes. [Evidence](arena-fp1-vectors-20261205.md). No push, deploy, production write or maths4u.sbs modification.


## FP1 Proof by induction: checked support and MS - 5 December 2026

Completed locally: 66 cards, 104 answer groups, 41 new text MS (356 rows), 25 unchanged native MS and 168 question-linked mathematical checks. Retained one earlier support and restored seven source-confirmed statement transcriptions.

Both isolated integrations, 50 unit tests, all-card API/UI at 375/1280 px, all Topicwise contexts, offline review and three-width MS layout passed. Final fraction-format/guidance changes were rechecked for all 66 API cards and all 12 changed rendered cards; 54 other rendered card hashes unchanged. All 20 protected-table counts, three CRC sums, 798 preceding support revisions, four topic views and mappings unchanged.

Commit title: Review FP1 Proof by induction and digitise remaining mark schemes. [Evidence](arena-fp1-proof-induction-20261205.md). Content-only; no push, deploy, production write or maths4u.sbs change.

## FP1 Roots teaching rebuilt from owner review v3 - 5 December 2026

Implemented locally: eight lessons, 24 worked examples, 53 formative checks, 32 primary/fresh-variant pairs and eight A4 summaries. Added opt-in monic-form checks and worked-solution help after an attempt/hint; assisted results remain distinct from independent success. No CSS or typography changes.

The owner-approved 32 old training checks are retired reversibly; all 62 original examination question objects, old versions, stable lesson URLs and the Cambridge archive are retained. The guarded local dry run/apply/reapply verified 21 protected-table snapshots, zero updated originals and zero-write repeat import. Old published theory remains selected until new data is applied. [Full evidence and remaining publication step](arena-fp1-roots-learning-v3-20261205.md). Commit subject: Rebuild FP1 Roots teaching from owner review v3. No push, deploy, production write or maths4u.sbs change.

Owner follow-up: reset practice progress for the replaced tasks. The reset is bounded to the explicit 32-task list; task versions, original tasks, other-course progress, submitted work and grades remain intact. A rolled-back local fixture verified the exact boundary.

Verification complete: 81 unit/regression tests, the rollback-only reset integration, final Webpack/TypeScript/lint checks, 64-task API sweep, all-lesson desktop/mobile forms, 390 px light/dark/SEO/access checks and eight visually checked one-page A4 sheets passed. Source files and all 21 QA protected-table snapshots remain unchanged; the QA copy has no old retired-task checks to reset.


## FP1 Rational functions teaching rebuilt from owner review v2 - 6 December 2026

Implemented ten complete lessons, 36 worked examples, 92 source checkpoints, 31 primary/fresh-variant practice pairs and ten A4 sheets. Preserved the site's design and the owner's graph colours; graph panels remain readable on phones with their shared glyph definitions intact. A small shared heading correction displays authored checkpoint titles such as Stop and Think.

The 53 authored examination question objects, 81 old solution-asset placements, all old lesson URLs and the closed Cambridge archive remain intact. Only the named 40 training tasks are retired reversibly; prior immutable versions and other learner data remain. Guarded local import/reapply verified 21 protected-table snapshots, zero updated originals and zero-write reimport; the reset fixture rolled back.

Commit subject: Rebuild FP1 Rational functions teaching from owner review v2. [Detailed evidence](arena-fp1-rational-learning-v2-20261206.md). No push, deploy, production writes or maths4u.sbs changes.

Final Rational v2 verification: 43 unit/regression tests and the rollback-only reset integration passed; Node 22 Webpack/TypeScript/lint passed; 62-task HTTP checks, all 92 browser forms at 1280/375 px, ten final one-page A4s, 390 px light/dark and 40 final layout checks passed. All 92 worked-solution endpoints render cleanly. Regeneration is byte-identical; all 182 SVG references are valid; final 21-table snapshots and source files are unchanged. No publication performed.

Rational v2 final figure follow-up: corrected the three active plots in mixed question 10.5 by row/column, omitting an empty source subplot. Added whole-axis crop regression across all supplied figures, bringing the unit suite to 43. Rebuilt and checked the corrected solution at both widths and themes; 182 final SVG assets, protected data unchanged.

## 2026-12-06 — FP1 Summation owner v2

Implemented Summation owner-v2 locally, source SHA and full assessment coverage recorded. Exact rational-expression grading is opt in; old ratio descriptors retain their domain semantics. Isolated DB rehearsal preserves 21 protected-table snapshots and all historical task versions. [Implementation evidence](fp1-summation-owner-v2-20261206.md).

## 2026-12-06 — FP1 Matrices owner edition

Summation committed as 6ec90b69. Matrix edition implemented and rehearsed locally; 21 protected table snapshots preserved. New chapter retirement keeps historical learner evidence. Matrix source/desktop/mobile/print verification recorded in the [stage report](fp1-matrices1-owner-v1-20261206.md).


## 2026-12-06 — FP1 Polar and combined release

Matrices committed as a2189974. Polar owner edition implemented and rehearsed against the loopback QA copy. Added bounded exact constants and preserved Rational retired-task evidence for the combined release. Fresh Arena SQL backup verified; no production content write yet. [Detailed evidence](fp1-polar-owner-v1-20261206.md).

Final combined local gate: 47 regression tests, production Webpack/TypeScript build and all 74 desktop/mobile lesson flows pass. The fresh SQL export is verified. Publishing is authorised for Rational, Summation, Matrices and Polar; package application must preserve old authored questions and retired learner evidence. Deployment/live results are recorded separately from the push.

Linux release follow-up: replaced explicit any in the Summation/Matrix test helpers with typed source checks and missing-value assertions. The legacy Series regression now explicitly requests immutable 1.0.0, while new owner editions are checked separately. Full repository ESLint, TypeScript and 14 focused follow-up tests pass. Added all owner-edition and exact matrix/rational/constant tests to the Linux workflow. No application content, descriptors or database plans changed in this follow-up.

## 2026-12-06 — Partial chapter release with active archive navigation

Confirmed defect, high publication impact: `/admin/content-packages` rolled back a reviewed teaching edition because archive navigation recognised only notation revisions of its still-installed siblings. Reproduced the exact Polar-first state: Polar current, Rational/Summation/Matrices at their verified predecessors, archive navigation enabled. No half-imported batch was retained.

Correction: accept only the declared bank-revision predecessor with an exact current-catalogue hash, exact predecessor version/fingerprint and matching APPLIED receipt, and only in the existing course-scoped published-release path. Keep the archive navigation in place until all siblings are current; unknown versions, DRAFT states, modified catalogues and invalid receipts still fail closed. This does not grant notation-only mastery compatibility to replacement questions.

Verification: six tree tests pass, including partial-release orders, invalid fingerprints and receipts; actual loopback DB scenario with active archive and a Polar-first release passes and is completely rolled back. TypeScript/ESLint pass. Add the regression to Linux CI. Production deployment and application are checked separately. Commit subject: Allow reviewed chapter releases with active archive navigation.

## 2026-12-06 — Rational practice domain erratum

Confirmed while checking the live owner-edition release: eight new practice questions in lessons 3 and 10 accepted all real x despite a genuine pole at 1 or 2. Corrected the domain, answer and corresponding solution paragraph in a separate 1.1.1 revision. The original owner manuscript, immutable 1.1.0 release, 53 authored exam questions, lesson URLs, illustrations and marks are unchanged.

The release registry now retains the exact three-version Rational lineage. Unchanged task descriptors keep their original source version, and only eight task versions change. Apply guards accept only the prior receipt plus explicitly retired historical teaching records. Existing grades and guest evidence retain their original version and time; archived teaching evidence is excluded from new exercises.

Local verification: 35 focused regression tests pass. Semantic validation checks all 46 domains and 44 excluded poles/holes across 62 fresh tasks. Isolated apply creates zero identities, updates eight versions and skips 107 questions. All 155 task IDs, all old version contents, the 1.1.0 receipt and 21 protected table hashes are preserved; historical guest import and current rejection of the all-real domain pass. Test-only user/check rows were removed and the original protected hashes restored. Fresh production backup verified. Final browser sweep and publication follow; see [erratum evidence](fp1-rational-domain-erratum-20261206.md).

Erratum final local gate: all 74 desktop/mobile flows pass with current Rational 1.1.1. The historical retirement guard matches all 40 approved older records; unknown identities fail closed. The predecessor release passed complete Linux CI. Fresh backup is verified.


## 2026-12-06 — FP1 owner-edition publication verified

Hostinger d5150ff0 completed at 04:24 Asia/Tashkent; Rational 1.1.1 imported as 0 new identities, 8 new versions and 107 skips, then ALREADY_APPLIED with 115 skips. The other three editions remain Published. All 74 native live flows pass; 206 lesson-image occurrences load per width, console errors zero. The 21 protected production table counts remain identical after guest testing. The historical guest-version regression now preserves 1.0.0 and checks repeated migration; 65 release regressions and 6 consent checks pass locally (one test intentionally skipped). See [publication evidence](fp1-polar-owner-v1-20261206.md).


## 2026-12-06 — Original guest-version imports

Confirmed preservation defect: the multi-edition importer accepted complete saved editions, but could not resolve an older notation-only version that had an approved receipt and no separate runtime catalogue. Preserve the stored version for all compatible guest records, including notation-only editions. Resolve grading through either the exact immutable edition or an explicitly approved notation predecessor; map the original task version only through the existing receipt/fingerprint/task-ID/source-UID aliases. Public version lookup stays exact. Missing receipts and unknown versions are denied.

The importer retains the original content version, task version, result and chronology, rather than relabelling the event or regrading an old Rational domain with the new key. Repeated imports are idempotent. Current answers, course URLs, question identities, authored exams, archive access and task contents are unchanged.

Verification: 54 owner-edition and progress regressions pass, including newly introduced lessons with no historical evidence, approved notation-only sources, unknown versions, repeated storage migration and ownership markers. On the guarded loopback QA schema, an FP2 1.0.0 result and a Rational 1.1.0 result both import against their original task version and timestamp, repeat without duplicates, and reject an unknown source version. Both fixtures remove only their own temporary learner/checks and restore all 21 protected table hashes. Reports: .local/fp1-polar-learning-v1/legacy-guest-preservation.json and historical-domain-import.json.

The complete Linux release run for 0e4ae90d is SUCCESS (47584088581); its Hostinger build 01a24898-f92d-71ba-a563-d4b439682f0e completed at 04:49 Asia/Tashkent. All 37 public lesson and A4 HTTP checks, 127 SVGs, eight corrected domain checks, 24 help responses and the guest archive denial pass. This follow-up changes only the historical progress adapter and its regression expectations; it requires no content re-import or production data migration.


Final guest-reader regression gate: all 54 owner-edition/progress tests plus all 17 0606-bank and S1-Normal reader tests pass (71 total). Historical storage remains unmodified, returned events retain their original version and ownership markers, and a second read is idempotent. TypeScript and focused ESLint pass. Production compilation succeeds; the same compiled output is packaged with the installed npm CLI because the first manual build invocation lacked npm_execpath. No source rebuild or dependency-version change is needed for that packaging invocation.


Final artifact gate: the Node 22 production compilation/TypeScript build and packaging completed successfully. The artifact audit checked 33,447 files and found no local environment files, test fixtures or detected credentials. Commit subject: Preserve approved notation-era guest imports across FP1 releases. No content or database re-import is required.


## 2026-12-06 — Owner Vectors edition, local only

Rebuilt ten FP1 Vectors lessons from Chapter 06 with complete worked examples, 94 source checks, 60 fresh practice/review tasks, 29 reviewed SVGs and ten A4 sheets. Added bounded exact spatial checking and labelled affine answer grids. The isolated rehearsal preserves 21 protected tables and all 124 old question/version records; 84 authored exams are unchanged, 40 old teaching tasks are reversibly retired, zero progress records reset. Desktop/mobile flows, separate help, all source answers, fresh-task API requests, rendering and one-page A4 checks pass. Production build and focused lint pass. Evidence: [Vectors](fp1-vectors-owner-v1-20261206.md).

The owner's later instruction supersedes publication: do not push or update Arena. Proof by induction is intentionally unchanged until a replacement file is supplied. Commit subject: Rebuild FP1 Vectors from owner material with complete spatial answer checks.

## 2026-12-06 — FP1 Induction rebuilt from revised owner v2

Completed eight full lessons from the replacement Chapter 07 v2: all 24 worked examples and 74 source checkpoints, 48 fresh teaching tasks, native sequence SVG, semantic formula tables and eight A4 sheets. Corrected three documented source slips. Checks assess named mathematical results; complete proof comparison remains explicit, with separate worked help and paper-completion controls.

All 30 authored exam objects, immutable 1.0.4/1.0.3 editions and closed archive remain. Only 40 named old teaching identities are reversibly retired. The guarded local rehearsal creates 48, updates 0, skips 30 and resets 0 checks; stale plans fail and repeat import writes zero rows. Final verification preserves 21 protected table hashes and all 70 old question/version records apart from approved retirement metadata.

Seventy-six focused tests, ESLint, Node 22 Webpack/TypeScript/packaging, all 16 desktop/mobile lesson flows, 48-task API checks, additional paper-proof/keyboard/SSR/security checks and eight one-page A4 sheets pass. Regeneration is byte-identical. [Detailed evidence](fp1-induction-owner-v2-20261206.md).

Commit subject: Rebuild FP1 Induction from owner v2 with complete proof checkpoints. Local only: no push, deploy, production import or maths4u.sbs changes. The previous pending-source hold is resolved; the publication hold remains.


## 2026-12-06 — FP1 Vectors and Induction published

Pushed 9d6bf917 and 55e2db48 to main; Hostinger completed the source deployment at 11:10 Asia/Tashkent. Applied the two guarded 1.1.0 packages: 108 new teaching identities, 114 authored exam objects unchanged, 80 old teaching identities reversibly retired, zero progress resets. All 20 unaffected protected table hashes and all 13 backup StudyCheckEvidence rows match; additional genuine Polar activity is retained. Linux CI and live 36 browser flows pass. [Publication evidence](fp1-vectors-induction-publication-20261206.md). Source commit: 55e2db48 (Vectors: 9d6bf917).


## 2026-12-06 — FP2 Hyperbolic archive, local only

Completed FP2 Hyperbolic archive review: eight cards, 17 answer groups, eight already typed MS rechecked and three separate typography corrections. Added exact native-HTML/PDF/page proof and responsive Partial Marks support. Twenty-four unit tests, two isolated integrations, eight built-app API cases, 24 offline responsive card cases and Node 22 build pass. Bank and progress retained; no push/deploy. [Evidence](arena-fp2-hyperbolic-functions-20261206.md). Commit subject: Review FP2 Hyperbolic functions and verify native mark schemes.


## 2026-12-06 — Hostinger cold-start availability

Completed the local Hostinger readiness-gate correction; 14 HTTP cases pass, 28 archive/startup/diagnostic cases pass (one POSIX case deferred to Linux), focused lint and standalone artifact inclusion/audit pass. Fresh protected-state backup and 21 live table checksums recorded. Ready source predecessor d8beb4a1; deployment and separate ChatGPT recheck are next. [Evidence](arena-availability-20261206.md). Commit subject: Hold first Arena page requests through Hostinger cold startup.


## 2026-12-06 — Availability and Hyperbolic publication verified

Published d8beb4a1 and 61728628; Hostinger confirms current successful release, Linux CI 47621924938 is green. Reconciled source pins and applied 8 Hyperbolic support + 3 native-MS revisions; exact readback, 179 public HTTP checks and 24 private support panels pass. Preserved 20 unaffected checksums, all existing bank/source rows, grants, assignments, attempts and progress. Actual ChatGPT tool fetch remains a separately documented limitation. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — FP2 Hyperbolic owner v2

FP2 Hyperbolic v2 local stage completed: 31 focused tests, 48 API task checks, 16 desktop/mobile lesson runs and eight one-page A4 outputs. QA replay writes nothing; 21 protected table hashes unchanged. No push/deploy. Details: fp2-hyperbolic-owner-v2-20261206.md.


## 2026-12-06 — FP2 Matrices 2 owner v2

FP2 Matrices 2 v2 local stage: 51 focused tests including sibling/historical regressions, 60 API task checks, 20 desktop/mobile lesson runs and ten one-page A4 outputs. QA replay writes nothing; 21 protected table hashes and all old task versions unchanged. No push/deploy. Details: fp2-matrices2-owner-v2-20261206.md.


## 2026-12-06 — FP2 Integration owner review

Integration owner edition v1 added locally over package 1.0.1 as 1.1.0. QA creates 72 teaching tasks, skips all 109 authored exams, retires 48 old training identities reversibly and preserves 21 protected table hashes. Replay writes nothing. All 114 source checks, 72 task API flows, 24 desktop/mobile lesson runs and 12 one-page A4 sheets pass. Thirty focused tests pass. Reader tables and unequal SVG panels have targeted mobile verification. No push/deploy. [Evidence](fp2-integration-owner-v1-20261206.md).


## 2026-12-06 — FP2 Complex Numbers owner review

Local edition 1.1.0 over baseline 1.0.1: ten full lessons, 38 worked examples, 96 source checkpoints, 30 Practice families and 30 Review variants. Cartesian complex entry is opt-in and exact, with historical coordinate/vector semantics unchanged. Isolated QA: 60 creates, 59 authored skips, 40 reversible teaching retirements, zero old task updates; replay writes nothing. Old versions/mappings and 21 protected table hashes remain unchanged, including after guest browser tests. Forty-five selected tests, focused lint, production build, 60 API flows, 20 desktop/mobile lesson runs and ten one-page A4 outputs pass. Corrected only the owner SVG title's 3th/3rd typo and verified final asset hashes. Commit: local implementation commit containing this entry. No push/deploy. [Full report](fp2-complex-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differential Equations owner review

Local edition 1.1.0 over baseline 1.0.1: twelve full lessons, forty examples, 114 source checkpoints, 36 Practice families and 36 fresh Review variants. QA creates 72 tasks, skips all 69 authored exams, retires 40 teaching tasks reversibly and performs zero old-task updates. Replay writes nothing; historical versions/mappings and 21 protected table hashes remain unchanged. Fifty-nine distinct selected tests, focused lint, Node 22 production build/artifact audit, 72 API flows, 24 desktop/mobile lesson runs and twelve one-page A4 outputs pass. Corrected source product notation and padded three SVG viewports; final mobile reference tables retain every case without horizontal clipping. Commit: local implementation commit containing this entry. No push/deploy. [Full report](fp2-ode-owner-v1-20261206.md).


## 6 December 2026 — FP2 publication and mobile table follow-up

Published the five owner editions at package version 1.1.0 after Linux CI and a fresh Arena backup. Reproduced and corrected the Hyperbolic comparison-table cell spacing at 375 px without reducing formula or text size; 1280 px presentation remains unchanged. Scope, exact dry-run counts and verification limits: fp2-owner-release-20261206.md. Private release evidence remains under .local/fp2-owner-release-20261206.

## 2026-12-06 — FP2 Differentiation owner review

Local package 1.1.0 over baseline 1.0.1: nine lessons, 29 examples, 85 source forms and 27+27 new teaching tasks. Guarded QA import creates 54, skips 77 authored questions, reversibly retires 48 teaching tasks and updates zero old questions. All 125 old records and 21 protected table hashes verified; replay writes nothing. All 37 selected tests, focused lint, TypeScript and the final Node 22 Webpack build/artifact audit pass. All 85 source forms, 54 API task flows, 18 desktop/mobile lesson runs, 20 served SVG hashes and nine one-page A4 sheets pass; notes also render without JavaScript. Commit: the local implementation commit containing this entry. No push/deploy. [Evidence](fp2-differentiation-owner-v1-20261206.md).

## 2026-12-06 — FS Continuous random variables owner review

Local 1.1.0 over corrected 1.0.2: ten lessons, 39 examples, 96 source forms and 30+30 new training tasks. QA: 60 creates, 38 authored skips, 40 reversible teaching retirements and zero old-task updates; all 78 old records and 21 protected table hashes verified. 58 selected tests, lint, types, Webpack build, 60 API flows, 20 desktop/mobile lesson runs, 46 served SVG hashes and ten one-page A4 outputs pass. Exact log products/ratios and exact constants in explicitly approximate fields are supported without relaxing exact-only fields. No push/deploy. [Full report](fs-crv-owner-v1-20261206.md). Commit: containing local implementation commit.


## 2026-12-06 — FS Inferential statistics owner review

Local 1.1.0 over baseline 1.0.0: twelve full lessons, 42 examples, 114 source forms, 36 Practice and 36 fresh Review tasks. Guarded loopback QA import creates 72, skips 67 authored questions, reversibly retires 48 teaching identities and updates zero old tasks. All 115 old import/task/version records and 21 protected table hashes preserved; replay writes nothing. Three inset-tail omissions fixed without changing CRV's committed generated output. Selected 63 tests, lint, types, full build/artifact audit, 72 API flows, 24 desktop/mobile lesson runs, all 34 served SVG hashes and twelve one-page A4 outputs pass. Final preview reflects the A4/prompt-only refinements; all question keys are unchanged. Outcomes recorded in the [full report](fs-inference-owner-v1-20261206.md). Commit: containing local implementation commit. No push/deploy.


## 2026-12-07 — FS Chi-squared tests owner review

Local 1.1.0 over corrected 1.0.1: ten complete lessons, 39 examples, 96 source checkpoints and 30 Practice + 30 new-data Review tasks. Guarded loopback rehearsal creates 60 tasks, skips all 35 authored exams, retires 32 old teaching identities reversibly and updates zero old tasks. All 67 old records, immutable versions, mappings and 21 protected table hashes remain unchanged except permitted archival flags. Repeat import writes nothing. All 45 selected tests, lint, types, final build/artifact audit, 60 API flows, 20 desktop/mobile lesson journeys, 33 served SVG hashes and ten one-page A4 sheets pass. The final normal-A4 tip distinguishes specified and fitted parameters without changing question fingerprints. Full source/approximation/alternative-answer and preservation evidence is recorded in the [chapter report](fs-chi2-owner-v1-20261207.md). Commit: containing local implementation commit. No push/deploy.

## 2026-12-07 — FS Non-parametric tests owner review

Local edition 1.1.0 over baseline 1.0.0: ten full lessons, 39 examples, 96 source checks, 30 Practice and 30 fresh Review tasks. Guarded loopback rehearsal creates 60 tasks, skips 27 authored exams, reversibly retires 32 training identities and updates zero old tasks. All 59 old import/task/version records and 21 protected table hashes are verified; replay writes nothing. Source/manual/normal-table checks, 68 selected regressions, strict KaTeX, desktop/mobile reader/help/Practice/Review journeys and ten single-page A4 outputs are covered in [FS Non-parametric owner report](fs-nonparam-owner-v1-20261207.md). New 3 s.f. metadata is immutable and opt-in; existing exact fields and tolerance cap remain unchanged. The sign-tail mobile table is repaired without changing package fingerprint or typography. Commit: containing local implementation commit. No push/deploy.

## 2026-12-07 — FS Probability generating functions owner review

Additive 1.1.0 over baseline 1.0.1: eight lessons, 30 examples, 55 source forms, four native exploration types and eight A4 sheets. The supplied 70 MC, 120 SHORT and 38 written tasks join the unchanged 90-question bank. Added bounded exact PGF equivalence and a versioned practice-pool opt-in; historical semantics remain unchanged. Guarded rehearsal creates 228, skips 90, updates/retires zero and preserves all prior versions and 21 protected table hashes. Strict formula, original-bank, Practice/Review, responsive and print evidence: [PGF report](fs-pgf-owner-v1-20261207.md). Commit: containing local implementation commit. Local only; no push/deploy.

## 2026-12-08 — Circular Motion owner integration

Completed ten sequential lesson commits plus final acceptance: 30 worked examples, 46 study/diagnostic forms, ten native explorations, 47 SVGs and ten one-page A4 sheets. Additive 1.1.0 creates 227 questions and skips all 103 old records; no updates/retirements. Follow-up 1.1.1 changes only 20 new projectile application labels, preserving all 330 task identities and 433 prior immutable versions. Final repeat plan writes nothing, all 21 protected table hashes match and a dedicated historical QA student's answers/evidence/notes survive both revisions. Supplied QA: 3,535 assertions, 662 numerical comparisons, 141 browser checks. Native QA: 89 regression plus 19 versioning tests, 40 lesson views, 20 Practice/Review flows, four ten-explorer viewport/theme matrices, all 330 question API flows and 990 help requests. Final Node 22 Webpack/TypeScript/lint/artifact checks pass. [Full report](circular-owner-20261208.md) and [safe aggregate](circular-owner-acceptance-20261208.json). Commit: containing local acceptance commit. No push/deploy, production writes or changes to maths4u.sbs.
