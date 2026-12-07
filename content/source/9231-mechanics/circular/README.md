# Maths4U Arena | Circular Motion

Cambridge International Further Mathematics 9231 · Paper 3 · §3.3 · 2026–2027

Implementation-neutral content package, not a production database export. All theory, exercises, worked solutions, diagrams and mark guidance are original. The supplied coursebook Chapter 15 (printed pp. 354–378) informed the sequence and coverage. Official Cambridge requirements take precedence over occasional textbook wording errors and optional material. The original PDF is not republished.

## Files

- `THEORY.md` — complete English student theory with LaTeX; individual chapters in `lessons/`; PDF review copy `Circular_Motion_9231_Theory.pdf`.
- `practice/questions.json` — 80 MC, 110 SHORT and 37 WRITTEN new original items; 40 model families; eight written proof/justification parts; answers, hints, solutions, authored part marks. `bank_review.md` is the human-readable copy. `manifest.json` gives actual counts.
- `practice/diagnostic.md` — 15 readiness questions and answers. `practice/build_bank.py` regenerates the bank.
- `assets/` — ten theory SVG/PNG figures, 37 item-specific schematic SVGs (written items), figure generators, and ten-mode self-contained HTML lab. Schematics are labelled as such. They show model geometry; do not treat unlabelled drawn lengths as numerical data.
- `qa/` — `ACCEPTANCE.md`, local mathematical and browser test scripts and recorded results. `answer_checker_cases.json` contains suggested native checker tests, not results from the live production checker.

## Sources and boundaries

