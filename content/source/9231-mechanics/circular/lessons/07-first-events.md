# 7. Complete circles, turning points and slackness

**Core · 9231 §3.3 · 40–50 min**

**Learning objectives.** Compare physical events, handle boundary cases, distinguish strings, rods, surfaces and threaded beads.

## Key idea — the first feasible event matters

For a particle projected from the bottom with a taut string, put $k=u^2/(gr)$. While constrained,

$$\frac{v^2}{gr}=k-2+2\cos\theta,\qquad \frac{T}{mg}=k-2+3\cos\theta.$$

Both expressions must be nonnegative. On the ascending half, $\theta$ increases from 0 to $\pi$ and both expressions decrease. Solve candidate conditions and compare their reachability.

![Graphs of speed squared and tension for k = 3.5. Dashed continuation is not physical.](../assets/07-events.png){ width=88% }

| Initial $k$ | First event / motion |
|:--|:--|
| $0<k<2$ | $v=0$ below horizontal, tension positive; turns back |
| $k=2$ | $v=T=0$ at horizontal radius; limiting turning case |
| $2<k<5$ | $T=0$ above horizontal, with positive speed; slackens |
| $k=5$ | $T=0$ only at top, $v^2=gr$; limiting full circle |
| $k>5$ | Positive tension throughout a complete circle |

At $k=2$ the particle can reverse along the taut arc; at $k=5$ the string can remain at full extension through the top. Zero tension at an isolated instant is not sufficient to conclude that a finite free-flight phase follows. If a problem explicitly requires strictly positive tension throughout, use $k>5$ instead of $k\geq5$.

A rigid light rod can transmit compression. A bead threaded onto a fixed smooth circular wire cannot leave merely because the radial force becomes zero. These bilateral constraints permit passage over the top when $u^2>4gr$. At $u^2=4gr$ the ideal motion approaches the unstable top with zero speed, not a completed revolution. A one-sided inside surface behaves like the taut string until contact fails.

## Worked example 7A — which root is valid?

A string of length 2 m is attached to a 1 kg particle projected from the bottom at $u=6$ m/s. Then $k=1.8$. Setting $v^2=0$ gives $\cos\theta=0.1$ and $\theta=84.3^\circ$. At that point $T=mg\cos\theta=1$ N. A formal zero of tension would occur at $\cos\theta=1/15$, a larger angle that is never reached. Therefore the first event is turning, not slackening.

## Worked example 7B — change of sign for a rod

A light rigid rod of length $r$ has a particle projected from its lowest point with $u^2=\frac92gr$. At the top $v^2=\frac12gr$ and $Q=-\frac12mg$. The rod is in compression of magnitude $mg/2$. The same initial conditions for a string would cause slackening before the top.

**Stop & Think.** Is $u=2\sqrt{gr}$ sufficient for a string to complete a circle? No. It is also only the energy threshold for a rigid rod, not a finite-time complete revolution.

**Your Turn.** For $k=4$, find the first slackening angle and speed in terms of $g,r$. **Answer:** $\cos\theta=-2/3$, $\theta=131.8^\circ$, $v=\sqrt{2gr/3}$.

**Exam tip:** check the order of events, not just whether a trigonometric root exists. State any strict or inclusive boundary in words.
