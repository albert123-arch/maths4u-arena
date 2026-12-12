# Arena · Night run 2026-12-12

Base 84f72ede, origin/main 12ee9aca, branch codex/arena-night-20261212. See [plan](ARENA-NIGHT-PLAN-RU.md). Never infer release readiness from a local commit.

| Unit | State | Evidence and next action |
|---|---|---|
| N0 | verified | Merge 3b3aa97f, upstream and Hostinger 12ee9aca, isolated MariaDB and authorised Arena-only scope. |
| N1 | released | Catalogue query median 2133 → 821 ms, same checksum. On deliberately delayed navigation four taps produced one course request. Feedback in 8/22 ms at 1280/375. Back, late A after B, timeout and Retry passed. |
| N2 | released | First question, Question bank, contents, deep link, reload and rapid Back. Explicit URL reconciled on mount and pageshow in WebKit. |
| N3 | released | 124 lessons, 1696 questions, 381 core/variant pairs, 261 similar after numeric masking, 15 FP1 hotspots, 36 revised items, 6 additions for contrast, 80 written links. Keep all intermediate revisions. |
| N4 | released | Diagnostics, 26 chapter papers, four full mocks and 13 transfer papers. See arena-further-crossover.md. |
| N5 | released | 14 ZIPs. Five additive editions for 36 lessons with 1016 new IDs (146 MC, 141 other automatic, 729 written), 2368 retained, 169 examples, 350 mixed references, ten staff forms with 63 questions. |
| N6 | released | 50 Further Statistics lessons, paired data examples and checks, five lab visualisations including PGF. |
| N7 | released | 40 S1 lessons with paired examples and transfer, linked scales, histogram and distribution views. |
| N8 | released | Six synthetic tests and nine overview tests. Tutor disabled, no provider, activation, key, grant, billing or real student AI call. |
| N9 | released | Build and artifact audit passed (40661 files), Windows Node 22 isolated redeployment 2/2. Typecheck, targeted lint, subject tests, browser and rehearsal below. |
| N10 | released | b238f33d, 33/33 packages. No pending editions. Previous build 12ee9aca available through Arena deployment history. Linux passed. No schema change. Do not replay the 13 December curriculum update. |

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

### Release receipt · 13 December 2026, 02:09 Asia/Tashkent

- [b238f33d](https://github.com/albert123-arch/maths4u-arena/commit/b238f33de6054ef37a134fe085bb997a2c962038) passed both [candidate](https://github.com/albert123-arch/maths4u-arena/actions/runs/49022389811) and [main](https://github.com/albert123-arch/maths4u-arena/actions/runs/49024207648) Linux jobs with 32 successful steps and zero skips each. Hostinger deployment 01a26c01-5f80-729b-8306-8a033f9e7955 completed on the same SHA. Health OK after publication.
- Admin preflight confirmed all 46 steps. Each was applied and replay-checked. A fresh registry showed 33 of 33 packages with matching published receipts. No pending operations. Guest comparison of topic and first question text signatures passed on 409 of 409 routes. All 18 staff endpoints denied guest access.
- Live Chrome exercised 15 lessons including worked examples at 1280 and 374–376 CSS px (125% zoom). Board hid both bars. The 9709 overview kept its axis at 205 while the gradients changed from −3.5 to −1. Verified Kinematics controls, opened registration without submission and exited student role preview after checking Series. Tutor remained disabled. Local WebKit used 375 px. Physical devices and class trials remain unobserved.
- See the ignored local report `.local/arena-night/release-report.md` for counts by chapter. This receipt is recorded after deployment and does not require a second app release.
