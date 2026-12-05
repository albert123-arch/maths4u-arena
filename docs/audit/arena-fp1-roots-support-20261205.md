# FP1 Roots: reviewed whole-question archive support

Local stage, 5 December 2026. Commit title: `Store reviewed whole-question support for FP1 Roots`.

## Scope and confirmed defects

Course `maths4u-9231-fp1`, chapter `Roots of polynomial equations`, restricted archive topics `Cubics` and `Quartics`: 65 existing question identities, 144 answer groups. No new examination variants or Core papers.

The earlier paragraph extraction and existing TaskText answer fields sometimes contained only the introductory text, only the first part, or even the question number. This is a high-impact correctness defect: a student cannot self-check a complete question. The new data path reads an explicitly reviewed whole-question answer; it does not slice mixed solution paragraphs at request time. Other archive chapters retain their previous path until reviewed.

The mathematical pass checked the full solutions, rather than assuming that a saved answer was complete. Confirmed corrections include:

- 2021 November /11 Q1: inconsistent pairwise sum and root product in intermediate working.
- 2024 November /11 and /13 Q3: an invalid intermediate equation in the fourth-power substitution.
- 2025 June /11 and /12 Q2: a wrong substituted value in the cube-sum calculation.
- 2024 June /11 and /12 Q1: an incorrect generic statement of Vieta's pairwise-sum rule.
- 2024 June /13 Q2: substituting a square-root transformation into the cubic incorrectly.
- 2010 June /13 Q10: the zero sum of squares requires the final contradiction; a negative-sum shortcut is insufficient.
- 2010 June /11 Q6: the old short answer was just the question number. All requested sums are now present.

All 65 working blocks were independently checked and saved as editorial solutions. They are distinct from the original MS. The official 21 existing text MS are copied byte for byte, retaining tables, criteria and follow-through notes. The other 44 MS retain their existing archive asset/viewer path; they were not transcribed by this stage. There are no existing text hints in this chapter, so no empty Hint buttons are created. Printed alternatives and unlettered requests remain within their whole question.

## Storage and rendering

Additive migration `20261205090000_exam_archive_support_revisions` creates `ExamArchiveSupportRevision`. Each immutable revision has real `answerHtml`, `hintHtml`, `solutionHtml` and `markSchemeHtml` columns, answer-part metadata, a source SHA-256 and editorial evidence. Optional `statementHtml` corrects mathematical typography without rewriting the imported statement. Two later notation refinements demonstrate that a new revision is appended rather than overwriting the previous one.

The original `ExamArchiveInternalContent`, TaskText, TaskVersions, question/paper/topic/source mappings, marks, assignments and learner evidence stay unchanged. The newest revision is used only when the entire original source, including images and MS metadata, still matches its source hash. No revision is automatically trusted after the source changes.

Archive UI remains one question at a time. Answer shows every printed answer group together; Solution shows the complete checked method; MS shows the single unchanged marking document. Each has one button and no additional subpart disclosures. No site font, palette or diagram control was changed. Formulae remain KaTeX text; tables remain HTML. Slash-style fractions were removed from authored TeX. Malformed or incomplete TeX and obviously truncated answers are rejected before import.

## Private package and local commands

The canonical private files are in `.local/archive-support-20261205/` (Git-ignored):

- `fp1-roots.json`: checked import package.
- `fp1-roots-review.html`: local owner review with complete statements, answers and solutions; the 21 text MS are included. Existing asset MS remain in the archive.
- `fp1-support-source.json`: exact local source snapshot used for review.
- `prepare-fp1-support.py`: editorial preparation and 110 independent symbolic assertions.
- `fp1-roots-algebra-checks.json`, `rehearsal.json`, `browser-report.json`: verification evidence.

The metadata-only [manifest](arena-fp1-roots-support-20261205.json) records identities, hashes and coverage without publishing examination content. The current package hash is `d9a622fc734865dd4411168f7bd6a2731acdb07a1ed13203e5c44506ddfbaa97`.

Apply the additive migration to an isolated database first. From the canonical Arena root, use the supported Node 22 executable:

```powershell
& '.\.local\node22\node.exe' node_modules/tsx/dist/cli.mjs scripts/exam-archive-support-import.mts --source .local/archive-support-20261205/fp1-roots.json --env-file .local/arena-curriculum-release-20261204/qa.env
# Inspect the dry run. Append --apply <fresh returned hash> to apply that exact package locally.
```

The CLI refuses a production or non-loopback database, a changed plan/source, a question outside the exact course/chapter, or any alteration to the saved verified MS. Imports are atomic, serialized per source row and idempotent. No update/delete of an earlier support revision is performed.

To run the opt-in database regression:

```powershell
$env:ARENA_ARCHIVE_SUPPORT_TEST_ENV='D:\www\arena\.local\arena-curriculum-release-20261204\qa.env'
$env:ARENA_ARCHIVE_SUPPORT_TEST_PACK='D:\www\arena\.local\archive-support-20261205\fp1-roots.json'
& '.\.local\node22\node.exe' node_modules/tsx/dist/cli.mjs --test tests/exam-archive-support.test.ts tests/exam-archive-support.integration.test.mts tests/exam-archive-answers.test.ts tests/exam-archive-backend.test.ts
```

## Verification and limits

- Production-mode Webpack build, TypeScript and targeted ESLint passed.
- 24 focused tests passed, including the real isolated-database integration test with no skipped cases. A changed source, wrong scope, changed plan and changed MS were refused. A second-row failure rolled back a preceding prospective revision. A fresh repeat added zero revisions.
- 110 symbolic assertions passed. 1,599 formula occurrences in statements/answers/solutions and 237 in the unchanged text MS passed KaTeX parsing; authored support has no slash fractions.
- All 65 question/answer/solution API responses matched the reviewed package, including every answer group. The 21 text MS matched the retained source tables.
- The private owner HTML also passed offline at 375 and 1280 px, with all 65 cards and no KaTeX error or page overflow.
- Seven varied browser cases at both 375 and 1280 px covered whole answers, complete solutions, typed MS, fractions, matrices and historical alternative questions. No page overflow, duplicate IDs, missing control targets, KaTeX errors or JS page errors were found. Other support resources are not fetched by opening Answer.
- Guest, ungranted, wrong-syllabus, expired and revoked access were denied; an active scoped grant was accepted. Temporary local grant fixtures were restored.
- Twenty protected table counts matched. CRC checks over original internal statements, solutions, images and MS, TaskText and Task archive state matched before/after. Immutable task versions and learner progress were retained.

This stage is local only. No push, Hostinger deployment or production import was performed. The primary maths4u.sbs installation was not changed. Remaining work: digitise the 44 retained MS assets if requested, then review other chapters with the same explicit data contract. Their historical answer-extraction limitations are not claimed fixed by this pilot.
