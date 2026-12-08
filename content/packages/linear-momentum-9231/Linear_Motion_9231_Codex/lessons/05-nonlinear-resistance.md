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

![Lesson 5: Quadratic Resistance and Nonlinear Models (schematic unless axes are numbered).](../assets/lesson-05.png)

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
