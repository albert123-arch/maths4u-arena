# Momentum

Cambridge International Further Mathematics 9231 | Paper 3 | Section 3.6

Original Maths4U Arena student notes. For 2026–2027 examinations. Use $g=10\,\mathrm{m\,s^{-2}}$ unless stated otherwise.


# Lesson 1 — Momentum, Restitution and Direct Impacts



## Learning objectives
- Choose a signed axis and write the momentum and restitution equations.
- Interpret the final velocity signs and the limiting values of restitution.
- Distinguish conservation of momentum from conservation of kinetic energy.

## Key ideas
For isolated impacts of two smooth spheres the total linear momentum is conserved over the short collision; any external impulse in the direction considered must be negligible. If A lies to the left of B, take rightwards positive and require $u_A>u_B$ at contact. Newton's experimental law relates the speed of separation to the speed of approach, along the line of centres:
$$m_Au_A+m_Bu_B=m_Av_A+m_Bv_B,$$
$$v_B-v_A=e(u_A-u_B),\qquad 0\le e\le1.$$
Solve simultaneously; a negative result indicates motion leftwards. Check $v_B\ge v_A$ afterwards. Perfectly elastic means $e=1$ and KE is conserved for this isolated smooth impact. At $e=0$ the normal velocities agree immediately after impact; in a direct collision this gives the same signed velocity. Permanent sticking requires the appropriate physical assumption. Intermediate values of $e$ give kinetic energy loss for nonzero normal approach speed.

**Optional prerequisite: impulse.** The net impulse equals the change in momentum, $I=m(v-u)$ in one dimension. It helps explain why momentum is conserved for the isolated pair, but standalone impulse and contact-time calculations are not specified in §3.6. Do not make them a core assessment target.

**Common mistake:** using speed magnitudes in signed momentum equations or assuming that momentum of an individual sphere is conserved.

**Exam tip:** draw both spheres with the same positive direction before and after impact. Allow the algebra to determine direction.

![Lesson 1: Momentum, Restitution and Direct Impacts (schematic unless axes are numbered).](assets/lesson-01.png)

## Worked examples

### Example 1. Direct impact: same direction

Small smooth spheres A and B lie on a smooth horizontal line with A to the left. Their masses are 1 kg and 2 kg. Before impact their signed velocities (right positive) are 6 and 0 m/s. Restitution is $\frac{1}{5}$.

**(a)** Find the signed velocity of A after impact. [2]

**(b)** Find the signed velocity of B after impact. [2]

**(c)** Find the loss of kinetic energy. [2]

**(d)** Find the speed of separation after impact. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=6$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{6}{5},\ v_B=\frac{12}{5}$.

**Answer:** $\frac{6}{5}$ m/s (approximately 1.2 m/s)

**(b)** Take rightwards as positive. Momentum: $1v_A+2v_B=6$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{6}{5},\ v_B=\frac{12}{5}$.

**Answer:** $\frac{12}{5}$ m/s (approximately 2.4 m/s)

**(c)** Take rightwards as positive. Momentum: $1v_A+2v_B=6$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{6}{5},\ v_B=\frac{12}{5}$. Then use $\Delta E=\tfrac12m_A(u_A^2-v_A^2)+\tfrac12m_B(u_B^2-v_B^2)$.

**Answer:** $\frac{288}{25}$ J (approximately 11.5 J)

**(d)** The speed of approach is $u_A-u_B$; multiply by $e$.

**Answer:** $\frac{6}{5}$ m/s (approximately 1.2 m/s)


### Example 2. Head-on collision with signed velocities

Two small smooth spheres A (left) and B (right), of masses 2 kg and 1 kg, approach each other along a smooth horizontal line with speeds 3 and 1 m/s respectively. Restitution is $\frac{1}{4}$. Take rightwards positive.

**(a)** Find their initial total signed momentum. [2]

**(b)** Find the signed velocity of A after collision. [2]

**(c)** Find the signed velocity of B after collision. [2]

**(d)** Find the loss of kinetic energy. [2]

**Worked solution**

**(a)** Momentum is $m_Au_A+m_Bu_B$ with $u_B<0$.

**Answer:** $5$ kg m/s

**(b)** Take rightwards as positive. Momentum: $2v_A+1v_B=5$. Restitution: $v_B-v_A=1$. Solving gives $v_A=\frac{4}{3},\ v_B=\frac{7}{3}$.

**Answer:** $\frac{4}{3}$ m/s (approximately 1.33 m/s)

**(c)** Take rightwards as positive. Momentum: $2v_A+1v_B=5$. Restitution: $v_B-v_A=1$. Solving gives $v_A=\frac{4}{3},\ v_B=\frac{7}{3}$.

**Answer:** $\frac{7}{3}$ m/s (approximately 2.33 m/s)

**(d)** Take rightwards as positive. Momentum: $2v_A+1v_B=5$. Restitution: $v_B-v_A=1$. Solving gives $v_A=\frac{4}{3},\ v_B=\frac{7}{3}$. Square each velocity and use the corresponding mass.

**Answer:** $5$ J


## Stop & Think

When $e=0$ in a smooth oblique impact, which statement is necessarily true?

**Reveal:** Normal velocities agree immediately after impact..

## Your Turn

A sphere of mass 3 kg moves right at 5 m/s towards a stationary sphere of mass 3 kg on a smooth horizontal line. The coefficient of restitution is 1.

**(a)** Find the signed velocity of the first sphere after impact. [2]

**(b)** Find the signed velocity of the second sphere after impact. [2]


**Check your working**

(a) Take rightwards as positive. Momentum: $3v_A+3v_B=15$. Restitution: $v_B-v_A=5$. Solving gives $v_A=0,\ v_B=5$.

**Answer:** $0$ m/s

