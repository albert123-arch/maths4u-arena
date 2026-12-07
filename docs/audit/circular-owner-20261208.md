# Circular Motion owner-package integration

Date: 8 December 2026. Scope: local work only; no push/deployment/production writes. Keep existing valid questions, topic IDs/routes, assignments and progress.

## Stage 0: inspected baseline

Read the complete supplied README and qa/ACCEPTANCE.md, all ten source lessons, the diagnostic and checker fixtures, Arena content strategy/lesson standard and current Next use-client guide. Source zip has 90 entries, 1,601,948 uncompressed bytes. Retained 81 non-redundant source files under content/source/9231-mechanics/circular with SHA-256 manifest. The owner's standalone Theory markdown is byte-identical to THEORY.md in the zip. Owner PDFs remain in their original folder. No whole project copy or extra database was created. Initial space: C 40.21 GiB, D 91.78 GiB.

Current edition is 1.0.1: 103 valid questions (10 MC, 30 SHORT, 63 WRITTEN), 35 stored images and five stable topics: fm_circular_horizontal, fm_circular_conical, fm_circular_vertical, fm_circular_contact, fm_circular_stages. Canonical old files and study remain untouched and version-pinned. Add ten reviewed lessons through an additive immutable 1.1.0 edition. New bank adds 80 MC, 110 SHORT, 37 WRITTEN (227 total), subject to actual deduplication; no artificial quota filler.

The official [9231 syllabus 2026–2027 Version 5](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), printed p25, confirms section 3.3. MF19 printed p37 supplies radial acceleration. Elastic strings and collision applications must be optional cross-topic 3.4/3.6, with prerequisite links; subsequent flight links to the locally completed Projectiles chapter. No compulsory derivation of radial acceleration, multi-body rotation or fictitious extra radial force.

Supplied QA baseline: 3,535 checks pass, with 662 numerical/physical residual comparisons. Native application, checker fixtures, figures and progress still require integration checks; source QA is not a claim of native acceptance.

Reused the existing test-only database at loopback port 33317. Before changing content, created one clearly named, dedicated local QA student through the application and recorded a correct 1.0.1 answer plus notes completion. No real student account used. Exported all 103 existing import/task/version/text/part/lesson records and snapshots of 21 protected tables after that fixture setup to the private .local/circular-owner-20261208 directory. Secrets and student cookies remain in ignored local files, never in Git or logs.

## Execution and acceptance

For each lesson: verify source examples/conditions independently; preserve and adapt its full explanation; add native checks, complete solutions, scoped SVG and an accessible explorer; run native mathematics/checker/rendering/model tests; create one descriptive local commit before proceeding. Final gates include all 227 bank additions, normalized/model-based deduplication, old-ID and test-student preservation, native API check/help, desktop/mobile light/dark/keyboard, printed A4, source QA, TypeScript/ESLint and Webpack artifact audit. No production operations are authorised.

| Order | Lesson | Main risk |
|---:|---|---|
| 1 | Angular motion | Period vs frequency, radians and real forces |
| 2 | Horizontal friction | Two friction directions, connected particles, lower bound clamp |
| 3 | Conical/spherical/conical surfaces | True orbit radius and normal geometry |
| 4 | Banked roads | Signed friction, zero lower and absent finite upper bound |
| 5 | Multiple constraints | Unequal tensions, slack geometry; optional Hooke |
| 6 | Vertical forces | General start, signed radial equation and inverse forces |
| 7 | First events | k=2, k=5; rod k=4 is not a finite revolution |
| 8 | Loss of contact | Exterior/inside normal, endpoints, strict crest condition |
| 9 | Subsequent flight | Signed tangent, common height datum, retension/recontact |
| 10 | Exam modelling | Changed radius, inverse readings; optional impacts |

Rollback: keep 1.0.1 source/study and exact stored versions. Local import must create additions only, skip all 103 old questions, update/retire zero and replay ALREADY_APPLIED. Any future release needs separate owner approval and the normal production backup procedure.

## Lesson stages

1. Angular motion: complete source example, two independently recomputed supplemental examples, Stop & Think, source Your Turn and fresh independent check, SVG, native angular explorer and A4. Added 21 source questions; all 103 old questions unchanged (124 total at this stage). Seventeen focused native/historical/model/SSR tests, TypeScript and focused ESLint pass. New rad/s, Hz and N/kg support is opt-in to physical descriptors. Corrected source double-escaped command names during native rendering only; raw source stays untouched.

