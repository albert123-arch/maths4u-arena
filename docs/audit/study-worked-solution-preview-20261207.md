# Worked solution in role preview - 7 December 2026

Confirmed case: 9231 Further Statistics > PGF introduction > Your turn 2, `fs-pgf-v1-l01-your-turn-2`. The answers k = 1/7 and P(Y >= 2) = 4/7 grade correctly and include the rendered solution, while the separate Worked solution control fails in View as student.

The unauthenticated production request to `/api/learning/study-solution` for exactly that check returns HTTP 200, a complete solution and no KaTeX error. The role-preview server allowlist admitted `learning/study-check` but omitted the read-only `learning/study-solution` POST. That mismatch produced `PREVIEW_NO_WRITES` before the solution handler ran. This is an authorisation-mode defect, not a numerical answer defect or missing chapter content. Initial release verification covered guest solution requests and role-preview grading separately, and missed their combination.

The correction permits only that exact POST in role preview. The endpoint still requires a publicly published lesson and public visibility; no answer, progress, submission, archive grant or private content is changed. Specific-user inspection stays read only, stale or missing view nonces are rejected, and archive/admin requests remain denied. The regression includes the exact two-field PGF example and those negative permission cases.

The focused suite passes 14 tests, including the screenshot example, retained 90-question PGF bank, full source checks and role permissions. TypeScript and Linux CI are required before production publication. Verification and production evidence are retained in `.local/fs-owner-release-20261207`. Do not infer deployment from this document alone. All course package fingerprints and question keys remain unchanged by this fix.
