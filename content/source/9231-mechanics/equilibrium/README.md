# Maths4U Arena | Equilibrium of a rigid body

Cambridge International Further Mathematics 9231 · Paper 3 · §3.2 · 2026–2027

This is an implementation-neutral content package, not a database dump or a drop-in production patch. All student explanations, examples and questions are original. The chapter is aligned to Cambridge, not an official Cambridge publication. The attached coursebook Chapter 14 (printed pp. 322–352) informed the scope and progression. Official requirements take precedence over the textbook's optional derivations and old 9709 Paper 5 examples.

## Files

- `THEORY.md`: complete student theory with LaTeX, nine lessons; individual lessons under `lessons/`.
- `Equilibrium_9231_Theory.pdf`: printable review copy.
- `assets/`: nine reproducible lesson SVG/PNG figures, 52 written-question SVG diagrams, figure generators, and offline interactive preview (no dependencies).
- `practice/questions.json`: original questions (MC, SHORT, WRITTEN), answer specifications, hints, solutions and authored marks. `manifest.json` gives counts. `build_bank.py` regenerates the bank. `bank_review.md` is a human-readable review copy.
- `practice/diagnostic.md`: entry diagnostic, answers and remediation links (by skill).
- `qa/ACCEPTANCE.md`: integration acceptance criteria. `qa/check_package.py`: local checks. `qa/test_preview.py`: browser smoke and numerical checks; results in `qa/local-check-results.txt`.

## Sources and scope

1. [Cambridge 9231 2026–2027 syllabus, version 5, p. 24](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=24) — §3.2: moments, gravity represented at G, symmetry, standard centroids, composite bodies, coplanar equilibrium and impending sliding/toppling. Composite cases are intended to be simple; proof of provided centroid formulae is not required.
2. [MF19, further mechanics formulae](https://www.cambridgeinternational.org/Images/417318-list-of-formulae-and-statistical-tables.pdf#page=7) — triangle, arc, sector, cone/pyramid, solid hemisphere and hemispherical shell.
3. User-supplied `14 equilibrium.pdf`, Chapter 14, pp. 322–352 — geometry, wires/laminas, solids, suspension, contact and friction. The source is not republished or bundled.
4. [Cambridge official past-paper page](https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-further-9231/past-papers/). For pre-deployment coverage compare locally available modern 9231 Paper 3 papers and mark schemes, particularly composite centroid → suspension/toppling and equilibrium under inclined forces. No original paper text copied into this bank.

## Implementation stages (one lesson at a time)

0. **Inventory first**: locate the actual chapter, four existing topic records, question IDs, renderer, answer checker and progress schema. Previous public audit identified four lessons (moments/rods, laminas/suspension, solids, contacts). The live page did not load in this packaging session; do not assume those counts or IDs are still current. Export the current relevant records before changing anything. Map old skill tags to the nine lessons below. Preserve existing IDs and progress; use new records only where appropriate. Do not overwrite questions solely by title. Do not modify other chapters.
1. `01-moments`: diagnostic, modelling, free-body diagrams, moments and independent conditions.
2. `02-beams`: reactions, hinge components, oblique rods/strings, unknown loads and positions.
3. `03-wires`: common reference axes, line densities, composite rods and arcs.
4. `04-laminas`: sectors, triangular lamina, holes, symbolic and density problems.
5. `05-solids`: uniform solid and shell formulae, similar cones/frustums, cavities, shared axis.
6. `06-suspension`: centre of mass → hanging geometry; explicitly distinguish angle to vertical from angle to horizontal.
7. `07-friction`: smooth/rough contacts, required vs maximum friction, direction reversal, two-contact constraints.
8. `08-toppling`: reaction location, first limit, simultaneous onset, applied force.
9. `09-exam-modelling`: combine skills, reverse parameters, justify valid equilibrium ranges, exam practice.
10. Import and deduplicate the question bank by semantic model, normalized prompt and parameters. Attach supplied question diagrams using `diagram_path` and `diagram_alt`. For schematic diagrams, retain the caption and the question's given dimensions. Wire interactive components into each lesson only after its static theory works. Use site design tokens, accessible controls and native MathJax/KaTeX.
11. Run all native application, mathematical and migration tests; compare to official syllabus; inspect desktop/mobile and report actual final counts. Do not deploy until validation is complete.

## Learning design

Core pages: objective → short Key Idea → labelled figure → Worked Example (one method and a check) → Stop & Think → Your Turn (answer hidden until requested) → Common Mistake → Exam Tip. Separate optional two-contact parametric analysis from basic lessons; no multi-body equilibrium, tensor or angular-acceleration calculations. Keep units and force directions explicit; use $g=10\,\mathrm{m\,s^{-2}}$ unless stated. Use radians in arc/sector formulae. Keep exact expressions until rounding. Typical Cambridge instructions: non-exact numerical answers 3 s.f.; degree angles 1 d.p., unless specified otherwise.

## Integration contract

Lesson slugs and question IDs are **package identifiers**, not claimed production identifiers. Map them in the native repository. Question modes are MC, SHORT, WRITTEN; `prompt_md` is the independent student prompt; `parts` on WRITTEN contain `prompt_md`, `answer`, `solution_md`, `marks`, `mark_scheme`. Mark schemes are authored guidance, not Cambridge mark schemes. The renderer must support standard inline/display LaTeX, and keep answers hidden during initial practice. `answer` types: `choice`, `numeric`, `symbolic`, `coordinate_pair`, `direction`, `interval`, `classification` (or `explanation` for manual marking). Signed numeric values are intentional. For exact symbolic expressions, use parsed expression comparison with appropriate positive parameter assumptions; do not run arbitrary student code. Units should be accepted only when dimensionally consistent. Distinguish a signed component from a magnitude and direction. For a range, boundary inclusion matters. If a text justification is required, present a rubric rather than awarding marks automatically. Numeric rounding: compare against correctly rounded 3 s.f. or degree angles at 1 d.p., or exact forms; avoid a blanket absolute tolerance for all values. Preserve exact results separately.

The public site remains unchanged by this package. Repository-specific checks, live answer checker integration, duplicate detection against old questions and production deployment remain with Codex.

## Reproducible build

From the package root, run `python practice/build_bank.py`, then `python assets/build_question_figures.py` to restore the written-question diagram links. `python assets/build_figures.py` regenerates the lesson figures. Run `python qa/check_package.py` and `python qa/test_preview.py` after regeneration. Python requirements: SymPy, Matplotlib, NumPy; preview tests additionally need Playwright and Chromium. The interactive HTML itself needs only a browser. The QA case records are for internal validation and should not be sent to students with assessment prompts. The package does not replace site-specific implementation.
