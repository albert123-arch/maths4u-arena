# 8. Sliding, toppling and stability

**Core · 9231 §3.2 · 45–55 min**

**Learning objectives.** Locate the resultant contact reaction, test its position within a support base, compare sliding and toppling thresholds and handle simultaneous limits.

## Key idea — two independent ways to lose equilibrium

A body rests on a finite base. The distributed normal reaction can be replaced by a resultant acting somewhere within the contact interval. Under gradually increasing loading, its point of application may move. At impending toppling it is at the appropriate edge. The normal force is not generally zero at this instant. If the required point falls outside the support, no static equilibrium with that contact is possible.

![On a rough plane, the vertical line of weight intersects the base; at the tipping limit it passes through the downhill edge.](assets/08-toppling.png){ width=86% }

For a symmetric block on a plane inclined at $\alpha$ with half-base width $b$ along the plane and centroid height $H$ measured perpendicular to the plane (weight and contact forces only),

$$R=W\cos\alpha,\quad F=W\sin\alpha,$$

$$d=b-H\tan\alpha.$$

Here $d$ is the distance of the resultant reaction from the downhill edge, measured uphill. Equilibrium requires $|F|\leq\mu R$ and $0\leq d\leq2b$. Thus the candidate limiting angles are

$$\alpha_s=\tan^{-1}\mu,\qquad \alpha_t=\tan^{-1}(b/H).$$

As the plane is slowly raised from horizontal, the smaller limit is reached first. If they are equal, both limiting conditions hold together. This does not predict the subsequent dynamics.

## Worked example 1 — a block on a slowly inclined plane

A uniform block has base width 4 cm and height 8 cm in the plane of greatest slope. Thus $b=2$, $H=4$ cm. The coefficient is $\mu=0.35$. The sliding threshold is $\tan^{-1}(0.35)=19.3^\circ$; the toppling threshold is $\tan^{-1}(1/2)=26.6^\circ$. It slides first. At $\mu=0.5$, the thresholds coincide; at larger $\mu$, it topples first.

## Worked example 2 — external horizontal force

A uniform rectangular block weighs 160 N and has base width 0.6 m. A horizontal force $P$ acts rightwards at height 0.8 m above a rough horizontal floor. Its coefficient of friction is 0.4. Let $d$ be the distance of the resultant normal reaction leftwards from the right edge.

$$R=160,\quad F=P,\quad 160(0.3)=0.8P+160d.$$

So $d=0.3-P/200$. The reaction reaches the right edge at $P=60$ N. Sliding would require $P=0.4(160)=64$ N. Therefore toppling occurs first, at 60 N, and the friction limit has not been reached. For static equilibrium $0\leq P\leq60$ N. A point beyond an edge is not physically valid.

## Worked example 3 — inclined force on a horizontal floor

A block weighs 100 N and has base half-width 0.25 m. A force $P$ pulls at $30^\circ$ above the horizontal from a point 0.5 m directly above the right edge. The floor coefficient is 0.4. The right edge is the candidate pivot. Then

$$R=100-P\sin30^\circ,\quad |F|=P\cos30^\circ.$$

For sliding, $P_s=40/(\cos30^\circ+0.4\sin30^\circ)\approx37.5$ N. The vertical component passes through the right edge and has no moment there. Thus $P_t(0.5)\cos30^\circ=100(0.25)$, giving $P_t=100/\sqrt3\approx57.7$ N. At the lower limit $R>0$; the reaction is still within the base since the tipping moment has not been reached. Sliding comes first. These formulae are specific to the given point and direction of application.

**Stop & Think.** At the tipping limit, does $F$ necessarily equal $\mu R$? **Reveal:** no. Both conditions are simultaneous only for particular parameters.

**Your Turn 1.** A uniform solid hemisphere rests flat-face down on a rough plane, radius $r$. Find the candidate toppling angle. **Answer:** $\tan^{-1}(8/3)=69.4^\circ$; use $H=3r/8$, $b=r$.

**Your Turn 2.** A block of weight $W$ has half-width $a$ and is pushed horizontally at height $3a$ on a rough level floor. Find the friction coefficient for simultaneous onset. **Answer:** $\mu=1/3$.

**Common mistake.** The angle of toppling depends on the centre height and base, not the full body height unless converted correctly. When an external force is present, derive the moment condition; do not reuse $b/H$ automatically.

**Exam tip.** State both candidate thresholds, compare them and verify the remaining contact conditions at the lower threshold. Do not just quote the smaller number without saying which mode it represents.
