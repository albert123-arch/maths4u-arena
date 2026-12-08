# Lesson 6 — Successive Impacts in One Dimension



## Learning objectives
- Update velocities after each pairwise collision and after wall rebounds.
- Determine the next event from current gaps and closing speeds.
- Derive conditions for further collisions and no further collisions.

## Key ideas
Use a timeline. Immediately after one collision, record the positions and signed velocities of all bodies. Between events on a smooth horizontal line, velocities are constant. For A behind B, the surface gap is $d=x_B-x_A-r_A-r_B$ if finite radii are specified. If $v_A>v_B$, the next possible time is $d/(v_A-v_B)$; if the gap is positive and closing speed is zero or negative, there is no catch-up. For negligible-size particles the gap is the coordinate difference. At a wall, a finite sphere's centre is a radius from the surface at contact.

Compare all positive candidate event times and use the earliest one. Recompute them after the event. A second collision must actually be possible; a time with negative duration is not an event. Do not assume all three spheres collide simultaneously. If a question specifies a sequence, check the relevant separation conditions rather than applying conservation of momentum to the wrong pair.

When B rebounds from a wall and both A and B move left, B catches A only if its leftward speed is strictly greater (given a positive gap and no other intervening wall). Equality of speeds gives no new collision. Intersect all conditions with $0\le e\le1$.

**Common mistake:** using the original separation after one of the spheres has already moved.

**Exam tip:** keep a table of positions, signed velocities and elapsed times at each event; use a strict inequality for catch-up.

![Lesson 6: Successive Impacts in One Dimension (schematic unless axes are numbered).](../assets/lesson-06.png)

## Worked examples

### Example 1. Sphere–wall–sphere timing

Two small smooth spheres of equal mass collide directly on a smooth line at O. A approaches stationary B with speed 5 m/s to the right. Restitution between them is $\frac{1}{5}$. A wall is 3 m to the right of O; B rebounds with restitution $\frac{1}{4}$. Neglect sphere radii for the distance calculation.

**(a)** Find the speed of B immediately after the first collision. [2]

**(b)** Find the time from first impact until B strikes the wall. [2]

**(c)** Find the time from B’s wall impact until it next strikes A. [2]

**(d)** Find the distance from the wall of the second A–B collision. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+1v_B=5$. Restitution: $v_B-v_A=1$. Solving gives $v_A=2,\ v_B=3$.

**Answer:** $3$ m/s

**(b)** $t_1=D/v_B$.

**Answer:** $1$ s

**(c)** The gap is $1$ m. B now has velocity $- \frac{3}{4}$ and A velocity $2$. Divide by $v_A-v_B$.

**Answer:** $\frac{4}{11}$ s (approximately 0.364 s)

**(d)** $s=|v_B^{\prime}|\Delta t$ with the second-stage time.

**Answer:** $\frac{3}{11}$ m (approximately 0.273 m)


### Example 2. Parameter range for another collision

A sphere of mass $m$ strikes stationary sphere B of mass $2m$ directly on a smooth horizontal line, with speed 5 m/s. Restitution is $e$. B subsequently rebounds from a fixed wall to its right with restitution $\frac{1}{10}$. Assume no other barriers are present. In the catch-up analysis, consider only values of $e$ for which A reverses at the first impact.

**(a)** Find the signed velocity of A after the first collision in terms of $e$. [3]

**(b)** Find the signed velocity of B after the wall rebound in terms of $e$. [3]

**(c)** Find the range of $e$ for which A reverses at the first collision. [2]

**(d)** Find the range of $e$ for which B catches A after the wall rebound, given that A reverses. [4]

**(e)** Find the critical value of restitution at which A would be brought to rest instead of reversing. Give an exact answer. [2]

**Worked solution**

**(a)** Take rightwards as positive. Momentum: $1v_A+2v_B=5$. Restitution: $v_B-v_A=5 e$. Solving gives $v_A=\frac{5}{3} - \frac{10 e}{3},\ v_B=\frac{5 e}{3} + \frac{5}{3}$.

**Answer:** $\frac{5}{3} - \frac{10 e}{3}$ m/s

**(b)** First $v_B=\frac{5 e}{3} + \frac{5}{3}$, then multiply by $-\frac{1}{10}$.

**Answer:** $- \frac{e}{6} - \frac{1}{6}$ m/s

**(c)** Require $1-ke<0$.

Solve and intersect with the restitution domain.

$\frac{1}{2}<e\leq1$.

**(d)** A and B now move left; B must have strictly greater speed.

$f(1+e)>ke-1$.

Rearrange to $(k-f)e<1+f$.

Intersect this strict upper bound with the reversal condition and physical range.

$\frac{1}{2}<e<\frac{11}{19}$.

**(e)** Solve $1-ke=0$.

**Answer:** $\frac{1}{2}$


### Example 3. Repeated collision with finite sphere radii

Identical small smooth spheres A and B each have radius $\frac{1}{10}$ m and equal mass. At their first direct impact B’s centre is at O and A’s centre is to its left. A approaches stationary B with speed 5 m/s. A wall lies 3 m to the right of O. Restitution is $\frac{1}{5}$ between the spheres and $\frac{1}{4}$ at the wall. The line of centres is perpendicular to the wall.

**(a)** Find the speed of B immediately after the first impact. [2]

**(b)** Find the time from first impact until B reaches the wall. [2]

**(c)** Find the surface-to-surface gap between A and B when B reaches the wall. [2]

**(d)** Find the distance of B’s centre from the wall at their second collision. [2]

**Worked solution**

**(a)** $v_B=(1+e)u/2$.

**Answer:** $3$ m/s

**(b)** $t_1=(D-r)/v_B$.

**Answer:** $\frac{29}{30}$ s (approximately 0.967 s)

**(c)** The gap grows at rate $v_B-v_A$ for time $t_1$.

**Answer:** $\frac{29}{30}$ m (approximately 0.967 m)

**(d)** $\Delta t=\text{gap}/(v_A+fv_B)$ and distance $=r+fv_B\Delta t$.

**Answer:** $\frac{4}{11}$ m (approximately 0.364 m)


## Stop & Think

If a sphere is stationary behind another and the leading sphere is moving forwards, do they collide again with constant velocities?

**Reveal:** No, their gap is nondecreasing..

## Your Turn

Three small smooth spheres A, B, C have masses $m$, $km$ and $6m$, respectively, and lie in that order on a smooth line. B and C are initially stationary. A moves towards B with speed 6 m/s. Restitution between A and B is $\frac{1}{3}$, and A is brought to rest by that impact. Restitution between B and C is $e$.

**(a)** Find $k$. Give an exact answer. [2]

**(b)** Find the velocity of B after the first impact. [2]


**Check your working**

(a) For a stationary target, $1-k e_{AB}=0$, so $k=1/e_{AB}$.

**Answer:** $3$

(b) $mu=kmv_B$.

**Answer:** $2$ m/s

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
