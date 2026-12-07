# Arena execution backlog

| Priority | ID | Scope and student impact | Acceptance | Status |
| --- | --- | --- | --- | --- |
| High | AQ-01 | Stage 9 Review link lands on the wrong section because of a duplicate ID. | Unique fragment, working fallback from an incorrect theory answer, desktop and mobile. | Fixed locally in `f3139571` |
| High | AQ-02 | Shared question support has dangling control IDs for closed panels. | All three targets exist, gated resources load on demand, keyboard focus stays on the invoking button. | Fixed locally in `f3139571` |
| High | AQ-03 | Login and registration lose the intended learning URL. Legacy mode changes discard the current view and practice state. | Safe local return, Back and Forward across practice modes, compatible earlier practice and standalone revision URLs. | Fixed locally in `a5231f30` |
| High | AQ-04 | Legacy topic aliases and malformed paths create duplicate or misleading public pages. | Correct owning course and canonical, genuine 404 for unsupported route suffixes, useful URLs remain discoverable. | Fixed locally in `a728968a`. Exact 872-URL sitemap parity and language-alternate checks passed. |
| High | AQ-05a–c | Incomplete or repeated worked examples in 0580, 0606 and 9231 FP2. Learners lack an option list or see the same decision twice. | Complete prompts and independently checked worked steps. Assessments and keys remain compatible. | Fixed locally in `2ae5d8cf` |
| High | AQ-05d | 9231 FP2 vertical tangent and 9709 P1 Series E04 ask learners to select statements without options. | Provide open-response questions and show the tangent method or proof target. Verify the original E04 marks and rubric. | Fixed locally in `9bc27e10` |
| Medium | AQ-06 | Keyboard users tab through fitting equations, and the learner has to return to the top to find the next lesson after Review. | Focus, label and scroll the wide regions. Link from Review to the next lesson or chapter index. Verify the complete guest journey and A4 at both widths. | Fixed locally in `c4b3418f` |
| Medium | AQ-07 | Search prioritises inherited course terms over syllabus-code matches. Public lesson shares lack preview images. | Rank actual title and code matches first, verify metadata and share previews, document measurable 90-day experiments. | Implemented in `a728968a`. Search Console and field metrics baseline pending. |
| Medium | AQ-08 | Independent editorial checks across the complete bank, including diagram usefulness, mathematical conditions and near-duplicates. | Compare each lesson with its syllabus objective, reason through the solution and record any corrections to stable versions. | Registry-wide automated checks complete. Editorial coverage is sampled. |
| High | AQ-09 | Discovery computes duplicate course visibility predicates and catalogue counts. Long local reads delay reaching a course. | Remove redundant reads while preserving complete output, all permissions, all three Russian URLs and existing programme ordering. | Fixed locally in `a728968a`. Paired query and browser tests passed. |
| High | AQ-10 | Book 2 Advanced GCD Problems has omitted parity and zero cases and implicit domains in its bilingual proofs. | Correct the proof arguments and append versions without changing existing work and evidence. | Fixed in `80e22a8e` and applied to the isolated database. Dry run, guard and repeat verification passed. |
| Medium | AQ-11 | Eight Stage 7 probability checks use the generic accessible name “Your answer”. Further Statistics links give an incomplete view of Paper 6 preparation. | Name each quantity, link each Paper 6 section to relevant learning and identify scope gaps. | Fixed in `9be3ed8e`. Eight answers at both widths and all 11 prerequisite links verified. |

Reconcile earlier findings by evidence. Do not re-implement already functioning Stage 7 mixed-number checks, 0606 calculus or original content correction packages. See [audit evidence](arena-quality-audit.md) and [implementation history](arena-implementation-log.md).


## Restricted archive follow-up

