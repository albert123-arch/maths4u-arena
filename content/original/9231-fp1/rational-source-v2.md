# Rational functions

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 1 / Chapter 02 / Review edition 2 — exam-aligned revision

A rational graph can be predicted from its algebra. Divide polynomials to expose the asymptote, use limits and signs to place branches, and differentiate only when necessary. Draw the curve after establishing its mathematical features.

| Lesson | Topic |
|---|---|
| 01 | Introduction to rational functions |
| 02 | Polynomial division and asymptotes |
| 03 | Curves with linear denominators |
| 04 | Curves with quadratic denominators |
| 05 | Finding the range of a function |
| 06 | Using graphs to solve equations and inequalities |
| 07 | Reciprocal graphs |
| 08 | Modulus graphs |
| 09 | Curves of the form $y^2=f(x)$ |
| 10 | Mixed examination problems |


::: {.keybox title="Before you begin"}
You should be able to factorise quadratics, divide polynomials, use the discriminant and differentiate basic functions using the chain and quotient rules. Review signs of factors and the two meanings of modulus.
:::

### How to use these notes

Read the theory and predict the sketch before looking at the finished graph. The practice includes proof, reverse problems, interpretation and multi-part questions: select the method rather than repeating a routine. Attempt Stop and Think and Your Turn independently. Complete the practice questions in order; use the separate solution section to check your reasoning. A 40-minute lesson can use selected examples and questions, with the rest assigned for independent practice.

### Scope and sources

Exam alignment checked against the official Cambridge 9231 syllabus (2026–2027), section 1.2, and 9231/01 Specimen Paper for 2027, Question 7 and its mark scheme. The examples and practice tasks below are original; no past-paper question is reproduced as a new authored task.

Original instructional material and original exercises prepared for Arena Maths4U. Coverage follows Cambridge 9231 (2026–2027), section 1.2, page 16. The supplied Further Pure Mathematics 1 coursebook, Chapter 2, guided topic coverage only; examples, explanations and figures are independently authored. Polynomial division, sign tables and informal limits are teaching tools, not separate formal-analysis syllabus topics.


---

## Lesson 01: Introduction to rational functions

**LESSON 01 / 10  |  LEARN**

**Learning goals.** Identify the domain, find intercepts, distinguish a vertical asymptote from a hole, and predict the behaviour on either side of a vertical asymptote.

### 1. Read the equation before drawing

A rational function is a quotient of two polynomials: $f(x)=\dfrac{P(x)}{Q(x)}$, where $Q(x)\ne0$. In this chapter the numerator and denominator have degree at most two. A denominator equal to zero tells us where the original function is undefined, not automatically where it has a vertical asymptote.

::: {.keybox title="Key idea: domain and intercepts"}
- Domain: solve $Q(x)=0$ and exclude these values.
- $x$-intercepts: solve $P(x)=0$ and check that $Q(x)\ne0$.
- $y$-intercept: calculate $f(0)$, if $0$ belongs to the domain.
:::

### Worked Example 1.1: Start from the denominator

Sketch the curve $y=\dfrac{3}{x-2}$, labelling its asymptotes and intercepts.

**Step 1.** The denominator is zero at $x=2$, so $x=2$ is excluded. The numerator is non-zero there, giving the vertical asymptote $x=2$.

**Step 2.** There are no $x$-intercepts because $3\ne0$. At $x=0$, $y=-\dfrac{3}{2}$.

**Step 3.** Choose one simple number on each side of $x=2$:

| $x$ | $1$ | $3$ |
|---|---:|---:|
| $f(x)$ | $-3$ | $3$ |

The numerator is positive everywhere, so the sign changes only at the denominator zero. As $x\to2^-$, $y\to-\infty$; as $x\to2^+$, $y\to+\infty$. As $x\to\pm\infty$, $y\to0$, giving $y=0$.

![The same equation before and after drawing the two branches.](graphs/01_basic.svg)

---

## Introduction to rational functions — Apply

**LESSON 01 / 10  |  APPLY**

### 2. What does approaching a number mean?

$x\to a^-$ means $x$ approaches $a$ from the left; $x\to a^+$ means from the right. The values $x=a-0.1$ and $x=a+0.1$ are useful checks, but the sign of the factors explains the entire interval. The symbol $\infty$ describes unbounded behaviour; it is not a number to substitute into a function.
### Worked Example 1.2: Find the features of a shifted curve

For $f(x)=\dfrac{x+3}{x-1}$, find the asymptotes and intercepts.

Rewrite $x+3=(x-1)+4$, so $f(x)=1+\dfrac{4}{x-1}$. The vertical asymptote is $x=1$; the horizontal asymptote is $y=1$. On the left the remainder is negative; on the right it is positive. The intercepts are $(-3,0)$ and $(0,-3)$.

![The remainder determines which side of the horizontal asymptote each branch occupies.](graphs/01_shift.svg)

### Worked Example 1.3: A hole is not an asymptote

For $g(x)=\dfrac{x^2-4}{x-2}$, factorise first. For $x\ne2$, $g(x)=x+2$. At $x=2$ the original expression is undefined, but $\lim_{x\to2}g(x)=4$. The graph is the line $y=x+2$ with an open point at $(2,4)$, not a vertical asymptote.

![A removable discontinuity: the open point does not belong to the graph.](graphs/01_hole.svg)

::: {.keybox title="Stop and Think"}
Which curve has a vertical asymptote at $x=2$? A: $\dfrac{x-2}{x^2-4}$; B: $\dfrac{1}{(x-2)^2}$; C: $\dfrac{x^2-4}{x-2}$.
:::

---

## Practice: Introduction to rational functions

**LESSON 01 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Sketch the curve $f(x)=\frac{5}{x + 2}$. Label the asymptotes, intercepts.

**B.** Find the domain, asymptotes and intercepts of $f(x)=\frac{2 x - 1}{x - 3}$.

### Independent practice

**1.** Sketch the curve $f(x)=\frac{-4}{x + 1}$. Label the asymptotes, intercepts.

**2.** The curve $C$ has equation $y=\dfrac{x-4}{x+2}$. Find its asymptotes. Determine the side of the horizontal asymptote on which each branch lies. Hence sketch $C$, labelling the intercepts.

**3.** A student claims that $y=\dfrac{x^2-9}{x-3}$ has a vertical asymptote at $x=3$. Explain the error, state the domain and give the coordinates of the missing point.

**4.** The function $f$ is defined by $f(x)=\dfrac{x+2}{(x-1)(x+2)}$. Explain why only one of $x=-2$ and $x=1$ is a vertical asymptote. Find the coordinates of the removable discontinuity.

**5.** Explain why $y=\dfrac{x-2}{x^2+1}$ has no vertical asymptotes. Find its horizontal asymptote and the point where it crosses that line.

**6.** The curve $y=\dfrac{x+1}{(x-2)^2}$ has a vertical asymptote at $x=2$. Determine whether each branch tends to $+\infty$ or $-\infty$ near this line. Explain your answer without differentiation.

---

## Lesson 02: Polynomial division and asymptotes

**LESSON 02 / 10  |  LEARN**

**Learning goals.** Use polynomial long division to obtain horizontal and oblique asymptotes, justify them with limits, and compare the curve with its asymptote.

### 1. Why divide?

When the numerator has degree greater than or equal to the denominator, divide the two polynomials. This produces a quotient $A(x)$ and a remainder $R(x)$ with $\deg R<\deg Q$:

$$
P(x)=A(x)Q(x)+R(x),\qquad f(x)=A(x)+\frac{R(x)}{Q(x)}.
$$

The second term tends to zero as $x\to\pm\infty$. Therefore, for a genuine non-polynomial rational function in this chapter, $y=A(x)$ describes its end behaviour.
::: {.keybox title="Key idea: compare degrees"}
| Numerator degree versus denominator degree | End asymptote |
|---|---|
| Lower | $y=0$ |
| Equal | $y=\dfrac{\text{leading numerator coefficient}}{\text{leading denominator coefficient}}$ |
| Greater by 1 | $y=mx+c$, found by division |

If the remainder is zero, the graph is the quotient polynomial, with original exclusions retained. Do not invent a distinct asymptote.
:::

### Worked Example 2.1: Polynomial long division with a linear divisor

Find the asymptotes of $f(x)=\dfrac{2x^2+x-5}{x-2}$ and determine the position of the curve relative to the oblique asymptote.

**Step 1.** Divide the leading terms, multiply back, subtract, and repeat.

$$
\begin{array}{r|rrr}
 & 2x & +5 & \\
\hline
x-2 & 2x^2 & +x & -5\\
 & 2x^2 & -4x & \\
\cline{2-4}
 & & 5x & -5\\
 & & 5x & -10\\
\cline{2-4}
 & & & 5
\end{array}
$$

The quotient is $2x+5$ and the remainder is $5$.

$$
f(x)=2x+5+\frac{5}{x-2}.
$$

**Step 2.** Since $\displaystyle\lim_{x\to\pm\infty}\big(f(x)-(2x+5)\big)=0$, the oblique asymptote is $y=2x+5$. The denominator is zero at $x=2$ with non-zero numerator, so $x=2$ is the vertical asymptote.

**Step 3.** The difference is $\dfrac{5}{x-2}$. At $x=1$ it is $-5$; at $x=3$ it is $5$. Its sign is constant on each side of $x=2$: below on the left, above on the right.

---

## Polynomial division and asymptotes — Apply

**LESSON 02 / 10  |  APPLY**

![A sloping asymptote is a line approached at large positive or negative x.](graphs/02_division.svg)

### Worked Example 2.2: A horizontal asymptote can be crossed

Determine the horizontal asymptote of $g(x)=\dfrac{2x^2+3x-1}{x^2+1}$ and find any intersection of the curve with that asymptote.

Divide: $g(x)=2+\dfrac{3x-3}{x^2+1}$. As $x\to\pm\infty$, the fraction tends to zero, so $y=2$. Since $x^2+1>0$, the difference $g(x)-2$ has the sign of $x-1$. At $x=1$, $g(1)=2$. The curve is below the asymptote when $x<1$ and above it when $x>1$.

![The curve crosses the horizontal asymptote at (1, 2).](graphs/02_cross.svg)

### Worked Example 2.3: A proper fraction needs no division

For $h(x)=\dfrac{2x-1}{x^2+4}$, the denominator has higher degree and no real zeros. Divide top and bottom by $x^2$ (for large non-zero $x$):

$$
h(x)=\frac{\dfrac{2}{x}-\dfrac{1}{x^2}}{1+\dfrac{4}{x^2}}\longrightarrow0.
$$

There is no vertical asymptote. The curve approaches $y=0$ from below on the left and above on the right.

![Proper rational function with no vertical asymptotes.](graphs/02_proper.svg)

::: {.keybox title="Stop and Think"}
For $f(x)=\dfrac{x^2+4}{x+1}$, which is the oblique asymptote? A: $y=x$; B: $y=x-1$; C: $y=x+1$.
:::

::: {.tipbox title="Common mistake"}
Do not use $f(100)$ as the equation of an asymptote. Use division and the limit of the remainder. Test values help establish signs, not exact asymptote equations.
:::

---

## Practice: Polynomial division and asymptotes

**LESSON 02 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Use polynomial division to rewrite $f(x)=\frac{3 x^{2} - 2 x + 1}{x + 2}$. State the asymptotes and determine whether the curve crosses its non-vertical asymptote.

**B.** Use polynomial division to rewrite $f(x)=\frac{4 x^{2} + x - 2}{2 x^{2} + 3}$. State the asymptotes and determine whether the curve crosses its non-vertical asymptote.

### Independent practice

**1.** Use polynomial division to rewrite $f(x)=\frac{5 x - 3}{2 x + 1}$. State the asymptotes and determine whether the curve crosses its non-vertical asymptote.

**2.** Show that the curve $C:y=\dfrac{x^2+2x+7}{x-3}$ has oblique asymptote $y=x+5$. Determine whether $C$ can meet this line and state which branch lies above it.

**3.** The curve $y=\dfrac{2x^2+ax+1}{2x+3}$ has oblique asymptote $y=x-4$. Find the constant $a$ and the equation of the vertical asymptote. Express $y$ in the form $x-4+\dfrac{c}{2x+3}$.

**4.** The curve $C$ is given by $y=\dfrac{3x^2+2x+4}{x^2+2}$. Find the equation of its asymptote. Prove that $C$ meets this line at exactly one point and give its coordinates.

**5.** A curve has equation $y=\dfrac{x-4}{x^2+9}$. Without carrying out long division, justify the equations of any asymptotes and determine the point where the curve crosses its horizontal asymptote.

**6.** Given $y=\dfrac{2x^2+x-1}{x^2-4}$, show that $y-2=\dfrac{x+7}{x^2-4}$. Hence determine the intervals on which the curve lies above the horizontal asymptote.

---

## Lesson 03: Curves with linear denominators

**LESSON 03 / 10  |  LEARN**

**Learning goals.** Sketch complete rational curves with one vertical asymptote; find stationary points using differentiation and determine whether each is a maximum or minimum.

### 1. The full sketching routine

Read the command word carefully. A request to show a gradient bound is a proof, not just a derivative calculation; a request to sketch requires the shape and labelled features. If a later part asks for an inequality or number of solutions, reuse the curve instead of starting an unrelated calculation.

::: {.keybox title="Key idea: sketch in a fixed order"}
1. Write the domain and find all asymptotes.
2. Find axis intercepts. Look for any intersection with the end asymptote.
3. Use the remainder or a sign table to locate each branch. Use one-sided limits at poles.
4. Differentiate and solve $\dfrac{\mathrm{d}y}{\mathrm{d}x}=0$ in the domain. Check the derivative sign on either side.
5. Draw smooth branches. Label all requested features.
:::

### Worked Example 3.1: Two stationary points

Sketch $y=\dfrac{x^2-2x+5}{x-1}$.

**Step 1. Divide and find the asymptotes.**

$$
y=x-1+\frac{4}{x-1}.
$$

Thus $x=1$ and $y=x-1$ are the asymptotes. The left branch is below the oblique line; the right branch is above it. At $x\to1^-$, $y\to-\infty$ and at $x\to1^+$, $y\to+\infty$.

**Step 2. Find the intercepts.** The numerator is $(x-1)^2+4>0$, so there are no $x$-intercepts. At $x=0$, $y=-5$.

**Step 3. Differentiate.**

$$
\frac{\mathrm{d}y}{\mathrm{d}x}=1-\frac{4}{(x-1)^2}=0
\quad\Rightarrow\quad(x-1)^2=4.
$$

Hence $x=-1$ or $x=3$. Substituting gives $(-1,-4)$ and $(3,4)$.

| Interval | $(-\infty,-1)$ | $(-1,1)$ | $(1,3)$ | $(3,\infty)$ |
|---|:---:|:---:|:---:|:---:|
| Sign of $f'(x)$ | + | - | - | + |

The first is a local maximum; the second is a local minimum. The vertical asymptote separates the branches.

![The derivative signs establish the maximum and minimum; the remainder locates the branches.](graphs/03_two.svg)

---

## Curves with linear denominators — Apply

**LESSON 03 / 10  |  APPLY**

### Worked Example 3.2: No stationary points

Sketch $y=\dfrac{x^2-4x+1}{x-2}$.

**Step 1.** Division gives $y=x-2-\dfrac{3}{x-2}$. The asymptotes are $x=2$ and $y=x-2$. The left branch is above the oblique line; the right branch is below. At $x\to2^-$ the function tends to $+\infty$, and at $x\to2^+$ it tends to $-\infty$.

**Step 2.** Set the numerator to zero: $(x-2)^2=3$. The $x$-intercepts are $(2-\sqrt3,0)$ and $(2+\sqrt3,0)$; the $y$-intercept is $\left(0,-\dfrac12\right)$.

**Step 3.** Differentiate the divided form:

$$
y'=1+\frac{3}{(x-2)^2}>0\quad(x\ne2).
$$

There are no stationary points. Each branch is strictly increasing on its own interval.

![Increasing on each side of x = 2; not increasing across the excluded point.](graphs/03_none.svg)

### Worked Example 3.3: Linear over linear

For $h(x)=\dfrac{3x-2}{2x+4}$, divide to obtain

$$
h(x)=\frac32-\frac{4}{x+2}.
$$

Asymptotes: $x=-2$ and $y=\dfrac32$. The derivative $h'(x)=\dfrac{4}{(x+2)^2}>0$, so both branches increase. The intercepts are $\left(\dfrac23,0\right)$ and $\left(0,-\dfrac12\right)$.

![The horizontal asymptote is approached from opposite sides.](graphs/03_linear.svg)

::: {.keybox title="Stop and Think"}
For $f(x)=x+2-\dfrac{5}{x-1}$, can the curve have a stationary point? Explain using a derivative.
:::

::: {.tipbox title="Exam tip"}
Differentiate the divided form when it is simpler. A stationary point is a point in the domain; an excluded x-value can never be one.
:::

---

## Practice: Curves with linear denominators

**LESSON 03 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Sketch the curve $f(x)=\frac{x^{2} + 9}{x}$. Label the asymptotes, intercepts, and any stationary points.

