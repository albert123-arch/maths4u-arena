# Stage 12G · IGCSE 0580 Chapter 20 · Algebraic Manipulation

`0580-algebraic-manipulation@1.1.0` uses Chapter 20 from `0580_Chapters19-21_Codex.zip`, SHA-256 `36aeeff9244b1b0034ceae3bccfe8decf66014f721070b71ca12baff52488c3f`. [Cambridge syllabus, C2.2](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=17), [Cambridge syllabus, E2.2](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=37)

| Source coverage | Existing lesson ID | Eligibility |
| --- | --- | --- |
| Collecting like terms | `igcse-0580-manipulation-collect-like-terms` | All Papers |
| Expanding one bracket | `igcse-0580-manipulation-single-brackets` | All Papers |
| Expanding two brackets in one variable | `igcse-0580-manipulation-double-brackets` | All Papers |
| Extracting common factors | `igcse-0580-manipulation-common-factors` | All Papers |
| Multivariable and longer products | `igcse-0580-manipulation-extended-products` | Papers 2 and 4 |
| Grouping and factorisation identities | `igcse-0580-manipulation-grouping-identities` | Papers 2 and 4 |
| Factoring quadratic and cubic polynomials | `igcse-0580-manipulation-quadratic-cubic-factors` | Papers 2 and 4 |
| Completing the square, including non-monic and negative leading coefficients | `igcse-0580-manipulation-complete-square` | Papers 2 and 4 |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 80 | 42 | 122 |
| Written and manually reviewed | 160 | 24 | 184 |
| Mapped tasks | 240 | 90 | 330 |

The edition adds 32 worked examples, ten SVGs, ten interactive models and eight updated A4 revision sheets. The new short-answer fields use exact polynomial arithmetic and enforce collection of like terms, complete factorisation or completed-square form. Factor order and sign placement may vary while preserving the exact value and the full set of primitive factors. The grouped product can use four declared variables. All eight multipart written questions retain their sixteen parts and original marking criteria.

The diagnostic has ten questions. Test A is available on all Papers. Test B is available on Papers 2 and 4, including the prerequisite Core item at its start. Each test has ten questions, 30 marks, 40 minutes and gated solutions. Mixed practice has 34 questions on Papers 1 and 3 and 66 on Papers 2 and 4. Core Paper links from an Extended lesson open the common-factors lesson.

All 58 source manifest entries matched. Source QA passed for 120 records, 92 symbolic checks, 268 exact rational evaluations, 156 marking criteria and sixteen multipart parts. The supplied browser suite passed at 360, 390 and 1440 px. The duplicate review compared wording and normalised polynomials within matching tasks. Arena model answers matched the source across all 13,367 control configurations. The isolated apply added 90 mappings, retained 240, matched 31 preservation snapshots covering 10,263 rows and confirmed idempotence.

The native suite passed 141/141, including shared exact-answer regressions. Targeted lint and the standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. All twelve chapter Chromium cases passed, including the eight lessons at 375 and 1280 px, Classroom, View as student, four-variable factorisation, guest answer restoration, paper navigation and eight single-page A4 sheets. Twenty-four additional lesson views at 360, 390 and 1440 px rendered without overflow or KaTeX errors. Focus mode and all ten SVG requests passed. Three browser regressions passed for Chapters 17, 18 and 19.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --algebraic-manipulation`. The guarded local apply flag is `--igcse-algebraic-manipulation`.
