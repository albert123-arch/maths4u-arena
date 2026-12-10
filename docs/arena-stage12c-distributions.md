# Stage 12C · Statistics 1 Chapter 6 · Probability distributions

`9709-s1-distributions@1.1.0` extends the existing five discrete distributions lessons. The input is Chapter 6 of `9709_S1_Chapters_06-07_Distributions_Arena_Upgrade.zip`. The preparation script confirms the pinned archive hash and equality of the Chapter 6 subset with its partition of the canonical bank. Chapter 7 enters the next edition through its separate commit.

| Existing lesson suffix | New example and model |
| --- | --- |
| `tables_parameters` | Complete probability mass and find both moments |
| `finite_experiments` | Group outcomes by equally likely physical spinner sectors |
| `without_replacement` | Determine support and count equally likely subsets |
| `conditional_processes` | Combine terminal branches after a conditional reroll |
| `inverse_applications` | Compare expected gain and variance after a fixed fee |

The distributions use semantic tables and the lesson and question mathematics use KaTeX. The source figures and cases illustrate the syllabus objective of constructing a discrete distribution and finding its expectation and variance. [Cambridge 9709 syllabus, section 5.4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=35)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 200 | 15 | 215 |

Distribution table construction and model explanation in written tasks use the supplied marking guidance. Fixed test forms remain separate source assessment material. Use `scripts/content/prepare-s1-distributions-stage12c.py` with the pinned archive and `scripts/content/install-m1-forces-stage12b.mts --distributions` for the dry run and guarded `--apply` to the isolated QA database.

The isolated import added 35 tasks and preserved all 240 prior tasks. All 31 audit entries matched across 10,447 checked rows. The shared source schema, mathematical and browser checks passed, along with 749 legacy assertions and 99 Arena tests.

TypeScript and the seven Arena browser cases passed. Targeted reruns waited for the interactive state to update on the Webpack preview. The browser verified both viewport widths, the semantic distribution table in the worked solution, Classroom Mode, View as student and the five A4 print layouts.
