# Further Mechanics owner chapters: Projectiles and Equilibrium

Date: 7 December 2026. Local integration only. No push, deployment or production writes.

## Stage 0 — inventory and acceptance

Read both supplied README.md and qa/ACCEPTANCE.md completely. The packages are intermediate authoring schemas, not native imports. Their exact source inputs and QA are retained under content/source/9231-mechanics (PDF review copies and redundant combined/bank-review documents stay in the owner directory). Only reviewed SVG geometry and the native public lesson DTO may reach learner pages; parameters, keys, source metadata and marking criteria stay behind their existing reveals.

Source baseline: .local/fm-owner-20261207/baseline-source.json. Projectiles 1.0.0 has 3 stable lessons and 51 questions (24 automatic, 27 written). Equilibrium 1.0.1 has 4 stable lessons and 80 questions (32 automatic, 48 written). Preserve all 131 existing questions verbatim and add immutable 1.1.0 editions. Preserve all 7 old topic IDs, routes, assignments and progress aliases. No retirement or progress reset is authorised.

The official [9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), verified 7 December 2026, is Version 5. Projectiles README's Version 3 attribution is stale. Printed page 24 specifies sections 3.1 and 3.2. [MF19 page 7](https://www.cambridgeinternational.org/Images/417318-list-of-formulae-and-statistical-tables.pdf) supplies the standard centroids. No bounding-parabola teaching, required centroid integration proof or 3D vector mechanics is introduced. Projectile lessons 7–8 are explicitly optional cross-topic work with prerequisites, separate from section 3.1 mastery.

Provided mathematical QA baseline: Projectiles 1,890 assertions passed; Equilibrium 2,869 assertions passed, including 325 independently model-derived answers. These do not replace review of lesson examples, mark criteria, native checking or physical validity.

## Execution order

Complete one lesson, its mathematics, native rendering/checking, illustration and explorer tests before the next. Record the local commit for each independently verified stage in Git history.

1. Projectiles: components; flight events; Cartesian trajectories; inverse angles/speed; direction/perpendicular impact; obstacles/inclines; meetings/rebounds (optional); combined mechanics (optional).
2. Projectiles full bank/deduplication and chapter acceptance gate.
3. Equilibrium: moments; beams/hinges; wires/arcs; laminas/sectors; solids; suspension; friction inequalities; sliding/toppling; combined modelling.
4. Equilibrium full bank/deduplication and chapter acceptance gate.
5. Final source QA, exact/symbolic/rounded checker contracts, hidden-answer tests, all native regression tests, Webpack build and isolated database import/replay/progress preservation. Desktop/mobile (360/1280), dark/light, keyboard and A4 review. Report actual question counts, all syllabus outcomes and remaining limitations.

## Release and rollback

Keep the preceding source/study editions and immutable versions available. Rehearse only in the existing loopback test database with an exact database-name allowlist and a protected-table baseline. Dry run must update zero existing questions and retire none; replay must be ALREADY_APPLIED with zero writes. Production remains unchanged. A later explicit release requires a fresh production backup and owner instruction. No changes to maths4u.sbs.

## Stage log

- Stage 0: package contracts, repository architecture, source hashes and native identity baseline recorded; supplied mathematical checks passed. Available storage before work: C 40.52 GiB, D 92.23 GiB. No application copy created.

- Projectiles lesson 1: complete owner components/downward-launch examples, a third physical-event example, both Your turn checks, independent Stop and Think, SVG and A4 integrated; 30 added questions. Ten focused native tests, TypeScript and focused ESLint pass. Safe exact/rounded physical descriptors are opt-in; historical questions retain their checker. Desktop/mobile app journeys remain a final release gate, not claimed from source rendering.

- Projectiles lesson 2: equal/unequal-level derivations, both height crossings, downward release and source examples verified independently; both Your turn checks, A4 and height-crossing explorer integrated. Eleven focused tests and focused ESLint pass. Added 32 questions (62 new so far; 113 including the retained bank). An apex rounding edge case was corrected before proceeding.

- Projectiles lesson 3: both complete Cartesian examples and elimination-of-angle proof retained, coefficient reconstruction independently verified, third example added, checks/A4/trajectory explorer integrated. Twelve focused tests pass. Source questions referring to "these components" now state their own numerical components in native presentation; original input bytes remain unchanged. Deduplication strips only known HTML tags, retaining mathematical inequalities. Total: 94 new plus 51 retained = 145.

