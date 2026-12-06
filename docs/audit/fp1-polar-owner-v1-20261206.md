# FP1 Polar coordinates — owner edition, 6 December 2026

## Scope and sources

Owner instruction: finish Summation, Matrices 1 and Polar locally, check carefully, then publish the held Rational edition and these chapters on Arena through Hostinger. No changes to maths4u.sbs.

- Owner manuscript: `Maths4U_9231_Chapter05_Polar_Coordinates.md`; original SHA-256 `e97e9d06e4baa97ff079990782146849e2d0f3335e94eb5caf628b1a6725601e`.
- Normalised repository source: `polar-source-v1.md`, SHA-256 `e97e9d06e4baa97ff079990782146849e2d0f3335e94eb5caf628b1a6725601e`. Owner Downloads files are unchanged.
- Owner review PDF: 52 pages, SHA-256 `6153d8c8ce11e7550c2d7f9d09bea9186226cc2cc9441a63604a7f20eb3fa505`.
- Cambridge 9231 2026–2027, section 1.5, printed p.18: https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf . The non-negative-radius convention controls admissible angles and petal counts.
- Pedagogical comparison: Save My Exams polar calculus notes and regions: https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/polar-coordinates/polar-coordinates/calculus-with-polar-coordinates/ and https://cdn.savemyexams.com/pdfs/YONS.pdf . Generic negative-radius plots do not override Cambridge's convention. No third-party question or explanation copied.

## Implementation and confirmed gaps

Ten complete lessons retain the source theory, all 32 worked examples, 20 Your Turn, 10 Stop and Think and 64 independent exercises: 94 source checks. Separate Practice and Review contain 30 fresh primary/variant pairs. A sketch, argument or proof is completed on paper; each input explicitly checks a named mathematical result, and the full solution is available for comparison.

Confirmed checker gap: the old scalar parser could not accept an exact exponential/logarithm or a quotient with pi in the denominator. Added a bounded, opt-in constant descriptor saved with the immutable question. Equivalent pi rational functions, exponential expressions with the question's exact unit, and rational linear combinations of logarithms are compared symbolically. No eval, floating-point equivalence or new runtime dependency. Existing descriptors retain their semantics. Only the entry-format kind reaches the public client, never an answer key or a private exponential unit. Natural r and theta labels are accepted for the relevant scalar fields.

The cube-root dividing angle has an explicit cube-of-alpha checkpoint; its field is not mislabelled as alpha. Pole intersections, isolated admissible zeros, excluded negative-radius petals, vertical tangents, all area-boundary switches and the upper-half-plane restriction in mixed Q10 are retained. Mixed worked-example question parts are visible before revealing the solutions.

All source diagrams are native vector SVG, preserving the owner's colours. 70 unique source panels cover 66 manuscript references; repeated references reuse geometry only after byte comparison. Six fresh practice diagrams have their own correct numerical data. Formulae and solution steps remain KaTeX and tables remain HTML. Full source outer bounds preserve Polar legends; independent panels retain their complete axes. All native source panels were visually reviewed in six contact sheets.

Ten lesson-specific A4 sheets use the existing site and print styles. The site's fonts, theme, navigation and public/closed archive boundaries are preserved.

## Preservation and migration

Package 1.0.1 to 1.1.0: preserve all 63 authored exam objects byte-for-byte after schema parsing, all five old lesson IDs/keys, all historical task versions and mappings. Add five lessons and 60 fresh teaching identities. Reversibly retire only the 40 named old teaching tasks.

The combined release preserves old IndependentCheck evidence for Rational, Summation, Matrices and Polar. Retired questions do not establish mastery of the new identities. This supersedes the earlier optional Rational evidence reset; a rollback-only local fixture confirms that retired, new and retained-exam evidence all survives. Already-published Roots is unchanged.

Loopback QA rehearsal confirmed 21 protected table snapshots unchanged, all 103 old Polar records/versions/mappings preserved apart from named reversible retirement, zero updates to old authored exams, correct lesson order, stale dry-run rejection and zero-write repeat import. A temporary unused import fixture was reversed once while preparing final new practice geometry; it was guarded to the loopback test schema and required no work, answer or archive references. No production data was used as a disposable test fixture.

## Verification status

