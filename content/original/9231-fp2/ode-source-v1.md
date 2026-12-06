# Differential equations

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 2 / Chapter 06 / Review edition

A differential equation describes change rather than giving a function directly. The key question is not just how to integrate, but how to transform the equation into a form whose solution can be found. This final chapter connects integration, complex roots, algebra and mathematical modelling.

| Lesson | Topic | Main examination action |
|---|---|---|
| 6.1 | First-order equations and integrating factors | Recognise and derive the method |
| 6.2 | Further first-order equations | Normalise, integrate, use conditions |
| 6.3 | Complementary functions and auxiliary equations | Determine the three forms of CF |
| 6.4 | Polynomial and exponential particular integrals | Choose trials and match coefficients |
| 6.5 | Trigonometric and combined particular integrals | Solve for sine/cosine terms |
| 6.6 | Failure cases and modified trial functions | Explain and repair overlap |
| 6.7 | Initial and boundary conditions | Determine all arbitrary constants |
| 6.8 | Mathematical models and long-term behaviour | Interpret solutions |
| 6.9 | Substitutions in first-order equations | Reduce to separable or constant coefficients |
| 6.10 | Changing the dependent variable | Transform first and second derivatives |
| 6.11 | Changing the independent variable | Apply the chain rule twice |
| 6.12 | Mixed examination problems | Select and combine methods |

### Before you begin

Review separable equations, integration by parts and partial fractions (9709); hyperbolic functions, differentiation and integration (FP2 Chapters 1, 3, 4); and complex roots (Chapter 5). All angles are in radians. Primes denote differentiation with respect to the independent variable currently stated. Use exact answers unless an accuracy is specified.

### Scope and study route

This original teaching chapter follows [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), §2.6, pp. 22–23, MF19 pp. 32–36, and the supplied Cambridge Coursebook, Chapter 24, printed pp. 545–575. Standard trials are core; for other simple trials and more elaborate substitutions, practise using the form supplied in a question. Modified trials, boundary conditions and sketches are applications of these methods. No third-order equations, Laplace transforms, variation of parameters or general systems theory. All worked examples and questions are original; marks are suggested teaching allocations, not Cambridge mark schemes. Attempt Your Turn before checking the teacher solutions.

## Lesson 6.1: First-order differential equations and integrating factors

**Learning goals.** Distinguish separable and linear equations, recognise a product derivative, derive the integrating factor and obtain a general solution.

### Recognise the equation before solving

The order is the highest derivative present. A first-order equation is linear if, after rearranging on a valid interval, it has the form
$$y'+P(x)y=Q(x).$$
Here $P$ and $Q$ depend only on $x$. A term such as $y^2$ or $yy'$ is generally nonlinear. A separable equation has the form $y'=f(x)g(y)$; it may also be linear. For example, $y'=3y$ is both. Separation can lose solutions if we divide by a function that can be zero: check constant solutions first.

| Equation | Suitable approach |
|---|---|
| $y'=xy$ | Separation or an integrating factor |
| $y'+2y=x$ | Integrating factor |
| $xy'+y=x^2$ | Recognise $(xy)'$, or use an integrating factor |
| $y'=1+y^2$ | Separation |
| $y'=(x+y)^2$ | Given substitution, studied later |

### Why the integrating factor works

Multiply the standard equation by a nonzero function $I(x)$:
$$Iy'+IPy=IQ.$$
We want the left side to be $(Iy)'=Iy'+I'y$. So require $I'=PI$. Separating gives $\ln|I|=\int P\,\mathrm dx+C$. Choose one convenient nonzero factor, usually
$$\boxed{I=e^{\int P(x)\,\mathrm dx}}.$$
A nonzero constant multiple also works. The constant in this auxiliary integral is unnecessary: it is absorbed by the constant introduced when we integrate the differential equation itself.

![The integrating factor converts the two terms into a single product derivative.](diagrams/if_flow.svg){width=90%}

::: {.keybox title="Key method"}

Normalise first, find $I$, multiply every term, recognise $(Iy)'$, integrate, divide by $I$. The general solution is
$$y=\frac{\int I Q\,\mathrm dx+C}{I}.$$
Work on an interval where the original equation and the factor are defined.

:::

### Worked Example 6.1.1: Recognise a product before using a formula

Find the general solution of $xy'+y=3x^2$, where $x>0$.

**Solution.**

By the product rule, $(xy)'=xy'+y$. Hence $(xy)'=3x^2$, so $xy=x^3+C$. Divide by $x$ to obtain
$$\boxed{y=x^2+\frac Cx}.$$
Alternatively, normalise to $y'+\frac1x y=3x$, choose $I=x$ and obtain exactly the same equation. The term $\frac Cx$ represents the freedom in the initial value.

### Worked Example 6.1.2: An exponential integrating factor

Use an integrating factor to solve $y'+2\,y=2 x$.

**Solution.**

**Standard form.**

$$y'+2\,y=2 x$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=2$; take $I=e^{2 x}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(e^{2 x}\,y\right)=2xe^{2x}$$

Integrate by parts with $u=2x$, $\mathrm dv=e^{2x}\,\mathrm dx$: $\int 2xe^{2x}\,\mathrm dx=xe^{2x}-\frac12e^{2x}+C$.

$$e^{2 x}\,y=C + \left(x - \frac{1}{2}\right) e^{2 x}$$

Therefore $\boxed{y=x-\frac12+Ce^{-2x}}$.

![Different integration constants give different solutions of the same linear equation.](diagrams/if_family.svg){width=72%}

### Worked Example 6.1.3: Divide by the leading coefficient first

Determine the general solution of $x\,y'+3\,y=x + \frac{1}{x}$, showing your integrating factor. Work on $x>0$.

**Solution.**

**Standard form.**

$$y'+\frac{3}{x}\,y=1 + \frac{1}{x^{2}}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{3}{x}$; take $I=x^{3}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(x^{3}\,y\right)=x^{3} + x$$

$$x^{3}\,y=C + \frac{x^{4}}{4} + \frac{x^{2}}{2}$$

Therefore $\boxed{y=\frac{x}{4}+\frac{1}{2x}+\frac{C}{x^3}}$.

::: {.warnbox title="Common mistake"}

For $xy'+3y=x^2+1$, the coefficient of $y$ in standard form is $\frac3x$, not 3. The factor is $x^3$ on $x>0$, not $e^{3x}$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

For $2y'+6y=4x$, a student chooses $I=e^{6x}$. Explain the mistake and give a suitable $I$.

:::

### Your Turn

**6.1-Y1.** Obtain the general solution of $y'-y=2 x$.

**6.1-Y2.** Find the general solution of $x\,y'+2\,y=x^{3}$. Work on $x>0$.

### Independent Practice

**6.1-P1.** Find an integrating factor and hence solve $y'+3\,y=6$. **[4]**

**6.1-P2.** Verify that $y=3x+Ce^{-2x}$ satisfies $y'+2y=6x+3$ for every constant $C$. Explain why the equation is linear. **[3]**

**6.1-P3.** Find the general solution of $2 x\,y'+8\,y=4 x^{2}$ by first putting the equation in standard form. Work on $x>0$. **[5]**

**6.1-P4.** The rate of change of $y$ with respect to $x$ is $4-2y$. Write the equation, obtain its general solution and state one constant solution. **[4]**

**6.1-P5.** The equation $y'+ky=6e^{-2x}$ has integrating factor $e^{3x}$. Find $k$ and the general solution. **[4]**

**6.1-P6.** On $x>0$, solve $xy'-2y=x^3$ by recognising the derivative of $x^{-2}y$. **[4]**

## Lesson 6.2: Further first-order equations

**Learning goals.** Handle trigonometric, hyperbolic and variable coefficients; evaluate integrals and determine a particular solution on the correct interval.

### Build factors by recognising logarithmic derivatives

