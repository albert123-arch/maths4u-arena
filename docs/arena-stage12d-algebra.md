# Stage 12D · Pure 3 Chapter 1 · Algebra

`9709-p3-algebra@1.1.0` extends the five existing Algebra lessons. The pinned input is `9709_P3_Chapter01_Algebra.zip` in the owner’s Pure 3 directory. The projector adds 35 of the 150 source records after comparing normalized prompts, routes, skills and supported answer formats. Diagnostic, extension and fixed-assessment items remain in the source set.

| Existing lesson suffix | New example and explorer |
| --- | --- |
| `modulus_graphs` | Reflect the negative part of a linear graph |
| `modulus_equations` | Count intersections and verify branch solutions |
| `modulus_inequalities` | Identify endpoints and distinguish strict bounds |
| `polynomial_division` | Track the quotient and a separate remainder |
| `factor_remainder` | Evaluate the polynomial at the zero of a non-monic divisor |

KaTeX and the existing exact parser handle the set, number and polynomial inputs. Written questions retain the original authored method and accuracy criteria. The supplement keeps the separation between linear modulus graphs, polynomial division and factor/remainder theorems in Chapter 1 and the later partial-fraction and binomial chapters. [Cambridge 9709 syllabus, section 3.1](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=26)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 15 | 15 | 30 |

`scripts/content/prepare-p3-algebra-stage12d.py` reads the pinned ZIP. `scripts/content/install-m1-forces-stage12b.mts --p3-algebra` runs the isolated dry run and supports guard-matched `--apply`. The isolated import added 35 tasks and kept all 55 existing tasks. All 31 preservation entries matched across 8,794 rows, and repeat planning returned `ALREADY_APPLIED`.

The supplied bank, mathematical model and offline browser checks passed. Arena’s focused suite passed 11 tests for exact expressions, sets, source mapping, explorer boundary cases and immutable chapter history.

The development preview restarted on its memory limit during the first browser run. The isolated standalone Webpack build then completed and passed all seven Chromium cases, including both viewport widths, Classroom Mode, View as student and five individual A4 print pages.