- Deterministic Python calculations independently verify conversions, extrema, every worked-example pathway and definite-integral results. Source coverage and checks are recorded in `polar-learning-v1-verification.json`.
- Exact-constant, source-content, matrix, rational-function, Roots and Rational regression tests pass; full keys, wrong answers, incomplete answers and professional rendering checked.
- Final Node 22 Webpack/TypeScript build and focused ESLint pass; 47 unit/regression tests pass. The full chapter browser sweep accepts all 94 source checks at 1280 and 375 px; all 60 fresh tasks pass correct, wrong, missing and separate-help API checks. No JavaScript/KaTeX errors, duplicate IDs, missing ARIA targets or page overflow.
- Additional 390 px light/dark, keyboard, assisted-checkpoint, SSR, metadata, sitemap and guest/archive checks pass. All ten A4 sheets print to one page and representative layouts were visually inspected. Native source geometry was reviewed in six contact sheets; fresh diagrams match the new data.
- Final isolated preservation recheck confirms all 21 protected tables, all 103 original task/version/mapping records and the current package fingerprint. A combined 37-lesson desktop/mobile release smoke is run before publication, followed by the same public guest flow on Arena.
- Local evidence: `.local/fp1-polar-learning-v1/`.

## Publication preparation

Fresh Arena-only export: `C:/Users/tash3/Downloads/arena-before-fp1-ch2-5-20261206.sql.gz`, 44,675,970 bytes, SHA-256 `4cea25334aff113eaec9430276be905579ba284c566f2a7bd133364b685a8146`. Gzip integrity, all 83 table structures, required data sections and complete SQL footer verified. Only the heavy `ExamArchivePaperDocument` data is excluded; its structure is included and this release never modifies that table. Other bank, account, work, progress and archive data is included.

Deployment and live checks remain pending until final local QA and the Polar commit are complete. The held Rational commit is a722644d, Summation 6ec90b69, Matrices a2189974.

## Final combined local verification

The final standalone build passes all 74 lesson flows: Rational 10, Summation 7, Matrices 10 and Polar 10, each at 1280 and 375 px. Every flow checks source formulas/geometry, one inline answer, worked help, primary Practice, a distinct fresh variant and Review. All 37 A4 endpoints return noindex, six natural exact-input browser checks pass, and the private archive remains denied to a guest. No runtime, formula, duplicate-ID, ARIA-target or horizontal-overflow error was found. Final report: `.local/fp1-polar-learning-v1/final-local-report.json`.

All four editions preserve retired-task learner evidence. Production plans must show zero updated existing authored questions and zero reset check records. Aggregate expected migration: 224 fresh teaching identities, 244 existing authored examination questions retained, 152 named old teaching identities reversibly retired. Package versions become 1.1.0; already-published Roots is unchanged.

Commit subject: Rebuild FP1 Polar coordinates from owner review with exact constants. Publication is explicitly authorised after this verified local stage; deployment and production application are checked separately from Git push.

Linux release follow-up: replaced explicit any in the Summation/Matrix test helpers with typed source checks and missing-value assertions. The legacy Series regression now explicitly requests immutable 1.0.0, while new owner editions are checked separately. Full repository ESLint, TypeScript and 14 focused follow-up tests pass. Added all owner-edition and exact matrix/rational/constant tests to the Linux workflow. No application content, descriptors or database plans changed in this follow-up.

## 2026-12-06 — Partial chapter release with active archive navigation

Confirmed defect, high publication impact: `/admin/content-packages` rolled back a reviewed teaching edition because archive navigation recognised only notation revisions of its still-installed siblings. Reproduced the exact Polar-first state: Polar current, Rational/Summation/Matrices at their verified predecessors, archive navigation enabled. No half-imported batch was retained.

Correction: accept only the declared bank-revision predecessor with an exact current-catalogue hash, exact predecessor version/fingerprint and matching APPLIED receipt, and only in the existing course-scoped published-release path. Keep the archive navigation in place until all siblings are current; unknown versions, DRAFT states, modified catalogues and invalid receipts still fail closed. This does not grant notation-only mastery compatibility to replacement questions.

Verification: six tree tests pass, including partial-release orders, invalid fingerprints and receipts; actual loopback DB scenario with active archive and a Polar-first release passes and is completely rolled back. TypeScript/ESLint pass. Add the regression to Linux CI. Production deployment and application are checked separately. Commit subject: Allow reviewed chapter releases with active archive navigation.


## Publication and live verification — 2026-12-06

