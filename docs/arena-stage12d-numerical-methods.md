# Stage 12D · Pure 3 Chapter 6 · Numerical solution of equations

`9709-p3-numerical-methods@1.1.0` adds five sections and 35 tasks. The owner archive is `9709_P3_06-11_Codex.zip` with SHA-256 `2341752cde93df4d7b660af4423a98d0c8b081f2cba0dd60ac2f37a277a963f8`. The 120 Chapter 6 records match their entries in the 872-record master bank. All five source lesson IDs map to current Arena lessons. [Cambridge 9709 syllabus, section 3.6](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=29)

| Existing lesson suffix | Exploration |
| --- | --- |
| `bracketing` | Find a sign-change bracket with consecutive integers |
| `sign_limits` | Compare a crossing, a touching root and a pole |
| `accuracy` | Test both half-unit boundaries around a reported root |
| `iteration` | Trace the stored successive iterates against the diagonal |
| `convergence` | Compare approach to a fixed point, a two-cycle and divergence |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 15 | 15 |
| Short answer | 40 | 8 | 48 |
| Written | 15 | 12 | 27 |

The adapter retains the original authored mark codes and totals. Iteration results are checked in their displayed order, and the written solutions continue to show full-precision reasoning and the requested final accuracy. The two fixed tests, diagnostics and unselected tasks remain in the supplied chapter files.

Rebuild with `python scripts/content/prepare-p3-numerical-methods-stage12d.py <owner ZIP>`. The guarded importer uses `scripts/content/install-m1-forces-stage12b.mts --p3-numerical-methods`. The matched apply added 35 tasks and preserved 55. All 31 preservation checks matched across 9,054 rows. Repeat planning reported `ALREADY_APPLIED`.

The supplied mathematical, structural, equivalence, KaTeX and offline Chromium checks passed. The structural check read PDF sizes directly from the ZIP metadata. Arena passed 16 focused cases for Numerical methods and the Integration regression.

The standalone build and all seven live Chromium cases passed. Verification covered both target viewport widths, the five one-page A4 revision sheets, Classroom Mode and the View as student paper-practice reveal.
