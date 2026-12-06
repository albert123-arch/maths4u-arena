# Hyperbolic Functions

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 2 / Chapter 01 / Review edition 2

Learn to recognise the structure of a hyperbolic expression, build a sketch from its mathematical features, prove identities and solve equations exactly.


| Lesson | Topic |
|---|---|
| 1.1 | Exponential definitions and exact values |
| 1.2 | Graphs, symmetry and transformations |
| 1.3 | Fundamental identities and Osborne’s rule |
| 1.4 | Addition, double-angle and related identities |
| 1.5 | Solving hyperbolic equations |
| 1.6 | Inverse functions and principal branches |
| 1.7 | Deriving logarithmic forms |
| 1.8 | Inverse identities and mixed examination problems |


### How to use this chapter

Work through each explanation and example, then attempt the Stop and Think and Your Turn without revealing the solution. Draw sketches on paper and check their features against the model answers. Independent Practice and the mixed examination questions have solutions at the end. Suggested marks are for practice; they are not official Cambridge allocations.

### Scope and sources

Original explanations and questions aligned to Cambridge 9231 Further Pure Mathematics 2 (Paper 2), [2026–2027 syllabus, section 2.1, page 20](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf#page=20), and MF19, page 35 of that syllabus. The teaching sequence and breadth have been checked against the supplied Cambridge FP2 coursebook, Chapter 19, pp. 432–446, including Sections 19.1–19.4, worked examples and review exercises. This is independent teaching material, not a reproduction of the textbook or past papers. The inverse reciprocal examples and half-angle results are derived applications of core skills, not a separate memorisation requirement. Calculus is deferred to the later FP2 chapters.


---

## Lesson 1.1: Exponential definitions and exact values

**Learning goals.** Define all six hyperbolic functions; connect their exponential and reciprocal forms; evaluate expressions exactly and recognise useful algebraic combinations.

### Before you begin

Recall the index laws $e^{a+b}=e^ae^b$, $e^{-x}=\frac1{e^x}$ and $\ln(e^x)=x$. In particular, $e^x>0$ for every real $x$. We will use this restriction whenever an equation becomes quadratic in $e^x$.

### Where the functions come from

The hyperbolic functions are related to the unit hyperbola $X^2-Y^2=1$, rather than to the unit circle. The parameter $x$ is a real number, not an ordinary angle on the unit circle. These functions are not periodic.

The two basic definitions are

$$\boxed{\sinh x=\frac{e^x-e^{-x}}2,\qquad \cosh x=\frac{e^x+e^{-x}}2.}$$

Hyperbolic sine is half the difference of two positive exponentials; hyperbolic cosine is half their sum. At $x=0$ the exponentials are both 1, so $\sinh0=0$ and $\cosh0=1$.

![The blue curves come from the sum or difference of the dashed exponential curves.](diagrams/definitions.svg){width=100%}

Adding or subtracting the definitions gives two useful shortcuts:

$$\cosh x+\sinh x=e^x,\qquad \cosh x-\sinh x=e^{-x}.$$

### The other four functions

Divide or take reciprocals of the first two definitions. Multiplying the numerator and denominator by $e^x$ is often useful for removing negative powers.

| Function | Hyperbolic form | Exponential form |
|---|---|---|
| $\tanh x$ | $\dfrac{\sinh x}{\cosh x}$ | $\dfrac{e^{2x}-1}{e^{2x}+1}$ |
| $\operatorname{sech}x$ | $\dfrac1{\cosh x}$ | $\dfrac{2}{e^x+e^{-x}}$ |
| $\operatorname{cosech}x$ | $\dfrac1{\sinh x}$ | $\dfrac{2}{e^x-e^{-x}}$ |
| $\coth x$ | $\dfrac{\cosh x}{\sinh x}$ | $\dfrac{e^{2x}+1}{e^{2x}-1}$ |

The last two functions are undefined when $x=0$. The other four are defined for every real $x$. The function $\cosh x$ is positive, while $\sinh x$ has the same sign as $x$.

::: {.keybox title="Key idea"}

The exponential definitions are not in MF19. Learn them and derive the other four functions from them. Do not confuse $\operatorname{sech}x$ with $\cosh^{-1}x$; the former is a reciprocal, not an inverse function.

:::


### Worked Example 1.1.1: Exact values from a logarithm

Given that $a=\ln4$, find $\sinh a$, $\cosh a$ and $\tanh a$ in exact form.

**Solution.**

Since $e^a=4$ and $e^{-a}=\frac14$,

$$\sinh a=\frac{4-\frac14}{2}=\frac{15}{8},\qquad \cosh a=\frac{4+\frac14}{2}=\frac{17}{8}.$$

Dividing these values gives $\boxed{\tanh a=\frac{15}{17}}$. The common denominator cancels. The positive signs agree with $a>0$.


### Worked Example 1.1.2: Recover a missing value without solving for the argument

It is given that $\cosh b-\sinh b=3$. Determine $b$, and hence find $\operatorname{sech}b$ and $\coth b$.

**Solution.**

The given expression is $e^{-b}$. Hence $e^{-b}=3$ and $b=-\ln3$.

Using $e^b=\frac13$,

$$\cosh b=\frac{\frac13+3}{2}=\frac53,\qquad \sinh b=\frac{\frac13-3}{2}=-\frac43.$$

Taking the reciprocal and quotient respectively gives

$$\boxed{\operatorname{sech}b=\frac35,\qquad\coth b=-\frac54.}$$


### Worked Example 1.1.3: Derive a useful exponential form

Starting from the definitions, show that $\displaystyle\frac{1+\tanh x}{1-\tanh x}=e^{2x}$. Hence determine the exact value of $x$ when $\tanh x=\frac7{9}$.

**Solution.**

For every real $x$, $\tanh x$ lies strictly between $-1$ and $1$: its exponential form is a difference divided by a positive sum. In particular the denominator below is non-zero.

$$\begin{aligned}
\frac{1+\tanh x}{1-\tanh x}
&=\frac{\cosh x+\sinh x}{\cosh x-\sinh x}\\
&=\frac{e^x}{e^{-x}}=e^{2x}.
\end{aligned}$$

At $\tanh x=\frac79$ this gives $e^{2x}=\frac{1+\frac79}{1-\frac79}=8$. Taking natural logarithms yields

$$\boxed{x=\frac12\ln8=\frac32\ln2.}$$


::: {.keybox title="Stop and Think"}

Which are negative when $x<0$: $\sinh x,\cosh x,\tanh x,\operatorname{sech}x,\operatorname{cosech}x,\coth x$? Explain why the reciprocal of $\cosh x$ is never undefined.

:::


### Your Turn


**1.1-Y1.** Given $p=\ln5$, write down the exact values of $\sinh p,\cosh p$ and $\operatorname{cosech}p$.


**1.1-Y2.** Given that $\cosh q+\sinh q=\frac12$, determine $q$ and hence $\tanh q$.


### Independent Practice


**1.1-P1.** Calculate all six hyperbolic function values at $x=\ln\frac32$. Give exact answers.


**1.1-P2.** Express $5\cosh x-5\sinh x$ as a single exponential. Hence solve $5\cosh x-5\sinh x=2$.


**1.1-P3.** Use the exponential definition of $\cosh x$ to show that $\cosh(-x)=\cosh x$. Prove that $\sinh$ is odd in the same way.


**1.1-P4.** Explain why the domain of $\coth x$ excludes 0 but contains every other real number.


**1.1-P5.** The value of $\sinh a$ is $\frac{4}{3}$ and $\cosh a+\sinh a=3$. Find $\cosh a$ and $a$ without using a calculator.


**1.1-P6.** Show that $\operatorname{sech}x=\frac{2e^x}{e^{2x}+1}$. Hence, using a suitable perfect square, prove $\operatorname{sech}x\leq1$ and state when equality holds.


---

## Lesson 1.2: Graphs, symmetry and transformations

**Learning goals.** Sketch all six functions; justify domain, range, asymptotes and symmetry; draw transformed curves and use them to predict the number of solutions.

### Read the definitions as graphs

For large positive $x$, $e^x$ grows and $e^{-x}$ tends to zero. Both $\sinh x$ and $\cosh x$ grow like $\frac12e^x$. For large negative $x$, $\sinh x$ becomes large and negative, while $\cosh x$ becomes large and positive.

For $\tanh x$, divide by the dominant exponential:

$$\tanh x=\frac{e^{2x}-1}{e^{2x}+1}=1-\frac{2}{e^{2x}+1}.$$

The second term tends to zero as $x\to+\infty$, so the graph approaches $y=1$ from below. Since tanh is odd, it approaches $y=-1$ from above as $x\to-\infty$.

![The three basic curves. Orange dashed lines indicate asymptotes.](diagrams/basic_graphs.svg){width=100%}

For reciprocal graphs, a zero of the original function gives a vertical asymptote, and very large absolute values of the original function give small reciprocal values. Since $\cosh x$ never vanishes, sech has no vertical asymptote. Cosech and coth are undefined at zero.

![All three reciprocal curves. Draw disconnected branches separately.](diagrams/reciprocal_graphs.svg){width=100%}

| Function | Domain | Range | Symmetry |
|---|---|---|---|
| $\sinh x$ | $\mathbb R$ | $\mathbb R$ | Odd |
| $\cosh x$ | $\mathbb R$ | $y\geq1$ | Even |
| $\tanh x$ | $\mathbb R$ | $-1<y<1$ | Odd |
| $\operatorname{sech}x$ | $\mathbb R$ | $0<y\leq1$ | Even |
| $\operatorname{cosech}x$ | $x\ne0$ | $y\ne0$ | Odd |
| $\coth x$ | $x\ne0$ | $y<-1$ or $y>1$ | Odd |

Odd functions are symmetric under a half-turn about the origin; even functions are symmetric about the $y$-axis. For all six curves the domain is understood to consist of real numbers.

### A reliable sketching sequence

1. Identify the parent function and its domain and range.
2. Locate intercepts and extrema; use a few suitable values if necessary.
3. Find the asymptotes and the sides from which the curve approaches them.
4. Apply horizontal and vertical transformations, including any modulus.
5. Label significant features and draw every permitted branch.

For $|f(x)|$, keep the part at or above the $x$-axis and reflect the negative part in that axis. For $f(|x|)$, keep the original right-hand part and reflect it in the $y$-axis.

::: {.warnbox title="Common mistake"}

An asymptote is not necessarily an attained value. For instance $\tanh x<1$ for every finite real $x$, so $\tanh x=1$ has no real solution. When transforming a graph, transform its asymptotes as well.

:::


### Worked Example 1.2.1: Build a modulus graph step by step

Sketch $y=|2\cosh(x+1)-4|$. Label the intercepts on the $x$-axis and the central turning point. State its range.

**Solution.**

Start with $y=\cosh x$. Shift left by 1, stretch vertically by factor 2 and then shift down by 4. The resulting curve $g(x)=2\cosh(x+1)-4$ has minimum $-2$ at $x=-1$ and is symmetric about $x=-1$.

Its zeros satisfy $\cosh(x+1)=2$. Set $t=e^{x+1}>0$. Then $t+\frac1t=4$, or $t^2-4t+1=0$. Thus $t=2\pm\sqrt3$. These roots are positive reciprocals of one another, so

$$x=-1\pm\ln(2+\sqrt3).$$

Finally, reflect the negative portion of $g$ in the $x$-axis. The centre becomes a local maximum at $(-1,2)$, while the two zeros become sharp minima. The range is $\boxed{y\geq0}$.

![Apply each transformation in order. The last graph retains the two zeros and reflects the negative section.](diagrams/modulus_steps.svg){width=100%}


### Worked Example 1.2.2: Transform a reciprocal curve

The curve $C$ is given by $y=2-\operatorname{cosech}(x+1)$. Sketch $C$ and state its domain, range and asymptotes.

**Solution.**

The excluded value is $x=-1$. On either end, cosech tends to zero, so the horizontal asymptote is $y=2$. The vertical asymptote is $x=-1$. To the left of $-1$, $\sinh(x+1)<0$, hence $y>2$; on the right, $y<2$. As $x\to-1^-$, $y\to+\infty$, and as $x\to-1^+$, $y\to-\infty$.

At an $x$-intercept, $\sinh(x+1)=\frac12$. Solving using exponentials gives $x=\ln\left(\frac{1+\sqrt5}{2}\right)-1$. The $y$-intercept is $2-\operatorname{cosech}1$. The range is all real $y$ except 2.

![The transformed branches lie on opposite sides of the horizontal asymptote.](diagrams/shift_cosech.svg){width=85%}


### Worked Example 1.2.3: Count solutions using the range

Consider $1-2\tanh(2x)=k$, where $k$ is a constant. Sketch the curve on the left and determine the set of values of $k$ for which the equation has exactly one real solution.

**Solution.**

The parent tanh curve is increasing from $-1$ to $1$. Stretching the input compresses it horizontally. Multiplication by $-2$ reflects it and stretches it vertically, and adding 1 shifts it up.

As $x\to-\infty$, $y\to3$ from below; as $x\to+\infty$, $y\to-1$ from above. The curve is strictly decreasing, with $y$-intercept $(0,1)$. It crosses the $x$-axis when $\tanh(2x)=\frac12$, i.e. $x=\frac14\ln3$.

Every horizontal line strictly between the asymptotes intersects once. Hence $\boxed{-1<k<3}$. For other values there are no solutions.

![A horizontal level in the open range meets the decreasing curve once.](diagrams/tanh_shift.svg){width=85%}


### Worked Example 1.2.4: Predict the result of a modulus and a translation

Sketch $y=|\coth x|-1$ and explain why the graph does not meet either coordinate axis.

**Solution.**

The original coth has range $y<-1$ or $y>1$. Taking its modulus gives $y>1$ and makes the function even. Subtracting 1 gives $y>0$ with $y=0$ as a horizontal asymptote. The vertical asymptote is still $x=0$.

The $y$-axis is outside the domain; the $x$-axis is outside the range. Both branches rise to $+\infty$ near zero and approach $0$ from above at infinity.

![The negative coth branch is reflected before translation.](diagrams/abs_coth.svg){width=85%}


::: {.keybox title="Stop and Think"}

A student says $y=3\tanh(x-2)+4$ has horizontal asymptotes $y=\pm1$. Correct the student and state the range.

:::


### Your Turn


**1.2-Y1.** Sketch $y=|\cosh x-2|$. Label the two roots and the central local maximum.


**1.2-Y2.** Draw a sketch of $y=2\coth(x-1)+3$. Give all asymptotes and the range.


### Independent Practice


**1.2-P1.** Sketch $y=3\sinh(x+1)$, labelling both axis intercepts and giving the range.


**1.2-P2.** Show that $y=2\operatorname{sech}x-3$ is negative for every real $x$. Sketch the curve, showing its maximum and asymptote.


**1.2-P3.** The graph of $y=a\tanh(x-b)+c$ has horizontal asymptotes $y=-2$ and $y=6$, is increasing, and passes through $(3,2)$. Determine $a,b,c$.


**1.2-P4.** Sketch $y=|\tanh x+\frac12|$. State the range and the asymptotes.


**1.2-P5.** Find the possible values of $k$ for which $\operatorname{sech}(x-2)=k$ has two distinct real solutions, one real solution, or no real solutions.


**1.2-P6.** On a sketch of $y=1-\operatorname{cosech}(2x)$, show the asymptotes and the side of the horizontal asymptote occupied by each branch. Find the $x$-intercept exactly.


---

## Lesson 1.3: Fundamental identities and Osborne’s rule

**Learning goals.** Prove identities using the definitions; use the three fundamental relationships to simplify and find exact values; distinguish a mnemonic from a proof.

### The fundamental identity

From the exponential definitions,

$$\begin{aligned}
\cosh^2x-\sinh^2x
&=\frac{(e^x+e^{-x})^2-(e^x-e^{-x})^2}{4}\\
&=\frac{4e^xe^{-x}}4=1.
\end{aligned}$$

Thus $\boxed{\cosh^2x-\sinh^2x\equiv1}$. This is the hyperbolic version of the familiar circular identity, but the sign is different.

Divide by $\cosh^2x$ (which is never zero):

$$1-\tanh^2x=\operatorname{sech}^2x.$$

Divide instead by $\sinh^2x$, provided $x\ne0$:

$$\coth^2x-1=\operatorname{cosech}^2x.$$

Use these identities to remove squared terms or to express all functions in terms of one chosen function. If a square root is required, use the sign determined by the domain. For example $\cosh x=\sqrt{1+\sinh^2x}$ for every real $x$; $\sinh x$ may be negative.

### Osborne's rule

For standard trigonometric identities, replace circular sine and cosine with their hyperbolic counterparts and reverse the sign of each pair of sine factors. For quotients, first interpret tangent, secant and the other ratios in terms of sine and cosine. This is a useful way to remember identities, not a substitute for proving them. For example, $1+\tan^2x=\sec^2x$ becomes $1-\tanh^2x=\operatorname{sech}^2x$.

::: {.keybox title="Exam tip"}

When asked to prove a given identity, start with the more complicated side and transform it into the other side using valid equalities. Work on scratch paper to discover the route; do not write a chain that assumes the identity you are supposed to prove. State any necessary restrictions.

:::


### Worked Example 1.3.1: Determine exact values from one ratio

Given $\tanh a=-\frac5{13}$, find $\cosh a$, $\sinh a$ and $\operatorname{cosech}a$.

**Solution.**

Using the fundamental identity in quotient form,

$$\operatorname{sech}^2a=1-\frac{25}{169}=\frac{144}{169}.$$

Since sech is positive, $\operatorname{sech}a=\frac{12}{13}$ and $\cosh a=\frac{13}{12}$. Now $\sinh a=\tanh a\cosh a=-\frac5{12}$. Therefore $\boxed{\operatorname{cosech}a=-\frac{12}{5}}$.


### Worked Example 1.3.2: Simplify by selecting one representation

Show that for $x\ne0$, $\displaystyle\frac{\coth x-\tanh x}{\operatorname{sech}x\operatorname{cosech}x}=1$.

**Solution.**

Write the numerator in terms of sinh and cosh:

$$\begin{aligned}
\coth x-\tanh x
&=\frac{\cosh x}{\sinh x}-\frac{\sinh x}{\cosh x}\\
&=\frac{\cosh^2x-\sinh^2x}{\sinh x\cosh x}\\
&=\operatorname{sech}x\operatorname{cosech}x.
\end{aligned}$$

The denominator in the question is non-zero for $x\ne0$. Division therefore gives 1, as required.


### Worked Example 1.3.3: Prove an identity using exponentials

Starting with the exponential definitions, prove $\cosh^2x+\sinh^2x=\frac{e^{2x}+e^{-2x}}2$. Hence state the result in terms of one hyperbolic function.

**Solution.**

$$\begin{aligned}
\cosh^2x+\sinh^2x
&=\frac{(e^x+e^{-x})^2+(e^x-e^{-x})^2}{4}\\
&=\frac{2e^{2x}+2e^{-2x}}4\\
&=\frac{e^{2x}+e^{-2x}}2.
\end{aligned}$$

Recognise the final expression as $\cosh2x$. Hence $\boxed{\cosh2x=\cosh^2x+\sinh^2x}$. This is one of the identities given in MF19, but the proof is still required when the question asks for it.


::: {.keybox title="Stop and Think"}

A student obtains $\sinh x=-\sqrt{\cosh^2x-1}$ for every real $x$. What is wrong?

:::


### Your Turn


**1.3-Y1.** Given $\cosh p=\frac{5}{3}$ and $p<0$, find $\sinh p$, $\tanh p$ and $\coth p$.


**1.3-Y2.** Prove that $\coth^2x\operatorname{sech}^2x=\operatorname{cosech}^2x$ for $x\ne0$.


### Independent Practice


**1.3-P1.** Given $\sinh a=-\frac{7}{24}$, determine the other five hyperbolic ratios exactly.


**1.3-P2.** Without evaluating any exponentials, simplify $(\cosh x+\sinh x)(\cosh x-\sinh x)$ and explain why neither factor can be zero.


**1.3-P3.** Show that $\displaystyle\frac{1-\operatorname{sech}^2x}{\tanh x}=\tanh x$ for all $x\ne0$.


**1.3-P4.** Use Osborne’s rule to state the identity corresponding to $\operatorname{cosec}^2x=1+\cot^2x$. Verify your result using the fundamental hyperbolic identity.


**1.3-P5.** For $x\ne0$, prove $\displaystyle\frac{\coth^2x}{1+\operatorname{cosech}^2x}=1$.


**1.3-P6.** The identity $\sinh^2x+\cosh^2x=1$ is claimed to hold for all real $x$. Find a counterexample in exact form, and explain the correct identity.


---

## Lesson 1.4: Addition, double-angle and related identities

**Learning goals.** Derive and apply the addition, subtraction, double-angle, triple-angle and related identities. Recognise which identity will simplify an unfamiliar expression.

### Adding two arguments

The identities for sums and differences can be proved directly from the exponential definitions. For example,

$$\begin{aligned}
\sinh A\cosh B+\cosh A\sinh B
&=\frac{(e^A-e^{-A})(e^B+e^{-B})}{4}\\
&\quad+\frac{(e^A+e^{-A})(e^B-e^{-B})}{4}\\
&=\frac{2e^{A+B}-2e^{-(A+B)}}4\\
&=\sinh(A+B).
\end{aligned}$$

The same method gives $\cosh(A+B)=\cosh A\cosh B+\sinh A\sinh B$. Replacing $B$ by $-B$ and using even/odd symmetry gives the subtraction identities. In particular,

$$\boxed{\begin{aligned}
\sinh(A\pm B)&=\sinh A\cosh B\pm\cosh A\sinh B,\\
\cosh(A\pm B)&=\cosh A\cosh B\pm\sinh A\sinh B.
\end{aligned}}$$

Dividing corresponding expressions and then dividing numerator and denominator by $\cosh A\cosh B$ gives

$$\tanh(A\pm B)=\frac{\tanh A\pm\tanh B}{1\pm\tanh A\tanh B}.$$

### Double-angle identities

Taking $A=B=x$ produces $\sinh2x=2\sinh x\cosh x$ and $\cosh2x=\cosh^2x+\sinh^2x$. The fundamental identity gives two equivalent forms:

$$\boxed{\cosh2x=2\cosh^2x-1=1+2\sinh^2x.}$$

The tangent version is $\displaystyle\tanh2x=\frac{2\tanh x}{1+\tanh^2x}$.

Choose the form that matches the rest of the question. For example, if an equation contains only $\cosh x$ and $\cosh2x$, replace the latter by $2\cosh^2x-1$. The equation often becomes quadratic in $\cosh x$.

::: {.keybox title="MF19"}

The fundamental identity and the standard sinh and cosh double-angle identities are printed on MF19, p. 35 of the syllabus. The other identities here can be obtained from those results or the exponential definitions. If a question says *prove*, do not simply quote the result.

:::


### Worked Example 1.4.1: Addition formula for cosh from first principles

Using only exponential definitions, prove $\cosh(A-B)=\cosh A\cosh B-\sinh A\sinh B$.

**Solution.**

Start with the right-hand side:

$$\begin{aligned}
&\frac{(e^A+e^{-A})(e^B+e^{-B})}{4}
-\frac{(e^A-e^{-A})(e^B-e^{-B})}{4}\\
&=\frac{2e^{A-B}+2e^{B-A}}4\\
&=\frac{e^{A-B}+e^{-(A-B)}}2=\cosh(A-B).
\end{aligned}$$

The proof works for every real $A,B$; it does not depend on Osborne's rule.


### Worked Example 1.4.2: Triple-angle identity and a linked equation

(a) Show that $\sinh3x=3\sinh x+4\sinh^3x$.

(b) Hence solve $\sinh3x=7\sinh x$, giving exact logarithmic answers.

**Solution.**

**(a)** Apply the addition identity to $3x=2x+x$:

$$\begin{aligned}
\sinh3x&=\sinh2x\cosh x+\cosh2x\sinh x\\
&=2\sinh x\cosh^2x+(1+2\sinh^2x)\sinh x\\
&=2\sinh x(1+\sinh^2x)+\sinh x+2\sinh^3x\\
&=3\sinh x+4\sinh^3x.
\end{aligned}$$

**(b)** Substituting this identity gives $4\sinh x(\sinh^2x-1)=0$. Hence $\sinh x=0,1,-1$. Do not divide by $\sinh x$; that would lose the zero solution.

For $\sinh x=1$, set $u=e^x>0$. Then $u^2-2u-1=0$, so $u=1+\sqrt2$. By odd symmetry, the negative case gives the opposite argument. Therefore

$$\boxed{x=0,\quad x=\pm\ln(1+\sqrt2).}$$


### Worked Example 1.4.3: A sum-to-product identity

Prove that $\cosh A-\cosh B=2\sinh\left(\frac{A+B}{2}\right)\sinh\left(\frac{A-B}{2}\right)$.

**Solution.**

Let $u=\frac{A+B}{2}$ and $v=\frac{A-B}{2}$. Then $A=u+v$ and $B=u-v$. Using the two addition formulae,

$$\begin{aligned}
\cosh A-\cosh B&=\cosh(u+v)-\cosh(u-v)\\
&=(\cosh u\cosh v+\sinh u\sinh v)\\
&\quad-(\cosh u\cosh v-\sinh u\sinh v)\\
&=2\sinh u\sinh v.
\end{aligned}$$

Substitution for $u,v$ completes the proof. This method also gives corresponding identities for sums and differences of sinh and cosh.


### Worked Example 1.4.4: Half-angle substitution

Let $t=\tanh\frac{x}{2}$. Show that $\sinh x=\frac{2t}{1-t^2}$ and $\cosh x=\frac{1+t^2}{1-t^2}$. Hence express $\tanh x$ in terms of $t$.

**Solution.**

Set $u=\frac{x}{2}$. Since $t=\tanh u$, the fundamental identity gives $\operatorname{sech}^2u=1-t^2$ and so $\cosh^2u=\frac1{1-t^2}$.

$$\begin{aligned}
\sinh x&=\sinh2u=2\sinh u\cosh u\\
&=2t\cosh^2u=\boxed{\frac{2t}{1-t^2}},\\
\cosh x&=\cosh2u=2\cosh^2u-1\\
&=\frac2{1-t^2}-1=\boxed{\frac{1+t^2}{1-t^2}}.
\end{aligned}$$

The quotient gives $\boxed{\tanh x=\frac{2t}{1+t^2}}$. Since $-1<t<1$, all denominators used are valid. These formulae are useful derived identities; they need not be memorised separately.


::: {.keybox title="Stop and Think"}

Which form of $\cosh2x$ would make $3\cosh2x+2\sinh x=5$ a quadratic equation? Why?

:::


### Your Turn


**1.4-Y1.** Derive $\tanh(A-B)=\frac{\tanh A-\tanh B}{1-\tanh A\tanh B}$ by dividing the addition identities.


**1.4-Y2.** Prove $\cosh3x=4\cosh^3x-3\cosh x$.


### Independent Practice


**1.4-P1.** Starting with exponentials, prove the identity $\sinh2x=2\sinh x\cosh x$.


**1.4-P2.** Show that $\sinh(A+B)+\sinh(A-B)=2\sinh A\cosh B$. Deduce the value of $\sinh(a+b)+\sinh(a-b)$ if $\sinh a=\frac34$ and $\cosh b=\frac{17}{8}$.


**1.4-P3.** Using the triple-angle identity for cosh, solve $\cosh3x=13\cosh x$. Give the solutions as logarithms.


**1.4-P4.** Given that $\tanh a=\frac13$ and $\tanh b=\frac25$, determine exact values of $\tanh(a+b)$ and $\tanh(a-b)$.


**1.4-P5.** Let $t=\tanh\frac x2$. Use the half-angle identities to solve $\sinh x=2(\cosh x-1)$.


**1.4-P6.** By writing $3x=2x+x$ and $x=2x-x$, show that $\cosh3x+\cosh x=2\cosh2x\cosh x$.


---

## Lesson 1.5: Solving hyperbolic equations

**Learning goals.** Choose between exponential substitution and hyperbolic identities, respect the range of the substitution, and return every real solution in the required exact form.

### Choose the substitution before calculating

There are two common routes. If an equation contains a linear combination of sinh and cosh, write both using exponentials. Set $u=e^x$ with $u>0$; multiply by a suitable power of $u$. If the equation contains a double angle or squared ratio, it may be easier to use identities and set $u=\sinh x$, $u=\cosh x$, $u=\tanh x$ or $u=\operatorname{sech}x$.

| Substitution | Allowed values | Recover the argument |
|---|---|---|
| $u=e^x$ | $u>0$ | $x=\ln u$ |
| $u=\sinh x$ | All real $u$ | One real $x$ |
| $u=\cosh x$ | $u\geq1$ | Two opposite arguments if $u>1$; one if $u=1$ |
| $u=\tanh x$ | $-1<u<1$ | One real $x$ |
| $u=\operatorname{sech}x$ | $0<u\leq1$ | Use $\cosh x=\frac1u$ |

After finding an admissible hyperbolic ratio, convert to exponentials if the question asks for logarithmic answers. The inverse logarithmic formulae will be derived in Lesson 1.7. Do not use numerical values until the final requested rounding.

### When reciprocals are present

Use the definitions to remove denominators, but keep their restrictions. For example an equation with coth or cosech cannot have $x=0$ as a solution. When squaring is necessary, check each candidate in the original equation; squaring may introduce extra solutions.

::: {.keybox title="Exam tip"}

Write the restriction beside the substitution, not after the final answer. A quadratic in $e^x$ can have a negative root; a quadratic in $\cosh x$ can have a root between 0 and 1. Neither corresponds to a real value of $x$.

:::


### Worked Example 1.5.1: A linear combination of sinh and cosh

Solve $5\cosh x+3\sinh x=9$, giving your answers as natural logarithms.

**Solution.**

Using the definitions and setting $u=e^x>0$,

$$\begin{aligned}
5\cosh x+3\sinh x
&=\frac52\left(u+\frac1u\right)+\frac32\left(u-\frac1u\right)\\
&=4u+\frac1u.
\end{aligned}$$

So $4u^2-9u+1=0$ and

$$u=\frac{9\pm\sqrt{65}}8.$$

Both roots are positive because $9>\sqrt{65}$. Hence the equation has two real solutions:

$$\boxed{x=\ln\left(\frac{9+\sqrt{65}}8\right)\quad\text{or}\quad x=\ln\left(\frac{9-\sqrt{65}}8\right).}$$


### Worked Example 1.5.2: A double-angle equation with an inadmissible root

Find all real solutions of $2\cosh2x-9\cosh x+6=0$.

**Solution.**

Use $\cosh2x=2\cosh^2x-1$. The equation becomes

$$4\cosh^2x-9\cosh x+4=0.$$

Set $u=\cosh x\geq1$. Then $u=\frac{9\pm\sqrt{17}}8$. The smaller root is less than 1, so reject it. Let $a=\frac{9+\sqrt{17}}8>1$.

The equation $\cosh x=a$ becomes $e^{2x}-2ae^x+1=0$, so $e^x=a\pm\sqrt{a^2-1}$. Their product is 1, and both are positive. Therefore

$$\boxed{x=\pm\ln\left(a+\sqrt{a^2-1}\right),\quad a=\frac{9+\sqrt{17}}8.}$$

The same answer may be written as $x=\pm\cosh^{-1}a$ if the question permits inverse hyperbolic notation.


### Worked Example 1.5.3: An equation involving reciprocal functions

Solve $2\coth x-3\operatorname{cosech}x=2$ for real $x$. Give your answer in exact form.

**Solution.**

The domain excludes $x=0$. Replace the reciprocal functions by sinh and cosh:

$$\frac{2\cosh x-3}{\sinh x}=2.$$

Multiplication by the non-zero denominator gives $2(\cosh x-\sinh x)=3$. Since $\cosh x-\sinh x=e^{-x}$,

$$e^{-x}=\frac32\quad\Longrightarrow\quad\boxed{x=-\ln\frac32.}$$

The solution is not zero, so it lies in the original domain.


### Worked Example 1.5.4: Choose the valid solution of an equation in sech

Solve $\tanh^2x+\operatorname{sech}x=\frac54$.

**Solution.**

The identity $\tanh^2x=1-\operatorname{sech}^2x$ makes the equation quadratic in $u=\operatorname{sech}x$, with $0<u\leq1$.

$$1-u^2+u=\frac54\quad\Longrightarrow\quad\left(u-\frac12\right)^2=0.$$

Thus $\operatorname{sech}x=\frac12$ and $\cosh x=2$. The two solutions are $\boxed{x=\pm\ln(2+\sqrt3)}$. Notice that a repeated root in the substitution can still give two distinct values of $x$.


::: {.keybox title="Stop and Think"}

The quadratic in $u=\cosh x$ has roots $u=-2$ and $u=1$. How many distinct real solutions does the original equation have?

:::


### Your Turn


**1.5-Y1.** Solve $3\cosh x+\sinh x=5$, giving exact logarithmic answers.


**1.5-Y2.** Find all real $x$ for which $2\tanh^2x+\tanh x-1=0$.


### Independent Practice


**1.5-P1.** Solve $4\cosh x-2\sinh x=6$. Express both solutions as logarithms.


**1.5-P2.** Without using a calculator, solve $2\sinh2x=6\cosh x$.


**1.5-P3.** Explain why $\cosh2x+4\cosh x+3=0$ has no real solution.


**1.5-P4.** Solve $\operatorname{sech}x+\tanh x=1$. Give every real solution, taking care when cancelling terms.


**1.5-P5.** Solve $3\operatorname{cosech}x+2\coth x=1$.


**1.5-P6.** The equation $3\cosh x+\sinh x=k$ has exactly one distinct real solution. Determine $k$ and that solution.


---

## Lesson 1.6: Inverse functions and principal branches

**Learning goals.** Understand and use inverse notation, determine domains and ranges, distinguish an inverse value from an equation with more than one solution, and sketch inverse graphs.

### Undoing a function

An inverse function reverses the original mapping. A function must be one-to-one on the chosen domain before it can have an inverse. The graph of $f^{-1}$ is the reflection of the chosen graph of $f$ in $y=x$. The domain and range exchange roles.

The functions sinh and tanh are strictly increasing on $\mathbb R$, so their inverses are unique on their full ranges. Cosh is even: $\cosh(-x)=\cosh x$. To define its principal inverse we restrict the original domain to $x\geq0$. That restriction includes zero.

![The orange inverse curves are reflections of the blue one-to-one branches. The dashed negative cosh branch is not used.](diagrams/inverse_graphs.svg){width=100%}

| Inverse | Definition | Domain | Range |
|---|---|---|---|
| $\sinh^{-1}x$ | $\sinh y=x$ | $\mathbb R$ | $\mathbb R$ |
| $\cosh^{-1}x$ | $\cosh y=x$, $y\geq0$ | $x\geq1$ | $y\geq0$ |
| $\tanh^{-1}x$ | $\tanh y=x$ | $-1<x<1$ | $\mathbb R$ |

The notations $\operatorname{arsinh}x,\operatorname{arcosh}x,\operatorname{artanh}x$ mean the same thing. In these notes we use Cambridge-style superscript $-1$ for inverse functions and explicit fractions for reciprocals.

### Inverse or reciprocal?

The expression $\cosh^{-1}x$ means the inverse function, whereas $\frac1{\cosh x}=\operatorname{sech}x$. In particular, $\cosh^{-1}1=0$, but $\operatorname{sech}1$ is a positive number less than 1.

### Inverses of the reciprocal functions

A useful application is to derive the inverse of a reciprocal function from a familiar inverse. Restrict sech to arguments $y\geq0$, just as for cosh. Since $\operatorname{sech}y=x$ means $\cosh y=\frac1x$,

$$\operatorname{sech}^{-1}x=\cosh^{-1}\left(\frac1x\right),\qquad 0<x\leq1.$$

Cosech and coth are one-to-one on their full real domains excluding zero; use

$$\operatorname{cosech}^{-1}x=\sinh^{-1}\left(\frac1x\right),\qquad x\ne0,$$

$$\coth^{-1}x=\tanh^{-1}\left(\frac1x\right),\qquad |x|>1.$$

These identities avoid the need to memorise more inverse formulae. They are useful for unfamiliar examination questions that ask for a derivation.

::: {.warnbox title="Common mistake"}

$\cosh^{-1}(\cosh x)=|x|$, not always $x$. For a real equation $\cosh x=k$ with $k>1$, the two solutions are $x=\pm\cosh^{-1}k$. The inverse function itself returns only the non-negative argument.

:::


### Worked Example 1.6.1: Distinguish an equation from an inverse function

(a) State the value of $\cosh^{-1}(\cosh(-4))$.

(b) Find all real $x$ satisfying $\cosh x=\cosh3$.

(c) Explain why $\cosh^{-1}(\frac12)$ is not real.

**Solution.**

**(a)** By even symmetry, $\cosh(-4)=\cosh4$. The principal inverse returns a non-negative value, so the answer is 4.

**(b)** Cosh is strictly increasing on the non-negative half-line and even on the full real line. Therefore $x=\pm3$.

**(c)** The real range of cosh is $[1,\infty)$, so $\frac12$ is outside the domain of its inverse.


### Worked Example 1.6.2: Use the inverse definition to simplify a composition

Find exact values of $\cosh(\sinh^{-1}(\frac43))$ and $\sinh(\cosh^{-1}(\frac{13}5))$.

**Solution.**

Let $u=\sinh^{-1}(\frac43)$. Then $\sinh u=\frac43$ and $\cosh u$ must be positive. Hence

$$\cosh u=\sqrt{1+\frac{16}9}=\frac53.$$

Let $v=\cosh^{-1}(\frac{13}5)$. Then $v\geq0$, so $\sinh v\geq0$. Thus

$$\sinh v=\sqrt{\frac{169}{25}-1}=\frac{12}5.$$

In both parts the sign follows from the function's domain or the principal branch. No logarithmic expansion is needed.


### Worked Example 1.6.3: A derived inverse and its graph

Let $f(x)=\operatorname{sech}x$ for $x\geq0$. Explain why $f^{-1}$ exists, find its domain and range, and sketch it. State $f^{-1}(\frac12)$ in terms of a principal inverse hyperbolic function.

**Solution.**

On the chosen domain, cosh increases from 1 without bound. Its reciprocal sech decreases from 1 towards zero, without attaining zero. Thus $f$ is one-to-one, its range is $(0,1]$, and the inverse has domain $(0,1]$ and range $[0,\infty)$.

If $y=f^{-1}(x)$ then $\operatorname{sech}y=x$, so $\cosh y=\frac1x$ and $y=\cosh^{-1}(\frac1x)$. Its graph decreases from arbitrarily large positive values near $x=0^+$ to $(1,0)$, with vertical asymptote $x=0$. Hence $\boxed{f^{-1}(\frac12)=\cosh^{-1}2}$.

![Principal inverse of sech. The graph is only defined for positive inputs up to 1.](diagrams/sech_inverse.svg){width=85%}


::: {.keybox title="Stop and Think"}

Find $\sinh^{-1}(\sinh(-2))$ and $\cosh^{-1}(\cosh(-2))$. Why are the answers different?

:::


### Your Turn


**1.6-Y1.** Simplify $\tanh(\sinh^{-1}3)$ without using a calculator.


**1.6-Y2.** Find the exact value of $\coth^{-1}(\frac32)$ in terms of $\tanh^{-1}$. State the domain of the inverse coth function.


### Independent Practice


**1.6-P1.** State the domain and range of $g(x)=\tanh^{-1}(2x-1)$. Find the zero of $g$.


**1.6-P2.** Sketch $y=\cosh^{-1}(x-2)$, showing its endpoint. State its domain and range.


**1.6-P3.** Find exact values of $\cosh(\tanh^{-1}(\frac35))$ and $\sinh(\tanh^{-1}(\frac35))$.


**1.6-P4.** Explain why $\cosh^{-1}(-2)$ and $\tanh^{-1}1$ are not defined as real numbers, but $\sinh^{-1}(-2)$ is.


**1.6-P5.** Express $\operatorname{cosech}^{-1}(-2)$ in terms of a principal inverse sinh function. Explain why the answer is negative.


**1.6-P6.** Find the range of $h(x)=2\cosh^{-1}x-3$ on its natural real domain. Determine its inverse function, stating the domain of the inverse.


---

## Lesson 1.7: Deriving logarithmic forms

**Learning goals.** Derive the three principal logarithmic forms, justify the correct root in each case, obtain reciprocal inverse forms when required, and solve exact equations.

### The common derivation

If $y=f^{-1}(x)$, write $f(y)=x$ and use the exponential definition. Let $u=e^y$, so $u>0$. Solve for $u$ and use $y=\ln u$. Where $f$ is even, use the principal-branch restriction as well: for inverse cosh, $y\geq0$ means $u\geq1$.

The following three logarithmic forms are supplied in MF19:

$$\boxed{\begin{aligned}
\sinh^{-1}x&=\ln\left(x+\sqrt{x^2+1}\right),\qquad x\in\mathbb R,\\
\cosh^{-1}x&=\ln\left(x+\sqrt{x^2-1}\right),\qquad x\geq1,\\
\tanh^{-1}x&=\frac12\ln\left(\frac{1+x}{1-x}\right),\qquad |x|<1.
\end{aligned}}$$

You must be able to derive them even though they are supplied. We now prove each one. Notice the difference between rejecting a negative exponential root and selecting the branch of an even function.


### Worked Example 1.7.1: Derive the inverse sinh logarithmic form

Starting with $\sinh y=x$, show that $y=\ln\left(x+\sqrt{x^2+1}\right)$. Explain why the other quadratic root must be rejected.

**Solution.**

Using the definition, $2x=e^y-e^{-y}$. Multiplying by $e^y>0$ gives

$$e^{2y}-2xe^y-1=0.$$

Completing the square, $(e^y-x)^2=x^2+1$, so

$$e^y=x\pm\sqrt{x^2+1}.$$

Since $\sqrt{x^2+1}>|x|$ for all real $x$, the minus root is negative and the plus root is positive. Only the plus root can equal $e^y$. Taking logarithms gives

$$\boxed{\sinh^{-1}x=\ln\left(x+\sqrt{x^2+1}\right).}$$

The argument of the logarithm is positive even when $x$ is negative.


### Worked Example 1.7.2: Derive the principal inverse cosh form

Given that $y=\cosh^{-1}x$, derive its logarithmic form and account for both roots of the intermediate quadratic.

**Solution.**

Here $x\geq1$ and $y\geq0$. Since $2x=e^y+e^{-y}$,

$$e^{2y}-2xe^y+1=0\quad\Longrightarrow\quad e^y=x\pm\sqrt{x^2-1}.$$

Unlike the inverse sinh case, both roots are positive. Their product is 1. For $x>1$, the smaller root lies strictly between zero and 1, giving a negative value of $y$; the larger is greater than 1. The principal branch requires $e^y\geq1$, so select the larger root. At $x=1$ both roots equal 1 and give $y=0$.

$$\boxed{\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right),\quad x\geq1.}$$