If $P=\frac{g'}g$, an integrating factor can be $g$ wherever $g\ne0$. This is because $\int P\,\mathrm dx=\ln|g|$. In particular:

| Coefficient $P(x)$ | Convenient integrating factor on an interval where it is nonzero |
|---|---|
| $\frac{k}{x}$ | $x^k$ for $x>0$ |
| $\cot x$ | $\sin x$ |
| $\tan x$ | $\sec x$ |
| $\tanh x$ | $\cosh x$ |
| $\coth x$ | $\sinh x$ |
| $\frac{2x}{1+x^2}$ | $1+x^2$ |

Factors may be negative on some intervals; their nonzero constant multiples still work. A positive exponential integrating factor equals $|g|$ up to a positive constant. A singular point of the original equation cannot be treated as an ordinary initial point. If a finite limiting value is specified there, work on the adjacent interval and use the limit explicitly.

### General solution versus particular solution

A first-order general solution normally has one arbitrary constant. Use the given value of the function to determine it, either before or after dividing by the integrating factor. Substitute the value into the solution, not just into the RHS of the original equation.

### Worked Example 6.2.1: A circular integrating factor

Find a suitable integrating factor and the general solution of $y'+\frac{1}{\tan{\left(x \right)}}\,y=\frac{\sin{\left(2 x \right)}}{2}$. Work on $0<x<\pi$. Given that $y(\frac{\pi}{2})=2$, find the particular solution.

**Solution.**

**Standard form.**

$$y'+\frac{1}{\tan{\left(x \right)}}\,y=\frac{\sin{\left(2 x \right)}}{2}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{1}{\tan{\left(x \right)}}$; take $I=\sin{\left(x \right)}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(\sin{\left(x \right)}\,y\right)=\sin^{2}{\left(x \right)} \cos{\left(x \right)}$$

$$\sin{\left(x \right)}\,y=C + \frac{\sin^{3}{\left(x \right)}}{3}$$

Therefore $\boxed{y=\frac{C + \frac{\sin^{3}{\left(x \right)}}{3}}{\sin{\left(x \right)}}}$. Using the initial condition, $C=\frac{5}{3}$. Hence

$$y = \frac{\frac{\sin^{3}{\left(x \right)}}{3} + \frac{5}{3}}{\sin{\left(x \right)}}$$

![The coefficient cot x is singular at multiples of pi. The shaded interval is one valid solution interval.](diagrams/sin_interval.svg){width=75%}

### Worked Example 6.2.2: Hyperbolic coefficient and exact initial condition

Find the general solution of $y'+\tanh{\left(x \right)}\,y=1 + \frac{1}{\cosh{\left(x \right)}}$. Given that $y(0)=2$, find the particular solution.

**Solution.**

**Standard form.**

$$y'+\tanh{\left(x \right)}\,y=1 + \frac{1}{\cosh{\left(x \right)}}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\tanh{\left(x \right)}$; take $I=\cosh{\left(x \right)}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(\cosh{\left(x \right)}\,y\right)=\cosh{\left(x \right)} + 1$$

$$\cosh{\left(x \right)}\,y=C + x + \sinh{\left(x \right)}$$

Therefore $\boxed{y=\frac{C + x + \sinh{\left(x \right)}}{\cosh{\left(x \right)}}}$. Using the initial condition, $C=2$. Hence

$$y = \frac{x + \sinh{\left(x \right)} + 2}{\cosh{\left(x \right)}}$$

### Worked Example 6.2.3: Integration by parts inside the method

Solve $y'-2y=x$ using an integrating factor and integration by parts. Given that $y(0)=1$, find the particular solution.

**Solution.**

The equation is already in standard form, with $P=-2$, so $I=e^{-2x}$. Multiply by this factor:

$$(e^{-2x}y)'=xe^{-2x}.$$

For the right-hand side, integrate by parts with $u=x$, $\mathrm dv=e^{-2x}\,\mathrm dx$, so $v=-\frac12e^{-2x}$.

$$\begin{aligned}
e^{-2x}y&=-\frac{x}{2}e^{-2x}+\frac12\int e^{-2x}\,\mathrm dx\\
&=-\left(\frac x2+\frac14\right)e^{-2x}+C.
\end{aligned}$$

Divide by the factor: $y=-\frac x2-\frac14+Ce^{2x}$. The initial condition gives $1=-\frac14+C$, so $C=\frac54$.

$$\boxed{y=-\frac x2-\frac14+\frac54e^{2x}}.$$

### Worked Example 6.2.4: Use a limiting condition at a singular endpoint

For $x>0$, a function satisfies $xy'+2y=6x$. Given that $y$ remains bounded as $x\to0^+$, determine $y$.

**Solution.**

Normalising gives $y'+\frac2x y=6$. Multiply by $I=x^2$ to get $(x^2y)'=6x^2$. Integrate: $x^2y=2x^3+C$, so $y=2x+\frac C{x^2}$. If $C\ne0$, the second term is unbounded as $x\to0^+$. Thus $C=0$ and $\boxed{y=2x}$. We have used the limiting condition rather than evaluating the singular standard equation at zero.

![Only the zero-constant solution stays bounded as x approaches the singular endpoint.](diagrams/singular_bound.svg){width=70%}

### Stop and Think

::: {.keybox title="Think before revealing"}

For $y'+y\tanh x=2\sinh x$, a student integrates $\tanh x$ as $\sinh x$. What should the factor be?

:::

### Your Turn

**6.2-Y1.** Find the general solution of $y'+\frac{2 x}{x^{2} + 1}\,y=1$. Given that $y(0)=2$, find the particular solution.

**6.2-Y2.** Find the particular solution by using an integrating factor for $y'+y=\sqrt{2} \sin{\left(x + \frac{\pi}{4} \right)}$. Given that $y(0)=1$, find the particular solution.

### Independent Practice

**6.2-P1.** Find the general solution of $y'+\tan{\left(x \right)}\,y=x \cos{\left(x \right)}$. Work on $-\frac\pi2<x<\frac\pi2$. Given that $y(0)=3$, find the particular solution. **[5]**

**6.2-P2.** Find the general solution of $y'+\frac{1}{\tanh{\left(x \right)}}\,y=\cosh{\left(x \right)}$. Work on $x>0$. Given that $y(\ln{\left(2 \right)})=\frac{3}{2}$, find the particular solution. **[6]**

**6.2-P3.** Find the general solution of $\left(x - 2\right)\,y'+y=x \left(x - 2\right)$. Work on $x>2$. Given that $y(3)=1$, find the particular solution. **[5]**

**6.2-P4.** For $y'+4y=xe^{-4x}$, show that $y$ can be written in the form $(ax^2+b)e^{-4x}$. State $a$ and explain the role of $b$. **[4]**

**6.2-P5.** A solution of $y'+\frac{3}{x}y=x$ on $x>0$ is known to satisfy $\lim_{x\to0^+}y=0$. Find it. **[5]**

**6.2-P6.** Find the general solution of $y'+2xy=2x$ and determine the value of $y(1)$ if $y(0)=4$. **[5]**

## Lesson 6.3: Complementary functions and auxiliary equations

**Learning goals.** Derive the auxiliary equation and construct the real complementary function for every required root case.

### Exponential trial functions

For a homogeneous first-order linear equation with constant coefficients, $by'+cy=0$ ($b\ne0$), try $y=e^{mx}$. Then $bm+c=0$. The general solution is $Ae^{-\frac cb x}$. For $ay''+by'+cy=0$ ($a\ne0$), the same trial gives
$$ae^{mx}m^2+be^{mx}m+ce^{mx}=0\quad\Rightarrow\quad am^2+bm+c=0.$$
This quadratic is the auxiliary equation. Because the differential equation is linear, sums of homogeneous solutions are homogeneous solutions. A second-order solution has two arbitrary constants, associated with two independent solutions.

| Auxiliary roots | Complementary function $y_c$ |
|---|---|
| Distinct real $m_1,m_2$ | $Ae^{m_1x}+Be^{m_2x}$ |
| Repeated real $m$ | $(A+Bx)e^{mx}$ |
| Complex $\alpha\pm i\beta$, $\beta>0$ | $e^{\alpha x}(A\cos\beta x+B\sin\beta x)$ |

For a repeated root, $Ae^{mx}+Be^{mx}$ gives only one independent solution. Substitute $y=v(x)e^{mx}$ into $y''-2my'+m^2y=0$. The derivatives are $y'=(v'+mv)e^{mx}$ and $y''=(v''+2mv'+m^2v)e^{mx}$. The equation reduces to $v''=0$, hence $v=A+Bx$.

For a complex conjugate pair, Euler's formula gives $e^{(\alpha+i\beta)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$. The real and imaginary parts are real solutions, yielding the third row of the table. A zero root gives a constant term ($e^{0x}=1$).

![Two different exponential basis functions generate an entire family of homogeneous solutions.](diagrams/cf_real.svg){width=70%}

![The extra factor x provides a second independent function for a repeated auxiliary root.](diagrams/cf_repeated.svg){width=70%}

![The real and imaginary parts of the complex exponential give two independent real functions.](diagrams/cf_complex.svg){width=70%}

### Worked Example 6.3.1: Two distinct roots

Determine the complementary function for $2\,y''+y'-3\,y=0$.

**Solution.**

**CF.** The auxiliary equation is $2 m^{2} + m - 3=0$; the roots are $- \frac{3}{2}$, $1$. Thus $y_c=A e^{- \frac{3 x}{2}} + B e^{x}$.

**GS.** $\boxed{y=A e^{- \frac{3 x}{2}} + B e^{x}}$.

### Worked Example 6.3.2: A repeated root

Obtain the complementary function for $y''+6\,y'+9\,y=0$.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 6 m + 9=0$; the roots are $-3$, $-3$. Thus $y_c=\left(A + B x\right) e^{- 3 x}$.

**GS.** $\boxed{y=\left(A + B x\right) e^{- 3 x}}$.

### Worked Example 6.3.3: Complex roots and real solutions

Find the general real solution of $4\,y''+4\,y'+5\,y=0$.

**Solution.**

**CF.** The auxiliary equation is $4 m^{2} + 4 m + 5=0$; the roots are $- \frac{1}{2} - i$, $- \frac{1}{2} + i$. Thus $y_c=\left(A \cos{\left(x \right)} + B \sin{\left(x \right)}\right) e^{- \frac{x}{2}}$.

**GS.** $\boxed{y=\left(A \cos{\left(x \right)} + B \sin{\left(x \right)}\right) e^{- \frac{x}{2}}}$.

### Worked Example 6.3.4: Recover an equation from its complementary function

The general solution of a homogeneous second-order equation with leading coefficient 1 is $y=A+Be^{-4x}$. Determine the equation.

**Solution.**

The basis functions are $e^{0x}$ and $e^{-4x}$. The roots are $0,-4$ and the monic auxiliary polynomial is $m(m+4)=m^2+4m$. Thus $\boxed{y''+4y'=0}$. Both basis functions satisfy it.

### Stop and Think

::: {.keybox title="Think before revealing"}

A student obtains $m=2$ twice and writes $y=Ae^{2x}+Be^{2x}$. Why is this incomplete?

:::

### Your Turn

**6.3-Y1.** Find the general solution of $3\,y''-5\,y'-2\,y=0$.

**6.3-Y2.** Find the general solution of $y''-2\,y'+10\,y=0$.

### Independent Practice

**6.3-P1.** Find the general solution of $y''-16\,y=0$, giving two equivalent forms using exponential and hyperbolic functions. **[4]**

**6.3-P2.** Write a complementary function for a first-order homogeneous equation with auxiliary root $-\frac32$, and state a corresponding equation with integer coefficients. **[2]**

**6.3-P3.** The equation is $9\,y''-12\,y'+4\,y=0$. Find its general solution and explain why two distinct exponential terms cannot be used. **[4]**

**6.3-P4.** Determine the constants $b,c$ for which $y''+by'+cy=0$ has complementary function $e^{-2x}(A\cos5x+B\sin5x)$. **[4]**

**6.3-P5.** Find the general real solution of $y''+9\,y=0$. State its period for any nonzero solution. **[4]**

**6.3-P6.** Show directly that $xe^{-2x}$ is a solution of $y''+4y'+4y=0$. Hence give the general solution. **[4]**

## Lesson 6.4: Polynomial and exponential particular integrals

**Learning goals.** Explain why the general solution is CF + PI, select complete polynomial and exponential trials and determine their coefficients.

### Separate the homogeneous part from the forcing term

For $ay''+by'+cy=f(x)$, the complementary function (CF) is the general solution when $f(x)=0$. A particular integral (PI) is any one solution of the original equation. If $y_c$ is homogeneous and $y_p$ satisfies the original equation, substituting $y_c+y_p$ gives $0+f(x)$. Conversely, the difference of any two solutions of the original linear equation is homogeneous. Thus
$$\boxed{\text{GS}=\text{CF}+\text{PI}}.$$
This reasoning also applies to first-order linear equations. The PI contains no arbitrary integration constants; all free constants belong to the CF. A particular solution is obtained only after the specified conditions have been applied to the general solution.

### Select the initial trial

| Right-hand side | Initial PI trial (when there is no overlap with CF) |
|---|---|
| Constant $k$ | $p$ |
| $ax+b$ | $px+q$ |
| $ax^2+bx+c$ | $px^2+qx+r$ |
| $ke^{hx}$ | $pe^{hx}$ |

Include every lower polynomial power, even if some coefficients of the given forcing are zero. Differentiation creates lower powers. For an exponential, each derivative retains the same exponential factor. Check the CF first: if the trial is already homogeneous, the method must be modified (Lesson 6.6).

![A particular integral fixes the forcing; adding homogeneous solutions produces the family of general solutions.](diagrams/cf_pi.svg){width=75%}

### Worked Example 6.4.1: Match a complete quadratic trial

Find the complementary function and a particular integral for $y''+3\,y'+2\,y=2 x^{2} + 8 x + 5$. Hence state the general solution.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 3 m + 2=0$; the roots are $-2$, $-1$. Thus $y_c=A e^{- 2 x} + B e^{- x}$.

**PI.** Use $y_p=p x^{2} + q x + r$ (after checking the CF). $$y_p'=2 p x + q$$

$$y_p''=2 p$$

Substitution gives

$$2 p x^{2} + 6 p x + 2 p + 2 q x + 3 q + 2 r=2 x^{2} + 8 x + 5$$

Comparing coefficients gives $p=1$, $q=1$, $r=0$. Therefore $y_p=x^{2} + x$.

**GS.** $\boxed{y=A e^{- 2 x} + B e^{- x} + x^{2} + x}$.

### Worked Example 6.4.2: Use the common exponential factor

Obtain the general solution of $2\,y''-3\,y'+y=6 e^{- x}$.

**Solution.**

**CF.** The auxiliary equation is $2 m^{2} - 3 m + 1=0$; the roots are $\frac{1}{2}$, $1$. Thus $y_c=A e^{\frac{x}{2}} + B e^{x}$.

**PI.** Use $y_p=p e^{- x}$ (after checking the CF). $$y_p'=- p e^{- x}$$

$$y_p''=p e^{- x}$$

Substitution gives

$$6 p e^{- x}=6 e^{- x}$$

Comparing coefficients gives $p=1$. Therefore $y_p=e^{- x}$.

**GS.** $\boxed{y=A e^{\frac{x}{2}} + B e^{x} + e^{- x}}$.

### Worked Example 6.4.3: A first-order equation using CF and PI

Use the CF and PI method to solve $2\,y'+3\,y=6 x + 7$. Check that the solution contains just one arbitrary constant.

**Solution.**

**CF.** The auxiliary equation is $2 m + 3=0$; the root is $- \frac{3}{2}$. Thus $y_c=A e^{- \frac{3 x}{2}}$.

**PI.** Use $y_p=p x + q$ (after checking the CF). $$y_p'=p$$

Substitution gives

$$3 p x + 2 p + 3 q=6 x + 7$$

Comparing coefficients gives $p=2$, $q=1$. Therefore $y_p=2 x + 1$.

**GS.** $\boxed{y=A e^{- \frac{3 x}{2}} + 2 x + 1}$.

::: {.tipbox title="Exam tip"}

Show the trial, its derivatives and the coefficient comparison. A final answer alone does not demonstrate the required method. Use different letters for the arbitrary constants ($A,B$) and the trial coefficients ($p,q,r$).

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

For $y''+4y'+3y=x^2$, why is $y_p=px^2$ not a suitable trial?

:::

### Your Turn

**6.4-Y1.** Find the general solution of $y''+2\,y'-3\,y=6 x - 1$.

**6.4-Y2.** Find the general solution of $y''+5\,y'+6\,y=12 e^{x}$.

### Independent Practice

**6.4-P1.** Find a PI and hence the general solution of $y''-y'-2\,y=8 x^{2} - 4 x + 1$. **[6]**

**6.4-P2.** Determine the general solution of $y'-2\,y=3 e^{- x}$ using CF and PI. **[4]**

**6.4-P3.** Given that $y_p=ke^{4x}$ is a particular integral of $y''+3y'+2y=15e^{4x}$, find $k$. Hence give the general solution. **[5]**

**6.4-P4.** Determine $a,b$ such that $x+2$ is a particular integral of $y''+ay'+by=4x+5$. Find the general solution. **[6]**

**6.4-P5.** State a suitable trial function for $y''+4\,y=20$ and obtain the general solution. **[4]**

**6.4-P6.** A student adds $Ce^{-x}$ to the PI of $y''+3y'+2y=e^{2x}$. Explain why this extra term is unnecessary and obtain a PI. **[3]**

## Lesson 6.5: Trigonometric and combined particular integrals

**Learning goals.** Choose a sine-cosine trial, use coefficient comparison and exploit linearity for several forcing terms.

### Why both sine and cosine appear

The derivative of $\cos kx$ is $-k\sin kx$ and the derivative of $\sin kx$ is $k\cos kx$. Therefore a single sine or cosine trial usually creates an unwanted component. For either of these forcing functions, try
$$y_p=p\cos kx+q\sin kx.$$
Then $y_p'=-kp\sin kx+kq\cos kx$ and $y_p''=-k^2(p\cos kx+q\sin kx)$. Substitution into $ay''+by'+cy$ gives
$$\begin{aligned}
&[(c-ak^2)p+bkq]\cos kx\\
&\qquad+[(c-ak^2)q-bkp]\sin kx.
\end{aligned}$$
Compare the two coefficients. If the right side contains only a sine, its cosine coefficient is zero, not an unknown to omit. The actual value of $p$ or $q$ may be zero after solving. If the trial overlaps the CF, see Lesson 6.6.

### Several terms on the right-hand side

If $y_{p1}$ and $y_{p2}$ produce $f_1$ and $f_2$ respectively, their sum produces $f_1+f_2$. This is linearity. You may find each PI separately or fit a combined trial and match all coefficients. Add the CF only once.

![Differentiation exchanges sine and cosine, so both normally belong in the trial.](diagrams/trig_cycle.svg){width=75%}

### Worked Example 6.5.1: Find both trigonometric coefficients

Determine a particular integral of $y''+2\,y'+2\,y=5 \cos{\left(2 x \right)}$ and hence its general solution.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 2 m + 2=0$; the roots are $-1 - i$, $-1 + i$. Thus $y_c=\left(A \cos{\left(x \right)} + B \sin{\left(x \right)}\right) e^{- x}$.

**PI.** Use $y_p=p \cos{\left(2 x \right)} + q \sin{\left(2 x \right)}$ (after checking the CF). $$y_p'=- 2 p \sin{\left(2 x \right)} + 2 q \cos{\left(2 x \right)}$$

$$y_p''=- 4 \left(p \cos{\left(2 x \right)} + q \sin{\left(2 x \right)}\right)$$

Substitution gives

$$- 4 p \sin{\left(2 x \right)} - 2 p \cos{\left(2 x \right)} - 2 q \sin{\left(2 x \right)} + 4 q \cos{\left(2 x \right)}=5 \cos{\left(2 x \right)}$$

Comparing coefficients gives $p=- \frac{1}{2}$, $q=1$. Therefore $y_p=\sin{\left(2 x \right)} - \frac{\cos{\left(2 x \right)}}{2}$.

**GS.** $\boxed{y=\left(A \cos{\left(x \right)} + B \sin{\left(x \right)}\right) e^{- x} + \sin{\left(2 x \right)} - \frac{\cos{\left(2 x \right)}}{2}}$.

### Worked Example 6.5.2: Combine a polynomial and an exponential

Find the general solution of $y''+3\,y'+2\,y=4 x + 10 e^{x} - 1$, using the linearity of the equation.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 3 m + 2=0$; the roots are $-2$, $-1$. Thus $y_c=A e^{- 2 x} + B e^{- x}$.

**PI.** Use $y_p=p e^{x} + q x + r$ (after checking the CF). $$y_p'=p e^{x} + q$$

$$y_p''=p e^{x}$$

Substitution gives

$$6 p e^{x} + 2 q x + 3 q + 2 r=4 x + 10 e^{x} - 1$$

Comparing coefficients gives $p=\frac{5}{3}$, $q=2$, $r=- \frac{7}{2}$. Therefore $y_p=2 x + \frac{5 e^{x}}{3} - \frac{7}{2}$.

**GS.** $\boxed{y=A e^{- 2 x} + B e^{- x} + 2 x + \frac{5 e^{x}}{3} - \frac{7}{2}}$.

### Worked Example 6.5.3: Use a supplied nonstandard trial

For $y''+2y'+5y=8e^x\cos x+4e^x\sin x$, a particular integral has the form $e^x(p\cos x+q\sin x)$. Find $p,q$ and state the general solution.

**Solution.**

The auxiliary equation $m^2+2m+5=0$ has roots $-1\pm2i$, so $y_c=e^{-x}(A\cos2x+B\sin2x)$. With the given trial,
$$y_p'=e^x[(p+q)\cos x+(q-p)\sin x],$$
$$y_p''=e^x[2q\cos x-2p\sin x].$$
On substitution and division by $e^x$, the coefficients are $7p+4q=8$ and $-4p+7q=4$. Solving gives $p=\frac{40}{65}=\frac8{13}$, $q=\frac{60}{65}=\frac{12}{13}$. Hence
$$\boxed{y=e^{-x}(A\cos2x+B\sin2x)+\frac{e^x}{13}(8\cos x+12\sin x)}.$$
The trial was supplied because it is not one of the three standard forms in isolation.

![Separate forcing components can be solved independently and added: a sinusoidal PI plus a constant PI.](diagrams/combined_pi.svg){width=70%}

### Stop and Think

::: {.keybox title="Think before revealing"}

The RHS is $3\sin4x$. Should the cosine coefficient in the trial be set to zero before substitution?

:::

### Your Turn

**6.5-Y1.** Find the general solution of $y''+y'+2\,y=3 \sin{\left(x \right)}$.

**6.5-Y2.** Find the general solution of $y''+2\,y'+5\,y=2 \cos{\left(x \right)} + 5$.

### Independent Practice

**6.5-P1.** Find a PI and hence solve $y''-2\,y'+5\,y=7 \sin{\left(3 x \right)}$. **[6]**

**6.5-P2.** Determine the general real solution of $y''+y=6 \sin{\left(2 x \right)} + 3 \cos{\left(2 x \right)}$. **[5]**

**6.5-P3.** Obtain the general solution of the first-order equation $y'+2\,y=3 \cos{\left(x \right)}$ by CF + PI. **[5]**

**6.5-P4.** Find the general solution of $y''+3\,y'+2\,y=4 x + 2 \sin{\left(x \right)} + 7$. You may determine the polynomial and trigonometric parts of the PI separately. **[7]**

**6.5-P5.** Without finding the coefficients, state suitable PI trials for (a) $y''+y'+2y=x^2+\cos3x$ and (b) $y''-y'+y=e^{2x}-\sin x$. Explain why the trials do not overlap the CF. **[4]**

**6.5-P6.** The function $2\cos x-\sin x$ is a PI of $y''+ay'+3y=2\cos x-6\sin x$. Find $a$. **[3]**

## Lesson 6.6: Failure cases and modified trial functions

**Learning goals.** Recognise overlap with the complementary function, explain failed trials and use supplied modified trials with x or x squared.

### Why a standard trial can fail

A particular integral must generate the nonzero forcing when substituted. If a proposed trial is a term in the CF, it instead gives zero. The equation for its coefficient becomes inconsistent. This is why finding the CF before choosing the PI matters.

For an exponential forcing $ke^{hx}$, inspect the multiplicity of $h$ in the auxiliary polynomial:

| Occurrence of $h$ | Suitable modified trial |
|---|---|
| Not a root | $pe^{hx}$ |
| Simple root | $pxe^{hx}$ |
| Repeated root | $px^2e^{hx}$ |

For a sine/cosine forcing, if the roots include $\pm ik$, the two standard trigonometric terms lie in the CF. A suitable trial is $x(p\cos kx+q\sin kx)$. For a polynomial, the analogous overlap occurs at the root $0$; multiply a full polynomial trial by $x$ or $x^2$ as needed. In an examination, nonstandard trial forms may be given. You must be able to differentiate them and find the coefficients, not memorise an operator calculus.

![Check the auxiliary roots before fitting a trial. A failed trial gives zero, not the forcing.](diagrams/trial_flow.svg){width=90%}

### Worked Example 6.6.1: A simple exponential overlap

Find the general solution of $y''+3y'+2y=5e^{-x}$. Explain why $pe^{-x}$ is not a suitable particular integral.

**Solution.**

The auxiliary roots are $-1,-2$, giving $y_c=Ae^{-x}+Be^{-2x}$. The trial $pe^{-x}$ is homogeneous. Instead take $y_p=pxe^{-x}$. Then
$$y_p'=p(1-x)e^{-x},\qquad y_p''=p(x-2)e^{-x}.$$
Substitution gives $pe^{-x}=5e^{-x}$, hence $p=5$. Therefore
$$\boxed{y=Ae^{-x}+Be^{-2x}+5xe^{-x}}.$$
The extra factor $x$ makes the trial independent of the CF.

![A multiple of e^{-x} stays homogeneous; multiplying by x creates a distinct trial shape.](diagrams/simple_overlap.svg){width=70%}

### Worked Example 6.6.2: A repeated exponential overlap

Given that $y_p=kx^2e^{-3x}$ is a PI of $y''+6y'+9y=8e^{-3x}$, find $k$ and the general solution.

**Solution.**

The auxiliary polynomial is $(m+3)^2$, so both $e^{-3x}$ and $xe^{-3x}$ are homogeneous solutions. For the given trial,
$$y_p'=k(2x-3x^2)e^{-3x},$$
$$y_p''=k(2-12x+9x^2)e^{-3x}.$$
Substitution gives $2ke^{-3x}=8e^{-3x}$, so $k=4$.
$$\boxed{y=(A+Bx+4x^2)e^{-3x}}.$$
Both homogeneous terms are still required.

![Repeated overlap: the shapes e^{-3x} and xe^{-3x} are already in the CF; the x-squared trial is new.](diagrams/double_overlap.svg){width=70%}

### Worked Example 6.6.3: Trigonometric overlap

The equation $y''+9y=12\cos3x$ has a PI of the form $kx\sin3x$. Find $k$ and the general solution.

**Solution.**

The auxiliary roots are $\pm3i$, so $y_c=A\cos3x+B\sin3x$. The given trial has derivatives
$$y_p'=k\sin3x+3kx\cos3x,$$
$$y_p''=6k\cos3x-9kx\sin3x.$$
Thus $y_p''+9y_p=6k\cos3x$. Hence $k=2$ and
$$\boxed{y=A\cos3x+B\sin3x+2x\sin3x}.$$
For a general forcing involving both sine and cosine, use the two modified trial terms and match coefficients.

![The x sin(3x) particular integral has a growing envelope. This is not the same as a bounded homogeneous oscillation.](diagrams/resonance.svg){width=75%}

### Stop and Think

::: {.keybox title="Think before revealing"}

For $y''-2y'+y=3e^x$, a student uses $pxe^x$. Will it work?

:::

### Your Turn

**6.6-Y1.** Explain the overlap and obtain the general solution of $y''-y'-2\,y=9 e^{2 x}$.

**6.6-Y2.** Given the trial $y_p=px\cos2x$, determine the general solution of $y''+4\,y=8 \sin{\left(2 x \right)}$.

### Independent Practice

**6.6-P1.** Find the general solution of $y''+4\,y'+4\,y=10 e^{- 2 x}$, using $y_p=px^2e^{-2x}$. **[6]**

**6.6-P2.** A PI of $y''+16\,y=8 \sin{\left(4 x \right)} + 20 \cos{\left(4 x \right)}$ has the form $x(p\cos4x+q\sin4x)$. Find both coefficients and the general solution. **[6]**

**6.6-P3.** Find the general solution of $y''+2\,y'=6 x + 1$. Explain why the usual linear polynomial trial must be modified. **[6]**

**6.6-P4.** For $y''=2 x$, verify that a cubic term can be used as a PI and find the general solution. **[3]**

**6.6-P5.** Show how to modify an exponential trial to solve $y'-3\,y=4 e^{3 x}$. **[4]**

**6.6-P6.** The auxiliary equation of a second-order ODE is $(m+2)(m-4)=0$. State a suitable PI trial for each forcing: (a) $e^{-2x}$, (b) $e^{4x}+x$, (c) $\cos2x$. Do not find the coefficients. **[3]**

## Lesson 6.7: Initial and boundary conditions

**Learning goals.** Use the complete general solution to fit conditions at one or more points, verify the solution and solve inverse problems.

### Two constants require two independent conditions

An initial condition specifies a value at a given independent-variable value, often $y(0)$ and $y'(0)$. Boundary conditions can be at different points, such as $y(0)$ and $y(1)$. Substitute into the general solution and, if necessary, its derivative. Solve the resulting simultaneous equations. The conditions must determine the constants independently; Cambridge usually supplies data that identify a particular solution. If the equations are dependent, do not invent a unique answer.

For $y=y_c+y_p$, the derivative used in the conditions is $y'=y_c'+y_p'$. Using conditions only on the CF is generally incorrect. The PI may contribute to the value or the slope at the initial point. For transformed equations, convert both the value and derivative conditions (Lessons 6.10–6.11).

![An initial value fixes a point; an initial derivative fixes the tangent at that point.](diagrams/conditions_tangent.svg){width=75%}

### Worked Example 6.7.1: Conditions on the complete solution

Find the general solution of $y''+3\,y'+2\,y=4$. Find the particular solution satisfying $y(0)=3$ and $y'(0)=-4$.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 3 m + 2=0$; the roots are $-2$, $-1$. Thus $y_c=A e^{- 2 x} + B e^{- x}$.

**PI.** Use $y_p=p$ (after checking the CF). $$y_p'=0$$

$$y_p''=0$$

Substitution gives

$$2 p=4$$

Comparing coefficients gives $p=2$. Therefore $y_p=2$.

**GS.** $\boxed{y=A e^{- 2 x} + B e^{- x} + 2}$. 

**Conditions.** Apply the data to the complete solution, using $y'=- 2 A e^{- 2 x} - B e^{- x}$. This gives $A + B - 1=0$, $- 2 A - B + 4=0$, so $A=3$, $B=-2$. Therefore $$y = 2 - 2 e^{- x} + 3 e^{- 2 x}$$

### Worked Example 6.7.2: Conditions with a repeated root

Obtain the general solution of $y''+4\,y'+4\,y=0$. Find the particular solution satisfying $y(0)=2$ and $y(1)=0$.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 4 m + 4=0$; the roots are $-2$, $-2$. Thus $y_c=\left(A + B x\right) e^{- 2 x}$.

**GS.** $\boxed{y=\left(A + B x\right) e^{- 2 x}}$. 

**Conditions.** Apply the data to the complete solution. This gives $A - 2=0$, $\frac{A + B}{e^{2}}=0$, so $A=2$, $B=-2$. Therefore $$y = \left(2 - 2 x\right) e^{- 2 x}$$

![A boundary condition can constrain the curve at two different x-values.](diagrams/boundary.svg){width=70%}

### Worked Example 6.7.3: An initial slope in an oscillatory solution

Solve $y''+2\,y'+5\,y=5$. Find the particular solution satisfying $y(0)=2$ and $y'(0)=3$.

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 2 m + 5=0$; the roots are $-1 - 2 i$, $-1 + 2 i$. Thus $y_c=\left(A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}\right) e^{- x}$.

**PI.** Use $y_p=p$ (after checking the CF). $$y_p'=0$$

$$y_p''=0$$

Substitution gives

$$5 p=5$$

Comparing coefficients gives $p=1$. Therefore $y_p=1$.

**GS.** $\boxed{y=\left(A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}\right) e^{- x} + 1}$. 

