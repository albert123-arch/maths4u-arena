# Arena · Night run 2026-12-12

Base 84f72ede, origin/main 12ee9aca, branch codex/arena-night-20261212. See [plan](ARENA-NIGHT-PLAN-RU.md). Never infer release readiness from a local commit.

| Unit | State | Evidence and next action |
|---|---|---|
| N0 | verified | Merge 3b3aa97f, upstream and Hostinger 12ee9aca, isolated MariaDB and authorised Arena-only scope. |
| N1 | local QA | Catalogue query median 2133 → 821 ms, same checksum. On deliberately delayed navigation four taps produced one course request. Feedback in 8/22 ms at 1280/375. Back, late A after B, timeout and Retry passed. |
| N2 | local QA | First question, Question bank, contents, deep link, reload and rapid Back. Explicit URL reconciled on mount and pageshow in WebKit. |
| N3 | local QA | 124 lessons, 1696 questions, 381 core/variant pairs, 261 similar after numeric masking, 15 FP1 hotspots, 36 revised items, 6 additions for contrast, 80 written links. Keep all intermediate revisions. |
| N4 | local QA | Diagnostics, 26 chapter papers, four full mocks and 13 transfer papers. See arena-further-crossover.md. |
| N5 | local QA | 14 ZIPs. Five additive editions for 36 lessons with 1016 new IDs (146 MC, 141 other automatic, 729 written), 2368 retained, 169 examples, 350 mixed references, ten staff forms with 63 questions. |
| N6 | local QA | 50 Further Statistics lessons, paired data examples and checks, five lab visualisations including PGF. |
| N7 | local QA | 40 S1 lessons with paired examples and transfer, linked scales, histogram and distribution views. |
| N8 | local QA | Six synthetic tests and nine overview tests. Tutor disabled, no provider, activation, key, grant, billing or real student AI call. |
| N9 | local QA | Build and artifact audit passed (40661 files), Windows Node 22 isolated redeployment 2/2. Typecheck, targeted lint, subject tests, browser and rehearsal below. |
| N10 | awaiting CI | Previous build 12ee9aca available through Arena deployment history. Promote only after Linux passes. No schema change. Use only the pinned 13 December curriculum update. |

### Reconciliation of old 0606 selections

The historical chapter decisions in [the integration log](arena-0862-0606-9231-run-progress.md) account for the unmatched source families. For 02–10 respectively there are 16, 9, 12, 14, 8, 10, 9, 23 and 19 without direct UID. These include existing equivalent methods, the retained exclusion of QS-111 for an incorrect reflection explanation, and variants. Chapter 02 has two IDs for one family (015/016), five in Functions (109/113/119/121/123). Chapter 04 has 47 in its own package and EIG-D10-01 in Logarithms. Keep 443 matches across 442 of 562 families. Do not import the 681 remaining lines as a second bank.

### Local evidence · 13 December

- Rebuild the 72-package matrix with `node --import tsx scripts/content/arena-night-matrix.mts`. All 409 guest lesson paths returned a question. Static scan of 153 chunks for held-out IDs and opening text of 194 questions was clear. Three server-rendered kinematics matches were the same introductory sentence only. Checked the IDs and actual displacement equations separately.
- Edge 1280 and WebKit 375 tested seven practice routes each through Next → Reload → Back. Median DOM-ready interactive time 1968 ms, slow initial WebKit 8320 ms under concurrent packaging. This does not measure field INP. Dev UX 38 passes, two dev failures and four skipped role checks covered by 7 standalone passes. The separate early Back regression passed. 108 role/route checks include teacher, basic teacher, administrator, student, guest and preview. Three A4 samples. Physical Safari, board, print quality and classroom timing remain field checks.
- The 00:33 Arena backup was restored to an isolated database. 83 tables, 36984 tasks, 42309 versions, 7858 private files matched by digest and size. No production schema changes. Rehearsed 46 editions across 33 packages with per-step dry runs, 1054 additions, 2348 revisions, zero retirements, unchanged checksums of 12 protected tables and idempotent receipts. The checked-in pin matches the rehearsal. Backup, raw logs and test identities remain outside Git.
- Rollback before content application uses the previous completed app deployment. For any mismatch during application stop at that edition and reconcile receipts. Retain learner writes, historical versions and the compatible app. Never restore a stale database over live work. No older update queue is part of this release.

### Candidate checks

508e1d0b reached the release branch only. GitHub job 150780176995 reported four CommonJS import errors in the Stage 7 rotation generator. Moved the generator to ESM, cleared three unused symbols in two related authoring scripts and checked all three with ESLint. Compared 114 asset placements, the edition and pilot handout with existing files (line endings normalised). No app, schema, data or build inputs changed in this follow-up. Additional QA established local first-question signatures for all 409 routes and opened worked steps on 15 representative routes at both widths.

a47aaea6 passed full lint, type checking and course mathematics. An additional WebKit review found four related written links whose labels widened the document at 375 px. Reused the wrapping lesson navigation style and added regression coverage for all four. The combined WebKit runs now cover opening practice and a worked example for all 124 Pure lessons and 36 additional lessons in the five 0606 editions. Each of the 90 Statistics lessons also reached its data example and steps in both browsers. The mobile layout adjustment requires a new exact-SHA check before promotion.