(b) Take rightwards as positive. Momentum: $3v_A+3v_B=15$. Restitution: $v_B-v_A=5$. Solving gives $v_A=0,\ v_B=5$.

**Answer:** $5$ m/s

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 2 — Unknown Parameters and Energy Loss



## Learning objectives
- Recover mass ratios, restitution and unknown velocities.
- Derive ranges for reversal, rest and same-direction motion.
- Compare kinetic energies and verify physical parameter domains.

## Key ideas
Solving the two direct-impact equations gives
$$v_A=\frac{m_Au_A+m_Bu_B-m_Be(u_A-u_B)}{m_A+m_B},\qquad v_B=v_A+e(u_A-u_B).$$
For B initially stationary with mass $km_A$ and A moving right at $u>0$,
$$v_A=\frac{1-ke}{1+k}u,\qquad v_B=\frac{1+e}{1+k}u.$$
Since $1+k>0$, A reverses if $ke>1$, comes to rest if $ke=1$, and continues forwards if $ke<1$. Always intersect a parameter condition with $0\le e\le1$ and positive mass. A strict inequality for reversal excludes the zero-velocity endpoint.

Energy loss is $\Delta E=E_{before}-E_{after}$ with $E=\sum \frac12m_i|\mathbf v_i|^2$. An optional algebraic check for direct impacts is
$$\Delta E=\frac12\frac{m_A m_B}{m_A+m_B}(1-e^2)(u_A-u_B)^2.$$
It follows by solving the two equations and expanding the two total energies. Students need not memorise it. It is useful for inverse energy problems: first write the appropriate equation and retain the root in the physical range. Use exact values until rounding.

**Common mistake:** treating a fraction of KE lost as a fraction of speed lost.

**Exam tip:** for an unknown mass use the conservation equation before substituting a measured signed velocity; check positivity and whether separation occurs.

![Lesson 2: Unknown Parameters and Energy Loss (schematic unless axes are numbered).](assets/lesson-02.png)

## Worked examples

### Example 1. Parameter range for reversal

A small sphere of mass 1 kg strikes a stationary smooth sphere of mass 2 kg directly on a smooth horizontal line. Its initial velocity is 4 m/s to the right. Let $e$ be the coefficient of restitution.

**(a)** Find the signed final velocity of the incident sphere in terms of $e$. [3]

**(b)** Find the signed final velocity of the target sphere in terms of $e$. [3]

**(c)** Find the value of $e$ for which the incident sphere comes to rest. Give an exact answer. [2]

**(d)** State and justify the range of $e$ for which the incident sphere reverses. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=4 e$. Solving gives $v_A=\frac{4}{3} - \frac{8 e}{3},\ v_B=\frac{4 e}{3} + \frac{4}{3}$.

**Answer:** $\frac{4}{3} - \frac{8 e}{3}$ m/s

**(b)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=4 e$. Solving gives $v_A=\frac{4}{3} - \frac{8 e}{3},\ v_B=\frac{4 e}{3} + \frac{4}{3}$.

**Answer:** $\frac{4 e}{3} + \frac{4}{3}$ m/s

**(c)** The numerator of $v_A$ vanishes, hence $e=m_A/m_B$.

**Answer:** $\frac{1}{2}$

**(d)** Require $v_A<0$ with positive denominator.

Solve the numerator inequality and intersect with $0\leq e\leq1$.

$\frac{1}{2}<e\leq1$.


### Example 2. Energy loss and inverse restitution

A sphere of mass 1 kg collides directly with a stationary sphere of mass 2 kg at speed 4 m/s. The fraction of initial kinetic energy lost is exactly $\frac{16}{25}$.

**(a)** Derive the energy-loss fraction in terms of $e$. [4]

**(b)** Find the coefficient of restitution. Give an exact answer. [2]

**(c)** Find the signed velocity of A after impact. [2]

**(d)** Find the signed velocity of B after impact. [2]

**Worked solution**

**(a)** Solve the momentum and restitution equations for $v_A,v_B$.

$v_A=u(m_A-em_B)/(m_A+m_B)$ and $v_B=u m_A(1+e)/(m_A+m_B)$.

Substitute both into $1-E_{after}/E_{before}$.

Expand and simplify to the stated fraction.

$\frac{m_B}{m_A+m_B}(1-e^2)$.

**(b)** The fraction is $m_B(1-e^2)/(m_A+m_B)$; substitute and take the non-negative root.

**Answer:** $\frac{1}{5}$

**(c)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=\frac{4}{5}$. Solving gives $v_A=\frac{4}{5},\ v_B=\frac{8}{5}$.

**Answer:** $\frac{4}{5}$ m/s (approximately 0.8 m/s)

**(d)** Take rightwards as positive. Momentum: $1v_A+2v_B=4$. Restitution: $v_B-v_A=\frac{4}{5}$. Solving gives $v_A=\frac{4}{5},\ v_B=\frac{8}{5}$.

**Answer:** $\frac{8}{5}$ m/s (approximately 1.6 m/s)


### Example 3. Recover a mass from measured signed velocities

A sphere A of mass 1 kg moves at 6 m/s towards stationary sphere B of unknown mass. Immediately after a direct collision on a smooth line the signed velocities of A and B are $\frac{6}{5}$ and $\frac{12}{5}$ m/s, right positive.

**(a)** Find the mass of B. [2]

**(b)** Find restitution. Give an exact answer. [2]

**(c)** Find total kinetic energy after the impact. [2]

**(d)** Find the loss of kinetic energy. [2]

**Worked solution**

**(a)** $m_B=m_A(u_A-v_A)/v_B$, and $v_B>0$.

**Answer:** $2$ kg

**(b)** $e=(v_B-v_A)/u_A$.

**Answer:** $\frac{1}{5}$