**Conditions.** Apply the data to the complete solution, using $y'=e^{-x}[(2B-A)\cos2x-(2A+B)\sin2x]$. This gives $A - 1=0$, $- A + 2 B - 3=0$, so $A=1$, $B=2$. Therefore $$y = \left(2 \sin{\left(2 x \right)} + \cos{\left(2 x \right)}\right) e^{- x} + 1$$

![The value and slope determine the amplitude and phase of the transient oscillation.](diagrams/initial_osc.svg){width=72%}

### Stop and Think

::: {.keybox title="Think before revealing"}

The GS is $y=Ae^{-x}+Be^{-2x}+3x+2$. What equations for $A,B$ follow from $y(0)=4$ and $y'(0)=0$?

:::

### Your Turn

**6.7-Y1.** Find the general solution of $y''+9\,y=0$. Find the particular solution satisfying $y(0)=1$ and $y'(0)=6$.

**6.7-Y2.** Find the general solution of $y''-2\,y'+y=4$. Find the particular solution satisfying $y(0)=0$ and $y'(0)=3$.

### Independent Practice

**6.7-P1.** Find the general solution of $2\,y''+5\,y'+2\,y=2 x + 1$. Find the particular solution satisfying $y(0)=1$ and $y'(0)=0$. **[8]**

**6.7-P2.** Solve $y''+4\,y=0$ subject to the stated boundary conditions. Find the particular solution satisfying $y(0)=1$ and $y(\frac{\pi}{4})=2$. **[5]**

**6.7-P3.** For $y''+2\,y'+y=3 e^{- x}$, use the trial $y_p=px^2e^{-x}$ to obtain the general solution. Find the particular solution satisfying $y(0)=2$ and $y'(0)=-1$. **[8]**

**6.7-P4.** A solution of $y''+5y'+6y=0$ has $y(0)=2$ and $y'(0)=k$. Given that its $e^{-2x}$ term is absent, determine $k$ and the solution. **[4]**

**6.7-P5.** For $y''+y=0$ the conditions are $y(0)=1$ and $y(\pi)=-1$. Explain why they do not determine a unique solution. **[3]**

**6.7-P6.** Find the solution of $y''-3\,y'+2\,y=1$ satisfying the two stated values. Find the particular solution satisfying $y(0)=0$ and $y(\ln{\left(2 \right)})=1$. **[7]**

## Lesson 6.8: Mathematical models and long-term behaviour

**Learning goals.** Form and solve simple models; interpret limits, turning points, growing terms and oscillatory solutions in context.

### Read the solution, not only the equation

An exponential $e^{kt}$ decays for $k<0$ and grows for $k>0$. A polynomial times a decaying exponential still tends to zero. A nonzero sinusoid oscillates and does not have a limit. For $A\cos bt+B\sin bt$ with $b>0$, its amplitude is $R=\sqrt{A^2+B^2}$ and its period is $\frac{2\pi}{b}$. It can be written as $R\cos(bt-\phi)$ with $R\cos\phi=A$, $R\sin\phi=B$ (choose the correct quadrant). When multiplied by a decaying exponential, it has a decreasing envelope; when added to a constant, that constant becomes the limiting value. A decaying CF plus a periodic PI approaches a periodic function, not a single number.

In a model, define the dependent variable and independent variable, translate the rate statement, use initial data, then answer the question in the original units. To find a maximum, solve the equation for the derivative equal to zero and justify its nature. The numerical values must make sense in the given model's domain.

![Qualitatively different outcomes: decay to a constant, persistent periodic motion and exponential growth.](diagrams/longterm_types.svg){width=86%}

### Worked Example 6.8.1: A balance model with constant volume and input

A vessel contains 20 litres of well-mixed solution. Liquid enters and leaves at 4 litres per minute, and the incoming concentration is a constant 3 grams per litre. Initially there are 10 grams of dissolved substance in the vessel. Let $M$ be the mass in grams after $t$ minutes.
(a) Establish the differential equation for $M$. (b) Find $M(t)$. (c) Determine when $M=50$.

**Solution.**

The input rate is $4\times3=12$ grams per minute. The output concentration is $\frac{M}{20}$, so the output rate is $\frac M5$. Hence $M'+\frac15 M=12$. Using $I=e^{t/5}$ gives $(IM)'=12I$, hence $M=60+Ce^{-t/5}$. Since $M(0)=10$, $C=-50$.
$$\boxed{M=60-50e^{-t/5}}.$$
For $M=50$, $50e^{-t/5}=10$, so $e^{-t/5}=\frac15$ and $\boxed{t=5\ln5\text{ minutes}}$. The solution increases towards 60 grams and remains below it.

![A mass balance uses input mass per minute minus output mass per minute.](diagrams/tank.svg){width=80%}

![The mass approaches 60 grams; the intersection with M=50 identifies the requested time.](diagrams/mass_curve.svg){width=74%}

### Worked Example 6.8.2: A rising and falling quantity

Two quantities $u,v$ satisfy $u'=-2u$, $v'=u-v$, with $u(0)=8$, $v(0)=0$. Find $u,v$ and the maximum value of $v$ for $t\ge0$.

**Solution.**

Separation gives $u=8e^{-2t}$. Then $v'+v=8e^{-2t}$, so $(e^tv)'=8e^{-t}$ and $v=-8e^{-2t}+Ce^{-t}$. Using $v(0)=0$ yields $C=8$.
$$v=8(e^{-t}-e^{-2t}).$$
Differentiate: $v'=8e^{-t}(2e^{-t}-1)$. This is positive before $t=\ln2$ and negative afterwards. The maximum is attained at $t=\ln2$, and $v=8(\frac12-\frac14)=\boxed{2}$. This is a sequential pair of equations, solved one at a time, not a new systems method.

![The derivative changes sign at ln 2, so the maximum is global for t at least zero.](diagrams/rise_fall.svg){width=72%}

### Worked Example 6.8.3: Remove a growing component

A model satisfies $y''-y'-2y=4$. Initially $y(0)=3$ and $y'(0)=k$. Find the value of $k$ for which $y$ remains bounded as $t\to\infty$, where primes mean differentiation with respect to $t$. State the limiting value.

**Solution.**

The auxiliary polynomial $(m-2)(m+1)$ gives $y_c=Ae^{2t}+Be^{-t}$. A constant PI is $-2$. Thus $y=Ae^{2t}+Be^{-t}-2$. Boundedness requires $A=0$. Then $y(0)=3$ gives $B=5$ and $y'(0)=-5$. The required $k$ is $-5$, and the solution tends to $\boxed{-2}$.

![Only the particular choice of initial slope removes the positive exponential mode.](diagrams/bounded_mode.svg){width=73%}

### Worked Example 6.8.4: Describe an asymptotically periodic solution

A particular solution is $y=2+3\cos2t+4\sin2t+5e^{-t}$. Describe its behaviour for large $t$. State the amplitude, period and mean of the periodic function approached.

**Solution.**

The exponential term tends to zero, so the solution approaches $2+3\cos2t+4\sin2t$. Its amplitude is $\sqrt{3^2+4^2}=5$, its period is $\pi$ and its mean is 2. The limiting periodic curve ranges from $-3$ to 7. The original solution does not have a single limit because the oscillatory component persists.

![The solution approaches a periodic curve, not a fixed limiting value.](diagrams/periodic_approach.svg){width=78%}

### Stop and Think

::: {.keybox title="Think before revealing"}

Does $e^{-t}\cos5t$ have a limit? Does $2+\cos5t$ have a limit?

:::

### Your Turn

**6.8-Y1.** The temperature $T$ in degrees Celsius satisfies $T'=\frac14(20-T)$, $T(0)=60$. Find $T(t)$ and the exact time when $T=30$.

**6.8-Y2.** Write $4\cos3t-3\sin3t$ in amplitude-phase form and state its period.

### Independent Practice

**6.8-P1.** In a population model $N'=240-3N$, $N(0)=20$. Find $N(t)$ and the time at which it reaches 95 percent of its limiting value. **[6]**

**6.8-P2.** A model is $y''+4y'+4y=12$ with $y(0)=1$, $y'(0)=0$. Find $y$ and describe its long-term behaviour. **[7]**

**6.8-P3.** The displacement $s$ satisfies $s''+4s=0$, $s(0)=3$, $s'(0)=8$. Obtain $s$ and find its greatest value and the first time at which it is attained for $t\ge0$. **[6]**

**6.8-P4.** Given $y''-4y'+3y=6$ with $y(0)=1$, show that no choice of $y'(0)$ makes $y$ bounded as $t\to\infty$. **[5]**

**6.8-P5.** A container has fixed volume 50 litres. Fresh water enters at 5 litres per minute and leaves at the same rate. Initially it contains 25 grams of solute. Show that its concentration falls below $0.1$ grams per litre for $t>10\ln5$. **[5]**

**6.8-P6.** A solution is $y=t^2+e^{-t}(\cos t-2\sin t)$. Show that $y-t^2\to0$ and explain why $y$ itself does not tend to zero. **[3]**

## Lesson 6.9: Substitutions in first-order equations

**Learning goals.** Use a supplied substitution, reduce the equation to separable variables or a linear equation, and recover all admissible solutions.

### Substitute in the equation, not only in the answer

A useful substitution can turn a nonlinear equation into a simpler one. The first action is to differentiate the given relation. Then remove every occurrence of the old dependent variable or its derivative, solve the new equation, and change back to the original variables.

| Given substitution | Derivative to use |
|---|---|
| $y=xu$, $x\ne0$ | $y'=u+xu'$ |
| $u=ax+by$, $b\ne0$ | $u'=a+by'$ |
| $u=\frac1y$, $y\ne0$ | $u'=-\frac{y'}{y^2}$ |
| $u=e^y$ | $u'=e^yy'=uy'$ |

