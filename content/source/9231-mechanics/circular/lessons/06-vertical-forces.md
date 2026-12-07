# 6. Vertical circles: energy and signed radial forces

**Core · 9231 §3.3 · 45–55 min**

**Learning objectives.** Obtain speed and force expressions at arbitrary angular positions; solve inverse equations and compare forces at different points.

## Key idea — energy gives speed; Newton gives force

![Angle measured from the downward vertical, with an inward constraint.](../assets/06-vertical.png){ width=48% }

Let $O$ be the centre, $r$ the radius and $\theta$ the angle from the downward vertical. A particle moving up the right side has coordinates $(r\sin\theta,-r\cos\theta)$ with origin at $O$. Its height above the bottom is $r(1-\cos\theta)$. If it starts with speed $u$ at angle $\theta_0$, conservation of energy gives

$$v^2=u^2+2gr(\cos\theta-\cos\theta_0).$$

Let $Q$ denote the signed radial force of the constraint, positive towards the centre. Weight has radial component $-mg\cos\theta$. Thus

$$Q-mg\cos\theta=\frac{mv^2}{r},$$
$$Q=m\left(\frac{u^2}{r}-2g\cos\theta_0+3g\cos\theta\right).$$

A taut string or inside smooth surface needs $Q\geq0$; a rigid rod or threaded bead can have either sign. A negative signed $Q$ is outward; for a one-sided inward constraint it signals an invalid continuation. With varying speed, total acceleration need not be purely radial.

## Worked example 6A — inverse force ratio

A 0.5 kg particle on a string of length 1.2 m is projected from the lowest point. The tension at the bottom is five times the tension at the top. Find $u$ and both tensions, assuming complete circles.

Write $k=u^2/(gr)$. At the bottom $T_b=mg(k+1)$, at the top $T_t=mg(k-5)$. Then $k+1=5(k-5)$, so $k=6.5$. Thus $u=\sqrt{78}$ m/s, $T_b=37.5$ N, $T_t=7.5$ N. Both positive, and $k>5$, so the assumption is consistent. The difference is $6mg$ for this specific bottom-to-top comparison, independent of $u$.

## Worked example 6B — arbitrary starting point

A particle on the inside of a smooth fixed circular track of radius 2 m passes the point $\theta_0=60^\circ$ travelling upwards at 8 m/s. Find its speed and normal force per unit mass at $120^\circ$.

$$v^2=64+40(-1/2-1/2)=24,$$
$$R/m=24/2+10(-1/2)=7\ \mathrm{m\,s^{-2}}.$$

The speed is $2\sqrt6$ m/s; since the reaction decreases monotonically along this arc and is still positive, the point is reached in contact.

**Stop & Think.** At the top of a vertical circle on a taut string, does weight oppose tension? No: both act towards the centre. The radial equation is $T+mg=mv^2/r$.

**Your Turn.** A mass $m$ on a string of length $a$ starts at the bottom with $u^2=7ga$. Find $v^2$ and $T$ at $120^\circ$. **Answer:** $4ga$, $7mg/2$.

**Exam tip:** keep the cosine symbolic until the general expression is obtained. For maximum/minimum force justify the range of $\cos\theta$ on the physically accessible arc.
