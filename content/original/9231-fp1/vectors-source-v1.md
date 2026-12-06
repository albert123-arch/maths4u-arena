# Vectors

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 1 / Chapter 06 / Review edition 1

Spatial geometry becomes manageable when you translate each geometrical condition into a vector equation. This chapter moves from products and normals to intersections, perpendicular feet and complete examination problems.


| Lesson | Topic | Examination action |
|--------|----------------------------------|--------------------------------------------|
| 6.1 | Vector fundamentals and scalar product | Position and displacement; scalar product; projections |
| 6.2 | Vector product and geometrical applications | Vector product; normals; areas |
| 6.3 | Lines in three dimensions | Line equations; classify pairs of lines |
| 6.4 | Equations of planes | Convert three forms of plane equation |
| 6.5 | Intersections of lines and planes | Intersect lines and planes; classify cases |
| 6.6 | Angles between lines and planes | Choose directions or normals; calculate angles |
| 6.7 | Perpendicular distances and projections | Locate perpendicular feet; calculate distances |
| 6.8 | Shortest distance between skew lines | Find exact separation of skew lines |
| 6.9 | The common perpendicular | Find both feet and the common perpendicular |
| 6.10 | Mixed examination problems | Select and combine methods in examination problems |



::: {.keybox title="Before you begin"}
Recall position vectors, line equations, simultaneous equations, Pythagoras and trigonometry from 9709. The scalar-product identity is given in MF19 (syllabus p. 34); the vector product is not. Diagrams are orthographic projections or schematics, not evidence of exact spatial angles. Blue denotes the main object and orange the comparison object or perpendicular direction.
:::


### How to use these notes

Work on paper before revealing each solution. Stop and Think checks reasoning; Your Turn rehearses the method; Independent Practice gradually removes scaffolding. The mixed problems require independent method selection. For a 40-minute lesson choose a subset of questions; the complete module supports self-study. All practice solutions are at the end.


### Scope and references

Scope: supplied Cambridge coursebook, Chapter 6, pp. 119–138, and [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), §1.6, p. 18. All required vector geometry is included; the optional tetrahedron-volume topic is omitted. The existing Arena question bank is unchanged.

All instructional prose and questions are independently authored. Suggested marks are teaching estimates, not official Cambridge mark schemes.



---


## Lesson 6.1: Vector fundamentals and scalar product

**Learning goals.** Identify position and displacement vectors; use magnitude, unit vectors, the scalar product and projections.



### 1. Start from geometry
A position vector $\mathbf a=\overrightarrow{OA}$ identifies a point. A displacement vector describes movement: $\overrightarrow{AB}=\mathbf b-\mathbf a$. A direction can be scaled by any non-zero number without changing its line. A unit vector in the direction of a non-zero vector $\mathbf b$ is $\frac{\mathbf b}{|\mathbf b|}$ (division by its magnitude).

::: {.keybox title="Scalar product — provided in MF19"}
$$\mathbf a\cdot\mathbf b=a_1b_1+a_2b_2+a_3b_3=|\mathbf a||\mathbf b|\cos\theta.$$
For non-zero vectors, perpendicularity means $\mathbf a\cdot\mathbf b=0$. A positive product gives an acute angle between directed vectors, a negative product gives an obtuse angle.
:::

### 2. Projections
Resolve a displacement along a unit direction. The signed scalar projection of $\mathbf a$ on $\mathbf b$ is $\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|}$. Its vector projection is $\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|^2}\mathbf b$. A distance is non-negative, so take a modulus when needed. For an angle between undirected lines, use the smaller angle unless an obtuse angle is requested.


### Worked Example 6.1.1: Interpret an obtuse angle

The vectors are $\mathbf a=\begin{pmatrix}2\\-1\\2\end{pmatrix}$ and $\mathbf b=\begin{pmatrix}-1\\2\\-2\end{pmatrix}$. Find the angle between their directions.

**Solution.**

$$\mathbf a\cdot\mathbf b=-8,\quad |\mathbf a|=3,\quad |\mathbf b|=3.$$



$$\cos\theta=- \frac{8}{9}\quad\Rightarrow\quad\theta=152.73^\circ.$$

The sign of the scalar product distinguishes an acute angle from an obtuse one.

![The scalar product measures the component of one vector in the direction of another.](diagrams/01_angle.svg)




### Worked Example 6.1.2: Resolve a vector along a direction

Find the scalar projection of $\mathbf a=\begin{pmatrix}3\\4\\-1\end{pmatrix}$ onto $\mathbf b=\begin{pmatrix}1\\2\\2\end{pmatrix}$, and the vector projection.

**Solution.** The signed scalar projection is $3$. The vector projection is

$$\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|^2}\mathbf b=\begin{pmatrix}1\\2\\2\end{pmatrix}.$$

Subtracting this from the original vector leaves $\begin{pmatrix}2\\2\\-3\end{pmatrix}$, which is perpendicular to $\mathbf b$.

![The scalar product measures the component of one vector in the direction of another.](diagrams/01_projection.svg)




### Worked Example 6.1.3: Determine a parameter

The points $A(1,2,-1)$, $B(3,p,2)$ and $C(4,1,1)$ satisfy $AB\perp AC$. Find $p$.

**Solution.** $\overrightarrow{AB}=(2,p-2,3)$ and $\overrightarrow{AC}=(3,-1,2)$. Their scalar product is $6-(p-2)+6=14-p$. Hence $p=14$. Check by substitution.


::: {.tipbox title="Common mistake / Exam tip"}
Do not confuse a position vector with a side vector. The scalar product is a number; a vector projection is a vector.
:::


::: {.keybox title="Stop and Think"}
A student uses $\mathbf a\cdot\mathbf b=0$ to conclude that two vectors are perpendicular when $\mathbf a=\mathbf 0$. Explain the flaw.
:::


### Your Turn


**6.1-Y1.** The vectors are $\mathbf a=\begin{pmatrix}1\\2\\3\end{pmatrix}$ and $\mathbf b=\begin{pmatrix}2\\-1\\1\end{pmatrix}$. Find the angle between their directions.


**6.1-Y2.** Find the unit vector directed from $A(-1,2,4)$ to $B(1,-1,10)$.


### Independent Practice


**6.1-P1.** Determine $k$ given that $(k,2,-1)$ is perpendicular to $(3,1,5)$.


**6.1-P2.** The vectors are $\mathbf a=\begin{pmatrix}4\\1\\-2\end{pmatrix}$ and $\mathbf b=\begin{pmatrix}-2\\3\\1\end{pmatrix}$. Find the angle between their directions.


**6.1-P3.** Find the scalar projection of $\mathbf a=\begin{pmatrix}5\\-1\\2\end{pmatrix}$ onto $\mathbf b=\begin{pmatrix}2\\1\\-2\end{pmatrix}$, and the vector projection.


**6.1-P4.** The point $P$ has position vector $(3,0,4)$. Find a point $Q$ on the same ray from $O$ such that $OQ=15$.


**6.1-P5.** Show that $A(1,0,2), B(2,2,3), C(4,6,5)$ are collinear. State the ratio $AB:BC$.


**6.1-P6.** Find all real $p$ such that $(p,2,1)$ has magnitude $3$. Explain why there are two possibilities.



---


## Lesson 6.2: Vector product and geometrical applications

**Learning goals.** Calculate a vector product, determine normals and use its magnitude to find areas.


::: {.keybox title="Vector product — recall this"}
$$\mathbf a\times\mathbf b=|\mathbf a||\mathbf b|\sin\theta\,\hat{\mathbf n}.$$
Here $\hat{\mathbf n}$ is the unit normal chosen by the right-hand rule. The direction changes sign when the order is reversed. In components,
$$\mathbf a\times\mathbf b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}.$$
Unlike the scalar product, this rule is not listed in MF19. For non-zero parallel vectors the vector product is zero; no unique normal direction can then be recovered from it.
:::

### 1. Why area appears
A parallelogram with sides $\mathbf a,\mathbf b$ has base $|\mathbf a|$ and height $|\mathbf b|\sin\theta$. Thus its area is $|\mathbf a\times\mathbf b|$; a triangle has half that area. This is useful in spatial geometry where drawing the height is inconvenient. For normals we may simplify a non-zero vector by a common factor; for areas we must retain the true magnitude.


### Worked Example 6.2.1: Find a normal

Find a unit vector perpendicular to both $\begin{pmatrix}2\\-1\\3\end{pmatrix}$ and $\begin{pmatrix}1\\2\\0\end{pmatrix}$.

**Solution.** Expand the determinant along its first row, using the sign pattern $+,-,+$.

$$\mathbf a\times\mathbf b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\2&-1&3\\1&2&0\end{vmatrix}=\begin{pmatrix}-6\\3\\5\end{pmatrix}.$$

Check: both scalar products with this vector are zero.

$$\hat{\mathbf n}=\frac{1}{\sqrt{70}}\begin{pmatrix}-6\\3\\5\end{pmatrix}.$$

Its negative is also a valid unit normal.

![The cross product is normal to the parallelogram. Its magnitude equals the parallelogram area; the triangle has half this area.](diagrams/02_normal.svg)




### Worked Example 6.2.2: Area from three points

The vertices of a triangle are $A\left(1,-2,0\right)$, $B\left(4,0,1\right)$ and $C\left(2,1,3\right)$. Determine its exact area.

**Solution.** Use two sides from the same vertex, not the position vectors of the vertices.

$$\overrightarrow{AB}=\begin{pmatrix}3\\2\\1\end{pmatrix},\qquad\overrightarrow{AC}=\begin{pmatrix}1\\3\\3\end{pmatrix}.$$



$$\overrightarrow{AB}\times\overrightarrow{AC}=\begin{pmatrix}3\\-8\\7\end{pmatrix},\quad\text{area}=\frac{\sqrt{122}}{2}.$$



![The two side vectors start at A; the position of the origin is irrelevant to the area.](diagrams/02_triangle.svg)




### Worked Example 6.2.3: Reverse an area condition

The sides of a triangle from one vertex are $\mathbf a=(2,0,0)$ and $\mathbf b=(1,k,2)$. Given that its area is $\sqrt{13}$, find the possible values of $k$.

**Solution.** $\mathbf a\times\mathbf b=(0,-4,2k)$. Hence $\frac12\sqrt{16+4k^2}=\sqrt{13}$, so $k^2+4=13$. Therefore $k=\pm3$. Both signs give the same area.


::: {.tipbox title="Common mistake / Exam tip"}
Do not simplify a cross product before calculating an area. A non-zero multiple is still a normal, but its magnitude need not equal the area.
:::


::: {.keybox title="Stop and Think"}
If $\mathbf a\times\mathbf b=(2,-3,5)$, what is $\mathbf b\times\mathbf a$? Which geometric quantities remain unchanged?
:::


### Your Turn


**6.2-Y1.** Find a unit vector perpendicular to both $\begin{pmatrix}3\\1\\-2\end{pmatrix}$ and $\begin{pmatrix}2\\-1\\4\end{pmatrix}$.


**6.2-Y2.** The vertices of a triangle are $A\left(2,0,1\right)$, $B\left(3,2,4\right)$ and $C\left(-1,2,0\right)$. Determine its exact area.


### Independent Practice


**6.2-P1.** Find the vector product of $\begin{pmatrix}1\\-2\\3\end{pmatrix}$ and $\begin{pmatrix}2\\0\\1\end{pmatrix}$.


**6.2-P2.** Determine $p$ if $(2,p,1)$ and $(6,9,3)$ are parallel. Verify using the vector product.


**6.2-P3.** The vertices of a triangle are $A\left(-1,2,3\right)$, $B\left(1,0,4\right)$ and $C\left(4,1,2\right)$. Determine its exact area.


**6.2-P4.** A triangle has sides $(3,0,0)$ and $(2,4,k)$ from one vertex. Its area is $\frac{15}{2}$. Find $k$.


**6.2-P5.** The vector product of $(1,a,2)$ and $(2,1,0)$ is $(-2,4,-5)$. Determine $a$.


**6.2-P6.** Find the area of a parallelogram with adjacent sides $(1,2,2)$ and $(2,4,1)$. Explain why the scalar product alone does not give its area.



---


## Lesson 6.3: Lines in three dimensions

**Learning goals.** Construct line equations, test membership and classify intersecting, parallel, coincident and skew lines.


