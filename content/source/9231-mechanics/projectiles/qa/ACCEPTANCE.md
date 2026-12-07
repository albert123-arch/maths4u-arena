# Acceptance and regression checklist

## Mathematical correctness

- Use $g=10$ unless the question explicitly states otherwise. Horizontal acceleration is zero and signed upward vertical acceleration is $-g$. Ground height and displacement from launch are distinct.
- Equal-level range/time formulas only when appropriate; nonvertical trajectory equation requires nonzero horizontal velocity. For downward or horizontal launches from ground there may be no positive-time airborne flight. Maximum after downward release is the launch height.
- Every angle problem has a stated reference (above/below horizontal or to vertical). Use both roots when valid, check positive times, launch angle restrictions and earlier impacts. Confirm two-angle curves pass through the specified point using unrounded angles. No bounding parabola theory.
- Velocity slope is $dy/dx=v_y/v_x$; chord slope is not generally direction. Parallel/perpendicular conditions must use velocity at the event, not the initial direction. Perpendicular finite slopes multiply to -1; vertical direction uses components instead.
- In collision applications, resolve tangential and normal components; use restitution on the normal component only; start a new flight time. Never silently continue a trajectory through a barrier. At zero tension/circular release, carry forward tangent velocity; don't use circular motion equations in free flight.
- Compare every new numerical answer with independently recomputed full precision, review every derivation and manual item, check units and diagrams. This package provides local tests; source-code integration still needs a teacher and developer review.

## Answer-checker contract and examples

Parse via existing safe expression engine; never use arbitrary `eval`. Accept decimals, exact fractions and equivalent radicals for numeric answers where exact form isn't mandated. Compare rounded answers to the required precision, not a fixed tolerance for every magnitude. Accept extra correct digits when allowed, and do not accept mathematically wrong rounding. For a 3 s.f. expected value $v\ne0$, rounding unit is $10^{\lfloor\log_{10}|v|\rfloor-2}$; an answer at the correct rounded value or a more accurate equivalent should pass. Angle answers use 1 d.p. when stated; 45, 45.0 and 45° represent the same numerical degree value. For signed answers keep the sign. For explicitly described direction use angle + above/below field, or a signed equivalent (never accept an inverted direction).

| Case | Accept | Reject |
|---|---|---|
| $u=4\sqrt{10}$ m/s, 3 s.f. | `4*sqrt(10)`, `12.6`, `12.64911064` | `12.5`, `-12.6` |
| $T=\sqrt{61}/5-1/5$ s | `1.36`, `(sqrt(61)-1)/5` | `-1.76`, `1.3` |
| Angle set $45^\circ,71.6^\circ$ | either order, both entries | a single entry, duplicate entries |
| Signed angle $-18.4^\circ$ | `-18.4`, `18.4 below` if parsed to signed convention | `18.4 above` |
| Components $(12,-5)$ | labelled `(12,-5)` | `(-5,12)`, `(12,5)` |
| $y=x-x^2/16$ | `x*(1-x/16)`, `(-x^2+16*x)/16` | `x-x^2/8` |
| Closed interval $[45,71.6]$ degrees | equivalent inequality with inclusive endpoints | strict inequalities or missing endpoint |
| Manual show/derive | teacher/self-assessed written method | treating a copied final formula as full method credit |

For expressions with exact coefficient metadata, compare algebraic equivalence in the variable declared; if approximate coefficients allowed, compare each coefficient to the stated precision. Do not rely on evaluation at one sample point. Mark multipart questions using the written method criteria; show individual parts and total marks. Validate option uniqueness after rendering and number formatting. Do not allow students to see answer, marking, QA parameters or correct_index in the visible question UI before the appropriate reveal.

## Application QA

1. Baseline routes, counts, IDs and progress saved; old links and question IDs preserved after split.
2. All eight lesson views render; each worked example and Your Turn has a separate reveal and accurate answer.
3. All question modes work on desktop and mobile, with MathJax/KaTeX rendering, no overflow, no blank graphs, no console errors.
4. Verify seven explorers across range boundaries, including no real target solution, zero elapsed flight, downward launch, unreachable wall, launch below incline, $e=0$ and $e=1$.
5. Ensure cross-topic applications aren't prerequisites for passing the core chapter. Check locks/links and students' existing work.
6. Native build/lint/test green; teacher review of all authored marking criteria; final counts after deduplication. Record unresolved issues and do not deploy prematurely.
