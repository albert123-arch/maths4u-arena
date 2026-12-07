# 5. Velocity and direction of motion

**Core · High-priority exam skill · 9231 §3.1 · Suggested study time: 50–60 min**

**Learning objectives.** Find signed direction at a position, connect slope to velocity components, solve perpendicular/parallel conditions, and reconstruct a trajectory from position and tangent.

## Key idea: the instantaneous direction is tangent to the path

Since $dx/dt=u_x$ and $dy/dt=u_y-gt$, for $u_x>0$

$$\frac{dy}{dx}=\frac{v_y}{v_x}=\tan\beta.$$

For $y=Ax-Cx^2$, the tangent gradient at $x=d$ is $A-2Cd$. The gradient is not the gradient of the line from launch to the point, which is $y/x$.

![The tangent direction differs from the line from launch to the particle.](assets/05-tangent.png){ width=85% }

Use $v=\sqrt{u_x^2+v_y^2}$ and a signed direction angle. If the question asks for an acute angle below horizontal, report the positive magnitude and the words "below the horizontal". For an inclined line of gradient $m\ne0$, a velocity parallel to the line has gradient $m$; a perpendicular velocity has gradient $-1/m$. More generally, perpendicular component pairs obey $v_{x1}v_{x2}+v_{y1}v_{y2}=0$. This component relationship avoids dividing by zero; formal vector methods are not required.

## Worked example 1 — direction at a point

A projectile has trajectory $y=x-x^2/30$. Find its speed and direction at $x=20$ m.

**Method.** $u_x=\sqrt{150}=5\sqrt6$. The gradient is $1-2(20)/30=-1/3$, so $v_y=-5\sqrt6/3$. The speed is $\sqrt{150(1+1/9)}=5\sqrt{60}/3=12.9\,\mathrm{m\,s^{-1}}$; the direction is $18.4^\circ$ below horizontal. The point lies inside the flight since $0<20<30$.

## Worked example 2 — position and direction determine launch

A projectile from the origin passes through $(12,3)$ with gradient $-1/2$. Find $u$ and $\theta$.

**Method.** For $y=Ax-Cx^2$,

$$12A-144C=3,\qquad A-24C=-\tfrac12.$$

Divide the first equation by 12 and subtract the second: $12C=3/4$, so $C=1/16$ and $A=1$. Thus $u_x=\sqrt{80}=4\sqrt5$ and $u_y=4\sqrt5$. Therefore $u=4\sqrt{10}\,\mathrm{m\,s^{-1}}$ and $\theta=45^\circ$. The projectile is descending and above its launch level.

## Worked example 3 — perpendicular to an inclined line

An upward projectile has $u_x=10$, $u_y=20$. It hits a line with gradient $1$ that passes through the point of impact. Find the time when its velocity is perpendicular to this line and the coordinates at that time.

**Method.** Perpendicular gradient $=-1$, so $(20-10t)/10=-1$; hence $t=3$ s. The position is $(30,15)$. The corresponding line is $y=x-15$. On its upward extension from the floor at $x=15$, the first intersection is at $x=30$, since solving $2x-x^2/20=x-15$ also gives the nonphysical root $x=-10$. The particle is in flight at the event.

**Stop & Think.** At a fixed height on ascent and descent, are speeds equal? **Reveal:** Yes in the model; $v_x$ is the same and $v_y$ changes sign but has equal magnitude. Directions differ.

**Your Turn 1.** Components $(12,16)$; when is the velocity directed $45^\circ$ below horizontal? **Answer:** $2.8$ s (before the same-level landing at 3.2 s).

**Your Turn 2.** A trajectory is $y=0.8x-0.02x^2$. Find the direction at $x=30$ m. **Answer:** $21.8^\circ$ below horizontal.

**Exam tip.** A perpendicular-impact problem needs both the position equation (intersection) and the direction condition (normal to the surface).
