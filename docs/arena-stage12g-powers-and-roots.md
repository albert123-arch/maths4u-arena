# Stage 12G · IGCSE 0580 Chapter 3 · Powers and roots

The source for `0580-number-powers@1.1.0` is `0580_Chapter03_Powers_and_Roots.zip`, SHA-256 `63fd678ff0e43d89404fe56c4b90df6360dc9de0794bd56f7efe9ab288df989b`. C1.3 and E1.3 share the squares, cubes, powers and roots objectives. The four lesson IDs under `igcse-0580-powers-` remain `squares`, `cubes`, `higher` and `mixed`. [Cambridge 0580 syllabus, C1.3 and E1.3](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=32)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 23 | 23 |
| Short answer and variants | 40 | 36 | 76 |
| Written and manually reviewed | 80 | 25 | 105 |
| Total mapped tasks | 120 | 84 | 204 |

Two normalised prompts duplicate existing records, 029 in this chapter and 049 in Chapter 1. The adapter also held model variants 032 (squaring a fraction), 037 (integer square-root recall), 055 (cube edge from volume) and 058 (sixth-root recall). The ten diagnostic records and both ten-question, 30-mark tests stay in distinct paper activities. Test A specifies non-calculator conditions. Test B permits a calculator. Mixed practice uses the source order-independent selection without method labels.

The lesson edition adds sixteen worked examples, eight SVGs, semantic recall tables and seven models. The recall trainer has 42 facts. The method activity has ten source scenarios. The root bounds cover negative odd roots, even-root restrictions and exact integer roots. The precision checker requires the correct rounded value and stated significant figures, accepting ambiguous whole-number trailing zeros where they are the canonical result and honouring explicit precision in scientific notation.

Source QA passed, including 107 independently checked records, 142 scalar checks, 129 authored mark criteria and 1,604 root configurations. The supplied offline browser suite passed on 360, 390 and 1440 px. The focused native suite passed 4/4 and targeted lint passed. The matched test fixture apply created 84 mappings and retained 120, checking 9,191 rows across 31 preservation digests.

The standalone Webpack build passed and local health returned HTTP 200. All seven Arena Chromium cases passed across the main run and focused rerun at 375 and 1280 px. The rerun corrected selectors for native range outputs and the authored higher-powers model list. It verified both tests, Classroom Mode, View as student and four one-page A4 revision sheets.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --powers`. The guarded apply flag is `--igcse-number-powers` in `scripts/content/install-m1-forces-stage12b.mts`.
