# FP2 Complex Numbers — owner review edition

Date: 6 December 2026. Local implementation, isolated QA and local commit only.
No push, deployment or production writes are authorised for this stage.

## Sources and scope

The separate manuscript matches the MD inside the supplied Codex ZIP byte for
byte. All 43 pages of the matching review PDF were rendered and inspected. Owner
files remain unchanged. Source fingerprints:

- MD: 7b16d3a27a9ff985920727d0ffb100fdef1a6fe370ea1e99ef04a13305aa9768.
- PDF: 1bbebdf02b00673708b0a0da82af94bb89b2c7293c8c6e93cd290e8eb3003bba.
- ZIP: a54a9fa689371309db9a4fc1912bc9dbee534556f33f5120a6b8d2c33c6cadcc.

The chapter retains ten full lessons, 38 worked examples, 20 Your turn, 66
independent questions (including all twelve multipart mixed questions) and ten
Stop and Think checks. All source question parts and teacher solutions remain.
The complete chapter formula reference is included in the mixed lesson; every
lesson has its own compact A4 revision sheet. Descriptions have 118–136 characters.

[Cambridge 9231 syllabus 2026–2027, section 2.5, p.22](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf)
is the scope authority: positive/negative integer and rational exponents, the
positive-integer proof, multiple-angle identities, trigonometric powers, series
and nth roots of unity. Weighted finite sums are applications of earlier algebra
and real-angle differentiation. No complex logarithm or complex calculus theory
is introduced. Rational powers explicitly mean all values of the defining root
equation after reducing the exponent; principal arguments use (-pi,pi].

Explanation benchmarks checked on 6 December 2026:

- [SME: de Moivre](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/complex-numbers/exponential-form-and-de-moivres-theorem/de-moivres-theorem/): choosing a representation and acting on modulus and argument.
- [SME: applications](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/complex-numbers/exponential-form-and-de-moivres-theorem/applications-of-de-moivres-theorem/): separate expansion/component stages for identities, harmonic pairing and their integral consequences.
- [SME: roots](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/complex-numbers/exponential-form-and-de-moivres-theorem/roots-of-complex-numbers/): all arguments before taking a root and polygon geometry.

These Edexcel pages are explanation benchmarks, not Cambridge scope or a source
of copied exercises. The owner's original C + iS finite/infinite/binomial pathway
is checked directly against Cambridge and independent algebra. No claim is made
that SME has a dedicated Cambridge 9231 C + iS chapter.

## Implementation and assessment

Arena typography, layout, controls and navigation are unchanged. Package 1.1.0
supersedes the teaching material in baseline complex-v1.json 1.0.1. All five old
lesson IDs and their question mappings remain; five new IDs separate rational
roots, polynomial solving, infinite sums, binomial sums and mixed problems.

All formulae and worked steps use live KaTeX; tables use HTML. The 29 supplied
SVG illustrations are accounted for: 27 geometric illustrations become 28 native
files because the two root polygons are split into separate responsive panels.
The two calculation-only illustrations (binomial4 and pairing6) become real
HTML/KaTeX tables. No raster formula or page image is added. Owner graph colours
and vector paths are retained. Measured panel bounds include every axis and label.
A source-export title typo is corrected from 3th to 3rd without changing geometry.
The quartic graph is preserved even though its original caption contains an
interval with square brackets. Three-column reader tables stack their final fact
inside the second column on phones without discarding any source cell.

All 96 source checks ask for named intermediate/final results or method decisions.
Transcendental symbolic sums use clearly labelled templates or formula choices.
All derivations, inductions and sketches still require written work and comparison
with the full solution; a checked final value does not claim to grade a proof.
New questions explicitly list complete root solutions and retain restrictions.

Thirty new Practice families each have a fresh Review variant, with original
prompts, full solutions and hints. Their keys are immutable assigned descriptors.
New opt-in Cartesian complex fields accept exact a+bi, labelled z=..., grouped
fractions, surds, component tuples and unordered complete root sets, including
conjugate +/- shorthand. They reduce powers of i symbolically within the existing
bounded parser, with no eval or new dependency. This opt-in flag is restricted by
the package schema to exact two-component fields. Old coordinate, vector and
historical complex-task rules are unchanged. Questions requesting exponential
root forms check their explicitly named radius/angle/spacing results and retain
the full root list in written work.

## Preservation and isolated rehearsal

All 59 authored examination records remain byte-for-byte equivalent to baseline:
146 parts, 551 marks, nine solution asset placements, IDs, provenance and mappings.
The dedicated Cambridge archive is unchanged. Only 40 old short/variant teaching
identities retire reversibly. Their versions and progress remain stored. The new
active package has 119 tasks. Historical 1.0.x notes and assigned keys remain pinned.

The existing loopback QA database is guarded by MATHS4U_ENV=test, host 127.0.0.1,
port 33317 and the exact matching test schema name. The plan creates 60 tasks,
skips all 59 authored exams, retires 40 teaching tasks and changes ten lessons,
with zero updates to old tasks. Old task/version records are compared individually;
hashes and counts of 21 protected tables are unchanged, including accounts,
progress, attempts, assignments, answers, grades, presentations, archive content
and grants. Reapplying returns ALREADY_APPLIED and writes nothing. Existing bank
questions keep their old assigned-version aliases; retired checks are not silently
remapped to unrelated new questions.

## Verification

- Independent symbolic reasoning/results checked for all 38 worked examples.
- Seventy additional independent checks cover every one of the sixty new practice
  tasks/variants. They use alternative power/GP/finite-binomial calculations,
  direct integration, root products, least-integer boundaries and 90-digit checks
  for selected trigonometric roots and convergent tails. High-precision comparisons
  supplement exact checks; they are not presented as algebraic proofs.
- All 96 source checks and 60 new task keys accept complete answers and reject
  omitted or wrong fields. Matching worked solutions, hints and safe SVG rendering
  pass unit tests. Forty-five selected unit/regression tests pass, including sibling
  FP2 chapters, historical Complex Numbers and bounded exact-constant parsing.
- Focused ESLint passes. The production Webpack build and TypeScript pass, and
  the release artifact audit checks 33,633 files without detected credentials,
  local environment files or application fixtures. The two final corrected SVGs
  are refreshed as static assets; the learning-package fingerprint is unchanged.
- Twenty production-build browser lesson runs pass at 1280/375 px: all 96 source
  checks at both widths, wrong-answer/help flows, example steps, Practice, fresh
  variants and Review. All 60 new task API flows accept complete correct answers,
  reject missing/wrong answers and serve matching hint/solution/marking guidance.
- A separate visual pass covers every lesson at desktop/light and mobile/dark,
  including the formula tables and split root polygons. No KaTeX errors, JS errors,
  duplicate IDs, broken aria-controls, clipped reader tables or page overflow found.
- All ten A4 outputs have exactly one page and were visually inspected. All ten
  print routes remain noindex. Canonical topic paths and individual descriptions
  are checked; notes and the proof remain server-rendered with JavaScript off.
- All 28 served SVG hashes match final source assets. No embedded raster/active
  content is added. Guest archive/MS/asset endpoints stay denied and the existing
  archive sign-in shell remains noindex. All 21 protected QA table hashes still
  match after the browser runs, confirming that guest testing writes no real
  account progress or archive data.

Evidence directory: .local/fp2-complex-owner-v1-20261206.
Commit: the local implementation commit containing this report.
