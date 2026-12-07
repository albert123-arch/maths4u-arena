# 4. Centres of mass of composite laminas

**Core · 9231 §3.2 · 40–50 min**

**Learning objectives.** Choose standard lamina centroids, use signed area moments, handle different surface densities, and determine unknown dimensions from centroid conditions.

## Key idea — area is a mass proxy only at equal density

A uniform lamina is thin and has constant mass per unit area $\sigma$. Its mass is $\sigma A$. Use the weighted-average formula from Lesson 3 with masses $\sigma_i A_i$. For a triangle with vertices $(x_i,y_i)$ the centre is the coordinate mean of its three vertices; equivalently it is two-thirds along a median from the vertex. A rectangle or disk has its centre at the intersection of its symmetry lines.

For a sector of radius $r$ and total central angle $2\alpha$ radians, MF19 gives the centroid along its angle bisector:

$$OG=\frac{2r\sin\alpha}{3\alpha},\qquad A=r^2\alpha.$$

For a semicircular lamina the distance from the circle centre is $4r/(3\pi)$. For a quarter disk in the first quadrant its coordinates are $(4r/(3\pi),4r/(3\pi))$. The arc and the sector have different centroids.

![Signed-area method: subtract a contained square from a rectangle.](assets/04-laminas.png){ width=76% }

A hole contributes **negative** mass and negative first moments. Its coordinates still refer to the common origin. The total remaining mass must be positive. Do not double-count overlapping removed pieces.

## Worked example 1 — rectangular lamina with a hole

A uniform $10\times8$ cm rectangle occupies $0\leq x\leq10$, $0\leq y\leq8$. A square of side 2 cm centred at $(8,6)$ is removed. The hole is entirely contained in the rectangle.

| Part | Signed area | $x_i$ | $y_i$ | $A_ix_i$ | $A_iy_i$ |
|:--|--:|--:|--:|--:|--:|
| Rectangle | 80 | 5 | 4 | 400 | 320 |
| Hole | -4 | 8 | 6 | -32 | -24 |
| Remaining | 76 | | | 368 | 296 |

$$G=\left(\frac{92}{19},\frac{74}{19}\right)\text{ cm}.$$

Both coordinates decrease, as expected when material is removed above and to the right of the original centroid.

## Worked example 2 — rectangular lamina joined to a semicircle

A rectangle occupies $0\leq x\leq6$, $0\leq y\leq4$ cm. A right-facing semicircle of radius 2 cm is joined along its right-hand edge. Uniform density is the same throughout. By symmetry $\bar y=2$. The parts have areas $24$ and $2\pi$, with $x$-coordinates $3$ and $6+8/(3\pi)$ respectively. Therefore

$$\bar x=\frac{72+12\pi+16/3}{24+2\pi}\approx3.80\text{ cm}.$$

Notice the offset of 6 cm between the origin and the semicircle centre.

## Worked example 3 — inverse density

Two rectangles share an edge at $x=4$ cm. The left occupies $0\leq x\leq4$, $0\leq y\leq2$ and has density $\sigma$. The right occupies $4\leq x\leq6$, $0\leq y\leq2$ and has density $k\sigma$. Find $k$ if $\bar x=4$.

$$4(8+4k)=8(2)+4k(5),\quad k=4.$$

The denser small rectangle balances the larger rectangle's first moment about the joint. $k>0$, so the result is physically admissible.

**Stop & Think.** Can the centre of mass of a lamina with holes lie in a hole? **Reveal:** yes. It is an equivalent point for the weight, not necessarily occupied material.

**Your Turn 1.** A trapezium has vertices $(0,0),(6,0),(6,2),(0,4)$ cm. Split into a rectangle and triangle and find its centroid. **Answer:** $(8/3,14/9)$ cm.

**Your Turn 2.** A disk of radius $5a$ has a hole of radius $a$ centred at $(3a,0)$, with the disk centred at the origin. Find $G$. **Answer:** $(-a/8,0)$.

**Common mistake.** The sign of the mass removed and the sign of its coordinate are separate. If a hole is on the negative side, its negative mass multiplied by its negative coordinate gives a positive moment.

**Exam tip.** State the axis and origin before quoting a centroid formula. Use symmetry whenever possible, then verify that the remaining coordinate lies inside the convex hull of the body.
