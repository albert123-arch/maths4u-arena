# Lesson 3 — Position-dependent Forces



## Learning objectives
- Use $v\,dv/dx$ and connect the integrated equation to work and energy.
- Solve inverse-square, exponential and restoring-force models.
- Select the physical velocity branch and test turning points and limits.

## Key ideas
If the signed net force is $F(x)$, use
$$mv\frac{dv}{dx}=F(x)\quad\Longrightarrow\quad v^2=u^2+\frac2m\int_{x_0}^{x}F(s)\,ds.$$
This is also the work-energy theorem for the resultant force. Always use a signed integral. With an outward initial velocity, take the positive square root while moving outwards. On a return branch use the negative root if the same force law remains valid. A negative value of $v^2$ indicates an inaccessible region under the assumed energy and model, not a negative speed.

For $F=-kx$ with $k>0$ and $x_0=0$, $v^2=u^2-(k/m)x^2$. The positive turning displacement is $u\sqrt{m/k}$. At this point the force is negative, so the particle turns back. This chapter uses the first-order energy relation; solving the full second-order oscillator equation is not required.

For inverse-square laws, e.g. $F=A/(1+x)^2$, the integral is $A(1-1/(1+x))$. A finite integral over an infinite distance can produce a nonzero limiting speed. Test the limiting value of $v^2$ and the entire path before claiming reachability.

**Common mistake:** setting $v=0$ and accepting both roots without checking direction, domain and the first accessible point.

**Exam tip:** a symbolic expression for $v^2$ often makes turning, maximum speed and energy calculations easier than first taking square roots.

![Lesson 3: Position-dependent Forces (schematic unless axes are numbered).](../assets/lesson-03.png)

## Worked examples

### Example 1. Restoring force and first turning point

A particle of mass 1 kg moves along the positive $x$-axis from O with speed 4 m/s. The signed force is $F=-2x$ N.

**(a)** Derive $v^2$ as a function of displacement. [3]

**(b)** Find the greatest displacement reached before its first return. [2]

**(c)** Find the speed at half this greatest displacement. [2]

**(d)** Find the signed acceleration at the turning point. [2]

**Worked solution**

**(a)** Using the launch condition gives $v^2=16 - 2 x^{2}$.

**Answer:** $16 - 2 x^{2}$

**(b)** Solve $0=16 - 2 x^{2}$. The positive root is the first turning point.

**Answer:** $2 \sqrt{2}$ m (approximately 2.83 m)

**(c)** At $x=x_{max}/2$, $v^2=u^2-u^2/4$.

**Answer:** $2 \sqrt{3}$ m/s (approximately 3.46 m/s)

**(d)** Use $a=-2x$ at the first turning position.

**Answer:** $- 4 \sqrt{2}$ m/s² (approximately -5.66 m/s²)


### Example 2. Inverse-square position force

A particle of mass 1 kg passes O with speed 3 m/s. It experiences a forward resultant force $F=1/(1+x)^2$ N for $x\geq0$.

**(a)** Find $v^2$ in terms of $x$. [3]

**(b)** Find the speed at displacement 2 m. [2]

**(c)** Find the limiting speed as $x$ increases without bound. [2]

**(d)** Find the work done by the resultant force up to $x=2$. [2]

**Worked solution**

**(a)** Use the antiderivative $-B/(1+x)$ and the initial condition: $v^2=11 - \frac{2}{x + 1}$.

**Answer:** $11 - \frac{2}{x + 1}$

**(b)** Use the positive root.

**Answer:** $\frac{\sqrt{93}}{3}$ m/s (approximately 3.21 m/s)

**(c)** The term $1/(1+x)$ tends to zero.

**Answer:** $\sqrt{11}$ m/s (approximately 3.32 m/s)

**(d)** The work is $mB[1-1/(1+x)]$ evaluated at the given position.

**Answer:** $\frac{2}{3}$ J (approximately 0.667 J)


## Stop & Think

Which antiderivative is correct?

**Reveal:** $\int(1+x)^{-2}dx=-(1+x)^{-1}+C$.

## Your Turn

A particle of mass 2 kg passes O with speed 4 m/s. It experiences a forward resultant force $F=4/(1+x)^2$ N for $x\geq0$.

**(a)** Find $v^2$ in terms of $x$. [3]

**(b)** Find the speed at displacement 3 m. [2]


**Check your working**

(a) Use the antiderivative $-B/(1+x)$ and the initial condition: $v^2=20 - \frac{4}{x + 1}$.

**Answer:** $20 - \frac{4}{x + 1}$

(b) Use the positive root.

**Answer:** $\sqrt{19}$ m/s (approximately 4.36 m/s)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