| Priority | ID | Confirmed problem | Status and acceptance |
| --- | --- | --- | --- |
| High | AQ-12 | FP1 Roots short answers contain incomplete introductions or only the first printed part; some saved working has inconsistent algebra. | Fixed locally for all 65 existing cards using explicit immutable support revisions, 144 complete answer groups and checked solutions. Whole-question Answer/Solution/MS UI retained. All API and desktop/mobile checks passed. Commit title: `Store reviewed whole-question support for FP1 Roots`. [Evidence](arena-fp1-roots-support-20261205.md). |
| Medium | AQ-13 | 44 Roots MS were source assets, although 21 were already text tables. | Fixed locally: 44 source-checked transcriptions, 421 HTML rows and 504 KaTeX formulae. All 65 cards now have text MS; the previous 21 MS and every previous revision remain unchanged. Commit title: `Digitise remaining FP1 Roots mark schemes`. [Evidence](arena-fp1-roots-ms-20261205.md). |
| High | AQ-14 | Other unreviewed archive chapters still use the earlier summary-extraction path. | Not fixed by the Roots pilot. Review solutions and parts chapter by chapter, preserve source hashes, then add checked support revisions. No automatic mass classification. |


| Priority | ID | Confirmed problem | Status and acceptance |
| --- | --- | --- | --- |
| High | AQ-15 | Offline MS tables split headings/mark codes, and narrow screens require scanning across six columns. | Fixed locally with shared rendering and full-width criterion steps; all 65 MS checked at 375, 768 and 1280 px. Service notes removed from display. [Evidence](arena-fp1-ms-layout-20261205.md). |
| Medium | AQ-16 | Historical EITHER/OR questions include an alternative from another topic in a topic review. | Fixed locally for the confirmed November 2014 /11 and /12 Q11 records: four source-bound topic views, two additional Matrices links, matching Answer/Solution/MS and complete original Past Papers. 43 unit tests, isolated DB integration, six API contexts and 375/1280 px checks passed. Commit title: `Separate FP1 alternatives by topic while preserving full papers`. [Evidence](arena-fp1-topic-alternatives-20261205.md). Other chapters still need explicit review under AQ-14. |


## FP1 Rational functions follow-up · 5 December 2026

| Priority | ID | Confirmed problem | Status |
| --- | --- | --- | --- |
| High | AQ-17 | Rational functions has incomplete/incorrect stored solutions and 31 raster MS, including cropped criteria. | Fixed locally for all 56 existing cards: complete checked support, 31 source-checked HTML transcriptions; 25 earlier native MS unchanged. [Evidence](arena-fp1-rational-functions-20261205.md). Commit title: Review FP1 Rational functions and digitise remaining mark schemes. |
| High | AQ-18 | Source-pinned support cannot own secure SVG graphs; MS validation can consume mathematical inequalities as HTML. | Fixed locally with validated private revision SVGs, authenticated asset serving, reference/collision guards and math-protected table validation. Security and browser regressions passed. |

AQ-14 remains open for other archive chapters. The complete EITHER/OR records in this chapter retain their historical mapping; further topic separation requires an explicit source-partition review.


## FP1 Summation of series follow-up · 5 December 2026

| Priority | ID | Confirmed problem | Status |
| --- | --- | --- | --- |
| High | AQ-19 | Summation of series contains incomplete/incorrect stored answers/solutions and 43 raster MS. | Fixed locally across all 71 existing cards, with source-bound support and source-checked HTML MS. The previous 28 native MS and old revisions remain intact. [Evidence](arena-fp1-summation-series-20261205.md). Commit title: Review FP1 Summation of series and digitise remaining mark schemes. |
| Medium | AQ-20 | Historic three-column Part Marks headers cause M/A/B criteria to be labelled as totals on mobile. | Fixed locally with content-sensitive code-cell roles, the source header retained and a regression test. |

AQ-14 remains open for later archive chapters. This stage preserves the complete 2018 Q11 record and does not claim wider topic-alternative remapping.


## FP1 Matrices follow-up · 5 December 2026

| Priority | ID | Confirmed problem | Status |
| --- | --- | --- | --- |
| High | AQ-21 | Matrices contains incomplete answer fragments, three missing solutions and 16 remaining raster MS, including omitted continuation pages. | Fixed locally: complete support across 25 cards, 16 MS transcriptions, nine existing text MS retained. The earlier Q11 support/views are unchanged. [Evidence](arena-fp1-matrices-20261205.md). Commit title: Review FP1 Matrices and digitise remaining mark schemes. |
| High | AQ-22 | Four statements have missing vector components or damaged radicals; optional official MS basis examples contain two sign errors and one parameter-case typo. | Source-confirmed statement overrides and audited MS errata in new immutable revisions; original rows, files, codes and marks retained. |

