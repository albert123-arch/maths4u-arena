# Integration acceptance — Circular Motion

All checks below must pass in the native Arena repository before deployment. Local package tests are only evidence for the supplied assets.

## Syllabus mapping

| Outcome | Lessons | Acceptance |
|---|---|---|
| Angular speed and v=rω | 1 | Converts rpm/period/frequency, constant speed vs changing velocity |
| Radial acceleration | 1–5 | Correct inward resultant, true radius, no fictitious extra force in inertial diagram |
| Uniform horizontal motion | 2–5 | Rough disc, counterweight, cylinder, linked particles, conical pendulum, bowl, cone, smooth/rough bank, both friction directions and valid intervals |
| Energy-conserving vertical motion | 6–8 | General angle, energy and radial force, signed vs magnitude, extrema, complete circle, turning, slackness, loss of contact, endpoints |
| Combined assessment | 9–10 | Derive release before projectile; peg changes radius; clearly tagged Hooke's law / momentum prerequisites |

## Mathematical gates

- [ ] Every worked example's exact value matches the equation and units; no premature rounding.
- [ ] Radial resultant is not an extra force; arrows, normals and angles agree with the geometry.
- [ ] Disc friction can be inward, outward, zero. A lower squared-speed bound below zero becomes zero.
- [ ] Bank equation signs: down-bank positive; lower bound clamps to zero; upper denominator nonpositive means no finite upper bound in the ideal model.
- [ ] Two strings may have unequal tensions; negative required string tension invalidates the assumed configuration. Do not keep a taut geometry after slackening without derivation.
- [ ] Use actual stretched length for elastic string geometry. No tension below natural length.
- [ ] For vertical circles compare energy and force thresholds; k=2 is a marginal turn, k=5 a marginal complete circle, rod k=4 does not complete a finite-time revolution.
- [ ] Inside and outside contact have opposite normal directions; threaded wire can change force direction. Check geometric endpoints before any unreachable zero-force root.
- [ ] At free release use continuous tangent velocity, signed components, common height datum and new time origin. Check recontact/re-tension where relevant.
- [ ] Joined arc energy lower bound is strict for passing the crest, contact bound inclusive if marginal entry allowed.
- [ ] All exam part marks sum, method guidance is shown after attempt, and proof/justification receives manual marking guidance.

## Native integration and UI gates

- [ ] Inventory and backup current data; preserve existing stable question IDs, lesson routes/redirects, attempts and progress. Verify before/after with a test student account.
- [ ] Validate all JSON fields against actual schema; adapt field names without lossy conversion. Keep old valid questions; report exact deduplicated counts and skill coverage.
- [ ] All lesson headings, equations and tables render, including Greek letters, radical expressions, superscripts and inequalities; no raw LaTeX visible in ordinary lesson text.
- [ ] Re-use SVG only for matching geometry; label diagrams not to scale where appropriate. Verify every question image is reachable, unclipped and has useful alt text.
- [ ] 10 interactive modes: desktop, mobile, light/dark, keyboard access, accessible labels, reset; no NaN, invalid constraints or hidden overflow. Simulations stop at first feasible event.
- [ ] Run `qa/answer_checker_cases.json` through real checker; inspect exact equivalence, units, angles, numeric tolerance, interval inclusivity, case and direction. Do not use arbitrary `eval` on student strings.
- [ ] Correct answer remains hidden until check/reveal; wrong answers get method-specific feedback. Multi-part written mode preserves linked context; grade rubric separately from short answer.
- [ ] Cross-topic tasks marked clearly and link to prerequisites; core mastery gate does not require elastic/impact material.
- [ ] Test current and new content in Chrome and mobile viewport; check no broken routes or regressions in other chapters. Record actual results, unresolved issues and changed files. Deploy only after verification.
