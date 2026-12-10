# Stage 12C · Statistics 1 Chapter 7 · Binomial and geometric distributions

`9709-s1-binomial-geometric@1.1.0` extends five existing Arena lessons. This edition uses the Chapter 7 partition of the same owner archive as Chapter 6. The preparation script checks the pinned archive and confirms equality with the supplied Chapter 7 subset before selecting items by their original IDs.

| Existing lesson suffix | New worked example and model |
| --- | --- |
| `binomial_models` | Recognise binomial conditions and build the count distribution |
| `inverse_binomial` | Use mean and variance to recover the success rate |
| `mixed_binomial` | Combine independently distributed group counts |
| `geometric` | Distinguish first-success mass, tail and cumulative probability |
| `success_sequences` | Convert second-success times to fixed-trial events |

The last supplement is tagged Further applications. It uses finite event counts and does not require a separate named distribution. [Cambridge 9709 syllabus, section 5.4](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=35)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 10 | 10 |
| Short answer | 40 | 10 | 50 |
| Written | 200 | 15 | 215 |

Exact equivalent and permitted rounded inputs follow the established Statistics 1 checker. Written probability tables use semantic HTML and Maths4U marking guidance. Fixed test papers remain in the shared source package. Use `scripts/content/prepare-s1-binomial-geometric-stage12c.py` to regenerate the edition and `scripts/content/install-m1-forces-stage12b.mts --binomial-geometric` for the isolated dry run and guarded apply.

The local import added 35 tasks and kept the 240 previous tasks. All 31 before-and-after checks matched across 10,375 rows. Repeat planning returned `ALREADY_APPLIED`. The shared source schema, arithmetic and 26 offline lab checks passed with the pinned archive. The legacy chapter verifier passed 528 assertions and the Arena Statistics 1 suite passed 106 tests.

TypeScript and seven Arena browser checks passed, including both viewport widths, every one-page A4 sheet, the core geometric explorer in Classroom Mode and the capped waiting distribution solution in View as student.