2. Horizontal friction: full source counterweight and linked-particle examples plus a checked cylinder example; four native model choices. Inward/outward friction, zero lower bound and separate radii verified. Forty-five additions plus 103 retained = 148. Eighteen focused tests, TypeScript and ESLint pass. Physical intervals accept omega, and source z is displayed as the requested physical variable.

3. Conical surfaces: all three source examples independently recalculated; correct horizontal radius, sphere normal and cone angle used. Source Your Turn, inverse measured-period task, exact symbolic angular-speed relation, SVG, A4 and three native geometry choices integrated. 69 additions plus 103 preserved = 172. Twenty-two focused tests, TypeScript and ESLint pass. Bounded rational/radical formula algebra handles positive-root and general signed-radial equivalence fixtures without eval or numerical sampling.

4. Banked roads: both source examples and a checked no-finite-upper-bound example, signed-force explorer, exact squared-speed bounds, inverse friction and word directions integrated. Zero lower bound and an open infinite endpoint are supported, including natural one-sided inequalities. 93 additions plus all 103 old questions = 196. Twenty-four focused native tests, TypeScript and ESLint pass.

5. Multiple constraints: both source examples and an inverse measured-tension example checked; unequal strings, zero/negative lower tension and actual stretched length verified. Hooke worked example moved to an explicitly optional section with its prerequisite; optional bank families do not become core starters. 117 additions plus 103 retained = 220. Focused native/model/SSR checks, TypeScript and ESLint pass.

6. Vertical forces: both source examples and a signed-wire example recalculated, including arbitrary starting angle and inverse force measurements. New general-start explorer stops at the first physically reachable event, and bilateral forces retain their sign. Exact symbolic source checks, independent inverse task, SVG and A4 integrated. 141 additions plus 103 retained = 244. Native tests, TypeScript and ESLint pass. Added a regression against control characters caused by accidentally escaped Greek commands.

7. First events: independently verified both source examples and added the limiting-zero-force comparison. String thresholds k=2 and k=5 are distinguished from rod/wire k=4; the explorer marks formal continuations with dashed curves and stops the physical branch. 165 additions plus 103 retained = 268. Twenty-nine focused tests, TypeScript and ESLint pass.

8. Loss of contact: exterior sphere, joined concave/convex arcs and an earlier geometric endpoint independently checked. The explorer rejects negative initial reaction, preserves exact top rest and distinguishes strict crest-passing from inclusive marginal entry. 187 additions plus 103 retained = 290. Thirty-one focused tests, TypeScript and ESLint pass.

9. Subsequent flight: both source examples and a finite-endpoint example recalculated with signed tangent velocity, a new time origin and consistent heights. Free flight stops at first re-tension or ground; the k=4 apex is shown to precede re-tension. Source and independent checks, Projectiles prerequisite, SVG and A4 integrated. 207 additions plus 103 retained = 310. Thirty-three focused tests and ESLint pass. The subsequent TypeScript gate caught related-link label/title schema mismatch; corrected in stage 10 before chapter acceptance.

10. Exam modelling: all three source examples verified; changed-radius explorer combines limiting top tension and bottom strength, with independently checked inclusive/strict speed intervals. Collision example and its original reflection are isolated as optional §3.6 with a Momentum prerequisite; core checks use peg geometry. Corrected related-link schema and roundoff at the exact positive-tension threshold. All 227 additions integrated, 103 retained, 330 total. Thirty-five focused tests, TypeScript and ESLint pass. Full native browser/import/print acceptance follows.


## Chapter-wide integration and corrections

All 21 supplied worked examples and nine independently checked supplemental examples are integrated (30 total), alongside 30 core checks, the optional collision reflection and all 15 optional readiness questions. The 47 SVGs comprise ten theory figures and 37 item-specific written diagrams; no equation-only raster or external player is used. Ten native exploration types cover all source models, combining rough-disc and counterweight modes in one control and adding a peg/tension-strength explorer.

The first complete local rehearsal (1.1.0) created 227 tasks, skipped all 103 pre-existing tasks, updated and retired none. All original records, mappings, versions and 21 protected tables matched their pre-import snapshots. The dedicated local test student retained a previously correct 1.0.1 answer, evidence and completed notes after the upgrade.

Whole-flow QA found and repaired: a client component importing the server content renderer; two compound select labels; the actual Momentum route (/momentum-and-impacts); explicit g=10 assumptions in numerical statements, labs and A4; and an invalid strength branch that should stop at capture. New fields accept Greek assignment prefixes and squared-speed labels. A near-positive bank denominator is distinguished from the no-finite-upper-bound case.

