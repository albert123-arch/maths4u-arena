# Stage 12G · IGCSE 0580 Chapter 23 · Equations and Formulae

`0580-algebra-equations@1.1.0` uses Chapter 23 from `0580_Chapters22-24_Codex.zip`, SHA-256 `3d55bc140901708eec79c757d7dc899eb247c2709ec0c3496f36cc6ab1b64c4d`. Core covers constructing and solving linear equations, rearranging simple formulae and solving two linear equations simultaneously. Extended adds fractional and quadratic equations, non-linear simultaneous equations and formulae with powers or repeated terms. [Cambridge C2.5](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=17) · [Cambridge E2.5](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=38)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Construct expressions and equations in context | `igcse-0580-equations-model` |
| Isolate the unknown and clear numerical denominators | `igcse-0580-equations-linear` |
| Use inverse operations to change the subject | `igcse-0580-equations-formulae` |
| Solve simultaneous linear equations and check ordered pairs | `igcse-0580-equations-linear-simultaneous` |
| Record excluded values before clearing denominators | `igcse-0580-equations-fractional` |
| Factorise, complete the square and use the quadratic formula | `igcse-0580-equations-quadratic` |
| Solve line–quadratic systems and recover all ordered pairs | `igcse-0580-equations-nonlinear` |
| Rearrange powers and repeated terms with domain conditions | `igcse-0580-equations-advanced-formulae` |

| Format | Added |
| --- | ---: |
| Multiple choice | 24 |
| Short answer with automatic grading | 32 |
| Written and manually reviewed | 32 |
| Existing mappings retained | 240 |
| Total mapped tasks | 328 |

The edition adds 32 worked examples, ten interactive models, ten SVGs and eight A4 revision sheets. The four multipart questions preserve all eight parts and the original criteria. Eight source short-answer items retain written review for specified methods, multiple coordinate pairs or formula domains. Two proportional quadratic equations duplicate the method and root set of retained source items and were consolidated. Separate study checkpoints exercise exact surd roots, complete ordered-pair sets and the exclusion of undefined denominator values.

The diagnostic has six Core and ten Extended questions. Mixed practice has 18 Core and 29 Extended questions. Test A appears on all four Papers and Test B on Papers 2 and 4. Both have ten questions, 30 marks, 40 minutes and gated worked solutions. Requests for Core practice on Extended topics open the related Core topic.

All 58 source manifest entries matched. Source QA passed for 120 records, 86 symbolic checks, 140 marking criteria and browser widths of 360, 390 and 1440 px. Arena predictions matched the source across all 14,004 model configurations. The isolated apply added 88 mappings and retained 240. It verified 31 preservation snapshots covering 10,071 rows and confirmed idempotence. All 153 native tests and targeted lint passed.

The standalone Webpack and TypeScript build passed and local `/api/health` returned HTTP 200. All 12 chapter Chromium cases passed, covering the eight lessons at 375 and 1280 px, Classroom, View as student, guest answer restoration, four paper modes and eight one-page A4 sheets. The chapter link, Focus mode, all ten SVG requests and 24 additional views at 360, 390 and 1440 px passed. The zero-coefficient explanation also fit at 360 px after the mobile layout fix. Three browser regressions passed for Chapters 20–22.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --equations`. The guarded local apply flag is `--igcse-algebra-equations`.
