# Stage 12G · IGCSE 0580 Chapter 1 · Types of number

The owner archive `0580_Chapter01_Types_of_Number.zip` is the source for `0580-number-types@1.2.0`. Its SHA-256 is `05e2c436f706d0590a7abb3ec70d41aa21db2da8c97bebc6377ddd56672f84ca`. The five existing lessons keep their IDs. The imported coverage matches shared Core and Extended number types and place value. [Cambridge 0580 syllabus, C1.1 and E1.1](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=12)

| Format | Kept | Added | Total |
| --- | ---: | ---: | ---: |
| Multiple choice | 6 | 25 | 31 |
| Short answer and variants | 44 | 33 | 77 |
| Written and manually reviewed | 104 | 36 | 140 |
| Total mapped tasks | 154 | 94 | 248 |

The 130 source records include ten diagnostic and twenty chapter-test questions. They are separate paper-practice activities in the first and last lessons. Both tests retain ten questions, 30 marks and a suggested time of 36 minutes. The last lesson also has 33 mixed questions without topic cues. Teacher guidance retains source mark codes, dependencies and follow-through. The existing assessment interface opens worked solutions on demand and uses self-review.

The adapter found no identical normalised practice prompts. It held six variants of the same mathematical models. Source item 044 repeats the legacy factor-list exercise, 055 the square multiplier, 061 the two-number LCM and 063 the two-cycle problem. Items 125 and 127 repeat new items 052 and 062. The index-form question 052 provides a typed check alongside the existing written scale. This leaves 94 new tasks and 30 assessment records. The archive, original questions and its QA inputs remain available.

The lesson edition adds twenty worked examples, eight SVGs and eight models. Numeric, set, choice, simplest-fraction, decimal and prime-product answers use exact keys. Method and explanation responses keep their written marking guidance. The revision view retains the existing printable reference for each lesson.

Source bank, model and offline browser checks passed, including 94 independently computed question results and 144 rubric entries. Native tests passed 11/11 and targeted lint passed. The standalone Webpack build and eight Arena Chromium cases passed, covering 375 px and 1280 px, no KaTeX errors, Classroom, View as student, both tests and five one-page A4 sheets. The loopback health endpoint returned 200. The matched test fixture apply published 94 new mappings and retained all 154 previous ones, with 31 preservation checks over 9,451 rows.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP>`. The guarded edition flag is `--igcse-number-types` in `scripts/content/install-m1-forces-stage12b.mts`.
