# Polar Coordinates

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 1 / Chapter 05 / Review edition 1

A polar equation describes a curve by its distance and direction from the pole. This chapter trains you to predict its shape, explain the significant features of a sketch, and select the correct limits and mathematical method in unfamiliar examination problems.

| Lesson | Topic | Main examination action |
|---|---|---|
| 5.1 | The polar coordinate system | Locate and convert points |
| 5.2 | Polar and Cartesian equations | Convert and retain restrictions |
| 5.3 | Sketching polar curves | Predict the shape from radius behaviour |
| 5.4 | Circles, cardioids and petals | Use symmetry, zeros and domains |
| 5.5 | Distances and tangents | Choose the correct quantity to optimise |
| 5.6 | Intersections of polar curves | Find common points and boundary changes |
| 5.7 | Area of a polar sector | Choose limits and integrate |
| 5.8 | Areas between polar curves | Identify and split radial regions |
| 5.9 | Advanced area problems | Solve area conditions and combine techniques |
| 5.10 | Mixed examination problems | Select methods and connect results |

::: {.keybox title="Before you begin"}
You should be able to work with radians, solve trigonometric equations using exact values, differentiate products and compositions, and integrate basic functions. Integration by parts and partial fractions are reviewed in context. Polar coordinates are written $(r,\theta)$; Cartesian coordinates are $(x,y)$. This chapter uses the Cambridge convention $r\geq0$ throughout.
:::

### How to use these notes

Attempt each sketch on paper before looking at its completed illustration. Blue denotes the admissible curve or shaded area; orange marks a comparison curve or excluded negative-radius values. Grey rays guide the sketch. Axes use equal geometric scales. Key points and angular limits, not the drawing scale, determine exact answers. A plotted figure may visually close an excluded angular endpoint; respect the interval in the question. For a 40-minute class, select a subset of examples and questions; the full module supports independent learning. Answers to Stop and Think, Your Turn and practice are at the end.

### Scope and references

