# Linear Motion under a Variable Force

Cambridge International Further Mathematics 9231 | Paper 3 | Section 3.5

Original Maths4U Arena student notes. For 2026–2027 examinations. Use $g=10\,\mathrm{m\,s^{-2}}$ unless stated otherwise.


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

![Lesson 1: Modelling Variable Acceleration (schematic unless axes are numbered).](assets/lesson-01.png)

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

![Lesson 2: Time-dependent Forces (schematic unless axes are numbered).](assets/lesson-02.png)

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

![Lesson 3: Position-dependent Forces (schematic unless axes are numbered).](assets/lesson-03.png)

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

![Lesson 4: Linear Resistance and Stopping (schematic unless axes are numbered).](assets/lesson-04.png)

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


# Lesson 5 — Quadratic Resistance and Nonlinear Models



## Learning objectives
- Solve quadratic drag models using substitution, partial fractions and inverse tangent.
- Distinguish ascent from descent under gravity.
- Use the correct branch of the logarithmic solution.

## Key ideas
When positive speed $v$ is opposed by quadratic drag $kv^2$, use $b=k/m$. Pure drag gives $dv/dt=-bv^2$, hence $v=u/(1+but)$ and $x-x_0=\ln(1+but)/b$. There is no finite stop or finite limiting displacement. With signed velocity the drag is $-kv|v|$; it reverses direction when motion reverses.

For falling motion with downward positive and $a=g-bv^2$, the terminal speed is $V=\sqrt{g/b}$. If released from rest, spatial separation gives
$$\int\frac{v}{g-bv^2}\,dv=\int dx,\qquad v^2=\frac gb(1-e^{-2bx}).$$
This is a different separation from finding time. For $0\le v<V$ use
$$\frac1{V^2-v^2}=\frac1{2V}\left(\frac1{V-v}+\frac1{V+v}\right).$$
Thus $\ln((V+v)/(V-v))=2bVt+C$. For $v>V$, use $\ln((v-V)/(v+V))=-2bVt+C'$; the initial condition chooses the branch. At $v=V$ the equilibrium solution is constant. No hyperbolic functions are required.

During upward motion take upwards positive: $a=-g-bv^2$ for $v\ge0$. Then $\int dv/(g+bv^2)=\tan^{-1}(v\sqrt{b/g})/\sqrt{bg}$. This gives the time to the highest point. For height use $v\,dv/dx$ and a logarithmic substitution. Once motion reverses, write a new signed equation. Inverse trigonometric arguments must be dimensionless; integration uses radians.

**Common mistake:** using the same $-kv^2$ term after reversal, or dropping the $v$ in the spatial integral.

**Exam tip:** write the partial fraction identity or substitution explicitly; a supplied final answer does not replace convincing working.

![Lesson 5: Quadratic Resistance and Nonlinear Models (schematic unless axes are numbered).](assets/lesson-05.png)

## Worked examples

### Example 1. Gravity and quadratic drag: spatial solution

A particle falls from rest at O. Take downward displacement $x$ positive and $g=10$ m/s². Resistance per unit mass is $\frac{5}{18}v^2$ m/s², opposing the fall.

**(a)** Use a separable equation in $v$ and $x$ to derive $v^2(x)$. [5]

**(b)** Find the terminal speed. [2]

**(c)** Find the distance fallen at speed $\frac{1}{4}$ times terminal speed. [2]

**(d)** Find the speed after falling 1 m. [2]

**Worked solution**

**(a)** $v\,dv/dx=10-bv^2$ with $b=\frac{5}{18}$.

Separate $v\,dv/(10-bv^2)=dx$.

Integrate to obtain $-\ln(10-bv^2)/(2b)=x+C$.

Apply $v=0,x=0$ and exponentiate.

$v^2=36 - 36 e^{- \frac{5 x}{9}}$.

$v^2=36 - 36 e^{- \frac{5 x}{9}}$

**(b)** The positive root is $\sqrt{10/b}$.

**Answer:** $6$ m/s

**(c)** Use $e^{-2bx}=1-q^2$ and take logarithms.

**Answer:** $- \frac{9 \ln{\left(\frac{15}{16} \right)}}{5}$ m (approximately 0.116 m)

**(d)** Take the positive square root of $v^2=36 - 36 e^{- \frac{5 x}{9}}$.

**Answer:** $\sqrt{36 - \frac{36}{e^{\frac{5}{9}}}}$ m/s (approximately 3.92 m/s)


### Example 2. Driven quadratic drag: partial fractions

A particle moves forward with initial speed $2$ m/s. Its acceleration is $a=\frac{36}{5}-\frac{1}{5}v^2$ m/s². Assume the forward model is valid throughout.

