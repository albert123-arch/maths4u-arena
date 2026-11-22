# Arena curriculum audit follow-up

Local implementation for the 22 November 2026 audit. The starting revision was `89a32e2f`. The [topic register](arena-curriculum-stages-20261122.json) retains the 90 stage IDs, existing URLs, audit findings and the changed lesson sections, examples and checkpoints. The register links 73 affected outcome rows to their lesson sections, worked examples, independent questions and feedback where applicable. It also records the six Lower Secondary Thinking and Working Mathematically observations addressed by the activities below. The full audit’s 629 outcomes and 24 TWM observations remain the reference inventory.

## Mathematical correctness

- **0580 and Lower Secondary.** Corrected the escaped multiplication signs and mojibake. Recomputed the affected convex polygon families and checked each changed interior angle against the convexity limits and the polygon sum. The sine-rule presentation shows `20.0 cm` to three significant figures. Numeric grading still treats equivalent values alike.
- **9709 Pure 3 and 9231.** Restored the differential-equation restrictions, the multiplication signs in matrices, the CDF inequality and the recurrence indices. The bank holds old and new versions under the same question identities. The latest source scan checks the broken escape signatures inside mathematics delimiters. Render checks also inspect the changed formula output.
- **Further Mechanics.** Distinguished extension measured from natural length from displacement measured from equilibrium. The worked examples identify the correct energy model and the transition to a slack string.
- **Olympiad Book 2.** The bilingual example proves that 4 cannot divide the gcd. The additional argument uses the full common divisor and coprimality. The paper check asks why ruling out odd prime divisors alone is insufficient. The catalogue states the scope of the published GCD module.

## Required routes and practice

The lesson model now records exam tier, syllabus references and whether a section is required separately from study depth. Verified 0580 Extended material is labelled as such. Required 0606 and 9231 methods stay on the main lesson path even if the application is advanced. Optional work remains accessible. In 9709, three routes can be followed through the existing course list. The route selector identifies the missing dedicated P2 and S2 courses and describes the Pure-only AS carry-forward rule. [Cambridge 9709, 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=11) · [Cambridge 0580, 2025–2027](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf) · [Cambridge 0606, 2025–2027](https://www.cambridgeinternational.org/Images/662470-2025-2027-syllabus.pdf)

Further Statistics has a Paper 6 entry diagnostic, a worked method for each of the five syllabus groups and links from the affected topics. This is a prerequisite bridge for 9231 Paper 4. Wilcoxon lessons show the MF19 row, tail column, statistic and decision. Exact probability methods remain available. The Paper 6 revision-note sequence was also checked as a teaching reference on 22 November 2026. [Save My Exams Paper 6 notes](https://www.savemyexams.com/a-level/maths/cie/20/probability-and-statistics-2/revision-notes/) · [Cambridge 9231 prior knowledge](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=15) · [MF19 signed-rank and rank-sum tables](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=43)

The Further Pure lessons now show the working for negative rational powers, harmonic pairing, geometric and ordinary binomial complex sums, induction, matrix inversion and diagonalisation, and a non-axis-aligned common perpendicular. The Lower Secondary and IGCSE work uses original plots, examples and independent paper activities where students need to construct, draw, test or justify. [Cambridge Lower Secondary Mathematics 0862](https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-lower-secondary/curriculum/mathematics/)

Stage 7 pupils revise a conjecture about paired counters, Stage 8 pupils test the fixed-perimeter area pattern, and Stage 9 pupils refine a combined-mean shortcut. Each pupil writes a conjecture, tests it, gives a counterexample or explanation, and improves their method before revealing the model argument.

## Preservation and release

The seven revised packages preserve all task, lesson, family and asset identities. The existing installation plan is checked against the preceding fingerprint and published receipt. In the isolated database rehearsals, the revisions created zero tasks, appended 66 task versions and eight package lesson versions, and left the protected record counts unchanged. Book 2 appended one bilingual lesson version separately. Repeating the plan reported the versions already applied.

Historical assignments and answers still reference their original task versions. The progress resolver accepts the new revision’s immediate predecessor as well as earlier fingerprint-verified notation revisions. No course, topic or question was removed. Production databases and deployment remained outside this implementation.

## Verification

- The regression suite ran 70 tests covering the revised packages, progress compatibility, grading, Wilcoxon cutoffs, mathematical rendering and the Book 2 proof.
- The rendered study and revision content of 89 authored lesson routes contained 9,848 KaTeX expressions and no KaTeX errors. Each of the 45 new or changed auto-checks accepted its complete expected response. The source checker inspected 457,687 delimited formulas for the reported malformed escapes and encoding errors.
- Local browser samples covered desktop at 1280 px and mobile at 375–390 px. They included the 9709 exam routes, the five Paper 6 diagnostic units, required Wilcoxon navigation, a corrected CDF, Book 2 in English and Russian, and keyboard access to the model arguments in all three Lower Secondary stages. The 0606/9709 topic render checks passed at both widths. The school-course checks included opening scaled drawing and compass-construction models. The arctan worked example opened by keyboard, and three representative A4 sheets rendered in the browser’s print layout.
- The isolated database returned the same protected counts after all package applications. It held 28,088 tasks, 18 users, 11 learning-progress records, 8 independent checks, 5 study-check records, 55 assignments, 64 assignment items, 48 answers, 16 reviews and 59 presentations.

## Review boundaries

Verification is scoped to the changed lessons and published question variants they use. Browser coverage samples those changes on mobile and desktop. The audit’s 19 0580 optional rows describe Extended-only content. The Paper 6 bridge serves the Further Statistics prerequisite and the course selector records the remaining Paper 6 course gap.