- Projectiles lesson 4: all three inverse examples independently recalculated, both launch angles retained and classified at the target, admissible angle set and joint speed/angle checks integrated. Two-angle explorer rejects unreachable targets and consolidates a repeated root. Thirteen focused tests and focused ESLint pass. A TeX shorthand root denominator is grouped explicitly in generated display. Total 131 new + 51 retained = 182 questions.

- Projectiles lesson 5: three complete source examples verified; tangent direction, position-plus-gradient reconstruction and first normal impact are covered. Both signed/worded below-horizontal answers and time checks work. Added a dedicated normal-impact visualisation alongside tangent/chord comparison. Fourteen focused tests pass. Total 168 new + 51 retained = 219.

- Projectiles lesson 6: wall inequalities, fixed-angle minimum speed, finite-width interpretation and landing on a rising plane integrated. Wall paths stop on impact; below-plane launches produce an explicit invalid-flight state. Fifteen focused tests and focused ESLint pass. All twelve Your turn solutions in lessons 1–6 now include checked intermediate working rather than only the source answer key. Total 205 new + 51 retained = 256.

- Projectiles lesson 7: all delayed-launch and smooth-impact examples independently verified, including the leftward oblique rebound. Meeting checks compare both coordinates; floor rebound retains tangential speed at e=0 and e=1. All sections are explicitly optional cross-topic applications. Sixteen focused tests pass; 233 new + 51 retained = 284 questions.

- Projectiles lesson 8 and chapter integration: all three combined examples recalculated (energy release and zero-tension release included); 264 additions plus all 51 historical questions = 315 (80 MC, 140 SHORT, 95 WRITTEN). Fourteen entry checks and three separately marked mixed review problems are additional learning resources. All 24 source check solutions include working. Nineteen focused tests and three historical-edition tests pass; supplied QA 1,890 assertions, TypeScript and focused ESLint pass. Local database rehearsal creates 264, skips 51, updates/retires zero; all 21 protected tables and historical task/version hashes remain unchanged, repeat import writes zero. Native localhost API verifies 38 teaching/diagnostic checks, all 220 automatic and 95 written questions, and 945 help requests. Browser checks: 32 desktop/mobile light/dark views, 96 successful source checks and eight A4 routes. A second 32-view pass explicitly confirms new SVGs survive sanitisation and load. Found and fixed a missing bounded SVG allowlist and a JavaScript string escape that broke the direction explorer. New mechanics diagrams have scoped keyboard-operable enlargement for small labels; final widget and loaded-image print review remains in the final integration gate. No production requests or changes.

- Equilibrium lesson 1: signed component moments, free-body force table, independent force/moment conditions and both full Your turn solutions integrated. All source examples recalculated; third original oblique-force example, moment explorer, SVG and A4 added. Twenty-five additions plus all 80 historical questions = 105. Eight focused preservation/rendering/checker/model tests pass; native browser/database acceptance remains a chapter gate.

- Equilibrium lesson 2: Three source examples recalculated; full tension, hinge components and support feasibility checks, SVG, A4 and beam explorer integrated. Degree answers use independently supplied numeric targets while displayed derivations retain exact inverse-tangent notation. Nine focused tests pass; 55 additions plus 80 retained = 135 questions.

- Equilibrium lesson 3: All frame, D-wire and quarter-arc examples independently recalculated; line-density/half-angle distinctions, coordinate checking, complete solutions, SVG, A4 and density explorer integrated. Ten focused tests pass. 82 additions plus 80 retained = 162 questions; no duplicate prompts.

- Equilibrium lesson 4: Sector/arc distinction, density factors, signed area moments and contained-hole geometry reviewed; all examples and both coordinate checks independently recalculated. Eleven focused tests pass, including exact symbolic coordinates, diagram containment and boundary cases. 113 additions plus 80 retained = 193 questions.

- Equilibrium lesson 5: All MF19 references and seven independent calculations checked; source solids/frustum/cavity examples, exact symbolic checks, A4 and joined/removed solid explorer integrated. Twelve focused tests pass. 144 additions plus 80 retained = 224 questions.

- Equilibrium lesson 6: All three source examples and both angle checks independently verified. Body-fixed coordinates, arbitrary edge pivots and the neutral case are explicit. Rotated geometry uses the same centroid data as readouts. Absolute-value denominators are rendered as stacked fractions; revision TeX uses raw source strings. Thirteen focused tests pass; 173 additions plus 80 retained = 253 questions.

- Equilibrium lesson 7: All ladder, reversed friction and optional two-contact examples verified. Chained uppercase-parameter inequalities and interval units now work without weakening endpoint checks. Twenty focused tests pass. Required friction is kept distinct from its maximum. 202 additions plus 80 retained = 282 questions.