**(a)** Separate the variables and derive $v(t)$ using partial fractions. [5]

**(b)** Find the terminal speed. [2]

**(c)** Find the time to reach three-quarters of terminal speed. [2]

**(d)** Find the initial acceleration. [2]

**Worked solution**

**(a)** $dv/dt=b(V^2-v^2)$, where $V=6$.

$1/(V^2-v^2)=(1/(V-v)+1/(V+v))/(2V)$.

Integrate to get $\ln((V+v)/(V-v))/(2bV)=t+C$.

Use $v(0)=V/3$, hence $(V+u)/(V-u)=2$; exponentiate.

$v=\frac{12 e^{\frac{12 t}{5}} - 6}{2 e^{\frac{12 t}{5}} + 1}$.

$v=\frac{12 e^{\frac{12 t}{5}} - 6}{2 e^{\frac{12 t}{5}} + 1}$

**(b)** The positive equilibrium is $V=\sqrt{A/b}$.

**Answer:** $6$ m/s

**(c)** At $v=3V/4$, $(V+v)/(V-v)=7$. Hence $t=\ln(7/2)/(2bV)$.

**Answer:** $\frac{5 \ln{\left(\frac{7}{2} \right)}}{12}$ s (approximately 0.522 s)

**(d)** Use $a=A-bu^2$.

**Answer:** $\frac{32}{5}$ m/s² (approximately 6.4 m/s²)


### Example 3. Quadratic resistance on ascent: inverse tangent

A particle is projected vertically upwards from O with speed 2 m/s. Air resistance has magnitude $m(\frac{5}{18})v^2$ N, where $v$ is speed. Take upwards positive and $g=10$ m/s². Consider only the ascent.

**(a)** Derive an expression for time in terms of upward velocity $v$. [5]

**(b)** Find the time to the highest point. [2]

**(c)** Find the height above O at the highest point. [2]

**(d)** Find the initial signed acceleration. [2]

**Worked solution**

**(a)** $dv/dt=-10-bv^2$ on the ascent.

Separate $dt=-dv/(10+bv^2)$.

Use the inverse-tangent integral with $V^2=10/b$.

Apply $t=0,v=2$.

Subtract the two inverse tangents, using radians.

$t=\frac{6}{10}(\tan^{-1}(\frac{1}{3})-\tan^{-1}(v/6))$.

**(b)** The second inverse tangent vanishes.

**Answer:** $\frac{3 \tan^{-1}{\left(\frac{1}{3} \right)}}{5}$ s (approximately 0.193 s)

**(c)** Integrate $dx=-v\,dv/(10+bv^2)$ from $u$ to zero, giving $\ln(1+u^2/V^2)/(2b)$.

**Answer:** $\frac{9 \ln{\left(\frac{10}{9} \right)}}{5}$ m (approximately 0.19 m)

**(d)** Substitute $v=u$ in the ascent equation.

**Answer:** $- \frac{100}{9}$ m/s² (approximately -11.1 m/s²)


## Stop & Think

Which integral arises for stopping time with $a=-c-bv^2$, $c,b>0$?

**Reveal:** $\int dv/(c+bv^2)$.

## Your Turn

A particle of mass 2 kg is launched along a rough horizontal line with speed 7 m/s. Until its first stop, the opposing resultant force has magnitude $4+1v^2$ N.

**(a)** Derive a formula for the stopping distance in terms of the given constants. [4]

**(b)** Find the stopping time. [2]


**Check your working**

(a) $v\,dv/dx=-(c+bv^2)$.

Separate and integrate from $v=u$ to zero, using substitution $z=c+bv^2$.

$s=\ln(1+bu^2/c)/(2b)$.

Substitute the given values to obtain $\ln{\left(\frac{53}{4} \right)}$.

$\ln{\left(\frac{53}{4} \right)}$ m

(b) Integrate $dt=-dv/(c+bv^2)$ from $u$ to zero.

**Answer:** $\tan^{-1}{\left(\frac{7}{2} \right)}$ s (approximately 1.29 s)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.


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

![Lesson 6: Terminal Speed, Limiting Distance and Power (schematic unless axes are numbered).](assets/lesson-06.png)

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

![Lesson 7: Inverse Problems and Motion Analysis (schematic unless axes are numbered).](assets/lesson-07.png)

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


# Lesson 8 — Multistage Motion and Exam Modelling



## Learning objectives
- Determine the first event and transfer the state into the next stage.
- Combine variable force with constant acceleration or a new resistance law.
- Explain physical domains and provide a complete written derivation.