For an equation $y'=F(\frac yx)$, the ratio substitution $y=xu$ gives $xu'=F(u)-u$. This is separable. If $F(u)-u=0$ has admissible real roots, they give constant solutions for $u$ (straight-line solutions for $y$); dividing by this expression can lose them. Similarly, check any solution excluded by a reciprocal substitution separately. The syllabus focuses on using a given substitution; recognising these simple patterns is useful but not a requirement to invent arbitrary transformations.

![For y=xu, the value of u is the gradient of the ray from the origin to the point (x,y).](diagrams/ratio_geometry.svg){width=72%}

### Worked Example 6.9.1: A ratio substitution with a lost solution

For $x>0$, use $y=xu$ to find the general solution of
$$y'=\frac yx+\frac{y^2}{x^2}.$$

**Solution.**

Since $y'=u+xu'$, the right side becomes $u+u^2$. Cancel $u$ to get $xu'=u^2$. If $u=0$, then $y=0$ is a solution. Otherwise,
$$\frac{\mathrm du}{u^2}=\frac{\mathrm dx}{x},\qquad -\frac1u=\ln x+C.$$
With $u=\frac yx$, we obtain
$$\boxed{y=-\frac{x}{\ln x+C}},$$
where the denominator is nonzero. Together with $y=0$, this describes the solutions on their valid intervals.

![The denominator vanishes at a finite positive value of $x$; $y=0$ is a separate solution.](diagrams/ratio_solution.svg){width=74%}

### Worked Example 6.9.2: A linear combination of variables

Use $u=x+y$ to solve $y'=(x+y)^2$, given $y(0)=0$.

**Solution.**

Differentiate: $u'=1+y'=1+u^2$. Separate and integrate:
$$\int\frac{\mathrm du}{1+u^2}=\int\mathrm dx,\qquad \tan^{-1}u=x+C.$$
The initial condition gives $u(0)=0$, so $C=0$. Then $u=\tan x$ and
$$\boxed{y=\tan x-x},\qquad -\frac\pi2<x<\frac\pi2.$$
The interval containing the initial point ends at the first vertical asymptotes.

### Worked Example 6.9.3: A reciprocal that produces a linear equation

Use $u=\frac1y$ to solve $y'=2y-y^2$, with $y(0)=1$.

**Solution.**

For $y\ne0$, $u'=-\frac{y'}{y^2}=-2u+1$. This is linear, and with $I=e^{2x}$,
$$(e^{2x}u)'=e^{2x},\qquad u=\frac12+Ce^{-2x}.$$
Since $u(0)=1$, $C=\frac12$. Return to $y$:
$$\boxed{y=\frac2{1+e^{-2x}}}.$$
The original equation also has the constant solution $y=0$, but that does not meet the given initial condition.

![The reciprocal variable is linear; taking its reciprocal recovers the nonlinear solution approaching 2.](diagrams/reciprocal_solution.svg){width=78%}

### Stop and Think

::: {.keybox title="Think before revealing"}

When separating $xu'=u(u-2)$, what constant solutions in u must be checked before dividing?

:::

### Your Turn

**6.9-Y1.** Use $y=xu$ to solve $y'=\frac{y^2+x^2}{xy}$ for $x>0,y>0$, given $y(1)=2$.

**6.9-Y2.** Using $u=2x-y$, find $y$ if $y'=2-3(2x-y)$ and $y(0)=1$.

### Independent Practice

**6.9-P1.** Use $u=e^y$ to solve $y'=2e^{-y}-3$, subject to $y(0)=\ln2$. State the limiting value of $y$ as $x\to\infty$. **[7]**

**6.9-P2.** Given $y'=2\frac yx-\frac{y^2}{x^2}$ for $x>0$, use $y=xu$ to obtain a separable equation. Find its general solution, including constant-ratio cases. **[7]**

**6.9-P3.** Show that $u=x+2y$ reduces $y'=\frac12(\cos(x+2y)-1)$ to a separable equation. Find the solution satisfying $y(0)=0$, using $\int\sec u\,\mathrm du=\ln|\sec u+\tan u|+C$. **[7]**

**6.9-P4.** Use $u=y^{-1}$, where $y>0$, to solve $y'=3y-2y^2$ and determine the solution with $y(0)=3$. **[6]**

**6.9-P5.** A student uses $u=xy$ in $xy'+y=2xy$. They write $u'=xy'$ and obtain a different equation. Correct their derivative and find the general solution for $x>0$. **[4]**

**6.9-P6.** Using $u=x-y$, solve $y'=1-(x-y)$ given $y(1)=0$. Express your answer in the original variables and verify the initial condition. **[5]**

## Lesson 6.10: Changing the dependent variable

**Learning goals.** Transform first and second derivatives for a supplied dependent-variable substitution, apply conditions to the transformed equation, and choose the correct inverse branch.

### Change the dependent variable while keeping x fixed

There are two common patterns. If the substitution is a product $u=g(x)y$, then
$$u'=g'y+gy',\qquad u''=g''y+2g'y'+gy''.$$
If the substitution is $u=F(y)$, then the chain and product rules give
$$u'=F'(y)y',\qquad u''=F''(y)(y')^2+F'(y)y''.$$
In the original equation, look for the same groups of terms. Divide by any nonzero factor only on a valid interval. If $y$ is given as a function of $u$, you may instead differentiate that expression directly.

The initial condition for $u'$ is not generally the same as that for $y'$. Use the derivative of the substitution. For $u=y^2$ and $y(a)=b,y'(a)=c$, the transformed conditions are $u(a)=b^2$, $u'(a)=2bc$. When returning to $y$, choose the sign using the original data and any positivity requirement. A branch must remain valid on the solution interval.

![Transform the equation and its conditions together; solve for u and then return to y.](diagrams/dependent_flow.svg){width=89%}

### Worked Example 6.10.1: Remove variable coefficients with a product

For $x>0$, use $u=xy$ to show that
$$xy''+(2+3x)y'+(3+2x)y=4$$
reduces to a constant-coefficient equation. Hence find the general solution for $y$.

**Solution.**

Differentiate the substitution:
$$u'=y+xy',\qquad u''=2y'+xy''.$$
The left side of the given equation is
$$\begin{aligned}
&(xy''+2y')+3(xy'+y)+2xy\\
&\qquad=u''+3u'+2u.
\end{aligned}$$
The new equation is $u''+3u'+2u=4$. The roots are $-1,-2$ and the constant PI is 2. Hence $u=Ae^{-x}+Be^{-2x}+2$. Since $u=xy$,
$$\boxed{y=\frac{Ae^{-x}+Be^{-2x}+2}{x}}.$$
Do not leave the solution as a formula for $u$.

![An example member of the transformed solution family: multiplying y by x removes its singular factor.](diagrams/product_change.svg){width=75%}

### Worked Example 6.10.2: Convert nonlinear terms using a square