- Equilibrium lesson 8: Both candidate limits, reaction location, external-force moments and simultaneous onset verified independently. Native drawing freezes at first loss of static feasibility. Twenty-one focused tests pass. 235 additions plus 80 retained = 315 questions.

- Equilibrium lesson 9: All three complete exam-style worked examples retain their parts and authored method guidance. Added inverse-density, full-support intervals, composite stability and both final Your turn checks; all 15 entry diagnostics have separate solutions. Total 260 new plus 80 preserved = 340 questions, 61 new SVGs, 27 worked examples and nine native explorations. Twenty-six focused and historical tests pass. Full localhost/browser/database/build gates follow; no deployment.


## Native integration corrections before final gate

The first full Equilibrium API pass found a malformed hidden Your turn solution: a slash denominator containing an ungrouped bar accent became invalid TeX. It now uses explicit grouped fractions; native regression checks every hidden solution for KaTeX errors, not merely the presence of mathematical HTML. Native browser QA exposed an SVG title whose two JSX children caused React hydration failure and duplicate head IDs. The title now has a single string child. Added symmetric negative half-rounding tests, typed controls for solid/pivot selection, compact checkbox styling and individual Your turn hints.

The workstation also injects a Kaspersky script into HTTP browser pages. QA isolates that external head node in its own temporary browser context, without changing antivirus settings or app code. Test navigation keeps the actual loopback response (synthetic route fulfilment can trigger Chrome local-network access protection). Local dev hit its memory restart threshold; final app flows use the production build on loopback. No live-site or production write is part of this work.

The all-lesson browser gate also caught a diagram marker ID colliding with the beam-weight input. Marker IDs now have separate explicit suffixes; an SSR regression covers all 18 native exploration modes, their IDs and marker references before the final browser replay.

Projectile velocity arrows now share a fixed per-flight scale based on the greatest physical speed. This keeps the component diagram visible and inside its viewport at the upper speed/height settings; it does not alter the motion or numerical answers.

Visual review of all 61 supplied Equilibrium SVGs found four generic radius labels that did not use the corresponding question’s given parameter/value. Native copies now read a, 2a, 3a and 4 cm, respectively; the fractional block width is shown exactly as ⅔ m. The supplied raw SVGs remain unchanged. A regression protects these question/diagram correspondences. Model/pivot selectors now use separate labels, and entirely optional lessons show their actual optional duration rather than a zero-minute core block.


## Legacy skill mapping without moving saved work

Old topic groups combine methods that are separated in the new sequence (for example wire centroid plus suspension, or solid centroid plus toppling). Canonical question objects, question/topic IDs and task versions remain unchanged. In the native 1.1.0 presentation, the owner package's graduated practice leads; retained hybrid questions link to the specific later methods and appear in mixed practice where appropriate. Historical versions retain their original order. Existing resume IDs and drafts still resolve. Elastic-string applications link explicitly to the existing Hooke's law chapter and are not introduced as compulsory section 3.2 theory. The optional projectile applications link to the existing momentum/circular-motion/energy prerequisites. This maps the earlier skills into the new lessons without rewriting student attempts or assignments.


## Final visual correction: complete solutions first

The final practice screenshots exposed a presentation defect inherited from the shared help renderer: it prepended the short answer to a complete authored solution. Several Projectiles final answers were also plain Unicode formula text. A separate, deterministic display projection now typesets declared numerical/symbolic answers and exact inverse-angle quadratic coefficients. It also applies those formulae to the authored criteria. Only the new owner question IDs use the complete-solution-first reveal. Canonical package JSONs, task fingerprints, accepted answers and old lesson/question versions are unchanged. Added two regressions covering all displayed answers/solutions/criteria and the specific inverse-angle equation and wall inequality. The related native suite now passes 100 tests.

Local QA also found that the existing database clone had records for the 55 historical assets but no matching private files. Copied only those exact source bytes into its existing, validated private test-storage directory, without database writes or overwrites. All 55 files, including protected solution images, now pass HTTP and SHA-256 readback. No production storage was accessed.

Reproducible HTTP, full-lesson, practice/review/resume, explorer-boundary, SVG, legacy-asset and A4 harnesses are saved under `scripts/qa/mechanics-owner-*`; see `scripts/qa/README-mechanics-owner.md`. They are loopback-only and contain no database configuration, credentials or material tokens.


## Final chapter inventory and coverage

