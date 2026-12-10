# Stage 12G · IGCSE 0580 Chapter 5 · Ordering

`0580-number-ordering@1.1.0` uses `0580_Chapter05_Ordering.zip`, SHA-256 `1ed4fc0c74cf77470b6e57bedf4736d693535771582a0c50f8e52fcba8f58039`. C1.5 and E1.5 share ordering and comparison symbols. Recurring notation belongs to E1.4, so the six new recurring comparison items are an optional paper supplement. [Cambridge 0580 syllabus, C1.5 and E1.5](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=33)

| Source material | Existing lesson |
| --- | --- |
| Signed numbers, symbols and boundaries | `igcse-0580-ordering-signed-values` |
| Place value and comparisons within one representation | `igcse-0580-ordering-same-form` |
| Mixed forms and the labelled Extended supplement | `igcse-0580-ordering-mixed-forms` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 18 | 23 | 41 |
| Short answers and variants | 12 | 28 | 40 |
| Written and manually reviewed | 60 | 21 | 81 |
| Total mapped tasks | 90 | 72 | 162 |

The adapter held 040 and 048 as model variants of 035 and 047. The six Extended items retain their source IDs and answer content in the supplement. The other 30 source records form the diagnostic and the two tests, each with ten questions and 30 marks. The Core mixed set has 17 items. The test answers use the gated study endpoint.

The edition adds thirteen worked examples, six SVGs and six models. The exact comparator uses integer cross-products for decimals, fractions, signed mixed numbers, percentages and recurring values. Ordered answer fields compare positions and retain ties at the required multiplicity. Single-symbol comparisons recognise Unicode, ASCII and common TeX aliases. The native precision path preserves each opted-in answer format, including comparison symbols and whole lists.

The supplied source checks passed, including 58 structured exact checks, 12 separately authored checks, 120 marking criteria, 8,100 cross-product cases and 2,080 interval cases. Its offline browser suite passed at 360, 390 and 1440 px. The focused native suite passed 12/12 across this and two relevant earlier chapters. Targeted lint passed. The matched test fixture apply added 72 mappings and retained 90, checking 9,083 rows across 31 preservation digests.

The final standalone Webpack build passed and local health returned HTTP 200. Chromium passed all six checks at 375 and 1280 px, including three one-page A4 revision sheets, Classroom, View as student and both chapter tests. The first preview exposed a scalar-format assumption affecting symbolic and list fields. The opt-in format check now bypasses generic scalar rounding, and the rebuilt routes passed.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --ordering`. The guarded apply flag is `--igcse-number-ordering`.
