# FP1 Vectors — owner edition, 6 December 2026

## Scope and current instruction

Update teaching from the owner's Chapter 06 manuscript and review PDF; preserve the existing site theme, authored examination questions, closed archive, accounts and learner evidence. The owner subsequently held all publication and will replace the Induction manuscript. This stage is LOCAL ONLY. Do not push, deploy or import it into production under the earlier publication authorisation. Induction remains unchanged.

## Sources

- Owner Markdown: `Maths4U_9231_Chapter06_Vectors.md`, original SHA-256 `24f618b60d67675e05f438a5cfd4b9f06d47839565687a9efb459b1af6b8c213`.
- Canonical repository source `vectors-source-v1.md` normalises only trailing whitespace and the final newline; SHA-256 `e193f269fcc77a8485486117d4c76ddba5f72e9e4fe40b13bb39a2d070db24e4`. Original Downloads bytes are preserved.
- Owner review PDF: 51 pages, SHA-256 `505778ab9fbb8a04624c6787976ad496ea2572d97c5c15770aacb16eb76b699c`. Downloads originals are unchanged. Native source figures were inspected before reconstruction; no pages or formula images are served as lessons.
- Official Cambridge 9231 2026–2027, section 1.6 (printed p.18), verified against https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf . Scalar/vector products, line/plane intersections, feet, angles, skew distances and common perpendiculars are covered.
- Pedagogical benchmarks: Save My Exams vector lines https://cdn.savemyexams.com/pdfs/6BLu.pdf and vector planes https://cdn.savemyexams.com/pdfs/~JHkBL-6aLgFxh9R.pdf . Compare the distinction between direction/normal angles and the need to locate both perpendicular feet. No third-party explanation or question was copied.

## Delivered locally

Ten complete lessons retain all 30 worked examples, 20 Your Turn, 10 Stop and Think and 64 independent exercises: 94 source checkpoints. Separate Practice and Review add 30 primary questions and 30 fresh variants with their own working and named result fields. Three parts in each lesson connect explanation, worked examples, decisions and independent work. Proofs, classifications and full geometric arguments still require written reasoning; the UI explicitly distinguishes that from checking named results.

Confirmed checker limitations are fixed with opt-in immutable descriptors: three-variable Cartesian equations, exact coordinate triples, either unit-normal direction, non-zero equivalent normals, complete vector lines and complete vector planes. Alternate anchors and independent in-plane bases are accepted. Zero directions, dependent plane bases and off-plane anchors are rejected. The existing pi and two-variable polynomial keys are unchanged; term, degree, token and nesting limits remain bounded. No evaluator or production dependency was introduced.

Input grids identify position and direction columns. A three-component tuple can be pasted into a vector column; vertical keyboard movement remains available. Public projections carry only the entry metadata and never an expected answer. Full worked explanations remain behind their existing controls.

All 29 illustrations are safe local SVG geometry, reconstructed from exact source data in the owner's blue/orange palette. This is recorded explicitly in the diagram manifest. Source label overlaps were corrected; right-angle markers identify feet. The line in worked example 6.5.1 is parallel and separate, not intersecting. Formulae and worked calculations remain KaTeX; source tables use HTML. New source geometry is visible before solution steps are opened and is not duplicated inside those steps. Ten lesson-specific A4 sheets use the existing print template.

The generated parallel line-plane practice case correctly permits a zero angle. Its prompt says zero to ninety degrees rather than requiring an acute angle. Two unused loopback QA draft prompts were aligned before the local commit; the numerical keys and all original 124 task/version records were untouched.

## Preservation

Package `9231-fp1-vectors` moves from immutable 1.0.0 to owner edition 1.1.0. All five existing lesson IDs and keys remain, with five additional lessons. All 84 authored examination objects and eight historical solution assets remain unchanged. Only the 40 named old teaching identities are reversibly retired; task identities, old version contents, import mappings, assignments, attempts, answers and progress remain intact. Retired evidence is not relabelled as mastery of new questions.

The guarded local rehearsal uses the existing isolated loopback test schema only. First apply: create 60, update 0, skip 84, retire 40, reset checks 0. Stale tokens are denied. Repeated application writes zero rows. All 21 protected table snapshots, all 124 existing question/version/mapping records apart from the named archivedAt change, and the final package fingerprint are preserved. No production connection or data migration was performed.

## Verification evidence

- Deterministic SymPy checks independently verify every worked-example pathway, scalar/vector products, Gram-area identities, incidences, ranks, perpendicular feet, reflections, triple-product distances and parameter boundaries. Detailed coverage: `vectors-learning-v1-verification.json`.
- Source checkpoints and all new practice questions accept their full keys and reject wrong or omitted fields; rendered questions, answers, solutions and A4 contain no KaTeX errors. Regression coverage includes historical Vectors, exact pi/constants, Matrices, Polar and guest-version compatibility.
- Node 22 production compilation, TypeScript and packaging passed; distributable audit checked 33,481 files without detected credentials, local environment files or test fixtures. No artifact was uploaded. Focused ESLint passes.
- All 10 lessons passed real-browser flows at 1280 and 375 px, including all 94 source checks at each width, worked-help controls, primary practice, a different fresh variant and Review. No runtime/KaTeX errors, duplicate IDs, missing ARIA targets or page overflow. All 60 fresh tasks passed correct/wrong/missing and separate-help API requests on the loopback preview.
- All ten A4 sheets print to one page; the complete contact sheet was visually inspected. All 29 final SVGs were visually inspected in contact sheets. Extra current-source browser checks cover tuple paste, keyboard movement, equivalent plane equations and bases, a zero line-plane angle, mobile dark mode and current geometry.
- Local evidence is in `.local/fp1-vectors-learning-v1/`. Publication and live verification are explicitly on hold; these local results do not claim live availability.

Commit subject: Rebuild FP1 Vectors from owner material with complete spatial answer checks.

Final regression gate: 67 owner-edition, exact-answer, historical Vectors and progress tests pass. The extra current-source browser sweep passes at both widths, including alternate equation scaling and an alternate anchor/basis in the plane grid. The final preservation recheck restores the same 21 protected hashes and verifies all 124 prior question/version/mapping records. Induction remains at its existing source and version. No push, deployment or production write is authorised at present.


## Subsequent authorised publication

The owner subsequently authorised publication on 6 December 2026. The local-only hold above is historical. The edition is now deployed and applied on Arena; see [live verification and preservation evidence](fp1-vectors-induction-publication-20261206.md).
