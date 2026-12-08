---
title: "Hooke’s Law"
subtitle: "Cambridge 9231 Further Mechanics | Paper 3 | Section 3.4"
lang: en-GB
---

# 1. Elastic strings, springs and Hooke’s law

**Learning objectives.** Distinguish natural length, actual length, deformation, modulus and stiffness; determine when an elastic element exerts a force; interpret a force–extension graph.

## Key idea: the geometry comes first

A light elastic element has negligible mass. In the ideal Hooke model its force is proportional to its deformation while it is active. Use $g=10\,\mathrm{m\,s^{-2}}$ unless stated otherwise. Assume smooth connections and motion within the linear elastic range. The particle model ignores size and rotation.

Let $l$ be natural length, $L$ actual length, $x=L-l$ signed deformation, and $\lambda$ modulus of elasticity (N). Stiffness $k=\lambda/l$ is measured in $\mathrm{N\,m^{-1}}$. For a stretched elastic string, $T=\lambda x/l=kx$. For a spring this also gives the magnitude of thrust with $|x|$ in compression. For a string with $L\le l$, the tension is zero: it cannot push.

![Tension and compression compared with a slack string.](assets/01-models.png){width=84%}

For a one-dimensional spring attached at one end, measured along an axis away from that end, the elastic force component is $-kx$ while the spring stays on that side. An elastic string has tension magnitude $k\max(0,x)$, directed towards its attachment. An attached spring can pull or push; a particle merely resting against a spring cannot be pulled by it after contact is lost. At natural length both models exert zero force.

The MF19 formulae are $T=\lambda x/l$ and $E=\lambda x^2/(2l)$ for an active element. The latter is zero for a slack string. A compressed spring stores positive energy. Modulus is not Young’s modulus (stress divided by strain) and is not stiffness. Do not confuse a percentage increase in length with the final length.

## Worked example 1 — force and energy

An elastic string of natural length $1.2$ m and modulus $48$ N is stretched to $1.5$ m. Find the tension and the stiffness.

**Solution.** $x=1.5-1.2=0.3$ m. $k=48/1.2=40\,\mathrm{N\,m^{-1}}$ and $T=40(0.3)=12$ N. If the string were shortened to $1.1$ m, its tension would be zero; an attached spring with the same parameters would exert a thrust of $4$ N.

## Worked example 2 — infer the natural length

A string has tension $12$ N at length $0.9$ m and tension $24$ N at length $1.1$ m. Both states are stretched. Find $l$ and $\lambda$.

**Solution.** The gradient of the tension–length graph is $k=(24-12)/(1.1-0.9)=60$. Since $12=60(0.9-l)$, $l=0.7$ m and $\lambda=kl=42$ N.

**Stop & Think.** A uniform elastic string is cut into two equal natural lengths. What happens to the modulus and stiffness of each half? *Answer:* modulus unchanged, stiffness doubled. This assumes the same material and cross-section.

**Your Turn.** A string of natural length $0.8$ m has modulus $32$ N. Find the force and EPE at lengths $1.1$ m and $0.6$ m. Repeat for an attached spring. *Answer:* at $1.1$ m, tension $12$ N and $1.8$ J for both; at $0.6$ m, string $0$ N and $0$ J, spring thrust $8$ N and $0.8$ J.

**Common mistake / Exam tip.** Draw the element at natural and actual length. Label the difference, not just the distance between endpoints. Use $T=0$ rather than negative tension for slackness.

# 2. Equilibrium and changes of load

**Learning objectives.** Resolve forces, recover unknown elastic parameters and decide whether the configuration is possible. Distinguish gradual loading from release of a particle.

For equilibrium the resultant force is zero. A single vertical stretched string supporting a stationary mass $m$ has $T=mg$, so $e=mgl/\lambda=mg/k$. A vertical spring supporting a mass in compression has thrust $mg$ and compression $e$, provided the compressed length is positive and the model is appropriate. In motion, $T=mg$ is generally false.

![Vertical load and inclined elastic support; arrows denote actual forces.](assets/02-equilibrium.png){width=85%}

When a load changes and is allowed to settle, calculate the new static position. When a load changes suddenly, the initial length is unchanged (unless there is a displacement imposed); use the new net force and new system energy. If an added mass is dropped onto another mass, the impact is a separate momentum problem (§3.6), not a smooth load change.