::: {.keybox title="Equation of a line"}
$$\mathbf r=\mathbf a+t\mathbf b,\qquad t\in\mathbb R,\quad\mathbf b\ne\mathbf 0.$$
The anchor point lies on the line. The direction is a displacement between two points on that line. Changing the anchor to another point or scaling the direction gives an equivalent equation.
:::

### 1. Two independent parameters
When comparing lines, use $s$ on the first and $t$ on the second. If directions are proportional, compare an anchor displacement to decide whether they coincide. Otherwise solve the three component equations. A solution of just two equations is not sufficient: the third must agree. Non-parallel lines with no common point are skew.


### Worked Example 6.3.1: Construct a line

Find a vector equation of the line through $A(2,-1,3)$ and $B(-1,5,1)$. Determine whether $P(-4,11,-1)$ belongs to the line.

**Solution.** $\overrightarrow{AB}=(-3,6,-2)$. Thus

$$\mathbf r=\begin{pmatrix}2\\-1\\3\end{pmatrix}+t\begin{pmatrix}-3\\6\\-2\end{pmatrix}$$

At $t=2$ the position is $(-4,11,-1)$, so $P$ belongs to the line.

![The same parameter determines all three coordinates.](diagrams/03_line.svg)




### Worked Example 6.3.2: Prove two lines intersect

The lines have equations

$$\mathbf r=\begin{pmatrix}1\\0\\2\end{pmatrix}+s\begin{pmatrix}2\\1\\-1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}6\\1\\-1\end{pmatrix}+t\begin{pmatrix}-1\\1\\1\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.

**Solution.** The direction vectors are not proportional. Equating components gives

$$2 s + t - 5=0,\quad s - t - 1=0,\quad - s - t + 3=0$$

The equations are consistent with $s=2,\ t=1$. The point of intersection is $\left(5,2,0\right)$.

![The projected drawing supports the classification; the algebra establishes it exactly.](diagrams/03_intersect.svg)




### Worked Example 6.3.3: Show that lines are skew

The lines have equations

$$\mathbf r=\begin{pmatrix}1\\2\\0\end{pmatrix}+s\begin{pmatrix}2\\-1\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\1\\3\end{pmatrix}+t\begin{pmatrix}1\\1\\-1\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.

**Solution.** The direction vectors are not proportional. Equating components requires

$$2 s - t + 1=0,\quad - s - t + 1=0,\quad s + t - 3=0$$

There is no common solution, so the lines are skew. As a check, $(\mathbf a_2-\mathbf a_1)\cdot(\mathbf b_1\times\mathbf b_2)=6$ is non-zero.

![The projected drawing supports the classification; the algebra establishes it exactly.](diagrams/03_skew.svg)




::: {.tipbox title="Common mistake / Exam tip"}
Never use the same parameter for two different lines unless explicitly justified. Check all three component equations.
:::


::: {.keybox title="Stop and Think"}
Two non-parallel lines have direction vectors with scalar product zero. Must the lines intersect?
:::


### Your Turn


**6.3-Y1.** The lines have equations

$$\mathbf r=\begin{pmatrix}0\\1\\2\end{pmatrix}+s\begin{pmatrix}1\\2\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}2\\5\\4\end{pmatrix}+t\begin{pmatrix}-2\\-4\\-2\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.


**6.3-Y2.** The lines have equations

$$\mathbf r=\begin{pmatrix}2\\0\\1\end{pmatrix}+s\begin{pmatrix}1\\-1\\2\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}1\\2\\3\end{pmatrix}+t\begin{pmatrix}2\\0\\1\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.


### Independent Practice


**6.3-P1.** The lines have equations

$$\mathbf r=\begin{pmatrix}1\\0\\0\end{pmatrix}+s\begin{pmatrix}2\\1\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}5\\2\\3\end{pmatrix}+t\begin{pmatrix}-1\\0\\1\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.


**6.3-P2.** The lines have equations

$$\mathbf r=\begin{pmatrix}2\\0\\0\end{pmatrix}+s\begin{pmatrix}1\\1\\0\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\1\\1\end{pmatrix}+t\begin{pmatrix}2\\2\\0\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.


**6.3-P3.** A line through $P(1,3,4)$ is parallel to the line through $A(2,0,1)$ and $B(4,-1,3)$. Give its equation.


**6.3-P4.** Determine $k$ such that the lines $\mathbf r=(1,k,3)+s(2,1,-1)$ and $\mathbf r=(5,2,1)+t(1,-1,1)$ intersect.


**6.3-P5.** A point on the line $\mathbf r=(2,1,-1)+t(1,2,2)$ has $z=5$. Find its coordinates and its distance from the anchor point.


**6.3-P6.** The lines have equations

$$\mathbf r=\begin{pmatrix}1\\1\\1\end{pmatrix}+s\begin{pmatrix}1\\2\\3\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}3\\5\\7\end{pmatrix}+t\begin{pmatrix}-1\\-2\\-3\end{pmatrix}.$$

Determine their geometrical relationship, giving a reason. If they intersect at a unique point, find it.



---


## Lesson 6.4: Equations of planes

**Learning goals.** Construct and convert Cartesian, scalar-product and two-parameter vector equations of a plane.



### 1. What determines a plane?
A plane needs a point and two independent in-plane directions, or one point and a non-zero normal. Three non-collinear points supply two directions. If the points are collinear, they do not determine a unique plane.
::: {.keybox title="Three equivalent forms"}
$$\mathbf r=\mathbf a+\lambda\mathbf b+\mu\mathbf c,\qquad\mathbf b\times\mathbf c\ne\mathbf 0.$$
Choose $\mathbf n=\mathbf b\times\mathbf c$. Any displacement from $\mathbf a$ to a point of the plane is perpendicular to $\mathbf n$, so
$$(\mathbf r-\mathbf a)\cdot\mathbf n=0\quad\Longrightarrow\quad\mathbf r\cdot\mathbf n=\mathbf a\cdot\mathbf n.$$
If $\mathbf n=(a,b,c)$ this is $ax+by+cz=d$. The normal need not be a unit vector.
:::

### 2. Convert backwards
Choose two free coordinates, solve for the third, and separate the constant and two parameter terms. Choose a coordinate with non-zero coefficient as the dependent variable. A line plus an off-line point supplies two in-plane directions; a plane perpendicular to two non-parallel planes has a normal perpendicular to both their normals.


### Worked Example 6.4.1: Plane through three points

A plane contains $A\left(1,2,-1\right)$, $B\left(3,1,0\right)$ and $C\left(0,4,1\right)$. Find its equation in vector and Cartesian forms.

**Solution.** Choose the point $A$ with position vector $\begin{pmatrix}1\\2\\-1\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}2\\-1\\1\end{pmatrix}$ and $\begin{pmatrix}-1\\2\\2\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}1\\2\\-1\end{pmatrix}+\lambda\begin{pmatrix}2\\-1\\1\end{pmatrix}+\mu\begin{pmatrix}-1\\2\\2\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}-4\\-5\\3\end{pmatrix}$. The scalar product with the anchor point gives $d=-17$.

$$\mathbf r\cdot\begin{pmatrix}-4\\-5\\3\end{pmatrix}=-17\quad\Longrightarrow\quad - 4 x - 5 y + 3 z=-17.$$



![A plane is spanned by two independent directions. Its normal is perpendicular to both.](diagrams/04_three.svg)




### Worked Example 6.4.2: Cartesian to vector form

Write the plane $2 x - y + 3 z=6$ in the form $\mathbf r=\mathbf a+\lambda\mathbf b+\mu\mathbf c$.

**Solution.** Take the other two coordinates as free variables. For the zero values of both parameters the anchor point is $\left(3,0,0\right)$. Increasing either free variable by 1 gives the corresponding in-plane direction.

$$\mathbf r=\begin{pmatrix}3\\0\\0\end{pmatrix}+\lambda\begin{pmatrix}\frac{1}{2}\\1\\0\end{pmatrix}+\mu\begin{pmatrix}- \frac{3}{2}\\0\\1\end{pmatrix}.$$

Check the anchor satisfies the Cartesian equation and both directions have zero scalar product with the normal.

![Two free coordinates generate all the points in the plane.](diagrams/04_reverse.svg)




### Worked Example 6.4.3: Plane containing a line and a point

A plane contains the line $\mathbf r=\begin{pmatrix}2\\-1\\1\end{pmatrix}+t\begin{pmatrix}1\\2\\-1\end{pmatrix}$ and the point $\left(2,2,3\right)$. Determine a Cartesian equation of the plane.

**Solution.** Choose the point $A$ with position vector $\begin{pmatrix}2\\-1\\1\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}1\\2\\-1\end{pmatrix}$ and $\begin{pmatrix}0\\3\\2\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}2\\-1\\1\end{pmatrix}+\lambda\begin{pmatrix}1\\2\\-1\end{pmatrix}+\mu\begin{pmatrix}0\\3\\2\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}7\\-2\\3\end{pmatrix}$. The scalar product with the anchor point gives $d=19$.

$$\mathbf r\cdot\begin{pmatrix}7\\-2\\3\end{pmatrix}=19\quad\Longrightarrow\quad 7 x - 2 y + 3 z=19.$$



![A plane is spanned by two independent directions. Its normal is perpendicular to both.](diagrams/04_linepoint.svg)




::: {.tipbox title="Common mistake / Exam tip"}
A plane equation may be multiplied by any non-zero constant, but the right-hand side must change as well.
:::


::: {.keybox title="Stop and Think"}
A student claims $2x-4y+6z=8$ and $x-2y+3z=8$ describe the same plane. Is this true?
:::


### Your Turn


**6.4-Y1.** A plane contains $A\left(1,0,2\right)$, $B\left(3,1,1\right)$ and $C\left(2,-2,5\right)$. Find its equation in vector and Cartesian forms.


**6.4-Y2.** Write the plane $x - 2 z=4$ in the form $\mathbf r=\mathbf a+\lambda\mathbf b+\mu\mathbf c$.


### Independent Practice


**6.4-P1.** The plane has vector equation

$$\mathbf r=\begin{pmatrix}0\\1\\-2\end{pmatrix}+\lambda\begin{pmatrix}1\\1\\2\end{pmatrix}+\mu\begin{pmatrix}2\\-1\\0\end{pmatrix}.$$

Obtain its scalar-product and Cartesian equations.


**6.4-P2.** A plane contains the line $\mathbf r=\begin{pmatrix}3\\1\\0\end{pmatrix}+t\begin{pmatrix}0\\1\\2\end{pmatrix}$ and the point $\left(4,0,1\right)$. Determine a Cartesian equation of the plane.


**6.4-P3.** Find the equation of the plane through $(1,-2,3)$ perpendicular to both $x+2y-z=4$ and $2x-y+z=5$.


**6.4-P4.** Show that $A(1,0,2),B(2,1,4),C(3,2,6)$ do not determine a unique plane.


**6.4-P5.** Write the plane $3 y - 2 z=9$ in the form $\mathbf r=\mathbf a+\lambda\mathbf b+\mu\mathbf c$.


**6.4-P6.** Determine $k$ if $(2,k,-1)$ belongs to the plane $3x-2y+z=1$. Hence state a non-zero normal.



---


## Lesson 6.5: Intersections of lines and planes

**Learning goals.** Classify line-plane and plane-plane relationships and obtain their intersections.



### 1. Line and plane
Substitute $\mathbf r=\mathbf a+t\mathbf b$ into $\mathbf r\cdot\mathbf n=d$:
$$(\mathbf b\cdot\mathbf n)t=d-\mathbf a\cdot\mathbf n.$$
If the coefficient is non-zero there is one intersection. If it is zero, the line direction lies parallel to the plane. Check the constant to decide whether the line is wholly in the plane or disjoint.
::: {.keybox title="Two planes"}
If their normals are parallel, compare constants to decide whether the planes coincide. Otherwise their intersection is a line with direction $\mathbf n_1\times\mathbf n_2$. Obtain one point by solving both equations; choose a free coordinate that can vary along the line. Equivalently, eliminate a variable and express both remaining coordinates in terms of one parameter.
:::


### Worked Example 6.5.1: Intersect a line with a plane

The line $\mathbf r=\begin{pmatrix}1\\-2\\3\end{pmatrix}+t\begin{pmatrix}2\\1\\-1\end{pmatrix}$ and plane $2 x - y + 3 z=5$ are given. Determine whether the line intersects the plane, is contained in it or is parallel and separate. Find the intersection if it is unique.

**Solution.** Substitute the line into the plane equation. This gives

$$13+(0)t=5.$$

