# Multiple elastic elements and geometry

**Learning objectives.** Resolve multiple tensions or thrusts using geometry; account for each segment's natural length; handle opposing strings, unequal strings and midpoint attachments.

The general procedure is: choose the particle coordinate, calculate each actual length, determine active elements, use Hooke’s law, resolve forces and validate every assumed taut or compressed state. In a uniform string cut into segments, the modulus remains the same, but the stiffness of each segment is determined by its own natural length. Equal tensions apply to a light continuous string passing freely over a smooth guide, not in general to two distinct strings or portions with a particle tied to a fixed material point.

For two light springs in series with a massless junction, common force gives $1/k_{\rm eff}=1/k_1+1/k_2$. For parallel elements sharing the same displacement and active throughout, $k_{\rm eff}=k_1+k_2$. Do not apply these shortcuts when one string is slack, a junction has a mass, or the geometry is angled.

![Two opposed strings and a midpoint attachment.](../assets/03-systems.png){width=90%}

## Worked example 1 — vertical opposing strings

Fixed points $A$ and $B$ are 4 m apart, $A$ directly above $B$. A $2$ kg particle $P$ between them is attached to $A$ by an elastic string with $l_1=1$ m and $\lambda_1=40$ N and to $B$ by another string with $l_2=1$ m and $\lambda_2=20$ N. Find its equilibrium position and total EPE.

**Solution.** Let $y=AP$. Initially assume both strings taut: $x_1=y-1$, $x_2=3-y$. The upward tension balances the lower tension plus weight:

$$40(y-1)=20(3-y)+20.$$

Hence $y=2$ m, both extensions are 1 m, and $T_1=40$ N, $T_2=20$ N. EPE is $20(1)^2+10(1)^2=30$ J. Both extensions are positive. If the lower element were a compressed spring, its force would instead act upwards.

## Worked example 2 — a particle at the midpoint

A uniform elastic string has total natural length $4a$ and modulus $\lambda$. Its ends are attached to fixed points $A,B$ separated horizontally by $6a$. A mass $m$ is tied to the midpoint and is in equilibrium $4a$ below the midpoint $M$ of $AB$. Find $\lambda$.

**Solution.** Each half has natural length $2a$, actual length $\sqrt{(3a)^2+(4a)^2}=5a$, and extension $3a$. Each tension is $3\lambda/2$. If $\theta$ is measured from the downward vertical at the support, $\cos\theta=4/5$. Vertical balance gives $2(3\lambda/2)(4/5)=mg$, so $\lambda=5mg/12$. The horizontal components cancel by symmetry.

For a general depth $y$ and half-span $b$, use $L(y)=\sqrt{b^2+y^2}$, $x(y)=L(y)-l/2$ and the vertical component $Ty/L$. This geometry works during motion as well as at rest. If the halves are slack, use $T=0$ until they become taut.

## Worked example 3 — asymmetric support

A mass $m$ is held by two elastic strings whose actual lengths are $5a$ and $\sqrt{13}a$. Their horizontal distances to the particle are $3a$ and $2a$ and the supports lie respectively $4a$ and $3a$ above it on opposite sides. Find both tensions.

**Solution.** Resolve horizontally: $3T_1/5=2T_2/\sqrt{13}$. Resolve vertically: $4T_1/5+3T_2/\sqrt{13}=mg$. Therefore $T_1=10mg/17$, $T_2=3\sqrt{13}mg/17$. If moduli are known, calculate the natural length of each from $l=\lambda L/(\lambda+T)$. Both tensions are positive.

**Stop & Think.** Is the tension always the same on both sides of a particle tied to an elastic string? *No. The material point fixes the natural lengths, but the two tensions can differ.*

**Your Turn.** Two springs are joined end-to-end with a light junction. Their stiffnesses are $30$ and $60\,\mathrm{N\,m^{-1}}$. The total extension is $0.6$ m. Find the common force and individual extensions. *Answer:* $12$ N, $0.4$ m and $0.2$ m.

**Common mistake.** A string of natural length $4a$ tied at its midpoint gives two natural lengths $2a$, not two lengths $4a$. Each half has the full original modulus.
