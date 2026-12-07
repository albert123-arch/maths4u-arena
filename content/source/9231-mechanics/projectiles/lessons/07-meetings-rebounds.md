# 7. Multiple projectiles and rebounds

**Application / Cross-topic · 9231 §3.1 and §3.6 · Suggested study time: 50–60 min**

**Learning objectives.** Synchronise clocks for different launch times, check meetings using both coordinates, and restart free flight after a collision with a smooth surface.

## Key idea: use one global clock but a local flight time for each stage

If particle B launches $\delta$ seconds after A, its elapsed flight time is $t-\delta$ (valid only for $t\ge\delta$). Write both positions in a common coordinate system, including different launch positions. At a meeting, both horizontal and vertical coordinates agree at the same global time, and both particles are in their respective flight intervals. Two paths crossing geometrically does not mean the particles collide.

For simultaneous launches under identical gravitational acceleration, subtracting vertical position equations cancels the quadratic terms. For delayed launches, expand the shifted time before comparing.

## Worked example 1 — delayed launch

A starts at ground origin with components $(10,15)$. One second later B starts at $(20,0)$ with components $(-10,20)$. Determine whether they meet before either lands.

**Method.** At global time $t\ge1$, $x_A=10t$, $x_B=20-10(t-1)$. Equality gives $t=1.5$ s. Heights: $y_A=15(1.5)-5(1.5)^2=11.25$ m; $y_B=20(0.5)-5(0.5)^2=8.75$ m. They do not meet; they merely share a horizontal coordinate. Both are airborne at this time, so the failure is the unequal heights, not a domain issue.

## Key idea: a rebound changes initial conditions

For a smooth fixed surface the tangential component of velocity remains unchanged, and the normal component reverses direction and is multiplied in magnitude by $e$, the coefficient of restitution ($0\le e\le1$). After a horizontal floor impact with $v_y^-<0$, the upward rebound component is $v_y^+=-ev_y^-$. The new flight begins at the impact point with a new elapsed time. For a smooth oblique surface, resolve the incident velocity along and perpendicular to the surface; apply restitution only to the normal component, then resolve back to horizontal/vertical. Rough impact requires extra information and is not covered by this rule.

![Rebound on a smooth horizontal floor.](assets/07-rebound.png){ width=85% }

## Worked example 2 — horizontal rebound

A projectile starts at ground level with $(8,15)$; the ground is smooth and $e=0.6$. Find the position of the second landing and the greatest height during the second flight.

**Method.** First flight: $T_1=3$ s, first landing $x=24$ m, incoming components $(8,-15)$. After impact components are $(8,9)$. New flight time $T_2=1.8$ s, additional range $14.4$ m, second landing $x=38.4$ m. Greatest rebound height $=9^2/20=4.05$ m.

## Worked example 3 — smooth inclined surface

Just before impact on an upward smooth plane at $30^\circ$ to horizontal, the velocity components are $(6,-8)$. Given $e=1/2$, find the post-impact components.

**Method.** Resolve along the plane: $v_s=6\cos30^\circ-8\sin30^\circ=3\sqrt3-4$. Resolve along the outward normal: $v_n=-6\sin30^\circ-8\cos30^\circ=-3-4\sqrt3$. After impact $v'_s=v_s$, $v'_n=-v_n/2=(3+4\sqrt3)/2$. Resolve back:

$$v'_x=v'_s\cos30^\circ-v'_n\sin30^\circ=\frac{15}{4}-3\sqrt3,$$
$$v'_y=v'_s\sin30^\circ+v'_n\cos30^\circ=1+\frac{9\sqrt3}{4}.$$

The horizontal component is negative, so the next flight goes leftwards. Set new coordinates with a consistent sign convention; do not assume every rebound travels rightwards.

**Stop & Think.** If the first impact speed is $v$, is the rebound speed always $ev$? **Reveal:** No. Only the normal component is multiplied by $e$ on a smooth fixed surface.

**Your Turn 1.** Simultaneously launch A from $(0,0)$ with $(8,20)$ and B from $(24,0)$ with $(-4,20)$. Do they meet in flight? **Answer:** Yes, at $t=2$ s, $(16,20)$.

**Your Turn 2.** Incoming components $(10,-12)$, floor smooth, $e=0.75$. Find rebound range and maximum height above floor. **Answer:** 18 m and 4.05 m.

**Exam tip.** Separate collision calculations from free-flight calculations. This lesson is an application and a bridge to Momentum, not an extra independent requirement of §3.1.
