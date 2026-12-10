# Stage 12A · 9709 Pure 1 Differentiation

10 December 2026 · Local QA release `9709-p1-differentiation@1.1.0`

| Lessons | New multiple choice | New short answer | New written | Retained tasks |
|---:|---:|---:|---:|---:|
| 5 | 36 | 23 | 5 | 240 |

The edition preserves the five existing lessons, notes, marking, histories, A4 sheets and 228 SVG placements. The converter selects 64 questions with original IDs from the [pinned Stage 11 archive](arena-content-import-manifest.json) and checks IDs and normalised statements against the installed bank. The other 156 items, including assessments, proofs and graph tasks, remain in the archive.

| Existing lesson | Source units |
|---|---|
| Derivatives | Meaning of a derivative, power rule, chain rule and second derivatives |
| Tangents and normals | Tangents and normals |
| Curve behaviour | Monotonicity and stationary points |
| Rates of change | Connected rates and practical calculus |
| Optimisation | Optimisation |

The selected short-answer fields check equivalent derivatives and line equations, paired coordinates, open intervals, exact fractions and signed rates. The written problems keep subpart marks and criterion dependencies. [Cambridge 9709 syllabus §1.7](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=22)

CourseReader and QuestionViewer use the existing routes. The Derivatives lesson and Classroom Mode deck load the adapted secant-to-tangent explorer. It offers three source curves, the original contact and separation controls and a zoomed view. Its table compares chord gradients on both sides of the contact point. The zero-separation view displays the tangent and identifies the chord quotient as undefined.

## Dry run and preservation

The baseline returned `ALREADY_APPLIED` for 1.0.1 with 240 skips. The 1.1.0 dry run proposed 64 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The isolated loopback import used the matching plan token. A repeat dry run returned `ALREADY_APPLIED` with 304 skips.

All 32 before-and-after fingerprints matched across 7,061 existing rows, including task identities and versions, lesson and import mappings, assets, assignments, answers, bookmarks, archive records and progress. A synthetic student's correct answer recorded on 1.0.1 stayed visible after the import. The isolated file store was missing 212 existing SVG files. Their original bytes were restored locally after matching the recorded size and SHA-256.

Run `python -X utf8 scripts/content/prepare-p1-differentiation-stage12a.py` to verify the archive and bank hashes and reproduce the selected JSON. The [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-differentiation#validate-content) uses a synthetic administrator on the isolated fixture. On 1.0.1 it should propose 64 creates and 240 skips. Scripts and redacted receipts are under `.local/stage12a-diff-*`. See the [local restart instructions](arena-stage-status.md#restart-on-this-checkout).

## Local preview

- [Differentiation chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/differentiation)
- [Secant-to-tangent explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_differentiation_derivatives#derivative-meaning)
- [Open interval in Practice](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_differentiation_curve_behaviour?item=9709-p1-diff-short-027#practice)
- [Written optimisation problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_differentiation_optimisation?exam=9709-p1-diff-exam-034#challenge)

## Verification

The supplied bank QA passed 3,697 assertions, including 249 mathematical checks, covering 64 independently verified parts. The source interactive engine passed 1,135 mathematical assertions. The standalone Webpack build, TypeScript, focused ESLint and all 42 focused native tests passed.

All six chapter Playwright tests passed. Separate browser checks at 375 and 1280 px covered the five lessons, chord gradients from both sides, zero separation, tangent reveal, exact answer equivalence, open endpoints, signed rates, old progress, bookmarks, both question modes, Classroom Mode and worked solutions in View as student. Integration retained its prior layout. Worked steps were readable with JavaScript disabled, all five revision sheets printed to one A4 page each, and local health returned HTTP 200.

## Changed files

- [Chapter data](../content/original/9709-p1/differentiation-stage12a.json) and the [reproducible converter](../scripts/content/prepare-p1-differentiation-stage12a.py).
- [Secant-to-tangent explorer](../src/components/secant-tangent-explorer.tsx), chapter rollout, study dispatch and Classroom Mode explorer registration.
- [Current edition tests](../tests/p1-differentiation-stage12a.test.ts), [historical package tests](../tests/p1-differentiation-package.test.ts), [browser tests](../tests/ux-browser/p1-differentiation.spec.ts) and earlier Stage 12A scope assertions.