**B.** Sketch the curve $f(x)=\frac{x^{2} - 5 x + 4}{x - 2}$. Label the asymptotes, intercepts, and any stationary points.

### Independent practice

**1.** Sketch the curve $f(x)=\frac{x^{2} + 2 x + 5}{x + 1}$. Label the asymptotes, intercepts, and any stationary points.

**2.** The curve $C$ has equation $y=\dfrac{x^2-4}{x-1}$. Show that the gradient is greater than 1 at every point of $C$. Find the asymptotes and use the result to sketch $C$.

**3.** For the curve $y=\dfrac{2x^2-3x+5}{2x-1}$, show that there are exactly two stationary points. Find their coordinates, and sketch the curve showing the asymptotes.

**4.** The curve $y=\dfrac{x^2-6x+6}{x-3}$ meets the x-axis twice. Show that it has no stationary points. Explain how the two crossings are possible and sketch the curve.

**5.** A curve with equation $y=\dfrac{4x+5}{2x-3}$ has one vertical and one horizontal asymptote. Find their equations, and show that the curve has no turning points.

**6.** The curve $C:y=\dfrac{-x^2+3x+2}{x+1}$ has a descending oblique asymptote. Obtain its equation. Show that the gradient of $C$ is greater than $-1$ at all its points, and determine its stationary points.

---

## Lesson 04: Curves with quadratic denominators

**LESSON 04 / 10  |  LEARN**

**Learning goals.** Handle two distinct roots, repeated roots and no real roots in a denominator; use limits and the quotient rule to determine the shape.

### 1. The denominator tells you where to split the graph

A branch is determined by more than the asymptotes: locate the intercepts, use a test value between adjacent zeros and poles, and determine how the derivative behaves. When numerator and denominator have equal degree, also solve $f(x)=L$ for possible crossings of the horizontal asymptote $y=L$.

For a quadratic denominator, factorise if possible or use the discriminant. After checking common factors, distinct real roots give two vertical asymptotes; a repeated real root gives one; no real roots means no vertical asymptote. Use a test number in every interval between critical values. A simple factor changes sign; a squared factor does not.

### Worked Example 4.1: Two vertical asymptotes, no stationary points

Sketch $f(x)=\dfrac{x+1}{(x-1)(x+2)}$.

**Step 1.** Domain: $x\ne-2,1$. Vertical asymptotes: $x=-2$ and $x=1$. The horizontal asymptote is $y=0$. Intercepts: $(-1,0)$ and $\left(0,-\dfrac12\right)$.

**Step 2.** Use the signs of the numerator and denominator. Split at the numerator zero as well as the poles.

| Interval | Test value | Sign |
|---|---:|:---:|
| $(-\infty,-2)$ | $-3$ | - |
| $(-2,-1)$ | $- \frac{3}{2}$ | + |
| $(-1,1)$ | $0$ | - |
| $(1,\infty)$ | $2$ | + |

For example, just to the right of $x=-2$, both numerator and denominator are negative, so the function tends to $+\infty$. The other limits follow from the same sign table.

**Step 3.** Apply the quotient rule:

$$
f'(x)=\frac{(x^2+x-2)-(x+1)(2x+1)}{(x^2+x-2)^2}
=\frac{-(x^2+2x+3)}{(x^2+x-2)^2}<0.
$$

The numerator of the derivative is $-[(x+1)^2+2]$. Every branch is decreasing; there are no stationary points.

![No branch may cross a vertical asymptote. The central branch crosses the x-axis.](graphs/04_distinct.svg)

---

## Curves with quadratic denominators — Apply 1

**LESSON 04 / 10  |  APPLY 1**

### Worked Example 4.2: A central branch with a turning point

Sketch $y=\dfrac{4}{x^2-4}$. The vertical asymptotes are $x=\pm2$, and the horizontal asymptote is $y=0$. The curve is positive for $|x|>2$, negative for $|x|<2$, and has $y$-intercept $(0,-1)$. It has no $x$-intercept.

$$
y'=\frac{-8x}{(x^2-4)^2}=0\quad\Rightarrow\quad x=0.
$$

The derivative is positive for $x<0$, negative for $x>0$ wherever defined. Thus $(0,-1)$ is a local maximum.

![The negative middle branch has a maximum; the outer branches approach zero from above.](graphs/04_center.svg)

### Worked Example 4.3: A repeated denominator root

For $y=\dfrac{x+1}{(x-2)^2}$, the asymptotes are $x=2$ and $y=0$. Near $x=2$ the numerator is positive and the denominator is positive on both sides, so both one-sided limits are $+\infty$. The zero is $x=-1$ and $y(0)=\dfrac14$.

$$
y'=\frac{-x-4}{(x-2)^3}=0\quad\Rightarrow\quad x=-4.
$$

The derivative is negative before $-4$ and positive between $-4$ and $2$, so $\left(-4,-\dfrac1{12}\right)$ is a local minimum. There is no stationary point on the right branch.

![Both sides of the repeated pole go upwards; the shallow minimum is on the left.](graphs/04_repeat.svg)

::: {.tipbox title="Common mistake"}
Opposite signs on the two sides of a pole are not guaranteed. Check the signs of the non-zero factors and the multiplicity of the denominator zero.
:::

---

## Curves with quadratic denominators — Apply 2

**LESSON 04 / 10  |  APPLY 2**

### 2. Other important quadratic denominator shapes

### Worked Example 4.4: No vertical asymptote

Sketch $y=\dfrac{2x}{x^2+4}$. Since $x^2+4>0$, the domain is all real numbers; the only asymptote is $y=0$. The origin is the only intercept. The sign of $y$ is the sign of $x$.

$$
y'=\frac{8-2x^2}{(x^2+4)^2}=0
\quad\Rightarrow\quad x=\pm2.
$$

The derivative sign is negative, positive, negative across the critical values. The local minimum is $\left(-2,-\dfrac12\right)$ and the local maximum is $\left(2,\dfrac12\right)$. The graph is continuous and approaches zero at both ends.

![A quadratic denominator without real zeros produces no vertical asymptote.](graphs/04_nopole.svg)

### Worked Example 4.5: Equal degrees, two poles

For $y=\dfrac{x^2+2}{x^2-1}$, divide to obtain $y=1+\dfrac{3}{x^2-1}$. There are vertical asymptotes at $x=\pm1$ and a horizontal asymptote $y=1$. Outside the poles the curve is above $y=1$; inside it is below. The numerator has no real zero. The derivative is $\dfrac{-6x}{(x^2-1)^2}$, so $(0,-2)$ is a local maximum.

![Equal-degree rational function; the centre and outer branches lie on different sides of y = 1.](graphs/04_equal.svg)

::: {.keybox title="Stop and Think"}
For $f(x)=\dfrac{1}{(x+1)^2}$, what are the two limits as $x$ approaches $-1$? A: both $+\infty$; B: opposite signs; C: both $-\infty$.
:::

---

## Practice: Curves with quadratic denominators

**LESSON 04 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Sketch the curve $f(x)=\frac{3}{x^{2} - 9}$. Label the asymptotes, intercepts, and any stationary points.

**B.** Sketch the curve $f(x)=\frac{x - 1}{x^{2} + 1}$. Label the asymptotes, intercepts, and any stationary points.

### Independent practice

**1.** The curve $C$ has equation $y=\dfrac{x}{(x-2)(x+3)}$. Prove that the gradient is negative at all points of $C$. Hence sketch it, labelling the axes intersections and asymptotes.

**2.** The function $f(x)=\dfrac{x^2+1}{x^2-4}$ is even. State its asymptotes, determine the stationary point and explain why the middle branch has no x-intercept. Sketch $y=f(x)$.

**3.** Given $y=\dfrac{x+3}{(x+1)^2}$, show that the branches approach $+\infty$ on both sides of the vertical asymptote. Find the stationary point and sketch the curve.

**4.** The curve $C$ has equation $y=\dfrac{3x}{x^2+9}$. Show that $-\dfrac12\leq y\leq\dfrac12$. Find where equality occurs and sketch $C$.

**5.** The curve $y=\dfrac{x^2-1}{x^2+4}$ has no vertical asymptotes. Justify this statement. Show that the horizontal asymptote is never met, find the minimum point and sketch the curve.

**6.** The curve $C$ is defined by $y=\dfrac{x^2+x+2}{x^2-1}$. Find the point where it crosses the horizontal asymptote. Determine the number of stationary points and sketch $C$.

---

## Lesson 05: Finding the range of a function

**LESSON 05 / 10  |  LEARN**

**Learning goals.** Find all possible y-values using the discriminant, differentiation and limits; check the case in which an equation in x becomes linear.

### 1. Range is about horizontal lines

A number $k$ is in the range if the horizontal line $y=k$ meets the curve at at least one allowed $x$. To test this algebraically, rearrange $y=f(x)$ into an equation in $x$. If it is quadratic, it has a real solution exactly when the discriminant is non-negative. Always check the original domain and whether the coefficient of $x^2$ has become zero.

::: {.keybox title="Key idea: discriminant method"}
For $y=\dfrac{ax^2+bx+c}{dx^2+ex+f}$, rearrange:

$$
(dy-a)x^2+(ey-b)x+(fy-c)=0.
$$

If $dy-a\ne0$, require $(ey-b)^2-4(dy-a)(fy-c)\geq0$. If $dy-a=0$, solve the remaining linear or constant equation separately. Exclude solutions outside the original domain.
:::

### Worked Example 5.1: A range with a gap

Find the range of $y=\dfrac{x^2+4}{x}$.

**Step 1.** With $x\ne0$, multiply by $x$ and rearrange:

$$
x^2-yx+4=0.
$$

**Step 2.** For at least one real $x$, require $\Delta=y^2-16\geq0$. Therefore $y\leq-4$ or $y\geq4$. Neither root of the quadratic can equal zero because its constant term is 4.

**Step 3.** Include both endpoints: when $y=-4$, $x=-2$; when $y=4$, $x=2$. Hence the range is

$$
\boxed{(-\infty,-4]\cup[4,\infty)}.
$$

The same conclusion follows from $y'=1-\dfrac{4}{x^2}=0$: the left branch has a maximum $-4$ and the right branch a minimum $4$.

![No point of the curve has a y-value strictly between -4 and 4.](graphs/05_gap.svg)

---

## Finding the range of a function — Apply 1

**LESSON 05 / 10  |  APPLY 1**

### Worked Example 5.2: Do not forget the degenerate quadratic

Find the range of $y=\dfrac{x^2+2x+3}{x^2+1}$.

**Step 1.** The denominator is positive. Rearrange:

$$
(y-1)x^2-2x+y-3=0.
$$

**Step 2.** If $y\ne1$, require

$$
\Delta=4-4(y-1)(y-3)=4(-y^2+4y-2)\geq0.
$$

This is equivalent to $(y-2)^2\leq2$, so $2-\sqrt2\leq y\leq2+\sqrt2$.

**Step 3.** Check $y=1$ separately: $-2x-2=0$ gives $x=-1$, so the asymptote level is attained. The endpoints are allowed (the discriminant is zero).

$$
\boxed{2-\sqrt2\leq y\leq 2+\sqrt2}
$$

![The horizontal asymptote y = 1 is crossed; its level is included in the range.](graphs/05_degenerate.svg)

### Worked Example 5.3: An endpoint that is not attained

Find the range of $h(x)=\dfrac{x^2+1}{x^2+2}=1-\dfrac{1}{x^2+2}$. Since $x^2+2\geq2$, the subtracted fraction satisfies $0<\dfrac1{x^2+2}\leq\dfrac12$. Therefore $\dfrac12\leq h(x)<1$. The value $\dfrac12$ occurs at $x=0$; $1$ is never attained.

![An asymptote level is excluded only when the curve never reaches it.](graphs/05_endpoint.svg)

::: {.keybox title="Stop and Think"}
The discriminant method gives $y(y-2)\leq0$ for a rational function. Can we immediately conclude that $0\leq y\leq2$?
:::

---

## Finding the range of a function — Apply 2

**LESSON 05 / 10  |  APPLY 2**

### Proving a stated bound

An examination question may give a bound rather than ask directly for a range. For instance, show that every point of $C:y=\dfrac{2x^2+2x+1}{x^2+1}$ satisfies $y\leq\dfrac{3+\sqrt5}{2}$.

Rearranging the curve equation gives $(y-2)x^2-2x+y-1=0$. For a real $x$ with $y\ne2$,

$$ \Delta=4-4(y-2)(y-1)\geq0. $$

Therefore $y^2-3y+1\leq0$, so

$$ \dfrac{3-\sqrt5}{2}\leq y\leq\dfrac{3+\sqrt5}{2}. $$

For $y=2$ the equation is linear, with $x=\dfrac12$; this value also satisfies the stated bound. The argument proves the upper bound. The discriminant is zero at its two boundary values, so both are attainable (the denominator is always positive).

If the question only asks you to show an inequality in $y$, a complete discriminant argument can be more efficient than calculating stationary points. If it asks for their coordinates, continue with differentiation or use the repeated root at a boundary when justified.

---

## Finding the range of a function — Apply 3

**LESSON 05 / 10  |  APPLY 3**

### Worked Example 5.4: Use a simple bound instead of a discriminant

For $y=\dfrac1{x^2+4}$, note that $x^2+4\geq4$. Thus $0<y\leq\dfrac14$. Equality at the upper endpoint occurs at $x=0$. As $x\to\pm\infty$, $y\to0^+$ but $y$ never equals zero.

If you use the discriminant, $yx^2+4y-1=0$ has $\Delta=-4y(4y-1)\geq0$. This suggests $0\leq y\leq\dfrac14$, but $y=0$ gives $-1=0$, so it must be removed.

![The maximum is attained; the lower bound is approached but never attained.](graphs/05_bound.svg)

::: {.tipbox title="Exam tip"}
If a question says ``show that the set of possible values is ...'', make both directions clear: the discriminant condition is necessary for a real solution, and it is sufficient once the degenerate case and excluded x-values have been checked.
:::

---

## Practice: Finding the range of a function

**LESSON 05 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Find the exact range of $f(x)=\frac{x^{2} + 9}{x}$.

**B.** Find the exact range of $f(x)=\frac{2}{x^{2} + 2}$.

### Independent practice

**1.** Find the exact range of $f(x)=\frac{3 x - 2}{x + 1}$.

**2.** Show that the equation $\dfrac{x^2-4}{x}=k$ has two distinct real solutions for every real constant $k$. Deduce the range of the function.

**3.** The curve $C:y=\dfrac{x^2+2x+2}{x^2+1}$ satisfies $y\leq\dfrac{3+\sqrt5}{2}$. Prove this statement using a discriminant. Find the exact lower bound and determine whether both bounds are attained.

**4.** For $f(x)=\dfrac{2x^2+1}{x^2+1}$, show that $1\leq f(x)<2$. Explain which endpoint can be attained and give the range.

**5.** Given $f(x)=\dfrac{x}{x^2+1}$, find the exact range and deduce the number of distinct real solutions of $f(x)=k$ as $k$ varies.

**6.** The curve $C$ has equation $y=\dfrac{x^2+2x+5}{x-1}$. Show that no points of $C$ have $4-4\sqrt2<y<4+4\sqrt2$. Find the coordinates of the points at which equality is attained at the two boundary levels.

---

## Lesson 06: Using graphs to solve equations and inequalities

**LESSON 06 / 10  |  LEARN**

**Learning goals.** Use the shape of a curve to determine the exact set of solutions to an equation or inequality. Find exact intersection coordinates algebraically; use the sketch to decide which intervals satisfy the condition. Recognise when a horizontal level meets a curve zero, one, two or more times.

### 1. An inequality asks for part of a curve

When a question asks for the values of $x$ for which $f(x)>k$, imagine drawing the horizontal line $y=k$ across the curve $C:y=f(x)$. The required values are the $x$-coordinates of the portions of $C$ above that line. For $f(x)<k$, look below the line. For $f(x)=k$, count or find its intersections.

::: {.keybox title="Key idea: sketch first, then read the intervals"}
1. Establish the significant features of $C$ and draw its branches. Reuse the sketch if an earlier part has already asked for it.
2. Draw $y=k$ and solve $f(x)=k$ to obtain exact crossing values. Identify vertical asymptotes and any excluded $x$-values too.
3. Mark the crossings on the sketch. Read the portions of the curve that are above or below the level, projecting them onto the $x$-axis.
4. Include a crossing value only for $\leq$ or $\geq$. Never include an undefined point. Check the chosen intervals with simple test values if necessary.
:::

### Worked Example 6.1: Two separate intervals on a curve

The curve $C$ has equation

$$ y=\dfrac{x+1}{x^2-4}. $$

(a) Sketch $C$, showing its asymptotes and intersections with the axes.

(b) Find the exact set of values of $x$ for which $y>1$.

**(a) Establish the shape.** Since $x^2-4=(x-2)(x+2)$, the vertical asymptotes are $x=-2$ and $x=2$. The horizontal asymptote is $y=0$. The intercepts are $(-1,0)$ and $\left(0,-\dfrac14\right)$.

The derivative is

$$ \dfrac{\mathrm{d}y}{\mathrm{d}x}=-\dfrac{x^2+2x+4}{(x^2-4)^2}=-\dfrac{(x+1)^2+3}{(x^2-4)^2}<0. $$

