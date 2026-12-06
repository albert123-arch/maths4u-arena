# FP2 Matrices 2 — owner edition v2

Date: 6 December 2026. Status: implemented and rehearsed locally. No push, deployment or production writes.

## Source and scope

Use the owner's Chapter 02 v2 MD and its native diagrams from the Codex ZIP.
The local MD is byte-identical to chapter.md in that ZIP:
6b1bf4a9a477b364c6a5b22ea63ebe216b9e6a0a9f4a5af9280b2c91eeb65b8d.
The 41-page review PDF was rendered and compared with the complete manuscript.
Its SHA-256 is 142e066f6b959ba06449caabf7f564f703aaf60411a9f657dd76fb2887b2201b.
Source documents are unchanged. Package, source SVG, cropped native panel and PDF hashes
are recorded in matrices2-owner-verification-v2.json.

The full ten-lesson source is present: 40 worked examples, 20 Your turn,
77 independent questions and ten Stop and Think questions. No examples or problem parts were cut.
Prerequisite explanations before the first subsection are retained, including the matrix form
of three equations, full plane configurations and the defining eigenvector equation.

The syllabus scope is Cambridge 9231 2026–2027 section 2.2, printed p.20.
Use two-by-two and three-by-three original matrices with real distinct eigenvalues.
Zero eigenvalues are permitted. Transformed eigenvalues may coincide.
No Jordan forms, complex original spectra, order-four matrices or general theorem proof.

## Preserve existing content and progress

The installed baseline is version 1.0.2 (its existing filename is matrices2-v1.0.1.json).
The new teaching package is 1.1.0. Preserve all 70 authored examination records verbatim,
including 206 parts and 729 marks, original identities, assignments and immutable versions.
All seven former lesson IDs remain. Consistency, parameters and three-dimensional
eigenvectors have three additional lesson IDs. Existing authored question-to-lesson mappings stay unchanged.

Only 56 former short/variant teaching identities retire reversibly. They remain stored
with all previous versions and progress. Add 30 new-data short tasks and 30 paired variants;
the active package now has 130 questions. No progress reset and no destructive migration.
Historical notes stay pinned to the old package, so code deployment alone cannot prematurely
activate the owner teaching edition.

## Presentation and grading

Reuse existing typography, notes/steps, lesson navigation, practice, review and A4 components.
Calculations and augmented matrices are selectable KaTeX. Six source formula/decision
illustrations become HTML/KaTeX; the row-cross illustration keeps its geometry and typesets
the accompanying equations. Twelve native geometric SVG panels retain the owner's colours.
No raster pages, screen captures, embedded bitmap equations or external image dependency.

Two-dimensional eigenvector columns now opt into the existing exact direction rule.
Any nonzero scalar multiple, including a negative one, is accepted; the zero column and
wrong directions are rejected. Three-dimensional vector and affine line/plane semantics
are retained. Two-entry tuple paste is supported in the existing grid without extra dependencies.
Computed eigenvalues are not disclosed in the initial input labels, including assignment views.
Small native chart panels expand to a readable size within the existing responsive layout.

Where eigenvalue ordering matters, fields explicitly request increasing order or the
supplied Q-column order. Questions using A squared identify the checked original A eigenvalues.
Proofs and open constructions are assessed through named decisions/results only: learners
write the full determinant, proof, chosen equations, Q inverse and verification on paper,
then compare with the complete source solution. The UI does not claim to grade a full proof
or arbitrary constructed equations from a selected final option.

As part of the sibling Hyperbolic review, display-only reviewed TeX mappings turn remaining
slash quotients into real mathematical fractions. Source and assigned answer descriptors,
task fingerprints and progress are unchanged by this formatting projection.

## Mathematical review and verification

All manuscript examples and teacher solutions were read and checked against the review.
No source mathematical erratum was confirmed. Independent symbolic calculations check
the stated systems, determinant cases, characteristic polynomials, complete eigenvectors,
inverses, common-vector properties, closed powers and shifted polynomial reductions.
The verification ledger lists every automatic calculation; checking an answer against its
stored key is recorded separately from independent mathematical validation.

- 51 focused tests pass across both FP2 editions, historical packages, matrix/vector
  semantics, exact constants and prior FP1 owner editions.
- All 107 source checks accept complete keys and reject omitted or wrong fields.
- All 60 new practice task APIs exercise correct, wrong and missing answers, plus
  separate hint, solution and marking guidance.
- Every lesson is exercised at 1280 and 375 px: 20 desktop/mobile runs, all source
  checkpoints, example reveal, practice, paired variant and review navigation.
- Ten A4 sheets print to exactly one page each; representative rendered pages inspected.
- No KaTeX errors, duplicate IDs, broken aria-controls, horizontal page overflow or page errors.
- Focused ESLint and TypeScript checks pass. Production Webpack build succeeds.
- Loopback QA import: 60 creates, 70 skips, 56 reversible retirements, zero task updates,
  zero progress resets. Replay is ALREADY_APPLIED with zero writes.
- 21 protected table hashes/counts unchanged, including users, progress, attempts,
  assignments, submitted answers, reviews, the archive, grants and support revisions.
- All 50 source/new-data SVG URLs load. Visible graphs, whole-column paste, signed
  multiples, lambda labels and keyboard movement checked at both widths. Guest archive
  overview, private MS and private asset endpoints remain denied; the public archive
  shell contains only the existing sign-in gate and noindex metadata.
- Whole old task records and every preserved original assigned version are checked.

Final production-build browser rerun passed all 36 desktop/mobile lesson views across both chapters, with every visible SVG loaded. The final focused browser check additionally confirms two-entry tuple paste, signed vector multiples, zero-vector rejection, keyboard movement and separate worked-solution loading at both widths. All 18 revision sheets remain one-page outputs. Rebuilding 61 generated chapter/media files from the owner packages produces identical SHA-256 hashes. The production artifact audit passes 33,548 files without detected credentials or local fixtures.

Local evidence: .local/fp2-matrices2-owner-v2-20261206/{preservation,browser-report,api-verification,final-browser}.json. The API-only evidence is retained separately from the final browser-only rerun; equivalent Hyperbolic evidence is in its sibling QA directory.
These are local development results, not live-site verification.
Commit: chapter implementation committed together with this audit record.

## External explanation benchmarks

Cambridge determines scope:
https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf

Save My Exams consulted for explanatory sequencing, not copied questions:
- Systems and parameters: https://cdn.savemyexams.com/pdfs/ytpY2Pp6cb4.pdf
- Plane arrangements: https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/further-vectors/vector-planes/combinations-of-planes/
- Characteristic polynomials and eigenvectors: https://cdn.savemyexams.com/pdfs/4d_lozLQBpa3pV5K.pdf
- Diagonalisation and powers: https://www.savemyexams.com/dp/maths/ib/ai/21/hl/revision-notes/number-and-algebra/eigenvalues-and-eigenvectors/applications-of-matrices/

These comparator resources use other specifications. Their limits are not substituted
for Cambridge's three-dimensional and characteristic-identity requirements.
No directly suitable Save My Exams Cayley–Hamilton lesson was confirmed; the owner
coursebook-based manuscript and Cambridge section 2.2 are the evidence for that topic.