If solving the full equation $\cosh y=x$, both arguments must be retained for $x>1$.


### Worked Example 1.7.3: Derive the inverse tanh form

Given $y=\tanh^{-1}x$, prove that $\displaystyle y=\frac12\ln\left(\frac{1+x}{1-x}\right)$.

**Solution.**

The domain is $-1<x<1$. Using $\tanh y=x$,

$$x=\frac{e^{2y}-1}{e^{2y}+1}.$$

Multiply across and collect the terms containing $e^{2y}$:

$$e^{2y}(1-x)=1+x,\qquad e^{2y}=\frac{1+x}{1-x}.$$

Both numerator and denominator are positive on the specified domain. Therefore the logarithm exists and

$$\boxed{y=\frac12\ln\left(\frac{1+x}{1-x}\right).}$$


### Worked Example 1.7.4: Derive an unfamiliar inverse from a known one

(a) Derive a logarithmic form for $\operatorname{sech}^{-1}x$ on its principal branch, $0<x\leq1$.

(b) Hence solve $\operatorname{sech}u=\frac35$ in exact logarithmic form.

**Solution.**

**(a)** By the reciprocal definition and the restriction on the branch,

$$\begin{aligned}
\operatorname{sech}^{-1}x
&=\cosh^{-1}\left(\frac1x\right)\\
&=\ln\left(\frac1x+\sqrt{\frac1{x^2}-1}\right)\\
&=\ln\left(\frac{1+\sqrt{1-x^2}}{x}\right).
\end{aligned}$$