Each branch is decreasing. By testing $x=-3,-1.5,0,3$ in the relevant intervals, or by inspecting the factor signs, we get the branch directions: from $0^-$ to $-\infty$ on the left, from $+\infty$ to $-\infty$ in the centre, and from $+\infty$ to $0^+$ on the right.

![Step 1: use the asymptotes, intercepts and derivative to sketch C.](graphs/v2_06a_base.svg)

---

## Using graphs to solve equations and inequalities — Apply 1

**LESSON 06 / 10  |  APPLY**

**(b) Find the crossing values.** Add the horizontal line $y=1$. It crosses the central and right-hand branches. To label those points exactly,

$$ \begin{aligned} \dfrac{x+1}{x^2-4}&=1\\ x+1&=x^2-4\\ x^2-x-5&=0\\ x&=\dfrac{1\pm\sqrt{21}}{2}. \end{aligned} $$

Write $a=\dfrac{1-\sqrt{21}}2$ and $b=\dfrac{1+\sqrt{21}}2$. Notice that $-2<a<-1$ and $b>2$. The vertical asymptotes divide the graph into three branches, so the region above $y=1$ is not simply the interval between the two roots.

![Step 2: the shaded bands mark the x-values where C is above y = 1.](graphs/v2_06a_level.svg)

Reading the graph, we obtain

$$ \boxed{-2<x<\dfrac{1-\sqrt{21}}2\quad\text{or}\quad 2<x<\dfrac{1+\sqrt{21}}2.} $$

**Algebraic check.** Subtracting 1 gives

$$ f(x)-1=\dfrac{-(x^2-x-5)}{(x-2)(x+2)}. $$

The four critical values in increasing order are $-2,a,2,b$. The signs are $-,+,-,+,-$, which confirms the intervals. This is a useful check, not a replacement for a requested sketch.

::: {.tipbox title="Common mistake"}
When solving an equality you may multiply by the denominator, provided it is non-zero. When solving an inequality directly, multiplying by a negative denominator reverses the inequality. To avoid this problem, use the equality for the exact boundaries and the graph for the intervals.
:::

---

## Using graphs to solve equations and inequalities — Apply 2

**LESSON 06 / 10  |  APPLY**

### Worked Example 6.2: A tangent level and a level with two intersections

The curve $C$ is given by $y=\dfrac{x^2+4}{x}$. Find the equations of the asymptotes and the coordinates of the stationary points. Hence find the values of $x$ for which $y\geq5$.

**Sketch.** Division gives $y=x+\dfrac4x$, with asymptotes $x=0$ and $y=x$. The remainder is negative on the left and positive on the right. Solving

$$ \dfrac{\mathrm{d}y}{\mathrm{d}x}=1-\dfrac4{x^2}=0 $$

gives a local maximum $(-2,-4)$ and a local minimum $(2,4)$. There are no axis intercepts.

**Read the graph.** Draw $y=5$. To find its two exact crossings, solve

$$ \dfrac{x^2+4}{x}=5\quad\Longrightarrow\quad (x-1)(x-4)=0. $$

![The right-hand branch dips below y = 5 between the two crossings.](graphs/v2_06b.svg)

Only the right-hand branch reaches $y=5$. The graph is above or on the line from the pole to $x=1$, and again from $x=4$ onwards. Hence

$$ \boxed{0<x\leq1\quad\text{or}\quad x\geq4.} $$

**Further reasoning.** The minimum of the right branch is $4$. Thus, for $0<k<4$, the equation $f(x)=k$ has no real solutions; for $k=4$ it has exactly one; for $k>4$ it has two. The negative branch gives corresponding results for negative $k$. This is an exam skill: use a range or a sketch to determine the number of solutions without solving each equation.

::: {.keybox title="Stop and Think"}
For the same curve, how many distinct real solutions does $f(x)=3$ have? What about $f(x)=-4$ and $f(x)=-6$? Explain using the sketch rather than solving the three equations.
:::

---

## Using graphs to solve equations and inequalities — Apply 3

**LESSON 06 / 10  |  APPLY**

### Worked Example 6.3: A level that is also an asymptote

The curve $C$ has equation $y=\dfrac{2x^2+x-1}{x^2+1}$.

(a) Find the equation of the horizontal asymptote and the coordinates of the point where $C$ meets it.

(b) Hence find the set of values of $x$ for which $y<2$.

Polynomial division gives

$$ y=2+\dfrac{x-3}{x^2+1}. $$

There are no vertical asymptotes because $x^2+1>0$. The horizontal asymptote is $y=2$. The remainder is zero only at $x=3$, so the curve meets the asymptote at $(3,2)$.

For all real $x$, the denominator is positive. At $x=0$, $y=-1<2$; at $x=4$, $y=2+\dfrac1{17}>2$. The remainder can change sign only at $x=3$. Thus the entire left portion is below the horizontal asymptote, and the right portion is above it.

![A horizontal asymptote may be crossed. Only the left portion is below y = 2.](graphs/v2_06c.svg)

The required set is $\boxed{x<3}$. There is no need to calculate stationary points when the question only asks for this comparison.

::: {.tipbox title="Exam tip"}
Use exact inequalities such as $a<x\leq b$ and join disjoint intervals with **or**. If a question uses “hence”, make the connection to the earlier sketch or result explicit. Do not rely on a calculator graph to read exact endpoints.
:::

---

## Practice: Using graphs to solve equations and inequalities

**LESSON 06 / 10  |  PRACTISE**

Sketch before selecting intervals. Find exact boundaries algebraically. All questions are original; marks are indicative practice marks, not official Cambridge allocations.

### Your Turn

**A.** The curve $C$ has equation $y=\dfrac{2x+1}{x-2}$. Sketch $C$ and hence find the set of values of $x$ for which $y>1$.

**B.** Given $f(x)=\dfrac{x^2-4}{x^2-9}$, find its asymptotes and stationary point. Sketch $y=f(x)$ and hence determine the values of $x$ for which $f(x)\leq0$.

### Independent practice

**1.** The curve $C$ has equation $y=\dfrac{x-3}{x+2}$. State its asymptotes and determine the coordinates where it meets the axes. Hence, or otherwise, find the values of $x$ for which $y>0$. [5]

**2.** A curve has equation $y=\dfrac{x^2+9}{x}$. Show that the right-hand branch has a minimum at $(3,6)$. Sketch the curve and deduce the number of real solutions to $x^2+9=kx$ for (i) $k=5$, (ii) $k=6$, (iii) $k=8$. [7]

**3.** The curve $C$ has equation $y=\dfrac{x^2-1}{x-3}$. Find the asymptotes and the intercepts. Obtain a sketch of $C$ and use it to find the set of values of $x$ for which $y\geq0$. [7]

**4.** The curve $C$ is given by $y=\dfrac{x+2}{(x-1)(x+3)}$. Find the exact coordinates of its intersections with $y=1$. Using a sketch of $C$, find the intervals on which the curve lies above this line. [8]

**5.** Given $f(x)=\dfrac{x^2+1}{x^2-4}$, sketch $y=f(x)$, stating its asymptotes and stationary point. Find the exact set of values of $x$ for which $1<f(x)\leq2$. [7]

**6.** The curve $y=\dfrac{x-1}{(x+2)^2}$ has a vertical asymptote at $x=-2$. Explain why the graph approaches the same infinity on both sides of this asymptote. Sketch the curve and determine all values of $x$ for which $y\leq0$. [6]

---

## Lesson 07: Reciprocal graphs

**LESSON 07 / 10  |  LEARN**

**Learning goals.** Construct the reciprocal of a known function, transform zeros and asymptotes, and track the original domain and the values +1 and -1.

### 1. Reciprocal means change the y-coordinate

From a point $(x,a)$ on $y=f(x)$ with $a\ne0$, the reciprocal graph contains $(x,\dfrac1a)$. The x-coordinate does not change. Positive values remain positive; negative values remain negative. Points where $f(x)=1$ or $f(x)=-1$ are unchanged.

::: {.keybox title="Key idea: how the reciprocal behaves"}
| Behaviour of $f(x)$ | Behaviour of $\dfrac1{f(x)}$ |
|---|---|
| $f(x)\to0^+$ | tends to $+\infty$ |
| $f(x)\to0^-$ | tends to $-\infty$ |
| $f(x)\to\pm\infty$ | tends to $0$ from the same sign |
| $f(x)\to L\ne0$ | tends to $\dfrac1L$ |

The reciprocal is defined only where $f$ is defined and non-zero. Where differentiable, $g'(x)=-\dfrac{f'(x)}{[f(x)]^2}$; maximum and minimum behaviour is reversed at allowed stationary points.
:::

### Worked Example 7.1: Reciprocal of a quadratic

Given $f(x)=x^2-4x+3$, sketch $y=\dfrac1{f(x)}$.

**Step 1.** Factorise $f(x)=(x-1)(x-3)$. The zeros become vertical asymptotes at $x=1,3$. As $x\to\pm\infty$, $f(x)\to+\infty$, so the new horizontal asymptote is $y=0$.

**Step 2.** The reciprocal has the same sign as $f$, positive outside $(1,3)$ and negative inside. There is no x-intercept. The y-intercept is $\left(0,\dfrac13\right)$.

**Step 3.** The minimum of $f$ is $(2,-1)$, so the reciprocal has a local maximum at $(2,-1)$. Use the signs of $f$ to determine the one-sided limits at the two zeros.

![The zeros of the original graph turn into vertical asymptotes.](graphs/07_quad.svg)

---

## Reciprocal graphs — Apply

**LESSON 07 / 10  |  APPLY**

### Worked Example 7.2: Reciprocal of a rational function

Let $f(x)=\dfrac{x+2}{x-1}$. Construct the reciprocal.

For allowed $x$, $g(x)=\dfrac{x-1}{x+2}$. The original zero $x=-2$ becomes a vertical asymptote. The horizontal asymptote of $f$ is $y=1$, so that of $g$ is also $y=1$. The y-intercept is $\left(0,-\dfrac12\right)$.

At $x=1$, the original $f$ is undefined, so the literal reciprocal $\dfrac1{f(x)}$ is also undefined. The simplified expression approaches zero there. Mark an open point at $(1,0)$ if retaining the original domain.

![An original pole may become a removable hole. The simplified formula would extend the curve to (1,0).](graphs/07_hole.svg)

::: {.tipbox title="Exam tip"}
Distinguish the literal reciprocal of a given function from the extended, simplified formula. State the original domain restriction explicitly; if a question defines the new curve by the simplified expression, use its stated domain.
:::

### Worked Example 7.3: A zero horizontal asymptote may become an oblique one

For $f(x)=\dfrac{x+1}{x^2+4}$, the reciprocal is

$$
\frac{x^2+4}{x+1}=x-1+\frac{5}{x+1}.
$$

So the new asymptotes are $x=-1$ and $y=x-1$. The original tends to zero from opposite signs; the reciprocal becomes unbounded with those signs. Use division instead of assuming the new horizontal asymptote is $y=0$.

![The behaviour at infinity is transformed, not merely reflected.](graphs/07_oblique.svg)

::: {.keybox title="Stop and Think"}
A graph has a point $(4,-2)$. What point is on its reciprocal graph? A: $(4,2)$; B: $\left(4,-\dfrac12\right)$; C: $\left(-\dfrac12,4\right)$.
:::

---

## Reciprocal graphs — Equations from a sketch

**LESSON 07 / 10  |  APPLY**

### Worked Example 7.4: Use the reciprocal to count intersections

Let $f(x)=x^2-4x+3=(x-2)^2-1$. Using the sketch of $g(x)=\dfrac1{f(x)}$ from Example 7.1, determine the number of real solutions of $g(x)=k$ for all real $k$.

![The horizontal line y = k may meet the positive outer branches or the negative central branch.](graphs/v2_07_level.svg)

The two outer branches take every positive value exactly once each. The central branch has maximum $-1$ at $x=2$ and tends to $-\infty$ at both ends. No point of the reciprocal has y-coordinate 0.

| Value of $k$ | Number of distinct solutions |
|---|---:|
| $k>0$ | 2 |
| $-1<k\leq0$ | 0 |
| $k=-1$ | 1 |
| $k<-1$ | 2 |

For example, the horizontal line $y=-2$ meets the central branch twice. To find the exact values, solve $f(x)=-\dfrac12$:

$$ (x-2)^2=\dfrac12\quad\Longrightarrow\quad x=2\pm\dfrac{\sqrt2}{2}. $$

---

## Practice: Reciprocal graphs

**LESSON 07 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Given $f(x)=x^{2} - 9$, sketch $y=\frac{1}{f(x)}$, marking asymptotes and intercepts.

**B.** Given $f(x)=x^{2} + 2 x + 5$, sketch $y=\frac{1}{f(x)}$, marking asymptotes and intercepts.

### Independent practice

**1.** Let $f(x)=x^2-x-6$. Sketch $y=f(x)$ and hence sketch its reciprocal. Find the exact x-coordinates where the reciprocal meets the line $y=1$.

**2.** Given $f(x)=(x+2)^2$, explain why both sides of the vertical asymptote of its reciprocal approach the same infinity. Sketch the reciprocal and state its range.

**3.** Given $f(x)=\dfrac{x-3}{x+2}$, a student writes $\dfrac1{f(x)}=\dfrac{x+2}{x-3}$. State the domain of the literal reciprocal and explain the effect of the original vertical asymptote. Sketch the reciprocal.

**4.** Given $f(x)=\dfrac{2x+1}{x^2+1}$, show by division that its reciprocal has an oblique asymptote. Find the equations of both asymptotes and sketch the reciprocal.

**5.** Let $f(x)=\dfrac{x^2+4}{x-1}$. Explain why the reciprocal has no vertical asymptotes, although $f$ has one. Identify any excluded point on the reciprocal curve and sketch it.

**6.** Given $f(x)=\dfrac{x^2-4}{x^2+1}$, sketch $y=\dfrac1{f(x)}$ and hence find the set of values of $x$ for which $\dfrac1{f(x)}\geq1$.

---

## Lesson 08: Modulus graphs

**LESSON 08 / 10  |  LEARN**

**Learning goals.** Distinguish modulus of the output from modulus of the input; transform intercepts, turning points, asymptotes and symmetry.

### 1. Two different reflections

The placement of the modulus signs matters. In $y=|f(x)|$ the output cannot be negative. In $y=f(|x|)$ the input to $f$ cannot be negative, but the output may be negative.

::: {.keybox title="Key idea: output versus input"}
$$
|f(x)|=\begin{cases}f(x)&f(x)\geq0,\\-f(x)&f(x)<0,\end{cases}
\qquad
f(|x|)=\begin{cases}f(x)&x\geq0,\\f(-x)&x<0.\end{cases}
$$

For $|f(x)|$, retain the non-negative part and reflect the negative part in the x-axis. For $f(|x|)$, discard the left half of the original graph and reflect its right half in the y-axis. Transform the appropriate asymptotes as well.
:::

### Worked Example 8.1: Modulus of the output

Given $f(x)=\dfrac{x^2-1}{x-2}$, sketch $y=|f(x)|$.

**Step 1.** Sketch $f$. Division gives $f(x)=x+2+\dfrac3{x-2}$, with asymptotes $x=2$, $y=x+2$. The zeros are $x=-1,1$. The y-intercept is $\left(0,\dfrac12\right)$.

**Step 2.** Check the signs on the intervals split by $-1,1,2$. The negative parts are $x<-1$ and $1<x<2$; reflect just these portions in the x-axis. The new curve has no negative y-values. It has a sharp corner at each simple zero.

**Step 3.** On the left tail $f(x)<0$, so the oblique asymptote becomes $y=-x-2$. On the right tail $f(x)>0$, so $y=x+2$ remains. The vertical asymptote stays at $x=2$, with both sides now tending to $+\infty$.

![Reflect only the negative y-values, not an entire half-plane.](graphs/08_abs.svg)

---

## Modulus graphs — Apply

**LESSON 08 / 10  |  APPLY**

### Worked Example 8.2: Modulus of the input

Using the same $f(x)=\dfrac{x^2-1}{x-2}$, sketch $y=f(|x|)$.

**Step 1.** Keep the original graph for $x\geq0$ only. Reflect that right half in the y-axis.

**Step 2.** The original positive zero $x=1$ becomes zeros at $x=\pm1$. The original negative zero is discarded before reflection. The point at $x=0$ is unchanged.

**Step 3.** The pole at $x=2$ becomes $x=\pm2$. The right-tail asymptote $y=x+2$ is reflected to $y=-x+2$ on the left. Any stationary point at a positive x-coordinate is also reflected. The result is an even function.

![The right half is copied to the left. Both positive and negative output values are possible.](graphs/08_absx.svg)

### Worked Example 8.3: A vertical asymptote can disappear

For $g(x)=\dfrac{x-2}{x+1}$, the original pole is at $x=-1$. The function $g(|x|)=\dfrac{|x|-2}{|x|+1}$ has no real denominator zero because $|x|+1>0$. Its horizontal asymptote is $y=1$ at both ends; its intercepts are $(\pm2,0)$ and $(0,-2)$. The original negative-side pole is discarded.

