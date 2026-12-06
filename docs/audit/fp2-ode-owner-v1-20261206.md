# FP2 Differential Equations — owner review edition

Date: 6 December 2026. Local implementation and isolated QA only.
No push, deployment or production writes are authorised for this stage.

## Sources and scope

The supplied manuscript matches the copy inside the Codex ZIP byte for byte.
All 55 pages of the matching review PDF were rendered and visually inspected.
The owner's original files are preserved unchanged. Fingerprints:

- MD: bef24b4f2292666ca4c85b3d7ae2d39b010d50a0673ea26f9ec1e996696c442c.
- PDF: 33bad74993f4d54842208786cbe47cdd982e1e85dfe9462c510281c30ebbde9f.
- ZIP: 2465c4e9a2f0dda0d1b5da7d8cb710218897ec41b0b8a36a632e2c023586f2d7.

[Cambridge 9231 syllabus 2026–2027, section 2.6, pp.22–23](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf)
is the scope authority for first-order integrating factors, second-order
constant-coefficient equations, CF and PI, initial/boundary data, models and
supplied substitutions. The standard rules are taught explicitly rather than
assumed to be supplied by MF19. No Laplace transforms, third-order equations or
variation of parameters is introduced. The sequential two-rate example is solved
as successive first-order linear equations, not a new general systems method.

Explanation benchmarks checked on 6 December 2026:

