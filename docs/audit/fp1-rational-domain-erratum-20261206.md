# FP1 Rational domain correction — 6 December 2026

The combined owner-edition release is published. Its live review identified a genuine mathematical defect in eight independently authored Practice/variant tasks: the declared all-real domain contradicted the denominator zero and the correctly identified vertical asymptote.

Affected identities: L03-P01/V01, L03-P02/V02, L03-P03/V03 and L10-P01/V01 of M4U-9231-RAT-V2. Their excluded x-value is 1 in the primary task and 2 in its variant. The numerators are nonzero at these values. Version 1.1.1 corrects the fields and corresponding Answer/Solution text; the source lessons, authored examination bank and diagrams are unchanged.

The immutable 1.1.0 data stays available for old answers and work items; 1.0.1 remains available for earlier evidence. Task version provenance follows the full declared lineage, so unchanged exam tasks keep 1.0.1 and unchanged teaching tasks keep 1.1.0. Only the eight corrected tasks acquire 1.1.1 versions. Unknown fingerprints and undocumented extra import records still fail closed. No database migration or new dependency.

Verification evidence is in `.local/fp1-polar-learning-v1/`: `rational-domain-preservation.json`, `domain-chain-regression.log`, `domain-backup.json`. The actual loopback rehearsal confirms zero new identities, eight new versions, 107 unchanged questions, all 155 task IDs and all old versions preserved, zero progress resets, 21 protected table hashes unchanged, and zero-write repeat application. A fresh test-only learner verifies historical guest import and current correct/incorrect grading; only that fresh learner and their own checks are removed afterwards, under an exact loopback test-schema guard.

Semantic verifier: `python scripts/content/prepare-fp1-rational-domains.py --check`; all 46 domains and 44 finite exclusions in the 62 fresh tasks agree. The verifier does not rewrite the published owner edition. The new semantic and lineage regression is part of Linux CI.

Fresh Arena SQL backup: `C:/Users/tash3/Downloads/arena-before-fp1-rational-domains-20261206.sql.gz`, 44,866,882 bytes, SHA-256 `a80a8c27b93d64eeac9bc6a9ecd776b5dad9370c97de8870358da89d35c97de9`. Complete gzip/SQL verified, 83 table structures. Only data of untouched ExamArchivePaperDocument is excluded.

Final local desktop/mobile sweep and production application remain pending. Commit subject: Correct FP1 rational domains with immutable release history. No changes to maths4u.sbs.

Final local verification: all 74 lesson flows at 1280/375 px pass with Rational 1.1.1, including six natural exact-input cases. Formulas, SVG loading, canonical metadata, source answer checks, worked help, Practice, a distinct fresh variant and Review pass. All 40 retired historical records also match their exact 1.0.1 receipt; an injected task/version fails the new regression guard. The production release before this erratum (072f8c11) has a successful complete Linux CI run (47578654211).
