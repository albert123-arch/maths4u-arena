# Stage 12G · IGCSE 0580 Chapter 19 · Introduction to Algebra

`0580-algebra-introduction@1.1.0` uses Chapter 19 from `0580_Chapters19-21_Codex.zip`, SHA-256 `36aeeff9244b1b0034ceae3bccfe8decf66014f721070b71ca12baff52488c3f`. It covers letters as generalised numbers and substitution in expressions and formulas for Core and Extended. Translating short rules into expressions prepares learners for C2.5 and E2.5. [Cambridge syllabus, C2.1](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=17), [Cambridge syllabus, E2.1](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=37)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Algebraic notation, signed coefficients and expressions | `igcse-0580-intro-algebra-letters` |
| Signed and fractional substitution, powers and grouping | `igcse-0580-intro-algebra-substitution` |
| Formulas, compatible units and interpretation | `igcse-0580-intro-algebra-formulae` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 30 | 42 | 72 |
| Written and manually reviewed | 60 | 24 | 84 |
| Mapped tasks | 90 | 90 | 180 |

The edition adds 12 worked examples, five SVGs and five interactive models. The three A4 revision sheets retain their existing examples and checkpoints and place the supplied reminders in the matching print sections. The 14 expression answers reuse exact polynomial equivalence for the declared variables. The 28 numerical answers accept exact rational forms. The written multipart questions retain all eight parts and the original marks. The duplicate review compared stems and mathematical inputs with the earlier bank and relevant formula questions. All 90 practice items were distinct.

The diagnostic has ten questions and mixed practice has 66. Both non-calculator-ready chapter tests are available on all four Papers. Each has ten questions, 30 marks, 40 minutes and gated worked solutions.

All 48 source manifest entries matched. Source QA passed for 120 records, 90 symbolic checks, 148 exact rational evaluations, 144 marking criteria and eight multipart parts. The supplied browser suite passed at 360, 390 and 1440 px with the Windows Python process set to UTF-8 for superscripts. Arena predictions matched the supplied models across all 19,284 control configurations. The isolated apply added 90 mappings, retained 90, matched 31 preservation snapshots covering 8,971 rows and confirmed idempotence.

The native suite passed 137/137, including shared exact-answer regressions. Targeted lint and the standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. All seven chapter Chromium cases passed, including the three lessons at 375 and 1280 px, Classroom, View as student, equivalent-expression grading, guest answer restoration, paper navigation and three single-page A4 sheets. Nine additional lesson views at 360, 390 and 1440 px rendered without overflow or KaTeX errors. Focus mode and all five SVG requests passed. Three paper-mode regressions passed for Chapters 14, 17 and 18.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --intro-algebra`. The guarded local apply flag is `--igcse-algebra-introduction`.
