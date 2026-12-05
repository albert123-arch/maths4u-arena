# FP1 Roots: owner review edition v3 - 5 December 2026

Status: complete locally and verified. No push or deployment.
Commit subject: Rebuild FP1 Roots teaching from owner review v3.

## Owner decision and preservation boundary

The owner supplied Maths4U_9231_Chapter01_Roots_of_Polynomials_v3.md and Maths4U_9231_Chapter01_Review_v3.pdf, confirmed replacement of only the 32 short teaching questions and former inline checks, later approved resetting progress for replaced tasks, and explicitly retained the 62 owner-authored examination questions and the Cambridge archive. Site typography, colours and CSS remain unchanged.

The canonical working tree is D:/www/arena. No project copy, push, deployment, production write or maths4u.sbs modification is part of this stage. The supplied source files in Downloads remain unchanged. The Markdown is preserved byte-for-byte in content/original/9231-fp1/roots-source-v3.md; its SHA-256 is c8cff4a43a7cd3dc5ead7ddd72b7b5cf9e8e1223f373964f85896856290df3c8. The 34-page PDF is the local visual/editorial reference, not an image substitute for mathematics.

## Curriculum and source review

- Cambridge 9231 syllabus 2026-2027, section 1.1, printed page 16: coefficient/root relations for degrees 2-4, symmetric expressions, unknown coefficients and substitutions. Official source: https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf .
- Save My Exams roots/coefficient relations and linear transformations were inspected as an explanation benchmark, including factor expansion, alternating coefficient signs, scalar-equivalent equations and inverse substitutions: https://cdn.savemyexams.com/pdfs/7N0KTVTTNJYJQk9s.pdf . This is an Edexcel comparison; Cambridge controls course scope. No benchmark wording or questions were copied.
- All eight owner-supplied lessons, 18 worked examples and 57 independent exercises are represented. Six supplementary original examples and four mixed-lesson bridging checks supply sufficient interactive practice without changing the supplied methods.
- Source formulae and working are HTML/KaTeX, with HTML tables. No formula screenshots or new bitmap assets.

## Lessons and stable paths

All paths are under /courses/maths4u-9231-fp1/topics/.

| Order | Lesson | Stable/new ID |
| --- | --- | --- |
| 1 | Quadratic equations | fp1_roots_coefficients (retained) |
| 2 | Cubic and quartic equations | fp1_roots_cubic_quartic |
| 3 | Symmetric functions of roots | fp1_roots_symmetric_sums (retained) |
| 4 | Power sums and recurrence relations | fp1_roots_power_sums |
| 5 | Linear transformations of roots | fp1_roots_transformations (retained) |
| 6 | Reciprocal and fractional transformations | fp1_roots_fractional_transformations |
| 7 | Squares and cubes of roots | fp1_roots_powers_transformations |
| 8 | Mixed examination problems | fp1_roots_mixed (retained) |

The chapter canonical remains /courses/maths4u-9231-fp1/chapters/roots-of-polynomial-equations. No existing course, chapter, lesson or protected question identity is replaced.

## Self-study assessment design

| Type of task | What is checked | What the learner sees |
| --- | --- | --- |
| Root sums, products, parameters | Every requested exact scalar; labelled values where appropriate | A separate field for each requested result; missing fields cannot pass |
| Reconstructed/transformed equation | Polynomial equivalence, including rearrangements, factors and non-zero scalar multiples | One complete equation; no arbitrary coefficient-entry template |
| Explicit monic equation | Correct roots and leading coefficient 1 | A specific monic-form hint for an equivalent unnormalised equation |
| Higher powers, composite transformations | Required intermediate and final results together | Clear labels, contextual hints and full worked derivation |
| Show/prove/explain | Checkpoints and method-choice options only | Working on paper; comparison with the full proof, never an automatically awarded proof/method mark |
| Original authored exam questions | Existing paper self-assessment and indicative marking | The unchanged 62-question bank |
| Follow-up practice | Same skill, genuinely different data | A fresh variant after help/error and the existing spaced-review policy |

There are 8 Stop and Think checks, 16 Your turn checks and 29 advanced checkpoints: 53 self-study forms. The practice bank contains 32 primary checks (28 supplied core exercises plus four mixed bridges) and 32 fresh paired variants. The current package therefore has 126 tasks: 62 retained original exam questions and 64 new training checks.

Hints precede solutions. New checks expose a Worked solution button after an attempt or a hint, using existing controls/styles. The solution is fetched on demand from a public-lesson-guarded endpoint; expected values are absent from the initial client DTO. Opening help sets helpUsed; a later correct check is assisted evidence, not independent mastery. Proof exercises explicitly require paper reasoning. This is deterministic final-result checking, not AI proof grading.

The monic constraint is opt-in in the immutable field descriptor. Existing equation checks retain scalar equivalence. S1/S_1/S_{1} and corresponding negative-index scalar labels are supported without relaxing unrelated variable checks.

