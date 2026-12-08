# Lesson 4 — Linear Resistance and Stopping



## Learning objectives
- Construct and solve separable equations with linear resistance.
- Find finite stopping times and distances when constant friction also acts.
- Interpret the exponential approach to terminal speed or a limiting position.

## Key ideas
For forward motion with resistance $kv$ and constant driving force $D$, Newton's second law is
$$m\frac{dv}{dt}=D-kv.$$
With $b=k/m$ and $V=D/k$ ($D>0$), the solution is $v=V+(u-V)e^{-bt}$. To derive it, separate $dv/(V-v)=b\,dt$, integrate $-\ln|V-v|=bt+C$ and apply $v(0)=u$. The constant solution $v=V$ must be retained separately if you divide by $V-v$. The signed drag law $-kv$ also opposes negative velocities when the velocity is signed.

For pure linear drag ($D=0$), $v=ue^{-bt}$ and $x-x_0=u(1-e^{-bt})/b$. Speed approaches zero but does not become zero at finite time. The finite limiting displacement is not reached.

With constant opposing friction $R$ as well, on the positive-velocity branch $dv/dt=-c-bv$, $c=R/m$. Then
$$v=(u+c/b)e^{-bt}-c/b,\qquad t_s=\frac1b\ln(1+bu/c).$$
Integrate velocity until $t_s$. Beyond that time, reassess forces and static friction. The algebraic continuation into negative velocities is not the physical solution with the same opposing friction direction.

**Common mistake:** setting $e^{-bt}=0$ to find a finite stopping time.

**Exam tip:** retain exact logarithms until the final evaluation. Use a limiting argument for non-attainment rather than saying the speed is “almost zero”.

![Lesson 4: Linear Resistance and Stopping (schematic unless axes are numbered).](../assets/lesson-04.png)

## Worked examples

### Example 1. Linear drag and finite limiting distance

A particle of mass 1 kg starts at O with speed 4 m/s on a smooth horizontal line. Resistance is $\frac{1}{2}v$ N, opposing motion.

**(a)** Solve for $v(t)$. [3]

**(b)** Find $x(t)$. [3]

**(c)** Find the limiting displacement. [2]

**(d)** Find the time when the speed is $\frac{1}{2}$ of its initial value. [2]

**Worked solution**

**(a)** Integrate to get $\ln(v/u)=-\frac{1}{2}t$, hence $v=4 e^{- \frac{t}{2}}$.

**Answer:** $4 e^{- \frac{t}{2}}$

**(b)** This yields $x=8 - 8 e^{- \frac{t}{2}}$.

**Answer:** $8 - 8 e^{- \frac{t}{2}}$

**(c)** The exponential tends to zero, so the limiting distance is $u/k$.

**Answer:** $8$ m

**(d)** Use $e^{-kt}=\frac{1}{2}$, then take logarithms.

**Answer:** $2 \ln{\left(2 \right)}$ s (approximately 1.39 s)


### Example 2. Constant friction plus linear drag

A particle of mass 1 kg moves from O with speed 5 m/s along a rough horizontal line. Until it first stops, the constant friction is 2 N and air resistance is $\frac{1}{2}v$ N. Both oppose motion.

**(a)** Find its velocity before the first stop. [3]

**(b)** Find the time at which the particle first stops. [2]

**(c)** Find the stopping distance. [2]

**(d)** Find the initial acceleration, signed positive along the initial motion. [2]

**Worked solution**

**(a)** Integrate and apply the initial speed: $v=-4 + 9 e^{- \frac{t}{2}}$.

**Answer:** $-4 + 9 e^{- \frac{t}{2}}$

**(b)** Solve $e^{-bt}=c/(c+bu)$ and take logarithms.

**Answer:** $2 \ln{\left(\frac{9}{4} \right)}$ s (approximately 1.62 s)

**(c)** Use $x=- 4 t + 18 - 18 e^{- \frac{t}{2}}$ and substitute the stop time; simplification gives $u/b-ct_s/b$.

**Answer:** $10 - 8 \ln{\left(\frac{9}{4} \right)}$ m (approximately 3.51 m)

**(d)** At release, $a=-c-bu$.

**Answer:** $- \frac{9}{2}$ m/s² (approximately -4.5 m/s²)


## Stop & Think

When a positive velocity is below the terminal speed in the constant-drive linear-drag model, acceleration is…

**Reveal:** positive.

## Your Turn

A particle of mass 2 kg has initial forward velocity 2 m/s at O. A constant force of $12$ N drives it forwards, and the resistance is $\frac{4}{3}v$ N.

**(a)** Find $v(t)$. [3]

**(b)** Find $x(t)$. [3]


**Check your working**

(a) The equation is $dv/dt=b(V-v)$; apply $v(0)=u$ to get $v=9 - 7 e^{- \frac{2 t}{3}}$.

**Answer:** $9 - 7 e^{- \frac{2 t}{3}}$

(b) Apply the initial displacement to get $x=9 t - \frac{21}{2} + \frac{21 e^{- \frac{2 t}{3}}}{2}$.

**Answer:** $9 t - \frac{21}{2} + \frac{21 e^{- \frac{2 t}{3}}}{2}$

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
