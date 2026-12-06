# Further Statistics — Inferential statistics owner review

Date: 6 December 2026. Scope: local only. Course: 9231 Further Probability & Statistics.
Route: /courses/maths4u-9231-statistics/chapters/inferential-statistics.
Status: implemented and locally verified.
Commit: the local implementation commit containing this report.

## Owner sources and completeness

The matching owner manuscript, 62-page Review PDF and Codex ZIP under D:/new_books/my books/further 9231 were checked together. The repository manuscript is byte-identical to the supplied original/ZIP. All 62 PDF pages were rendered and visually inspected in contact sheets; every worked solution and exercise answer was also read as text. The private implementation notes at the end are excluded from student lessons.

- Markdown SHA-256: 2ac0398f8e09f7925311b053944eedca105b417ccc9619817f8f5d9f5a2ec2e1.
- Review PDF SHA-256: 25550e35c69d7dab3b6714cfbf456d07b48afa4334d1b0ed59c8819d04264d95.
- ZIP SHA-256: 1aea65b0ffcb59b3f5a6abd18e8faaf2085c4347956da11d3ad095d205be096f.

All 12 lessons, 42 worked examples, 24 Your turn questions, 78 independent exercises, 12 Stop and Think checkpoints and the complete formula reference are retained. In addition, 36 fresh Practice tasks have 36 new-data Review partners. Each lesson has five glossary terms and a matching A4 sheet. All 34 geometric illustrations are native SVG with the owner's colours and measured, padded viewports. Formulae and solution steps are KaTeX; data/reference tables are selectable HTML. Three-column decision tables retain all cells as labelled details in two columns on narrow screens.

## Teaching and answer checking

The chapter teaches sampling and estimators, hypotheses, one-sample t procedures, pooling, independent and paired t-tests, known/large-sample normal tests, intervals for means and contrasts, inverse interval problems, model selection and mixed examinations. Sampling and hypothesis lessons explicitly recap 9709 Statistics 2 prerequisites rather than claim those foundations are new Further topics.

A complete test/interval remains a written solution. Named machine fields check the selected method, population hypotheses, estimates, standard error, degrees of freedom, signed statistic, positive reference magnitude, limits and decision where applicable. Open explanations, assumption justifications and contextual prose are compared with complete model solutions and a self-check prompt, not an exact wording match. The checking contrast is named; a consistently reversed contrast remains valid in written work. At most twelve fields are used per source form. Answers, hints and full solutions remain separate controls.

Unless exact values or another precision are requested, numeric checks accept exact expressions and three significant figures. MF19 table calculations are also supported: normal p-values accept the nearest two-decimal standardised value with the four-decimal cumulative table entry; confidence bounds allow the printed three-decimal critical multiplier. This tolerance is explicit in each saved descriptor, bounded and separate from the method/decision checks. A wrong method or decision is not rescued by a nearby statistic. Exact-only historical keys retain their semantics.

## Mathematical verification and scope

The separate verifier compares against literal reference values transcribed from the owner's solution appendix, rather than merely replaying generated answer keys. It covers all 42 worked examples (38 recalculated numerical examples and four reviewed reasoning examples) and all 102 source exercises (83 numerical and 19 conceptual). The ledger distinguishes its 23 reasoning reviews from automatic numerical assertions. All 72 fresh tasks have their own calculation ledger. Twenty-four t-quantiles are compared with the printed MF19 entries to table precision. No SciPy or new runtime dependency is introduced; existing SymPy/mpmath provide offline exact arithmetic and beta-function quantiles.

