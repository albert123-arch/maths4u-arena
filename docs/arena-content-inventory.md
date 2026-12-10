# Stage 11 · Cambridge 9709 content inventory

10 December 2026 · Pure 1, Mechanics and Statistics 1 · local checkout `8ac54931`

The selected inputs are **19 ZIP files and one unpacked Counting package** under `D:\new_books\my books\AS&Alevel 9709`. Their 3,844 candidate question records and 171 source lesson modules will be reconciled with the published Arena editions. The [import manifest](arena-content-import-manifest.json) records relative paths, SHA-256, available source version metadata, canonical banks, lesson IDs, asset checks, and installed versions. It is an inventory for future dry runs. Pure 3 is deferred until the owner finishes its source packages. Further Mathematics is outside this inventory.

## What is already in Arena

| Scope | Selected source bundles | Source modules | Source bank items | Published packages | Public lessons | Current mapped items |
|---|---:|---:|---:|---:|---:|---:|
| Pure 1 | 8 | 53 | 1,432 | 9 | 50 | 2,160 |
| Mechanics | 7 | 78 | 1,440 | 5 | 25 | 275 |
| Statistics 1 | 5 | 40 | 972 | 8 | 40 | 1,920 |
| Total | 20 | 171 | 3,844 | 22 | 115 | 4,355 |

