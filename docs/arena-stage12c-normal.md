# Stage 12C · Statistics 1 Chapter 8 · Normal distribution

`9709-s1-normal@1.1.0` extends the existing five lessons. The source is the owner’s `9709_S1_Chapter_08_Normal_Distribution_Arena_Upgrade.zip`. The edition uses the pinned canonical bank, five worked examples, original teaching SVGs and 23 solution diagram placements redrawn from the source parameters for Arena’s safe SVG renderer.

| Existing lesson suffix | Added visual and worked method |
| --- | --- |
| `normal_areas` | Move a cutoff and read the shaded area after standardising |
| `inverse_normal` | Find a quantile and transform it back to measured units |
| `normal_models` | Estimate a count from a one-measurement probability |
| `binomial_approximation` | Apply the strict approximation conditions and continuity correction |
| `mixed_inverse` | Use the individual normal probability in a separate count model |

The import uses the source precision instructions. Written solutions retain the explicit MF19 alternatives for the selected items. The binomial approximation uses a continuity correction after checking both expected counts against the strict syllabus threshold. [Cambridge 9709 syllabus, section 5.5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=36)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 200 | 15 | 215 |

The two chapter assessments and two broader Paper 5 mocks remain in the source assessment set. Use `scripts/content/prepare-s1-normal-stage12c.py` with the pinned ZIP. Use `scripts/content/install-m1-forces-stage12b.mts --normal` for the isolated dry run and guard-matched `--apply`.

The isolated import added 35 tasks and kept 240. All 31 audit entries matched across 10,335 checked rows, and repeat planning returned `ALREADY_APPLIED`. SHA-256 and size matched for 153 source entries. Source schema, arithmetic, 24 offline browser cases and 44 offline numerical checks passed. The legacy mathematical verifier passed 355 independent assertions and the Arena Statistics 1 suite passed 113 tests. TypeScript passed.

Seven Arena Chromium cases passed, covering both viewport widths, classroom access, the protected solution diagram in View as student and all five A4 layouts. The course read-back confirmed eight published 1.1.0 editions and 2,191 question mappings, including the 1,920 preserved prior mappings and 271 additions.
