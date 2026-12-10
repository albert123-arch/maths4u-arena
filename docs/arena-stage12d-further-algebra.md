# Stage 12D · Pure 3 Chapter 7 · Further algebra

`9709-p3-algebra-extensions@1.1.0` adds the seven source teaching sections to the two existing lessons. The owner source is `9709_P3_06-11_Codex.zip` with SHA-256 `2341752cde93df4d7b660af4423a98d0c8b081f2cba0dd60ac2f37a277a963f8`. Its 156 Chapter 7 rows match the corresponding entries in the shared master bank. [Cambridge 9709 syllabus, section 3.1](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=26)

| Existing lesson | Source sections | Interactive controls |
| --- | --- | --- |
| Partial fractions | 7.1–7.4 | The two terms over a repeated factor |
| Fractional binomial expansion | 7.5–7.7 | Normalising, collecting a missing coefficient and finding a common interval |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 14 | 14 |
| Short answer | 16 | 9 | 25 |
| Written | 6 | 12 | 18 |

Decomposition checks ask for coefficients against each named term. Expansion checks accept equivalent expanded polynomials and require the complete open validity interval. The two fixed tests, diagnostic and extension records remain in the source.

Rebuild with `python scripts/content/prepare-p3-further-algebra-stage12d.py <owner ZIP>`. The guarded local dry run uses `scripts/content/install-m1-forces-stage12b.mts --p3-algebra-extensions`. The matched apply preserved 22 tasks and 8,601 rows across 31 preservation checks. Repeat planning reported `ALREADY_APPLIED`.

The supplied structural, equivalence, Chromium, KaTeX and 104 algebra fixture checks passed. Arena passed 13 focused tests across Further algebra and Numerical methods.

The standalone build and four live Chromium cases passed. Coverage included all seven sections and four controls at 375 and 1280 px, both individual A4 sheets, Classroom Mode and the View as student reveal.