- [SME first-order equations](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/differential-equations/first-order-differential-equations/solving-first-order-differential-equations/): normalisation, the factor and the product derivative.
- [SME second-order equations](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/differential-equations/second-order-differential-equations/solving-second-order-differential-equations/): root cases, full trials, overlap and conditions on CF + PI.
- [SME first-order models](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/differential-equations/first-order-differential-equations/modelling-using-first-order-differential-equations/): define the changing quantity and derive the rate balance before solving.
- [SME damped and forced motion](https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/differential-equations/simple-harmonic-motion/damped-or-forced-harmonic-motion/): connect the roots and forcing to long-time behaviour.
- [SME homogeneous first-order substitutions](https://www.savemyexams.com/dp/maths/ib/aa/21/hl/revision-notes/calculus/differential-equations/homogeneous-differential-equations/): differentiate y = xu before substituting and recover the original variable afterwards.

These Edexcel and IB pages are explanation benchmarks, not Cambridge scope and
not sources of copied exercises. The owner's supplied substitutions and their
conditions are verified independently against the original equations.

## Full learning journey and assessment

The new edition retains all twelve full lessons, forty worked examples,
twenty-four Your turn, seventy-eight independent questions (including the twelve
multipart mixed problems) and twelve Stop and Think checks. Source question parts
and complete teacher solutions remain. Each lesson has a five-term glossary,
prerequisites, method, common mistakes, Practice, Review and a compact A4 sheet.
The original prerequisite bridge and complete chapter formula reference remain.
Arena typography, layout and controls are unchanged.

| Lesson | Topic | Identity |
|---|---|---|
| 1 | First-order integrating factors | first retained |
| 2 | Further first-order equations | further_first new |
| 3 | Complementary functions | complementary retained |
| 4 | Polynomial/exponential PI | forcing retained |
| 5 | Trigonometric/combined PI | oscillations retained |
| 6 | Overlapping trials | overlap new |
| 7 | Initial/boundary conditions | conditions new |
| 8 | Models and long-time behaviour | models new |
| 9 | First-order substitutions | substitutions retained |
| 10 | Dependent-variable substitutions | dependent new |
| 11 | Independent-variable substitutions | independent new |
| 12 | Mixed examination problems | mixed new |

All 114 source checkpoints assess clearly named results, coefficient templates,
domain decisions or method choices. Sketches, derivations and proofs still need
written working, with the full argument compared to the solution. A correct final
value is never presented as an automatic assessment of a complete proof.

Thirty-six new Practice families each have a paired fresh Review variant: 72 new
original tasks with complete solutions and individual hints. All require written
working. Exact exponential/logarithmic constants use the existing bounded parser;
new fractional exponential endpoints select their immutable rational exponent
unit, accepting exp(-9/2), e^(-9/2) and equivalent forms without changing old keys.

All formulae and worked steps are live KaTeX; tables are HTML. Of the 34 supplied
SVG illustrations, five calculation-only flows become real HTML/KaTeX tables.
The other 29 geometry/graph illustrations become 33 native SVG files after
compound panels are separated. The log-axis diagram remains a real pair of
number lines. Owner colours and paths remain. Measured axes/labels fit all panels;
three source-export viewports are padded to include clipped edge strokes.
Reader tables retain all source cells in mobile-sized columns. Twelve empty
Stop and Think heading cards introduced by the source heading/fence pair are
removed; each complete interactive Stop and Think remains. The two long
CF/trial reference tables in the mixed lesson use stacked single-column rows;
this fixes the confirmed 11/21 px overflow at 375 px without changing the
learning-package fingerprint or any question/answer descriptor.

## Confirmed source corrections

Corrections are made only in the derived learning material and recorded in the
verification JSON. The original manuscript and PDF remain unchanged.

- Worked example 6.2.1: use cot(x) in the equation and derivative step. Writing
  1/tan(x) is undefined at the supplied initial point pi/2; cot(x) is defined.
- Teacher solution 6.2-Y1: restore parentheses around (x squared + 1)y inside
  the product derivative and the integrated product. The stated final solution
  was correct; the intermediate product notation was not.
- Teacher solution 6.2-P3: restore parentheses around (x - 2)y in those same
  two stages. The final numerator and initial-value solution remain unchanged.

The three correction groups have five exact replacement rules (seven occurrences).
Cube-root recovery in 6.10-Y1 already includes differentiability restrictions in
the source; these are retained, not misreported as a newly discovered omission.

## Preservation and isolated rehearsal

Package 1.1.0 supersedes the teaching material in baseline ode-v1.json 1.0.1.
All 69 authored examination records are unchanged: 135 parts, 655 marks, IDs,
provenance, lesson mappings and existing assets (none in this package). The
Cambridge archive is untouched. Forty old short/variant teaching identities are
retired reversibly; their versions and progress remain stored. The new active
package has 141 tasks. Historical 1.0.x notes and assigned checks stay pinned.

The existing loopback QA database is guarded by MATHS4U_ENV=test, host 127.0.0.1,
port 33317 and the exact matching test schema name. The import creates 72 tasks,
skips all 69 authored examinations, retires 40 teaching tasks and changes twelve
lessons; zero old tasks are updated. All 109 old task/version records are compared
individually; only the explicitly retired training flags may change. Counts and
hashes of 21 protected tables remain unchanged, including accounts, progress,
attempts, assignments, answers, grades, presentations, archive content and grants.
A second import returns ALREADY_APPLIED and writes nothing. Retained authored
tasks keep their previous-version aliases; old evidence is never reassigned to
an unrelated new task.

## Verification

Independent symbolic checks cover every one of the forty source worked examples
and all 102 source Your turn/independent questions. ODE residuals are differentiated
from the displayed solutions; initial and boundary values, root cases, phase
coefficients, extrema and singular/branch endpoints are checked separately.
All 72 fresh task variants also pass independently calculated ODE residuals and
stated data. The ledger contains 385 exact assertions; this is distinct from
accepting the generated grading keys.

All source checks and fresh keys accept complete correct answers, reject wrong
or omitted fields and return their matching complete solutions. The final selected regression run has 59 distinct passing tests, including exact constants,
source/historical grading, fractional exponents, SVG bounds, narrow tables and
reviewed display-only coefficients. Focused ESLint passes.

Final local verification:

- Production Webpack build and TypeScript pass on Node 22. The distributable
  artifact audit checks 33,672 files without detected credentials, private
  environment files or application fixtures. No new dependency is introduced. A reviewed display-only map removes unit
  coefficients and double signs without changing task keys or the package
  fingerprint.
- All 72 new task API flows accept complete correct answers, reject missing and
  incorrect ones, and return matching hint, solution and marking guidance.
- Twenty-four production-build lesson runs pass at 1280 and 375 px. All 114
  source checks are submitted at both widths; desktop also tests wrong answers
  and separate worked-solution controls. Example steps, Practice, fresh variants
  and Review work in every lesson.
- Separate visual checks cover all twelve lessons at desktop/light and
  mobile/dark. No KaTeX errors, JS errors, duplicate IDs, broken aria-controls,
  clipped reader tables or page overflow remain.
- All twelve printed sheets are one A4 page and visually inspected. Every print
  route remains noindex. Individual canonicals and descriptions are verified.
  Notes and equations also render with JavaScript disabled.
- All 33 served native SVG hashes match the final manifest. Measured bounds
  include all axes and labels; no raster page, formula image or active SVG
  content is introduced.
- Guest archive, MS and asset requests remain denied; the archive sign-in shell
  remains noindex. After all browser flows, the 21 protected QA table hashes
  still match the pre-import snapshot. No production data has been read or
  written during this stage.
Evidence directory: .local/fp2-ode-owner-v1-20261206.
Commit: the local implementation commit containing this report.
