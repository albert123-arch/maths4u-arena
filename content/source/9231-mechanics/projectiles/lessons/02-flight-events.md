# 2. Time of flight, range and maximum height

**Core · 9231 §3.1 · Suggested study time: 45–55 min**

**Learning objectives.** Derive the standard results, distinguish equal-level and unequal-level flights, use vertical equations to find impact times, and interpret multiple roots.

## Key idea: identify the event before choosing the equation

For an upward launch ($u_y>0$), maximum height occurs at $v_y=0$. Hence $t_{\max}=u_y/g$. Substituting into $y=u_yt-gt^2/2$ gives the greatest rise above launch:

$$y_{\max}=\frac{u_y^2}{2g}=\frac{u^2\sin^2\theta}{2g}.$$

For return to the launch level, $0=t(u_y-gt/2)$, so discard the launch root $t=0$ to obtain $T=2u_y/g$. Multiplying by $u_x$ gives

$$R=\frac{2u_xu_y}{g}=\frac{u^2\sin2\theta}{g}.$$

At fixed $u$, the largest range on the same horizontal level is $u^2/g$ at $\theta=45^\circ$. Complementary angles have equal ranges but different times and heights (except at $45^\circ$). These results are derived, not a substitute for setting up equations in unequal-height questions.

For a launch $h>0$ above the floor, solve

$$0=h+u_yt-\tfrac12gt^2,\qquad T=\frac{u_y+\sqrt{u_y^2+2gh}}{g}.$$

Then range is $u_xT$. The other root is negative and lies before launch. If $u_y\le0$, the greatest height during the flight is the launch height, not a vertex in the mathematical extension of the trajectory. At an impact a vertical distance $h$ below launch, the impact speed obeys $v^2=u^2+2gh$ (from the vertical velocity equation and constant horizontal component, or conservation of energy).

![Compare launches from the same and different levels.](assets/02-launches.png){ width=90% }

## Worked example 1 — two crossings of one height

A ball starts on level ground with components $(14,15)$ in $\mathrm{m\,s^{-1}}$. Find the time interval during which it is at least 10 m above ground, and its greatest height.

**Method.** Solve $15t-5t^2=10$: $t^2-3t+2=0$, so $t=1,2$. The height parabola opens downwards, so the interval is $1\le t\le2$, lasting 1 s. The maximum height is $15^2/20=11.25$ m. Both times are inside the flight $0\le t\le3$.

## Worked example 2 — launch below the horizontal

A particle is launched from a platform 12 m high with components $(10,-2)$. Find the time to reach the floor, horizontal distance and impact speed.

**Method.** $12-2t-5t^2=0$, or $5t^2+2t-12=0$. The positive root is $T=(-1+\sqrt{61})/5=1.36$ s; the negative root is not physical. The range is $10T=13.6$ m. At impact, $v_y=-2-10T=-2\sqrt{61}$, so speed is $\sqrt{100+244}=\sqrt{344}=18.5\,\mathrm{m\,s^{-1}}$.

**Stop & Think.** Is time to maximum height always half the total flight time? **Reveal:** Only when the projectile returns to its launch level, in the ordinary upward case.

**Your Turn 1.** From ground, components are $(18,10)$. Find flight time, range and maximum height. **Answer:** 2 s, 36 m, 5 m.

**Your Turn 2.** A horizontal launch at 9 m/s from height 20 m. Find impact speed and range. **Answer:** $\sqrt{481}=21.9\,\mathrm{m\,s^{-1}}$; 18 m.

**Common mistake.** If an object reaches a height twice, choose the earlier or later root according to the wording, and check the sign of $v_y$. Use ground height rather than launch displacement when asked.

**Exam tip.** Use $v_y=0$ for highest point, the vertical displacement equation for a height, and the horizontal equation for range. Avoid premature rounding.