![A negative x-coordinate pole is not automatically retained.](graphs/08_disappear.svg)

::: {.keybox title="Stop and Think"}
Which graph is always symmetric about the y-axis: $y=|f(x)|$ or $y=f(|x|)$?
:::

---

## Modulus graphs — Inequalities from a sketch

**LESSON 08 / 10  |  APPLY**

### Worked Example 8.4: Compare two modulus inequalities

Given $f(x)=\dfrac{x+1}{x-2}$, sketch $y=|f(x)|$ and $y=f(|x|)$. Hence find the exact solution sets of $|f(x)|<2$ and $f(|x|)<2$.

**First sketch $f$.** Write $f(x)=1+\dfrac3{x-2}$. It has asymptotes $x=2$ and $y=1$, crosses the x-axis at $-1$ and the y-axis at $-\dfrac12$. Both original branches decrease.

**Output modulus.** Reflect the negative part ($-1<x<2$) in the x-axis. Draw the level $y=2$. Its crossings occur where $f(x)=2$ or $f(x)=-2$.

$$ \dfrac{x+1}{x-2}=2\ \Rightarrow\ x=5,\qquad \dfrac{x+1}{x-2}=-2\ \Rightarrow\ x=1. $$

![Output modulus: read the portions of the reflected graph below y = 2.](graphs/v2_08_abslevel.svg)

Hence $\boxed{x<1\ \text{or}\ x>5}$. The two endpoints are not included.

---

## Modulus graphs — Compare the input modulus

**LESSON 08 / 10  |  APPLY**

**Input modulus.** Keep the right-hand half of the original graph and copy it to the left in the y-axis. Now solve $f(t)=2$ with $t=|x|\geq0$. The crossing occurs at $t=5$, so the transformed graph meets the level at $x=\pm5$.

On the right half, the graph is below 2 for $0\leq t<2$ and for $t>5$. Reflecting these intervals gives

$$ \boxed{x<-5\quad\text{or}\quad -2<x<2\quad\text{or}\quad x>5.} $$

![Input modulus: the right half of the original graph is reflected, including its vertical asymptote.](graphs/v2_08_absxlevel.svg)

::: {.tipbox title="Common mistake"}
For $|f(x)|<k$ with $k>0$, both levels $f(x)=k$ and $f(x)=-k$ can create boundaries. For $f(|x|)<k$, solve on $x\geq0$ first, then reflect the resulting intervals. The two questions are not interchangeable.
:::

---

## Practice: Modulus graphs

**LESSON 08 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Given $f(x)=\frac{x - 3}{x + 1}$, sketch $y=|f(x)|$, marking asymptotes and intercepts.

**B.** Given $f(x)=\frac{x + 2}{x - 1}$, sketch $y=f(|x|)$, marking asymptotes and intercepts.

### Independent practice

**1.** Let $f(x)=\dfrac{x^2-4}{x-1}$. Sketch $y=f(x)$, then reflect the appropriate parts to obtain $y=|f(x)|$. State the equations of its asymptotes and the coordinates of its zeros.

**2.** For the same $f$ as in Question 1, sketch $y=f(|x|)$. Explain why it has a different number of vertical asymptotes from $y=|f(x)|$.

**3.** Given $f(x)=\dfrac{x+1}{x-3}$, sketch $y=|f(x)|$. Hence, by considering its intersections with $y=1$, solve $|f(x)|<1$.

**4.** Given $f(x)=\dfrac{2x-3}{x+2}$, explain why $f(|x|)$ has no vertical asymptotes. Sketch $y=f(|x|)$ and solve $f(|x|)=0$.

**5.** Given $f(x)=\dfrac{x^2-1}{x^2-4}$, sketch $y=|f(x)|$ and determine all values of $x$ for which $|f(x)|\leq1$.

**6.** Given $f(x)=\dfrac{x^2+1}{x-2}$, show that the curve $y=f(|x|)$ has no intercepts with the x-axis. Find its asymptotes and sketch the curve, clearly showing where it is negative.

---

## Lesson 09: Curves of the form $y^2=f(x)$

**LESSON 09 / 10  |  LEARN**

**Learning goals.** Use the non-negativity condition, draw both real branches, transform intercepts and asymptotes, and distinguish the relation from a single square-root function.

### 1. Two branches, not one function

For real $x$ and $y$, the equation $y^2=f(x)$ can only be satisfied when $f(x)\geq0$. Where $f(x)>0$, it has two y-values at the same x-coordinate: $y=\sqrt{f(x)}$ and $y=-\sqrt{f(x)}$. At a zero of $f$, these branches meet at $y=0$.

::: {.keybox title="Key idea: sketching the relation"}
- Find the domain using $f(x)\geq0$ and the original exclusions.
- Sketch the positive square root and reflect it in the x-axis.
- A vertical asymptote persists only from a side on which $f(x)\to+\infty$.
- If $f(x)\to L\geq0$ along a real tail, the horizontal asymptotes are $y=\pm\sqrt L$ (one if $L=0$).
- Away from $y=0$, $2y\dfrac{\mathrm{d}y}{\mathrm{d}x}=f'(x)$. Do not divide by $y$ at a zero.
:::

### Worked Example 9.1: A rational function with a restricted domain

Sketch $y^2=\dfrac{x+1}{x-2}$.

**Step 1.** The rational expression is non-negative for $x\leq-1$ or $x>2$. No real part of the curve exists for $-1<x\leq2$.

**Step 2.** The only x-intercept is $(-1,0)$. At $x=0$ the expression is negative, so there is no y-intercept.

**Step 3.** As $x\to2^+$, $f(x)\to+\infty$, so both branches diverge; the vertical asymptote is $x=2$. As $x\to\pm\infty$, $f(x)\to1$, so the horizontal asymptotes are $y=1$ and $y=-1$.

**Step 4.** Draw the two branches on the allowed intervals only. The original curve is decreasing on each allowed interval, giving the corresponding upper and lower shapes.

![The negative region of the original function produces no real points.](graphs/09_rational.svg)

---

## Curves of the form $y^2=f(x)$ — Apply

**LESSON 09 / 10  |  APPLY**

### Worked Example 9.2: A bounded relation

Sketch $y^2=\dfrac{4-x^2}{x^2+1}$.

Since $x^2+1>0$, require $4-x^2\geq0$, giving $-2\leq x\leq2$. The axis intercepts are $(-2,0)$, $(2,0)$ and $(0,\pm2)$. For $f(x)=\dfrac{4-x^2}{x^2+1}$,

$$
f'(x)=\frac{-10x}{(x^2+1)^2}.
$$

The positive branch reaches a maximum at $(0,2)$; the negative branch a minimum at $(0,-2)$. They meet at the two zeros. There are no asymptotes of this bounded curve, even though the original rational function has horizontal asymptote $y=-1$.

![The negative horizontal asymptote of the original does not survive.](graphs/09_closed.svg)

### Worked Example 9.3: An oblique asymptote does not simply carry over

Consider $y^2=\dfrac{x^2+1}{x-1}$. The domain of real points is $x>1$. Division gives $f(x)=x+1+\dfrac2{x-1}$, but the new curve has $y=\pm\sqrt{f(x)}$, not the old oblique line. As $x\to+\infty$, $|y|$ grows roughly like $\sqrt{x}$. There is no straight oblique asymptote in this case. The vertical asymptote $x=1$ remains.

![Unbounded square-root growth is not linear growth.](graphs/09_oblique.svg)

::: {.keybox title="Stop and Think"}
If $f(3)=-4$, which points with x-coordinate 3 belong to $y^2=f(x)$? A: $(3,2)$ and $(3,-2)$; B: $(3,-2)$ only; C: none.
:::

::: {.tipbox title="Common mistake"}
The curve $y^2=f(x)$ is symmetric about the x-axis. Do not reflect in the y-axis unless the original expression also has the appropriate symmetry.
:::

---

## Curves of the form $y^2=f(x)$ — Using levels

**LESSON 09 / 10  |  APPLY**

### Worked Example 9.4: Count intersections without solving four equations

The curve $C$ has equation $y^2=\dfrac{4-x^2}{x^2+1}$. Determine the set of real values of $x$ and sketch the curve. Hence determine the number of points of intersection of $C$ with the horizontal line $y=k$ as $k$ varies.

Since $x^2+1>0$, real points exist for $-2\leq x\leq2$. Also

$$ y^2=\dfrac{4-x^2}{x^2+1}= -1+\dfrac5{x^2+1}\leq4. $$

The upper and lower branches meet at $(\pm2,0)$ and meet the y-axis at $(0,\pm2)$. The upper branch increases to its maximum at $x=0$ and then decreases; the lower branch is its reflection.

![The closed curve meets horizontal levels between -2 and 2 twice, except at the top and bottom.](graphs/v2_09_level.svg)

For $|k|<2$ there are two intersections, for $|k|=2$ one, and for $|k|>2$ none. If coordinates are required, solve $x^2=\dfrac{4-k^2}{1+k^2}$ and substitute the particular value of $k$.

---

## Practice: Curves of the form $y^2=f(x)$

**LESSON 09 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** Given $f(x)=x - 2$, sketch $y^2=f(x)$, marking asymptotes and intercepts.

**B.** Given $f(x)=\frac{x - 1}{x + 2}$, sketch $y^2=f(x)$, marking asymptotes and intercepts.

### Independent practice

**1.** The relation $y^2=x^2-4$ defines a curve. Find the set of possible x-values, show that its asymptotes are $y=x$ and $y=-x$, and sketch the curve.

**2.** For the curve $y^2=\dfrac{9-x^2}{x^2+1}$, show that all points satisfy $|x|\leq3$ and $|y|\leq3$. Find the intercepts and sketch the curve.

**3.** Consider $y^2=\dfrac{2x+3}{x-1}$. Determine the x-values for which real points exist. Explain why the vertical asymptote is approached only from the right, and sketch the curve.

**4.** For the curve $y^2=\dfrac{x+2}{(x-1)^2}$, sketch its branches. Find the exact x-coordinates where it meets $y=1$, and deduce those for $y=-1$.

**5.** The curve $y^2=\dfrac{x^2+1}{x+1}$ has a vertical asymptote. Explain why it has no real points to the left of that asymptote. Sketch the curve, marking the intercepts.

**6.** For the curve $y^2=\dfrac{x^2-1}{x^2+1}$, sketch both branches. Find the number of distinct points of intersection with the horizontal line $y=k$ for all real values of $k$.

---

## Lesson 10: Mixed examination problems

**LESSON 10 / 10  |  LEARN**

**Learning goals.** Combine the methods in multi-part questions, including parameter problems, transformed graphs and graphical inequalities.

### 1. Combine the methods; reuse earlier results

In an exam, the question may present a bound to prove before asking for a sketch, or require the number of solutions for a parameter. It may give a graph in one part and ask for a related graph or exact inequality in the next. Think of each part as evidence for the next, not a separate drill.

In a multi-part question, the divided form often makes later differentiation and inequalities easier. A correct sketch is useful evidence, but show the algebra requested in each part. Preserve exact values throughout.

### Worked Example 10.1: An oblique asymptote, two stationary points and a range

The curve $C$ has equation $y=f(x)=\dfrac{x^2-x+2}{x-2}$.

(a) Find the asymptotes. (b) Find the stationary points and sketch $C$. (c) Determine the range. (d) Solve $f(x)\geq x+1$.

**(a) Divide first.**

$$
f(x)=x+1+\frac4{x-2}.
$$

The asymptotes are $x=2$ and $y=x+1$. The remainder is negative on the left and positive on the right.

**(b) Find the stationary points.**

$$
f'(x)=1-\frac4{(x-2)^2}=0
\quad\Rightarrow\quad x=0,4.
$$

The derivative changes from positive to negative at $0$ and from negative to positive at $4$. The local maximum is $(0,-1)$ and local minimum is $(4,7)$. The numerator has discriminant $-7$, so there is no x-intercept; the y-intercept is $(0,-1)$.

![A fully labelled sketch supports the range and inequality in the next parts.](graphs/10_oblique.svg)

**(c) Determine the range.** Each branch extends without bound in the appropriate direction, so $y\leq-1$ or $y\geq7$. Alternatively $x^2-(y+1)x+2+2y=0$ has discriminant $(y+1)^2-4(2+2y)=(y+1)(y-7)$.

**(d) Compare with the asymptote.** $f(x)-(x+1)=\dfrac4{x-2}>0$ if and only if $x>2$. Equality is impossible.

---

## Mixed examination problems — Apply

**LESSON 10 / 10  |  APPLY**

### Worked Example 10.2: Equal degrees, stationary points and a transformed graph

Let $f(x)=\dfrac{2x^2+4x+2}{x^2+1}$.

(a) Find the asymptotes and any intersections with the axes and asymptotes. (b) Find the stationary points and range. (c) Sketch $y^2=f(x)$.

**(a) Divide and factorise.**

$$
f(x)=2+\frac{4x}{x^2+1}=\frac{2(x+1)^2}{x^2+1}.
$$

There are no vertical asymptotes. The horizontal asymptote is $y=2$, crossed at $(0,2)$ (also the y-intercept). The curve touches the x-axis at $(-1,0)$.

**(b) Differentiate.**

$$
f'(x)=\frac{4(1-x^2)}{(x^2+1)^2}.
$$

Hence the stationary points are $(-1,0)$ (minimum) and $(1,4)$ (maximum). The range is $0\leq y\leq4$.

**(c) Transform.** All real x-values are allowed. The upper and lower branches of $y=\pm\sqrt{f(x)}$ meet at $(-1,0)$. The y-intercepts are $(0,\pm\sqrt2)$; the horizontal asymptotes are $y=\pm\sqrt2$. The points $(1,\pm2)$ are horizontal stationary points. At the zero the relation has two intersecting smooth arcs (the ordered upper and lower halves have corners).

![The square-root relation has two branches with the same domain, meeting at a double zero.](graphs/10_transform.svg)

::: {.keybox title="Stop and Think"}
Can a curve with a horizontal asymptote $y=3$ meet that line at a finite x-value?
:::

::: {.tipbox title="Exam tip"}
When a question says “hence”, use the earlier result. Label asymptotes by equations, not merely dotted lines, and include every coordinate requested.
:::

---

## Practice: Mixed examination problems

**LESSON 10 / 10  |  PRACTISE**

Attempt the questions without plotting software. Use exact values unless a question states otherwise. Check the solutions only after attempting each question.

### Your Turn

**A.** For $f(x)=\frac{x^{2} + 4}{x - 1}$, (a) find the asymptotes, (b) determine any stationary points and sketch the curve, (c) find the range.

**B.** For $f(x)=\frac{x^{2} - 1}{x^{2} + 2}$, (a) sketch the curve, (b) solve $f(x)\geq\dfrac12$, (c) sketch $y=|f(x)|$.

### Independent practice

**1.** The curve $C$ has equation $y=f(x)=\frac{x^{2} - 3 x + 6}{x - 1}$. (a) Find its asymptotes. (b) Find any stationary points and sketch $C$. (c) Determine the range. (d) Solve $f(x)>x-2$. **[12 marks]**

**2.** The curve is $f(x)=\frac{2 x^{2} + x - 3}{x^{2} - 4}$. (a) State the asymptotes and all axis/asymptote intersections. (b) Determine any stationary points and sketch the curve. (c) Solve $f(x)\leq2$. **[12 marks]**

**3.** For $f(x)=\dfrac{x^2+2x+4}{x^2+1}$, (a) show that there are no vertical asymptotes, (b) prove that $f(x)\leq\dfrac{5+\sqrt{13}}2$ at all points and obtain the exact lower bound, (c) find the stationary points, (d) sketch the curve, labelling its intersection with the horizontal asymptote. **[12 marks]**

**4.** Given $f(x)=\dfrac{x^2+3x-4}{x-2}$, (a) find its asymptotes, (b) determine its stationary points and sketch $y=f(x)$, (c) sketch $y=f(|x|)$, labelling the asymptotes and intercepts, (d) hence solve $f(|x|)\geq0$. **[15 marks]**

**5.** Let $f(x)=x^{2} - 2 x - 3$. (a) Sketch $y=f(x)$, (b) sketch $y=\dfrac1{f(x)}$ and state its asymptotes and stationary point, (c) sketch $y^2=f(x)$ and state its domain. **[10 marks]**

**6.** A curve has equation $y=\dfrac{x^2+ax+b}{x-2}$. It has oblique asymptote $y=x-2$ and passes through $\left(0,-\dfrac72\right)$. (a) Find $a,b$. (b) Find all stationary points and sketch the curve. (c) Find the range. **[11 marks]**

**7.** Given $f(x)=\dfrac{x^2+1}{x^2-1}$, (a) sketch the curve, showing its asymptotes and stationary point, (b) find all values of $x$ for which $f(x)\leq-2$, (c) sketch $y=|f(x)|$, (d) hence find all values of $x$ for which $|f(x)|\leq2$. **[15 marks]**

**8.** The curve $C_k$ has equation $y=\dfrac{x^2+k}{x}$, where $k\ne0$. (a) State the asymptotes. (b) Show that there are two stationary points for $k>0$ and none for $k<0$. (c) Find the stationary points in terms of $k$ when $k>0$. (d) Sketch both cases. (e) When $k>0$, deduce the number of distinct real solutions of $x^2+k=mx$ for all real $m$. **[13 marks]**

