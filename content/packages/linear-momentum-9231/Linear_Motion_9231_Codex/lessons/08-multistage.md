# Lesson 8 — Multistage Motion and Exam Modelling



## Learning objectives
- Determine the first event and transfer the state into the next stage.
- Combine variable force with constant acceleration or a new resistance law.
- Explain physical domains and provide a complete written derivation.

## Key ideas
Use a state table: time, position, signed velocity and active forces at the start and end of each stage. For a finite force change without an impulse, position and velocity are continuous; acceleration may jump. Reset the local time in a new stage if convenient and add the elapsed time later.

| Event | Action |
|---|---|
| Engine shuts down | Replace the driving force and retain the cutoff state. |
| Velocity first becomes zero | Check whether the particle reverses, stays at rest or approaches only asymptotically. |
| Drag changes law | Select the new separable equation and initial condition. |
| Impact occurs (cross-topic) | Use momentum/restitution at the impact, then use the outgoing velocity in the next continuous-motion model. |

For an upward launch followed by gravity-only flight, find both $v$ and $x$ at cutoff by integration. Provided the cutoff velocity is positive, add $v^2/(2g)$ to the height and $v/g$ to the elapsed time. If a new force acts only until the first stop, do not extend it past that point.

**Common mistake:** using the original launch speed as the initial speed of every stage or forgetting to add the displacement already covered.

**Exam tip:** on a multi-part question show each model switch explicitly. A good solution can earn method marks even if an earlier numerical value was wrong, where the mark scheme permits follow-through.

![Lesson 8: Multistage Motion and Exam Modelling (schematic unless axes are numbered).](../assets/lesson-08.png)

## Worked examples

### Example 1. Variable drive followed by free flight

A particle of mass 1 kg is launched vertically upwards at 2 m/s from O. For the first 1 s its upward resultant acceleration is $a=3-1t$ m/s². At $t=1$ the drive ceases and only gravity acts. Take $g=10$ m/s².

**(a)** Find its speed at the end of the driven stage. [2]

**(b)** Find its height at the end of the driven stage. [2]

**(c)** Find the greatest height above O. [2]

**(d)** Find the total time from launch to the highest point. [2]

**Worked solution**

**(a)** $v=u+At-Bt^2/2$ at $t=1$.

**Answer:** $\frac{9}{2}$ m/s (approximately 4.5 m/s)

**(b)** $h=ut+At^2/2-Bt^3/6$ at $t=1$.

**Answer:** $\frac{10}{3}$ m (approximately 3.33 m)

**(c)** At drive cessation $v>0$; the additional height is $v^2/(2g)$.

**Answer:** $\frac{1043}{240}$ m (approximately 4.35 m)

**(d)** After cutoff, time to rest is $v/g$.

**Answer:** $\frac{29}{20}$ s (approximately 1.45 s)


### Example 2. Drive followed by asymptotic braking

A particle of mass 1 kg passes O with speed 5 m/s. It is driven by constant force $\frac{8}{3}$ N against linear drag $\frac{1}{3}v$ N for 1 s. The drive is then switched off, leaving only linear drag.

**(a)** Find its speed at the switch. [2]

**(b)** Find the displacement at the switch. [2]

**(c)** Find the additional limiting distance after the switch. [2]

**(d)** Find the limiting distance from O. [2]

**Worked solution**

**(a)** During the first stage $v=8 - 3 e^{- \frac{t}{3}}$. Evaluate at the switch.

**Answer:** $8 - \frac{3}{e^{\frac{1}{3}}}$ m/s (approximately 5.85 m/s)

**(b)** Use $x=Vt+(u-V)(1-e^{-bt})/b$ for the first stage.

**Answer:** $-1 + \frac{9}{e^{\frac{1}{3}}}$ m (approximately 5.45 m)

**(c)** For pure linear drag the additional limiting displacement is $v_{switch}/b$.

**Answer:** $24 - \frac{9}{e^{\frac{1}{3}}}$ m (approximately 17.6 m)

**(d)** Add the driven displacement and the limiting displacement after cutoff.

**Answer:** $23$ m


## Stop & Think

Does the particle with positive speed and pure linear drag after cutoff ever reach its limiting position?

**Reveal:** No, not at a finite time..

## Your Turn

A particle of mass 2 kg passes O with speed 6 m/s. It is driven by constant force $12$ N against linear drag $\frac{4}{3}v$ N for 2 s. The drive is then switched off, leaving only linear drag.

**(a)** Find its speed at the switch. [2]

**(b)** Find the displacement at the switch. [2]


**Check your working**

(a) During the first stage $v=9 - 3 e^{- \frac{2 t}{3}}$. Evaluate at the switch.

**Answer:** $9 - \frac{3}{e^{\frac{4}{3}}}$ m/s (approximately 8.21 m/s)

(b) Use $x=Vt+(u-V)(1-e^{-bt})/b$ for the first stage.

**Answer:** $\frac{9}{2 e^{\frac{4}{3}}} + \frac{27}{2}$ m (approximately 14.7 m)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
