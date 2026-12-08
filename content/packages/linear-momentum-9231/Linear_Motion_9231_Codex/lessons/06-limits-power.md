# Lesson 6 — Terminal Speed, Limiting Distance and Power



## Learning objectives
- Distinguish terminal speed, finite stopping time and finite limiting displacement.
- Analyse approach to a terminal speed from either side.
- Model constant power and solve the resulting separable equation.

## Key ideas
A candidate terminal speed is a positive root of the resultant force. Verify that it is approached on the physical solution: acceleration should drive the velocity towards the root, and the initial velocity must lie in the permitted domain. For linear or quadratic drag with constant drive, below-terminal speeds increase and above-terminal speeds decrease. An initial speed exactly equal to the terminal speed remains constant.

| Deceleration for $v>0$ | First stop | Limiting distance |
|---|---|---|
| $-c$, $c>0$ | finite | finite |
| $-bv$ | not finite | finite |
| $-bv^2$ | not finite | infinite |

A limit is not necessarily attained at a finite time. Show this using the sign or nonvanishing of the exponential/reciprocal term. To find the time to a fraction of terminal speed, solve the corresponding exact expression; if the target is outside the speed range, it is not attained.

Constant power is $P=Fv$ for collinear forward motion. With $v>0$ and resistance $R(v)$,
$$m\frac{dv}{dt}=\frac Pv-R(v).$$
If there is no resistance, $v^2=u^2+2Pt/m$. If $R=kv$, multiplying by $v$ and putting $y=v^2$ gives $dy/dt=2P/m-2ky/m$, a separable equation. Terminal speed is $\sqrt{P/k}$. The model $P/v$ is singular at rest; do not specify a positive constant-power drive starting at exactly zero speed without an additional launch model.

**Common mistake:** taking terminal speed to be the same as maximum speed on a finite interval.

**Exam tip:** distinguish the units of power (W) from force (N). Mark the equilibrium solution before separating a differential equation.

![Lesson 6: Terminal Speed, Limiting Distance and Power (schematic unless axes are numbered).](../assets/lesson-06.png)

## Worked examples

### Example 1. Quadratic drag above terminal speed

A particle falls vertically with initial downward speed 10 m/s. Resistance is $\frac{2}{5}mv^2$ N and $g=10$ m/s². Downward velocity is positive.

**(a)** Derive $v(t)$ on the branch above terminal speed. [5]

**(b)** Find the terminal speed. [2]

**(c)** Find the time to reach one and a half times the terminal speed. [2]

**(d)** Find the initial signed acceleration. [2]

**Worked solution**

**(a)** $dv/dt=b(V^2-v^2)$ with $V=5$.

Separate variables; for $v>V$ use $\ln((v-V)/(v+V))$.

$\ln((v-V)/(v+V))=-2bVt+C$.

Apply $u=2V$ to get ratio $1/3$ at $t=0$.

$v=\frac{5 + \frac{5 e^{- 4 t}}{3}}{1 - \frac{e^{- 4 t}}{3}}$.

$v=\frac{5 + \frac{5 e^{- 4 t}}{3}}{1 - \frac{e^{- 4 t}}{3}}$

**(b)** $V=\sqrt{g/b}$.

**Answer:** $5$ m/s

**(c)** The initial ratio is $1/3$; solve $(1/3)e^{-2bVt}=1/5$.

**Answer:** $\frac{\ln{\left(\frac{5}{3} \right)}}{4}$ s (approximately 0.128 s)

**(d)** At $u=2V$, drag is four times weight, so $a=-3g$.

**Answer:** $-30$ m/s²


### Example 2. Constant power with linear resistance

A particle of mass 1 kg moves forward with initial speed 1 m/s. A motor delivers constant power $\frac{25}{3}$ W and resistance is $\frac{1}{3}v$ N.

**(a)** Derive an expression for $v^2$ as a function of time. [4]

**(b)** Find the terminal speed. [2]

**(c)** Find the time when the difference between terminal squared speed and current squared speed is halved. [2]

**(d)** Find the initial acceleration. [2]

**Worked solution**

**(a)** $m\,dv/dt=P/v-mbv$.

Multiply by $v$ and let $y=v^2$, so $dy/dt=2b(V^2-y)$.

Separate and integrate $dy/(V^2-y)=2b\,dt$.

Apply $y(0)=u^2$ to obtain $y=25 - 24 e^{- \frac{2 t}{3}}$.

$v^2=25 - 24 e^{- \frac{2 t}{3}}$

**(b)** Solve $P/v=mbv$, taking the positive root.

**Answer:** $5$ m/s

**(c)** $e^{-2bt}=1/2$.

**Answer:** $\frac{3 \ln{\left(2 \right)}}{2}$ s (approximately 1.04 s)

**(d)** Evaluate at the initial positive speed.

**Answer:** $8$ m/s²


## Stop & Think

A downward speed initially greater than terminal speed under quadratic resistance…

**Reveal:** decreases towards terminal speed.

## Your Turn

A particle falls vertically with initial downward speed 12 m/s. Resistance is $\frac{5}{18}mv^2$ N and $g=10$ m/s². Downward velocity is positive.

**(a)** Derive $v(t)$ on the branch above terminal speed. [5]

**(b)** Find the terminal speed. [2]


**Check your working**

(a) $dv/dt=b(V^2-v^2)$ with $V=6$.

Separate variables; for $v>V$ use $\ln((v-V)/(v+V))$.

$\ln((v-V)/(v+V))=-2bVt+C$.

Apply $u=2V$ to get ratio $1/3$ at $t=0$.

$v=\frac{6 + 2 e^{- \frac{10 t}{3}}}{1 - \frac{e^{- \frac{10 t}{3}}}{3}}$.

$v=\frac{6 + 2 e^{- \frac{10 t}{3}}}{1 - \frac{e^{- \frac{10 t}{3}}}{3}}$

(b) $V=\sqrt{g/b}$.

**Answer:** $6$ m/s

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