315 Projectiles questions = 51 retained + 264 additions: 80 MC, 140 SHORT, 95 WRITTEN. 340 Equilibrium questions = 80 retained + 260 additions: 90 MC, 150 SHORT, 100 WRITTEN. Total 655, including all 131 historical questions and 524 additions. Normalized full-prompt matching and parameter/model/answer matching found zero collisions; no source question was discarded. Intentional related variants remain grouped for fresh practice rather than being counted as duplicate records.

Projectiles has 24 worked examples (21 supplied plus three necessary native additions), 24 source Stop/Your Turn checks, 14 optional entry diagnostics, eight static teaching SVGs, nine native exploration modes and eight A4 sheets. Three separately marked mixed review problems are learning resources additional to the 315-question bank. Equilibrium has 27 worked examples (26 supplied plus one addition), 27 source checks, 15 optional diagnostics, all 61 supplied SVGs (nine teaching and 52 question illustrations), nine native explorations and nine A4 sheets. Historical images are preserved separately; they are not counted as new SVGs.

| Syllabus outcome / priority | Lessons and evidence |
|---|---|
| 3.1 model assumptions, signed component equations, position/velocity/speed | Components; flight events. Distinguishes launch-relative displacement and ground height; includes horizontal/downward/vertical and no-positive-flight cases. |
| Cartesian trajectory and inverse reconstruction | Cartesian trajectories; inverse problems. Complete elimination, coefficient recovery, unknown speed and both admissible unknown-angle roots. No bounding-parabola theory. |
| Direction at an event and normal impact | Direction lesson. Velocity components and tangent gradient are distinguished from the chord; perpendicular impact uses the actual impact velocity and first physical intersection. |
| Obstacles and inclined landing | Constraints lesson. Correct closed/open inequalities, wall/minimum-speed conditions, earlier impacts, and invalid below-plane launches. |
| Optional combined projectile mechanics | Meetings/rebounds and combined mechanics. Separate clocks, normal restitution, tangent release and subsequent free flight; existing prerequisite links. These lessons do not gate 3.1 core mastery. |
| 3.2 moment, weight at G, symmetry and equilibrium conditions | Moments and beams. Perpendicular arms, signed moments, force components, hinge reactions, admissible unilateral supports. |
| MF19 centroids and composite bodies | Wires, laminas and solids. Circular arcs versus sectors, triangular lamina, appropriate solid/shell references, line/area/volume densities, signed moments for holes/cavities, frustums and joined solids. No required integration proofs. |
| Suspension | Suspension lesson. Arbitrary pivot, body-fixed centroid, angle to the correct axis, stable G below the pivot and neutral case. |
| Contact, friction and stability | Contacts and toppling. Required friction versus its bound, sign reversal, contact feasibility, reaction location at the edge, independent sliding/toppling limits and simultaneous onset. No post-limit dynamic simulation. |
| Combined inverse and parameter modelling | Modelling lesson. Recover density/geometry/load parameters, exact coordinates, signed reactions and valid closed/open parameter intervals. Single rigid-body scope; no compulsory 3D vector mechanics. |

### Projectiles

| Lesson | Retained | Added | MC | SHORT | WRITTEN | Total |
|---|---:|---:|---:|---:|---:|---:|
| Projectile motion and components | 17 | 30 | 11 | 21 | 15 | 47 |
| Time of flight, range and maximum height | 0 | 32 | 9 | 15 | 8 | 32 |
| Cartesian equation of a trajectory | 17 | 32 | 11 | 21 | 17 | 49 |
| Unknown angles and initial speed | 0 | 37 | 10 | 17 | 10 | 37 |
| Velocity and direction of motion | 0 | 37 | 10 | 17 | 10 | 37 |
| Targets, obstacles and inclined planes | 0 | 37 | 10 | 17 | 10 | 37 |
| Multiple projectiles and rebounds | 17 | 28 | 10 | 19 | 16 | 45 |
| Combined mechanics and exam modelling | 0 | 31 | 9 | 13 | 9 | 31 |

### Equilibrium

| Lesson | Retained | Added | MC | SHORT | WRITTEN | Total |
|---|---:|---:|---:|---:|---:|---:|
| Moments and equilibrium conditions | 18 | 25 | 11 | 18 | 14 | 43 |
| Beams, hinges and support reactions | 0 | 30 | 9 | 15 | 6 | 30 |
| Centres of mass of rods and wires | 0 | 27 | 9 | 13 | 5 | 27 |
| Centres of mass of composite laminas | 21 | 31 | 11 | 21 | 20 | 52 |
| Centres of mass of composite solids | 17 | 31 | 11 | 21 | 16 | 48 |
| Suspension of rigid bodies | 0 | 29 | 9 | 14 | 6 | 29 |
| Contact forces and limiting friction | 24 | 29 | 11 | 21 | 21 | 53 |
| Sliding, toppling and stability | 0 | 33 | 9 | 17 | 7 | 33 |
| Advanced equilibrium and exam modelling | 0 | 25 | 10 | 10 | 5 | 25 |


