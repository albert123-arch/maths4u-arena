# Authorized Arena chapter integration queue

The owner approved this order on 10 December 2026. Complete and commit each authorized chapter locally. The first pass ended after IGCSE 0580 Chapter 9. The owner authorized Chapters 10–21 individually on 11 December. Pause at a specific unresolved validation blocker and record the chapter, evidence and remaining work.

For each chapter, confirm the authoritative source and SHA-256, map the supplied lessons to the current Arena IDs, review provenance and deduplicate the bank. Dry-run the isolated import before applying it. Verify previous task and lesson IDs, immutable versions, assignments, archive records and student progress. Run the supplied mathematical checks and Arena tests, including KaTeX, supported inputs, diagrams, print output, lesson and question flows at 375 and 1280 px and worked-solution access in View as student. Update this queue and the progress log in the chapter’s local commit. Push, deployment and production operations require a separate owner instruction.

## 12C · 9709 Probability & Statistics 1

Source directory `D:\new_books\my books\AS&Alevel 9709\statistics1`. Use each shared archive’s canonical question data once. Keep its assessments and mixed-review records in their respective workflows.

| Ch. | Title | Source | Progress |
| ---: | --- | --- | --- |
| 1 | Representation of data | `9709_S1_Chapters_01-03_Arena_Upgrade.zip` | `16abc3b2` |
| 2 | Measures of central tendency | `9709_S1_Chapters_01-03_Arena_Upgrade.zip` | [Integrated locally · 1.1.0](arena-stage12c-central-tendency.md) |
| 3 | Measures of variation | `9709_S1_Chapters_01-03_Arena_Upgrade.zip` | [Integrated locally · 1.1.0](arena-stage12c-variation.md) |
| 4 | Probability | `9709_S1_Chapter_04_Probability_Arena_Upgrade.zip` | [Integrated locally · 1.1.0](arena-stage12c-probability.md) |
| 5 | Counting | `9709_S1_Chapter_05_Counting_Arena_Upgrade` | [Integrated locally · 1.1.0](arena-stage12c-counting.md) |
| 6 | Probability distributions | `9709_S1_Chapters_06-07_Distributions_Arena_Upgrade.zip` | [Integrated locally · 1.1.0](arena-stage12c-distributions.md) |
| 7 | Binomial and geometric distributions | `9709_S1_Chapters_06-07_Distributions_Arena_Upgrade.zip` | [Integrated locally · 1.1.0](arena-stage12c-binomial-geometric.md) |
| 8 | Normal distribution | `9709_S1_Chapter_08_Normal_Distribution_Arena_Upgrade.zip` | [Integrated locally · 1.1.0](arena-stage12c-normal.md) |

The isolated read-back confirmed all eight Statistics 1 editions at 1.1.0, with 2,191 mapped tasks.

## 12D · 9709 Pure Mathematics 3

Source directory `D:\new_books\my books\AS&Alevel 9709\Pure 3`. For Chapter 5, reconcile `9709_P3_Chapter05_Integration.zip` with `Maths4U_9709_P3_Integration_Codex_Package.zip` before choosing an authoritative bank. For chapters 6–11, reconcile the master bank with the chapter views and import each selected item once. Map Chapter 8’s calculus extensions to the relevant existing Differentiation and Integration lessons in a single commit for that source chapter.