The equation is inconsistent. The line is parallel to, but does not lie in, the plane.

![Substitution tests every point on the line against the plane equation.](diagrams/05_lp.svg)




### Worked Example 6.5.2: Find the line of intersection

The planes $x + 2 y - z=3$ and $2 x - y + z=6$ are given. Determine their relationship. If they intersect in a line, find its vector equation.

**Solution.** A common direction must be perpendicular to both normals, so take $\begin{pmatrix}1\\-3\\-5\end{pmatrix}$. Choose $x=0$ (the corresponding component of the cross product is non-zero). Solving the two plane equations gives $\left(0,9,15\right)$.

$$\mathbf r=\begin{pmatrix}0\\9\\15\end{pmatrix}+\lambda\begin{pmatrix}1\\-3\\-5\end{pmatrix}.$$

Substitution verifies that every point on this line satisfies both equations.

![The line of intersection is perpendicular to both normals.](diagrams/05_pp.svg)




### Worked Example 6.5.3: Distinguish a parallel line from a contained line

The line $\mathbf r=\begin{pmatrix}1\\0\\1\end{pmatrix}+t\begin{pmatrix}2\\1\\-1\end{pmatrix}$ and plane $x - y + z=2$ are given. Determine whether the line intersects the plane, is contained in it or is parallel and separate. Find the intersection if it is unique.

**Solution.** Substitute the line into the plane equation. This gives

$$2+(0)t=2.$$

The equation is an identity for all $t$. The entire line lies in the plane.

![Substitution tests every point on the line against the plane equation.](diagrams/05_contained.svg)




::: {.tipbox title="Common mistake / Exam tip"}
A cross product only gives the direction of the intersection line. You still need a point satisfying both equations.
:::


::: {.keybox title="Stop and Think"}
Why is choosing $z=0$ not always valid when finding a point on the intersection of two planes?
:::


### Your Turn


**6.5-Y1.** The line $\mathbf r=\begin{pmatrix}2\\1\\0\end{pmatrix}+t\begin{pmatrix}1\\2\\-1\end{pmatrix}$ and plane $x + y + 2 z=7$ are given. Determine whether the line intersects the plane, is contained in it or is parallel and separate. Find the intersection if it is unique.


**6.5-Y2.** The planes $x - 2 y + z=4$ and $2 x + y - z=3$ are given. Determine their relationship. If they intersect in a line, find its vector equation.


### Independent Practice


**6.5-P1.** The line $\mathbf r=\begin{pmatrix}1\\2\\0\end{pmatrix}+t\begin{pmatrix}1\\-1\\1\end{pmatrix}$ and plane $2 x + y - z=9$ are given. Determine whether the line intersects the plane, is contained in it or is parallel and separate. Find the intersection if it is unique.


**6.5-P2.** The line $\mathbf r=\begin{pmatrix}1\\2\\0\end{pmatrix}+t\begin{pmatrix}1\\-1\\1\end{pmatrix}$ and plane $2 x + y - z=4$ are given. Determine whether the line intersects the plane, is contained in it or is parallel and separate. Find the intersection if it is unique.


**6.5-P3.** The planes $2 x - y + 3 z=5$ and $4 x - 2 y + 6 z=12$ are given. Determine their relationship. If they intersect in a line, find its vector equation.


**6.5-P4.** The planes $2 x + y=4$ and $y=2$ are given. Determine their relationship. If they intersect in a line, find its vector equation.


**6.5-P5.** The line $\mathbf r=(1,2,3)+t(2,-1,k)$ lies wholly in the plane $x+2y+z=8$. Determine $k$ and verify the anchor condition.


**6.5-P6.** The planes $x+y+z=5$ and $2x-y+z=4$ meet in a line. Find a Cartesian equation of a plane containing that line and perpendicular to the first plane.



---


## Lesson 6.6: Angles between lines and planes

**Learning goals.** Use the appropriate direction or normal vectors and distinguish the plane angle from its complement.


::: {.keybox title="Angle selection"}
For line directions $\mathbf b_1,\mathbf b_2$, the smaller angle satisfies $\cos\phi=\frac{|\mathbf b_1\cdot\mathbf b_2|}{|\mathbf b_1||\mathbf b_2|}$. For two planes use their normals in the same formula.

For a line and a plane use the complement of the angle with the normal:
$$\sin\phi=\frac{|\mathbf b\cdot\mathbf n|}{|\mathbf b||\mathbf n|},\qquad 0\leq\phi\leq90^\circ.$$
If asked for an obtuse angle between planes, subtract the smaller angle from $180^\circ$.
:::

### 1. Select the geometry before calculating
A plane contains many directions. Its normal represents its orientation uniquely up to scale. When a line is perpendicular to the normal, it is parallel to or contained in the plane, giving angle zero. When it is parallel to the normal, its angle with the plane is $90^\circ$.


### Worked Example 6.6.1: Angle between planes

Find the smaller angle between the planes $x + 2 y + 2 z=3$ and $2 x - y + 2 z=7$.

**Solution.** Use the two normal vectors, not directions chosen arbitrarily within the planes.

$$\cos\phi=\frac{|4|}{3\cdot 3}=\frac{4}{9}.$$



$$\phi=63.61^\circ.$$



![Normals determine the dihedral angle; the smaller angle is independent of their chosen signs.](diagrams/06_planes.svg)




### Worked Example 6.6.2: Angle between a line and plane

Find the acute angle (or 0 or 90 degrees if appropriate) between the line $\mathbf r=\begin{pmatrix}1\\-1\\2\end{pmatrix}+t\begin{pmatrix}2\\1\\-2\end{pmatrix}$ and the plane $x + 2 y + 3 z=5$.

**Solution.** The angle between a line and the plane is complementary to the acute angle between the line direction and the normal.

$$\sin\phi=\frac{|-2|}{3\cdot \sqrt{14}}=\frac{\sqrt{14}}{21}.$$



$$\phi=10.26^\circ.$$



![The required angle is between the line and its projection on the plane, not between the line and the normal.](diagrams/06_lineplane.svg)




### Worked Example 6.6.3: Find an unknown direction from an angle

The line with direction $(1,k,1)$ makes an angle of $30^\circ$ with the plane $y=4$. Find the possible values of $k$.

**Solution.** The normal is $(0,1,0)$. Thus $\frac{|k|}{\sqrt{k^2+2}}=\sin30^\circ=\frac12$. Squaring gives $4k^2=k^2+2$, so $k=\pm\sqrt{\frac23}$. Both signs satisfy the original equation.


::: {.tipbox title="Common mistake / Exam tip"}
Use sine for the smaller line-plane angle; cosine gives the angle with the normal. Do not round the scalar-product ratio before applying the inverse trigonometric function.
:::


::: {.keybox title="Stop and Think"}
A direction vector is parallel to the normal of a plane. What angle does the line make with the plane?
:::


### Your Turn


**6.6-Y1.** Find the acute angle (or 0 or 90 degrees if appropriate) between the line $\mathbf r=\begin{pmatrix}1\\-1\\2\end{pmatrix}+t\begin{pmatrix}3\\1\\2\end{pmatrix}$ and the plane $x - 2 y + 2 z=5$.


**6.6-Y2.** Find the smaller angle between the planes $2 x + y - z=3$ and $x + 3 y + 2 z=7$.


### Independent Practice


**6.6-P1.** Find the smaller angle between lines with direction vectors $\begin{pmatrix}1\\2\\3\end{pmatrix}$ and $\begin{pmatrix}2\\1\\-2\end{pmatrix}$.


**6.6-P2.** Find the acute angle (or 0 or 90 degrees if appropriate) between the line $\mathbf r=\begin{pmatrix}1\\-1\\2\end{pmatrix}+t\begin{pmatrix}1\\-1\\0\end{pmatrix}$ and the plane $2 x + y + 2 z=5$.


**6.6-P3.** Find the smaller angle between the planes $x + y=3$ and $x + y + 2 z=7$.


**6.6-P4.** Find $p$ so the planes $px+y+2z=1$ and $2x-3y+z=5$ are perpendicular.


**6.6-P5.** A line has direction $(2,-1,1)$. Determine whether it is parallel to, perpendicular to, or at an oblique angle to $2x+3y-z=0$.


**6.6-P6.** Show that the planes through $A(0,0,0),B(1,0,0),C(0,1,1)$ and through $A,B,D(0,1,-1)$ are perpendicular.



---


## Lesson 6.7: Perpendicular distances and projections

**Learning goals.** Locate feet of perpendiculars, calculate distances to lines or planes and recover reflected points.



### 1. A distance is not a point
From a point $P$ to a line, choose a general point $Q$ on that line and solve $\overrightarrow{PQ}\cdot\mathbf b=0$. From a point to a plane, construct the line through $P$ in direction $\mathbf n$ and intersect it with the plane. These methods give both the location and the distance.
::: {.keybox title="Distance-only shortcuts"}
For $P$ and line $\mathbf r=\mathbf a+t\mathbf b$,
$$d=\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|}.$$
This follows from area = base times perpendicular height. For $P$ and plane $\mathbf r\cdot\mathbf n=d_0$,
$$d=\frac{|\mathbf p\cdot\mathbf n-d_0|}{|\mathbf n|}.$$
The numerator measures signed displacement along the normal before normalisation. If a question asks for the foot, use the perpendicular construction as well.
:::


### Worked Example 6.7.1: Find the foot on a line

Find the foot of the perpendicular from $P\left(4,0,2\right)$ to the line $\mathbf r=\begin{pmatrix}1\\2\\-1\end{pmatrix}+t\begin{pmatrix}1\\1\\2\end{pmatrix}$. Hence find the shortest distance.

**Solution.** Let $Q$ be a general point on the line. The vector from $P$ to $Q$ is $\begin{pmatrix}t - 3\\t + 2\\2 t - 3\end{pmatrix}$. Set its scalar product with the direction vector equal to zero.

$$-7+(6)t=0\quad\Rightarrow\quad t=\frac{7}{6}.$$



$$Q=\left(\frac{13}{6},\frac{19}{6},\frac{4}{3}\right),\qquad |PQ|=\frac{\sqrt{498}}{6}.$$

For a distance-only question the cross-product formula gives the same value: $\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|}=\frac{\sqrt{498}}{6}$.

![Q is the unique point on the line for which PQ is perpendicular to its direction.](diagrams/07_line.svg)




### Worked Example 6.7.2: Find the foot on a plane

Find the foot of the perpendicular from $P\left(4,-1,5\right)$ to the plane $2 x - y + 2 z=3$ and its distance from the plane.

**Solution.** The perpendicular through $P$ has direction equal to the plane normal. Write

$$\mathbf r=\begin{pmatrix}4\\-1\\5\end{pmatrix}+\lambda\begin{pmatrix}2\\-1\\2\end{pmatrix}.$$

Substituting into the plane gives

$$19+9\lambda=3\quad\Rightarrow\quad\lambda=- \frac{16}{9}.$$



$$Q=\left(\frac{4}{9},\frac{7}{9},\frac{13}{9}\right),\qquad |PQ|=\frac{16}{3}.$$

Equivalently the distance alone is $\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}=\frac{16}{3}$.

![The foot Q is obtained by intersecting a normal line with the plane. Reflection continues the same perpendicular by the same distance.](diagrams/07_plane.svg)




### Worked Example 6.7.3: Reflect a point in a plane

Find the foot of the perpendicular from $P\left(1,4,3\right)$ to the plane $x + 2 y - 2 z=0$ and its distance from the plane. Hence find the reflection of $P$ in the plane.

**Solution.** The perpendicular through $P$ has direction equal to the plane normal. Write

$$\mathbf r=\begin{pmatrix}1\\4\\3\end{pmatrix}+\lambda\begin{pmatrix}1\\2\\-2\end{pmatrix}.$$

Substituting into the plane gives

$$3+9\lambda=0\quad\Rightarrow\quad\lambda=- \frac{1}{3}.$$



$$Q=\left(\frac{2}{3},\frac{10}{3},\frac{11}{3}\right),\qquad |PQ|=1.$$

Equivalently the distance alone is $\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}=1$. The foot is the midpoint of $PP^{\prime}$, so $P^{\prime}=\left(\frac{1}{3},\frac{8}{3},\frac{13}{3}\right)$.

![The foot Q is obtained by intersecting a normal line with the plane. Reflection continues the same perpendicular by the same distance.](diagrams/07_reflect.svg)




