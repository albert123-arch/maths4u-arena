# Slack strings and multistage motion

**Learning objectives.** Determine active constraints, transfer speed continuously across boundaries, and solve for the first physically reachable event.

For a string joining a fixed point to a particle, let $L$ be the actual distance along the string's path. The active extension is $x_+=\max(0,L-l)$; the force magnitude is $kx_+$ and EPE is $kx_+^2/2$. If a particle passes through the anchor in an ideal unobstructed straight-line model, use $L=|y|$ and reverse the direction of tension when the string becomes taut on the other side. Use a signed coordinate for motion, not for the string length.

![From free fall to stretching, or back to a slack phase.](../assets/07-stages.png){width=90%}

At a slack/taut boundary an ideal elastic string has zero force; position and velocity remain continuous. A rigid stop or an impact is different: velocity may change impulsively. Select the first event along the direction of travel; do not automatically take the largest root. If $v=0$ at a boundary, use the forces and admissible state to decide whether motion resumes.

## Worked example 1 — upward release and slack phase

A $1$ kg mass is held at rest $1.6$ m below a fixed point, on an elastic string of natural length $1$ m and stiffness $50$. Find its speed as the string reaches natural length during the first upward motion and its highest position.

**Solution.** Initial EPE $25(0.6)^2=9$ J. Rising $0.6$ m costs $6$ J of GPE, leaving $3$ J kinetic energy. It reaches natural length with $v=\sqrt6$ m/s, upwards. With the string slack it rises another $v^2/(2g)=0.3$ m, so its highest position is $0.7$ m below the anchor. It then falls freely until taut again. The anchor is not crossed.

## Worked example 2 — particle initially above its anchor

An elastic string of natural length $1$ m and stiffness $20$ is fixed at $O$ and attached to a $1$ kg particle. The particle is released from rest $1.4$ m above $O$ and moves vertically on an unobstructed line. Find its speed as it passes $O$ and its first turning position below $O$.

**Solution.** Initial EPE $10(0.4)^2=1.6$ J. At $O$ the gravitational energy decrease is $14$ J, and EPE is zero, so $v=\sqrt{31.2}$ m/s. Below $O$, at a distance $1+x$ from it, the total descent is $2.4+x$. For the first turning point,

$$1.6+10(2.4+x)=10x^2,$$
$$x^2-x-2.56=0.$$

The positive root is $(5+\sqrt{281})/10\approx2.18$ m (the negative root lies outside this branch). Thus the distance below $O$ is $3.18$ m. The string becomes taut at distance 1 m below $O$; it does not act in the intervening slack region.

## Worked example 3 — two strings change active state

Two fixed points $A,B$ on a smooth line are 3 m apart. A $1$ kg particle between them is joined to $A$ by an elastic string with natural length 1 m and stiffness 20, and to $B$ by another with natural length 1 m and stiffness 10. It is released at $AP=2.4$ m. Find its speed at the first point where both strings become taut.

**Solution.** Initially the right string has length $0.6$ m and is slack. The left extension is $1.4$ m. As the particle moves left, the right string first reaches natural length at $AP=2$ m. Left extension is 1 m. Thus $KE=10(1.4^2-1^2)=9.6$ J, so $v=\sqrt{19.2}$ m/s. Both-string equations apply only after this event (until another boundary is reached).

**Your Turn.** A vertical string of natural length $2$ m and stiffness $30$ supports a $1$ kg mass released at rest from extension $0.4$ m. Does it reach natural length? *Answer:* no. Initial EPE $2.4$ J is less than the $4$ J GPE needed; the other turning extension is $2/3-0.4=4/15$ m.

**Common mistake.** Never model a slack string as a compressed spring. Mark the boundary on a sketch before choosing equations.