We used $x>0$ to take $\frac1x$ outside the square root.

**(b)** With $x=\frac35$, the principal inverse is

$$\ln\left(\frac{1+\frac45}{\frac35}\right)=\ln3.$$

But the original sech function is even on its unrestricted real domain, so the solutions are $\boxed{u=\pm\ln3}$.


### Worked Example 1.7.5: Exact logarithmic answers after an algebraic substitution

Solve $2\sinh^2x-3\sinh x-2=0$, expressing the answers as logarithms.

**Solution.**

Let $u=\sinh x$. Its range is all real numbers. The quadratic is $(2u+1)(u-2)=0$, so $u=-\frac12$ or $u=2$.

Use the inverse sinh formula:

$$\begin{aligned}
x&=\ln\left(-\frac12+\sqrt{\frac14+1}\right)
=\ln\left(\frac{\sqrt5-1}{2}\right),\\
x&=\ln\left(2+\sqrt5\right).
\end{aligned}$$

Both logarithmic arguments are positive. Both solutions are admissible because sinh takes every real value.


::: {.keybox title="Stop and Think"}

In a derivation of $\cosh^{-1}x$, a student rejects $x-\sqrt{x^2-1}$ by claiming it is negative for $x>1$. Correct the reasoning.

:::


### Your Turn


