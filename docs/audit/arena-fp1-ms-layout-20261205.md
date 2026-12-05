# FP1 MS display: narrow-screen correction

Local follow-up to `af3e86da`, 5 December 2026. Commit title: `Make archive mark schemes readable on narrow screens`.

## Confirmed defect

In the private Roots review, 9231 November 2013 /11 Q2 squeezed “Commentary”, “Marks” and M1A1 into broken vertical text. It was widespread across source-table MS. The previous checks verified valid KaTeX and no page overflow, but did not test intra-word wrapping or whether a pupil could read a criterion with its marks.

The preview had copied its own table CSS rather than using the application layout. This allowed drift between the two paths.

## Correction

- `prepareArchiveMarkSchemeHtml` annotates existing columns and merged cells from literal source headings; it never extracts an answer from a mixed paragraph or infers marks.
- `renderArchiveMarkScheme` is used by the grant-checked MS response paths and the private preview.
- A single `src/styles/exam-archive-ms.css` styles both.
- Desktop preserves the table columns, merged question/part labels, alternative-method rows and marking codes.
- At 720 px and below, criteria become full-width steps. A part heading and its mark code stay together, followed by the working and guidance. Part and overall totals are explicitly labelled.
- Long formulae break at KaTeX's supported relation/operator boundaries. An unbreakable matrix/array can scroll inside its own cell rather than expanding the table or whole page.
- Source-note blocks are removed from displayed MS, including the unnecessary explanation about alternative maximum marks. The audit notes and original revisions are retained internally.

Existing public lessons, Answer/Solution fields, grants, source assets, the question bank, assignments and learner progress are unaffected.

## Source typography

The preceding transcription deliberately retained several printed defects with visible source notes. The owner requested that those notes be removed. Six MS now have an additive, source-checked typography correction, with the old versions preserved:

- restore a factor sign consistent with the stated roots;
- restore missing variables in real quadratic factors and the constant right-hand side in an alternative differential-equation calculation;
- restore the cubic sign pattern used by the actual recurrence;
- complete the four-root list for a quartic;
- restore the reciprocal-sum denominator sign.

These corrections do not reallocate any marks. New private package: `.local/archive-support-20261205/fp1-roots-ms-typography.json`. Fingerprint: `43ae1a236342554e03ddcbc3d2c9d75424a40cee6417f02df530c269ed4b2728`. A [metadata-only manifest](arena-fp1-ms-layout-20261205.json) is tracked; examination content stays private.

Apply in order on an isolated database: the existing 65-question support pack, the initial 44-MS pack, then this six-question correction. Use the existing local-only MS importer and explicit allowed source roots. Each applied package remains immutable. Replaying an obsolete MS transcription after a newer correction is refused; replaying the unchanged Answer/Solution pack remains idempotent. The correction adds six support revisions (111 → 117) and preserves the underlying non-MS support hash.

## Verification

The focused browser regression opens **all 65 MS** at **375, 768 and 1280 px** offline. It checks actual word/code line boxes, zero page overflow, no whole-table sideways scrolling at 375 px, real HTML/KaTeX, no raster MS and no displayed source notes. The reported 2013 Q2 is included and has saved screenshots.

The application browser rehearsal checks all 65 statement/Answer/Solution/MS API bodies and twelve varied cards at both 375 and 1280 px, including 2013 /11 Q2. Guest/ungranted/wrong-syllabus/expired/revoked access remains denied. Temporary grants are restored.

Unit tests cover six-column rowspan alignment, native four-column tables with multiple row groups, colspan alternatives, note removal, unescaped inequalities, and unrecognised table fallback. Database tests cover the six corrections, source-file fingerprints, stale-parent rejection, rollback and Answer/Solution preservation. The preservation report compares twenty protected table counts and three original-content CRCs with the earlier baseline.

Private owner review remains `.local/archive-support-20261205/fp1-roots-review.html`. No push, deployment or production mutation.

## Topic alternatives

The owner also identified a matrix alternative in a Roots question. Recommended behaviour is a Roots-only view in Roots, the matrix alternative in Matrices, and the complete original EITHER/OR question in Past Papers. This requires explicit source-bound topic sections for the statement and all support resources together. It is recorded as AQ-16; the current display fix does not delete or silently truncate an original examination question.


Verified results: 38 focused unit/database tests plus the all-65 offline browser regression passed (39 total). The offline regression checked 375/768/1280 px; the application rehearsal checked all 65 API bodies and twelve cards at 375/1280 px. Production Webpack/TypeScript build, exact-code ESLint and diff checks passed. The final preservation report confirms twenty protected table counts and three original-content CRCs unchanged, with 117 support revisions. The MS renderer also explicitly rejects otherwise permitted raw images; approved diagram placeholders retain their grant-checked serving path.