AQ-14 remains open for later archive chapters. The 2009/2010 full Q12 alternatives retain their existing mappings; this stage does not claim a wider alternative-taxonomy rewrite.


## FP1 Polar coordinates follow-up · 5 December 2026

| Priority | ID | Confirmed problem | Status |
| --- | --- | --- | --- |
| High | AQ-23 | Incomplete support, three missing solutions, 40 remaining raster MS and a missing given polar figure. | Fixed locally across 66 cards; complete answers/solutions, 40 text MS, 26 native MS retained and accurate private SVGs. [Evidence](arena-fp1-polar-coordinates-20261205.md). Commit title: Review FP1 Polar coordinates and digitise remaining mark schemes. |
| Medium | AQ-24 | A checked statement SVG would otherwise duplicate its old raster figure; broad suppression could hide unrelated figures. | Exact source-pinned asset pairing, import/runtime validation and regression tests. Original images are retained; only the reviewed paired image is omitted in that statement view. |
| Medium | AQ-25 | Historical polar markings contain a missing integration coefficient, a subtotal typo and negative-radius sketch conventions. | Independently checked; the coefficient correction is recorded, source subtotal inconsistency is retained explicitly, and sketches follow the printed marking requirements. Canonical sources and old mappings are unchanged. |

AQ-14 remains open for later archive chapters. No new examination variants or wider alternative-taxonomy changes are claimed.


## FP1 Vectors follow-up В· 5 December 2026

| Priority | ID | Confirmed problem | Status |
| --- | --- | --- | --- |
| High | AQ-26 | Fragmentary answers, three absent stored solutions and 43 raster MS. | Fixed locally across 87 cards: 268 answer groups, checked working, 43 text MS and 44 unchanged native MS. [Evidence](arena-fp1-vectors-20261205.md). Commit title: Review FP1 Vectors and digitise remaining mark schemes. |
| Medium | AQ-27 | Historical OCR damage, ambiguous parameter wording and two wrong displayed maximums. | Bounded source-confirmed statement revisions; MS maxima display 5 and 11. Canonical rows and assigned versions unchanged. |
| Medium | AQ-28 | Original marking has a missing factor, inconsistent parameter names and an unstated positive-factor assumption. | Independently checked and documented; narrow typed corrections/private source evidence. Native MS retained. |
| Medium | AQ-29 | Twenty-one 2D matrix-transformation cards are linked under Vectors. | Confirmed taxonomy recommendation; all cards reviewed, links retained. Separate source/topic mapping review needed before relocation. |

AQ-14 remains open for later chapters. No new variants or broad alternative-topic reclassification claimed.


## FP1 Proof by induction follow-up - 5 December 2026

| Priority | ID | Confirmed problem | Status |
| --- | --- | --- | --- |
| High | AQ-30 | Fragmentary answers, incomplete proof steps and 41 raster MS. | Fixed locally across 66 cards: 104 answer groups, checked proofs, 41 text MS and 25 unchanged native MS; one earlier support retained. [Evidence](arena-fp1-proof-induction-20261205.md). Commit title: Review FP1 Proof by induction and digitise remaining mark schemes. |
| Medium | AQ-31 | Damaged derivative index, lost z != 1 restriction, broken math spans and redundant printed numbers. | Seven bounded source-confirmed statement revisions. Canonical sources and historical versions retained. |
| Medium | AQ-32 | Full Q11 legacy mark total adds both alternatives; implicit domains/proof conditions can be missed. | Display maximum 13 per alternative from checked original; both branches complete. Domains, exact degree, starting indices and two-derivative transitions explicit. |

Other-course audit work remains separately scoped; no new variants, topic relocation or production publication included.

## FP1 Roots v3 - owner-requested teaching replacement

| ID | Priority | Confirmed need | Implementation |
| --- | --- | --- | --- |
| RPE-V3-01 | High | Supplied eight-lesson edition differs from four installed lessons. | Local versioned edition; all four old lesson IDs/URLs retained, four added; 18 supplied examples plus six supplementary examples. |
| RPE-V3-02 | High | New exercises require complete-answer checks without pretending to grade proofs. | 53 formative checks, 64 paired practice tasks, monic-aware equation equivalence, paper-proof instructions and on-demand worked help. |
| RPE-V3-03 | High | Replacement must not delete 62 authored exam tasks, the archive or learner history. | Explicit 32-ID reversible training retirement, new task identities, preserved old versions/mappings and guarded local import. |
| RPE-V3-04 | Medium | New teaching must not activate over an old published package. | Fingerprint-based old-edition selection for notes, revision sheets, metadata and study checking until new data is applied. |