For $x\ge0$, $y>0$ satisfies
$$2yy''+2(y')^2+4yy'+y^2=4.$$
Using $u=y^2$, find the particular solution for $y(0)=1$, $y'(0)=1$.

**Solution.**

Since $u=y^2$, $u'=2yy'$ and $u''=2(y')^2+2yy''$. Substitution gives $u''+2u'+u=4$. The auxiliary equation $(m+1)^2=0$ gives CF $(A+Bx)e^{-x}$; the PI is 4.
$$u=4+(A+Bx)e^{-x}.$$
The transformed data are $u(0)=1$ and $u'(0)=2$. Therefore $4+A=1$, $B-A=2$, giving $A=-3,B=-1$. Thus
$$u=4-(3+x)e^{-x}.$$
This is positive for $x\ge0$ because it begins at 1 and $u'=(2+x)e^{-x}>0$. Select the positive square root:
$$\boxed{y=\sqrt{4-(3+x)e^{-x}}}.$$
The negative root does not meet $y(0)=1$.

![Both roots square to u, but the positive initial value selects the upper branch.](diagrams/square_branch.svg){width=76%}

### Worked Example 6.10.3: A square-root substitution with derivative data

Given $y>0$, use $u=\sqrt y$ to solve
$$2yy''-(y')^2+2yy'=4y^{3/2},$$
with $y(0)=4,y'(0)=0$, for $x\ge0$.

**Solution.**

Differentiate:
$$u'=\frac{y'}{2\sqrt y},\qquad u''=\frac{y''}{2\sqrt y}-\frac{(y')^2}{4y^{3/2}}.$$
Divide the given equation by $4y^{3/2}$ to obtain $u''+u'=1$. The roots are 0 and $-1$; a suitable PI is $x$, because the constant trial overlaps the CF. Thus $u=A+Be^{-x}+x$.

The transformed data are $u(0)=2$ and $u'(0)=0$. Then $A+B=2$, $1-B=0$; hence $A=B=1$. As $1+x+e^{-x}>0$ on the stated interval,
$$\boxed{y=(1+x+e^{-x})^2}.$$
Positivity of $u$ ensures that squaring does not introduce the wrong square-root branch.

### Stop and Think

::: {.keybox title="Think before revealing"}

For $u=y^3$, a student writes $u''=3y^2y''$. What term is missing?

:::

### Your Turn

**6.10-Y1.** Using $u=y^3$, transform $3y^2y''+6y(y')^2+6y^2y'+5y^3=0$ and obtain a general solution for $y$.

**6.10-Y2.** For $x>0$, put $y=xu$ in $x^2y''-2xy'+2y=6x^3$. Find the general solution.

### Independent Practice

**6.10-P1.** Let $u=xy$ for $x>0$. Show that $xy''+(2-x)y'-y=0$ becomes $u''-u'=0$. Find $y$ in terms of $x$. **[5]**

**6.10-P2.** For $y>0$, use $u=y^2$ to solve $2yy''+2(y')^2+9y^2=0$ given $y(0)=2$ and $y'(0)=0$. State an interval containing zero on which your answer is positive. **[7]**

**6.10-P3.** Use $u=e^y$ to transform $y''+(y')^2+3y'+2=6e^{-y}$ into a linear equation. Hence obtain the general solution. **[7]**

**6.10-P4.** Given $u=y^2$ and $y(1)=-3,y'(1)=2$, state the transformed conditions. If $u(x)=9-12(x-1)+4(x-1)^2$, determine the corresponding branch of $y$ near $x=1$. **[4]**

**6.10-P5.** For $x>0$, use $u=x^2y$ to solve $x^2y''+4xy'+2y=12x$. **[5]**

**6.10-P6.** A substitution $y=x^au$ is proposed for $x^2y''+4xy'+2y=x^3$ with $x>0$. Show that after dividing by $x^a$, the coefficient of $u'$ is $(2a+4)x$. Determine $a$ which removes it and find the resulting equation for $u$. **[6]**

## Lesson 6.11: Changing the independent variable

**Learning goals.** Use the chain rule twice, convert variable coefficients to constants, transform initial derivatives, and express solutions in the original variable.

### Two derivatives require two uses of the chain rule

Write $x=g(t)$ and $Y(t)=y(g(t))$. On an interval where $g'(t)\ne0$,
$$\frac{\mathrm dy}{\mathrm dx}=\frac{Y'}{g'},$$
$$\boxed{\frac{\mathrm d^2y}{\mathrm dx^2}=\frac{Y''}{(g')^2}-\frac{Y'g''}{(g')^3}}.$$
This follows by differentiating the first derivative with respect to $t$ and multiplying by $\frac{\mathrm dt}{\mathrm dx}=\frac1{g'}$. Here $Y'$ and $Y''$ mean derivatives with respect to $t$. The second derivative is not the ratio of the second derivatives of $Y$ and $g$.

### The logarithmic substitution

For $x=e^t$ ($x>0$), $g'=g''=x$, so
$$x\frac{\mathrm dy}{\mathrm dx}=Y',\qquad x^2\frac{\mathrm d^2y}{\mathrm dx^2}=Y''-Y'.$$
Consequently $ax^2y''+bxy'+cy=f(x)$ becomes $aY''+(b-a)Y'+cY=f(e^t)$. This is a constant-coefficient equation. The inverse is $t=\ln x$. To transform initial data $y(x_0)=y_0$, $y'(x_0)=s$, use $Y(t_0)=y_0$ and $Y'(t_0)=g'(t_0)s$ with $g(t_0)=x_0$.

![The change x=e^t maps multiplicative changes in x to equally spaced changes in t.](diagrams/log_axis.svg){width=77%}

### Worked Example 6.11.1: A logarithmic change of independent variable

Using $x=e^t$, reduce $x^2y''+3xy'-3y=x^2$, $x>0$, to an equation with constant coefficients. Hence solve for $y$.

**Solution.**

The new variable is $t=\ln x$. Use $xy'=Y'$ and $x^2y''=Y''-Y'$ to get
$$Y''+2Y'-3Y=e^{2t}.$$
The auxiliary roots are 1 and $-3$. For the PI try $pe^{2t}$; the coefficient is $(4+4-3)p=1$, hence $p=\frac15$. Therefore $Y=Ae^t+Be^{-3t}+\frac15e^{2t}$. Returning to $x$,
$$\boxed{y=Ax+\frac B{x^3}+\frac{x^2}{5}}.$$
Direct differentiation of this expression verifies the original equation.

![The same solution plotted against t and x. Exponential terms in t become power functions in x.](diagrams/log_solution.svg){width=88%}

### Worked Example 6.11.2: A reciprocal change with initial data

For $x>0$, use $t=\frac1x$ to solve
$$x^4y''+(2x^3-2x^2)y'+y=\frac1x,$$
given $y(1)=1$ and $y'(1)=0$.

**Solution.**

Since $\frac{\mathrm dt}{\mathrm dx}=-\frac1{x^2}$,
$$y'=-\frac{Y'}{x^2},\qquad y''=\frac{Y''}{x^4}+\frac{2Y'}{x^3}.$$
Substitution gives $Y''+2Y'+Y=t$. The auxiliary equation is $(m+1)^2=0$; with trial $pt+q$, compare coefficients to obtain PI $t-2$.
$$Y=(A+Bt)e^{-t}+t-2.$$
At $x=1$, $t=1$, the conditions become $Y(1)=1$ and $Y'(1)=0$. Hence $A+B=2e$ and $-Ae^{-1}+1=0$. Therefore $A=B=e$. Replacing $t$ by $\frac1x$,
$$\boxed{y=e^{1-\frac1x}\left(1+\frac1x\right)+\frac1x-2}.$$
The sign in $y'=-\frac{Y'}{x^2}$ matters when the specified initial slope is not zero.

### Worked Example 6.11.3: A square-root change and a nonzero initial slope

Using $x=t^2$, $t>0$, find the particular solution of $4xy''+2y'+9y=0$ for $x>0$, given $y(1)=2,y'(1)=3$.

**Solution.**

Here $\frac{\mathrm dx}{\mathrm dt}=2t$, giving
$$y'=\frac{Y'}{2t},\qquad y''=\frac{Y''}{4t^2}-\frac{Y'}{4t^3}.$$
Then $4xy''+2y'=Y''$, so $Y''+9Y=0$. The data become $Y(1)=2$ and $Y'(1)=6$. An efficient way to express the solution is
$$Y=A\cos(3(t-1))+B\sin(3(t-1)).$$
Thus $A=2,3B=6$, so $B=2$. Finally
$$\boxed{y=2\cos(3(\sqrt x-1))+2\sin(3(\sqrt x-1))}.$$
The shifted sine/cosine form is equivalent to the usual CF and simplifies conditions away from zero.

![The square-root reparameterisation changes the spacing between oscillations in x.](diagrams/sqrt_axis.svg){width=88%}

### Stop and Think

::: {.keybox title="Think before revealing"}

If $x=e^{2t}$, what is the relation between $Y'$ and $y'$? What is the relation between $Y''$, $y'$ and $y''$?

:::

### Your Turn

**6.11-Y1.** Using $x=e^t$ for $x>0$, solve $x^2y''-xy'+y=\ln x$.

**6.11-Y2.** With $t=\sqrt x$ for $x>0$, solve $4xy''+2y'=2$.

### Independent Practice

**6.11-P1.** Use $x=e^{2t}$ to transform $4x^2y''+6xy'-2y=x$ into a constant-coefficient equation. Find its general solution in terms of $x$. **[7]**

**6.11-P2.** For $x>0$, use $x=e^t$ to solve $x^2y''+xy'+4y=0$ subject to $y(1)=1$ and $y'(1)=4$. **[6]**

**6.11-P3.** Let $t=\frac2x$ with $x>0$. Show that $x^4y''+2x^3y'=4Y''$. Hence solve $x^4y''+2x^3y'=\frac1x$. **[7]**

**6.11-P4.** A student claims that for $x=t^3$, $t>0$, $y''=\frac{Y''}{9t^4}$. Find the correct expression for $y''$ and identify the missing operation. **[4]**

**6.11-P5.** For $x>0$, use $x=e^t$ to solve $x^2y''-xy'=4x^2$. Explain why a trial proportional to $e^{2t}$ fails in the transformed equation. **[7]**

**6.11-P6.** Under the substitution $x=\frac1t$, $t>0$, the original data are $y(2)=3$ and $y'(2)=5$. Determine the corresponding values of $t,Y,Y'$ and explain why the sign of the derivative changes. **[3]**

## Lesson 6.12: Mixed examination problems

**Learning goals.** Choose methods without a topic label, link parts of questions, show full mathematical working, and interpret the final solution.

### A decision process for unfamiliar questions

First identify the highest derivative, the role of each variable, and whether the equation is linear. If a substitution is specified, differentiate it and transform before deciding how to solve. For a first-order separable equation, separate on a valid interval. For a general first-order linear equation, use an integrating factor. For a constant-coefficient linear equation, build the CF and then the PI; check for overlap. Apply any conditions only after obtaining the general solution. End by returning to the requested variables, checking branches and interpreting the result.

Read the command words carefully. *State* usually requires the result; *show that* requires enough working to establish it; *hence* requires use of the earlier result. A supplied PI or substitution is a starting point, not a complete solution. The final practice contains original multi-part questions with suggested marks; the marks are illustrative and not official.

![A method-selection map for the required first- and second-order equations.](diagrams/decision_tree.svg){width=92%}

### Worked Example 6.12.1: Link an integrating factor to inverse hyperbolic integration

For $x>0$, $xy'+y=\sinh^{-1}x$.

(a) Show that $(xy)'=\sinh^{-1}x$. [1]

(b) Find the particular solution satisfying $y(1)=0$. [5]

**Solution.**

**(a)** The product rule gives $(xy)'=xy'+y$. Therefore the required derivative equals the right side.

**(b)** Integrate by parts with $v=x$, $u=\sinh^{-1}x$ and $u'=\frac1{\sqrt{1+x^2}}$:
$$xy=x\sinh^{-1}x-\int\frac{x}{\sqrt{1+x^2}}\,\mathrm dx$$
$$=x\sinh^{-1}x-\sqrt{1+x^2}+C.$$
The condition at $x=1$ gives $C=\sqrt2-\sinh^{-1}1$. Thus
$$\boxed{y=\sinh^{-1}x-\frac{\sqrt{1+x^2}-\sqrt2+\sinh^{-1}1}{x}}.$$
This links the integrating-factor method with the inverse-function integrals in Chapter 4.

### Worked Example 6.12.2: A complete nonhomogeneous problem

(a) Find the complementary function and a particular integral for $y''+2\,y'+10\,y=20 + 5 e^{- x}$. [6]

(b) Hence give the general solution. [1]

(c) Find the particular solution satisfying $y(0)=3$ and $y'(0)=-1$. [3]

**Solution.**

**CF.** The auxiliary equation is $m^{2} + 2 m + 10=0$; the roots are $-1 - 3 i$, $-1 + 3 i$. Thus $y_c=\left(A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}\right) e^{- x}$.

**PI.** Use $y_p=p e^{- x} + q$ (after checking the CF). $$y_p'=- p e^{- x}$$

$$y_p''=p e^{- x}$$

Substitution gives

$$9 p e^{- x} + 10 q=20 + 5 e^{- x}$$

Comparing coefficients gives $p=\frac{5}{9}$, $q=2$. Therefore $y_p=2 + \frac{5 e^{- x}}{9}$.

**GS.** $\boxed{y=\left(A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}\right) e^{- x} + 2 + \frac{5 e^{- x}}{9}}$. 

**Conditions.** Apply the data to the complete solution, using $y'=e^{-x}[(3B-A)\cos3x-(3A+B)\sin3x-\frac59]$. This gives $A - \frac{4}{9}=0$, $- A + 3 B + \frac{4}{9}=0$, so $A=\frac{4}{9}$, $B=0$. Therefore $$y = 2 + \frac{4 e^{- x} \cos{\left(3 x \right)}}{9} + \frac{5 e^{- x}}{9}$$

### Worked Example 6.12.3: Transform, solve, then select a branch

A positive function satisfies $2yy''+2(y')^2-4yy'=8$. Let $u=y^2$.

(a) Show that $u''-2u'=8$. [3]

(b) Given $y(0)=2$ and $y'(0)=1$, determine $y$ on the interval containing zero where it is positive. [6]

**Solution.**

**(a)** $u'=2yy'$, $u''=2yy''+2(y')^2$, hence the equation becomes $u''-2u'=8$.

**(b)** The auxiliary roots are 0 and 2. Use $u_p=px$ because a constant is already in the CF. Substitution gives $-2p=8$, so $p=-4$. Thus $u=A+Be^{2x}-4x$. The transformed conditions are $u(0)=4$, $u'(0)=4$. Therefore $A+B=4$, $2B-4=4$, giving $B=4,A=0$. Hence
$$\boxed{y=2\sqrt{e^{2x}-x}}.$$
The radicand is positive for all real $x$: if $x\le0$ this is immediate, and if $x>0$, $e^{2x}\ge1+2x>x$. The positive branch is selected by the data.

### Worked Example 6.12.4: Determine an unknown initial condition from behaviour

A solution satisfies $y''-2y'-3y=6\cos x$, $y(0)=2$.

(a) Find its general solution. [5]

(b) Find $y'(0)$ so that the solution approaches a periodic function for large positive $x$. State the amplitude of that periodic function. [4]

**Solution.**

**(a)** The roots of $(m-3)(m+1)=0$ give $y_c=Ae^{3x}+Be^{-x}$. Let $y_p=p\cos x+q\sin x$. Substitution gives $(-4p-2q)\cos x+(2p-4q)\sin x=6\cos x$. Thus $p=-\frac65$, $q=-\frac35$, and
$$y=Ae^{3x}+Be^{-x}-\frac65\cos x-\frac35\sin x.$$
**(b)** To approach a periodic function the growing term must vanish, so $A=0$. The value at zero gives $B=\frac{16}{5}$. Differentiating and evaluating gives $y'(0)=-\frac{16}5-\frac35=\boxed{-\frac{19}5}$. The amplitude is $\sqrt{\frac{36}{25}+\frac9{25}}=\boxed{\frac{3\sqrt5}{5}}$.

![The chosen initial slope removes the growing mode; the remaining exponential decays.](diagrams/mixed_periodic.svg){width=75%}

### Stop and Think

::: {.keybox title="Think before revealing"}

A question specifies $x=e^t$, but asks for $y$ in terms of $x$. At which stage should you use $t=\ln x$?

:::

### Your Turn

**6.12-Y1.** (a) Determine the CF and PI of $y''+4\,y'+5\,y=6 \sin{\left(x \right)}$. [6]

(b) Hence give the general solution. [1]

(c) Find the particular solution satisfying $y(0)=1$ and $y'(0)=-2$.

**6.12-Y2.** Use $u=xy$ to solve $xy''+(2+2x)y'+2y=6x$ for $x>0$. Give a general solution for $y$.

### Mixed Examination Practice

**6.12-P1.** A function satisfies $(x+1)y'+2y=3x+1$ for $x>-1$.

(a) Find an integrating factor for the standard form of the equation. [2]

(b) Find the general solution. [3]

(c) Determine the particular solution satisfying $y(0)=2$. [1]

**6.12-P2.** The equation is $y'+y\tanh x=2\sinh x$.

(a) Show that $\cosh x$ is an integrating factor. [2]

(b) Find the particular solution satisfying $y(0)=3$. [4]

(c) Show that $y-\cosh x$ tends to zero as $x\to\infty$. [1]

**6.12-P3.** The differential equation $y''+4y'+4y=4x^2+8x+6$ has a PI of the form $px^2+qx+r$.

(a) Find the complementary function. [2]

(b) Determine $p,q,r$ and state the general solution. [4]

(c) Given $y(0)=0$ and $y'(0)=1$, find the particular solution. [3]

**6.12-P4.** A first-order equation is $2y'-y=6\cos x$.

(a) State its complementary function and a suitable form for a PI. [2]

(b) Find the PI and hence the solution satisfying $y(0)=0$. [5]

(c) Explain whether this particular solution is bounded as $x\to\infty$. [1]

**6.12-P5.** Consider $y''-6y'+9y=4e^{3x}$.

(a) Explain why neither $pe^{3x}$ nor $pxe^{3x}$ can be a PI. [2]

(b) Given $y_p=px^2e^{3x}$, determine $p$ and the general solution. [4]

(c) Find the particular solution for which $y(0)=1$, $y'(0)=0$. [3]

**6.12-P6.** The equation $y''+4y=8\sin2x$ has a particular integral of the form $kx\cos2x$.

(a) Determine $k$ by substitution. [3]

(b) Obtain the general solution. [2]

(c) Find the solution with $y(0)=y'(0)=0$ and describe whether its amplitude remains bounded for $x\ge0$. [4]

**6.12-P7.** The quantity $M(t)$ is the mass of a substance in a well-mixed fixed-volume vessel of 40 litres. Liquid enters at 2 litres per minute with concentration 5 grams per litre; the same volume leaves. Initially $M=40$ grams.

(a) Establish a differential equation for $M$. [2]

(b) Solve it. [4]

(c) Find the time when $M=160$, and state the limiting concentration. [3]

**6.12-P8.** A positive function $y$ satisfies $yy'=x-y^2$. Let $u=y^2$.

(a) Derive a first-order equation for $u$. [2]

(b) Given $y(0)=1$, find $y$ in terms of $x$. [5]

(c) Verify the sign of the chosen branch at zero. [1]

**6.12-P9.** For $x>0$, a variable $y$ satisfies $x^2y''+4xy'+2y=x$.

(a) Using $x=e^t$, show that the equation becomes $Y''+3Y'+2Y=e^t$. [3]

(b) Solve the transformed equation. [4]

(c) Find $y$ in terms of $x$ if $y(1)=1$ and $y'(1)=0$. [3]

**6.12-P10.** Given $y>0$, a differential equation is $2yy''-(y')^2+4yy'+4y^2=0$.

(a) Using $u=\sqrt y$, show that $u''+2u'+u=0$. [4]

(b) Given $y(0)=4$, $y'(0)=0$, determine $y$ for $x\ge0$. [4]

(c) State the limiting value of $y$ as $x\to\infty$. [1]

**6.12-P11.** A model satisfies $y''+2y'+2y=4\sin x+6$.

(a) Determine its general solution. [6]

(b) Show that all solutions approach the same periodic function for large $x$. State its mean, amplitude and period. [3]

**6.12-P12.** The function $y=Ae^{-x}+Be^{2x}+kx$ is a general solution of a second-order linear constant-coefficient equation with leading coefficient 1.

(a) Deduce the homogeneous differential equation from the exponential terms. [2]

(b) Determine $k$ if the coefficient of $x$ on the right side of the full equation is 6, and state the constant term on that right side. [3]

(c) Given $y(0)=2$, find the initial derivative required so that $y-kx\to0$ as $x\to\infty$. [3]

## Revision Sheet

### MF19: what is supplied and what is not

MF19 (Pure Mathematics pp. 32–34 and Further Pure Mathematics pp. 35–36 within the syllabus) supplies the quadratic formula, compound-angle identities, standard derivatives, product and quotient rules, and standard integrals including integration by parts. It does **not** supply the integrating-factor formula, auxiliary equation method, complementary-function cases, or PI trial rules. Use any printed calculus results where permitted, but show derivations when requested.

### First-order linear equations

$$y'+P(x)y=Q(x),\qquad I=e^{\int P(x)\,\mathrm dx}.$$
$$ (Iy)'=IQ,\qquad y=\frac{\int IQ\,\mathrm dx+C}{I}.$$

Normalise, choose a factor, integrate, divide, apply conditions. Do not divide by zero. If a separable step excludes a constant solution, check it separately.

### Constant-coefficient equations

For $by'+cy=0$, the auxiliary equation is $bm+c=0$. For $ay''+by'+cy=0$, it is $am^2+bm+c=0$.

| Roots | CF |
|---|---|
| First-order root $m$ | $Ae^{mx}$ |
| Distinct real $m_1,m_2$ | $Ae^{m_1x}+Be^{m_2x}$ |
| Repeated root $m$ | $(A+Bx)e^{mx}$ |
| Complex conjugates $\alpha\pm i\beta$ | $e^{\alpha x}(A\cos\beta x+B\sin\beta x)$ |

The general solution is CF + PI. A PI is one solution of the inhomogeneous equation; a particular solution satisfies the stated conditions.

| RHS | Standard initial trial |
|---|---|
| Degree $n$ polynomial | Full polynomial of degree $n$ |
| $ke^{hx}$ | $pe^{hx}$ |
| $a\cos kx+b\sin kx$ | $p\cos kx+q\sin kx$ |

When a trial overlaps the CF, modify by $x$ for a simple root or $x^2$ for a repeated real root as appropriate. A supplied nonstandard trial must be differentiated and fitted. Use the complete GS before applying conditions. Keep $A,B$ distinct from fixed PI coefficients.

### Substitutions

$$u=g(x)y\quad\Rightarrow\quad u'=g'y+gy',\quad u''=g''y+2g'y'+gy''.$$
$$u=F(y)\quad\Rightarrow\quad u'=F'(y)y',\quad u''=F''(y)(y')^2+F'(y)y''.$$

For $x=g(t)$, $Y(t)=y(g(t))$,
$$y'=\frac{Y'}{g'},\qquad y''=\frac{Y''}{(g')^2}-\frac{Y'g''}{(g')^3}.$$
For $x=e^t$, $xy'=Y'$ and $x^2y''=Y''-Y'$. Convert initial data, solve the transformed equation, then recover the original variables and a valid branch.

### Interpretation and exam checklist

- Have I identified the order, variables and form of the equation?
- Did I show the integrating factor or the auxiliary equation and CF?
- Does the PI overlap the CF? Did I show its derivatives and coefficient comparison?
- Have I applied conditions to the complete solution, with the correct variable and derivative?
- Have I retained excluded constant solutions where appropriate, and respected the domain?
- Does my final answer use the original variables and answer the requested limit, time, maximum or periodic behaviour?

## Teacher solutions

Worked Examples already include complete explanations. The following solutions cover every Stop and Think, Your Turn and Independent Practice item, including the twelve mixed examination problems. Accept mathematically equivalent forms and valid alternative methods unless the question specifies a method. Suggested marks reflect the demands of each original question; they are not official Cambridge marks.

### Lesson 6.1: First-order differential equations and integrating factors

**Stop and Think.** Divide by 2: $y'+3y=2x$. The coefficient $P=3$, so $I=e^{3x}$, not $e^{6x}$.

**6.1-Y1.** **Standard form.**

$$y'-y=2 x$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=-1$; take $I=e^{- x}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(e^{- x}\,y\right)=- \left(- 2 x - 2\right) e^{- x} - 2 e^{- x}$$

$$e^{- x}\,y=C + \left(- 2 x - 2\right) e^{- x}$$

Therefore $\boxed{y=\left(C + \left(- 2 x - 2\right) e^{- x}\right) e^{x}}$.

**6.1-Y2.** **Standard form.**

$$y'+\frac{2}{x}\,y=x^{2}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{2}{x}$; take $I=x^{2}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(x^{2}\,y\right)=x^{4}$$

$$x^{2}\,y=C + \frac{x^{5}}{5}$$

Therefore $\boxed{y=\frac{C + \frac{x^{5}}{5}}{x^{2}}}$.

**6.1-P1.** **Standard form.**

$$y'+3\,y=6$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=3$; take $I=e^{3 x}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(e^{3 x}\,y\right)=6 e^{3 x}$$

$$e^{3 x}\,y=C + 2 e^{3 x}$$

Therefore $\boxed{y=\left(C + 2 e^{3 x}\right) e^{- 3 x}}$.

**6.1-P2.** $y'=3-2Ce^{-2x}$, so $y'+2y=3+6x$. The coefficients of $y'$ and $y$ depend at most on $x$; there are no nonlinear terms in $y$ or its derivatives.

**6.1-P3.** **Standard form.**

$$y'+\frac{4}{x}\,y=2 x$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{4}{x}$; take $I=x^{4}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(x^{4}\,y\right)=2 x^{5}$$

$$x^{4}\,y=C + \frac{x^{6}}{3}$$

Therefore $\boxed{y=\frac{C + \frac{x^{6}}{3}}{x^{4}}}$.

**6.1-P4.** $y'=4-2y$. Choose $I=e^{2x}$; $(e^{2x}y)'=4e^{2x}$, hence $y=2+Ce^{-2x}$. The constant solution is $y=2$ (take $C=0$).

**6.1-P5.** $I'=3I$ gives $k=3$. Then $(e^{3x}y)'=6e^x$, so $y=6e^{-2x}+Ce^{-3x}$.

**6.1-P6.** Divide by $x^3$: $x^{-2}y'-2x^{-3}y=1$. Integrate $(x^{-2}y)'=1$ to obtain $y=x^3+Cx^2$.

### Lesson 6.2: Further first-order equations

**Stop and Think.** $\int\tanh x\,\mathrm dx=\ln(\cosh x)$ since $\cosh x>0$. Hence $I=\cosh x$.

**6.2-Y1.** **Standard form.**

$$y'+\frac{2 x}{x^{2} + 1}\,y=1$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{2 x}{x^{2} + 1}$; take $I=x^{2} + 1$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(x^{2} + 1\,y\right)=x^{2} + 1$$

$$x^{2} + 1\,y=C + \frac{x^{3}}{3} + x$$

Therefore $\boxed{y=\frac{C + \frac{x^{3}}{3} + x}{x^{2} + 1}}$. Using the initial condition, $C=2$. Hence

$$y = \frac{\frac{x^{3}}{3} + x + 2}{x^{2} + 1}$$

**6.2-Y2.** **Standard form.**

$$y'+y=\sqrt{2} \sin{\left(x + \frac{\pi}{4} \right)}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=1$; take $I=e^{x}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(e^{x}\,y\right)=e^{x} \sin{\left(x \right)} + e^{x} \cos{\left(x \right)}$$

$$e^{x}\,y=C + e^{x} \sin{\left(x \right)}$$

Therefore $\boxed{y=\left(C + e^{x} \sin{\left(x \right)}\right) e^{- x}}$. Using the initial condition, $C=1$. Hence

$$y = \left(e^{x} \sin{\left(x \right)} + 1\right) e^{- x}$$

**6.2-P1.** **Standard form.**

$$y'+\tan{\left(x \right)}\,y=x \cos{\left(x \right)}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\tan{\left(x \right)}$; take $I=\frac{1}{\cos{\left(x \right)}}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(\frac{1}{\cos{\left(x \right)}}\,y\right)=x$$

$$\frac{1}{\cos{\left(x \right)}}\,y=C + \frac{x^{2}}{2}$$

Therefore $\boxed{y=\left(C + \frac{x^{2}}{2}\right) \cos{\left(x \right)}}$. Using the initial condition, $C=3$. Hence

$$y = \left(\frac{x^{2}}{2} + 3\right) \cos{\left(x \right)}$$

**6.2-P2.** **Standard form.**

$$y'+\frac{1}{\tanh{\left(x \right)}}\,y=\cosh{\left(x \right)}$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{1}{\tanh{\left(x \right)}}$; take $I=\sinh{\left(x \right)}$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(\sinh{\left(x \right)}\,y\right)=\sinh{\left(x \right)} \cosh{\left(x \right)}$$

$$\sinh{\left(x \right)}\,y=C + \frac{\cosh^{2}{\left(x \right)}}{2}$$

Therefore $\boxed{y=\frac{C + \frac{\cosh^{2}{\left(x \right)}}{2}}{\sinh{\left(x \right)}}}$. Using the initial condition, $C=\frac{11}{32}$. Hence

$$y = \frac{\frac{\cosh^{2}{\left(x \right)}}{2} + \frac{11}{32}}{\sinh{\left(x \right)}}$$

**6.2-P3.** **Standard form.**

$$y'+\frac{1}{x - 2}\,y=x$$

**Integrating factor.** $I=e^{\int P(x)\,\mathrm dx}$. Here $P(x)=\frac{1}{x - 2}$; take $I=x - 2$, since $I\ne0$ and $I'=PI$ on the interval.

**Integrate.** Multiplying the standard form by $I$ gives

$$\frac{\mathrm d}{\mathrm dx}\left(x - 2\,y\right)=x^{2} - 2 x$$

$$x - 2\,y=C + \frac{x^{3}}{3} - x^{2}$$

Therefore $\boxed{y=\frac{C + \frac{x^{3}}{3} - x^{2}}{x - 2}}$. Using the initial condition, $C=1$. Hence

$$y = \frac{\frac{x^{3}}{3} - x^{2} + 1}{x - 2}$$

**6.2-P4.** Take $I=e^{4x}$; $(Iy)'=x$. Then $Iy=\frac12 x^2+C$, so $a=\frac12$, while $b=C$ is arbitrary until a condition is given.

**6.2-P5.** With $I=x^3$, $(x^3 y)'=x^4$ gives $y=\frac{x^2}{5}+\frac C{x^3}$. A finite limit requires $C=0$; then the stated limit holds.

**6.2-P6.** $I=e^{x^2}$, so $(Iy)'=2xe^{x^2}$ and $y=1+Ce^{-x^2}$. At $x=0$, $C=3$. Thus $y(1)=1+\frac3e$.

### Lesson 6.3: Complementary functions and auxiliary equations

**Stop and Think.** The terms are proportional, giving only $(A+B)e^{2x}$. The independent second solution is $xe^{2x}$, so $y=(A+Bx)e^{2x}$.

**6.3-Y1.** **CF.** The auxiliary equation is $3 m^{2} - 5 m - 2=0$; the roots are $- \frac{1}{3}$, $2$. Thus $y_c=A e^{- \frac{x}{3}} + B e^{2 x}$.

**GS.** $\boxed{y=A e^{- \frac{x}{3}} + B e^{2 x}}$.

**6.3-Y2.** **CF.** The auxiliary equation is $m^{2} - 2 m + 10=0$; the roots are $1 - 3 i$, $1 + 3 i$. Thus $y_c=\left(A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}\right) e^{x}$.

**GS.** $\boxed{y=\left(A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}\right) e^{x}}$.

**6.3-P1.** **CF.** The auxiliary equation is $m^{2} - 16=0$; the roots are $-4$, $4$. Thus $y_c=A e^{- 4 x} + B e^{4 x}$.

**GS.** $\boxed{y=A e^{- 4 x} + B e^{4 x}}$.  An equivalent form is $y=K\cosh4x+L\sinh4x$.

**6.3-P2.** $y=Ae^{-\frac32x}$. A corresponding equation is $2y'+3y=0$.

**6.3-P3.** **CF.** The auxiliary equation is $9 m^{2} - 12 m + 4=0$; the roots are $\frac{2}{3}$, $\frac{2}{3}$. Thus $y_c=\left(A + B x\right) e^{\frac{2 x}{3}}$.

**GS.** $\boxed{y=\left(A + B x\right) e^{\frac{2 x}{3}}}$.  A repeated root gives only one exponential direction; multiplication by $x$ gives the second independent solution.

**6.3-P4.** Roots $-2\pm5i$ give $(m+2)^2+25=m^2+4m+29$. Hence $b=4,c=29$.

**6.3-P5.** **CF.** The auxiliary equation is $m^{2} + 9=0$; the roots are $- 3 i$, $3 i$. Thus $y_c=A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}$.

**GS.** $\boxed{y=A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}}$.  Nonzero solutions have period $\frac{2\pi}{3}$.

**6.3-P6.** $y'=(1-2x)e^{-2x}$, $y''=(4x-4)e^{-2x}$. Their combination is $e^{-2x}[(4x-4)+4(1-2x)+4x]=0$. The repeated root is $-2$, so $y=(A+Bx)e^{-2x}$.

### Lesson 6.4: Polynomial and exponential particular integrals

**Stop and Think.** Substitution produces $3px^2+8px+2p$. It is impossible to match the $x^2$ coefficient and make both other terms zero with only $p$. Use $px^2+qx+r$.

**6.4-Y1.** **CF.** The auxiliary equation is $m^{2} + 2 m - 3=0$; the roots are $-3$, $1$. Thus $y_c=A e^{- 3 x} + B e^{x}$.

**PI.** Use $y_p=p x + q$ (after checking the CF). $$y_p'=p$$

$$y_p''=0$$

Substitution gives

$$- 3 p x + 2 p - 3 q=6 x - 1$$

Comparing coefficients gives $p=-2$, $q=-1$. Therefore $y_p=- 2 x - 1$.

**GS.** $\boxed{y=A e^{- 3 x} + B e^{x} - 2 x - 1}$.

**6.4-Y2.** **CF.** The auxiliary equation is $m^{2} + 5 m + 6=0$; the roots are $-3$, $-2$. Thus $y_c=A e^{- 3 x} + B e^{- 2 x}$.

**PI.** Use $y_p=p e^{x}$ (after checking the CF). $$y_p'=p e^{x}$$

$$y_p''=p e^{x}$$

Substitution gives

$$12 p e^{x}=12 e^{x}$$

Comparing coefficients gives $p=1$. Therefore $y_p=e^{x}$.

**GS.** $\boxed{y=A e^{- 3 x} + B e^{- 2 x} + e^{x}}$.

**6.4-P1.** **CF.** The auxiliary equation is $m^{2} - m - 2=0$; the roots are $-1$, $2$. Thus $y_c=A e^{- x} + B e^{2 x}$.

**PI.** Use $y_p=p x^{2} + q x + r$ (after checking the CF). $$y_p'=2 p x + q$$

$$y_p''=2 p$$

Substitution gives

$$- 2 p x^{2} - 2 p x + 2 p - 2 q x - q - 2 r=8 x^{2} - 4 x + 1$$

Comparing coefficients gives $p=-4$, $q=6$, $r=- \frac{15}{2}$. Therefore $y_p=- 4 x^{2} + 6 x - \frac{15}{2}$.

**GS.** $\boxed{y=A e^{- x} + B e^{2 x} - 4 x^{2} + 6 x - \frac{15}{2}}$.

**6.4-P2.** **CF.** The auxiliary equation is $m - 2=0$; the root is $2$. Thus $y_c=A e^{2 x}$.

**PI.** Use $y_p=p e^{- x}$ (after checking the CF). $$y_p'=- p e^{- x}$$

Substitution gives

$$- 3 p e^{- x}=3 e^{- x}$$

Comparing coefficients gives $p=-1$. Therefore $y_p=- e^{- x}$.

**GS.** $\boxed{y=A e^{2 x} - e^{- x}}$.

**6.4-P3.** Substitution gives $(16+12+2)ke^{4x}=15e^{4x}$, hence $k=\frac12$. The auxiliary roots are $-1,-2$, so $y=Ae^{-x}+Be^{-2x}+\frac12e^{4x}$.

**6.4-P4.** Substitute $y'=1,y''=0$: $a+bx+2b=4x+5$. Thus $b=4,a=-3$. The roots of $m^2-3m+4=0$ are $\frac32\pm\frac{\sqrt7}{2}i$. Hence $y=x+2+e^{\frac32x}(A\cos\frac{\sqrt7 x}{2}+B\sin\frac{\sqrt7 x}{2})$.

**6.4-P5.** **CF.** The auxiliary equation is $m^{2} + 4=0$; the roots are $- 2 i$, $2 i$. Thus $y_c=A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}$.

**PI.** Use $y_p=p$ (after checking the CF). $$y_p'=0$$

$$y_p''=0$$

Substitution gives

$$4 p=20$$

Comparing coefficients gives $p=5$. Therefore $y_p=5$.

**GS.** $\boxed{y=A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)} + 5}$.

**6.4-P6.** The term $Ce^{-x}$ already belongs to the CF, since $m=-1$ is a root. For $pe^{2x}$, substitution gives $(4+6+2)p=1$, so one PI is $\frac1{12}e^{2x}$.

### Lesson 6.5: Trigonometric and combined particular integrals

**Stop and Think.** No. Try $p\cos4x+q\sin4x$. Match cosine coefficient to zero in the resulting differential equation; this may require a nonzero $p$.

**6.5-Y1.** **CF.** The auxiliary equation is $m^{2} + m + 2=0$; the roots are $- \frac{1}{2} - \frac{\sqrt{7} i}{2}$, $- \frac{1}{2} + \frac{\sqrt{7} i}{2}$. Thus $y_c=\left(A \cos{\left(\frac{\sqrt{7} x}{2} \right)} + B \sin{\left(\frac{\sqrt{7} x}{2} \right)}\right) e^{- \frac{x}{2}}$.

**PI.** Use $y_p=p \cos{\left(x \right)} + q \sin{\left(x \right)}$ (after checking the CF). $$y_p'=- p \sin{\left(x \right)} + q \cos{\left(x \right)}$$

$$y_p''=- (p \cos{\left(x \right)} + q \sin{\left(x \right)})$$

Substitution gives

$$\left(- p + q\right) \sin{\left(x \right)} + \left(p + q\right) \cos{\left(x \right)}=3 \sin{\left(x \right)}$$

Comparing coefficients gives $p=- \frac{3}{2}$, $q=\frac{3}{2}$. Therefore $y_p=\frac{3 \sin{\left(x \right)}}{2} - \frac{3 \cos{\left(x \right)}}{2}$.

**GS.** $\boxed{y=\left(A \cos{\left(\frac{\sqrt{7} x}{2} \right)} + B \sin{\left(\frac{\sqrt{7} x}{2} \right)}\right) e^{- \frac{x}{2}} + \frac{3 \sin{\left(x \right)}}{2} - \frac{3 \cos{\left(x \right)}}{2}}$.

**6.5-Y2.** **CF.** The auxiliary equation is $m^{2} + 2 m + 5=0$; the roots are $-1 - 2 i$, $-1 + 2 i$. Thus $y_c=\left(A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}\right) e^{- x}$.