**1.7-Y1.** Use the logarithmic form to find exact values of $\sinh^{-1}(-\frac34)$ and $\tanh^{-1}(\frac45)$.


**1.7-Y2.** Derive the logarithmic form of $\coth^{-1}x$ for $|x|>1$ using the known inverse tanh formula.


### Independent Practice


**1.7-P1.** Show, by completing the square, that $\sinh^{-1}x=\ln(x+\sqrt{x^2+1})$. State the domain.


**1.7-P2.** Express $\operatorname{cosech}^{-1}x$ in logarithmic form for all $x\ne0$. Give a valid expression also when $x<0$.


**1.7-P3.** Find all real solutions of $3\cosh^2x-8\cosh x+4=0$ in exact logarithmic form.


**1.7-P4.** Solve $5\tanh^2x+3\tanh x-2=0$, giving exact logarithmic answers.


**1.7-P5.** Prove that $\sinh^{-1}(-x)=-\sinh^{-1}x$ using the logarithmic formula, rather than symmetry alone.


**1.7-P6.** Find the exact value of $\cosh^{-1}(\frac{17}8)+\sinh^{-1}(-\frac34)$. Write your answer as a single logarithm.


---

## Lesson 1.8: Inverse identities and mixed examination problems

**Learning goals.** Prove identities involving inverse hyperbolic functions; combine graphs, transformations, exponential equations and identities; choose an efficient route without a supplied substitution.