**(c)** $E_f=(m_Av_A^2+m_Bv_B^2)/2$.

**Answer:** $\frac{162}{25}$ J (approximately 6.48 J)

**(d)** $\Delta E=m_Au_A^2/2-E_f$.

**Answer:** $\frac{288}{25}$ J (approximately 11.5 J)


## Stop & Think

Which is a necessary physical check when solving for an unknown mass?

**Reveal:** Mass is strictly positive..

## Your Turn

A sphere A of mass 2 kg moves at 7 m/s towards stationary sphere B of unknown mass. Immediately after a direct collision on a smooth line the signed velocities of A and B are $\frac{28}{25}$ and $\frac{98}{25}$ m/s, right positive.

**(a)** Find the mass of B. [2]

**(b)** Find restitution. Give an exact answer. [2]


**Check your working**

(a) $m_B=m_A(u_A-v_A)/v_B$, and $v_B>0$.

**Answer:** $3$ kg

(b) $e=(v_B-v_A)/u_A$.

**Answer:** $\frac{2}{5}$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 3 — Direct and Oblique Impacts with Fixed Surfaces



## Learning objectives
- Resolve an incident velocity parallel and perpendicular to a smooth fixed surface.
- Apply restitution only to the normal component.
- Reconstruct speed, direction and kinetic energy loss; distinguish angles from wall and normal.

## Key ideas
Take the unit normal towards the wall and a tangent parallel to the surface. If the incident normal component is positive, the outgoing components are
$$v_n=-e u_n,\qquad v_t=u_t.$$
The sphere alone does not conserve normal momentum: the fixed wall supplies an external impulse. Smoothness implies the tangential component is unchanged. The rebound speed is $\sqrt{e^2u_n^2+u_t^2}$ and KE loss is $\tfrac12m(1-e^2)u_n^2$.

When acute angles $\alpha,\beta$ are measured **from the wall**, $u_n=u\sin\alpha$ and $|u_t|=u\cos\alpha$. Thus $\tan\beta=e\tan\alpha$. When measured **from the normal**, the ratio is reversed: $\tan\beta=\tan\alpha/e$ for $e>0$. At $e=0$ the outgoing normal is zero; if the tangent is nonzero, the sphere moves along the surface, with angle $90^\circ$ from the normal. For a direct impact with $e=0$ the final velocity is zero.

For a 90-degree deflection, incoming and outgoing vectors are perpendicular: $-eu_n^2+u_t^2=0$. Confirm the obtained restitution lies in $[0,1]$.

**Common mistake:** multiplying the entire velocity by $e$ in an oblique collision.

**Exam tip:** label angles in the sketch; use the requested reference line, not whichever angle the calculator initially gives.

![Lesson 3: Direct and Oblique Impacts with Fixed Surfaces (schematic unless axes are numbered).](assets/lesson-03.png)

## Worked examples

### Example 1. Oblique rebound: normal and tangent

A smooth sphere of mass 1 kg strikes a fixed smooth vertical wall. Its velocity components towards and parallel to the wall are 5 m/s and 2 m/s respectively. Restitution is $\frac{1}{5}$.

**(a)** Find the signed normal velocity afterwards, positive towards the wall. [2]

**(b)** Find its rebound speed. [2]

**(c)** Find the acute angle its rebound path makes with the wall. [2]

**(d)** Find the loss of kinetic energy. [2]

**Worked solution**

**(a)** $v_n=-eu_n$.

**Answer:** $-1$ m/s

**(b)** $v=\sqrt{(eu_n)^2+u_t^2}$.

**Answer:** $\sqrt{5}$ m/s (approximately 2.24 m/s)

**(c)** $\beta=\tan^{-1}(eu_n/u_t)$, in degrees.

**Answer:** 26.6°

**(d)** $\Delta E=m u_n^2(1-e^2)/2$.

**Answer:** $12$ J


### Example 2. Rebound angles measured from the normal

A smooth sphere approaches a fixed smooth wall with normal component 3 m/s and tangential component 2 m/s. Immediately after impact its component away from the wall is $\frac{3}{5}$ m/s.

**(a)** Find the coefficient of restitution. Give an exact answer. [2]

**(b)** Find the ratio of final speed to initial speed. Give an exact answer. [2]

**(c)** Find the angle of incidence measured from the normal. [2]

**(d)** Find the angle of rebound measured from the normal. [2]

**Worked solution**

**(a)** $e=|v_n|/u_n$.

**Answer:** $\frac{1}{5}$

**(b)** $v/u=\sqrt{u_t^2+e^2u_n^2}/\sqrt{u_t^2+u_n^2}$.

**Answer:** $\frac{\sqrt{1417}}{65}$

**(c)** $\alpha=\tan^{-1}(u_t/u_n)$.

**Answer:** 33.7°

**(d)** $\beta=\tan^{-1}(u_t/(eu_n))$.

**Answer:** 73.3°


## Stop & Think

For incidence and rebound angles measured from the wall surface, the correct relation is…

**Reveal:** $\tan\beta=e\tan\alpha$.

## Your Turn

A smooth sphere approaches a fixed smooth wall with normal component 4 m/s and tangential component 3 m/s. Immediately after impact its component away from the wall is $\frac{8}{5}$ m/s.

**(a)** Find the coefficient of restitution. Give an exact answer. [2]

**(b)** Find the ratio of final speed to initial speed. Give an exact answer. [2]


**Check your working**

(a) $e=|v_n|/u_n$.

**Answer:** $\frac{2}{5}$

(b) $v/u=\sqrt{u_t^2+e^2u_n^2}/\sqrt{u_t^2+u_n^2}$.

**Answer:** $\frac{17}{25}$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 4 — Oblique Impacts of Two Smooth Spheres



