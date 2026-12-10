# Stage 12D · Pure 3 Chapter 9 · Vectors

`9709-p3-vectors@1.1.0` adds seven source sections to the five existing Arena lessons. The 160 vector records in `9709_P3_06-11_Codex.zip` match their source IDs and content in the master bank. Archive SHA-256 is `2341752cde93df4d7b660af4423a98d0c8b081f2cba0dd60ac2f37a277a963f8`. [Cambridge 9709 syllabus, section 3.7](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=29)

| Existing lesson | Source sections |
| --- | --- |
| Components, displacements and unit vectors | 9.1 and 9.2 · displacements and midpoint arguments |
| Vector equations of straight lines | 9.3 · equivalent line equations |
| Scalar products, angles and perpendicularity | 9.4 · angles between oriented vectors and lines |
| Parallel, intersecting and skew lines | 9.5 · coincident, intersecting and skew cases |
| Foot of a perpendicular and point-to-line distance | 9.6 and 9.7 · projection and solid geometry |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 14 | 14 |
| Short answer | 40 | 7 | 47 |
| Written | 15 | 14 | 29 |

The four interactive sections distinguish vector and line angles, projected crossings, perpendicular distance and the angles of space diagonals. The exact checks retain coordinate order and accept mathematically equivalent fractions and surds. The fixed tests, diagnostics and remaining questions stay in the supplied source.

Rebuild with `python scripts/content/prepare-p3-vectors-stage12d.py <owner ZIP>`. The guarded importer is `scripts/content/install-m1-forces-stage12b.mts --p3-vectors`. The matched apply added 35 tasks and kept 55, with 9,000 rows across 31 preservation checks. Repeat planning reported `ALREADY_APPLIED`.

The supplied structural tests, vector checks, equivalence tests, KaTeX and offline Chromium passed. Arena passed 12 focused tests for Vectors and the Further calculus regression.

The standalone build and seven live Chromium cases passed, covering all seven sections at both viewport widths, five one-page A4 sheets, Classroom Mode and the View as student reveal.