**PI.** Use $y_p=p + q \cos{\left(x \right)} + r \sin{\left(x \right)}$ (after checking the CF). $$y_p'=- q \sin{\left(x \right)} + r \cos{\left(x \right)}$$

$$y_p''=- (q \cos{\left(x \right)} + r \sin{\left(x \right)})$$

Substitution gives

$$5 p + \left(- 2 q + 4 r\right) \sin{\left(x \right)} + \left(4 q + 2 r\right) \cos{\left(x \right)}=2 \cos{\left(x \right)} + 5$$

Comparing coefficients gives $p=1$, $q=\frac{2}{5}$, $r=\frac{1}{5}$. Therefore $y_p=\frac{\sin{\left(x \right)}}{5} + \frac{2 \cos{\left(x \right)}}{5} + 1$.

**GS.** $\boxed{y=\left(A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}\right) e^{- x} + \frac{\sin{\left(x \right)}}{5} + \frac{2 \cos{\left(x \right)}}{5} + 1}$.

**6.5-P1.** **CF.** The auxiliary equation is $m^{2} - 2 m + 5=0$; the roots are $1 - 2 i$, $1 + 2 i$. Thus $y_c=\left(A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}\right) e^{x}$.

**PI.** Use $y_p=p \cos{\left(3 x \right)} + q \sin{\left(3 x \right)}$ (after checking the CF). $$y_p'=- 3 p \sin{\left(3 x \right)} + 3 q \cos{\left(3 x \right)}$$

$$y_p''=- 9 \left(p \cos{\left(3 x \right)} + q \sin{\left(3 x \right)}\right)$$

Substitution gives

$$6 p \sin{\left(3 x \right)} - 4 p \cos{\left(3 x \right)} - 4 q \sin{\left(3 x \right)} - 6 q \cos{\left(3 x \right)}=7 \sin{\left(3 x \right)}$$

Comparing coefficients gives $p=\frac{21}{26}$, $q=- \frac{7}{13}$. Therefore $y_p=- \frac{7 \sin{\left(3 x \right)}}{13} + \frac{21 \cos{\left(3 x \right)}}{26}$.

**GS.** $\boxed{y=\left(A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}\right) e^{x} - \frac{7 \sin{\left(3 x \right)}}{13} + \frac{21 \cos{\left(3 x \right)}}{26}}$.

**6.5-P2.** **CF.** The auxiliary equation is $m^{2} + 1=0$; the roots are $- i$, $i$. Thus $y_c=A \cos{\left(x \right)} + B \sin{\left(x \right)}$.

**PI.** Use $y_p=p \cos{\left(2 x \right)} + q \sin{\left(2 x \right)}$ (after checking the CF). $$y_p'=- 2 p \sin{\left(2 x \right)} + 2 q \cos{\left(2 x \right)}$$

$$y_p''=- 4 \left(p \cos{\left(2 x \right)} + q \sin{\left(2 x \right)}\right)$$

Substitution gives

$$- 3 p \cos{\left(2 x \right)} - 3 q \sin{\left(2 x \right)}=6 \sin{\left(2 x \right)} + 3 \cos{\left(2 x \right)}$$

Comparing coefficients gives $p=-1$, $q=-2$. Therefore $y_p=- 2 \sin{\left(2 x \right)} - \cos{\left(2 x \right)}$.

