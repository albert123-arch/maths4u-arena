# 3. Centres of mass of rods and wires

**Core · 9231 §3.2 · 35–45 min**

**Learning objectives.** Use equivalent point masses and signed coordinates, distinguish line density from area density, locate the centre of mass of straight and curved wire assemblies.

## Key idea — preserve total mass and first moments

For masses $m_i$ with centres at $(x_i,y_i)$, their equivalent centre of mass is

$$\bar x=\frac{\sum m_ix_i}{\sum m_i},\qquad \bar y=\frac{\sum m_iy_i}{\sum m_i}.$$

Use one origin for every component, even when a coordinate is negative. For a uniform straight rod the centre is its midpoint. For a wire of uniform linear density $\lambda$ and length $L$, mass is $\lambda L$. If every component has the same linear density, it cancels; otherwise retain the density ratios. Point masses have given masses, not lengths.

### MF19 result for a circular arc

For a uniform arc of radius $r$ and total angle $2\alpha$ radians, the centre lies on its symmetry bisector a distance

$$OG=\frac{r\sin\alpha}{\alpha}$$

from the circle centre towards the arc. The arc length is $2r\alpha$. For a semicircular wire $\alpha=\pi/2$; for a quarter-circle wire $\alpha=\pi/4$. Convert degrees to radians before using the denominator. This is a wire formula, not the sector lamina formula.

![The D-shaped wire: separate components, then combine length-weighted centres.](assets/03-wires.png){ width=70% }

## Worked example 1 — triangular frame

Uniform straight wires of the same linear density join $(0,0)$, $(6,0)$ and $(6,8)$ m to form a closed frame. The side lengths are 6, 8, 10 m. Use their midpoints:

| Part | Relative mass | $x_i$ | $y_i$ | $m_ix_i$ | $m_iy_i$ |
|:--|--:|--:|--:|--:|--:|
| Horizontal | 6 | 3 | 0 | 18 | 0 |
| Vertical | 8 | 6 | 4 | 48 | 32 |
| Diagonal | 10 | 3 | 4 | 30 | 40 |
| Total | 24 | | | 96 | 72 |

So $G=(4,3)$ m. The centre need not lie on the wire itself. Do not use the triangular **lamina** centroid for a wire frame.

## Worked example 2 — curved wire with different densities

A D-shaped wire consists of a diameter of length $2r$ along $x=0$ and a semicircular arc in $x\geq0$ with centre at the origin. The arc is twice as dense per unit length as the diameter. Find $G$.

By symmetry $\bar y=0$. The relative masses are $2r$ and $2\pi r$. The arc centre has $x=2r/\pi$. Hence

$$\bar x=\frac{2r(0)+2\pi r(2r/\pi)}{2r+2\pi r}=\frac{2r}{1+\pi}.$$

This is between the component centres and is closer to the heavier component. For equal density it would instead be $2r/(2+\pi)$.

## Worked example 3 — a quarter arc

An arc of radius $a$ lies in the first quadrant, between the positive axes. Its central angle is $\pi/2$. The bisector distance is $a\sin(\pi/4)/(\pi/4)=2\sqrt2a/\pi$. Therefore $\bar x=\bar y=2a/\pi$. The bisector distance is not either individual coordinate.

**Stop & Think.** If all linear densities double, does $G$ move? **Reveal:** no, every numerator and denominator term doubles.

**Your Turn 1.** A uniform L-shaped wire runs from $(0,0)$ to $(4,0)$ to $(4,3)$ m. Find $G$. **Answer:** $(20/7,9/14)$ m.

**Your Turn 2.** A straight rod of length 6 m and mass 3 kg carries a particle of mass 2 kg at its right end. Find the centre from the left end. **Answer:** $21/5=4.2$ m.

**Common mistake.** The mass of a circular arc is proportional to arc length, not the enclosed area. The centre of a frame may lie in empty space.

**Exam tip.** Show a table of lengths, densities, coordinates and first moments. Quote the MF19 arc result and identify the half-angle.
