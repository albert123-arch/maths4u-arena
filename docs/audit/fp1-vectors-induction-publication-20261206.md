# FP1 Vectors and Proof by induction — production publication, 6 December 2026

## Scope and result

The owner's latest instruction explicitly authorises pushing all ready changes, including 55e2db48, updating Arena through Hostinger and checking both chapters. It supersedes the earlier local-only publication hold. No source or production configuration of maths4u.sbs was changed.

Published source: 55e2db48d4befb70464032c50c8c0047e97a0507, including Vectors commit 9d6bf917. The main branch advanced from dadce5c8. Hostinger deployment 01a249f5-7f4c-72c8-bffd-9a861fac9650 is Completed / Current at 11:10 Asia/Tashkent. The application health endpoint returns ok. GitHub Linux release run [47616208859](https://github.com/albert123-arch/maths4u-arena/actions/runs/47616208859) completed successfully, including the build, migration rehearsals and standalone server checks. The focused 76-test regression gate also passes locally.

## Confirmed publication issue and correction

Affected components: FP1 Vectors and Proof by induction teaching packages, lessons, answer descriptors and A4 resources. Severity: medium; the reviewed owner editions were ready locally but unavailable to learners. Correction: release the verified source and apply the two existing guarded content-package workflows through the authenticated Arena administration UI. Status: implemented and verified live.

| Package | Edition | Lessons | Created teaching tasks | Old question versions changed | Authored exam objects unchanged | Old teaching tasks reversibly retired | Progress resets |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 9231-fp1-vectors | 1.1.0 | 10 | 60 | 0 | 84 | 40 | 0 |
| 9231-fp1-induction | 1.1.0 | 8 | 48 | 0 | 30 | 40 | 0 |

Both packages retain their Published state. Subsequent dry runs report ALREADY_APPLIED, create zero tasks and create zero versions. Reversible retirement affects only the previously approved teaching identities; archived identities and immutable old contents remain stored.

## Backup and preservation evidence

A fresh Arena SQL export was downloaded before the push: arena-before-fp1-vectors-induction-20261206.sql.gz, 44,874,248 bytes, SHA-256 00371cded1778184d0af0697d7395ecaaeae85baeb97ab3fdf6c4b4ddad541d4. It includes all 83 table schemas and a completed SQL COMMIT. Binary data in ExamArchivePaperDocument, approximately 875 MB and not modified by this release, was excluded from this small release backup; its schema and production row count were checked. This is not claimed to be a fresh copy of those binary PDF contents.

Twenty protected production table checksums match the before-import snapshot exactly, including accounts, assignments, submitted work, marks, progress, presentations and all checked archive content/access tables. ExamArchivePaperDocument remains at 2,441 records. Archive counts remain 18,748 questions, 18,748 internal content records, 1,750 papers, 18,948 paper-question relations, 19,237 sources and one grant.

StudyCheckEvidence changed during genuine Polar use before deployment. All 13 records contained in the fresh backup were checked against production with per-row SHA-256 across every stored field: 13 of 13 are unchanged. One additional Polar record, timestamped before the deployment started, is retained. Do not interpret the changed whole-table checksum as a progress reset or claim that all 21 hashes are identical. LearningProgress remains at 13 records and IndependentCheck at 8. No learner-progress record was reset by either package operation.

## Live verification

- All 18 canonical lesson pages and all 18 noindex A4 pages return successfully. Descriptions are within 160 characters; no KaTeX rendering errors were found.
- All 168 source checkpoints accept their complete named results, and their worked-solution endpoints return successfully.
- All 108 new primary/fresh practice tasks accept their keys. Wrong and missing fields are rejected in one primary task per lesson. All 54 separately requested hint, solution and guidance responses succeed.
- All 30 source-manifest SVG files return successfully and match their reviewed local SHA-256 values. Formulae remain KaTeX and tables remain HTML.
- Real browser checks complete all 18 lessons at both 1280 and 375 pixels: 36 flows covering answer entry, hint, separate worked solution, practice, a different fresh variant and Review. All 18 A4 pages open with their print control. No duplicate IDs, missing ARIA targets, KaTeX errors or horizontal page overflow were found.
- Chapter grids contain ten Vectors lessons and eight Induction lessons after normalising query-state links. Actual next-lesson links work in both chapters.
- An existing private archive question remains denied to an unauthenticated visitor. Public checks use a guest session and do not submit account progress events.

Live chapters: [Vectors](https://arena.maths4u.sbs/courses/maths4u-9231-fp1/chapters/vectors), [Proof by induction](https://arena.maths4u.sbs/courses/maths4u-9231-fp1/chapters/proof-by-induction).

Local evidence: .local/fp1-vectors-induction-release-20261206/, including the HTTP report, SVG hash comparison, backup metadata and progress-preservation evidence. Earlier chapter reports describe their local implementation stages; this record adds the subsequent authorised production result. No traffic or indexing increase is inferred from deployment.
