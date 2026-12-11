# Stage 12G · IGCSE 0580 Chapter 21 · Algebraic Fractions

`0580-algebraic-fractions@1.1.0` uses Chapter 21 from `0580_Chapters19-21_Codex.zip`, SHA-256 `36aeeff9244b1b0034ceae3bccfe8decf66014f721070b71ca12baff52488c3f`. The chapter is Extended only. It covers the four operations, factorising before cancellation, and preserving restrictions from the original denominators and divisors. [Cambridge syllabus, E2.3](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=37)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Addition and subtraction with numerical denominators | `igcse-0580-af-numerical-denominators` |
| Products, reciprocals and restrictions on the divisor | `igcse-0580-af-multiply-and-divide` |
| Least common denominators with algebraic factors | `igcse-0580-af-algebraic-denominators` |
| Common factor cancellation and original exclusions | `igcse-0580-af-factorise-and-restrict` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 41 | 81 |
| Written and manually reviewed | 80 | 24 | 104 |
| Mapped tasks | 120 | 89 | 209 |

The edition adds sixteen worked examples, seven interactive models, seven SVGs and four updated A4 revision sheets. The factorisation sheet combines overlapping cancellation and domain reminders and retains its complete worked example and diagram. New checks compare the exact numerator and denominator with the reduced key, allowing equivalent expanded or factored parts and a common change of sign. An answer with denominator one may be entered as an expression. The original exclusions appear in worked solutions and model explanations. The four multipart questions retain all eight parts and the original marks. Source item 035 repeats the cancellation example in the notes and stays in the explanation.

The diagnostic has ten questions and mixed practice has 65. Both non-calculator-ready chapter tests appear on Papers 2 and 4. Each has ten questions, 30 marks, 40 minutes and gated worked solutions. A request for Paper 1 or 3 opens the matching Extended paper mode.

All 51 source manifest entries matched. Source QA passed for 120 records, 86 symbolic checks, 258 exact rational evaluations, 86 domain checks, 144 marking criteria and eight multipart parts. The supplied browser suite passed at 360, 390 and 1440 px. Arena predictions matched the source across all 29,904 model control configurations. The isolated apply added 89 mappings, retained 120, matched 31 preservation snapshots covering 9,191 rows and confirmed idempotence.

The native suite passed 145/145. Targeted lint and the standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. All eight chapter Chromium cases passed on the final build, including the four lessons at 375 and 1280 px, Classroom, View as student, guest answer restoration, both paper modes and four single-page A4 sheets. Twelve additional lesson views at 360, 390 and 1440 px rendered without overflow or KaTeX errors. Focus mode and all seven SVG requests passed. Three browser regressions passed for Chapters 18, 19 and 20.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --algebraic-fractions`. The guarded local apply flag is `--igcse-algebraic-fractions`.
