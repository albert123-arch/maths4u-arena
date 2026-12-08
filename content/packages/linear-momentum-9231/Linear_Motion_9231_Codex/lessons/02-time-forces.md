# Lesson 2 — Time-dependent Forces



## Learning objectives
- Integrate a signed time-dependent force to obtain velocity, and integrate again to obtain displacement.
- Work with polynomial, exponential, trigonometric and rational functions.
- Determine unknown constants and identify the first physical event.

## Key ideas
For a constant mass $m$, if the net force $F(t)$ is given, then
$$v(t)=u+\frac1m\int_0^t F(s)\,ds,\qquad x(t)=x_0+\int_0^t v(s)\,ds.$$
Here $u=v(0)$ and $x_0=x(0)$ need not be zero. If the initial information refers to another time, use that time as the lower integration limit. The variable $s$ is a dummy variable, not displacement in these integrals.

| Form of acceleration | Useful antiderivative |
|---|---|
| $At^n$ ($n\ne-1$) | $At^{n+1}/(n+1)$ |
| $Ae^{-bt}$ | $-Ae^{-bt}/b$ |
| $A\sin bt$ | $-A\cos bt/b$ |
| $A/(1+bt)$ | $(A/b)\ln(1+bt)$ |
| $At e^{-bt}$ | $-A(bt+1)e^{-bt}/b^2$ |

The last result follows by integration by parts, a 9709 P3 prerequisite. A force described as opposing motion is negative only while the velocity remains positive. If the force direction is specified relative to the axis rather than the motion, keep the prescribed signed function.

**Common mistake:** integrating velocity without a second constant of integration, or confusing the distance in the third second with the distance during the first three seconds.

**Exam tip:** for a change of direction solve $v(t)=0$, not $F(t)=0$. Evaluate motion functions at the first admissible event; do not blindly extend a model beyond its stated domain.

![Lesson 2: Time-dependent Forces (schematic unless axes are numbered).](../assets/lesson-02.png)

## Worked examples

### Example 1. Exponentially decreasing drive

A particle of mass 1 kg moves from O with speed 1 m/s at $t=0$. Its forward resultant force is $2e^{-1t}$ N.

**(a)** Find $v(t)$. [3]

**(b)** Find $x(t)$. [3]

**(c)** Find the limiting speed. [2]

**(d)** Find the displacement after 1 s. [2]

**Worked solution**

**(a)** Use $a=2e^{-1t}$ and the initial condition: $v=3 - 2 e^{- t}$.

**Answer:** $3 - 2 e^{- t}$

**(b)** Use $x(0)=0$: $x=3 t - 2 + 2 e^{- t}$.

**Answer:** $3 t - 2 + 2 e^{- t}$

**(c)** The exponential term tends to zero.

**Answer:** $3$ m/s

**(d)** Evaluate $x=3 t - 2 + 2 e^{- t}$ at the requested time.

**Answer:** $\frac{2}{e} + 1$ m (approximately 1.74 m)


### Example 2. Force requiring integration by parts

A particle of mass 1 kg passes O at $t=0$ with velocity 3 m/s. Its forward resultant force is $2t e^{-1t}$ N.

**(a)** Find $v(t)$. [3]

**(b)** Find $x(t)$. [3]

**(c)** Find the limiting speed. [2]

**(d)** Find the signed acceleration at $t=1$. [2]

**Worked solution**

**(a)** Use $\int t e^{-bt}dt=-(bt+1)e^{-bt}/b^2+C$ and apply $v(0)=u$.

**Answer:** $- 2 \left(t + 1\right) e^{- t} + 5$

**(b)** Integrate $(1+bt)e^{-bt}$ to $-(t+2/b)e^{-bt}$ and set $x(0)=0$.

**Answer:** $5 t + 2 \left(t + 2\right) e^{- t} - 4$

**(c)** The exponential contribution vanishes at infinity.

**Answer:** $5$ m/s

**(d)** Substitute into $a=At e^{-bt}$.

**Answer:** $\frac{2}{e}$ m/s² (approximately 0.736 m/s²)


## Stop & Think

Can a velocity increase without bound even when positive acceleration tends to zero?

**Reveal:** Yes, for example acceleration proportional to $1/(1+t)$..

## Your Turn

A particle of mass 2 kg moves forward from O with speed 4 m/s. Its resultant force at time $t$ is $4/(1+2t)$ N.

**(a)** Find $v(t)$. [3]

**(b)** Find $x(t)$. [3]


**Check your working**

(a) Using $v(0)=u$ gives $v=\ln{\left(2 t + 1 \right)} + 4$.

**Answer:** $\ln{\left(2 t + 1 \right)} + 4$

(b) Use $\int \ln z\,dz=z\ln z-z$ and $x(0)=0$.

**Answer:** $3 t + \frac{\left(2 t + 1\right) \ln{\left(2 t + 1 \right)}}{2}$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
