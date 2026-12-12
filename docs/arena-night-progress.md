# Arena · Night run 2026-12-12

Base 84f72ede, origin/main 12ee9aca, branch codex/arena-night-20261212. See [plan](ARENA-NIGHT-PLAN-RU.md). Never infer release readiness from a local commit.

| Unit | State | Evidence and next action |
|---|---|---|
| N0 | local baseline | 3b3aa97f reconciles both histories. All paths changed upstream match the local Board checkpoint 57f87fe3 except the local Rotation feature and its log. No tree changes at merge. QA isolated on loopback port 33317. Thirteen table fingerprints in ignored .local/arena-night/before.log. Git fetch succeeded. Hostinger, backup and CI authority still require verification before release. |
| N1 | focused checks | Edge repeated four taps, one request. Question bank goes to /library. Field metrics and full timing matrix outstanding. Guest catalog checksums identical across all courses and four single courses. Three-run median all courses 2133 → 821 ms for courseCatalog in isolated QA. |
| N2 | focused checks | First card before navigation, deep links, history, course contents. FP1 3.7 Edge 375 and 1280 passed. Complete the role, draft, Board and course matrix in N9. |
| N3 | doing | b3cee394 is the N1/N2 checkpoint. Eight 1.2.1 revisions applied to isolated QA, 36 corrections, no change to twelve protected tables. Use 1.2.0 → 1.2.1 in order. 59fe3761 covers corrections. Two additive 1.2.2 revisions follow 1.2.1. Pilot sequences, 80 secondary links and the 124-lesson route check pass. Next complete the pedagogical classification and chapter checks, including use by staff. |
| N4 | doing | ee8ed0dc includes the pilot teaching sets. Added 39 chapter decisions plus 20 entrance questions. Full written A/B and mock papers remain. |
| N5 | inventory | Run python scripts/content/reconcile-0606-night.py. Reviewed 2,203 source positions and resolved 350 mixed references in the ignored local report. No ZIP import yet. Review model overlap, provenance, earlier selection, worked examples and controls before accepting content. |
| N6 | doing | b77c165d covers five lab diagrams. Added 50 pairs of data examples and checks in the active lesson layout, 12 static figures. Next inspect remaining legacy questions, print and chapter-specific lab extensions. |
| N7 | doing | a5184541 is the 9231 card checkpoint. Added 40 S1 data pairs, 11 SVGs, linked normal scales, histogram areas, spread, probability, selections and distributions. More lab and role checks pending. |
| N8 | doing | Disabled test-only owner simulation. Six synthetic tests and nine overview tests pass. No real grants, provider, keys or billing. No actual learner UI enabled. QA browser access not configured. |
| N9 | pending | Candidate acceptance, preservation, build. |
| N10 | pending | No push until acceptance and backup. |
