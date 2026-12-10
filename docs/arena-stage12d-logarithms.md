# Stage 12D · Pure 3 Chapter 2 · Logarithmic and exponential functions

`9709-p3-logarithms@1.1.0` extends the five existing lessons with examples, interactive graphs, diagrams and independently scored checks. The owner source is `9709_P3_Chapter02_Logarithmic_and_Exponential_Functions.zip` with SHA-256 `da6df294482cc6b3582d431e6a03bc532c7afad40fcbceed04904ed454ff7ad2`.

| Existing lesson suffix | New exploration |
| --- | --- |
| `definitions_laws` | Read an exponent and its argument from a base-2 graph |
| `logarithmic_equations` | Compare candidate roots with the original log domain |
| `exponential_equations` | Read the sign reversal and constant boundary case |
| `natural_logs` | Reflect the natural exponential and inspect the zero-rate case |
| `linearisation` | Vary the log-log slope and recover the original coefficient |

The five sections follow the Cambridge syllabus. The projection keeps the written question context, authored criteria and original part marks. Selected short answers use the existing exact parser for numerical values and sets. The first existing linearisation question already uses the requested two fields for A and n. The source retains extended models, fixed assessments, diagnostics and additional question records. [Cambridge 9709 syllabus, section 3.2](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=27)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 15 | 15 | 30 |

The source bank has 160 records. Item 062 duplicates preserved Arena item `M4U-9709-P3-LOG-EXP-01-1` and was excluded. The selected source tasks have distinct normalized prompts.

Rebuild with `python scripts/content/prepare-p3-logarithms-stage12d.py <owner ZIP>`. The isolated importer is `scripts/content/install-m1-forces-stage12b.mts --p3-logarithms`. A matched dry run allowed `--apply` to add 35 tasks, keep 55 and leave 8,780 rows across 31 preservation checks intact. Repeat planning reported `ALREADY_APPLIED`.

The supplied bank, mathematical model and offline browser checks passed. Arena passed 19 distinct focused cases across both Pure 3 editions, including exact grading, KaTeX and immutable history.

The standalone Webpack build passed. Five Chromium cases covered the lesson diagrams and interactive controls at 375 and 1280 px. All five revision sheets printed as single A4 pages. The Classroom and View as student check passed after matching its assertion to the actual wording of the revealed solution.
