# Stage 12G · IGCSE 0580 Chapter 37 · Probability

The isolated edition `0580-probability@1.1.0` uses the owner archive `0580_Chapter37_Probability_Codex.zip` with SHA-256 `bec00f9d2b5724279059ed92e463365785ab9700b0cc24ea430a0148782447ae`. The nine existing routes keep their `igcse-0580-prob-` identifiers. The first five lessons are shared by Core and Extended. The final four cover three-set Venn diagrams, dependent draws and conditioning. Practice honours the source calculator flags. [Cambridge Core syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=29) · [Cambridge Extended syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=54)

| Existing lesson suffix | Short | Written | Diagram editors within Short |
| --- | ---: | ---: | ---: |
| `single-events` | 23 | 0 | 0 |
| `relative-frequency` | 18 | 5 | 0 |
| `sample-spaces` | 22 | 0 | 22 |
| `two-set-venn` | 21 | 0 | 21 |
| `trees-with-replacement` | 21 | 0 | 19 |
| `extended-venn` | 21 | 0 | 21 |
| `trees-without-replacement` | 22 | 0 | 20 |
| `conditional-groups` | 21 | 0 | 21 |
| `conditional-trees` | 21 | 0 | 21 |
| **Added** | **190** | **5** | **145** |

The deduplication compares normalised prompts and different diagrams, then reviews same-givens matches in the existing 270-question bank. It retains `M4U-0580-PR-trees-with-replacement-P3-1` in place of incoming `M4U-0580-PKG37-05-P009`. Both give the probability of matching colours from the same 5-and-9 composition with replacement. Two new conditional table prompts use identical wording with different cell and marginal data, so both remain.

The new editors use ordered cells for the sample space, six branch slots and four terminal paths for trees, disjoint regions for Venn diagrams and fixed totals for two-way tables. Selection changes clear the confirmation. Checking distinguishes diagram entries, the complete selection and the final value. The server compares exact rationals and applies separate probability, count and expected-count rules. Practice requires all three parts to pass. Assignments use immutable TaskPart keys and save the slot values, selected IDs, explicit confirmation and final probability along with the usual written response. Diagram and final-answer marks use the supplied criteria. Teachers review the method and justification marks. Three-draw transfer questions use a final-answer field with teacher-reviewed working.

Worked solutions use 145 protected solution assets. The edition adds 18 worked examples, nine interactive explorers and one A4 revision view per lesson. The separate A/B assessments each have 14 questions for 50 marks, including the same 23 Core marks. The endpoint serves them only to authorised staff and denies access through the student view. Their illustrations are served with the protected assessment data. Calculator guidance follows the selected paper.

Source validation passed 3,178 Python checks and 4,000 Node checks across 196 practice records, 18 worked examples and 28 assessment questions. The supplied demo browser harness passed 105 checks using installed Chromium Edge with touch emulation. The guarded import created 195 records, skipped all 270 existing mappings and matched 31 preservation snapshots across 10,599 rows. A repeat plan returned `ALREADY_APPLIED` with 465 skips.

The native suite passed 188 tests. After the final change to draft recovery, all 18 focused tests for the checker, learning flow and drawing regression passed. Scoped ESLint and strict KaTeX checks passed. An SVG text-bound audit covered 213 new illustration placements. Three staff access regressions passed for Mensuration, Trigonometry and Transformations and vectors. Eight dark-theme checks verified the four editors at 375 and 1280 CSS pixels.

The final Webpack build and TypeScript checking passed. Eighteen Arena Chromium scenarios passed across the guest run and the focused rerun with dedicated synthetic accounts, covering 360–1440 CSS pixels, touch emulation, all nine one-page A4 sheets, bookmark and progress persistence, student-view permissions and submission of a diagram for a teacher assignment. The chapter and health routes returned HTTP 200. The generated client JavaScript contained no staff assessment IDs or titles.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --probability`. The guarded installer flag is `--igcse-probability`.
