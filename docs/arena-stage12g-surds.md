# Stage 12G · IGCSE 0580 Chapter 18 · Surds

`0580-number-surds@1.1.0` uses Chapter 18 from `0580_Chapters16-18_Codex.zip`, SHA-256 `64527b9e4eac19405e5fab2c4a5f7ee7bf82ed0bbb4a9088502b497e1360fc1e`. The Extended objectives cover exact roots, simplification and arithmetic with surds, brackets, conjugates and rationalising single and binomial denominators. [Cambridge syllabus, E1.18](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=36)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Principal square roots, square factors and exact geometry | `igcse-0580-surds-exact-roots` |
| Adding, subtraction, multiplication and division | `igcse-0580-surds-surds-operations` |
| Bracket expansion and conjugate products | `igcse-0580-surds-surds-brackets` |
| Single-surd denominators | `igcse-0580-surds-single-denominators` |
| Binomial denominators and conjugates | `igcse-0580-surds-conjugates` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 50 | 41 | 91 |
| Written and manually reviewed | 100 | 23 | 123 |
| Mapped tasks | 150 | 88 | 238 |

The edition adds 20 worked examples, seven SVGs, seven interactive models and five A4 revision sheets. The teaching sections are required within Extended, so Classroom can select their models. New short answers use the shared exact algebra evaluator with square-free radicands and rational denominators. Equivalent rational coefficients and ordinary radical notation are accepted. Written multipart questions retain all eight parts and their individual marks. The import restores the multiplication symbol in seven source prompts where a tab replaced the start of the TeX command.

Source items 038 and 077 repeat worked examples. Item 038 reverses the order of the same two addends. Both examples remain in the lessons and both items are excluded from independent practice. The diagnostic has ten questions and mixed practice has 64. Both non-calculator-ready tests appear on Papers 2 and 4, and each has ten questions, 30 marks, 40 minutes and gated worked solutions. Requests for Papers 1 and 3 open the matching Extended paper mode.

All 50 source manifest entries matched. Source QA passed for 120 records, 100 exact symbolic checks, 100 independent numerical checks, 140 criteria and eight multipart parts. Source Chromium checks passed at 360, 390 and 1440 px. Arena predictions matched the supplied models across all 6,461 control configurations. The isolated apply added 88 mappings, retained 150, matched 31 preservation snapshots covering 9,517 rows and confirmed idempotence.

The native suite passed 133/133, including shared exact-answer regressions. Targeted lint and the standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. All nine chapter Chromium cases passed, including the five lessons at 375 and 1280 px, Classroom, View as student, exact-answer feedback, guest draft restoration, both paper modes and five single-page A4 sheets. The seven SVGs loaded. All fifteen additional lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three paper-mode regressions passed for Chapters 3, 14 and 17.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --surds`. The guarded local apply flag is `--igcse-number-surds`.