## Worked example 1 — additional load

A vertical elastic string with $l=1.2$ m and $\lambda=60$ N supports a $1.5$ kg mass in equilibrium. An additional $0.5$ kg mass is attached and the new system is allowed to settle. Find the original and final lengths and the increase in EPE.

**Solution.** $k=50$; $e_1=15/50=0.3$ m, $e_2=20/50=0.4$ m. The lengths are $1.5$ and $1.6$ m. $\Delta E=25(0.4^2-0.3^2)=1.75$ J. Do not equate this with the change in gravitational energy unless all work, including work during the loading process, is included.

## Worked example 2 — inclined string and a horizontal force

A $2$ kg particle hangs from an elastic string and is maintained at rest by a horizontal force of $15$ N. The string has natural length $0.9$ m and actual length $1.5$ m. Find the tension, angle from the downward vertical and modulus.

**Solution.** $T\cos\theta=20$, $T\sin\theta=15$. Thus $T=25$ N and $\tan\theta=3/4$, giving $\theta=36.9^\circ$. The extension is $0.6$ m; $\lambda=25(0.9)/0.6=37.5$ N.

## Worked example 3 — compression and stretch are not interchangeable

A spring parallel to a smooth plane inclined at $30^\circ$ supports a $2$ kg particle. Its modulus is $30$ N and its actual length is $1.2$ m. Find its natural length if anchored upslope and then if anchored downslope.

**Solution.** The required upslope elastic force is $mg\sin30^\circ=10$ N. An upslope attachment pulls: $10=30(1.2-l)/l$, so $l=0.9$ m. A downslope attachment pushes: $10=30(l-1.2)/l$, so $l=1.8$ m. The two solutions belong to different force configurations.

**Stop & Think.** Can a stationary particle supported by a spring have nonzero EPE? *Yes: equilibrium does not imply natural length.*

**Your Turn.** A vertical spring has $l=0.6$ m, $\lambda=48$ N and supports $2$ kg on its top. Find its compressed length and EPE. *Answer:* compression $0.25$ m, length $0.35$ m, $E=2.5$ J.

**Exam tip.** Use a labelled force diagram; on a rough plane equilibrium alone does not fix friction to its limiting value.

# 3. Multiple elastic elements and geometry

**Learning objectives.** Resolve multiple tensions or thrusts using geometry; account for each segment's natural length; handle opposing strings, unequal strings and midpoint attachments.

The general procedure is: choose the particle coordinate, calculate each actual length, determine active elements, use Hooke’s law, resolve forces and validate every assumed taut or compressed state. In a uniform string cut into segments, the modulus remains the same, but the stiffness of each segment is determined by its own natural length. Equal tensions apply to a light continuous string passing freely over a smooth guide, not in general to two distinct strings or portions with a particle tied to a fixed material point.

For two light springs in series with a massless junction, common force gives $1/k_{\rm eff}=1/k_1+1/k_2$. For parallel elements sharing the same displacement and active throughout, $k_{\rm eff}=k_1+k_2$. Do not apply these shortcuts when one string is slack, a junction has a mass, or the geometry is angled.

![Two opposed strings and a midpoint attachment.](assets/03-systems.png){width=90%}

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

# 4. Elastic potential energy and work

**Learning objectives.** Calculate EPE in a string or spring, work done between deformed states and total energy for systems with multiple elastic elements.

The stored elastic energy is $E=\tfrac12kx^2=\lambda x^2/(2l)$ for a spring or a taut string. For a slack string use zero. The energy graph is quadratic, not linear. From the area beneath the tension–extension graph, the work done by a quasistatic stretching agent between extensions $x_1$ and $x_2$ equals $\tfrac12 k(x_2^2-x_1^2)$. Work done by the elastic force has the opposite sign.

![Force–extension graph: shaded trapezium represents change of EPE.](assets/04-energy.png){width=83%}

Optional insight (not required for the MF19 formula): $E=\int_0^x ks\,ds=\tfrac12kx^2$. A compressed spring stores the same EPE as an equally extended spring. The formula must not be extended into the slack region for a string.

For a fixed system of particles and elastic elements, with gravity and elastic forces included through potentials, use

