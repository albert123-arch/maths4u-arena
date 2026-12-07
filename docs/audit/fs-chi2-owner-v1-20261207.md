# Further Statistics — Chi-squared tests owner edition

Date: 7 December 2026. Scope: local only. Course: 9231 Further Probability & Statistics.
Route: /courses/maths4u-9231-statistics/chapters/chi-squared-tests.
Commit: the local implementation commit containing this report.

## Owner material and complete pathway

The matching Markdown, 79-page Review PDF and Codex ZIP from D:/new_books/my books/further 9231 were inspected together. All 79 PDF pages were rendered and visually reviewed in contact sheets. The repository manuscript is byte-identical to the supplied Markdown and ZIP entry. Teacher implementation notes are excluded from student-facing content.

- Markdown SHA-256: 65d720b19cffc6efee19cb6bd60cf32d804cc5f2717b59b02ec062d91d7c565a.
- Review PDF SHA-256: 1b046fb68dd4036cb35a7440fbd2b2da210ef681fed499ef07886c9bab9e0d51.
- ZIP SHA-256: e79375840490686b1714e536a0520aaec8e19e6007465b6f2ecc06986d9233a7.

Retain all ten lessons, 39 worked examples, 20 Your turn questions, 66 independent exercises, ten Stop and Think checks and the full chapter formula reference. Add 30 independently authored Practice tasks and 30 new-data Review partners. Each lesson includes five glossary terms and its own A4 revision sheet. The existing Arena layout and components are retained.

The sequence covers the Pearson statistic, pooling and degrees of freedom, specified discrete models, fitting binomial/Poisson/geometric models, continuous probability areas, normal models with known or fitted parameters, contingency-table independence, complete row/column mergers, interpretation and mixed examination practice. Prerequisites name the earlier 9709 S2 probability and testing methods. This chapter does not introduce a different syllabus or an AP-specific testing convention.

Formulae and solution steps are live KaTeX, and data/reference tables are selectable HTML. Narrow reader tables retain every value and label in a two-column stacked form. Thirty-three owner illustrations remain native SVG with the supplied colours. Seven source SVGs embedded flat PNG heat maps; these have been replaced with native coloured rectangles preserving their geometry, values and palette. All 33 viewports contain their measured drawing bounds. Seven rendered raster/native comparisons have maximum RGB RMS difference below 2.78/255 and under 0.47% of pixels differing by more than 20 levels, restricted to raster/vector cell-edge antialiasing. No bitmap formula or image element remains in these assets. Media regeneration is byte-identical.

## Learning and checking

Full arguments are written on paper. Selected named fields check hypotheses, estimates, expected counts, grouping or final dimensions, degrees of freedom, statistic, critical value, decision and interpretation where appropriate. Conceptual answers are supported by explicit decisions and complete model explanations, rather than an exact-prose matcher. At most twelve fields are used per check; a contingency table checks the independently determined upper-left cells while its model solution shows the entire table. Hints precede full solutions; answers and help retain the existing separate controls.

Exact answers and three significant figures are accepted unless a different precision is explicitly requested. Normal goodness-of-fit fields also accept consistent MF19 calculations: two-decimal standardised boundaries and four-decimal cumulative probabilities, with explicit bounded numerical tolerances. Fitted estimates and final decisions remain separate checks. A wrong hypothesis, df or conclusion cannot pass because a numerical statistic is nearby. Source 3.6-P3, for example, gives calculator statistic 0.470057 or consistent MF19 statistic 0.549539; both lead to the same non-rejection, and both routes are checked.

Every fresh solution shows the probability model, parameter-fitting calculation where needed, complete original/final expected counts, contributions, constraints, critical comparison and contextual conclusion. Normal solutions show the raw-summary mean/variance substitution and the standardisation step. Discrete solutions include their distribution probability rule and a complete open tail. New data differ between Practice and Review partners.

## Mathematical and syllabus verification

The independent offline verifier covers all 39 worked examples (37 numerical and two conceptual reviews), all 86 source exercises (79 numerical and seven conceptual reviews), and all 60 fresh tasks. There are 409 source expected-frequency cells compared with the printed appendix, 20 MF19 quantiles checked against printed reference values, and 1,686 calculation assertions. The reasoning-review ledger explicitly distinguishes nine conceptual reviews from numerical assertions. New frequency models independently verify total expectations, the expanded Pearson identity sum(O^2/E)-N, valid final expected counts, positive df and contingency margins. Existing SymPy/mpmath are offline helpers; no new runtime dependency is introduced.

