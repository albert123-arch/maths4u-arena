# FP2 owner-edition publication — 6 December 2026

Owner authorised the latest ready Arena updates; maths4u.sbs is excluded.
Commit 229b58c1 contains the five reviewed owner editions. Linux Node 22 CI run
47643524235 passed; Hostinger deployment 01a24b25-737d-7107-bb09-48ee863b05c9
was observed Completed / Current. All five packages were applied through the
existing authenticated administrator interface and retain PUBLISHED state at 1.1.0.

The reviewed dry runs created 312 short tasks, preserved 357 authored examination
tasks, retired only 232 former teaching tasks reversibly, and recorded zero old
question-version updates and zero practice-progress resets. The private archive
was not imported or modified. A fresh transactional SQL backup and before-state
checksums cover the existing bank, archive, accounts, work and learner progress.
Unchanged binary paper-document data was excluded from that logical export;
its table schema remains included and no paper-document operation is part of this release.
Private evidence stays in .local/fp2-owner-release-20261206; no SQL or credentials enter Git.

## Confirmed mobile comparison-table overflow

Affected URL: /courses/maths4u-9231-fp2/topics/fp2_hyperbolic_exponential.
Severity: minor readability defect, not a mathematics or checking defect.
At 375 px the three-column comparison table retained desktop 14 px horizontal
cell padding and needed horizontal scrolling. Formula size was already readable.
The table occupied a 302 px container but its contents required 318 px in the live view.

Correction: within lesson notes and at widths up to 510 px only, use 8 px inline
cell padding and remove the generic cell minimum width. Keep the 15 px font,
KaTeX formula sizes, table semantics and scrolling for genuinely wide tables.
Stem-and-leaf tables keep their independent layout. Desktop and A4 styles are unchanged.

Verification: reproduced in the in-app browser on the published page, then tested
the public server-rendered page in one lightweight local fixture with scripts
removed. The correction is extracted from the actual CSS module and scoped to
the rendered note class. At 375 px: scroll width equals client width (302 px),
no KaTeX errors and unchanged 15 px cell text. At 1280 px: desktop padding remains
8 px 14 px. Source CSS parsed and git diff checked before committing.
A resource-heavy local Next development preview was stopped after worker allocation
failure; no user program or database was stopped or changed. Its failure is not a
production failure or a substitute for the completed Linux/Hostinger build checks.

The final live HTTP, responsive-browser, package-version and preservation results
are recorded separately in the release evidence directory after publication.