---

## Revision sheet: rational functions

**REVIEW  |  EXAM CHECKLIST**

### A. The sketching checklist

| Feature | Method |
|---|---|
| Domain | Exclude all original denominator zeros. |
| Vertical asymptote | Check denominator zeros after cancellation; use one-sided limits. |
| Horizontal/oblique asymptote | Divide $P$ by $Q$: $f(x)=A(x)+\dfrac{R(x)}{Q(x)}$. The remainder tends to zero at infinity. |
| Axis intercepts | $P(x)=0$ with $Q(x)\ne0$; $f(0)$ if defined. |
| Asymptote intersections | Solve $R(x)=0$ within the original domain. |
| Branch position | Signs of $f(x)$ or of $f(x)-A(x)$; test values in each interval. |
| Stationary points | Solve $f'(x)=0$ in the domain and check derivative signs. |
| Range | Use a sketch with verified turning points, bounds, or the discriminant; check degenerate cases. |
| Inequalities | Sketch the curve; solve the boundary equality; read the intervals above/below the level, excluding poles. Confirm with signs if needed. |

### B. Essential formulae

$$
\frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{P(x)}{Q(x)}\right)=\frac{P'(x)Q(x)-P(x)Q'(x)}{[Q(x)]^2}.
$$

If $y=\dfrac{ax^2+bx+c}{dx^2+ex+f}$, the range condition comes from

$$
(dy-a)x^2+(ey-b)x+(fy-c)=0.
$$

For a genuine quadratic in $x$, use $\Delta\geq0$. If the quadratic coefficient is zero, check the remaining equation. Check the original domain.

### C. Related graphs

| New graph | Rule |
|---|---|
| $y=\dfrac1{f(x)}$ | Reciprocate non-zero outputs; zeros may create poles; preserve exclusions. |
| $y=\lvert f(x)\rvert$ | Reflect negative output in the x-axis. |
| $y=f(\lvert x\rvert)$ | Copy the right half in the y-axis. |
| $y^2=f(x)$ | Require $f(x)\geq0$; draw $y=\pm\sqrt{f(x)}$. |


::: {.tipbox title="Before handing in"}
Check that you have labelled axes, asymptotes by equation, requested intercepts and stationary points by coordinates, and that every branch is on the correct side of its asymptote. A sketch is not a plot of many points.
:::

---

## Solutions: Introduction to rational functions

**TEACHER SOLUTIONS  |  LESSON 01  |  1**

### Stop and Think

B. A reduces to $\dfrac{1}{x+2}$ with a hole at $x=2$; C reduces to $x+2$ with a hole. B tends to $+\infty$ on both sides.

### Your Turn A

Domain: exclude $x=-2$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$. $x\to -2^-:\ y\to -\infty$, $x\to -2^+:\ y\to \infty$. Intercepts: $\left(0,\frac{5}{2}\right)$.

![Solution sketch.](graphs/sol_01_yta.svg)

### Your Turn B

Domain: exclude $x=3$. Division gives $f(x)=2+\frac{5}{x - 3}$. End asymptote: $y=2$. The remainder term tends to zero. Vertical asymptote(s): $x=3$. $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(\frac{1}{2},0\right)$, $\left(0,\frac{1}{3}\right)$.

### Question 1

Domain: exclude $x=-1$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$. $x\to -1^-:\ y\to \infty$, $x\to -1^+:\ y\to -\infty$. Intercepts: $\left(0,-4\right)$.

![Solution sketch.](graphs/sol_01_1.svg)

---

## Solutions: Introduction to rational functions

**TEACHER SOLUTIONS  |  LESSON 01  |  2**

### Question 2

Domain: exclude $x=-2$. Division gives $f(x)=1-\frac{6}{x + 2}$. End asymptote: $y=1$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to -\infty$. Intercepts: $\left(4,0\right)$, $\left(0,-2\right)$.

![Solution sketch.](graphs/sol_01_2.svg)

Since $y-1=-\dfrac6{x+2}$, the left branch lies above $y=1$ and the right branch below it. The derivative $\dfrac6{(x+2)^2}$ is positive on both intervals.

### Question 3

Domain: exclude $x=3$. After cancellation, open point(s): $\left(3,6\right)$. No asymptote (the reduced expression is polynomial). Intercepts: $\left(-3,0\right)$, $\left(0,3\right)$.

The limit at $x=3$ is finite and equal to 6. An undefined point is not necessarily a vertical asymptote.

### Question 4

Domain: exclude $x=-2$, $x=1$. After cancellation, open point(s): $\left(-2,- \frac{1}{3}\right)$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=1$. $x\to 1^-:\ y\to -\infty$, $x\to 1^+:\ y\to \infty$. Intercepts: $\left(0,-1\right)$.

### Question 5

Domain: all real $x$. End asymptote: $y=0$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(2,0\right)$, $\left(0,-2\right)$.

The denominator $x^2+1$ is strictly positive. The horizontal asymptote is the x-axis; it is crossed at $(2,0)$.

---

## Solutions: Introduction to rational functions

**TEACHER SOLUTIONS  |  LESSON 01  |  3**

### Question 6

Domain: exclude $x=2$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=2$. $x\to 2^-:\ y\to \infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(-1,0\right)$, $\left(0,\frac{1}{4}\right)$.

Near $x=2$ the numerator tends to 3 and the squared denominator tends to $0^+$ on both sides, hence both limits are $+\infty$.

---

## Solutions: Polynomial division and asymptotes

**TEACHER SOLUTIONS  |  LESSON 02  |  1**

### Stop and Think

B. Division gives $f(x)=x-1+\dfrac{5}{x+1}$.

### Your Turn A

$3 x^{2} - 2 x + 1=(x + 2)(3 x - 8)+17$. Hence $f(x)=3 x - 8+\frac{17}{x + 2}$. Domain: exclude $x=-2$. Division gives $f(x)=3 x - 8+\frac{17}{x + 2}$. End asymptote: $y=3 x - 8$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$. $x\to -2^-:\ y\to -\infty$, $x\to -2^+:\ y\to \infty$. Intercepts: $\left(0,\frac{1}{2}\right)$. The curve meets the non-vertical asymptote at none.

### Your Turn B

$4 x^{2} + x - 2=(2 x^{2} + 3)(2)+x - 8$. Hence $f(x)=2+\frac{x - 8}{2 x^{2} + 3}$. Domain: all real $x$. Division gives $f(x)=2+\frac{x - 8}{2 x^{2} + 3}$. End asymptote: $y=2$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(- \frac{\sqrt{33}}{8} - \frac{1}{8},0\right)$, $\left(- \frac{1}{8} + \frac{\sqrt{33}}{8},0\right)$, $\left(0,- \frac{2}{3}\right)$. The curve meets the non-vertical asymptote at $\left(8,2\right)$.

### Question 1

$5 x - 3=(2 x + 1)(\frac{5}{2})- \frac{11}{2}$. Hence $f(x)=\frac{5}{2}-\frac{\frac{11}{2}}{2 x + 1}$. Domain: exclude $x=- \frac{1}{2}$. Division gives $f(x)=\frac{5}{2}-\frac{\frac{11}{2}}{2 x + 1}$. End asymptote: $y=\frac{5}{2}$. The remainder term tends to zero. Vertical asymptote(s): $x=- \frac{1}{2}$. $x\to - \frac{1}{2}^-:\ y\to \infty$, $x\to - \frac{1}{2}^+:\ y\to -\infty$. Intercepts: $\left(\frac{3}{5},0\right)$, $\left(0,-3\right)$. The curve meets the non-vertical asymptote at none.

### Question 2

$x^{2} + 2 x + 7=(x - 3)(x + 5)+22$. Hence $f(x)=x + 5+\frac{22}{x - 3}$. Domain: exclude $x=3$. Division gives $f(x)=x + 5+\frac{22}{x - 3}$. End asymptote: $y=x + 5$. The remainder term tends to zero. Vertical asymptote(s): $x=3$. $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{7}{3}\right)$. The curve meets the non-vertical asymptote at none.

The difference $\dfrac{22}{x-3}$ is never zero. It is positive for $x>3$ and negative for $x<3$.

---

## Solutions: Polynomial division and asymptotes

**TEACHER SOLUTIONS  |  LESSON 02  |  2**

### Question 3

Division in terms of $a$ gives the quotient $x+\dfrac{a-3}{2}$. Equating its constant to $-4$ gives $a=-5$. The remainder is 13, so $c=13$. The denominator vanishes at $x=-\dfrac32$, with non-zero remainder, giving the vertical asymptote $x=-\dfrac32$.

### Question 4

$3 x^{2} + 2 x + 4=(x^{2} + 2)(3)+2 x - 2$. Hence $f(x)=3+\frac{2 x - 2}{x^{2} + 2}$. Domain: all real $x$. Division gives $f(x)=3+\frac{2 x - 2}{x^{2} + 2}$. End asymptote: $y=3$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(0,2\right)$. The curve meets the non-vertical asymptote at $\left(1,3\right)$.

The difference from $y=3$ is $\dfrac{2x-2}{x^2+2}$; the denominator is positive and the numerator has exactly one zero, $x=1$.

### Question 5

$x - 4=(x^{2} + 9)(0)+x - 4$. Hence $f(x)=0+\frac{x - 4}{x^{2} + 9}$. Domain: all real $x$. End asymptote: $y=0$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(4,0\right)$, $\left(0,- \frac{4}{9}\right)$. The curve meets the non-vertical asymptote at $\left(4,0\right)$.

### Question 6

$2 x^{2} + x - 1=(x^{2} - 4)(2)+x + 7$. Hence $f(x)=2+\frac{x + 7}{x^{2} - 4}$. Domain: exclude $x=-2$, $x=2$. Division gives $f(x)=2+\frac{x + 7}{x^{2} - 4}$. End asymptote: $y=2$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$, $x=2$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to -\infty$; $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(-1,0\right)$, $\left(\frac{1}{2},0\right)$, $\left(0,\frac{1}{4}\right)$. The curve meets the non-vertical asymptote at $\left(-7,2\right)$.

Test the signs at the critical values $-7,-2,2$. The difference is positive for $-7<x<-2$ or $x>2$.

---

## Solutions: Curves with linear denominators

**TEACHER SOLUTIONS  |  LESSON 03  |  1**

### Stop and Think

No. $f'(x)=1+\dfrac{5}{(x-1)^2}>0$ for every allowed $x$.

### Your Turn A

Domain: exclude $x=0$. Division gives $f(x)=x+\frac{9}{x}$. End asymptote: $y=x$. The remainder term tends to zero. Vertical asymptote(s): $x=0$. $x\to 0^-:\ y\to -\infty$, $x\to 0^+:\ y\to \infty$. Intercepts: none. Differentiate: $f' (x)=\frac{\left(x - 3\right) \left(x + 3\right)}{x^{2}}$. Solving $f'(x)=0$ gives $\left(-3,-6\right)\ \text{(local maximum)}$, $\left(3,6\right)\ \text{(local minimum)}$. Relative to $y=x$, use $f(x)-(x)=\frac{9}{x}$. $(-\infty,0)$ below ; $(0,\infty)$ above.

![Solution sketch.](graphs/sol_03_yta.svg)

### Your Turn B

Domain: exclude $x=2$. Division gives $f(x)=x - 3-\frac{2}{x - 2}$. End asymptote: $y=x - 3$. The remainder term tends to zero. Vertical asymptote(s): $x=2$. $x\to 2^-:\ y\to \infty$, $x\to 2^+:\ y\to -\infty$. Intercepts: $\left(1,0\right)$, $\left(4,0\right)$, $\left(0,-2\right)$. Differentiate: $f' (x)=\frac{x^{2} - 4 x + 6}{\left(x - 2\right)^{2}}$. There are no stationary points. Relative to $y=x - 3$, use $f(x)-(x - 3)=- \frac{2}{x - 2}$. $(-\infty,2)$ above ; $(2,\infty)$ below.

![Solution sketch.](graphs/sol_03_ytb.svg)

---

## Solutions: Curves with linear denominators

**TEACHER SOLUTIONS  |  LESSON 03  |  2**

### Question 1

Domain: exclude $x=-1$. Division gives $f(x)=x + 1+\frac{4}{x + 1}$. End asymptote: $y=x + 1$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$. $x\to -1^-:\ y\to -\infty$, $x\to -1^+:\ y\to \infty$. Intercepts: $\left(0,5\right)$. Differentiate: $f' (x)=\frac{\left(x - 1\right) \left(x + 3\right)}{\left(x + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(-3,-4\right)\ \text{(local maximum)}$, $\left(1,4\right)\ \text{(local minimum)}$. Relative to $y=x + 1$, use $f(x)-(x + 1)=\frac{4}{x + 1}$. $(-\infty,-1)$ below ; $(-1,\infty)$ above.

![Solution sketch.](graphs/sol_03_1.svg)

### Question 2

Domain: exclude $x=1$. Division gives $f(x)=x + 1-\frac{3}{x - 1}$. End asymptote: $y=x + 1$. The remainder term tends to zero. Vertical asymptote(s): $x=1$. $x\to 1^-:\ y\to \infty$, $x\to 1^+:\ y\to -\infty$. Intercepts: $\left(-2,0\right)$, $\left(2,0\right)$, $\left(0,4\right)$. Differentiate: $f' (x)=\frac{x^{2} - 2 x + 4}{\left(x - 1\right)^{2}}$. There are no stationary points. Relative to $y=x + 1$, use $f(x)-(x + 1)=- \frac{3}{x - 1}$. $(-\infty,1)$ above ; $(1,\infty)$ below.

![Solution sketch.](graphs/sol_03_2.svg)

Long division gives $y=x+1-\dfrac3{x-1}$, so $y\prime=1+\dfrac3{(x-1)^2}>1$. Each branch is strictly increasing.

---

## Solutions: Curves with linear denominators

**TEACHER SOLUTIONS  |  LESSON 03  |  3**

### Question 3

Domain: exclude $x=\frac{1}{2}$. Division gives $f(x)=x - 1+\frac{4}{2 x - 1}$. End asymptote: $y=x - 1$. The remainder term tends to zero. Vertical asymptote(s): $x=\frac{1}{2}$. $x\to \frac{1}{2}^-:\ y\to -\infty$, $x\to \frac{1}{2}^+:\ y\to \infty$. Intercepts: $\left(0,-5\right)$. Differentiate: $f' (x)=\frac{4 x^{2} - 4 x - 7}{\left(2 x - 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(\frac{1}{2} - \sqrt{2},- 2 \sqrt{2} - \frac{1}{2}\right)\ \text{(local maximum)}$, $\left(\frac{1}{2} + \sqrt{2},- \frac{1}{2} + 2 \sqrt{2}\right)\ \text{(local minimum)}$. Relative to $y=x - 1$, use $f(x)-(x - 1)=\frac{4}{2 x - 1}$. $(-\infty,\frac{1}{2})$ below ; $(\frac{1}{2},\infty)$ above.

![Solution sketch.](graphs/sol_03_3.svg)

### Question 4

Domain: exclude $x=3$. Division gives $f(x)=x - 3-\frac{3}{x - 3}$. End asymptote: $y=x - 3$. The remainder term tends to zero. Vertical asymptote(s): $x=3$. $x\to 3^-:\ y\to \infty$, $x\to 3^+:\ y\to -\infty$. Intercepts: $\left(3 - \sqrt{3},0\right)$, $\left(\sqrt{3} + 3,0\right)$, $\left(0,-2\right)$. Differentiate: $f' (x)=\frac{x^{2} - 6 x + 12}{\left(x - 3\right)^{2}}$. There are no stationary points. Relative to $y=x - 3$, use $f(x)-(x - 3)=- \frac{3}{x - 3}$. $(-\infty,3)$ above ; $(3,\infty)$ below.

![Solution sketch.](graphs/sol_03_4.svg)

Its divided form is $y=x-3-\dfrac3{x-3}$, with $y\prime=1+\dfrac3{(x-3)^2}>0$. There is one zero on each of the two disconnected increasing branches; Rolle’s theorem does not apply across the pole.

---

## Solutions: Curves with linear denominators

**TEACHER SOLUTIONS  |  LESSON 03  |  4**

### Question 5

Domain: exclude $x=\frac{3}{2}$. Division gives $f(x)=2+\frac{11}{2 x - 3}$. End asymptote: $y=2$. The remainder term tends to zero. Vertical asymptote(s): $x=\frac{3}{2}$. $x\to \frac{3}{2}^-:\ y\to -\infty$, $x\to \frac{3}{2}^+:\ y\to \infty$. Intercepts: $\left(- \frac{5}{4},0\right)$, $\left(0,- \frac{5}{3}\right)$. Differentiate: $f' (x)=- \frac{22}{\left(2 x - 3\right)^{2}}$. There are no stationary points. Relative to $y=2$, use $f(x)-(2)=\frac{11}{2 x - 3}$. $(-\infty,\frac{3}{2})$ below ; $(\frac{3}{2},\infty)$ above.

![Solution sketch.](graphs/sol_03_5.svg)

### Question 6