| Ch. | Title | Source | Progress |
| ---: | --- | --- | --- |
| 1 | Algebra | `9709_P3_Chapter01_Algebra.zip` | [Integrated locally · 1.1.0](arena-stage12d-algebra.md) |
| 2 | Logarithmic and exponential functions | `9709_P3_Chapter02_Logarithmic_and_Exponential_Functions.zip` | [Integrated locally · 1.1.0](arena-stage12d-logarithms.md) |
| 3 | Trigonometry | `9709_P3_Chapter03_Trigonometry.zip` | [Integrated locally · 1.1.0](arena-stage12d-trigonometry.md) |
| 4 | Differentiation | `9709_P3_Chapter04_Differentiation.zip` | [Integrated locally · 1.1.0](arena-stage12d-differentiation.md) |
| 5 | Integration | `9709_P3_Chapter05_Integration.zip` | [Integrated locally · 1.1.0](arena-stage12d-integration.md) |
| 6 | Numerical solution of equations | `9709_P3_06-11_Codex.zip` | [Integrated locally · 1.1.0](arena-stage12d-numerical-methods.md) |
| 7 | Further algebra | `9709_P3_06-11_Codex.zip` | [Integrated locally · 1.1.0](arena-stage12d-further-algebra.md) |
| 8 | Further calculus | `9709_P3_06-11_Codex.zip` | [Integrated locally · 1.2.0](arena-stage12d-further-calculus.md) |
| 9 | Vectors | `9709_P3_06-11_Codex.zip` | [Integrated locally · 1.1.0](arena-stage12d-vectors.md) |
| 10 | Differential equations | `9709_P3_06-11_Codex.zip` | [Integrated locally · 1.1.0](arena-stage12d-differential-equations.md) |
| 11 | Complex numbers | `9709_P3_06-11_Codex.zip` | [Integrated locally · 1.1.0](arena-stage12d-complex-numbers.md) |

All eleven source chapters are verified. Ten published packages hold 902 mapped tasks in the isolated database, including 517 retained and 385 added. The focused Pure 3 suite passed 85 tests.

## 12G · IGCSE Mathematics 0580

Source directory `D:\new_books\my books\0580`. The supplied archives are listed in their chapter order. Verify the source’s Core and Extended designations against the applicable 0580 syllabus and keep the existing Arena destinations.

