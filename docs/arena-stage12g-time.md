# Stage 12G · IGCSE 0580 Chapter 15 · Time

`0580-number-time@1.1.0` uses Chapter 15 in `0580_Chapters13-15_Codex.zip`, SHA-256 `26bb90723032ba79bf53ef9408398ce80e7cbb403d1eebc8a78b6f2e0945953e`. The Core and Extended objectives share time-unit conversions, 12-hour and 24-hour clocks, timetables and time zones. The exercises use the stated calendar assumptions and UTC offsets. [Cambridge syllabus, C1.15](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=16), [Cambridge syllabus, E1.15](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=36)

| Coverage added | Existing lesson ID |
| --- | --- |
| Time units, decimal hours and given calendar lengths | `igcse-0580-time-units` |
| Analogue clocks, 12-hour and 24-hour notation, noon and midnight | `igcse-0580-time-clocks` |
| Start and finish times, elapsed time and journeys crossing midnight | `igcse-0580-time-elapsed` |
| Timetables, transfer constraints and journeys across time zones | `igcse-0580-time-timetables` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 42 | 82 |
| Written and manually reviewed | 80 | 24 | 104 |
| Mapped tasks | 120 | 90 | 210 |

The edition adds 16 worked examples, six teaching SVGs, seven question clock diagrams, six interactive models and four A4 revision sheets. The new analogue illustration has its own filename, preserving the existing lesson's clock asset. Timetable prompts use semantic tables. Clock checks accept `HH:MM` and compact 24-hour notation, require the correct a.m./p.m. marker when requested and reject invalid hours or minutes. The time-zone model checks both the day and time against the stated offsets. The written part marks and follow-through condition in item 081 remain intact.

Duplicate screening retained the 90 distinct bank questions, including three analogue problems with the same prompt wording and different clock faces. The diagnostic has ten questions. Both chapter tests retain ten questions, 30 marks, 40 minutes and worked solutions unlocked after completion. Test A is available for Papers 1 and 2 and Test B for Papers 3 and 4.

Source QA validated 120 records, 95 mathematical evaluations, 39 clock and date checks, 11 timetable checks and 135 marking criteria. The source Chromium checks ran at 360, 390 and 1440 px. Arena model predictions matched the source in all 271,428 control configurations. The isolated import added 90 tasks, retained 120, passed 31 preservation checks over 9,193 rows and confirmed idempotence.

The native suite passed 80/80 and targeted lint passed. The standalone Webpack and TypeScript build passed, and local `/api/health` and both clock illustration URLs returned HTTP 200. Eight chapter Chromium cases passed, covering 375 and 1280 px, keyboard controls, clock entry, timetable and clock images in assessments, Classroom Mode, View as student and the single-page A4 sheets. All 12 additional lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three grading and paper regressions passed for Chapters 13 and 14.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --time`. The guarded local apply flag is `--igcse-number-time`.