## Key ideas
Use a state table: time, position, signed velocity and active forces at the start and end of each stage. For a finite force change without an impulse, position and velocity are continuous; acceleration may jump. Reset the local time in a new stage if convenient and add the elapsed time later.

| Event | Action |
|---|---|
| Engine shuts down | Replace the driving force and retain the cutoff state. |
| Velocity first becomes zero | Check whether the particle reverses, stays at rest or approaches only asymptotically. |
| Drag changes law | Select the new separable equation and initial condition. |
| Impact occurs (cross-topic) | Use momentum/restitution at the impact, then use the outgoing velocity in the next continuous-motion model. |

For an upward launch followed by gravity-only flight, find both $v$ and $x$ at cutoff by integration. Provided the cutoff velocity is positive, add $v^2/(2g)$ to the height and $v/g$ to the elapsed time. If a new force acts only until the first stop, do not extend it past that point.

**Common mistake:** using the original launch speed as the initial speed of every stage or forgetting to add the displacement already covered.

**Exam tip:** on a multi-part question show each model switch explicitly. A good solution can earn method marks even if an earlier numerical value was wrong, where the mark scheme permits follow-through.

![Lesson 8: Multistage Motion and Exam Modelling (schematic unless axes are numbered).](assets/lesson-08.png)

## Worked examples

### Example 1. Variable drive followed by free flight

A particle of mass 1 kg is launched vertically upwards at 2 m/s from O. For the first 1 s its upward resultant acceleration is $a=3-1t$ m/s². At $t=1$ the drive ceases and only gravity acts. Take $g=10$ m/s².

**(a)** Find its speed at the end of the driven stage. [2]

**(b)** Find its height at the end of the driven stage. [2]

**(c)** Find the greatest height above O. [2]

**(d)** Find the total time from launch to the highest point. [2]

**Worked solution**

**(a)** $v=u+At-Bt^2/2$ at $t=1$.

**Answer:** $\frac{9}{2}$ m/s (approximately 4.5 m/s)

**(b)** $h=ut+At^2/2-Bt^3/6$ at $t=1$.

**Answer:** $\frac{10}{3}$ m (approximately 3.33 m)

**(c)** At drive cessation $v>0$; the additional height is $v^2/(2g)$.

**Answer:** $\frac{1043}{240}$ m (approximately 4.35 m)

**(d)** After cutoff, time to rest is $v/g$.

**Answer:** $\frac{29}{20}$ s (approximately 1.45 s)


### Example 2. Drive followed by asymptotic braking

A particle of mass 1 kg passes O with speed 5 m/s. It is driven by constant force $\frac{8}{3}$ N against linear drag $\frac{1}{3}v$ N for 1 s. The drive is then switched off, leaving only linear drag.

**(a)** Find its speed at the switch. [2]

**(b)** Find the displacement at the switch. [2]

**(c)** Find the additional limiting distance after the switch. [2]

**(d)** Find the limiting distance from O. [2]

**Worked solution**

**(a)** During the first stage $v=8 - 3 e^{- \frac{t}{3}}$. Evaluate at the switch.

**Answer:** $8 - \frac{3}{e^{\frac{1}{3}}}$ m/s (approximately 5.85 m/s)

**(b)** Use $x=Vt+(u-V)(1-e^{-bt})/b$ for the first stage.

**Answer:** $-1 + \frac{9}{e^{\frac{1}{3}}}$ m (approximately 5.45 m)

**(c)** For pure linear drag the additional limiting displacement is $v_{switch}/b$.

**Answer:** $24 - \frac{9}{e^{\frac{1}{3}}}$ m (approximately 17.6 m)

**(d)** Add the driven displacement and the limiting displacement after cutoff.

**Answer:** $23$ m


## Stop & Think

Does the particle with positive speed and pure linear drag after cutoff ever reach its limiting position?

**Reveal:** No, not at a finite time..

## Your Turn

A particle of mass 2 kg passes O with speed 6 m/s. It is driven by constant force $12$ N against linear drag $\frac{4}{3}v$ N for 2 s. The drive is then switched off, leaving only linear drag.

**(a)** Find its speed at the switch. [2]

**(b)** Find the displacement at the switch. [2]


**Check your working**

(a) During the first stage $v=9 - 3 e^{- \frac{2 t}{3}}$. Evaluate at the switch.

**Answer:** $9 - \frac{3}{e^{\frac{4}{3}}}$ m/s (approximately 8.21 m/s)

(b) Use $x=Vt+(u-V)(1-e^{-bt})/b$ for the first stage.

**Answer:** $\frac{9}{2 e^{\frac{4}{3}}} + \frac{27}{2}$ m (approximately 14.7 m)

## Practice pathway

Start with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.
