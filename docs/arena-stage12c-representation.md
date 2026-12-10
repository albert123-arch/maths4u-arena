# Stage 12C · Statistics 1 Chapter 1 · Representation of data

The Chapter 1 edition `9709-s1-representation@1.1.0` uses `statistics1/9709_S1_Chapters_01-03_Arena_Upgrade.zip` from the owner’s source tree. The preparation script pins the inventory’s archive SHA-256 and reads the Chapter 1 subset once. The two other chapters in that archive keep their installed editions.

The lesson mapping follows Cambridge syllabus section 5.1. The teaching comparison used the existing Arena lesson standard and the reference treatment of display choice, axes, scales and interpreting diagrams. [Cambridge 9709 syllabus](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=34) · [Save My Exams data presentation notes](https://www.savemyexams.com/as/maths/cie/20/probability-and-statistics-1/revision-notes/data-presentation-and-interpretation/representation-of-data-/data-presentation/)

| Owner lesson | Existing Arena lesson suffix | Added focus |
| --- | --- | --- |
| 1.1 | `stem_reading` | Split stems, decimal keys and repeated leaves |
| 1.2 | `stem_comparison` | Opposite leaf order, comparison by proportions and lost pairing |
| 1.3 | `histograms` | Unequal widths, area scale and incomplete classes |
| 1.4 | `cumulative` | Upper boundaries, direct smooth-curve readings and linear interpolation |
| 1.5 | `boxplots` | Common scales, five-number summaries and choosing a display |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 9 | 49 |
| Written | 200 | 13 | 213 |

The selection retains original source IDs and prioritises distinct teaching uses, including graphical construction, unequal-width and physical scales, inverse reading and common-scale comparison. Exact duplicate prompts are checked against the prior bank. The remaining 71 candidates include variants, prerequisite diagnostics and overlapping models. The two independent test forms remain in the source archive, retaining their distinct question and marking sets.

Each lesson adds the owner’s example or a focused adaptation, a Your Turn check, a figure and a keyboard-accessible builder. Learners can enter equivalent fractions or decimal coordinates, verify axes and inspect the diagram on any of the shared zoom levels. Written questions retain Maths4U marking guidance and separate statement and worked-solution images. Graph readings retain manual intervals and graph construction retains human marking. The A4 sheets use the shared Arena revision route.

The local dry run uses `scripts/content/install-m1-forces-stage12b.mts --representation`. The apply guard requires that exact dry run on the loopback QA database. The before-and-after audit checks prior question content and marking, package versions, lesson and archive records, assignments, work and student progress. Repeat planning checks that the same edition applies once.

## Verification

- The isolated import created 32 records and retained 240 existing tasks. All 31 audit entries matched across 10,449 checked rows. Repeat planning returned `ALREADY_APPLIED`.
- The supplied schema and mathematical QA passed with 415 unique source items and no mathematical failures. The offline HTML lab passed 20 mode and viewport checks. Arena’s focused Statistics 1 suite passed 64 tests, including the edition preservation and answer checks.
- The Webpack standalone build and `/api/health` passed. Chromium passed eight Arena tests covering all five lessons at 375 and 1280 px, diagram zoom, construction feedback, exact and rounded grading, Classroom Mode, View as student and one-page A4 print output.
