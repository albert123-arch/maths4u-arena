# FP1 Polar coordinates: checked answers, solutions and text MS

Date: 5 December 2026. Local-only stage. Commit title: Review FP1 Polar coordinates and digitise remaining mark schemes.

## Scope and result

Reviewed all 66 existing canonical cards linked to The polar system and Applications of polar coordinates: 68 topic links, 67 source records. No new examination variants, public questions, task versions, paper records or topic mappings were created or removed.

Added complete whole-question answers and detailed solutions: 200 explicit answer groups, including all requested coordinates, sketches, Cartesian equations, maxima, areas and lengths. Three previously absent stored solutions are supplied. The November 2024 circle/spiral question includes both requested region areas in Answer, rather than leaving the larger area only in Solution.

Transcribed all 40 remaining raster MS into 391 HTML rows. The 26 native verified text MS are retained byte for byte. Every card now has a text MS. Marking columns, question/part labels, criteria, totals, alternative methods, dependencies and meaningful guidance remain in the source layout. KaTeX renders fractions, powers, derivatives, exact values, definite integrals and transformations; tables are HTML.

The private preview is .local/archive-support-20261205/polar-coordinates/fp1-polar-coordinates-review.html. It uses the application renderer and shared MS CSS, local KaTeX and embedded SVGs, and works without internet. Answer, Solution and MS are separate whole-question panels; absent hints do not create empty Hint controls.

## Confirmed defects and corrections

| Affected record/component | Evidence and student impact | Correction/status |
| --- | --- | --- |
| Fragmentary support across Polar coordinates | Extracted short answers can omit later parts; three stored solutions are absent. | Explicit complete answers and worked solutions for all 66 existing cards, with exact values and requested rounding. |
| 40 raster MS | Image-based marking tables are hard to read, search and use on narrow screens. Some clips omit continuation material. | Full original PDFs visually checked; all remaining tables digitised, including continuation pages. |
| June 2019 /11 Q11 EITHER | The condition refers to a given C2 diagram missing from the stored statement. | A source-matched given SVG shows C2 alone; the completed C1/C2 sketch is confined to Answer/Solution/MS. |
| November 2021 /12 Q5 given diagram | The only supplied question figure is a raster partial curve. Showing both the replacement and old image would duplicate it. | Exact paired SVG replacement in a source-pinned revision. The original source image remains intact; unrelated figures are retained. The completed curve and cutting line remain separate from the given incomplete sketch. |
| June 2019 /11 Q11 display maximum | The stored total 28 adds EITHER/OR allocations although this card contains the 14-mark EITHER branch. | Source-checked displayed maximum is 14; canonical task totals, versions and assignments remain unchanged. |
| Damaged historical statement text | Empty radical braces, stray OCR text and next-page furniture appear in source statements. | Bounded statement overrides remove OCR debris and restore the original radical, without changing identifiers or original rows. |
| Single-arc Cartesian answers | An unrestricted algebraic equation can include additional polar loops. | Checked answers retain the originally specified branch/domain where needed. |
| SVG readability | Some original-style automatic fits can crop ray labels or leave small floating-point endpoint gaps. | Accurate equal-scale SVG paths, exact angular endpoints, direct curve labels, ray-label margins and a shaded Cartesian region where requested. All 63 reviewed SVG label bounds checked in Chrome. |

8 bounded statement overrides are used. The exact set is in the private editorial package and committed identifier/hash manifest; canonical source text is unchanged.

## Mathematical and original-source review

209 question-linked checks cover differentiated area primitives, high-precision independent polar quadrature, Cartesian-polar identities, exact non-pole intersections, stationary distance derivatives, substitution values, domain-wide maxima including endpoints, root sign-change brackets and specified rounding.

Solutions distinguish radial distance from projection distance, use half the squared radius for area, split common/between-curve regions at their intersections, justify discarded roots and divisions, respect square-root signs in arc-length substitutions and retain the stated polar domain. Graphs use the same scale on both axes. Actual curves/regions are SVGs; calculations and mathematical conditions are text/KaTeX.

The original source convention matters for June 2017 /13 Q11 EITHER and June 2011 /11 Q5: the MS expects non-negative-radius loops in the stated quadrants. For the latter it explicitly deducts a mark for extra negative-radius loops. The checked Answer/Solution and SVG follow the printed marking requirement rather than substituting the signed-radius four-petal interpretation.