::: {.tipbox title="Common mistake / Exam tip"}
The normal vector is not usually a unit vector. Divide by its magnitude in a distance formula; use its squared magnitude when projecting a vector.
:::


::: {.keybox title="Stop and Think"}
A point has a negative signed displacement from a plane. Can its perpendicular distance be negative?
:::


### Your Turn


**6.7-Y1.** Find the foot of the perpendicular from $P\left(3,4,1\right)$ to the line $\mathbf r=\begin{pmatrix}0\\1\\1\end{pmatrix}+t\begin{pmatrix}2\\1\\-1\end{pmatrix}$. Hence find the shortest distance.


**6.7-Y2.** Find the foot of the perpendicular from $P\left(2,1,3\right)$ to the plane $x + 2 y + 2 z=7$ and its distance from the plane.


### Independent Practice


**6.7-P1.** Find the foot of the perpendicular from $P\left(2,3,1\right)$ to the plane $2 x - y + z=4$ and its distance from the plane. Hence find the reflection of $P$ in the plane.


**6.7-P2.** Find the foot of the perpendicular from $P\left(0,2,5\right)$ to the line $\mathbf r=\begin{pmatrix}1\\-1\\1\end{pmatrix}+t\begin{pmatrix}2\\2\\1\end{pmatrix}$. Hence find the shortest distance.


**6.7-P3.** The parallel planes are $2x-y+2z=3$ and $2x-y+2z=15$. Determine their separation.


**6.7-P4.** Find all real $k$ such that the point $(k,1,2)$ is at distance 2 from $2x+y+2z=4$.


**6.7-P5.** A moving point $P$ has position vector $(1,0,2)+t(1,2,-1)$. Find the values of $t$ for which the distance to $x+y+z=0$ is at most $\sqrt3$.


**6.7-P6.** Find the orthogonal projection of $P(3,1,4)$ onto the plane $z=2$. Hence determine the reflected point.



---


## Lesson 6.8: Shortest distance between skew lines

**Learning goals.** Recognise skew lines, use the common normal direction to obtain exact separation, and distinguish parallel cases.



### 1. Why the common normal works
Two skew lines have non-parallel directions but no point of intersection. Their shortest join is perpendicular to both directions. Any displacement from a point of the first line to a point of the second differs from the shortest join by a combination of the two line directions. Taking a scalar product with their common normal removes those extra components.
::: {.keybox title="Shortest distance"}
For $l_1:\mathbf r=\mathbf a_1+s\mathbf b_1$ and $l_2:\mathbf r=\mathbf a_2+t\mathbf b_2$, set $\mathbf n=\mathbf b_1\times\mathbf b_2$.
$$d=\frac{|(\mathbf a_2-\mathbf a_1)\cdot\mathbf n|}{|\mathbf n|},\qquad \mathbf n\ne\mathbf 0.$$
For non-parallel lines, $d=0$ means intersection. If the directions are parallel, use a point-to-line distance instead; the above denominator is then zero.
:::


### Worked Example 6.8.1: Project onto the common normal

The skew lines are

$$\mathbf r=\begin{pmatrix}1\\0\\2\end{pmatrix}+s\begin{pmatrix}2\\1\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\3\\4\end{pmatrix}+t\begin{pmatrix}1\\-1\\2\end{pmatrix}.$$

Find their shortest distance.

**Solution.** Find a common normal direction.

$$\mathbf n=\mathbf b_1\times\mathbf b_2=\begin{pmatrix}3\\-3\\-3\end{pmatrix}.$$

Project the displacement between the two anchor points onto this direction. Its perpendicular component is independent of the chosen anchor points.

$$d=\frac{|-18|}{3 \sqrt{3}}=2 \sqrt{3}.$$



![The shortest join is perpendicular to both line directions; other joins contain additional components along the lines.](diagrams/08_skew.svg)




### Worked Example 6.8.2: Distance with a different anchor

The skew lines are

$$\mathbf r=\begin{pmatrix}2\\-1\\1\end{pmatrix}+s\begin{pmatrix}1\\2\\0\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}1\\0\\4\end{pmatrix}+t\begin{pmatrix}2\\0\\1\end{pmatrix}.$$

Find their shortest distance.

**Solution.** Find a common normal direction.

$$\mathbf n=\mathbf b_1\times\mathbf b_2=\begin{pmatrix}2\\-1\\-4\end{pmatrix}.$$

Project the displacement between the two anchor points onto this direction. Its perpendicular component is independent of the chosen anchor points.

$$d=\frac{|-15|}{\sqrt{21}}=\frac{5 \sqrt{21}}{7}.$$



![The shortest join is perpendicular to both line directions; other joins contain additional components along the lines.](diagrams/08_anchor.svg)




### Worked Example 6.8.3: Parallel lines need another method

Find the distance between the lines $\mathbf r=(1,0,1)+s(1,2,2)$ and $\mathbf r=(3,1,-1)+t(2,4,4)$.

**Solution.** The directions are proportional. The displacement between anchors is $(2,1,-2)$; its cross product with $(1,2,2)$ is $(6,-6,3)$. Thus the distance is $\frac9{3}=3$.

![Parallel directions have zero cross product. Take a point on either line and find its distance to the other.](diagrams/08_parallel.svg)




::: {.tipbox title="Common mistake / Exam tip"}
Do not use the skew-line formula if the cross product of directions is zero. A distance calculation is not a complete equation of the common perpendicular.
:::


::: {.keybox title="Stop and Think"}
A calculation of the common-normal formula gives zero. What does this tell you if the two directions are not parallel?
:::


### Your Turn


**6.8-Y1.** The skew lines are

$$\mathbf r=\begin{pmatrix}0\\1\\2\end{pmatrix}+s\begin{pmatrix}1\\2\\-1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}2\\0\\4\end{pmatrix}+t\begin{pmatrix}1\\0\\2\end{pmatrix}.$$

Find their shortest distance.


**6.8-Y2.** The skew lines are

$$\mathbf r=\begin{pmatrix}1\\0\\1\end{pmatrix}+s\begin{pmatrix}1\\-1\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}3\\2\\0\end{pmatrix}+t\begin{pmatrix}0\\1\\1\end{pmatrix}.$$

Find their shortest distance.


### Independent Practice


**6.8-P1.** The skew lines are

$$\mathbf r=\begin{pmatrix}1\\-2\\0\end{pmatrix}+s\begin{pmatrix}2\\1\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}3\\0\\2\end{pmatrix}+t\begin{pmatrix}0\\1\\2\end{pmatrix}.$$

Find their shortest distance.


**6.8-P2.** The skew lines are

$$\mathbf r=\begin{pmatrix}2\\1\\-1\end{pmatrix}+s\begin{pmatrix}1\\2\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\2\\3\end{pmatrix}+t\begin{pmatrix}2\\-1\\0\end{pmatrix}.$$

Find their shortest distance.


**6.8-P3.** The lines are $\mathbf r=s(1,1,0)$ and $\mathbf r=(1,0,k)+t(1,-1,0)$. Find the values of $k$ for which their shortest distance is 4.


**6.8-P4.** Show that the shortest distance between $\mathbf r=s(1,0,1)$ and $\mathbf r=(2,0,3)+t(0,0,1)$ is zero. Find the intersection.


**6.8-P5.** Find the separation of the parallel lines $\mathbf r=(1,0,0)+s(0,2,1)$ and $\mathbf r=(4,0,0)+t(0,-4,-2)$.


**6.8-P6.** Explain algebraically why changing $\mathbf a_1$ to $\mathbf a_1+c\mathbf b_1$ cannot change the skew-line distance.



---


## Lesson 6.9: The common perpendicular

**Learning goals.** Find both feet of the common perpendicular, construct its full vector equation, and verify distance and perpendicularity.



### 1. The two-parameter method
Let $P$ on $l_1$ and $Q$ on $l_2$ have independent parameters $s,t$. Write $\overrightarrow{PQ}=\mathbf a_2+t\mathbf b_2-\mathbf a_1-s\mathbf b_1$. Since the shortest join is perpendicular to both lines,
$$\overrightarrow{PQ}\cdot\mathbf b_1=0,\qquad \overrightarrow{PQ}\cdot\mathbf b_2=0.$$
Solve the two linear equations simultaneously. Substitute the parameters back to obtain the actual points, not just their difference.
::: {.keybox title="Full common perpendicular"}
$$\mathbf r=\mathbf p+\lambda(\mathbf q-\mathbf p).$$
You may instead use $\mathbf b_1\times\mathbf b_2$ for its direction. It must pass through both lines at the correct feet. Check membership and both zero scalar products.
:::


### Worked Example 6.9.1: Complete oblique example

The skew lines are

$$\mathbf r=\begin{pmatrix}0\\0\\0\end{pmatrix}+s\begin{pmatrix}1\\1\\0\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\3\\6\end{pmatrix}+t\begin{pmatrix}0\\1\\1\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.

**Solution.** Write general points with two independent parameters.

$$P=\left(s,s,0\right),\qquad Q=\left(0,t + 3,t + 6\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s\\- s + t + 3\\t + 6\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 2 s + t + 3=0,\qquad - s + 2 t + 9=0.$$

Solving gives $s=-1$ and $t=-5$.

$$P=\left(-1,-1,0\right),\qquad Q=\left(0,-2,1\right).$$



$$\mathbf r=\begin{pmatrix}-1\\-1\\0\end{pmatrix}+\lambda\begin{pmatrix}1\\-1\\1\end{pmatrix},\qquad |PQ|=\sqrt{3}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.

![The shortest join is perpendicular to both line directions; other joins contain additional components along the lines.](diagrams/09_oblique.svg)




### Worked Example 6.9.2: Two non-axis directions

The skew lines are

$$\mathbf r=\begin{pmatrix}1\\2\\0\end{pmatrix}+s\begin{pmatrix}2\\1\\-1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}2\\0\\4\end{pmatrix}+t\begin{pmatrix}1\\2\\1\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.

**Solution.** Write general points with two independent parameters.

$$P=\left(2 s + 1,s + 2,- s\right),\qquad Q=\left(t + 2,2 t,t + 4\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- 2 s + t + 1\\- s + 2 t - 2\\s + t + 4\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + 3 t - 4=0,\qquad - 3 s + 6 t + 1=0.$$

Solving gives $s=-1$ and $t=- \frac{2}{3}$.

$$P=\left(-1,1,1\right),\qquad Q=\left(\frac{4}{3},- \frac{4}{3},\frac{10}{3}\right).$$



$$\mathbf r=\begin{pmatrix}-1\\1\\1\end{pmatrix}+\lambda\begin{pmatrix}\frac{7}{3}\\- \frac{7}{3}\\\frac{7}{3}\end{pmatrix},\qquad |PQ|=\frac{7 \sqrt{3}}{3}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.

![The shortest join is perpendicular to both line directions; other joins contain additional components along the lines.](diagrams/09_two.svg)




### Worked Example 6.9.3: Recognise a perpendicular already given

The lines $l_1:\mathbf r=(1,0,0)+s(1,1,1)$ and $l_2:\mathbf r=(2,-1,0)+t(1,1,-1)$ are given. Show that the line joining the two stated anchor points is their common perpendicular.

**Solution.** The joining vector is $(1,-1,0)$. Its scalar products with $(1,1,1)$ and $(1,1,-1)$ both vanish. The anchors belong to their respective lines. Thus the joining line is $\mathbf r=(1,0,0)+\lambda(1,-1,0)$; distance $\sqrt2$.

![In this special case the anchor points already are the perpendicular feet.](diagrams/09_given.svg)




::: {.tipbox title="Common mistake / Exam tip"}
Use two independent parameters until the system is solved. A correct direction with an arbitrary anchor cannot receive full credit.
:::


::: {.keybox title="Stop and Think"}
Can a vector parallel to $\mathbf b_1\times\mathbf b_2$ alone determine the common perpendicular line?
:::


### Your Turn


**6.9-Y1.** The skew lines are

$$\mathbf r=\begin{pmatrix}1\\0\\0\end{pmatrix}+s\begin{pmatrix}1\\2\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\1\\4\end{pmatrix}+t\begin{pmatrix}2\\-1\\1\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.


**6.9-Y2.** The skew lines are

$$\mathbf r=\begin{pmatrix}2\\-1\\0\end{pmatrix}+s\begin{pmatrix}1\\1\\2\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}1\\3\\2\end{pmatrix}+t\begin{pmatrix}2\\1\\0\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.


### Independent Practice


**6.9-P1.** The skew lines are