### Select your route

A question may use several parts to lead towards a result. When asked to prove an identity, first inspect its structure: use the exponential definitions for direct proofs, the fundamental identity for squares, and addition formulae for sums of arguments. In an inverse-function identity, consider introducing two arguments and applying a known direct identity; check the branch before applying an inverse.

For equations, the choice of substitution is a mathematical decision. For a graph question, find the turning points and asymptotes first. For an exact answer, maintain exact fractions and surds until the end.

::: {.keybox title="Paper 2 checklist"}

Have you shown the required proof rather than merely quoted MF19? Did you state the admissible values after a substitution? Did you keep all distinct real solutions? Did you label the correct transformed asymptotes and intercepts?

:::


### Worked Example 1.8.1: An inverse addition identity

For real $a,b$, prove that

$$\sinh^{-1}a+\sinh^{-1}b=\sinh^{-1}\left(a\sqrt{1+b^2}+b\sqrt{1+a^2}\right).$$

Hence evaluate $\sinh^{-1}(\frac34)+\sinh^{-1}(\frac43)$ as a single logarithm.

**Solution.**

Let $u=\sinh^{-1}a$ and $v=\sinh^{-1}b$. Thus $\sinh u=a$ and $\sinh v=b$. Since cosh is positive,

$$\cosh u=\sqrt{1+a^2},\quad\cosh v=\sqrt{1+b^2}.$$

Use the addition formula:

$$\sinh(u+v)=a\sqrt{1+b^2}+b\sqrt{1+a^2}.$$

Because sinh is one-to-one on all real arguments, applying its inverse gives the required identity. For the numerical case,

$$\frac34\sqrt{1+\frac{16}9}+\frac43\sqrt{1+\frac9{16}}
=\frac54+\frac53=\frac{35}{12}.$$

Then

$$\sinh^{-1}\left(\frac{35}{12}\right)=\ln\left(\frac{35+37}{12}\right)=\boxed{\ln6}.$$

Check: the two original values are $\ln2$ and $\ln3$.


### Worked Example 1.8.2: Use a sketch to count solutions of a modulus equation

The function $f$ is defined for all real $x$ by $f(x)=|2\cosh x-3|$.

(a) Sketch the graph, showing its zeros and central turning point.

(b) Determine the number of distinct real solutions of $f(x)=k$ for all real $k$.

**Solution.**

**(a)** The curve before reflection has minimum $-1$ at zero. Its zeros satisfy $\cosh x=\frac32$, so $x=\pm a$ where $a=\ln\left(\frac{3+\sqrt5}2\right)$. Reflect the negative section; the middle of the curve is a local maximum at $(0,1)$.

![Horizontal levels cross different numbers of branches. The central point is counted once.](diagrams/level_abs.svg){width=85%}

**(b)** For $k<0$, no solution is possible. For $k=0$, the two minima give two solutions. If $0<k<1$, the line cuts each outer branch and both parts of the middle section: four solutions. At $k=1$ the two middle intersections coalesce at zero; there are three solutions. For $k>1$, only the outer branches remain and there are two solutions.

| Value of $k$ | Number of distinct real solutions |
|---|---:|
| $k<0$ | 0 |
| $k=0$ | 2 |
| $0<k<1$ | 4 |
| $k=1$ | 3 |
| $k>1$ | 2 |


### Worked Example 1.8.3: Intersections of two hyperbolic curves

The curves $C_1:y=\cosh x$ and $C_2:y=2+\sinh x$ are drawn on the same axes.

(a) Show that they have exactly one point of intersection.

(b) Find the exact coordinates of this point.

**Solution.**

At an intersection, $\cosh x-\sinh x=2$. From the exponential definitions, $e^{-x}=2$. The function $e^{-x}$ is one-to-one and positive, so there is exactly one solution, $x=-\ln2$. Since $\cosh(-\ln2)=\frac{\frac12+2}{2}=\frac54$, the point is

