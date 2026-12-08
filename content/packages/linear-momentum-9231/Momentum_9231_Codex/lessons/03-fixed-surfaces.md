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

![Lesson 3: Direct and Oblique Impacts with Fixed Surfaces (schematic unless axes are numbered).](../assets/lesson-03.png)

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
