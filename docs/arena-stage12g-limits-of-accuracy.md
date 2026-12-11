# Stage 12G · IGCSE 0580 Chapter 10 · Limits of Accuracy

`0580-number-limits-of-accuracy@1.1.0` uses the Chapter 10 folder in `0580_Chapters10-12_Codex.zip`, SHA-256 `49b8693455385d77f8b3e7f2ec041b0c5e0b3f68d3d2b9be35af7ea5f61ffb6a`. Bounds of individual measurements are shared across Core and Extended. Bounds of calculations belong to Extended. [Cambridge syllabus, C1.10](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=14), [Cambridge syllabus, E1.10](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=34)

| Coverage | Existing lesson ID | Papers |
| --- | --- | --- |
| Bounds of single measurements and rounding units | `igcse-0580-bounds-single-measurements` | 1–4 |
| Error intervals and endpoint inclusion | `igcse-0580-bounds-error-intervals` | 1–4 |
| Bounds of sums, differences and products | `igcse-0580-bounds-sums-products` | 2, 4 |
| Quotient bounds and contextual decisions | `igcse-0580-bounds-quotients-decisions` | 2, 4 |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 34 | 74 |
| Written and manually reviewed | 80 | 31 | 111 |
| Total mapped tasks | 120 | 89 | 209 |

The four lessons include 16 worked examples, four source SVGs, eight interactive models and A4 revision sheets. The checker accepts equivalent exact fractions and decimal values, checks the order of a pair of bounds, and scores interval symbols and endpoint inclusion. The exact-opening example and its associated exercises use one rounded measurement and appear with the shared error intervals. Source item 100 was held as a near duplicate of item 088.

The diagnostic has ten items. Test A is Core non-calculator practice shown for Papers 1 and 2. Test B is Extended calculator practice shown for Paper 4. Each test has ten items, 30 marks, 40 minutes and gated worked solutions. Two calculator-only bank questions follow the source Paper 4 restriction.

Source QA covered 120 records, 207 mathematical checks, 132 marking criteria and 851 model states. The offline browser check covered 360, 390 and 1440 px. The combined 0580, package and precision suite passed 60/60. Targeted lint passed. The isolated dry run planned 89 additions and 120 retained mappings. The apply verified 31 preservation checks over 9,195 rows and verified idempotence.

The standalone Webpack build passed and local `/api/health` returned HTTP 200. Chromium passed all eight chapter checks, covering 375 and 1280 px, the single-page A4 sheets, Classroom Mode, View as student, paper selection and gated worked solutions. All four Standard Form and Estimation paper-filter regressions passed.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --limits`. The guarded local apply flag is `--igcse-number-limits-of-accuracy`.
