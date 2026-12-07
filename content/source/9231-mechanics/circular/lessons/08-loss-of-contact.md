# 8. Loss of contact and joined circular tracks

**Core · 9231 §3.3 · 40–50 min**

**Learning objectives.** Write the correct radial equation for outside contact, derive release conditions and find feasible speeds for a compound smooth track.

## Key idea — on the outside, reaction points outward

![Inside and outside contacts use opposite reaction directions.](../assets/08-contact.png){ width=85% }

For a particle starting on top of a smooth hemisphere of radius $a$ with speed $u$, let $\phi$ be the angle from the upward vertical. The height above the centre is $a\cos\phi$ and the horizontal displacement from the centre line is $a\sin\phi$.

$$v^2=u^2+2ga(1-\cos\phi),\quad mg\cos\phi-R=mv^2/a.$$

Therefore $R=mg(3\cos\phi-2)-mu^2/a$. A positive-duration initial contact needs $u^2<ga$. If $u=0$ exactly at the top, the particle remains at unstable equilibrium unless slightly displaced; use the limit of a small push or displacement. For $0<u^2<ga$, release occurs at

$$\cos\phi=\frac{2+u^2/(ga)}3,\qquad v^2=ga\cos\phi.$$

When $u^2=ga$, the reaction is initially zero and contact is immediately lost in this descending model. For higher speeds the assumed initial constrained motion is not possible.

## Worked example 8A — inverse release

A particle projected tangentially from the top of a smooth sphere loses contact at $\cos\phi=4/5$. Find $u^2$ and the release speed. The formula above gives $u^2=2ga/5$ and $v=\sqrt{4ga/5}$. The initial reaction is $3mg/5>0$. The particle reaches the release point with positive speed.

## Worked example 8B — a valley leading to a crest

A smooth concave circular arc of radius $a$ leads tangentially to a convex circular arc of the same radius at a point $J$. The crest is above $J$, and the radius to $J$ from the convex centre makes $60^\circ$ with the upward vertical. The valley segment is below the level of $J$ and has inward normal with upward vertical component throughout. A particle enters the convex arc at speed $U$, moving upwards. Determine the speed range for passing the crest without losing contact.

The crest is $a(1-\cos60^\circ)=a/2$ above $J$. To pass over it, $v_{\rm top}^2=U^2-ga>0$. On the convex arc $R=mg\cos\phi-m[U^2+2ga(\cos60^\circ-\cos\phi)]/a$. This increases towards the top as $\cos\phi$ increases. Hence the most demanding contact condition is at $J$: $U^2\leq ga/2$. These requirements are incompatible. **No speed is feasible.** For a shallower joining angle $\beta$, the general bounds are $2ga(1-\cos\beta)<U^2\leq ga\cos\beta$; a feasible interval exists when $\cos\beta>2/3$.

**Stop & Think.** Why is the highest point on a convex arc not necessarily the most difficult for maintaining contact? If the particle climbs, it slows while the inward weight component grows. Check the general reaction over the actual angle interval.

**Your Turn.** For $\cos\beta=4/5$ in the joined-track example, find the feasible interval for $U^2/(ga)$. **Answer:** $(2/5,4/5]$. At the upper limit the reaction is zero at entry but becomes positive immediately afterwards.

**Exam tip:** if the track ends before reaction becomes zero, the particle leaves at the endpoint. Compare the geometric endpoint, any turning point and the loss-of-contact condition.