## Learning objectives
- Identify the line of centres at the instant of contact.
- Apply momentum and restitution along the line of centres.
- Preserve each sphere's tangential component and reconstruct full outgoing velocities.

## Key ideas
Let the normal axis point from A to B and take a perpendicular tangent axis. An impact is possible only if the normal closing speed $u_{An}-u_{Bn}$ is positive. For smooth spheres the impulse is along the normal, so
$$m_Au_{An}+m_Bu_{Bn}=m_Av_{An}+m_Bv_{Bn},$$
$$v_{Bn}-v_{An}=e(u_{An}-u_{Bn}),$$
$$v_{At}=u_{At},\qquad v_{Bt}=u_{Bt}.$$
Use a table of signed components. If B was stationary it has zero tangential component afterwards; if both were moving, both tangents must be carried through separately.

| Sphere | Before (normal, tangent) | After (normal, tangent) |
|---|---|---|
| A | $(u_{An},u_{At})$ | $(v_{An},u_{At})$ |
| B | $(u_{Bn},u_{Bt})$ | $(v_{Bn},u_{Bt})$ |

For each sphere, speed is the square root of the sum of squared components. To find direction, use the correct quadrant: a negative normal component and positive tangent means an angle between 90 and 180 degrees from the positive normal. A deflection is the smaller angle between the two nonzero velocity vectors, not automatically the final direction angle.

**Common mistake:** using the full incident speeds in the restitution law, or discarding the tangential KE when finding total energy after impact.

**Exam tip:** the 2027 specimen mark scheme rewards the normal momentum equation, restitution, solved components, unchanged tangent and reconstructed speed separately. Show these steps, even for a given final result.

![Lesson 4: Oblique Impacts of Two Smooth Spheres (schematic unless axes are numbered).](assets/lesson-04.png)

## Worked examples

### Example 1. Both spheres initially moving

Two smooth spheres A and B of masses 1 and 2 kg collide on a smooth plane. Relative to normal A-to-B and perpendicular tangent axes, their initial velocity components are $(5,1)$ and $(-1,-2)$ m/s. Restitution is $\frac{1}{5}$.

**(a)** Find the signed normal velocity of A after impact. [2]

**(b)** Find the signed normal velocity of B after impact. [2]

**(c)** Find the speed of A after impact. [2]

**(d)** Find the speed of B after impact. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=3$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{1}{5},\ v_B=\frac{7}{5}$.

**Answer:** $\frac{1}{5}$ m/s (approximately 0.2 m/s)

**(b)** Take rightwards as positive. Momentum: $1v_A+2v_B=3$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{1}{5},\ v_B=\frac{7}{5}$.

**Answer:** $\frac{7}{5}$ m/s (approximately 1.4 m/s)

**(c)** Take rightwards as positive. Momentum: $1v_A+2v_B=3$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{1}{5},\ v_B=\frac{7}{5}$. Use $v_A=\sqrt{v_{An}^2+u_{At}^2}$.

**Answer:** $\frac{\sqrt{26}}{5}$ m/s (approximately 1.02 m/s)

**(d)** Take rightwards as positive. Momentum: $1v_A+2v_B=3$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{1}{5},\ v_B=\frac{7}{5}$. Use $v_B=\sqrt{v_{Bn}^2+u_{Bt}^2}$.

**Answer:** $\frac{\sqrt{149}}{5}$ m/s (approximately 2.44 m/s)


### Example 2. Deflection and angle quadrants

A smooth sphere A of mass 1 kg with normal and tangent components $(6,2)$ m/s strikes stationary smooth sphere B of mass 2 kg. The positive normal is A-to-B, and restitution is $\frac{1}{5}$. Both move on a smooth horizontal plane.

**(a)** Find the signed final normal velocity of A. [2]

**(b)** Find the direction of A after impact, anticlockwise from the positive normal axis. [2]

**(c)** Find its angle of deflection. [2]

**(d)** Find the speed of A afterwards. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=6$. Restitution: $v_B-v_A=\frac{6}{5}$. Solving gives $v_A=\frac{6}{5},\ v_B=\frac{12}{5}$.

**Answer:** $\frac{6}{5}$ m/s (approximately 1.2 m/s)

**(b)** Its final vector is $(\frac{6}{5},2)$; use the angle in the correct quadrant.

**Answer:** 59.0°

**(c)** Subtract $\tan^{-1}(u_t/u_n)$ from the final direction angle.

**Answer:** 40.6°

**(d)** $v_A^2=v_{An}^2+u_{At}^2$.

**Answer:** $\frac{2 \sqrt{34}}{5}$ m/s (approximately 2.33 m/s)


## Stop & Think

If normal velocity is negative and tangential velocity positive, the direction measured anticlockwise from the positive normal is…

**Reveal:** in quadrant II.

## Your Turn

A smooth sphere A of mass 2 kg with normal and tangent components $(7,3)$ m/s strikes stationary smooth sphere B of mass 3 kg. The positive normal is A-to-B, and restitution is $\frac{2}{5}$. Both move on a smooth horizontal plane.

**(a)** Find the signed final normal velocity of A. [2]

**(b)** Find the direction of A after impact, anticlockwise from the positive normal axis. [2]


**Check your working**

(a) Take rightwards as positive. Momentum: $2v_A+3v_B=14$. Restitution: $v_B-v_A=\frac{14}{5}$. Solving gives $v_A=\frac{28}{25},\ v_B=\frac{98}{25}$.

**Answer:** $\frac{28}{25}$ m/s (approximately 1.12 m/s)

(b) Its final vector is $(\frac{28}{25},3)$; use the angle in the correct quadrant.

**Answer:** 69.5°

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 5 — Advanced Oblique Impact Problems



