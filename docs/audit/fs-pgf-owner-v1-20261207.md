# Further Statistics — Probability generating functions owner edition

Date: 7 December 2026. Scope: local only. Course: 9231 Further Probability & Statistics.
Route: /courses/maths4u-9231-statistics/chapters/probability-generating-functions.
Commit: the local implementation commit containing this report.

## Complete owner material

Read the supplied PGF_9231_Theory.md, matching 16-page PDF, PGF_9231_Codex.zip and interactive-preview.html together. The spelling interactive-preview/.html in the request resolves to the existing interactive-preview.html. All 16 PDF pages were rendered and visually reviewed. The repository Markdown and practice JSON are retained byte-exact. The ZIP theory differs from the standalone Markdown only in five relative illustration path prefixes. The standalone preview is identical to the ZIP preview. Five small exact source SVGs are retained for reproducible conversion; the ZIP, PNG duplicates and standalone HTML application are not copied into the public site.

Source SHA-256:

- Markdown: ed64f749167c068f543614063561754a00e780122c8728e3912f3f26ce4883ee.
- PDF: 410403961ce91aad2c29202ac9fdaaae508dc7193f99212f92c20bf94633efbb.
- ZIP: 1b501e837f71f3d40aca613e17423fe006f115f822d26b0319a4136bf360d491.
- Interactive prototype: 03c0767f9b663f3ada90054d858551460cf504319d7e5c662c770f52fc6cc22d.

All eight lessons are retained: introduction, standard distributions, coefficient extraction, moments, independent sums, transformations, repeated observations and modelling. They contain all 30 source worked examples, 31 Your turn tasks, eight Stop and Think checks, twelve prerequisite diagnostics and four marked mixed-review questions. Complete proofs/derivations are retained; named-result fields are explicitly described as checkpoints rather than automatic proof assessment. Optional diagnostics appear in Extra practice, so they do not obstruct the first explanation. Every lesson has five glossary terms, prerequisites/objectives, common mistakes, an exam tip and its own A4 sheet. The source appendix checklist remains available in the final lesson.

## Curriculum and explanation benchmark

