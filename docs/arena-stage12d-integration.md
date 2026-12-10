# Stage 12D · Pure 3 Chapter 5 · Integration

`9709-p3-integration@1.1.0` adds five teaching sections and 35 tasks to the existing chapter. [Cambridge 9709 syllabus, section 3.5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=28)

| Source | SHA-256 | Role |
| --- | --- | --- |
| `9709_P3_Chapter05_Integration.zip` | `7a9e9f7cf3d7888d0203b599316f40343df3ff750684db76bdc1ae1d415e7dea` | Canonical bank with 200 stable records, a five-lesson map, figures and mathematical QA |
| `Maths4U_9709_P3_Integration_Codex_Package.zip` | `2251de877596157662f25fbbbd39748076f90a5ff18137d5aeb92314586293bd` | Twelve-lesson review manuscript and 29 figures, including further techniques and mixed practice |

The common techniques in the two packages include standard, logarithmic, trigonometric and inverse tangent integrals, partial fractions, substitution and integration by parts. The structured bank supplies the five existing routes and uniquely identifies tasks. The review manuscript remains a supplementary source and contributes no separate task seeds. Fixed assessments, diagnostic records and extension exercises remain in the source set.

| Existing lesson suffix | Exploration |
| --- | --- |
| `standard` | Change the integration constant and observe the shared derivative |
| `trig_log` | Change the upper limit of an integral of a squared cosine |
| `partial_fractions` | Add the exact integrals of the decomposed terms |
| `substitution` | Follow transformed limits, including equal limits and decreasing substitutions |
| `parts` | Separate the boundary product and remaining integral |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 11 | 11 |
| Short answer | 40 | 6 | 46 |
| Written | 15 | 18 | 33 |

The exact fields accept equivalent logarithmic expressions. The one rounded exercise applies its declared three-significant-figure rule. Antiderivatives within the selected written problems retain the author's required constant, stated domain and grading criteria. The four existing quick checks reported under three source titles retain their two field labels while the unrelated completing-the-square instruction is suppressed for this chapter.

Rebuild with `python scripts/content/prepare-p3-integration-stage12d.py <owner ZIP>`. The isolated importer is `scripts/content/install-m1-forces-stage12b.mts --p3-integration`. Dry run and apply added 35 tasks and kept 55. All 31 preservation checks matched across 8,844 rows. Repeat planning reported `ALREADY_APPLIED`.

The supplied bank, theory, models and offline Chromium checks passed. Arena passed 16 focused cases for Integration and the Differentiation regression. The local offline smoke adaptation changes the package’s hard-coded Linux executable path to the installed Edge executable.

The standalone build and all eight Chromium cases passed across the main run and a focused rerun. Five lessons were checked at 375 and 1280 px and printed on individual A4 sheets. The existing questions showed exactly their two labelled fields. The Classroom Mode and View as student check passed after matching the assertion to the solution's actual wording.
