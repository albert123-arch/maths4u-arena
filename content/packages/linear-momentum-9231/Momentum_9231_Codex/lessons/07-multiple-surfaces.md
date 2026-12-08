# Lesson 7 — Multiple Surfaces and Repeated Rebounds



## Learning objectives
- Apply restitution in new local axes at each impact with a fixed smooth surface.
- Handle perpendicular and non-perpendicular walls.
- Analyse repeated vertical bounces and energy losses.

## Key ideas
At each impact identify a unit normal $\mathbf n$ directed towards that surface and an orthogonal tangent. Resolve the incident velocity in these axes. In global coordinates an equivalent compact expression is
$$\mathbf v=\mathbf u-(1+e)(\mathbf u\cdot\mathbf n)\mathbf n.$$
It follows because only the normal component changes from $u_n$ to $-eu_n$. You can obtain the same result with ordinary trigonometric resolution, so matrix methods are not required. Check $\mathbf u\cdot\mathbf n>0$ before applying the collision rule. For a second wall choose its own normal; do not apply the first wall's reflection rule twice in the original axes. If positions and wall lines are given, find the positive travel time to each possible wall and select the earliest accessible contact.

For mutually perpendicular walls with normals along the x and y axes, two specified consecutive impacts give $(-e_1u_x,-e_2u_y)$, provided the contacts actually occur in that order. For a smooth horizontal floor, vertical rebound speed is $e$ times the downward incident speed. With gravity only between bounces, successive heights have ratio $e^2$ and times between contacts ratio $e$. For $0<e<1$ the ideal geometric series may have a finite limit; real deformation and contact duration are outside this ideal model.

**Common mistake:** multiplying both components by restitution at every wall.

**Exam tip:** draw a fresh normal/tangent diagram for each surface and express the next incoming vector in its axes. Keep exact trig ratios and check physical approach.

![Lesson 7: Multiple Surfaces and Repeated Rebounds (schematic unless axes are numbered).](../assets/lesson-07.png)

## Worked examples

### Example 1. Two non-perpendicular fixed surfaces

A smooth sphere of mass 1 kg has initial Cartesian velocity $(8,-2)$ m/s. It first strikes a fixed horizontal smooth wall (restitution $\frac{1}{5}$), then a second smooth wall with unit normal towards that wall $(3/5,-4/5)$ (restitution $\frac{1}{4}$). Assume these two contacts occur in that order.

**(a)** Find the y-component after the first impact. [2]

**(b)** Find the incoming normal component at the second wall. [2]

**(c)** Find the x-component after the second impact. [2]

**(d)** Find the speed after the second impact. [2]

**Worked solution**

**(a)** $v_y=e_1 Q$.

**Answer:** $\frac{2}{5}$ m/s (approximately 0.4 m/s)

**(b)** $u_{n2}=(3u_x-4v_y)/5$.

**Answer:** $\frac{112}{25}$ m/s (approximately 4.48 m/s)

**(c)** The change of x-component is $-(1+e_2)u_{n2}(3/5)$.

**Answer:** $\frac{116}{25}$ m/s (approximately 4.64 m/s)

**(d)** Final normal is $-e_2u_{n2}$, tangent is $\frac{166}{25}$. Combine them.

**Answer:** $\frac{2 \sqrt{7085}}{25}$ m/s (approximately 6.73 m/s)


### Example 2. Repeated bounces and geometric height progression

A small smooth sphere is dropped from rest at height 3 m above a fixed smooth horizontal floor. Air resistance is negligible, $g=10$ m/s² and restitution at each impact is $\frac{1}{5}$.

**(a)** Find the speed immediately before the first impact. [2]

**(b)** Find the maximum height reached after the first bounce. [2]

**(c)** Find the maximum height after the third bounce. [2]

**(d)** Find the time from first impact to second impact. [2]

**Worked solution**

**(a)** $u^2=2gH$.

**Answer:** $2 \sqrt{15}$ m/s (approximately 7.75 m/s)

**(b)** $h=(eu)^2/(2g)=e^2H$.

**Answer:** $\frac{3}{25}$ m (approximately 0.12 m)

**(c)** $h_3=e^6H$.

**Answer:** $\frac{3}{15625}$ m (approximately 0.000192 m)

**(d)** $t=2eu/g$.

**Answer:** $\frac{2 \sqrt{15}}{25}$ s (approximately 0.31 s)


## Stop & Think

If the coefficient of restitution is e at each vertical bounce, the ratio of successive maximum heights is…

**Reveal:** $e^2$.

## Your Turn

A small smooth sphere is dropped from rest at height 4 m above a fixed smooth horizontal floor. Air resistance is negligible, $g=10$ m/s² and restitution at each impact is $\frac{2}{5}$.

**(a)** Find the speed immediately before the first impact. [2]

**(b)** Find the maximum height reached after the first bounce. [2]


**Check your working**

(a) $u^2=2gH$.

**Answer:** $4 \sqrt{5}$ m/s (approximately 8.94 m/s)

(b) $h=(eu)^2/(2g)=e^2H$.

**Answer:** $\frac{16}{25}$ m (approximately 0.64 m)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
