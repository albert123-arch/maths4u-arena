# Stage 12D · Pure 3 Chapter 8 · Further calculus

Chapter 8 extends `9709-p3-differentiation` and `9709-p3-integration` to version 1.2.0 on their existing lesson routes. The 84 source records match the corresponding master records in `9709_P3_06-11_Codex.zip`, SHA-256 `2341752cde93df4d7b660af4423a98d0c8b081f2cba0dd60ac2f37a277a963f8`. [Cambridge 9709 syllabus, sections 3.4–3.5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=28)

| Source block | Arena destination | Study material |
| --- | --- | --- |
| 8.1 | Differentiation · chain rule | The inverse tangent derivative, using the source’s chain-rule reference |
| 8.2 | Integration · trigonometric and logarithmic derivatives | Split a numerator into logarithmic and inverse tangent contributions |
| 8.3 | Integration · substitution | Work with decreasing substitutions and signed limits |
| 8.4 | Integration · partial fractions | Use repeated and quadratic factors while retaining the original domain |
| 8.5 | Integration · parts | Compare the boundary product and the next integral |
| 8.6 | Integration · standard integrals | Supplementary geometry linking signed integrals, areas and disk volumes |

| Destination | Kept | New multiple choice | New short answer | New written |
| --- | ---: | ---: | ---: | ---: |
| Differentiation | 90 | 2 | 3 | 3 |
| Integration | 90 | 10 | 8 | 9 |
| Total | 180 | 12 | 11 | 12 |

The source labels 8.1 with its Integration chapter lookup route and lists the Differentiation chain-rule lesson as an additional reference. The local mapping selects that Differentiation lesson for the 3.4 material. The geometry section is marked Further applications. Fixed tests, diagnostics and the unselected records remain in the source.

Rebuild with `python scripts/content/prepare-p3-further-calculus-stage12d.py <owner ZIP>`. The isolated dry run uses `scripts/content/install-m1-forces-stage12b.mts --p3-further-calculus`. The matched apply added eight Differentiation tasks and 27 Integration tasks. It retained 180 tasks and matched 9,947 rows across 31 preservation checks. Repeat planning reported `ALREADY_APPLIED` for both editions.

All supplied mathematical, structural, equivalence, KaTeX and offline Chromium checks passed. Arena passed 20 distinct focused cases including both 1.1.0 regressions, both cumulative study overlays, historical task versions and the Classroom Mode slide selection.

The standalone Webpack build succeeded. Six lesson cases passed at both target widths and six individual A4 sheets printed. The first Classroom Mode run found that the existing Integration explorer occupied the only explorer slide. A second slide now presents the supplement alongside the existing model. The targeted Classroom Mode and View as student rerun passed.