## Learning objectives
- Translate geometrical conditions and energy ratios into equations.
- Find unknown parameters, deflections and outgoing directions.
- Reject roots incompatible with the impact model.

## Key ideas
First solve the normal collision system, often symbolically. Tangential components are unchanged. Then translate the extra condition using the complete outgoing vectors $\mathbf p=(p_n,p_t)$, $\mathbf q=(q_n,q_t)$.

| Condition | Equation / check |
|---|---|
| A moves perpendicular to line of centres | $p_n=0$, $p_t\ne0$ |
| A comes to rest | $p_n=p_t=0$ |
| Directions perpendicular | $p_nq_n+p_tq_t=0$; both vectors nonzero |
| Parallel directions | $p_nq_t-p_tq_n=0$; positive dot product if same direction |
| Equal speeds | $p_n^2+p_t^2=q_n^2+q_t^2$ |
| Equal kinetic energies | $m_A(p_n^2+p_t^2)=m_B(q_n^2+q_t^2)$ |

For a stationary target of mass $km_A$, the outgoing normal velocities are $u_n(1-ke)/(1+k)$ and $u_n(1+e)/(1+k)$. The tangential velocity of the incident sphere need not vanish. Consequently its normal reversal is not the same as reversing its complete direction. If an unknown tangent is found by taking a square root, choose the sign specified by the geometry; otherwise report all feasible possibilities.

**Common mistake:** equating kinetic energies without masses, or treating a negative normal component as a 180-degree deflection.

**Exam tip:** for symbolic problems, combine the extra condition with the admissible ranges before discarding any roots. Explain why rejected roots are inadmissible.

![Lesson 5: Advanced Oblique Impact Problems (schematic unless axes are numbered).](assets/lesson-05.png)

## Worked examples

### Example 1. Perpendicular deflection at a wall

A smooth sphere of mass 1 kg approaches a fixed smooth wall with positive normal component 5 m/s towards the wall and tangential component 1 m/s. It rebounds at right angles to its incident direction.

**(a)** Derive the restitution in terms of the two incident components. [3]

**(b)** Find $e$. Give an exact answer. [2]

**(c)** Find the speed after impact. [2]

**(d)** Find the loss of kinetic energy. [2]

**Worked solution**

**(a)** Final components are $(-eu_n,u_t)$.

Perpendicular directions imply $-eu_n^2+u_t^2=0$.

Rearrange and use $0\leq e\leq1$.

$e=(u_t/u_n)^2$.

**(b)** Substitute the given components in $e=u_t^2/u_n^2$.

**Answer:** $\frac{1}{25}$

**(c)** $v=\sqrt{e^2u_n^2+u_t^2}$.

**Answer:** $\frac{\sqrt{26}}{5}$ m/s (approximately 1.02 m/s)

**(d)** Use $m u_n^2(1-e^2)/2$.

**Answer:** $\frac{312}{25}$ J (approximately 12.5 J)


### Example 2. Equal outgoing kinetic energies

Smooth sphere A of mass $m$ strikes stationary smooth sphere B of mass $3m$ obliquely. The incoming normal component of A is 6 m/s and its tangential component is positive. Restitution is $\frac{3}{7}$. Their final kinetic energies are equal.

**(a)** Find the signed final normal component of A. [2]

**(b)** Find the final speed of B. [2]

**(c)** Find the tangential component of A. [2]

**(d)** Find the speed of A after the collision. [2]

**Worked solution**

**(a)** $v_{An}=u_n(1-3e)/4$.

**Answer:** $- \frac{3}{7}$ m/s (approximately -0.429 m/s)

**(b)** $v_B=u_n(1+e)/4$.

**Answer:** $\frac{15}{7}$ m/s (approximately 2.14 m/s)

**(c)** $m(v_{An}^2+u_t^2)=3m v_B^2$; choose the positive root.

**Answer:** $\frac{3 \sqrt{74}}{7}$ m/s (approximately 3.69 m/s)

**(d)** $v_A^2=3v_B^2$.

**Answer:** $\frac{15 \sqrt{3}}{7}$ m/s (approximately 3.71 m/s)


### Example 3. Perpendicular outgoing directions of two spheres

Two smooth spheres A and B of masses $m$ and $2m$ collide obliquely. A’s normal and tangent velocity components are $(7,2)$ m/s. B has zero normal velocity and an unknown positive tangential velocity. The normal points from A to B. Restitution is $\frac{5}{8}$. The outgoing directions are perpendicular.

**(a)** Find the signed normal velocity of A after impact. [2]

**(b)** Find the normal velocity of B after impact. [2]

**(c)** Find B’s initial tangential velocity. [2]

**(d)** Find the final speed of B. [2]

**Worked solution**

**(a)** $v_{An}=u_n(1-2e)/3$.

**Answer:** $- \frac{7}{12}$ m/s (approximately -0.583 m/s)

**(b)** $v_{Bn}=u_n(1+e)/3$.

**Answer:** $\frac{91}{24}$ m/s (approximately 3.79 m/s)

**(c)** $v_{An}v_{Bn}+u_{At}u_{Bt}=0$; solve for $u_{Bt}$.

**Answer:** $\frac{637}{576}$ m/s (approximately 1.11 m/s)

**(d)** $v_B=\sqrt{v_{Bn}^2+u_{Bt}^2}$.

**Answer:** $\frac{2275}{576}$ m/s (approximately 3.95 m/s)


## Stop & Think

Which relationship characterises perpendicular nonzero outgoing vectors $(a,b)$ and $(c,d)$?

**Reveal:** $ac+bd=0$.

## Your Turn

Two smooth spheres A and B of masses $m$ and $2m$ collide obliquely. A’s normal and tangent velocity components are $(8,3)$ m/s. B has zero normal velocity and an unknown positive tangential velocity. The normal points from A to B. Restitution is $\frac{3}{4}$. The outgoing directions are perpendicular.

