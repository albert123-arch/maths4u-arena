# 6. Suspension of rigid bodies

**Core · 9231 §3.2 · 35–45 min**

**Learning objectives.** Use moments to explain free suspension, combine centroid calculations with the geometry of a rotated body, and find an angle to a specified line or plane.

## Key idea — the weight line passes through the suspension point

When a body hangs freely from a single point $A$ in stable equilibrium under gravity and the suspension reaction alone, $G$ lies vertically below $A$. If $G=A$, the orientation is not uniquely determined by gravity. Otherwise rotate the entire body until the line $AG$ is vertical. Distances and angles **within** the rigid body are unchanged by the rotation.

![The same lamina before and after rotation; the line AG becomes vertical.](assets/06-suspension.png){ width=84% }

In the original coordinates, calculate $\Delta x=x_G-x_A$, $\Delta y=y_G-y_A$. Use a right triangle or dot product of the body-fixed directions to obtain the required angle. For the acute angle between $AG$ and a body-fixed vertical line, $\tan\theta=|\Delta x/\Delta y|$ when $\Delta y\ne0$. If the requested reference is a horizontal edge instead, use the complementary angle. Determine the actual orientation rather than blindly applying one ratio. The line of greatest slope on a circular end face is the radial line in the axial plane of suspension.

## Worked example 1 — an L-shaped lamina

A uniform lamina consists of the rectangle $0\leq x\leq6$, $0\leq y\leq2$ and the rectangle $0\leq x\leq2$, $2\leq y\leq6$, in cm. It is freely suspended from $A=(0,6)$. Find the angle its left-hand edge makes with the vertical.

The area is $12+8=20$. The centroid calculation gives

$$\bar x=\frac{12(3)+8(1)}{20}=\frac{11}{5},\quad \bar y=\frac{12(1)+8(4)}{20}=\frac{11}{5}.$$

Relative to $A$, the horizontal offset is $11/5$ and the downward offset is $19/5$. Thus the angle of the left edge to the downward vertical is

$$\theta=\tan^{-1}(11/19)=30.1^\circ.$$

A common incorrect answer is the angle to the other edge, $59.9^\circ$.

## Worked example 2 — a suspended composite solid

Take the cylinder-and-hemisphere solid in Lesson 5 with centre height $131r/56$ above its cylindrical base. Suspend it freely from a point $A$ on the circular rim of that base. Let $B$ be the centre of the base. Find the acute angle $AB$ makes with the downward vertical.

The axial plane through $A,B,G$ contains a right triangle with $AB=r$ and $BG=131r/56$. Thus

$$\tan\theta=\frac{BG}{AB}=\frac{131}{56},\qquad \theta=66.9^\circ.$$

The cylinder axis makes an acute angle $23.1^\circ$ with the vertical. The reaction is vertically upward with magnitude equal to the total weight.

## Worked example 3 — locating a suspension point

A plane lamina has centre of mass $(3,2)$ cm. It is to be suspended from a point on the edge $y=5$ so that this edge makes $60^\circ$ with the vertical. Find the possible suspension abscissae. The edge extends from $x=0$ to $x=6$.

The downward offset is 3 and the horizontal offset is $|3-x_A|$. The angle to the horizontal edge is $60^\circ$, hence $3/|3-x_A|=\sqrt3$. Therefore $x_A=3\pm\sqrt3$. Both are within the edge, and the two configurations tilt in opposite directions.

**Stop & Think.** Does a suspended object's original centre of mass change relative to the object? **Reveal:** no. Its orientation changes; the body-fixed coordinates stay the same.

**Your Turn 1.** A uniform rectangle has width 4 cm and height 6 cm. It hangs from its upper-left corner. Find the acute angle the original left edge makes with the vertical. **Answer:** $\tan^{-1}(2/3)=33.7^\circ$.

**Your Turn 2.** A solid cone has height $6r$ and base radius $r$. It hangs from a point on its base rim. Find the acute angle its axis makes with the vertical. **Answer:** $\tan^{-1}(2/3)=33.7^\circ$ (the axial offset is $3r/2$).

**Common mistake.** Using centroid coordinates measured from an arbitrary origin instead of differences from the suspension point.

**Exam tip.** Draw a separate right triangle for $A$ and $G$ after finding the centroid. Mark the exact angle named in the question.
