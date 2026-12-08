# Lesson 1 — Modelling Variable Acceleration



## Learning objectives
- Distinguish displacement, signed velocity, speed and acceleration.
- Choose a suitable independent variable, construct Newton's second law and apply initial conditions.
- Use signs and physical events to interpret a motion function.

## Key ideas
Choose a fixed positive direction and a reference point O before doing calculus. The displacement $x$ is a signed coordinate, not the total path length. A particle is a constant-mass object with negligible size. Write all forces with signs in the chosen direction.

$$v=\frac{dx}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2},\qquad \sum F=ma.$$

The chain rule gives $a=\dfrac{dv}{dx}\dfrac{dx}{dt}=v\dfrac{dv}{dx}$ on a branch where velocity can be expressed as a function of position. The equality can be used through a turning-point limit, but do not divide by $v=0$ at that point. The constant-acceleration equations are not valid over an interval of variable acceleration.

| Information given / wanted | Starting equation |
|---|---|
| Force depends on $t$; find $v(t)$ | $m\,dv/dt=F(t)$ |
| Force depends on $x$; find $v(x)$ | $mv\,dv/dx=F(x)$ |
| Force depends on $v$; find time | $m\,dv/dt=F(v)$ |
| Force depends on $v$; find displacement | $mv\,dv/dx=F(v)$ |

For a time interval $[t_1,t_2]$, displacement is $\int v\,dt$ whereas distance is $\int |v|\,dt$. Split at all relevant zeros of $v$ and check the sign in each interval. Speed is $|v|$. On an interval with $v\ne0$, the sign of $va$ determines whether speed increases or decreases. Find stationary candidates and compare endpoints.

**Common mistake:** $a=0$ is not the same as $v=0$. A change of sign of velocity identifies a reversal, not every zero of velocity.

**Exam tip:** write the direction, the differential equation, the initial condition and the interval of validity before manipulating the expression.

![Lesson 1: Modelling Variable Acceleration (schematic unless axes are numbered).](../assets/lesson-01.png)

## Worked examples

### Example 1. Position, velocity and force

A particle of mass 2 kg moves on a straight line. Its displacement from O at time $t$ seconds is $x=2 t^{3} - 2 t^{2} + t$ m, for $t\geq0$.

**(a)** Find $v(t)$. [3]

**(b)** Find the signed acceleration at $t=1$. [2]

**(c)** Find the signed resultant force at $t=2$. [2]

**(d)** Find the displacement from O at $t=3$. [2]

**Worked solution**

**(a)** Differentiate each term: $v=6 t^{2} - 4 t + 1$.

**Answer:** $6 t^{2} - 4 t + 1$

**(b)** Use $a=12 t - 4$ and substitute the given time.

**Answer:** $8$ m/s²

**(c)** Use $F=24 t - 8$ and evaluate at the requested time.

**Answer:** $40$ N

**(d)** Substitute into $x=2 t^{3} - 2 t^{2} + t$.

**Answer:** $39$ m


### Example 2. Signed distance and reversal

A particle moves on a straight line with signed velocity $v=3 - \frac{3 t}{2}$ m/s for $0\leq t\leq 3$. It starts at O.

**(a)** Find the time at which it changes direction. [2]

**(b)** Find its displacement at $t=3$. [2]

**(c)** Find the total distance travelled in the first 3 s. [2]

**(d)** Find its speed at $t=3$. [2]

**Worked solution**

**(a)** The velocity decreases through zero at $2$ s.

**Answer:** $2$ s

**(b)** The displacement is $x(t)=- \frac{3 t^{2}}{4} + 3 t$. Evaluate at the given time.

**Answer:** $\frac{9}{4}$ m (approximately 2.25 m)

**(c)** The outward distance is $3$; the return distance is $\frac{3}{4}$. Add both.

**Answer:** $\frac{15}{4}$ m (approximately 3.75 m)

**(d)** The signed velocity is $- \frac{3}{2}$, so take its absolute value.

**Answer:** $\frac{3}{2}$ m/s (approximately 1.5 m/s)


## Stop & Think

When does a differentiable positive velocity have a strict local maximum?

**Reveal:** Acceleration changes from positive to negative.

## Your Turn

A particle passes O at $t=0$ with velocity 2 m/s. Its signed acceleration is $a=3 - 3 t$ m/s². The motion is observed for $0\leq t\leq 2$.

**(a)** Find $v(t)$. [3]

**(b)** Find $x(t)$. [3]


**Check your working**

(a) Integrating gives $v=- \frac{3 t^{2}}{2} + 3 t + 2$.

**Answer:** $- \frac{3 t^{2}}{2} + 3 t + 2$

(b) Integrating again gives $x=- \frac{t^{3}}{2} + \frac{3 t^{2}}{2} + 2 t$.

**Answer:** $- \frac{t^{3}}{2} + \frac{3 t^{2}}{2} + 2 t$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