$$\boxed{\left(-\ln2,\frac54\right).}$$

![The intersection lies on the left of the y-axis.](diagrams/intersection.svg){width=85%}


::: {.keybox title="Stop and Think"}

A proof of an inverse cosh identity reaches $\cosh(u)=\cosh(v)$. Can you immediately conclude $u=v$?

:::


### Your Turn


**1.8-Y1.** For $|a|<1$ and $|b|<1$, show that $\tanh^{-1}a+\tanh^{-1}b=\tanh^{-1}\left(\frac{a+b}{1+ab}\right)$.


**1.8-Y2.** Given $f(x)=2\cosh x+\sinh x$, show that its minimum value is $\sqrt3$ and find the argument at which it occurs. Do not use differentiation.


### Mixed examination practice


**1.8-P1.** The curve $C$ has equation $y=|\cosh x-3|$.

(a) Sketch $C$, labelling the two points on the $x$-axis and the central maximum. [4]

(b) Determine the set of real values of $k$ for which $|\cosh x-3|=k$ has exactly four distinct real roots. [2]


**1.8-P2.** (a) Starting from the exponential definitions, show that $\cosh2x=1+2\sinh^2x$. [3]

(b) Hence solve $3\cosh2x-5\sinh x=5$, giving exact answers as logarithms. [4]


**1.8-P3.** The equation $7\cosh x+5\sinh x=k$ is considered for real $x$.

(a) Show that it can be written as $6e^{2x}-ke^x+1=0$. [2]

(b) Determine the value of $k$ for which the equation has exactly one real solution. [3]

(c) Find that solution in exact form. [1]


**1.8-P4.** (a) Given that $y=\tanh^{-1}x$, derive $y=\frac12\ln\left(\frac{1+x}{1-x}\right)$. [3]

(b) Solve $\tanh^{-1}(2t)+\tanh^{-1}t=\ln3$, where both inverse functions are real. Give the exact value of $t$. [4]


**1.8-P5.** Two curves have equations $y=2\cosh x$ and $y=3\sinh x+1$.

(a) Sketch both curves on the same axes. [3]

(b) Show that they intersect at exactly one point and find the exact $x$-coordinate of that point. [4]


**1.8-P6.** (a) Prove the identity $\cosh3x=4\cosh^3x-3\cosh x$. [3]

(b) Hence solve $\cosh3x=6\cosh x$, giving exact logarithmic answers. [3]


**1.8-P7.** For real $x\ne0$, consider $\coth x-\operatorname{cosech}x$.

(a) Show that this expression equals $\tanh(\frac x2)$. [3]

(b) Hence solve $\coth x-\operatorname{cosech}x=-\frac23$. [3]


**1.8-P8.** The function $g$ is defined by $g(x)=\cosh^{-1}(x+1)$ for $x\geq0$.

(a) State the range of $g$ and find its inverse, with its domain. [2]

(b) Prove that $g(x)=\ln(x+1+\sqrt{x^2+2x})$. [2]

(c) Find the exact value of $x$ for which $g(x)=\ln5$. [2]


**1.8-P9.** It is given that $\sinh^{-1}p=\ln2$ and $\sinh^{-1}q=\ln3$.

(a) Determine $p$ and $q$ exactly. [2]

(b) Using a hyperbolic addition identity, prove that

$$\sinh^{-1}(p\sqrt{1+q^2}+q\sqrt{1+p^2})=\ln6.$$ [3]


**1.8-P10.** (a) Show that $\operatorname{sech}^{-1}x=\ln\left(\frac{1+\sqrt{1-x^2}}x\right)$ for $0<x\leq1$, on the principal branch. [3]

(b) Solve $2\operatorname{sech}^2t-5\operatorname{sech}t+2=0$, giving every real solution in exact form. [3]


---

# Revision sheet

## Definitions to know

$$\sinh x=\frac{e^x-e^{-x}}2,\qquad \cosh x=\frac{e^x+e^{-x}}2$$

$$\tanh x=\frac{\sinh x}{\cosh x},\qquad \operatorname{sech}x=\frac1{\cosh x},\qquad \operatorname{cosech}x=\frac1{\sinh x},\qquad \coth x=\frac{\cosh x}{\sinh x}$$

Recall $e^x=\cosh x+\sinh x$ and $e^{-x}=\cosh x-\sinh x$. All are real functions; cosech and coth exclude zero.

## Given in MF19 (hyperbolic functions section)

$$\cosh^2x-\sinh^2x\equiv1$$

$$\sinh2x\equiv2\sinh x\cosh x,\qquad \cosh2x\equiv\cosh^2x+\sinh^2x$$

$$\begin{aligned}
\sinh^{-1}x&=\ln(x+\sqrt{x^2+1}),\\
\cosh^{-1}x&=\ln(x+\sqrt{x^2-1})\quad(x\geq1),\\
\tanh^{-1}x&=\frac12\ln\left(\frac{1+x}{1-x}\right)\quad(|x|<1).
\end{aligned}$$

**Remember:** these are the three identities and three inverse logarithmic forms printed in the hyperbolic functions section. The fact that a formula is given does not remove the need to prove it when asked.

## Results to derive or recall

$$\operatorname{sech}^2x=1-\tanh^2x,\quad \operatorname{cosech}^2x=\coth^2x-1\quad(x\ne0\text{ for the second identity})$$

$$\begin{aligned}
\sinh(A\pm B)&=\sinh A\cosh B\pm\cosh A\sinh B,\\
\cosh(A\pm B)&=\cosh A\cosh B\pm\sinh A\sinh B,\\
\tanh(A\pm B)&=\frac{\tanh A\pm\tanh B}{1\pm\tanh A\tanh B}.
\end{aligned}$$

Use $\cosh2x=2\cosh^2x-1=1+2\sinh^2x$; derive triple-angle, sum-to-product and half-angle results when appropriate. Inverse reciprocal functions can be obtained by applying a principal inverse to the reciprocal input. These extra results are not given in MF19 and need not all be memorised separately.

## Graph reference

![Basic hyperbolic functions.](diagrams/basic_graphs.svg){width=100%}

![Reciprocal hyperbolic functions.](diagrams/reciprocal_graphs.svg){width=100%}

| Function | Range | Asymptotes |
|---|---|---|
| $\sinh x$ | $\mathbb R$ | None |
| $\cosh x$ | $[1,\infty)$ | None |
| $\tanh x$ | $(-1,1)$ | $y=\pm1$ |
| $\operatorname{sech}x$ | $(0,1]$ | $y=0$ |
| $\operatorname{cosech}x$ | $\mathbb R\setminus\{0\}$ | $x=0$, $y=0$ |
| $\coth x$ | $(-\infty,-1)\cup(1,\infty)$ | $x=0$, $y=\pm1$ |

## Final check before Paper 2

- I can sketch all six functions and transform their graphs, including a modulus.
- I can prove identities from definitions and apply previously proved identities.
- I can solve equations without being told which substitution to use.
- I can derive logarithmic inverse formulae, including the reason for a chosen root or branch.
- I can justify the number of real solutions and express every admissible solution in exact form.

Differentiation and integration of hyperbolic functions are treated in FP2 Chapters 3 and 4. They are required in Paper 2 but not taught as part of this chapter.


---

# Teacher solutions

Worked examples are solved within each lesson. The following answers cover every Stop and Think, Your Turn and Independent Practice question. Accept equivalent exact forms and correct alternative proofs. For sketching questions, compare features rather than expecting a scale drawing.


## Lesson 1.1 — Exponential definitions and exact values

**Stop and Think.** $\sinh x,\tanh x,\operatorname{cosech}x,\coth x$ are negative. The other two are positive because $e^x+e^{-x}>0$.


**1.1-Y1.** $e^p=5,\ e^{-p}=\frac15$. Therefore $\sinh p=\frac{12}{5}$, $\cosh p=\frac{13}{5}$ and $\operatorname{cosech}p=\frac5{12}$.


**1.1-Y2.** $e^q=\frac12$, so $q=-\ln2$. Then $\sinh q=-\frac34$ and $\cosh q=\frac54$, giving $\tanh q=-\frac35$.


**1.1-P1.** $e^x=\frac32$ and $e^{-x}=\frac23$. Thus $\sinh x=\frac5{12}$, $\cosh x=\frac{13}{12}$, $\tanh x=\frac5{13}$, $\operatorname{sech}x=\frac{12}{13}$, $\operatorname{cosech}x=\frac{12}5$ and $\coth x=\frac{13}5$.


**1.1-P2.** The left side equals $5e^{-x}$. Then $e^{-x}=\frac25$, so $x=\ln\frac52$.


**1.1-P3.** $\cosh(-x)=\frac{e^{-x}+e^x}{2}=\cosh x$. Also $\sinh(-x)=\frac{e^{-x}-e^x}{2}=-\sinh x$.


**1.1-P4.** In exponential form $\coth x=\frac{e^{2x}+1}{e^{2x}-1}$. The denominator vanishes only when $e^{2x}=1$, that is $x=0$.


**1.1-P5.** $\cosh a=3-\frac43=\frac53$. Since $e^a=3$, $a=\ln3$.


**1.1-P6.** Multiply numerator and denominator of $\frac2{e^x+e^{-x}}$ by $e^x$. Since $(e^x-1)^2\geq0$, $e^{2x}+1\geq2e^x$. Both sides are positive, so $0<\operatorname{sech}x\leq1$, with equality only when $e^x=1$, i.e. $x=0$.


## Lesson 1.2 — Graphs, symmetry and transformations

**Stop and Think.** The asymptotes are $y=1$ and $y=7$. The range is $1<y<7$. The horizontal shift does not alter the asymptote levels.


**1.2-Y1.** The unreflected curve has minimum $-1$ at $x=0$. Its zeros are $x=\pm a$, where $a=\ln(2+\sqrt3)$. Reflection produces local maximum $(0,1)$ and minima $(\pm a,0)$. Range $y\geq0$.

![Model sketch.](diagrams/ans_12_y1.svg){width=72%}


**1.2-Y2.** $x=1$ is excluded. The asymptotes are $x=1$, $y=1$ and $y=5$. The range is $y<1$ or $y>5$. The left branch crosses the $x$-axis at $x=1-\frac12\ln5$; the $y$-intercept is $3-2\coth1$. The right branch stays above $y=5$.