[Verification and publication boundary](arena-fp1-roots-learning-v3-20261205.md). Local only; no push or deploy. Commit subject: Rebuild FP1 Roots teaching from owner review v3.

RPE-V3-05: apply the owner-approved progress reset only to replaced-task practice checks and their device events; preview the count. RPE-V3-06: use authored Further lesson metadata rather than a long generic description. Both implemented locally; see the linked verification record.


## FP1 Rational functions: owner-requested v2 replacement

| ID | Priority | Confirmed need | Status |
| --- | --- | --- | --- |
| RAT-V2-01 | High | The owner supplied ten complete lessons to replace five old teaching lessons. | Implemented locally; all old lesson identities/URLs retained. |
| RAT-V2-02 | High | New drawing/proof work needs usable self-study assessment. | 92 source checkpoints with full worked help; 31 fresh practice/review pairs. Written reasoning and sketches remain explicit paper work. |
| RAT-V2-03 | High | Teaching replacement must preserve authored tasks, archive and learner records. | 53 authored question objects and 81 old asset placements unchanged; explicit 40-ID training retirement; old versions/mappings retained. |
| RAT-V2-04 | Medium | Supplied two-panel figures would shrink on phones; cropping can remove shared font glyphs. | Separate full-height SVG panels, hoisted glyph definitions, source colours retained; no formula/table screenshots. |
| RAT-V2-05 | Medium | Old data must not activate new theory or reveal new help keys before import. | Version/fingerprint guard and unknown-key rejection verified. |
| RAT-V2-06 | Medium | Worked examples refer to their source numbers; Stop and Think has a meaningful title. | Source numbers retained and authored checkpoint headings displayed. |

[Verification and publication safeguards](arena-fp1-rational-learning-v2-20261206.md). Commit subject: Rebuild FP1 Rational functions teaching from owner review v2. Local only.

## 2026-12-06 — FP1 Summation owner v2

FP1 Summation owner-v2 implementation: complete source mapping, exact fractions, limits and strict-error checks implemented locally. Browser/print verification recorded in the linked report. No publication in this stage.

## 2026-12-06 — FP1 Matrices owner edition

Completed locally: FP1 Matrices 1 source coverage and arbitrary nonzero null-product witnesses; 3 by 3 input, cofactor transpose and non-collapsed/vertical line cases. Owner Polar chapter follows before the combined publication.


## 2026-12-06 — FP1 Polar and combined release

FP1-POLAR-OWNER-V1: implementation, 94 source checks at desktop/mobile, 60-task API sweep, ten one-page A4 sheets and isolated preservation complete; final combined local release checks pass (74 lesson flows); publication and live verification follow. Retire only 40 teaching tasks; preserve all 63 authored exams. [Detailed evidence](fp1-polar-owner-v1-20261206.md).

## 2026-12-06 — Partial chapter release with active archive navigation

Confirmed defect, high publication impact: `/admin/content-packages` rolled back a reviewed teaching edition because archive navigation recognised only notation revisions of its still-installed siblings. Reproduced the exact Polar-first state: Polar current, Rational/Summation/Matrices at their verified predecessors, archive navigation enabled. No half-imported batch was retained.

Correction: accept only the declared bank-revision predecessor with an exact current-catalogue hash, exact predecessor version/fingerprint and matching APPLIED receipt, and only in the existing course-scoped published-release path. Keep the archive navigation in place until all siblings are current; unknown versions, DRAFT states, modified catalogues and invalid receipts still fail closed. This does not grant notation-only mastery compatibility to replacement questions.

Verification: six tree tests pass, including partial-release orders, invalid fingerprints and receipts; actual loopback DB scenario with active archive and a Polar-first release passes and is completely rolled back. TypeScript/ESLint pass. Add the regression to Linux CI. Production deployment and application are checked separately. Commit subject: Allow reviewed chapter releases with active archive navigation.

