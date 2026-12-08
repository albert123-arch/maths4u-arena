# Elastic motion with friction

**Learning objectives.** Distinguish static and kinetic models; use forces and energy on rough horizontal and inclined surfaces; identify whether a particle starts, stops or becomes slack.

At rest, the actual friction needed to hold a particle can have magnitude from zero to $\mu R$. In this course's sliding model friction has magnitude $\mu R$ and opposes the direction of motion. At a stop, check static feasibility again. A coefficient of friction is nonnegative, not necessarily less than 1.

![Up-slope motion: friction and weight component oppose the direction of motion.](../assets/06-friction.png){width=84%}

For a particle moving along a plane inclined at $\alpha$ with a string parallel to the plane anchored upslope, $R=mg\cos\alpha$. Taking down the plane as positive:

$$ma=mg\sin\alpha-kx-\mu R\quad\text{(moving down)},$$
$$ma=mg\sin\alpha-kx+\mu R\quad\text{(moving up)}.$$

When the string becomes slack, replace $kx$ by zero. Use $W_f=\mu R s$ only when $R$ is constant and $s$ is path length, not signed displacement. For an angled force the normal reaction may change; check the geometry before using this shortcut.

## Worked example 1 — cannot reach natural length

A mass $2$ kg is held on a rough horizontal table, attached to an elastic string of natural length $1$ m, modulus $30$ N and extension $0.6$ m. It is released from rest; $\mu=0.5$. Find where it first stops and whether it remains at rest.

**Solution.** $k=30$, friction limit $10$ N. Initial tension $18$ N exceeds $10$ N, so motion towards the anchor begins. If it moves distance $s$ before stopping with the string still taut,

$$\tfrac12(30)(0.6)^2=\tfrac12(30)(0.6-s)^2+10s.$$

This simplifies to $s(8-15s)=0$. The nonzero root is $s=8/15$ m, less than $0.6$ m, so extension is $1/15$ m. Tension $2$ N is below the static limit $10$ N, so it can remain at rest. The energy at natural length would be insufficient; do not use a negative $v^2$.

## Worked example 2 — incline followed by slack motion

A $1$ kg particle is on a plane inclined at $30^\circ$. A string attached upslope has natural length $3$ m and stiffness $40\,\mathrm{N\,m^{-1}}$. It is released at extension $1$ m. The coefficient is $\mu=1/(5\sqrt3)$. Find its speed at natural length and total distance before first rest.

**Solution.** $mg\sin\alpha=5$ N, friction $\mu R=1$ N. Initial tension $40$ N exceeds the opposing $6$ N. During uphill motion gravity plus friction costs $6s$ J. At $s=1$, EPE decreases by $20$ J, so $KE=14$ J and $v=\sqrt{28}$ m/s. The string is then slack. With $6$ N resisting the uphill motion, the extra distance is $14/6=7/3$ m. The extra travel is less than the natural length of 3 m, so the particle stops before reaching the anchor. Total $10/3$ m. At the stopping point the friction limit 1 N is less than the downhill weight component 5 N, so it starts to return down the plane.

## Worked example 3 — minimum friction preventing slack

On a horizontal rough table a string initially has extension $d=0.8$ m and stiffness $50$. A $4$ kg particle is released from rest. Find the least coefficient such that it cannot enter the slack region during the first inward motion.

**Solution.** The initial EPE is $\tfrac12(50)(0.8)^2=16$ J. Work against friction to natural length is $40\mu(0.8)=32\mu$. The critical value is $\mu=1/2$. For smaller $\mu$ it starts and reaches natural length with positive speed; at equality it reaches natural length with zero speed; for larger values it stops before this point or never starts. If the question requires the string to remain strictly stretched, the lower bound is strict.

**Stop & Think.** A negative computed $v^2$ at the target means that the assumed motion cannot reach that target, not that speed is negative.

**Your Turn.** A $3$ kg particle on a rough horizontal table is released with a string of stiffness $20$ and extension $1$ m; $\mu=0.2$. Find the speed at natural length. *Answer:* $KE=10-6=4$ J, $v=\sqrt{8/3}$ m/s. Initial tension $20$ N exceeds friction $6$ N.

**Exam tip.** Check starting conditions and every new motion phase before using a work–energy result.
