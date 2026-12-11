# Stage 12G · IGCSE 0580 Chapter 16 · Money

`0580-number-money@1.1.0` uses Chapter 16 in `0580_Chapters16-18_Codex.zip`, SHA-256 `64527b9e4eac19405e5fab2c4a5f7ee7bf82ed0bbb4a9088502b497e1360fc1e`. The Core and Extended objectives cover money calculations and currency conversion. Exchange exercises use the rates supplied in each question. [Cambridge syllabus, C1.16](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=16), [Cambridge syllabus, E1.16](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=36)

| Source coverage added | Existing lesson ID |
| --- | --- |
| Totals and change, bills, wages, budgets, instalments and profit amounts | `igcse-0580-money-totals-and-change` |
| Currency conversion, fees, return exchanges and comparing offers | `igcse-0580-money-exchange-rates` |

The existing simple-interest and compound-interest lessons retain their routes, study material, revision sheets and task banks. The four supplied sections sit within the two existing money and exchange lessons. Each of those two practice pools supports up to 43 quick checks to fit the earlier and newly imported material under the same IDs.

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer | 40 | 41 | 81 |
| Written and manually reviewed | 80 | 24 | 104 |
| Mapped tasks | 120 | 89 | 209 |

The edition adds 16 worked examples, six source SVGs, six interactive models and two updated A4 revision sheets. Monetary checks enforce the requested two decimal places. The four written multipart questions retain their individual part marks and the specified follow-through condition. Source item 070, a whole-pack exercise with the same required calculation and cost as 068, was held.

The diagnostic has ten questions. Each chapter test retains ten questions, 30 marks, 40 minutes and worked solutions that unlock after completion. The non-calculator Test A appears on Papers 1 and 2. Calculator Test B and written items 099 and 100 appear on Papers 3 and 4.

Source QA covered 120 records, 101 exact checks, 101 independent numerical checks, 139 marking criteria and eight multipart components. The source Chromium checks ran at 360, 390 and 1440 px. Arena model predictions matched the source in all 1,308,562 control configurations. The isolated apply added 89 mappings, retained 120, passed 31 preservation checks over 9,191 rows and confirmed idempotence.

The native suite passed 84/84, and targeted lint and the standalone Webpack and TypeScript build passed. Local `/api/health` returned HTTP 200. Seven chapter Chromium cases passed, including the lessons at 375 and 1280 px, keyboard controls, two single-page A4 sheets, guest answer persistence, Paper selection, View as student and both legacy interest routes. All six additional lesson views at 360, 390 and 1440 px rendered without horizontal overflow or KaTeX errors. Three paper-mode regressions passed for Chapters 11, 12 and 15.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --money`. The guarded local apply flag is `--igcse-number-money`.