**GS.** $\boxed{y=A \cos{\left(x \right)} + B \sin{\left(x \right)} - 2 \sin{\left(2 x \right)} - \cos{\left(2 x \right)}}$.

**6.5-P3.** **CF.** The auxiliary equation is $m + 2=0$; the root is $-2$. Thus $y_c=A e^{- 2 x}$.

**PI.** Use $y_p=p \cos{\left(x \right)} + q \sin{\left(x \right)}$ (after checking the CF). $$y_p'=- p \sin{\left(x \right)} + q \cos{\left(x \right)}$$

Substitution gives

$$\left(- p + 2 q\right) \sin{\left(x \right)} + \left(2 p + q\right) \cos{\left(x \right)}=3 \cos{\left(x \right)}$$

Comparing coefficients gives $p=\frac{6}{5}$, $q=\frac{3}{5}$. Therefore $y_p=\frac{3 \sin{\left(x \right)}}{5} + \frac{6 \cos{\left(x \right)}}{5}$.

**GS.** $\boxed{y=A e^{- 2 x} + \frac{3 \sin{\left(x \right)}}{5} + \frac{6 \cos{\left(x \right)}}{5}}$.

**6.5-P4.** **CF.** The auxiliary equation is $m^{2} + 3 m + 2=0$; the roots are $-2$, $-1$. Thus $y_c=A e^{- 2 x} + B e^{- x}$.

**PI.** Use $y_p=p x + q + r \cos{\left(x \right)} + s \sin{\left(x \right)}$ (after checking the CF). $$y_p'=p - r \sin{\left(x \right)} + s \cos{\left(x \right)}$$

$$y_p''=- (r \cos{\left(x \right)} + s \sin{\left(x \right)})$$

Substitution gives

$$2 p x + 3 p + 2 q + \left(- 3 r + s\right) \sin{\left(x \right)} + \left(r + 3 s\right) \cos{\left(x \right)}=4 x + 2 \sin{\left(x \right)} + 7$$

Comparing coefficients gives $p=2$, $q=\frac{1}{2}$, $r=- \frac{3}{5}$, $s=\frac{1}{5}$. Therefore $y_p=2 x + \frac{\sin{\left(x \right)}}{5} - \frac{3 \cos{\left(x \right)}}{5} + \frac{1}{2}$.

**GS.** $\boxed{y=A e^{- 2 x} + B e^{- x} + 2 x + \frac{\sin{\left(x \right)}}{5} - \frac{3 \cos{\left(x \right)}}{5} + \frac{1}{2}}$.

**6.5-P5.** (a) $px^2+qx+r+s\cos3x+v\sin3x$. The auxiliary roots are $\frac{-1\pm i\sqrt7}{2}$, not $0$ or $\pm3i$. (b) $pe^{2x}+q\cos x+r\sin x$; the roots of $m^2-m+1=0$ are neither $2$ nor $\pm i$.

**6.5-P6.** Substitution gives $(4-a)\cos x+(-2-2a)\sin x$. Equate both coefficients: $4-a=2$ and $-2-2a=-6$. Both give $a=2$.

### Lesson 6.6: Failure cases and modified trial functions

**Stop and Think.** No. The auxiliary polynomial $(m-1)^2$ has a repeated root 1. Both $e^x$ and $xe^x$ belong to the CF. Use $px^2e^x$.

**6.6-Y1.** **CF.** The auxiliary equation is $m^{2} - m - 2=0$; the roots are $-1$, $2$. Thus $y_c=A e^{- x} + B e^{2 x}$.

**PI.** Use $y_p=p x e^{2 x}$ (after checking the CF). $$y_p'=2 p x e^{2 x} + p e^{2 x}$$

$$y_p''=4 p \left(x + 1\right) e^{2 x}$$

Substitution gives

$$3 p e^{2 x}=9 e^{2 x}$$

Comparing coefficients gives $p=3$. Therefore $y_p=3 x e^{2 x}$.

**GS.** $\boxed{y=A e^{- x} + B e^{2 x} + 3 x e^{2 x}}$.

**6.6-Y2.** **CF.** The auxiliary equation is $m^{2} + 4=0$; the roots are $- 2 i$, $2 i$. Thus $y_c=A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}$.

**PI.** Use $y_p=p x \cos{\left(2 x \right)}$ (after checking the CF). $$y_p'=- 2 p x \sin{\left(2 x \right)} + p \cos{\left(2 x \right)}$$

$$y_p''=- 4 p \left(x \cos{\left(2 x \right)} + \sin{\left(2 x \right)}\right)$$

Substitution gives

$$- 4 p \sin{\left(2 x \right)}=8 \sin{\left(2 x \right)}$$

Comparing coefficients gives $p=-2$. Therefore $y_p=- 2 x \cos{\left(2 x \right)}$.

**GS.** $\boxed{y=A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)} - 2 x \cos{\left(2 x \right)}}$.

**6.6-P1.** **CF.** The auxiliary equation is $m^{2} + 4 m + 4=0$; the roots are $-2$, $-2$. Thus $y_c=\left(A + B x\right) e^{- 2 x}$.

**PI.** Use $y_p=p x^{2} e^{- 2 x}$ (after checking the CF). $$y_p'=- 2 p x^{2} e^{- 2 x} + 2 p x e^{- 2 x}$$

$$y_p''=2 p \left(2 x^{2} - 4 x + 1\right) e^{- 2 x}$$

Substitution gives

$$2 p e^{- 2 x}=10 e^{- 2 x}$$

Comparing coefficients gives $p=5$. Therefore $y_p=5 x^{2} e^{- 2 x}$.

**GS.** $\boxed{y=5 x^{2} e^{- 2 x} + \left(A + B x\right) e^{- 2 x}}$.

**6.6-P2.** **CF.** The auxiliary equation is $m^{2} + 16=0$; the roots are $- 4 i$, $4 i$. Thus $y_c=A \cos{\left(4 x \right)} + B \sin{\left(4 x \right)}$.

**PI.** Use $y_p=x \left(p \cos{\left(4 x \right)} + q \sin{\left(4 x \right)}\right)$ (after checking the CF). $$y_p'=p \cos{\left(4 x \right)} + q \sin{\left(4 x \right)} + x \left(- 4 p \sin{\left(4 x \right)} + 4 q \cos{\left(4 x \right)}\right)$$

$$y_p''=8 \left(- p \sin{\left(4 x \right)} + q \cos{\left(4 x \right)} - 2 x \left(p \cos{\left(4 x \right)} + q \sin{\left(4 x \right)}\right)\right)$$

Substitution gives

$$- 8 p \sin{\left(4 x \right)} + 8 q \cos{\left(4 x \right)}=8 \sin{\left(4 x \right)} + 20 \cos{\left(4 x \right)}$$

Comparing coefficients gives $p=-1$, $q=\frac{5}{2}$. Therefore $y_p=x \left(\frac{5 \sin{\left(4 x \right)}}{2} - \cos{\left(4 x \right)}\right)$.

**GS.** $\boxed{y=A \cos{\left(4 x \right)} + B \sin{\left(4 x \right)} + x \left(\frac{5 \sin{\left(4 x \right)}}{2} - \cos{\left(4 x \right)}\right)}$.

**6.6-P3.** **CF.** The auxiliary equation is $m^{2} + 2 m=0$; the roots are $-2$, $0$. Thus $y_c=A e^{- 2 x} + B$.

**PI.** Use $y_p=x \left(p x + q\right)$ (after checking the CF). $$y_p'=2 p x + q$$

$$y_p''=2 p$$

Substitution gives

$$4 p x + 2 p + 2 q=6 x + 1$$

Comparing coefficients gives $p=\frac{3}{2}$, $q=-1$. Therefore $y_p=x \left(\frac{3 x}{2} - 1\right)$.

**GS.** $\boxed{y=A e^{- 2 x} + B + x \left(\frac{3 x}{2} - 1\right)}$.  The root 0 occurs once, so a constant already belongs to the CF; the full modified trial is $px^2+qx$.

**6.6-P4.** **CF.** The auxiliary equation is $m^{2}=0$; the roots are $0$, $0$. Thus $y_c=A + B x$.

**PI.** Use $y_p=p x^{3}$ (after checking the CF). $$y_p'=3 p x^{2}$$

$$y_p''=6 p x$$

Substitution gives

$$6 p x=2 x$$

Comparing coefficients gives $p=\frac{1}{3}$. Therefore $y_p=\frac{x^{3}}{3}$.

**GS.** $\boxed{y=A + B x + \frac{x^{3}}{3}}$.

**6.6-P5.** **CF.** The auxiliary equation is $m - 3=0$; the root is $3$. Thus $y_c=A e^{3 x}$.

**PI.** Use $y_p=p x e^{3 x}$ (after checking the CF). $$y_p'=3 p x e^{3 x} + p e^{3 x}$$

Substitution gives

$$p e^{3 x}=4 e^{3 x}$$

Comparing coefficients gives $p=4$. Therefore $y_p=4 x e^{3 x}$.

**GS.** $\boxed{y=A e^{3 x} + 4 x e^{3 x}}$.

**6.6-P6.** (a) $pxe^{-2x}$; (b) $pxe^{4x}+qx+r$; (c) $p\cos2x+q\sin2x$. Only the exponential terms with exponents $-2,4$ overlap the CF.

### Lesson 6.7: Initial and boundary conditions

**Stop and Think.** $A+B+2=4$ and $-A-2B+3=0$, so $A+B=2$, $A+2B=3$. Thus $A=B=1$.

**6.7-Y1.** **CF.** The auxiliary equation is $m^{2} + 9=0$; the roots are $- 3 i$, $3 i$. Thus $y_c=A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}$.

**GS.** $\boxed{y=A \cos{\left(3 x \right)} + B \sin{\left(3 x \right)}}$. 

**Conditions.** Apply the data to the complete solution, using $y'=- 3 A \sin{\left(3 x \right)} + 3 B \cos{\left(3 x \right)}$. This gives $A - 1=0$, $3 B - 6=0$, so $A=1$, $B=2$. Therefore $$y = 2 \sin{\left(3 x \right)} + \cos{\left(3 x \right)}$$

**6.7-Y2.** **CF.** The auxiliary equation is $m^{2} - 2 m + 1=0$; the roots are $1$, $1$. Thus $y_c=\left(A + B x\right) e^{x}$.

**PI.** Use $y_p=p$ (after checking the CF). $$y_p'=0$$

$$y_p''=0$$

Substitution gives

$$p=4$$

Comparing coefficients gives $p=4$. Therefore $y_p=4$.

**GS.** $\boxed{y=\left(A + B x\right) e^{x} + 4}$. 

**Conditions.** Apply the data to the complete solution, using $y'=B e^{x} + \left(A + B x\right) e^{x}$. This gives $A + 4=0$, $A + B - 3=0$, so $A=-4$, $B=7$. Therefore $$y = \left(7 x - 4\right) e^{x} + 4$$

**6.7-P1.** **CF.** The auxiliary equation is $2 m^{2} + 5 m + 2=0$; the roots are $-2$, $- \frac{1}{2}$. Thus $y_c=A e^{- 2 x} + B e^{- \frac{x}{2}}$.

**PI.** Use $y_p=p x + q$ (after checking the CF). $$y_p'=p$$

$$y_p''=0$$

Substitution gives

$$2 p x + 5 p + 2 q=2 x + 1$$

Comparing coefficients gives $p=1$, $q=-2$. Therefore $y_p=x - 2$.

**GS.** $\boxed{y=A e^{- 2 x} + B e^{- \frac{x}{2}} + x - 2}$. 

**Conditions.** Apply the data to the complete solution, using $y'=- 2 A e^{- 2 x} - \frac{B e^{- \frac{x}{2}}}{2} + 1$. This gives $A + B - 3=0$, $- 2 A - \frac{B}{2} + 1=0$, so $A=- \frac{1}{3}$, $B=\frac{10}{3}$. Therefore $$y = x - 2 - \frac{e^{- 2 x}}{3} + \frac{10 e^{- \frac{x}{2}}}{3}$$

**6.7-P2.** **CF.** The auxiliary equation is $m^{2} + 4=0$; the roots are $- 2 i$, $2 i$. Thus $y_c=A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}$.

**GS.** $\boxed{y=A \cos{\left(2 x \right)} + B \sin{\left(2 x \right)}}$. 

**Conditions.** Apply the data to the complete solution. This gives $A - 1=0$, $B - 2=0$, so $A=1$, $B=2$. Therefore $$y = 2 \sin{\left(2 x \right)} + \cos{\left(2 x \right)}$$

**6.7-P3.** **CF.** The auxiliary equation is $m^{2} + 2 m + 1=0$; the roots are $-1$, $-1$. Thus $y_c=\left(A + B x\right) e^{- x}$.

**PI.** Use $y_p=p x^{2} e^{- x}$ (after checking the CF). $$y_p'=- p x^{2} e^{- x} + 2 p x e^{- x}$$

$$y_p''=p \left(x^{2} - 4 x + 2\right) e^{- x}$$

Substitution gives

$$2 p e^{- x}=3 e^{- x}$$

Comparing coefficients gives $p=\frac{3}{2}$. Therefore $y_p=\frac{3 x^{2} e^{- x}}{2}$.

**GS.** $\boxed{y=\frac{3 x^{2} e^{- x}}{2} + \left(A + B x\right) e^{- x}}$. 

**Conditions.** Apply the data to the complete solution, using $y'=B e^{- x} - \frac{3 x^{2} e^{- x}}{2} + 3 x e^{- x} - \left(A + B x\right) e^{- x}$. This gives $A - 2=0$, $- A + B + 1=0$, so $A=2$, $B=1$. Therefore $$y = \frac{3 x^{2} e^{- x}}{2} + \left(x + 2\right) e^{- x}$$

**6.7-P4.** $y=Ae^{-2x}+Be^{-3x}$; $A=0$ by the requirement, and $B=2$ from the first condition. Then $k=y'(0)=-6$ and $y=2e^{-3x}$.

**6.7-P5.** $y=A\cos x+B\sin x$. The first condition gives $A=1$; the second also gives $A=1$, leaving $B$ arbitrary. For example, $y'(0)$ would give an independent second condition.

**6.7-P6.** **CF.** The auxiliary equation is $m^{2} - 3 m + 2=0$; the roots are $1$, $2$. Thus $y_c=A e^{x} + B e^{2 x}$.

**PI.** Use $y_p=p$ (after checking the CF). $$y_p'=0$$

$$y_p''=0$$

Substitution gives

$$2 p=1$$

Comparing coefficients gives $p=\frac{1}{2}$. Therefore $y_p=\frac{1}{2}$.

**GS.** $\boxed{y=A e^{x} + B e^{2 x} + \frac{1}{2}}$. 

**Conditions.** Apply the data to the complete solution. This gives $A + B + \frac{1}{2}=0$, $2 A + 4 B - \frac{1}{2}=0$, so $A=- \frac{5}{4}$, $B=\frac{3}{4}$. Therefore $$y = \frac{3 e^{2 x}}{4} - \frac{5 e^{x}}{4} + \frac{1}{2}$$

### Lesson 6.8: Mathematical models and long-term behaviour

**Stop and Think.** The first tends to zero because $|e^{-t}\cos5t|\le e^{-t}$. The second keeps oscillating between 1 and 3 and has no limit.

**6.8-Y1.** $T'+\frac14T=5$, with $I=e^{t/4}$. Thus $T=20+40e^{-t/4}$. Set $40e^{-t/4}=10$ to get $t=4\ln4$.

**6.8-Y2.** $R=5$, with $\cos\phi=\frac45,\sin\phi=-\frac35$. Thus $5\cos(3t+\tan^{-1}\frac34)$; period $\frac{2\pi}{3}$.

**6.8-P1.** $N=80-60e^{-3t}$ from $I=e^{3t}$ and initial data. The limit is 80; 95 percent is 76. Then $e^{-3t}=\frac1{15}$, so $t=\frac{\ln15}{3}$.

**6.8-P2.** Repeated root $-2$, PI 3. Thus $y=3+(A+Bt)e^{-2t}$. $A=-2$, $B-2A=0$ gives $B=-4$. So $y=3-(2+4t)e^{-2t}$ tends to 3; its derivative $8te^{-2t}$ is nonnegative for $t\ge0$.

**6.8-P3.** $s=A\cos2t+B\sin2t$; $A=3,2B=8$, so $s=3\cos2t+4\sin2t=5\cos(2t-\phi)$, where $\phi=\tan^{-1}\frac43$. The greatest value is 5, first attained at $t=\frac12\tan^{-1}\frac43$.

**6.8-P4.** Roots $1,3$ and PI 2 give $y=Ae^t+Be^{3t}+2$. Boundedness requires $A=B=0$, which would give $y(0)=2$, not 1. Thus no such slope exists.

