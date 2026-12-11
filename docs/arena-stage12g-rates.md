# Stage 12G · IGCSE 0580 Chapter 12 · Rates

`0580-number-rates@1.1.0` uses the Chapter 12 folder in `0580_Chapters10-12_Codex.zip`, SHA-256 `49b8693455385d77f8b3e7f2ec041b0c5e0b3f68d3d2b9be35af7ea5f61ffb6a`. The chapter covers the Core and Extended objectives for common rates, compound measures and average speed. The compound-measure exercises supply the relevant formulas. [Cambridge syllabus, C1.12](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=15), [Cambridge syllabus, E1.12](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=35)

| Coverage | Existing lesson ID |
| --- | --- |
| Per-unit quantities, hourly pay and two-way currency conversion | `igcse-0580-rates-pay-exchange` |
| Net flow, changes of time unit and fuel comparison | `igcse-0580-rates-flow-fuel` |
| Density, pressure, population density and rearranging formulas | `igcse-0580-rates-compound-measures` |
| Distance, speed and time, including m/s and km/h | `igcse-0580-rates-speed-units` |
| Multi-leg and reverse journeys, elapsed time and stops | `igcse-0580-rates-average-journeys` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 50 | 31 | 81 |
| Written and manually reviewed | 100 | 31 | 131 |
| Mapped tasks | 150 | 86 | 236 |

The new material includes 20 worked examples, five source SVGs, 11 interactive models and five single-page A4 revision sheets. Numerical checks accept equivalent exact values in the requested unit. Written questions retain their source marking criteria, including the three-significant-figure requirement in question 091. The speed and compound-measure models hide the control for a quantity while it is the learner's unknown.

Questions 042, 074 and 096 repeated the pump calculation and answer in 080. Question 069 used the same speeds and method as the equal-distance journey in 053. The retained bank contains 080 and 053. Both chapter tests contain all ten source questions, 30 marks and 40 minutes, with worked solutions available after completion. Test A is available for Papers 1 and 2. Test B and calculator-only item 091 are available for Papers 3 and 4. The diagnostic remains a separate set of ten questions.

The source checks validated 120 records, 103 exact mathematical evaluations, 132 marking criteria and 1,187 model configurations. Offline Chromium exercised all 11 models at 360, 390 and 1440 px. The Arena models matched the source predictions in all 25,387 control configurations. The isolated apply added 86 tasks, retained 150, passed 31 preservation checks over 9,411 rows and confirmed idempotence.

The combined native suite passed 68/68. Targeted lint, standalone Webpack and TypeScript passed, and local `/api/health` returned HTTP 200. Nine Arena Chromium cases covered the five lessons at 375 and 1280 px, keyboard controls, Classroom Mode, View as student, A4 printing, guest answer persistence and both gated assessments. All 15 lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three regressions passed for Chapters 10 and 11.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --rates`. The guarded local apply flag is `--igcse-number-rates`.
