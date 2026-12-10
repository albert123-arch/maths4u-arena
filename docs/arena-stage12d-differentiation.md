# Stage 12D · Pure 3 Chapter 4 · Differentiation

`9709-p3-differentiation@1.1.0` adds five teaching sections and 35 tasks to the existing chapter. The pinned owner archive is `9709_P3_Chapter04_Differentiation.zip` with SHA-256 `64a022e9fffd975ea8d4e26ae48030da52a29ab969a064171ca1c4779901e00b`. [Cambridge 9709 syllabus, section 3.4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=28)

| Existing lesson suffix | Exploration |
| --- | --- |
| `chain` | Change the inner derivative and observe the tangent |
| `product_quotient` | Isolate both product-rule terms at a point |
| `implicit` | Trace the tangent along one branch including a vertical tangent |
| `parametric` | Compare coordinate derivatives and identify a vertical tangent |
| `applications` | Compare a tangent and normal, including the stationary case |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 15 | 15 | 30 |

The projection preserves mathematical domain statements, original part marks and authored criteria. The selected quick checks accept equivalent exact fractions, rational derivatives and line equations through Arena’s existing grading. Fixed tests, diagnostics and the additional source questions remain in the owner ZIP.

Rebuild with `python scripts/content/prepare-p3-differentiation-stage12d.py <owner ZIP>`. The importer is `scripts/content/install-m1-forces-stage12b.mts --p3-differentiation`. The matched dry run and apply added 35 and preserved 55 tasks. All 31 preservation checks matched across 8,824 rows. Repeat planning reported `ALREADY_APPLIED`.

The supplied bank, model and offline Chromium checks passed. The offline smoke test ran with the installed Chromium-based Edge executable in place of its Linux default. Arena passed 16 focused tests covering the differentiation and trigonometry editions.

The standalone build and seven live Chromium cases passed. Each lesson was checked at 375 and 1280 px and printed as an individual A4 revision sheet. The Classroom Mode and View as student check verified the paper-practice reveal.
