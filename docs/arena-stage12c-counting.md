# Stage 12C · Statistics 1 Chapter 5 · Counting

`9709-s1-counting@1.1.0` extends the existing Permutations and combinations chapter. Its source is `9709_S1_Chapter_05_Counting_Arena_Upgrade` in the owner’s Statistics 1 directory. The preparation script verifies the pinned manifest and confirms the supplied non-PDF file hashes before projecting the selected original items.

| Existing lesson suffix | Case explored |
| --- | --- |
| `distinct_arrangements` | Ordered displays and selections from the same stock |
| `repeated_objects` | Units outside a block and allowed internal orders |
| `selections` | Disjoint feasible book compositions |
| `allocations` | Symmetry factors for unnamed groups |
| `mixed_counting` | Restricting the denominator under a condition |

Counts are evaluated with exact integer arithmetic. The examples distinguish labelled roles from selections, justify the number of block orders and show when identical group sizes create equivalent allocations. [Cambridge 9709 syllabus, sections 5.2 and 5.3](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=34) · [Save My Exams combinations](https://www.savemyexams.com/as/maths/cie/20/probability-and-statistics-1/revision-notes/probability/permutations-and-combinations/combinations/)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 200 | 15 | 215 |

The selected bank retains the numbered seat and aisle diagram as a statement asset. The fixed test forms remain separate source assessment files. Run `scripts/content/prepare-s1-counting-stage12c.py` with the approved source directory, and use `scripts/content/install-m1-forces-stage12b.mts --counting` for the isolated dry run and subsequent guarded `--apply`.

The isolated import added 35 tasks and preserved all 240 previous tasks. All 31 audit entries matched across 10,323 inspected rows. Repeat planning returned `ALREADY_APPLIED`. Source arithmetic, schema and 18 source browser checks passed, along with 402 legacy arithmetic assertions and 92 Arena tests.

TypeScript and all seven Arena Chromium cases passed, with the two interactive cases rechecked after changing their test inputs to exercise hydration. The browser verified both target viewport widths, the seating stimulus, Classroom Mode, View as student and all five one-page A4 layouts.