**(a)** Find the signed normal velocity of A after impact. [2]

**(b)** Find the normal velocity of B after impact. [2]


**Check your working**

(a) $v_{An}=u_n(1-2e)/3$.

**Answer:** $- \frac{4}{3}$ m/s (approximately -1.33 m/s)

(b) $v_{Bn}=u_n(1+e)/3$.

**Answer:** $\frac{14}{3}$ m/s (approximately 4.67 m/s)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 6 — Successive Impacts in One Dimension



## Learning objectives
- Update velocities after each pairwise collision and after wall rebounds.
- Determine the next event from current gaps and closing speeds.
- Derive conditions for further collisions and no further collisions.

## Key ideas
Use a timeline. Immediately after one collision, record the positions and signed velocities of all bodies. Between events on a smooth horizontal line, velocities are constant. For A behind B, the surface gap is $d=x_B-x_A-r_A-r_B$ if finite radii are specified. If $v_A>v_B$, the next possible time is $d/(v_A-v_B)$; if the gap is positive and closing speed is zero or negative, there is no catch-up. For negligible-size particles the gap is the coordinate difference. At a wall, a finite sphere's centre is a radius from the surface at contact.

Compare all positive candidate event times and use the earliest one. Recompute them after the event. A second collision must actually be possible; a time with negative duration is not an event. Do not assume all three spheres collide simultaneously. If a question specifies a sequence, check the relevant separation conditions rather than applying conservation of momentum to the wrong pair.

When B rebounds from a wall and both A and B move left, B catches A only if its leftward speed is strictly greater (given a positive gap and no other intervening wall). Equality of speeds gives no new collision. Intersect all conditions with $0\le e\le1$.

**Common mistake:** using the original separation after one of the spheres has already moved.

**Exam tip:** keep a table of positions, signed velocities and elapsed times at each event; use a strict inequality for catch-up.

![Lesson 6: Successive Impacts in One Dimension (schematic unless axes are numbered).](assets/lesson-06.png)

## Worked examples

### Example 1. Sphere–wall–sphere timing

Two small smooth spheres of equal mass collide directly on a smooth line at O. A approaches stationary B with speed 5 m/s to the right. Restitution between them is $\frac{1}{5}$. A wall is 3 m to the right of O; B rebounds with restitution $\frac{1}{4}$. Neglect sphere radii for the distance calculation.

**(a)** Find the speed of B immediately after the first collision. [2]

**(b)** Find the time from first impact until B strikes the wall. [2]

**(c)** Find the time from B’s wall impact until it next strikes A. [2]

**(d)** Find the distance from the wall of the second A–B collision. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+1v_B=5$. Restitution: $v_B-v_A=1$. Solving gives $v_A=2,\ v_B=3$.

**Answer:** $3$ m/s

**(b)** $t_1=D/v_B$.

**Answer:** $1$ s

**(c)** The gap is $1$ m. B now has velocity $- \frac{3}{4}$ and A velocity $2$. Divide by $v_A-v_B$.

**Answer:** $\frac{4}{11}$ s (approximately 0.364 s)

**(d)** $s=|v_B^{\prime}|\Delta t$ with the second-stage time.

**Answer:** $\frac{3}{11}$ m (approximately 0.273 m)


### Example 2. Parameter range for another collision

A sphere of mass $m$ strikes stationary sphere B of mass $2m$ directly on a smooth horizontal line, with speed 5 m/s. Restitution is $e$. B subsequently rebounds from a fixed wall to its right with restitution $\frac{1}{10}$. Assume no other barriers are present. In the catch-up analysis, consider only values of $e$ for which A reverses at the first impact.

**(a)** Find the signed velocity of A after the first collision in terms of $e$. [3]

**(b)** Find the signed velocity of B after the wall rebound in terms of $e$. [3]

**(c)** Find the range of $e$ for which A reverses at the first collision. [2]

**(d)** Find the range of $e$ for which B catches A after the wall rebound, given that A reverses. [4]

**(e)** Find the critical value of restitution at which A would be brought to rest instead of reversing. Give an exact answer. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=5$. Restitution: $v_B-v_A=5 e$. Solving gives $v_A=\frac{5}{3} - \frac{10 e}{3},\ v_B=\frac{5 e}{3} + \frac{5}{3}$.

**Answer:** $\frac{5}{3} - \frac{10 e}{3}$ m/s

**(b)** First $v_B=\frac{5 e}{3} + \frac{5}{3}$, then multiply by $-\frac{1}{10}$.

**Answer:** $- \frac{e}{6} - \frac{1}{6}$ m/s

**(c)** Require $1-ke<0$.

Solve and intersect with the restitution domain.

$\frac{1}{2}<e\leq1$.

**(d)** A and B now move left; B must have strictly greater speed.

$f(1+e)>ke-1$.

Rearrange to $(k-f)e<1+f$.

Intersect this strict upper bound with the reversal condition and physical range.

$\frac{1}{2}<e<\frac{11}{19}$.

**(e)** Solve $1-ke=0$.

**Answer:** $\frac{1}{2}$


### Example 3. Repeated collision with finite sphere radii

Identical small smooth spheres A and B each have radius $\frac{1}{10}$ m and equal mass. At their first direct impact B’s centre is at O and A’s centre is to its left. A approaches stationary B with speed 5 m/s. A wall lies 3 m to the right of O. Restitution is $\frac{1}{5}$ between the spheres and $\frac{1}{4}$ at the wall. The line of centres is perpendicular to the wall.

**(a)** Find the speed of B immediately after the first impact. [2]

**(b)** Find the time from first impact until B reaches the wall. [2]

**(c)** Find the surface-to-surface gap between A and B when B reaches the wall. [2]