$$KE_i+GPE_i+EPE_i+W_{\rm external}=KE_f+GPE_f+EPE_f+W_{\rm resistance}.$$

Here $W_{\rm resistance}$ is the positive energy dissipated by friction or other resistance. Do not also count gravity or the elastic force as external work if their potential changes are already included. For multiple moving particles include each kinetic energy; for multiple elements include each EPE. Use one GPE datum and distinguish distance travelled from vertical displacement.

## Worked example 1 — work between two states

A string of natural length $1.5$ m and modulus $90$ N is slowly stretched from length $1.8$ m to $2.3$ m. Find the work done against the elastic force.

**Solution.** $k=60$, $x_1=0.3$, $x_2=0.8$. The work is $30(0.8^2-0.3^2)=16.5$ J, not $30(0.5)^2$.

## Worked example 2 — two hanging masses

The upper string has natural length $1$ m and modulus $60$ N and supports masses $1$ kg and $2$ kg in a vertical chain. The lower string has natural length $0.8$ m and modulus $40$ N and supports only the $2$ kg mass. Find the stored elastic energy and the distance from the upper support to the lower mass.

**Solution.** Upper tension $30$ N, lower tension $20$ N. Extensions $0.5$ m and $0.4$ m. Total EPE $\tfrac12(60)(0.5)^2+\tfrac12(50)(0.4)^2=11.5$ J. Total length $1+0.5+0.8+0.4=2.7$ m.

## Worked example 3 — energy of a midpoint system

Use Example 2 from Lesson 3. The particle is released from rest at $M$. Find its speed when it reaches the equilibrium depth $4a$.

**Solution.** At $M$ each half has extension $a$; at depth $4a$, each has extension $3a$. Total increase in EPE is $2\{\lambda[(3a)^2-a^2]/(4a)\}=4\lambda a=5mga/3$. Gravity supplies $4mga$; $\tfrac12mv^2=4mga-5mga/3=7mga/3$. Thus $v=\sqrt{14ga/3}$. The upward elastic resultant increases with depth, so this is the maximum speed in the first descent.

**Stop & Think.** If a string doubles its extension, its tension doubles but its EPE quadruples.

**Your Turn.** A spring has stiffness $50\,\mathrm{N\,m^{-1}}$. It is slowly changed from compression $0.4$ m to extension $0.2$ m. Find the net work done against its elastic force. *Answer:* $25(0.2^2-0.4^2)=-3$ J. It releases more energy than it gains.

**Exam tip.** Show separate initial and final energy expressions. A change in EPE is not generally the EPE of the change in extension.

# 5. Motion, maximum speed and turning points

**Learning objectives.** Find instantaneous acceleration and speed; derive an expression for $v^2$; locate reachable speed extrema and first turning points.

Choose a coordinate and sign convention. On a taut vertical string with positive displacement downwards, $ma=mg-kx$. For a moving particle $a=0$ is a candidate for a local speed extremum, but not a complete proof of a maximum. Check the sign change of acceleration along the path and compare reachable endpoints or transition points. At a turning point $v=0$, usually with nonzero acceleration. At natural length $T=0$, not necessarily $v=0$ or $a=0$. Constant-acceleration formulae cannot be applied over a taut elastic phase unless the force is constant.

![Speed squared and force along the first descent; labelled events differ.](assets/05-events.png){width=87%}

## Worked example 1 — derive, maximise and solve

A particle of mass $1$ kg is attached to a vertical elastic string of natural length $1.5$ m and modulus $30$ N. It is released from rest at the fixed end and falls freely. Find its speed when the string first becomes taut, derive $v^2$ for extension $x\geq0$, and find the maximum speed and maximum extension.

**Solution.** First taut at $L=l$: $v_0^2=2gl=30$. When stretched, the total descent is $1.5+x$. Energy gives

$$10(1.5+x)=\tfrac12 v^2+10x^2,$$
$$v^2=30+20x-20x^2=35-20(x-0.5)^2.$$

The reachable internal maximum occurs at $x=0.5$ m, where $T=mg$ and $v_{\max}=\sqrt{35}\,\mathrm{m\,s^{-1}}$. At the first turning point $v=0$, giving $x=(1+\sqrt7)/2$ m. Reject the negative root because it does not belong to the taut phase. The total distance from release is $1.5+x$.

