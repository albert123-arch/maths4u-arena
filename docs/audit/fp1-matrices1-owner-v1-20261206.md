# FP1 Matrices 1 — owner edition (6 December 2026)

Implemented locally from the owner manuscript and review PDF. The owner requested Polar next, followed by publication of the combined verified FP1 release; this chapter stage itself does not write to production.

## Source and confirmed corrections

- `content/original/9231-fp1/matrices1-source-v1.md`: normalised UTF-8/LF SHA-256 `cdca8baeacc3d0970727ad504fb84b4fb06a2ada0cf2b4d84e55cb2b817c2a45`. Original owner source SHA-256 `59c0d79f47755019e2b91f3589ffcaf464e11ed23bac120d2f1def9138ea92fc`. Owner Downloads files remain unchanged.
- Review PDF: `Maths4U_9231_Chapter04_Matrices_1_Review.pdf`, 55 pages, SHA-256 `2e8ad0436bbdc6979d2be7fdbcf5273711a983eca6f467971873858d78d08ea7`.
- Cambridge 9231 2026–2027 §1.4: at most 3 by 3 matrices, inverse-product order, 2D transformations and invariance. https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf
- Pedagogical comparison: https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/matrices/properties-of-matrices/inverses-of-matrices/ and the publisher invariant points/lines notes. No examples copied from those resources.
- Corrected undeclared B references to the matrix A actually specified in four source question/solution locations; full errata in the verification JSON. Made the three original vertices explicit in mixed Q6(b).
- Confirmed accessibility gap: complete matrices previously required unrelated scalar inputs. Added an ordered matrix grid, exact fractional/surd/symbolic entries, spreadsheet/TeX matrix paste and vertical arrow navigation. A 3 by 3 matrix is one answer descriptor; row/column swaps do not falsely pass.
- The non-zero B with AB=O check validates the mathematical constraint and accepts arbitrary valid witnesses; it rejects the zero matrix. It does not insist on one model answer.
- Two source illustrations depicting calculations are rebuilt as HTML/KaTeX. All 34 geometric source drawings are native vector SVG, including separate readable panels. Source colours retained. The 48 exported SVG panels contain no raster image, script or external reference; axes frames stay within their view boxes.
- Side-by-side independent matrix displays are separated for the new teaching edition and its new practice solutions. This is a presentation projection, not a change to immutable task data or to archive MS layouts.

## Coverage and mathematics

Ten complete lessons, 31 source worked examples, 20 Your Turn, 10 Stop and Think and 66 independent questions. Fresh practice: 30 original families and 30 changed-data variants. All source exercise solutions remain available individually; complete methods must be compared on paper where a proof, sketch or description is requested.

The deterministic Python verifier computes every result independently from the stated matrices; it also checks all 31 worked-example pathways, products/inverses, signs, parameter restrictions, exact rotations, fixed vectors, vertical invariant lines and collapsed directions. Corrected the revision converter so a literal newline marker cannot consume the start of the TeX nonzero command; both inverse and non-collapse conditions have dedicated regressions.

## Preservation

Package 1.0.1 to 1.1.0. All 60 authored examination objects and their provenance remain byte-for-byte equivalent after schema parsing. Preserve all five old lesson IDs/keys and URLs; add five lessons. Retire only the named 40 old training identities without deleting their task versions, mappings, assignments, attempts or answers.

The new Summation/Matrix editions explicitly preserve historical IndependentCheck rows, including those for retired tasks. Fresh question identities keep those rows from establishing mastery of new exercises. A rollback-only QA fixture verifies all three evidence rows survive retirement (retired, new, authored exam). Older explicit Roots/Rational reset behaviour remains unchanged.

## Verification

- Focused source, exact-matrix, historical descriptor and Roots/Rational regressions pass.
- Loopback QA rehearsal: 60 new checks, zero updated old questions, 60 authored exams skipped/retained, 40 training identities retired. Old task versions/mappings and 21 protected account, learning, work and archive table hashes verified. Repeat import performs zero writes; a stale token is rejected.
- Browser: all 96 source checks exercised at 1280 and 375 px. All 60 practice tasks checked through the HTTP API with correct/wrong/missing answers and separate support. Fresh variants, Review and example steps pass.
- All ten lessons at 390 px in both themes; keyboard help, assisted evidence, SSR without JavaScript, canonical/description/sitemap and noindex revision pages checked. Guest access to the closed archive remains denied.
- Ten final A4 sheets print to one page each; inverse and invariant-line sheets visually inspected after the nonzero-sign fix. Final presentation smoke passed at 375 and 1280 px: independent matrix displays fit, clipboard paste is checked correctly and versioned saved drafts reopen for the same question.
- Evidence in `.local/fp1-matrices1-learning-v1/` (preservation, browser and additional reports, final A4 PDFs).

## Commit

Local commit: `Rebuild FP1 matrices from owner materials with exact matrix input`. Prior Summation stage: `6ec90b69`.
