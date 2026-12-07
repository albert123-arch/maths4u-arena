# 5. Centres of mass of composite solids

**Core · 9231 §3.2 · 45–55 min**

**Learning objectives.** Distinguish solid and shell formulae, use volumes and density ratios, find axial centroids of joined bodies, cavities and frustums.

## Key idea — one axis, one reference point

For a uniform solid of volume $V$, mass is $\rho V$. For a thin uniform shell, mass is surface area times surface density (not enclosed volume). If a composite solid has a common axis of symmetry, only the coordinate along that axis is needed. Always choose one origin and signed direction before locating any component centre.

| Body | Size / mass proxy at common density | Centre of mass |
|:--|:--|:--|
| Solid cylinder | $\pi r^2h$ | midpoint of axis |
| Solid sphere | $4\pi r^3/3$ | sphere centre |
| Solid hemisphere | $2\pi r^3/3$ | $3r/8$ from flat face |
| Curved hemispherical shell (no disk) | $2\pi r^2$ | $r/2$ from sphere centre |
| Solid cone | $\pi r^2h/3$ | $3h/4$ from vertex, $h/4$ from base |
| Solid pyramid | $A_{\rm base}h/3$ | $3h/4$ from vertex towards base centroid |

The standard hemisphere, shell, cone and pyramid centroid results are supplied in MF19; proofs are not required. For a solid pyramid, the centroid lies on the segment joining the apex and base centroid; a perpendicular height of $h/4$ above the base follows. The table assumes the usual uniform bodies. Different density types cannot be cancelled against one another; use actual component masses when mixing a shell and a solid.

![Axial reference points and a frustum as a difference of similar cones.](assets/05-solids.png){ width=86% }

## Worked example 1 — cylinder and hemisphere

A solid cylinder of radius $r$ and length $4r$ has a solid hemisphere of radius $r$ attached at one end. Both have the same volume density. Measure $z$ from the other plane face towards the hemisphere. The relative volumes after cancelling $\pi r^3$ are $4$ and $2/3$; the centroid coordinates are $2r$ and $(4+3/8)r$. Thus

$$\bar z=\frac{4(2)+\tfrac23(4+\tfrac38)}{4+\tfrac23}r=\frac{131}{56}r.$$

The centre is inside the cylinder, above its own midpoint. If densities differ, multiply each relative volume by its own density factor before taking the mean.

## Worked example 2 — frustum by subtraction

A uniform cone of height $6a$, base radius $3a$, has a similar cone of height $2a$ removed at its apex. By similarity the removed radius is $a$. Use the original vertex as $z=0$.

| Part | Signed volume / $\pi a^3$ | $z/a$ | First moment / $\pi a^4$ |
|:--|--:|--:|--:|
| Full cone | 18 | $9/2$ | 81 |
| Removed cone | $-2/3$ | $3/2$ | -1 |
| Remaining | $52/3$ | | 80 |

The centroid is $60a/13$ from the original apex. From the smaller plane face at $z=2a$ the distance is $34a/13$; from the large base it is $18a/13$. The question's reference face matters.

## Worked example 3 — conical cavity in a cylinder

A uniform cylinder of radius $2a$ and height $5a$ has a coaxial conical cavity with radius $a$ and depth $3a$ opening at its upper face. Take $z=0$ at the lower face. The cavity's centroid is $5a-3a/4=17a/4$. The signed volumes are $20\pi a^3$ and $-\pi a^3$. Therefore

$$\bar z=\frac{20(5/2)-17/4}{19}a=\frac{183}{76}a.$$

It moves downwards relative to the solid cylinder midpoint, as expected.

**Stop & Think.** A solid hemisphere and a curved hemispherical shell have equal radius. Which has the centre farther from the plane face? **Reveal:** the shell, at $r/2$ rather than $3r/8$.

**Your Turn 1.** A uniform cone of height $4r$ and base radius $r$ is joined at its base to a solid hemisphere of radius $r$. Take positive $z$ from the joint into the cone. Find $\bar z$. **Answer:** $13r/24$ into the cone.

**Your Turn 2.** A uniform right square pyramid has height $8a$ and base side $3a$. Find its volume and centre height above the base. **Answer:** $24a^3$; $2a$.

**Common mistake.** Do not measure the centroid of a cone from the wrong face. When removing a hole, use the density of the original material removed, not that of a separate joined component.

**Exam tip.** Sketch the axial section, label each centroid coordinate and retain exact factors of $\pi$ and symbolic dimensions until the end.
