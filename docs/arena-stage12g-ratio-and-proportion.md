# Stage 12G · IGCSE 0580 Chapter 11 · Ratio and Proportion

`0580-number-ratio-proportion@1.1.0` uses the Chapter 11 folder of `0580_Chapters10-12_Codex.zip`, SHA-256 `49b8693455385d77f8b3e7f2ec041b0c5e0b3f68d3d2b9be35af7ea5f61ffb6a`. Simplifying ratios, sharing, recipe scaling, map scales and best value are Core and Extended objectives. [Cambridge syllabus, C1.11](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=15), [Cambridge syllabus, E1.11](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=34)

| Coverage added | Existing lesson ID |
| --- | --- |
| Ordered and equivalent ratios, common units and part of the whole | `igcse-0580-ratio-simplifying` |
| Sharing from the total, one share or a difference | `igcse-0580-ratio-sharing` |
| Recipes, linked and changing ratios, and forward and reverse map scales | `igcse-0580-ratio-scale` |
| Unit prices, same-quantity comparisons and purchase constraints | `igcse-0580-ratio-best-value` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 21 | 61 |
| Written and manually reviewed | 80 | 39 | 119 |
| Total mapped tasks | 120 | 84 | 204 |

The four lessons add five teaching sections, 16 worked examples, five source SVGs, ten interactive models and A4 revision sheets. Ordered shares accept equivalent exact values. A simplest-ratio field requires whole-number terms in the stated order, and the two nonterminating map-distance checks ask explicitly for an exact value. Written work retains the supplied marking criteria.

The linked-ratio problems 036, 050, 064 and 094 reduce to the same results as 080. The map-scale problems 060 and 074 repeat the scale and method in 090. The three-mark representatives 080 and 090 remain in the bank. Both chapter tests retain all ten source questions for 30 marks each, with 40 minutes and gated solutions. Test A is available for Papers 1 and 2. Test B and three calculator-only best-value items are available for Papers 3 and 4. The diagnostic has ten questions.

Source QA covered 120 records, 178 exact oracle checks, 132 marking criteria and 1,075 model configurations. Offline Chromium exercised all ten models at widths of 360, 390 and 1440 px. All 33,813 configurations of the Arena models matched the source predictions. The combined native suite passed 64/64 and targeted lint passed. The isolated import retained 120 mappings and added 84. Its 31 preservation checks covered 9,203 rows, and a repeated plan confirmed idempotence.

The standalone Webpack build passed and local `/api/health` returned HTTP 200. Arena Chromium passed eight chapter checks covering 375 and 1280 px, map-slider keyboard operation, single-page A4 sheets, Classroom Mode, View as student, guest answer persistence, paper selection and gated worked solutions. Four paper-filter and assessment regressions passed for Chapters 9 and 10.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --ratio`. The guarded local apply flag is `--igcse-number-ratio-proportion`.