Authority: [Cambridge 9231 syllabus 2026–27](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 4.3 (printed p.28), MF19 chi-squared reference table (printed p.42), and general answer-precision guidance. The official PDF confirms Version 5. Every final expected count must be at least five, including exactly five. Contingency mergers combine complete rows or columns, and no Yates correction is required. Model support includes full discrete and continuous tails; fitted parameters cost the appropriate additional constraints.

Explanation benchmarks, checked without copying question wording or worked examples:

- Lessons 1–4 and 9–10: [Save My Exams chi-squared reference](https://cdn.savemyexams.com/pdfs/prqhpb9LS9WL6~NQ.pdf), particularly the staged hypotheses/expectations/grouping/statistic/reference/conclusion structure, discrete probabilities and full tails.
- Lessons 5–6: the probability-area approach from the owner continuous-variable chapter and [Save My Exams normal goodness of fit](https://cdn.savemyexams.co.uk/pdfs/I4Wq2ojXZNMx1Wgx.pdf), especially class boundaries, both exterior tails and distinguishing zero, one and two fitted normal parameters.
- Lessons 7–8 and interpretation in 9–10: [Save My Exams contingency-table explanation](https://www.savemyexams.com/a-level/further-maths/edexcel/17/further-statistics-1/revision-notes/hypothesis-testing/chi-squared-tests/chi-squared-tests-for-contingency-tables/), margins and whole-category pooling.

Cambridge governs the actual conditions and terminology. A non-rejection is insufficient evidence against the null, not proof of independence. The requirement is E >= 5, not strictly E > 5. No foreign-board correction, exact wording or copyrighted external question is transplanted.

## Confirmed source clarifications

These are recorded in the derived teaching edition; the owner source remains byte-exact.

- 3.1-P5: explicitly require positive expected frequencies before dividing in the expanded-statistic identity.
- 3.2-Y1: both maximal four-group adjacent partitions (6,35,28,11) and (6,35,31,8) are valid, with 3 df. The solution and checker retain both rather than imposing an arbitrary merger.
- 3.7-P5: both Video cells have equal largest contribution 64/24. Class A has an excess of eight and Class B a deficit of eight. Both tied cells and their correct directions are explained and checked.
- The seven embedded heat-map rasters described above are converted to native SVG; axes and numeric labels remain unchanged.
- The normal-model A4 tip states the general q-parameter rule, rather than inheriting the Stop and Think wording specific to two estimates. Specified parameters cost no fitted-parameter constraint. This derived-tip refinement leaves the question package and its fingerprint unchanged.

No numerical source-answer error was found in the completed independent checks.

## Preservation and import rehearsal

Edition 1.1.0 is layered over the corrected 1.0.1 package. All 35 authored examination tasks and their assets remain unchanged, including the earlier statistic correction 80.6125. The four existing lesson identities/URLs remain; six substantive lessons are added. The private archive is not edited or imported.

The guarded QA script verifies an existing isolated 127.0.0.1:33317 test database and its exact test-name pattern before connecting. It imports 60 fresh teaching tasks, skips 35 retained authored tasks, reversibly retires only the 32 old training identities and updates zero old tasks. All 67 old import/task/version records remain identical except the reversible archival flags of those training identities. Existing versions, old mappings, progress compatibility and assignments remain intact. Twenty-one protected table hashes, including accounts, progress, attempts, answers, reviews and private archive records, are unchanged. A stale dry-run token is rejected; repeat application writes no audit or release event.

Verification evidence is retained under .local/fs-chi2-owner-v1-20261207. No production connection, push, deployment, content publication or maths4u.sbs modification is part of this stage.

## Final verification

- All 45 selected unit/regression tests pass. After the final normal-A4 clarification, the ten chapter/baseline tests pass again; the task package SHA-256 is unchanged. Focused ESLint and TypeScript pass.
- The final Node 22 Webpack build and Hostinger artifact audit pass (33,825 files). This builds a local artifact only; nothing is uploaded.
- All 96 source forms are entered at 1280 and 375 px. Correct keys pass; every omitted/wrong field is rejected in unit tests. Wrong-answer and full-solution controls are exercised on desktop, and all examples/help render without KaTeX errors. Twenty complete desktop/mobile lesson journeys pass, with zero page errors, duplicate IDs, dangling aria-controls or page/table overflow.
- All 60 fresh tasks pass local API correct/wrong/missing checks plus Hint, Solution and Guidance. Every lesson passes Practice -> fresh variant -> Review, and Review selects its new-data partner in the unit checks.
- All 33 native SVG asset hashes match the manifest; all 33 measured viewports contain their drawings. Seven palette-grid comparisons preserve the supplied colours and geometry. Twenty light/desktop and dark/mobile visual checks pass, including ten full mobile worked solutions.
- All ten A4 routes are noindex, print as single A4 pages and are visually reviewed. The final normal-model A4 is explicitly checked for the general fitted-parameter rule, including the rendered PDF. Notes also render without JavaScript. Canonical URLs and descriptions pass for all ten lessons.
- Twenty-one protected database-table hashes remain unchanged after guest browser/API testing, including the private archive. Guest archive pages remain a noindex access gate and its APIs/assets remain denied.
- The independent historical authored-bank verifier passes 2,440 checks with no warnings or failures. Earlier CRV and Inferential teaching JSON regenerate byte-identically after the small shared converter changes. New SVG regeneration is also byte-identical.

Evidence scripts, logs, screenshots, source PDF contact sheets, ten printed A4 PDFs and preservation hashes remain under .local/fs-chi2-owner-v1-20261207. Long display equations retain the existing internal horizontal swipe where necessary; no page or data-table clipping is introduced. No confirmed defect remains within this chapter stage. Push, deployment and production publication remain outside scope.