| Ch. | Source archive | Existing Arena package | Progress |
| ---: | --- | --- | --- |
| 1 | `0580_Chapter01_Types_of_Number.zip` | `0580-number-types` | [Complete locally](arena-stage12g-types-of-number.md) |
| 2 | `0580_Chapter02_Sets_and_Venn_Diagrams.zip` | `0580-number-sets` | [Complete locally](arena-stage12g-sets-and-venn.md) |
| 3 | `0580_Chapter03_Powers_and_Roots.zip` | `0580-number-powers` | [Complete locally](arena-stage12g-powers-and-roots.md) |
| 4 | `0580_Chapter04_Fractions_Decimals_and_Percentages.zip` | `0580-number-equivalent-forms` | [Complete locally](arena-stage12g-equivalent-forms.md) |
| 5 | `0580_Chapter05_Ordering.zip` | `0580-number-ordering` | [Complete locally](arena-stage12g-ordering.md) |
| 6 | `0580_Chapter06_The_Four_Operations.zip` | `0580-number-four-operations` | [Complete locally](arena-stage12g-four-operations.md) |
| 7 | `0580_Chapter07_Indices_I.zip` | `0580-number-indices` | [Complete locally](arena-stage12g-indices-i.md) |
| 8 | `0580_Chapter08_Standard_Form.zip` | `0580-number-standard-form` | [Complete locally](arena-stage12g-standard-form.md) |
| 9 | `0580_Chapter09_Estimation.zip` | `0580-number-estimation` | [Complete locally](arena-stage12g-estimation.md) |
| 10 | `0580_Chapters10-12_Codex.zip` | `0580-number-limits-of-accuracy` | [Complete locally](arena-stage12g-limits-of-accuracy.md) |
| 11 | `0580_Chapters10-12_Codex.zip` | `0580-number-ratio-proportion` | [Complete locally](arena-stage12g-ratio-and-proportion.md) |
| 12 | `0580_Chapters10-12_Codex.zip` | `0580-number-rates` | [Complete locally](arena-stage12g-rates.md) |
| 13 | `0580_Chapters13-15_Codex.zip` | `0580-number-percentages` | [Complete locally](arena-stage12g-percentages.md) |
| 14 | `0580_Chapters13-15_Codex.zip` | `0580-number-calculator` | [Complete locally](arena-stage12g-using-a-calculator.md) |
| 15 | `0580_Chapters13-15_Codex.zip` | `0580-number-time` | [Complete locally](arena-stage12g-time.md) |
| 16 | `0580_Chapters16-18_Codex.zip` | `0580-number-money` | [Complete locally](arena-stage12g-money.md) |
| 17 | `0580_Chapters16-18_Codex.zip` | `0580-number-exponential-growth-decay` | [Complete locally](arena-stage12g-exponential-growth-decay.md) |
| 18 | `0580_Chapters16-18_Codex.zip` | `0580-number-surds` | [Complete locally](arena-stage12g-surds.md) |
| 19 | `0580_Chapters19-21_Codex.zip` | `0580-algebra-introduction` | [Complete locally](arena-stage12g-introduction-to-algebra.md) |
| 20 | `0580_Chapters19-21_Codex.zip` | `0580-algebraic-manipulation` | [Complete locally](arena-stage12g-algebraic-manipulation.md) |
| 21 | `0580_Chapters19-21_Codex.zip` | `0580-algebraic-fractions` | [Complete locally](arena-stage12g-algebraic-fractions.md) |
| 22 | `0580_Chapters22-24_Codex.zip` | `0580-algebra-indices-ii` | [Complete locally](arena-stage12g-indices-ii.md) |
| 23 | `0580_Chapters22-24_Codex.zip` | `0580-algebra-equations` | [Complete locally](arena-stage12g-equations-and-formulae.md) |
| 24 | `0580_Chapters22-24_Codex.zip` | `0580-algebra-inequalities` | [Complete locally](arena-stage12g-inequalities.md) |
| 25 | `0580_Chapters25-27_Codex.zip` | `0580-sequences` | [Complete locally](arena-stage12g-sequences.md) |
| 26 | `0580_Chapters25-27_Codex.zip` | `0580-algebra-proportion@1.1.0` | [Complete locally](arena-stage12g-direct-and-inverse-proportion.md) |
| 27 | `0580_Chapters25-27_Codex.zip` | `0580-algebra-practical-graphs` | [Complete locally](arena-stage12g-practical-graphs.md) |
| 28 | `0580_Chapter28_Graphs_of_functions_Codex.zip` | `0580-algebra-graphs-functions` | [Complete locally](arena-stage12g-graphs-of-functions.md) |
| 29 | `0580_Chapter29_Sketching_curves_Codex.zip` | `0580-algebra-sketching-curves` | [Complete locally](arena-stage12g-sketching-curves.md) |
| 30 | `0580_Chapter30_Differentiation_Codex.zip` | `0580-differentiation` | [Complete locally](arena-stage12g-differentiation.md) |
| 31 | `0580_Chapter31_Functions_Codex.zip` | `0580-functions` | [Complete locally](arena-stage12g-functions.md) |
| 32 | `0580_Chapter32_Coordinate_geometry_Codex.zip` | `0580-coordinate-geometry` | [Complete locally](arena-stage12g-coordinate-geometry.md) |
| 33 | `0580_Chapter33_Geometry_Codex.zip` | `0580-geometry` | [Complete locally](arena-stage12g-geometry.md) |
| 34 | `0580_Chapter34_Mensuration_Codex.zip` | `0580-mensuration` | [Complete locally](arena-stage12g-mensuration.md) |
| 35 | `0580_Chapter35_Trigonometry_Codex.zip` | `0580-trigonometry` | [Complete locally](arena-stage12g-trigonometry.md) |
| 36 | `0580_Chapter36_Transformations_and_vectors_Codex.zip` | `0580-transformations-vectors` | [Complete locally](arena-stage12g-transformations-vectors.md) |
| 37 | `0580_Chapter37_Probability_Codex.zip` | `0580-probability` | [Complete locally](arena-stage12g-probability.md) |
| 38 | `0580_Chapter38_Statistics_Codex.zip` | `0580-statistics` | [Complete locally](arena-stage12g-statistics.md) |

The first nine chapters cover 38 lessons and 1,936 mapped tasks, including 1,144 retained and 792 added. The new tasks comprise 221 multiple-choice, 329 short-answer and 242 written items. The isolated read-back also confirmed 2,191 Statistics 1 and 902 Pure 3 mappings.

Chapter 10 adds 89 tasks and retains 120 across four lessons. The combined native suite for 0580, package installation and answer precision passed 60 tests.

Chapter 11 adds 84 tasks and retains 120 across four lessons. The combined native suite passed 64 tests.

