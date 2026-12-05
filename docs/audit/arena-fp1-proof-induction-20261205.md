# FP1 Proof by induction: checked answers, solutions and digitised MS

Date: 5 December 2026. Local-only stage. Commit title: Review FP1 Proof by induction and digitise remaining mark schemes.

## Scope and result

Reviewed all 66 existing canonical cards currently mapped to Proof by induction: 66 links in three topics and 67 source records. Existing question/paper IDs, task versions, source files and topic mappings are unchanged.

All 66 cards have complete whole-question Answer and worked Solution: 104 labelled answer groups. Added 65 source-pinned support revisions; the previously reviewed June 2026 /13 Q3 matrix proof is retained exactly and independently rechecked.

All 41 remaining raster MS are digitised into 356 HTML criterion rows after visual comparison with original PDFs. The 25 existing verified text MS remain unchanged byte for byte, including the scheme in the retained support card. Original marking columns, part structure, criterion codes, totals, alternative methods and substantive guidance are retained. Formulae use KaTeX; marking tables use HTML. The source contains no question/solution diagrams requiring SVG reconstruction in this chapter.

Private review: .local/archive-support-20261205/proof-induction/fp1-proof-induction-review.html. Separate whole-question Answer, Solution and MS controls use the application renderers and local KaTeX/fonts. No Hint button is shown because these source cards contain no hint. Private local review only.

## Confirmed issues and corrections

| Record/component | Evidence and student impact | Local correction |
| --- | --- | --- |
| Fragmentary support | Only 39 old task summaries contain an answer. Three canonical solution fields are empty, one already covered by an earlier reviewed support revision. | Complete answers and explicit proof steps throughout the 66 cards; retain the previously checked support. |
| 41 raster MS | Cropped/raster criteria cannot be read or searched as formulae and tables; some proofs continue on another page. | Original full PDFs visually checked and all remaining schemes typed, including continuation pages and alternatives. |
| November 2018 /12 Q6 | The first of two rth derivative definitions has a second-order numerator over an r-order denominator. | Restore the original r-order numerator through a source-pinned statement override. |
| June 2019 /11 Q8 | Imported restriction z != 1 is damaged into plain text. | Restore the original not-equal condition. |
| June 2016 /11 Q3 and June 2015 /13 Q3 | A comma and subsequent expression sit inside the same broken math span as n. | Restore text/math boundaries and punctuation from the originals. |
| November 2020 /11 Q5, June 2019 /13 Q1 and June 2020 /11 Q6 | Printed question numbers are repeated inside the card statement. | Remove only the redundant printed number; keep card/paper identity and numbering. |
| November 2018 /11 Q11 | Legacy maximum 26 adds both alternatives. The source gives 13 marks per alternative. | Keep the full EITHER/OR card and all ten answer groups. Source-checked display maximum is 13; canonical marks and historical versions unchanged. |

There are seven bounded source-confirmed statement overrides. No canonical source statement is overwritten.

## Mathematical review

168 question-linked checks cover base cases, symbolic recurrence transitions, divisibility certificates, factorial and polynomial identities, derivative recursions, matrix products/inverses, finite sums and limits. Each proof also received editorial review of its domain, hypothesis, step and final quantifier; finite numerical checks are not presented as a replacement for proof.

- Start at the correct base: non-negative indices for the 2014 divisibility and 2017 powers-of-five questions; n >= 2 for the logarithmic bound and x log x derivatives; n >= 3 for the third-derivative family.
- Recurrence inequalities justify positivity before division. The polygons proof accounts for both the new vertex diagonals and the former side becoming a diagonal.
- Odd derivative-order formulae advance by two differentiations, with both intermediate orders shown.
- The inverse-tangent derivative proof establishes exact polynomial degree, including a non-zero leading coefficient rather than only an upper bound.
- Integer divisibility transitions use an explicit multiple of the hypothesis plus an integer multiple of the divisor. In particular, the June 2024 /11 and /12 proof avoids an unexplained parity assertion.
- Logarithms and reciprocal functions include real domains and non-zero denominators. The linear exponential derivative proof does not divide by its parameter, so the zero-parameter case remains valid.
- Matrix powers retain multiplication order and all requested inverse, area or invariant-line parts. The original convention for a singular map's zero eigendirection is retained.
- Full November 2018 /11 Q11 keeps both alternatives, with its sums, limit, unique real point, implicit derivatives, reduction formula and final integral value all accounted for.

### Source considerations

The November 2023 /11 and /13 finite weighted-geometric questions omit the restriction x != 1 in the original too. Their original statements and native MS are retained; checked Answer/Solution explicitly state the restriction required by the fraction and distinguish the defined finite sum at x = 1.

The June 2014 /11 and /12 scheme uses the same auxiliary symbol for a difference in the main method and for the full next expression in an alternative method. Typed rows keep those methods separate so their concluding expressions are not combined incorrectly. Original criterion allocations remain unchanged. Private comparison notes do not become visible Maths4U source-note paragraphs.

## Verification and preservation

- 50 focused archive unit regressions passed.
- Both isolated import integrations passed without skips: exact source/PDF/asset checks, native MS retention, atomicity, rollback, scope/source/parent guards and duplicate-free replay.
- All 66 whole-question API responses matched the reviewed statements, answers, solutions and MS. All 66 Topicwise contexts and all three topics at both application widths passed.
- All 66 application cards passed at 375/1280 px: separate lazy-loaded controls, complete part headings, rendered formulae, unique IDs, valid aria-controls and no page overflow.
- All 66 preview cards passed offline at 375/1280 px with external requests blocked.
- Every MS passed 375/768/1280 px: no formula errors, split codes, whole-table mobile scrolling or page overflow. Representative legacy, modern, full-alternative and matrix tables visually inspected.
- The final typography/guidance refinements were rechecked through all 66 API cards, all 66 Topicwise contexts, and the 12 changed cards at both application/offline widths and all three MS widths. The other 54 rendered card hashes are unchanged.
- Guests, ungranted users, wrong-syllabus, expired and revoked grants denied; active 9231 grant allowed. Responses retain no-store/noindex and do not expose local source paths. QA grant restored.
- All 20 protected-table counts, three source CRC sums, 798 earlier support revisions, four topic views and exact topic mappings unchanged. Bank, source files, historical versions, accounts, attempts, answers, grades, assignments, reviews and progress retained.

Content-only stage: the existing validated Node 22 Webpack standalone was reused. No new application build is claimed. Content, PDF evidence, comparison images and the offline review remain in ignored .local storage and the guarded QA database. Git contains identifiers, hashes, counts and verification documentation only.

## Later publication

No push, deploy or production write. maths4u.sbs not modified. A later approved publication must revalidate destination source hashes, apply the 65 support revisions, regenerate the 41 MS parent fingerprints at the destination and confirm its exact dry-run hash. Local parent pins are not presumed portable.

This completes the requested last FP1 chapter; it does not publish preceding local chapter stages or claim completion of other courses.
