# Motion, maximum speed and turning points

**Learning objectives.** Find instantaneous acceleration and speed; derive an expression for $v^2$; locate reachable speed extrema and first turning points.

Choose a coordinate and sign convention. On a taut vertical string with positive displacement downwards, $ma=mg-kx$. For a moving particle $a=0$ is a candidate for a local speed extremum, but not a complete proof of a maximum. Check the sign change of acceleration along the path and compare reachable endpoints or transition points. At a turning point $v=0$, usually with nonzero acceleration. At natural length $T=0$, not necessarily $v=0$ or $a=0$. Constant-acceleration formulae cannot be applied over a taut elastic phase unless the force is constant.

![Speed squared and force along the first descent; labelled events differ.](../assets/05-events.png){width=87%}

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