Chapter 12 adds 86 tasks and retains 150 across five lessons. The combined native suite passed 68 tests.

Chapter 13 adds 87 tasks and retains 150 across five lessons. The combined native suite passed 72 tests.

Chapter 14 adds 88 tasks and retains 120 across four lessons. The combined native suite passed 76 tests.

Chapter 15 adds 90 tasks and retains 120 across four lessons. The combined native suite passed 80 tests.

Chapter 16 adds 89 tasks across two updated lessons and retains all 120 tasks across the four existing lessons. The combined native suite passed 84 tests.

Chapter 17 adds 90 tasks and retains 120 across four Extended lessons. The combined native suite passed 88 tests.

Chapter 18 adds 88 tasks and retains 150 across five Extended lessons. The native suite passed 133 tests, including shared exact-answer regressions.

Chapter 19 adds 90 tasks and retains 90 across three Core and Extended lessons. The native suite passed 137 tests, including shared exact-answer regressions.

Chapter 20 adds 90 tasks and retains 240 across eight Core and Extended lessons. The native suite passed 141 tests, including shared exact-answer regressions.

Chapter 21 adds 89 tasks and retains 120 across four Extended lessons. The native suite passed 145 tests, including shared exact-answer regressions.

Chapter 22 adds 88 tasks and retains 150 across five lessons. The native suite passed 149 tests, including shared exact-answer regressions.

Chapter 23 adds 88 tasks and retains 240 across eight lessons. The native suite passed 153 tests, including shared exact-answer regressions.

Chapter 24 adds 89 tasks and retains 180 across six lessons. The native suite passed 157 tests, including shared exact-answer regressions.

Chapter 25 adds 120 tasks and retains 180 across six lessons. The native suite passed 161 tests, including shared exact-answer regressions.

Chapter 26 adds 120 tasks and retains 180 across six Extended lessons. The native suite passed 165 tests, including exact proportion formulas and calculator filtering.

Chapter 27 adds 120 tasks and retains 150 across five Core and Extended lessons. The native suite passed 169 tests, including tangent tolerances, SVG integrity and gated chapter tests.

Chapter 28 adds 140 tasks and retains 210 across seven Core and Extended lessons. The native suite passed 173 tests, including graph scales, exact tables, distinct root sets and domain restrictions.

Chapter 29 adds 120 tasks and retains 180 across six Core and Extended lessons. The native suite passed 177 tests, including exact roots, ordered coordinates and all 60 interactive sketch cases.

Chapter 30 adds 120 tasks and retains 150 across five Extended lessons. The chapter includes five interactive models, five A4 revision sheets and two teacher-only assessments.

Chapter 31 adds 120 tasks and retains 180 across six Extended lessons. The chapter includes six interactive models, six A4 revision sheets and two teacher-only assessments.

Chapter 32 adds 168 tasks and retains 300 across ten lessons. The chapter includes ten coordinate models, ten A4 revision sheets and two teacher-only assessments with separate Core and Extended marks.

Chapter 33 adds 198 tasks and retains 450 across fifteen lessons. The chapter includes 138 visual model cases, fifteen A4 revision sheets, eight ruler-and-compass worksheets and two teacher-only assessments.

Chapter 34 adds 284 tasks and retains 394 across thirteen lessons. It adds 26 worked examples, thirteen interactive models and two teacher-only assessments. The lessons have thirteen A4 revision sheets.

Chapter 35 adds 249 tasks and retains 300 across ten lessons. It has ten live models, 67 guided predictions, ten A4 revision sheets and two teacher-only assessments.

Chapter 36 adds 244 tasks and retains 300 across ten lessons. It has 101 drawing tasks, ten live models, ten A4 revision sheets and two teacher-only assessments.

Chapter 37 adds 195 tasks and retains 270 across nine lessons. It has 145 diagram tasks, nine live models, nine A4 revision sheets and two teacher-only assessments.

Chapter 38 adds 212 tasks and retains 360 across twelve lessons. It has 72 chart construction tasks, four optional box plots, twelve explorers, twelve A4 revision sheets and two teacher-only assessments.
