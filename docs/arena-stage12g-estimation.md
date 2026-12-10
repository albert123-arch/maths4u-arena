# Stage 12G · IGCSE 0580 Chapter 9 · Estimation

`0580-number-estimation@1.1.0` uses `0580_Chapter09_Estimation.zip`, SHA-256 `954e1eb790ed451998af56bd92b04e5877c0eeb6a43a8924b6f91fcc0d034782`. Rounding to a specified precision, estimation and reasonable accuracy apply to Core and Extended. [Cambridge syllabus, C1.9 and E1.9](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=33)

| Source coverage | Existing lesson ID |
| --- | --- |
| Nearest multiples and decimal places | `igcse-0580-estimation-rounding-places` |
| Significant figures, carrying and double rounding | `igcse-0580-estimation-significant-figures` |
| Estimate calculations and compare with exact results | `igcse-0580-estimation-estimate-calculations` |
| Groups, remainders and appropriate accuracy | `igcse-0580-estimation-appropriate-accuracy` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 24 | 24 |
| Short answer and variants | 40 | 42 | 82 |
| Written and manually reviewed | 80 | 24 | 104 |
| Total mapped tasks | 120 | 90 | 210 |

The four lessons include 16 worked examples, seven SVGs and nine interactive models. The bank checks exact rational values, trailing zeros in requested decimal places and the significant figures in ordinary or scientific notation. Estimates with a prescribed procedure check the rounded inputs. Tasks asking for a reasonable estimate or justification use written review. The nine models cover signed halfway ties, carry, double rounding, cancellation, groups and remainder, choice of method and magnitude checks.

The diagnostic contains ten items. Test A is shared non-calculator practice for Papers 1 and 2. Test B is shared calculator practice for Papers 3 and 4. Each test has ten items for 30 marks, a 40-minute allowance and gated solutions. The calculator-only written task and its mixed-practice entry follow the source Papers 3 and 4 restriction.

Source QA covered 96 independently checked records, 178 mathematical checks, 115 marking criteria and offline Chromium at 360, 390 and 1440 px. Arena model parity checks matched 20,004 decimal-place and 20,004 significant-figure configurations, 1,500 grouping cases and 300 estimates. The focused native suite passed 4/4, the combined 0580, package and precision suite passed 56/56 and targeted lint passed.

The isolated import created 90 mappings and retained 120. Its 31 preservation checks covered 9,233 rows. Read-back across the nine completed 0580 packages confirmed 1,936 distinct mapped tasks across the packages.

The standalone Webpack build and local health check passed. Nine Arena Chromium cases covered the four lessons at 375 and 1280 px, one-page A4 revision, Classroom Mode, View as student, calculator settings and gated solutions. The shared search, Focus, Fullscreen and guest answer persistence check passed for chapters 8 and 9. Both Standard Form paper-filter regressions passed against the final build.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --estimation`. The guarded apply flag is `--igcse-number-estimation`.
