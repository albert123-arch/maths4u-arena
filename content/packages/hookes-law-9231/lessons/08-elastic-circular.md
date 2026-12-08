# Elastic circular motion

**Learning objectives.** Combine Hooke’s law, geometry, vertical equilibrium and radial acceleration. Solve inverse and limiting problems on smooth and rough discs. This lesson is core §3.4 with §3.3 prerequisite.

![Conical pendulum and rotating disc: orbit radius and actual string length are different.](../assets/08-circular.png){width=90%}

A particle on a taut elastic conical pendulum has actual length $L=l+x$, orbit radius $r=L\sin\theta$, and $\theta$ measured from the downward vertical. For a nonzero orbit,

$$T\cos\theta=mg,\quad T\sin\theta=mr\omega^2,\quad T=kx.$$

Hence $T=mL\omega^2$ and $\omega^2=g/(L\cos\theta)$. Use the actual length $L$, not $l$ or $x$. The radial acceleration is produced by existing forces; do not add a separate centripetal force to the diagram.

## Worked example 1 — conical geometry

A $1.2$ kg particle is attached to an elastic string with $l=1$ m and $\lambda=40$ N and describes horizontal circles. The angle to the downward vertical satisfies $\cos\theta=3/5$. Find extension, orbit radius and angular speed.

**Solution.** $T=12/(3/5)=20$ N. $x=T/k=0.5$ m, $L=1.5$ m, $r=1.5(4/5)=1.2$ m. $\omega^2=20/(1.2\times1.5)=100/9$; $\omega=10/3$ rad/s. The elastic energy is $5$ J.

## Worked example 2 — solve for unknown radius

A $1$ kg particle describes a horizontal circle on a smooth disc of radius 3 m. An elastic string fixed at the centre has $l=0.8$ m and $\lambda=32$ N. Angular speed is $5$ rad/s. Find the radius and check the model.

**Solution.** $k(r-l)=mr\omega^2$, so $40(r-0.8)=25r$, giving $r=32/15$ m. This exceeds $l$ and is less than 3 m. In general $r=kl/(k-m\omega^2)$; require $k>m\omega^2$ and $r>l$ for a taut nonzero-speed orbit. The edge condition is $\omega^2\leq k(R_{\rm disc}-l)/(mR_{\rm disc})$ for this model.

## Worked example 3 — rough rotating disc

A $2$ kg particle on a horizontal rough disc is at radius $1.5$ m, connected to the centre by an elastic string with $l=1$ m, $\lambda=30$ N. The coefficient of friction is $0.4$. Find the range of angular speeds allowing co-rotation.

**Solution.** $T=15$ N, $\mu R=8$ N. Taking friction $F$ as signed inward, $T+F=3\omega^2$. Hence $|3\omega^2-15|\leq8$, giving $\sqrt{7/3}\leq\omega\leq\sqrt{23/3}$ rad/s. At the lower end friction points outwards; at the upper end it points inwards. At $\omega=\sqrt5$, friction is zero. Both bounds are inclusive. If the lower squared bound is negative, use zero instead (subject to any stated nonzero-speed condition).

## Worked example 4 — continuous string through a smooth ring

A $2$ kg particle describes horizontal circles below a smooth ring. A $3$ kg counterweight hangs stationary from the other end of the same uniform elastic string. The natural length of the complete string is $2$ m, modulus $60$ N, and the hanging length is $1$ m. Find the rotating segment length and angular speed.

**Solution.** $T=30$ N throughout. Total extension $Tl/\lambda=1$ m; total actual length 3 m. The rotating segment is 2 m. From vertical balance $\cos\theta=20/30=2/3$ and $r=2\sqrt5/3$. Then $\omega^2=T/(mL)=30/4=7.5$; $\omega=\sqrt{15/2}$ rad/s. The shared modulus and common strain justify using the complete length; a particle tied to a fixed material point would instead require separate equations.

**Your Turn.** A $0.5$ kg particle on a smooth disc of radius $2$ m is attached to its centre by a string with $l=1$ m and modulus $20$ N. Find its angular speed when its orbit reaches the edge and its EPE. *Answer:* $\sqrt{20}$ rad/s, $10$ J.

**Exam tip.** Check the radius, actual length, tension, extension, contact and all inequality bounds. A calculated radius outside the disc is not a feasible orbit.