![Model sketch.](diagrams/ans_12_y2.svg){width=72%}


**1.2-P1.** $x$-intercept $(-1,0)$, $y$-intercept $(0,3\sinh1)$; range $\mathbb R$. Shift left by 1 and stretch vertically by 3.

![Model sketch.](diagrams/ans_12_p1.svg){width=72%}


**1.2-P2.** $0<\operatorname{sech}x\leq1$ gives $-3<y\leq-1$. The maximum is $(0,-1)$ and asymptote $y=-3$. The graph is even.

![Model sketch.](diagrams/ans_12_p2.svg){width=72%}


**1.2-P3.** The midpoint of the asymptote levels is $c=2$, and their half-difference is $a=4$ because the function is increasing. Since $\tanh(x-b)=0$ when $x=b$, $b=3$.


**1.2-P4.** Before reflection, the range is $-\frac12<y<\frac32$; the zero is at $x=-\frac12\ln3$. Reflection gives $0\leq y<\frac32$. The left asymptote is $y=\frac12$, the right one $y=\frac32$; $(0,\frac12)$ is on the curve.

![Model sketch.](diagrams/ans_12_p4.svg){width=72%}


**1.2-P5.** Two distinct solutions if $0<k<1$, one if $k=1$ (at $x=2$), and none for $k\leq0$ or $k>1$. The sech graph is symmetric about $x=2$ and has a unique maximum 1.


**1.2-P6.** Asymptotes $x=0$ and $y=1$. Left branch above 1; right branch below 1. The equation $\sinh(2x)=1$ gives $e^{2x}=1+\sqrt2$ (the other root is negative). Hence $x=\frac12\ln(1+\sqrt2)$.

![Model sketch.](diagrams/ans_12_p6.svg){width=72%}


## Lesson 1.3 — Fundamental identities and Osborne’s rule

**Stop and Think.** The sign must depend on $x$. If $x>0$, the positive root is needed; if $x<0$, the negative root is needed; at $x=0$ the value is zero.


**1.3-Y1.** $\sinh^2p=\frac{25}{9}-1=\frac{16}{9}$. Since $p<0$, $\sinh p=-\frac43$, $\tanh p=-\frac45$ and $\coth p=-\frac54$.


**1.3-Y2.** $\coth^2x\operatorname{sech}^2x=\frac{\cosh^2x}{\sinh^2x}\frac1{\cosh^2x}=\frac1{\sinh^2x}=\operatorname{cosech}^2x$.


**1.3-P1.** $\cosh a=\sqrt{1+\frac{49}{576}}=\frac{25}{24}$. Then $\tanh a=-\frac7{25}$, $\operatorname{sech}a=\frac{24}{25}$, $\operatorname{cosech}a=-\frac{24}7$ and $\coth a=-\frac{25}7$.


**1.3-P2.** The product is $\cosh^2x-\sinh^2x=1$. A product equal to 1 cannot contain a zero factor; alternatively the factors are $e^x,e^{-x}$.


**1.3-P3.** The numerator is $\tanh^2x$. Since $x\ne0$ implies $\tanh x\ne0$, cancellation gives $\tanh x$.


**1.3-P4.** Equivalently $1+\cot^2x=\operatorname{cosec}^2x$. Writing in sine and cosine form and changing the sign of the sine-squared term gives $\coth^2x-1=\operatorname{cosech}^2x$. Divide $\cosh^2x-\sinh^2x=1$ by $\sinh^2x$, for $x\ne0$, to prove it.


**1.3-P5.** By the fundamental quotient identity $1+\operatorname{cosech}^2x=\coth^2x$. Since coth is non-zero, their quotient is 1.


**1.3-P6.** Take $x=\ln2$. Then $\sinh x=\frac34,\cosh x=\frac54$, so their squares sum to $\frac{34}{16}=\frac{17}{8}\ne1$. The correct fundamental identity is $\cosh^2x-\sinh^2x=1$.


## Lesson 1.4 — Addition, double-angle and related identities

**Stop and Think.** Use $\cosh2x=1+2\sinh^2x$, since the other term contains $\sinh x$. The resulting equation is $6\sinh^2x+2\sinh x-2=0$.


**1.4-Y1.** $\frac{\sinh(A-B)}{\cosh(A-B)}=\frac{\sinh A\cosh B-\cosh A\sinh B}{\cosh A\cosh B-\sinh A\sinh B}$. Divide numerator and denominator by $\cosh A\cosh B$ to obtain the required result. The denominator is non-zero because both tangents lie strictly between $-1$ and 1.


**1.4-Y2.** $\cosh3x=\cosh2x\cosh x+\sinh2x\sinh x=(2\cosh^2x-1)\cosh x+2\sinh^2x\cosh x=4\cosh^3x-3\cosh x$.


**1.4-P1.** $2\sinh x\cosh x=\frac{(e^x-e^{-x})(e^x+e^{-x})}{2}=\frac{e^{2x}-e^{-2x}}2=\sinh2x$.


**1.4-P2.** Adding the two identities cancels $\cosh A\sinh B$. The required value is $2\cdot\frac34\cdot\frac{17}{8}=\frac{51}{16}$.


**1.4-P3.** $4\cosh^3x-3\cosh x=13\cosh x$. Since $\cosh x\ne0$, $\cosh^2x=4$. Only $\cosh x=2$ is admissible. From $u=e^x>0$, $u^2-4u+1=0$, so $u=2\pm\sqrt3$ and $x=\pm\ln(2+\sqrt3)$.


**1.4-P4.** Addition gives $\frac{\frac13+\frac25}{1+\frac{2}{15}}=\frac{11}{17}$. Subtraction gives $\frac{\frac13-\frac25}{1-\frac{2}{15}}=-\frac1{13}$.


**1.4-P5.** $\frac{2t}{1-t^2}=2\left(\frac{1+t^2}{1-t^2}-1\right)=\frac{4t^2}{1-t^2}$. Thus $2t(1-2t)=0$, so $t=0$ or $t=\frac12$. The first gives $x=0$. From $e^x=\frac{1+t}{1-t}$, the second gives $x=\ln3$.


**1.4-P6.** Apply the addition and subtraction identities:

$$\begin{aligned}
\cosh(2x+x)+\cosh(2x-x)
&=(\cosh2x\cosh x+\sinh2x\sinh x)\\
&\quad+(\cosh2x\cosh x-\sinh2x\sinh x)\\
&=2\cosh2x\cosh x.
\end{aligned}$$


## Lesson 1.5 — Solving hyperbolic equations

**Stop and Think.** Exactly one, $x=0$. The root $u=-2$ is impossible and $\cosh x=1$ is attained only at zero.


**1.5-Y1.** Let $u=e^x>0$. Then $2u+\frac1u=5$, so $2u^2-5u+1=0$. Both roots $\frac{5\pm\sqrt{17}}4$ are positive. Hence $x=\ln\left(\frac{5\pm\sqrt{17}}4\right)$.


**1.5-Y2.** Factor $(2u-1)(u+1)=0$ for $u=\tanh x\in(-1,1)$. Reject $u=-1$. The identity $e^{2x}=\frac{1+u}{1-u}$ gives $x=\frac12\ln3$.


**1.5-P1.** $u=e^x>0$ gives $u+\frac3u=6$ and $u^2-6u+3=0$. Both roots $3\pm\sqrt6$ are positive, so $x=\ln(3\pm\sqrt6)$.


**1.5-P2.** $4\sinh x\cosh x=6\cosh x$. Divide by $\cosh x>0$ to obtain $\sinh x=\frac32$. Then $u^2-3u-1=0$ for $u=e^x>0$; $x=\ln\left(\frac{3+\sqrt{13}}2\right)$.


**1.5-P3.** $\cosh2x\geq1$ and $\cosh x\geq1$, so the left side is at least $1+4+3=8>0$. Alternatively the quadratic in $\cosh x$ has only the root $-1$.


**1.5-P4.** Use $u=e^x>0$. The equation becomes $\frac{2u+u^2-1}{u^2+1}=1$, so $2u=2$. Hence $u=1$ and $x=0$.


**1.5-P5.** $x\ne0$. Multiply by $\sinh x$ to get $3+2\cosh x=\sinh x$. But $2\cosh x-\sinh x=\frac{e^x+3e^{-x}}2>0$, so the equality $2\cosh x-\sinh x=-3$ is impossible. No real solution.


**1.5-P6.** $u=e^x>0$ gives $2u^2-ku+1=0$. A double root requires $k^2-8=0$. Of $k=\pm2\sqrt2$, only $k=2\sqrt2$ gives a positive root $u=\frac{\sqrt2}{2}$. If the discriminant is positive, the product of the roots is positive, so both are positive or both negative; one positive root alone is impossible. Thus $\boxed{k=2\sqrt2,\ x=-\frac12\ln2}$.


## Lesson 1.6 — Inverse functions and principal branches

**Stop and Think.** The answers are $-2$ and $2$ respectively. Sinh is one-to-one on all real numbers, whereas the principal cosh inverse uses the branch $x\geq0$.


**1.6-Y1.** Let $u=\sinh^{-1}3$. Then $\sinh u=3$ and $\cosh u=\sqrt{10}$. Hence $\tanh u=\frac3{\sqrt{10}}$.


**1.6-Y2.** Use $\coth^{-1}x=\tanh^{-1}(\frac1x)$, so the value is $\tanh^{-1}(\frac23)$. The domain is $|x|>1$.


**1.6-P1.** $-1<2x-1<1$ gives $0<x<1$. The range is $\mathbb R$. The zero occurs when $2x-1=0$, i.e. $x=\frac12$.


**1.6-P2.** Shift the principal inverse cosh graph right by 2. Domain $x\geq3$, range $y\geq0$, endpoint $(3,0)$. The curve increases and has no straight-line asymptote.

![Model sketch.](diagrams/ans_16_p2.svg){width=72%}


**1.6-P3.** Let $u=\tanh^{-1}(\frac35)$. Then $\operatorname{sech}^2u=1-\frac9{25}=\frac{16}{25}$. Since sech is positive, $\cosh u=\frac54$. Multiplying by $\tanh u$ gives $\sinh u=\frac34$.


