# Differentiation

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 2 / Chapter 03 / Review edition

A derivative is a statement about dependence. First decide which variables depend on which; then use a chain, product or quotient rule. In this chapter the same idea leads to second derivatives of implicit and parametric curves, derivatives of new functions and polynomial approximations near zero.

| Lesson | Topic | Main examination action |
|---|---|---|
| 3.1 | Implicit differentiation and product rules | Differentiate a relation |
| 3.2 | Second derivatives of implicit functions | Derive, simplify, evaluate |
| 3.3 | Parametric differentiation and stationary points | Differentiate with respect to the correct variable |
| 3.4 | Differentiating hyperbolic functions | Derive and apply rules |
| 3.5 | Differentiating inverse functions | Use identities and principal branches |
| 3.6 | Deriving Maclaurin series | Find derivative values at zero |
| 3.7 | Using and manipulating standard expansions | Substitute, multiply, divide, integrate |
| 3.8 | Maclaurin series by successive implicit differentiation | Use a relation between derivatives |
| 3.9 | Mixed examination problems | Select and combine methods |

### Before you begin

You should be able to use the 9709 product, quotient and chain rules, differentiate $e^{u}$, $\ln u$ and trigonometric functions, find first derivatives of implicit and parametric curves, and use binomial expansions. From Chapter 1 recall hyperbolic definitions, identities, inverse functions and their domains. Trigonometric arguments are in radians unless stated otherwise.

### Scope and how to study

