# 1. Projectile motion and components

**Core · 9231 §3.1 · Suggested study time: 35–45 min**

**Learning objectives.** Choose axes, state model assumptions, resolve an initial velocity, write position and velocity equations, and distinguish displacement from height and speed from velocity.

## Key idea: one clock, two directions

A projectile is a particle in free flight. Neglect air resistance and other forces; take gravitational acceleration to have constant magnitude $g=10\,\mathrm{m\,s^{-2}}$, unless the question states otherwise. The particle model ignores size, shape and rotation. Actual flight can differ because of drag, spin or wind. The approximation of constant $g$ is suitable for ordinary flight near the Earth's surface.

Choose the origin at launch and the positive $y$-axis vertically upwards. Take the positive $x$-axis in the horizontal direction of projection. Write $u_x=u\cos\theta$, $u_y=u\sin\theta$, where $\theta$ is a signed angle measured from the positive horizontal. A downward launch has $u_y<0$. If the angle is measured from the vertical instead, interchange the sine and cosine as appropriate.

![Horizontal and vertical components throughout flight.](assets/01-components.png){ width=85% }

Horizontal acceleration is zero; vertical acceleration is $-g$. Applying the constant-acceleration equations separately gives

$$x=u_xt,\quad y=u_yt-\tfrac12gt^2,$$
$$v_x=u_x,\quad v_y=u_y-gt.$$

Both sets refer to the same elapsed time $t$. If launch is at height $h$ above the floor, height above the floor is $H=h+y$, not $y$. For $u_x>0$, the signed direction angle $\beta$ satisfies

$$v=\sqrt{v_x^2+v_y^2},\qquad \tan\beta=\frac{v_y}{v_x}.$$

A negative $\beta$ means below the horizontal. When $u_x=0$, the motion is vertical; use the vertical equation directly instead of dividing by $u_x$.

## Worked example 1 — resolve and evaluate

A ball is projected at $25\,\mathrm{m\,s^{-1}}$ with $\cos\theta=3/5$, $\sin\theta=4/5$. Find its displacement and velocity at $t=1.2$ s.

**Method.** $u_x=15$, $u_y=20$. Therefore $x=15(1.2)=18$ m and $y=20(1.2)-5(1.2)^2=16.8$ m. The components of velocity are $(15,8)$ in $\mathrm{m\,s^{-1}}$. The speed is $17\,\mathrm{m\,s^{-1}}$ and the direction is $\tan^{-1}(8/15)=28.1^\circ$ above the horizontal. The components are not the speed.

## Worked example 2 — downward projection

A particle is projected from a balcony $18$ m above level ground with initial horizontal and vertical components $12$ and $-4\,\mathrm{m\,s^{-1}}$. Find its height and direction after 1 s.

**Method.** $H=18-4-5=9$ m. The velocity components are $(12,-14)$. Its direction is $\tan^{-1}(14/12)=49.4^\circ$ below the horizontal. A negative displacement does not mean the particle is below the ground.

**Stop & Think.** At the highest point, which of $v_x,v_y,a_x,a_y$ are zero? **Reveal:** $v_y=0$ and $a_x=0$; generally $v_x\ne0$ and $a_y=-g$.

**Your Turn 1.** A particle starts from a point 7 m above the floor with components $(8,12)$. Find height and speed after 0.6 s. **Hint:** Add the launch height only to the vertical displacement. **Answer:** $H=12.4$ m; $v=10\,\mathrm{m\,s^{-1}}$.

**Your Turn 2.** A particle is projected at $20\,\mathrm{m\,s^{-1}}$, $30^\circ$ to the upward vertical, towards the right. Find $u_x,u_y$. **Answer:** $10$ and $10\sqrt3\,\mathrm{m\,s^{-1}}$.

**Common mistake.** Do not make gravity negative only while the particle rises. Its acceleration is $-g$ during both ascent and descent.

**Exam tip.** State the positive direction, write signed components with units, and retain unrounded values until the final answer. The common instruction is 3 significant figures, angles to 1 decimal place, unless stated otherwise.