$$\mathbf r=\begin{pmatrix}0\\1\\2\end{pmatrix}+s\begin{pmatrix}1\\-1\\2\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}3\\0\\1\end{pmatrix}+t\begin{pmatrix}1\\2\\1\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.


**6.9-P2.** The skew lines are

$$\mathbf r=\begin{pmatrix}1\\2\\3\end{pmatrix}+s\begin{pmatrix}1\\0\\2\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}0\\3\\1\end{pmatrix}+t\begin{pmatrix}0\\2\\1\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.


**6.9-P3.** The lines $\mathbf r=(0,0,1)+s(1,1,0)$ and $\mathbf r=(2,0,4)+t(1,-1,0)$ lie in horizontal planes. Determine the common perpendicular without solving a two-variable system.


**6.9-P4.** The direction of a proposed common perpendicular is $(1,-1,1)$. Test whether it can be perpendicular to lines with directions $(1,1,0)$ and $(0,1,1)$. Is the direction test sufficient to identify the full line?


**6.9-P5.** The skew lines are

$$\mathbf r=\begin{pmatrix}1\\0\\2\end{pmatrix}+s\begin{pmatrix}2\\1\\-1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}3\\-2\\1\end{pmatrix}+t\begin{pmatrix}1\\1\\2\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.


**6.9-P6.** Explain why the two equations for $s,t$ become dependent when the two line directions are parallel. What does this mean geometrically?



---


## Lesson 6.10: Mixed examination problems

**Learning goals.** Select methods independently, justify geometric classifications and link multiple results in one solution.



### Plan before calculating
Translate each request into a geometric condition. Is a direction sufficient or is a point required? Is the target a number, a point, a line, or a plane? Mark the given anchor points and normals in a small sketch. Reuse results in later parts: a normal already found supplies an angle; an intersection point supplies an anchor; a foot supplies a distance. Do not apply a distance formula before checking its assumptions.


### Worked Example 6.10.1: Combine plane construction and projection

The points $A(1,0,1)$, $B(3,1,1)$ and $C(1,2,2)$ define a plane $\Pi$. (a) Find a Cartesian equation. (b) Find the foot of the perpendicular from $P(4,1,0)$. (c) Hence find the exact distance.

**Solution.** Choose the point $A$ with position vector $\begin{pmatrix}1\\0\\1\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}2\\1\\0\end{pmatrix}$ and $\begin{pmatrix}0\\2\\1\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}1\\0\\1\end{pmatrix}+\lambda\begin{pmatrix}2\\1\\0\end{pmatrix}+\mu\begin{pmatrix}0\\2\\1\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}1\\-2\\4\end{pmatrix}$. The scalar product with the anchor point gives $d=5$.

$$\mathbf r\cdot\begin{pmatrix}1\\-2\\4\end{pmatrix}=5\quad\Longrightarrow\quad x - 2 y + 4 z=5.$$

The perpendicular through $P$ has direction equal to the plane normal. Write

$$\mathbf r=\begin{pmatrix}4\\1\\0\end{pmatrix}+\lambda\begin{pmatrix}1\\-2\\4\end{pmatrix}.$$

Substituting into the plane gives

$$2+21\lambda=5\quad\Rightarrow\quad\lambda=\frac{1}{7}.$$



$$Q=\left(\frac{29}{7},\frac{5}{7},\frac{4}{7}\right),\qquad |PQ|=\frac{\sqrt{21}}{7}.$$

Equivalently the distance alone is $\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}=\frac{\sqrt{21}}{7}$.

![The foot Q is obtained by intersecting a normal line with the plane. Reflection continues the same perpendicular by the same distance.](diagrams/10_foot.svg)




### Worked Example 6.10.2: Intersection and angle

The planes $x+y+z=4$ and $2x-y+z=3$ intersect in $l$. (a) Find a vector equation of $l$. (b) Find the smaller angle between the two planes. (c) Explain why $l$ is perpendicular to both normal vectors.

**Solution.** A common direction must be perpendicular to both normals, so take $\begin{pmatrix}2\\1\\-3\end{pmatrix}$. Choose $x=0$ (the corresponding component of the cross product is non-zero). Solving the two plane equations gives $\left(0,\frac{1}{2},\frac{7}{2}\right)$.

$$\mathbf r=\begin{pmatrix}0\\\frac{1}{2}\\\frac{7}{2}\end{pmatrix}+\lambda\begin{pmatrix}2\\1\\-3\end{pmatrix}.$$

Substitution verifies that every point on this line satisfies both equations.

![The line of intersection is perpendicular to both normals.](diagrams/10_pp.svg)

Use the two normal vectors, not directions chosen arbitrarily within the planes.

$$\cos\phi=\frac{|2|}{\sqrt{3}\cdot \sqrt{6}}=\frac{\sqrt{2}}{3}.$$



$$\phi=61.87^\circ.$$

The intersection direction is their vector product, so both dot products vanish.


### Worked Example 6.10.3: Use previous results

The line $\mathbf r=(1,0,2)+t(2,1,-1)$ meets the plane $x+2y+z=5$ at $R$. (a) Find $R$. (b) Find the equation of the plane through $R$ perpendicular to the line. (c) Find the smaller angle between the two planes.

**Solution.** Substitute the line into the plane equation. This gives

$$3+(3)t=5.$$

The equation has the unique solution $t=\frac{2}{3}$. The point of intersection is $\left(\frac{7}{3},\frac{2}{3},\frac{4}{3}\right)$. The new normal is $(2,1,-1)$. Since $R=(\frac73,\frac23,\frac43)$, the new plane is $2x+y-z=4$.Use the two normal vectors, not directions chosen arbitrarily within the planes.

$$\cos\phi=\frac{|3|}{\sqrt{6}\cdot \sqrt{6}}=\frac{1}{2}.$$



$$\phi=60.00^\circ.$$




::: {.tipbox title="Common mistake / Exam tip"}
Use the geometrical request to decide what the final answer must contain. Give exact values where asked, use a distinct parameter in each vector equation and label all points.
:::


::: {.keybox title="Stop and Think"}
For a common perpendicular question, which is more useful: computing a distance first or finding the two feet first? Explain.
:::


### Your Turn


**6.10-Y1.** A plane through $(1,1,2)$ has normal $(2,1,-2)$. The line $\mathbf r=t(1,2,1)$ intersects it. Find the intersection, then the smaller line-plane angle.


**6.10-Y2.** The skew lines are

$$\mathbf r=\begin{pmatrix}0\\1\\0\end{pmatrix}+s\begin{pmatrix}1\\1\\1\end{pmatrix},\qquad \mathbf r=\begin{pmatrix}3\\1\\2\end{pmatrix}+t\begin{pmatrix}1\\0\\-1\end{pmatrix}.$$

The points $P$ and $Q$ lie on the first and second lines respectively, with $PQ$ perpendicular to both. Determine $P,Q$, an equation of the common perpendicular and the exact distance.


### Examination practice


**6.10-P1.** A plane $\Pi$ contains $A(1,2,1),B(3,1,1),C(2,2,3)$. (a) Find a Cartesian equation of $\Pi$. (b) The point $P$ has position vector $(2,0,1)+t(1,2,-1)$. Find the set of values of $t$ for which its distance from $\Pi$ is at most 2. **[9 marks]**


**6.10-P2.** The points $A(1,0,0), B(2,2,1), C(3,-1,2)$ lie in a plane. (a) Find $\overrightarrow{AB}\times\overrightarrow{AC}$. (b) Hence find the exact area of $ABC$. (c) Find the Cartesian equation of the plane. **[8 marks]**


**6.10-P3.** The lines $l_1:\mathbf r=(1,0,2)+s(1,2,1)$ and $l_2:\mathbf r=(0,3,0)+t(2,1,-1)$ are given. (a) Show that they are skew. (b) Find their shortest distance. (c) Determine the equation of the common perpendicular. **[11 marks]**


**6.10-P4.** The line $l$ has equation $\mathbf r=(2,1,0)+t(1,-1,2)$. The point $A(1,2,2)$ lies off $l$. (a) Find a Cartesian equation of the plane containing $l$ and $A$. (b) Find the angle between this plane and $x+2y-z=3$. **[8 marks]**


**6.10-P5.** The line $\mathbf r=(1,2,3)+t(2,k,-1)$ and plane $x+2y+3z=14$ are given. (a) Determine the value of $k$ for which the line lies entirely in the plane. (b) When $k=2$, find their intersection. (c) Find the angle between the line and plane when $k=2$. **[8 marks]**


**6.10-P6.** The plane $2x-y+2z=6$ and point $P(4,1,3)$ are given. (a) Find the equation of the perpendicular through $P$. (b) Find the coordinates of its foot $H$. (c) Hence find the reflection of $P$ in the plane and the length of the segment joining the two points. **[8 marks]**


**6.10-P7.** Planes $x+2y-z=1$ and $2x-y+z=6$ intersect in a line $l$. (a) Find an equation of $l$. (b) Find the plane containing $l$ and perpendicular to the second plane. **[9 marks]**


**6.10-P8.** Lines $\mathbf r=s(1,2,0)$ and $\mathbf r=(2,1,p)+t(2,-1,0)$ have shortest distance 5. (a) Determine $p$. (b) For the positive value of $p$, find both feet of the common perpendicular and its equation. **[8 marks]**


**6.10-P9.** Two planes are $x-2y+2z=3$ and $kx-4y+4z=12$. (a) Find $k$ such that the planes are parallel. (b) For this $k$, show that the planes are distinct and find their distance. (c) If $k=0$, find their line of intersection instead. **[9 marks]**


**6.10-P10.** The points $P,Q$ lie on the skew lines $\mathbf r=(1,1,0)+s(2,1,1)$ and $\mathbf r=(0,1,4)+t(1,-1,2)$ respectively, with $PQ$ perpendicular to both. (a) Find $P,Q$. (b) Find the acute angle between the lines. (c) Find the exact area of the triangle formed by $P,Q$ and the point $(1,1,0)$. **[12 marks]**



---


## Revision Sheet



### Scalar and vector products
$$\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\theta\quad\text{(provided in MF19)}.$$
$$\mathbf a\times\mathbf b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix},\quad |\mathbf a\times\mathbf b|=|\mathbf a||\mathbf b|\sin\theta.$$
The vector product and the remaining vector geometry methods must be recalled or derived. Triangle area: $\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$.

### Planes and intersections
$$\mathbf r=\mathbf a+\lambda\mathbf b+\mu\mathbf c,\qquad \mathbf r\cdot\mathbf n=d,\qquad ax+by+cz=d.$$
Line-plane: substitute the line into the scalar equation. Plane-plane: find $\mathbf n_1\times\mathbf n_2$ and one common point. Parallel normals: compare constants.

### Angles and distances
$$\cos\phi=\frac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|},\qquad \sin\psi=\frac{|\mathbf b\cdot\mathbf n|}{|\mathbf b||\mathbf n|}.$$
The first gives the smaller plane-plane angle; the second the smaller line-plane angle.
$$d_{P,l}=\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|},\qquad d_{P,\Pi}=\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}.$$
$$d_{l_1,l_2}=\frac{|(\mathbf a_2-\mathbf a_1)\cdot(\mathbf b_1\times\mathbf b_2)|}{|\mathbf b_1\times\mathbf b_2|}\quad\text{(non-parallel lines)}.$$
**Feet:** for a line, use a general point $Q$ and $PQ\cdot\mathbf b=0$; for a plane, intersect the normal line through $P$ with the plane. For skew lines use two parameters and both scalar-product conditions.

### Exam checklist
- State which vectors are directions and which are position vectors.
- Use all component equations; check exceptional cases.
- Distinguish distance, coordinates and equation of a line.
- Check membership and perpendicularity of proposed feet.
- Use exact surds until a decimal angle or approximation is required.



---


## Teacher solutions and self-assessment

Do not assess mastery solely from a final answer. Accept equivalent vector equations, alternative valid methods and logically complete proofs. The explanations below indicate essential reasoning; mark allocations are suggested, not official.


### Lesson 6.1: Vector fundamentals and scalar product


**Stop and Think.** The zero vector has no direction; the angle is undefined. Both vectors must be non-zero.


**6.1-Y1.**

$$\mathbf a\cdot\mathbf b=3,\quad |\mathbf a|=\sqrt{14},\quad |\mathbf b|=\sqrt{6}.$$



$$\cos\theta=\frac{\sqrt{21}}{14}\quad\Rightarrow\quad\theta=70.89^\circ.$$

