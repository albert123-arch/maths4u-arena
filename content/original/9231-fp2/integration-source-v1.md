# Integration

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 2 / Chapter 04 / Review edition

An integral is often easier to recognise after a change of form. This chapter develops four connected skills: choosing an integration technique, constructing a reduction formula, measuring a curve or surface, and comparing sums with areas. The challenge is to decide what to do before calculating.

| Lesson | Topic | Main examination action |
|---|---|---|
| 4.1 | Integrating hyperbolic functions | Derive and apply standard results |
| 4.2 | Trigonometric and hyperbolic substitutions | Select a substitution; change limits |
| 4.3 | Inverse functions and mixed techniques | Integrate by parts and combine methods |
| 4.4 | Introduction to reduction formulae | Derive and evaluate a recurrence |
| 4.5 | Trigonometric and hyperbolic reductions | Use identities and boundary terms |
| 4.6 | Further reduction formulae | Differentiate a suitable expression |
| 4.7 | Cartesian arc length | Construct and simplify the integral |
| 4.8 | Parametric and polar arc length | Select parameter, interval and signs |
| 4.9 | Surfaces of revolution | Choose radius and axis of rotation |
| 4.10 | Rectangle estimates and bounds for sums | Prove inequalities using areas |
| 4.11 | Limits of sums and convergence | Identify a limiting integral |
| 4.12 | Mixed examination problems | Choose and connect methods |

### Before you begin

Review integration by substitution and by parts, partial fractions, completing the square, and trigonometric identities from 9709. Recall the hyperbolic identities and inverse functions from Chapter 1, the differentiation rules from Chapter 3 and polar coordinates from FP1. All angles are in radians. Unless a question specifies a numerical accuracy, give exact answers. Include $+C$ for indefinite integrals; for definite integrals evaluate the correct endpoints.

### Scope and how to study

