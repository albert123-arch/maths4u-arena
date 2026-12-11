# Stage 12G · IGCSE 0580 Chapter 13 · Percentages

`0580-number-percentages@1.1.0` uses Chapter 13 in `0580_Chapters13-15_Codex.zip`, SHA-256 `26bb90723032ba79bf53ef9408398ce80e7cbb403d1eebc8a78b6f2e0945953e`. The shared Core and Extended material covers percentages of quantities, comparisons, one-step changes, financial contexts and simple and compound interest. Reverse percentages and repeated changes remain in Extended. [Cambridge syllabus, C1.13](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=15), [Cambridge syllabus, E1.13](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=35)

| Coverage added | Existing lesson ID |
| --- | --- |
| Percentages of quantities, including amounts above 100% | `igcse-0580-percentages-amounts` |
| One-step changes, financial contexts and simple and compound interest | `igcse-0580-percentages-increase-decrease` |
| Expressing one quantity as a percentage of another and selecting the reference whole | `igcse-0580-percentages-change-and-points` |
| Reverse percentage changes, discounts and profit | `igcse-0580-percentages-reverse` |
| Repeated changes and compound-growth threshold problems | `igcse-0580-percentages-successive` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 23 | 23 |
| Short answer | 50 | 41 | 91 |
| Written and manually reviewed | 100 | 23 | 123 |
| Mapped tasks | 150 | 87 | 237 |

The edition adds six teaching sections, 20 worked examples, six source SVGs, six interactive models and five A4 revision sheets. The two previous package editions remain in the release history. Exact percentage answers accept the number with an optional percent sign. The specified decimal places are enforced for the interest checks. Written questions retain their method marks and precision requirements, including the separate criteria and follow-through condition in multipart item 096.

Source items 033, 049 and 091 were held as near duplicates of 074, 047 and 079 respectively. The diagnostic contains ten questions. Both chapter tests retain ten questions, 30 marks, a 40-minute allowance and gated worked solutions. The supplied tests both permit calculators. Test A is available for Paper 3 and Test B for Paper 4. The practice filter sends Core paper selections from the two Extended lessons to the shared percentage comparison lesson.

Source QA validated 120 records, 99 exact checks, 135 marking criteria and 3,487 model configurations. The source Chromium checks ran at 360, 390 and 1440 px. Arena model predictions matched the source in all 5,407 control configurations. The isolated import added 87 tasks, retained 150, passed 31 preservation checks over 9,443 rows and confirmed idempotence.

The combined native suite passed 72/72 and targeted lint passed. The standalone Webpack build and TypeScript passed with Arena CI's 6 GiB Node heap setting, and local `/api/health` returned HTTP 200. Nine Arena Chromium checks covered the lessons at 375 and 1280 px, keyboard controls, five single-page A4 sheets, Classroom Mode, View as student, guest persistence and both calculator assessments. Another 15 lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three grading and paper-mode regressions passed for Chapters 11 and 12.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --percentages`. The guarded local apply flag is `--igcse-number-percentages`.
