# Acceptance checklist — Hooke’s Law

Do not mark an item passed until evidence is available in the native Arena environment.

## Coverage / pedagogy

- [ ] All official §3.4 requirements mapped to at least one lesson, worked example and assessed skill.
- [ ] Nine lessons present and correctly ordered; 15 diagnostic items accessible; core versus prerequisite/extension clearly distinguished.
- [ ] Elastic conical pendulum is assessed as core with §3.3 prerequisite. §3.5 differential equations and §3.6 collisions do not block §3.4 mastery.
- [ ] Formula booklet distinction accurate. Mark schemes clearly described as original/authored.
- [ ] Each existing valid exam item is mapped to a method taught in theory; missing worked examples are added before import completion.

## Mathematical QA

- [ ] Natural and actual lengths distinguished; half strings use half natural length with unchanged modulus; signs and active-set assumptions checked.
- [ ] String below natural length has zero tension and zero EPE; spring compression stores positive EPE; attached spring versus contact-only spring distinguished.
- [ ] Equilibrium solved by actual forces; tension not incorrectly equal to weight in dynamics. Static friction not set to its limit without justification.
- [ ] All energy equations include initial/final EPE and GPE, KE of relevant particles, and work against friction without double counting.
- [ ] Turning points, zero acceleration and slack boundaries differentiated. Each reported event is reachable and first where asked. Negative calculated KE is handled as infeasibility.
- [ ] For friction problems check starting direction, possible stopping, static feasibility after the stop, and whether the anchor has been reached.
- [ ] Orbit radii use actual stretched lengths, inward force equations, edge limits and friction inequalities. Two directional limits and zero lower bound handled.
- [ ] Numeric, symbolic and interval answers agree with worked solutions and units; proof/justification grading not treated as a final-answer check.
- [ ] Run `python qa/check_package.py` and `python qa/test_preview.py` after every revision. Compare outputs to recorded local results. Independently review the written answers after rendering; script counts are not a substitute for human content review.

## Integration / regression

- [ ] Native IDs and legacy aliases preserved, backup and reversible migration reviewed, no unrelated chapter changes.
- [ ] Existing valid questions retained; deduplication reported by exact wording and mathematical family. Variant allocation intentional; target count adjusted to real inventory.
- [ ] Correct rendering on desktop, tablet and mobile. Formulae use maths renderer; no broken escapes or truncated diagrams. Alt text and keyboard controls available. Solutions hidden initially.
- [ ] Run all fixture cases in `answer_checker_cases.json` through the actual production checker; add actual route and API tests. Verify exact forms, 3 s.f., angles to 1 d.p., equivalent expressions, signs, interval boundaries, and rejection of physically inadmissible alternatives.
- [ ] Native exam-mode total marks, rubric display and progress updates checked. Manual proof grading available or clearly flagged. No automatic award of full method marks from final answer alone.
- [ ] All nine labs function with zero/limiting cases; no non-finite values, misleading diagram geometry or out-of-domain continuation.
- [ ] Report final counts, retained/merged/removed items, test evidence, unresolved blockers and rollback method; no deploy before approval.
