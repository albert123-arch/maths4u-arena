# Stage 12C · Statistics 1 Chapter 3 · Measures of variation

The Chapter 3 edition extends `9709-s1-variation@1.0.2` to 1.1.0. It uses the Chapter 3 partition of the owner's `9709_S1_Chapters_01-03_Arena_Upgrade.zip`. Generate the immutable edition with `scripts/content/prepare-s1-variation-stage12c.py` and the pinned ZIP. The projection retains the existing course, chapter, lesson, assessments and task identities and adds the selected source IDs.

| Existing lesson suffix | Added worked example and exploration |
| --- | --- |
| `raw_moments` | Calculate variance from individual deviations and vary an observation |
| `coded_totals` | Decode variance with positive, negative and zero scale factors |
| `reconstruction` | Recover a sum of squares from the count, mean and spread |
| `changes_combining` | Compare pooled spread as the difference between means changes |
| `frequency_synthesis` | Estimate spread from grouped midpoints and vary a class frequency |

The worked methods distinguish variance from standard deviation, keep intermediate values exact and show why grouped midpoint calculations estimate the original values. [Cambridge 9709 syllabus, section 5.1](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=34) · [Save My Exams coding data](https://www.savemyexams.com/as/maths/cie/20/probability-and-statistics-1/revision-notes/data-presentation-and-interpretation/statistical-measures/coding-data/)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 200 | 14 | 214 |

The 105 remaining candidates span diagnostics, overlapping models and extension variants. The two test forms retain their separate source questions and marking guides. The grouped spread question retains its permanent histogram stimulus.

The isolated QA dry run uses `scripts/content/install-m1-forces-stage12b.mts --variation`. The same invocation with `--apply` checks the recorded plan and compares preservation snapshots before and after the import.

The isolated import created 34 tasks and preserved the prior 240. All 31 audit entries matched across 10,339 checked rows. Repeat planning returned `ALREADY_APPLIED`. The source arithmetic check, 226 legacy mathematical assertions and 78 Arena tests passed.

The Webpack build and health endpoint passed. Chromium verified five lesson pages and explorers at 375 and 1280 px, Classroom Mode, View as student and the five A4 layouts. It also passed all seven Chapter 2 browser checks after reuse of its explorer renderer.
