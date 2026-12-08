# Lesson 7 — Inverse Problems and Motion Analysis



## Learning objectives
- Recover unknown force or resistance parameters from measured velocities and positions.
- Find maximum speed, first turning point and admissible parameter values.
- Prove non-attainment of a finite limiting position.

## Key ideas
Work backwards from the differential equation or the integrated solution. For $v=ue^{-bt}$, two positive speed measurements at times $t_1<t_2$ give $b=\ln(v_1/v_2)/(t_2-t_1)$, provided the pure linear-drag model applies. For a position-dependent acceleration $A-Bx$, the squared speed is $u^2+2Ax-Bx^2$. The maximum on a forward branch occurs at $x=A/B$ if reachable and $A,B>0$; the turning point is a positive root of the squared-speed expression.

In a problem with unknown force constant, impose the supplied event as a mathematical equation: rest means $v=0$, equilibrium means $F=0$, a stated limiting velocity requires the limit of the solution. Solve for the parameter and reject nonphysical signs. When asked to show a result, include initial conditions and the correct velocity branch, not only a final expression.

A particle can approach a finite position with positive velocity for all finite times. If $v=u-bx$ on a branch starting at O, then $dx/dt=u-bx$ gives $x=(u/b)(1-e^{-bt})$; because the exponential is strictly positive, $x<u/b$ for every finite $t$.

**Common mistake:** confusing a negative root of $v^2=0$ in a different spatial region with the first turning point.

**Exam tip:** after finding stationary candidates, compare initial, final and interior values and explain physical attainability. Include domains for any implicit logarithmic or inverse-trigonometric expression.

![Lesson 7: Inverse Problems and Motion Analysis (schematic unless axes are numbered).](../assets/lesson-07.png)

## Worked examples

### Example 1. Maximum speed versus maximum displacement

A particle of mass 1 kg is launched from O with speed 4 m/s along the positive $x$-axis. The resultant force is $F=2 - x$ N.

**(a)** Find $v^2(x)$ on the outward branch. [3]

**(b)** Find the displacement at maximum outward speed. [2]

**(c)** Find this maximum speed. [2]

**(d)** Find the greatest outward displacement. [2]

**Worked solution**

**(a)** Use $v(0)=u$ to obtain $v^2=- x^{2} + 4 x + 16$.

**Answer:** $- x^{2} + 4 x + 16$

**(b)** $a=A-Bx$ changes from positive to negative.

**Answer:** $2$ m

**(c)** Substitute $x=A/B$ and take the positive square root.

**Answer:** $2 \sqrt{5}$ m/s (approximately 4.47 m/s)

**(d)** Solve $0=- x^{2} + 4 x + 16$. The other root is negative and not on the outward branch.

**Answer:** $2 + 2 \sqrt{5}$ m (approximately 6.47 m)


### Example 2. Finite limiting position: prove non-attainment

A particle of mass 1 kg is moving on the positive $x$-axis. It passes O at $t=0$ with speed 4 m/s. The signed resultant force is $F=-1(4-1x)$ N on $0\leq x<4$.

**(a)** Show that $v=4 - x$ on the forward branch. [4]

**(b)** Find $x(t)$. [3]

**(c)** Find the limiting displacement. [2]

**(d)** Find the speed after 1 s. [2]

**Worked solution**

**(a)** $v\,dv/dx=-b(u-bx)$.

Integrate both sides with initial speed $u$.

$v^2=(u-bx)^2$.

Choose $v=u-bx>0$ for the specified interval.

The positive velocity branch is $v=4 - x$.

**(b)** Using $x(0)=0$ gives $x=4.0 - 4.0 e^{- t}$.

**Answer:** $4.0 - 4.0 e^{- t}$

**(c)** The exponential is positive for finite time and tends to zero.

**Answer:** $4$ m

**(d)** Substitution simplifies to $u e^{-bt}$.

**Answer:** $\frac{4}{e}$ m/s (approximately 1.47 m/s)


## Stop & Think

If $x=L(1-e^{-kt})$ with $k,L>0$, which statement is true for finite $t\geq0$?

**Reveal:** $x<L$.

## Your Turn

A particle of mass 2 kg is moving on the positive $x$-axis. It passes O at $t=0$ with speed 5 m/s. The signed resultant force is $F=-4(5-2x)$ N on $0\leq x<\frac{5}{2}$.

**(a)** Show that $v=5 - 2 x$ on the forward branch. [4]

**(b)** Find $x(t)$. [3]


**Check your working**

(a) $v\,dv/dx=-b(u-bx)$.

Integrate both sides with initial speed $u$.

$v^2=(u-bx)^2$.

Choose $v=u-bx>0$ for the specified interval.

The positive velocity branch is $v=5 - 2 x$.

(b) Using $x(0)=0$ gives $x=2.5 - 2.5 e^{- 2 t}$.

**Answer:** $2.5 - 2.5 e^{- 2 t}$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
