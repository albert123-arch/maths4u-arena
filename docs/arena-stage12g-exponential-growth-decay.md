# Stage 12G · IGCSE 0580 Chapter 17 · Exponential Growth and Decay

`0580-number-exponential-growth-decay@1.1.0` uses Chapter 17 from `0580_Chapters16-18_Codex.zip`, SHA-256 `64527b9e4eac19405e5fab2c4a5f7ee7bf82ed0bbb4a9088502b497e1360fc1e`. Its Extended objectives cover repeated percentage changes, depreciation and population growth. Reverse models use division and positive roots. Thresholds use successive values at complete periods. [Cambridge syllabus, E1.17](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=36)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Multipliers, fixed versus proportional change, population and doubling | `igcse-0580-exponential-growth-decay-growth` |
| Depreciation, half-life, retained amount and total loss | `igcse-0580-exponential-growth-decay-decay` |
| Recovering the starting value or rate | `igcse-0580-exponential-growth-decay-recover-model` |
| Strict and inclusive thresholds, including period zero | `igcse-0580-exponential-growth-decay-thresholds` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 42 | 82 |
| Written and manually reviewed | 80 | 24 | 104 |
| Mapped tasks | 120 | 90 | 210 |

The edition adds 16 worked examples, six SVGs, six interactive models and four updated A4 revision sheets. Growth combines the source multiplier and population sections. The source reverse and threshold section is split across the two matching Arena lessons. The four multipart written tasks retain all eight parts and their original marks. Short percentage answers accept equivalent numerical forms with an optional percent sign.

The diagnostic has ten questions. Chapter Tests A and B each have ten questions, 30 marks, 40 minutes and worked solutions that unlock after completion. The non-calculator Test A appears on Paper 2. Calculator Test B and written items 097 and 098 appear on Paper 4. A request for Paper 1 or 3 opens the Extended paper with the same calculator mode.

Source QA passed for 120 records, 107 exact answer checks, 107 independent numerical checks, 140 marking criteria and eight multipart parts. Source Chromium checks passed at 360, 390 and 1440 px. Arena predictions matched the source across all 5,444 model control configurations. The isolated apply added 90 mappings, retained 120, matched 31 preservation snapshots covering 9,191 rows and confirmed idempotence.

The native suite passed 88/88. Targeted lint and the standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. All eight chapter Chromium cases passed, including all four lessons at 375 and 1280 px, View as student, paper filtering, guest answer persistence, strict versus inclusive threshold controls and four single-page A4 sheets. The six SVGs loaded and all twelve additional lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three paper-mode regressions passed for Chapters 11, 12 and 14.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --growth-decay`. The guarded local apply flag is `--igcse-number-exponential-growth-decay`.
