# Checker requirements

Fixtures in `answer_checker_cases.json` describe proposed symbolic regressions, not executed production tests. All numerical values require tolerance compatible with the requested rounding. Use rational arithmetic or a CAS for exact forms, with domain-aware equality. Validate parsed expressions (no arbitrary execution).

- Interpret `e` as restitution, not Euler's constant. Always check `0 <= e <= 1` where this variable represents restitution.
- Distinguish speed, signed velocity and direction. Preserve component order and quadrant; use 1 decimal place for a degree angle.
- Compare parameter intervals exactly, including strict bounds for catch-up and reversal. Reject out-of-range e and negative masses.
- Confirm all normal approach / separation checks; equal speeds with a positive gap do not imply another collision.
