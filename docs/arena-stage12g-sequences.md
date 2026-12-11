# Stage 12G · IGCSE 0580 Chapter 25 · Sequences

`0580-sequences@1.1.0` uses Chapter 25 from `0580_Chapters25-27_Codex.zip`, SHA-256 `bf6cfe109a9e2cd5f3aca07c547e9a5579849e4616473139d60342b293510bc1`. The first three lessons cover continuing patterns and finding linear, simple quadratic and simple cubic rules. The Extended lessons cover higher differences, exponential rules and combinations of sequences. [Cambridge C2.7](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=18) · [Cambridge E2.7](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=39)

| Source module | Existing lesson ID |
| --- | --- |
| Patterns and term-to-term rules | `igcse-0580-sequences-patterns` |
| Linear nth terms and reverse substitution | `igcse-0580-sequences-linear-nth` |
| Simple quadratic and cubic rules | `igcse-0580-sequences-simple-powers` |
| Second and third differences | `igcse-0580-sequences-higher-differences` |
| Exponential rules and shifted sequences | `igcse-0580-sequences-exponential` |
| Combining and shifting rules | `igcse-0580-sequences-combined-sequences` |

| Format | Added |
| --- | ---: |
| Multiple choice | 0 |
| Short answer with an exact final check | 116 |
| Written reasoning | 4 |
| Existing mappings retained | 180 |
| Total mapped tasks | 300 |

The edition adds 12 worked examples, six interactive models and six quick revision retrieval questions. The practice bank retains one mapped task per author UID. The original practice rubrics stay in the bank. Each structured practice check gives one point for the final answer, while the four reasoning tasks retain their complete written mark guidance. Eight exponential rules use exact symbolic equivalence across all positive-integer positions. The checker accepts equivalent rational coefficients and bases, including negative multipliers with integer exponents.

Mixed practice contains 15 Core and 30 total questions. The two authored tests keep all 12 questions and their worked marking guidance. Test A carries 27 marks and is available on Papers 1–4. Test B carries 29 marks and is available on Papers 2 and 4. The supplied Test A has one pair of reciprocal prompts. It asks for the rule of a cubic sequence in item 9 and supplies that rule in item 12.

The archive does not include a per-file manifest. Independent checks confirmed the answers and totals for all 120 practice and 24 held-out questions. The source demo loaded all six models and graded representative answers at 360, 390 and 1440 px. Arena matched 14,250 control configurations, and all 161 native tests and targeted lint passed. The guarded apply added 120 mappings and retained 180. It matched 31 preservation snapshots covering 9,643 rows and confirmed idempotence.

The standalone Webpack and TypeScript build passed and local `/api/health` returned HTTP 200. All ten chapter Chromium cases passed, covering the six lessons at 375 and 1280 px, Classroom, View as student, guest answer restoration, alternating-rule grading, Core and Extended papers and six one-page A4 sheets. The chapter link, Focus mode, both interactive SVG visuals and 18 additional views at 360, 390 and 1440 px passed. Three browser regressions passed for Chapters 22–24.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --sequences`. The guarded local apply flag is `--igcse-sequences`.
