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