**1.6-P4.** Cosh only takes values at least 1, tanh never reaches 1, and sinh takes every real value. Inverse inputs must belong to the original range.


**1.6-P5.** $\operatorname{cosech}^{-1}(-2)=\sinh^{-1}(-\frac12)=-\sinh^{-1}(\frac12)$. The inverse sinh is odd and increasing; a negative input gives a negative output.


**1.6-P6.** The domain of $h$ is $x\geq1$ and its range is $h(x)\geq-3$. Set $y=2\cosh^{-1}x-3$, so $x=\cosh\left(\frac{y+3}2\right)$. Thus $h^{-1}(x)=\cosh\left(\frac{x+3}2\right)$ for $x\geq-3$.


## Lesson 1.7 — Deriving logarithmic forms

**Stop and Think.** It is positive; in fact it is the reciprocal of $x+\sqrt{x^2-1}$. It is less than 1 when $x>1$, which gives $y<0$ and violates the principal-branch condition.


**1.7-Y1.** $\sinh^{-1}(-\frac34)=\ln(-\frac34+\frac54)=\ln\frac12=-\ln2$. Also $\tanh^{-1}(\frac45)=\frac12\ln9=\ln3$.


**1.7-Y2.** $\coth^{-1}x=\tanh^{-1}(\frac1x)=\frac12\ln\left(\frac{1+\frac1x}{1-\frac1x}\right)=\frac12\ln\left(\frac{x+1}{x-1}\right)$. The ratio is positive for $|x|>1$.


**1.7-P1.** Let $y=\sinh^{-1}x$ and multiply $2x=e^y-e^{-y}$ by $e^y$. Then $(e^y-x)^2=x^2+1$. Because $e^y>0$ and $\sqrt{x^2+1}>|x|$, $e^y=x+\sqrt{x^2+1}$. Take logarithms. The domain is all real $x$.


**1.7-P2.** By the reciprocal definition, $\operatorname{cosech}^{-1}x=\sinh^{-1}(\frac1x)=\boxed{\ln\left(\frac1x+\sqrt{1+\frac1{x^2}}\right)}$. The square root exceeds $|\frac1x|$, so this expression works for both signs. For $x>0$ it simplifies to $\ln\left(\frac{1+\sqrt{1+x^2}}x\right)$, but that simplification must not be used for negative $x$.


**1.7-P3.** Let $u=\cosh x\geq1$. Factor $(3u-2)(u-2)=0$. Reject $u=\frac23$, retain $u=2$. Thus $x=\pm\ln(2+\sqrt3)$.


**1.7-P4.** Let $u=\tanh x\in(-1,1)$. Factor $(5u-2)(u+1)=0$. Reject $u=-1$. From $u=\frac25$, $x=\frac12\ln\frac73$.


**1.7-P5.** $(\sqrt{x^2+1}-x)(\sqrt{x^2+1}+x)=1$. Each factor is positive, so $\ln(\sqrt{x^2+1}-x)=-\ln(\sqrt{x^2+1}+x)$, as required.


**1.7-P6.** $\cosh^{-1}(\frac{17}8)=\ln(\frac{17+15}8)=\ln4$. Also $\sinh^{-1}(-\frac34)=-\ln2$. Their sum is $\boxed{\ln2}$.


## Lesson 1.8 — Inverse identities and mixed examination problems

**Stop and Think.** Only if both arguments are known to lie in the same one-to-one branch, for example $u,v\geq0$. In general, $\cosh u=\cosh v$ implies $u=\pm v$.


**1.8-Y1.** Let $u=\tanh^{-1}a$ and $v=\tanh^{-1}b$. The tanh addition formula gives $\tanh(u+v)=\frac{a+b}{1+ab}$. The expression on the right is in $(-1,1)$ because it equals tanh of a real argument. Apply the one-to-one inverse tanh to complete the proof.


**1.8-Y2.** Let $u=e^x>0$. Then $f(x)=\frac32u+\frac1{2u}$. Since $\left(\sqrt{\frac32u}-\sqrt{\frac1{2u}}\right)^2\geq0$, $f(x)\geq2\sqrt{\frac34}=\sqrt3$. Equality holds when $3u^2=1$, i.e. $u=\frac1{\sqrt3}$ and $x=-\frac12\ln3$. Alternatively use the discriminant to identify the least attainable level.


**1.8-P1.** **(a)** Before reflection, $\cosh x-3$ has minimum $-2$ at zero and zeros $x=\pm\ln(3+2\sqrt2)$. Reflection gives local maximum $(0,2)$ and the two sharp minima on the $x$-axis. The curve is even and grows without bound at both ends. [4]

![Model sketch.](diagrams/ans_18_p1.svg){width=74%}

**(b)** Four intersections occur precisely at levels strictly between 0 and 2: $\boxed{0<k<2}$. Endpoints give two and three roots respectively. [2]


**1.8-P2.** **(a)** Expand $1+2\sinh^2x=1+\frac{(e^x-e^{-x})^2}{2}=\frac{e^{2x}+e^{-2x}}2=\cosh2x$. [3]

**(b)** Let $u=\sinh x\in\mathbb R$. Then $6u^2-5u-2=0$, hence $u=\frac{5\pm\sqrt{73}}{12}$. For each of these real values the inverse sinh exists. Therefore $\boxed{x=\ln(u+\sqrt{u^2+1}),\ u=\frac{5\pm\sqrt{73}}{12}}$. [4]


**1.8-P3.** **(a)** Exponential form gives $7\cosh x+5\sinh x=6e^x+e^{-x}$. Multiply by $e^x>0$. [2]

**(b)** Put $u=e^x>0$. The quadratic has product of roots $\frac16>0$, so two distinct real roots have the same sign. Exactly one admissible root is possible only at a double positive root. $k^2-24=0$, so $k=\pm2\sqrt6$. The negative value gives a negative double root, leaving $\boxed{k=2\sqrt6}$. [3]

**(c)** $u=\frac{k}{12}=\frac1{\sqrt6}$, so $\boxed{x=-\frac12\ln6}$. [1]


**1.8-P4.** **(a)** $\tanh y=x$ gives $x(e^{2y}+1)=e^{2y}-1$, hence $e^{2y}=\frac{1+x}{1-x}$. Since $|x|<1$, the ratio is positive; take logarithms. [3]

**(b)** Both inverses exist if $-\frac12<t<\frac12$. Apply tanh to both sides using the addition formula, and note $\tanh(\ln3)=\frac45$:

$$\frac{3t}{1+2t^2}=\frac45\quad\Longrightarrow\quad8t^2-15t+4=0.$$

The roots are $t=\frac{15\pm\sqrt{97}}{16}$. Only the smaller one lies in $(-\frac12,\frac12)$. Since tanh is one-to-one, the answer is $\boxed{t=\frac{15-\sqrt{97}}{16}}$. [4]


**1.8-P5.** **(a)** The first curve is even with minimum $(0,2)$ and no $x$-intercepts. The second is increasing with $y$-intercept $(0,1)$ and $x$-intercept $x=-\sinh^{-1}(\frac13)$. Both are unbounded above on the right. [3]

![Model sketch.](diagrams/ans_18_p5.svg){width=74%}

**(b)** Set $u=e^x>0$. Equality gives $u+\frac1u=\frac32(u-\frac1u)+1$. Multiplying by $2u$ and collecting terms gives $u^2+2u-5=0$. Of $-1\pm\sqrt6$, only $-1+\sqrt6$ is positive. Thus exactly one intersection occurs, at $\boxed{x=\ln(\sqrt6-1)}$. [4]


**1.8-P6.** **(a)** $\cosh3x=\cosh2x\cosh x+\sinh2x\sinh x=(2\cosh^2x-1)\cosh x+2\sinh^2x\cosh x$. Replace $\sinh^2x$ by $\cosh^2x-1$ to obtain the result. [3]

**(b)** $4\cosh^3x-9\cosh x=0$. As cosh is positive, divide by cosh to get $\cosh^2x=\frac94$, so $\cosh x=\frac32$. Thus $\boxed{x=\pm\ln\left(\frac{3+\sqrt5}2\right)}$. [3]


**1.8-P7.** **(a)** $\coth x-\operatorname{cosech}x=\frac{\cosh x-1}{\sinh x}$. Set $u=\frac x2$ and use the double-angle identities to get $\frac{2\sinh^2u}{2\sinh u\cosh u}=\tanh u$. Cancellation is valid because $x\ne0$. [3]

**(b)** $\tanh(\frac x2)=-\frac23$. Then $\frac x2=\frac12\ln\frac{1-\frac23}{1+\frac23}=-\frac12\ln5$. Thus $\boxed{x=-\ln5}$, not zero. [3]


**1.8-P8.** **(a)** The range is $g(x)\geq0$. If $y=g(x)$, then $\cosh y=x+1$, so $g^{-1}(x)=\cosh x-1$ for $x\geq0$. [2]

**(b)** Apply the inverse cosh logarithmic form: $g(x)=\ln(x+1+\sqrt{(x+1)^2-1})=\ln(x+1+\sqrt{x^2+2x})$. [2]

**(c)** $x=\cosh(\ln5)-1=\frac{5+\frac15}{2}-1=\boxed{\frac85}$. [2]


**1.8-P9.** **(a)** $p=\sinh(\ln2)=\frac34$ and $q=\sinh(\ln3)=\frac43$. [2]

**(b)** Let $A=\sinh^{-1}p$, $B=\sinh^{-1}q$. Then $\cosh A=\sqrt{1+p^2}$, $\cosh B=\sqrt{1+q^2}$. The argument of the inverse on the left equals $\sinh A\cosh B+\cosh A\sinh B=\sinh(A+B)$. Since sinh is one-to-one, its inverse gives $A+B=\ln2+\ln3=\ln6$. [3]


**1.8-P10.** **(a)** Use $\cosh y=\frac1x$ with $y\geq0$. Apply the principal inverse cosh formula to obtain $y=\ln(\frac1x+\sqrt{\frac1{x^2}-1})$. Because $x>0$, this simplifies to the required expression. [3]

**(b)** Set $u=\operatorname{sech}t$, with $0<u\leq1$. The quadratic factors as $(2u-1)(u-2)=0$. Reject $u=2$, and use $u=\frac12$. The principal inverse is $\ln(2+\sqrt3)$; even symmetry gives $\boxed{t=\pm\ln(2+\sqrt3)}$. [3]

