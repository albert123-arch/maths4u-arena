# Further Statistics — Continuous random variables owner review

Date: 6 December 2026. Scope: local only. Course: 9231 Further Probability & Statistics.
Route: /courses/maths4u-9231-statistics/chapters/continuous-random-variables.
Status: implemented and locally verified. Commit: the local implementation commit containing this report.

## Owner source and completeness

The owner's matching markdown, 59-page Review PDF and Codex ZIP under D:/new_books/my books/further 9231 were checked together. The repository manuscript is byte-identical to the ZIP manuscript. All 59 PDF pages were rendered and visually checked in contact sheets; every worked solution and practice answer was also read as text.

- Markdown SHA-256: 6b5a9fcbe91a4c48f539e4fd75b37f3f3a5257939d5ab4d9383bd20a009ed701.
- Review PDF SHA-256: 31a62445747c1d523f2218db58b5b6af5cd40269a40500d998219ed15a9df5bf.
- ZIP SHA-256: 8989a87c2a9ca4fac31ec557553218d5671a5c91e735bc21bdf10ffff709047e.

The edition retains all 10 lessons, 39 worked examples, 20 Your turn questions, 66 independent problems, 10 Stop and Think checkpoints and the complete chapter formula reference. It adds 30 independent Practice tasks with 30 fresh Review partners. No source problem is omitted or reduced to a single substituted answer. Proofs, sketches, complete piecewise definitions and explanations remain written tasks with complete model solutions; machine fields check explicitly named intermediate/final results.

## Preservation and versioning

Current package 1.1.0 builds on the corrected 1.0.2 package, retaining all nine earlier CDF notation corrections and the 1.0.1 ancestor. All 38 authored examination questions and their original marking, provenance and assets are unchanged. The five existing lesson URLs remain; five additional lessons fill the fuller source structure.

Only 40 old teaching identities are retired, reversibly. Their immutable task versions, attempts, student evidence, work and assignments remain. preserveRetiredProgress is enabled. Historical study requests remain pinned to their old teaching edition; current results are never credited to a retired unrelated task. The restricted Cambridge archive is not modified.

Guarded loopback QA import: create 60, update 0, skip 38, retire 40; 98 active questions. All 78 pre-existing import/task/version records are compared in full, except the intended teaching archival timestamp. Replay is zero writes. Retained current-version mappings and prior-version aliases agree.

## Mathematics and benchmarks

The independent SymPy verifier recalculates all 39 worked examples and all 86 Your turn/independent exercises, including density integrals, moments, quantiles, conditional probabilities and transformed CDF/PDF branches. Fresh tasks have a separate symbolic calculation ledger. Exact logarithmic variances and ratios now use bounded symbolic rational expressions in normalised log atoms; older linear-log keys keep their existing grammar. Approximate fields additionally accept bounded exact constant expressions such as 1 - exp(-2), without replacing exact-only grading with decimal comparison.

Scope was checked against [Cambridge 9231 2026–27 syllabus](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 4.1, printed p.27; 9709 P5/P6 prior knowledge is explicitly signposted. Simple one-variable transformation methods are included; joint densities and multivariable Jacobians are not introduced.

Explanatory benchmarks, with independently authored owner examples retained:
- Lessons 1–2: [Save My Exams PDF explanations](https://www.savemyexams.com/international-a-level/maths/edexcel/20/statistics-2/revision-notes/statistical-distributions/continuous-random-variables/probability-density-function/) — distinguish height from area, check positivity and total probability, split pieces.
- Lessons 3 and 7–10: [Save My Exams CDF explanations](https://www.savemyexams.com/international-a-level/maths/edexcel/20/statistics-2/revision-notes/statistical-distributions/cumulative-distribution-function/cumulative-distribution-function/) — accumulate earlier mass, preserve constant gap branches, differentiate after defining the event; Cambridge sets the Further transformation scope.
- Lessons 4–6: [Save My Exams continuous-variable notes](https://cdn.savemyexams.com/pdfs/D2fYmGnXq3V8t9QM.pdf) — percentile branch choice and weighted moments; improper-integral reasoning follows the supplied owner manuscript and Cambridge scope, not a claimed SME 9231-specific chapter.

No external worked example or examination wording was copied into the teaching edition.

## Confirmed corrections and presentation

- Worked example 1.4.3 states 1.30 for three significant figures; its correct rounding bracket is unchanged.
- Exercise 1.3-Y1 groups both integrand terms under the integration operator; the numerical/polynomial answer is unchanged.
- Formula quotients and fractional powers use proper KaTeX fractions. Tables are HTML, not SVG formula images.
- Forty-one referenced source illustrations yield 46 native geometry panels; the procedural transformation flow is HTML/KaTeX. Native owner paths/colours are retained. Padded viewports include all measured annotations. Split panels have truthful panel-specific expectation/probability captions.
- Every A4 example identifies the actual model in its graph. No unrelated example is paired with the figure. Each of ten A4 sheets prints as one page.
- Wide reference tables retain all cells in two labelled columns for narrow screens. Figures remain visible before example solution steps are expanded.

## Verification evidence

58 distinct selected automated tests pass: chapter source checks, fresh variants, exact/rounded constant semantics, historical packages and corrections, general answer types, course tree, metadata and progress compatibility. Focused lint, TypeScript and the final Node 22 Webpack preview build pass; the full distribution audit also passed before the final caption-only preview refresh.

The local browser exercise checks every source form correctly at 1280 and 375 px, known wrong answers and individually loaded full worked solutions on desktop, and Practice → fresh variant → Review in every lesson. Sixty bank API flows cover correct/wrong/missing answers and distinct hint/solution/guidance access. No formula errors, duplicate IDs, bad aria-controls, page overflow or clipped reader tables were found. All 46 served SVG hashes match. All ten revision routes are noindex; notes render without JavaScript. Guest archive content/assets remain denied.

A caption-only amendment to the uncommitted loopback preview fixture required a new lesson version and matching local preview receipt: all 98 question hashes were verified identical first. No runtime import permission or immutable production-release guard was changed. The final check again compares counts/hashes for 21 protected tables, including account, progress, attempts, submitted work, teacher presentation and archive tables.

Private local evidence and rendered A4 sheets: .local/fs-crv-owner-v1-20261206.
No push, deployment, production data access or maths4u.sbs change.