## Worked example 2 — displacement from equilibrium

A $2$ kg mass is attached to a vertical spring of stiffness $40\,\mathrm{N\,m^{-1}}$ and natural length $2$ m. It is pulled $0.3$ m below its equilibrium position and released. Find the first upper turning position and the maximum speed.

**Solution.** Equilibrium extension $e=20/40=0.5$ m. Write $q=x-e$. Completing the square in $EPE-GPE$ gives $\tfrac12kq^2$ plus a constant. At release $q=0.3$; the other turning point is $q=-0.3$, so the extension is $0.2$ m, and distance below the support is $2.2$ m. At $q=0$, $\tfrac12mv^2=\tfrac12 k(0.3)^2$, hence $v=\sqrt{1.8}$ m/s. Both turning points are physically valid and the spring remains stretched.

## Worked example 3 — recover stiffness from a turning point

A $1.5$ kg particle is released at rest at the lower end of an unstretched vertical string of natural length $0.9$ m. Its first maximum extension is $0.75$ m. Find $k$, modulus and maximum speed.

**Solution.** $mg(0.75)=\tfrac12k(0.75)^2$, so $k=40$ and $\lambda=36$ N. The equilibrium extension is $15/40=0.375$ m; here $v^2=(k/m)(0.375)^2=3.75$, so $v=\sqrt{15}/2$ m/s. At maximum extension the resultant is upward, confirming a turning point.

**Stop & Think.** Is a mass at the equilibrium position necessarily at rest? *No, it may be passing through at its maximum speed.*

**Your Turn.** A $2$ kg mass released from rest with a vertical string just at natural length reaches extension $0.8$ m before first stopping. Find stiffness and maximum speed. *Answer:* $50\,\mathrm{N\,m^{-1}}$, $2$ m/s.

**Exam tip.** In a Show that question, start from the governing energy equation and show intermediate algebra. Use the requested datum and justify discarded roots.

# 6. Elastic motion with friction

**Learning objectives.** Distinguish static and kinetic models; use forces and energy on rough horizontal and inclined surfaces; identify whether a particle starts, stops or becomes slack.

At rest, the actual friction needed to hold a particle can have magnitude from zero to $\mu R$. In this course's sliding model friction has magnitude $\mu R$ and opposes the direction of motion. At a stop, check static feasibility again. A coefficient of friction is nonnegative, not necessarily less than 1.

![Up-slope motion: friction and weight component oppose the direction of motion.](assets/06-friction.png){width=84%}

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

# 7. Slack strings and multistage motion

**Learning objectives.** Determine active constraints, transfer speed continuously across boundaries, and solve for the first physically reachable event.

For a string joining a fixed point to a particle, let $L$ be the actual distance along the string's path. The active extension is $x_+=\max(0,L-l)$; the force magnitude is $kx_+$ and EPE is $kx_+^2/2$. If a particle passes through the anchor in an ideal unobstructed straight-line model, use $L=|y|$ and reverse the direction of tension when the string becomes taut on the other side. Use a signed coordinate for motion, not for the string length.

![From free fall to stretching, or back to a slack phase.](assets/07-stages.png){width=90%}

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

# 8. Elastic circular motion

**Learning objectives.** Combine Hooke’s law, geometry, vertical equilibrium and radial acceleration. Solve inverse and limiting problems on smooth and rough discs. This lesson is core §3.4 with §3.3 prerequisite.

![Conical pendulum and rotating disc: orbit radius and actual string length are different.](assets/08-circular.png){width=90%}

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

# 9. Advanced mechanics and exam modelling

**Learning objectives.** Choose methods without prompts, derive symbolic expressions, solve inverse problems and link different physical stages. Use §3.6 only for clearly labelled impacts and §3.5 only in its separate later lesson. SHM and solution of differential equations are not mastery requirements for §3.4.

![Decision map: active forces, energy, event and next model.](assets/09-roadmap.png){width=85%}

## Worked exam-style A — inverse parameters and proof [8 marks]

A $2$ kg mass is released from rest with a vertical elastic string just at natural length. Its first maximum extension is $0.8$ m. The natural length is $1.2$ m. Show that the modulus is $60$ N; find the maximum speed and the acceleration at maximum extension. Justify each condition.

