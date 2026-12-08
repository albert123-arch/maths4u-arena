# Checker requirements

Fixtures in `answer_checker_cases.json` describe proposed symbolic regressions, not executed production tests. All numerical values require tolerance compatible with the requested rounding. Use rational arithmetic or a CAS for exact forms, with domain-aware equality. Validate parsed expressions (no arbitrary execution).

- Accept `exp(-2*t)` and `e^(-2*t)` for the same exponential if `e` denotes Euler's constant in this chapter.
- Accept `atan(v/2)` and an unambiguous inverse tangent notation; do not interpret `tan^-1` as reciprocal tangent.
- Accept equivalent logarithms only where arguments are defined. Reject negative squared speeds and branches that contradict the specified direction.
- Check first-event constraints and exact versus limiting position; infinity is not a finite time.