The sign of the scalar product distinguishes an acute angle from an obtuse one.


**6.1-Y2.** $\overrightarrow{AB}=(2,-3,6)$, with magnitude $7$. The unit vector is $\frac17(2,-3,6)$.


**6.1-P1.** $3k+2-5=0$, hence $k=1$.


**6.1-P2.**

$$\mathbf a\cdot\mathbf b=-7,\quad |\mathbf a|=\sqrt{21},\quad |\mathbf b|=\sqrt{14}.$$



$$\cos\theta=- \frac{\sqrt{6}}{6}\quad\Rightarrow\quad\theta=114.09^\circ.$$

The sign of the scalar product distinguishes an acute angle from an obtuse one.


**6.1-P3.** The signed scalar projection is $\frac{5}{3}$. The vector projection is

$$\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|^2}\mathbf b=\begin{pmatrix}\frac{10}{9}\\\frac{5}{9}\\- \frac{10}{9}\end{pmatrix}.$$

Subtracting this from the original vector leaves $\begin{pmatrix}\frac{35}{9}\\- \frac{14}{9}\\\frac{28}{9}\end{pmatrix}$, which is perpendicular to $\mathbf b$.


**6.1-P4.** $|OP|=5$, so $\overrightarrow{OQ}=3\overrightarrow{OP}=(9,0,12)$.


**6.1-P5.** $AB=(1,2,1)$ and $BC=(2,4,2)=2AB$. Hence collinear, with ratio $1:2$.


**6.1-P6.** $p^2+4+1=9$, so $p=\pm2$. Reversing only the first component leaves the magnitude unchanged.


### Lesson 6.2: Vector product and geometrical applications


**Stop and Think.** $(-2,3,-5)$. The magnitude, area and unoriented normal line remain the same.


**6.2-Y1.** Expand the determinant along its first row, using the sign pattern $+,-,+$.

$$\mathbf a\times\mathbf b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\3&1&-2\\2&-1&4\end{vmatrix}=\begin{pmatrix}2\\-16\\-5\end{pmatrix}.$$

Check: both scalar products with this vector are zero.

$$\hat{\mathbf n}=\frac{1}{\sqrt{285}}\begin{pmatrix}2\\-16\\-5\end{pmatrix}.$$

Its negative is also a valid unit normal.


**6.2-Y2.** Use two sides from the same vertex, not the position vectors of the vertices.

$$\overrightarrow{AB}=\begin{pmatrix}1\\2\\3\end{pmatrix},\qquad\overrightarrow{AC}=\begin{pmatrix}-3\\2\\-1\end{pmatrix}.$$



$$\overrightarrow{AB}\times\overrightarrow{AC}=\begin{pmatrix}-8\\-8\\8\end{pmatrix},\quad\text{area}=4 \sqrt{3}.$$




**6.2-P1.** Expand the determinant along its first row, using the sign pattern $+,-,+$.

$$\mathbf a\times\mathbf b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\1&-2&3\\2&0&1\end{vmatrix}=\begin{pmatrix}-2\\5\\4\end{pmatrix}.$$

Check: both scalar products with this vector are zero.


**6.2-P2.** Proportionality requires $p=3$. Then the second vector is three times the first, so their cross product is $\mathbf 0$.


**6.2-P3.** Use two sides from the same vertex, not the position vectors of the vertices.

$$\overrightarrow{AB}=\begin{pmatrix}2\\-2\\1\end{pmatrix},\qquad\overrightarrow{AC}=\begin{pmatrix}5\\-1\\-1\end{pmatrix}.$$



$$\overrightarrow{AB}\times\overrightarrow{AC}=\begin{pmatrix}3\\7\\8\end{pmatrix},\quad\text{area}=\frac{\sqrt{122}}{2}.$$




**6.2-P4.** The cross product is $(0,-3k,12)$; area $=\frac32\sqrt{k^2+16}$. Hence $k^2+16=25$ and $k=\pm3$.


**6.2-P5.** The product is $(-2,4,1-2a)$, so $a=3$. All components agree.


**6.2-P6.** The product is $(-6,3,0)$, so the area is $3\sqrt5$. The scalar product measures a cosine component, not the perpendicular height.


### Lesson 6.3: Lines in three dimensions


**Stop and Think.** No. Their directions are perpendicular, but the lines can be skew; an intersection also requires compatible position equations.


**6.3-Y1.** The direction vectors are proportional. The displacement between the anchor points is also parallel to the direction, so the lines coincide.


**6.3-Y2.** The direction vectors are not proportional. Equating components requires

$$s - 2 t + 1=0,\quad - s - 2=0,\quad 2 s - t - 2=0$$

There is no common solution, so the lines are skew. As a check, $(\mathbf a_2-\mathbf a_1)\cdot(\mathbf b_1\times\mathbf b_2)=11$ is non-zero.


**6.3-P1.** The direction vectors are not proportional. Equating components requires

$$2 s + t - 4=0,\quad s - 2=0,\quad s - t - 3=0$$

There is no common solution, so the lines are skew. As a check, $(\mathbf a_2-\mathbf a_1)\cdot(\mathbf b_1\times\mathbf b_2)=1$ is non-zero.


**6.3-P2.** The direction vectors are proportional. The displacement between the anchor points is not parallel to the direction, so the lines are distinct and parallel.


**6.3-P3.**

$$\mathbf r=\begin{pmatrix}1\\3\\4\end{pmatrix}+t\begin{pmatrix}2\\-1\\2\end{pmatrix}.$$




**6.3-P4.** First and third components: $1+2s=5+t$ and $3-s=1+t$. Thus $s=2,t=0$. The second gives $k+2=2$, so $k=0$. Intersection $(5,2,1)$.


**6.3-P5.** $-1+2t=5$, so $t=3$. The point is $(5,7,5)$ and distance $3\sqrt{1+4+4}=9$.


**6.3-P6.** The direction vectors are proportional. The displacement between the anchor points is also parallel to the direction, so the lines coincide.


### Lesson 6.4: Equations of planes


**Stop and Think.** No. The normals are proportional, but the constants must scale by the same factor. The first equation is equivalent to $x-2y+3z=4$.


**6.4-Y1.** Choose the point $A$ with position vector $\begin{pmatrix}1\\0\\2\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}2\\1\\-1\end{pmatrix}$ and $\begin{pmatrix}1\\-2\\3\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}1\\0\\2\end{pmatrix}+\lambda\begin{pmatrix}2\\1\\-1\end{pmatrix}+\mu\begin{pmatrix}1\\-2\\3\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}1\\-7\\-5\end{pmatrix}$. The scalar product with the anchor point gives $d=-9$.

$$\mathbf r\cdot\begin{pmatrix}1\\-7\\-5\end{pmatrix}=-9\quad\Longrightarrow\quad x - 7 y - 5 z=-9.$$




**6.4-Y2.** Take the other two coordinates as free variables. For the zero values of both parameters the anchor point is $\left(4,0,0\right)$. Increasing either free variable by 1 gives the corresponding in-plane direction.

$$\mathbf r=\begin{pmatrix}4\\0\\0\end{pmatrix}+\lambda\begin{pmatrix}0\\1\\0\end{pmatrix}+\mu\begin{pmatrix}2\\0\\1\end{pmatrix}.$$

Check the anchor satisfies the Cartesian equation and both directions have zero scalar product with the normal.


**6.4-P1.** Choose the point $A$ with position vector $\begin{pmatrix}0\\1\\-2\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}1\\1\\2\end{pmatrix}$ and $\begin{pmatrix}2\\-1\\0\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}0\\1\\-2\end{pmatrix}+\lambda\begin{pmatrix}1\\1\\2\end{pmatrix}+\mu\begin{pmatrix}2\\-1\\0\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}2\\4\\-3\end{pmatrix}$. The scalar product with the anchor point gives $d=10$.

$$\mathbf r\cdot\begin{pmatrix}2\\4\\-3\end{pmatrix}=10\quad\Longrightarrow\quad 2 x + 4 y - 3 z=10.$$




**6.4-P2.** Choose the point $A$ with position vector $\begin{pmatrix}3\\1\\0\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}0\\1\\2\end{pmatrix}$ and $\begin{pmatrix}1\\-1\\1\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}3\\1\\0\end{pmatrix}+\lambda\begin{pmatrix}0\\1\\2\end{pmatrix}+\mu\begin{pmatrix}1\\-1\\1\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}3\\2\\-1\end{pmatrix}$. The scalar product with the anchor point gives $d=11$.

$$\mathbf r\cdot\begin{pmatrix}3\\2\\-1\end{pmatrix}=11\quad\Longrightarrow\quad 3 x + 2 y - z=11.$$




**6.4-P3.** The normal of the required plane is parallel to $(1,2,-1)\times(2,-1,1)=(1,-3,-5)$. Its scalar product with $(1,-2,3)$ is $-8$. Thus $x-3y-5z=-8$.


**6.4-P4.** $AB=(1,1,2)$ and $AC=(2,2,4)=2AB$. The cross product is zero: infinitely many planes contain this line.


**6.4-P5.** Take the other two coordinates as free variables. For the zero values of both parameters the anchor point is $\left(0,3,0\right)$. Increasing either free variable by 1 gives the corresponding in-plane direction.

$$\mathbf r=\begin{pmatrix}0\\3\\0\end{pmatrix}+\lambda\begin{pmatrix}1\\0\\0\end{pmatrix}+\mu\begin{pmatrix}0\\\frac{2}{3}\\1\end{pmatrix}.$$

Check the anchor satisfies the Cartesian equation and both directions have zero scalar product with the normal.


**6.4-P6.** $6-2k-1=1$ gives $k=2$. A normal is $(3,-2,1)$.


### Lesson 6.5: Intersections of lines and planes


**Stop and Think.** The intersection line may have constant $z\ne0$. Choose a coordinate whose direction component is non-zero, so it can take the value zero.


**6.5-Y1.** Substitute the line into the plane equation. This gives

$$3+(1)t=7.$$

The equation has the unique solution $t=4$. The point of intersection is $\left(6,9,-4\right)$.


**6.5-Y2.** A common direction must be perpendicular to both normals, so take $\begin{pmatrix}1\\3\\5\end{pmatrix}$. Choose $x=0$ (the corresponding component of the cross product is non-zero). Solving the two plane equations gives $\left(0,-7,-10\right)$.

$$\mathbf r=\begin{pmatrix}0\\-7\\-10\end{pmatrix}+\lambda\begin{pmatrix}1\\3\\5\end{pmatrix}.$$

Substitution verifies that every point on this line satisfies both equations.


**6.5-P1.** Substitute the line into the plane equation. This gives

$$4+(0)t=9.$$

The equation is inconsistent. The line is parallel to, but does not lie in, the plane.


**6.5-P2.** Substitute the line into the plane equation. This gives

$$4+(0)t=4.$$

The equation is an identity for all $t$. The entire line lies in the plane.


**6.5-P3.** The normals are proportional, with $\mathbf n_2=2\mathbf n_1$. The constants do not have this ratio, so the planes are parallel and distinct.


**6.5-P4.** A common direction must be perpendicular to both normals, so take $\begin{pmatrix}0\\0\\1\end{pmatrix}$. Choose $z=0$ (the corresponding component of the cross product is non-zero). Solving the two plane equations gives $\left(1,2,0\right)$.

$$\mathbf r=\begin{pmatrix}1\\2\\0\end{pmatrix}+\lambda\begin{pmatrix}0\\0\\1\end{pmatrix}.$$

Substitution verifies that every point on this line satisfies both equations.


**6.5-P5.** The anchor gives $1+4+3=8$. The direction has scalar product $2-2+k=k$ with the normal. Thus $k=0$ and both conditions hold.


**6.5-P6.** Direction $\mathbf b=(2,1,-3)$. Solving both equations with $z=0$ gives $(3,2,0)$. A normal perpendicular to both $\mathbf b$ and $(1,1,1)$ is $(4,-5,1)$. Its product with $(3,2,0)$ is $2$. Thus $4x-5y+z=2$.


### Lesson 6.6: Angles between lines and planes


**Stop and Think.** $90^\circ$, not zero.


**6.6-Y1.** The angle between a line and the plane is complementary to the acute angle between the line direction and the normal.

$$\sin\phi=\frac{|5|}{\sqrt{14}\cdot 3}=\frac{5 \sqrt{14}}{42}.$$



$$\phi=26.45^\circ.$$