## Lesson-stage commits

| Stage | Local commit |
|---|---|
| Source inventory and preservation baseline | e9741d0c |
| Projectiles 1–8, in order | b7ac421c, a08596a1, 8752f965, 8f7389f3, 985661c0, df37ba09, c3027289, c8db547b |
| Equilibrium 1–9, in order | cb656b6d, 01bb41c3, f95f7983, c5f29d9d, 6c74a5cf, eb57bf5b, 0afd62ae, fad0ca69, b6c33dec |
| Hydration/hidden formula/rounding corrections | 561cfdd7, 56b72a64 |
| Bounded velocity arrows, typeset hints, selectors/optional time, exact zero arms | 0703cefd, 100a9dea, 50bb1d96, 5c8baee0 |
| Given dimensions in SVG; retained hybrid-skill mapping | 63452342, 30c7498b |
| Complete-solution-first display, typeset final answers, reproducible QA harnesses | fed891a8 |

Each lesson stage includes its independent mathematics/checker/rendering/model tests. Full database and browser acceptance is additional to these stage checks. No commit in this task was pushed or deployed.


## Completed final acceptance

Application build: `fed891a8` (the subsequent acceptance commit changes documentation and one QA-only whitespace line). Both packages have passed the following on the final locally built application:

| Gate | Actual result |
|---|---|
| Supplied mathematics QA | Projectiles 1,890 assertions; Equilibrium 2,869, including 325 independently recomputed model answers. |
| Unchanged source preview tests | Projectiles 23 states; Equilibrium 83 checks. Browser-launch compatibility only is adapted for installed Chrome. |
| Native regression suite | 100 passed, zero failures/skips. Includes original neighbouring mechanics editions, content packages, exact answers and archive boundary regressions. |
| Native localhost checker and support | All 80 teaching/diagnostic checks; 460 automatic questions with correct, wrong and missing answers; 195 manual written items; 1,965 Hint/Solution/Guidance requests. Multipart guidance totals equal declared marks. |
| All-lesson browser acceptance | 68 views at 360 and 1280 px in light and dark modes, 204 successful source-check submissions, all worked-example steps/reveals. Zero page errors, duplicate IDs, missing open controls, KaTeX errors, failed images or page overflow. |
| Practice and review journeys | 34 desktop/mobile lesson journeys, each exercising MC, SHORT and WRITTEN, separate support panels, paper-completion gating, fresh variants, reload/resume and review. Representative automatic/written historical IDs still open and check. All 13 distinct prerequisite links return 200. |
| Native explorations | All 18 modes; 54 boundary/keyboard checks. Includes no real target, vertical/zero velocity, invalid wall/incline flight, restitution endpoints, invalid holes, lost support, reversed moments, suspension pivots, insufficient friction and simultaneous first limits. |
| Illustrations | All 69 new SVGs return valid SVG content, no raster/script payload; visual contact sheets reviewed. All 55 historical image/support files match original source and HTTP SHA-256. |
| A4 | All 17 final PDFs have one page, text inside page bounds, loaded vector diagrams and rendered mathematics; rendered sheets reviewed. |
| Types/build | TypeScript and ESLint pass. Node 22 Webpack/Hostinger build passes; artifact audit: 33,971 files, no private dotenv, test fixtures or detected credentials. |
| Preservation/replay | All 21 protected tables match the pre-import/pre-browser baseline; all 131 original task/version/content/lesson hashes and progress aliases preserved. Repeat import: ALREADY_APPLIED, create/update/retire/lesson changes all zero. |

Sanitized machine-readable result: `docs/audit/fm-owner-acceptance-20261207.json`. Detailed screenshots, PDFs and loopback API logs stay in `.local`, not in release files. Last measured free space: C 40.21 GiB, D 91.84 GiB. One canonical repository and one existing QA database were reused; no user program was closed.

No unresolved functional or mathematical defect was found in the completed checks. Proofs, derivations, sketches and method marks intentionally require teacher/self-assessment; an accepted final value is not full method credit. A later production release still requires separate owner approval and the existing backup/import procedure. The public site, private live archive, production progress and maths4u.sbs were not modified.