All explanations, examples and questions are independently authored. The supplied *Further Pure Mathematics 1* coursebook, Chapter 5, pp. 94–117, informed the progression, terminology and emphasis on sketches, areas and extrema. The [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 1.5, p. 18, requires conversions, sketches showing significant features and polar-sector areas. Calculus and integration methods are applied from A Level Mathematics 9709. The polar area formula must be recalled; it is not provided in MF19. Polar arc length and other FP2-only content are omitted. Suggested marks in mixed practice are author estimates, not official Cambridge marking schemes.

---

## Lesson 5.1: The polar coordinate system

**Learning goals.** Read polar points, use radians, convert coordinates in both directions and select the correct quadrant.

### 1. Locate a point using a distance and an angle

The **pole** $O$ is the origin. The **initial line** is the reference direction pointing along the positive $x$-axis. The polar coordinates $(r,\theta)$ give the distance $r$ from $O$ and the directed angle from the initial line. Positive angles are measured anticlockwise and negative angles clockwise. Use radians throughout this chapter. Cambridge uses $r\geq0$.

A direction can be written using angles differing by $2\pi$. At the pole, $r=0$ and the angle is not unique. A question's specified interval for $\theta$ determines which representation to use. A line through the pole has two opposite rays; do not confuse a ray $\theta=\alpha$ with its opposite ray.


![Different directions from the same pole. The angle is measured from the positive horizontal direction.](diagrams/01_quadrants.svg)


### 2. Connect the two coordinate systems

Resolve the radius into its horizontal and vertical components. The right triangle explains the formulae; the signs of sine and cosine also work in every quadrant.


![Horizontal and vertical components of the radius vector.](diagrams/01_triangle.svg)



::: {.keybox title="Key idea"}
$$x=r\cos\theta,\qquad y=r\sin\theta,$$
$$r=\sqrt{x^2+y^2},\qquad \tan\theta=\frac{y}{x}\quad(x\ne0).$$
The tangent equation alone cannot distinguish opposite quadrants. Use the signs of $x$ and $y$ to select the correct angle.
:::



### Worked Example 5.1.1: Convert a point to Cartesian coordinates

Find the exact Cartesian coordinates of the point $P\left(4,\frac{5\pi}{6}\right)$.

The ray lies in quadrant II, so $x<0$ and $y>0$.
$$x=4\cos\frac{5\pi}{6}=-2\sqrt3,\qquad y=4\sin\frac{5\pi}{6}=2.$$
Hence $P=(-2\sqrt3,2)$. Check: $x^2+y^2=12+4=16=r^2$.



### Worked Example 5.1.2: Choose the correct angle

Give the polar coordinates of $Q=(-3,-3\sqrt3)$, first for $0\leq\theta<2\pi$ and then for $-\pi<\theta\leq\pi$.

$$r=\sqrt{9+27}=6.$$
The reference angle is $\tan^{-1}(\sqrt3)=\frac{\pi}{3}$. The point lies in quadrant III, not quadrant I. Thus $\theta=\pi+\frac{\pi}{3}=\frac{4\pi}{3}$. The equivalent negative angle is $-\frac{2\pi}{3}$.
$$\boxed{\left(6,\frac{4\pi}{3}\right),\quad\left(6,-\frac{2\pi}{3}\right)}$$



### Worked Example 5.1.3: Read geometric information from coordinates

The point $P$ has polar coordinates $\left(5,-\frac{\pi}{6}\right)$. Determine its distance from the pole, its perpendicular distance from the horizontal axis, and its reflection in the horizontal axis.

The radius gives $OP=5$. The signed height is $y=5\sin(-\frac{\pi}{6})=-\frac52$, so the perpendicular distance is $\frac52$. Reflection changes the sign of the angle, not the radius: the reflected point is $\left(5,\frac{\pi}{6}\right)$.

![Reflection changes the sign of the angle and keeps the distance from the pole.](diagrams/01_reflection.svg)



::: {.tipbox title="Common mistake"}
A calculator may return $\tan^{-1}(\frac{y}{x})=\frac{\pi}{3}$ even when both coordinates are negative. Always check the quadrant. When $x=0$, use the vertical directions directly; when $r=0$, state the pole.
:::





::: {.keybox title="Stop and Think"}
Two students claim that $\left(3,\frac{7\pi}{6}\right)$ and $\left(3,-\frac{5\pi}{6}\right)$ are different points. Are they correct? Explain.
:::



### Your Turn

**YT 5.1.1.** Give the exact Cartesian coordinates of $\left(6,\frac{5\pi}{3}\right)$.

**YT 5.1.2.** A point has Cartesian coordinates $(-2,2)$. Find its polar coordinates for $-\pi<\theta\leq\pi$.

---

### Lesson 5.1 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.1.1.** Write $P\left(8,-\frac{\pi}{3}\right)$ in Cartesian form.

**5.1.2.** Express $(0,-7)$ in polar coordinates with $0\leq\theta<2\pi$.

**5.1.3.** Find the polar coordinates of $(\sqrt3,-1)$ with $-\pi<\theta\leq\pi$.

**5.1.4.** The point $P$ is $6$ units from the pole and $3$ units above the initial line, with $x<0$. Determine its polar coordinates.

**5.1.5.** Find the distance between $P\left(4,\frac{\pi}{6}\right)$ and $Q\left(4,\frac{5\pi}{6}\right)$. Explain your method.

**5.1.6.** A point $P\left(r,\frac{2\pi}{3}\right)$ lies on the line $x=-5$. Determine $r$ and the exact height of $P$.

---

## Lesson 5.2: Polar and Cartesian equations

**Learning goals.** Choose effective substitutions, use double-angle identities, complete the square and retain restrictions.

### 1. Convert equations, not just points

Every point on a polar curve satisfies $x=r\cos\theta$ and $y=r\sin\theta$. The relationship $x^2+y^2=r^2$ is true for every point, not only for circles. Choose substitutions that remove the unwanted variables.

| Expression in polar form | Equivalent expression |
|---|---|
| $r\cos\theta$ | $x$ |
| $r\sin\theta$ | $y$ |
| $r^2$ | $x^2+y^2$ |
| $r^2\cos2\theta$ | $x^2-y^2$ |
| $r^2\sin2\theta$ | $2xy$ |

The last two follow from the double-angle identities. When going from Cartesian to polar form, substitute for $x$ and $y$, then simplify. You may multiply by $r$ to create $r^2$, but check the pole before dividing by $r$. A Cartesian equation can represent a larger locus than the given polar interval; preserve the restrictions.


### Worked Example 5.2.1: Recognise a circle by completing the square

Show that $r=6\cos\theta$ for $-\frac{\pi}{2}\leq\theta\leq\frac{\pi}{2}$ represents a circle. State its centre and radius.

Multiply by $r$ to make the conversion possible:
$$r^2=6r\cos\theta\quad\Rightarrow\quad x^2+y^2=6x.$$
Complete the square:
$$(x-3)^2+y^2=9.$$
The centre is $(3,0)$ and the radius is 3, not 6. The stated interval traces the complete circle once, with both endpoints at the pole.

![The greatest polar radius is 6, whereas the geometric radius of the circle is 3.](diagrams/02_circle.svg)



### Worked Example 5.2.2: Identify a restricted straight line

Convert $r=4\sec\theta$, $-\frac{\pi}{3}\leq\theta\leq\frac{\pi}{3}$, into Cartesian form and describe the part of the line represented.

Since cosine is positive on the interval,
$$r\cos\theta=4\quad\Rightarrow\quad x=4.$$
Also $y=4\tan\theta$, so $-4\sqrt3\leq y\leq4\sqrt3$. The equation represents a line segment, not the entire vertical line.

![The angular endpoints cut out a finite segment of the line x = 4.](diagrams/02_secant.svg)



### Worked Example 5.2.3: Use double angles in both directions

(a) Find the Cartesian equation of $r^2\cos2\theta=9$ and describe the locus. (b) Convert $x^2+y^2=-4y$ to polar form and state an interval tracing the whole circle.

(a) Use $\cos2\theta=\cos^2\theta-\sin^2\theta$:
$$r^2\cos2\theta=(r\cos\theta)^2-(r\sin\theta)^2=x^2-y^2.$$
Hence $x^2-y^2=9$. Real radii exist only where $\cos2\theta>0$. This is a hyperbola, and the pole is not on it.


![The permitted angular intervals generate two hyperbola branches.](diagrams/02_hyperbola.svg)


(b) Substitution gives $r^2=-4r\sin\theta$, so $r(r+4\sin\theta)=0$. For $r>0$, divide by $r$ to obtain $r=-4\sin\theta$. The pole is also included in the resulting curve at the endpoints of $-\pi\leq\theta\leq0$. This interval represents the full circle below the horizontal axis.



::: {.tipbox title="Exam tip"}
If squaring an equation, check the sign of each side. If dividing by $r$, check separately whether the pole belongs to the original locus. If the question asks to show an equation, give the algebra and any restrictions rather than relying on a graph.
:::





::: {.keybox title="Stop and Think"}
Does $r=5\cos\theta$ describe a circle with radius 5? Justify without plotting.
:::



### Your Turn

**YT 5.2.1.** Show that $r=8\sin\theta$ describes a circle and state its centre and radius.

**YT 5.2.2.** Find a polar equation of $xy=6$ in terms of $r^2$ and $\theta$. State the allowed sign of $\sin2\theta$.

---

### Lesson 5.2 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.2.1.** Convert $r=3\csc\theta$, $0<\theta<\pi$, to Cartesian form.

**5.2.2.** Given $x^2+y^2=4x-6y$, find the polar equation for the non-pole points.

**5.2.3.** Show that $r^2=9\sin2\theta$ implies $(x^2+y^2)^2=18xy$. Explain why $xy$ cannot be negative.

**5.2.4.** A curve has equation $r=\frac{2}{1-\cos\theta}$, $0<\theta<2\pi$. Show that its Cartesian equation is $y^2=4x+4$.

**5.2.5.** The equation $(x+2)^2+y^2=4$ represents a circle. Find a polar equation and a continuous interval tracing it exactly once.

**5.2.6.** Find the Cartesian endpoints of $r=2\sec\theta$, $0\leq\theta\leq\frac{\pi}{4}$. Hence describe the curve.

---

## Lesson 5.3: Sketching polar curves

**Learning goals.** Construct sketches from a small table, domain, radius changes, endpoints and limiting behaviour.

### 1. A systematic sketch is not a Cartesian plot of radius

The graph of $r$ against $\theta$ tells us how far to move along each ray; it is not the final shape of the polar curve. As the angle increases, the ray rotates anticlockwise and the point moves to distance $r$ on that ray.


::: {.keybox title="Sketching routine"}
1. Check the stated angular interval and solve $r\geq0$ within it.
2. Find all values with $r=0$ (the pole), and evaluate the angular endpoints if included.
3. Evaluate radii on the coordinate-axis rays that are in the domain. Mark open endpoints if excluded.
4. Look for symmetry and changes in radius. Solve $\frac{\mathrm dr}{\mathrm d\theta}=0$ if useful.
5. Trace the curve in increasing $\theta$, one valid interval at a time. Label key polar coordinates and draw only the requested portion.
:::



### Worked Example 5.3.1: Trace an unfamiliar spiral

Sketch $r=2\theta$, $0\leq\theta\leq\frac{3\pi}{4}$, labelling the endpoints and the intersection with the positive vertical axis.

$r$ is non-negative and increases from 0 to $\frac{3\pi}{2}$. The only pole value is $\theta=0$. A small table is enough:

| $\theta$ | $0$ | $\frac{\pi}{4}$ | $\frac{\pi}{2}$ | $\frac{3\pi}{4}$ |
|---|---:|---:|---:|---:|
| $r$ | 0 | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ |


![The radius grows while the ray rotates; the final sketch is the right-hand panel.](diagrams/03_spiral.svg)

The curve starts along the initial line at $O$, crosses the vertical axis at $(r,\theta)=(\pi,\frac{\pi}{2})$, and ends on the ray $\theta=\frac{3\pi}{4}$. Do not continue to $2\pi$: the stated interval stops earlier.

![Final labelled sketch. The dotted rays are guides, not extra branches.](diagrams/03_spiral_points.svg)



### Worked Example 5.3.2: Use monotonicity to sketch without excessive plotting

The curve $C$ has equation $r=3(1-e^{-\theta})$, $0\leq\theta\leq\pi$. Sketch $C$ and state its greatest distance from the pole.

$r(0)=0$ and $\frac{\mathrm dr}{\mathrm d\theta}=3e^{-\theta}>0$. Thus the radius increases as the ray rotates through the upper half-plane. At $\theta=\frac{\pi}{2}$ it is $3(1-e^{-\pi/2})$; at $\theta=\pi$ it is $3(1-e^{-\pi})$. The tangent direction at the pole is the initial line because the radius tends to zero along that ray. The greatest radius is the value at the right endpoint, $\boxed{3(1-e^{-\pi})}$, not 3.

![An increasing but bounded radius produces a curved spiral segment.](diagrams/03_exp.svg)



### Worked Example 5.3.3: Explain behaviour near an undefined angle

Sketch $r=\frac{2}{\theta}$, $0<\theta\leq\pi$, and show that the curve has a horizontal asymptote.

The radius decreases as $\theta$ increases, and $r\to+\infty$ as $\theta\to0^+$. Use Cartesian components to locate the branch:
$$x=\frac{2\cos\theta}{\theta}\to+\infty,\qquad y=\frac{2\sin\theta}{\theta}\to2.$$
Here $\frac{\sin\theta}{\theta}\to1$ in radians. So the horizontal asymptote is $y=2$, approached from below since $\sin\theta<\theta$ for positive $\theta$. At $\theta=\frac{\pi}{2}$, $r=\frac4\pi$; at $\theta=\pi$, $r=\frac2\pi$. The radius never vanishes on the interval.

![The curve does not start at the pole; it extends towards the asymptote y = 2.](diagrams/03_reciprocal.svg)



::: {.tipbox title="Common mistake"}
Do not join points belonging to disjoint allowed angular intervals by an extra straight segment. A ray may have no point of the curve on it, and an excluded endpoint is not automatically the pole. A finite domain can have a greatest radius at an endpoint even when the derivative never vanishes.
:::





::: {.keybox title="Stop and Think"}
For $r=e^{-\theta}$, $0\leq\theta\leq\pi$, does the curve reach the pole? Where is its greatest radius?
:::



### Your Turn

**YT 5.3.1.** Sketch $r=\theta+1$, $0\leq\theta\leq\pi$. Label both endpoints.

**YT 5.3.2.** For $r=4e^{-\theta}$, $0\leq\theta\leq\pi$, sketch the curve and state the range of $r$.

---

### Lesson 5.3 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.3.1.** Draw $r=2$, $-\frac\pi4\leq\theta\leq\frac\pi2$, and give the exact Cartesian endpoints.

**5.3.2.** Sketch $r=\pi-\theta$, $0\leq\theta\leq\pi$. Indicate the direction in which the curve approaches $O$.

**5.3.3.** The curve $r=\ln(1+\theta)$ is defined for $0\leq\theta\leq\pi$. Show that its radius is increasing and sketch it.

**5.3.4.** For $r=\frac{3}{\theta}$, $0<\theta\leq\frac\pi2$, show that $y=3$ is an asymptote. Find the final Cartesian endpoint and sketch the curve.

**5.3.5.** A curve is given by $r=\theta-1$ for $0\leq\theta\leq\pi$. State its valid domain and sketch it.

**5.3.6.** Sketch $r=\frac{2}{1+\theta}$ for $0\leq\theta\leq\frac{3\pi}{2}$. Explain why it cannot be symmetric about the horizontal axis.

---

## Lesson 5.4: Circles, cardioids and petals

**Learning goals.** Recognise and justify shapes, use symmetry, identify zeros, cusps and admissible angular intervals.

### 1. Recognise shapes, but prove their features

For a constant $r=a>0$, the locus is a circle centred at the pole. For $r=a\cos\theta$ or $r=a\sin\theta$ with $a>0$, the circle passes through the pole; its geometric radius is $\frac a2$. The positive or negative signs determine its orientation. A restricted angular interval traces only the corresponding arc.


![Two equal circles, related by a quarter-turn about the pole.](diagrams/04_circles.svg)


A curve $r=a(1+\cos\theta)$ or $r=a(1+\sin\theta)$ with $a>0$ is a cardioid. It has one zero radius per revolution and a cusp there. Curves $r=a+b\cos\theta$ may have no pole, a cusp, or two limiting rays at the pole depending on $a$ and $b$ and the allowed domain. Do not label every such curve a cardioid.

### 2. Test symmetry on the actual domain

Reflection in the horizontal axis sends $\theta$ to $-\theta$ (modulo $2\pi$). Reflection in the vertical axis sends $\theta$ to $\pi-\theta$. More generally, reflection in the line at angle $\phi$ sends $\theta$ to $2\phi-\theta$. A rotational symmetry by $\delta$ requires matching radii at $\theta$ and $\theta+\delta$, with the allowed rays also matching. Symmetry of the unrestricted equation does not always survive a restricted interval.


### Worked Example 5.4.1: A cardioid with a cusp

Sketch $r=2(1+\sin\theta)$, $-\pi<\theta\leq\pi$, showing significant features.

The radius is always non-negative. It is zero only at $\theta=-\frac\pi2$, and greatest at $\theta=\frac\pi2$, where $r=4$. At $\theta=0,\pi$ the radius is 2, giving axis intersections $(2,0)$ and $(-2,0)$ in Cartesian coordinates. Because $\sin(\pi-\theta)=\sin\theta$, the full curve is symmetric about the vertical axis. Close to the zero, $r\to0$ along the downward ray on both sides, so the cusp has vertical tangent line. Trace each part in angle order.

![The Cartesian radius graph identifies the zero, maximum and symmetry before the cardioid is sketched.](diagrams/04_cardioid.svg)



### Worked Example 5.4.2: Count petals using only non-negative radii

Sketch $r=3\cos2\theta$, $-\pi<\theta\leq\pi$, under the Cambridge convention.

Solve $\cos2\theta\geq0$ and restrict to the given interval. The allowed parts are $(-\pi,-\frac{3\pi}{4}]$, $[-\frac\pi4,\frac\pi4]$ and $[\frac{3\pi}{4},\pi]$. The first and last intervals form the two halves of the same left-hand petal. At their tips the radii are 3, on rays $\theta=0$ and $\theta=\pi$. Each petal starts and ends at the pole on its boundary rays. There are **two**, not four, petals: negative radii are excluded.

![Blue portions are admissible. The dashed orange portions in the radius graph are excluded.](diagrams/04_petals.svg)



### Worked Example 5.4.3: A polar curve with forbidden angles

The curve $C$ has equation $r=1-2\cos\theta$, $0\leq\theta<2\pi$. Determine its valid angular interval and sketch $C$.

Require $\cos\theta\leq\frac12$. Therefore $\frac\pi3\leq\theta\leq\frac{5\pi}{3}$. The endpoints both give $r=0$. The radius reaches its greatest value 3 at $\theta=\pi$, and is 1 on the two vertical rays. Symmetry about the horizontal axis follows from $\cos(2\pi-\theta)=\cos\theta$. The two tangent directions at the pole are $\frac\pi3$ and $\frac{5\pi}{3}$; they are different lines, unlike a cardioid cusp. No extra inner loop from negative values of $r$ should be drawn.

![The negative-radius part is deliberately omitted; the allowed curve has one loop.](diagrams/04_limacon.svg)



::: {.tipbox title="Exam tip"}
For $r=a\sin k\theta$ or $r=a\cos k\theta$, solve for the zeros and the permitted intervals rather than memorising petal counts from graphing websites. Some software plots negative radius on the opposite ray, which is not the Cambridge convention.
:::





::: {.keybox title="Stop and Think"}
On $0\leq\theta<2\pi$, how many petals does $r=2\sin4\theta$ have with $r\geq0$?
:::



### Your Turn

**YT 5.4.1.** Sketch $r=3(1-\cos\theta)$ on $-\pi<\theta\leq\pi$. Mark the cusp and greatest radius.

**YT 5.4.2.** Find the valid intervals for $r=2\sin2\theta$, $0\leq\theta<2\pi$, and sketch it.

---

### Lesson 5.4 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.4.1.** Sketch $r=4\sin\theta$, $0\leq\theta\leq\frac\pi2$. Identify the Cartesian centre of the circle.

**5.4.2.** A curve has polar equation $r=3+\cos\theta$. Explain why it never meets the pole and give the least and greatest radii. Sketch a full revolution.

**5.4.3.** Draw $r=2\cos3\theta$ for $-\frac\pi6\leq\theta\leq\frac\pi2$, excluding all negative radii. State the number of petals.

**5.4.4.** Show that the curves $r=2(1+\cos\theta)$ and $r=2(1+\sin\theta)$ are related by a rotation. State its angle and direction.

**5.4.5.** For $r=2-3\sin\theta$, find the forbidden interval in $0\leq\theta<2\pi$ and the greatest radius. Describe the symmetry.

**5.4.6.** Sketch $r=2\sin3\theta$, $0\leq\theta\leq\pi$. Give the polar coordinates of the tips and explain why there is no petal on the downward ray.

---

## Lesson 5.5: Distances and tangents

**Learning goals.** Select the correct quantity, solve for extrema, use endpoints and identify tangent behaviour.

### 1. Decide which distance is being maximised

A point on $r=f(\theta)$ has coordinates $x=f(\theta)\cos\theta$, $y=f(\theta)\sin\theta$. Distance from the pole is $r$; perpendicular distance from the horizontal axis is $|y|$ and from the vertical axis is $|x|$. If the curve lies entirely on one side of an axis, use the sign of the coordinate to select the relevant expression. In this chapter, distance from the initial line means perpendicular distance from its supporting horizontal line.


![The radius, signed horizontal coordinate and signed vertical coordinate are different quantities.](diagrams/01_triangle.svg)



::: {.keybox title="Key idea"}
To maximise $r$, consider $r'$. To find extreme $y$ or $x$, first form $y=r\sin\theta$ or $x=r\cos\theta$ and differentiate with respect to $\theta$. Include endpoints and any non-differentiable points. For an absolute distance, compare absolute coordinate values; maximising a signed coordinate is not always the same problem.
:::



### Worked Example 5.5.1: Find the point furthest from the pole

For $r=\theta e^{-2\theta}$, $0\leq\theta\leq\frac\pi2$, find the polar coordinates of the point furthest from the pole.

Differentiate using the product rule:
$$\frac{\mathrm dr}{\mathrm d\theta}=e^{-2\theta}(1-2\theta).$$
The exponential is positive; the derivative changes from positive to negative at $\theta=\frac12$. The endpoints cannot be larger because the radius increases before and decreases after this angle. Thus the required point is $\boxed{(\frac1{2e},\frac12)}$.

![The radius to P is the greatest distance, not the vertical height.](diagrams/05_radial.svg)



### Worked Example 5.5.2: Find the extreme Cartesian coordinates

For the cardioid $r=2(1+\cos\theta)$, $-\pi<\theta\leq\pi$, find the greatest $y$ and least $x$.

First use the vertical coordinate:
$$y=2(1+\cos\theta)\sin\theta,$$
$$\frac{\mathrm dy}{\mathrm d\theta}=2(\cos\theta+\cos2\theta)=2(2\cos\theta-1)(\cos\theta+1).$$
Candidates are $\theta=\pm\frac\pi3$ and $\theta=\pi$ (the pole). Compare their $y$ values; the greatest is $\boxed{\frac{3\sqrt3}{2}}$ at $\theta=\frac\pi3$. Next put $u=\cos\theta$, $-1\leq u\leq1$.
$$x=2u(1+u)=2(u+\tfrac12)^2-\tfrac12.$$
Hence $\boxed{x_{\min}=-\frac12}$ at $\theta=\pm\frac{2\pi}{3}$. Completing the square is more efficient than differentiation here.

![Horizontal and vertical support lines touch the curve at the corresponding extrema.](diagrams/05_vertical.svg)

### 2. Tangents at ordinary points and at the pole

Differentiate the parametric equations using the product rule:
$$\begin{aligned}x'&=r'\cos\theta-r\sin\theta,\\y'&=r'\sin\theta+r\cos\theta.\end{aligned}$$
For a regular point, $\frac{\mathrm dy}{\mathrm dx}=\frac{y'}{x'}$ when $x'\ne0$. A horizontal tangent has $y'=0$, $x'\ne0$; a vertical tangent has $x'=0$, $y'\ne0$. When both vanish, these tests are inconclusive. At an approach to the pole along an allowed interval ending at $\theta_0$, the secant from $O$ has direction $\theta$, so its limiting tangent line has direction $\theta_0$ (modulo $\pi$), if the limit exists. Different approaches to the pole can give different tangent lines.


### Worked Example 5.5.3: Distinguish radial and vertical maxima on a petal

A petal has equation $r=3\sin2\theta$, $0\leq\theta\leq\frac\pi2$. Find its greatest radius, greatest distance from the initial line and tangent directions at the pole.

The largest $r$ is 3 at $\theta=\frac\pi4$. The petal is in quadrant I, so distance from the initial line is $y$:
$$y=3\sin2\theta\sin\theta=6\cos\theta(1-\cos^2\theta).$$
Let $u=\cos\theta$, so $0\leq u\leq1$. Then $y=6u-6u^3$, and $\frac{\mathrm dy}{\mathrm du}=6-18u^2=0$ gives $u=\frac1{\sqrt3}$. Both endpoints have height 0; the maximum is $\boxed{\frac4{\sqrt3}}$ at $\theta=\cos^{-1}(\frac1{\sqrt3})$. At the pole, the endpoints $0$ and $\frac\pi2$ give the horizontal and vertical tangent lines. The two maxima are distinct.

![The point furthest from the pole is not the highest point of the petal.](diagrams/05_petal.svg)



### Worked Example 5.5.4: Find a tangent away from the pole

The curve $r=2+\sin\theta$ passes through $P$ at $\theta=0$. Find the equation of the tangent at $P$. Show that the curve also has a horizontal tangent at $\theta=\frac\pi2$.

At $\theta=0$, $r=2$, $r'=\cos0=1$, so $P=(2,0)$.
$$x'=r'\cos\theta-r\sin\theta=1,\qquad y'=r'\sin\theta+r\cos\theta=2.$$
The gradient is $\frac{y'}{x'}=2$. Therefore the tangent is $\boxed{y=2(x-2)}$.
At $\theta=\frac\pi2$, $r=3$, $r'=0$, $x'=-3$, $y'=0$. The point is $(0,3)$ and its horizontal tangent is $y=3$.

![At Q the vertical coordinate is stationary and the tangent is horizontal.](diagrams/05_regular_tangent.svg)



::: {.tipbox title="Common mistake"}
Never set $\frac{\mathrm dr}{\mathrm d\theta}=0$ simply because the question contains the word maximum. Translate the requested geometric quantity into a function first. Check endpoints even when the question is about a stationary point.
:::





::: {.keybox title="Stop and Think"}
For a curve in quadrant IV, a student maximises $y$ to find the point furthest from the horizontal axis. Explain the error.
:::



### Your Turn

**YT 5.5.1.** Find the greatest radius of $r=\theta e^{-\theta}$ on $0\leq\theta\leq2$.

**YT 5.5.2.** Find the greatest $x$ coordinate on $r=4\sin\theta$, $0\leq\theta\leq\pi$.

---

### Lesson 5.5 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.5.1.** For $r=\theta^2 e^{-\theta}$, $0\leq\theta\leq4$, find the polar coordinates of the point furthest from $O$.

**5.5.2.** Show that the greatest height on $r=3(1+\sin\theta)$ is 6, and find the least height, over a full revolution.

**5.5.3.** Find the equation of the tangent at $\theta=\frac\pi4$ to $r=2\sin\theta$.

**5.5.4.** Determine the tangent lines at the pole for the loop $r=2\cos2\theta$, $-\frac\pi4\leq\theta\leq\frac\pi4$.

**5.5.5.** The curve $r=e^{-\theta}\sin\theta$ is defined for $0\leq\theta\leq\pi$. Find the greatest radius exactly.

**5.5.6.** The curve $r=2\theta$ is restricted to $0\leq\theta\leq\frac\pi2$. Show that the angle of its greatest $x$ satisfies $\theta\tan\theta=1$, and verify that there is a solution between $0.8$ and $0.9$.

---

## Lesson 5.6: Intersections of polar curves

**Learning goals.** Find common points including the pole, intersect curves with straight lines and compare radii between intersections.

### 1. Same point, not necessarily the same angular parameter

For two curves $r=f(\theta)$ and $r=g(\theta)$, a non-pole intersection has the same direction modulo $2\pi$ and the same positive radius. Align the angular intervals first, solve $f(\theta)=g(\theta)$ and retain only values admissible for both curves. Then substitute to obtain the radius. Do not include roots at undefined angles or with negative radii.

The pole is special: it may belong to both curves at different angles. Check the equations $f(\theta)=0$ and $g(\theta)=0$ separately. Count $O$ as one geometric point, not several different points.

### Worked Example 5.6.1: Find all geometric intersections

Sketch the circles $r=2\cos\theta$ and $r=2\sin\theta$ together and determine all their intersections.

The first circle uses $-\frac\pi2\leq\theta\leq\frac\pi2$, the second uses $0\leq\theta\leq\pi$. On the common positive-radius rays,
$$2\cos\theta=2\sin\theta\quad\Rightarrow\quad\theta=\frac\pi4,$$
so $r=\sqrt2$. The pole also lies on the first circle (at $\theta=\pm\frac\pi2$) and the second (at $0,\pi$). Hence the intersections are $O$ and $\boxed{(\sqrt2,\frac\pi4)}$. In Cartesian form the non-pole point is $(1,1)$.

![There are two geometric intersections even though only one positive-radius solution comes from equating the functions.](diagrams/06_two_circles.svg)



### Worked Example 5.6.2: Intersect a curve and a Cartesian line

The curve $C$ is $r=2+2\cos\theta$, $-\pi<\theta\leq\pi$. The line $l$ has equation $x=\frac32$. Sketch both on one diagram and find their points of intersection in polar coordinates.

On the line, $r\cos\theta=\frac32$. Substitute the curve and let $u=\cos\theta$:
$$2u(1+u)=\frac32\quad\Rightarrow\quad (2u-1)(2u+3)=0.$$
The root $u=-\frac32$ is impossible. Thus $\theta=\pm\frac\pi3$ and $r=3$. The intersections are $\boxed{(3,\frac\pi3),\ (3,-\frac\pi3)}$. The pole is not on $l$.

![The straight line cuts the cardioid at two angles that will become integration limits.](diagrams/06_line.svg)



### Worked Example 5.6.3: Identify where the outer boundary changes

The curves $C_1:r=3\sin\theta$ and $C_2:r=1+\sin\theta$ are restricted to $0\leq\theta\leq\pi$. Find their non-pole intersections and determine which has the larger radius on each part of the interval.

$$3\sin\theta=1+\sin\theta\quad\Rightarrow\quad\sin\theta=\frac12.$$
At $\theta=\frac\pi6,\frac{5\pi}6$, $r=\frac32$. The pole belongs only to $C_1$ on these intervals. To compare radii, calculate $r_1-r_2=2\sin\theta-1$. At $0$ it is negative; at $\frac\pi2$ positive; at $\pi$ negative. Therefore $C_1$ is outside $C_2$ between the intersection rays, and inside it on the two remaining intervals. Equality holds on the two boundary rays.

![A sketch and one test value per interval reveal the changing radial order.](diagrams/06_switch.svg)



::: {.tipbox title="Common mistake"}
Do not divide a trigonometric equation by $\sin\theta$ or $\cos\theta$ without first checking where that factor is zero. Do not forget a pole intersection merely because the curves reach it at different angles. Check the stated domains separately.
:::





::: {.keybox title="Stop and Think"}
Two polar curves have no solution to $f(\theta)=g(\theta)$ on their common angular interval. Can their loci nevertheless intersect?
:::



### Your Turn

**YT 5.6.1.** Find the intersections of $r=4\sin\theta$ and $r=2$ for $0\leq\theta\leq\pi$.

**YT 5.6.2.** A curve $r=4\cos\theta$ meets the line $y=1$. Find the polar coordinates of both intersections.

---

### Lesson 5.6 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.6.1.** Find all geometric intersections of $r=3\cos\theta$ and $r=3\sin\theta$ over their non-negative-radius intervals in a full revolution.

**5.6.2.** The curves $r=2+\cos\theta$ and $r=2-\cos\theta$ are given over a full revolution. Find the intersections and state which curve has larger radius in the right half-plane.

**5.6.3.** Show that the line $x=1$ intersects $r=4\cos\theta$ on rays $\theta=\pm\frac\pi3$. Give the corresponding polar coordinates.

**5.6.4.** On $0\leq\theta\leq\frac\pi2$, the curves $r=2\sin2\theta$ and $r=2\sin\theta$ intersect. Find all points, taking care when factorising.

**5.6.5.** Find the value of $a>0$ for which $r=a\cos\theta$ passes through the Cartesian point $(2,2)$.

**5.6.6.** The curve $r=2+2\sin\theta$, $0\leq\theta\leq\pi$, intersects the circle $r=3$. Find the intersection angles. Hence state the angles for which the cardioid lies outside the circle.

---

## Lesson 5.7: Area of a polar sector

**Learning goals.** Use the area formula with a justified angular interval, symmetry and trigonometric integration.

### 1. Derive the area rule from small sectors

A small region subtending angle $\delta\theta$ is approximately a circular sector of radius $r$. Its area is approximately $\frac12r^2\delta\theta$, because angles are in radians. Adding such sectors and taking a limit gives the polar area formula.

![A narrow sector has area approximately one half times radius squared times angular width.](diagrams/07_derivation.svg)



::: {.keybox title="Key idea — learn this formula"}
$$\boxed{A=\frac12\int_\alpha^\beta r^2\,\mathrm d\theta}$$
This is the area swept out from the pole between the rays $\theta=\alpha$ and $\theta=\beta$. Use radians, a non-negative radius and a range of rays that traces the requested area once. Cambridge asks candidates to recall this formula; it is not listed as a polar-area formula in MF19.
:::


Before integrating, sketch the curve and shade the required region. The bounds are angles, not values of $r$ or $x$. Square the entire radius before simplifying. If the radius is negative on part of the stated interval, restrict to admissible portions; squaring does not make the negative-radius part valid.


### Worked Example 5.7.1: A sector between two given rays

The curve $r=2\theta$ is given for $0\leq\theta\leq\frac\pi2$. Find the exact area of the region bounded by the curve and the rays $\theta=\frac\pi6$ and $\theta=\frac\pi2$.

![Only the shaded sector is required; the earlier part of the spiral is not included.](diagrams/07_sector.svg)

$$A=\frac12\int_{\pi/6}^{\pi/2}(2\theta)^2\,\mathrm d\theta=2\left[\frac{\theta^3}{3}\right]_{\pi/6}^{\pi/2}.$$
$$\boxed{A=\frac{13\pi^3}{162}}$$



### Worked Example 5.7.2: Use symmetry and a double-angle identity

Find the exact total area enclosed by $r=2(1+\cos\theta)$ over a full revolution.

![The shaded upper half is reflected in the horizontal axis; multiply its area by two.](diagrams/07_cardioid.svg)

The curve is symmetric about the horizontal axis, so compute twice the upper-half area.
$$A=2\left(\frac12\int_0^\pi 4(1+\cos\theta)^2\,\mathrm d\theta\right).$$
Use $\cos^2\theta=\frac{1+\cos2\theta}{2}$:
$$\begin{aligned}A&=\int_0^\pi(6+8\cos\theta+2\cos2\theta)\,\mathrm d\theta\\&=[6\theta+8\sin\theta+\sin2\theta]_0^\pi=\boxed{6\pi}.\end{aligned}$$



### Worked Example 5.7.3: Find one petal, then use symmetry

The curve $r=3\sin3\theta$ is given for $0\leq\theta<2\pi$, with $r\geq0$. Find the total area enclosed by the petals.

![Three equal petals. The shaded one is traced from angle 0 to pi/3.](diagrams/07_petals.svg)

Zeros occur at multiples of $\frac\pi3$. The three positive intervals are $[0,\frac\pi3]$, $[\frac{2\pi}3,\pi]$, $[\frac{4\pi}3,\frac{5\pi}3]$. Integrate over the first and multiply by 3:
$$A=3\left(\frac92\int_0^{\pi/3}\sin^23\theta\,\mathrm d\theta\right).$$
$$\begin{aligned}A&=\frac{27}{4}\left[\theta-\frac{\sin6\theta}{6}\right]_0^{\pi/3}\\&=\boxed{\frac{9\pi}{4}}.\end{aligned}$$
Integrating $\sin^23\theta$ over the entire $0$ to $2\pi$ range would count inadmissible radii and double the required area.



::: {.tipbox title="Exam tip"}
Show the limits and the factor $\frac12$ explicitly. To integrate $\sin^2(k\theta)$ or $\cos^2(k\theta)$, first use a double-angle identity. A correct decimal does not replace an exact answer when the question requests one.
:::





::: {.keybox title="Stop and Think"}
A learner writes $\int_0^\pi r\,\mathrm d\theta$ for a polar area. Identify two errors.
:::



### Your Turn

**YT 5.7.1.** Find the area enclosed by $r=3$, $0\leq\theta\leq\frac\pi3$, and its two boundary rays.

**YT 5.7.2.** Determine the area of the loop $r=2\sin\theta$, $0\leq\theta\leq\pi$, by integration and check geometrically.

---

### Lesson 5.7 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.7.1.** Find the area swept out by $r=\theta$, $1\leq\theta\leq2$.

**5.7.2.** Show that the area of the complete cardioid $r=1-\sin\theta$ is $\frac{3\pi}{2}$.

**5.7.3.** A single petal of $r=4\cos2\theta$ is symmetric about the initial line. Find its exact area.

**5.7.4.** The curve $r=2e^{-\theta}$ is restricted to $0\leq\theta\leq1$. Find the area bounded by the curve and the two endpoint rays.

**5.7.5.** The area of the circle $r=a\cos\theta$, $a>0$, is $9\pi$. Determine $a$.

**5.7.6.** Find the total area enclosed by the permitted petals of $r=2\sin4\theta$ on $0\leq\theta<2\pi$. Explain your multiplier.

---

## Lesson 5.8: Areas between polar curves

**Learning goals.** Interpret a shaded region, identify changing radial boundaries and find intersections before integration.

### 1. Read the region along a ray

A ray through the shaded region starts at an inner radius $r_i$ and ends at an outer radius $r_o$. If these descriptions apply over the same angular interval, subtract the two sector areas:
$$\boxed{A=\frac12\int_\alpha^\beta(r_o^2-r_i^2)\,\mathrm d\theta}.$$
This is a difference of squares, not the square of the difference. For a common interior region bounded by the pole, the outer boundary is the smaller of the available positive radii. For a region inside one curve and outside another, the outer radius must exceed the inner radius. If the required boundary changes, split the integral at the intersection angle. If the curves do not trace the same angular intervals, do not subtract or combine them blindly.


### Worked Example 5.8.1: Subtract two sectors with the same limits

Find the area inside $r=3\sin\theta$ but outside $r=\sin\theta$, between the rays $\theta=\frac\pi6$ and $\theta=\frac\pi2$.

![The required region has an inner and outer radius along every ray.](diagrams/08_annular.svg)

On this interval $\sin\theta>0$, hence $3\sin\theta>\sin\theta$.
$$A=\frac12\int_{\pi/6}^{\pi/2}(9\sin^2\theta-\sin^2\theta)\,\mathrm d\theta$$
$$=4\left[\frac\theta2-\frac{\sin2\theta}{4}\right]_{\pi/6}^{\pi/2}=\boxed{\frac{2\pi}{3}+\frac{\sqrt3}{2}}.$$



### Worked Example 5.8.2: Split a common region at the intersection

Find the exact common area of the interiors of $r=2\cos\theta$ and $r=2\sin\theta$.

![The smaller boundary changes at P, where the ray has angle pi/4.](diagrams/08_common.svg)

The circles overlap only in quadrant I. Equating radii gives $\theta=\frac\pi4$. For $0\leq\theta\leq\frac\pi4$, $2\sin\theta\leq2\cos\theta$; after $\frac\pi4$ the reverse holds. The common area is
$$A=\frac12\int_0^{\pi/4}4\sin^2\theta\,\mathrm d\theta+\frac12\int_{\pi/4}^{\pi/2}4\cos^2\theta\,\mathrm d\theta.$$
By reflection in $\theta=\frac\pi4$, the two areas are equal:
$$A=4\int_0^{\pi/4}\sin^2\theta\,\mathrm d\theta=\left[2\theta-\sin2\theta\right]_0^{\pi/4}=\boxed{\frac\pi2-1}.$$
Notice that the intersection at $O$ does not supply a unique integration angle; the two outer bounding rays come from the geometry.



### Worked Example 5.8.3: Find an area bounded by a curve and a line

The circle $r=4\cos\theta$ is cut by the line $x=1$. Find the exact area of the part of the circle to the right of the line.

![On each shaded ray, the line is the inner boundary and the circle is the outer boundary.](diagrams/08_right_of_line.svg)

Rewrite the line as $r=\sec\theta$ on right-hand rays. The intersections satisfy $4\cos^2\theta=1$, so $\theta=\pm\frac\pi3$. For these rays $4\cos\theta\geq\sec\theta$. Use symmetry about the horizontal axis:
$$\begin{aligned}A&=\int_0^{\pi/3}(16\cos^2\theta-\sec^2\theta)\,\mathrm d\theta\\&=\left[8\theta+4\sin2\theta-\tan\theta\right]_0^{\pi/3}\\&=\boxed{\frac{8\pi}{3}+\sqrt3}.\end{aligned}$$
The result is less than the whole circle's area $4\pi$, as expected.



::: {.tipbox title="Exam tip"}
Draw a ray in each candidate interval and label its inner and outer boundaries. If the requested area is inside both curves, use the smaller radius, not the larger one. When using a straight line, obtain its polar equation and verify it is defined over the integration limits.
:::





::: {.keybox title="Stop and Think"}
A student uses $\frac12\int (r_o-r_i)^2\,\mathrm d\theta$ for the shaded strip. Why is it wrong?
:::



### Your Turn

**YT 5.8.1.** Find the area between $r=3$ and $r=1$ for $0\leq\theta\leq\frac\pi4$.

**YT 5.8.2.** Find the common area of the circles $r=4\cos\theta$ and $r=4\sin\theta$.

---

### Lesson 5.8 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.8.1.** Find the area between $r=2\cos\theta$ and $r=\cos\theta$ for $0\leq\theta\leq\frac\pi3$.

**5.8.2.** The circle $r=3$ intersects $r=6\sin\theta$ on $0\leq\theta\leq\pi$. Determine the area inside the latter curve and outside the former.

**5.8.3.** Find the common area of the interiors of $r=2$ and $r=4\cos\theta$. Use a sketch to determine the limits.

**5.8.4.** The curves $r=2\sin\theta$ and $r=2\cos\theta$ enclose two circles. Find the area inside exactly one of them.

**5.8.5.** The circle $r=2\cos\theta$ is cut by $x=\frac12$. Find the exact area inside the circle and to the right of this line.

**5.8.6.** The region between $r=a\sin\theta$ and $r=\sin\theta$ for $0\leq\theta\leq\pi$ has area $2\pi$. Given $a>1$, determine $a$.

---

## Lesson 5.9: Advanced area problems

**Learning goals.** Find unknown angles or parameters from area conditions and use prerequisite integration techniques effectively.

### 1. When the limits or a parameter are unknown

Some questions give an area or a relationship between areas and ask you to determine an angle or parameter. The method is still geometrical: sketch, identify the region, write an equation involving areas, then solve. Avoid trying to guess a dividing angle from a picture.


### Worked Example 5.9.1: Divide a region into two equal areas

The curve $r=3\theta$, $0\leq\theta\leq\frac\pi2$, bounds a region with the two endpoint rays. The ray $\theta=\alpha$ divides this region into two equal areas. Find $\alpha$ exactly.

![The blue sector must have exactly half the area of the full region.](diagrams/09_equal.svg)

The two regions together form the whole sector. Equate the first area to half of the total:
$$\frac12\int_0^\alpha9\theta^2\,\mathrm d\theta=\frac12\left(\frac12\int_0^{\pi/2}9\theta^2\,\mathrm d\theta\right).$$
The common factor cancels, leaving $\alpha^3=\frac12(\frac\pi2)^3$. Hence
$$\boxed{\alpha=\frac{\pi}{2\sqrt[3]{2}}}.$$
The solution is inside the required interval. The dividing angle is greater than $\frac\pi4$ because the radius grows with angle.

### 2. Select an integration method after squaring the radius

The necessary integration techniques are part of A Level Mathematics 9709. If the squared radius is a product of a polynomial and an exponential, integration by parts may be useful. If it contains a trigonometric expression and its derivative, a substitution may simplify it. Review these methods in context rather than adding a new FP2 topic.

| Form after squaring | Useful method |
|---|---|
| $\cos^2 k\theta$ or $\sin^2 k\theta$ | Double-angle identities |
| $\theta e^{k\theta}$ | Integration by parts |
| $\sin\theta\,F(\cos\theta)$ | Let $u=\cos\theta$ |
| Rational function of the new variable | Partial fractions if needed |


### Worked Example 5.9.2: Use integration by parts

Find the exact area bounded by $r=\sqrt{\theta e^\theta}$ and the rays $\theta=0$ and $\theta=1$.

![The shaded region has angle width 1 radian.](diagrams/09_parts.svg)

Square the radius first: $r^2=\theta e^\theta$. The area is
$$A=\frac12\int_0^1\theta e^\theta\,\mathrm d\theta.$$
Recall $\int u\,\mathrm dv=uv-\int v\,\mathrm du$. Choose $u=\theta$, $\mathrm dv=e^\theta\,\mathrm d\theta$, so $\mathrm du=\mathrm d\theta$, $v=e^\theta$.
$$A=\frac12[(\theta-1)e^\theta]_0^1=\boxed{\frac12}.$$



### Worked Example 5.9.3: Combine substitution and partial fractions

Find the exact area bounded by $r=\sqrt{\frac{\sin\theta}{(1+\cos\theta)(2+\cos\theta)}}$, $0\leq\theta\leq\frac\pi2$, and the bounding rays.

![The radius is real and non-negative on the entire first-quadrant interval.](diagrams/09_substitution.svg)

$$A=\frac12\int_0^{\pi/2}\frac{\sin\theta}{(1+\cos\theta)(2+\cos\theta)}\,\mathrm d\theta.$$
Let $u=\cos\theta$, so $\mathrm du=-\sin\theta\,\mathrm d\theta$. The limits change from $1$ to $0$; reversing the limits removes the negative sign.
$$A=\frac12\int_0^1\frac{1}{(1+u)(2+u)}\,\mathrm du.$$
By partial fractions, the integrand is $\frac1{1+u}-\frac1{2+u}$. Therefore
$$A=\frac12[\ln(1+u)-\ln(2+u)]_0^1=\boxed{\frac12\ln\frac43}.$$
The answer is positive. Do not substitute new limits into an integral that is still expressed in $\theta$.



### Worked Example 5.9.4: Use a sector and a triangle

Points $P$ and $Q$ on the circle $r=3$ have polar angles $0$ and $\frac\pi3$. Find the exact area bounded by the minor arc $PQ$ and the chord $PQ$.

![The shaded segment does not contain the pole. Subtract the triangle from the full sector.](diagrams/09_segment.svg)

The sector between the two rays has area $\frac12\int_0^{\pi/3}9\,\mathrm d\theta=\frac{3\pi}{2}$. Triangle $OPQ$ has two sides of length 3 with included angle $\frac\pi3$, so
$$A_{OPQ}=\frac12(3)(3)\sin\frac\pi3=\frac{9\sqrt3}{4}.$$
The required area is $\boxed{\frac{3\pi}{2}-\frac{9\sqrt3}{4}}$. Use a geometric decomposition if it makes the calculation simpler.



::: {.tipbox title="Exam tip"}
If an area equation yields several possible angles, use the required domain and the geometry to select the correct root. Keep exact constants until the last line. For an area ratio $m:n$, equate $nA_1=mA_2$, not the angular widths.
:::





::: {.keybox title="Stop and Think"}
The radius increases with $\theta$ over $[0,b]$. Must the ray at $\theta=\frac b2$ divide the sector into equal areas?
:::



### Your Turn

**YT 5.9.1.** For $r=2\theta$, $0\leq\theta\leq1$, find the ray that divides the area in the ratio $1:3$ (first area to second).

**YT 5.9.2.** Find the area of the sector $r=\sqrt{\theta e^{-\theta}}$, $0\leq\theta\leq1$.

---

### Lesson 5.9 — Independent practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.9.1.** The region swept out by $r=a\theta$, $0\leq\theta\leq2$, has area 12. Find $a>0$.

**5.9.2.** The curve $r=\sqrt{1+\theta}$ is restricted to $0\leq\theta\leq2$. Determine the exact angle $\alpha$ which bisects the sector area.

**5.9.3.** For $r=\sqrt{\theta e^{2\theta}}$, $0\leq\theta\leq1$, find the exact sector area by integration by parts.

**5.9.4.** Find the area bounded by $r=\sqrt{\frac{\sin\theta}{3+\cos\theta}}$ and its endpoint rays for $0\leq\theta\leq\frac\pi2$.

**5.9.5.** Given $r=\sqrt{\frac{\sin\theta}{(2+\cos\theta)(4+\cos\theta)}}$, $0\leq\theta\leq\frac\pi2$, show that its sector area is $\frac14\ln\frac65$.

**5.9.6.** The curve $r=2\cos\theta$, $0\leq\theta\leq\frac\pi2$, is divided by the ray $\theta=\alpha$ into two regions of equal area. Show that $2\alpha+\sin2\alpha=\frac\pi2$. Verify that $0.4<\alpha<0.5$.

---

## Lesson 5.10: Mixed examination problems

**Learning goals.** Select methods independently and connect sketching, conversion, differentiation and integration in multi-part questions.

### 1. Select a starting method from the question

In an examination, several skills may appear in the same question. Read the last part before starting: your sketch may supply the area limits and an earlier algebraic result may simplify the calculation. Do not redraw a new full curve when only a restricted part is asked for.

| Question asks for... | First mathematical action |
|---|---|
| Sketch a curve | Check $r\geq0$, angular endpoints, zeros and extrema |
| Show a Cartesian equation | Use $r\cos\theta$, $r\sin\theta$, $r^2$ strategically |
| Furthest from pole | Maximise $r$ (or $r^2$) |
| Furthest from horizontal axis | Maximise $|r\sin\theta|$ |
| Area inside or between curves | Sketch, find boundary angles, then integrate |
| A value of a parameter | Set up an equation using the requested condition |


### Worked Example 5.10.1: Investigate a curve and use its shape

The curve $C$ has equation $r=2\sin\theta(1+\cos\theta)$, $0\leq\theta\leq\pi$.

(a) Find the polar coordinates of the point of $C$ furthest from the pole. (b) Sketch $C$, marking its pole behaviour and the intersection with the vertical axis. (c) Find the exact area of the part of the region inside $C$ in quadrant I.

(a) Differentiate and factorise:
$$r'=2(\cos\theta+\cos2\theta)=2(2\cos\theta-1)(1+\cos\theta).$$
Inside the domain, $r'=0$ when $\cos\theta=\frac12$, so $\theta=\frac\pi3$. The two endpoints have radius 0 and the radius is positive in between. The required point is $\boxed{(\frac{3\sqrt3}{2},\frac\pi3)}$.

(b) Radius increases up to $\frac\pi3$ and then decreases. At $\theta=\frac\pi2$, $r=2$. Both limiting rays at $O$ are horizontal (angles 0 and $\pi$). The curve lies in the upper half-plane.


![The first-quadrant part is shaded. The radius maximum lies on a different ray from the vertical intercept.](diagrams/10_we1.svg)

(c) The first quadrant means $0\leq\theta\leq\frac\pi2$.
$$A=2\int_0^{\pi/2}\sin^2\theta(1+2\cos\theta+\cos^2\theta)\,\mathrm d\theta.$$
Use $\sin^2\theta=\frac{1-\cos2\theta}{2}$, substitute $u=\sin\theta$ in the middle term, and use $\sin^2\theta\cos^2\theta=\frac{1-\cos4\theta}{8}$ in the final term.
$$A=2\left(\frac\pi4+\frac23+\frac\pi{16}\right)=\boxed{\frac{5\pi}{8}+\frac43}.$$



### Worked Example 5.10.2: Link Cartesian geometry with polar integration

The curve $C$ has polar equation $r=6\cos\theta$, $-\frac\pi2\leq\theta\leq\frac\pi2$. The line $l$ is $x=3$.

(a) Show that $C$ is a circle, and state its centre and radius. (b) Find the intersection angles of $C$ and $l$. (c) Use polar integration to determine the area of the region enclosed by $C$ and $l$ to the right of $l$. Check the answer geometrically.

(a) $x^2+y^2=6x$ gives $(x-3)^2+y^2=9$, centre $(3,0)$ and radius 3.

(b) $r\cos\theta=3$ implies $6\cos^2\theta=3$. The allowed angles are $\pm\frac\pi4$. The radius is $3\sqrt2$ at both points.


![The line goes through the centre and cuts the circle into two equal parts.](diagrams/10_we2.svg)

(c) The inner radius is $3\sec\theta$. By symmetry,
$$A=\int_0^{\pi/4}(36\cos^2\theta-9\sec^2\theta)\,\mathrm d\theta$$
$$=[18\theta+9\sin2\theta-9\tan\theta]_0^{\pi/4}=\boxed{\frac{9\pi}{2}}.$$
The circle is cut in half through its centre, so its half-area is also $\frac12\pi(3)^2$. This confirms the result.



### Worked Example 5.10.3: Work with a restricted curve and prove its equation

The curve $C$ is $r=\sqrt{1-\cos\theta}$, $0\leq\theta\leq\frac\pi2$.

(a) Sketch $C$ and mark its endpoints. (b) Find the exact area of its sector. (c) Show that its Cartesian equation satisfies $(x^2+y^2)(1-x^2-y^2)^2=x^2$. Explain the necessary restrictions.

(a) The radius is non-negative and increasing, from 0 to 1. It leaves $O$ along the initial line, stays in quadrant I and ends at $(1,\frac\pi2)$ in polar form, or $(0,1)$ in Cartesian form.


![The curve is restricted to one quadrant, not the entire locus of the resulting algebraic equation.](diagrams/10_we3.svg)

(b) The squared radius is already simplified:
$$A=\frac12\int_0^{\pi/2}(1-\cos\theta)\,\mathrm d\theta=\boxed{\frac\pi4-\frac12}.$$
(c) Since $r^2=1-\cos\theta$, multiply by $r$:
$$r(1-r^2)=r\cos\theta=x.$$
Squaring gives $r^2(1-r^2)^2=x^2$, as required. The original curve requires $x\geq0$, $y\geq0$, $0\leq r\leq1$. For these restrictions, the squared relation gives $r(1-r^2)=x$ with the correct sign. The pole is included separately. The equation without restrictions may include other branches.



::: {.tipbox title="Final exam tip"}
Use exact trigonometric values wherever possible; label polar pairs as $(r,\theta)$. For Show that, display sufficient algebra. For Hence, use the previous result. A sketch needs the correct qualitative shape and significant labelled features, not a dense table of points.
:::





::: {.keybox title="Stop and Think"}
A question gives a curve and asks for an area bounded by it and a straight line. What should you do before integrating?
:::



### Your Turn

**YT 5.10.1.** The curve $r=2\sin\theta$, $0\leq\theta\leq\pi$, has equation $x^2+(y-1)^2=1$. Hence find the greatest height, and verify using the polar equation.

**YT 5.10.2.** The curve $r=3-\theta$, $0\leq\theta\leq3$, is given. Find the area of its full sector and the polar coordinates of its greatest radius.

---

### Lesson 5.10 — Mixed examination practice

Show sufficient working. Give exact answers unless stated otherwise. For sketches, label significant features and draw only the permitted parts.

**5.10.1.** **[10 marks]** The curve $C$ has equation $r=2(1-\sin\theta)$, $-\frac\pi2\leq\theta\leq\frac\pi2$.

(a) State the least and greatest radii and the corresponding angles. [2]

(b) Sketch $C$, showing its intercepts and the behaviour at the pole. [3]

(c) Find the exact area bounded by the first-quadrant part of $C$ and the initial line. [5]

**5.10.2.** **[10 marks]** The curve $r=2\cos2\theta$ is given for $-\frac\pi2\leq\theta\leq\frac\pi2$.

(a) State its admissible interval and sketch the curve. [4]

(b) Give the equations of its tangent lines at the pole. [2]

(c) Find its enclosed area. [4]

**5.10.3.** **[11 marks]** The curve $C$ has equation $r=4\sin\theta$ for $0\leq\theta\leq\pi$.

(a) Show that it represents a circle and give its centre. [2]

(b) Find the polar coordinates of its intersections with the line $y=3$. [3]

(c) Sketch both curves and find the exact area inside $C$ above $y=3$. [6]

**5.10.4.** **[10 marks]** Two curves have equations $C_1:r=3+\sin\theta$ and $C_2:r=3-\sin\theta$ for $-\pi<\theta\leq\pi$.

(a) Determine their points of intersection. [2]

(b) Sketch both on the same diagram and shade the area inside $C_1$ but outside $C_2$. [3]

(c) Hence show that this area is 12 square units. [5]

**5.10.5.** **[11 marks]** A curve $C$ is given by $r=2+\cos\theta$ for $-\pi<\theta\leq\pi$.

(a) Sketch $C$ with its least and greatest radii. [3]

(b) Show that the greatest $y$ coordinate is attained when $\cos\theta=\frac{\sqrt3-1}{2}$. [4]

(c) Find its exact enclosed area. [4]

**5.10.6.** **[10 marks]** The curve $C$ is $r=\sqrt{\frac{\theta}{1+\theta}}$, $0\leq\theta\leq2$.

(a) Show that $r$ is increasing. [2]

(b) Sketch the curve and state the exact polar coordinates of its endpoint at $\theta=2$. [3]

(c) Find the exact area swept out between the bounding rays. [5]

**5.10.7.** **[9 marks]** The curve $r=2e^\theta$, $0\leq\theta\leq\ln2$, and the endpoint rays enclose a region $R$.

(a) Sketch $R$ and find its exact area. [4]

(b) A ray $\theta=\alpha$ divides $R$ into two regions whose areas are in the ratio $1:2$, with the smaller region adjacent to the initial line. Find $\alpha$ exactly. [5]

**5.10.8.** **[11 marks]** The curve $r=\theta e^{-\theta}$ is restricted to $0\leq\theta\leq2$.

(a) Find the greatest distance from the pole and the angle at which it occurs. [3]

(b) Sketch $C$. [3]

(c) Use integration by parts to find the exact sector area. [5]

**5.10.9.** **[11 marks]** The circle $r=1$ and the curve $C:r=2\sin\theta$, $0\leq\theta\leq\pi$, are given.

(a) Sketch them on one diagram and find the points of intersection in polar form. [5]

(b) Determine the exact area inside $C$ but outside $r=1$. [6]

**5.10.10.** **[12 marks]** The curve $C$ has equation $r=2\sin^2\theta$, $0\leq\theta\leq\pi$.

(a) Sketch $C$ and identify its maximum radius and tangent line at the pole. [4]

(b) Show that $C$ satisfies $(x^2+y^2)^3=4y^4$. [3]

(c) Find the exact enclosed area. [5]

---

## Revision Sheet — Polar Coordinates

### 1. Coordinate conversion and restrictions

$$x=r\cos\theta,\qquad y=r\sin\theta,\qquad r^2=x^2+y^2.$$
$$r^2\cos2\theta=x^2-y^2,\qquad r^2\sin2\theta=2xy.$$
Use radians and $r\geq0$. Select the correct quadrant when finding an angle. At the pole the angle is not unique. When multiplying or dividing by $r$, or squaring an equation, check the pole and the sign and interval restrictions.

### 2. Sketching

Find permitted intervals, zeros of $r$, endpoint values, axis crossings, symmetry, and least/greatest radii. Trace the curve ray by ray. At $r=0$, limiting tangent directions at the pole come from the corresponding limiting angles, modulo $\pi$. Exclude all negative radii. A sketch should show only the requested interval.

| Curve | Features for an unrestricted admissible revolution |
|---|---|
| $r=a$ | Circle centred at pole, radius $a$ |
| $r=a\cos\theta$ | Circle with centre $(\frac a2,0)$ and radius $\frac a2$ ($a>0$) |
| $r=a\sin\theta$ | Circle with centre $(0,\frac a2)$ and radius $\frac a2$ ($a>0$) |
| $r=a(1+\cos\theta)$ | Right-facing cardioid, cusp at $O$ |
| $r=a\sin k\theta$ | Find positive intervals between zeros; do not plot negative radii |
| $r=a\theta$ | Increasing spiral for $a>0$, $\theta\geq0$ |

### 3. Distances and tangents

Distance from pole: $r$. Perpendicular distance from the horizontal axis: $|r\sin\theta|$. From the vertical axis: $|r\cos\theta|$. Use the relevant derivative and compare endpoints. For regular points,
$$\frac{\mathrm dx}{\mathrm d\theta}=r'\cos\theta-r\sin\theta,\qquad\frac{\mathrm dy}{\mathrm d\theta}=r'\sin\theta+r\cos\theta.$$
Use the parametric derivative formula when its denominator is non-zero. If both derivatives vanish, analyse the curve separately.

### 4. Intersections and areas

At non-pole intersections equate the positive radii on matching rays, with angles reduced to a common interval. Check the pole separately. A line $x=c$ gives $r\cos\theta=c$; a line $y=c$ gives $r\sin\theta=c$.

::: {.keybox title="Recall — not listed as a polar-area formula in MF19"}
$$A=\frac12\int_\alpha^\beta r^2\,\mathrm d\theta$$
$$A=\frac12\int_\alpha^\beta(r_o^2-r_i^2)\,\mathrm d\theta$$
For common regions use the smaller admissible outer radius; split at boundary changes. Make sure every required region is swept out exactly once.
:::

### 5. Calculus reminders

The standard double-angle identities, product rule and parametric derivative relationship are included in MF19. Derive the squared-trig forms as needed:
$$\sin^2\theta=\frac{1-\cos2\theta}{2},\qquad\cos^2\theta=\frac{1+\cos2\theta}{2}.$$
Select substitutions after squaring $r$; change limits when changing variables. Use integration by parts for products of polynomial and exponential functions.

::: {.tipbox title="Before handing in an examination answer"}
Check the domain, pole behaviour, labelled features, limits, inner and outer radii, factor one half, exact answers and all candidate roots.
:::

---

## Teacher solutions

These solutions provide mathematical reasoning and reference sketches where appropriate. Equivalent forms and valid alternative methods are acceptable unless the method is specified. Marks in mixed practice are suggested, not official Cambridge allocations.

---

### Solutions 5.1 — The polar coordinate system

**Stop and Think.** No. Their angles differ by $2\pi$, and both radii are 3. They represent the same point in quadrant III.

#### Your Turn solutions

**YT 5.1.1.** $x=6\cos\frac{5\pi}{3}=3$, $y=6\sin\frac{5\pi}{3}=-3\sqrt3$. Answer $(3,-3\sqrt3)$.

**YT 5.1.2.** $r=\sqrt8=2\sqrt2$; quadrant II and reference angle $\frac{\pi}{4}$ give $\boxed{(2\sqrt2,\frac{3\pi}{4})}$.

#### Practice solutions

**5.1.1.** $P=(4,-4\sqrt3)$.

**5.1.2.** $r=7$, direction vertically down: $\theta=\frac{3\pi}{2}$.

**5.1.3.** $r=2$, quadrant IV, reference angle $\frac{\pi}{6}$; $(2,-\frac{\pi}{6})$.

**5.1.4.** $6\sin\theta=3$ and quadrant II give $\theta=\frac{5\pi}{6}$; $(6,\frac{5\pi}{6})$.

**5.1.5.** The heights are both 2; the horizontal coordinates are $2\sqrt3$ and $-2\sqrt3$. Thus $PQ=4\sqrt3$.

**5.1.6.** $r\cos\frac{2\pi}{3}=-\frac r2=-5$, so $r=10$ and $y=5\sqrt3$.

---

### Solutions 5.2 — Polar and Cartesian equations

**Stop and Think.** No. $x^2+y^2=5x$ gives $(x-\frac52)^2+y^2=\frac{25}{4}$, so the circle has radius $\frac52$.

#### Your Turn solutions

**YT 5.2.1.** $r^2=8r\sin\theta$ gives $x^2+(y-4)^2=16$. Centre $(0,4)$, radius 4; $0\leq\theta\leq\pi$ traces it.

**YT 5.2.2.** $xy=\frac12r^2\sin2\theta=6$, so $r^2=\frac{12}{\sin2\theta}$, requiring $\sin2\theta>0$.

#### Practice solutions

**5.2.1.** $r\sin\theta=3$, so $y=3$, the whole horizontal line.

**5.2.2.** $r^2=4r\cos\theta-6r\sin\theta$, hence $r=4\cos\theta-6\sin\theta$, restricted to non-negative values. The pole is recovered where the right side is zero.

**5.2.3.** Multiply by $r^2$ and substitute $r^2\sin2\theta=2xy$. The left side is a square, so $18xy\geq0$.

**5.2.4.** $r-r\cos\theta=2$ gives $r=x+2$. Square: $x^2+y^2=(x+2)^2$, so $y^2=4x+4$. This forces $x\geq-1$ and therefore $x+2>0$.

**5.2.5.** $r^2+4r\cos\theta=0$. Thus $r=-4\cos\theta$; $\frac{\pi}{2}\leq\theta\leq\frac{3\pi}{2}$. Both endpoints are the pole.

**5.2.6.** $x=2$, $y=2\tan\theta$. Endpoints $(2,0)$ and $(2,2)$; the vertical line segment between them.

---

### Solutions 5.3 — Sketching polar curves

**Stop and Think.** No, $e^{-\theta}>0$. The derivative is negative; greatest radius 1 at $\theta=0$.

#### Your Turn solutions

**YT 5.3.1.** The radius increases from 1 to $1+\pi$ and is $1+\frac\pi2$ on the upward ray. Start at $(1,0)$ and end at $(1+\pi,\pi)$; no pole.

![The increasing radius produces a half-turn spiral.](diagrams/sol_03_yt1.svg)

**YT 5.3.2.** $r$ decreases from 4 to $4e^{-\pi}$; range $4e^{-\pi}\leq r\leq4$. It stays in the upper half-plane.

![A decreasing spiral.](diagrams/sol_03_yt2.svg)

#### Practice solutions

**5.3.1.** A circular arc of radius 2, from $(\sqrt2,-\sqrt2)$ to $(0,2)$, swept anticlockwise.

![Only the indicated arc is drawn.](diagrams/sol_03_1.svg)

**5.3.2.** $r$ decreases from $\pi$ to 0; at $\frac\pi2$ radius $\frac\pi2$. It reaches the pole along the negative horizontal ray, $\theta=\pi$.

![The curve winds towards the pole.](diagrams/sol_03_2.svg)

**5.3.3.** $r'=\frac1{1+\theta}>0$; the radius starts at 0 and ends at $\ln(1+\pi)$. The middle radius is $\ln(1+\frac\pi2)$.

![Increasing radius, restricted to the upper half-plane.](diagrams/sol_03_3.svg)

**5.3.4.** $x=\frac{3\cos\theta}{\theta}\to+\infty$, $y=\frac{3\sin\theta}{\theta}\to3$ as $\theta\to0^+$. Endpoint $(0,\frac6\pi)$.

![The first-quadrant branch approaches the asymptote.](diagrams/sol_03_4.svg)

**5.3.5.** Require $\theta\geq1$. The curve starts at $O$ along the ray $\theta=1$, with increasing radius to $\pi-1$ at $\theta=\pi$.

![Excluded negative radii are not plotted.](diagrams/sol_03_5.svg)

**5.3.6.** The radius strictly decreases. It starts at $(2,0)$ and ends on the downward ray with radius $\frac2{1+3\pi/2}$. Opposite angles in the allowed interval do not in general have equal radii, so the reflected arc differs.

![Three-quarter-turn decreasing spiral.](diagrams/sol_03_6.svg)

---

### Solutions 5.4 — Circles, cardioids and petals

**Stop and Think.** Four: one positive interval of length $\frac\pi4$ in each period $\frac\pi2$. The negative intervals are not drawn.

#### Your Turn solutions

**YT 5.4.1.** $r=0$ at 0; $r=6$ at $\pi$; $r=3$ at $\pm\frac\pi2$. Horizontal symmetry, cusp with horizontal tangent.

![Left-facing cardioid.](diagrams/sol_04_yt1.svg)

**YT 5.4.2.** $[0,\frac\pi2]$ and $[\pi,\frac{3\pi}{2}]$. Tips of radius 2 at $\frac\pi4$ and $\frac{5\pi}{4}$.

![Two permitted petals.](diagrams/sol_04_yt2.svg)

#### Practice solutions

**5.4.1.** $x^2+(y-2)^2=4$; centre $(0,2)$. The domain gives only the right semicircle, from $O$ to $(0,4)$.

![Right-hand semicircle.](diagrams/sol_04_1.svg)

**5.4.2.** $2\leq r\leq4$. Minimum at $\pi$, maximum at 0, radius 3 on vertical rays. Horizontal symmetry.

![No cusp or pole.](diagrams/sol_04_2.svg)

**5.4.3.** $r\geq0$ on $[-\frac\pi6,\frac\pi6]$ and at the isolated endpoint $\frac\pi2$, which is the pole already drawn. One petal, tip $(2,0)$.

![The stated interval gives one complete petal.](diagrams/sol_04_3.svg)

**5.4.4.** Since $\sin\theta=\cos(\theta-\frac\pi2)$, rotate the complete first curve anticlockwise through $\frac\pi2$ about $O$.

**5.4.5.** Let $\alpha=\sin^{-1}(\frac23)$. Negative radius for $\alpha<\theta<\pi-\alpha$. Greatest radius 5 at $\frac{3\pi}{2}$; vertical symmetry for the full admissible curve.

![Only non-negative radii are shown.](diagrams/sol_04_5.svg)

**5.4.6.** Valid intervals $[0,\frac\pi3]$ and $[\frac{2\pi}3,\pi]$. Tips $(2,\frac\pi6)$ and $(2,\frac{5\pi}6)$. The downward ray is outside the domain.

![Two upper petals only.](diagrams/sol_04_6.svg)

---

### Solutions 5.5 — Distances and tangents

**Stop and Think.** In quadrant IV, $y\leq0$, so the distance is $-y$. The furthest point has the least $y$, not the greatest.

#### Your Turn solutions

**YT 5.5.1.** $r'=e^{-\theta}(1-\theta)$ changes sign at 1. Greatest $r=\frac1e$ at $\theta=1$.

**YT 5.5.2.** $x=4\sin\theta\cos\theta=2\sin2\theta$. Greatest $x=2$ at $\theta=\frac\pi4$.

#### Practice solutions

**5.5.1.** $r'=e^{-\theta}\theta(2-\theta)$. Increasing to $\theta=2$, then decreasing; point $(4e^{-2},2)$.

**5.5.2.** Put $u=\sin\theta$. Then $y=3(u+u^2)=3(u+\frac12)^2-\frac34$, $-1\leq u\leq1$. Least $-\frac34$ at $u=-\frac12$; greatest is 6 at $u=1$ (other endpoint 0).

**5.5.3.** $x=\sin2\theta$, $y=1-\cos2\theta$. At $\frac\pi4$ the point is $(1,1)$; $x'=0$, $y'=2$, so tangent $x=1$.

**5.5.4.** The radius vanishes at both endpoints. Limiting ray directions $\pm\frac\pi4$ give tangent lines $y=x$ and $y=-x$.

**5.5.5.** $r'=e^{-\theta}(\cos\theta-\sin\theta)$. Unique interior maximum at $\frac\pi4$; endpoints zero. Greatest $r=\frac{e^{-\pi/4}}{\sqrt2}$.

**5.5.6.** $x=2\theta\cos\theta$, $x'=2(\cos\theta-\theta\sin\theta)$. Inside the interval, $x'=0$ iff $\theta\tan\theta=1$. The function $g(\theta)=\theta\tan\theta-1$ is continuous and strictly increasing on $(0,\frac\pi2)$. $g(0.8)\approx-0.176$, $g(0.9)\approx0.134$. Thus there is a unique root; endpoints have $x=0$, so it is the maximum.

---

### Solutions 5.6 — Intersections of polar curves

**Stop and Think.** Yes, they can meet at the pole if both have a zero radius at different permitted angles. Also align equivalent directions modulo $2\pi$ before comparing positive radii.

#### Your Turn solutions

**YT 5.6.1.** $\sin\theta=\frac12$, so $(2,\frac\pi6)$ and $(2,\frac{5\pi}6)$. No common pole.

**YT 5.6.2.** Use $4\cos\theta\sin\theta=1$, so $\sin2\theta=\frac12$. On $0<\theta<\frac\pi2$, $\theta=\frac\pi{12}$ or $\frac{5\pi}{12}$. Radii $4\cos\frac\pi{12}=\sqrt6+\sqrt2$ and $4\cos\frac{5\pi}{12}=\sqrt6-\sqrt2$.

#### Practice solutions

**5.6.1.** Non-pole: $\theta=\frac\pi4$, $r=\frac{3\sqrt2}{2}$. Both pass through $O$ at different angles, so include $O$.

![The two circles meet at the pole and in quadrant I.](diagrams/sol_06_1.svg)

**5.6.2.** $2\cos\theta=0$, so $(2,\frac\pi2)$ and $(2,\frac{3\pi}2)$. Neither contains $O$. For $\cos\theta>0$, the first has larger radius.

**5.6.3.** $4\cos^2\theta=1$. On admissible rays $\cos\theta\geq0$, so $\cos\theta=\frac12$. Thus $(2,\pm\frac\pi3)$.

**5.6.4.** $2\sin\theta(2\cos\theta-1)=0$. At $\theta=0$, both pass through $O$. At $\theta=\frac\pi3$, $r=\sqrt3$. No other solutions.

**5.6.5.** $r=2\sqrt2$ and $\theta=\frac\pi4$. So $a\frac{\sqrt2}{2}=2\sqrt2$, giving $a=4$.

**5.6.6.** $\sin\theta=\frac12$, giving $\frac\pi6,\frac{5\pi}6$. Outside for $\frac\pi6<\theta<\frac{5\pi}6$.

![The radial order changes at the two intersection angles.](diagrams/sol_06_6.svg)

---

### Solutions 5.7 — Area of a polar sector

**Stop and Think.** The integrand must be $r^2$, and the integral must be multiplied by $\frac12$.

#### Your Turn solutions

**YT 5.7.1.** $\frac12\int_0^{\pi/3}9\,\mathrm d\theta=\frac{3\pi}{2}$.

**YT 5.7.2.** $A=2\int_0^\pi\sin^2\theta\,\mathrm d\theta=\pi$. It is a circle of radius 1, which confirms the result.

#### Practice solutions

**5.7.1.** $A=\frac12[\frac{\theta^3}{3}]_1^2=\frac76$.

**5.7.2.** $A=\frac12\int_0^{2\pi}(1-2\sin\theta+\sin^2\theta)\,\mathrm d\theta$. The integrals are $2\pi$, 0 and $\pi$ respectively, giving $\frac{3\pi}{2}$.

**5.7.3.** The adjacent zeros are $\pm\frac\pi4$. Thus $A=8\int_{-\pi/4}^{\pi/4}\cos^22\theta\,\mathrm d\theta=2\pi$.

**5.7.4.** $A=2\int_0^1e^{-2\theta}\,\mathrm d\theta=[-e^{-2\theta}]_0^1=1-e^{-2}$.

**5.7.5.** $A=\frac{a^2}{2}\int_{-\pi/2}^{\pi/2}\cos^2\theta\,\mathrm d\theta=\frac{a^2\pi}{4}=9\pi$. Hence $a=6$.

**5.7.6.** One petal is on $[0,\frac\pi4]$ and has area $2\int_0^{\pi/4}\sin^24\theta\,\mathrm d\theta=\frac\pi4$. Four positive intervals give four petals; total $\pi$.

![Multiply the shaded petal by four, not eight.](diagrams/sol_07_6.svg)

---

### Solutions 5.8 — Areas between polar curves

**Stop and Think.** Sector areas depend on the square of each radius. Subtract inner sector area from outer sector area: $\frac12\int(r_o^2-r_i^2)\,\mathrm d\theta$.

#### Your Turn solutions

**YT 5.8.1.** $\frac12(9-1)\frac\pi4=\pi$.

**YT 5.8.2.** The boundary switches at $\frac\pi4$. By symmetry $A=16\int_0^{\pi/4}\sin^2\theta\,\mathrm d\theta=2\pi-4$.

#### Practice solutions

**5.8.1.** $A=\frac32\int_0^{\pi/3}\cos^2\theta\,\mathrm d\theta=\frac\pi4+\frac{3\sqrt3}{16}$.

**5.8.2.** Intersections: $\theta=\frac\pi6,\frac{5\pi}6$. The region is $\frac12\int_{\pi/6}^{5\pi/6}(36\sin^2\theta-9)\,\mathrm d\theta$. Integrating gives $[\frac92\theta-\frac92\sin2\theta]_{\pi/6}^{5\pi/6}=\boxed{3\pi+\frac{9\sqrt3}{2}}$.

![The shaded region is outside the small circle and inside the upper circle.](diagrams/sol_08_2.svg)

**5.8.3.** The admissible directions of the offset circle are $[-\frac\pi2,\frac\pi2]$; the switch is $\pm\frac\pi3$. Thus $A=\int_0^{\pi/3}4\,\mathrm d\theta+\int_{\pi/3}^{\pi/2}16\cos^2\theta\,\mathrm d\theta=\boxed{\frac{8\pi}{3}-2\sqrt3}$.

![The common area requires three ray intervals (or two by symmetry).](diagrams/sol_08_3.svg)

**5.8.4.** Each circle has area $\pi$ and the common area is $\frac\pi2-1$. Count each circle, then subtract the common area twice: $2\pi-2(\frac\pi2-1)=\boxed{\pi+2}$.

**5.8.5.** The line is $r=\frac12\sec\theta$. Intersection angles $\pm\frac\pi3$. Use $A=\int_0^{\pi/3}(4\cos^2\theta-\frac14\sec^2\theta)\,\mathrm d\theta=[2\theta+\sin2\theta-\frac14\tan\theta]_0^{\pi/3}=\boxed{\frac{2\pi}{3}+\frac{\sqrt3}{4}}$.

**5.8.6.** $A=\frac12(a^2-1)\int_0^\pi\sin^2\theta\,\mathrm d\theta=\frac\pi4(a^2-1)=2\pi$. Therefore $a^2=9$, $a=3$.

---

### Solutions 5.9 — Advanced area problems

**Stop and Think.** No. With a strictly increasing radius, the second half of the angular interval has larger area; the area-bisecting angle is greater than $\frac b2$.

#### Your Turn solutions

**YT 5.9.1.** The first area is one quarter of the total. Thus $\alpha^3=\frac14$, so $\alpha=\frac1{\sqrt[3]4}$.

**YT 5.9.2.** $A=\frac12\int_0^1\theta e^{-\theta}\,\mathrm d\theta=\frac12[-(\theta+1)e^{-\theta}]_0^1=\frac12-\frac1e$.

#### Practice solutions

**5.9.1.** $A=\frac{a^2}{2}[\frac{\theta^3}{3}]_0^2=\frac{4a^2}{3}$. Therefore $a^2=9$, $a=3$.

**5.9.2.** The first area is $\frac12(\alpha+\frac{\alpha^2}{2})$ and total area is 2. Set first area equal to 1: $\alpha^2+2\alpha-4=0$. Thus $\alpha=\sqrt5-1$ (the positive root).

**5.9.3.** $A=\frac12[\frac{\theta e^{2\theta}}2-\frac{e^{2\theta}}4]_0^1=\boxed{\frac{e^2+1}{8}}$.

**5.9.4.** $A=\frac12\int_0^1\frac{\mathrm du}{3+u}$ with $u=\cos\theta$. Thus $A=\frac12\ln\frac43$.

**5.9.5.** Substitute $u=\cos\theta$ and reverse limits. Then $\frac1{(2+u)(4+u)}=\frac12(\frac1{2+u}-\frac1{4+u})$. Hence $A=\frac14[\ln(2+u)-\ln(4+u)]_0^1=\frac14\ln\frac65$.

**5.9.6.** $A(\alpha)=2\int_0^\alpha\cos^2\theta\,\mathrm d\theta=\alpha+\frac12\sin2\alpha$. The total is $\frac\pi2$, so $A(\alpha)=\frac\pi4$. Set $g(\alpha)=2\alpha+\sin2\alpha-\frac\pi2$; $g(0.4)\approx-0.05344$, $g(0.5)\approx0.27067$. Continuity and $g'=4\cos^2\alpha>0$ in the interior establish a unique root in the interval.

---

### Solutions 5.10 — Mixed examination problems

**Stop and Think.** Sketch both, find the intersection angles, identify the requested region, write the line in polar form, check the inner and outer radii and select limits.

#### Your Turn solutions

**YT 5.10.1.** The circle has centre $(0,1)$ and radius 1, giving greatest height 2. Also $y=2\sin^2\theta\leq2$, with equality at $\frac\pi2$.

**YT 5.10.2.** The radius decreases from 3 to 0. The greatest radius is at $(3,0)$. Area $\frac12\int_0^3(3-\theta)^2\,\mathrm d\theta=\frac92$.

#### Practice solutions

**5.10.1.** (a) Least radius 0 at $\frac\pi2$, greatest 4 at $-\frac\pi2$. (b) Radius decreases from 4 to 0. The curve is on the right of the vertical axis, meeting the initial line at $(2,0)$ and the negative vertical axis at $(4,-\frac\pi2)$. It reaches $O$ with vertical tangent line.


![Only the right-hand portion is drawn; the required part is shaded.](diagrams/sol_10_1.svg)

(c) The angular interval is $[0,\frac\pi2]$. $A=2\int_0^{\pi/2}(1-2\sin\theta+\sin^2\theta)\,\mathrm d\theta=2(\frac\pi2-2+\frac\pi4)=\boxed{\frac{3\pi}{2}-4}$. Marks: extrema 2; sketch features 3; limits/formula 2, integration and exact result 3.

**5.10.2.** (a) $\cos2\theta\geq0$ gives $-\frac\pi4\leq\theta\leq\frac\pi4$. The tip is $(2,0)$, endpoints at $O$, with symmetry in the initial line.


![One permitted petal.](diagrams/sol_10_2.svg)

(b) Limiting angles $\pm\frac\pi4$ give $y=x$ and $y=-x$. (c) $A=2\int_{-\pi/4}^{\pi/4}\cos^22\theta\,\mathrm d\theta=\boxed{\frac\pi2}$. Marks: domain 2, sketch 2; tangents 2; limits and integration 4.

**5.10.3.** (a) $x^2+(y-2)^2=4$, centre $(0,2)$ and radius 2. (b) $4\sin^2\theta=3$ gives $\theta=\frac\pi3,\frac{2\pi}3$, $r=2\sqrt3$ at both points. (c) The line gives $r=3\csc\theta$.


![The cap is bounded by the circle above and the horizontal line below.](diagrams/sol_10_3.svg)

By symmetry,
$$A=\int_{\pi/3}^{\pi/2}(16\sin^2\theta-9\csc^2\theta)\,\mathrm d\theta$$
$$=[8\theta-4\sin2\theta+9\cot\theta]_{\pi/3}^{\pi/2}=\boxed{\frac{4\pi}{3}-\sqrt3}.$$
Marks: conversion 2; equation, angles, radii 3; sketch 2, setup 2, integration 2.

**5.10.4.** (a) Equate radii: $2\sin\theta=0$, so $(3,0)$ and $(3,\pi)$. Neither passes through $O$. (b) In the upper half-plane $C_1$ has larger radius; in the lower half-plane $C_2$ does. Both curves are symmetric about the vertical axis.


![The shaded region is the upper strip between the two curves.](diagrams/sol_10_4.svg)

(c) The required interval is $0\leq\theta\leq\pi$:
$$A=\frac12\int_0^\pi[(3+\sin\theta)^2-(3-\sin\theta)^2]\,\mathrm d\theta=6\int_0^\pi\sin\theta\,\mathrm d\theta=\boxed{12}.$$
Marks: intersections 2; sketch and shading 3; correct limits, difference of squares, simplifying, integration and result 5.

**5.10.5.** (a) $1\leq r\leq3$, minimum at $\pi$, maximum at 0, horizontal symmetry and vertical intercept radii 2.


![The radius remains strictly positive, so the curve has no cusp.](diagrams/sol_10_5.svg)

(b) $y=(2+\cos\theta)\sin\theta$. Set $y'=2\cos\theta+\cos2\theta=0$. With $u=\cos\theta$, $2u^2+2u-1=0$ gives $u=\frac{-1\pm\sqrt3}{2}$. Reject the root below $-1$. On $0\leq\theta\leq\pi$, height is non-negative and zero at endpoints; the unique interior candidate gives the maximum. (c) $A=\frac12\int_{-\pi}^{\pi}(4+4\cos\theta+\cos^2\theta)\,\mathrm d\theta=\boxed{\frac{9\pi}{2}}$. Marks: sketch 3; derivative, quadratic, valid root, conclusion 4; area 4.

**5.10.6.** (a) $r^2=1-\frac1{1+\theta}$ is increasing as its derivative is $\frac1{(1+\theta)^2}>0$, and $r\geq0$. (b) Start at $O$ along the initial line, cross the positive vertical axis, and finish in quadrant II at $(\sqrt{\frac23},2)$.


![The finite interval is essential to the sketch.](diagrams/sol_10_6.svg)

(c) $A=\frac12\int_0^2(1-\frac1{1+\theta})\,\mathrm d\theta=\boxed{1-\frac12\ln3}$. Marks: monotonicity 2; sketch/endpoint 3; formula, rewrite, integrate, evaluate 5.

**5.10.7.** (a) Radius increases from 2 to 4. The curve stays in quadrant I since $\ln2<\frac\pi2$. The sector area is
$$A=\frac12\int_0^{\ln2}4e^{2\theta}\,\mathrm d\theta=[e^{2\theta}]_0^{\ln2}=3.$$


![The shaded first region must contain one third of the total area.](diagrams/sol_10_7.svg)

(b) The first area is $A(\alpha)=e^{2\alpha}-1$. Set it equal to one third of 3: $e^{2\alpha}-1=1$. Thus $\boxed{\alpha=\frac12\ln2}$, which is in the required interval. Marks: sketch 2, area 2; ratio setup 2, exponential equation 1, exact solution and domain check 2.

**5.10.8.** (a) $r'=e^{-\theta}(1-\theta)$ changes sign from positive to negative at 1. Greatest radius $\frac1e$. (b) The curve leaves the pole along the initial line, reaches its greatest radius at 1 radian, crosses the vertical axis and ends at $(2e^{-2},2)$ in quadrant II.


![Both endpoints and the interior radius maximum determine the sketch.](diagrams/sol_10_8.svg)

(c) $A=\frac12\int_0^2\theta^2 e^{-2\theta}\,\mathrm d\theta$. Integrating by parts twice gives the antiderivative $-\frac14 e^{-2\theta}(2\theta^2+2\theta+1)$ for $\theta^2 e^{-2\theta}$. Thus $A=\boxed{\frac{1-13e^{-4}}{8}}$. Marks: derivative, angle, maximum 3; sketch 3; setup, repeated parts, exact evaluation 5.

**5.10.9.** (a) $C$ is the unit circle with centre $(0,1)$. $2\sin\theta=1$ gives $(1,\frac\pi6)$ and $(1,\frac{5\pi}6)$. The origin is not on $r=1$.


![The region outside the pole-centred circle has two non-zero boundary radii.](diagrams/sol_10_9.svg)

(b) The outer radius is $2\sin\theta$ from $\frac\pi6$ to $\frac{5\pi}6$. $A=\frac12\int_{\pi/6}^{5\pi/6}(4\sin^2\theta-1)\,\mathrm d\theta=[\frac\theta2-\frac12\sin2\theta]_{\pi/6}^{5\pi/6}=\boxed{\frac\pi3+\frac{\sqrt3}{2}}$. Marks: sketch 2, intersection 3; limits and radial order 2, setup 1, integration and exact answer 3.

**5.10.10.** (a) Radius starts and ends at 0, with maximum 2 at $\frac\pi2$, and symmetry in the vertical axis. Both limiting rays are horizontal, so tangent line at $O$ is $y=0$.


![The upper loop has a horizontal tangent line at the pole.](diagrams/sol_10_10.svg)

(b) Multiply $r=2\sin^2\theta$ by $r^2$: $r^3=2(r\sin\theta)^2=2y^2$. Squaring gives $(x^2+y^2)^3=4y^4$. Only the upper part ($y\geq0$) is represented. (c) $A=2\int_0^\pi\sin^4\theta\,\mathrm d\theta$. Since $\sin^4\theta=\frac{3-4\cos2\theta+\cos4\theta}{8}$, $A=\boxed{\frac{3\pi}{4}}$. Marks: shape, domain, radius, pole 4; conversion 3; formula, double angles, integration and result 5.
