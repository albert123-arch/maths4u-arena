# 3. Cartesian equation of a trajectory

**Core · 9231 §3.1 · Suggested study time: 40–50 min**

**Learning objectives.** Eliminate time, derive the MF19 result, use the trajectory to find positions and prove identities, and reconstruct launch parameters from a quadratic.

## Key idea: eliminate the common time

For $u_x>0$, $t=x/u_x$. Substitute into the vertical displacement equation:

$$y=u_y\frac{x}{u_x}-\frac{gx^2}{2u_x^2}.$$

With $u_x=u\cos\theta$, $u_y=u\sin\theta$ this becomes

$$\boxed{y=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}}.$$

The formula is printed in MF19, but the syllabus requires its derivation. If $x,y$ are measured from the launch point, this equation has zero constant term. If $H$ is height above a floor and launch height is $h$, use $H=h+y$. Do not apply the equation for $u_x=0$.

For $y=Ax-Cx^2$ with $C>0$, comparison gives

$$\tan\theta=A,\quad u_x=\sqrt{\frac{g}{2C}},\quad u_y=Au_x,$$
$$u=\sqrt{\frac{g(1+A^2)}{2C}}.$$

A positive $A$ means upward projection; a negative $A$ means downward projection. For an upward same-level launch, the nonzero intercept is $A/C$, the vertex is at $A/(2C)$ and its height is $A^2/(4C)$. The extension of the parabola beyond impact is not part of the flight.

![Reconstruct initial components from a known trajectory.](assets/03-cartesian.png){ width=85% }

## Worked example 1 — coefficient comparison

A projectile follows $y=\tfrac34x-\tfrac1{40}x^2$ from horizontal ground. Find its initial speed and angle, its range and greatest height.

**Method.** $A=3/4$, $C=1/40$. Then $u_x=\sqrt{10/(2/40)}=10\sqrt2$, $u_y=(15/2)\sqrt2$, and $u=(25/2)\sqrt2=17.7\,\mathrm{m\,s^{-1}}$. The projection angle is $\tan^{-1}(3/4)=36.9^\circ$. The nonzero ground intercept is $30$ m. At $x=15$ m the height is $45/8=5.625$ m.

## Worked example 2 — use two points

A particle passes through $(8,6)$ and $(24,6)$ after projection from the origin. Find its trajectory and horizontal speed.

**Method.** Write $y=Ax-Cx^2$. Dividing each point equation by $x$ gives $A-8C=3/4$ and $A-24C=1/4$. Hence $C=1/32$, $A=1$. The equation is $y=x-x^2/32$, and $u_x=\sqrt{160}=4\sqrt{10}\,\mathrm{m\,s^{-1}}$. Both points lie before the ground intercept at $x=32$ m.

## Show that — eliminate the angle as well

From $x=u_xt$ and $y+gt^2/2=u_yt$, square and add:

$$x^2+\left(y+\tfrac12gt^2\right)^2=u^2t^2.$$

This identity is useful when $u$ and $t$ or a position are known but the launch angle is not. It follows from $u_x^2+u_y^2=u^2$, not from assuming the direction remains constant.

**Stop & Think.** What does $C$ tell us if two particles have the same horizontal component but different vertical components? **Reveal:** They have the same quadratic coefficient; their linear coefficients differ.

**Your Turn 1.** $y=0.5x-0.02x^2$. Find $u_x,u_y$. **Answer:** $5\sqrt{10}$ and $(5/2)\sqrt{10}\,\mathrm{m\,s^{-1}}$.

**Your Turn 2.** A projectile from ground with components $(10,15)$ passes a marker at $x=12$. Find the height. **Answer:** $10.8$ m.

**Exam tip.** To earn a derivation mark, write both component displacement equations, eliminate $t$ explicitly, and simplify. Merely quoting MF19 is not a derivation.