Based on [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 2.4, pp. 21–22; MF19, p. 36; and the supplied Cambridge Further Pure Mathematics 2 Coursebook, Chapter 22, printed pp. 498–523. The 2027 Paper 2 specimen (questions 2 and 4) illustrates exact integration after completing the square and proof of finite-sum bounds. The worked examples and practice questions here are original; marks are suggested teaching allocations, not official mark schemes. Convergence comparisons are included as applications of rectangle bounds, not a separate university-level series course. No polar surfaces of revolution, Beta/Gamma functions or ratio/root tests. Attempt each Your Turn on paper before consulting the teacher solutions.

## Lesson 4.1: Integrating hyperbolic functions

**Learning goals.** Recognise reverse differentiation, derive logarithmic integrals and use identities to obtain exact antiderivatives.

### Start from the derivatives

From Chapter 3, $\frac{\mathrm d}{\mathrm dx}\cosh x=\sinh x$, $\frac{\mathrm d}{\mathrm dx}\sinh x=\cosh x$ and $\frac{\mathrm d}{\mathrm dx}\tanh x=\operatorname{sech}^2x$. Reverse these rules. For a linear argument $ax+b$, divide by its non-zero derivative $a$.

| Integrand | Antiderivative (add $C$) | Method |
|---|---|---|
| $\sinh x$ | $\cosh x$ | MF19 |
| $\cosh x$ | $\sinh x$ | MF19 |
| $\operatorname{sech}^2x$ | $\tanh x$ | MF19 |
| $\operatorname{cosech}^2x$ | $-\coth x$ | Reverse derivative |
| $\operatorname{sech}x\tanh x$ | $-\operatorname{sech}x$ | Reverse derivative |
| $\operatorname{cosech}x\coth x$ | $-\operatorname{cosech}x$ | Reverse derivative |

Use $\tanh x=\frac{\sinh x}{\cosh x}$ and $\coth x=\frac{\cosh x}{\sinh x}$. Since $\cosh x>0$ for all real $x$,

$$\int\tanh x\,\mathrm dx=\ln(\cosh x)+C,\qquad \int\coth x\,\mathrm dx=\ln|\sinh x|+C\quad(x\ne0).$$

These follow from $\int\frac{f'(x)}{f(x)}\,\mathrm dx=\ln|f(x)|+C$. For squares, use $\cosh 2x=2\cosh^2x-1=1+2\sinh^2x$. For reciprocal hyperbolic functions to the first power, exponential definitions can expose a rational integral; there is no need to memorise a separate list.

![The derivative of the integral curve cosh x is sinh x. The shaded region gives a change in cosh x.](diagrams/hyper_reverse.svg){width=70%}

### Worked Example 4.1.1: Use the inner derivative

Find $\displaystyle\int\left(5\cosh(2x-1)-3\operatorname{sech}^2(3x)\right)\,\mathrm dx$.

**Solution.**

Integrate each term and divide by the derivative of its argument:

$$\boxed{\frac52\sinh(2x-1)-\tanh(3x)+C}.$$

Differentiate to check: the factors 2 and 3 restore the original coefficients.

### Worked Example 4.1.2: Express the answer as a single logarithm

Evaluate $\displaystyle\int_{\ln 2}^{\ln 4}\tanh x\,\mathrm dx$, giving your answer as the logarithm of a rational number.

**Solution.**

Rewrite as $\frac{\sinh x}{\cosh x}$. Then

$$\int_{\ln2}^{\ln4}\tanh x\,\mathrm dx=[\ln(\cosh x)]_{\ln2}^{\ln4}.$$

The exponential definition gives $\cosh(\ln4)=\frac{17}{8}$ and $\cosh(\ln2)=\frac54$. Thus

$$\boxed{\ln\frac{17}{10}}.$$

### Worked Example 4.1.3: Use an identity before integrating

Obtain the exact area between $y=\sinh^2 x$, the $x$-axis and the lines $x=0$, $x=\ln3$.

**Solution.**

The function is non-negative. From the double-angle identity,

$$A=\frac12\int_0^{\ln3}(\cosh2x-1)\,\mathrm dx=\left[\frac14\sinh2x-\frac x2\right]_0^{\ln3}.$$

Since $\sinh(2\ln3)=\frac{9-\frac19}{2}=\frac{40}{9}$,

$$\boxed{A=\frac{10}{9}-\frac12\ln3}.$$

![The area is non-negative; rewrite the squared hyperbolic function before integrating.](diagrams/hyp_square_area.svg){width=70%}

### Worked Example 4.1.4: Turn a reciprocal into a rational function

By using the exponential definition of $\operatorname{cosech}x$, find its integral for $x>0$.

**Solution.**

Put $t=e^x$, so $t>1$ and $\mathrm dx=\frac{\mathrm dt}{t}$. Then

$$\int\frac{2}{e^x-e^{-x}}\,\mathrm dx=\int\frac{2}{t^2-1}\,\mathrm dt.$$

Use partial fractions $\frac{2}{t^2-1}=\frac1{t-1}-\frac1{t+1}$. Hence

$$\boxed{\int\operatorname{cosech}x\,\mathrm dx=\ln\left(\frac{e^x-1}{e^x+1}\right)+C}.$$

Equivalently, $\ln(\tanh\frac x2)+C$. On $x<0$ use an absolute value inside the logarithm.

::: {.warnbox title="Common mistake"}

The derivative of $\cosh x$ is $\sinh x$, without a minus sign. Do not transfer the signs of circular trigonometric derivatives to hyperbolic derivatives.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Which is the antiderivative of $\coth(2x)$ for $x>0$: $\ln\sinh(2x)$, $\frac12\ln\sinh(2x)$ or $-\frac12\ln\cosh(2x)$? Explain.

:::

### Your Turn

**4.1-Y1.** Find $\displaystyle\int(4\sinh 3x-2\operatorname{cosech}^2x)\,\mathrm dx$ for $x>0$.

**4.1-Y2.** Using a double-angle identity, show that $\displaystyle\int_0^{\ln2}\cosh^2x\,\mathrm dx=\frac{15}{32}+\frac12\ln2$.

### Independent Practice

**4.1-P1.** Given $F'(x)=6\operatorname{sech}x\tanh x+2\cosh(4x)$ and $F(0)=1$, determine $F(x)$. **[3]**

**4.1-P2.** Show that $\displaystyle\int\sinh x\cosh^3x\,\mathrm dx=\frac14\cosh^4x+C$. **[2]**

**4.1-P3.** Evaluate $\displaystyle\int_{\ln2}^{\ln3}\coth x\,\mathrm dx$, giving an exact logarithmic answer. **[3]**

**4.1-P4.** By considering $t=e^x$, obtain an antiderivative for $\operatorname{sech}x$. **[4]**

**4.1-P5.** A curve has equation $y=\cosh 3x-\sinh 3x$. Find the area bounded by the curve, the $x$-axis, $x=0$ and $x=\ln2$. **[3]**

**4.1-P6.** Find the exact volume when $y=\sinh(2x)$, $0\le x\le\frac12\ln2$, is rotated once about the $x$-axis. **[4]**

## Lesson 4.2: Trigonometric and hyperbolic substitutions

**Learning goals.** Choose substitutions that remove square roots; manage scaling, branches, shifted quadratics and definite limits.

### Make a square from a sum or difference

For $a>0$, choose a substitution using a familiar identity. The goal is to make the radicand a perfect square in the new variable. Choose the branch shown so the root is non-negative.

| Radicand | Substitution | Simplified root |
|---|---|---|
| $a^2-x^2$ | $x=a\sin u$, $-\frac\pi2<u<\frac\pi2$ | $a\cos u$ |
| $a^2+x^2$ | $x=a\sinh u$, $u\in\mathbb R$ | $a\cosh u$ |
| $x^2-a^2$, $x>a$ | $x=a\cosh u$, $u>0$ | $a\sinh u$ |
| $x^2-a^2$, $x<-a$ | $x=-a\cosh u$, $u>0$ | $a\sinh u$ |

The expressions $a^2+x^2$ and $a^2-x^2$ without roots may suggest $x=a\tan u$ and $x=a\tanh u$ respectively (the latter on $|x|<a$). A direct standard formula or partial fractions may be shorter. Complete the square if a linear term prevents recognition.

When the integrand is exactly a multiple of a standard MF19 form, the given antiderivative is enough unless the question specifies a method. For associated functions, a substitution is usually necessary. For a definite integral, change both endpoints and use the new variable throughout; alternatively return to $x$ before evaluating the original endpoints.

![Three standard radicands and their allowed real intervals. The square root is always non-negative.](diagrams/sub_branches.svg){width=88%}

### Worked Example 4.2.1: Use a standard result after completing the square

Find the exact value of $\displaystyle\int_0^1\frac{\mathrm dx}{\sqrt{8+4x-4x^2}}$.

**Solution.**

Complete the square: $8+4x-4x^2=9-(2x-1)^2$. Put $v=2x-1$, so $\mathrm dx=\frac12\,\mathrm dv$. The new limits are $-1$ and $1$.

$$I=\frac12\int_{-1}^{1}\frac{\mathrm dv}{\sqrt{9-v^2}}=\frac12\left[\sin^{-1}\frac v3\right]_{-1}^{1}.$$

Since $\sin^{-1}$ is odd, $\boxed{I=\sin^{-1}\frac13}$. The answer is exact; no calculator approximation is needed.

### Worked Example 4.2.2: Integrate a root in the numerator

Using $x=4\sin u$, evaluate $\displaystyle\int_0^2\sqrt{16-x^2}\,\mathrm dx$.

**Solution.**

Here $\mathrm dx=4\cos u\,\mathrm du$, and $0\le u\le\frac\pi6$. Thus

$$I=16\int_0^{\pi/6}\cos^2u\,\mathrm du=8\left[u+\frac12\sin2u\right]_0^{\pi/6}.$$

$$\boxed{I=\frac{4\pi}{3}+2\sqrt3}.$$

The same circular segment area could be checked geometrically; the substitution is the intended method.

![The shaded region is the integral of the upper circular branch, not the entire sector.](diagrams/circle_root_area.svg){width=70%}

### Worked Example 4.2.3: A hyperbolic substitution that cancels the root

Use a hyperbolic substitution to find $\displaystyle\int_0^3\frac{\mathrm dx}{\sqrt{x^2+9}}$. Give the answer as a logarithm.

**Solution.**

Choose $x=3\sinh u$. Then $\mathrm dx=3\cosh u\,\mathrm du$ and $\sqrt{x^2+9}=3\cosh u$. At the endpoints $u=0$ and $u=\sinh^{-1}1$.

$$I=\int_0^{\sinh^{-1}1}1\,\mathrm du=\sinh^{-1}1=\boxed{\ln(1+\sqrt2)}.$$

The cancellation is the reason for the substitution. A tangent substitution leads to an integral of $\sec u$, which is also valid but less direct.

### Worked Example 4.2.4: Choose the correct branch

Obtain an antiderivative of $\frac1{\sqrt{x^2-16}}$ for $x<-4$.

**Solution.**

A positive $4\cosh u$ cannot equal a negative $x$. Use $x=-4\cosh u$, $u>0$. Then $\mathrm dx=-4\sinh u\,\mathrm du$ and $\sqrt{x^2-16}=4\sinh u$.

$$I=-\int1\,\mathrm du=-u+C.$$

Hence $\boxed{I=-\cosh^{-1}\left(-\frac x4\right)+C}$. Equivalently, $\ln|x+\sqrt{x^2-16}|+C$ (a constant may differ). The positive-branch formula in MF19 has $x>a$; do not use it unaltered here.

![The two real branches of x²−16. A negative x requires a negative cosh substitution.](diagrams/cosh_branches.svg){width=72%}

::: {.tipbox title="Exam tip"}

In a “using a suitable substitution” question, show the choice, differential, transformed integrand, new limits if needed and exact result. Merely quoting the final antiderivative may not demonstrate the requested method.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

For $\displaystyle\int\frac{\mathrm dx}{\sqrt{25-4x^2}}$, would $2x=5\sin u$ or $2x=5\sinh u$ remove the square root more directly? Why?

:::

### Your Turn

**4.2-Y1.** Find $\displaystyle\int\frac{\mathrm dx}{\sqrt{4x^2+12x+13}}$.

**4.2-Y2.** Using $x=2\cosh u$, evaluate $\displaystyle\int_{\frac52}^{\frac{10}{3}}\frac{\mathrm dx}{\sqrt{x^2-4}}$.

### Independent Practice

**4.2-P1.** Express $12-8x-4x^2$ as a difference of two squares. Hence find $\displaystyle\int_{-1}^{0}\frac{\mathrm dx}{\sqrt{12-8x-4x^2}}$. **[4]**

**4.2-P2.** Determine the value of $\displaystyle\int_0^{\sqrt3}\frac{\mathrm dx}{4+x^2}$, in inverse-trigonometric form. **[3]**

**4.2-P3.** Using $x=3\sinh u$, show that $\displaystyle\int_0^4\sqrt{x^2+9}\,\mathrm dx=10+\frac92\ln3$. **[5]**

**4.2-P4.** Find an antiderivative of $\frac{x}{\sqrt{25+x^2}}$. Explain why a hyperbolic substitution is not necessary. **[2]**

**4.2-P5.** Find the exact area under $y=\sqrt{9-x^2}$ from $x=-\frac32$ to $x=\frac32$. **[4]**

**4.2-P6.** A student writes $\int\frac{\mathrm dx}{\sqrt{9x^2-1}}=\cosh^{-1}(3x)+C$ for $x>\frac13$. Identify and correct the error. **[2]**

## Lesson 4.3: Integration of inverse functions and mixed techniques

**Learning goals.** Use integration by parts on inverse functions; select efficient algebraic, trigonometric and hyperbolic substitutions.

### Integration by parts when there seems to be only one factor

For $\int f(x)\,\mathrm dx$, regard the integrand as $f(x)\cdot1$ if differentiating $f$ is easier than integrating it. Inverse trigonometric and inverse hyperbolic functions are good examples. Integration by parts gives

$$\int u\,\mathrm dv=uv-\int v\,\mathrm du.$$

In particular, from the derivative of $\sinh^{-1}x$,

$$\int\sinh^{-1}x\,\mathrm dx=x\sinh^{-1}x-\int\frac{x}{\sqrt{1+x^2}}\,\mathrm dx=x\sinh^{-1}x-\sqrt{1+x^2}+C.$$

Other inverse-function integrals follow by the same method. These are derivable results, not a new list to memorise.

### A short decision guide

- Is there an inner function and its derivative? Try substitution.
- Is a quadratic hidden under a root or in a denominator? Complete the square; use the appropriate standard form or substitution.
- Does differentiating a factor simplify the product? Try parts, possibly twice.
- Are sine and cosine combined in a rational expression? Try identities first; if needed put $t=\tan\frac x2$.

For the half-angle substitution (assumed 9709 technique),

$$\sin x=\frac{2t}{1+t^2},\quad \cos x=\frac{1-t^2}{1+t^2},\quad \mathrm dx=\frac{2\,\mathrm dt}{1+t^2}.$$

Choose an interval on which the substitution is defined and continuous. This turns a rational expression in sine and cosine into a rational function of $t$.

### Worked Example 4.3.1: Integration by parts with a scaled inverse function

Determine $\displaystyle\int\cosh^{-1}(2x)\,\mathrm dx$, for $x>\frac12$.

**Solution.**

Take $u=\cosh^{-1}(2x)$, $\mathrm dv=\mathrm dx$. Then $\mathrm du=\frac{2\,\mathrm dx}{\sqrt{4x^2-1}}$, $v=x$.

$$I=x\cosh^{-1}(2x)-\int\frac{2x}{\sqrt{4x^2-1}}\,\mathrm dx.$$

Set $w=4x^2-1$, $\mathrm dw=8x\,\mathrm dx$. The remaining integral is $\frac12\sqrt{4x^2-1}$. Therefore

$$\boxed{I=x\cosh^{-1}(2x)-\frac12\sqrt{4x^2-1}+C}.$$

### Worked Example 4.3.2: Compare two methods for a rational denominator

Find $\displaystyle\int\frac{\mathrm dx}{4-(x-1)^2}$ for $-1<x<3$.

**Solution.**

**Hyperbolic route.** Set $x-1=2\tanh u$. Then $\mathrm dx=2\operatorname{sech}^2u\,\mathrm du$, denominator $=4\operatorname{sech}^2u$. The integral is $\frac12u+C$.

$$I=\frac12\tanh^{-1}\frac{x-1}{2}+C.$$

**Algebraic route.** Since $4-(x-1)^2=(3-x)(x+1)$, partial fractions give

$$\frac{1}{4-(x-1)^2}=\frac14\left(\frac1{3-x}+\frac1{x+1}\right).$$

Thus $I=\frac14\ln\frac{x+1}{3-x}+C$. Both expressions agree by the logarithmic form of $\tanh^{-1}$.

### Worked Example 4.3.3: Use the half-angle substitution

Using $t=\tan\frac x2$, find the exact value of $\displaystyle\int_0^{\pi/2}\frac{\mathrm dx}{3+\cos x}$.

**Solution.**

The new limits are 0 and 1. Replace $\cos x$ and $\mathrm dx$ using the identities above:

$$I=\int_0^1\frac{2\,\mathrm dt}{3(1+t^2)+1-t^2}=\int_0^1\frac{\mathrm dt}{2+t^2}.$$

This is a standard arctangent integral. Therefore

$$\boxed{I=\frac1{\sqrt2}\tan^{-1}\frac1{\sqrt2}}.$$

![On 0 ≤ x ≤ π/2, the half-angle substitution maps the whole interval monotonically onto 0 ≤ t ≤ 1.](diagrams/halfangle.svg){width=70%}

### Worked Example 4.3.4: Parts twice and solve for the original integral

Find an antiderivative of $e^{2x}\cos x$.

**Solution.**

Write $I=\int e^{2x}\cos x\,\mathrm dx$. Using parts with $u=e^{2x}$ and $\mathrm dv=\cos x\,\mathrm dx$,

$$I=e^{2x}\sin x-2J,\qquad J=\int e^{2x}\sin x\,\mathrm dx.$$

Apply parts to $J$: $J=-e^{2x}\cos x+2I$. Substitute into the first relation, collecting $I$ on one side:

$$5I=e^{2x}(\sin x+2\cos x).$$

$$\boxed{I=\frac{e^{2x}}5(2\cos x+\sin x)+C}.$$

The return of the original integral is useful, not a sign that the method has failed.

### Stop and Think

::: {.keybox title="Think before revealing"}

Why is $\int\cosh^{-1}x\,\mathrm dx$ not equal to $\sinh^{-1}x+C$?

:::

### Your Turn

**4.3-Y1.** Integrate $\tanh^{-1}(3x)$ on $|x|<\frac13$.

**4.3-Y2.** Find $\displaystyle\int\frac{\mathrm dx}{2x^2+8x+10}$.

### Independent Practice

**4.3-P1.** Use integration by parts to find $\displaystyle\int\sin^{-1}(2x)\,\mathrm dx$ for $|x|<\frac12$. **[4]**

**4.3-P2.** Show that $\displaystyle\int_0^1\sinh^{-1}x\,\mathrm dx=\ln(1+\sqrt2)+1-\sqrt2$. **[4]**

**4.3-P3.** Find $\displaystyle\int\frac{\mathrm dx}{9-(2x+1)^2}$ for $|2x+1|<3$, expressing the result using $\tanh^{-1}$. **[4]**

**4.3-P4.** Using $t=\tan\frac x2$, or otherwise, evaluate $\displaystyle\int_0^{\pi/2}\frac{\mathrm dx}{2+\sin x}$. **[5]**

**4.3-P5.** Obtain an antiderivative of $e^x\sin 2x$ by two applications of integration by parts. **[5]**

**4.3-P6.** The function $F(x)=x\tan^{-1}x-\frac12\ln(1+x^2)$ satisfies $F(0)=0$. Verify that $F'(x)=\tan^{-1}x$. Hence find $\displaystyle\int_0^1\tan^{-1}x\,\mathrm dx$. **[3]**

## Lesson 4.4: Introduction to reduction formulae

**Learning goals.** Construct a relation between definite integrals, retain endpoint terms and evaluate the appropriate base integral.

### Reduce the index, not just the integrand

A reduction formula connects a family of integrals $I_n$ to one or more integrals with smaller indices, usually $I_{n-1}$ or $I_{n-2}$. Cambridge expects you to derive the relation, rather than memorise particular ones.

For example, let $I_n=\int_a^b x^n e^{kx}\,\mathrm dx$, $k\ne0$. Choose $u=x^n$ and $\mathrm dv=e^{kx}\,\mathrm dx$. Differentiating the power reduces its index. Then, for positive integers $n$,

$$I_n=\left[\frac{x^ne^{kx}}k\right]_a^b-\frac nk I_{n-1}.$$

The boundary term comes from integration by parts. It must be evaluated at both ends. To evaluate $I_4$ using a step of 1, work down to $I_0$. With a step of 2, the parity of the index determines whether you finish at $I_0$ or $I_1$.

![A recurrence with step 1 reaches I₀; a recurrence with step 2 reaches I₀ or I₁ according to the index.](diagrams/reduction_tree.svg){width=80%}

### Worked Example 4.4.1: Derive a relation and use the base case

For $n\ge0$, define $I_n=\int_0^1 x^ne^{2x}\,\mathrm dx$.

(a) Show that $2I_n=e^2-nI_{n-1}$ for $n\ge1$.

(b) Hence find the exact value of $I_2$.

**Solution.**

Use $u=x^n$, $\mathrm dv=e^{2x}\,\mathrm dx$. Then $\mathrm du=nx^{n-1}\,\mathrm dx$ and $v=\frac12e^{2x}$.

$$I_n=\left[\frac12x^ne^{2x}\right]_0^1-\frac n2I_{n-1}=\frac{e^2}2-\frac n2I_{n-1}.$$

For $n\ge1$, the lower endpoint vanishes. This gives the stated relation. The base integral must be calculated separately:

$$I_0=\left[\frac12e^{2x}\right]_0^1=\frac{e^2-1}2.$$

$$I_1=\frac{e^2}2-\frac12I_0=\frac{e^2+1}4,$$

$$I_2=\frac{e^2}2-I_1=\boxed{\frac{e^2-1}4}.$$

### Worked Example 4.4.2: Retain a non-zero lower endpoint

Let $J_n=\int_e^{e^2}(\ln x)^n\,\mathrm dx$, $n\ge0$.

Obtain a reduction formula and hence find $J_2$.

**Solution.**

Treat the integrand as $(\ln x)^n\cdot1$. For $n\ge1$, parts gives

$$J_n=[x(\ln x)^n]_e^{e^2}-n\int_e^{e^2}(\ln x)^{n-1}\,\mathrm dx.$$

Both endpoints contribute: $\ln(e^2)=2$ and $\ln e=1$. Therefore

$$\boxed{J_n=2^n e^2-e-nJ_{n-1}}.$$

The base integral is $J_0=e^2-e$. Consequently $J_1=2e^2-e-(e^2-e)=e^2$ and

$$\boxed{J_2=4e^2-e-2e^2=2e^2-e}.$$

Omitting the lower boundary $e$ would give an incorrect recurrence even though the index is positive.

### Worked Example 4.4.3: Use an algebraic rewrite

For $n\ge1$, let $K_n=\int_0^1\frac{x^n}{1+x}\,\mathrm dx$. Show that $K_n+K_{n-1}=\frac1n$, and use the relation to find $K_3$.

**Solution.**

The numerator can be rewritten as $x^n=x^{n-1}(1+x)-x^{n-1}$:

$$K_n=\int_0^1x^{n-1}\,\mathrm dx-K_{n-1}=\frac1n-K_{n-1}.$$

No integration by parts was necessary. Start at $K_0=\ln2$.

$$K_1=1-\ln2,\quad K_2=\ln2-\frac12,$$

$$\boxed{K_3=\frac56-\ln2}.$$

Each of these integrals is positive, as the original integrands are positive on $(0,1)$.

![As the power increases on [0,1], the positive integral decreases. This is a useful check on recurrence calculations.](diagrams/reduction_k.svg){width=72%}

::: {.warnbox title="Common mistake"}

Do not substitute $n=0$ into a formula that was derived only for $n\ge1$. Evaluate $I_0$ directly. Also use the same integration limits for every member of the family.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

If $I_n=\int_0^1 x^n e^x\,\mathrm dx$ and $I_n=e-nI_{n-1}$ for $n\ge1$, is $I_0=e$?

:::

### Your Turn

**4.4-Y1.** Let $I_n=\int_0^1x^ne^{3x}\,\mathrm dx$. Derive a recurrence for $n\ge1$ and evaluate $I_1$.

**4.4-Y2.** For $J_n=\int_0^1\frac{x^n}{2+x}\,\mathrm dx$, show that $J_n=\frac1n-2J_{n-1}$. Hence find $J_2$.

### Independent Practice

**4.4-P1.** Let $I_n=\int_1^2 x^ne^x\,\mathrm dx$. Derive a recurrence and use it to calculate $I_1$. **[4]**

**4.4-P2.** Given $J_n=\int_0^1x^ne^{-x}\,\mathrm dx$, establish $J_n=nJ_{n-1}-e^{-1}$ for $n\ge1$. Hence obtain $J_2$. **[5]**

**4.4-P3.** For $L_n=\int_1^e(\ln x)^n\,\mathrm dx$, find a recurrence and deduce $L_3$. **[5]**

**4.4-P4.** The integrals $M_n=\int_0^1\frac{x^n}{3+x}\,\mathrm dx$ satisfy $M_0=\ln\frac43$. By algebraic division, express $M_n$ in terms of $M_{n-1}$ and hence find $M_2$. **[4]**

**4.4-P5.** Let $I_n=\int_0^2 x^n e^x\,\mathrm dx$. A student claims $I_n=2^ne^2-nI_{n-1}$ for every non-negative integer $n$. Explain the necessary restriction and find $I_0$. **[3]**

**4.4-P6.** Given $K_n=\int_0^1x^n(1-x)\,\mathrm dx$, calculate $K_n$ directly and hence find a relationship between $K_n$ and $K_{n-1}$ for $n\ge1$. **[4]**

## Lesson 4.5: Trigonometric and hyperbolic reduction formulae

**Learning goals.** Use integration by parts and identities to lower powers by two, accounting for signs and endpoints.

### Separate one factor, or expose an identity

For $I_n=\int_a^b\sin^n x\,\mathrm dx$, choose $u=\sin^{n-1}x$ and $\mathrm dv=\sin x\,\mathrm dx$. The product of derivatives includes $\cos^2x$, which is replaced by $1-\sin^2x$. For a cosine power, the same argument exchanges sine and cosine. For tangent, use $\tan^2x=\sec^2x-1$ directly. Hyperbolic powers need the signs in $\cosh^2x-\sinh^2x=1$ rather than the circular identity.

The boundary terms depend on the original limits. They may vanish for $0$ to $\frac\pi2$, but not for a general interval. Keep them until they have been evaluated. A recurrence with index step 2 needs two possible base values, $I_0$ and $I_1$.

### Worked Example 4.5.1: Sine powers over a quarter period

Let $I_n=\int_0^{\pi/2}\sin^n x\,\mathrm dx$, $n\ge0$. Prove that $nI_n=(n-1)I_{n-2}$ for integers $n\ge2$. Hence evaluate $I_5$.

**Solution.**

Write $\sin^nx=\sin^{n-1}x\sin x$. Parts gives

$$I_n=[-\sin^{n-1}x\cos x]_0^{\pi/2}+(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,\mathrm dx.$$

Both boundary contributions vanish because $n\ge2$. Substitute $\cos^2x=1-\sin^2x$:

$$I_n=(n-1)(I_{n-2}-I_n).$$

Collecting terms gives the stated relation. Here $I_1=[-\cos x]_0^{\pi/2}=1$.

$$I_3=\frac23 I_1,\qquad I_5=\frac45I_3=\boxed{\frac8{15}}.$$

![All the sine-power curves are positive. The integrals decrease as n increases; the recurrence agrees.](diagrams/sine_powers.svg){width=73%}

### Worked Example 4.5.2: A boundary term that does not vanish

Let $J_n=\int_0^{\pi/3}\cos^n x\,\mathrm dx$, $n\ge0$. Derive a recurrence for $n\ge2$, and use it to obtain $J_2$.

**Solution.**

With $u=\cos^{n-1}x$ and $v=\sin x$,

$$J_n=[\cos^{n-1}x\sin x]_0^{\pi/3}+(n-1)(J_{n-2}-J_n).$$

The upper endpoint contributes $\frac{\sqrt3}{2^n}$; the lower contributes zero. Hence

$$\boxed{nJ_n=\frac{\sqrt3}{2^n}+(n-1)J_{n-2}}.$$

Now $J_0=\frac\pi3$, so $\boxed{J_2=\frac{\sqrt3}{8}+\frac\pi6}$.

![At π/3 the cosine is 1/2, so the boundary term must be retained.](diagrams/cos_bound.svg){width=70%}

### Worked Example 4.5.3: Tangent powers: use an identity rather than parts

Define $T_n=\int_0^{\pi/4}\tan^n x\,\mathrm dx$. Show that $T_n=\frac1{n-1}-T_{n-2}$ for integers $n\ge2$. Hence evaluate $T_4$.

**Solution.**

Use $\tan^2x=\sec^2x-1$:

$$T_n=\int_0^{\pi/4}\tan^{n-2}x\sec^2x\,\mathrm dx-T_{n-2}.$$

The first integral is $[\frac{\tan^{n-1}x}{n-1}]_0^{\pi/4}=\frac1{n-1}$. Thus the recurrence follows. As $T_0=\frac\pi4$,

$$T_2=1-\frac\pi4,\qquad \boxed{T_4=\frac\pi4-\frac23}.$$

### Worked Example 4.5.4: Hyperbolic sine powers: check the sign

For $H_n=\int_0^{\ln2}\sinh^n x\,\mathrm dx$, derive a recurrence relating $H_n$ and $H_{n-2}$ for integers $n\ge2$.

**Solution.**

Set $u=\sinh^{n-1}x$ and $\mathrm dv=\sinh x\,\mathrm dx$, so $v=\cosh x$.

$$H_n=[\sinh^{n-1}x\cosh x]_0^{\ln2}-(n-1)\int_0^{\ln2}\sinh^{n-2}x\cosh^2x\,\mathrm dx.$$

Since $\cosh^2x=1+\sinh^2x$, the second term is $-(n-1)(H_{n-2}+H_n)$. At the upper endpoint, $\sinh(\ln2)=\frac34$ and $\cosh(\ln2)=\frac54$. Therefore

$$\boxed{nH_n=\frac54\left(\frac34\right)^{n-1}-(n-1)H_{n-2}}.$$

The negative sign differs from the recurrence for circular sine powers.

### Stop and Think

::: {.keybox title="Think before revealing"}

For $I_n=\int_0^{\pi/2}\sin^n x\,\mathrm dx$, which base value is needed to find $I_8$? What about $I_7$?

:::

### Your Turn

**4.5-Y1.** Let $C_n=\int_0^{\pi/2}\cos^n x\,\mathrm dx$. Derive the reduction formula, then evaluate $C_4$.

**4.5-Y2.** For $U_n=\int_0^{\ln3}\cosh^n x\,\mathrm dx$, find a recurrence. Use it for $U_2$.

### Independent Practice

**4.5-P1.** Let $I_n=\int_0^{\pi/4}\sin^n x\,\mathrm dx$. Show that $nI_n=(n-1)I_{n-2}-2^{-n/2}$ for integers $n\ge2$. Hence find $I_2$. **[5]**

**4.5-P2.** For $T_n=\int_0^{\pi/6}\tan^n x\,\mathrm dx$, derive a relation and find $T_2$. **[4]**

**4.5-P3.** Given $I_n=\int_0^{\pi/4}\sec^n x\,\mathrm dx$, use parts with $u=\sec^{n-2}x$ and $\mathrm dv=\sec^2x\,\mathrm dx$ to obtain a reduction formula. Hence calculate $I_4$. **[6]**

**4.5-P4.** Let $H_n=\int_0^{\ln2}\tanh^n x\,\mathrm dx$. By using a hyperbolic identity, show that $H_n=H_{n-2}-\frac{(3/5)^{n-1}}{n-1}$ for $n\ge2$. **[4]**

**4.5-P5.** Use your method for powers to find $\int_0^{\pi/2}\sin^6x\,\mathrm dx$ exactly. **[3]**

**4.5-P6.** An integral $C_n=\int_0^b\cosh^n x\,\mathrm dx$ ($b>0$) has a proposed recurrence $nC_n=[\cosh^{n-1}x\sinh x]_0^b-(n-1)C_{n-2}$. Explain the sign error and state the correct formula. **[4]**

## Lesson 4.6: Further reduction formulae

**Learning goals.** Derive recurrences for unfamiliar integrands; use a differentiated product, repeated parts or algebraic factorisation; respect the index domain.

### Work backwards from a useful derivative

For a more difficult family, Cambridge may give a product to differentiate. Differentiate it, rewrite the result as a combination of the integrands defining $I_n$ and $I_{n-1}$ (or $I_{n-2}$), then integrate over the original limits.

The key is to recognise the original integrand inside the derivative. For example, $x^2$ can be replaced by $\frac{(1+ax^2)-1}{a}$ when the remaining factor is $(1+ax^2)^{n-1}$. If the recurrence contains $I_n$ on both sides, collect the terms. Before dividing by an expression involving $n$, check that it is not zero.

### Worked Example 4.6.1: Use a differentiated product

Let $I_n=\int_0^1(1+2x^2)^n\,\mathrm dx$, $n\ge0$.

(a) By differentiating $x(1+2x^2)^n$, show that $(2n+1)I_n=3^n+2nI_{n-1}$ for $n\ge1$.

(b) Hence find $I_2$.

**Solution.**

Differentiate using the product and chain rules:

$$\begin{aligned}\frac{\mathrm d}{\mathrm dx}[x(1+2x^2)^n]&=(1+2x^2)^n+4nx^2(1+2x^2)^{n-1}\\&=(2n+1)(1+2x^2)^n-2n(1+2x^2)^{n-1}.\end{aligned}$$

In the last line, use $2x^2=(1+2x^2)-1$. Integrate from 0 to 1:

$$[x(1+2x^2)^n]_0^1=(2n+1)I_n-2nI_{n-1}.$$

The left side is $3^n$, so the given result follows. Since $I_0=1$,

$$I_1=\frac{3+2}3=\frac53,\qquad I_2=\frac{9+4(\frac53)}5=\boxed{\frac{47}{15}}.$$

### Worked Example 4.6.2: Apply integration by parts twice

For $J_n=\int_0^{\pi/2}x^n\cos x\,\mathrm dx$, show that

$$J_n=\left(\frac\pi2\right)^n-n(n-1)J_{n-2}\quad(n\ge2).$$

Hence obtain the exact value of $J_3$.

**Solution.**

First, $J_n=[x^n\sin x]_0^{\pi/2}-n\int_0^{\pi/2}x^{n-1}\sin x\,\mathrm dx$.

The second integral, by parts again, is

$$[-x^{n-1}\cos x]_0^{\pi/2}+(n-1)J_{n-2}=(n-1)J_{n-2}.$$

The boundary vanishes for $n\ge2$, yielding the required recurrence. But $J_1$ is a separate calculation:

$$J_1=[x\sin x+\cos x]_0^{\pi/2}=\frac\pi2-1.$$

$$\boxed{J_3=\frac{\pi^3}{8}-3\pi+6}.$$

### Worked Example 4.6.3: A recurrence that also works for negative indices

Let $A_n=\int_0^1(1+x^2)^n\,\mathrm dx$ for integer $n$. Show that

$$(2n+1)A_n=2^n+2nA_{n-1}.$$

Hence determine $A_{-2}$ exactly. You may use $A_{-1}=\frac\pi4$.

**Solution.**

The base $1+x^2$ is positive throughout, so differentiating its integer powers is valid even for negative $n$. Differentiate:

$$\frac{\mathrm d}{\mathrm dx}[x(1+x^2)^n]=(2n+1)(1+x^2)^n-2n(1+x^2)^{n-1}.$$

Integrate over $[0,1]$ to obtain the stated equation. To find $A_{-2}$, use $n=-1$ (not $n=-2$):

$$-A_{-1}=\frac12-2A_{-2}.$$

Thus $\boxed{A_{-2}=\frac\pi8+\frac14}$. The result is smaller than $A_{-1}$, consistent with the integrands.

![Negative powers are valid because 1+x² is never zero. The graph also checks the order of the integrals.](diagrams/negative_recurrence.svg){width=72%}

::: {.tipbox title="Exam tip"}

A reduction formula may be used forwards or backwards. If the problem asks for a lower index, rearrange it instead of assuming the recurrence must be applied in one direction. A supplied derivative is a hint to follow, not an additional formula to memorise.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Suppose $(n+1)I_n=nI_{n-1}+1$ has been proved for $n\ge1$. May you set $n=-1$ to calculate $I_{-2}$?

:::

### Your Turn

**4.6-Y1.** Let $K_n=\int_0^1(2+x)^n\,\mathrm dx$. Differentiate $x(2+x)^n$ and deduce a relation between $K_n$ and $K_{n-1}$.

**4.6-Y2.** Let $B_n=\int_0^1 x^n(1-x)^2\,\mathrm dx$. Using parts, taking $u=x^n$, $\mathrm dv=(1-x)^2\,\mathrm dx$, derive a reduction formula for $n\ge1$.

### Independent Practice

**4.6-P1.** Let $I_n=\int_0^1(2+x^2)^n\,\mathrm dx$. By differentiating $x(2+x^2)^n$, establish a recurrence. Hence calculate $I_2$. **[6]**

**4.6-P2.** Given $I_n=\int_0^1x^n\sin(\pi x)\,\mathrm dx$, obtain a relation with $I_{n-2}$ for integers $n\ge2$ by applying parts twice. **[5]**

**4.6-P3.** Let $C_n=\int_0^1x^n(1-x)^3\,\mathrm dx$. Show that $(n+4)C_n=nC_{n-1}$ for $n\ge1$, then find $C_2$. **[5]**

**4.6-P4.** For all integers $n$, let $J_n=\int_0^1(4+x^2)^n\,\mathrm dx$. Show that $(2n+1)J_n=5^n+8nJ_{n-1}$. Use $J_{-1}=\frac12\tan^{-1}\frac12$ to find $J_{-2}$. **[6]**

**4.6-P5.** Let $K_n=\int_0^1x^n(1+x)^2\,\mathrm dx$. Determine $K_n$ directly. A classmate proposes $K_n=\frac n{n+3}K_{n-1}$ for $n\ge1$. Test the claim at $n=1$. **[4]**

**4.6-P6.** Let $L_n=\int_0^1x^n e^{1-x}\,\mathrm dx$. Derive a recurrence and hence find $L_3$ exactly. **[5]**

## Lesson 4.7: Cartesian arc length

**Learning goals.** Derive the Cartesian arc-length formula, simplify the speed factor and evaluate exact lengths.

### From a short chord to the length of a curve

A small arc is approximately a straight segment. If its horizontal and vertical displacements are $\delta x,\delta y$, Pythagoras gives $(\delta s)^2\approx(\delta x)^2+ (\delta y)^2$. On a differentiable graph $y=f(x)$ traversed as $x$ increases, the limiting arc element is

$$\mathrm ds=\sqrt{1+\left(\frac{\mathrm dy}{\mathrm dx}\right)^2}\,\mathrm dx.$$

Hence, for $a<b$,

$$\boxed{s=\int_a^b\sqrt{1+(f'(x))^2}\,\mathrm dx}.$$

The length must be at least the distance between the endpoints. A curve with negative gradient has the same local length factor as one with an equally large positive gradient. The formula is not in MF19. It is the length of the curve, not the area beneath it.

![A magnified chord has horizontal and vertical components. In the limit it gives the arc element.](diagrams/arc_element.svg){width=78%}

### Worked Example 4.7.1: A direct substitution after differentiating

Find the exact length of $y=\frac23 x^{3/2}$ from $x=0$ to $x=3$.

**Solution.**

For $x\ge0$, $y'=\sqrt x$. Thus

$$s=\int_0^3\sqrt{1+x}\,\mathrm dx=\left[\frac23(1+x)^{3/2}\right]_0^3=\boxed{\frac{14}{3}}.$$

The endpoints are $(0,0)$ and $(3,2\sqrt3)$; their straight-line distance is $\sqrt{21}<\frac{14}{3}$, as expected.

![The blue curve is longer than the orange dashed chord between its endpoints.](diagrams/arc_power.svg){width=73%}

### Worked Example 4.7.2: Recognise a hyperbolic identity

The curve $C$ is given by $y=2\cosh(\frac x2)$ for $0\le x\le2\ln3$. Show that its length is $\frac83$.

**Solution.**

$y'=\sinh(\frac x2)$. The fundamental identity gives

$$\sqrt{1+\sinh^2\frac x2}=\sqrt{\cosh^2\frac x2}=\cosh\frac x2,$$

since cosh is positive. Therefore

$$s=[2\sinh\frac x2]_0^{2\ln3}=2\cdot\frac43=\boxed{\frac83}.$$

![A catenary provides an exact length because the square root simplifies to cosh.](diagrams/arc_catenary.svg){width=72%}

### Worked Example 4.7.3: Use a hyperbolic substitution to evaluate a length

Find the length of $y=\frac{x^2}{2}$ between $x=0$ and $x=1$, giving the answer in exact logarithmic form.

**Solution.**

$y'=x$, so $s=\int_0^1\sqrt{1+x^2}\,\mathrm dx$. Put $x=\sinh u$, so $\mathrm dx=\cosh u\,\mathrm du$ and $\sqrt{1+x^2}=\cosh u$. With $b=\sinh^{-1}1$,

$$s=\int_0^b\cosh^2u\,\mathrm du=\left[\frac14\sinh2u+\frac u2\right]_0^b.$$

At $b$, $\sinh b=1$, $\cosh b=\sqrt2$. Thus $\sinh2b=2\sqrt2$ and $b=\ln(1+\sqrt2)$.

$$\boxed{s=\frac{\sqrt2+\ln(1+\sqrt2)}2}.$$

![The parabola produces a square root of a sum of squares; this motivates the sinh substitution.](diagrams/arc_parabola.svg){width=70%}

::: {.warnbox title="Common mistake"}

The square root applies to the whole expression $1+(y')^2$. In general $\sqrt{1+(y')^2}\ne 1+y'$ and $\sqrt{g(x)^2}=|g(x)|$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

A curve runs from $(0,0)$ to $(3,4)$. A student obtains an arc length of 4.8. Can this be correct?

:::

### Your Turn

**4.7-Y1.** Find the exact length of $y=\frac43x^{3/2}$ from $x=0$ to $x=2$.

**4.7-Y2.** Find the length of $y=\ln(\cosh x)$ from 0 to 1 as a definite integral. Do not evaluate.

### Independent Practice

**4.7-P1.** The curve $y=\frac23(x+1)^{3/2}$ joins the points with $x=0$ and $x=2$. Find the exact length. **[4]**

**4.7-P2.** Show that the length of $y=\ln(\cos x)$ on $0\le x\le\frac\pi3$ is $\ln(2+\sqrt3)$. **[5]**

**4.7-P3.** Find the positive value of $a$ for which the length of $y=\cosh x$, $0\le x\le a$, is $\frac32$. **[4]**

**4.7-P4.** Find the length of the straight line $y=3-2x$ over $-1\le x\le2$ by the arc-length formula. Verify it using the two endpoints. **[3]**

**4.7-P5.** A curve satisfies $y'=\frac12(e^x-e^{-x})$ on $[0,\ln2]$. Find its arc length without determining the equation of the curve. **[3]**

**4.7-P6.** Use $x=2\sinh u$ to evaluate the length of $y=\frac{x^2}{4}$ from $x=0$ to $x=2$. **[5]**

## Lesson 4.8: Parametric and polar arc length

**Learning goals.** Use the appropriate differential and limits for parametric and polar curves, checking signs and tracing intervals.

### Parametric form

When $x=f(t)$ and $y=g(t)$, the arc element follows from dividing the chord equation by $(\delta t)^2$ instead of $(\delta x)^2$:

$$\boxed{s=\int_{t_1}^{t_2}\sqrt{\left(\frac{\mathrm dx}{\mathrm dt}\right)^2+\left(\frac{\mathrm dy}{\mathrm dt}\right)^2}\,\mathrm dt}.$$

The square root is the magnitude of the derivative vector. Unlike $\frac{\mathrm dy}{\mathrm dx}$, this formula does not require dividing by $\frac{\mathrm dx}{\mathrm dt}$. It remains usable at ordinary vertical tangents. Take increasing limits of the parameter. If the parametrisation repeats a curve, the integral counts the repeated traversal, so identify the requested arc.

### Polar form

From FP1, $x=r\cos\theta$ and $y=r\sin\theta$. Differentiate both with respect to $\theta$:

$$x'=r'\cos\theta-r\sin\theta,\qquad y'=r'\sin\theta+r\cos\theta.$$

The cross terms cancel when squaring and adding, leaving $(x')^2+(y')^2=(r')^2+r^2$. Therefore

$$\boxed{s=\int_{\alpha}^{\beta}\sqrt{r^2+\left(\frac{\mathrm dr}{\mathrm d\theta}\right)^2}\,\mathrm d\theta}.$$

Use only the permitted angular interval and non-negative radii in the Cambridge polar convention. Do not confuse this with the polar area formula $\frac12\int r^2\,\mathrm d\theta$.

![A small polar displacement has a radial component and an angular component; the corresponding limiting arc factor is the square root of their squares.](diagrams/polar_element.svg){width=76%}

### Worked Example 4.8.1: Parametric length with a common factor

The curve is given by $x=t^2$, $y=\frac43t^3$ for $1\le t\le2$. Find the exact length.

**Solution.**

$x'=2t$, $y'=4t^2$. Hence

$$s=\int_1^2\sqrt{4t^2+16t^4}\,\mathrm dt=\int_1^2 2t\sqrt{1+4t^2}\,\mathrm dt.$$

The factor $t$ is positive over this interval. Put $u=1+4t^2$; $\mathrm du=8t\,\mathrm dt$. Thus

$$s=\left[\frac16(1+4t^2)^{3/2}\right]_1^2=\boxed{\frac{17\sqrt{17}-5\sqrt5}{6}}.$$

![The indicated parameter values determine the endpoints of the required arc.](diagrams/arc_param.svg){width=70%}

### Worked Example 4.8.2: Handle a sign change inside a square root

Find the length of the arc $x=\cos^3t$, $y=\sin^3t$ for $0\le t\le\pi$.

**Solution.**

Differentiating gives $x'=-3\cos^2t\sin t$ and $y'=3\sin^2t\cos t$. Therefore

$$\sqrt{(x')^2+(y')^2}=3|\sin t\cos t|.$$

$\sin t$ is non-negative on the interval, but $\cos t$ changes sign at $\frac\pi2$. By symmetry the upper half consists of two arcs of equal length.

$$s=2\int_0^{\pi/2}3\sin t\cos t\,\mathrm dt=6\left[\frac12\sin^2t\right]_0^{\pi/2}=\boxed{3}.$$

Without the absolute value, the two contributions would incorrectly cancel.

![The two coloured quarters of the astroid are equal in length. The sign of cos t changes at the top.](diagrams/astroid_length.svg){width=74%}

### Worked Example 4.8.3: Use a half-angle identity in polar form

Find the length of $r=2(1+\cos\theta)$ for $0\le\theta\le\pi$.

**Solution.**

$r'=-2\sin\theta$. Then

$$r^2+(r')^2=4(1+2\cos\theta+\cos^2\theta+\sin^2\theta)=8(1+\cos\theta).$$

Since $1+\cos\theta=2\cos^2\frac\theta2$ and $\cos\frac\theta2\ge0$ on the interval, the arc factor is $4\cos\frac\theta2$.

$$s=\int_0^\pi4\cos\frac\theta2\,\mathrm d\theta=\left[8\sin\frac\theta2\right]_0^\pi=\boxed{8}.$$

This is the upper half of the cardioid; the total length is 16 by symmetry.

![The solid blue arc is the requested upper half. The dashed lower half is not included in the integral.](diagrams/cardioid_length.svg){width=74%}

### Worked Example 4.8.4: Polar exponential spiral

Find the exact length of $r=e^{2\theta}$ from $\theta=0$ to $\theta=\frac12\ln2$.

**Solution.**

$r'=2e^{2\theta}$. The arc factor simplifies to $\sqrt{5e^{4\theta}}=\sqrt5e^{2\theta}$. Hence

$$s=\left[\frac{\sqrt5}2 e^{2\theta}\right]_0^{\frac12\ln2}=\boxed{\frac{\sqrt5}2}.$$

![The highlighted portion of the spiral uses the angular limits, not the x-coordinates of the endpoints.](diagrams/spiral_length.svg){width=69%}

### Stop and Think

::: {.keybox title="Think before revealing"}

For $x=\cos t$, $y=\sin t$, does the integral over $0\le t\le4\pi$ give the circumference of the unit circle?

:::

### Your Turn

**4.8-Y1.** Find the length of $x=3\cos t$, $y=3\sin t$ from $t=\frac\pi6$ to $t=\frac\pi2$.

**4.8-Y2.** The polar curve is $r=3\sin\theta$ for $0\le\theta\le\frac\pi3$. Calculate the length of this arc.

### Independent Practice

**4.8-P1.** The curve is defined by $x=t$, $y=\frac12t^2$ from $t=0$ to $t=\sqrt3$. Write its length as an integral and use $t=\sinh u$ to obtain an exact answer. **[5]**

**4.8-P2.** Show that the length of $x=2\cos^2t$, $y=2\sin^2t$ from $t=0$ to $t=\frac\pi2$ is $2\sqrt2$. Explain this geometrically. **[5]**

**4.8-P3.** The polar curve $r=4(1-\cos\theta)$ is drawn for $0\le\theta\le\pi$. Obtain its length in exact form. **[5]**

**4.8-P4.** Find the value of $b>0$ for which the length of $r=e^\theta$ from 0 to $b$ is $3\sqrt2$. **[4]**

**4.8-P5.** For the curve $x=\cos t$, $y=\sin 2t$ on $0\le t\le\frac\pi2$, express the arc length as an integral with parameter $t$. Do not evaluate. **[3]**

**4.8-P6.** Find the length of $r=2\theta$, $0\le\theta\le1$, using $\theta=\sinh u$ or otherwise. **[5]**

## Lesson 4.9: Surfaces of revolution

**Learning goals.** Distinguish surface area from volume; use the perpendicular distance to the axis and the correct arc element.

### A narrow ring, not a disc

When a short arc is rotated once about an axis, it sweeps out a narrow band. Its area is approximately its circumference $2\pi\rho$ times the slant length $\delta s$, where $\rho$ is the perpendicular distance to the axis. Adding these bands and taking the limit gives

$$\boxed{S=2\pi\int\rho\,\mathrm ds}.$$

For rotation about the $x$-axis, $\rho=|y|$; about the $y$-axis, $\rho=|x|$. Use the corresponding Cartesian or parametric arc element from Lessons 4.7–4.8. Only the curved surface is required unless end faces are explicitly requested. In 9709 a disc of radius $\rho$ has area $\pi\rho^2$; integrating that area with respect to the axial coordinate finds volume, a different quantity.

For a Cartesian graph $y=f(x)$, the two surface integrals are

$$S_x=2\pi\int_a^b |y|\sqrt{1+(y')^2}\,\mathrm dx,$$

$$S_y=2\pi\int_a^b |x|\sqrt{1+(y')^2}\,\mathrm dx.$$

For a parametric curve, use $\mathrm ds=\sqrt{(x')^2+(y')^2}\,\mathrm dt$ instead. If the radius changes sign, split the integral as necessary. The formulas count the surface swept out along the arc; for problems in this chapter the chosen generating arc does not cover the same surface twice.

![A narrow band has circumference 2πρ and slant length δs. The radius is perpendicular to the rotation axis.](diagrams/surface_ring.svg){width=76%}

![The same generating curve has different radii when rotated about different axes.](diagrams/surface_axes.svg){width=88%}

### Worked Example 4.9.1: A Cartesian surface about the x-axis

The arc $y=\sqrt{1+2x}$ from $x=0$ to $x=4$ is rotated through one complete revolution about the $x$-axis. Find the curved surface area.

**Solution.**

$y'=\frac1{\sqrt{1+2x}}$. Since $y>0$,

$$y\sqrt{1+(y')^2}=\sqrt{1+2x}\sqrt{\frac{2+2x}{1+2x}}=\sqrt{2+2x}.$$

Thus

$$S=2\pi\int_0^4\sqrt{2+2x}\,\mathrm dx=\frac{2\pi}{3}\left[(2+2x)^{3/2}\right]_0^4.$$

$$\boxed{S=\frac{2\pi}{3}(10\sqrt{10}-2\sqrt2)}.$$

### Worked Example 4.9.2: The radius is x when rotating about the y-axis

Find the curved surface area generated by $y=x^2$, $0\le x\le1$, when the arc is rotated once about the $y$-axis.

**Solution.**

The radius is $x$, not $y=x^2$. Since $y'=2x$,

$$S=2\pi\int_0^1 x\sqrt{1+4x^2}\,\mathrm dx.$$

Let $u=1+4x^2$, $\mathrm du=8x\,\mathrm dx$. Then

$$S=\frac\pi4\int_1^5u^{1/2}\,\mathrm du=\boxed{\frac\pi6(5\sqrt5-1)}.$$

![Rotation of y = x² about the y-axis: each ring has radius x.](diagrams/surface_parabola_y.svg){width=73%}

### Worked Example 4.9.3: Parametric surface and a trigonometric identity

The arc $x=a\cos^3t$, $y=a\sin^3t$, $0\le t\le\frac\pi2$, where $a>0$, is rotated about the $x$-axis. Show that its curved surface area is $\frac{6\pi a^2}{5}$.

**Solution.**

$x'=-3a\cos^2t\sin t$, $y'=3a\sin^2t\cos t$. Using $\sin^2t+\cos^2t=1$, the arc factor is $3a\sin t\cos t$ (both are non-negative here). The radius is $a\sin^3t$.

$$S=6\pi a^2\int_0^{\pi/2}\sin^4t\cos t\,\mathrm dt=6\pi a^2\left[\frac{\sin^5t}5\right]_0^{\pi/2}.$$

$$\boxed{S=\frac{6\pi a^2}{5}}.$$

![The first-quadrant astroid arc is rotated around the x-axis, forming the curved surface.](diagrams/surface_astroid.svg){width=76%}

### Worked Example 4.9.4: Relate the surface to the length without evaluating either

The curve $y=1+x^2$ for $0\le x\le1$ has length $s$. Let $S$ be the surface area when it is rotated about the $x$-axis. Show that

$$S=\frac{15\pi}{8}s+\frac{5\pi\sqrt5}{8}.$$

Do not evaluate $s$ or $S$.

**Solution.**

Here $s=\int_0^1\sqrt{1+4x^2}\,\mathrm dx$. Write $J=\int_0^1x^2\sqrt{1+4x^2}\,\mathrm dx$. Then $S=2\pi(s+J)$.

To link $J$ to $s$, differentiate $x(1+4x^2)^{3/2}$:

$$\frac{\mathrm d}{\mathrm dx}[x(1+4x^2)^{3/2}]=(1+16x^2)\sqrt{1+4x^2}.$$

Integrate over $[0,1]$: $5\sqrt5=s+16J$, so $J=\frac{5\sqrt5-s}{16}$. Substituting into the expression for $S$ gives

$$S=2\pi\left(\frac{15}{16}s+\frac{5\sqrt5}{16}\right)=\boxed{\frac{15\pi}{8}s+\frac{5\pi\sqrt5}{8}}.$$

The goal is to connect integrals, not to evaluate the arc length separately.

::: {.tipbox title="Exam tip"}

The axis determines the radius, not the variable of integration. If the problem asks to express surface area in terms of arc length, name the arc-length integral and look for a derivative or algebraic relation that eliminates the remaining integral.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

For $x=2+t$, $y=t^2$, $0\le t\le1$, which factor multiplies $2\pi\sqrt{1+4t^2}$ when rotating about the $y$-axis?

:::

### Your Turn

**4.9-Y1.** The curve $y=3$ for $0\le x\le2$ is rotated about the $x$-axis. Use the formula to find the curved area and verify geometrically.

**4.9-Y2.** Find the curved surface generated by $x=2\cos t$, $y=2\sin t$, $0\le t\le\frac\pi2$, about the $x$-axis.

### Independent Practice

**4.9-P1.** The curve $y=\sqrt{x+2}$, $0\le x\le2$, is revolved about the $x$-axis. Show that the surface area is $\frac\pi6(17\sqrt{17}-27)$. **[5]**

**4.9-P2.** Find the surface area generated by $y=\frac12x^2$ from $x=1$ to $x=2$, rotating about the $y$-axis. **[4]**

**4.9-P3.** Let $x=3\sin t$, $y=3\cos t$, $0\le t\le\frac\pi2$. Obtain the surface area about the $y$-axis and explain its geometrical meaning. **[4]**

**4.9-P4.** The arc $y=-2x$, $0\le x\le3$, is revolved about the $x$-axis. A student obtains a negative answer. Explain and calculate the correct surface area. **[4]**

**4.9-P5.** The curve $x=t^2$, $y=t$ for $1\le t\le2$ is rotated about the $x$-axis. Find the exact curved area. **[4]**

**4.9-P6.** For $y=\cosh x$, $0\le x\le\ln2$, find the curved area about the $x$-axis. Use a hyperbolic identity to simplify the integral. **[4]**

## Lesson 4.10: Rectangle estimates and bounds for sums

**Learning goals.** Construct upper and lower rectangle estimates, derive inequalities and use them to control approximation accuracy.

### Think about the height of each rectangle

Suppose $f$ is positive, continuous and decreasing on $[a,b]$. Divide the interval into $n$ equal parts of width $h=\frac{b-a}{n}$. On each subinterval $[x_{r-1},x_r]$, the largest height is $f(x_{r-1})$ and the smallest is $f(x_r)$. Thus

$$h\sum_{r=1}^n f(a+rh)\ \le\ \int_a^b f(x)\,\mathrm dx\ \le\ h\sum_{r=0}^{n-1}f(a+rh).$$

If $f$ is strictly decreasing the inequalities are strict. If $f$ is increasing, reverse the roles of the left and right endpoints. The difference between the upper and lower estimates is $h|f(a)-f(b)|$, because the common heights cancel. This gives a simple bound on the error of either estimate.

![For a decreasing function, left endpoints give upper rectangles and right endpoints give lower rectangles.](diagrams/rect_decreasing.svg){width=91%}

![For an increasing function, the lower and upper choices are reversed.](diagrams/rect_increasing.svg){width=91%}

### Unit widths and finite sums

For a strictly decreasing positive function on $[m,n+1]$, each term $f(r)$ corresponds to a rectangle of width 1. The left-endpoint rectangles over $[m,n+1]$ give

$$\int_m^{n+1} f(x)\,\mathrm dx<\sum_{r=m}^n f(r).$$

Right-endpoint rectangles over $[m,n]$ correspond to the terms $f(m+1),\ldots,f(n)$. Adding the missing term gives

$$\sum_{r=m}^n f(r)\le f(m)+\int_m^n f(x)\,\mathrm dx,$$

with strict inequality when $m<n$. These are not rules to memorise without a picture. In an examination, draw a few rectangles, label their heights and state which side of the curve they occupy. Pay particular attention to the first and last terms and the extra endpoint.

### Worked Example 4.10.1: Establish two bounds for a finite sum

For integers $n\ge2$, prove that

$$\ln\frac{n+2}{2}<\sum_{r=1}^n\frac1{r+1}<\frac12+\ln\frac{n+1}{2}.$$

**Solution.**

The function $f(x)=\frac1{x+1}$ is positive and strictly decreasing for $x\ge1$. Left-endpoint rectangles over $[1,n+1]$ have total area $\sum_{r=1}^n f(r)$, greater than the integral. Right-endpoint rectangles over $[1,n]$ have area $\sum_{r=2}^n f(r)$, less than the integral.

$$\int_1^{n+1}\frac{\mathrm dx}{x+1}<\sum_{r=1}^n\frac1{r+1}<\frac12+\int_1^n\frac{\mathrm dx}{x+1}.$$

Evaluate with $\ln(x+1)$ at both endpoints. This gives precisely the required lower and upper bounds. The term $\frac12$ on the upper side restores the missing first term.

![The two rectangle arrangements have different end positions; the missing first term must be restored in the upper bound.](diagrams/unit_bounds.svg){width=92%}

### Worked Example 4.10.2: Find the number of rectangles required

The integral $A=\int_1^3\frac1x\,\mathrm dx$ is approximated by $n$ equal rectangles. Find the least integer $n$ for which the difference between the upper and lower estimates is less than 0.02.

**Solution.**

Here $h=\frac2n$ and the endpoint heights are $1$ and $\frac13$. The difference is

$$U-L=h\left(1-\frac13\right)=\frac4{3n}.$$

Require $\frac4{3n}<\frac1{50}$. Since $n>0$, this is $n>\frac{200}3$. The least integer is $\boxed{67}$. Since $L\le A\le U$, either endpoint estimate differs from $A$ by less than 0.02 as well.

![All interior heights cancel in U − L, leaving only the first and last height.](diagrams/rect_accuracy.svg){width=85%}

### Worked Example 4.10.3: Increasing function: derive a bound rather than guessing the direction

By comparing rectangles with $y=x^2$, show that for positive integers $n$,

$$\frac{n^3}{3}<\sum_{r=1}^n r^2<\frac{(n+1)^3-1}{3}.$$

**Solution.**

On $[r-1,r]$ the right endpoint has height $r^2$, so its rectangle exceeds the integral there. Summing over $r=1,\ldots,n$ gives $\int_0^n x^2\,\mathrm dx<\sum r^2$. On $[r,r+1]$ the left endpoint has the same height $r^2$, so the integral there exceeds the rectangle. Summing gives $\sum r^2<\int_1^{n+1}x^2\,\mathrm dx$. Evaluating the two integrals proves the result. Both inequalities are strict because the function is strictly increasing on the interiors.

![The same height r² gives an upper rectangle to its left and a lower rectangle to its right.](diagrams/increasing_sum.svg){width=92%}

::: {.warnbox title="Common mistake"}

An upper bound for the integral is not necessarily an upper bound for the sum. State which quantity is larger at each step. Check that the integration limits match exactly the rectangles drawn.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

The function $f(x)=e^{-x}$ is decreasing. On $[2,3]$, which rectangle lies above the curve: the one with height $e^{-2}$ or $e^{-3}$?

:::

### Your Turn

**4.10-Y1.** For $n\ge2$, prove that $\sum_{r=1}^n\frac1{r+2}<\frac13+\ln\frac{n+2}3$.

**4.10-Y2.** Using $n$ equal rectangles for $\int_0^2 e^x\,\mathrm dx$, find the difference between the upper and lower estimates.

### Independent Practice

**4.10-P1.** Use rectangles of width 1 to obtain upper and lower bounds, in terms of $n$, for $\sum_{r=1}^n\frac1{(r+1)^2}$, where $n\ge2$. **[6]**

**4.10-P2.** A student writes $\int_1^n\frac1x\,\mathrm dx>\sum_{r=1}^n\frac1r$. Explain the error and give a correct inequality with this integral. **[3]**

**4.10-P3.** Estimate $A=\int_0^1(1+x^2)\,\mathrm dx$ using four equal rectangles. State both lower and upper estimates exactly. **[4]**

**4.10-P4.** For the integral of $f(x)=\frac1{1+x}$ over $[0,4]$, determine the least number of equal rectangles giving $U-L\le0.01$. **[4]**

**4.10-P5.** By considering $f(x)=\sqrt x$, show that $\sum_{r=1}^n\sqrt r>\frac23n^{3/2}$. **[4]**

**4.10-P6.** Find a lower bound for $\sum_{r=3}^n\frac1{r^2}$, for integers $n\ge3$, by drawing or describing suitable rectangles. **[4]**

## Lesson 4.11: Limits of sums and convergence

**Learning goals.** Recognise a shrinking-width rectangle sum as an integral; use integral bounds correctly and draw justified convergence conclusions.

### Shrinking widths: read a sum as an area

For continuous $f$ on $[a,b]$, let $h=\frac{b-a}{n}$. As $n$ increases, the width tends to zero and the rectangles approximate the area more closely. Thus

$$\lim_{n\to\infty}\sum_{r=1}^n h\,f(a+rh)=\int_a^b f(x)\,\mathrm dx.$$

The same limit is obtained with left endpoints. For a monotonic function this follows directly from the estimates in Lesson 4.10: their difference tends to zero. For an unfamiliar scaled sum, first factor out the width; then rewrite every occurrence of $r$ in terms of $\frac rn$ (or $a+rh$). Identify the function, width and endpoints before taking the limit. Do not simply replace the summation variable by an integration variable without checking the width.

![As n grows, the upper and lower rectangles converge to the same integral.](diagrams/riemann_refinement.svg){width=91%}

### Worked Example 4.11.1: Recognise the width hidden in a fraction

Evaluate

$$\lim_{n\to\infty}\sum_{r=1}^n\frac{n}{n^2+r^2}.$$

**Solution.**

Divide numerator and denominator by $n^2$:

$$\sum_{r=1}^n\frac1n\frac1{1+(\frac rn)^2}.$$

These are right-endpoint rectangles for $f(x)=\frac1{1+x^2}$ on $[0,1]$, each of width $\frac1n$. The function is continuous and decreasing, and the upper-minus-lower estimate is $\frac1{2n}\to0$. Therefore the limit is

$$\int_0^1\frac{\mathrm dx}{1+x^2}=[\tan^{-1}x]_0^1=\boxed{\frac\pi4}.$$

![Each rectangle has width 1/n and height 1/(1+(r/n)²).](diagrams/riemann_atan.svg){width=76%}

### Worked Example 4.11.2: Identify a shifted and scaled interval

Determine $\displaystyle\lim_{n\to\infty}\sum_{r=1}^n\frac2{n\sqrt{5+\frac{2r}{n}}}$.

**Solution.**

Write the terms as $\frac2n f(5+\frac{2r}{n})$ with $f(x)=x^{-1/2}$. They represent rectangles of width $\frac2n$ on $[5,7]$; the first height is just to the right of 5 and the last is at 7.

$$\lim_{n\to\infty}\sum_{r=1}^n\frac2{n\sqrt{5+\frac{2r}n}}=\int_5^7 x^{-1/2}\,\mathrm dx=\boxed{2(\sqrt7-\sqrt5)}.$$

Equivalently, one could take the interval $[0,1]$ with integrand $\frac2{\sqrt{5+2x}}$.

![The width 2/n covers a total interval of length 2, from 5 to 7.](diagrams/riemann_shifted.svg){width=73%}

### Infinite sums as an application of bounds

The textbook uses integral comparisons to study positive series. A sufficient convergence argument is that the increasing partial sums are bounded above by a finite quantity. A sufficient divergence argument is that they are bounded below by a quantity tending to infinity. The reverse implications are not valid. This is an application of the rectangle reasoning, not a requirement to learn further convergence tests.

For a positive decreasing $f$ and integer $N\ge1$, if the improper integral converges (interpreted as a limit), a tail can be bounded by

$$\int_{N+1}^{\infty}f(x)\,\mathrm dx\ \le\ \sum_{r=N+1}^{\infty} f(r)\ \le\ \int_N^{\infty}f(x)\,\mathrm dx.$$

For strictly decreasing functions the inequalities are strict. Prove the corresponding inequalities for finite sums first, then take the limit. In particular a divergent upper bound gives no conclusion about the sum.

### Worked Example 4.11.3: Use a lower bound to prove divergence

Show that $\sum_{r=2}^{\infty}\frac1{r\ln r}$ diverges.

**Solution.**

$f(x)=\frac1{x\ln x}$ is positive and decreasing for $x\ge2$ because the denominator is positive and increasing. The left rectangles yield

$$\sum_{r=2}^n\frac1{r\ln r}>\int_2^{n+1}\frac{\mathrm dx}{x\ln x}.$$

The integral is $\ln(\ln(n+1))-\ln(\ln2)$, tending to infinity as $n\to\infty$. Thus the partial sums also tend to infinity, proving divergence. An upper bound tending to infinity would not prove this.

![The curve provides a lower bound for the left-endpoint rectangles. If that area diverges, the sum diverges.](diagrams/divergence_lower.svg){width=76%}

### Worked Example 4.11.4: Bound the remainder of a convergent series

Let $S=\sum_{r=1}^{\infty}r^{-3}$ and $S_N=\sum_{r=1}^{N}r^{-3}$. Show that $S$ exists and find the least integer $N$ for which the integral upper bound guarantees $S-S_N<0.001$.

**Solution.**

For $f(x)=x^{-3}$ the partial sums are positive and increasing. They are bounded above by $1+\int_1^{\infty}x^{-3}\,\mathrm dx=\frac32$, so $S$ exists.

The right-endpoint rectangles on $[N,\infty)$ give

$$0<S-S_N<\int_N^{\infty} x^{-3}\,\mathrm dx=\frac1{2N^2}.$$

To guarantee a tail less than 0.001 it is sufficient that $\frac1{2N^2}\le\frac1{1000}$. Thus $N^2\ge500$ and the least integer meeting this bound is $\boxed{23}$. This is a guaranteed choice, not a claim that the actual error first falls below 0.001 at 23.

![The tail rectangles lie below the area from N to infinity, giving a rigorous upper error bound.](diagrams/tail_upper.svg){width=77%}

::: {.tipbox title="Exam tip"}

When an exam asks for a limit of scaled finite sums, show the width and sampling points explicitly. When it asks for a bound, show the rectangle comparison. A numerical approximation by a calculator does not establish the required inequality.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

A positive series has partial sums $S_n<n$. Since $n\to\infty$, can you conclude that the series diverges?

:::

### Your Turn

**4.11-Y1.** Evaluate $\displaystyle\lim_{n\to\infty}\sum_{r=1}^n\frac{1}{n+r}$.

**4.11-Y2.** Find an integral upper bound for $\sum_{r=N+1}^{\infty}r^{-2}$.

### Independent Practice

**4.11-P1.** Find $\displaystyle\lim_{n\to\infty}\frac1{n^3}\sum_{r=1}^n r^2$ by interpreting it as an area. Check using the standard summation formula. **[5]**

**4.11-P2.** Evaluate $\displaystyle\lim_{n\to\infty}\sum_{r=1}^n\frac{3n}{4n^2+9r^2}$. **[4]**

**4.11-P3.** By considering right and left rectangles, prove that $\displaystyle\frac1n\sum_{r=1}^n\cosh\frac rn$ tends to $\sinh1$. **[5]**

**4.11-P4.** Use a lower integral bound to show that $\sum_{r=1}^{\infty}\frac1{\sqrt{r+2}}$ diverges. **[4]**

**4.11-P5.** Show that $\sum_{r=2}^{\infty}\frac1{r(r+1)}$ converges by an integral comparison. Give an upper bound for the sum. **[4]**

**4.11-P6.** Find an upper and lower integral bound for $\sum_{r=N+1}^{\infty}e^{-r}$ without first using its geometric sum. **[4]**

## Lesson 4.12: Mixed examination problems

**Learning goals.** Select the integration method without a topic cue, use earlier results and connect geometry, recurrences and sums.

### Read the command word before starting

- **Find an exact value:** show the antiderivative and evaluate the limits, retaining logarithms, radicals and inverse-function values where appropriate.
- **Using a given substitution:** follow that method, including the differential and new endpoints.
- **Show that:** include the reasoning leading to the supplied result, not only the final line.
- **Hence:** use the result from the previous part to shorten the solution.
- **Do not evaluate:** establish the requested relationship, stopping before numerical integration.

Before choosing a method, ask whether the integrand can be simplified by an identity or completing the square. For geometry, write the correct arc element and radius before manipulating the integral. For bounds, first decide which rectangles lie above or below the curve. No single technique works for every problem.

### Worked Example 4.12.1: A length and a related surface

The curve $C$ is defined by $y=2\cosh x$ for $0\le x\le\ln2$.

(a) Explain why its length is $s=\int_0^{\ln2}\sqrt{1+4\sinh^2x}\,\mathrm dx$.

(b) Show that the surface area about the $x$-axis is $S=4\pi\int_0^{3/4}\sqrt{1+4u^2}\,\mathrm du$.

(c) Hence obtain an exact expression for $S$.

**Solution.**

**(a)** The derivative is $2\sinh x$, so substitute this into the Cartesian length formula.

**(b)** $S=2\pi\int_0^{\ln2}2\cosh x\sqrt{1+4\sinh^2x}\,\mathrm dx$. Set $u=\sinh x$, giving $\mathrm du=\cosh x\,\mathrm dx$. Limits: 0 and $\sinh(\ln2)=\frac34$. This gives the required integral.

**(c)** Put $2u=\sinh v$, $\mathrm du=\frac12\cosh v\,\mathrm dv$. The upper limit is $b=\sinh^{-1}\frac32$. Then $S=2\pi\int_0^b\cosh^2v\,\mathrm dv=2\pi[\frac14\sinh2v+\frac v2]_0^b$. Since $\cosh b=\frac{\sqrt{13}}2$ and $\sinh2b=\frac{3\sqrt{13}}2$,

$$\boxed{S=\frac{3\pi\sqrt{13}}4+\pi\ln\frac{3+\sqrt{13}}2}.$$

![The original curve generates a surface about the x-axis. In part (b), u = sinh x removes the extra cosh factor.](diagrams/mixed_catenary_surface.svg){width=74%}

### Worked Example 4.12.2: A recurrence followed by an exact volume

Let $I_n=\int_0^{\pi/2}\cos^n x\,\mathrm dx$ for integer $n\ge0$.

(a) Obtain a reduction formula for $I_n$, $n\ge2$.

(b) Hence find the volume when $y=\cos^3x$ from $x=0$ to $x=\frac\pi2$ is rotated about the $x$-axis.

**Solution.**

**(a)** Parts with $u=\cos^{n-1}x$, $v=\sin x$ yields zero boundary and $(n-1)(I_{n-2}-I_n)$. Thus $nI_n=(n-1)I_{n-2}$.

**(b)** Volume, not surface area, is required: $V=\pi I_6$. With $I_0=\frac\pi2$, the successive values are $I_2=\frac\pi4$, $I_4=\frac{3\pi}{16}$, $I_6=\frac{5\pi}{32}$. Hence

$$\boxed{V=\frac{5\pi^2}{32}}.$$

![The generating curve for the volume problem. Here cross-sectional disc areas are integrated, not curved bands.](diagrams/mixed_cos_volume.svg){width=71%}

### Worked Example 4.12.3: Connect a sum inequality to a limit

For $n\ge1$, put $S_n=\sum_{r=1}^n\frac{n}{(n+r)^2}$.

(a) Show using rectangles that $S_n<\frac12<S_n+\frac{3}{4n}$.

(b) Deduce $\lim_{n\to\infty} S_n$.

**Solution.**

**(a)** Rewrite each term as $\frac1n(1+\frac rn)^{-2}$. The function $f(x)=\frac1{(1+x)^2}$ decreases on $[0,1]$. These are right-endpoint rectangles, so their sum lies below

$$\int_0^1\frac{\mathrm dx}{(1+x)^2}=\left[-\frac1{1+x}\right]_0^1=\frac12.$$

The upper rectangle sum exceeds $S_n$ by $\frac1n(f(0)-f(1))=\frac{3}{4n}$. This proves both strict inequalities.

**(b)** $\frac12-\frac{3}{4n}<S_n<\frac12$. The two bounding expressions have limit $\frac12$, so $\boxed{\lim S_n=\frac12}$.

![The same area is trapped between two rectangle sums separated by 3/(4n).](diagrams/mixed_sum_bounds.svg){width=83%}

### Stop and Think

::: {.keybox title="Think before revealing"}

An examination question states “Using your result in part (a), express $S$ in terms of $s$. Do not evaluate either integral.” Should you calculate numerical values of $s$ and $S$ first?

:::

### Your Turn

**4.12-Y1.** Let $I_n=\int_0^1(1+x)^n\,\mathrm dx$. By differentiating $x(1+x)^n$, show that $(n+1)I_n=2^n+nI_{n-1}$ for $n\ge1$. Hence find $I_2$.

**4.12-Y2.** For the curve $r=1+\cos\theta$ on $0\le\theta\le\frac\pi2$, find both its length and the area between the curve and the two radial lines.

### Mixed Examination Practice

**4.12-P1.** The expression $12+12x-9x^2$ is positive on the interval $[0,1]$.

(a) Express it as $a^2-(3x-b)^2$. [2]

(b) Hence find the exact value of $\displaystyle\int_0^1\frac{\mathrm dx}{\sqrt{12+12x-9x^2}}$. [4]

**4.12-P2.** Let $F(x)=\sinh^{-1}(2x)$.

(a) Find $F'(x)$. [2]

(b) By integration by parts, obtain an antiderivative of $F(x)$. [4]

(c) Hence show that $\int_0^{1/2}F(x)\,\mathrm dx=\frac12\{\ln(1+\sqrt2)+1-\sqrt2\}$. [2]

**4.12-P3.** Let $I_n=\int_0^1 x^n e^{-2x}\,\mathrm dx$.

(a) Prove that $2I_n=nI_{n-1}-e^{-2}$ for integers $n\ge1$. [4]

(b) Find $I_0$ and hence the exact value of $I_3$. [4]

**4.12-P4.** Define $K_n=\int_0^1(1+3x^2)^n\,\mathrm dx$ for integer $n$.

(a) By considering $\frac{\mathrm d}{\mathrm dx}[x(1+3x^2)^n]$, obtain a relation connecting $K_n$ and $K_{n-1}$. [4]

(b) Find $K_{-1}$. [2]

(c) Hence deduce $K_{-2}$. [2]

**4.12-P5.** For $J_n=\int_0^{\ln2}\cosh^n x\,\mathrm dx$, $n\ge0$:

(a) Derive a reduction formula for $J_n$ in terms of $J_{n-2}$. [5]

(b) Hence obtain $J_3$. [3]

**4.12-P6.** The curve $C$ is defined by $y=\frac23(x+2)^{3/2}$ on $0\le x\le2$.

(a) Find its length exactly. [4]

(b) When the same arc is revolved about the $y$-axis, show that its curved surface area is $\displaystyle 2\pi\int_0^2x\sqrt{x+3}\,\mathrm dx$. [2]

(c) Evaluate this integral by a substitution. [4]

**4.12-P7.** The curve $x=2\cos^3t$, $y=2\sin^3t$, $0\le t\le\frac\pi2$, is rotated about the $y$-axis.

(a) Show that $\frac{\mathrm ds}{\mathrm dt}=6\sin t\cos t$. [3]

(b) Find the curved surface area. [4]

(c) Explain why the result would be the same about the $x$-axis. [1]

**4.12-P8.** The polar curve $r=2(1-\sin\theta)$ is defined for $-\frac\pi2\le\theta\le\frac\pi2$.

(a) Show that $r^2+(r')^2=8(1-\sin\theta)$. [2]

(b) Hence find its exact length, using $1-\sin\theta=(\cos\frac\theta2-\sin\frac\theta2)^2$. [5]

**4.12-P9.** A curve has equation $y=2+x^2$ for $0\le x\le1$. Its arc length is $s$ and the curved area generated by rotation about the $x$-axis is $S$.

(a) Write integrals for $s$ and $S$. [3]

(b) By differentiating $x(1+4x^2)^{3/2}$, show that $S=\frac{31\pi}8s+\frac{5\pi\sqrt5}8$. Do not evaluate $s$ or $S$. [5]

**4.12-P10.** For integers $n\ge2$, let $A_n=\sum_{r=1}^n\frac1{(r+2)^2}$.

(a) By comparing unit rectangles with $y=\frac1{(x+2)^2}$, prove that $A_n<\frac49-\frac1{n+2}$. [5]

(b) Use a similar method to obtain a lower bound for $A_n$. [3]

**4.12-P11.** Let $B_n=\sum_{r=1}^n\frac{2n}{(n+2r)^2}$.

(a) Interpret $B_n$ as an area of rectangles of width $\frac2n$. Identify the curve and interval. [3]

(b) Find the difference between the upper and lower rectangle estimates for this interval. [2]

(c) Hence deduce the limit of $B_n$. [3]

**4.12-P12.** Consider $\displaystyle I=\int_0^{\pi/2}\frac{\mathrm dx}{5+3\cos x}$.

(a) Using $t=\tan\frac x2$, show that $I=\int_0^1\frac{\mathrm dt}{4+t^2}$. [4]

(b) Find $I$ exactly. [2]

(c) By differentiating your antiderivative after changing back to $x$, verify the original integrand. [2]

## Revision Sheet

### Provided in MF19

The eight entries below are listed under Further Pure Mathematics Integration (9231 syllabus 2026–2027, MF19 p. 36). Add $C$ to indefinite integrals and use the indicated branches. Here $a>0$.

| Integrand | Antiderivative (without $C$) |
|---|---|
| $\sec x$ | $\ln|\sec x+\tan x|$ for $|x|<\frac\pi2$ |
| $\operatorname{cosec}x$ | $\ln|\tan\frac x2|$ for $0<x<\pi$ |
| $\sinh x$ | $\cosh x$ |
| $\cosh x$ | $\sinh x$ |
| $\operatorname{sech}^2x$ | $\tanh x$ |
| $\frac1{\sqrt{a^2-x^2}}$ | $\sin^{-1}(\frac xa)$ for $|x|<a$ |
| $\frac1{\sqrt{x^2-a^2}}$ | $\cosh^{-1}(\frac xa)$ for $x>a$ |
| $\frac1{\sqrt{a^2+x^2}}$ | $\sinh^{-1}(\frac xa)$ |

The MF19 Pure Mathematics section also includes standard results such as the arctangent integral and integration by parts. Use the earlier hyperbolic and inverse-function identities from MF19 where appropriate. If an exam specifies a derivation or method, show it even when a formula is supplied.

### Be able to derive and apply

$\int\tanh x\,\mathrm dx=\ln\cosh x+C$, $\int\coth x\,\mathrm dx=\ln|\sinh x|+C$ (away from zero). Derive the other reciprocal results from the differentiation rules or exponential definitions. For quadratic roots: use $x=a\sin u$, $x=a\sinh u$, or $x=\pm a\cosh u$ according to the radicand and domain. For inverse functions, integrate by parts with $\mathrm dv=\mathrm dx$.

Reduction formulae are not printed. Derive them by parts, an identity or the derivative of a suitable product. Evaluate boundary terms and the correct base value. Use only valid indices.

### Geometry: not provided in MF19

$$s=\int_a^b\sqrt{1+(y')^2}\,\mathrm dx$$

$$s=\int_{t_1}^{t_2}\sqrt{\left(\frac{\mathrm dx}{\mathrm dt}\right)^2+\left(\frac{\mathrm dy}{\mathrm dt}\right)^2}\,\mathrm dt$$

$$s=\int_\alpha^\beta\sqrt{r^2+\left(\frac{\mathrm dr}{\mathrm d\theta}\right)^2}\,\mathrm d\theta$$

$$S_x=2\pi\int |y|\,\mathrm ds,\qquad S_y=2\pi\int |x|\,\mathrm ds.$$

Choose the arc element for Cartesian or parametric form. Use radius as a distance and a single traversal of the required generating arc. Surface area is not volume. No polar surface area is required in 9231.

### Rectangles and limits

For decreasing positive $f$ and integer $m\le n$,

$$\int_m^{n+1} f(x)\,\mathrm dx\le\sum_{r=m}^n f(r)\le f(m)+\int_m^n f(x)\,\mathrm dx.$$

For continuous $f$, $h=\frac{b-a}{n}$,

$$\lim_{n\to\infty}h\sum_{r=1}^nf(a+rh)=\int_a^b f(x)\,\mathrm dx.$$

For monotonic $f$, upper minus lower rectangle estimates is $h|f(a)-f(b)|$. A finite upper bound can prove convergence of a positive series; an infinite lower bound can prove divergence. A divergent upper bound proves neither. The general convergence theory of series is outside the scope of this chapter.

### Final checks

Have you chosen the right method? Have the differential and both limits changed consistently? Are all constants and signs correct? Is a length or area non-negative? Does the diagram justify your inequality? Did you actually use the result requested by *hence*?

## Teacher solutions

The worked examples include full solutions. The following solutions cover Stop and Think, Your Turn and Independent Practice, including the mixed examination questions. Accept mathematically equivalent exact forms and correct alternative methods where no method is specified. Bracketed marks are suggested, not official mark allocations. In a proof, the logical chain is essential.

### Lesson 4.1: Integrating hyperbolic functions

**Stop and Think.** $\frac12\ln\sinh(2x)$, because its derivative is $\frac12\cdot\frac{2\cosh(2x)}{\sinh(2x)}=\coth(2x)$.

**4.1-Y1.** $\frac43\cosh3x+2\coth x+C$ by reverse differentiation.

**4.1-Y2.** $\cosh^2x=\frac12(\cosh2x+1)$, so the integral is $[\frac14\sinh2x+\frac x2]_0^{\ln2}=\frac14\cdot\frac{15}{8}+\frac12\ln2$.

**4.1-P1.** Integrate to get $F=-6\operatorname{sech}x+\frac12\sinh4x+C$. At zero, $-6+C=1$, so $C=7$.

**4.1-P2.** Set $u=\cosh x$, $\mathrm du=\sinh x\,\mathrm dx$; integrate $u^3$. Alternatively differentiate the right-hand side.

**4.1-P3.** $[\ln(\sinh x)]_{\ln2}^{\ln3}=\ln((\frac43)/(\frac34))=\ln\frac{16}{9}$.

**4.1-P4.** $\int\frac{2}{e^x+e^{-x}}\mathrm dx=\int\frac{2}{1+t^2}\mathrm dt=2\tan^{-1}(e^x)+C$.

**4.1-P5.** The curve is $e^{-3x}>0$. Area $=[-\frac13e^{-3x}]_0^{\ln2}=\frac13(1-\frac18)=\frac7{24}$.

**4.1-P6.** Use the 9709 volume formula: $V=\pi\int\sinh^2(2x)\mathrm dx=\pi[\frac18\sinh4x-\frac x2]_0^{\frac12\ln2}=\pi(\frac{15}{64}-\frac14\ln2)$.

### Lesson 4.2: Trigonometric and hyperbolic substitutions

**Stop and Think.** $2x=5\sin u$. Then $25-4x^2=25(1-\sin^2u)=25\cos^2u$, and $\mathrm dx=\frac52\cos u\,\mathrm du$.

**4.2-Y1.** $4x^2+12x+13=(2x+3)^2+4$. With $v=2x+3$, integral $=\frac12\sinh^{-1}\frac{2x+3}{2}+C$.

**4.2-Y2.** The limits become $\cosh^{-1}(\frac54)=\ln2$ and $\cosh^{-1}(\frac53)=\ln3$. The quotient cancels to $1$, giving $\ln\frac32$.

**4.2-P1.** $16-4(x+1)^2$. Let $u=\frac{x+1}{2}$, so $\mathrm dx=2\mathrm du$ and root $=4\sqrt{1-u^2}$. Integral $=\frac12[\sin^{-1}u]_0^{1/2}=\frac\pi{12}$.

**4.2-P2.** Use $x=2\tan u$ or the 9709 standard result. $\frac12\tan^{-1}\frac{\sqrt3}{2}$.

**4.2-P3.** New endpoint $u=\sinh^{-1}(\frac43)=\ln3$. Integrate $9\cosh^2u$: $[\frac94\sinh2u+\frac92u]_0^{\ln3}$. At this endpoint $\sinh2u=2\cdot\frac43\cdot\frac53=\frac{40}{9}$, giving the stated result.

**4.2-P4.** The derivative of $25+x^2$ is $2x$. Direct substitution gives $\sqrt{25+x^2}+C$.

**4.2-P5.** Use symmetry and $x=3\sin u$. $A=18\int_0^{\pi/6}\cos^2u\,\mathrm du=\frac{3\pi}{2}+\frac{9\sqrt3}{4}$.

**4.2-P6.** The derivative of $\cosh^{-1}(3x)$ is $\frac{3}{\sqrt{9x^2-1}}$. The antiderivative is $\frac13\cosh^{-1}(3x)+C$.

### Lesson 4.3: Integration of inverse functions and mixed techniques

**Stop and Think.** Differentiating $\sinh^{-1}x$ gives $\frac1{\sqrt{1+x^2}}$, not $\cosh^{-1}x$. Use parts with $u=\cosh^{-1}x$, $\mathrm dv=\mathrm dx$.

**4.3-Y1.** Parts gives $x\tanh^{-1}(3x)-\int\frac{3x}{1-9x^2}\,\mathrm dx=x\tanh^{-1}(3x)+\frac16\ln(1-9x^2)+C$.

**4.3-Y2.** $2[(x+2)^2+1]$ in the denominator; the result is $\frac12\tan^{-1}(x+2)+C$.

**4.3-P1.** $u=\sin^{-1}(2x)$, $v=x$. Then $I=x\sin^{-1}(2x)-\int\frac{2x}{\sqrt{1-4x^2}}\mathrm dx=x\sin^{-1}(2x)+\frac12\sqrt{1-4x^2}+C$.

**4.3-P2.** Parts gives $[x\sinh^{-1}x-\sqrt{1+x^2}]_0^1$. Substitute both limits and the logarithmic form of $\sinh^{-1}1$.

**4.3-P3.** Put $2x+1=3\tanh u$, giving $\mathrm dx=\frac32\operatorname{sech}^2u\,\mathrm du$. The integral is $\frac16u+C=\frac16\tanh^{-1}\frac{2x+1}{3}+C$.

**4.3-P4.** $\int_0^1\frac{\mathrm dt}{t^2+t+1}=\frac{2}{\sqrt3}[\tan^{-1}\frac{2t+1}{\sqrt3}]_0^1=\frac\pi{3\sqrt3}$.

**4.3-P5.** Let $I=\int e^x\sin2x\,\mathrm dx$ and $J=\int e^x\cos2x\,\mathrm dx$. Integrate $e^x$ in each: $I=e^x\sin2x-2J$, $J=e^x\cos2x+2I$. Thus $5I=e^x(\sin2x-2\cos2x)$, giving the result divided by 5, plus $C$.

**4.3-P6.** $F'=\tan^{-1}x+\frac{x}{1+x^2}-\frac{x}{1+x^2}$. Therefore $F(1)-F(0)=\frac\pi4-\frac12\ln2$.

### Lesson 4.4: Introduction to reduction formulae

**Stop and Think.** No. $I_0=\int_0^1e^x\mathrm dx=e-1$. The recurrence was derived using $0^n=0$ for $n\ge1$, which does not apply to the constant integrand factor at $n=0$.

**4.4-Y1.** $I_n=[\frac13x^ne^{3x}]_0^1-\frac n3I_{n-1}=\frac{e^3}3-\frac n3I_{n-1}$. $I_0=\frac{e^3-1}3$ gives $I_1=\frac{2e^3+1}{9}$.

**4.4-Y2.** Rewrite $x^n=x^{n-1}(x+2)-2x^{n-1}$. $J_0=\ln\frac32$, $J_1=1-2\ln\frac32$, $J_2=4\ln\frac32-\frac32$.

**4.4-P1.** Parts gives $I_n=2^ne^2-e-nI_{n-1}$, $n\ge1$. $I_0=e^2-e$, hence $I_1=e^2$.

**4.4-P2.** With $v=-e^{-x}$, the boundary is $-e^{-1}$; the remaining term is $nJ_{n-1}$. $J_0=1-e^{-1}$, $J_1=1-2e^{-1}$ and $J_2=2-5e^{-1}$.

**4.4-P3.** $L_n=[x(\ln x)^n]_1^e-nL_{n-1}=e-nL_{n-1}$. With $L_0=e-1$, $L_1=1$, $L_2=e-2$, $L_3=6-2e$.

**4.4-P4.** $M_n=\frac1n-3M_{n-1}$. Then $M_1=1-3\ln\frac43$, $M_2=9\ln\frac43-\frac52$.

**4.4-P5.** The lower boundary vanishes only for positive $n$; $I_{-1}$ is not needed. The formula is for $n\ge1$. Direct evaluation gives $I_0=e^2-1$.

**4.4-P6.** Integrate $x^n-x^{n+1}$ to get $K_n=\frac1{(n+1)(n+2)}$. Since $K_{n-1}=\frac1{n(n+1)}$, $K_n=\frac{n}{n+2}K_{n-1}$.

### Lesson 4.5: Trigonometric and hyperbolic reduction formulae

**Stop and Think.** $I_8\to I_6\to I_4\to I_2\to I_0$, where $I_0=\frac\pi2$. $I_7\to I_5\to I_3\to I_1$, where $I_1=1$.

**4.5-Y1.** With $u=\cos^{n-1}x$, $v=\sin x$, the boundary is zero for $n\ge2$ and $nC_n=(n-1)C_{n-2}$. $C_0=\frac\pi2$, $C_2=\frac\pi4$, $C_4=\frac{3\pi}{16}$.

**4.5-Y2.** Parts with $v=\sinh x$ and $\sinh^2x=\cosh^2x-1$ gives $nU_n=\frac43(\frac53)^{n-1}+(n-1)U_{n-2}$ for $n\ge2$. Since $U_0=\ln3$, $U_2=\frac{10}{9}+\frac12\ln3$.

**4.5-P1.** The boundary term $[-\sin^{n-1}x\cos x]_0^{\pi/4}=-2^{-n/2}$. Parts and $\cos^2x=1-\sin^2x$ give the recurrence. $I_0=\frac\pi4$, so $I_2=\frac\pi8-\frac14$.

**4.5-P2.** Use $\tan^2x=\sec^2x-1$. $T_n=\frac{(\frac1{\sqrt3})^{n-1}}{n-1}-T_{n-2}$, $n\ge2$. Thus $T_2=\frac1{\sqrt3}-\frac\pi6$.

**4.5-P3.** $I_n=[\sec^{n-2}x\tan x]_0^{\pi/4}-(n-2)\int\sec^{n-2}x\tan^2x\,\mathrm dx$ over the same limits. Replace $\tan^2x=\sec^2x-1$ to get $(n-1)I_n=2^{(n-2)/2}+(n-2)I_{n-2}$ for $n\ge2$. $I_2=1$, so $I_4=\frac43$.

**4.5-P4.** $\tanh^2x=1-\operatorname{sech}^2x$. The difference integral is $[\frac{\tanh^{n-1}x}{n-1}]_0^{\ln2}$, and $\tanh(\ln2)=\frac35$.

**4.5-P5.** $I_0=\frac\pi2$, $I_2=\frac\pi4$, $I_4=\frac{3\pi}{16}$, $I_6=\frac56I_4=\frac{5\pi}{32}$.

**4.5-P6.** Parts produces $-(n-1)\int\cosh^{n-2}x\sinh^2x\,\mathrm dx=-(n-1)(C_n-C_{n-2})$. Hence the correct sign is plus: $nC_n=\cosh^{n-1}b\sinh b+(n-1)C_{n-2}$.

### Lesson 4.6: Further reduction formulae

**Stop and Think.** No. The relation has only been established for $n\ge1$. A negative index requires a separate validity check. Moreover, at $n=-1$ the coefficient of $I_n$ is zero, so the equation cannot be rearranged for that term.

**4.6-Y1.** Derivative $=(2+x)^n+nx(2+x)^{n-1}=(n+1)(2+x)^n-2n(2+x)^{n-1}$. Integrate: $(n+1)K_n=3^n+2nK_{n-1}$.

**4.6-Y2.** $v=-\frac13(1-x)^3$. Boundary vanishes, giving $B_n=\frac n3\int_0^1x^{n-1}(1-x)^2(1-x)\,\mathrm dx=\frac n3(B_{n-1}-B_n)$. Thus $(n+3)B_n=nB_{n-1}$.

**4.6-P1.** Derivative $=(2n+1)(2+x^2)^n-4n(2+x^2)^{n-1}$, so $(2n+1)I_n=3^n+4nI_{n-1}$. $I_0=1$, $I_1=\frac73$, $I_2=\frac{83}{15}$.

**4.6-P2.** First $I_n=[-\frac1\pi x^n\cos\pi x]_0^1+\frac n\pi\int_0^1x^{n-1}\cos\pi x\,\mathrm dx=\frac1\pi+\frac n\pi J$. Parts in $J$ gives a zero boundary and $J=-\frac{n-1}\pi I_{n-2}$. Hence $I_n=\frac1\pi-\frac{n(n-1)}{\pi^2}I_{n-2}$.

**4.6-P3.** Use $u=x^n$, $v=-\frac14(1-x)^4$; boundary zero. $C_n=\frac n4(C_{n-1}-C_n)$. $C_0=\frac14$, $C_1=\frac1{20}$, $C_2=\frac1{60}$.

**4.6-P4.** Differentiate $x(4+x^2)^n$ and replace $x^2=(4+x^2)-4$. Integrate to get the relation (positive base). Set $n=-1$: $-J_{-1}=\frac15-8J_{-2}$, so $J_{-2}=\frac1{40}+\frac1{16}\tan^{-1}\frac12$.

**4.6-P5.** $K_n=\frac1{n+1}+\frac2{n+2}+\frac1{n+3}$. $K_0=\frac73$, $K_1=\frac{17}{12}$. Proposed value $\frac14 K_0=\frac7{12}$ is false because a nonzero boundary term has been omitted if using parts.

**4.6-P6.** Using $v=-e^{1-x}$, $L_n=-1+nL_{n-1}$ for $n\ge1$. $L_0=e-1$, $L_1=e-2$, $L_2=2e-5$, $L_3=6e-16$.

### Lesson 4.7: Cartesian arc length

**Stop and Think.** No. The chord has length $\sqrt{3^2+4^2}=5$. Every arc joining those endpoints has length at least 5.

**4.7-Y1.** $y'=2\sqrt x$, $s=\int_0^2\sqrt{1+4x}\,\mathrm dx=[\frac16(1+4x)^{3/2}]_0^2=\frac{13}{3}$.

**4.7-Y2.** $y'=\tanh x$, so $s=\int_0^1\sqrt{1+\tanh^2x}\,\mathrm dx$. The expression is positive; the identity $1-\tanh^2x=\operatorname{sech}^2x$ does not simplify the plus sign.

**4.7-P1.** $y'=\sqrt{x+1}$; length $=[\frac23(x+2)^{3/2}]_0^2=\frac23(8-2\sqrt2)$.

**4.7-P2.** $y'=-\tan x$; $\sqrt{1+\tan^2x}=\sec x$ since cosine is positive. MF19 gives $[\ln(\sec x+\tan x)]_0^{\pi/3}=\ln(2+\sqrt3)$.

**4.7-P3.** Length $=\int_0^a\cosh x\,\mathrm dx=\sinh a$. Thus $a=\sinh^{-1}\frac32=\ln\frac{3+\sqrt{13}}2$.

**4.7-P4.** $y'=-2$; $s=\int_{-1}^2\sqrt5\mathrm dx=3\sqrt5$. The endpoints $(-1,5)$ and $(2,-1)$ are $\sqrt{9+36}=3\sqrt5$ apart.

**4.7-P5.** $y'=\sinh x$, so $s=\int_0^{\ln2}\cosh x\mathrm dx=\frac34$.

**4.7-P6.** $y'=\frac x2$; $s=\int_0^2\sqrt{1+\frac{x^2}4}\mathrm dx=2\int_0^{\sinh^{-1}1}\cosh^2u\mathrm du=\sqrt2+\ln(1+\sqrt2)$.

### Lesson 4.8: Parametric and polar arc length

**Stop and Think.** It gives $4\pi$, the length travelled during two complete circuits. The circumference is $2\pi$, obtained by tracing once over any full interval of length $2\pi$.

**4.8-Y1.** The speed is $\sqrt{9\sin^2t+9\cos^2t}=3$. Length $=3(\frac\pi2-\frac\pi6)=\pi$.

**4.8-Y2.** $r'=3\cos\theta$; the arc factor is 3, hence $s=3\cdot\frac\pi3=\pi$.

**4.8-P1.** $s=\int_0^{\sqrt3}\sqrt{1+t^2}\mathrm dt$. With $t=\sinh u$, $s=[\frac14\sinh2u+\frac u2]_0^{\ln(2+\sqrt3)}=\sqrt3+\frac12\ln(2+\sqrt3)$.

**4.8-P2.** $x'=-4\sin t\cos t$, $y'=4\sin t\cos t$; speed $=4\sqrt2\sin t\cos t$. Length $=2\sqrt2$. Also $x+y=2$, tracing the straight segment from $(2,0)$ to $(0,2)$.

**4.8-P3.** $r^2+(r')^2=32(1-\cos\theta)=64\sin^2\frac\theta2$. Thus $s=\int_0^\pi8\sin\frac\theta2\,\mathrm d\theta=16$.

**4.8-P4.** $s=\sqrt2(e^b-1)$, so $e^b=4$ and $b=\ln4$.

**4.8-P5.** $x'=-\sin t$, $y'=2\cos2t$. Required integral $\int_0^{\pi/2}\sqrt{\sin^2t+4\cos^22t}\,\mathrm dt$.

**4.8-P6.** $s=2\int_0^1\sqrt{1+\theta^2}\,\mathrm d\theta=\sqrt2+\ln(1+\sqrt2)$. Show substitution and double-angle integration as in 4.7.3.

### Lesson 4.9: Surfaces of revolution

**Stop and Think.** $|x|=2+t$, since the perpendicular distance to the $y$-axis is the absolute horizontal coordinate.

**4.9-Y1.** $y'=0$, so $S=2\pi\int_0^2 3\,\mathrm dx=12\pi$. This is the lateral area of a cylinder of radius 3 and length 2.

**4.9-Y2.** Speed 2; radius $2\sin t$. $S=8\pi\int_0^{\pi/2}\sin t\,\mathrm dt=8\pi$, the curved area of a hemisphere of radius 2.

**4.9-P1.** $y'=\frac1{2\sqrt{x+2}}$. Then $y\sqrt{1+(y')^2}=\frac12\sqrt{4x+9}$. $S=\pi\int_0^2\sqrt{4x+9}\mathrm dx=\frac\pi6[ (4x+9)^{3/2}]_0^2$, giving the result.

**4.9-P2.** $y'=x$. $S=2\pi\int_1^2x\sqrt{1+x^2}\mathrm dx=\frac{2\pi}{3}(5\sqrt5-2\sqrt2)$.

**4.9-P3.** Speed 3, radius $3\sin t$. $S=18\pi\int_0^{\pi/2}\sin t\,\mathrm dt=18\pi$, the curved area of a hemisphere of radius 3.

**4.9-P4.** Radius $|y|=2x$ and speed $\sqrt5$. $S=2\pi\sqrt5\int_0^3 2x\,\mathrm dx=18\pi\sqrt5$. Using $y$ instead of distance produces a negative value.

**4.9-P5.** Speed $\sqrt{4t^2+1}$, radius $t$. $S=2\pi\int_1^2t\sqrt{1+4t^2}\mathrm dt=\frac\pi6(17\sqrt{17}-5\sqrt5)$.

**4.9-P6.** Speed $\cosh x$, hence $S=2\pi\int_0^{\ln2}\cosh^2x\mathrm dx=\pi[\frac12\sinh2x+x]_0^{\ln2}=\pi(\frac{15}{16}+\ln2)$.

### Lesson 4.10: Rectangle estimates and bounds for sums

**Stop and Think.** Height $e^{-2}$ gives the upper rectangle because it is the maximum on that interval. Height $e^{-3}$ gives the lower rectangle.

**4.10-Y1.** $f(x)=\frac1{x+2}$ is strictly decreasing. The terms $r=2,\ldots,n$ are right-endpoint rectangles below the curve on $[1,n]$. Add $f(1)=\frac13$: sum $<\frac13+\int_1^n f(x)\mathrm dx=\frac13+\ln\frac{n+2}3$.

**4.10-Y2.** $f$ is increasing, $h=\frac2n$. Upper minus lower $=h(f(2)-f(0))=\frac{2(e^2-1)}n$.

**4.10-P1.** Apply decreasing-function bounds to $f(x)=(x+1)^{-2}$. Lower $\int_1^{n+1}f=\frac12-\frac1{n+2}$. Upper $f(1)+\int_1^n f=\frac34-\frac1{n+1}$. The sum lies strictly between them.

**4.10-P2.** For decreasing $f$, right rectangles over $[1,n]$ correspond to $r=2$ through $n$, not $r=1$ through $n$. For $n>1$, $\sum_{r=1}^n\frac1r<1+\ln n$; also $\sum_{r=1}^n\frac1r>\int_1^n\frac1x\mathrm dx$.

**4.10-P3.** Width $\frac14$; increasing function. $L=\frac14[1+\frac{17}{16}+\frac54+\frac{25}{16}]=\frac{39}{32}$; $U=L+\frac14(2-1)=\frac{47}{32}$.

**4.10-P4.** $U-L=\frac4n(1-\frac15)=\frac{16}{5n}$. Require $n\ge320$, so 320.

**4.10-P5.** The function increases. On each $[r-1,r]$, rectangle of height $\sqrt r$ is above the curve. Hence sum $>\int_0^n\sqrt x\mathrm dx=\frac23n^{3/2}$.

**4.10-P6.** Use left endpoints on $[3,n+1]$ for decreasing $x^{-2}$. The sum is strictly greater than $\int_3^{n+1}x^{-2}\mathrm dx=\frac13-\frac1{n+1}$.

### Lesson 4.11: Limits of sums and convergence

**Stop and Think.** No. This is only a diverging upper bound. A positive convergent series can also satisfy $S_n<n$, e.g. the partial sums of $\sum_{r=1}^{\infty}2^{-r}$. For divergence, establish a lower bound tending to infinity.

**4.11-Y1.** Rewrite $\frac1n(1+\frac rn)^{-1}$. The limiting integral is $\int_0^1\frac{\mathrm dx}{1+x}=\ln2$.

**4.11-Y2.** Decreasing $x^{-2}$: tail $<\int_N^\infty x^{-2}\mathrm dx=\frac1N$. This also proves the tail converges.

**4.11-P1.** Rewrite as $\frac1n\sum (\frac rn)^2$. Integral $\int_0^1x^2\mathrm dx=\frac13$. Exact sum gives $\frac{n(n+1)(2n+1)}{6n^3}\to\frac13$.

**4.11-P2.** Write $\frac3n\frac1{4+(\frac{3r}n)^2}$. It tends to $\int_0^3\frac{\mathrm dx}{4+x^2}=\frac12\tan^{-1}\frac32$.

**4.11-P3.** $\cosh x$ is increasing on $[0,1]$. Right rectangles are above the integral $\int_0^1\cosh x\mathrm dx=\sinh1$ and left rectangles below. Their difference is $\frac{\cosh1-1}{n}\to0$. Thus the right sum tends to $\sinh1$.

**4.11-P4.** $f(x)=(x+2)^{-1/2}$ decreases. Partial sum $>\int_1^{n+1} f(x)\mathrm dx=2(\sqrt{n+3}-\sqrt3)\to\infty$.

**4.11-P5.** $\frac1{x(x+1)}$ is positive and decreasing for $x\ge1$. The right rectangles give sum $\le\int_1^\infty \frac{\mathrm dx}{x(x+1)}=[\ln x-\ln(x+1)]_1^\infty=\ln2$. In fact it is strictly less; this proves convergence (the exact telescoping sum is $\frac12$, but not required).

**4.11-P6.** $e^{-x}$ decreases. Lower $\int_{N+1}^{\infty}e^{-x}\mathrm dx=e^{-(N+1)}$; upper $\int_N^{\infty}e^{-x}\mathrm dx=e^{-N}$. The tail is strictly between them.

### Lesson 4.12: Mixed examination problems

**Stop and Think.** No. Identify the common integral, substitute the relationship from part (a), and simplify. The instruction specifically requires a relation, not numerical evaluation.

**4.12-Y1.** The derivative is $(n+1)(1+x)^n-n(1+x)^{n-1}$. Integrating gives the stated recurrence. $I_0=1$, $I_1=\frac32$, $I_2=\frac73$.

**4.12-Y2.** Length factor $\sqrt{2(1+\cos\theta)}=2\cos\frac\theta2$, hence $s=2\sqrt2$. Area $=\frac12\int_0^{\pi/2}(1+2\cos\theta+\cos^2\theta)\mathrm d\theta=\frac{3\pi}8+1$.

**4.12-P1.** **(a)** $16-(3x-2)^2$, so $a=4$, $b=2$. **(b)** Put $u=3x-2$, $\mathrm dx=\frac13\mathrm du$; endpoints $-2$ and 1. Integral $=\frac13[\sin^{-1}(\frac u4)]_{-2}^1=\frac13(\sin^{-1}\frac14+\frac\pi6)$.

**4.12-P2.** **(a)** $F'=\frac2{\sqrt{1+4x^2}}$. **(b)** $\int F=xF-\int\frac{2x}{\sqrt{1+4x^2}}\mathrm dx=xF-\frac12\sqrt{1+4x^2}+C$. **(c)** Evaluate at $\frac12$ and 0 and use $\sinh^{-1}1=\ln(1+\sqrt2)$.

**4.12-P3.** **(a)** Parts with $v=-\frac12e^{-2x}$ gives boundary $-\frac12e^{-2}$ and remaining $\frac n2 I_{n-1}$. **(b)** $I_0=\frac{1-e^{-2}}2$, $I_1=\frac{1-3e^{-2}}4$, $I_2=\frac{1-5e^{-2}}4$, $I_3=\frac{3-19e^{-2}}8$.

**4.12-P4.** **(a)** Derivative $=(2n+1)(1+3x^2)^n-2n(1+3x^2)^{n-1}$, so $(2n+1)K_n=4^n+2nK_{n-1}$. **(b)** $K_{-1}=\frac1{\sqrt3}[\tan^{-1}(\sqrt3 x)]_0^1=\frac\pi{3\sqrt3}$. **(c)** Put $n=-1$, giving $-K_{-1}=\frac14-2K_{-2}$. Hence $K_{-2}=\frac18+\frac\pi{6\sqrt3}$.

**4.12-P5.** **(a)** Parts with $u=\cosh^{n-1}x$, $v=\sinh x$ and $\sinh^2x=\cosh^2x-1$ gives $nJ_n=\frac34(\frac54)^{n-1}+(n-1)J_{n-2}$ for $n\ge2$. **(b)** $J_1=\frac34$, $3J_3=\frac{75}{64}+\frac32=\frac{171}{64}$, giving $J_3=\frac{57}{64}$.

**4.12-P6.** **(a)** $y'=\sqrt{x+2}$, so length $=\frac23(5\sqrt5-3\sqrt3)$. **(b)** Radius $x$, arc element $\sqrt{x+3}\mathrm dx$. **(c)** Let $u=x+3$. $S=2\pi\int_3^5(u-3)u^{1/2}\mathrm du=2\pi[\frac25u^{5/2}-2u^{3/2}]_3^5=\frac{24\pi\sqrt3}{5}$.

**4.12-P7.** **(a)** Differentiate $x,y$ and add their squared derivatives; factor $36\sin^2t\cos^2t$, whose square root is positive on the interior. **(b)** $S=2\pi\int_0^{\pi/2}2\cos^3t\cdot6\sin t\cos t\mathrm dt=\frac{24\pi}{5}$. **(c)** The generating arc is symmetric about $y=x$, interchanging the two axes.

**4.12-P8.** **(a)** $r'=-2\cos\theta$; expand and use $\sin^2\theta+\cos^2\theta=1$. **(b)** On the given interval $\cos\frac\theta2-\sin\frac\theta2\ge0$. Length $=2\sqrt2\int_{-\pi/2}^{\pi/2}(\cos\frac\theta2-\sin\frac\theta2)\mathrm d\theta=2\sqrt2[2\sin\frac\theta2+2\cos\frac\theta2]_{-\pi/2}^{\pi/2}=8$.

**4.12-P9.** **(a)** $s=\int_0^1\sqrt{1+4x^2}\mathrm dx$, $S=2\pi\int_0^1(2+x^2)\sqrt{1+4x^2}\mathrm dx$. **(b)** Derivative is $(1+16x^2)\sqrt{1+4x^2}$. Let $J=\int_0^1x^2\sqrt{1+4x^2}\mathrm dx$. Integrate derivative: $5\sqrt5=s+16J$. Substitute into $S=2\pi(2s+J)$, giving the required expression.

**4.12-P10.** **(a)** The curve is decreasing. Right rectangles on $[1,n]$ have sum $A_n-\frac19$ and lie below the curve, so $A_n<\frac19+\int_1^n(x+2)^{-2}\mathrm dx=\frac49-\frac1{n+2}$. **(b)** Left rectangles on $[1,n+1]$ have sum $A_n$ and lie above the integral. Thus $A_n>\frac13-\frac1{n+3}$.

**4.12-P11.** **(a)** Terms $=\frac2n(1+\frac{2r}n)^{-2}$: right-endpoint rectangles under $f(x)=\frac1{(1+x)^2}$ on $[0,2]$. **(b)** Difference $=\frac2n(1-\frac19)=\frac{16}{9n}$. **(c)** It tends to zero, so $\lim B_n=\int_0^2(1+x)^{-2}\mathrm dx=\frac23$.

**4.12-P12.** **(a)** $\cos x=\frac{1-t^2}{1+t^2}$, $\mathrm dx=\frac{2\mathrm dt}{1+t^2}$; denominator becomes $\frac{8+2t^2}{1+t^2}$ and new limits 0,1. **(b)** $I=\frac12\tan^{-1}\frac12$. **(c)** $F(x)=\frac12\tan^{-1}(\frac12\tan\frac x2)$; with $t=\tan\frac x2$, $F'=\frac{1+t^2}{2(4+t^2)}=\frac1{5+3\cos x}$.