## 2026-12-06 — Rational practice domain erratum

Confirmed while checking the live owner-edition release: eight new practice questions in lessons 3 and 10 accepted all real x despite a genuine pole at 1 or 2. Corrected the domain, answer and corresponding solution paragraph in a separate 1.1.1 revision. The original owner manuscript, immutable 1.1.0 release, 53 authored exam questions, lesson URLs, illustrations and marks are unchanged.

The release registry now retains the exact three-version Rational lineage. Unchanged task descriptors keep their original source version, and only eight task versions change. Apply guards accept only the prior receipt plus explicitly retired historical teaching records. Existing grades and guest evidence retain their original version and time; archived teaching evidence is excluded from new exercises.

Local verification: 35 focused regression tests pass. Semantic validation checks all 46 domains and 44 excluded poles/holes across 62 fresh tasks. Isolated apply creates zero identities, updates eight versions and skips 107 questions. All 155 task IDs, all old version contents, the 1.1.0 receipt and 21 protected table hashes are preserved; historical guest import and current rejection of the all-real domain pass. Test-only user/check rows were removed and the original protected hashes restored. Fresh production backup verified. Final browser sweep and publication follow; see [erratum evidence](fp1-rational-domain-erratum-20261206.md).


## 2026-12-06 — FP1 publication gate completed

DONE: publish owner-reviewed chapters 2-5; correct eight Rational practice domains; retain original IDs, authored exams, private archive and progress. DONE: 37 lessons at 1280/375 px. CI follow-up replaces the obsolete historical-progress assertion; no runtime changes. See [publication evidence](fp1-polar-owner-v1-20261206.md).


### 2026-12-06 — Legacy guest-import preservation

The approved notation-only predecessor now resolves for guest imports while retaining the original version, task ID, date and result. Unknown versions or missing receipt aliases remain denied; public URLs and content are unchanged. Fifty-four focused regressions and two real loopback import fixtures pass, with all 21 protected hashes restored. Full predecessor CI 47584088581 is successful. See [verification](fp1-polar-owner-v1-20261206.md).


## 2026-12-06 — FP1 Vectors stage and Induction hold

| Issue | Evidence and impact | Severity | Correction/status | Verification |
|---|---|---|---|---|
| FP1-VEC-SPATIAL | Correct alternate anchors, normals and plane bases were not representable by old checks | High | Implemented locally with bounded opt-in exact descriptors | Exact/geometry, schema, public DTO and browser tests |
| FP1-VEC-OWNER | Supplied ten-lesson edition exceeded the former five-lesson teaching layout | Medium | Complete owner material, source exercises, practice/review and A4 integrated locally | 94 source checks, 60 fresh tasks, 20 desktop/mobile flows |
| FP1-VEC-SVG | Source labels overlap; 6.5.1 needs a parallel separate line | Medium | 29 exact-data SVG reconstructions, source palette retained | All reviewed visually and byte verified |
| FP1-IND-OWNER | Owner intends to remove unnecessary material from Chapter 07 | Pending owner source | Deliberately not replaced; wait for revised file | Current Induction package and lessons unchanged |

Commit subject and details: [Vectors stage](fp1-vectors-owner-v1-20261206.md). Local only; no publication under the superseded authorisation.

## 2026-12-06 — Replacement Induction source completed locally

| Issue | Evidence / impact | Severity | Status and correction | Verification |
|---|---|---|---|---|
| FP1-IND-OWNER | New v2 replaces the earlier held manuscript | Medium | Local replacement complete; retain every source part and all authored/private exams | 8 lessons, 24 examples, 74 checks, 48 fresh tasks |
| FP1-IND-ERRATA | Wrong matrix names in 7.6-P6 / 7.8-P9 and a copied parity sentence in WE7.3.2 | Medium | Correct the new presentation; preserve original source bytes | Symbolic matrix/divisibility checks and focused regressions |
| FP1-IND-WRITTEN | Numerical checkpoints cannot certify an entire proof | High | Explicit written-proof guidance, separately available full solutions and existing paper-completion controls | Browser verifies no correct grade from paper completion alone |
| FP1-IND-RELEASE | Owner currently forbids publication | Release constraint | Local commit only; no push/deploy/import | 21 protected snapshots and 70 old records preserved on QA copy |