The [official 2026–2027 Cambridge 9231 syllabus](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 4.5 on printed page 28, requires PGF construction/use including uniform, binomial, geometric and Poisson laws; PGF moments; and independent products. Printed page 39 supplies the definition and moment formulae. The standard PGFs are derived from their mass functions. Repeated geometric counts and unfamiliar stopping/conditional models are applications of these methods, not extra named syllabus distributions. The source's finite-moment and signed-support restrictions are retained.

[Save My Exams PGF explanations](https://cdn.savemyexams.com/pdfs/HqC6ieP50Trr6LMj.pdf) were reviewed across coefficients, moments, standard laws, independent sums and transformations as an explanation benchmark for all eight lessons. Their Edexcel formula-book statements are not treated as Cambridge requirements. Arena includes infinite series as well as polynomials and distinguishes mixtures from independent sums. No external questions or prose were copied.

## Mathematics and deterministic checking

The independent verifier derives all 190 automatic questions from their statements, rather than trusting their canonical keys. It checks normalisation, finite non-negative coefficients, moments, direct finite convolutions, transformed outcomes, repeated-count compositions, series coefficients and all 70 sets of MC distractors. The 38 complete written questions are independently modelled and all parts reviewed, including support, distribution identification, proofs and their scalar answers. All 30 manuscript examples are reconciled with separate models, finite-distribution cross-checks or explicit symbolic proofs. The legacy 50 authored exams and 40 automatic questions retain their separate 1,504-assertion verification.

The exact expression checker is opt-in through a saved pgf:true descriptor. It compares rational functions and exponentials of finite Laurent polynomials symbolically. It accepts equivalent exp/e notation, products of exponentials, factorised polynomials, cancelled uniform sums and negative integer powers. It never samples a few numerical values, evaluates source code or imports a computer-algebra dependency. Input length, token count, nesting, degrees, coefficient sizes, terms and operation count are bounded. Existing expression grammar and historical assignments retain their prior semantics.

All 228 supplied bank tasks are added: 70 MC, 120 SHORT and 38 WRITTEN. The existing 90 questions remain byte-identical, giving 318 total. The new automatic questions are grouped into 44 skill families, each with at least two distinct prompts for Practice/Review. No question is removed or silently overwritten. The package's practice_pool flag permits these larger opt-in pools while retaining the old limits for other packages. Written tasks retain their complete part structure and are assessed on paper against authored criteria. Source shorthand such as A1 each derivative is expanded into explicit individual criteria whose totals match every part and question. These are Maths4U criteria, not an official Cambridge mark scheme.

Three confirmed source defects are formatting-only: unmatched dollar delimiters in pgf9231-mc-059, pgf9231-short-095 and pgf9231-short-100. They are repaired only in generated presentation; original source bytes remain intact. No source mathematical answer error was found in this review.

## Formulae, diagrams and native explorations

All formulas, probabilities and worked algebra are KaTeX; all data/reference/convolution tables are HTML. Five owner illustrations become eight cropped/redrawn SVG panels and one HTML convolution table. Six further probability graphs give 14 native SVG files overall, with no embedded bitmap, external script or foreignObject. The transformation comparisons are split into readable individual panels, while the stopping tree is redrawn vertically for a narrow screen. All essential probabilities and complete equations remain selectable text alongside the graphs.

Four native exploration types reuse Arena's controls, colours and scoped CSS: coefficient weights, convolution pairs, integer transformations and repeated geometric counts. There are five placements, including a moments mode of the coefficient model. Exact BigInt fractions drive the tables, coefficients, means and variances; approximation is only a labelled display. Bounds and invalid inputs remove stale results. Edge cases include all-zero weights, a zero multiplier, negative outcomes, totals below the minimum and success probability one. They make no progress or production-data requests.

A4 review identified two presentation mismatches: the introductory diagram used parcel probabilities while its text used the normalising-constant example, and the transformation diagram showed 2X while its text used 3X+2. Both A4 texts now use their displayed model. A separate horizontal stopping-count graph replaces the small vertical tree on A4; the full tree stays visible in Notes. This changes presentation only: the task-package file hash and every key remain unchanged.

## Safe local import rehearsal

Package 9231-stats-pgf 1.1.0 layers over 1.0.1. The five old lesson IDs/URLs and all old question identities, assets and immutable versions remain; three substantive lessons are added. Historical teaching remains pinned to its old package version until the new edition is explicitly imported.

The guarded rehearsal connects only to the existing loopback test database on port 33317, with an exact test-name allowlist and matching database-name assertion. It creates 228 tasks, skips 90, updates none and retires none. All 90 prior import/task/version records compare identically. A stale dry-run token is rejected and repeated application produces no release/audit write. Retained task versions preserve their previous progress aliases. Hashes of 21 tables protect accounts, progress, attempts, assignments, grades, presentations, archive records and grants. No production database is accessed.

## Verification

Verification evidence remains under .local/fs-pgf-owner-v1-20261207. The final presentation build and preservation pass are complete. No push, deployment, live publication or maths4u.sbs write is part of this stage.


- All 71 selected tests pass: 20 focused package/expression/exploration tests and 51 historical FS, exact-constant/rational, archive regressions. Focused ESLint passes. Node 22 Webpack compilation and TypeScript pass; the final local Hostinger artifact audit passes for 33,888 files. No artifact is uploaded.
- Every one of the 55 source forms accepts its complete key at both 1280 and 375 px, for 110 browser submissions. Desktop wrong-answer and worked-solution controls are exercised; unit tests reject every omitted and altered field. All eight lessons pass Practice → fresh variant → Review. All 190 new automatic questions pass API correct/wrong/missing and Hint/Solution/Guidance checks. All 38 full written tasks return complete solutions and criteria with exact mark totals.
- Sixteen additional desktop/mobile visual journeys check the native interactions and complete written-question/criteria display. All five exploration placements pass invalid-input, reset and relevant boundary cases; reset works from the keyboard. A final sixteen-page-view pass has zero page errors, duplicate IDs, dangling aria-controls or horizontal page overflow. Reader tables fit, native diagrams load, canonical paths remain correct and descriptions stay within 160 characters.
- All 14 served SVG hashes match the final manifest; visible text/geometry lie inside the measured viewports. All eight revision routes retain noindex and print as single A4 pages with their text inside the page bounds. All eight final sheets are visually inspected, with diagrams reconciled to their numerical examples. Notes remain server-rendered without JavaScript.
- The final generator also runs with the owner Downloads/ZIP/PDF directory intentionally unavailable: all 20 checked JSON/SVG files remain byte-identical after regeneration from the retained repository inputs. Its output does not depend on the owner's absolute Windows paths.
- The question-package hash is unchanged by the final A4/diagram refinements. After every browser/API test, all 21 protected database-table hashes still match their pre-import values. Guests see the noindex private-archive gate; archive APIs, MS and figure endpoints remain denied. All old question/import/version identities and progress aliases remain intact.

No confirmed defect remains in the reviewed local chapter scope. Source checks, native widgets, proof-writing limits, immutable versions and source/print adapters are documented and reproducible. Production import/push/deploy remains a separate owner action.

## Release preflight follow-up, 7 December 2026

The owner authorised publication of all five Further Statistics editions including 3ae3d419. Linux CI on that commit confirmed every mathematics verifier, including the new FS source generators, but caught an older curriculum regression test reading historical Non-parametric section/check IDs from the latest edition. The historical assertions now explicitly select 1.0.0, preserving their original MF19 boundary keys. A separate current-edition regression confirms that the three dedicated normal-approximation lessons are core, contain the correction explanations, worked intermediate steps and interactive checks. No content, numerical key, permissions or database behaviour changed. All 30 focused curriculum/non-parametric tests pass. Production publication evidence will be retained privately under .local/fs-owner-release-20261207.