### Original MS inconsistencies

- June 2016 /13 Q7: the QP gives three marks to each of its three parts, nine overall. In the final MS block the printed M1 and M1A1 criteria total three, but its bracket says [4]. The bracket is retained as printed; no extra A1 is invented. The question maximum and evidence allocations follow the QP (9 overall, 3 for area). The original PDFs remain unchanged.
- June 2011 /11 Q5: the printed area primitive omits the factor one quarter multiplying sin(4 theta). The text transcription restores the factor, verified by differentiation; endpoints, final area and mark allocations are unchanged. The correction is explicitly recorded in private evidence.
- June 2008 /1 Q4: original QP/MS confirm two marks for intersection, two for sketch and three for area. Separate-diagram advice is not an additional mark. The displayed maximum stays seven.

Source-comparison notes remain private metadata. No added Maths4U source-note paragraphs are inserted into the displayed MS.

Historical EITHER/OR topic taxonomy is not broadened by this chapter review. Existing canonical source/part records are retained; the pre-existing Roots/Matrices partitions and full Q11 views remain current and are separately regression-tested.

## Exact paired SVG replacement

The existing support format gains optional source-bound statementImageReplacements metadata. A replacement must name an actual source image, a validated private passive SVG and a whole-paragraph SVG marker in the checked statement. Missing, duplicate, unrelated and unreferenced pairs are rejected before import. Changed source hashes invalidate replacements and retain the original source assets.

The archive renderer omits only the exactly paired old image from that current statement view. Other diagrams remain visible, source bytes are never deleted, and existing support without this field behaves as before. The asset route continues enforcing active per-user grants; no public route, dependency, database schema change or asset folder is introduced.

## Preservation and private storage

The importers append immutable support/MS revisions only in the guarded local loopback QA database. All 20 protected-table counts, three original-content CRC sums, all 432 preceding support revisions, all four topic views and exact question-topic mappings remain unchanged. 235 local revisions record the checked support, MS and later editorial corrections. Accounts, bank identities, attempts, answers, reviews, progress, assignments, submissions and grades are retained; test grants are restored.

Private questions, worked solutions, MS, source PDFs, inspection images, SVGs and preview remain in ignored .local storage and the isolated QA database. The committed manifest contains identifiers, counts and hashes only. Nothing was pushed, deployed, written to production or changed on maths4u.sbs.

## Verification

- 50 focused archive unit tests passed.
- Both isolated import integrations passed with native MS retention, exact PDF/image checks, scope/source/parent/paper/asset guards, invalid paired-image rejection, transaction rollback and zero-duplicate replay.
- Node 22 Webpack build and standalone preparation passed; focused ESLint and diff checks passed.
- All 66 Answer/Solution/MS API responses matched the reviewed content; all 66 application cards passed at 375 and 1280 px. Separate panels, whole-question part headings, formula rendering, private SVG loading, no duplicate IDs/missing ARIA targets and no page overflow were checked. Final source-allocation corrections received additional focused checks.
- Real diagram size/zoom controls were exercised: shrink, reset, open, zoom and close. Replaced figures do not display twice.
- Guests, unapproved users, wrong-syllabus, expired and revoked grants were denied; active 9231 grants worked. Private assets retain no-store/noindex headers, and original-proof paths do not enter API responses.
- Six prior Q11 API contexts and all four topic views at both application widths passed, including return to the full paper.
- All 66 private preview cards passed offline at 375/1280 px with external requests blocked; final answer annotations were also checked offline.
- Every MS passed 375/768/1280 px: no KaTeX errors, split mark codes, whole-table mobile scrolling or page overflow. Current SVG label bounds passed for all 63 reviewed diagrams; representative final diagrams and mobile MS screenshots were visually inspected.

## Evidence and later publication

Private evidence includes source.json, before.json, originals.json, editorial.json, algebra-checks.json, ms-editorial.json, support.json, mark-schemes.json, review.json, preservation.json, browser-report.json, focused reports, offline reports, svg-report.json and fp1-polar-coordinates-review.html.

A later approved publication must verify destination source state, apply/reuse checked support and regenerate the 40 MS parent fingerprints against the destination before applying the resulting dry-run hash. Local parent pins are not presumed portable. Other archive chapters remain under AQ-14.