The 50 public Pure 1 lessons include five catalogue lessons in Cross-Topic Revision, outside the nine package release records. All 22 installed versions and fingerprints matched the registry. Every current question UID had an import mapping. Read-only QA requests returned HTTP 200 and rendered a lesson for one representative URL per package. The sampled routes used the existing lesson and question workflows. CourseReader and the numbered QuestionViewer rollout for 9709 are still pending. [Quadratics](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_quadratics_factorisation) · [Mechanics](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_kin_motion) · [Statistics 1](http://127.0.0.1:3196/courses/maths4u-9709-s1/topics/orig_9709_s1_rep_stem_reading)

Source files are authoring inputs with their own schemas and proposed IDs. A checksum pins an input even when its author supplied a schema or item version only. The Mechanics General Motion archive declares release `1.0`. The other selected inputs have no separately identified source release version in the inspected manifests and bank metadata. Item revision `1` in Pure 1 chapters 1–6 is recorded separately from the installed Arena version.

## Selected sources and later dry-run queue

### 12A · Pure Mathematics 1 · Paper 1

| Order | Source chapter | Modules / items | Existing Arena package version | Integration decision |
|---:|---|---:|---|---|
| 1 | Quadratics | 5 / 160 | Quadratics 1.0.0 | First pilot. All 160 source items name one of the five current lesson IDs. Preserve the installed 240 items. |
| 2 | Functions | 5 / 160 | Functions 1.0.1 | Match source units and diagram paths to existing lessons. |
| 3 | Coordinate Geometry | 5 / 172 | Coordinate Geometry 1.0.0 | Keep cumulative items identifiable. |
| 4 | Circular Measure | 5 / 140 | Circular Measure 1.0.0 | Verify graph and diagram links on import preview. |
| 5 | Trigonometry | 5 / 200 | Trigonometry 1.0.1 | Select `9709_P1_05_Trigonometry_Arena_Package.zip` as the structured source. The smaller Codex ZIP is a reading/figure reference, and its Markdown is byte-identical to the loose Markdown. |
| 6 | Series and Binomial Expansion | 10 / 180 | Series 1.0.0, Binomial Expansion 1.0.0 | Use `series_and_binomial.json` once. The 94- and 86-item views are matching, disjoint partitions of the master. |
| 7 | Differentiation | 10 / 220 | Differentiation 1.0.1 | Map the ten source units into the existing chapter and preserve existing lesson IDs. |
| 8 | Integration | 8 / 200 | Integration 1.0.1 | Map eight source units against five published lessons. Stage the full Paper 1 mock separately for an assessment review. |

The eight main sources map to official sections 1.1–1.8 in sequence. Series and Binomial Expansion share section 1.6. Section 1.8 includes simple improper integrals, areas, and volumes of revolution. The existing Cross-Topic Revision route remains part of the catalogue. [Cambridge 9709 syllabus, Paper 1](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=19)

### 12B · Mechanics · Paper 4

| Order | Source chapter(s) | Modules / items | Existing Arena destination | Integration decision |
|---:|---|---:|---|---|
| 1 | 1 Velocity and Acceleration | 10 / 180 | Kinematics 1.0.1 | Map into four existing lesson IDs. Keep variable-motion material for the later chapter 6 batch. |
| 2 | 2–3 Forces | 18 / 320 | Forces and Equilibrium 1.0.2, Newton’s Laws 1.0.1 | Use the combined archive once. Six existing lesson IDs span both Arena chapters. Keep the Chapters 1–3 assessment separate from the ordinary bank. |
| 3 | 4 Friction | 10 / 180 | Forces and Equilibrium, Newton’s Laws | Preserve the shared rough-plane and limiting-equilibrium targets. Keep the source’s optional angle-of-friction unit as enrichment. |
| 4 | 5 Connected Particles | 12 / 220 | Newton’s Laws plus the shared force-model lesson | Keep complex pulley extensions outside core. Check shared friction assets and models before reuse. |
| 5 | 6 General Motion | 12 / 220 | Kinematics | Reuse the two identified variable and piecewise motion lessons. Review variable-force material against the Paper 4 core scope. |
| 6 | 7 Momentum | 9 / 180 | Momentum 1.0.1 | Keep one-dimensional direct impacts in core and review the flagged optional items separately. |
| 7 | 8 Work and Energy | 7 / 140 | Energy, Work and Power 1.0.1 | This source maps to three existing lessons. Preserve multi-stage energy and the separate Power lesson, which have no mapped source module. |

The eight source chapters are coursebook divisions. Their destinations follow official sections 4.1–4.5. Lami’s theorem is an optional method under 4.1. Core kinematics and momentum are one-dimensional. Paper 4 does not require impulse or coefficient of restitution. Keep the optional source material out of core mastery and exams. [Cambridge 9709 syllabus, Paper 4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=31)

### 12C · Probability and Statistics 1 · Paper 5

| Order | Source chapter(s) | Modules / items | Existing Arena destination | Integration decision |
|---:|---|---:|---|---|
| 1 | 1–3 Representation, Central Tendency and Variation | 15 / 372 | Representation 1.0.1, Central Tendency 1.0.3, Variation 1.0.2 | Bind all 15 proposed lesson labels to existing IDs before dry run. The master bank contains 103 + 100 + 139 chapter items and 30 mixed-review items. |
| 2 | 4 Probability | 5 / 120 | Probability 1.0.0 | Use its separate bank. The Chapters 1–3 `chapter_04.json` is the 30-item mixed-review view. |
| 3 | 5 Counting | 5 / 120 | Permutations and Combinations 1.0.0 | Use the unpacked directory with its checked SHA-256 manifest. Preserve its five matched lesson IDs. |
| 4 | 6–7 Distributions | 10 / 240 | Probability Distributions 1.0.1, Binomial and Geometric 1.0.1 | Use the master bank once and map the ten existing lessons across both chapters. |
| 5 | 8 Normal Distribution | 5 / 120 | Normal Distribution 1.0.1 | Map the five lessons. Keep the assessment bank separate from the ordinary question bank. |

Chapters 1–3 cover official 5.1. Authoring chapter 4 is Probability (5.3). Chapter 5 is Counting (5.2, with probability applications from 5.3). Chapters 6–7 cover 5.4 and chapter 8 covers 5.5. The loose `statistics1/question_bank.json` and seven other non-PDF loose files are byte-identical to members of selected ZIPs. Use the archive copies as the source records. [Cambridge 9709 syllabus, Paper 5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=34)

## Evidence and open checks

- All 20 selected inputs were hashed. The available manifests verified **1,526 non-PDF members** without mismatches. Six selected ZIPs use archive hashes because their inspected layouts lack internal hash manifests. The checks found zero unsafe paths, case-colliding entries, symlinks or unexpected binary executables. Supplied code was treated as reference material.
- Checked 325 local asset paths found in the selected question banks and Markdown image links in the counted lesson files. The six Pure 1 inputs in chapters 2–7 have **57 image references written relative to the archive root**. Each target exists at a recorded path. The importer must resolve these references when staging the lessons. No missing target was found in the tested paths. Rendering, HTML safety and mathematical diagram correctness still need validation on the integrated pages.
- The 3,844 candidate IDs were unique across the selected master banks. There was no exact ID match against the mapped destination packages. A limited normalized comparison of 2,440 available source top-level question strings found no exact match with installed prompts in the corresponding packages. Multipart wording, mathematical equivalence and template variants still need semantic deduplication. Treat 3,844 as a candidate count.
- Package documents describe original teaching materials inspired by syllabus, coursebook topics and exam style. The inspected Pure 1 and Statistics 1 rows have item-level source declarations. The Mechanics banks require provenance review per item before public publication. Keep source checksums, chosen identities and review decisions with any later release. Coursebook pages, official questions and mark schemes remain outside the public import.
- Each source group supplies an interactive demo or model script. Its presence is evidence of a candidate asset. Future work should evaluate the model, adapt the approved behaviour through Arena’s explorer layout and retain the current grading and permissions.

## Revised execution plan

1. **12A, one authorized batch** · Dry-run Quadratics first using the five confirmed lesson IDs. Reconcile the source questions and educational additions with the current published edition. Use the chapter to validate the 9709 reader and viewer adapter, including mobile, legacy links, grading, bookmarks and permission checks. Complete the rest of Pure 1 in the order above, one approved chapter or bounded batch at a time.
2. **12B, independently authorized** · Start with Velocity and Acceleration. Keep the existing five syllabus chapters and use the source modules as additions to them. Reuse the proven 9709 layout and test both Mechanics answer handling and supported explorer behaviour.
3. **12C, independently authorized** · Resolve the 15 lesson bindings in chapters 1–3 before staging them. Preserve separate review and assessment workflows and repeat the same regression checks for Statistics 1.
4. **12D and full 9C follow-up** · Resume Pure 3 after the owner approves the finished sources and extends the inventory. Record 9C coverage by course as the shared adapter is validated. Full 9709 coverage remains open until Pure 3 and any legacy formats are verified. 9231 rollout and the Further Maths model plan continue as separate approved work.

For each later batch, confirm the pinned source checksum and provenance, review identity mappings and duplicates, and use an isolated dry run before application. Keep existing assignments, attempts, bookmarks and archived material. Verify the chapter and chosen question routes, staff tools and applicable classroom resources before recording the batch as fully integrated.
