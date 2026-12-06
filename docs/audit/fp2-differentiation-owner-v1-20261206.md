# FP2 Differentiation — owner review edition

6 December 2026. Local implementation and isolated QA only. No push, deployment or production writes.

## Confirmed gap and scope

The previous teaching edition contains six lessons. The complete owner manuscript contains nine. Replace only teaching material; retain the authored examination bank and the private Cambridge archive.

Sources are the owner's Chapter03_Differentiation markdown and 38-page review PDF under D:/new_books/my books/further 9231, and the matching Codex ZIP in Downloads. The unchanged markdown in this repository is byte-identical to the manuscript inside the ZIP. All 38 source PDF pages were rendered and visually inspected in four contact sheets. Fingerprints:

- Markdown: c3e002697d94b66c80f22c7cc386d106bcd47e6c37378d9aabcc6f6762632891.
- PDF: 4916114c4e73db95a2638a17f03332dc7982a595a7fe5ff64fb27b4c68a423b4.
- ZIP: 5cdcf141e9c73b6cc74c75e9d15b6b6cf08cdf5264065bfd3ee9bc12584a21cc.

[Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 2.3, printed p.21, defines the scope. MF19 on printed pp.33 and 35–36 confirms the formula provision, eight standard expansions and their validity intervals. The official document currently identifies itself as Version 5. No arbitrary-centre Taylor theory, general nth coefficient derivations or formal remainder/convergence proofs are added. Arctangent is prerequisite mathematics; inverse-sech differentiation is an application of the inverse method with its branch supplied, not a new memorisation requirement.

Explanation benchmarks were read on 6 December 2026:

| Owner topics | Benchmark and teaching emphasis |
|---|---|
| Implicit derivatives and second derivatives, lessons 1–2 | [SME implicit second derivatives](https://www.savemyexams.com/ap/maths/college-board/calculus-ab/20/revision-notes/analytical-applications-of-differentiation/behaviors-of-implicit-relations/second-derivatives-of-implicit-functions/): retain the variable relation and differentiate every factor. |
| Parametric derivatives, lesson 3 | [SME parametric notes](https://cdn.savemyexams.com/pdfs/93FQx8M3KbzcDGVg.pdf): convert from the parameter to x on each differentiation, with exclusions. |
| Hyperbolic derivatives, lesson 4 | [SME hyperbolic notes](https://cdn.savemyexams.com/pdfs/Vn2Wa0qBBW.pdf): derive from definitions and identities, then include chain multipliers. |
| Inverse derivatives, lesson 5 | [SME advanced differentiation](https://cdn.savemyexams.com/pdfs/AZS-l.pdf) and hyperbolic notes above: reverse the relation and handle principal branches and finite derivatives. |
| Maclaurin methods and mixed synthesis, lessons 6–9 | [SME Maclaurin explanations](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/further-algebra-and-functions/maclaurin-series/maclaurin-series/) and [standard-expansion notes](https://cdn.savemyexams.com/pdfs/PxWSQFVcM9wDaixc.pdf): derivative values before factorials, non-zero-term counting, and degree accounting for composite operations. |

These AP, IB and Edexcel materials are explanatory benchmarks, not Cambridge scope authorities or copied questions. The owner's examples and the fresh exercises are checked independently. Inverse-function branches are verified mathematically rather than inferred from an unqualified inverse notation in a benchmark.

## Complete learning journey

Retain all 29 worked examples, 18 Your turn, 58 independent questions and nine Stop and Think. All question parts and complete teacher solutions remain. Each lesson adds prerequisites, a five-term glossary, method reminders, individual hints, new-data Practice, fresh Review partners and a printable A4.

| Order | Current lesson key | Routing |
|---|---|---|
| 1 | implicit | Existing URL retained |
| 2 | geometry | Existing stationary/local-geometry URL retained; extended to the full second-implicit-derivative lesson |
| 3 | parametric | Existing URL retained |
| 4 | functions | Existing URL retained for hyperbolic differentiation |
| 5 | inverse_functions | New substantive lesson |
| 6 | maclaurin | Existing URL retained |
| 7 | standard_expansions | New substantive lesson |
| 8 | implicit_series | New substantive lesson |
| 9 | mixed | Existing URL retained |

All 85 source forms check named mathematical results, exact expressions, coordinates, derivative values, coefficient templates, domains or reasoned choices. Proofs and sketches explicitly require written working and comparison with the complete solution; a correct field is not presented as automatic proof assessment. Terms above degree six use named coefficients rather than extending the global polynomial parser. Estimates accept the polynomial's computed value or three significant figures; exact demands remain exact.

There are 27 fresh Practice families and 27 paired variants, all newly authored with complete intermediate steps and individual hints. The answer engine is reused without a global semantic change. Whole rational expressions, equivalent tangent/normal equations, strict intervals and natural exact exponential/logarithmic values are tested.

Arena design and fonts remain unchanged. All formulae and worked steps are real KaTeX and source tables are semantic HTML. The 18 source graph illustrations become 20 native SVG panels, preserving owner paths and colours. Exact source EOF/exporter whitespace and cross-platform hashes are protected by narrowly scoped .gitattributes rules. Multi-panel figures are separated for phone readability. Three-column derivative/series tables keep all source cells in two readable columns. Empty duplicate Stop and Think headings are removed, retaining one actual interactive card per lesson.

## Confirmed display corrections

- Five owner SVG exports clip outer annotation strokes by about one pixel: implicit_stationary, implicit_tangent, mac_product, mixed_param and param_log. Extend the drawing viewBox by two units on every side, retaining physical dimensions and all native paths. Measured bounds now fit every one of the 20 panels.
- Each A4 example is paired with its actual matching curve: the stationary ellipse, trigonometric parametric branch, inverse-cosh branch, cosh Maclaurin approximation and mixed implicit curve. No unrelated example is placed above the illustration.
- Fractional exponents use fully typeset TeX fractions in the derived material. The original markdown/PDF remains unchanged.

No confirmed mathematical erratum was found in the owner's supplied questions or solutions.

## Preservation and isolated rehearsal

Current package 1.1.0 supersedes teaching material in differentiation-v1.json 1.0.1. All 77 authored examination questions are byte-for-byte unchanged in their active package objects: 189 parts, 684 suggested marks, IDs, provenance, lesson placement and assets. The private archive is untouched. Forty-eight previous short/variant teaching tasks are retired reversibly, preserving their identities, immutable versions and stored progress. There are 131 active questions after the update.

The single existing QA database is guarded by MATHS4U_ENV=test, host 127.0.0.1, port 33317 and an exact matching test schema name. Dry run: 54 creates, 77 skips, 48 teaching retirements, nine lesson changes and zero old-task updates. All 125 old task/version records are compared individually; only the intended retired flags may change. Counts and hashes of 21 protected tables remain unchanged, including accounts, progress, assignments, attempts, answers, grades, presentations, archive content and grants. Retained authored questions retain old-version evidence aliases; no evidence is assigned to a different new task. Replaying the import produces ALREADY_APPLIED and zero writes.

## Verification

- 328 exact symbolic assertions, including independent checks of all 29 source examples, all 76 Your turn/independent questions and every one of the 54 fresh tasks. This is separate from grading-key acceptance tests.
- The unchanged baseline bank also passes its existing 1,209 mathematical assertions, including 77 authored questions and 225 parsed solution claims.
- Complete-key, wrong-field and missing-field tests for all 85 source checks and 54 practice tasks; matching self-study help, legacy 1.0.x study lookup, review partners and no answer-key leakage.
- All 37 selected tests, TypeScript, focused lint and the final Node 22 Webpack production build pass. The standalone artifact audit passes for 33,697 files, with private dotenv, local fixtures and credentials excluded.
- Production-build local browser tests at 1280 and 375 px: all nine lessons at both widths, every source form, individual solutions, examples, Practice, fresh variants, Review, tables, images, duplicate IDs and aria-controls. No page errors or horizontal page/table clipping.
- 54 local API flows: correct/wrong/missing answers and separate hint, solution and guidance requests.
- All 20 served SVG hashes checked; all nine revision routes are noindex; notes render with JavaScript disabled. Guest archive content and assets remain denied.
- Nine one-page A4 PDFs rendered and visually checked. Final print and desktop/mobile evidence is under .local/fp2-differentiation-owner-v1-20261206.

No production connection, push, deployment or indexing submission is part of this stage. Commit: the local implementation commit containing this report.
