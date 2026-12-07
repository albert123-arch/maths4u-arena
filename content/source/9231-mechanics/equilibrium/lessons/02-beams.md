# 2. Beams, hinges and support reactions

**Core · 9231 §3.2 · 40–50 min**

**Learning objectives.** Find reactions and tensions, use geometry to take moments about a hinge, and determine the direction of an unknown reaction and the allowable position of a load.

## Key idea — choose the pivot to remove unknown reactions

A smooth hinge prevents translation at its point but allows rotation. Its reaction is not known to lie along the rod. Represent it by components $H_x,H_y$. A string supplies a pull only: $T\geq0$. A simple support can push but cannot pull: $R\geq0$.

For a horizontal uniform beam of length $L$, weight $W$ and a downward load $P$ at distance $s$ from the left support, supported at both ends,

$$R_B L=W\frac L2+Ps,\qquad R_A+R_B=W+P.$$

If an overhanging beam has a negative computed reaction at a unilateral support, it cannot stay in that contact configuration. At loss of contact the reaction is zero.

![Hinged beam with a tension, two weight forces and hinge components.](assets/02-beams.png){ width=77% }

## Worked example 1 — hinge and inclined string

A uniform horizontal rod of length 4 m and weight 60 N is hinged at $A$. A load of 40 N is attached at its free end $B$. A light string pulls $B$ up and left at $30^\circ$ to the horizontal.

Taking moments anticlockwise about $A$,

$$4T\sin30^\circ=60(2)+40(4),\quad T=140\text{ N}.$$

Resolving horizontally and vertically,

$$H_x=T\cos30^\circ=70\sqrt3,\qquad H_y=100-T\sin30^\circ=30.$$

The hinge reaction has magnitude $\sqrt{H_x^2+H_y^2}=20\sqrt{39}$ N (125 N to 3 s.f.). Its direction is $\tan^{-1}(30/(70\sqrt3))=13.9^\circ$ above the rightward horizontal. Always interpret the signs before quoting the direction.

## Worked example 2 — inclined rod and a horizontal string

A rod of length 5 m and weight 80 N extends from a hinge at $A=(0,0)$ to $B=(4,3)$ m. A horizontal string pulls left at $B$. Find its tension and the reaction components.

$G=(2,1.5)$, so the moment of the weight about $A$ is $-160$ N m. The tension has moment $3T$. Hence $T=160/3$ N. Resolving gives $H_x=160/3$ N, $H_y=80$ N. The vertical distance 3 m, not the rod length 5 m, is the moment arm for the string.

## Worked example 3 — limiting support contact

A uniform beam of length 6 m and weight 90 N is supported at $x=0$ and $x=4$ m. A movable 120 N load is placed at $x=s$ on the beam. Find the greatest possible $s$ for equilibrium.

$$4R_B=90(3)+120s,\qquad R_A=210-R_B.$$

Require $R_A\geq0$: $270+120s\leq840$, hence $s\leq19/4$. Also $0\leq s\leq6$ and $R_B>0$. The greatest distance is $4.75$ m. At this position $R_A=0$ and the right support is the tipping pivot.

**Stop & Think.** If a string's line of action passes through the hinge, can its tension balance a nonzero weight moment? **Reveal:** not by itself, since its moment is zero.

**Your Turn 1.** A 3 m horizontal rod of weight 48 N is hinged at its left end. A string at its right end pulls up and left at $60^\circ$. Find tension and hinge components. **Answer:** $T=16\sqrt3$ N, $H_x=8\sqrt3$ N, $H_y=24$ N.

**Your Turn 2.** A 5 m uniform beam of weight 60 N has supports at $x=0,3$ m. A load of 40 N is at $x=4$ m. Find both reactions. **Answer:** $R_B=310/3$ N, $R_A=-10/3$ N; a unilateral support cannot supply this negative reaction, so equilibrium is impossible in the assumed configuration.

**Common mistake.** Reactions are forces, not moments; a hinge reaction is not generally parallel to the rod. A negative component is allowed, but a negative tension or normal reaction is not.

**Exam tip.** If asked for a magnitude and direction, give both, not just two components or an unsigned inverse tangent.