Scope authority: [Cambridge 9231 syllabus 2026–27](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 4.2, printed p.27 and MF19 pp.38–41. The official supplied PDF confirms Version 5. The chapter uses common-variance pooled t with n_A+n_B-2 degrees of freedom, a one-sample t on paired differences, and a justified normal approximation for large independent samples. Welch tests, F-tests and ANOVA are not introduced.

Explanatory benchmarks checked, without copying their examples:

- Lessons 1–2 and 7: [Save My Exams normal-mean testing](https://cdn.savemyexams.com/pdfs/shJpVc8v8h5MJrtw.pdf) and [sample means](https://www.savemyexams.com/us/ap/statistics/college-board/26/revision-notes/inference-for-quantitative-data-means/inference-for-means/sampling-distributions-for-sample-means/): distinguish population SD from SE, name the null and tail before calculating.
- Lessons 3–5: [Save My Exams t-distribution](https://www.savemyexams.com/us/ap/statistics/college-board/26/revision-notes/inference-for-quantitative-data-means/inference-for-means/the-t-distribution/) and [independent mean tests](https://www.savemyexams.com/ap/statistics/college-board/26/revision-notes/inference-for-quantitative-data-means/inference-for-means/hypothesis-tests-for-differences-in-population-means/): organise the reference, statistic and conclusion. Their AP unpooled/conservative-df conventions are not used; Cambridge's pooled model governs lessons 4–5.
- Lesson 6: [Save My Exams matched-pair tests](https://www.savemyexams.com/us/ap/statistics/college-board/26/revision-notes/inference-for-quantitative-data-means/inference-for-means/hypothesis-tests-for-differences-in-matched-pairs/): one signed difference per independent unit, including negative and zero differences.
- Lessons 8–10: [Save My Exams intervals for mean differences](https://www.savemyexams.com/ap/statistics/college-board/26/revision-notes/inference-for-quantitative-data-means/inference-for-means/confidence-intervals-for-differences-in-population-means/) and [paired intervals](https://www.savemyexams.com/us/ap/statistics/college-board/26/revision-notes/inference-for-quantitative-data-means/inference-for-means/confidence-intervals-for-differences-in-matched-pairs/): point estimate plus/minus multiplier times SE; interpretation of coverage and contrast order.
- Lessons 11–12 cross-check those methods, their assumptions and contextual conclusions. The source owner tasks, Cambridge model requirements and independent calculations determine the actual mathematics.

No AP-specific sample-size cutoff, conservative degrees-of-freedom shortcut or external question wording is transplanted.

## Confirmed corrections

- Medium student impact: a source box followed by ordinary prose/geometry lost that following content in the shared converter. An opt-in parser correction preserves the three affected tails (sampling variance/SE, weighted pooling and contrast direction). A regression test checks each paragraph and graph. Regeneration confirms the already committed CRV edition is unchanged; other owner chapters are not rewritten.
- Worked example 2.10.1: the exact half-width of its printed rounded interval is 1.4804; the displayed equality 1.48037 is corrected in the derived lesson.
- Explicit three-significant-figure recovered summaries keep terminal zeroes: 6.40, 9.00 and 4.00. The raw owner manuscript remains unchanged; derived errata are recorded separately.
- The fifth Stop and Think solution explains why each separately estimated group mean costs one degree of freedom, instead of presenting only a formula.
- All twelve A4 self-checks address their actual statistical method; the model-selection sheet separates its five choices into readable paragraphs. Degrees-of-freedom symbols are typeset with proper subscripts.
- Removed repeated generic checking paragraphs from the 102 source exercise prompts. Every original condition is retained; the existing form instructions and field-specific precision hints remain. Complete check metadata, keys, hints and solutions are byte-equivalent before/after this presentation-only correction.

## Preservation and isolated import

Version 1.1.0 builds on baseline 1.0.0. All 67 existing authored examination questions, their marks, provenance and assets are unchanged. All six existing lesson URLs remain, with six additional substantive topics. Only 48 former teaching identities retire reversibly; preserveRetiredProgress is enabled. Immutable old versions, assigned work, attempts, student evidence and archive content/grants are preserved. Historical study requests retain their old teaching edition.

Strictly guarded loopback QA import: create 72, update 0, skip 67, retire 48; 139 active questions. All 115 previous import/task/version records are compared in full, apart from the intended reversible archival timestamp. Current-version mappings preserve the exact retained task versions and their old-version aliases. Invalid stale dry-run tokens are rejected. Repeated application is zero writes, including audit/release counts. Counts and hashes for 21 protected tables remain unchanged.

## Verification evidence

63 distinct selected tests, focused ESLint and TypeScript pass. Source forms check complete correct data, every field omission and wrong values; public lesson DTOs do not contain answer keys. All 72 Practice/Review partners grade correctly, and Review selects an unseen family partner.

The full Node 22 Webpack build and 33,787-file distribution audit pass. The final A4/prompt-only presentation changes were followed by a fresh Webpack preview build and TypeScript validation. The complete question-package hash is identical before/after those presentation amendments; no QA receipt adjustment is needed.

Browser verification: every one of 114 source forms accepts its complete key at 1280 and 375 px (228 complete submissions); desktop also checks known wrong answers and individually loaded full solutions. Seventy-two bank API flows check correct/wrong/missing responses and hint/solution/guidance access. All twelve lessons complete Practice → fresh variant → Review. No browser errors, duplicate IDs, bad aria-controls, page overflow or clipped HTML reader tables were found.

A separate 24-run desktop/light and mobile/dark sweep checks all native geometry, canonical URLs and descriptions, plus a full numerical worked solution on mobile in every lesson. Long display equations retain the existing scrollable formula container rather than shrinking the notation. A targeted phone check confirms all ten overflowing display equations in two long numerical solutions can be scrolled to reveal their right-hand ends.

All 34 served SVG hashes match. All twelve revision routes are noindex; each A4 sheet prints as one page, with typeset symbols in its method-specific self-check. Final PDF contact sheets were visually inspected. Notes render without JavaScript. Guest archive content and asset endpoints remain denied. The final protected-table readback again confirms all 21 counts/hashes unchanged, including accounts, attempts, work, evidence and private archive content/grants.

Private reproducible evidence: .local/fs-inference-owner-v1-20261206 (selected-tests.tap, preservation.json, api-report.json, browser-report.json, visual-report.json, equation-scroll-report.json, final-report.json, print-report.json and rendered sheets).

No push, deployment, production data access or maths4u.sbs change.
