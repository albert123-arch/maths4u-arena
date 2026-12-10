# Stage 12G · IGCSE 0580 Chapter 2 · Sets and Venn diagrams

The source for `0580-number-sets@1.1.0` is `0580_Chapter02_Sets_and_Venn_Diagrams.zip`, SHA-256 `c36471505e6a1109d8c787389a038422999c20b36f0687e4901ceaade4747493`. Core covers the listed Core notation and two-set diagrams. Membership notation, subsets, the empty-set symbol and three-set models are labelled Extended. [Cambridge 0580 syllabus, C1.2 and E1.2](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=32)

| Source objective | Existing lesson ID |
| --- | --- |
| Read and write sets | `igcse-0580-sets-notation` |
| Union, intersection and complement | `igcse-0580-sets-two-regions` |
| Complete diagrams and count two-set regions | `igcse-0580-sets-two-counts` |
| Shade, populate and count three-set regions | `igcse-0580-sets-three-regions` |

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 4 | 24 | 28 |
| Short answer and variants | 36 | 35 | 71 |
| Written and manually reviewed | 80 | 30 | 110 |
| Total mapped tasks | 120 | 89 | 209 |

Practice item 040 was held as a variant of `M4U-0580-SETS-notation-P4-0`. The ten diagnostic questions and both separate 30-mark tests are paper activities. Test A uses shared Core material, and Test B focuses on Extended material. The test interface reveals answers and Maths4U marking guidance after learners finish on paper. Mixed Core and Extended practice contain 15 and 9 items. The tier designations use the existing lesson section and question titles. Written assessment keeps the existing paper self-review flow.

The lesson edition adds sixteen worked examples and six interactive models, with two models reused for three-set scenarios. An exact field accepts unordered sets, distinguishes the empty set from a zero count, and rejects repeated elements and incomplete region answers. Practice versions use 26 protected statement and 26 protected solution SVG placements. Method marks and follow-through remain teacher review criteria. The paper activities show the source statements and text solutions, including the complete region values.

The supplied QA independently checked 110 records, 118 rubric entries, 132,961 count configurations and 16 shading truth tables. Its offline browser suite passed on 360, 390 and 1440 px. The ten remaining source responses were reviewed against their written reasoning. The focused native suite passed 8/8 and targeted lint passed. The matched loopback fixture apply preserved 120 records, created 89 and checked 9,203 rows across 31 preservation digests.

The standalone build passed and loopback health returned HTTP 200. Seven Chromium cases passed across 375 and 1280 px, covering all four lessons, six models, both paper tests, the protected solution diagram in View as student, Classroom Mode and four one-page A4 revision sheets.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --sets`. The guarded apply flag is `--igcse-number-sets` in `scripts/content/install-m1-forces-stage12b.mts`.
