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

![Lesson 5: Advanced Oblique Impact Problems (schematic unless axes are numbered).](../assets/lesson-05.png)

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