All four owner editions are Published on Arena. Source commits: Rational a722644d, Summation 6ec90b69, Matrices a2189974, Polar 08a107ab. Release 072f8c11 completed on Hostinger and imported 224 new teaching identities while retaining all 244 authored exam questions, reversibly retiring 152 named old teaching identities and resetting zero check records. Every repeat dry run was ALREADY_APPLIED.

Live mathematical QA identified eight generated Rational practice domains that incorrectly included a genuine pole. Immutable release d5150ff0 corrects these as package 1.1.1 (zero new identities, eight new versions, 107 unchanged questions). Hostinger build 01a24882-a030-71d4-8b94-1eeb3e99df6a is Completed / Current, deployed at 04:24 Asia/Tashkent. The patch was applied via the authenticated Arena admin interface. Its repeat dry run reports ALREADY_APPLIED: create 0, new versions 0, skip 115. The other three packages remain Published at 1.1.0.

Fresh pre-patch backup: arena-before-fp1-rational-domains-20261206.sql.gz, 44,866,882 bytes, SHA-256 a80a8c27b93d64eeac9bc6a9ecd776b5dad9370c97de8870358da89d35c97de9. All 83 table structures and the SQL footer were verified; untouched ExamArchivePaperDocument data remains excluded. Both before and after all live guest checks, the same 21 protected production row counts are unchanged, including accounts, permissions, archive, assessments and progress.

The final native in-app browser sweep passed all 37 lessons at both 1280 and 375 px (74 flows). Each flow checked one source checkpoint, worked help, one primary Practice task, a distinct fresh variant and Review. All 206 lesson-image occurrences loaded at each width; no KaTeX errors, duplicate IDs, dangling aria-controls or horizontal page overflow were found. The browser was verified to be a guest, and the final console-error log was empty. A4 printing was already verified locally for all 37 one-page revision sheets. No maths4u.sbs changes were made.

CI follow-up: the historical Statistics guest-progress test still expected an old 1.0.0 event to be relabelled 1.0.1. Update that expectation to preserve the actual stored version, and verify both repeated migration and an explicitly stored old event. This follows the reviewed multi-edition import implementation; it changes no runtime code, question content, descriptors, IDs or production records.


## 2026-12-06 — Original guest-version imports

Confirmed preservation defect: the multi-edition importer accepted complete saved editions, but could not resolve an older notation-only version that had an approved receipt and no separate runtime catalogue. Preserve the stored version for all compatible guest records, including notation-only editions. Resolve grading through either the exact immutable edition or an explicitly approved notation predecessor; map the original task version only through the existing receipt/fingerprint/task-ID/source-UID aliases. Public version lookup stays exact. Missing receipts and unknown versions are denied.

The importer retains the original content version, task version, result and chronology, rather than relabelling the event or regrading an old Rational domain with the new key. Repeated imports are idempotent. Current answers, course URLs, question identities, authored exams, archive access and task contents are unchanged.

Verification: 54 owner-edition and progress regressions pass, including newly introduced lessons with no historical evidence, approved notation-only sources, unknown versions, repeated storage migration and ownership markers. On the guarded loopback QA schema, an FP2 1.0.0 result and a Rational 1.1.0 result both import against their original task version and timestamp, repeat without duplicates, and reject an unknown source version. Both fixtures remove only their own temporary learner/checks and restore all 21 protected table hashes. Reports: .local/fp1-polar-learning-v1/legacy-guest-preservation.json and historical-domain-import.json.

The complete Linux release run for 0e4ae90d is SUCCESS (47584088581); its Hostinger build 01a24898-f92d-71ba-a563-d4b439682f0e completed at 04:49 Asia/Tashkent. All 37 public lesson and A4 HTTP checks, 127 SVGs, eight corrected domain checks, 24 help responses and the guest archive denial pass. This follow-up changes only the historical progress adapter and its regression expectations; it requires no content re-import or production data migration.


Final guest-reader regression gate: all 54 owner-edition/progress tests plus all 17 0606-bank and S1-Normal reader tests pass (71 total). Historical storage remains unmodified, returned events retain their original version and ownership markers, and a second read is idempotent. TypeScript and focused ESLint pass. Production compilation succeeds; the same compiled output is packaged with the installed npm CLI because the first manual build invocation lacked npm_execpath. No source rebuild or dependency-version change is needed for that packaging invocation.


Final artifact gate: the Node 22 production compilation/TypeScript build and packaging completed successfully. The artifact audit checked 33,447 files and found no local environment files, test fixtures or detected credentials. Commit subject: Preserve approved notation-era guest imports across FP1 releases. No content or database re-import is required.