Domain: exclude $x=-1$. Division gives $f(x)=4 - x-\frac{2}{x + 1}$. End asymptote: $y=4 - x$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$. $x\to -1^-:\ y\to \infty$, $x\to -1^+:\ y\to -\infty$. Intercepts: $\left(\frac{3}{2} - \frac{\sqrt{17}}{2},0\right)$, $\left(\frac{3}{2} + \frac{\sqrt{17}}{2},0\right)$, $\left(0,2\right)$. Differentiate: $f' (x)=- \frac{x^{2} + 2 x - 1}{\left(x + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(- \sqrt{2} - 1,2 \sqrt{2} + 5\right)\ \text{(local minimum)}$, $\left(-1 + \sqrt{2},5 - 2 \sqrt{2}\right)\ \text{(local maximum)}$. Relative to $y=4 - x$, use $f(x)-(4 - x)=- \frac{2}{x + 1}$. $(-\infty,-1)$ above ; $(-1,\infty)$ below.

![Solution sketch.](graphs/sol_03_6.svg)

Write $y=-x+4-\dfrac2{x+1}$. Then $y\prime=-1+\dfrac2{(x+1)^2}>-1$.

---

## Solutions: Curves with quadratic denominators

**TEACHER SOLUTIONS  |  LESSON 04  |  1**

### Stop and Think

A. The square of any non-zero real number is positive, and the denominator tends to zero on both sides.

### Your Turn A

Domain: exclude $x=-3$, $x=3$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-3$, $x=3$. $x\to -3^-:\ y\to \infty$, $x\to -3^+:\ y\to -\infty$; $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{1}{3}\right)$. Differentiate: $f' (x)=- \frac{6 x}{\left(x - 3\right)^{2} \left(x + 3\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,- \frac{1}{3}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{3}{x^{2} - 9}$. $(-\infty,-3)$ above ; $(-3,3)$ below ; $(3,\infty)$ above.

![Solution sketch.](graphs/sol_04_yta.svg)

### Your Turn B

Domain: all real $x$. End asymptote: $y=0$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(1,0\right)$, $\left(0,-1\right)$. Differentiate: $f' (x)=- \frac{x^{2} - 2 x - 1}{\left(x^{2} + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(1 - \sqrt{2},- \frac{\sqrt{2}}{2} - \frac{1}{2}\right)\ \text{(local minimum)}$, $\left(1 + \sqrt{2},- \frac{1}{2} + \frac{\sqrt{2}}{2}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{x - 1}{x^{2} + 1}$. $(-\infty,1)$ below ; $(1,\infty)$ above.

![Solution sketch.](graphs/sol_04_ytb.svg)

---

## Solutions: Curves with quadratic denominators

**TEACHER SOLUTIONS  |  LESSON 04  |  2**

### Question 1

Domain: exclude $x=-3$, $x=2$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-3$, $x=2$. $x\to -3^-:\ y\to -\infty$, $x\to -3^+:\ y\to \infty$; $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(0,0\right)$. Differentiate: $f' (x)=- \frac{x^{2} + 6}{\left(x - 2\right)^{2} \left(x + 3\right)^{2}}$. There are no stationary points. Relative to $y=0$, use $f(x)-(0)=\frac{x}{x^{2} + x - 6}$. $(-\infty,-3)$ below ; $(-3,0)$ above ; $(0,2)$ below ; $(2,\infty)$ above.

![Solution sketch.](graphs/sol_04_1.svg)

The derivative numerator is $-x^2-6<0$ and the squared denominator is positive wherever defined.

### Question 2

Domain: exclude $x=-2$, $x=2$. Division gives $f(x)=1+\frac{5}{x^{2} - 4}$. End asymptote: $y=1$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$, $x=2$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to -\infty$; $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{1}{4}\right)$. Differentiate: $f' (x)=- \frac{10 x}{\left(x - 2\right)^{2} \left(x + 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,- \frac{1}{4}\right)\ \text{(local maximum)}$. Relative to $y=1$, use $f(x)-(1)=\frac{5}{x^{2} - 4}$. $(-\infty,-2)$ above ; $(-2,2)$ below ; $(2,\infty)$ above.

![Solution sketch.](graphs/sol_04_2.svg)

$f(-x)=f(x)$. The numerator is positive for all real $x$, and the denominator is negative between the poles; thus the middle branch is entirely below the x-axis.

---

## Solutions: Curves with quadratic denominators

**TEACHER SOLUTIONS  |  LESSON 04  |  3**

### Question 3