**6.6-Y2.** Use the two normal vectors, not directions chosen arbitrarily within the planes.

$$\cos\phi=\frac{|3|}{\sqrt{6}\cdot \sqrt{14}}=\frac{\sqrt{21}}{14}.$$



$$\phi=70.89^\circ.$$




**6.6-P1.** The smaller angle uses the absolute value of the scalar product because reversing a line direction does not change the line.

$$\cos\phi=\frac{|-2|}{\sqrt{14}\cdot 3}=\frac{\sqrt{14}}{21}.$$



$$\phi=79.74^\circ.$$




**6.6-P2.** The angle between a line and the plane is complementary to the acute angle between the line direction and the normal.

$$\sin\phi=\frac{|1|}{\sqrt{2}\cdot 3}=\frac{\sqrt{2}}{6}.$$



$$\phi=13.63^\circ.$$




**6.6-P3.** Use the two normal vectors, not directions chosen arbitrarily within the planes.

$$\cos\phi=\frac{|2|}{\sqrt{2}\cdot \sqrt{6}}=\frac{\sqrt{3}}{3}.$$



$$\phi=54.74^\circ.$$




**6.6-P4.** $2p-3+2=0$, so $p=\frac12$.


**6.6-P5.** The scalar product is $4-3-1=0$, so its direction is parallel to the plane; the line is parallel or contained depending on the anchor.


**6.6-P6.** Normals $AB\times AC=(0,-1,1)$ and $AB\times AD=(0,1,1)$ have dot product zero.


### Lesson 6.7: Perpendicular distances and projections


**Stop and Think.** No. Signed projection indicates the side of the plane; distance is the absolute value.


**6.7-Y1.** Let $Q$ be a general point on the line. The vector from $P$ to $Q$ is $\begin{pmatrix}2 t - 3\\t - 3\\- t\end{pmatrix}$. Set its scalar product with the direction vector equal to zero.

$$-9+(6)t=0\quad\Rightarrow\quad t=\frac{3}{2}.$$



$$Q=\left(3,\frac{5}{2},- \frac{1}{2}\right),\qquad |PQ|=\frac{3 \sqrt{2}}{2}.$$

For a distance-only question the cross-product formula gives the same value: $\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|}=\frac{3 \sqrt{2}}{2}$.


**6.7-Y2.** The perpendicular through $P$ has direction equal to the plane normal. Write

$$\mathbf r=\begin{pmatrix}2\\1\\3\end{pmatrix}+\lambda\begin{pmatrix}1\\2\\2\end{pmatrix}.$$

Substituting into the plane gives

$$10+9\lambda=7\quad\Rightarrow\quad\lambda=- \frac{1}{3}.$$



$$Q=\left(\frac{5}{3},\frac{1}{3},\frac{7}{3}\right),\qquad |PQ|=1.$$

Equivalently the distance alone is $\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}=1$.


**6.7-P1.** The perpendicular through $P$ has direction equal to the plane normal. Write

$$\mathbf r=\begin{pmatrix}2\\3\\1\end{pmatrix}+\lambda\begin{pmatrix}2\\-1\\1\end{pmatrix}.$$

Substituting into the plane gives

$$2+6\lambda=4\quad\Rightarrow\quad\lambda=\frac{1}{3}.$$



$$Q=\left(\frac{8}{3},\frac{8}{3},\frac{4}{3}\right),\qquad |PQ|=\frac{\sqrt{6}}{3}.$$

Equivalently the distance alone is $\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}=\frac{\sqrt{6}}{3}$. The foot is the midpoint of $PP^{\prime}$, so $P^{\prime}=\left(\frac{10}{3},\frac{7}{3},\frac{5}{3}\right)$.


**6.7-P2.** Let $Q$ be a general point on the line. The vector from $P$ to $Q$ is $\begin{pmatrix}2 t + 1\\2 t - 3\\t - 4\end{pmatrix}$. Set its scalar product with the direction vector equal to zero.

$$-8+(9)t=0\quad\Rightarrow\quad t=\frac{8}{9}.$$



$$Q=\left(\frac{25}{9},\frac{7}{9},\frac{17}{9}\right),\qquad |PQ|=\frac{\sqrt{170}}{3}.$$

For a distance-only question the cross-product formula gives the same value: $\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|}=\frac{\sqrt{170}}{3}$.


**6.7-P3.** The common normal has magnitude $3$. The separation is $\frac{|15-3|}{3}=4$.


**6.7-P4.** $\frac{|2k+1+4-4|}{3}=2$ gives $|2k+1|=6$. Hence $k=\frac52$ or $k=-\frac72$.


**6.7-P5.** Distance $=\frac{|3+2t|}{\sqrt3}$. Thus $-3\leq3+2t\leq3$, giving $-3\leq t\leq0$.


**6.7-P6.** The normal is vertical, so the foot is $(3,1,2)$. Reflection is $(3,1,0)$; both are 2 units from the plane.


### Lesson 6.8: Shortest distance between skew lines


**Stop and Think.** The lines are coplanar and intersect. They are not skew.


**6.8-Y1.** Find a common normal direction.

$$\mathbf n=\mathbf b_1\times\mathbf b_2=\begin{pmatrix}4\\-3\\-2\end{pmatrix}.$$

Project the displacement between the two anchor points onto this direction. Its perpendicular component is independent of the chosen anchor points.

$$d=\frac{|7|}{\sqrt{29}}=\frac{7 \sqrt{29}}{29}.$$




**6.8-Y2.** Find a common normal direction.

$$\mathbf n=\mathbf b_1\times\mathbf b_2=\begin{pmatrix}-2\\-1\\1\end{pmatrix}.$$

Project the displacement between the two anchor points onto this direction. Its perpendicular component is independent of the chosen anchor points.

$$d=\frac{|-7|}{\sqrt{6}}=\frac{7 \sqrt{6}}{6}.$$




**6.8-P1.** Find a common normal direction.

$$\mathbf n=\mathbf b_1\times\mathbf b_2=\begin{pmatrix}1\\-4\\2\end{pmatrix}.$$

Project the displacement between the two anchor points onto this direction. Its perpendicular component is independent of the chosen anchor points.

$$d=\frac{|-2|}{\sqrt{21}}=\frac{2 \sqrt{21}}{21}.$$




**6.8-P2.** Find a common normal direction.

$$\mathbf n=\mathbf b_1\times\mathbf b_2=\begin{pmatrix}1\\2\\-5\end{pmatrix}.$$

Project the displacement between the two anchor points onto this direction. Its perpendicular component is independent of the chosen anchor points.

$$d=\frac{|-20|}{\sqrt{30}}=\frac{2 \sqrt{30}}{3}.$$




**6.8-P3.** Their common normal is parallel to $(0,0,1)$. The separation is $|k|$, hence $k=\pm4$.


**6.8-P4.** Common normal $(0,-1,0)$ has zero scalar product with the anchor displacement. Equating $x$ gives $s=2$, and $z$ gives $2=3+t$, so $t=-1$. Intersection $(2,0,2)$.


**6.8-P5.** The displacement $(3,0,0)$ is already perpendicular to both directions. Distance $=3$.


**6.8-P6.** The new numerator is the modulus of $(\mathbf a_2-\mathbf a_1)\cdot\mathbf n-c\mathbf b_1\cdot\mathbf n$. The last product is zero. The common normal and denominator are unchanged.


### Lesson 6.9: The common perpendicular


**Stop and Think.** No. It gives direction only. A particular point must be found on the common perpendicular.


**6.9-Y1.** Write general points with two independent parameters.

$$P=\left(s + 1,2 s,s\right),\qquad Q=\left(2 t,1 - t,t + 4\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s + 2 t - 1\\- 2 s - t + 1\\- s + t + 4\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + t + 5=0,\qquad - s + 6 t + 1=0.$$

Solving gives $s=\frac{29}{35}$ and $t=- \frac{1}{35}$.

$$P=\left(\frac{64}{35},\frac{58}{35},\frac{29}{35}\right),\qquad Q=\left(- \frac{2}{35},\frac{36}{35},\frac{139}{35}\right).$$



$$\mathbf r=\begin{pmatrix}\frac{64}{35}\\\frac{58}{35}\\\frac{29}{35}\end{pmatrix}+\lambda\begin{pmatrix}- \frac{66}{35}\\- \frac{22}{35}\\\frac{22}{7}\end{pmatrix},\qquad |PQ|=\frac{22 \sqrt{35}}{35}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.


**6.9-Y2.** Write general points with two independent parameters.

$$P=\left(s + 2,s - 1,2 s\right),\qquad Q=\left(2 t + 1,t + 3,2\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s + 2 t - 1\\- s + t + 4\\2 - 2 s\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + 3 t + 7=0,\qquad - 3 s + 5 t + 2=0.$$

Solving gives $s=\frac{29}{21}$ and $t=\frac{3}{7}$.

$$P=\left(\frac{71}{21},\frac{8}{21},\frac{58}{21}\right),\qquad Q=\left(\frac{13}{7},\frac{24}{7},2\right).$$



$$\mathbf r=\begin{pmatrix}\frac{71}{21}\\\frac{8}{21}\\\frac{58}{21}\end{pmatrix}+\lambda\begin{pmatrix}- \frac{32}{21}\\\frac{64}{21}\\- \frac{16}{21}\end{pmatrix},\qquad |PQ|=\frac{16 \sqrt{21}}{21}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.


**6.9-P1.** Write general points with two independent parameters.

$$P=\left(s,1 - s,2 s + 2\right),\qquad Q=\left(t + 3,2 t,t + 1\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s + t + 3\\s + 2 t - 1\\- 2 s + t - 1\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + t + 2=0,\qquad - s + 6 t=0.$$

Solving gives $s=\frac{12}{35}$ and $t=\frac{2}{35}$.

$$P=\left(\frac{12}{35},\frac{23}{35},\frac{94}{35}\right),\qquad Q=\left(\frac{107}{35},\frac{4}{35},\frac{37}{35}\right).$$



$$\mathbf r=\begin{pmatrix}\frac{12}{35}\\\frac{23}{35}\\\frac{94}{35}\end{pmatrix}+\lambda\begin{pmatrix}\frac{19}{7}\\- \frac{19}{35}\\- \frac{57}{35}\end{pmatrix},\qquad |PQ|=\frac{19 \sqrt{35}}{35}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.


**6.9-P2.** Write general points with two independent parameters.

$$P=\left(s + 1,2,2 s + 3\right),\qquad Q=\left(0,2 t + 3,t + 1\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s - 1\\2 t + 1\\- 2 s + t - 2\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 5 s + 2 t - 5=0,\qquad - 2 s + 5 t=0.$$

Solving gives $s=- \frac{25}{21}$ and $t=- \frac{10}{21}$.

$$P=\left(- \frac{4}{21},2,\frac{13}{21}\right),\qquad Q=\left(0,\frac{43}{21},\frac{11}{21}\right).$$



$$\mathbf r=\begin{pmatrix}- \frac{4}{21}\\2\\\frac{13}{21}\end{pmatrix}+\lambda\begin{pmatrix}\frac{4}{21}\\\frac{1}{21}\\- \frac{2}{21}\end{pmatrix},\qquad |PQ|=\frac{\sqrt{21}}{21}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.


**6.9-P3.** The common normal is vertical. At the feet the $x,y$ coordinates agree: $s=2+t$ and $s=-t$, giving $s=1,t=-1$. Thus $P=(1,1,1),Q=(1,1,4)$, line $\mathbf r=(1,1,1)+\lambda(0,0,1)$; distance 3.


**6.9-P4.** Both dot products are zero. It is a possible direction, but the position must still be chosen so the line meets both lines.


**6.9-P5.** Write general points with two independent parameters.

$$P=\left(2 s + 1,s,2 - s\right),\qquad Q=\left(t + 3,t - 2,2 t + 1\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- 2 s + t + 2\\- s + t - 2\\s + 2 t - 1\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + t + 3=0,\qquad - s + 6 t - 2=0.$$

Solving gives $s=\frac{4}{7}$ and $t=\frac{3}{7}$.

$$P=\left(\frac{15}{7},\frac{4}{7},\frac{10}{7}\right),\qquad Q=\left(\frac{24}{7},- \frac{11}{7},\frac{13}{7}\right).$$



$$\mathbf r=\begin{pmatrix}\frac{15}{7}\\\frac{4}{7}\\\frac{10}{7}\end{pmatrix}+\lambda\begin{pmatrix}\frac{9}{7}\\- \frac{15}{7}\\\frac{3}{7}\end{pmatrix},\qquad |PQ|=\frac{3 \sqrt{35}}{7}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.


**6.9-P6.** The two perpendicularity conditions are multiples of each other. For distinct parallel lines there are infinitely many shortest perpendicular joins, not one unique common perpendicular.


### Lesson 6.10: Mixed examination problems


**Stop and Think.** The feet establish the line and the distance together. The distance-only formula is a useful independent check but does not locate the line.


**6.10-Y1.** Substitute the line into the plane equation. This gives

$$0+(2)t=-1.$$

The equation has the unique solution $t=- \frac{1}{2}$. The point of intersection is $\left(- \frac{1}{2},-1,- \frac{1}{2}\right)$.The angle between a line and the plane is complementary to the acute angle between the line direction and the normal.

$$\sin\phi=\frac{|2|}{\sqrt{6}\cdot 3}=\frac{\sqrt{6}}{9}.$$



$$\phi=15.79^\circ.$$




**6.10-Y2.** Write general points with two independent parameters.

$$P=\left(s,s + 1,s\right),\qquad Q=\left(t + 3,1,2 - t\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s + t + 3\\- s\\- s - t + 2\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$5 - 3 s=0,\qquad 2 t + 1=0.$$

Solving gives $s=\frac{5}{3}$ and $t=- \frac{1}{2}$.

$$P=\left(\frac{5}{3},\frac{8}{3},\frac{5}{3}\right),\qquad Q=\left(\frac{5}{2},1,\frac{5}{2}\right).$$



$$\mathbf r=\begin{pmatrix}\frac{5}{3}\\\frac{8}{3}\\\frac{5}{3}\end{pmatrix}+\lambda\begin{pmatrix}\frac{5}{6}\\- \frac{5}{3}\\\frac{5}{6}\end{pmatrix},\qquad |PQ|=\frac{5 \sqrt{6}}{6}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.


**6.10-P1.** Choose the point $A$ with position vector $\begin{pmatrix}1\\2\\1\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}2\\-1\\0\end{pmatrix}$ and $\begin{pmatrix}1\\0\\2\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}1\\2\\1\end{pmatrix}+\lambda\begin{pmatrix}2\\-1\\0\end{pmatrix}+\mu\begin{pmatrix}1\\0\\2\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}-2\\-4\\1\end{pmatrix}$. The scalar product with the anchor point gives $d=-9$.

$$\mathbf r\cdot\begin{pmatrix}-2\\-4\\1\end{pmatrix}=-9\quad\Longrightarrow\quad - 2 x - 4 y + z=-9.$$

 A normal is $(-2,-4,1)$ and the constant is $-9$. Distance $=\frac{|6-11t|}{\sqrt{21}}$. Hence $-2\sqrt{21}\leq6-11t\leq2\sqrt{21}$, so $\frac{6-2\sqrt{21}}{11}\leq t\leq\frac{6+2\sqrt{21}}{11}$. Suggested marks: plane 4; inequality 5.


**6.10-P2.** Use two sides from the same vertex, not the position vectors of the vertices.

$$\overrightarrow{AB}=\begin{pmatrix}1\\2\\1\end{pmatrix},\qquad\overrightarrow{AC}=\begin{pmatrix}2\\-1\\2\end{pmatrix}.$$



$$\overrightarrow{AB}\times\overrightarrow{AC}=\begin{pmatrix}5\\0\\-5\end{pmatrix},\quad\text{area}=\frac{5 \sqrt{2}}{2}.$$

Choose the point $A$ with position vector $\begin{pmatrix}1\\0\\0\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}1\\2\\1\end{pmatrix}$ and $\begin{pmatrix}2\\-1\\2\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}1\\0\\0\end{pmatrix}+\lambda\begin{pmatrix}1\\2\\1\end{pmatrix}+\mu\begin{pmatrix}2\\-1\\2\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}1\\0\\-1\end{pmatrix}$. The scalar product with the anchor point gives $d=1$.