1. [Official Cambridge 9231 syllabus 2026–2027, v5, §3.3, p. 25](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=25). Core: angular speed and linear speed; inward acceleration; uniform horizontal circles; vertical circles without energy loss, including zero constraint forces and conditions for completing circles. Derivation of the radial acceleration formula is not required.
2. [Official MF19, p. 37 of the same syllabus](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=37). Radial acceleration formulae are provided. Projectile equations and elastic relations are available for relevant cross-topic work.
3. User-supplied `15 circular motion.pdf`, pp. 354–378. Especially rotating-disc friction with either sign (p. 359), conical pendulum/banked road (pp. 361–365), vertical circular motion (pp. 366–370), release and projectile (pp. 369–373), joined arcs (pp. 373–374), and bilateral wire reaction (p. 376). Do not copy textbook sentences or exercise wording. Correct period versus frequency and speed versus velocity; avoid treating isolated zero force as automatic release.
4. [Arena chapter page](https://arena.maths4u.sbs/courses/maths4u-9231-mechanics/chapters/circular-motion) — verified during package creation, 7 December 2026: five lessons, 10 MC, 30 Short, 63 Exam. This is public metadata, not a complete data export. Inspect the native repository before importing. Previously reviewed Paper 3 question types motivate the skill allocation; use the [official past-paper page](https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-further-9231/past-papers/) and the school's available modern papers for final coverage validation. No exam text copied; the mark schemes here are author-created.

## Integration sequence (one stage at a time)

0. Inventory the five existing topics and question IDs, routes, current notes, all existing exam questions, renderer, checker and progress database. Public routes: `fm_circular_horizontal`, `fm_circular_conical`, `fm_circular_vertical`, `fm_circular_contact`, `fm_circular_stages`. Resolve exact internal IDs in the repository. Export affected records before changes. Maintain redirects/aliases and question-progress mapping. Do not overwrite by title alone. No unrelated chapters or global schema changes.
1. Angular motion and prerequisites: period/frequency, velocity vs acceleration, true radial resultant; add diagnostic.
2. Horizontal friction: rough disc, rotating cylinder, stationary counterweight, linked masses and signed friction intervals.
3. Conical surfaces: conical pendulum, spherical bowl, cone, inverse orbit geometry and angular-speed ratios.
4. Banked roads: smooth/design speed, both friction directions, min/max speed, zero lower bound and absence of a finite upper bound in the ideal model. P0.
5. Multiple constraints: asymmetric strings, guide tension, lower string slackness; elastic string applications marked §3.4 cross-topic. Never permit a string to push.
6. Vertical forces: general angular starting point, signed radial equation, energy, inverse measured force and extrema. P0.
7. First events: classify turning/slackening/full circle, equalities at k=2 and k=5, bilateral constraints and energy threshold k=4. Do not conflate zeros with separation.
8. Contact and tracks: exterior vs interior normals, initial feasibility, finite endpoints, competing bounds on compound arcs.
9. Subsequent flight: derive release, position, signed components and free-flight event; verify no intervening constraint. P0.
10. Exam modelling: peg, inverse force measurements, tension-strength limits, impacts only with §3.6 readiness. Use one model at a time.
11. Import practice and interactive components. Match all old valid questions to appropriate teaching skills; deduplicate by normalized mathematical model, not just wording. Preserve progress. The package provides additions of 227 items; the intended combined total is 330 (90 MC, 140 Short, 100 Exam) **before deduplication**. Adjust lesson quotas after the inventory; no need to generate artificial variants to hit a count. Use original diagrams and native accessible controls, with question-specific geometry; keep worked solutions hidden initially.
12. Run local and native tests, verify all actual rendered pages and exam answer fields on desktop/mobile. Compare syllabus coverage, old/new question counts and progress mappings. Do not deploy until acceptance is complete.

## Rendering and checker contract

The package identifiers `cm9231-*` are new content IDs, not claimed native identifiers. Map through an adapter. Each question includes `mode`, `lesson`, `skill`, `prompt_md`, `syllabus` and `cross_topic`; written items have `parts`, part `marks`, `mark_scheme` and `diagram`. MC uses `options_md` and zero-based `correct_index`. All numeric answers have exact `expression`, `numeric_value`, `unit`, `rounding` and `approx_display`. Accept exact forms and correctly rounded 3 s.f. values or degree angles to 1 d.p., unless the prompt specifies exactness or a different precision. Keep signs and direction; distinguish magnitude from component. Intervals record both endpoints and inclusion flags. `classification` accepts intended category with reasonable case/word variants; `explanation` requires manual rubric, not string matching. Proof parts should use the supplied model solution and criteria, not automatically award credit for an identical final expression. Use safe symbolic parsing, with positive domain assumptions and no arbitrary executable input. Symbolic fixture cases are in the QA folder. Use MathJax/KaTeX in the native site for professionally rendered formulae; the offline HTML uses readable Unicode notation with no network dependencies.

## Pedagogy

Use the existing objective → concise explanation → diagram → worked examples → Stop & Think → Your Turn → Common mistake / Exam tip format. Make prerequisite support optional and targeted. Keep explanation of force directions and physical feasibility alongside algebra. Separate §3.4 and §3.6 cross-topic practice from the §3.3 mastery gate. Link to Projectiles for free flight rather than assuming new content has been deployed. Use exam-mode rubric to teach working and reasoning; a final numerical answer is not evidence of all method marks.

## Reproduce local outputs

Python 3, sympy, matplotlib, numpy, Pandoc and XeLaTeX are used for generation. Browser test requires Playwright and Chromium. From package root:

```sh
python practice/build_bank.py
python assets/build_figures.py
python assets/build_question_figures.py
python qa/check_package.py
python qa/test_preview.py
pandoc THEORY.md -o Circular_Motion_9231_Theory.pdf --pdf-engine=xelatex --resource-path=. -V papersize:a4 -V mainfont='DejaVu Sans'
```

Browser test uses in-memory HTML because the local test environment blocks direct `file://` navigation. The standalone preview requires no server or external library when opened normally in an unrestricted browser. No live production code was edited or deployed. Final duplicate detection, migration, native checker/renderer and student-progress tests remain integration tasks.