Section 3.1 projectile applications are linked to Projectiles, separately from optional Hooke/impact prerequisites. The 20 misleading wrapper labels were corrected through immutable revision 1.1.1, preserving 1.1.0 and 1.0.1 in the package history. This local follow-up created no task identities, wrote 20 new versions only for those new application labels, skipped 310 tasks and retired none. All 330 task identities, all 433 prior immutable versions and all 21 protected table snapshots remained unchanged. Marks, answer fields, criteria and solutions did not change.

Normalized statements and model/parameter/target signatures found no duplicate additions. Thirteen closest new/old model candidates were reviewed; the same physical skill is retained where numerical data, requested quantities or assessment structure differ. Equal numerical answers alone are not evidence of duplication. All 81 retained source-file SHA-256 hashes still match the supplied manifest.

The completed final acceptance evidence and stage commits are recorded below. Proof/justification parts use the supplied manual rubric; an exact final value is not automatically awarded proof or method marks. The bounded symbolic checker supports the expressions used here, not arbitrary computer-algebra identities. All tests are local; no push, deploy or production-data change is authorised.

Visual review additionally confirmed black default SVG labels on the dark lab background and horizontally clipped lab equations on a 360 px viewport. The new contrast regression reproduces the old failure (O, radius, tangent-velocity and inward-acceleration labels). Scoped Circular-only SVG colours now use existing theme tokens; separate equation clauses reflow without changing site typography. The final boundary matrix passes measured 4.5:1 text contrast and no formula overflow in all four viewport/theme combinations.

For a later, separately approved publication from 1.0.1, install the retained 1.1.0 edition first, then 1.1.1. Trusted server maintenance can call planContentPackage(actor,key,version) and applyContentPackage(actor,key,{token},version). The normal web API remains latest-only; admin, view-lens, fingerprint, receipt, stale-token and version-order checks remain enforced. The local negative tests reject student access, unknown editions, a historical downgrade and a stale token; an explicit-current replay writes nothing. Do not reset the live database or rewrite release receipts to bypass the sequence.

The final native unit smoke test reproduced rejection of all three valid squared-speed spellings (m^2/s^2, m²/s² and m^2 s^-2). The bounded physical-input normaliser now accepts those forms and standard superscript negative SI powers, while rejecting acceleration/speed/force units for a squared-speed field. Bare-value keys, precision policies and all stored descriptors stay unchanged. Native unit and HTTP regressions cover both correct forms and wrong dimensions.

All eight written explanation parts were reviewed separately: nonzero conical orbit cancellation; bank force elimination; general vertical tension; the 6mg extrema difference; isolated top zero force; exterior initial feasibility; strict joined-arc feasibility; and the strength-limit equality. They retain manual M/A criteria and are never graded from a final expression alone.


## Final acceptance — complete locally

Final local edition: **1.1.1**, with the retained intermediate 1.1.0 and baseline 1.0.1. There are **330 canonical questions: 103 preserved plus 227 additions**, distributed as 90 MC, 140 SHORT and 100 WRITTEN. Additions alone are 80 MC, 110 SHORT and 37 WRITTEN across 40 model families. No duplicate removal, replacement of old questions or retirement was necessary. There are 30 worked examples, 30 core study checks, one optional collision reflection and 15 optional diagnostic checks, 47 new SVGs, ten native explorations and ten one-page A4 sheets.

### Lesson inventory and syllabus coverage

All ten lessons are complete; the five previous topic identities and URLs remain. New lesson identities supplement them. Section 3.3 is the authority: angular speed, radial acceleration, horizontal models and energy-conserving vertical motion with physical constraints. Subsequent free flight is explicitly linked to section 3.1. Hooke and collision material is separately labelled optional section 3.4/3.6 and is outside the core mastery gate.

| Lesson | Stable topic ID | Added | Preserved | Total | Verified emphasis |
|---|---|---:|---:|---:|---|
| 1 Angular motion | fm_circular_angular | 21 | 0 | 21 | Radians, period, frequency, real inward resultant |
| 2 Horizontal friction | fm_circular_horizontal | 24 | 19 | 43 | Both friction directions, linked particles, distinct radii |
| 3 Conical surfaces | fm_circular_conical | 24 | 25 | 49 | Pendulum, sphere, cone, measured-period inverse problems |
| 4 Banked roads | fm_circular_banked | 24 | 0 | 24 | Signed friction, zero lower bound, no finite upper bound |
| 5 Multiple constraints | fm_circular_connected | 24 | 0 | 24 | Unequal tensions, feasible geometry; optional elasticity |
| 6 Vertical forces | fm_circular_vertical | 24 | 22 | 46 | General starting angle, signed radial force, inverse readings |
| 7 First events | fm_circular_events | 24 | 0 | 24 | Turning, slackness, limiting complete circles, asymptotic rod case |
| 8 Loss of contact | fm_circular_contact | 22 | 18 | 40 | Exterior/inside normals, finite endpoints, strict crest passage |
| 9 Subsequent flight | fm_circular_stages | 20 | 19 | 39 | Reachable release, signed tangent, first re-tension/ground |
| 10 Exam modelling | fm_circular_modelling | 20 | 0 | 20 | Peg radius, strength limits, inverse problems; optional impacts |
| **Total** | | **227** | **103** | **330** | |

