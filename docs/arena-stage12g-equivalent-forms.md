# Stage 12G · IGCSE 0580 Chapter 4 · Fractions, decimals and percentages

`0580-number-equivalent-forms@1.1.0` uses `0580_Chapter04_Fractions_Decimals_and_Percentages.zip`, SHA-256 `a97acf8cc974db338adad8b91fd4779caa7803f12e7e0535bc5a9167fd916c25`. C1.4 and E1.4 share fraction, terminating decimal and percentage conversions. E1.4 also includes recurring notation and conversion. [Cambridge 0580 syllabus, C1.4 and E1.4](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=33)

| Source material | Existing lesson |
| --- | --- |
| Equivalent fractions and mixed numbers | `igcse-0580-fdp-fraction-forms` |
| Terminating decimal conversion | `igcse-0580-fdp-terminating-decimals` |
| Percentage equivalence and reference table | `igcse-0580-fdp-percentages` |
| Recurring decimals and fractions, Extended | `igcse-0580-fdp-recurring` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 12 | 24 | 36 |
| Short answer and variants | 28 | 36 | 64 |
| Written and manually reviewed | 80 | 25 | 105 |
| Total mapped tasks | 120 | 85 | 205 |

The adapter held model variants 036, 046, 049 and 050 in favour of 035, 045, 048 and 047. It retained the existing `igcse-0580-fdp-terminating-decimals-P4-1` model for source item 055. This preserves the distinct typed and written practice within the existing lesson capacity. The ten diagnostic items and two ten-question, 30-mark tests are separate paper activities. Core mixed practice has 18 items and the Extended supplement has six.

The edition adds sixteen worked examples, eight SVGs and eight models. Short answers enforce the requested reduced fraction, mixed number, decimal or percent form. Recurring answers preserve leading zeroes and accept equivalent repeating blocks, including keyboard parentheses and TeX bar or dot notation. Recurring exercises, models and the Extended test live on the existing Extended route. Core mixed practice includes the forms shared by both tiers.

The initial gated paper activity contains the questions and marks. The server returns worked solutions and marking guidance after the learner completes the paper in the interface. This is self-review in the existing study workflow.

The source bank and model tests passed, including 51 numerical references, 44 written references and 127 numerical subresults. Source Chromium passed at 360, 390 and 1440 px. The focused native suite passed 12/12 across this chapter and the two preceding chapters. Targeted lint passed. The matched local fixture apply added 85 task mappings, kept 120 and checked 9,281 rows across 31 preservation digests.

The standalone Webpack build passed and the local health request returned HTTP 200. All seven Arena Chromium cases passed at 375 and 1280 px, including four one-page A4 guides, Classroom Mode, View as student and server delivery of paper solutions after completion. Two focused Chromium regressions confirmed the same paper flow in Chapters 2 and 3.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --equivalent-forms`. The guarded apply flag is `--igcse-number-equivalent-forms`.
