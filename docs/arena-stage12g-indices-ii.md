# Stage 12G · IGCSE 0580 Chapter 22 · Indices II

`0580-algebra-indices-ii@1.1.0` uses Chapter 22 from `0580_Chapters22-24_Codex.zip`, SHA-256 `3d55bc140901708eec79c757d7dc899eb247c2709ec0c3496f36cc6ab1b64c4d`. Core covers integer powers, index laws and direct index equations. Extended adds fractional indices and equations that require rewriting both sides in a common base. [Cambridge C2.4](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=17) · [Cambridge E2.4](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=38)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Signed bases, zero and negative powers, and powers of products and fractions | `igcse-0580-indices-ii-zero-negative-powers` |
| Products, quotients and restrictions on the original bases | `igcse-0580-indices-ii-products-quotients` |
| Roots, powers and reciprocals with fractional indices | `igcse-0580-indices-ii-algebraic-fractional` |
| Direct index equations with integer solutions | `igcse-0580-indices-ii-direct-index-equations` |
| Common bases and linear equations in the index | `igcse-0580-indices-ii-common-base-equations` |

| Format | Added |
| --- | ---: |
| Multiple choice | 23 |
| Short answer | 41 |
| Written and manually reviewed | 24 |
| Existing mappings retained | 150 |
| Total mapped tasks | 238 |

The edition adds 20 worked examples, six interactive models, six SVGs and five A4 revision sheets. The exact checker compares rational coefficients and signed rational exponents on the positive domain specified in each prompt. It accepts equivalent fractions, keyboard exponents and supported radical notation. The four multipart questions retain their eight parts, original marks and criteria. Source items 034 and 055 repeat direct index equations already present in legacy written practice.

The diagnostic has eight Core questions and ten Extended questions. Mixed practice has 20 and 29 respectively. Test A runs on Papers 1–4. Test B runs on Papers 2 and 4. Each test has ten questions, 30 marks and 40 minutes, with gated worked solutions. Requesting Core practice from either Extended lesson opens the corresponding Core lesson.

All 51 chapter manifest entries matched. Source QA passed for 120 records, 86 symbolic checks, 138 marking criteria and browser widths of 360, 390 and 1440 px. The guarded local apply added 88 mappings and retained 150. It verified 31 preservation snapshots covering 9,495 rows and confirmed idempotence.

Arena predictions agreed with the source across all 25,527 configurations of the six models. All 149 native tests and targeted lint passed.

The standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. All nine chapter Chromium cases passed, including the five lessons at 375 and 1280 px, Classroom, View as student, guest answer restoration, all four paper modes and five one-page A4 sheets. Fifteen additional lesson views at 360, 390 and 1440 px rendered without overflow or KaTeX errors. The chapter link, Focus mode and all six SVG requests passed. Three browser regressions passed for Chapters 19–21.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --indices-ii`. The guarded local apply flag is `--igcse-algebra-indices-ii`.