The earlier pending-source entry is resolved for local implementation only. [Evidence and commit subject](fp1-induction-owner-v2-20261206.md).


## 2026-12-06 — FP1 Vectors and Induction published

Resolved the medium-impact gap between the locally reviewed owner editions and the live FP1 Vectors/Induction chapters. Both guarded packages are now Published at 1.1.0; repeat plans are ALREADY_APPLIED. No change to unrelated backlog priorities. [Publication evidence](fp1-vectors-induction-publication-20261206.md). Source commit: 55e2db48 (Vectors: 9d6bf917).


## 2026-12-06 — FP2 Hyperbolic archive, local only

Completed local first FP2 archive chapter Hyperbolic functions. Added eight answer/solution revisions and three opt-in, exact-source-pinned native MS corrections; no underlying bank changes. Later production publication requires separate owner approval. [Evidence](arena-fp2-hyperbolic-functions-20261206.md). Commit subject: Review FP2 Hyperbolic functions and verify native mark schemes.


## 2026-12-06 — Hostinger cold-start availability

Availability: implement cold-start page waiting (complete locally); publish ready d8beb4a1 and wrapper fix, verify Hostinger/live first-request behavior and preservation (in progress). Investigate actual ChatGPT-fetch access separately; user-agent requests are 200 and robots permits public lessons, so no security rule change is justified. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — Availability and Hyperbolic publication verified

Cold-start correction and ready FP2 Hyperbolic support: published and verified. No confirmed course-page defect remains in the 140-chapter HTTP sweep. Open observation: actual ChatGPT fetch service cannot access Arena despite permitted robots and successful local-network bot-identifier requests; no confirmed IP/WAF cause. Keep private archive restrictions intact. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — FP2 Hyperbolic owner v2

FP2-HYP-OWNER-V2 — implemented locally. All requested source exercises, native SVG, exact equivalent logs, review and A4 verified. No deployment pending within this local-only task.


## 2026-12-06 — FP2 Matrices 2 owner v2

FP2-MAT2-OWNER-V2 — implemented locally. Preserve baseline 1.0.2 (historical filename v1.0.1), seven old lesson IDs, 70 authored exams and all progress. Only 56 former teaching tasks retired reversibly. No push/deploy.


## 2026-12-06 — FP2 Integration owner review

FP2 Integration: replace the short teaching edition with the complete owner review, preserve 109 authored examination tasks and all archive/history data. Local implementation and isolated replay complete; browser/print verification tracked in the report. [Evidence](fp2-integration-owner-v1-20261206.md).


## 2026-12-06 — FP2 Complex Numbers owner review