### Acceptance results

The machine-readable aggregate is committed as [circular-owner-acceptance-20261208.json](circular-owner-acceptance-20261208.json). Raw screenshots, checksums, logs, dedicated QA-account fixtures and database exports remain in ignored local evidence, with no credentials in this report or Git.

| Gate | Actual result |
|---|---|
| Source integrity | All 81 retained source SHA-256 entries match; original files unchanged |
| Supplied mathematical QA | 3,535 assertions and 662 numerical/physical residual comparisons pass |
| Supplied prototype browser QA | 141 checks pass; separately tested in the native application below |
| Native regression suite | 89 tests pass, zero failures, including prior mechanics chapters, all new keys, physical units, symbolic equivalence, precision, strict/inclusive endpoints and SSR IDs/labels |
| Native version/progress regression suite | 19 tests pass, zero failures; 108 native tests overall |
| Native API | 46 study checks, 230 automatic questions, 100 written questions and 990 Hint/Solution/marking-guidance requests pass; zero errors |
| Native lesson browser matrix | 40 lesson views at 360/1280 px in light/dark, 184 accepted study submissions, worked solution available before checking; zero errors |
| Practice/Review journeys | 20 desktop/mobile flows across the ten lessons, all three modes, fresh variants, resume, Review and historical questions pass |
| Native exploration boundary matrix | Four viewport/theme combinations, ten explorers each, 41 checks per combination; keyboard/reset, physical termination, 4.5:1 text contrast and internal formula-overflow checks pass |
| Additional unit API regression | Valid squared-speed units accepted, wrong dimensions rejected, rounded speed with superscript SI powers accepted; three guest checks pass |
| SVG assets | All 47 new SVGs load and pass native asset checks; all visually reviewed; no raster/script/foreignObject content |
| Historical images | All 35 old assets retain exact stored and served SHA-256 bytes; no claim of converting those historical assets |
| A4 | All ten render on one page, contain searchable text and vector drawing, and pass page-bound checks and visual review |
| Preserved records | All 103 old canonical/import/version/part/lesson records and 21 protected table checksums match baseline |
| Test student | Previously correct historical answer, seen/evidence state and completed notes retained after both revisions; final authenticated readback only |
| Import safety | Initial 1.1.0: create 227, skip 103, update/retire zero. Corrective 1.1.1: create zero, update 20 new application labels, skip 310, retire zero. All 330 task identities and all 433 prior immutable versions preserved |
| Idempotence/security | Final 1.1.1 replay ALREADY_APPLIED: create/update/retire/lesson writes zero, skip 330. Students, unknown versions, downgrades and stale tokens denied |
| Production build | Node 22 Webpack, TypeScript and focused ESLint pass; artifact audit examines 34,025 files and excludes local fixtures, environment files and detected credentials |
| Diff hygiene | git diff --check passes; no unrelated chapter content modified |

### Completed local stages

| Stage | Commit |
|---|---|
| Source and preservation baseline | 4850abed |
| Lesson 1 | 126896cb |
| Lesson 2 | ffd27358 |
| Lesson 3 | 7d4fc79a |
| Lesson 4 | 7670af2b |
| Lesson 5 | 8dcf148a |
| Lesson 6 | f27d44ae |
| Lesson 7 | 7b2e5111 |
| Lesson 8 | 21146f73 |
| Lesson 9 | 135c832c |
| Lesson 10 | 206c3139 |
| Final chapter acceptance, supplements, physical-input/contrast fixes and documentation | Containing local acceptance commit |

**Remaining blocking issues: none found within this chapter.** Intentional limits: eight proof/justification parts require manual method marking; bounded symbolic equivalence covers the authored grammar, not arbitrary CAS identities. Existing historical assets are preserved rather than silently replaced. Production publication has not been performed. A future approved release must install retained 1.1.0 before 1.1.1 using the tested trusted maintenance path, normal backup, dry-run and receipt checks; it must not overwrite receipts or reset the live database.
