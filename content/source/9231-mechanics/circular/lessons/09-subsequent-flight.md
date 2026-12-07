# 9. Circular motion and subsequent flight

**Core application + §3.1 · 45–55 min**

**Learning objectives.** Calculate release angle, position and tangent velocity, then use the correct new initial conditions for free flight.

## Key idea — change the model, not the velocity

![A particle leaves a circular constraint tangentially, then follows a parabola.](../assets/09-release.png){ width=62% }

Once the string slackens or the particle leaves a smooth surface, gravity alone governs the next stage (until another constraint is reached). At release there is no impulse, so the velocity is continuous. For motion up the right-hand side of an inner circle, at angle $\theta$ from downward vertical, take right and up positive:

$$x_0=r\sin\theta,\quad y_0=-r\cos\theta,$$
$$v_x=v\cos\theta,\quad v_y=v\sin\theta.$$

With time $t$ measured from release,

$$x=x_0+v_xt,\qquad y=y_0+v_yt-\tfrac12gt^2.$$

For an exterior sphere descending to the right at angle $\phi$ from upward vertical, use $x_0=r\sin\phi$, $y_0=r\cos\phi$, $v_x=v\cos\phi$, $v_y=-v\sin\phi$.

## Worked example 9A — height after slackening

A particle on a string of length $a$ starts at the bottom with $u^2=4ga$. Find the greatest height above the bottom before the string becomes taut again, assuming unobstructed free flight. Set $T=0$:

$$\cos\theta=-2/3,\quad \sin\theta=\sqrt5/3,\quad v^2=2ga/3.$$

The release height is $5a/3$. The vertical component is $v_y=v\sqrt5/3$, so the additional rise is

$$\frac{v_y^2}{2g}=\frac{5a}{27}.$$

The required height is $50a/27$. The horizontal component is negative, not positive. To verify reachability of the apex, let $\tau=t\sqrt{g/a}$. During flight, the squared distance from the centre divided by $a^2$ equals $1-\sqrt{10/27}\,\tau^3+\tau^4/4$. It stays below 1 for $0<\tau<4\sqrt{10/27}$, and the apex occurs at $\tau=\sqrt{10/27}$. Thus the string stays slack until the apex.

## Worked example 9B — landing after exterior release

A particle leaves a hemisphere of radius 2 m at $\cos\phi=3/4$, after starting at the top. The plane face is on the ground. At release $x_0=\sqrt7/2$, $y_0=1.5$ and $v=\sqrt{15}$ m/s. Then $v_x=3\sqrt{15}/4$, $v_y=-\sqrt{105}/4$. Solve $0=1.5-(\sqrt{105}/4)t-5t^2$, giving $t=(\sqrt{585}-\sqrt{105})/40\approx0.348$ s. The landing distance from the centre of the plane face is $x_0+v_xt\approx2.34$ m. The trajectory is exterior to the sphere after release (distance from its centre increases for positive flight times).

**Stop & Think.** At release does the acceleration suddenly point along the tangent? No: after loss of contact, acceleration is vertically downwards. The initial velocity is tangent.

**Your Turn.** An inner-circle particle leaves a finite arc at its top, radius 1 m, travelling horizontally at 4 m/s. It falls to the level of the lowest point. Find the flight time and horizontal distance from the centre line. **Answer:** $\sqrt{2/5}$ s, $4\sqrt{2/5}$ m (assuming no intervening contact).

**Exam tip:** specify the height datum and reference time for each stage. Use components with signs, and check that the event calculated actually lies within the free-flight phase.