FP2-CPX-OWNER-V1 — implemented and verified locally. URL: /courses/maths4u-9231-fp2/chapters/complex-numbers. Medium learner impact: shorter former teaching pathway, missing owner rational-root/infinite/binomial/mixed lessons and awkward Cartesian complex entry. Complete owner pathway now has ten lessons, 96 source checks and 30+30 fresh tasks, with exact opt-in a+bi input. Old five lesson IDs, 59 authored exams, nine assets, old versions and all progress retained; 40 former teaching tasks retire reversibly. Native exporter ordinal typo corrected. No push/deploy. [Verification](fp2-complex-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differential Equations owner review

FP2-ODE-OWNER-V1 — implemented and verified locally. URL: /courses/maths4u-9231-fp2/chapters/differential-equations. Medium learner impact: shortened former pathway replaced with the complete twelve-lesson owner edition; incorrect intermediate product notation and phone table overflow corrected. Exact equivalent exponential/log answers and full solution controls verified. All 69 authored exams and 21 protected QA table hashes unchanged; 40 old teaching identities retire reversibly. No unresolved confirmed defect remains within this chapter stage. Publication remains outside this local-only task. [Verification](fp2-ode-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differentiation owner review

DONE locally — FP2 Differentiation owner edition: nine full lessons, complete examples/solutions, exact and approximate-result checks, 27+27 new-data Practice/Review tasks, live KaTeX/HTML and 20 SVG panels. Five confirmed source SVG viewport defects fixed. Preserved all historical questions and progress. Deployment is explicitly out of scope for this request. [Evidence](fp2-differentiation-owner-v1-20261206.md).

## 2026-12-06 — FS-CRV owner update (complete locally)

- High student impact, confirmed: exact reciprocal variances and log-ratio medians could not be checked. Bounded symbolic support implemented; historic linear-log rules preserved and regression-tested.
- Owner content update: all 10 supplied lessons, 96 source forms, 30+30 fresh practice tasks and 10 A4 sheets implemented and verified at 1280/375 px.
- Preservation: 38 authored exams unchanged; only 40 teaching tasks reversibly retired, with old versions/progress retained.
- Publication is outside this local stage. Evidence and reproducible checks: [FS-CRV report](fs-crv-owner-v1-20261206.md). Commit: containing local implementation commit.


## 2026-12-06 — FS-INF owner update (complete locally)

Implemented locally: /courses/maths4u-9231-statistics/chapters/inferential-statistics. Full twelve-lesson manuscript, meaningful staged checks, complete written solutions and twelve A4 sheets replace only the former teaching edition. Source-box tail omission fixed and regression-tested. Explicit three-significant-figure and MF19-table precision policies preserve separate method/decision checks. All 67 authored exams unchanged; only 48 training identities retire reversibly. All source checks, 24 desktop/mobile runs, 72 API flows, twelve one-page A4 sheets and preservation verification pass: [FS-INF report](fs-inference-owner-v1-20261206.md). No push/deploy.


## 2026-12-07 — FS-CHI owner update

FS-CHI-OWNER-V1 — implemented locally for /courses/maths4u-9231-statistics/chapters/chi-squared-tests. Medium learner impact: the shorter former pathway omitted the owner's full fitting/normal/merger/interpretation practice. Complete edition preserves all source material and adds three fresh practice families per lesson. Valid alternative pooling and tied contributions are handled explicitly; seven embedded heat-map rasters are replaced with native geometry. All 35 authored exams and old progress are retained; only 32 old training identities retire reversibly. Publication remains outside this stage. [Actual verification results](fs-chi2-owner-v1-20261207.md). Commit: containing local implementation commit.

## 2026-12-07 — FS-NP owner update

FS-NP-OWNER-V1 — implemented locally. Student-impacting confirmed defects: a long two-sided p-value table overflowed a 375 px reader; three-significant-figure variances above 1,000 exceeded the old absolute tolerance cap; concatenated generated TeX could render an unknown command in red. Fixes are independently tested and scoped to the new teaching presentation or explicit immutable numeric descriptors. All ten owner lessons retain complete examples, checks and fresh Review partners. Existing authored exams, history and progress are preserved. Publication remains outside this stage; no confirmed chapter defect remains after local verification. [FS Non-parametric owner report](fs-nonparam-owner-v1-20261207.md). Commit: containing local implementation commit.

## 2026-12-07 — PGF source integration

Implemented locally: FS section 4.5, all eight owner lessons; 30 worked examples; 31 Your turn, eight Stop and Think, twelve diagnostic and four mixed-review checks; 70 MC + 120 SHORT + 38 written additions. Fixed three source math-delimiter defects and two A4 model mismatches. Added bounded exact PGF equivalence, independent-source verification, 44 fresh Review families, HTML tables and 14 SVG diagrams. Preserve all 90 old questions, five previous routes, archive and progress. Production publication remains outside this request. [Status/evidence](fs-pgf-owner-v1-20261207.md). Commit: containing local implementation commit.

## 2026-12-08 — Circular Motion (complete locally)

CIRCULAR-OWNER-1.1.1 — implemented and verified locally. Highest learner impact: distinguish turning, slackness, contact loss, strength failure and finite geometric endpoints before continuing a trajectory; check friction in both directions and exact interval boundaries. Corrected misleading projectile application labels through an immutable revision. Fixed missing SI squared-speed input, mobile lab formula clipping and dark SVG contrast. Full ten-lesson native sequence includes both source and supplementary examples, immediate guidance, mixed practice and A4. All 330 questions are available locally, including the unchanged 103-question old bank. Eight written justification parts intentionally retain manual criteria. No blocking issue remains; publication is outside this local task and requires the documented 1.1.0 then 1.1.1 import. [Verification](circular-owner-20261208.md). Commit: containing local acceptance commit.
