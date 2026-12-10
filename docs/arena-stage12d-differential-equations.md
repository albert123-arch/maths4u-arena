# Stage 12D · Pure 3 Chapter 10 · Differential equations

`9709-p3-differential-equations@1.1.0` maps the seven source teaching sections to five existing lessons. The 160 records match Chapter 10 in the shared master bank. The owner archive is `9709_P3_06-11_Codex.zip` with SHA-256 `2341752cde93df4d7b660af4423a98d0c8b081f2cba0dd60ac2f37a277a963f8`. [Cambridge 9709 syllabus, section 3.8](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=30)

| Existing lesson suffix | Source material |
| --- | --- |
| `forming` | Translate rates and units into a differential equation |
| `general` | Include equilibrium members in a general solution |
| `separation` | Select integration methods and model two depleting stocks |
| `particular` | Use initial data to choose a branch and the connected interval |
| `interpretation` | Interpret asymptotic targets and drainage up to the physical endpoint |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 14 | 14 |
| Short answer | 40 | 7 | 47 |
| Written | 15 | 14 | 29 |

The four models cover equilibria, target times, two-stock behaviour and drainage. The exact checks retain complete constant solution sets and compare both the formula and interval of a particular solution. The existing 1.0.2 corrections remain in the current edition and the 1.0.1 and 1.0.2 versions remain addressable. Fixed tests, diagnostics and other unselected material remain in the source.

Rebuild with `python scripts/content/prepare-p3-differential-equations-stage12d.py <owner ZIP>`. The isolated dry run uses `scripts/content/install-m1-forces-stage12b.mts --p3-differential-equations`. The matched apply retained 55 existing tasks and 8,862 rows across 31 preservation checks. Repeat planning returned `ALREADY_APPLIED`.

The source checks passed, including independent numerical checks for 101 distinct records, structural and equivalence validation, KaTeX and offline Chromium. Arena passed 16 focused tests across Differential equations and Vectors.

The standalone build and seven Chromium cases passed. The checks covered all seven sections at 375 and 1280 px, five individual A4 sheets, Classroom Mode and the View as student reveal.
