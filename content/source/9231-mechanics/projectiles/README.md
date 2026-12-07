# Maths4U Arena | Cambridge 9231 Paper 3 — Projectiles

**Content release candidate · 7 December 2026 · English student materials**

This package implements the agreed eight-lesson content plan. It is an offline, source-independent content package, not a patch against the production repository. No website, database, branch or student record has been changed.

## Sources and scope

- Cambridge International AS & A Level Further Mathematics (9231), syllabus for examinations in 2026–2027, version 3, p. 24 (3.1) and p. 37 (MF19): https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=24 . Verified 7 December 2026. Three official outcomes: model constant-acceleration projectile motion and limitations; solve horizontal and vertical motion problems (including velocity magnitude/direction, range and greatest height); derive and use the Cartesian trajectory, including unknown speed or angle. Vector methods not required; bounding parabola excluded. The MF19 trajectory is provided but the derivation is examinable.
- Supplied textbook `13 projectiles.pdf`, printed pp. 309–320: component equations, unequal-level launch, downward projection, Cartesian trajectory, two possible angles, direction, wall/target problems, and mixed review. Its concluding historical 9709 Paper 5 questions illustrate problem types, not the current paper number. Examples and questions here are original, not reproductions.
- Public Arena course overview, checked 7 December 2026: https://arena.maths4u.sbs/courses/maths4u-9231-mechanics . It displays 3 Projectiles lessons, each with 2 MCQ, 6 short-answer and 9 exam questions. The preceding audit identified the three topic IDs below. Recheck the live source and counts at integration time. No current repository/schema access was used.
- Cross-topic: lessons 7–8 include applications of 9231 §3.6 Momentum, §3.3 Circular Motion, §3.4 Hooke's law, and 9709 energy. Keep these separate from the core mastery requirements for §3.1. Unlock or cross-link them after prerequisites. Do not add air-resistance calculations, bounding-parabola theory, or university-level material.

## Installation map

| Stage | Lesson | Topic ID (existing or proposed) |
|---|---|---|
| 1 | Projectile motion and components | `fm_projectiles_components` — retain |
| 2 | Time of flight, range and maximum height | `fm_projectiles_flight_events` — proposed new |
| 3 | Cartesian equation of a trajectory | `fm_projectiles_trajectories` — retain |
| 4 | Unknown angles and initial speed | `fm_projectiles_inverse` — proposed new (P0) |
| 5 | Velocity and direction of motion | `fm_projectiles_direction` — proposed new (P0) |
| 6 | Targets, obstacles and inclined planes | `fm_projectiles_constraints` — proposed new |
| 7 | Multiple projectiles and rebounds | `fm_projectiles_stages` — retain |
| 8 | Combined mechanics and exam modelling | `fm_projectiles_combined` — proposed new |

## Package contents

- `lessons/`: eight English lessons with objectives, derivations, worked examples, Stop & Think, Your Turn, Common mistakes / exam tips. `THEORY.md` combines them; `Projectiles_9231_Theory.pdf` is for review. Image paths in individual lessons refer to `assets/` at package root; adjust when importing.
- `practice/questions.json`: versioned intermediate schema, not native Arena database schema. 74 MC, 122 SHORT, 68 WRITTEN = 264 new questions/variants, across 41 numerical/structural model families plus conceptual questions. All are original, with hints, solutions and author-written M/A/B guidance for exam mode. `practice/build_bank.py` regenerates deterministically; `practice/bank_review.md` supports teacher review. `practice/diagnostic.md` is a separate 14-question entry diagnostic with key; `practice/revision.md` adds three original mixed exam challenges with worked marking guidance.
- `assets/`: eight SVG diagrams and PNG equivalents. `interactive-preview.html` is an offline seven-mode HTML prototype, not a production framework component.
- `qa/`: acceptance criteria, independent numerical verification and local test results. Follow the real site's test and migration conventions.

## Stage 0 — inspect before changing

Locate the production course, chapter, all existing topics, practice collections, rendering components, answer checker, progress persistence, routing and build/test workflow. Record baseline IDs, counts, route screenshots, content and tests. Preserve all valid student progress, historical IDs, saved answers, analytics, links and valid questions. Do not silently overwrite teacher-authored content. If a topic is split, retain stable question IDs and existing topic aliases; migrate assignments and progress according to actual application semantics. Keep changes scoped to Projectiles.

## Stages 1–8 — implement in order

For each lesson, import the matching Markdown and diagrams; use existing MathJax/KaTeX, not raw LaTeX or formula images. Keep learning objectives, short key idea, steps that are individually revealable, a Stop & Think with independent reveal, Your Turn with hint/answer reveal, common mistake and exam tip. Use correct signed direction and units. Distinguish Core vs Cross-topic. Preserve old material that remains useful, but remove redundant explanations after checking dependencies. Review questions by mathematical structure and wording, not just values. Prioritise Lessons 4–5: two angles, quadratic in tangent, inverse conditions, slope/perpendicular velocity.

For each stage verify: equations, numeric values, exact expressions, diagram geometry, no invalid physical roots, visible formula layout at mobile/desktop widths, hints and reveal behaviour, question assignment and grading. Complete that stage and run tests before proceeding. Do not deploy or merge until the repository owner's normal approval workflow is satisfied.

## Stage 9 — bank integration

Inspect actual schema first. Map `MC`, `SHORT`, `WRITTEN` to real modes. Each WRITTEN is one multipart task; do not count its parts as separate exam questions. The `part_index` and `parameters` fields are QA metadata, not student-visible. `answer` may be number, ordered pair, unordered set, interval, expression, manual or choice. See `qa/ACCEPTANCE.md`. For a manual item present the teacher-authored worked solution and marking guidance, not false automatic method grading. Keep solutions hidden until requested or submitted. Deduplicate against current bank. Aim for 80 MC, 140 short and 95 exam questions including the 51 current items (315 total), subject to actual counts and deduplication. This target is a pedagogical choice, not Cambridge's requirement. Generated variants should be grouped by model family for revision selection; avoid serving near-identical variants back-to-back.

## Stage 10 — visualisation

Port the seven interactive modes into the current frontend using existing components: flight and components, two angles, tangent/direction, height crossings, wall clearance, inclined plane and rebound. Use shared formulas for plots and readouts. Ensure axes have a clear scale, actual paths stop at impact, hypothetical extensions are dashed, gravity and velocity are distinguished, and a no-flight/no-solution case is explained. Use responsive layouts, keyboard-accessible sliders, visible focus, descriptive SVG labels, and appropriate colours in dark/light mode. Do not introduce third-party network dependencies.

## Stage 11 — quality and release gate

Run supplied QA, then the native application build/lint/test and route smoke checks. Test symbolic equivalence and 3 s.f. acceptance, signed angles (1 d.p.), ordered pairs, unordered angle sets, interval boundaries, units, exact-answer requirements where present, and manual proof marking. Test student progress before/after migration, all three practice modes, reload, mobile rendering and cross-topic locking. Record stage-by-stage commits and tests according to repository workflow; report actual counts, coverage gaps and failures. No deployment or release by this package itself.
