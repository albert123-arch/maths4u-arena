# 1. Moments and equilibrium conditions

**Core · 9231 §3.2 · 35–45 min**

**Learning objectives.** Identify forces on a rigid body, calculate signed moments, choose an efficient pivot and test both conditions of equilibrium.

## Key idea — turning as well as translating

A particle has no size in the model. A rigid body has size but does not deform. The weight $W=mg$ of a body in a uniform gravitational field acts vertically downwards through its centre of mass $G$. A uniform body has a centre of mass on each line or plane of symmetry.

A force has a turning effect about a point $O$. Its moment has magnitude $Fd$, where $d$ is the **perpendicular** distance from $O$ to the line of action. The unit is $\mathrm{N\,m}$. A force whose line of action passes through $O$ has zero moment about $O$, even when the force is large.

![Moment arms and a balanced force system.](assets/01-moments.png){ width=82% }

Choose anticlockwise as positive. A force $\mathbf F=(F_x,F_y)$ at displacement $(x,y)$ from $O$ has signed moment

$$M_O=xF_y-yF_x.$$

This is just the sum of the two perpendicular turning effects; vector products are not required. Alternatively use $Fd$ with the correct sign. If a force acts at angle $\phi$ to the line from $O$ to its application point, the magnitude is $rF|\sin\phi|$.

## The equilibrium test

For a single rigid body acted on by coplanar forces, all three conditions are necessary and sufficient for static balance:

$$\sum F_x=0,\qquad \sum F_y=0,\qquad \sum M_O=0.$$

Use any convenient point $O$. Taking moments about a point through which unknown forces act eliminates those forces from that equation. The force equations are still needed. The static model also requires physical contact and friction constraints to hold; the algebra alone does not guarantee a feasible contact.

| Contact or model | Force to draw |
|:--|:--|
| Smooth surface | Normal reaction, perpendicular to surface |
| Rough surface | Normal reaction and tangential friction |
| Smooth hinge | Two unknown reaction components, no resisting couple |
| Light taut string | Tension towards the other end of the string |
| Uniform rod | Weight at midpoint (unless described as light) |

**Free-body diagram routine.** Isolate the body. Draw each external force once, at its correct point or line of action. Mark axes, angles, lengths and $G$. Do not draw internal joint forces within a single rigid assembly. If a friction direction is uncertain, assume one direction and interpret the sign after solving.

## Worked example 1 — resolve a moment

A force has components 6 N to the right and 8 N upwards at the point $(3,2)$ m. Find its moment about the origin.

**Solution.** The upward component produces $3(8)=24$ N m anticlockwise; the horizontal component produces $2(6)=12$ N m clockwise. The resultant moment is $24-12=12$ N m anticlockwise. Notice that the distance $\sqrt{13}$ m is not the perpendicular moment arm.

## Worked example 2 — equal forces, different lines of action

Two vertical forces of 15 N act on a horizontal light rod. The left force acts upwards and the right force acts downwards, 0.8 m away. Is this sufficient for equilibrium?

The resultant force is zero. Taking moments about the left end gives $M=-15(0.8)=-12$ N m. So the body is not in equilibrium; a clockwise turning effect remains. The result is the same about any point because the resultant force is zero.

**Stop & Think.** Can a force applied far from a pivot have zero moment? **Reveal:** yes, if its line of action passes through the pivot.

**Your Turn 1.** A force $(4,-7)$ N acts at $(2,3)$ m. Find its signed moment. **Hint:** treat the two components separately. **Answer:** $-26$ N m (clockwise).

**Your Turn 2.** A light rod has upward forces of 12 N at $x=0$ and 18 N at $x=5$ m. Where must one downward force act for equilibrium? **Answer:** 30 N at $x=3$ m; use both force and moment balance.

**Common mistake.** Do not use a distance along the rod when the force is oblique without resolving the force or finding the perpendicular distance.

**Exam tip.** Label the pivot and sign convention before the moment equation. A correct signed equation is clearer than several unlabelled products.