Domain: exclude $x=-1$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$. $x\to -1^-:\ y\to \infty$, $x\to -1^+:\ y\to \infty$. Intercepts: $\left(-3,0\right)$, $\left(0,3\right)$. Differentiate: $f' (x)=- \frac{x + 5}{\left(x + 1\right)^{3}}$. Solving $f'(x)=0$ gives $\left(-5,- \frac{1}{8}\right)\ \text{(local minimum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{x + 3}{x^{2} + 2 x + 1}$. $(-\infty,-3)$ below ; $(-3,-1)$ above ; $(-1,\infty)$ above.

![Solution sketch.](graphs/sol_04_3.svg)

At $x=-1$, the numerator tends to 2 and the denominator to $0^+$, so both limits are positive infinity.

### Question 4

Domain: all real $x$. End asymptote: $y=0$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(0,0\right)$. Differentiate: $f' (x)=- \frac{3 \left(x - 3\right) \left(x + 3\right)}{\left(x^{2} + 9\right)^{2}}$. Solving $f'(x)=0$ gives $\left(-3,- \frac{1}{2}\right)\ \text{(local minimum)}$, $\left(3,\frac{1}{2}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{3 x}{x^{2} + 9}$. $(-\infty,0)$ below ; $(0,\infty)$ above.

![Solution sketch.](graphs/sol_04_4.svg)

Both bounds follow by writing $\dfrac12-y=\dfrac{(x-3)^2}{2(x^2+9)}\geq0$ and $y+\dfrac12=\dfrac{(x+3)^2}{2(x^2+9)}\geq0$. Equality occurs at $x=3$ and $x=-3$, respectively.

---

## Solutions: Curves with quadratic denominators

**TEACHER SOLUTIONS  |  LESSON 04  |  4**

### Question 5

Domain: all real $x$. Division gives $f(x)=1-\frac{5}{x^{2} + 4}$. End asymptote: $y=1$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(-1,0\right)$, $\left(1,0\right)$, $\left(0,- \frac{1}{4}\right)$. Differentiate: $f' (x)=\frac{10 x}{\left(x^{2} + 4\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,- \frac{1}{4}\right)\ \text{(local minimum)}$. Relative to $y=1$, use $f(x)-(1)=- \frac{5}{x^{2} + 4}$. $(-\infty,\infty)$ below.

![Solution sketch.](graphs/sol_04_5.svg)

The denominator is positive, and $y=1-\dfrac5{x^2+4}<1$ for every real $x$.

### Question 6

Domain: exclude $x=-1$, $x=1$. Division gives $f(x)=1+\frac{x + 3}{x^{2} - 1}$. End asymptote: $y=1$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$, $x=1$. $x\to -1^-:\ y\to \infty$, $x\to -1^+:\ y\to -\infty$; $x\to 1^-:\ y\to -\infty$, $x\to 1^+:\ y\to \infty$. Intercepts: $\left(0,-2\right)$. Differentiate: $f' (x)=- \frac{x^{2} + 6 x + 1}{\left(x - 1\right)^{2} \left(x + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(-3 - 2 \sqrt{2},- \frac{1}{2} + \sqrt{2}\right)\ \text{(local minimum)}$, $\left(-3 + 2 \sqrt{2},- \sqrt{2} - \frac{1}{2}\right)\ \text{(local maximum)}$. Relative to $y=1$, use $f(x)-(1)=\frac{x + 3}{x^{2} - 1}$. $(-\infty,-3)$ below ; $(-3,-1)$ above ; $(-1,1)$ below ; $(1,\infty)$ above.

![Solution sketch.](graphs/sol_04_6.svg)

$y-1=\dfrac{x+3}{x^2-1}$, so the crossing is $(-3,1)$.

---

## Solutions: Finding the range of a function

**TEACHER SOLUTIONS  |  LESSON 05  |  1**

### Stop and Think

No. Check when the coefficient of $x^2$ is zero and whether any real solution is excluded by the original domain. Then decide which endpoints are attained.

### Your Turn A

Cross-multiply: $- x^{2} + x y - 9=0$. For $-1\ne0$, $\Delta=\left(y - 6\right) \left(y + 6\right)\geq0$. This gives $\left(-\infty, -6\right] \cup \left[6, \infty\right)$ before checking the degenerate case.  Therefore the range is $\left(-\infty, -6\right] \cup \left[6, \infty\right)$.

![Solution sketch.](graphs/sol_05_yta.svg)

### Your Turn B

Cross-multiply: $x^{2} y + 2 y - 2=0$. For $y\ne0$, $\Delta=- 8 y \left(y - 1\right)\geq0$. This gives $\left[0, 1\right]$ before checking the degenerate case. $y=0$: $-2=0$ is impossible. Therefore the range is $\left(0, 1\right]$.

### Question 1

Cross-multiply: $x \left(y - 3\right) + y + 2=0$. If $y - 3\ne 0$, a real $x$ exists; check the zero coefficient separately. Range: $\left(-\infty, 3\right) \cup \left(3, \infty\right)$.

### Question 2

Cross-multiply: $- x^{2} + x y + 4=0$. For $-1\ne0$, $\Delta=y^{2} + 16\geq0$. This gives $\mathbb{R}$ before checking the degenerate case.  Therefore the range is $\mathbb{R}$.

Rearranging gives $x^2-kx-4=0$. The discriminant is $k^2+16>0$; neither solution is zero. Thus every horizontal level meets the curve twice, and the range is all real numbers.

---

## Solutions: Finding the range of a function

**TEACHER SOLUTIONS  |  LESSON 05  |  2**

### Question 3

Cross-multiply: $x^{2} \left(y - 1\right) - 2 x + y - 2=0$. For $y - 1\ne0$, $\Delta=- 4 \left(y^{2} - 3 y + 1\right)\geq0$. This gives $\left[\frac{3}{2} - \frac{\sqrt{5}}{2}, \frac{\sqrt{5}}{2} + \frac{3}{2}\right]$ before checking the degenerate case. $y=1$: $- 2 x - 1=0$ has a real solution. Therefore the range is $\left[\frac{3}{2} - \frac{\sqrt{5}}{2}, \frac{\sqrt{5}}{2} + \frac{3}{2}\right]$.

![Solution sketch.](graphs/sol_05_3.svg)

### Question 4

Cross-multiply: $x^{2} \left(y - 2\right) + y - 1=0$. For $y - 2\ne0$, $\Delta=- 4 \left(y - 2\right) \left(y - 1\right)\geq0$. This gives $\left[1, 2\right]$ before checking the degenerate case. $y=2$: $1=0$ is impossible. Therefore the range is $\left[1, 2\right)$.

![Solution sketch.](graphs/sol_05_4.svg)

Use $f(x)=2-\dfrac1{x^2+1}$; the subtracted fraction belongs to $(0,1]$ and equals 1 at $x=0$.

### Question 5

Cross-multiply: $x^{2} y - x + y=0$. For $y\ne0$, $\Delta=- \left(2 y - 1\right) \left(2 y + 1\right)\geq0$. This gives $\left[- \frac{1}{2}, \frac{1}{2}\right]$ before checking the degenerate case. $y=0$: $- x=0$ has a real solution. Therefore the range is $\left[- \frac{1}{2}, \frac{1}{2}\right]$.

The equation is $kx^2-x+k=0$. For $k=0$ it is linear and gives one solution. For $0<|k|<\dfrac12$ there are two, for $|k|=\dfrac12$ one, and for $|k|>\dfrac12$ none.

### Question 6

Cross-multiply: $- x^{2} + x \left(y - 2\right) - y - 5=0$. For $-1\ne0$, $\Delta=y^{2} - 8 y - 16\geq0$. This gives $\left(-\infty, 4 - 4 \sqrt{2}\right] \cup \left[4 + 4 \sqrt{2}, \infty\right)$ before checking the degenerate case.  Therefore the range is $\left(-\infty, 4 - 4 \sqrt{2}\right] \cup \left[4 + 4 \sqrt{2}, \infty\right)$.

When the discriminant is zero the repeated root is $x=\dfrac{y-2}{2}$. The boundary points are $\left(1-2\sqrt2,4-4\sqrt2\right)$ and $\left(1+2\sqrt2,4+4\sqrt2\right)$.

---

## Solutions: Using graphs to solve equations and inequalities

**TEACHER SOLUTIONS  |  LESSON 06  |  1**

### Stop and Think

The range is $y\leq-4$ or $y\geq4$. A horizontal line at $y=3$ misses both branches (zero solutions), $y=-4$ touches the left branch at its maximum (one), and $y=-6$ intersects the left branch twice (two).

### Your Turn A

Division gives $f(x)=2+\dfrac5{x-2}$. Asymptotes: $x=2$, $y=2$. The intercepts are $\left(-\dfrac12,0\right)$ and $\left(0,-\dfrac12\right)$. Both branches are decreasing. The intersection with $y=1$ is found from $2x+1=x-2$, giving $x=-3$. Draw the horizontal line across the sketch: the left branch is above it for $x<-3$ and the entire right branch is above it. Hence $\boxed{x<-3\ \text{or}\ x>2}$.

![Solution sketch. The horizontal line is y = 1.](graphs/sol_06_yta.svg)

### Your Turn B

Write $f(x)=1+\dfrac5{x^2-9}$. The asymptotes are $x=\pm3$ and $y=1$. Since $f'(x)=-\dfrac{10x}{(x^2-9)^2}$, the central branch has a maximum at $\left(0,\dfrac49\right)$. The zeros are $x=\pm2$. Both outer branches are positive. The central branch is non-positive between each pole and its nearest zero. The required set is $\boxed{-3<x\leq-2\ \text{or}\ 2\leq x<3}$.

![Solution sketch. The parts on or below the x-axis give the intervals.](graphs/sol_06_ytb.svg)

---

## Solutions: Using graphs to solve equations and inequalities

**TEACHER SOLUTIONS  |  LESSON 06  |  2**

### Question 1

$y=1-\dfrac5{x+2}$ gives asymptotes $x=-2$, $y=1$. The intercepts are $(3,0)$ and $\left(0,-\dfrac32\right)$. The left branch is above the horizontal asymptote and therefore positive. The right branch increases from $-\infty$ to $1$ and crosses the x-axis at $3$. Hence $x<-2$ or $x>3$.

### Question 2

$y=x+\dfrac9x$, with asymptotes $x=0$ and $y=x$. Setting $y'=1-\dfrac9{x^2}=0$ gives $x=\pm3$; the stationary points are $(-3,-6)$, a maximum, and $(3,6)$, a minimum. There are no axis intercepts. The level $y=k$ meets the graph zero, one and two times for $k=5,6,8$, respectively. The equality $x^2+9=kx$ is equivalent to $y=k$ because $x=0$ cannot solve it.

![Solution sketch. The levels 5, 6 and 8 illustrate the three cases.](graphs/v2_06q2.svg)

### Question 3

Division gives $y=x+3+\dfrac8{x-3}$. Asymptotes: $x=3$ and $y=x+3$. Intercepts: $(-1,0)$, $(1,0)$ and $\left(0,\dfrac13\right)$. The derivative is $1-\dfrac8{(x-3)^2}$, giving a left maximum at $\left(3-2\sqrt2,6-4\sqrt2\right)$ and a right minimum at $\left(3+2\sqrt2,6+4\sqrt2\right)$. Test the intervals determined by $-1,1,3$. The sketch is above or on the axis for $\boxed{-1\leq x\leq1\ \text{or}\ x>3}$.

![Solution sketch.](graphs/v2_06q3.svg)

---

## Solutions: Using graphs to solve equations and inequalities

**TEACHER SOLUTIONS  |  LESSON 06  |  3**

### Question 4

The asymptotes are $x=-3$, $x=1$ and $y=0$. Intercepts: $(-2,0)$ and $\left(0,-\dfrac23\right)$. The derivative is $-\dfrac{x^2+4x+7}{(x^2+2x-3)^2}<0$, so each branch decreases. Solving $y=1$ gives $x^2+x-5=0$, hence the intersection coordinates are $\left(\dfrac{-1-\sqrt{21}}2,1\right)$ and $\left(\dfrac{-1+\sqrt{21}}2,1\right)$. The central branch runs from $+\infty$ to $-\infty$ and the right branch from $+\infty$ to $0^+$. Thus

$$ -3<x<\dfrac{-1-\sqrt{21}}2\quad\text{or}\quad1<x<\dfrac{-1+\sqrt{21}}2. $$

![Solution sketch.](graphs/v2_06q4.svg)

### Question 5

$f(x)=1+\dfrac5{x^2-4}$. Asymptotes: $x=\pm2$ and $y=1$. Differentiation gives $f'(x)=-\dfrac{10x}{(x^2-4)^2}$, so the central maximum is $\left(0,-\dfrac14\right)$. There are no zeros. The outer branches lie above $1$, and the central branch below it. Setting $f(x)=2$ gives $x^2=9$, so $x=\pm3$. Read the portions between the two horizontal levels: $\boxed{x\leq-3\ \text{or}\ x\geq3}$.

![Solution sketch.](graphs/v2_06q5.svg)

### Question 6

The denominator is positive on either side of $x=-2$, while the numerator is negative near $-2$. Both limits are $-\infty$. The horizontal asymptote is $y=0$; the zero is $(1,0)$ and the y-intercept is $\left(0,-\dfrac14\right)$. The derivative is $\dfrac{4-x}{(x+2)^3}$, so the right branch has a maximum at $\left(4,\dfrac1{12}\right)$. The curve is non-positive to the left of its zero, excluding the pole. Hence $\boxed{x<-2\ \text{or}\ -2<x\leq1}$.

![Solution sketch.](graphs/v2_06q6.svg)

---

## Solutions: Reciprocal graphs

**TEACHER SOLUTIONS  |  LESSON 07  |  1**

### Stop and Think

B. Keep the x-coordinate and take the reciprocal of the y-coordinate.

### Your Turn A

Reciprocate: $y=\frac{1}{x^{2} - 9}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=-3$, $x=3$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-3$, $x=3$. $x\to -3^-:\ y\to \infty$, $x\to -3^+:\ y\to -\infty$; $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{1}{9}\right)$. Differentiate: $f' (x)=- \frac{2 x}{\left(x - 3\right)^{2} \left(x + 3\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,- \frac{1}{9}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{1}{x^{2} - 9}$. $(-\infty,-3)$ above ; $(-3,3)$ below ; $(3,\infty)$ above.

![Solution sketch.](graphs/sol_07_yta.svg)

### Your Turn B

Reciprocate: $y=\frac{1}{x^{2} + 2 x + 5}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: all real $x$. End asymptote: $y=0$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(0,\frac{1}{5}\right)$. Differentiate: $f' (x)=- \frac{2 \left(x + 1\right)}{\left(x^{2} + 2 x + 5\right)^{2}}$. Solving $f'(x)=0$ gives $\left(-1,\frac{1}{4}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{1}{x^{2} + 2 x + 5}$. $(-\infty,\infty)$ above.

![Solution sketch.](graphs/sol_07_ytb.svg)

---

## Solutions: Reciprocal graphs

**TEACHER SOLUTIONS  |  LESSON 07  |  2**

### Question 1

Reciprocate: $y=\frac{1}{x^{2} - x - 6}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=-2$, $x=3$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$, $x=3$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to -\infty$; $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{1}{6}\right)$. Differentiate: $f' (x)=- \frac{2 x - 1}{\left(x - 3\right)^{2} \left(x + 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(\frac{1}{2},- \frac{4}{25}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{1}{x^{2} - x - 6}$. $(-\infty,-2)$ above ; $(-2,3)$ below ; $(3,\infty)$ above.

![Solution sketch.](graphs/sol_07_1.svg)

The parabola has roots $-2,3$ and vertex $\left(\dfrac12,-\dfrac{25}4\right)$. The reciprocal equals 1 precisely when $x^2-x-7=0$, giving $x=\dfrac{1\pm\sqrt{29}}2$.

### Question 2

Reciprocate: $y=\frac{1}{x^{2} + 4 x + 4}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=-2$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to \infty$. Intercepts: $\left(0,\frac{1}{4}\right)$. Differentiate: $f' (x)=- \frac{2}{\left(x + 2\right)^{3}}$. There are no stationary points. Relative to $y=0$, use $f(x)-(0)=\frac{1}{x^{2} + 4 x + 4}$. $(-\infty,-2)$ above ; $(-2,\infty)$ above.

![Solution sketch.](graphs/sol_07_2.svg)

The reciprocal is strictly positive, tending to zero at either end and $+\infty$ at the pole. Its range is $y>0$.

---

## Solutions: Reciprocal graphs

**TEACHER SOLUTIONS  |  LESSON 07  |  3**

### Question 3

Reciprocate: $y=\frac{x + 2}{x - 3}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=-2$, $x=3$. After cancellation, open point(s): $\left(-2,0\right)$. Division gives $f(x)=1+\frac{5}{x - 3}$. End asymptote: $y=1$. The remainder term tends to zero. Vertical asymptote(s): $x=3$. $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{2}{3}\right)$. Differentiate: $f' (x)=- \frac{5}{\left(x - 3\right)^{2}}$. There are no stationary points. Relative to $y=1$, use $f(x)-(1)=\frac{5}{x - 3}$. $(-\infty,-2)$ below ; $(-2,3)$ below ; $(3,\infty)$ above. These open points retain the domain of the original function.

![Solution sketch.](graphs/sol_07_3.svg)

### Question 4

Reciprocate: $y=\frac{x^{2} + 1}{2 x + 1}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=- \frac{1}{2}$. Division gives $f(x)=\frac{x}{2} - \frac{1}{4}+\frac{\frac{5}{4}}{2 x + 1}$. End asymptote: $y=\frac{x}{2} - \frac{1}{4}$. The remainder term tends to zero. Vertical asymptote(s): $x=- \frac{1}{2}$. $x\to - \frac{1}{2}^-:\ y\to -\infty$, $x\to - \frac{1}{2}^+:\ y\to \infty$. Intercepts: $\left(0,1\right)$. Differentiate: $f' (x)=\frac{2 \left(x^{2} + x - 1\right)}{\left(2 x + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(- \frac{\sqrt{5}}{2} - \frac{1}{2},- \frac{\sqrt{5}}{2} - \frac{1}{2}\right)\ \text{(local maximum)}$, $\left(- \frac{1}{2} + \frac{\sqrt{5}}{2},- \frac{1}{2} + \frac{\sqrt{5}}{2}\right)\ \text{(local minimum)}$. Relative to $y=\frac{x}{2} - \frac{1}{4}$, use $f(x)-(\frac{x}{2} - \frac{1}{4})=\frac{5}{8 x + 4}$. $(-\infty,- \frac{1}{2})$ below ; $(- \frac{1}{2},\infty)$ above.

![Solution sketch.](graphs/sol_07_4.svg)

---

## Solutions: Reciprocal graphs

**TEACHER SOLUTIONS  |  LESSON 07  |  4**

### Question 5

Reciprocate: $y=\frac{x - 1}{x^{2} + 4}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=1$. After cancellation, open point(s): $\left(1,0\right)$. End asymptote: $y=0$. The remainder term tends to zero. Intercepts: $\left(0,- \frac{1}{4}\right)$. Differentiate: $f' (x)=- \frac{x^{2} - 2 x - 4}{\left(x^{2} + 4\right)^{2}}$. Solving $f'(x)=0$ gives $\left(1 - \sqrt{5},- \frac{\sqrt{5}}{8} - \frac{1}{8}\right)\ \text{(local minimum)}$, $\left(1 + \sqrt{5},- \frac{1}{8} + \frac{\sqrt{5}}{8}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{x - 1}{x^{2} + 4}$. $(-\infty,1)$ below ; $(1,\infty)$ above. These open points retain the domain of the original function.

![Solution sketch.](graphs/sol_07_5.svg)

### Question 6

Reciprocate: $y=\frac{x^{2} + 1}{x^{2} - 4}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=-2$, $x=2$. Division gives $f(x)=1+\frac{5}{x^{2} - 4}$. End asymptote: $y=1$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$, $x=2$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to -\infty$; $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{1}{4}\right)$. Differentiate: $f' (x)=- \frac{10 x}{\left(x - 2\right)^{2} \left(x + 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,- \frac{1}{4}\right)\ \text{(local maximum)}$. Relative to $y=1$, use $f(x)-(1)=\frac{5}{x^{2} - 4}$. $(-\infty,-2)$ above ; $(-2,2)$ below ; $(2,\infty)$ above.

![Solution sketch.](graphs/sol_07_6.svg)

The reciprocal is $1+\dfrac5{x^2-4}$. Its outer branches are above 1 and the central branch is below 1. There is no equality. Thus $x<-2$ or $x>2$.

---

## Solutions: Modulus graphs

**TEACHER SOLUTIONS  |  LESSON 08  |  1**

### Stop and Think

$y=f(|x|)$, because replacing $x$ by $-x$ leaves $|x|$ unchanged. Output modulus need not give an even function.

### Your Turn A

Keep the original graph where $f(x)\geq0$. Reflect the part on $\left(-1, 3\right)$ in the $x$-axis. Vertical asymptotes stay at $x=-1$. As $x\to -\infty$, the asymptote is $y=1$. As $x\to +\infty$, the asymptote is $y=1$. The zeros stay at $\left(3,0\right)$. The $y$-intercept is $\left(0,3\right)$.

![Solution sketch.](graphs/sol_08_yta.svg)

### Your Turn B

Keep the part with $x\geq0$, then reflect it in the $y$-axis. Vertical asymptote(s): $x=-1$, $x=1$. Right tail $y=1$; left tail $y=1$. Zeros: none. The $y$-intercept is $\left(0,-2\right)$.

![Solution sketch.](graphs/sol_08_ytb.svg)

---

## Solutions: Modulus graphs

**TEACHER SOLUTIONS  |  LESSON 08  |  2**

### Question 1

Keep the original graph where $f(x)\geq0$. Reflect the part on $\left(-\infty, -2\right) \cup \left(1, 2\right)$ in the $x$-axis. Vertical asymptotes stay at $x=1$. As $x\to -\infty$, the asymptote is $y=- x - 1$. As $x\to +\infty$, the asymptote is $y=x + 1$. The zeros stay at $\left(-2,0\right)$, $\left(2,0\right)$. The $y$-intercept is $\left(0,4\right)$.

![Solution sketch.](graphs/sol_08_1.svg)

The original has vertical asymptote $x=1$ and oblique asymptote $y=x+1$ from $f(x)=x+1-\dfrac3{x-1}$. Its zeros are $\pm2$, and $f(0)=4$. The original is increasing on both sides of its pole.

### Question 2

Keep the part with $x\geq0$, then reflect it in the $y$-axis. Vertical asymptote(s): $x=-1$, $x=1$. Right tail $y=x + 1$; left tail $y=1 - x$. Zeros: $\left(-2,0\right)$, $\left(2,0\right)$. The $y$-intercept is $\left(0,4\right)$.

![Solution sketch.](graphs/sol_08_2.svg)

The original pole at $x=1$ is copied to $x=-1$ by the input modulus; the output modulus leaves its x-coordinate unchanged.

---

## Solutions: Modulus graphs

**TEACHER SOLUTIONS  |  LESSON 08  |  3**

### Question 3

Keep the original graph where $f(x)\geq0$. Reflect the part on $\left(-1, 3\right)$ in the $x$-axis. Vertical asymptotes stay at $x=3$. As $x\to -\infty$, the asymptote is $y=1$. As $x\to +\infty$, the asymptote is $y=1$. The zeros stay at $\left(-1,0\right)$. The $y$-intercept is $\left(0,\frac{1}{3}\right)$.

![Solution sketch.](graphs/sol_08_3.svg)

The boundary equation gives $f(x)=1$ (impossible) or $f(x)=-1$ at $x=1$. The graph is below 1 for $x<1$. Equivalently $(x+1)^2<(x-3)^2\Longleftrightarrow x<1$.

### Question 4

Keep the part with $x\geq0$, then reflect it in the $y$-axis. Vertical asymptote(s): none. Right tail $y=2$; left tail $y=2$. Zeros: $\left(- \frac{3}{2},0\right)$, $\left(\frac{3}{2},0\right)$. The $y$-intercept is $\left(0,- \frac{3}{2}\right)$.

![Solution sketch.](graphs/sol_08_4.svg)

The denominator is $|x|+2>0$. The numerator is zero when $|x|=\dfrac32$, so $x=\pm\dfrac32$.

---

## Solutions: Modulus graphs

**TEACHER SOLUTIONS  |  LESSON 08  |  4**

### Question 5

Keep the original graph where $f(x)\geq0$. Reflect the part on $\left(-2, -1\right) \cup \left(1, 2\right)$ in the $x$-axis. Vertical asymptotes stay at $x=-2$, $x=2$. As $x\to -\infty$, the asymptote is $y=1$. As $x\to +\infty$, the asymptote is $y=1$. The zeros stay at $\left(-1,0\right)$, $\left(1,0\right)$. The $y$-intercept is $\left(0,\frac{1}{4}\right)$.

![Solution sketch.](graphs/sol_08_5.svg)

For the boundary, $f(x)=1$ is impossible; $f(x)=-1$ gives $x^2=\dfrac52$. The sketch is at or below 1 between these two crossings. Equivalently $(x^2-1)^2\leq(x^2-4)^2$ gives $2x^2\leq5$, so $-\sqrt{\dfrac52}\leq x\leq\sqrt{\dfrac52}$.

### Question 6

Keep the part with $x\geq0$, then reflect it in the $y$-axis. Vertical asymptote(s): $x=-2$, $x=2$. Right tail $y=x + 2$; left tail $y=2 - x$. Zeros: none. The $y$-intercept is $\left(0,- \frac{1}{2}\right)$.

![Solution sketch.](graphs/sol_08_6.svg)

The numerator is strictly positive; the transformed denominator is negative precisely when $|x|<2$. Hence the central branch is entirely negative and the two outer parts are positive.

---

## Solutions: Curves of the form $y^2=f(x)$

**TEACHER SOLUTIONS  |  LESSON 09  |  1**

### Stop and Think

C. A real square cannot equal $-4$.

### Your Turn A

Require $f(x)\geq0$, so $x\in \left[2, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): none. As $x\to +\infty$, the two branches are unbounded. Axis intercepts: $\left(2,0\right)$.

![Solution sketch.](graphs/sol_09_yta.svg)

### Your Turn B

Require $f(x)\geq0$, so $x\in \left(-\infty, -2\right) \cup \left[1, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): $x=-2$. As $x\to -\infty$, $y\to\pm 1$. As $x\to +\infty$, $y\to\pm 1$. Axis intercepts: $\left(1,0\right)$.

![Solution sketch.](graphs/sol_09_ytb.svg)

---

## Solutions: Curves of the form $y^2=f(x)$

**TEACHER SOLUTIONS  |  LESSON 09  |  2**

### Question 1

Require $f(x)\geq0$, so $x\in \left(-\infty, -2\right] \cup \left[2, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): none. As $x\to -\infty$, the two branches are unbounded. As $x\to +\infty$, the two branches are unbounded. Oblique asymptotes: $y=x$, $y=- x$. This follows from the leading quadratic term and the linear term, or by rationalising the difference with its linear approximation. Axis intercepts: $\left(-2,0\right)$, $\left(2,0\right)$.

![Solution sketch.](graphs/sol_09_1.svg)

For $x\to+\infty$, $\sqrt{x^2-4}-x=\dfrac{-4}{\sqrt{x^2-4}+x}\to0$. Reflections give the other three tails and the two stated lines.

### Question 2

Require $f(x)\geq0$, so $x\in \left[-3, 3\right]$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): none. Axis intercepts: $\left(-3,0\right)$, $\left(3,0\right)$, $\left(0,-3\right)$, $\left(0,3\right)$. Away from $y=0$, horizontal stationary points occur at $\left(0,-3\right)$, $\left(0,3\right)$.

![Solution sketch.](graphs/sol_09_2.svg)

The denominator is positive, so $y^2\geq0$ requires $x^2\leq9$. Also $9-y^2=\dfrac{10x^2}{x^2+1}\geq0$. Equality $|y|=3$ occurs at $x=0$.

---

## Solutions: Curves of the form $y^2=f(x)$

**TEACHER SOLUTIONS  |  LESSON 09  |  3**

### Question 3

Require $f(x)\geq0$, so $x\in \left(-\infty, - \frac{3}{2}\right] \cup \left(1, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): $x=1$. As $x\to -\infty$, $y\to\pm \sqrt{2}$. As $x\to +\infty$, $y\to\pm \sqrt{2}$. Axis intercepts: $\left(- \frac{3}{2},0\right)$.

![Solution sketch.](graphs/sol_09_3.svg)

Near $x=1$ the numerator is positive, so the expression is negative immediately to the left and positive immediately to the right. Thus no real branch approaches the pole from the left.

### Question 4

Require $f(x)\geq0$, so $x\in \left[-2, 1\right) \cup \left(1, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): $x=1$. As $x\to +\infty$, $y\to\pm 0$. Axis intercepts: $\left(-2,0\right)$, $\left(0,- \sqrt{2}\right)$, $\left(0,\sqrt{2}\right)$.

![Solution sketch.](graphs/sol_09_4.svg)

Setting $y^2=1$ gives $x+2=(x-1)^2$, hence $x=\dfrac{3\pm\sqrt{13}}2$. Both belong to the domain. Reflection in the x-axis gives the same x-coordinates for $y=-1$.

---

## Solutions: Curves of the form $y^2=f(x)$

**TEACHER SOLUTIONS  |  LESSON 09  |  4**

### Question 5

Require $f(x)\geq0$, so $x\in \left(-1, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): $x=-1$. As $x\to +\infty$, the two branches are unbounded. Axis intercepts: $\left(0,-1\right)$, $\left(0,1\right)$. Away from $y=0$, horizontal stationary points occur at $\left(-1 + \sqrt{2},- \sqrt{-2 + 2 \sqrt{2}}\right)$, $\left(-1 + \sqrt{2},\sqrt{-2 + 2 \sqrt{2}}\right)$.