**(d)** Find the distance of B’s centre from the wall at their second collision. [2]

**Worked solution**

**(a)** $v_B=(1+e)u/2$.

**Answer:** $3$ m/s

**(b)** $t_1=(D-r)/v_B$.

**Answer:** $\frac{29}{30}$ s (approximately 0.967 s)

**(c)** The gap grows at rate $v_B-v_A$ for time $t_1$.

**Answer:** $\frac{29}{30}$ m (approximately 0.967 m)

**(d)** $\Delta t=\text{gap}/(v_A+fv_B)$ and distance $=r+fv_B\Delta t$.

**Answer:** $\frac{4}{11}$ m (approximately 0.364 m)


## Stop & Think

If a sphere is stationary behind another and the leading sphere is moving forwards, do they collide again with constant velocities?

**Reveal:** No, their gap is nondecreasing..

## Your Turn

Three small smooth spheres A, B, C have masses $m$, $km$ and $6m$, respectively, and lie in that order on a smooth line. B and C are initially stationary. A moves towards B with speed 6 m/s. Restitution between A and B is $\frac{1}{3}$, and A is brought to rest by that impact. Restitution between B and C is $e$.

**(a)** Find $k$. Give an exact answer. [2]

**(b)** Find the velocity of B after the first impact. [2]


**Check your working**

(a) For a stationary target, $1-k e_{AB}=0$, so $k=1/e_{AB}$.

**Answer:** $3$

(b) $mu=kmv_B$.

**Answer:** $2$ m/s

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 7 — Multiple Surfaces and Repeated Rebounds



## Learning objectives
- Apply restitution in new local axes at each impact with a fixed smooth surface.
- Handle perpendicular and non-perpendicular walls.
- Analyse repeated vertical bounces and energy losses.

## Key ideas
At each impact identify a unit normal $\mathbf n$ directed towards that surface and an orthogonal tangent. Resolve the incident velocity in these axes. In global coordinates an equivalent compact expression is
$$\mathbf v=\mathbf u-(1+e)(\mathbf u\cdot\mathbf n)\mathbf n.$$
It follows because only the normal component changes from $u_n$ to $-eu_n$. You can obtain the same result with ordinary trigonometric resolution, so matrix methods are not required. Check $\mathbf u\cdot\mathbf n>0$ before applying the collision rule. For a second wall choose its own normal; do not apply the first wall's reflection rule twice in the original axes. If positions and wall lines are given, find the positive travel time to each possible wall and select the earliest accessible contact.

For mutually perpendicular walls with normals along the x and y axes, two specified consecutive impacts give $(-e_1u_x,-e_2u_y)$, provided the contacts actually occur in that order. For a smooth horizontal floor, vertical rebound speed is $e$ times the downward incident speed. With gravity only between bounces, successive heights have ratio $e^2$ and times between contacts ratio $e$. For $0<e<1$ the ideal geometric series may have a finite limit; real deformation and contact duration are outside this ideal model.

**Common mistake:** multiplying both components by restitution at every wall.

**Exam tip:** draw a fresh normal/tangent diagram for each surface and express the next incoming vector in its axes. Keep exact trig ratios and check physical approach.

![Lesson 7: Multiple Surfaces and Repeated Rebounds (schematic unless axes are numbered).](assets/lesson-07.png)

## Worked examples

### Example 1. Two non-perpendicular fixed surfaces

A smooth sphere of mass 1 kg has initial Cartesian velocity $(8,-2)$ m/s. It first strikes a fixed horizontal smooth wall (restitution $\frac{1}{5}$), then a second smooth wall with unit normal towards that wall $(3/5,-4/5)$ (restitution $\frac{1}{4}$). Assume these two contacts occur in that order.

**(a)** Find the y-component after the first impact. [2]

**(b)** Find the incoming normal component at the second wall. [2]

**(c)** Find the x-component after the second impact. [2]

**(d)** Find the speed after the second impact. [2]

**Worked solution**

**(a)** $v_y=e_1 Q$.

**Answer:** $\frac{2}{5}$ m/s (approximately 0.4 m/s)

**(b)** $u_{n2}=(3u_x-4v_y)/5$.

**Answer:** $\frac{112}{25}$ m/s (approximately 4.48 m/s)

**(c)** The change of x-component is $-(1+e_2)u_{n2}(3/5)$.

**Answer:** $\frac{116}{25}$ m/s (approximately 4.64 m/s)

**(d)** Final normal is $-e_2u_{n2}$, tangent is $\frac{166}{25}$. Combine them.

**Answer:** $\frac{2 \sqrt{7085}}{25}$ m/s (approximately 6.73 m/s)


### Example 2. Repeated bounces and geometric height progression

A small smooth sphere is dropped from rest at height 3 m above a fixed smooth horizontal floor. Air resistance is negligible, $g=10$ m/s² and restitution at each impact is $\frac{1}{5}$.

**(a)** Find the speed immediately before the first impact. [2]

**(b)** Find the maximum height reached after the first bounce. [2]

**(c)** Find the maximum height after the third bounce. [2]

**(d)** Find the time from first impact to second impact. [2]

**Worked solution**

**(a)** $u^2=2gH$.

**Answer:** $2 \sqrt{15}$ m/s (approximately 7.75 m/s)

**(b)** $h=(eu)^2/(2g)=e^2H$.

**Answer:** $\frac{3}{25}$ m (approximately 0.12 m)

**(c)** $h_3=e^6H$.

**Answer:** $\frac{3}{15625}$ m (approximately 0.000192 m)

**(d)** $t=2eu/g$.

**Answer:** $\frac{2 \sqrt{15}}{25}$ s (approximately 0.31 s)


## Stop & Think

If the coefficient of restitution is e at each vertical bounce, the ratio of successive maximum heights is…

