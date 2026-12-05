# FP1 Vectors: checked answers, solutions and digitised MS

Date: 5 December 2026. Local-only stage. Commit title: Review FP1 Vectors and digitise remaining mark schemes.

## Scope and result

Reviewed all 87 existing canonical cards currently mapped to Vectors: 92 chapter-topic links, 88 source records. No questions, papers, task versions or topic mappings were created, removed, moved or overwritten.

All 87 cards have explicit whole-question Answer and detailed Solution: 268 labelled answer groups. The 43 remaining raster MS are transcribed into 449 HTML rows after visual comparison with original PDFs. The 44 existing verified text MS remain unchanged byte for byte. Original marking columns, part structure, M/A/B codes, follow-through, totals, alternatives and meaningful guidance are retained. Vectors, matrices, fractions, distances, conditions and angles use KaTeX. Marking tables are HTML.

Private preview: .local/archive-support-20261205/vectors/fp1-vectors-review.html. It uses the application renderers and shared MS CSS with local KaTeX/fonts. Separate whole-question Answer, Solution and MS controls; no empty Hint control. Private local editorial preview, not a public export.

## Confirmed defects and corrections

| Record/component | Evidence and student impact | Local correction |
| --- | --- | --- |
| Incomplete short answers | Many old summaries contain only the first result; three stored solutions are absent. 2011 November /11 Q2 omits area/volume; 2017 June /11 Q12 OR omits later distance/angle; 2015 June /11 Q11 OR omits cross product, area and volume. | Complete labelled answers and worked solutions for every requested part. No automatic fragment extraction. |
| 43 raster MS | Scanned/cropped criteria and omitted continuation pages are hard to read. | Full original PDFs inspected and all remaining MS typed, including continuation rows. |
| Historical OCR | 2009 June /1 Q11 contains вЂњposin.вЂќ, missing wording and a missing second line in P/Q definitions; damaged braces, duplicate printed numbers and wrong part-list markup occur elsewhere. | 9 bounded source-confirmed statement overrides. Canonical source rows/files unchanged. |
| 2022 November /12 Q3 | Stored parameter wording says вЂњk != 0 or 1вЂќ. | Original meaning restored: k != 0 and k != 1. |
| Wrong displayed maximums | 2011 November /11 Q2 says 3 in legacy metadata but original MS totals 5; June 2016 /11 Q8 says 14 but original parts total 11. | Source-checked MS displays 5 and 11. Task marks, historical versions and assignments unchanged. |
| Exceptional parameter cases | Cancelling a zero cross-product factor, ignoring a coincident eigendirection or using the angle to the normal can mislead. | Non-parallel conditions, denominators, allowed parameters, singular cases and correct angle types retained in checked working. |

## Mathematical and original-source review

867 question-linked checks cover plane normals, all supplied points satisfying planes, shortest distances independently recomputed from closest points, both common-perpendicular endpoints and both zero dot products, projection feet, angle types, exact parameter equations, non-zero cross products, bases and reconstruction, compositions, inverses, eigendirections and area factors.

Distances use absolute triple products or checked projections. Plane angles use the absolute scalar product of normals; lineвЂ“plane angles use the sine. Requested rounding is shown alongside exact values where available.

The existing June 2017 /12 Q12 contains EITHER centroid/surface and OR vectors. Both alternatives have complete, separately labelled answers/working matching the existing full MS; the maxima are not added together.

### Original-source inconsistencies

- November 2020 /11 Q4 prints a cross product with a positive first direction but gives the result for the actual negative AB vector. The typed determinant restores the three missing minus signs; the normal, plane, marks and results remain unchanged.
- June 2021 /12 Q4 prints d != 0 but asks d = 2 from image area d squared / 2. The area equation is |d| = d squared / 2, so d = -2 also satisfies the printed restriction. The checked Solution records this, explains the intended positive branch and uses d = 2 in the following matrix. Native official MS unchanged.
- June 2014 /13 Q11 OR omits a factor of 20 in a displayed cross product, while using it correctly in the distance. The typed equality includes 20; final distance, marks and allocations unchanged. Private evidence records the correction.
- November 2014 /11 and /12 Q10 alternative methods interchange lambda/mu names relative to the displayed joining vector. The transcription uses consistent names; method, results and marks retained.

Comparison notes stay in private metadata. No added Maths4U source-note paragraphs are inserted into new MS tables. Existing native MS remain as supplied.

## Existing taxonomy

Twenty-one currently linked cards concern 2D matrix transformations. They were included so that all existing cards are complete. Current links are preserved and recorded as a separate taxonomy recommendation, AQ-29; nothing is silently moved or hidden. Full EITHER/OR questions, paper order and the four earlier Roots/Matrices topic views remain intact.

## Verification and preservation

- 50 focused archive unit regressions passed.
- Both isolated import integrations passed without skips: exact source/PDF/asset checks, native MS retention, transaction rollback, scope/source/parent guards, immutable revisions and duplicate-free replay.
- All 87 application API Answer/Solution/MS responses matched reviewed content. All 92 Topicwise contexts and four topics at both application widths passed too.
- All 87 application cards passed at 375/1280 px: separate lazy-loaded controls, complete part headings, KaTeX, unique IDs, valid aria-controls and no page overflow.
- All 87 preview cards passed offline at 375/1280 px with external requests blocked.
- All 87 MS passed 375/768/1280 px: no formula errors, split codes, whole-table mobile scrolling or page overflow. Representative screenshots visually inspected. The final one-row MS sign correction also received focused application and offline/three-width checks.
- Guests, unapproved users, wrong-syllabus, expired and revoked grants denied; active 9231 access allowed. Responses retain no-store/noindex and hide local source-proof paths.
- All 20 protected-table counts, three source CRC sums, 667 earlier support revisions, four topic views and exact mappings remain unchanged. Bank, versions, accounts, attempts, answers, grades, reviews, assignments and progress preserved. Test grants restored.

Content-only stage: existing validated Node 22 Webpack standalone reused; no new app build claimed. Private packs, PDFs, comparison images and preview stay in ignored .local storage and the guarded QA database. Git contains identifiers, hashes, counts and verification documentation only.

## Later publication

No push, deploy or production write; maths4u.sbs not modified. A later approved publication must revalidate destination source hashes, apply support, regenerate the 43 MS parent fingerprints at the destination and use the exact resulting dry-run hash. Local parent pins are not presumed portable.

AQ-14 remains open for later archive chapters. No new examination variants or broad topic reclassification included.
