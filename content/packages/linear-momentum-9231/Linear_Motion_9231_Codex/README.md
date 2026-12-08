# Maths4U Arena | Linear Motion under a Variable Force

Cambridge International Further Mathematics 9231 • Paper 3 • Section 3.5 • examinations 2026–2027.

This is an implementation-neutral content package, not a production database export. All student-facing learning materials are in English and authored for Maths4U. The supplied textbook guided coverage, but its text, figures and past-paper questions have not been copied. No native repository migration or deployment has been carried out.

## Contents

- `THEORY.md` and `lessons/`: eight lessons, objectives, notes, worked solutions, Stop & Think, Your Turn and practice pathways. Eight original theory illustrations (SVG + PNG), plus 19 question-specific schematic SVGs. PDF review copy.
- `practice/questions.json`: 210 items — 72 MCQ, 96 short answers, 42 multipart written items, on 30 model families. Numerical parameter variants are explicitly identified by `model_family` and `variant_index`; they are not all unique mathematical models. `bank_review.md` exposes the questions, answers and marking guidance for human review.
- `practice/diagnostic.md`: 15 prerequisite items; `practice/chapter_tests.json`: two separate holdout tests with student and teacher Markdown files. These tests are not included in the main bank count.
- `assets/interactive-preview.html`: eight working offline interactive experiments. The local HTML preview is not the native Arena component implementation.
- `qa/`: local checks and results, proposed answer-checker fixtures, integration acceptance and mapping. Review the manual proof parts separately.

## Sources and syllabus boundaries

1. [Cambridge 9231 syllabus 2026–2027, v5](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), §3.5, printed page 25. Only separable differential equations; required calculus is limited to 9709 Pure 3. No compulsory integrating factors, hyperbolic functions, numerical methods or second-order DE techniques. Use $v\,dv/dx$ where appropriate. Prioritise choosing the equation, initial conditions and physical branch.
2. [Official 2027 Paper 3 specimen marking guidance](https://www.cambridgeinternational.org/Images/766418-2027-specimen-mark-scheme-paper-03.pdf), Question 3: separation, integration, initial condition, rearrangement and terminal behaviour. The questions in this package are original and the marking guidance is authored, not official Cambridge marking schemes. Accept valid alternative methods, assign accuracy marks only after the relevant method, and apply follow-through only where the rubric states it. Do not give all method marks for a bare answer.
3. User-supplied `17-18 momentum.pdf`: Chapter 17, pp. 398–409. For Linear Motion, Chapter 17's time- and position-based methods are expanded into resistance, limits and multistage models. For Momentum, Chapter 18's direct and oblique impacts, wall rebounds and repeated collisions are expanded, and impulse is treated as prerequisite. Correct misleading shortcuts explicitly: a zero velocity is not a zero acceleration; a sphere alone does not conserve normal momentum at a fixed wall; e=0 equalises normal velocities but need not permanently join bodies.
4. [Arena chapter](https://arena.maths4u.sbs/courses/maths4u-9231-mechanics/chapters/linear-motion-variable-force). Previous conversation audit: 8 MCQ, 24 short, 33 written. The public pages could not be reopened during this build. The previous counts are planning baselines, not verified live database counts. Inspect the actual repository, schema and deployed version before modifying it.

## Stage-by-stage priorities

1. Nonlinear resistance, partial fractions and inverse-tangent integrals.
2. Forces expressed as functions of time or position (exponential, rational, inverse-square, trigonometric).
3. Physical branches, first stops, terminal speed, non-attainment.
4. Inverse parameters and multistage models.

## Integration plan

0. Inspect native content files, routes, question schema, progress IDs, all existing questions and recent approved content packs for other Further Mechanics chapters. Take a backup and create a local branch. Do not alter production or unrelated chapters.
1. Map all existing lessons to the new sequence; preserve existing identifiers and URLs via aliases or stable mappings. Do not replace a valid question solely to reach target counts. Deduplicate prompt/solution pairs and variant families; retain a balanced bank.
2. Integrate lessons in order, fully rendering TeX and diagrams. A student must be able to solve a question tagged to a skill after learning that skill. Add explicit links to missing prerequisites from diagnostic results.
3. Import practice using the native schema. Keep the correct answer and full solution hidden until submission or requested reveal. Cross-topic material is labelled, and must not block core lesson completion.
4. Implement the interactive components using native design tokens and mobile layout. Preserve mathematical functionality, keyboard controls and labels. The HTML prototype is a reference, not an automatic replacement for existing components.
5. Run native automated tests and the acceptance checklist. Produce a before/after skill coverage matrix and final counts by difficulty. Confirm progress migration with a test account. Commit locally only until authorised to deploy.

## Route migration (provisional)

| Existing topic ID | New lesson numbers to review/map |
|---|---|
| `fm_variable_time` | 1, 2, 8 |
| `fm_variable_position` | 3, 7 |
| `fm_variable_resistance` | 4, 5, 8 |
| `fm_variable_limits` | 6, 7 |

## Counts and testing

| Mode | Previous audit | New additions | Target before deduplication |
|---|---:|---:|---:|
| MCQ | 8 | 72 | 80 |
| Short answer | 24 | 96 | 120 |
| Written | 33 | 42 | 75 |
| Total | 65 | 210 | 275 |

Use exact expressions and valid equivalent answers when required. Otherwise accept a value that rounds correctly to 3 significant figures, or 1 decimal place for degrees. Do not rely on a single random point to compare symbolic expressions. Respect units, sign, domains and strict interval endpoints. Manual items (`answer.type=manual`) must be self-marked or teacher-marked against their rubrics. No generic answer-only method marks.

After integration of all six Further Mechanics chapters, build a separate Paper 3 revision area: linked formula/method guide, mixed problems without topic labels, skill-based dashboard, chapter tests and original 50-mark 90-minute mocks. The full-course mocks and dashboard are a separate follow-up integration task, not included as completed files here.

## Reproducibility

The final JSON (with diagram paths and conceptual explanations) is the canonical import source. The optional `practice/build_bank.py --chapter linear --output-dir /path/to/scratch` regenerates base variants only; never run it over the approved import package or native production files. `practice/skill_coverage.json` maps skills to IDs. Run `python qa/check_package.py` and `python qa/test_preview.py .` after extraction (Python dependencies: sympy, numpy, scipy, playwright; Chromium for the browser test).