## Versioned replacement and local rehearsal

roots-v1.json and roots-study.json are unchanged historical sources. roots-learning-v3.json defines edition 1.1.0, new lesson/check identities and an explicit 32-ID retirement list. reviseLearningChapter rejects examination/provenance retirement, duplicate/reused question IDs, lost old lesson identities and changes to retained original questions.

The real package importer:
- appends 64 new Task/TaskVersion records;
- skips all 62 protected originals without changing their content hashes or latest versions;
- reversibly sets archivedAt on precisely the named 32 old training tasks;
- retains their TaskVersion records, import mappings, lesson mappings and submitted work history;
- resets IndependentCheck evidence only for those retired task identities, following the later owner instruction; the administrator dry run shows the count;
- clears only retired-task guest events when restoring device progress, so they cannot block imports or master new tasks;
- adds four lesson identities and appends teaching versions/reorders the existing four;
- records current release members and retirement IDs without deleting earlier receipts;
- excludes retired training from later package publication/restore;
- reads old progress only for matching retained task identities. Old check success never masters a new family.

The approved 1.0.2 fingerprint continues to select the old four teaching lessons, revision sheets and study-check keys until the new package is applied. The new code cannot activate eight lessons over an old database release.

On the guarded loopback test DB (MATHS4U_ENV=test, 127.0.0.1:33317, maths4u_test_arena_curriculum_*), the dry run reported create=64, update=0, skip=62, retire=32, lessonChanges=8. A stale token was rejected. After apply, all 94 old import records and their complete task versions remained intact, with only approved archivedAt changes. Reapplying is a zero-write operation.

The local QA copy had zero practice-check rows for the retired tasks. A separate transaction inserted three test results and verified that the reset removed only the retired-task result, retained the new-task and original-exam results, then rolled the entire test back. Submitted work and grades were never reset.

Twenty-one protected tables were compared by count and complete-row SHA-256, including users, roles, learning progress, independent checks, study checkpoints, assignments, attempts, answers, reviews, presentations, archive questions/content/grants/papers and all earlier support/view revisions. All remained unchanged.

## Verification

- 290 symbolic assertions: coefficient relations, root sums, recurrence/RootSum comparison, resultants, inverse substitutions, domains, multiplicities and supplied example answers.
- 81 focused and related unit/regression tests passed, including retained source integrity, previous fingerprints, monic descriptors, equivalent input, omitted/wrong fields, complete practice families, proof checkpoints, rounding and other-course regressions.
- Final Node 22 Webpack build/TypeScript and changed-file ESLint passed. The committed rollback-only reset integration passed on the guarded QA database.
- Real local API: all 64 new tasks accepted complete answers, rejected wrong/incomplete answers and returned hint/solution/guidance without KaTeX errors.
- All 53 checks, on-demand worked-solution controls, examples, practice, fresh variants, review and chapter navigation passed at 1280 and 375 px; no JavaScript, KaTeX, duplicate-ID, aria-controls or page-overflow errors.
- All eight printed revision sheets have one A4 page and were visually inspected.
- Final 390 px light/dark checks passed for all eight lessons (16 page/theme contexts), including long worked help and keyboard activation. Help-assisted answers carry helpUsed=true. Eight old guest checks were cleared while the new lesson remained usable.
- Notes remain readable with JavaScript disabled. All eight canonical paths, authored descriptions, sitemap entries and noindex A4 views passed. Three unknown/non-enabled solution requests and one private archive request were denied.
- The last protected-table/source-file verification passed: all 21 snapshots unchanged in QA, 62 original tasks unchanged, no production writes.

Private/local evidence: .local/roots-v3-20261205/{preservation.json,regression-tests.log,build.log,lint.log,browser-report.json,additional-browser-report.json,reset-progress-report.json,print-report.json,revision-*.pdf}. No production checks or publication are claimed.

## Subsequent publication

Publication requires the owner's separate instruction. Deploy the application, verify the local content-package preview and apply/publish only 9231-fp1-roots through the existing administration workflow after a fresh Arena backup. Review the exact new package fingerprint before applying. Do not upload teacher-source PDFs or alter the Cambridge archive.


## Reproduce the checks

Run with the repository Node 22 runtime: python scripts/content/prepare-fp1-roots-v3.py; then the Roots, content-packages, square-learning, answer-precision, classroom-answer, previous-check and representative P1/P3 regression tests recorded in .local/roots-v3-20261205/regression-tests.log (81 passed). tests/roots-learning-reset-local.test.ts runs only against the explicitly named loopback curriculum QA fixture; the test inserts its own evidence inside a transaction and always rolls it back. With no matching fixture it skips safely.

The guarded API/browser scripts and reports are local verification artefacts. The full check/form sweep at 375/1280 px was followed by the final targeted 390 px/theme, progress-reset and SEO sweep after the metadata/reset refinements. No source educational data or styling changed between those browser sweeps.