**6.8-P5.** If $M$ is the mass in grams, $M'=-\frac M{10}$ and $M(0)=25$. Hence $M=25e^{-t/10}$; concentration is $\frac12e^{-t/10}$. The inequality $\frac12e^{-t/10}<0.1$ is equivalent to $t>10\ln5$.

**6.8-P6.** The absolute value of the correction is at most $\sqrt5e^{-t}\to0$. Therefore $y-t^2\to0$, while $t^2\to\infty$ so $y\to\infty$.

### Lesson 6.9: Substitutions in first-order equations

**Stop and Think.** $u=0$ and $u=2$; if the substitution was $y=xu$, these give $y=0$ and $y=2x$. Check them in the original equation.

**6.9-Y1.** $u+xu'=u+\frac1u$, hence $uu'=\frac1x$. Integrate $u^2=2\ln x+C$. Since $u(1)=2$, $C=4$, and positivity gives $y=x\sqrt{4+2\ln x}$ on $x>e^{-2}$.

**6.9-Y2.** $u'=2-y'=3u$, hence $u=Ce^{3x}$. Since $u(0)=-1$, $u=-e^{3x}$ and $y=2x+e^{3x}$.

**6.9-P1.** $u'=2-3u$. Integrating factor $e^{3x}$ gives $u=\frac23+Ce^{-3x}$. Initial data give $C=\frac43$. Thus $y=\ln(\frac23+\frac43e^{-3x})$, tending to $\ln\frac23$. The logarithm argument is positive.

**6.9-P2.** $u+xu'=2u-u^2$, so $xu'=u(1-u)$. For $u\ne0,1$, integrate $\ln|\frac{u}{1-u}|=\ln x+C$. Hence $\frac{u}{1-u}=Kx$ and $u=\frac{Kx}{1+Kx}$, $y=\frac{Kx^2}{1+Kx}$ on intervals with nonzero denominator. This expression includes $y=0$ when $K=0$; the additional constant-ratio solution is $y=x$.

**6.9-P3.** $u'=1+2y'=\cos u$. With $u(0)=0$, integrate $\ln|\sec u+\tan u|=x$. On the branch $-\frac\pi2<u<\frac\pi2$, $\sec u+\tan u=e^x$ and $\sec u-\tan u=e^{-x}$. Thus $\tan u=\sinh x$ and $y=\frac12(\tan^{-1}(\sinh x)-x)$.

**6.9-P4.** $u'=-3u+2$, so $u=\frac23+Ce^{-3x}$. Since $u(0)=\frac13$, $C=-\frac13$. Thus $y=\frac3{2-e^{-3x}}$ on the interval $x>-\frac{\ln2}{3}$.

**6.9-P5.** $u'=y+xy'$. Therefore $u'=2u$, and $u=Ce^{2x}$. Returning to $y$, $y=\frac{Ce^{2x}}x$ (including zero).

**6.9-P6.** $u'=1-y'=u$, so $u=Ce^x$. Since $u(1)=1$, $C=e^{-1}$. Thus $y=x-e^{x-1}$, and $y(1)=1-1=0$. Also $y'=1-e^{x-1}=1-(x-y)$.

### Lesson 6.10: Changing the dependent variable

**Stop and Think.** Differentiate $u'=3y^2y'$ by the product rule. The correct expression is $u''=6y(y')^2+3y^2y''$.

**6.10-Y1.** $u'=3y^2y'$, $u''=6y(y')^2+3y^2y''$, so $u''+2u'+5u=0$. Roots $-1\pm2i$ give $u=e^{-x}(A\cos2x+B\sin2x)$. Hence $y=\sqrt[3]{e^{-x}(A\cos2x+B\sin2x)}$ on intervals where the function is twice differentiable; in particular use intervals with nonzero radicand, and the zero solution separately.

**6.10-Y2.** $y'=u+xu'$, $y''=2u'+xu''$. Substitution cancels the $u,u'$ terms and leaves $x^3u''=6x^3$. Thus $u''=6$, $u=3x^2+Ax+B$, and $y=3x^3+Ax^2+Bx$.

**6.10-P1.** $u'=xy'+y$, $u''=xy''+2y'$. The left side is $u''-u'$. Roots 0,1 give $u=A+Be^x$, hence $y=\frac{A+Be^x}{x}$.

**6.10-P2.** $u''+9u=0$; $u(0)=4,u'(0)=0$. Thus $u=4\cos3x$ and $y=2\sqrt{\cos3x}$ on $-\frac\pi6<x<\frac\pi6$.

**6.10-P3.** $u'=uy'$, $u''=u[(y')^2+y'']$. Multiplying by $u>0$ gives $u''+3u'+2u=6$. Roots $-1,-2$, PI 3: $u=3+Ae^{-x}+Be^{-2x}$. Hence $y=\ln(3+Ae^{-x}+Be^{-2x})$ on intervals with positive argument.

**6.10-P4.** $u(1)=9$ and $u'(1)=2(-3)(2)=-12$. The expression is $(3-2(x-1))^2$. Near 1 the inner factor is positive, so choose $y=-(3-2(x-1))=2x-5$. It gives $y(1)=-3,y'(1)=2$.

**6.10-P5.** $u'=2xy+x^2y'$ and $u''=2y+4xy'+x^2y''$. Thus $u''=12x$, so $u=2x^3+Ax+B$ and $y=2x+\frac Ax+\frac B{x^2}$.

**6.10-P6.** $y'=ax^{a-1}u+x^au'$, $y''=a(a-1)x^{a-2}u+2ax^{a-1}u'+x^au''$. After substitution and division, $x^2u''+(2a+4)xu'+[a(a-1)+4a+2]u=x^{3-a}$. Take $a=-2$; the coefficient of $u$ also vanishes, so $x^2u''=x^5$, i.e. $u''=x^3$.

### Lesson 6.11: Changing the independent variable

**Stop and Think.** $Y'=2xy'$. Differentiating with respect to $t$ gives $Y''=4xy'+4x^2y''=2Y'+4x^2y''$. Thus $4x^2y''=Y''-2Y'$.

**6.11-Y1.** $Y''-2Y'+Y=t$. Repeated root 1, PI $t+2$ from a linear trial. Thus $Y=(A+Bt)e^t+t+2$. The solution is $y=x(A+B\ln x)+\ln x+2$.

**6.11-Y2.** $4xy''+2y'=Y''$ as derived in the lesson, so $Y''=2$, giving $Y=t^2+At+B$. Hence $y=x+A\sqrt x+B$.

**6.11-P1.** $2xy'=Y'$, $4x^2y''=Y''-2Y'$. Hence $Y''+Y'-2Y=e^{2t}$. Roots $1,-2$; PI $\frac14e^{2t}$. Since $e^t=\sqrt x$, $y=A\sqrt x+\frac Bx+\frac x4$, $x>0$.

**6.11-P2.** $Y''+4Y=0$, $t_0=0$, $Y(0)=1,Y'(0)=4$. Thus $Y=\cos2t+2\sin2t$ and $y=\cos(2\ln x)+2\sin(2\ln x)$.

**6.11-P3.** $y'=-\frac2{x^2}Y'$ and $y''=\frac4{x^4}Y''+\frac4{x^3}Y'$, giving the required identity. Hence $4Y''=\frac t2$, so $Y''=\frac t8$, $Y=\frac{t^3}{48}+At+B$. Substituting $t=\frac2x$ gives $y=\frac1{6x^3}+\frac{2A}x+B$.

**6.11-P4.** $y'=\frac{Y'}{3t^2}$. Differentiate the entire product with respect to $t$, then divide by $3t^2$: $y''=\frac{Y''}{9t^4}-\frac{2Y'}{9t^5}$. They failed to differentiate the factor $\frac1{3t^2}$.

**6.11-P5.** The equation becomes $Y''-2Y'=4e^{2t}$. Its roots 0,2 give $Y_c=A+Be^{2t}$. Since $e^{2t}$ belongs to the CF, take $Y_p=pt e^{2t}$. Substitution gives $2pe^{2t}=4e^{2t}$ so $p=2$. Hence $y=A+Bx^2+2x^2\ln x$.

**6.11-P6.** $t=\frac12$, $Y(\frac12)=3$, and $Y'=y'\frac{\mathrm dx}{\mathrm dt}=-\frac{y'}{t^2}$, so $Y'(\frac12)=-20$. Increasing $t$ decreases $x$, so the slope changes sign.

### Lesson 6.12: Mixed examination problems

**Stop and Think.** After solving the transformed differential equation (and applying consistently transformed conditions if required). Replace every $t$ by $\ln x$ and simplify before giving the answer.

**6.12-Y1.** **CF.** The auxiliary equation is $m^{2} + 4 m + 5=0$; the roots are $-2 - i$, $-2 + i$. Thus $y_c=\left(A \cos{\left(x \right)} + B \sin{\left(x \right)}\right) e^{- 2 x}$.

**PI.** Use $y_p=p \cos{\left(x \right)} + q \sin{\left(x \right)}$ (after checking the CF). $$y_p'=- p \sin{\left(x \right)} + q \cos{\left(x \right)}$$

$$y_p''=- (p \cos{\left(x \right)} + q \sin{\left(x \right)})$$

Substitution gives

$$\left(- 4 p + 4 q\right) \sin{\left(x \right)} + \left(4 p + 4 q\right) \cos{\left(x \right)}=6 \sin{\left(x \right)}$$

Comparing coefficients gives $p=- \frac{3}{4}$, $q=\frac{3}{4}$. Therefore $y_p=\frac{3 \sin{\left(x \right)}}{4} - \frac{3 \cos{\left(x \right)}}{4}$.

**GS.** $\boxed{y=\left(A \cos{\left(x \right)} + B \sin{\left(x \right)}\right) e^{- 2 x} + \frac{3 \sin{\left(x \right)}}{4} - \frac{3 \cos{\left(x \right)}}{4}}$. 

**Conditions.** Apply the data to the complete solution. Differentiate:

$$\begin{aligned}y'&=e^{-2x}[(B-2A)\cos x-(A+2B)\sin x]\\&\quad+\frac34(\sin x+\cos x).\end{aligned}$$

This gives $A - \frac{7}{4}=0$, $- 2 A + B + \frac{11}{4}=0$, so $A=\frac{7}{4}$, $B=\frac{3}{4}$. Therefore $$y = \left(\frac{3 \sin{\left(x \right)}}{4} + \frac{7 \cos{\left(x \right)}}{4}\right) e^{- 2 x} + \frac{3 \sin{\left(x \right)}}{4} - \frac{3 \cos{\left(x \right)}}{4}$$

**6.12-Y2.** $u''+2u'=6x$. Roots 0 and $-2$; a quadratic PI with no constant term is $px^2+qx$. Substitute: $4px+2p+2q=6x$, so $p=\frac32$, $q=-\frac32$. Therefore $u=A+Be^{-2x}+\frac32 x^2-\frac32 x$ and $y=\frac Ax+\frac{Be^{-2x}}x+\frac32 x-\frac32$.

**6.12-P1.** **(a)** $y'+\frac2{x+1}y=\frac{3x+1}{x+1}$, so $I=(x+1)^2$. **(b)** $(Iy)'=(x+1)(3x+1)=3x^2+4x+1$. Thus $Iy=x^3+2x^2+x+C$ and $y=x+\frac{C}{(x+1)^2}$. **(c)** $C=2$, so $y=x+\frac2{(x+1)^2}$.

**6.12-P2.** **(a)** $\int\tanh x\,\mathrm dx=\ln\cosh x$. **(b)** $(y\cosh x)'=2\sinh x\cosh x$, so $y\cosh x=\cosh^2 x+C$. At zero $C=2$, hence $y=\cosh x+\frac2{\cosh x}$. **(c)** $\cosh x\to\infty$, so the correction tends to zero.

**6.12-P3.** **(a)** $(m+2)^2=0$, CF $(A+Bx)e^{-2x}$. **(b)** Substitute $y_p'=2px+q$, $y_p''=2p$: $4px^2+(8p+4q)x+2p+4q+4r$. Match gives $p=1,q=0,r=1$. GS $y=(A+Bx)e^{-2x}+x^2+1$. **(c)** $A+1=0$, $B-2A=1$, so $A=-1,B=-1$. Hence $y=x^2+1-(1+x)e^{-2x}$.

**6.12-P4.** **(a)** CF $Ae^{x/2}$; trial $p\cos x+q\sin x$. **(b)** Substitution yields $(2q-p)\cos x+(-2p-q)\sin x=6\cos x$. Solve $p=-\frac65$, $q=\frac{12}5$. Then $y=Ae^{x/2}-\frac65\cos x+\frac{12}5\sin x$. Initial value gives $A=\frac65$. **(c)** The nonzero positive exponential grows without bound.

**6.12-P5.** **(a)** $(m-3)^2=0$, so both proposed terms lie in the CF. **(b)** Derivatives of $px^2e^{3x}$ are $p(2x+3x^2)e^{3x}$ and $p(2+12x+9x^2)e^{3x}$. The left side reduces to $2pe^{3x}$; $p=2$. Hence $y=(A+Bx+2x^2)e^{3x}$. **(c)** $A=1,B+3A=0$, giving $y=(1-3x+2x^2)e^{3x}$.

**6.12-P6.** **(a)** $y_p'=k\cos2x-2kx\sin2x$, $y_p''=-4k\sin2x-4kx\cos2x$. Thus $-4k=8$, giving $k=-2$. **(b)** Roots $\pm2i$, so $y=A\cos2x+B\sin2x-2x\cos2x$. **(c)** $A=0$, $2B-2=0$, so $y=\sin2x-2x\cos2x$. Along $x=n\pi$, $y=-2n\pi$, so the oscillations are unbounded.

**6.12-P7.** **(a)** $M'=2\times5-\frac{2M}{40}=10-\frac M{20}$. **(b)** With $I=e^{t/20}$, $M=200+Ce^{-t/20}$; $C=-160$ gives $M=200-160e^{-t/20}$. **(c)** $160e^{-t/20}=40$, so $t=20\ln4$ minutes. The limit of $M$ is 200 grams, hence limiting concentration 5 grams per litre.

**6.12-P8.** **(a)** $u'=2yy'=2x-2u$, so $u'+2u=2x$. **(b)** With $I=e^{2x}$, integration by parts yields $u=x-\frac12+Ce^{-2x}$. At zero $1=-\frac12+C$, giving $C=\frac32$. Hence $y=\sqrt{x-\frac12+\frac32e^{-2x}}$ wherever the radicand is positive on the interval containing zero. **(c)** This branch gives $y(0)=1$, not $-1$.

**6.12-P9.** **(a)** $xy'=Y'$, $x^2y''=Y''-Y'$; substitute. **(b)** Roots $-1,-2$; trial $pe^t$ gives $(1+3+2)p=1$, so $Y=Ae^{-t}+Be^{-2t}+\frac16e^t$. **(c)** $y=\frac Ax+\frac B{x^2}+\frac x6$. From $A+B=\frac56$, $-A-2B+\frac16=0$, get $B=-\frac23$, $A=\frac32$. Hence $y=\frac3{2x}-\frac2{3x^2}+\frac x6$.

**6.12-P10.** **(a)** $u'=\frac{y'}{2\sqrt y}$, $u''=\frac{y''}{2\sqrt y}-\frac{(y')^2}{4y^{3/2}}$. Divide the original equation by $4y^{3/2}$ to obtain the stated equation. **(b)** Repeated root $-1$, $u=(A+Bx)e^{-x}$. The conditions become $u(0)=2,u'(0)=0$, giving $A=B=2$. This is positive for $x\ge0$, so $y=4(1+x)^2e^{-2x}$. **(c)** The exponential decay dominates the polynomial; the limit is zero.

**6.12-P11.** **(a)** Roots $-1\pm i$. Try $p\cos x+q\sin x+r$. Substitution gives $(p+2q)\cos x+(q-2p)\sin x+2r$. Therefore $p+2q=0$, $q-2p=4$, $2r=6$, giving $q=\frac45,p=-\frac85,r=3$. Thus $y=e^{-x}(A\cos x+B\sin x)+3-\frac85\cos x+\frac45\sin x$. **(b)** The CF decays to zero for all $A,B$. The remaining periodic function has mean 3, amplitude $\frac{4\sqrt5}{5}$ and period $2\pi$.

**6.12-P12.** **(a)** The roots are $-1,2$, so $(m+1)(m-2)=m^2-m-2$ and $y''-y'-2y=0$ is the homogeneous equation. **(b)** The trial $kx$ contributes $-k-2kx$. Matching the coefficient $6$ gives $k=-3$, so the RHS is $6x+3$. **(c)** The growing term must vanish: $B=0$, then $A=2$. Hence $y'(0)=-A+k=-5$.

