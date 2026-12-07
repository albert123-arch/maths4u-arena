# 3. Conical pendulums and smooth surfaces

**Core · 9231 §3.3 · 40–50 min**

**Learning objectives.** Find the orbit radius rather than assuming it equals a slant length; resolve forces vertically and radially; solve inverse geometry problems.

## Key idea — a horizontal circle has a horizontal radius

![Three horizontal orbits: conical pendulum, spherical bowl and cone.](../assets/03-conical.png){ width=88% }

A string of length $L$ attached to a fixed point makes angle $\theta$ with the downward vertical. The particle moves in a horizontal circle of radius $r=L\sin\theta$, at vertical depth $d=L\cos\theta$. For a nonzero radius and $0<\theta<90^\circ$:

$$T\cos\theta=mg,\qquad T\sin\theta=mr\omega^2.$$

Hence $T=mL\omega^2$, $\omega^2=g/d$ and $v^2=rg\tan\theta$. The period depends on depth, not directly on mass. A zero-radius static state is a different case; do not cancel $\sin\theta=0$.

## Worked example 3A — reconstructing the geometry

A conical pendulum has length 2.5 m and period $\pi\sqrt{2}/2$ s. Find its depth, radius and speed. $\omega=2\sqrt2$; $d=10/8=1.25$ m. Thus $r=\sqrt{2.5^2-1.25^2}=5\sqrt3/4$ m, $v=r\omega=5\sqrt6/2$ m/s. The depth is less than the length, as required.

## Worked example 3B — horizontal circle inside a bowl

A particle of mass 0.8 kg moves inside a smooth fixed spherical bowl of radius 2 m. The orbit plane is 1.2 m below the sphere centre. The reaction points towards that centre, not towards the centre of the horizontal orbit. Set $\cos\theta=1.2/2=3/5$, $\sin\theta=4/5$. The orbit radius is 1.6 m. Vertical: $R\cos\theta=8$, so $R=40/3$ N. Horizontal: $R\sin\theta=0.8(1.6)\omega^2$. Hence $\omega^2=25/3$ and $v=8/\sqrt3$ m/s.

For two different horizontal orbits in the same bowl, $\omega_1/\omega_2=\sqrt{d_2/d_1}$.

## Worked example 3C — inside a smooth cone

A fixed cone has vertical axis and semi-vertical angle $\alpha=30^\circ$. Its vertex is below the particle. A particle moves at height $h=3$ m above the vertex. The horizontal radius is $r=h\tan\alpha=\sqrt3$ m. The normal to the sloping surface has vertical component $R\sin\alpha$ and inward component $R\cos\alpha$. Therefore $R=mg/\sin\alpha$ and $v^2=rg\cot\alpha=gh=30$. The speed is $\sqrt{30}$ m/s. The cone and bowl have different geometry: do not interchange their normal-force angles.

**Stop & Think.** At the same depth in a spherical bowl, does doubling the mass change $\omega$? No; the mass cancels. The reaction doubles.

**Your Turn.** A bowl of radius 5 m has an orbit 4 m below the centre. Find $r$, $\omega$ and $R/(mg)$. **Answer:** $3$, $\sqrt{5/2}$, $5/4$.

**Exam tip:** draw the axial cross-section, mark the centre of the sphere and the centre of the orbit separately, and use the horizontal distance as $r$.