$$\mathbf r\cdot\begin{pmatrix}1\\0\\-1\end{pmatrix}=1\quad\Longrightarrow\quad x - z=1.$$

 Suggested marks: cross product 3; area 2; plane 3.


**6.10-P3.** The direction vectors are not proportional. Equating components requires

$$s - 2 t + 1=0,\quad 2 s - t - 3=0,\quad s + t + 2=0$$

There is no common solution, so the lines are skew. As a check, $(\mathbf a_2-\mathbf a_1)\cdot(\mathbf b_1\times\mathbf b_2)=18$ is non-zero.Write general points with two independent parameters.

$$P=\left(s + 1,2 s,s + 2\right),\qquad Q=\left(2 t,t + 3,- t\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- s + 2 t - 1\\- 2 s + t + 3\\- s - t - 2\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + 3 t + 3=0,\qquad - 3 s + 6 t + 3=0.$$

Solving gives $s=\frac{1}{3}$ and $t=- \frac{1}{3}$.

$$P=\left(\frac{4}{3},\frac{2}{3},\frac{7}{3}\right),\qquad Q=\left(- \frac{2}{3},\frac{8}{3},\frac{1}{3}\right).$$



$$\mathbf r=\begin{pmatrix}\frac{4}{3}\\\frac{2}{3}\\\frac{7}{3}\end{pmatrix}+\lambda\begin{pmatrix}-2\\2\\-2\end{pmatrix},\qquad |PQ|=2 \sqrt{3}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.

![The shortest join is perpendicular to both line directions; other joins contain additional components along the lines.](diagrams/sol_10_skew.svg)

 Suggested marks: classification 3; distance 3; full perpendicular 5.


**6.10-P4.** Choose the point $A$ with position vector $\begin{pmatrix}2\\1\\0\end{pmatrix}$. Two non-parallel directions in the plane are $\begin{pmatrix}1\\-1\\2\end{pmatrix}$ and $\begin{pmatrix}-1\\1\\2\end{pmatrix}$.

$$\mathbf r=\begin{pmatrix}2\\1\\0\end{pmatrix}+\lambda\begin{pmatrix}1\\-1\\2\end{pmatrix}+\mu\begin{pmatrix}-1\\1\\2\end{pmatrix}.$$

Their vector product gives a normal parallel to $\begin{pmatrix}-1\\-1\\0\end{pmatrix}$. The scalar product with the anchor point gives $d=-3$.

$$\mathbf r\cdot\begin{pmatrix}-1\\-1\\0\end{pmatrix}=-3\quad\Longrightarrow\quad - x - y=-3.$$

Use the two normal vectors, not directions chosen arbitrarily within the planes.

$$\cos\phi=\frac{|-3|}{\sqrt{2}\cdot \sqrt{6}}=\frac{\sqrt{3}}{2}.$$



$$\phi=30.00^\circ.$$

 Suggested marks: plane 5; angle 3.


**6.10-P5.** Anchor: $1+4+9=14$. Direction dot normal $=2+2k-3=2k-1$, so $k=\frac12$. For $k=2$ the coefficient is 3 and the intersection is the anchor $(1,2,3)$. The angle between a line and the plane is complementary to the acute angle between the line direction and the normal.

$$\sin\phi=\frac{|3|}{3\cdot \sqrt{14}}=\frac{\sqrt{14}}{14}.$$



$$\phi=15.50^\circ.$$

 Suggested marks: 3+2+3.


**6.10-P6.** The perpendicular through $P$ has direction equal to the plane normal. Write

$$\mathbf r=\begin{pmatrix}4\\1\\3\end{pmatrix}+\lambda\begin{pmatrix}2\\-1\\2\end{pmatrix}.$$

Substituting into the plane gives

$$13+9\lambda=6\quad\Rightarrow\quad\lambda=- \frac{7}{9}.$$



$$Q=\left(\frac{22}{9},\frac{16}{9},\frac{13}{9}\right),\qquad |PQ|=\frac{7}{3}.$$

Equivalently the distance alone is $\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}=\frac{7}{3}$. The foot is the midpoint of $PP^{\prime}$, so $P^{\prime}=\left(\frac{8}{9},\frac{23}{9},- \frac{1}{9}\right)$.

![The foot Q is obtained by intersecting a normal line with the plane. Reflection continues the same perpendicular by the same distance.](diagrams/sol_10_reflect.svg)

 The segment length is twice the distance, $\frac{14}{3}$. Suggested marks: normal line 2; foot 3; reflection and length 3.


**6.10-P7.** A common direction must be perpendicular to both normals, so take $\begin{pmatrix}1\\-3\\-5\end{pmatrix}$. Choose $x=0$ (the corresponding component of the cross product is non-zero). Solving the two plane equations gives $\left(0,7,13\right)$.

$$\mathbf r=\begin{pmatrix}0\\7\\13\end{pmatrix}+\lambda\begin{pmatrix}1\\-3\\-5\end{pmatrix}.$$

Substitution verifies that every point on this line satisfies both equations. Direction $(1,-3,-5)$; a point $(\frac{13}{5},-\frac45,0)$. The normal of the required plane is $(1,-3,-5)\times(2,-1,1)=(-8,-11,5)$. Scalar product with the point is $-12$. Required equation $-8x-11y+5z=-12$. Suggested marks: intersection 5; new plane 4.


**6.10-P8.** The common normal is vertical, so the distance equals $|p|=5$. Thus $p=\pm5$. For $p=5$, equate $x,y$: $s=2+2t,2s=1-t$; $t=-\frac35,s=\frac45$. Feet $(\frac45,\frac85,0)$ and $(\frac45,\frac85,5)$. The common perpendicular is $\mathbf r=(\frac45,\frac85,0)+\lambda(0,0,1)$. Suggested marks: 3+5.


**6.10-P9.** Parallel normals imply $k=2$. The second then reduces to $x-2y+2z=6$, which is distinct. Distance $=\frac{|6-3|}{3}=1$. A common direction must be perpendicular to both normals, so take $\begin{pmatrix}0\\-1\\-1\end{pmatrix}$. Choose $y=0$ (the corresponding component of the cross product is non-zero). Solving the two plane equations gives $\left(-3,0,3\right)$.

$$\mathbf r=\begin{pmatrix}-3\\0\\3\end{pmatrix}+\lambda\begin{pmatrix}0\\-1\\-1\end{pmatrix}.$$

Substitution verifies that every point on this line satisfies both equations. Suggested marks: 2+3+4.


**6.10-P10.** Write general points with two independent parameters.

$$P=\left(2 s + 1,s + 1,s\right),\qquad Q=\left(t,1 - t,2 t + 4\right).$$



$$\overrightarrow{PQ}=\begin{pmatrix}- 2 s + t - 1\\- s - t\\- s + 2 t + 4\end{pmatrix}.$$

Impose both scalar products equal to zero.

$$- 6 s + 3 t + 2=0,\qquad - 3 s + 6 t + 7=0.$$

Solving gives $s=- \frac{1}{3}$ and $t=- \frac{4}{3}$.

$$P=\left(\frac{1}{3},\frac{2}{3},- \frac{1}{3}\right),\qquad Q=\left(- \frac{4}{3},\frac{7}{3},\frac{4}{3}\right).$$



$$\mathbf r=\begin{pmatrix}\frac{1}{3}\\\frac{2}{3}\\- \frac{1}{3}\end{pmatrix}+\lambda\begin{pmatrix}- \frac{5}{3}\\\frac{5}{3}\\\frac{5}{3}\end{pmatrix},\qquad |PQ|=\frac{5 \sqrt{3}}{3}.$$

Both dot products vanish, and the two stated points satisfy their respective line equations. Any non-zero multiple of the direction, and either anchor point, is valid.

![The shortest join is perpendicular to both line directions; other joins contain additional components along the lines.](diagrams/sol_10_last.svg)

The smaller angle uses the absolute value of the scalar product because reversing a line direction does not change the line.

$$\cos\phi=\frac{|3|}{\sqrt{6}\cdot \sqrt{6}}=\frac{1}{2}.$$



$$\phi=60.00^\circ.$$

 For part (c), use $\frac12|\overrightarrow{PA}\times\overrightarrow{PQ}|$. Since $PA$ is along the first line and perpendicular to $PQ$, the area is $\frac12|PA||PQ|$. Here $|PA|=\frac{\sqrt{6}}{3}$ and $|PQ|=\frac{5 \sqrt{3}}{3}$, giving area $\frac{5 \sqrt{2}}{6}$. Suggested marks: feet 6; angle 3; area 3.
