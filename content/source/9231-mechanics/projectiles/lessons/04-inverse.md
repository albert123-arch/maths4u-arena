# 4. Unknown angles and initial speed

**Core · High-priority exam skill · 9231 §3.1 · Suggested study time: 55–65 min**

**Learning objectives.** Set up a quadratic in $\tan\theta$, recover both angles, choose valid solutions, and find unknown speed and angle using independent conditions.

## Key idea: use $k=\tan\theta$

The identity $\sec^2\theta=1+\tan^2\theta$ rewrites the trajectory as

$$y=xk-\frac{gx^2}{2u^2}(1+k^2).$$

For a known point $(d,h)$ with $d>0$, let $a=gd^2/(2u^2)$. Then

$$ak^2-dk+(h+a)=0.$$

Solve for $k$ first, then apply $\theta=\tan^{-1}k$. With rightward launch, the signed angle belongs to $(-90^\circ,90^\circ)$; a specified upward launch restricts it further. The discriminant determines the number of algebraic roots for this particular point, but every root still needs physical checking (angle condition, time, floor and obstacles). No bounding parabola theory is required.

![Two trajectories to one target at the same initial speed.](assets/04-two-angles.png){ width=90% }

## Worked example 1 — two angles, two flight times

A particle is projected from horizontal ground at speed $20\,\mathrm{m\,s^{-1}}$ and passes through $(16,8)$. Find the two possible angles and state whether the particle is ascending or descending at that point.

**Method.** $a=10(16)^2/(2\cdot20^2)=3.2$. Thus $3.2k^2-16k+11.2=0$, or $2k^2-10k+7=0$. The roots are $(5\pm\sqrt{11})/2$. The angles are $40.1^\circ$ and $76.5^\circ$ (to 1 d.p.). At the point the gradient is $k-2a(1+k^2)/16$; because $a(1+k^2)=16k-8$, it simplifies to $1-k$. The smaller root is below 1, so it is ascending; the larger root is above 1, so it is descending. Both trajectories reach the positive-height target before landing.

## Worked example 2 — unknown speed at a given angle

A ball leaves a platform at height 4 m, at angle $45^\circ$ above horizontal. It lands 24 m horizontally from the platform. Find the launch speed.

**Method.** Relative to launch, $x=24,y=-4$. Use $-4=24-10(24)^2/u^2$. Hence $u^2=5760/28=1440/7$ and $u=12\sqrt{70}/7=14.3\,\mathrm{m\,s^{-1}}$. Check: the denominator is positive, so the positive speed is meaningful. (The displayed exact form follows from $\sqrt{1440/7}$; equivalently $12\sqrt{70}/7$.)

## Worked example 3 — unknown speed and angle together

The range of an upward same-level flight is 48 m and its greatest height is 9 m. Find $u$ and $\theta$.

**Method.** $u_y=\sqrt{2g(9)}=6\sqrt5$. From $R=2u_xu_y/g$, $u_x=40/\sqrt5=8\sqrt5$. Thus $u=10\sqrt5\,\mathrm{m\,s^{-1}}$ and $\theta=\tan^{-1}(3/4)=36.9^\circ$.

**Stop & Think.** A quadratic in $k$ has one positive and one negative root. The problem specifies projection above the horizontal. How many possible angles remain? **Reveal:** One, provided that trajectory reaches the point before any impact.

**Your Turn 1.** At speed 20 m/s, a particle from ground passes $(20,10)$. Find both angles. **Answer:** $45.0^\circ$ and $71.6^\circ$.

**Your Turn 2.** A ground-level projectile returns to ground after 3 s at a distance of 36 m. Find $u$ and $\theta$. **Answer:** $3\sqrt{41}=19.2\,\mathrm{m\,s^{-1}}$; $51.3^\circ$.

**Common mistake.** Do not take $\tan^{-1}$ before solving the quadratic; do not discard a steeper upward trajectory merely because it looks less natural.

**Exam tip.** When $u$ and $\theta$ are both unknown, look for two independent conditions. Solving for $A=\tan\theta$ and $C=g/(2u_x^2)$ is often simpler than simultaneous trigonometric equations.