![Solution sketch.](graphs/sol_09_5.svg)

The numerator is positive and $x+1<0$ for $x<-1$, so $y^2$ would be negative there.

### Question 6

Require $f(x)\geq0$, so $x\in \left(-\infty, -1\right] \cup \left[1, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): none. As $x\to -\infty$, $y\to\pm 1$. As $x\to +\infty$, $y\to\pm 1$. Axis intercepts: $\left(-1,0\right)$, $\left(1,0\right)$.

![Solution sketch.](graphs/sol_09_6.svg)

For $|k|<1$ the equation becomes $x^2=\dfrac{1+k^2}{1-k^2}$, giving two distinct points (including at $k=0$). For $|k|\geq1$ there are no points, because $\dfrac{x^2-1}{x^2+1}<1$.

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  1**

### Stop and Think

Yes. An asymptote describes limiting behaviour, not a forbidden output value. In Worked Example 10.2, the curve crosses its horizontal asymptote at the y-intercept.

### Your Turn A

Domain: exclude $x=1$. Division gives $f(x)=x + 1+\frac{5}{x - 1}$. End asymptote: $y=x + 1$. The remainder term tends to zero. Vertical asymptote(s): $x=1$. $x\to 1^-:\ y\to -\infty$, $x\to 1^+:\ y\to \infty$. Intercepts: $\left(0,-4\right)$. Differentiate: $f' (x)=\frac{x^{2} - 2 x - 4}{\left(x - 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(1 - \sqrt{5},2 - 2 \sqrt{5}\right)\ \text{(local maximum)}$, $\left(1 + \sqrt{5},2 + 2 \sqrt{5}\right)\ \text{(local minimum)}$. Relative to $y=x + 1$, use $f(x)-(x + 1)=\frac{5}{x - 1}$. $(-\infty,1)$ below ; $(1,\infty)$ above. Cross-multiply: $- x^{2} + x y - y - 4=0$. For $-1\ne0$, $\Delta=y^{2} - 4 y - 16\geq0$. This gives $\left(-\infty, 2 - 2 \sqrt{5}\right] \cup \left[2 + 2 \sqrt{5}, \infty\right)$ before checking the degenerate case.  Therefore the range is $\left(-\infty, 2 - 2 \sqrt{5}\right] \cup \left[2 + 2 \sqrt{5}, \infty\right)$.

![Solution sketch.](graphs/sol_10_yta.svg)

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  2**

### Your Turn B

Domain: all real $x$. Division gives $f(x)=1-\frac{3}{x^{2} + 2}$. End asymptote: $y=1$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(-1,0\right)$, $\left(1,0\right)$, $\left(0,- \frac{1}{2}\right)$. Differentiate: $f' (x)=\frac{6 x}{\left(x^{2} + 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,- \frac{1}{2}\right)\ \text{(local minimum)}$. Relative to $y=1$, use $f(x)-(1)=- \frac{3}{x^{2} + 2}$. $(-\infty,\infty)$ below. Move everything to the left: $\frac{\left(x - 2\right) \left(x + 2\right)}{2 \left(x^{2} + 2\right)}\geq0$. Critical values: $x=-2$, $x=2$. Interval signs (from left to right): +, -, +. Include equality only at allowed zeros; exclude denominator zeros. Solution: $\left(-\infty, -2\right] \cup \left[2, \infty\right)$. Keep the original graph where $f(x)\geq0$. Reflect the part on $\left(-1, 1\right)$ in the $x$-axis. Vertical asymptotes stay at none. As $x\to -\infty$, the asymptote is $y=1$. As $x\to +\infty$, the asymptote is $y=1$. The zeros stay at $\left(-1,0\right)$, $\left(1,0\right)$. The $y$-intercept is $\left(0,\frac{1}{2}\right)$.

![Solution sketches.](graphs/sol_10_ytb.svg)

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  3**

### Question 1

Domain: exclude $x=1$. Division gives $f(x)=x - 2+\frac{4}{x - 1}$. End asymptote: $y=x - 2$. The remainder term tends to zero. Vertical asymptote(s): $x=1$. $x\to 1^-:\ y\to -\infty$, $x\to 1^+:\ y\to \infty$. Intercepts: $\left(0,-6\right)$. Differentiate: $f' (x)=\frac{\left(x - 3\right) \left(x + 1\right)}{\left(x - 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(-1,-5\right)\ \text{(local maximum)}$, $\left(3,3\right)\ \text{(local minimum)}$. Relative to $y=x - 2$, use $f(x)-(x - 2)=\frac{4}{x - 1}$. $(-\infty,1)$ below ; $(1,\infty)$ above. Cross-multiply: $- x^{2} + x \left(y + 3\right) - y - 6=0$. For $-1\ne0$, $\Delta=\left(y - 3\right) \left(y + 5\right)\geq0$. This gives $\left(-\infty, -5\right] \cup \left[3, \infty\right)$ before checking the degenerate case.  Therefore the range is $\left(-\infty, -5\right] \cup \left[3, \infty\right)$. Move everything to the left: $\frac{4}{x - 1}>0$. Critical values: $x=1$. Interval signs (from left to right): -, +. Include equality only at allowed zeros; exclude denominator zeros. Solution: $\left(1, \infty\right)$.

![Solution sketch.](graphs/sol_10_1.svg)

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  4**

### Question 2

Domain: exclude $x=-2$, $x=2$. Division gives $f(x)=2+\frac{x + 5}{x^{2} - 4}$. End asymptote: $y=2$. The remainder term tends to zero. Vertical asymptote(s): $x=-2$, $x=2$. $x\to -2^-:\ y\to \infty$, $x\to -2^+:\ y\to -\infty$; $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(- \frac{3}{2},0\right)$, $\left(1,0\right)$, $\left(0,\frac{3}{4}\right)$. Differentiate: $f' (x)=- \frac{x^{2} + 10 x + 4}{\left(x - 2\right)^{2} \left(x + 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(-5 - \sqrt{21},\frac{\sqrt{21}}{8} + \frac{11}{8}\right)\ \text{(local minimum)}$, $\left(-5 + \sqrt{21},\frac{11}{8} - \frac{\sqrt{21}}{8}\right)\ \text{(local maximum)}$. Relative to $y=2$, use $f(x)-(2)=\frac{x + 5}{x^{2} - 4}$. $(-\infty,-5)$ below ; $(-5,-2)$ above ; $(-2,2)$ below ; $(2,\infty)$ above. Intersection with horizontal asymptote: $\left(-5,2\right)$. Move everything to the left: $\frac{x + 5}{\left(x - 2\right) \left(x + 2\right)}\leq0$. Critical values: $x=-5$, $x=-2$, $x=2$. Interval signs (from left to right): -, +, -, +. Include equality only at allowed zeros; exclude denominator zeros. Solution: $\left(-\infty, -5\right] \cup \left(-2, 2\right)$.

![Solution sketch.](graphs/sol_10_2.svg)

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  5**

### Question 3

Cross-multiply: $x^{2} \left(y - 1\right) - 2 x + y - 4=0$. For $y - 1\ne0$, $\Delta=- 4 \left(y^{2} - 5 y + 3\right)\geq0$. This gives $\left[\frac{5}{2} - \frac{\sqrt{13}}{2}, \frac{\sqrt{13}}{2} + \frac{5}{2}\right]$ before checking the degenerate case. $y=1$: $- 2 x - 3=0$ has a real solution. Therefore the range is $\left[\frac{5}{2} - \frac{\sqrt{13}}{2}, \frac{\sqrt{13}}{2} + \frac{5}{2}\right]$. Domain: all real $x$. Division gives $f(x)=1+\frac{2 x + 3}{x^{2} + 1}$. End asymptote: $y=1$. The remainder term tends to zero. No vertical asymptotes. Intercepts: $\left(0,4\right)$. Differentiate: $f' (x)=- \frac{2 \left(x^{2} + 3 x - 1\right)}{\left(x^{2} + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(- \frac{\sqrt{13}}{2} - \frac{3}{2},\frac{5}{2} - \frac{\sqrt{13}}{2}\right)\ \text{(local minimum)}$, $\left(- \frac{3}{2} + \frac{\sqrt{13}}{2},\frac{\sqrt{13}}{2} + \frac{5}{2}\right)\ \text{(local maximum)}$. Relative to $y=1$, use $f(x)-(1)=\frac{2 x + 3}{x^{2} + 1}$. $(-\infty,- \frac{3}{2})$ below ; $(- \frac{3}{2},\infty)$ above.

![Solution sketch.](graphs/sol_10_3.svg)

The intersection with $y=1$ occurs at $x=-\dfrac32$, since $2x+3=0$. The endpoints of the discriminant interval are both attained, as confirmed by the stationary points.

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  6**

### Question 4

Domain: exclude $x=2$. Division gives $f(x)=x + 5+\frac{6}{x - 2}$. End asymptote: $y=x + 5$. The remainder term tends to zero. Vertical asymptote(s): $x=2$. $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(-4,0\right)$, $\left(1,0\right)$, $\left(0,2\right)$. Differentiate: $f' (x)=\frac{x^{2} - 4 x - 2}{\left(x - 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(2 - \sqrt{6},7 - 2 \sqrt{6}\right)\ \text{(local maximum)}$, $\left(2 + \sqrt{6},2 \sqrt{6} + 7\right)\ \text{(local minimum)}$. Relative to $y=x + 5$, use $f(x)-(x + 5)=\frac{6}{x - 2}$. $(-\infty,2)$ below ; $(2,\infty)$ above. Keep the part with $x\geq0$, then reflect it in the $y$-axis. Vertical asymptote(s): $x=-2$, $x=2$. Right tail $y=x + 5$; left tail $y=5 - x$. Zeros: $\left(-1,0\right)$, $\left(1,0\right)$. The $y$-intercept is $\left(0,2\right)$.

![Solution sketches.](graphs/sol_10_4.svg)

On the right half of the original graph the numerator $(x+4)(x-1)$ and denominator $x-2$ show that $f(x)\geq0$ for $0\leq x\leq1$ or $x>2$. Reflect these intervals: $\boxed{-1\leq x\leq1\ \text{or}\ x<-2\ \text{or}\ x>2}$.

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  7**

### Question 5

Domain: all real $x$. No asymptote (the reduced expression is polynomial). No vertical asymptotes. Intercepts: $\left(-1,0\right)$, $\left(3,0\right)$, $\left(0,-3\right)$. Differentiate: $f' (x)=2 \left(x - 1\right)$. Solving $f'(x)=0$ gives $\left(1,-4\right)\ \text{(local minimum)}$. Reciprocate: $y=\frac{1}{x^{2} - 2 x - 3}$. Preserve the original exclusions, and exclude zeros of $f$. Domain: exclude $x=-1$, $x=3$. End asymptote: $y=0$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$, $x=3$. $x\to -1^-:\ y\to \infty$, $x\to -1^+:\ y\to -\infty$; $x\to 3^-:\ y\to -\infty$, $x\to 3^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{1}{3}\right)$. Differentiate: $f' (x)=- \frac{2 \left(x - 1\right)}{\left(x - 3\right)^{2} \left(x + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(1,- \frac{1}{4}\right)\ \text{(local maximum)}$. Relative to $y=0$, use $f(x)-(0)=\frac{1}{x^{2} - 2 x - 3}$. $(-\infty,-1)$ above ; $(-1,3)$ below ; $(3,\infty)$ above. Require $f(x)\geq0$, so $x\in \left(-\infty, -1\right] \cup \left[3, \infty\right)$. Draw both $y=\pm\sqrt{f(x)}$. Vertical asymptote(s): none. As $x\to -\infty$, the two branches are unbounded. As $x\to +\infty$, the two branches are unbounded. Oblique asymptotes: $y=x - 1$, $y=1 - x$. This follows from the leading quadratic term and the linear term, or by rationalising the difference with its linear approximation. Axis intercepts: $\left(-1,0\right)$, $\left(3,0\right)$.

![Solution sketches.](graphs/sol_10_5.svg)

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  8**

### Question 6

Division gives $y=x+a+2+\dfrac{b+2a+4}{x-2}$. Comparing the quotient with $x-2$ gives $a=-4$. Substitution of $x=0$ gives $-\dfrac b2=-\dfrac72$, so $b=7$. Domain: exclude $x=2$. Division gives $f(x)=x - 2+\frac{3}{x - 2}$. End asymptote: $y=x - 2$. The remainder term tends to zero. Vertical asymptote(s): $x=2$. $x\to 2^-:\ y\to -\infty$, $x\to 2^+:\ y\to \infty$. Intercepts: $\left(0,- \frac{7}{2}\right)$. Differentiate: $f' (x)=\frac{x^{2} - 4 x + 1}{\left(x - 2\right)^{2}}$. Solving $f'(x)=0$ gives $\left(2 - \sqrt{3},- 2 \sqrt{3}\right)\ \text{(local maximum)}$, $\left(\sqrt{3} + 2,2 \sqrt{3}\right)\ \text{(local minimum)}$. Relative to $y=x - 2$, use $f(x)-(x - 2)=\frac{3}{x - 2}$. $(-\infty,2)$ below ; $(2,\infty)$ above. Cross-multiply: $- x^{2} + x \left(y + 4\right) - 2 y - 7=0$. For $-1\ne0$, $\Delta=y^{2} - 12\geq0$. This gives $\left(-\infty, - 2 \sqrt{3}\right] \cup \left[2 \sqrt{3}, \infty\right)$ before checking the degenerate case.  Therefore the range is $\left(-\infty, - 2 \sqrt{3}\right] \cup \left[2 \sqrt{3}, \infty\right)$.

![Solution sketch.](graphs/sol_10_6.svg)

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  9**

### Question 7

Domain: exclude $x=-1$, $x=1$. Division gives $f(x)=1+\frac{2}{x^{2} - 1}$. End asymptote: $y=1$. The remainder term tends to zero. Vertical asymptote(s): $x=-1$, $x=1$. $x\to -1^-:\ y\to \infty$, $x\to -1^+:\ y\to -\infty$; $x\to 1^-:\ y\to -\infty$, $x\to 1^+:\ y\to \infty$. Intercepts: $\left(0,-1\right)$. Differentiate: $f' (x)=- \frac{4 x}{\left(x - 1\right)^{2} \left(x + 1\right)^{2}}$. Solving $f'(x)=0$ gives $\left(0,-1\right)\ \text{(local maximum)}$. Relative to $y=1$, use $f(x)-(1)=\frac{2}{x^{2} - 1}$. $(-\infty,-1)$ above ; $(-1,1)$ below ; $(1,\infty)$ above. Move everything to the left: $\frac{3 x^{2} - 1}{\left(x - 1\right) \left(x + 1\right)}\leq0$. Critical values: $x=-1$, $x=- \frac{\sqrt{3}}{3}$, $x=\frac{\sqrt{3}}{3}$, $x=1$. Interval signs (from left to right): +, -, +, -, +. Include equality only at allowed zeros; exclude denominator zeros. Solution: $\left(-1, - \frac{\sqrt{3}}{3}\right] \cup \left[\frac{\sqrt{3}}{3}, 1\right)$. Keep the original graph where $f(x)\geq0$. Reflect the part on $\left(-1, 1\right)$ in the $x$-axis. Vertical asymptotes stay at $x=-1$, $x=1$. As $x\to -\infty$, the asymptote is $y=1$. As $x\to +\infty$, the asymptote is $y=1$. The zeros stay at none. The $y$-intercept is $\left(0,1\right)$.

![Solution sketches.](graphs/sol_10_7.svg)

For (d), the reflected middle branch satisfies $|f(x)|\leq2$ for $-\dfrac1{\sqrt3}\leq x\leq\dfrac1{\sqrt3}$. The outer branches meet $y=2$ at $x=\pm\sqrt3$ and are below it further from the poles. The full answer is $x\leq-\sqrt3$ or $-\dfrac1{\sqrt3}\leq x\leq\dfrac1{\sqrt3}$ or $x\geq\sqrt3$.

---

## Solutions: Mixed examination problems

**TEACHER SOLUTIONS  |  LESSON 10  |  10**

### Question 8

Divide: $y=x+\dfrac{k}{x}$. The asymptotes are $x=0$ and $y=x$. The derivative $y\,\!\prime=1-\dfrac{k}{x^2}$ vanishes exactly when $x^2=k$. For $k>0$, the points are $(-\sqrt{k},-2\sqrt{k})$ (maximum) and $(\sqrt{k},2\sqrt{k})$ (minimum); no x-intercepts. The remainder sign places the left branch below and right above the asymptote. For $k<0$, $y\,\!\prime>0$ and the remainder sign is reversed, so the left branch is above and the right below. The x-intercepts are $(\pm\sqrt{-k},0)$. No y-intercept in either case. The diagrams use $k=4$ and $k=-4$ as representative examples.

![Solution sketches.](graphs/sol_10_8.svg)



For (e), the horizontal line $y=m$ meets the curve zero times if $|m|<2\sqrt{k}$, once if $|m|=2\sqrt{k}$ and twice if $|m|>2\sqrt{k}$.