**Reveal:** $e^2$.

## Your Turn

A small smooth sphere is dropped from rest at height 4 m above a fixed smooth horizontal floor. Air resistance is negligible, $g=10$ m/s² and restitution at each impact is $\frac{2}{5}$.

**(a)** Find the speed immediately before the first impact. [2]

**(b)** Find the maximum height reached after the first bounce. [2]


**Check your working**

(a) $u^2=2gH$.

**Answer:** $4 \sqrt{5}$ m/s (approximately 8.94 m/s)

(b) $h=(eu)^2/(2g)=e^2H$.

**Answer:** $\frac{16}{25}$ m (approximately 0.64 m)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


# Lesson 8 — Combined Mechanics and Exam Modelling



## Learning objectives
- Combine impacts with projectile motion, springs, circular motion and resistance.
- Select conservation laws at the correct stage and transfer the outgoing state.
- Write a complete Paper 3 solution with physical checks.

## Key ideas
A short collision and a subsequent continuous motion are different stages. During an isolated direct impact use momentum and restitution; kinetic energy generally changes. During subsequent free flight, use projectile equations; during subsequent elastic compression, use energy with the kinetic energy of the appropriate outgoing body. A new differential equation starts at the post-impact speed, not the original launch speed.

| Stage | Required method |
|---|---|
| Projectile strikes a fixed smooth floor | Resolve normal and tangent; use restitution in the vertical component. |
| Post-impact free flight | Use the new initial components and flight geometry. |
| Impact then spring compression | Compute the target's outgoing speed, then balance its KE with EPE. |
| Impact then circular motion | Compute the outgoing tangential speed, then check radial forces and energy. |
| Impact then drag | Use the outgoing speed as the initial condition of a separable equation. |

For a particle on a light inextensible string launched from the lowest point, $v_{top}^2=u^2-4gr$; full circle requires $u^2\ge5gr$ because tension at the top must be nonnegative. Apply this to the speed immediately after impact. Label cross-topic questions with the other section number and only release them after the prerequisite chapter.

**Common mistake:** conserving kinetic energy across an inelastic impact and the subsequent conservative motion as if it were a single process.

**Exam tip:** show separate working blocks for each phase. Check direction, energy loss, restitution range and physical feasibility before giving the final answer.

![Lesson 8: Combined Mechanics and Exam Modelling (schematic unless axes are numbered).](assets/lesson-08.png)

## Worked examples

### Example 1. Oblique floor impact then projectile

A small smooth sphere of mass 1 kg strikes a horizontal smooth floor with velocity components $(6,-2)$ m/s (right and up positive). Restitution is $\frac{1}{5}$. It then moves freely under gravity, $g=10$ m/s², until its next floor contact.

**(a)** Find the upward component immediately after impact. [2]

**(b)** Find the time until its next floor contact. [2]

**(c)** Find the horizontal distance to the next contact. [2]

**(d)** Find the energy lost in the initial impact. [2]

**Worked solution**

**(a)** $v_y=eW$.

**Answer:** $\frac{2}{5}$ m/s (approximately 0.4 m/s)

**(b)** $0=v_y t-gt^2/2$; choose the positive root.

**Answer:** $\frac{2}{25}$ s (approximately 0.08 s)

**(c)** $s=u_x t$.

**Answer:** $\frac{12}{25}$ m (approximately 0.48 m)

**(d)** $\Delta E=m W^2(1-e^2)/2$.

**Answer:** $\frac{48}{25}$ J (approximately 1.92 J)


### Example 2. Direct impact followed by vertical circular motion

A smooth sphere of mass 2 kg moves horizontally with speed $\frac{5 \sqrt{15}}{2}$ m/s and strikes a stationary particle of mass 1 kg attached to a light inextensible string of length 1 m. The string is vertical and the particle is at its lowest point. The impact is horizontal and direct; restitution is $\frac{1}{5}$. There are no subsequent impacts; $g=10$ m/s².

**(a)** Find the speed of the attached particle immediately after impact. [2]

**(b)** Find the tension immediately after impact. [2]

**(c)** Find its speed at the top of the circle. [2]

**(d)** Find its tension at the top. [2]

**Worked solution**

**(a)** String and weight have no horizontal impulsive component. $v_B=m_A(1+e)u/(m_A+m_B)$.

**Answer:** $2 \sqrt{15}$ m/s (approximately 7.75 m/s)

**(b)** $T-mg=mv_B^2/r$.

**Answer:** $70$ N

**(c)** The height gain is $2r$, so $v_{top}^2=v_B^2-4gr$.

**Answer:** $2 \sqrt{5}$ m/s (approximately 4.47 m/s)

**(d)** $T+mg=mv_{top}^2/r$; this gives positive tension and confirms full-circle feasibility.

**Answer:** $10$ N


## Stop & Think

For a particle on a string launched from the bottom, which speed-squared is the threshold for complete circular motion?

**Reveal:** $5gr$.

## Your Turn

A smooth sphere of mass 3 kg moves horizontally with speed $\frac{50 \sqrt{30}}{21}$ m/s and strikes a stationary particle of mass 2 kg attached to a light inextensible string of length 2 m. The string is vertical and the particle is at its lowest point. The impact is horizontal and direct; restitution is $\frac{2}{5}$. There are no subsequent impacts; $g=10$ m/s².

**(a)** Find the speed of the attached particle immediately after impact. [2]

**(b)** Find the tension immediately after impact. [2]


**Check your working**

(a) String and weight have no horizontal impulsive component. $v_B=m_A(1+e)u/(m_A+m_B)$.

**Answer:** $2 \sqrt{30}$ m/s (approximately 11 m/s)

(b) $T-mg=mv_B^2/r$.

**Answer:** $140$ N

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
