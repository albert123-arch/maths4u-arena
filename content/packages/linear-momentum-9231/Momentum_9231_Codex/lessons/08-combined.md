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

![Lesson 8: Combined Mechanics and Exam Modelling (schematic unless axes are numbered).](../assets/lesson-08.png)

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