Aligned with [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 2.3, p. 21, and MF19, pp. 33, 35–36. The sequence and teaching emphasis have been compared with the supplied Cambridge Further Pure Mathematics 2 Coursebook, Chapter 21, printed pp. 472–496 (21.1–21.4). The style of linked questions is informed by the 2025 Paper 22 hyperbolic/parametric and implicit-derivative questions and the 2027 Paper 2 specimen. All problems and model solutions below are newly authored; marks are suggested teaching marks. No general $n$th Maclaurin coefficient, arbitrary-centre Taylor series or formal remainder/convergence proofs are required. Read the worked examples, attempt the questions on paper and compare with the Teacher solutions at the end.

## Lesson 3.1: Implicit differentiation and product rules

**Learning goals.** Differentiate an equation without isolating $y$ first; use the product and chain rules and interpret the resulting gradient.

### Differentiate the equation, not just one side

An implicit relation describes $x$ and $y$ together. For example, $x^2+4y^2=4$ describes an ellipse; a single function $y=f(x)$ cannot represent its entire curve. On a differentiable local branch, treat $y$ as a function of $x$ and write $y'=\frac{\mathrm dy}{\mathrm dx}$. The derivative of $y$ is $y'$, not 1, because the independent variable is $x$.

| Expression | Derivative with respect to $x$ |
|---|---|
| $y^m$ | $my^{m-1}y'$ |
| $e^y$ | $e^y y'$ |
| $\ln y$ ($y>0$) | $\frac{y'}{y}$ |
| $\sin(x+y)$ | $\cos(x+y)(1+y')$ |
| $xy^2$ | $y^2+2xyy'$ |

Begin by differentiating both sides. Collect all terms containing $y'$, factor out $y'$ and divide only where its coefficient is nonzero. To find a numerical derivative, substitute the point after differentiation; it may not be necessary to isolate $y'$ symbolically first.

### A product of three functions

Group $uvw$ as $(uv)w$ and apply the product rule twice:

$$\frac{\mathrm d}{\mathrm dx}(uvw)=(u'v+uv')w+uvw'=u'vw+uv'w+uvw'.$$

This is especially useful in second differentiation, when factors such as $x^2$, $y$ and $y'$ appear together. For example,

$$\frac{\mathrm d}{\mathrm dx}(x^2yy')=2xyy'+x^2(y')^2+x^2yy''.$$

The third factor differentiates to $y''$, not $(y')^2$.

::: {.keybox title="Key idea"}

Keep the equation containing the first derivative before rearranging it. It will often be the simplest starting point for a second derivative in Lesson 3.2.

:::

### Worked Example 3.1.1: Use the product rule before collecting terms

The curve satisfies $xy^2+y=e^{2x}$. Find $\frac{\mathrm dy}{\mathrm dx}$ in terms of $x$ and $y$, and determine the gradient at $(0,1)$.

**Solution.**

Differentiate both sides, keeping $y$ dependent on $x$:

$$y^2+2xyy'+y'=2e^{2x}.$$

Collect the derivative terms: $(1+2xy)y'=2e^{2x}-y^2$. Thus

$$\boxed{y'=\frac{2e^{2x}-y^2}{1+2xy}}.$$

At $(0,1)$ the original equation holds and $1+2xy=1$. Substitution gives $y'=2-1=1$. The tangent is $y-1=x$.

### Worked Example 3.1.2: Find a tangent and a normal

The point $P(1,2)$ lies on $x^2+xy+2y^2=11$. Obtain equations of the tangent and normal at $P$.

**Solution.**

Differentiate: $2x+y+xy'+4yy'=0$. At $P$,

$$4+9y'=0\quad\Rightarrow\quad y'=-\frac49.$$

Use the point and gradient to write the tangent. The normal has gradient $\frac94$ (negative reciprocal).

$$\boxed{y-2=-\frac49(x-1)},\qquad \boxed{y-2=\frac94(x-1)}.$$

The tangent is determined by the local slope; the normal is perpendicular to it.

![The tangent and normal to an implicit curve at the same point.](diagrams/implicit_tangent.svg){width=78%}

### Worked Example 3.1.3: Keep all three factors

For $xe^y=x+1$ with $x>0$, show that its second differentiation leads to an equation involving $y''$ and $(y')^2$, without using the quotient rule.

**Solution.**

Differentiate the relation once:

$$e^y+xe^y y'=1.$$

The second term has three factors. Differentiating again gives

$$e^y y'+e^y y'+xe^y(y')^2+xe^y y''=0.$$

Since $e^y>0$, divide by it and collect terms:

$$\boxed{xy''+x(y')^2+2y'=0}.$$

This relation is ready to be used in the next lesson. If $y'$ has already been found, substitute it only at the end.

::: {.warnbox title="Common mistake"}

Do not replace $\frac{\mathrm d}{\mathrm dx}(xy)$ by $xy'$ alone: the derivative is $y+xy'$. Every variable factor must be differentiated.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

A learner writes $\frac{\mathrm d}{\mathrm dx}\cos(x+y)=-\sin(x+y)y'$. Identify the missing part.

:::

### Your Turn

**3.1-Y1.** For $x^2+3y^2=12$, find the gradient at $(3,1)$ and the equation of the tangent.

**3.1-Y2.** Given $y^2+x\ln y=4$ with $y>0$, find $y'$ in terms of $x,y$. Explain why the point $(0,2)$ is on the curve.

### Independent Practice

**3.1-P1.** Find the gradient of $xy+\ln y=1$ at the point $(0,e)$. **[3]**

**3.1-P2.** The point $(1,2)$ lies on $y^2+x^3=5$. Determine the equation of its normal. **[3]**

**3.1-P3.** Given $y^3+xy=2$, obtain an expression for $y'$. Hence find the tangent gradient at $(1,1)$. **[3]**

**3.1-P4.** For the ellipse $x^2+4y^2=4$, find the points with horizontal tangents. Explain what happens at $(2,0)$ and $(-2,0)$. **[4]**

**3.1-P5.** Show that the tangent to $\sin(x+y)=2y$ at the origin has gradient 1. **[3]**

**3.1-P6.** The curve $ax^2+xy+y^2=14$ passes through $(1,3)$. Determine $a$ and hence find the tangent gradient at this point. **[4]**

## Lesson 3.2: Second derivatives of implicit functions

**Learning goals.** Obtain a general second derivative, evaluate it at a given point and use its sign to classify a stationary point.

### Two routes to the second derivative

The second derivative is $y''=\frac{\mathrm d}{\mathrm dx}(y')$. If the first derivative is a simple expression, differentiate it directly. If it is a complicated quotient, return to the equation obtained after the first differentiation, and differentiate that equation again. This often avoids a large quotient rule.

For example, if $y^2=4x+1$, then $2yy'=4$. Differentiate this relation again:

$$2(y')^2+2yy''=0,\qquad y''=-\frac{(y')^2}{y}=-\frac{4}{y^3}.$$

The last form uses the first derivative $y'=\frac2y$. Notice that the derivative of $yy'$ has two terms. The formula applies only on a differentiable branch with $y\ne0$.

### Expressions and values are different demands

| Question | Efficient method |
|---|---|
| Find $y''$ in terms of $x,y$ | Differentiate the first relation; isolate $y''$; replace $y'$ using the first derivative. |
| Find $y''$ at a point | Find $y'$ there; differentiate the general relation again; substitute the point and the known $y'$. |
| Determine the nature of a stationary point | Show $y'=0$ first, then evaluate $y''$. |

A positive second derivative at a stationary point indicates a local minimum; a negative value indicates a local maximum. If it is zero, the test is inconclusive: investigate the sign of $y'$ on either side if needed.

### Worked Example 3.2.1: Evaluate without a complicated quotient

For $x^2+xy+y^2=7$, find the exact value of $y''$ at $(1,2)$.

**Solution.**

First differentiate:

$$2x+y+(x+2y)y'=0.$$

At $(1,2)$, $4+5y'=0$, so $y'=-\frac45$. Differentiate the general equation again before substituting the point:

$$2+y'+(1+2y')y'+(x+2y)y''=0.$$

Therefore $(x+2y)y''+2(y')^2+2y'+2=0$. At the point,

$$5y''+\frac{32}{25}-\frac85+2=0.$$

Thus $5y''=-\frac{42}{25}$ and $\boxed{y''=-\frac{42}{125}}$.

### Worked Example 3.2.2: Obtain a general expression

The curve is given by $\ln(x+y)=2y$. Find $y'$ and show that $y''=-\frac{4(x+y)}{[2(x+y)-1]^3}$, where the derivatives exist.

**Solution.**

The logarithm requires $x+y>0$. Differentiating and multiplying by $x+y$ gives

$$1+y'=2(x+y)y',\qquad [2(x+y)-1]y'=1.$$

Hence $y'=\frac1{2(x+y)-1}$. Now differentiate the product relation:

$$2(1+y')y'+[2(x+y)-1]y''=0.$$

Let $s=x+y$ temporarily. Since $y'=\frac1{2s-1}$, we have $1+y'=\frac{2s}{2s-1}$. Substitution gives

$$y''=-\frac{2(1+y')y'}{2s-1}=-\frac{4s}{(2s-1)^3}.$$

Replace $s$ by $x+y$ to obtain the required result. The denominator cannot vanish on the differentiable branch. At $(1,0)$, for example, $y'=1$ and $y''=-4$.

### Worked Example 3.2.3: Classify a turning point

Show that the curve $x^2+2xy+3y^2=2$ has a stationary point at $(-1,1)$ and determine its nature.

**Solution.**

The point satisfies the equation. Differentiate and divide by 2:

$$x+y+(x+3y)y'=0.$$

At $(-1,1)$, $0+2y'=0$, so $y'=0$. Differentiate the general relation:

$$1+2y'+3(y')^2+(x+3y)y''=0.$$

At the stationary point, $1+2y''=0$, so $y''=-\frac12<0$. Therefore $(-1,1)$ is a local maximum point.

![A horizontal tangent at a local maximum; the sign of the second derivative classifies the point.](diagrams/implicit_stationary.svg){width=78%}

::: {.tipbox title="Exam tip"}

When you need a derivative at a point, keep the general derivative relation until you have differentiated it as often as required. Differentiating a numerical value such as $y'=-\frac45$ would incorrectly give zero.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

For $yy'=3x$, a student obtains $yy''=3$. What term is missing?

:::

### Your Turn

**3.2-Y1.** Given $y^3+x^2y=e^{2x}$, calculate $y'$ and $y''$ at $(0,1)$.

**3.2-Y2.** For $y^2=1+3x^2$, show that the upper branch has a local minimum at $(0,1)$.

### Independent Practice

**3.2-P1.** Find both derivatives of $x^2+y^2=25$ at $(3,4)$. Give exact answers. **[4]**

**3.2-P2.** For $e^y+xy=1+x$, show that $y'=1$ at the origin and hence find $y''$ there. **[4]**

**3.2-P3.** Find the second derivative of the curve $xy^2+y=1$ at $(0,1)$. **[4]**

**3.2-P4.** Given $x^2y+y^3=10$, obtain a relation between $y'',y',x,y$. Hence find $y''$ at $(1,2)$. **[5]**

**3.2-P5.** The curve $x^2+2xy+5y^2=16$ has two stationary points. Determine their coordinates and nature. **[6]**

**3.2-P6.** For $x=\ln y+y-1$ with $y>0$, show that $y'=\frac{y}{1+y}$. Deduce an expression for $y''$ in terms of $y$. **[4]**

## Lesson 3.3: Parametric differentiation and stationary points

**Learning goals.** Derive first and second derivatives for parametric curves; use exact coordinates and investigate stationary points and excluded parameter values.

### The independent variable is still x

Let $x=f(t)$ and $y=g(t)$. As $t$ varies, a point moves along a curve. The slope measures a change in $y$ relative to a change in $x$, not relative to the parameter. The chain rule gives

$$\frac{\mathrm dy}{\mathrm dt}=\frac{\mathrm dy}{\mathrm dx}\frac{\mathrm dx}{\mathrm dt},\qquad \frac{\mathrm dy}{\mathrm dx}=\frac{\frac{\mathrm dy}{\mathrm dt}}{\frac{\mathrm dx}{\mathrm dt}}.$$

The first derivative is usually a function of $t$. To differentiate again with respect to $x$, first differentiate it with respect to $t$, then divide again by $\frac{\mathrm dx}{\mathrm dt}$:

$$\boxed{\frac{\mathrm d^2y}{\mathrm dx^2}=\frac{\frac{\mathrm d}{\mathrm dt}\left(\frac{\mathrm dy}{\mathrm dx}\right)}{\frac{\mathrm dx}{\mathrm dt}}}.$$

In solutions, $x_t$ and $y_t$ denote $\frac{\mathrm dx}{\mathrm dt}$ and $\frac{\mathrm dy}{\mathrm dt}$. Both rules are valid where $\frac{\mathrm dx}{\mathrm dt}\ne0$. If it is zero, a vertical tangent may occur (when $\frac{\mathrm dy}{\mathrm dt}\ne0$). If both derivatives vanish, investigate separately; do not simply cancel the common zero and claim the original formula is defined there.

![The parameter identifies the point; the direction of the tangent depends on both component derivatives.](diagrams/parameter_trace.svg){width=80%}

::: {.warnbox title="Common mistake"}

$\frac{\mathrm d^2y}{\mathrm dx^2}$ is not $\frac{\frac{\mathrm d^2y}{\mathrm dt^2}}{\frac{\mathrm d^2x}{\mathrm dt^2}}$. The conversion from $t$ to $x$ must be made a second time.

:::

### Worked Example 3.3.1: Differentiate and divide twice

A curve has parametric equations $x=t^2+t$, $y=t^3$, for $t>0$. Find both derivatives in terms of $t$.

**Solution.**

Differentiate the component equations: $\frac{\mathrm dx}{\mathrm dt}=2t+1$ and $\frac{\mathrm dy}{\mathrm dt}=3t^2$. Hence

$$\frac{\mathrm dy}{\mathrm dx}=\frac{3t^2}{2t+1}.$$

Use the quotient rule with respect to $t$:

$$\frac{\mathrm d}{\mathrm dt}\left(\frac{3t^2}{2t+1}\right)=\frac{6t(2t+1)-6t^2}{(2t+1)^2}=\frac{6t(t+1)}{(2t+1)^2}.$$

Convert back to a derivative with respect to $x$ by dividing by $2t+1$:

$$\boxed{\frac{\mathrm d^2y}{\mathrm dx^2}=\frac{6t(t+1)}{(2t+1)^3}}.$$

All factors are positive for $t>0$, so the curve is concave upwards there.

### Worked Example 3.3.2: Use a logarithmic parameter

Given $x=\ln(1+t)$, $y=t^2-4t$ for $t>-1$, find the stationary point and determine its nature.

**Solution.**

Here $\frac{\mathrm dx}{\mathrm dt}=\frac1{1+t}>0$ and $\frac{\mathrm dy}{\mathrm dt}=2t-4$, so $y'=(2t-4)(1+t)$. It vanishes only at $t=2$ in the stated domain. The coordinates are $(\ln3,-4)$.

Differentiate the expression for $y'$ with respect to $t$:

$$\frac{\mathrm d}{\mathrm dt}[(2t-4)(1+t)]=4t-2.$$

Thus $y''=(4t-2)(1+t)$ and at $t=2$ it is $18>0$. The point $(\ln3,-4)$ is a local minimum. Notice that $t=-1$ is outside the domain and cannot give a stationary point.

![The minimum corresponds to the allowed parameter value t = 2.](diagrams/param_log.svg){width=74%}

### Worked Example 3.3.3: Find every stationary point on a trigonometric branch

For $x=\sin t$, $y=\cos3t$, $-\frac\pi2<t<\frac\pi2$, find all stationary points and classify them.

**Solution.**

Since $\frac{\mathrm dx}{\mathrm dt}=\cos t>0$ in the interval,

$$y'=-\frac{3\sin3t}{\cos t}.$$

Setting $\sin3t=0$ gives $t=-\frac\pi3,0,\frac\pi3$. Now differentiate the quotient, then divide by $\cos t$:

$$y''=\frac{-9\cos3t\cos t-3\sin3t\sin t}{\cos^3t}.$$

At a stationary point $\sin3t=0$, so $y''=-\frac{9\cos3t}{\cos^2t}$. At $t=0$, $y''=-9$; at $t=\pm\frac\pi3$, $y''=36$. Therefore $(0,1)$ is a local maximum and $(\pm\frac{\sqrt3}{2},-1)$ are local minima. The domain excludes the two endpoints.

![All three stationary points lie on the permitted parameter interval.](diagrams/param_trig.svg){width=80%}

### Stop and Think

::: {.keybox title="Think before revealing"}

If $x=t^3$, $y=t^2$, does $t=0$ give a stationary point simply because $\frac{\mathrm dy}{\mathrm dt}=0$?

:::

### Your Turn

**3.3-Y1.** For $x=e^t$, $y=t^2$, find $y'$ and $y''$ at $t=1$.

**3.3-Y2.** Given $x=2t+1$, $y=t^3-3t$, identify the stationary points and their nature.

### Independent Practice

**3.3-P1.** Find $y'$ and $y''$ in terms of $t$ for $x=t^3$, $y=\ln t$, $t>0$. **[4]**

**3.3-P2.** For $x=\frac1t$, $y=t^2+1$, $t>0$, show that $y''=6t^4$. **[3]**

**3.3-P3.** A curve is given by $x=t+\ln t$, $y=2\ln t$, $t>0$. Show that it has no stationary points and is concave down throughout its domain. **[4]**

**3.3-P4.** Given $x=t+\sin t$, $y=2\sin\frac t2$ for $0<t<2\pi$, show that $y'=\frac1{2\cos\frac t2}$ wherever the quotient is defined. State the excluded parameter value and evaluate $y''$ at $t=\frac\pi3$. **[5]**

**3.3-P5.** The curve $x=t^2+1$, $y=t^3-3t$ is restricted to $t>0$. Determine the stationary point and classify it. **[5]**

**3.3-P6.** For $x=t^2$, $y=t+2$, all real $t$, determine the equation of the tangent at $t=0$ and the value of $y''$ at $t=-1$. **[4]**

## Lesson 3.4: Differentiating hyperbolic functions

**Learning goals.** Derive the six derivative rules, apply chain and product rules, and simplify answers using hyperbolic identities.

### Derivatives from the exponential definitions

Recall $\sinh x=\frac12(e^x-e^{-x})$ and $\cosh x=\frac12(e^x+e^{-x})$. Differentiating the definitions shows that

$$\frac{\mathrm d}{\mathrm dx}\sinh x=\frac12(e^x+e^{-x})=\cosh x,$$

$$\frac{\mathrm d}{\mathrm dx}\cosh x=\frac12(e^x-e^{-x})=\sinh x.$$

Unlike the circular cosine, the derivative of $\cosh x$ has no minus sign. For $\tanh x=\frac{\sinh x}{\cosh x}$, use the quotient rule and the identity $\cosh^2x-\sinh^2x=1$:

$$\frac{\mathrm d}{\mathrm dx}\tanh x=\frac{\cosh^2x-\sinh^2x}{\cosh^2x}=\operatorname{sech}^2x.$$

### Derivatives of the reciprocal functions

Use the same ideas rather than memorising an unrelated set of formulas. As $\operatorname{sech} x=(\cosh x)^{-1}$, the chain rule gives

$$\frac{\mathrm d}{\mathrm dx}\operatorname{sech} x=-\frac{\sinh x}{\cosh^2x}=-\operatorname{sech} x\tanh x.$$

Similarly, using $\operatorname{cosech} x=(\sinh x)^{-1}$, we obtain

$$\frac{\mathrm d}{\mathrm dx}\operatorname{cosech} x=-\frac{\cosh x}{\sinh^2x}=-\operatorname{cosech} x\coth x.$$

Finally, $\coth x=\frac{\cosh x}{\sinh x}$, so

$$\frac{\mathrm d}{\mathrm dx}\coth x=\frac{\sinh^2x-\cosh^2x}{\sinh^2x}=-\operatorname{cosech}^2x.$$

| Function | Derivative | In MF19? |
|---|---|---|
| $\sinh x$ | $\cosh x$ | Yes |
| $\cosh x$ | $\sinh x$ | Yes |
| $\tanh x$ | $\operatorname{sech}^2x$ | Yes |
| $\operatorname{sech} x$ | $-\operatorname{sech} x\tanh x$ | Derive |
| $\operatorname{cosech} x$ | $-\operatorname{cosech} x\coth x$ | Derive |
| $\coth x$ | $-\operatorname{cosech}^2x$ | Derive |

The last two functions are undefined at $x=0$. For a composite function, replace the argument by $u$ and multiply by $u'$; for example $\frac{\mathrm d}{\mathrm dx}\tanh(3x)=3\operatorname{sech}^2(3x)$.

![Blue: original function. Orange: its derivative, positive for all real x.](diagrams/hyper_derivative_pairs.svg){width=100%}

### Worked Example 3.4.1: Combine the product rule and a reciprocal derivative

Given $y=3x\operatorname{sech}(2x)$, show that $y'=3\operatorname{sech}(2x)[1-2x\tanh(2x)]$.

**Solution.**

Differentiate $3x$ and $\operatorname{sech}(2x)$ separately. The inner derivative of $2x$ is 2.

$$y'=3\operatorname{sech}(2x)-6x\operatorname{sech}(2x)\tanh(2x).$$

Factor out $3\operatorname{sech}(2x)$:

$$\boxed{y'=3\operatorname{sech}(2x)[1-2x\tanh(2x)]}.$$

At $x=0$, $y'=3$, which also agrees with the fact that $\operatorname{sech}(0)=1$.

### Worked Example 3.4.2: Prove a minimum without solving a complicated equation

The curve $y=\ln(\cosh3x)$ has a stationary point. Find its coordinates and prove that it is the only stationary point and is a minimum.

**Solution.**

Since $\cosh3x\ge1$, the logarithm is defined for every real $x$. By the chain rule,

$$y'=\frac{3\sinh3x}{\cosh3x}=3\tanh3x.$$

The only zero of $\tanh3x$ is $x=0$. At $x=0$, $y=\ln1=0$. A second differentiation gives

$$y''=9\operatorname{sech}^2(3x)>0.$$

Hence $(0,0)$ is the only stationary point, a minimum. Since $y\ge0$ throughout the domain, it is also the global minimum.

![The gradient changes from negative to positive, and the second derivative is positive throughout.](diagrams/log_cosh.svg){width=76%}

### Worked Example 3.4.3: Simplify before differentiating again

For $y=\sinh^2(2x)$, obtain the first and second derivatives in terms of hyperbolic functions of $4x$.

**Solution.**

Differentiate the square using the chain rule twice:

$$y'=4\sinh(2x)\cosh(2x)=2\sinh(4x).$$

The double-angle identity has simplified a product to one function. Now differentiate the simplified expression:

$$\boxed{y''=8\cosh(4x)}.$$

Equivalently, start from $\sinh^2(2x)=\frac12(\cosh4x-1)$ and differentiate twice. Both methods give the same result.

::: {.tipbox title="Exam tip"}

If a question asks you to prove a particular form, choose an identity that converts your derivative to that form. For example, $\cosh^2x+\sinh^2x=\cosh2x$ and $1-\tanh^2x=\operatorname{sech}^2x$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Which is correct: $(\cosh x)'=-\sinh x$ or $(\cosh x)'=\sinh x$? Explain without referring to a formula list.

:::

### Your Turn

**3.4-Y1.** Differentiate $y=x^2\coth x$, where $x\ne0$. Give a factorised answer.

**3.4-Y2.** Find the value of the second derivative of $y=\tanh(2x)$ at $x=0$, and explain why the answer is zero.

### Independent Practice

**3.4-P1.** Starting with $\operatorname{cosech} x=\frac1{\sinh x}$, derive the derivative of $\operatorname{cosech}(3x)$ with respect to $x$. **[3]**

**3.4-P2.** Express $\frac{\mathrm d}{\mathrm dx}\ln(\sinh2x)$ in terms of $\coth$, for $x>0$. **[2]**

**3.4-P3.** Given $y=e^{\tanh x}$, show that $y'=y(1-\tanh^2x)$ and hence find $y''$ at $x=0$. **[4]**

**3.4-P4.** Find the derivative of $y=\cosh x\sinh x$ and hence show that the function is strictly increasing on $\mathbb R$. **[3]**

**3.4-P5.** The relation $x\sinh y+y=2$ defines $y$ locally in terms of $x$. Find the gradient at $(0,2)$ and an equation of its tangent. **[4]**

**3.4-P6.** For $y=\cosh x-2\sinh x$, show that $y'$ never vanishes. Deduce whether $y$ is increasing or decreasing. **[4]**

## Lesson 3.5: Differentiating inverse functions

**Learning goals.** Find and justify derivatives of inverse trigonometric and hyperbolic functions, including the correct branch and chain factor.

### Reverse the inverse function

The superscript $-1$ denotes an inverse function here, not a reciprocal. For example, $y=\sin^{-1}x$ means $\sin y=x$ with $-\frac\pi2\le y\le\frac\pi2$. Differentiate this relation and use the principal range to choose the correct sign when taking square roots.

For arcsine, $\cos y\,y'=1$ and $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$ on the principal branch. Thus $y'=\frac1{\sqrt{1-x^2}}$ for $-1<x<1$.

For arccosine, $\cos y=x$, $0\le y\le\pi$. Then $-\sin y\,y'=1$ and $\sin y=\sqrt{1-x^2}$, giving $y'=-\frac1{\sqrt{1-x^2}}$ in the interior of the domain.

For arctangent, $\tan y=x$ gives $\sec^2y\,y'=1$; use $\sec^2y=1+\tan^2y$ to obtain $y'=\frac1{1+x^2}$ for all real $x$.

![The principal inverse branches fix the sign of the derivative; arcsine increases and arccosine decreases.](diagrams/inverse_trig.svg){width=88%}

### Apply the same reasoning to hyperbolic functions

| Inverse relation | Differentiated equation and identity |
|---|---|
| $\sinh y=x$ | $\cosh y\,y'=1$; $\cosh y=\sqrt{1+x^2}>0$ |
| $\cosh y=x$, $y\ge0$ | $\sinh y\,y'=1$; $\sinh y=\sqrt{x^2-1}$ |
| $\tanh y=x$ | $\operatorname{sech}^2y\,y'=1$; $\operatorname{sech}^2y=1-x^2$ |

The derivative of $\cosh^{-1}x$ is finite only for $x>1$, although the function is defined at $x=1$. For $\tanh^{-1}x$ both the function and its derivative require $|x|<1$.

| Function | Derivative | Domain of derivative |
|---|---|---|
| $\sin^{-1}x$ | $\frac1{\sqrt{1-x^2}}$ | $-1<x<1$ |
| $\cos^{-1}x$ | $-\frac1{\sqrt{1-x^2}}$ | $-1<x<1$ |
| $\tan^{-1}x$ | $\frac1{1+x^2}$ | $x\in\mathbb R$ |
| $\sinh^{-1}x$ | $\frac1{\sqrt{1+x^2}}$ | $x\in\mathbb R$ |
| $\cosh^{-1}x$ | $\frac1{\sqrt{x^2-1}}$ | $x>1$ |
| $\tanh^{-1}x$ | $\frac1{1-x^2}$ | $-1<x<1$ |

All six are provided in MF19 (arctangent in the Pure Mathematics section). However, you may be asked to establish them or to adapt the method to an unfamiliar inverse function. A composite argument must be differentiated separately.

![The inverse of cosh x uses the non-negative x branch; the inverse has a vertical tangent direction at its endpoint.](diagrams/inverse_hyp.svg){width=80%}

### Worked Example 3.5.1: Derive the same inverse derivative in two ways

Show that $\frac{\mathrm d}{\mathrm dx}\cosh^{-1}x=\frac1{\sqrt{x^2-1}}$ for $x>1$, (i) using implicit differentiation, and (ii) using its logarithmic form.

**Solution.**

**(i) Implicit route.** Let $y=\cosh^{-1}x$ on the principal branch. Then $\cosh y=x$ and $\sinh y\,y'=1$. Since $x>1$, $y>0$ and $\sinh y>0$. The fundamental identity gives

$$\sinh y=\sqrt{\cosh^2y-1}=\sqrt{x^2-1}.$$

Thus $y'=\frac1{\sqrt{x^2-1}}$.

**(ii) Logarithmic route.** Use $y=\ln(x+\sqrt{x^2-1})$. The derivative of the inner expression is $1+\frac{x}{\sqrt{x^2-1}}$. Hence

$$y'=\frac{1+\frac{x}{\sqrt{x^2-1}}}{x+\sqrt{x^2-1}}=\frac{\sqrt{x^2-1}+x}{\sqrt{x^2-1}(x+\sqrt{x^2-1})}=\frac1{\sqrt{x^2-1}}.$$

Both methods give the same result; the first is usually shorter.

### Worked Example 3.5.2: Second derivative of a product

For $y=x\sinh^{-1}(2x)$, find $y'$ and show that $y''=\frac{4+8x^2}{(1+4x^2)^{3/2}}$.

**Solution.**

Apply the product and chain rules:

$$y'=\sinh^{-1}(2x)+\frac{2x}{\sqrt{1+4x^2}}.$$

Differentiate again, using the power form of the second term:

$$y''=\frac2{\sqrt{1+4x^2}}+\frac2{\sqrt{1+4x^2}}-\frac{8x^2}{(1+4x^2)^{3/2}}.$$

Write all terms over the common denominator:

$$y''=\frac{4(1+4x^2)-8x^2}{(1+4x^2)^{3/2}}=\boxed{\frac{4+8x^2}{(1+4x^2)^{3/2}}}.$$

### Worked Example 3.5.3: Transfer the method to an unfamiliar inverse

Define $y=\operatorname{sech}^{-1}t$ using the branch $y\ge0$, for $0<t<1$. Establish its derivative and find the gradient at $t=\frac35$.

**Solution.**

The inverse relation is $\operatorname{sech} y=t$. By implicit differentiation,

$$-\operatorname{sech} y\tanh y\frac{\mathrm dy}{\mathrm dt}=1.$$

For the stated domain, $y>0$ and $\tanh y>0$. Using $\tanh^2y=1-\operatorname{sech}^2y$, we get $\tanh y=\sqrt{1-t^2}$. Therefore

$$\boxed{\frac{\mathrm dy}{\mathrm dt}=-\frac1{t\sqrt{1-t^2}}}.$$

At $t=\frac35$, $\sqrt{1-t^2}=\frac45$, so the derivative is $-\frac{25}{12}$. This is an application of the general method, not a new formula to memorise.

![The inverse of sech on its decreasing positive branch is decreasing.](diagrams/inverse_sech.svg){width=76%}

::: {.warnbox title="Common mistake"}

$\cosh^{-1}x$ is not $\operatorname{sech} x$. Also, $(\sin^{-1}(2x))'=\frac{2}{\sqrt{1-4x^2}}$, not $\frac1{\sqrt{1-4x^2}}$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Why must the derivative of $\cos^{-1}x$ be negative on $(-1,1)$?

:::

### Your Turn

**3.5-Y1.** Find $\frac{\mathrm dy}{\mathrm dx}$ for $y=\tan^{-1}(3x)$, and then $y''$.

**3.5-Y2.** Determine the derivative and its domain for $y=\tanh^{-1}(2x-1)$.

### Independent Practice

**3.5-P1.** Using the inverse relation, establish the derivative of $\sinh^{-1}(3x)$. **[3]**

**3.5-P2.** Find $y'$ for $y=x\cos^{-1}x$ and the gradient at $x=0$. **[3]**

**3.5-P3.** Given $y=\cosh^{-1}(1+2x)$, $x>0$, show that $y'=\frac1{\sqrt{x(x+1)}}$. **[3]**

**3.5-P4.** The curve is $y=\sin^{-1}(x^2)$ for $-1<x<1$. Locate and classify its stationary point. **[4]**

**3.5-P5.** If $y=\tanh^{-1}x$, find $y''$ and state the intervals on which it is positive and negative. **[4]**

**3.5-P6.** Given $y=\ln(x+\sqrt{x^2+4})$, show that $y'=\frac1{\sqrt{x^2+4}}$. Hence express $y$ in terms of $\sinh^{-1}(\frac{x}{2})$. **[5]**

## Lesson 3.6: Deriving Maclaurin series

**Learning goals.** Construct a Maclaurin expansion using successive derivatives, distinguish term-count and order requirements, and use a polynomial to estimate function values.

### Why a polynomial can approximate a function

Near $x=0$, a polynomial can match a function's value, gradient and successive derivatives. Suppose $f(x)$ has a Maclaurin expansion beginning

$$f(x)=a_0+a_1x+a_2x^2+a_3x^3+\cdots.$$

Set $x=0$ to find $a_0=f(0)$. Differentiate and set $x=0$ to get $a_1=f'(0)$; differentiate twice to get $2a_2=f''(0)$; differentiate three times to get $6a_3=f'''(0)$. This leads to the MF19 result

$$\boxed{f(x)=f(0)+xf'(0)+\frac{x^2}{2!}f''(0)+\frac{x^3}{3!}f'''(0)+\cdots}.$$

Here $n!$ is the product of the positive integers up to $n$, and $0!=1$. The coefficient of $x^n$ is $\frac{f^{(n)}(0)}{n!}$. You are not required to derive a general coefficient formula for an arbitrary function.

The finite sum is a Maclaurin polynomial, so an estimate made by evaluating it should use $\approx$, not exact equality. A series written with dots represents the omitted higher-degree terms. In this chapter we use expansions near zero where the functions are smooth and the series represent them; we do not need a general convergence proof.

![Near the origin the linear, quadratic and cubic polynomials increasingly match the exponential curve.](diagrams/mac_exp.svg){width=90%}

### Read the required number of terms carefully

- *Up to and including the term in $x^4$* means keep powers at most four, including the constant term if nonzero.
- *First three non-zero terms* means keep differentiating until three nonzero coefficients have been found, even if their powers are not consecutive.

An even function has only even powers in its Maclaurin expansion; an odd function has only odd powers. Use symmetry to check your answer, but if the question asks you to derive the series by differentiation, show the necessary derivative values.

### Worked Example 3.6.1: Derive an expansion using derivatives

Find the Maclaurin expansion of $f(x)=\frac1{1+2x}$ up to and including $x^3$, using differentiation.

**Solution.**

Write $f(x)=(1+2x)^{-1}$ and differentiate successively, each time retaining the factor 2 from the chain rule.

| Derivative | Expression | Value at zero |
|---|---|---:|
| $f$ | $(1+2x)^{-1}$ | 1 |
| $f'$ | $-2(1+2x)^{-2}$ | $-2$ |
| $f''$ | $8(1+2x)^{-3}$ | 8 |
| $f'''$ | $-48(1+2x)^{-4}$ | $-48$ |

Substitute into the Maclaurin formula:

$$f(x)=1-2x+\frac{8x^2}{2!}-\frac{48x^3}{3!}+\cdots$$

$$\boxed{f(x)=1-2x+4x^2-8x^3+\cdots}.$$

As a check, multiplying by $1+2x$ cancels every nonconstant term through degree three. This series is valid for $|2x|<1$.

### Worked Example 3.6.2: Differentiate a product systematically

Obtain the first three non-zero terms of the Maclaurin series of $f(x)=e^{2x}\sin x$ using derivatives at zero.

**Solution.**

Repeated product differentiation gives

$$\begin{aligned}f'(x)&=e^{2x}(2\sin x+\cos x),\\ f''(x)&=e^{2x}(3\sin x+4\cos x),\\ f'''(x)&=e^{2x}(2\sin x+11\cos x).\end{aligned}$$

At zero, $f(0)=0$, $f'(0)=1$, $f''(0)=4$ and $f'''(0)=11$. Therefore

$$\boxed{e^{2x}\sin x=x+2x^2+\frac{11}{6}x^3+\cdots}.$$

The constant is zero; the three nonzero terms have degrees 1, 2 and 3. Use a table of derivative values to avoid losing factors.

### Worked Example 3.6.3: Recognise zero derivatives and estimate a value

Using differentiation, find the first three non-zero terms of the expansion of $\cosh2x$. Hence estimate $\cosh(0.2)$.

**Solution.**

Let $f(x)=\cosh2x$. Then $f'(x)=2\sinh2x$, $f''(x)=4\cosh2x$, $f'''(x)=8\sinh2x$ and $f^{(4)}(x)=16\cosh2x$.

At zero the values are $1,0,4,0,16$. Therefore

$$\boxed{\cosh2x=1+2x^2+\frac23x^4+\cdots}.$$

Set $x=0.1$ (so that $2x=0.2$):

$$\cosh(0.2)\approx1+2(0.1)^2+\frac23(0.1)^4\approx1.020066667.$$

This is an approximation from the three-term polynomial, not a claim that the true value is correct to every printed digit. The next term is positive and small, as expected for a hyperbolic cosine.

![A fourth-degree approximation includes the first three non-zero terms of this even function.](diagrams/mac_cosh.svg){width=80%}

::: {.warnbox title="Common mistake"}

If $f''(0)=8$, the coefficient of $x^2$ is $\frac8{2!}=4$, not 8. A zero derivative does not count as a non-zero term.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

For $\sin x$, what are the first three non-zero powers? What powers occur if the instruction is instead to expand through $x^3$?

:::

### Your Turn

**3.6-Y1.** By differentiating, obtain the first three terms (including any nonzero constant) of $e^{-3x}$.

**3.6-Y2.** Find the first three non-zero terms of $\cos(3x)$ by calculating the derivatives at zero.

### Independent Practice

**3.6-P1.** Derive the expansion of $\ln(1+3x)$ up to $x^3$. **[4]**

**3.6-P2.** For $f(x)=xe^x$, obtain $f^{(4)}(x)$ by repeated differentiation and hence give the expansion through $x^4$. **[5]**

**3.6-P3.** A function has $f(0)=2$, $f'(0)=-1$, $f''(0)=0$, $f^{(3)}(0)=12$, $f^{(4)}(0)=-24$. Write its expansion through degree four. Explain why the quadratic term is absent. **[3]**

**3.6-P4.** The Maclaurin expansion of $f$ begins $a+bx+cx^2+dx^3$ where $f(0)=3$, $f'(0)=2$, $f''(0)=-6$ and $f^{(3)}(0)=9$. Find $a,b,c,d$. **[3]**

**3.6-P5.** Find the first three non-zero terms for $\sinh(3x)$ by successive differentiation. Use them to estimate $\sinh0.3$. **[5]**

**3.6-P6.** Given $f(x)=\sin^{-1}x$, use $f'(x)=\frac1{\sqrt{1-x^2}}$ to obtain $f''(0)$ and $f'''(0)$. Hence find its expansion through $x^3$. **[4]**

## Lesson 3.7: Using and manipulating standard expansions

**Learning goals.** Select appropriate MF19 expansions, substitute arguments, multiply and divide series to the required order, and obtain a new series by differentiation or integration.

### Choose a route before doing any algebra

If a question says *using standard expansions*, use the formula sheet rather than repeatedly differentiating a complicated function. If it specifically says *by differentiation*, show the derivatives and their values. In either case, keep enough terms to reach the requested degree.

**MF19 provides the following eight standard expansions.** The first few terms are reproduced here as a working reference; the intervals below are those of the full series, not a guarantee of numerical accuracy for a short polynomial.

| Function | Expansion near zero | Validity of series |
|---|---|---|
| $e^x$ | $1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$ | All real $x$ |
| $\ln(1+x)$ | $x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots$ | $-1<x\le1$ |
| $\sin x$ | $x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots$ | All real $x$ |
| $\cos x$ | $1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots$ | All real $x$ |
| $\tan^{-1}x$ | $x-\frac{x^3}{3}+\frac{x^5}{5}-\cdots$ | $-1\le x\le1$ |
| $\sinh x$ | $x+\frac{x^3}{3!}+\frac{x^5}{5!}+\cdots$ | All real $x$ |
| $\cosh x$ | $1+\frac{x^2}{2!}+\frac{x^4}{4!}+\cdots$ | All real $x$ |
| $\tanh^{-1}x$ | $x+\frac{x^3}{3}+\frac{x^5}{5}+\cdots$ | $-1<x<1$ |

For composite functions, substitute the whole argument into the standard expansion, then retain the necessary powers. For example, to expand $\cos(x^2)$ through $x^4$, the first two terms of cosine are enough: $1-\frac{x^4}{2}+\cdots$. Do not include $x^8$ in a fourth-degree polynomial.

For a product, add the degrees of the factors. For a quotient with a nonzero denominator at zero, assume an unknown polynomial and compare coefficients after multiplying by the denominator. This is often simpler than repeated quotient differentiation. The binomial expansion from 9709 is also available when the expression has a suitable form.

### Worked Example 3.7.1: Use a shifted logarithm for an exact coefficient and estimate

Obtain the expansion of $\ln(3+2x)$ through $x^3$. Hence estimate $\ln(3.06)$ in terms of $\ln 3$ and a decimal correction.

**Solution.**

Extract the constant factor inside the logarithm:

$$\ln(3+2x)=\ln3+\ln\left(1+\frac{2x}{3}\right).$$

The expansion of $\ln(1+u)$ is available in MF19. Use $u=\frac{2x}{3}$:

$$\boxed{\ln(3+2x)=\ln3+\frac23x-\frac29x^2+\frac8{81}x^3+\cdots}.$$

For $3+2x=3.06$, $x=0.03$, so $u=0.02$. The correction is

$$0.02-\frac{(0.02)^2}{2}+\frac{(0.02)^3}{3}=0.019802666\ldots.$$

Thus $\ln(3.06)\approx\ln3+0.019802667$. This is the estimated correction from the cubic polynomial. It is not an assertion of nine-place accuracy for the exact value.

### Worked Example 3.7.2: Find the required coefficient of a product

Find the Maclaurin expansion of $e^x\cos(2x)$ through $x^3$.

**Solution.**

Use two standard series, retaining the necessary powers:

$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\cdots,$$
$$\cos(2x)=1-2x^2+\cdots.$$

Multiply, considering each output degree in turn:

| Power | Contributions | Coefficient |
|---|---|---|
| $x^0$ | $1\cdot1$ | $1$ |
| $x^1$ | $x\cdot1$ | $1$ |
| $x^2$ | $\frac12x^2-2x^2$ | $-\frac32$ |
| $x^3$ | $\frac16x^3-2x^3$ | $-\frac{11}{6}$ |

Therefore

$$\boxed{e^x\cos(2x)=1+x-\frac32x^2-\frac{11}{6}x^3+\cdots}.$$

Only terms whose degrees sum to at most three contribute. In particular, the omitted cosine term of degree four cannot change any of these coefficients.

![The cubic polynomial matches the function locally; farther from zero it is only an approximation.](diagrams/mac_product.svg){width=78%}

### Worked Example 3.7.3: Obtain a quotient by matching coefficients

Using the expansions of $\sinh x$ and $\cosh x$, find the first three non-zero terms of $\tanh x$.

**Solution.**

As $\tanh x$ is odd, write $\tanh x=ax+bx^3+cx^5+\cdots$. Multiply by $\cosh x$ to obtain $\sinh x$:

$$\left(ax+bx^3+cx^5+\cdots\right)\left(1+\frac{x^2}{2}+\frac{x^4}{24}+\cdots\right)=x+\frac{x^3}{6}+\frac{x^5}{120}+\cdots.$$

Comparing coefficients gives

$$a=1,\qquad b+\frac a2=\frac16,$$
$$c+\frac b2+\frac a{24}=\frac1{120}.$$

Hence $b=-\frac13$ and $c=\frac{2}{15}$. Therefore

$$\boxed{\tanh x=x-\frac{x^3}{3}+\frac{2x^5}{15}+\cdots}.$$

Notice the alternating signs, in contrast to the supplied expansion of $\tanh^{-1}x$. There is no need to memorise this extra expansion.

### Worked Example 3.7.4: Use a derivative to obtain a new expansion

Using the result for $\tanh x$ above, obtain the first three non-zero terms of $\ln(\cosh x)$.

**Solution.**

Since $\frac{\mathrm d}{\mathrm dx}\ln(\cosh x)=\tanh x$, integrate the expansion term by term near zero:

$$\ln(\cosh x)=C+\frac{x^2}{2}-\frac{x^4}{12}+\frac{x^6}{45}+\cdots.$$

At $x=0$, $\ln(\cosh0)=0$, so $C=0$. Thus

$$\boxed{\ln(\cosh x)=\frac{x^2}{2}-\frac{x^4}{12}+\frac{x^6}{45}+\cdots}.$$

When differentiating an expansion, every nonconstant degree decreases by one. When integrating, the degrees increase by one; determine the constant from the original function. Work with enough terms before applying either operation.

![The integrated sixth-degree polynomial and the original function near zero.](diagrams/mac_logcosh.svg){width=78%}

::: {.tipbox title="Exam tip"}

When asked for terms through $x^n$, count degrees after substitution, multiplication or differentiation. An omitted high-degree term may become relevant if a subsequent operation lowers its degree.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Which terms of $\sin x$ and $e^x$ are needed for $e^x\sin x$ through $x^3$? Must you retain the cubic exponential term?

:::

### Your Turn

**3.7-Y1.** Use standard expansions to obtain $\cosh(3x^2)$ through $x^8$.

**3.7-Y2.** Find the first three non-zero terms of $\frac1{\cosh x}$ by multiplying an unknown even polynomial by $\cosh x$.

### Independent Practice

**3.7-P1.** Obtain the first three non-zero terms of $\tan^{-1}(2x)$. Hence estimate $\tan^{-1}(0.2)$ using these terms. **[4]**

**3.7-P2.** Find the coefficients of $x^2$ and $x^4$ in the Maclaurin expansion of $e^{x^2}\cos x$. **[3]**

**3.7-P3.** By using a binomial expansion of the derivative, or otherwise, find the first three non-zero terms of $\sinh^{-1}x$. **[4]**

**3.7-P4.** Given that $f(x)=\frac{\sin x}{x}$ for $x\ne0$ and $f(0)=1$, find the expansion through $x^4$. Hence estimate $\frac{\sin0.2}{0.2}$. **[4]**

**3.7-P5.** Show that $\ln(1-x^2)$ has no odd-powered terms. Obtain its expansion through $x^6$ using a standard expansion. **[3]**

**3.7-P6.** Let $f(x)=\sin x\cosh x$. Find the first three non-zero terms of its series. Explain why the term in $x^4$ is absent. **[5]**

## Lesson 3.8: Maclaurin series by successive implicit differentiation

**Learning goals.** Use a differential relation to obtain the derivative values at zero efficiently; handle higher derivatives and implicit branches.

### Work with the relation, not a growing quotient

Some functions are easier to differentiate after the first derivative has been rewritten in terms of the original function. The syllabus explicitly includes successive implicit differentiation. For example, for $y=\tan x$,

$$y'=\sec^2x=1+y^2.$$

Repeatedly differentiate this relation, applying the product rule. A useful procedure is to find $y(0)$ first, write general expressions for successive derivatives, and only then evaluate at zero. You may also rewrite each derivative in terms of $y$ if that makes the next differentiation simpler.

For a curve given implicitly by an equation in $x,y$, begin at the specified branch, obtain a relation for $y'$, and repeat. Avoid replacing a variable expression by its value at zero before taking the next derivative. The coefficient of $x^r$ is always $\frac{y^{(r)}(0)}{r!}$.

### Worked Example 3.8.1: Use the differential relation for tangent

Given $y=\tan x$, show that $y''=2y+2y^3$. Hence obtain the first three non-zero terms of its Maclaurin expansion.

**Solution.**

Use $1+\tan^2x=\sec^2x$ to write $y'=1+y^2$. Differentiate:

$$y''=2yy'=2y(1+y^2)=2y+2y^3.$$

Continue using $y'=1+y^2$ to simplify:

$$y'''=(2+6y^2)y'=2+8y^2+6y^4,$$
$$y^{(4)}=(16y+24y^3)y',$$
$$y^{(5)}=(16+72y^2)(y')^2+(16y+24y^3)y''.$$

At $x=0$, $y=0$ and $y'=1$. Thus the following values are obtained:

| Order | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Value at zero | 0 | 1 | 0 | 2 | 0 | 16 |

Substitute in the Maclaurin formula:

$$\boxed{\tan x=x+\frac{x^3}{3}+\frac{2x^5}{15}+\cdots}.$$

The first three non-zero terms require the fifth derivative, not just the third.

![The third- and fifth-degree approximations to tan x on an interval around zero.](diagrams/mac_tan.svg){width=78%}

### Worked Example 3.8.2: Differentiate a relation containing x and y

The implicit curve $y^2+xy=1$ passes through $(0,1)$. Obtain the Maclaurin series of this branch through $x^3$.

**Solution.**

Start with $y(0)=1$. Differentiating gives

$$2yy'+y+xy'=0,\quad (2y+x)y'+y=0.$$

At zero, $2y'+1=0$, so $y'(0)=-\frac12$. Differentiate the general equation again:

$$ (2y+x)y''+2(y')^2+2y'=0.$$

At zero, $2y''+\frac12-1=0$, hence $y''(0)=\frac14$.

One more differentiation gives

$$ (2y+x)y'''+(6y'+3)y''=0.$$

Since $6y'(0)+3=0$, we get $y'''(0)=0$. Therefore

$$\boxed{y=1-\frac x2+\frac{x^2}{8}+0x^3+\cdots}.$$

The other branch has $y(0)=-1$ and is a different function. The given point determines which expansion is required.

![Two distinct branches; the approximation is to the branch through (0, 1), not the lower branch.](diagrams/implicit_branch.svg){width=78%}

### Worked Example 3.8.3: Use an exponential relation for successive derivatives

Given $y=\ln(1+2x)$, use $y'=2e^{-y}$ to find the first four non-zero terms of its Maclaurin expansion.

**Solution.**

Since $e^y=1+2x$, differentiation gives $e^yy'=2$ and $y'=2e^{-y}$. Repeated differentiation, substituting the first derivative each time, gives

$$y''=-2e^{-y}y'=-4e^{-2y},$$
$$y'''=8e^{-2y}y'=16e^{-3y},$$
$$y^{(4)}=-48e^{-3y}y'=-96e^{-4y}.$$

At $x=0$, $y=0$. The first four derivative values are $2,-4,16,-96$, so

$$\boxed{y=2x-2x^2+\frac83x^3-4x^4+\cdots}.$$

The result agrees with the standard logarithmic expansion but the question specifies the differential relation, so the working above is needed.

### Worked Example 3.8.4: Use a relation for the inverse hyperbolic tangent

Given $y=\tanh^{-1}(2x)$, establish $(1-4x^2)y'=2$. Hence find the first three non-zero terms using successive differentiation.

**Solution.**

The derivative is $y'=\frac2{1-4x^2}$, so the stated relation holds for $|x|<\frac12$. Let $g=1-4x^2$, with $g'=-8x$ and $g''=-8$.

Differentiate $gy'=2$ to obtain $gy''+g'y'=0$. Differentiating again gives

$$gy'''+2g'y''+g''y'=0.$$

The next two differentiated relations are

$$gy^{(4)}+3g'y'''+3g''y''=0,$$
$$gy^{(5)}+4g'y^{(4)}+6g''y'''=0.$$

At zero, $g=1$, $g'=0$, $g''=-8$. Therefore $y(0)=0$, $y'(0)=2$, $y''(0)=0$, $y'''(0)=16$, $y^{(4)}(0)=0$ and $y^{(5)}(0)=6\cdot8\cdot16=768$.

$$\boxed{y=2x+\frac83x^3+\frac{32}{5}x^5+\cdots}.$$

This illustrates how a simple differential relation can avoid repeated differentiation of a reciprocal. No general coefficient formula is needed.

::: {.warnbox title="Common mistake"}

Do not confuse $y^{(4)}$ (the fourth derivative) with $y^4$ (the fourth power). In a relation such as $y'=1+y^2$, differentiating $y^2$ gives $2yy'$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

If $y'=1-y^2$ and $y(0)=0$, a student substitutes $y=0$ and then differentiates $y'(0)=1$ to get all higher derivatives zero. Explain the mistake.

:::

### Your Turn

**3.8-Y1.** For $y=\tanh(2x)$, show that $y'=2(1-y^2)$ and use this to obtain the series through $x^3$.

**3.8-Y2.** The curve $y^2+2xy=4$ passes through $(0,2)$. Find its expansion through $x^2$ by differentiating the relation.

### Independent Practice

**3.8-P1.** Given $y=\tanh x$, use $y'=1-y^2$ to obtain the first three non-zero terms of its Maclaurin series. **[6]**

**3.8-P2.** The branch of $e^y+x+y=1$ through the origin is a function of $x$. Find $y'(0)$, $y''(0)$ and its series through $x^2$. **[5]**

**3.8-P3.** For $y=\tan(2x)$, establish a relation between $y'$ and $y$, and hence determine the coefficient of $x^5$ in the Maclaurin series. **[6]**

**3.8-P4.** Let $y=\sin^{-1}x$. Show that $(1-x^2)y''=xy'$. By differentiating this relation once, find $y'''(0)$ and the expansion through $x^3$. **[5]**

**3.8-P5.** Given $y=\ln(1-x)$, express $y'$ as a function of $y$. Hence use successive differentiation to find four non-zero terms. **[5]**

**3.8-P6.** The branch of $y^3+xy=1$ with $y(0)=1$ is considered. Find its first three non-zero Maclaurin terms by successive implicit differentiation. **[7]**

## Lesson 3.9: Mixed examination problems

**Learning goals.** Choose suitable methods independently, combine previous results with later parts, and produce a complete exact argument.

### Plan the solution before calculating

Read the mathematical demand in each part. A request to **show that** gives a target, not permission to quote it without working. **Hence** asks you to use a previous result. **Find the exact value** requires exact algebra until the final answer. In a Maclaurin question, underline the requested degree or number of non-zero terms before starting.

| Starting information | First action |
|---|---|
| A relation involving $x$ and $y$ | Differentiate both sides; retain the derivative equation. |
| $x$ and $y$ expressed in $t$ | Find both component derivatives; use the chain rule twice if necessary. |
| An inverse function | Reverse the relation or use an established logarithmic form. |
| A request for a local expansion | Decide whether derivatives, MF19 expansions, or a derivative relation are most efficient. |

The following examples model linked Paper 2 tasks. The suggested marks in the independent questions indicate the amount of working expected; they are not official mark schemes.

### Worked Example 3.9.1: Investigate the implicit curve at a specified point

The curve $C$ is defined by $x^2+2xy+4y^2=12$.

(a) Show that $P(-2,2)$ is a stationary point of $y$ on $C$.

(b) Determine the nature of $P$.

(c) Find the equation of the normal at $P$.

**Solution.**

**(a)** Substitution gives $4-8+16=12$, so $P$ is on the curve. Differentiating and dividing by 2 gives

$$x+y+(x+4y)y'=0.$$

At $P$, $0+6y'=0$, so $y'=0$.

**(b)** Differentiate the general relation:

$$1+2y'+4(y')^2+(x+4y)y''=0.$$

At $P$, $1+6y''=0$, hence $y''=-\frac16<0$; $P$ is a local maximum.

**(c)** The tangent is horizontal ($y=2$), so the normal is vertical: $\boxed{x=-2}$.

![The implicit curve and the horizontal tangent and vertical normal at P.](diagrams/mixed_implicit.svg){width=76%}

### Worked Example 3.9.2: Connect an inverse derivative to a parametric curve

The curve has parametric equations $x=\sinh^{-1}t$, $y=t^2$, for all real $t$.

(a) Find $\frac{\mathrm dy}{\mathrm dx}$ in terms of $t$.

(b) Show that $\frac{\mathrm d^2y}{\mathrm dx^2}=2+4t^2$.

(c) Hence state the nature and coordinates of the stationary point, and find a Cartesian equation of the curve.

**Solution.**

**(a)** $\frac{\mathrm dx}{\mathrm dt}=\frac1{\sqrt{1+t^2}}$ and $\frac{\mathrm dy}{\mathrm dt}=2t$, so

$$y'=2t\sqrt{1+t^2}.$$

**(b)** Differentiate with respect to $t$:

$$\frac{\mathrm d y'}{\mathrm dt}=2\sqrt{1+t^2}+\frac{2t^2}{\sqrt{1+t^2}}.$$

Divide by $\frac{\mathrm dx}{\mathrm dt}$ to obtain $y''=2(1+t^2)+2t^2=2+4t^2$.

**(c)** The first derivative vanishes only when $t=0$, giving $(0,0)$. There $y''=2>0$, so the point is a minimum. As $t=\sinh x$, the Cartesian equation is $\boxed{y=\sinh^2x}$.

![The parametric curve is the Cartesian curve y = sinh² x, with its minimum at the origin.](diagrams/mixed_param.svg){width=76%}

### Worked Example 3.9.3: Use earlier differentiation in a series problem

Let $f(x)=\ln(1+\sin x)$ for $x$ near zero.

(a) Show that $(1+\sin x)f'(x)=\cos x$.

(b) Use the Maclaurin expansions of sine and cosine and your result to find the expansion of $f'(x)$ through $x^2$.

(c) Hence obtain the expansion of $f(x)$ through $x^3$.

**Solution.**

**(a)** By the chain rule, $f'(x)=\frac{\cos x}{1+\sin x}$, giving the required relation.

**(b)** Let $f'(x)=a+bx+cx^2+\cdots$. Through degree two,

$$ (1+x+\cdots)(a+bx+cx^2+\cdots)=1-\frac{x^2}{2}+\cdots.$$

Compare coefficients: $a=1$, $a+b=0$ and $b+c=-\frac12$. Therefore $b=-1$ and $c=\frac12$, so

$$f'(x)=1-x+\frac{x^2}{2}+\cdots.$$

**(c)** Integrate, using $f(0)=\ln1=0$:

$$\boxed{f(x)=x-\frac{x^2}{2}+\frac{x^3}{6}+\cdots}.$$

This agrees with substituting the sine expansion directly into the expansion of $\ln(1+u)$.

### Stop and Think

::: {.keybox title="Think before revealing"}

A question asks for the first three non-zero terms of $\cos^{-1}x$. Is it sufficient to obtain the expansion through $x^3$?

:::

### Your Turn

**3.9-Y1.** A curve is given by $x=\cosh t$, $y=\sinh t$, $t>0$. Obtain both derivatives and prove that the curve is concave down.

**3.9-Y2.** Use the expansion of $\tanh^{-1}x$ to obtain that of $x\tanh^{-1}(x^2)$ through $x^7$.

### Mixed Examination Practice

**3.9-P1.** The curve $C$ satisfies $x^2+xy+y^2=3$.

(a) Obtain $\frac{\mathrm dy}{\mathrm dx}$ in terms of $x,y$. [2]

(b) Find the exact value of $\frac{\mathrm d^2y}{\mathrm dx^2}$ at $(1,1)$. [4]

**3.9-P2.** The implicit curve $e^{x+y}+xy=1$ passes through the origin.

(a) Show that its tangent there has gradient $-1$. [3]

(b) Find the second derivative at the origin. [4]

**3.9-P3.** A parametric curve has equations $x=e^t$, $y=t^3-3t$.

(a) Find $y'$ and $y''$ in terms of $t$. [5]

(b) Determine the coordinates and nature of both stationary points. [4]

**3.9-P4.** The parametric equations of a curve are $x=2t-\sin t$, $y=1-\cos t$, for $0<t<2\pi$.

(a) Show that $y'=\frac{\sin t}{2-\cos t}$. [3]

(b) Obtain $y''$ and hence determine the nature of the stationary point. [5]

**3.9-P5.** For $y=\ln(\sinh x)$, where $x>0$:

(a) Obtain $y'$ and $y''$ in hyperbolic form. [3]

(b) Show that $y''=1-(y')^2$. [2]

(c) Explain why the curve has no stationary points in its domain. [1]

**3.9-P6.** Let $y=\sinh^{-1}(x)$.

(a) Starting from $\sinh y=x$, derive the derivative of $y$. [3]

(b) Find $y''$ and $y'''(0)$. [3]

(c) Hence give the expansion of $y$ through $x^3$ and use it to estimate $\sinh^{-1}(0.1)$. [3]

**3.9-P7.** Given $f(x)=\cosh x\cos x$:

(a) Explain why all odd-powered coefficients of its Maclaurin expansion are zero. [1]

(b) Using standard expansions, obtain the first three non-zero terms. [5]

**3.9-P8.** The curve $y=\sin^{-1}(2x)$ is defined for $|x|\le\frac12$.

(a) Show that $(1-4x^2)y''=4xy'$ in the interior of its domain. [3]

(b) Hence determine the first three non-zero terms of its Maclaurin series by successive differentiation. [6]

**3.9-P9.** Let $f(x)=\ln(\cos x)$ near zero.

(a) Show that $f'(x)=-\tan x$. [1]

(b) Starting from $y=\tan x$ and $y'=1+y^2$, derive the first two non-zero terms of $y$. [4]

(c) Hence obtain the first two non-zero terms of $f(x)$ and estimate $\ln(\cos0.1)$. [3]

**3.9-P10.** A function $f$ has $f(0)=1$ and satisfies $(1+x)f'(x)=2f(x)$ near zero.

(a) Calculate $f'(0)$ and $f''(0)$. [3]

(b) By differentiating once more, show that $f'''(0)=0$. Hence obtain the expansion through $x^3$. [3]

(c) Suggest a simple polynomial satisfying the given relation and initial condition, and verify it. [2]

## Revision Sheet

### Provided in MF19

Refer to the official formula list in the 2026–2027 syllabus, printed pages 33, 35 and 36. The following formulas are the ones relevant to this chapter.

| Function | First derivative |
|---|---|
| $\sinh x$ | $\cosh x$ |
| $\cosh x$ | $\sinh x$ |
| $\tanh x$ | $\operatorname{sech}^2x$ |
| $\sin^{-1}x$ | $\frac1{\sqrt{1-x^2}}$ |
| $\cos^{-1}x$ | $-\frac1{\sqrt{1-x^2}}$ |
| $\sinh^{-1}x$ | $\frac1{\sqrt{1+x^2}}$ |
| $\cosh^{-1}x$ | $\frac1{\sqrt{x^2-1}}$ |
| $\tanh^{-1}x$ | $\frac1{1-x^2}$ |
| $\tan^{-1}x$ (Pure Mathematics) | $\frac1{1+x^2}$ |

The usual product and quotient rules and first parametric derivative are in MF19 (Pure Mathematics, p. 33). The Maclaurin formula and the eight standard expansions listed in Lesson 3.7 are given on p. 35:

$$f(x)=f(0)+xf'(0)+\frac{x^2}{2!}f''(0)+\frac{x^3}{3!}f'''(0)+\cdots.$$

### Be able to derive and apply

$$\begin{aligned}(\operatorname{sech} x)'&=-\operatorname{sech} x\tanh x,\\ (\operatorname{cosech} x)'&=-\operatorname{cosech} x\coth x,\\ (\coth x)'&=-\operatorname{cosech}^2x.\end{aligned}$$

For parametric curves, where $\frac{\mathrm dx}{\mathrm dt}\ne0$,

$$y'=\frac{\frac{\mathrm dy}{\mathrm dt}}{\frac{\mathrm dx}{\mathrm dt}},\qquad y''=\frac{\frac{\mathrm d}{\mathrm dt}(y')}{\frac{\mathrm dx}{\mathrm dt}}.$$

The second-derivative formula is derived from the chain rule, not separately printed in MF19. For implicit curves, differentiate the first derivative relation before substituting a point. Remember

$$(uvw)'=u'vw+uv'w+uvw',\qquad (yy')'=(y')^2+yy''.$$

### Final checks

Check the chain factors and signs, verify the point or parameter, and differentiate the general relation before evaluating it. For series, choose a suitable method and distinguish the number of non-zero terms from the requested degree. Use $\approx$ for estimates.

**Scope:** Only Maclaurin expansions near zero and the first few terms are required. General coefficients, Taylor expansions about other points, formal remainder estimates and convergence proofs are excluded. Short-series integration is used here to obtain related expansions, not to teach the Chapter 4 integration syllabus.

## Teacher solutions

The worked examples already include full solutions. The following solutions are for Stop and Think, Your Turn and Independent Practice (including mixed examination practice). Accept mathematically equivalent expressions. The bracketed marks are suggested practice allocations; in *show that* questions the intermediate working is essential.

### Lesson 3.1: Implicit differentiation and product rules

**Stop and Think.** The inner derivative is $1+y'$, not $y'$. The correct result is $-\sin(x+y)(1+y')$.

**3.1-Y1.** $2x+6yy'=0$, so $y'=-\frac{x}{3y}=-1$. Tangent $y-1=-(x-3)$, or $y=4-x$.

**3.1-Y2.** $2yy'+\ln y+\frac{x}{y}y'=0$. Hence $y'=-\frac{y\ln y}{2y^2+x}$ when the denominator is nonzero. At $(0,2)$ the left side of the original relation is 4.

**3.1-P1.** $y+xy'+\frac{y'}{y}=0$; hence $y'=-\frac{y^2}{xy+1}$. At $(0,e)$ it is $-e^2$.

**3.1-P2.** $2yy'+3x^2=0$, so $y'=-\frac34$ at the point. Normal: $y-2=\frac43(x-1)$.

**3.1-P3.** $(3y^2+x)y'=-y$, so $y'=-\frac{y}{3y^2+x}$. At $(1,1)$ it equals $-\frac14$.

**3.1-P4.** $2x+8yy'=0$. Horizontal tangents occur at $x=0$, giving $(0,1),(0,-1)$. At $y=0$, $x=\pm2$; the derivative as a function of $x$ is not finite. From $\frac{\mathrm dx}{\mathrm dy}=-\frac{4y}{x}=0$ there, the tangents are vertical.

**3.1-P5.** $(1+y')\cos(x+y)=2y'$. At $(0,0)$ this gives $1+y'=2y'$, so $y'=1$.

**3.1-P6.** At $(1,3)$, $a+3+9=14$, hence $a=2$. Differentiating gives $4x+y+(x+2y)y'=0$; at the point $7+7y'=0$, so $y'=-1$.

### Lesson 3.2: Second derivatives of implicit functions

**Stop and Think.** The product rule gives $(y')^2+yy''=3$. The missing term is $(y')^2$.

**3.2-Y1.** $3y^2y'+2xy+x^2y'=2e^{2x}$. At $(0,1)$, $y'=\frac23$. Differentiate: $6y(y')^2+3y^2y''+2y+4xy'+x^2y''=4e^{2x}$. Then $\frac83+3y''+2=4$, giving $y''=-\frac29$.

**3.2-Y2.** $2yy'=6x$ gives $y'=0$ there. $2(y')^2+2yy''=6$ gives $y''=3>0$, hence a local minimum.

**3.2-P1.** Differentiate and divide by 2: $x+yy'=0$, giving $y'=-\frac34$. Then $1+(y')^2+yy''=0$, so $y''=-\frac{25}{64}$.

**3.2-P2.** $e^yy'+y+xy'=1$ gives $y'=1$. Differentiate: $e^y(y')^2+e^yy''+2y'+xy''=0$; hence $1+y''+2=0$, giving $-3$.

**3.2-P3.** $y^2+(2xy+1)y'=0$ gives $y'=-1$. Then $4yy'+2x(y')^2+(2xy+1)y''=0$. At the point, $-4+y''=0$, hence 4.

**3.2-P4.** $(x^2+3y^2)y'+2xy=0$, so $y'=-\frac4{13}$. Differentiate: $(x^2+3y^2)y''+4xy'+6y(y')^2+2y=0$. At the point the latter three terms sum to $\frac{660}{169}$; divide by $-13$ to obtain $-\frac{660}{2197}$.

**3.2-P5.** $x+y+(x+5y)y'=0$. At a stationary point $x=-y$, so $4y^2=16$ and $(x,y)=(-2,2),(2,-2)$. Differentiate to obtain $(x+5y)y''+1+2y'+5(y')^2=0$. At the first point $y''=-\frac18$ (maximum); at the second $y''=\frac18$ (minimum).

**3.2-P6.** Implicit differentiation gives $1=(\frac1y+1)y'$, so $y'=\frac{y}{1+y}$. Differentiate the simple quotient: $y''=\frac{y'}{(1+y)^2}=\frac{y}{(1+y)^3}$.

### Lesson 3.3: Parametric differentiation and stationary points

**Stop and Think.** No. Both component derivatives vanish at $t=0$, so the usual quotient is undefined. For $t\ne0$, $y'=\frac{2}{3t}$, which does not tend to zero. The origin has a cusp with vertical tangent direction, not a horizontal stationary point.

**3.3-Y1.** $y'=2te^{-t}$; differentiating gives $2(1-t)e^{-t}$, then dividing by $e^t$ gives $y''=2(1-t)e^{-2t}$. At $t=1$, $y'=\frac2e$, $y''=0$.

**3.3-Y2.** $y'=\frac32(t^2-1)$, $y''=\frac32t$. At $t=-1$, $(-1,2)$ is a maximum; at $t=1$, $(3,-2)$ is a minimum.

**3.3-P1.** $y'=\frac1{3t^3}$. Its $t$ derivative is $-t^{-4}$; divide by $3t^2$ to get $y''=-\frac1{3t^6}$.

**3.3-P2.** $x_t=-t^{-2}$ and $y_t=2t$. Thus $y'=-2t^3$, its $t$ derivative is $-6t^2$, and division by $-t^{-2}$ gives $6t^4$.

**3.3-P3.** $x_t=\frac{t+1}{t}>0$, $y_t=\frac2t$. Therefore $y'=\frac2{t+1}>0$. $y''=-\frac2{(t+1)^2}\cdot\frac{t}{t+1}=-\frac{2t}{(t+1)^3}<0$.

**3.3-P4.** $x_t=1+\cos t=2\cos^2\frac t2$, $y_t=\cos\frac t2$. Their ratio is $\frac1{2\cos\frac t2}$, excluding $t=\pi$. Differentiate with respect to $t$ and divide by $x_t$: $y''=\frac{\sin\frac t2}{8\cos^4\frac t2}$. At $t=\frac\pi3$ it equals $\frac19$.

**3.3-P5.** $y'=\frac{3(t^2-1)}{2t}=\frac32(t-t^{-1})$. Zero at $t=1$, giving $(2,-2)$. $y''=\frac{3(1+t^{-2})}{4t}$, giving $\frac32>0$ there; minimum.

**3.3-P6.** At $t=0$, $x_t=0$ and $y_t=1$, so the tangent is vertical, $x=0$. For $t\ne0$, $y'=\frac1{2t}$ and $y''=-\frac1{4t^3}$. At $t=-1$ this is $\frac14$.

### Lesson 3.4: Differentiating hyperbolic functions

**Stop and Think.** The second is correct: differentiating $\frac12(e^x+e^{-x})$ gives $\frac12(e^x-e^{-x})=\sinh x$.

**3.4-Y1.** $y'=2x\coth x-x^2\operatorname{cosech}^2x=x(2\coth x-x\operatorname{cosech}^2x)$.

**3.4-Y2.** $y'=2\operatorname{sech}^2(2x)$, $y''=-8\operatorname{sech}^2(2x)\tanh(2x)$; at zero $\tanh0=0$, so the value is zero. The function is odd, so its second derivative (where defined) is odd.

**3.4-P1.** Chain rule: $-\frac{3\cosh3x}{\sinh^23x}=-3\operatorname{cosech}3x\coth3x$, valid for $x\ne0$.

**3.4-P2.** $\frac{2\cosh2x}{\sinh2x}=2\coth2x$.

**3.4-P3.** $y'=y\operatorname{sech}^2x=y(1-\tanh^2x)$. Differentiating gives $y''=y'(1-\tanh^2x)-2y\tanh x\operatorname{sech}^2x$. At zero $y=y'=1$, so $y''=1$.

**3.4-P4.** $y'=\sinh^2x+\cosh^2x=\cosh2x\ge1>0$.

**3.4-P5.** $\sinh y+(x\cosh y+1)y'=0$. At $(0,2)$, $y'=-\sinh2$. Tangent $y=2-x\sinh2$.

**3.4-P6.** $y'=\sinh x-2\cosh x=\cosh x(\tanh x-2)$. Since $\cosh x>0$ and $-1<\tanh x<1$, the derivative is strictly negative. No stationary points; decreasing everywhere.

### Lesson 3.5: Differentiating inverse functions

**Stop and Think.** On $0<y<\pi$, $\sin y>0$. From $\cos y=x$, we have $-\sin y\,y'=1$, so $y'<0$. This also agrees with its decreasing graph.

**3.5-Y1.** $y'=\frac3{1+9x^2}$, $y''=-\frac{54x}{(1+9x^2)^2}$.

**3.5-Y2.** $|2x-1|<1$ gives $0<x<1$. The derivative is $\frac2{1-(2x-1)^2}=\frac1{2x(1-x)}$.

**3.5-P1.** Let $\sinh y=3x$. Then $\cosh y\,y'=3$ and $\cosh y=\sqrt{1+9x^2}$. Thus $y'=\frac3{\sqrt{1+9x^2}}$.

**3.5-P2.** $y'=\cos^{-1}x-\frac{x}{\sqrt{1-x^2}}$. At zero it is $\frac\pi2$.

**3.5-P3.** $y'=\frac2{\sqrt{(1+2x)^2-1}}=\frac2{\sqrt{4x(x+1)}}=\frac1{\sqrt{x(x+1)}}$.

**3.5-P4.** $y'=\frac{2x}{\sqrt{1-x^4}}$; only zero at $x=0$, $y=0$. Differentiating gives $y''=2(1-x^4)^{-1/2}+4x^4(1-x^4)^{-3/2}$, hence $y''(0)=2>0$; minimum.

**3.5-P5.** $y'=\frac1{1-x^2}$, $y''=\frac{2x}{(1-x^2)^2}$. Positive for $0<x<1$, negative for $-1<x<0$, zero at 0.

**3.5-P6.** $y'=\frac{1+\frac{x}{\sqrt{x^2+4}}}{x+\sqrt{x^2+4}}=\frac1{\sqrt{x^2+4}}$. The logarithmic definition gives $\sinh^{-1}(\frac{x}{2})=\ln(\frac{x+\sqrt{x^2+4}}2)$, so $y=\ln2+\sinh^{-1}(\frac{x}{2})$.

### Lesson 3.6: Deriving Maclaurin series

**Stop and Think.** The first three non-zero powers are $x,x^3,x^5$. Through $x^3$ only $x$ and $x^3$ are nonzero. The coefficients are $1,-\frac16,\frac1{120}$ respectively.

**3.6-Y1.** Derivatives at zero are $1,-3,9$, so $e^{-3x}=1-3x+\frac92x^2+\cdots$.

**3.6-Y2.** The nonzero values are $f(0)=1$, $f''(0)=-9$ and $f^{(4)}(0)=81$; odd derivatives vanish. Hence $1-\frac92x^2+\frac{27}{8}x^4+\cdots$.

**3.6-P1.** $f(0)=0$, $f'=\frac3{1+3x}$, $f''=-\frac9{(1+3x)^2}$, $f'''=\frac{54}{(1+3x)^3}$. Hence $3x-\frac92x^2+9x^3+\cdots$.

**3.6-P2.** $f'=(x+1)e^x$, $f''=(x+2)e^x$, $f'''=(x+3)e^x$, $f^{(4)}=(x+4)e^x$. Values $0,1,2,3,4$ yield $x+x^2+\frac12x^3+\frac16x^4+\cdots$.

**3.6-P3.** $f(x)=2-x+2x^3-x^4+\cdots$; the coefficient of $x^2$ equals $\frac{f''(0)}{2!}=0$.

**3.6-P4.** $a=3$, $b=2$, $c=-3$, $d=\frac32$.

**3.6-P5.** At zero $f'=3$, $f^{(3)}=27$, $f^{(5)}=243$, with even values zero. Series $3x+\frac92x^3+\frac{81}{40}x^5+\cdots$. Put $x=0.1$ to obtain $0.30452025$.

**3.6-P6.** $f''=x(1-x^2)^{-3/2}$; $f'''=(1-x^2)^{-3/2}+3x^2(1-x^2)^{-5/2}$. At zero they are 0 and 1. Also $f(0)=0,f'(0)=1$. Thus $x+\frac16x^3+\cdots$.

### Lesson 3.7: Using and manipulating standard expansions

**Stop and Think.** Use $\sin x=x-\frac{x^3}{6}+\cdots$ and $e^x=1+x+\frac{x^2}{2}+\cdots$. The cubic term of the exponential would contribute first at degree four. The product is $x+x^2+\frac13x^3+\cdots$.

**3.7-Y1.** Using $u=3x^2$, the result is $1+\frac92x^4+\frac{27}{8}x^8+\cdots$.

**3.7-Y2.** Let $1+ax^2+bx^4+\cdots$ be the quotient. Multiplication by $1+\frac12x^2+\frac1{24}x^4+\cdots$ gives $a=-\frac12$, $b=\frac5{24}$. Thus $\operatorname{sech} x=1-\frac{x^2}{2}+\frac{5x^4}{24}+\cdots$.

**3.7-P1.** $\tan^{-1}(2x)=2x-\frac83x^3+\frac{32}{5}x^5+\cdots$. With $x=0.1$, the estimate is $0.2-\frac{0.008}{3}+\frac{0.00032}{5}=0.197397333\ldots$ radians.

**3.7-P2.** Use $(1+x^2+\frac12x^4+\cdots)(1-\frac12x^2+\frac1{24}x^4+\cdots)$. The coefficients are $\frac12$ and $\frac1{24}$ respectively.

**3.7-P3.** $y'=(1+x^2)^{-1/2}=1-\frac12x^2+\frac38x^4+\cdots$. Integration near zero, using $y(0)=0$, gives $x-\frac16x^3+\frac3{40}x^5+\cdots$.

**3.7-P4.** Divide the sine series through degree five by $x$: $1-\frac{x^2}{6}+\frac{x^4}{120}+\cdots$. The same series extends at zero with value 1. The estimate is $0.993346666\ldots$.

**3.7-P5.** The function is even near zero. Substitute $u=-x^2$ into $\ln(1+u)$ to obtain $-x^2-\frac12x^4-\frac13x^6+\cdots$.

**3.7-P6.** Multiply $(x-\frac{x^3}{6}+\frac{x^5}{120}+\cdots)(1+\frac{x^2}{2}+\frac{x^4}{24}+\cdots)$. The coefficient of $x^3$ is $\frac13$, and of $x^5$ is $\frac1{24}-\frac1{12}+\frac1{120}=-\frac1{30}$. Thus $x+\frac13x^3-\frac1{30}x^5+\cdots$. The product of odd and even functions is odd.

### Lesson 3.8: Maclaurin series by successive implicit differentiation

**Stop and Think.** The value of a derivative at a single point is not the function $y'(x)$. Differentiate the relation first: $y''=-2yy'$, then $y'''=-2(y')^2-2yy''$. Hence $y''(0)=0$ but $y'''(0)=-2$.

**3.8-Y1.** $y'=2\operatorname{sech}^2(2x)=2(1-y^2)$. Then $y''=-4yy'$, $y'''=-4(y')^2-4yy''$. At zero the values are $0,2,0,-16$. The series is $2x-\frac83x^3+\cdots$.

**3.8-Y2.** $(y+x)y'+y=0$ gives $y'(0)=-1$. Differentiate: $(y+x)y''+(y')^2+2y'=0$. At zero $2y''+1-2=0$, so $y''=\frac12$. The series is $2-x+\frac14x^2+\cdots$.

**3.8-P1.** $y''=-2y+2y^3$, $y'''=(-2+6y^2)y'=-2+8y^2-6y^4$. Then $y^{(4)}=(16y-24y^3)y'$ and $y^{(5)}=(16-72y^2)(y')^2+(16y-24y^3)y''$. At zero the values are $0,1,0,-2,0,16$. Hence $x-\frac{x^3}{3}+\frac{2x^5}{15}+\cdots$.

**3.8-P2.** $(e^y+1)y'=-1$, so $y'(0)=-\frac12$. Differentiating gives $(e^y+1)y''+e^y(y')^2=0$. Hence $2y''+\frac14=0$, so $y''(0)=-\frac18$. The expansion is $-\frac x2-\frac{x^2}{16}+\cdots$.

**3.8-P3.** $y'=2+2y^2$, $y''=4yy'$. $y'''=4(y')^2+4yy''$, $y^{(4)}=12y' y''+4yy'''$, $y^{(5)}=12(y'')^2+16y' y'''+4yy^{(4)}$. At zero $y=0,y'=2,y''=0,y'''=16$, so $y^{(5)}(0)=512$. Coefficient $\frac{512}{120}=\frac{64}{15}$.

**3.8-P4.** From $y'=(1-x^2)^{-1/2}$, $y''=x(1-x^2)^{-3/2}$, yielding the relation. Differentiate: $(1-x^2)y'''-2xy''=y'+xy''$. At zero $y'''=y'=1$ and $y''=0$. Thus $x+\frac{x^3}{6}+\cdots$.

**3.8-P5.** $e^y=1-x$, $y'=-e^{-y}$. Then $y''=e^{-y}y'=-e^{-2y}$, $y'''=2e^{-2y}y'=-2e^{-3y}$, $y^{(4)}=6e^{-3y}y'=-6e^{-4y}$. At zero $y=0$, so the expansion is $-x-\frac{x^2}{2}-\frac{x^3}{3}-\frac{x^4}{4}+\cdots$.

**3.8-P6.** $(3y^2+x)y'+y=0$. At zero $y'=-\frac13$. Differentiate: $(3y^2+x)y''+6y(y')^2+2y'=0$. At zero $3y''+\frac23-\frac23=0$, so $y''=0$. The cubic term is needed for three non-zero terms: differentiating again gives $(3y^2+x)y'''+(18yy'+3)y''+6(y')^3=0$. At zero $3y'''-\frac29=0$, so $y'''=\frac2{27}$. Hence $1-\frac x3+\frac{x^3}{81}+\cdots$.

### Lesson 3.9: Mixed examination problems

**Stop and Think.** Yes. Since $\cos^{-1}x=\frac\pi2-\sin^{-1}x$, the constant, linear and cubic terms are non-zero: $\frac\pi2-x-\frac{x^3}{6}+\cdots$. The distinction matters: for arcsine itself the first three non-zero terms extend to $x^5$.

**3.9-Y1.** $x_t=\sinh t>0$, $y_t=\cosh t$. Thus $y'=\coth t$. Differentiating with respect to $t$ gives $-\operatorname{cosech}^2t$, then dividing by $\sinh t$ gives $y''=-\operatorname{cosech}^3t<0$.

**3.9-Y2.** $\tanh^{-1}(x^2)=x^2+\frac{x^6}{3}+\cdots$. Multiply by $x$ to give $x^3+\frac{x^7}{3}+\cdots$.

**3.9-P1.** **(a)** $2x+y+(x+2y)y'=0$, so $y'=-\frac{2x+y}{x+2y}$. **(b)** At $(1,1)$, $y'=-1$. Differentiate the general equation: $(x+2y)y''+2+2y'+2(y')^2=0$. Substituting gives $3y''+2=0$, so $y''=-\frac23$.

**3.9-P2.** **(a)** $e^{x+y}(1+y')+y+xy'=0$. At zero this gives $1+y'=0$. **(b)** Differentiation gives $e^{x+y}[(1+y')^2+y'']+2y'+xy''=0$. At the origin, $y''-2=0$, so $y''=2$.

**3.9-P3.** **(a)** $x_t=e^t$, $y_t=3t^2-3$, giving $y'=3(t^2-1)e^{-t}$. Its $t$ derivative is $3(-t^2+2t+1)e^{-t}$; divide by $e^t$ to obtain $y''=3(-t^2+2t+1)e^{-2t}$. **(b)** At $t=-1$ and 1 the points are $(e^{-1},2)$ and $(e,-2)$. The second derivatives there are $-6e^2$ and $6e^{-2}$. Hence the first is a maximum and the second a minimum.

**3.9-P4.** **(a)** $x_t=2-\cos t>0$ and $y_t=\sin t$. Divide to obtain the given result. **(b)** The derivative of the slope with respect to $t$ has numerator $\cos t(2-\cos t)-\sin^2t=2\cos t-1$ and denominator $(2-\cos t)^2$. Divide again by $x_t$ to obtain $y''=\frac{2\cos t-1}{(2-\cos t)^3}$. The only zero of the slope is $t=\pi$, giving $(2\pi,2)$ with second derivative $-\frac19<0$, a maximum.

**3.9-P5.** **(a)** $y'=\coth x$, $y''=-\operatorname{cosech}^2x$. **(b)** Since $\coth^2x-\operatorname{cosech}^2x=1$, $-\operatorname{cosech}^2x=1-\coth^2x$. **(c)** For $x>0$, $\coth x>1$, so $y'$ is never zero.

**3.9-P6.** **(a)** $\cosh y\,y'=1$ with $\cosh y=\sqrt{1+x^2}$, so $y'=(1+x^2)^{-1/2}$. **(b)** $y''=-x(1+x^2)^{-3/2}$, $y'''=-(1+x^2)^{-3/2}+3x^2(1+x^2)^{-5/2}$, giving $y'''(0)=-1$. **(c)** Values $0,1,0,-1$ yield $x-\frac{x^3}{6}+\cdots$; substitute $0.1$ for an estimate of $0.099833333\ldots$.

**3.9-P7.** **(a)** The product of two even functions is even. **(b)** Write both series through degree eight. At degree two the coefficients $\frac12$ and $-\frac12$ cancel. At degree four the coefficient is $\frac1{24}+\frac1{24}-\frac14=-\frac16$. At degree six all contributions cancel: $\frac1{720}-\frac1{720}+\frac1{48}-\frac1{48}=0$. At degree eight the coefficient is $\frac2{40320}-\frac2{1440}+\frac1{576}=\frac1{2520}$. Hence $1-\frac{x^4}{6}+\frac{x^8}{2520}+\cdots$.

**3.9-P8.** **(a)** $y'=2(1-4x^2)^{-1/2}$ and $y''=8x(1-4x^2)^{-3/2}$, yielding the relation. **(b)** Differentiate: $(1-4x^2)y'''=4y'+12xy''$. Again: $(1-4x^2)y^{(4)}=16y''+20xy'''$. Once more: $(1-4x^2)y^{(5)}=36y'''+28xy^{(4)}$. At zero $y=0,y'=2,y''=0$, so $y'''=8,y^{(4)}=0,y^{(5)}=288$. Hence $2x+\frac43x^3+\frac{12}{5}x^5+\cdots$.

**3.9-P9.** **(a)** $f'=-\frac{\sin x}{\cos x}=-\tan x$. **(b)** $y''=2yy'$, $y'''=2(y')^2+2yy''$. At zero the values are $0,1,0,2$, yielding $x+\frac{x^3}{3}+\cdots$. **(c)** Integrate its negative, with $f(0)=0$, to get $-\frac{x^2}{2}-\frac{x^4}{12}+\cdots$. The estimate is $-0.005008333\ldots$.

**3.9-P10.** **(a)** At zero $f'=2$. Differentiating gives $(1+x)f''=f'$, so $f''(0)=2$. **(b)** Differentiating again gives $(1+x)f'''+f''=f''$, hence $f'''=0$ near zero. The expansion is $1+2x+x^2+0x^3+\cdots$. **(c)** Try $f=(1+x)^2$, then $(1+x)f'=2(1+x)^2=2f$ and $f(0)=1$.

