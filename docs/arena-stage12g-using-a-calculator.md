# Stage 12G · IGCSE 0580 Chapter 14 · Using a Calculator

`0580-number-calculator@1.1.0` uses Chapter 14 in `0580_Chapters13-15_Codex.zip`, SHA-256 `26bb90723032ba79bf53ef9408398ce80e7cbb403d1eebc8a78b6f2e0945953e`. The chapter covers efficient entry, interpretation of the display and retaining precision for Core and Extended. The chapter is assessed on calculator Papers 3 and 4. [Cambridge syllabus, C1.14](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=16), [Cambridge syllabus, E1.14](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=35), [Assessment details](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=58)

| Coverage added | Existing lesson ID |
| --- | --- |
| Whole fractions, negative bases and grouped entries | `igcse-0580-calc-enter-expressions` |
| Powers, radical scope and scientific displays | `igcse-0580-calc-read-display` |
| Full precision, estimation and rounding at the end | `igcse-0580-calc-precision-and-checking` |
| Decimal hours, monetary amounts and complete counts | `igcse-0580-calc-money-and-time-display` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 41 | 81 |
| Written and manually reviewed | 80 | 23 | 103 |
| Mapped tasks | 120 | 88 | 208 |

The edition adds 16 worked examples, six source SVGs, six interactive models and four A4 revision sheets. Answer checks enforce decimal places and significant figures where requested. Six short-answer checks also require ordinary notation. Written multipart item 081 retains each part's marks and the instruction for follow-through from a misrounded value.

Source items 076 and 085 were held as near duplicates of 074 and 097 respectively. The separate diagnostic has ten questions. Both chapter tests retain ten questions, 30 marks, 40 minutes and worked solutions unlocked after completion. Both tests are available for Papers 3 and 4. The practice menu offers those two papers. A direct Paper 1 link opens Paper 3, and a direct Paper 2 link opens Paper 4.

Source QA validated 120 records, 98 mathematical checks, 134 marking criteria and 8,112 model configurations. The source Chromium checks ran at 360, 390 and 1440 px. Arena model predictions matched the source in all 241,392 control configurations. The isolated import added 88 tasks, retained 120, passed 31 preservation checks over 9,227 rows and confirmed idempotence.

The native suite passed 76/76 and targeted lint passed. The standalone Webpack and TypeScript build passed using Arena CI's 6 GiB Node heap setting. Local `/api/health` returned HTTP 200. Eight Arena Chromium cases passed across the four lessons, including 375 and 1280 px, keyboard entry, Classroom Mode, View as student, guest answer persistence, paper selection and single-page A4 revision. All 12 additional lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three paper-filter regressions passed for Chapters 10, 12 and 13.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --calculator`. The guarded local apply flag is `--igcse-number-calculator`.
