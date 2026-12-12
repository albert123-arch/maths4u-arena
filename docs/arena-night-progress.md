# Arena · Night run 2026-12-12

Base 84f72ede, origin/main 12ee9aca, branch codex/arena-night-20261212. See [plan](ARENA-NIGHT-PLAN-RU.md). Never infer release readiness from a local commit.

| Unit | State | Evidence and next action |
|---|---|---|
| N0 | local baseline | 3b3aa97f reconciles both histories. All paths changed upstream match the local Board checkpoint 57f87fe3 except the local Rotation feature and its log. No tree changes at merge. QA isolated on loopback port 33317. Thirteen table fingerprints in ignored .local/arena-night/before.log. Git fetch succeeded. Hostinger, backup and CI authority still require verification before release. |
| N1 | focused checks | Edge repeated four taps, one request. Question bank goes to /library. Field metrics and full timing matrix outstanding. Guest catalog checksums identical across all courses and four single courses. Three-run median all courses 2133 → 821 ms for courseCatalog in isolated QA. |
| N2 | focused checks | First card before navigation, deep links, history, course contents. FP1 3.7 Edge 375 and 1280 passed. Complete the role, draft, Board and course matrix in N9. |
| N3 | doing | 15 FP1 hotspots now have separate core routes. Run node --import tsx scripts/content/arena-night-matrix.mts. 124 Pure lessons, 1696 tasks. Apply the two FP1 1.2.3 revisions AFTER 1.2.2. Guard tested on 1.2.0 siblings. |
| N4 | doing | Local papers and teacher access checked. 26 chapter tests, four 75-mark mocks, 13 delayed transfers. See arena-further-crossover.md and N9 for integrated acceptance. |
| N5 | doing | 1851d02d. Five 1.1.0 releases. Confirmed 1016 creates, zero retirements, 169 examples, ten tests and 350 links. Chapters 02–10 contain 443 published UID matches across 442 of 562 families. See 0606-previous-families.csv in the ignored night folder. |
| N6 | doing | b77c165d covers five lab diagrams. Added 50 pairs of data examples and checks in the active lesson layout, 12 static figures. Next inspect remaining legacy questions, print and chapter-specific lab extensions. |
| N7 | doing | a5184541 is the 9231 card checkpoint. Added 40 S1 data pairs, 11 SVGs, linked normal scales, histogram areas, spread, probability, selections and distributions. More lab and role checks pending. |
| N8 | doing | Disabled test-only owner simulation. Six synthetic tests and nine overview tests pass. No real grants, provider, keys or billing. No actual learner UI enabled. QA browser access not configured. |
| N9 | pending | Candidate acceptance, preservation, build. |
| N10 | pending | No push until acceptance and backup. |