**Solution and author-created mark guidance.**

- At the first turning point $v=0$; energy gives $20(0.8)=\lambda(0.8)^2/(2\times1.2)$ (M1 energy, B1 turning condition, A1 $\lambda=60$ N).
- $k=50$, and during descent $v^2=20x-25x^2$ (M1). Completing the square gives $v^2=4-25(x-0.4)^2$ (M1). At $x=0.4$, which lies on the first descent, $v_{\max}=2$ m/s (A1).
- At $x=0.8$, $2a=20-50(0.8)=-20$ (M1), hence acceleration $10\,\mathrm{m\,s^{-2}}$ upwards (A1).

## Worked exam-style B — first motion on a rough plane [7 marks]

A $2$ kg particle on a rough plane inclined at $30^\circ$ is attached to a string upslope with natural length $1.5$ m and modulus $60$ N. The particle is initially at distance $2.5$ m from the anchor. It is released from rest. The coefficient is $1/(2\sqrt3)$. Find its initial acceleration, maximum speed and first stopping distance from the anchor.

**Solution.** $k=40$, $x_0=1$. The downhill components opposing uphill motion are $10$ N and $5$ N. Initial tension $40$ N is enough to initiate uphill motion. Initial acceleration $=(40-15)/2=12.5$ m/s² uphill (M1, A1). At the interior maximum of speed $T=15$, so $x=3/8$ m (M1). From energy at extension $x$, $v^2=20(1-x^2)-15(1-x)=5+15x-20x^2$ (M1). At $x=3/8$, $v^2=125/16$, giving $5\sqrt5/4$ m/s (A1). At natural length $v^2=5>0$; in the slack phase $KE=5$ J, with opposing force 15 N, so extra distance $1/3$ m (M1), final distance from anchor $1.5-1/3=7/6$ m (A1). The particle stops but cannot remain at rest, since 10 N downhill exceeds the 5 N static friction limit.

## Worked exam-style C — collision then spring compression [cross-topic §3.6; 7 marks]

A $1$ kg particle moving at $6$ m/s collides with a stationary $2$ kg particle on a smooth horizontal line. They stick together and subsequently contact an initially uncompressed spring of stiffness $120\,\mathrm{N\,m^{-1}}$. Find the shared speed, maximum compression and acceleration just before the first reversal.

**Solution.** Conserve momentum during the impact: $(1)(6)=(1+2)V$ (M1), hence $V=2$ m/s (A1). Kinetic energy is not conserved in a perfectly inelastic collision. After impact (and before compression) speed remains 2 m/s. During compression, $\tfrac12(3)(2)^2=\tfrac12(120)c^2$ (M1), so $c=\sqrt{1/10}$ m (A1). The force at reversal is $120c$ (M1), and acceleration magnitude $40c=4\sqrt{10}$ m/s² away from the spring (A1). State that compression stops at zero speed, not zero force (B1). Mark as cross-topic practice after Momentum.

## Exam checklist

1. Draw and label geometry, the natural lengths and all forces.
2. Choose signs, and determine which elastic elements are active.
3. Use force balance only for zero acceleration; use Newton’s law for instantaneous acceleration.
4. Use the full energy equation for speed or turning points. Do not use constant-acceleration equations through variable-force phases.
5. Check the first attainable event, the force sign, dimensions and any domain constraints.
6. Give exact answers or 3 significant figures; angles in degrees to 1 decimal place unless the question specifies otherwise. Show working for method marks.

**Stop & Think.** Why does the speed usually remain continuous at natural length but change suddenly in a collision? The elastic force remains finite and goes to zero at the natural length, whereas an impact is modelled as an impulse.

**Your Turn.** A mass $m$ is released from rest with an elastic string initially taut at its natural length $l$ and modulus $4mg$. Derive the maximum extension and speed. *Answer:* $x_{\max}=l/2$, $x_{\rm eq}=l/4$, $v_{\max}=\sqrt{gl}/2$.

**Sources and scope.** Original notes and authored practice, based on the supplied Chapter 16 (pp. 380–396) and official Cambridge 9231 syllabus 2026–2027, §3.4 p. 25 and MF19 p. 37. The formula proof is optional. The numerical examples and assessment guidance in this package are not official Cambridge questions or mark schemes.
