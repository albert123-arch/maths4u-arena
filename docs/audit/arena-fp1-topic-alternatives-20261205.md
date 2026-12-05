# FP1 Q11: separate topic alternatives

Local follow-up to `332ffe0a`, 5 December 2026. Commit title: `Separate FP1 alternatives by topic while preserving full papers`.

## Confirmed problem and scope

AQ-16: the November 2014 /11 and /12 Q11 records each contain EITHER a Roots problem OR an inverse/eigenvalue problem. Both complete questions were mapped only to the legacy Roots → Cubics topic. A learner browsing Roots therefore saw an unrelated matrix alternative, and all support resources covered both alternatives at once.

The owner approved Roots-only and Matrices-only views, with complete original Q11 retained in Past Papers. This stage covers these two canonical records only. It adds no questions, variants or Core papers. The existing Cubics topic identity and URLs are preserved.

## Implementation

An additive `ExamArchiveTopicViewRevision` table stores explicit, reviewed sections with a foreign key to the unchanged canonical question, existing topic and exact complete-support revision. Both original Roots mappings remain. Two mappings are added to the existing Matrices 1 → The inverse matrix topic.

For each original question:

| Context | Statement | Answer / Solution / MS | Marks |
| --- | --- | --- | --- |
| Roots → Cubics | Complete EITHER alternative, without the choice instruction or matrix branch | Roots results, complete method and original EITHER MS rows | 14 |
| Matrices 1 → The inverse matrix | Complete OR alternative, without its standalone OR marker | Matrix results, proof/diagonalisation method and original OR MS rows | 14 |
| Past Papers → Q11 | Complete original EITHER/OR question | Both complete alternatives, in the original order | 14 maximum |

No hint exists for these records; no empty Hint button is introduced. Answer, Solution and MS remain separate, exclusive panels. Full-paper answers retain both alternative headings. A single-branch answer retains every requested result without a redundant Either/Or heading.

The importer applies explicit paragraph and MS-row ranges only after editor review. It rejects overlapping selections, omitted conditions, omitted solution/MS rows, omitted answer groups, mismatched branch markers and cuts through merged MS rows. It checks programme/course scope, original-source hash, current complete-support hash, declared marks and an exact plan fingerprint. It is transactional, append-only and idempotent. The CLI accepts only the isolated local test database.

The shared responsive MS renderer retains original desktop columns, merged cells, marking codes and totals; mobile uses the existing full-width criterion layout. Formulae use KaTeX and tables remain HTML. Each branch MS has ten original body rows.

Topic requests validate both the reader's archive grant and the question's membership of the requested topic. Unknown or unrelated topic contexts are denied. Exact topic views take precedence; chapter fallback is allowed only when the candidate branch is unambiguous. Stale source/support hashes fail closed with a review-required response. A context-free or paper request always serves complete original content.

The topic context is included in statement and support request/cache keys. The partial card links directly to complete Q11 in Past Papers; its topic links open the corresponding branch of that same question. Back navigation was tested. Topic marks filters use the section's 14 marks without rewriting the historical raw total. Existing shared counter caching remains; import invalidates its local snapshot, and a restarted worker reads the new mapping totals.

## Local migration and rehearsal

Additive migration: `prisma/migrations/20261205143000_exam_archive_topic_views/migration.sql`. It creates only the new table and restrictive foreign keys. It does not update or delete existing records.

Private reviewed package: `.local/archive-support-20261205/fp1-q11-topic-views.json`. Plan fingerprint: `8c0f40be95707f890cd6e96c2e128396905bce2ebf9e26d0605b8859f2016f2e`.

After applying the additive migration and regenerating Prisma against the isolated QA environment:

```powershell
$env:ARENA_ARCHIVE_SUPPORT_TEST_ENV = 'D:/www/arena/.local/arena-curriculum-release-20261204/qa.env'
$env:ARENA_ARCHIVE_TOPIC_VIEWS_TEST_PACK = 'D:/www/arena/.local/archive-support-20261205/fp1-q11-topic-views.json'
& '.local/node22/node.exe' 'node_modules/tsx/dist/cli.mjs' --test tests/exam-archive-topic-views.integration.test.mts
```

First application added four view revisions and two topic links. Replay added zero. Seven plan/source/support/scope/marks/coverage/rollback guards passed. The rollback probe inserted a new view and topic link before a later unknown-topic failure; the transaction retained neither.

Only the local QA database was changed. A future production release requires separately authorised migration and application of the reviewed private package; pushing code alone does not migrate archive content.

## Verification

- Production-mode Webpack/TypeScript build, separate type check, targeted ESLint and diff check passed.
- 43 focused unit tests plus the real isolated-database integration passed.
- API checks compared the exact statement, Answer, Solution and MS in all six contexts: two full questions and four topic branches. Full paper requests ignore a stray topic query and retain one canonical Q11.
- Topic lists/cards and 14-mark filters include the correct branches without duplicated question records.
- At 375 and 1280 px, all four topic views opened correct resources independently; Roots → full Q11 → Matrices and browser Back retained the correct statement/support context. No duplicate IDs, missing aria-controls targets, KaTeX errors or whole-page overflow were observed.
- Six offline comparison cards passed at both widths. The owner's existing 65-card Roots review now uses the Roots-only sections for these two records.
- The full Roots regression rechecked all 65 original statement/Answer/Solution/MS API bodies and twelve varied full-paper cards at both widths.
- 110 existing independent algebra assertions passed again, plus five explicit Q11 quartic/matrix checks.
- Guest, ungranted, wrong-programme, expired and revoked access remained denied; an active 9231 grant worked. Temporary local grants were restored.
- Nineteen protected-table counts and three original-content CRCs match the previous baseline. The only existing-table delta is the two intended topic links. All original mappings, both canonical question records and all 117 complete-support revisions remain intact. The four topic-view revisions are additional records.

Evidence stays under `.local/archive-support-20261205/`: `topic-views-browser-report.json`, `browser-report.json`, `topic-views-preservation.json` and local screenshots. The tracked [manifest](arena-fp1-topic-alternatives-20261205.json) contains metadata/hashes/selectors only.

## Owner review and remaining work

- `fp1-roots-review.html`: existing Roots preview, now Roots-only for both Q11 records.
- `fp1-alternatives-review.html`: Roots, Matrices and complete Q11 for each paper.

AQ-16 is implemented for the confirmed two-question case. Other, unreviewed chapters remain AQ-14; this is not a claim that every historical alternative has been classified. No push, deployment, production mutation or maths4u.sbs change.
