# Stage 12G · IGCSE 0580 Chapter 6 · The four operations

`0580-number-four-operations@1.1.0` uses `0580_Chapter06_The_Four_Operations.zip`, SHA-256 `d1fbef88844ecc724f63f2ce2499fe3793f0b11fd439c1f8c73ac0d6dcb3d159`. Core and Extended share C1.6/E1.6. Addition, subtraction, multiplication and division of signed integers share the existing signed route. Decimal techniques are split between the existing addition/subtraction and multiplication/division routes. The fraction routes and bracket/precedence route keep their established IDs. [Cambridge 0580 syllabus, C1.6 and E1.6](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=33)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 0 | 30 | 30 |
| Short answer and variants | 60 | 43 | 103 |
| Written and manually reviewed | 120 | 30 | 150 |
| Total mapped tasks | 180 | 103 | 283 |

The five held source records are mathematical variants of existing exercise families. They are 045 (subtracting negatives), 051 (mixed-sign product), 052 (division of two negatives), 060 (aligning decimal places) and 090 (powers above a grouped denominator). The other 32 records are twelve diagnostic questions and two ten-question, 30-mark tests. Test A specifies non-calculator conditions and Test B permits a calculator. Mixed practice presents 30 written items without method cues. Test solutions are returned by the server after explicit paper completion.

The lesson edition adds 24 worked examples, eight SVGs, eight models and a semantic place-value table. Exact typed values accept equivalent integers, decimals, fractions and signed mixed forms where the prompt permits them. Format-constrained answers check the stated notation. Written questions retain labelled parts and authored dependencies and follow-through, with method marks for self-review or teacher review.

The supplied checks passed, including 111 exact expression checks, 14 multipart checks and 146 marking criteria. The offline model and browser suites passed, including 9,600 decimal divisions and widths 360, 390 and 1440 px. The focused native suite passed 8/8 with the preceding equivalent-forms checks and targeted lint passed. The matched test fixture apply added 103, retained 180 and checked 9,631 rows across 31 preservation digests.

The final standalone Webpack build passed with local health HTTP 200. All nine Arena Chromium checks passed at 375 and 1280 px, including six one-page A4 guides, Classroom Mode, View as student and both calculator modes. The first browser run exposed nested math delimiters in four authored lesson expressions. The adapter now preserves existing delimiters, and the question-bank fingerprint stayed identical.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --four-operations`. The guarded apply flag is `--igcse-number-four-operations`.
