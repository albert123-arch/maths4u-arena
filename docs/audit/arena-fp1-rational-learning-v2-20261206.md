# FP1 Rational functions: owner teaching edition v2

Date: 6 December 2026. Scope: local implementation and isolated QA only. Commit subject: **Rebuild FP1 Rational functions teaching from owner review v2**.

## Sources and scope

- Owner package: `C:/Users/tash3/Downloads/Maths4U_9231_Chapter02_Codex_Package_v2.zip`.
- Owner visual reference: `C:/Users/tash3/Downloads/Maths4U_9231_Chapter02_Rational_Functions_Review_v2.pdf`, 77 pages. Nine representative pages were rendered and visually compared, including graph construction, range, transformations and complete solutions.
- Exact source Markdown: `content/original/9231-fp1/rational-source-v2.md`, SHA-256 `84dd4d1e7da042b45ae596b5b371103a141a610a8ab924f9debffdffe7413a9f`.
- [Cambridge 9231 syllabus 2026–2027, section 1.2, printed p.16](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf): rational numerator/denominator degrees at most two, significant sketch features, range, related graphs and graphical equations/inequalities. This controls coverage; informal limits and division are teaching tools.
- [Save My Exams reciprocal-graph explanations, pp.12–15](https://cdn.savemyexams.com/pdfs/TWbGPDI~R4PEWSyw.pdf) were checked as a presentation benchmark, especially point mapping, signs and original exclusions. This is an IB resource, not the Cambridge syllabus. No third-party wording or questions were copied into the new materials.

The supplied source contains its own independently authored teaching. Its provenance statement about a 2027 specimen is retained in the internal source; it is not presented here as an independently completed specimen audit.

## Learning journey

Ten complete lessons replace the five-lesson teaching sequence:

1. Introduction to rational functions.
2. Polynomial division and asymptotes.
3. Curves with linear denominators.
4. Curves with quadratic denominators.
5. Finding the range.
6. Using graphs for equations and inequalities.
7. Reciprocal graphs.
8. Modulus graphs.
9. Relations of the form y squared equals f(x).
10. Mixed examination problems.

All 35 supplied worked examples and their continuation-page working are retained, plus one independently checked reconstruction example. Source example numbers remain visible so internal references can be followed. Each lesson includes learning goals, prerequisites, nearby Your turn, Stop and Think, common mistakes, full on-demand worked help and an A4 revision sheet. Source examples have visible diagrams beside their steps, not hidden inside the step controls.

There are 20 Your turn checks, 10 Stop and Think checks and all 62 supplied independent questions: **92 complete-result checkpoints**. A separate **31 primary / 31 paired-variant** practice bank supplies different data for practice and spaced review. Source independent exercises are not duplicated as identical practice-bank questions. Variant problems use friendly rational or small-surd results and have full working and solution sketches.

For sketch/proof tasks, pupils work on paper. The fields check defining results: domains, poles, holes, asymptotes, intercepts, derivatives, stationary coordinates, ranges, inequalities and parameter cases. They do not claim to verify a freehand drawing or certify a written proof. Complete source solutions remain available for comparison; assisted results retain the existing help-used distinction.

## Mathematics, notation and diagrams

All explanations, solution steps, fractions, derivatives and discriminants use KaTeX. In compiled exercise solutions, the derivative of the displayed curve is labelled dy/dx; this avoids calling the reciprocal derivative f′ when f denotes the original function. The exact owner source remains unchanged. Tables are semantic HTML. Graphs alone are SVG. The owner's blue `#2459d3`, brown/orange `#b86625` and green `#338064` are preserved. No site font, colour tokens, cards or CSS layout were replaced.

The 100 supplied SVG files become 120 individual graph panels; 62 new checked practice sketches give 182 public instructional SVG assets. Shared glyph definitions are hoisted before cropping panels, so letters and symbols do not disappear. Each panel keeps its full title, ticks and legend. Generated sketch labels are larger for phone viewing and place the zero tick at the correct input. All SVGs are passive; no embedded raster, scripts, foreign objects or external resource URLs are admitted. All internal IDs/references were checked. Exported SVG whitespace was normalised; pixel comparisons verified that all 120 affected drawings render identically.

Important checked cases include:

- Cancellation preserves original excluded inputs; finite excluded limits are holes.
- A horizontal asymptote can be crossed; an unattained limiting output is not automatically included.
- The discriminant argument separately checks a vanishing quadratic coefficient and original domain.
- Taking a literal reciprocal retains original poles as missing points when appropriate.
- Input and output modulus retain different halves and can create/remove different poles.
- Real square-root relations require non-negative outputs and both reflected branches.
- Horizontal intersection counts include repeated roots once, including exceptional linear cases.

`rational-learning-v2-verification.json` records the 82 source exercise mappings, 36 worked examples, 106 algebraic evaluations and asset hashes. These evaluations support the editorial review; they are not a claim that a parser alone verifies every written argument.

## Preservation and release guard

Current package: `9231-fp1-rational`, version `1.1.0`.

The **53 authored examination question objects and all 81 existing attached solution-asset placements remain byte-for-byte unchanged**. All five old lesson IDs, keys and URLs remain; five new lessons are added. The preceding `1.0.1` package and teaching source remain available, with original task versions and assignments retained.

Only the explicit 40 former training identities are reversibly archived. New tasks have new identities. Their replaced-task practice reset is narrowly bounded; retained examination, other-course progress, submitted work, attempts, answers, grades and private archive records are preserved. No broad progress reset is included.

Notes, checks, metadata and A4 remain on the old edition until the new fingerprint-approved package is installed. The new lesson IDs and help keys are unavailable under the old version. The help endpoint returns no unknown/private keys. The renderer accepts only this reviewed first-party graph directory, rejecting traversal, query strings and remote images.

## Verification

- Local dry run: create 62, update 0, preserve 53, retire 40, order 10 lessons. Dry run and stale-token rejection cause no writes.
- Local apply/reapply: 21 protected-table snapshots unchanged, all 93 original task records and versions preserved except explicit retirement flags, original examination mappings unchanged, repeat import zero writes.
- Rollback-only reset fixture: only replaced-task practice evidence is removed; new practice and authored examination evidence remain. The fixture rolls back fully.
- Unit/regression, production build, browser/API, mobile/desktop, print and final preservation checks: see final verification entry below.

Evidence is held under `.local/fp1-rational-learning-v2/` in the canonical repository; no duplicate project was created. The source Markdown, generator, content and regression tests are tracked.

## Publication boundary

No push, deployment, production import or modification of maths4u.sbs is authorized in this stage. Production remains unchanged. Later publication requires the existing backup/fingerprint workflow; the preview must show exactly 62 creates, zero original updates and 40 named training retirements before application. Private examination archive access is unchanged.

## Final verification - completed locally

- **43 unit/regression tests passed**, plus the rollback-only replaced-progress integration. Existing Roots, historical Rational 1.0.1, display and review regressions passed.
- **Node 22 Webpack production build, TypeScript, focused ESLint and git diff --check passed.** No new application dependency was added.
- All **62 new practice tasks** passed HTTP correct/wrong/incomplete-answer and hint/solution/guidance checks.
- All **92 inline checkpoints** were submitted through the actual browser interface at **1280 and 375 px**, with successful answers, incorrect answers, worked-help toggling, example steps, practice, fresh variants and Review. No uncaught browser exceptions.
- Additional **390 px light/dark** checks passed for all ten lessons, including keyboard Hint, assisted-checkpoint recording, SSR without JavaScript, canonical URLs, description length, sitemap and noindex revision/closed-archive boundaries.
- Final typesetting build: **40 desktop/mobile light/dark page checks** and all **92 on-demand worked solutions** passed. Authored checkpoint headings and numbered examples are displayed correctly. A narrowly reviewed display-only map renders the 21 remaining inline quotient forms as stacked fractions (or simplifies the redundant division by 1) without rewriting immutable task descriptors.
- All **ten A4 PDFs contain exactly one page** and were rendered for visual review. Graphs, mathematical notation, tables, margins and callouts are intact.
- All **182 SVG files** have valid internal references, unique internal IDs and no active or embedded-raster content. Original owner colours are retained.
- Generator reproducibility was checked; the subsequent grid correction changes only the affected solution placement and graph panels. Tracked Markdown matches the owner's ZIP. Owner source files remain read-only.
- Final protected-table hashes match all **21** pre-import snapshots. The 53 authored examination objects, old versions and private archive remain intact. The local reimport reports ALREADY_APPLIED with zero creates, updates, retirements or lesson changes.

No required work remains for this local chapter stage. Publication is a separately authorized operation. Other chapters are outside this change.

Final visual follow-up: mixed independent question 10.5 contains three active plots in a 2-by-2 source grid, with a fourth empty subplot. The three plots are now cropped by row and column; the empty panel is omitted. A regression checks every exported plot rectangle lies wholly inside its viewport, preventing partial curve crops.

The corrected three-plot solution was rechecked in the actual browser at 375/1280 px in light and dark themes: all three complete plots load at readable dimensions, without page overflow or formula errors. The final build and 43 unit/regression tests pass; protected data snapshots remain unchanged.
