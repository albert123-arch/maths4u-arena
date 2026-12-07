# 6. Targets, obstacles and inclined planes

**Core applications · 9231 §3.1 · Suggested study time: 50–60 min**

**Learning objectives.** Translate clearance and landing conditions into equations/inequalities, solve a fixed-angle minimum-speed problem, handle inclined surfaces and reject invalid intersections.

## Key idea: a constraint is an event, not a new force

During free flight the trajectory remains $H=h+x\tan\theta-gx^2/(2u^2\cos^2\theta)$. A wall at $x=d$ of height $w$ is cleared when $H(d)>w$; "just clears" is modelled by equality, and "at least as high as" by $\ge$. The projectile must still be airborne at the wall. A finite-width obstacle requires checking its whole relevant interval; endpoints suffice for a concave quadratic over a horizontal-top interval, if the interval lies in the flight.

For fixed angle, clearing a wall requires

$$u^2\ge \frac{gd^2}{2\cos^2\theta\,(h+d\tan\theta-w)},$$

when equality is permitted and the denominator is positive. If $h+d\tan\theta\le w$, no finite speed can reach the wall top along that fixed launch direction. For a fixed speed and variable angle, solve the resulting quadratic inequality in $k=\tan\theta$ for the given wall point; no bounding parabola is needed.

![Wall clearance and physical intersection with a rising plane.](assets/06-obstacle.png){ width=90% }

## Worked example 1 — fixed angle minimum speed

A ball is projected from ground at $45^\circ$. A thin wall of height 4 m is 12 m away. Find the least speed for which the ball reaches the top of the wall or higher.

**Method.** Set $y(12)=4$: $4=12-10(12)^2/u^2$. Hence $u^2=180$, so $u\ge6\sqrt5\,\mathrm{m\,s^{-1}}$. Increasing speed makes the negative quadratic term smaller. At the threshold the projectile is still above ground; for strict clearance the inequality would be strict.

## Worked example 2 — landing on a slope

A particle starts at the foot of an upward slope $y=x/2$, with components $(12,18)$. Find where it lands on the slope and its direction at impact.

**Method.** The path is $y=\tfrac32x-\tfrac5{144}x^2$. Set it equal to $x/2$: $x(1-5x/144)=0$. Discard launch, so $x=144/5$, $y=72/5$ m. Time $=x/12=12/5$ s. Velocity components $(12,-6)$ give $26.6^\circ$ below horizontal. Distance along the slope from launch is $\sqrt{x^2+y^2}=72\sqrt5/5$ m, which is not the horizontal displacement.

## Worked example 3 — a range of projection angles

A particle is projected at 20 m/s from horizontal ground. For what upward projection angles is it at least 10 m high at $x=20$ m?

**Method.** $20k-5(1+k^2)\ge10$ gives $k^2-4k+3\le0$. The roots are 1 and 3; since the quadratic opens upward, $1\le k\le3$. Thus $45^\circ\le\theta\le\tan^{-1}3$ (approximately $71.6^\circ$). All these trajectories are above the floor at the wall.

**Stop & Think.** If a calculated intersection with a line has $t<0$, does it describe a real impact? **Reveal:** No. The mathematical trajectory can be extended beyond the flight, but the particle cannot be at the point before launch.

**Your Turn 1.** At $45^\circ$ from ground, find the minimum speed to reach height 6 m at horizontal distance 18 m. **Answer:** $3\sqrt{30}=16.4\,\mathrm{m\,s^{-1}}$.

**Your Turn 2.** Components $(10,15)$, slope $y=x/2$ through the origin. Find time of impact and horizontal distance. **Answer:** 2 s and 20 m.

**Exam tip.** Label reference heights and horizontal distances. For a barrier, check the earliest positive intersection within the actual extent of the surface.
