# Continuous random variables

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Probability & Statistics / Chapter 01 / Review edition

Probability is an area, cumulative probability is accumulated area, and the expectation of a function is a weighted average. This chapter builds these three ideas into the methods needed to solve Paper 4 questions involving piecewise densities, percentiles and transformed random variables.

| Lesson | Topic | Main examination action |
|---|---|---|
| 1.1 | Continuous random variables and probability density | Verify and normalise a density |
| 1.2 | Piecewise probability density functions | Split probability areas and recover parameters |
| 1.3 | Cumulative distribution functions | Build and differentiate a complete CDF |
| 1.4 | Median, quartiles, percentiles and mode | Choose the correct branch and solve |
| 1.5 | Expectations and variances of functions | Use $E(g(X))$ without changing the density |
| 1.6 | Distributions on infinite intervals | Evaluate limits of integrals |
| 1.7 | Increasing transformations | Map the support and derive the new distribution |
| 1.8 | Decreasing transformations | Reverse the probability inequality |
| 1.9 | Transformations of piecewise distributions | Map breakpoints and handle simple multiple branches |
| 1.10 | Mixed examination problems | Select and combine methods |

### Prerequisite knowledge (9709 Papers 5 and 6)

For a discrete random variable, $E(X)=\sum xp$ and $\operatorname{Var}(X)=\sum x^2p-\{E(X)\}^2$. For continuous variables we replace sums with integrals. Recall integration of powers, exponentials and $\frac1x$, differentiation, conditional probability, and independence. The first two lessons recap the necessary S2 foundations rather than assuming you have already studied every topic in S2.

### Scope and study route

This independent course follows [Cambridge 9231 syllabus 2026–2027, Version 5](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 4.1 (p. 27), MF19 (p. 38), and the supplied Further Probability & Statistics Coursebook, Chapter 8 (printed pp. 154–188). The [2027 specimen Paper 04](https://www.cambridgeinternational.org/Images/766427-2027-specimen-paper-04.pdf), Q5, illustrates the need to combine finite and infinite pieces, quantiles, variance and a nonlinear expectation. The [specimen mark scheme](https://www.cambridgeinternational.org/Images/766420-2027-specimen-mark-scheme-paper-04.pdf) reinforces the need to show integrals on the correct intervals. The lessons, examples and practice are original; suggested marks are not official Cambridge marks. Only simple one-variable transformations are needed. No joint densities, multivariable Jacobians or moment-generating functions. 

Throughout, $f$ denotes a PDF, $F$ the CDF of $X$, and $G$ the CDF of $Y$. A PDF is specified as zero outside its stated intervals. Its value at an isolated endpoint does not affect probabilities. Give exact answers when requested; otherwise use 3 significant figures unless another accuracy is stated.

## Lesson 1.1: Continuous random variables and probability density

**Learning objectives.** Distinguish density from probability, use area to calculate probabilities, verify both density conditions, and find a normalising constant.

### From a histogram to a density

A discrete variable takes separated values. For a continuous variable (for example, a time or a length), a single exact value has probability zero. In a relative-frequency histogram, the area of a bar is a proportion. A smooth density curve is a model for the same idea: areas represent probabilities. A high curve means that probability is concentrated in that region, not that the probability of an exact value is high.

![The histogram has total area 1; the limiting density curve has the same total area.](diagrams/histogram_density.svg){width=80%}

::: {.keybox title="Key idea"}

For a valid probability density function, $f(x)\ge 0$ throughout the specified intervals and
$$\int_{-\infty}^{\infty}f(x)\,\mathrm dx=1.$$
For $a<b$,
$$P(a<X<b)=\int_a^b f(x)\,\mathrm dx.$$
Since $P(X=a)=0$, strict and non-strict inequalities have the same probability. Density itself may exceed 1. Always check non-negativity as well as total area.

:::

### Worked Example 1.1.1: Density can exceed one

A machine fills a container to a depth $X$ cm. The model is a constant density of height $h$ for $2\le x\le 2.4$, zero otherwise. Determine $h$ and find $P(2.1<X<2.3)$.

**Solution.**

The graph is a rectangle of width $0.4$. Its total area must be 1, so $0.4h=1$ and $h=2.5$.

![A density greater than one is allowed because the total area is one.](diagrams/high_density.svg){width=80%}

The shaded probability is $(2.3-2.1)\times2.5=\boxed{0.5}$. The ordinate 2.5 is not a probability. The probability of exactly 2.1 cm is zero.

### Worked Example 1.1.2: Find a constant and a probability

The variable $X$ has density $f(x)=k(x+2)$ for $1\le x\le4$, zero otherwise. Find $k$ and $P(2<X<3)$.

**Solution.**

The expression $x+2$ is positive throughout the interval. Normalise:
$$k\int_1^4(x+2)\,\mathrm dx=k\left[\frac{x^2}{2}+2x\right]_1^4=\frac{27k}{2}=1.$$
Thus $k=\frac{2}{27}$, which is positive.

$$P(2<X<3)=\int_{2}^{3} \left(\frac{2 x}{27} + \frac{4}{27}\right)\,\mathrm dx=\frac{1}{3}.$$

![Only the portion from 2 to 3 represents the requested probability.](diagrams/normalise_area.svg){width=80%}

### Worked Example 1.1.3: Reject an invalid model

Explain whether $f(x)=x-\frac12$ for $0\le x\le2$, zero otherwise, is a PDF.

**Solution.**

Although
$$\int_0^2\left(x-\frac12\right)\,\mathrm dx=\left[\frac{x^2}{2}-\frac x2\right]_0^2=1,$$
$f(x)<0$ for $0\le x<\frac12$. For instance, the integral from 0 to $\frac12$ is $-\frac18$. That would be a negative probability. Therefore $f$ is **not** a PDF.

![Positive and negative signed areas cannot represent a valid probability model.](diagrams/invalid_signed.svg){width=80%}

### Worked Example 1.1.4: Read a density from its graph

The graph of a density consists of a straight line on $0\le x\le3$ and is zero elsewhere. Find $k$, write down the formula for $f(x)$ on this interval, and determine $P(X>2)$.

![The nonzero part of the density. The vertical scale is expressed in terms of k.](diagrams/trapezoid_unknown.svg){width=80%}

**Solution.**

The trapezium has area $\frac12(k+3k)\times3=6k$. Therefore $k=\frac16$.

The intercept is $\frac16$ and the gradient is $\frac{3k-k}{3}=\frac19$. Hence

$$f(x)=\begin{cases}\frac{x}{9} + \frac{1}{6} & 0\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

$$P(X>2)=\int_{2}^{3} \left(\frac{x}{9} + \frac{1}{6}\right)\,\mathrm dx=\frac{4}{9}.$$

An alternative is to calculate the trapezium area from $x=2$ to $x=3$. Both methods give the same answer.

::: {.tipbox title="Stop and Think"}

A density has $f(4)=1.8$. Which statement must be true? A: $P(X=4)=1.8$. B: The density is invalid. C: $P(X=4)=0$. D: $P(X>4)=0.8$.

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.1-Y1.** Find $c$ if $f(x)=cx$ for $0\le x\le3$, zero otherwise. Hence find $P(X<2)$.

**1.1-Y2.** The density is $f(x)=kx^2$ for $1\le x\le2$, zero otherwise. A student writes $P(X=1.5)=f(1.5)$. Explain the error, find $k$ and find $P(X>1.5)$.

### Independent Practice

**1.1-P1.** A student proposes $f(x)=\frac13$ on $2\le x\le4$ and zero otherwise. State whether this is a valid PDF, giving a reason. How could the height be corrected?

**1.1-P2.** The density is $f(x)=\frac{2x}{a^2}$ on $0\le x\le a$, where $a>0$. Given $P(X<3)=\frac14$, determine $a$.

**1.1-P3.** A density is shown in the diagram. Determine $h$, find the formula for the density, and calculate $P(X>1)$.

![Density graph for question 1.1-P3.](diagrams/triangle_prompt.svg){width=80%}

**1.1-P4.** A uniformly modelled measurement $X$ is restricted to $1\le x\le3$. Find $P(0<X<2)$ and explain why integrating from 0 does not require extending the nonzero density to 0.

**1.1-P5.** The function $f(x)=c(x+2)$ for $-1\le x\le2$, zero elsewhere, is a density. Find $c$ and the exact value of $P(X<0)$.

**1.1-P6.** For $f(x)=3x^2$ on $0\le x\le1$ and zero otherwise, find $P(X>0.6)$ without first evaluating the upper-tail integral. Explain why your answer is unchanged if $>$ is replaced by $\ge$.

## Lesson 1.2: Piecewise probability density functions

**Learning objectives.** Read and construct a piecewise PDF, split integrals at every breakpoint, recover unknown constants and use probability areas in conditional and independent-event calculations.

### One distribution, several formulas

A PDF can change formula at a breakpoint and may even jump. There is no requirement that two adjacent pieces have the same height unless the question explicitly says that the density graph joins continuously. The total area is the sum of the areas of the pieces. A region where the density is zero contributes no probability.

When asked for $P(a<X<b)$, mark $a$, $b$ and every breakpoint between them on a number line. Integrate only over the overlap between the event and each nonzero piece.

### Worked Example 1.2.1: Split the event at a breakpoint

A density is defined by $kx$ for $0\le x<2$ and $k(5-x)$ for $2\le x\le5$, zero otherwise. Find $k$ and $P(1<X<4)$.

**Solution.**

Normalisation uses both intervals:
$$k\int_0^2x\,\mathrm dx+k\int_2^5(5-x)\,\mathrm dx=2k+\frac92k=1.$$
So $k=\frac2{13}$. Both pieces are non-negative.

![The probability crosses the breakpoint at x = 2.](diagrams/split_probability.svg){width=80%}

$$P(1<X<4)=\int_{1}^{2} \frac{2 x}{13}\,\mathrm dx+\int_{2}^{4} \left(\frac{10}{13} - \frac{2 x}{13}\right)\,\mathrm dx=\frac{11}{13}.$$

### Worked Example 1.2.2: Recover a piecewise formula from geometry

The graph shows a density with a peak of height $h$. Find $h$ and express the density as a piecewise function. Hence find $P(X>4)$.

![Two straight-line segments forming a triangular density.](diagrams/triangular_piece_prompt.svg){width=80%}

**Solution.**

The triangle has area $\frac12\times5h=1$, so $h=\frac25$. The increasing line passes through $(1,0)$ and $(3,\frac25)$, giving slope $\frac15$. The decreasing line passes through $(3,\frac25)$ and $(6,0)$, giving slope $-\frac2{15}$. Hence

$$f(x)=\begin{cases}\frac{x}{5} - \frac{1}{5} & 1\le x<3\\[3pt]\frac{4}{5} - \frac{2 x}{15} & 3\le x\le 6\\[3pt]0 & \text{otherwise}\end{cases}$$

$$P(X>4)=\int_{4}^{6} \left(\frac{4}{5} - \frac{2 x}{15}\right)\,\mathrm dx=\frac{4}{15}.$$

The last probability is also the area of a triangle of base 2 and height $f(4)=\frac4{15}$.

### Worked Example 1.2.3: A gap in the possible values

The density is $c$ for $-2\le x<-1$, $2c$ for $1\le x\le3$, and zero otherwise. Find $c$, $P(-1.5<X<2)$ and $P(X>2\mid X>0)$.

**Solution.**

Normalising gives $c\times1+2c\times2=5c=1$, hence $c=\frac15$.

![The gap between −1 and 1 contributes no area.](diagrams/gap_probability.svg){width=80%}

$$P(-1.5<X<2)=\int_{- \frac{3}{2}}^{-1} \frac{1}{5}\,\mathrm dx+\int_{1}^{2} \frac{2}{5}\,\mathrm dx=\frac{1}{2}.$$

$$P(X>2\mid X>0)=\frac{P(X>2)}{P(X>0)}=\frac{\frac{2}{5}}{\frac{4}{5}}=\frac12.$$

### Worked Example 1.2.4: Determine two unknown coefficients

A variable has PDF $ax$ for $0\le x<2$ and $b$ for $2\le x\le5$, zero otherwise. It is given that $P(X<2)=\frac13$. Find $a,b$ and $P(X>4)$.

**Solution.**

The probability condition gives
$$\int_0^2ax\,\mathrm dx=2a=\frac13,$$
so $a=\frac16$. Total area gives $2a+3b=1$, hence $b=\frac29$. Both coefficients are non-negative. The density does not need to be continuous at 2.

$$f(x)=\begin{cases}\frac{x}{6} & 0\le x<2\\[3pt]\frac{2}{9} & 2\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

![The first part has area one third and the second part two thirds.](diagrams/two_coefficients.svg){width=80%}

$$P(X>4)=\int_{4}^{5} \frac{2}{9}\,\mathrm dx=\frac{2}{9}.$$

::: {.tipbox title="Exam tip"}

To determine two unknown constants, look for two independent conditions. Total probability equals 1; a given probability, a stated median, or an explicitly stated continuous join can provide another equation. Do not assume continuity of a PDF.

:::

::: {.tipbox title="Stop and Think"}

At $x=2$, the density jumps from $0.4$ to $0.1$. Does this create a point probability of $0.3$? Explain.

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.2-Y1.** The PDF equals $k$ on $0\le x<1$ and $k$ on $1\le x\le4$. Find $k$ and $P(0.5<X<2.5)$. Explain why this can also be treated as one interval.

**1.2-Y2.** The density is $kx$ on $0\le x\le2$, and $2k$ on $3\le x\le6$, zero otherwise. Find $k$ and $P(1<X<4)$.

### Independent Practice

**1.2-P1.** A density is $kx$ on $0\le x<2$ and $k(4-x)$ on $2\le x\le4$, zero otherwise. Find $k$ and $P(1<X<3)$ by symmetry or integration.

**1.2-P2.** The density is $a$ on $1\le x<2$ and $b$ on $2\le x\le4$. The question states that the density graph joins continuously at 2. Determine $a,b$ and $P(X<2.5)$.

**1.2-P3.** A density is $\frac12$ on $0\le x\le1$ and $\frac14$ on $2\le x\le4$. Find $P(X>3\mid X>1)$ and the probability that two independent observations are both in the gap $1<X<2$.

**1.2-P4.** For a density $f(x)=ax$ on $0\le x<1$ and $b$ on $1\le x\le3$, suppose $P(X>1)=\frac23$. Determine the constants and the probability that exactly one of two independent observations exceeds 1.

**1.2-P5.** The graph is a valid density. Find its area on the interval $1.5<X<3$ and state $P(X=1)$.

![The graph represents two separated uniform pieces.](diagrams/piece_gap_prompt.svg){width=80%}

**1.2-P6.** Find $b>1$ such that $f(x)=\frac23x$ for $0\le x<1$ and $\frac13$ for $1\le x\le b$, zero otherwise, is a density. Hence calculate $P(X>2)$.

## Lesson 1.3: Cumulative distribution functions

**Learning objectives.** Understand accumulated probability, derive a complete CDF from a PDF, recover the PDF by differentiation, and determine constants using continuity and endpoint conditions.

### Accumulated probability

The cumulative distribution function is $F(x)=P(X\le x)$. It measures the total probability to the left of $x$. Use a dummy variable $t$ inside the integral to distinguish the moving upper limit from the variable of integration:
$$F(x)=\int_{-\infty}^{x}f(t)\,\mathrm dt.$$
The CDF of a continuous variable with a density is continuous and non-decreasing, stays between 0 and 1, and tends to 0 and 1 at the left and right extremes. For bounded support $[a,b]$, $F(x)=0$ for $x<a$ and $F(x)=1$ for $x>b$. On smooth parts, $f(x)=F'(x)$. A constant part of $F$ means zero density, not necessarily zero accumulated probability.

Once $F$ is known, $P(a<X<b)=F(b)-F(a)$ and $P(X>a)=1-F(a)$. These formulas are valid even if one endpoint lies outside the support.

::: {.keybox title="Key method"}

For each branch starting at $c$, use
$$F(x)=F(c)+\int_c^x f(t)\,\mathrm dt.$$
The term $F(c)$ carries the accumulated area from previous branches. Alternatively, integrate each branch indefinitely and choose its constant using continuity and the endpoint values. Do not start each branch at zero.

:::

### Worked Example 1.3.1: Build a CDF on a single interval

Find the cumulative distribution function of $X$ with density

$$f(x)=\begin{cases}\frac{3 \left(x - 1\right)^{2}}{8} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

and hence find $P(1.5<X<2.5)$.

**Solution.**

Before 1 the probability is zero. On the support,

$$F(x)=\int_{1}^{x} \frac{3 \left(t - 1\right)^{2}}{8}\,\mathrm dt=\frac{x^{3}}{8} - \frac{3 x^{2}}{8} + \frac{3 x}{8} - \frac{1}{8}\quad(1\le x<3)$$

Include the exterior branches:

$$F(x)=\begin{cases}0 & x<1\\[3pt]\frac{x^{3}}{8} - \frac{3 x^{2}}{8} + \frac{3 x}{8} - \frac{1}{8} & 1\le x<3\\[3pt]1 & 3\le x\end{cases}$$

Check $F(1)=0$ and $F(3)=1$; between them the curve increases.

![Accumulated probability rises from zero at x = 1 to one at x = 3.](diagrams/cdf_single.svg){width=80%}

$$P(1.5<X<2.5)=F(2.5)-F(1.5)=\frac{27}{64}-\frac{1}{64}=\frac{13}{32}.$$

### Worked Example 1.3.2: Carry probability across a jump in the density

The density is

$$f(x)=\begin{cases}\frac{x}{2} & 0\le x<1\\[3pt]\frac{3}{8} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the cumulative distribution function, and show that it is continuous at 1.

**Solution.**

![The first area is 1/4. The second area is 3/4.](diagrams/jump_pdf.svg){width=80%}

For $0\le x<1$,
$$F(x)=\int_0^x\frac t2\,\mathrm dt=\frac{x^2}{4}.$$
At $x=1$ this reaches $\frac14$. For $1\le x\le3$,
$$F(x)=\frac14+\int_1^x\frac38\,\mathrm dt=\frac{3x-1}{8}.$$
The second expression also equals $\frac14$ at 1, so $F$ is continuous. The full result is

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{2}}{4} & 0\le x<1\\[3pt]\frac{3 x}{8} - \frac{1}{8} & 1\le x<3\\[3pt]1 & 3\le x\end{cases}$$

![The CDF is continuous although its gradient changes at x = 1.](diagrams/jump_cdf.svg){width=80%}

The two outside branches are part of the answer. At the breakpoint, either matching expression may be used.

### Worked Example 1.3.3: Interpret a flat interval of a CDF

The PDF of $X$ is

$$f(x)=\begin{cases}\frac{1}{4} & 0\le x\le 1\\[3pt]\frac{3}{8} & 3\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

Find $F(x)$ and calculate $P(0.5<X<4\mid X>0.5)$. Explain what happens between 1 and 3.

**Solution.**

$$F(x)=\int_{0}^{x} \frac{1}{4}\,\mathrm dt=\frac{x}{4}\quad(0\le x<1)$$

$$F(x)=\frac{1}{4}+\int_{3}^{x} \frac{3}{8}\,\mathrm dt=\frac{3 x}{8} - \frac{7}{8}\quad(3\le x<5)$$

Include the exterior branches and any gaps:

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x}{4} & 0\le x<1\\[3pt]\frac{1}{4} & 1\le x<3\\[3pt]\frac{3 x}{8} - \frac{7}{8} & 3\le x<5\\[3pt]1 & 5\le x\end{cases}$$

![The plateau at 1/4 means the interval from 1 to 3 has no additional probability.](diagrams/cdf_plateau.svg){width=80%}

The conditional event is contained in $X>0.5$. Therefore
$$P(0.5<X<4\mid X>0.5)=\frac{F(4)-F(0.5)}{1-F(0.5)}=\frac{\frac{5}{8}-\frac{1}{8}}{1-\frac{1}{8}}=\frac47.$$
The CDF stays at $\frac14$ across the gap because the first piece has already contributed that much probability.

### Worked Example 1.3.4: Recover unknown CDF constants and the density

The CDF is
$$F(x)=\begin{cases}0&x<0,\\ ax^2&0\le x<2,\\1-b(5-x)^2&2\le x\le5,\\1&x>5.\end{cases}$$
Given $F(3)=\frac34$, determine $a,b$ and the PDF.

**Solution.**

Since $3$ lies in the second nonconstant branch,
$$1-4b=\frac34\quad\Rightarrow\quad b=\frac1{16}.$$
Continuity at 2 requires $4a=1-9b=\frac7{16}$, hence $a=\frac7{64}$.

Differentiate each branch, not the entire piecewise expression as if it were a single formula. Outside the support the derivative is zero.

$$f(x)=\begin{cases}\frac{7 x}{32} & 0\le x<2\\[3pt]\frac{5}{8} - \frac{x}{8} & 2\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

Both branches are non-negative. Their total area equals $F(5)-F(0)=1$.

![The density is obtained from the gradients of the two curved CDF pieces.](diagrams/recovered_cdf.svg){width=80%}

::: {.tipbox title="Stop and Think"}

A proposed CDF is $F(x)=0$ for $x<0$, $F(x)=\frac{x}{4}$ for $0\le x<2$, and $F(x)=1$ for $x\ge2$. Could this be the CDF of a variable having only a continuous PDF?

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.3-Y1.** Obtain the complete CDF of the density

$$f(x)=\begin{cases}\frac{x}{2} + \frac{1}{2} & -1\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

and use it to find $P(-0.5<X<0.5)$.

**1.3-Y2.** Obtain the full PDF and calculate $P(X>3)$ from this CDF:

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{2}}{8} & 0\le x<2\\[3pt]\frac{x}{4} & 2\le x<4\\[3pt]1 & 4\le x\end{cases}$$

### Independent Practice

**1.3-P1.** The PDF is

$$f(x)=\begin{cases}\frac{8}{9} - \frac{2 x}{9} & 1\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

Show that $F(x)=1-\frac{(4-x)^2}{9}$ on the support. Give its complete definition.

**1.3-P2.** Sketch the cumulative distribution function for the PDF

$$f(x)=\begin{cases}\frac{1}{4} & 0\le x\le 2\\[3pt]\frac{1}{2} & 4\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.3-P3.** The CDF has the form
$$F(x)=\begin{cases}0&x<0,\\ax^2&0\le x<1,\\ bx+c&1\le x\le2,\\1&x>2.\end{cases}$$
Given $F(1)=\frac12$, find $a,b,c$, and obtain the density.

**1.3-P4.** The CDF of $X$ is

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{3}}{16} & 0\le x<2\\[3pt]\frac{x}{4} & 2\le x<4\\[3pt]1 & 4\le x\end{cases}$$

Find $f(x)$ and $P(1<X<3)$.

**1.3-P5.** The CDF has $F(2)=0.16$, $F(4)=0.61$, $F(7)=0.93$. Given that $X>2$, find the probability that $X<7$. Also find the probability that neither of two independent observations lies between 4 and 7.

**1.3-P6.** A proposed CDF is $F(x)=x(2-x)$ for $0\le x\le2$, 0 to its left and 1 to its right. Give two reasons why this cannot be a continuous distribution function.

## Lesson 1.4: Median, quartiles, percentiles and mode

**Learning objectives.** Identify the correct CDF branch before solving for a percentile, justify a stated numerical accuracy, and distinguish the location of maximum density from the median and mean.

### Which quantity are you being asked to find?

A percentile is a value of the variable, not a probability. The $100p$th percentile $q$ satisfies $F(q)=p$ (assuming a unique crossing). The median has $p=\frac12$, and the lower and upper quartiles have $p=\frac14$ and $p=\frac34$. The interquartile range is $Q_3-Q_1$. The mode is the location of maximum density. The mean is the weighted average, not necessarily any of the above.

For piecewise densities, evaluate $F$ at each breakpoint first. The first branch whose cumulative range contains $p$ contains the required percentile. When a CDF is flat exactly at $p$, the percentile may not be unique under the equation $F(q)=p$; the usual lower quantile is the first point reaching $p$. The exam-style questions here have unique requested percentiles unless stated otherwise.

### Worked Example 1.4.1: Quartiles on different branches

The density is

$$f(x)=\begin{cases}\frac{x}{3} & 0\le x<2\\[3pt]\frac{1}{3} & 2\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the median and the interquartile range.

**Solution.**

On the first interval, $F(x)=\frac{x^2}{6}$, and $F(2)=\frac23$. On the second interval,
$$F(x)=\frac23+\frac{x-2}{3}=\frac x3.$$
The lower quartile and the median lie below 2, but the upper quartile lies above 2.

![The horizontal lines identify which branch reaches each cumulative probability.](diagrams/quantile_branches.svg){width=80%}

Solve only on those branches:
$$\frac{Q_1^2}{6}=\frac14,\qquad\frac{m^2}{6}=\frac12,\qquad\frac{Q_3}{3}=\frac34.$$
$$Q_1=\frac{\sqrt6}{2},\qquad m=\sqrt3,\qquad Q_3=\frac94.$$
$$\boxed{\operatorname{IQR}=\frac94-\frac{\sqrt6}{2}}.$$

### Worked Example 1.4.2: An exact percentile of an exponential CDF

The cumulative distribution function is

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{1 - e^{x}}{1 - e^{2}} & 0\le x<2\\[3pt]1 & 2\le x\end{cases}$$

Find the 80th percentile, giving an exact answer. Also find the probability that $X$ exceeds this percentile.

**Solution.**

The target $0.8=\frac45$ lies between $F(0)=0$ and $F(2)=1$.
$$\frac{e^q-1}{e^2-1}=\frac45.$$
$$e^q=\frac{1+4e^2}{5}\quad\Rightarrow\quad \boxed{q=\ln\left(\frac{1+4e^2}{5}\right)}.$$

The probability above this point is $1-0.8=0.2$. The value $q$ is a location; it is not equal to 0.8.

### Worked Example 1.4.3: Show that a median is correct to three significant figures

The density is

$$f(x)=\begin{cases}\frac{3 x^{2}}{20} + \frac{3}{10} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Show that its median is 1.3, correct to 3 significant figures.

**Solution.**

The CDF on $0\le x\le2$ is $F(x)=\frac{x^3+6x}{20}$. Therefore the median satisfies $x^3+6x-10=0$. To show the stated rounding, test the endpoints of the rounding interval, not just the rounded value.

$$F(\frac{259}{200})\approx 0.497087<0.5<0.502622\approx F(\frac{261}{200}).$$

The CDF is continuous and strictly increasing on the support, since $f(x)>0$. Thus $1.295<m<1.305$ and the unique median rounds to **1.3** (3 s.f.).

![The median lies between the two rounding boundaries.](diagrams/rounding_bracket.svg){width=80%}

### Worked Example 1.4.4: The mode can be an endpoint

The density is

$$f(x)=\begin{cases}\frac{\left(x - 2\right)^{2}}{6} + \frac{1}{6} & 0\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

Find its mode, justifying your answer.

**Solution.**

Differentiate on the interval: $f'(x)=\frac{x-2}{3}$, so the stationary point is $x=2$. Since $f''(x)=\frac13>0$, it is a minimum. Compare the density values at the endpoints and the stationary point:
$$f(0)=\frac56,\qquad f(2)=\frac16,\qquad f(3)=\frac13.$$
Thus the maximum density occurs at $x=0$. The mode is $\boxed{0}$, not $\frac56$.

![The stationary point is a minimum. The highest density is at the left endpoint.](diagrams/endpoint_mode.svg){width=80%}

::: {.warnbox title="Common mistake"}

Do not set $f(m)=0.5$ to find the median. Set $F(m)=0.5$, or use the area equation $\int_{-\infty}^m f(x)\,\mathrm dx=0.5$. To find the mode, compare the PDF at stationary points, endpoints and relevant piecewise joins. Do not return the density height instead of the value of $x$.

:::

::: {.tipbox title="Stop and Think"}

The PDF has its maximum at 1 and $F(1)=0.30$. Is 1 the median, the mode, both, or neither?

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.4-Y1.** Find the exact median and upper quartile of

$$f(x)=\begin{cases}\frac{x}{8} & 0\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.4-Y2.** For the PDF

$$f(x)=\begin{cases}\frac{1}{3} & 0\le x<1\\[3pt]\frac{1}{3} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the lower and upper quartiles and the IQR.

### Independent Practice

**1.4-P1.** For the triangular density

$$f(x)=\begin{cases}\frac{x}{4} & 0\le x<2\\[3pt]1 - \frac{x}{4} & 2\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

find the mode, median and interquartile range. Explain any equality using symmetry.

**1.4-P2.** A measurement is uniform between 1 and 4. Calculate the 15th percentile and find $c$ such that $P(X>c)=0.15$. Explain why the answers differ.

**1.4-P3.** Given

$$f(x)=\begin{cases}2 - 2 x & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

find the mode and median. State which one is larger.

**1.4-P4.** The CDF is obtained from

$$f(x)=\begin{cases}\frac{x}{4} + \frac{1}{4} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the value $c$ such that $P(X>c)=\frac38$.

**1.4-P5.** For the density

$$f(x)=\begin{cases}\frac{x}{6} + \frac{1}{12} & 0\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the exact median. Give its value also to 3 significant figures.

**1.4-P6.** The density of $X$ is

$$f(x)=\begin{cases}\frac{1}{3} & 0\le x<1\\[3pt]\frac{x}{6} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the mode and the median. Show that your median is in the correct interval.

## Lesson 1.5: Expectations and variances of functions

**Learning objectives.** Use the expectation integral over every branch, distinguish $E(g(X))$ from $g(E(X))$, and calculate variances and expectations of nonlinear quantities.

### From the mean to the expectation of a function

In a discrete distribution each value is multiplied by its probability. For a continuous distribution a thin interval has probability approximately $f(x)\,\delta x$. The corresponding contribution to the mean of $g(X)$ is $g(x)f(x)\,\delta x$. Adding and taking the limit gives
$$E(g(X))=\int_{-\infty}^{\infty}g(x)f(x)\,\mathrm dx.$$
This is the same underlying idea as $\sum g(x)p(x)$ in S1. Integrate over every piece of the support. In particular, $E(X)=\int xf(x)\,\mathrm dx$ and $E(X^2)=\int x^2f(x)\,\mathrm dx$.

For $Y=g(X)$, the variance is $E(Y^2)-\{E(Y)\}^2$, so use $\{g(x)\}^2$ as the weight in the second integral. There is no need to find the new PDF unless the question asks for it. The two MF19 formulas for $E(X)$ and $\operatorname{Var}(X)$ generalise in this way.

::: {.keybox title="Key result"}

$$\operatorname{Var}(g(X))=\int \{g(x)\}^2 f(x)\,\mathrm dx-\left\{\int g(x) f(x)\,\mathrm dx\right\}^2.$$
For constants $a,b$, $E(aX+b)=aE(X)+b$ and $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$. These shortcuts are for affine (linear plus constant) transformations. In general, $E(g(X))\ne g(E(X))$.

:::

### Worked Example 1.5.1: Mean, second moment and variance

The density is

$$f(x)=\begin{cases}3 x^{2} & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

Find $E(X)$, $E(X^2)$ and $\operatorname{Var}(X)$. Hence find $\operatorname{Var}(3X-2)$.

**Solution.**

$$E(X)=\int_{0}^{1} 3 x^{3}\,\mathrm dx=\frac{3}{4}.$$

$$E(X^2)=\int_{0}^{1} 3 x^{4}\,\mathrm dx=\frac{3}{5}.$$

$$\operatorname{Var}(X)=\frac{3}{5}-\left(\frac{3}{4}\right)^2=\frac{3}{80}.$$

For the affine transformation, $\operatorname{Var}(3X-2)=9\operatorname{Var}(X)=\frac{27}{80}$. Subtracting a constant does not alter spread.

![The vertical line marks the mean; the mean is not the maximum of the curve.](diagrams/mean_density.svg){width=80%}

### Worked Example 1.5.2: A reciprocal expectation with two pieces

For the PDF

$$f(x)=\begin{cases}\frac{x}{6} & 1\le x<2\\[3pt]\frac{1}{4} & 2\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

find the exact value of $E(\frac1X)$.

**Solution.**

Use the original density and the weight $g(x)=\frac1x$. Since $X\ge1$, no singularity lies in the support.
$$E\left(\frac1X\right)=\int_1^2\frac1x\frac x6\,\mathrm dx+\int_2^5\frac1x\frac14\,\mathrm dx.$$
$$=\left[\frac x6\right]_1^2+\left[\frac14\ln x\right]_2^5=\boxed{\frac16+\frac14\ln\frac52}.$$

The two contributions come from different formulas of the same PDF. The answer lies between $\frac{1}{5}$ and 1, the smallest and largest possible values of $\frac1X$.

### Worked Example 1.5.3: Variance of a square root without a transformed PDF

The density is

$$f(x)=\begin{cases}2 x & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

Find $\operatorname{Var}(\sqrt X)$.

**Solution.**

Let $Y=\sqrt X$. First,
$$E(Y)=\int_0^1 2x\sqrt x\,\mathrm dx=\left[\frac45x^{\frac{5}{2}}\right]_0^1=\frac45.$$
Since $Y^2=X$, the second moment is
$$E(Y^2)=E(X)=\int_0^1 2x^2\,\mathrm dx=\frac23.$$
Thus
$$\boxed{\operatorname{Var}(Y)=\frac23-\left(\frac45\right)^2=\frac2{75}}.$$

It would be incorrect to calculate $\sqrt{E(X)}$ as the expectation of $Y$.

### Worked Example 1.5.4: Expected area of a circular object

The radius $R$ cm of a manufactured disc is uniform between 1 and 3. Its area is $A=\pi R^2$. Find $E(A)$ and $\operatorname{Var}(A)$ in exact form.

**Solution.**

The density of $R$ is $\frac{1}{2}$ on $[1,3]$. Because area is a nonlinear function of the radius, use $E(R^2)$, not the square of the mean radius.
$$E(A)=\frac\pi2\int_1^3r^2\,\mathrm dr=\frac\pi6(27-1)=\frac{13\pi}{3}.$$
$$E(A^2)=\frac{\pi^2}{2}\int_1^3r^4\,\mathrm dr=\frac{121\pi^2}{5}.$$
$$\boxed{\operatorname{Var}(A)=\frac{244\pi^2}{45}}.$$

The units are cm$^2$ for the expectation and cm$^4$ for the variance.

![The area on the right is an expectation, not a probability.](diagrams/weighted_expectation.svg){width=80%}

::: {.tipbox title="Stop and Think"}

If $Y=2X^2-3$, which formula gives its variance? A: $4\operatorname{Var}(X)-3$. B: $4\operatorname{Var}(X^2)$. C: $\operatorname{Var}(2X-3)^2$.

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.5-Y1.** Given

$$f(x)=\begin{cases}\frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

find $E(X^3)$ and $E(X(X+1))$.

**1.5-Y2.** For

$$f(x)=\begin{cases}\frac{1}{3} & 1\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

find the exact values of $E(\frac1X)$ and $\operatorname{Var}(\frac1X)$.

### Independent Practice

**1.5-P1.** Find $E(e^X)$ for

$$f(x)=\begin{cases}\frac{1}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

giving your answer in exact form.

**1.5-P2.** The density is

$$f(x)=\begin{cases}2 x & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the exact value of $E((X-\frac12)^2)$ and explain why it need not equal the variance of $X$.

**1.5-P3.** For the piecewise density

$$f(x)=\begin{cases}\frac{1}{2} & 0\le x<1\\[3pt]\frac{1}{4} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

determine $E(X)$ and $\operatorname{Var}(X)$.

**1.5-P4.** Given

$$f(x)=\begin{cases}\frac{x}{4} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the exact value of $E(\ln X)$, showing your integration method.

**1.5-P5.** For the density

$$f(x)=\begin{cases}1 - \frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

find the constant $a$ such that $E(2X+a)=1$. Hence find the variance of $2X+a$.

**1.5-P6.** A variable has density

$$f(x)=\begin{cases}3 x^{2} & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

Determine $E(\frac1X)$ and explain why an apparent singularity at $x=0$ does not make this expectation infinite.

## Lesson 1.6: Continuous distributions on infinite intervals

**Learning objectives.** Normalise a density on an unbounded interval, evaluate probability tails and moments using limits, and connect a piecewise finite/infinite density to exam-style applications.

### Infinity is not a number to substitute

When an interval is unbounded, integrate up to a finite value $b$ and then take a limit as $b\to\infty$. For example,
$$\int_1^\infty\frac{1}{x^3}\,\mathrm dx=\lim_{b\to\infty}\left[-\frac1{2x^2}\right]_1^b=\frac12.$$
A valid PDF still has total area 1. The CDF need not reach 1 at a finite value: it approaches 1 as $x\to\infty$. It is often faster to evaluate a tail directly rather than subtracting two rounded numbers.

For expectations, use the same limit with $xf(x)$ or the required function in the integrand. A finite total mass alone does not guarantee every moment is finite. Only simple finite moments and elementary limits are needed here; no general convergence-test theory is required.

### Worked Example 1.6.1: Normalise an exponential waiting-time density

The waiting time $T$ (minutes) has PDF $ke^{-3t}$ for $t\ge0$ and zero otherwise. Find $k$, the probability that the wait exceeds 1 minute, and the median waiting time.

**Solution.**

Use the limiting integral:
$$\lim_{b\to\infty}\left[-\frac k3 e^{-3t}\right]_0^b=\frac k3=1,$$
so $k=3$. The upper-tail probability is
$$P(T>1)=\int_1^\infty 3e^{-3t}\,\mathrm dt=e^{-3}.$$
For $t\ge0$, $F(t)=1-e^{-3t}$. The median solves $1-e^{-3m}=\frac{1}{2}$, hence $\boxed{m=\frac{\ln2}{3}}$ minutes.

![The shaded tail continues to infinity; the drawing shows only a finite window.](diagrams/exponential_tail.svg){width=80%}

![The CDF approaches one rather than ending at a finite upper limit.](diagrams/exponential_cdf.svg){width=80%}

### Worked Example 1.6.2: A power-law tail and an exact expectation

A variable has PDF $kx^{-5}$ for $x\ge2$, zero otherwise. Find $k$, $P(X>4)$ and $E(X)$.

**Solution.**

The total area is
$$\lim_{b\to\infty}\left[-\frac{k}{4x^4}\right]_2^b=\frac{k}{64}=1,$$
so $k=64$. For $X>4$ integrate the tail, and for the expectation multiply by $x$ before integrating.

$$P(X>4)=\int_{4}^{\infty} \frac{64}{x^{5}}\,\mathrm dx=\frac{1}{16}.$$

$$E(X)=\int_{2}^{\infty} \frac{64}{x^{4}}\,\mathrm dx=\frac{8}{3}.$$

Both limits exist because the relevant negative powers tend to zero. The mean exceeds the lower limit 2, as it must.

### Worked Example 1.6.3: Combine a finite interval and an infinite tail

The density is
$$f(x)=\begin{cases} k(2-x)&0\le x<1,\\ kx^{-5}&x\ge1,\\0&\text{otherwise}.\end{cases}$$
Find $k$, the median and the exact value of $E(\sqrt X)$.

**Solution.**

The area of the first part is $\frac{3k}{2}$ and the second part is $\frac{k}{4}$. Hence $\frac{7k}{4}=1$ and $k=\frac{4}{7}$.

![The finite piece and tail meet at x = 1; both areas are part of the same PDF.](diagrams/finite_infinite_pdf.svg){width=80%}

The first part has area $\frac{6}{7}>\frac{1}{2}$. Therefore the median is below 1. On $[0,1]$, $F(x)=\frac47(2x-\frac{x^2}{2})$. Thus $4m^2-16m+7=0$ (after clearing denominators), with roots $2\pm\frac32$. The admissible root is $\boxed{m=\frac12}$.

$$E(\sqrt X)=\int_{0}^{1} \frac{4 \sqrt{x} \left(2 - x\right)}{7}\,\mathrm dx+\int_{1}^{\infty} \frac{4}{7 x^{\frac{9}{2}}}\,\mathrm dx=\frac{512}{735}.$$

Notice that the expectation integral must include both pieces even though the median lies entirely in the first piece.

### Worked Example 1.6.4: Infer a model parameter from a probability

The lifetime $T$ (years) of a component is modelled by $f(t)=\lambda e^{-\lambda t}$ for $t\ge0$, where $\lambda>0$. Half of components are expected to last longer than 4 years. Determine $\lambda$ and the probability that a component lasts more than 10 years, given that it has lasted more than 4 years.

**Solution.**

The density is normalised for every $\lambda>0$. Integrating gives $P(T>t)=e^{-\lambda t}$. Thus
$$e^{-4\lambda}=\frac12\quad\Rightarrow\quad\lambda=\frac{\ln2}{4}.$$
The conditional event $T>10$ is contained in $T>4$. Therefore
$$P(T>10\mid T>4)=\frac{P(T>10)}{P(T>4)}=e^{-6\lambda}=2^{-\frac{3}{2}}.$$
Hence the required probability is $\boxed{\frac{1}{2\sqrt2}}\approx0.354$.

The parameter is a rate (per year), not a probability. The final probability refers to the additional waiting time beyond year 4.

::: {.tipbox title="Stop and Think"}

The density $f(x)=2x^{-3}$ for $x\ge1$ is valid. Which integral represents $P(X>3)$? A: $\int_1^3 2x^{-3}\,\mathrm dx$. B: $\lim_{b\to\infty}\int_3^b 2x^{-3}\,\mathrm dx$. C: $f(3)$.

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.6-Y1.** A waiting time has density $ke^{-2t}$ for $t\ge0$. Find $k$, $P(T<0.5)$ and the exact median.

**1.6-Y2.** For $f(x)=kx^{-4}$ on $x\ge1$, find $k$, $P(X>2)$ and $E(X)$.

### Independent Practice

**1.6-P1.** The density of $X$ is

$$f(x)=\begin{cases}e^{- x} & 0\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

find its CDF and the exact value of $P(2<X<4)$.

**1.6-P2.** For the density

$$f(x)=\begin{cases}\frac{4}{x^{5}} & 1\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

calculate $\operatorname{Var}(X)$ and the median of $X$.

**1.6-P3.** A piecewise density is

$$f(x)=\begin{cases}\frac{3}{4} & 0\le x<1\\[3pt]\frac{1}{2 x^{3}} & 1\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the median and $E(\frac1{X+1})$. Give an exact answer.

**1.6-P4.** A service time $T$ (minutes) has density $\lambda e^{-\lambda t}$ for $t\ge0$. Given $P(T>3)=e^{-1}$, determine $\lambda$, the mean time and the 90th percentile.

**1.6-P5.** For

$$f(x)=\begin{cases}5 e^{- 5 x} & 0\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

determine $E(X^2)$ and the standard deviation of $X$.

**1.6-P6.** A density has the form

$$f(x)=\begin{cases}\frac{x}{3} & 0\le x<2\\[3pt]\frac{8}{3 x^{3}} & 2\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

Find $P(X>2)$ and $E(X)$. Two independent values are observed; find the probability that both exceed 2.

## Lesson 1.7: Increasing transformations

**Learning objectives.** Determine the support of an increasing transformation, obtain its CDF using a probability event, differentiate to obtain the PDF, and use the new distribution to evaluate probabilities.

### Change the event before changing the function

Suppose $Y=h(X)$ and $h$ is strictly increasing on the support of $X$. First identify the possible values of $Y$ by applying $h$ to the endpoints. Then solve the inequality $h(X)\le y$ for $X$.
$$G(y)=P(Y\le y)=P(X\le h^{-1}(y))=F(h^{-1}(y)).$$
This equation applies on the mapped interval. Extend the CDF by 0 below the smallest possible value and by 1 above the largest. If the question requests the PDF, differentiate $G$ on its nonconstant branches.

For the notation used in this chapter, $h$ is the transformation rule, $F$ and $G$ are the old and new CDFs, and $f$ and $g$ are the old and new PDFs. Always use different variables inside their definitions.

![The CDF method connects the two distributions.](diagrams/cdf_transform_flow.svg){width=80%}

### Worked Example 1.7.1: An affine increasing transformation

The PDF of $X$ is

$$f(x)=\begin{cases}\frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the CDF and PDF of $Y=3X-2$. Hence determine $P(Y>1)$.

**Solution.**

The interval $0\le X\le2$ becomes $-2\le Y\le4$. On the original support $F(x)=\frac{x^2}{4}$. Because the multiplier 3 is positive, the inequality retains its direction.

The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le \frac{y}{3} + \frac{2}{3}\right)=F(\frac{y}{3} + \frac{2}{3}).$$

$$G(y)=\begin{cases}0 & y<-2\\[3pt]\frac{y^{2}}{36} + \frac{y}{9} + \frac{1}{9} & -2\le y<4\\[3pt]1 & 4\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{y}{18} + \frac{1}{9} & -2\le y\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

![Stretching the support by a factor 3 reduces the density heights by a factor 3.](diagrams/affine_increasing.svg){width=80%}

$$P(Y>1)=1-G(1)=\frac{3}{4}.$$

### Worked Example 1.7.2: A cubic transformation

For

$$f(x)=\begin{cases}\frac{x}{4} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the probability density function of $Y=X^3$.

**Solution.**

The support maps from $[1,3]$ to $[1,27]$. First integrate the original density to find $F(x)=\frac{x^2-1}{8}$ on $[1,3]$. For $1\le y\le27$, the event $X^3\le y$ is the same as $X\le\sqrt[3]y$.

![At a given y, the event contains the original values to the left of the inverse image.](diagrams/cube_event.svg){width=80%}

The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le \sqrt[3]{y}\right)=F(\sqrt[3]{y}).$$

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{y^{\frac{2}{3}}}{8} - \frac{1}{8} & 1\le y<27\\[3pt]1 & 27\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{12 \sqrt[3]{y}} & 1\le y\le 27\\[3pt]0 & \text{otherwise}\end{cases}$$

The derivative includes the chain-rule factor. The transformed density is not obtained by substituting the inverse directly into $f$ without differentiating.

### Worked Example 1.7.3: A square-root transformation

Let

$$f(x)=\begin{cases}\frac{1}{2} - \frac{x}{8} & 0\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

and $Y=\sqrt X$. Find the CDF and PDF of $Y$. Find the exact probability that $Y$ is less than $\sqrt2$.

**Solution.**

Since $0\le X\le4$, $0\le Y\le2$. The original CDF is $F(x)=\frac{x}{2}-\frac{x^2}{16}$ on $[0,4]$.

The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le y^{2}\right)=F(y^{2}).$$

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y^{2} \left(8 - y^{2}\right)}{16} & 0\le y<2\\[3pt]1 & 2\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}- \frac{y^{3}}{4} + y & 0\le y\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Using $Y<\sqrt2\iff X<2$, the probability is $F(2)=\frac{3}{4}$. Equivalently, $G(\sqrt2)=\frac{3}{4}$.

![A square-root transformation changes both the shape and the interval of the density.](diagrams/sqrt_increasing.svg){width=80%}

### Worked Example 1.7.4: An exponential transformation and its percentile

The random variable $X$ is uniform on $[0,\ln3]$. Find the PDF of $Y=e^X$. Hence find the median of $Y$.

**Solution.**

For $0\le x\le\ln3$, $F(x)=\frac{x}{\ln3}$. The mapped interval is $[1,3]$. For values of $y$ in this interval, $e^X\le y$ is equivalent to $X\le\ln y$.

The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le \ln{\left(y \right)}\right)=F(\ln{\left(y \right)}).$$

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{\ln{\left(y \right)}}{\ln{\left(3 \right)}} & 1\le y<3\\[3pt]1 & 3\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{y \ln{\left(3 \right)}} & 1\le y\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

$G(m)=\frac{1}{2}$ gives $\ln m=\frac12\ln3$, so $\boxed{m=\sqrt3}$. Alternatively, the median of $X$ is $\frac{\ln3}{2}$; applying the increasing transformation gives the same value.

::: {.tipbox title="Exam tip"}

For a strictly increasing transformation, the unique $p$-quantile of $Y$ is $h(q_p)$, where $q_p$ is the corresponding quantile of $X$. This follows from the event equivalence. It does not mean $E(h(X))=h(E(X))$. When a question asks only for one probability, it is often quicker to transform that event directly.

:::

::: {.tipbox title="Stop and Think"}

If $X$ is supported on $[1,4]$ and $Y=\sqrt X$, what is the support of $Y$? A: $[1,16]$. B: $[1,2]$. C: $[0,4]$.

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.7-Y1.** For

$$f(x)=\begin{cases}\frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

find the CDF of $Y=2X+1$.

**1.7-Y2.** For

$$f(x)=\begin{cases}\frac{1}{3} & 1\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

find the PDF of $Y=\sqrt X$.

### Independent Practice

**1.7-P1.** For the density

$$f(x)=\begin{cases}1 & 1\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

obtain $G(y)$ and $g(y)$ when $Y=X^2$.

**1.7-P2.** Show that $Y=X^3$ is uniformly distributed on $[0,1]$ when $X$ has PDF

$$f(x)=\begin{cases}3 x^{2} & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.7-P3.** For

$$f(x)=\begin{cases}\frac{2 x}{9} & 0\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

let $Y=X+4$. Find $P(5<Y<6.5)$ without first deriving the density of $Y$.

**1.7-P4.** The density of $X$ is

$$f(x)=\begin{cases}\frac{1}{\ln{\left(2 \right)}} & 0\le x\le \ln{\left(2 \right)}\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the complete PDF of $Y=e^X$, and evaluate $P(Y>\sqrt2)$.

**1.7-P5.** A quantity $Y=2X^2$ is calculated from

$$f(x)=\begin{cases}\frac{x}{2} - \frac{1}{2} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the new support, the CDF, and the median of $Y$.

**1.7-P6.** A student claims that $Y=X^2$ has PDF $g(y)=2\sqrt y$ for $0\le y\le1$ when the density of $X$ is

$$f(x)=\begin{cases}2 x & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

Explain the error and give the correct PDF.

## Lesson 1.8: Decreasing transformations

**Learning objectives.** Reverse inequalities for decreasing maps, find transformed support and CDF, and relate the upper tail of the original variable to the lower tail of the transformed variable.

### Why the inequality changes direction

For a strictly decreasing function, large values of $X$ become small values of $Y=h(X)$. If $a\le X\le b$, the new support is $h(b)\le Y\le h(a)$. For a value $y$ in that support,
$$G(y)=P(Y\le y)=P(X\ge h^{-1}(y))=1-F(h^{-1}(y)).$$
The last equality uses the fact that the original variable is continuous. Keep the complement until you differentiate or evaluate the CDF. For a reciprocal map, determine the sign of $X$ before multiplying an inequality. In this lesson reciprocal examples have positive support.

### Worked Example 1.8.1: A negative linear coefficient

Given the density

$$f(x)=\begin{cases}\frac{2 x}{9} & 0\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the complete CDF and PDF of $Y=7-3X$.

**Solution.**

The mapped endpoints are $7-3(0)=7$ and $7-3(3)=-2$, so $-2\le Y\le7$. The original CDF is $F(x)=\frac{x^2}{9}$ on $[0,3]$. Solving $7-3X\le y$ gives $X\ge\frac{7-y}{3}$.

![For a decreasing function, a lower-tail event for Y is an upper-tail event for X.](diagrams/decreasing_event.svg){width=80%}

The transformation is decreasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\ge \frac{7}{3} - \frac{y}{3}\right)=1-F(\frac{7}{3} - \frac{y}{3}).$$

$$G(y)=\begin{cases}0 & y<-2\\[3pt]- \frac{y^{2}}{81} + \frac{14 y}{81} + \frac{32}{81} & -2\le y<7\\[3pt]1 & 7\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{14}{81} - \frac{2 y}{81} & -2\le y\le 7\\[3pt]0 & \text{otherwise}\end{cases}$$

Check that $G(-2)=0$, $G(7)=1$ and $g(y)\ge0$ on the support.

### Worked Example 1.8.2: A reciprocal transformation

The PDF of $X$ is

$$f(x)=\begin{cases}\frac{3 x^{2}}{7} & 1\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the density of $Y=\frac1X$.

**Solution.**

On $[1,2]$, $F(x)=\frac{x^3-1}{7}$. Reciprocation maps $[1,2]$ to $[\frac{1}{2},1]$. Because all values are positive, $\frac1X\le y$ is equivalent to $X\ge\frac1y$ for $y$ in the mapped interval.

![The event $\frac1X$ at most a fixed value corresponds to an upper tail of X.](diagrams/reciprocal_event.svg){width=80%}

The transformation is decreasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\ge \frac{1}{y}\right)=1-F(\frac{1}{y}).$$

$$G(y)=\begin{cases}0 & y<\frac{1}{2}\\[3pt]\frac{8}{7} - \frac{1}{7 y^{3}} & \frac{1}{2}\le y<1\\[3pt]1 & 1\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{3}{7 y^{4}} & \frac{1}{2}\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

The derivative of $1-F(\frac1y)$ is positive. The sign reversal from the complement cancels the negative inverse derivative.

### Worked Example 1.8.3: Reversing quartiles

For

$$f(x)=\begin{cases}\frac{x}{8} & 0\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

find the median and the interquartile range of $Y=12-X$, without calculating its PDF.

**Solution.**

The CDF of $X$ is $F(x)=\frac{x^2}{16}$ on $[0,4]$. Hence $Q_{1,X}=2$, $m_X=2\sqrt2$ and $Q_{3,X}=2\sqrt3$.

For a decreasing transformation, the lower quartile of $Y$ corresponds to the upper quartile of $X$; the upper quartile of $Y$ corresponds to the lower quartile of $X$. The median corresponds to the median.

$$Q_{1,Y}=12-2\sqrt3,\quad m_Y=12-2\sqrt2,\quad Q_{3,Y}=10.$$

$$\boxed{\operatorname{IQR}(Y)=2\sqrt3-2}.$$

![The new CDF reaches 0.25, 0.5 and 0.75 in the reversed order of the original quartiles.](diagrams/reversed_quantiles.svg){width=80%}

### Worked Example 1.8.4: A bounded transformation of an unbounded variable

A variable has density $f(x)=2e^{-2x}$ for $x\ge0$, zero otherwise. Find the CDF and density of $Y=e^{-X}$. Hence find $P(Y<0.3)$.

**Solution.**

For $x\ge0$, $F(x)=1-e^{-2x}$. The exponential transformation is decreasing and approaches zero, so $0<Y\le1$. For $0<y\le1$,
$$G(y)=P(e^{-X}\le y)=P(X\ge-\ln y)$$
$$=1-F(-\ln y)=e^{2\ln y}=y^2.$$
Thus the CDF is zero at and below 0, equals $y^2$ on $0<y\le1$, and equals 1 above 1.

$$G(y)=\begin{cases}0 & y<0\\[3pt]y^{2} & 0\le y<1\\[3pt]1 & 1\le y\end{cases}$$

$$g(y)=\begin{cases}2 y & 0\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

$P(Y<0.3)=G(0.3)=\boxed{0.09}$. The value zero is only a limiting endpoint of the support.

![The transformed density on the bounded interval from 0 to 1.](diagrams/bounded_transformed.svg){width=80%}

::: {.warnbox title="Common mistake"}

For decreasing $h$, writing $G(y)=F(h^{-1}(y))$ creates a decreasing CDF and often a negative PDF. Correct this by using the upper-tail event. If the original variable is continuous, a strictly decreasing transformation maps the unique $p$-quantile to $h(q_{1-p})$.

:::

::: {.tipbox title="Stop and Think"}

For $Y=10-2X$, the original lower quartile is 2 and upper quartile is 4. What is the lower quartile of $Y$?

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.8-Y1.** Given

$$f(x)=\begin{cases}\frac{1}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

find the CDF of $Y=5-X$.

**1.8-Y2.** Given

$$f(x)=\begin{cases}\frac{1}{2} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the density of $Y=\frac1X$.

### Independent Practice

**1.8-P1.** Given the density

$$f(x)=\begin{cases}3 x^{2} & 0\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

obtain the full CDF of $Y=4-2X$.

**1.8-P2.** For

$$f(x)=\begin{cases}\frac{x}{6} & 2\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

derive the PDF of $Y=\frac1X$. Give its domain.

**1.8-P3.** For the PDF

$$f(x)=\begin{cases}\frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

calculate $P(Y<3)$ where $Y=6-2X$. Use the original density.

**1.8-P4.** The variable $X$ has PDF

$$f(x)=\begin{cases}3 e^{- 3 x} & 0\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

Show that $Y=e^{-X}$ has density $3y^2$ on its support, and find the 20th percentile.

**1.8-P5.** For

$$f(x)=\begin{cases}\frac{3}{2} - \frac{x}{2} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

a proposed CDF for $Y=5-X$ is $F(5-y)$. Explain why this cannot be correct, and give the correct CDF.

**1.8-P6.** For

$$f(x)=\begin{cases}\frac{1}{3} & 1\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

find the median of $Y=\frac1X$ and the lower quartile of $Y$. Use quantiles of $X$ rather than finding the new density.

## Lesson 1.9: Transformations of piecewise distributions

**Learning objectives.** Map all breakpoints and gaps, obtain transformed piecewise CDFs and PDFs, and solve simple two-branch transformations by converting the probability event to an interval.

### Map the whole support, not only its ends

For a piecewise original density, mark every point where its formula changes and apply the transformation to each one. If the map is decreasing, reverse their order. If the original support contains a gap, a one-to-one continuous monotone transformation preserves a corresponding gap in the image. The CDF remains constant there.

Not every function is monotone over the whole support. For example, $Y=X^2$ is increasing for $X\ge0$ but decreasing for $X\le0$. If the support crosses zero, a single inverse branch will miss part of the probability. Instead write $G(y)$ as a probability event. For $y\ge0$,
$$P(X^2\le y)=P(-\sqrt y\le X\le\sqrt y).$$
Use the original CDF at both ends of that interval, with its full definition. For $Y=|X|$, use $P(-y\le X\le y)$ for $y\ge0$. The syllabus asks for simple cases; there is no need for a general many-variable transformation theorem.

### Worked Example 1.9.1: Map an internal breakpoint

Given

$$f(x)=\begin{cases}\frac{x}{3} & 0\le x<2\\[3pt]\frac{1}{3} & 2\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the complete CDF and PDF of $Y=X^2$.

**Solution.**

The support $[0,3]$ becomes $[0,9]$. The original breakpoint at $x=2$ maps to $y=4$, so the transformed formula changes at 4, not at 2. The original CDF is

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{2}}{6} & 0\le x<2\\[3pt]\frac{x}{3} & 2\le x<3\\[3pt]1 & 3\le x\end{cases}$$

The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le \sqrt{y}\right)=F(\sqrt{y}).$$

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y}{6} & 0\le y<4\\[3pt]\frac{\sqrt{y}}{3} & 4\le y<9\\[3pt]1 & 9\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{6} & 0\le y<4\\[3pt]\frac{1}{6 \sqrt{y}} & 4\le y\le 9\\[3pt]0 & \text{otherwise}\end{cases}$$

![The two coloured regions retain their original probabilities. The join moves from x = 2 to y = 4.](diagrams/mapped_breakpoints.svg){width=80%}

### Worked Example 1.9.2: Reverse the order of separated pieces

For

$$f(x)=\begin{cases}\frac{1}{4} & 0\le x\le 1\\[3pt]\frac{3}{8} & 3\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

derive the CDF of $Y=2-X$ and sketch it.

**Solution.**

The original intervals $[0,1]$ and $[3,5]$ map to $[1,2]$ and $[-3,-1]$. Their order reverses. The interval from $-1$ to 1 is a gap in the new support, so the new CDF is constant there. Use $G(y)=1-F(2-y)$ with the correct original branch.

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x}{4} & 0\le x<1\\[3pt]\frac{1}{4} & 1\le x<3\\[3pt]\frac{3 x}{8} - \frac{7}{8} & 3\le x<5\\[3pt]1 & 5\le x\end{cases}$$

$$G(y)=\begin{cases}0 & y<-3\\[3pt]\frac{3 y}{8} + \frac{9}{8} & -3\le y<-1\\[3pt]\frac{3}{4} & -1\le y<1\\[3pt]\frac{y}{4} + \frac{1}{2} & 1\le y<2\\[3pt]1 & 2\le y\end{cases}$$

![The plateau between −1 and 1 is now at 3/4, because the larger original piece comes first.](diagrams/mapped_gap_cdf.svg){width=80%}

### Worked Example 1.9.3: Squaring across zero: two inverse branches

The variable $X$ is uniform on $[-1,2]$. Find the CDF and PDF of $Y=X^2$.

**Solution.**

The mapped support is $[0,4]$ because the minimum of $x^2$ occurs at zero. For $y\ge0$, $X^2\le y$ means $-\sqrt y\le X\le\sqrt y$. Intersect that interval with $[-1,2]$.

![For 0 < y < 1 both inverse branches lie in the original interval.](diagrams/square_two_branches.svg){width=80%}

**For $0\le y<1$:** both inverse endpoints are inside the support. The interval length is $2\sqrt y$, so $G(y)=\frac{2\sqrt y}{3}$.

**For $1\le y\le4$:** the left inverse endpoint is at or below $-1$. The actual interval is $[-1,\sqrt y]$, of length $1+\sqrt y$. Hence $G(y)=\frac{1+\sqrt y}{3}$.

Include the two exterior branches, then differentiate each nonconstant branch:

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{2 \sqrt{y}}{3} & 0\le y<1\\[3pt]\frac{\sqrt{y}}{3} + \frac{1}{3} & 1\le y<4\\[3pt]1 & 4\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{3 \sqrt{y}} & 0<y<1\\[3pt]\frac{1}{6 \sqrt{y}} & 1\le y\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

![The CDF changes expression when y = 1; it remains continuous there.](diagrams/square_two_cdf.svg){width=80%}

The density tends to infinity as $y\to0^+$ but is integrable; its value at the isolated endpoint 0 can be defined as zero. Both pieces must be included in the total probability.

### Worked Example 1.9.4: An absolute-value transformation

The density is

$$f(x)=\begin{cases}\frac{x}{8} + \frac{1}{4} & -2\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Let $Y=|X|$. Show that $Y$ is uniformly distributed.

**Solution.**

For $0\le y\le2$, the event $|X|\le y$ is $-y\le X\le y$. Thus
$$G(y)=F(y)-F(-y)=\int_{-y}^y\frac{x+2}{8}\,\mathrm dx.$$
$$=\left[\frac{x^2}{16}+\frac x4\right]_{-y}^y=\frac y2.$$
The odd contribution from the $x$ term cancels over the symmetric interval. Include the exterior branches and differentiate.

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y}{2} & 0\le y<2\\[3pt]1 & 2\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{2} & 0\le y\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

![Folding the original density about zero adds the contributions from both inverse branches.](diagrams/absolute_fold.svg){width=80%}

The transformed density is constant over $[0,2]$, which proves uniformity.

::: {.tipbox title="Exam tip"}

If $h$ is not monotone on the original support, use probability inequalities rather than a memorised inverse formula. Identify the new range, intersect the inverse event with the original support, and split the new domain only where the event changes formula. Check that $G$ is continuous, non-decreasing and has the correct endpoint values.

:::

::: {.tipbox title="Stop and Think"}

If $X$ is uniform on $[-2,1]$ and $Y=X^2$, at which internal value of $y$ does the CDF formula change? A: $-2$. B: 1. C: 4. D: no change.

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.9-Y1.** For

$$f(x)=\begin{cases}\frac{1}{2} & 1\le x<2\\[3pt]\frac{1}{4} & 2\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

find the complete CDF of $Y=X^2$.

**1.9-Y2.** If $X$ is uniform on $[-3,3]$, obtain the PDF of $Y=|X|$.

### Independent Practice

**1.9-P1.** For the density

$$f(x)=\begin{cases}x & 0\le x<1\\[3pt]\frac{1}{4} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the CDF of $Y=2X+1$ and state where its formula changes.

**1.9-P2.** The density is

$$f(x)=\begin{cases}\frac{1}{2} & 1\le x\le 2\\[3pt]\frac{1}{4} & 3\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the support and the PDF of $Y=\frac1X$.

**1.9-P3.** Let $X$ be uniform on $[-2,1]$. Find the CDF of $Y=X^2$, explaining why it needs two nonconstant branches.

**1.9-P4.** Given

$$f(x)=\begin{cases}\frac{x}{2} + \frac{1}{2} & -1\le x\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

find the CDF and PDF of $Y=X^2$.

**1.9-P5.** For

$$f(x)=\begin{cases}\frac{2 x}{3} & 0\le x<1\\[3pt]\frac{1}{3} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the complete CDF of $Y=4-X$. Determine the probability that $Y$ lies in its first nonconstant branch.

**1.9-P6.** A variable $X$ is uniform on $[-2,2]$. Let $Y=X^2$. Find the median of $Y$ and compare it with the square of the median of $X$.

## Lesson 1.10: Mixed examination problems

**Learning objectives.** Choose a method independently, connect probabilities, moments, percentiles and transformations, and present complete exam-style solutions.

### Select the method from the question

Read the command word and identify the requested object. A probability is an area; a percentile is a solution of a CDF equation; an expectation is a weighted integral; a transformed distribution begins with an event involving the original variable. If a previous part provides a result, use it rather than repeating unnecessary calculation.

| Requested quantity | First useful step |
|---|---|
| Unknown PDF constant | Total area equals 1, plus any stated condition |
| Unknown CDF constant | Continuity, endpoint values, given probabilities |
| Probability | Use areas or differences of CDF values |
| Median or quartile | Compare the target with cumulative breakpoint values |
| $E(g(X))$ or variance | Integrate the appropriate weight against the original PDF |
| New CDF or PDF | Rewrite $P(Y\le y)$ in terms of $X$; map the support |

Show integrals with correct limits and enough working to justify answers. A decimal result alone does not show that the correct branch or mathematical model was used. A statement such as *show that* calls for a mathematical argument.

### Worked Example 1.10.1: A linked piecewise distribution and transformation

The PDF of $X$ is $kx$ for $0\le x<2$ and $2k$ for $2\le x\le4$, zero otherwise.

(a) Find $k$ and the cumulative distribution function of $X$. [4]

(b) Find the median of $X$. [2]

(c) Find the PDF of $Y=X^2$. [4]

**Solution.**

**(a)** The total area is $k\int_0^2x\,\mathrm dx+2k(4-2)=6k$. Thus $k=\frac{1}{6}$.

On the first interval $F(x)=\frac{x^2}{12}$. At 2 the accumulated probability is $\frac{1}{3}$. On the second interval $F(x)=\frac{1}{3}+\frac{x-2}{3}=\frac{x-1}{3}$. Hence

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{2}}{12} & 0\le x<2\\[3pt]\frac{x}{3} - \frac{1}{3} & 2\le x<4\\[3pt]1 & 4\le x\end{cases}$$

**(b)** Since $F(2)=\frac{1}{3}<\frac{1}{2}$, the median is on the second branch. Solve $\frac{m-1}{3}=\frac{1}{2}$ to obtain $m=\frac{5}{2}$.

**(c)** The new support is $[0,16]$, with breakpoint 4. Because squaring is increasing on the original support, $G(y)=F(\sqrt y)$ for $y\ge0$ within this support. Thus

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y}{12} & 0\le y<4\\[3pt]\frac{\sqrt{y}}{3} - \frac{1}{3} & 4\le y<16\\[3pt]1 & 16\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{12} & 0\le y<4\\[3pt]\frac{1}{6 \sqrt{y}} & 4\le y\le 16\\[3pt]0 & \text{otherwise}\end{cases}$$

![The transformed density uses two different formulas separated at y = 4.](diagrams/mixed_transformed.svg){width=80%}

**Suggested mark allocation.** (a) 1 for normalising, 1 for $k$, 2 for the complete CDF. (b) 1 for the correct branch and equation, 1 for the median. (c) 1 for the event, 1 for support/breakpoint, 1 for differentiation, 1 for the correct full PDF.

### Worked Example 1.10.2: Unbounded support and transformed expectation

The random variable $X$ has density

$$f(x)=\begin{cases}\frac{1}{2} & 1\le x<2\\[3pt]\frac{12}{x^{4}} & 2\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Find $P(X>3)$. [2]

(b) Show that $E(X)=\frac94$. [3]

(c) Find the exact value of $E(\frac1X)$ and the variance of $\frac1X$. [4]

**Solution.**

**(a)** $$P(X>3)=\int_{3}^{\infty} \frac{12}{x^{4}}\,\mathrm dx=\frac{4}{27}.$$

**(b)** The mean is the sum of the contributions on the two intervals:
$$E(X)=\int_1^2\frac{x}{2}\,\mathrm dx+\int_2^\infty 12x^{-3}\,\mathrm dx=\frac34+\frac32=\frac94.$$
**(c)** Let $Y=\frac1X$. Calculate both expectations from the original density:

$$E(Y)=\int_{1}^{2} \frac{1}{2 x}\,\mathrm dx+\int_{2}^{\infty} \frac{12}{x^{5}}\,\mathrm dx=\frac{3}{16} + \frac{\ln{\left(2 \right)}}{2}.$$

$$E(Y^2)=\int_{1}^{2} \frac{1}{2 x^{2}}\,\mathrm dx+\int_{2}^{\infty} \frac{12}{x^{6}}\,\mathrm dx=\frac{13}{40}.$$

$$\operatorname{Var}(Y)=\frac{13}{40}-\left(\frac{3}{16} + \frac{\ln{\left(2 \right)}}{2}\right)^2=\frac{13}{40} - \frac{\left(3 + \ln{\left(256 \right)}\right)^{2}}{256}.$$

The first-moment integrand has a logarithmic antiderivative on the finite branch. The tail terms are evaluated as limits. No transformed density is needed.

**Suggested marks.** (a) method 1, accuracy 1; (b) two intervals 1, correct integration 1, shown result 1; (c) mean integral/result 2, second moment and variance 2.

### Worked Example 1.10.3: Use quantiles and a decreasing transformation

The continuous random variable $X$ has CDF

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{2}}{9} & 0\le x<3\\[3pt]1 & 3\le x\end{cases}$$

(a) Find the median and interquartile range of $X$. [3]

(b) The variable $Y=6-2X$. Find the full CDF of $Y$. [3]

(c) Find $P(Y>2\mid Y>1)$. [2]

**Solution.**

**(a)** Solve $\frac{x^2}{9}=p$ with non-negative $x$. Hence $Q_1=\frac{3}{2}$, $m=\frac3{\sqrt2}$ and $Q_3=\frac{3\sqrt3}{2}$. The IQR is $\frac32(\sqrt3-1)$.

**(b)** The support is $[0,6]$ and the map is decreasing. For $0\le y\le6$,
$$G(y)=P(X\ge\frac{6-y}{2})=1-F(\frac{6-y}{2}).$$

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y \left(12 - y\right)}{36} & 0\le y<6\\[3pt]1 & 6\le y\end{cases}$$

**(c)** The event $Y>2$ is contained in $Y>1$. The conditional probability is

$$\frac{1-G(2)}{1-G(1)}=\frac{16}{25}.$$

**Suggested marks.** (a) quantile equation and answers 3; (b) reverse event 1, expression 1, full definition 1; (c) ratio of tail probabilities 1, answer 1.

::: {.tipbox title="Stop and Think"}

A question asks for $E(\sqrt X)$ and then the PDF of $Y=\sqrt X$. Which method is needed for each part?

:::

### Your Turn

Try both questions before opening the solutions. Show the mathematical setup, not just the calculator result.

**1.10-Y1.** The density is

$$f(x)=\begin{cases}1 - \frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

Find the median and $E(X^2)$. Give exact answers.

**1.10-Y2.** For

$$f(x)=\begin{cases}\frac{x}{4} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

find the full CDF of $Y=\frac1X$ and $P(Y<\frac{1}{2})$.

### Mixed examination practice

**1.10-P1.** The density of $X$ is shown in the diagram. It is zero elsewhere.

![Density graph for question 1.10-P1.](diagrams/mixed_graph_prompt.svg){width=80%}

(a) Find $h$ and write down the full PDF. [3]

(b) Determine the median of $X$. [2]

(c) Find the CDF of $Y=2X-1$. [4]

**1.10-P2.** A continuous variable has CDF
$$F(x)=\begin{cases}0&x<0,\\ax^2&0\le x<2,\\1-b(4-x)^2&2\le x\le4,\\1&x>4.\end{cases}$$
Given $P(X<2)=0.3$,

(a) find $a$ and $b$ and obtain the PDF. [4]

(b) find the exact median. [2]

(c) calculate $E(X)$. [3]

**1.10-P3.** The probability density function of $X$ is

$$f(x)=\begin{cases}\frac{2}{5} & 0\le x<1\\[3pt]\frac{12}{5 x^{5}} & 1\le x\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Find $P(X>2)$. [2]

(b) Determine $E(X)$ and $\operatorname{Var}(X)$. [4]

(c) Find $E(\sqrt X)$. [2]

**1.10-P4.** The continuous random variable $X$ has PDF

$$f(x)=\begin{cases}\frac{3 x^{2}}{14} + \frac{3}{14} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Show that its median is 1.41, correct to 3 significant figures. [4]

(b) Find the mode. [1]

(c) Find the probability that exactly one of three independent observations exceeds the true median. [2]

**1.10-P5.** A measured quantity $X$ has PDF

$$f(x)=\begin{cases}\frac{1}{3} & 1\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Determine the PDF of $Y=\sqrt X$. [4]

(b) Find $E(Y)$ and $\operatorname{Var}(Y)$ by using the original density. [4]

(c) Explain why $E(Y)$ is not generally equal to $\sqrt{E(X)}$. [1]

**1.10-P6.** A random variable $X$ is uniform on $[-2,1]$. Let $Y=X^2$.

(a) Find the complete CDF of $Y$. [5]

(b) Find $P(Y>2)$ and the median of $Y$. [3]

**1.10-P7.** A random variable has density

$$f(x)=\begin{cases}\frac{1}{2} & 1\le x\le 2\\[3pt]\frac{1}{4} & 4\le x\le 6\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Find its CDF. [3]

(b) Find the full CDF of $Y=8-2X$. [4]

(c) State the probability that $-1<Y<3$. [2]

**1.10-P8.** The density is

$$f(x)=\begin{cases}\frac{x}{2} & 0\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Find $a$ such that $P(X<a)=\frac9{16}$. [2]

(b) Find $E((X-a)^2)$. [3]

(c) Without finding the density of $Y=4-X^2$, obtain its median. [3]

**1.10-P9.** A time $T$ has PDF $\lambda e^{-\lambda t}$ for $t\ge0$. It is known that $P(T>2)=\frac{1}{3}$.

(a) Find $\lambda$. [2]

(b) Find the exact median of $T$ and $P(T>5\mid T>2)$. [4]

(c) Show that $U=e^{-\lambda T}$ is uniformly distributed on $[0,1]$. [4]

**1.10-P10.** The random variable $X$ has density

$$f(x)=\begin{cases}\frac{x}{4} & 0\le x<2\\[3pt]\frac{1}{2} & 2\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Obtain the cumulative distribution function. [3]

(b) Find the interquartile range of $X$. [3]

(c) Find the CDF of $Y=X^3$. [3]

**1.10-P11.** The radius $R$ of a circular sample is uniform on $[1,2]$ cm. Its area is $A=\pi R^2$ cm$^2$.

(a) Find $E(A)$ in exact form. [2]

(b) Find the CDF and PDF of $A$. [5]

(c) Find the probability that the area exceeds its expected value. [2]

**1.10-P12.** The density of $X$ is

$$f(x)=\begin{cases}\frac{1}{3} & 0\le x<1\\[3pt]\frac{x}{6} & 1\le x\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

(a) Determine $P(X>1.5)$. [2]

(b) Find $E(\frac1{X+1})$ in exact form. [3]

(c) Let $Y=\frac1{X+1}$. Find its complete CDF, showing where the formula changes. [5]

## Revision Sheet

### Formulae supplied in MF19

In the continuous random variables section of MF19 (syllabus p. 38), the two printed results are
$$\operatorname E(X)=\int xf(x)\,\mathrm dx,$$
$$\operatorname{Var}(X)=\int x^2f(x)\,\mathrm dx-\{\operatorname E(X)\}^2.$$
The following methods and relationships are required knowledge or direct applications of them; they are not additional formulae printed under Continuous random variables in MF19.

### Probability density and cumulative distribution

A valid PDF is non-negative and has integral 1. Its height is not a probability. For a continuous variable, $P(X=a)=0$.
$$P(a<X<b)=\int_a^b f(x)\,\mathrm dx=F(b)-F(a).$$
$$F(x)=P(X\le x)=\int_{-\infty}^x f(t)\,\mathrm dt,\qquad f(x)=F'(x)$$
where the derivative exists on a smooth branch. A CDF must be continuous, non-decreasing, and tend to 0 and 1 at the two extremes. A gap in the support gives a flat CDF. For a branch starting at $c$, $F(x)=F(c)+\int_c^x f(t)\,\mathrm dt$.

### Quantiles and moments

| Quantity | Method |
|---|---|
| Median $m$ | $F(m)=\frac{1}{2}$ |
| Quartiles $Q_1,Q_3$ | $F(Q_1)=\frac{1}{4}$, $F(Q_3)=\frac{3}{4}$ |
| Interquartile range | $Q_3-Q_1$ |
| Mode | Location of maximum density; inspect endpoints and joins |
| $p$-quantile | $F(q)=p$; choose the right branch first |

$$E(g(X))=\int g(x)f(x)\,\mathrm dx.$$
$$\operatorname{Var}(g(X))=E([g(X)]^2)-\{E(g(X))\}^2.$$
For an affine transformation, $E(aX+b)=aE(X)+b$ and $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$. Nonlinear transformations require appropriate weighted integrals. For infinite intervals evaluate limits of the integrals, not an expression obtained by substituting infinity as a number.

### Transformations through the CDF

For $Y=h(X)$ start with $G(y)=P(h(X)\le y)$. Map every endpoint and breakpoint. For strictly increasing $h$, use $G(y)=F(h^{-1}(y))$ on the new support. For strictly decreasing $h$, use $G(y)=1-F(h^{-1}(y))$. Obtain the PDF by differentiating $G$ on its nonconstant pieces.

For $Y=X^2$ on a support crossing zero, use $G(y)=P(-\sqrt y\le X\le\sqrt y)$ for $y\ge0$. For $Y=|X|$, use $G(y)=P(-y\le X\le y)$ for $y\ge0$. Intersect each event with the support.

### Exam checklist

- Are the density and CDF fully defined, including zero density and exterior CDF branches?
- Are the integration limits correct for every piece?
- Have I checked the branch before solving a percentile equation?
- Did I use the correct weight in the first and second moments?
- For a transformed variable, did I derive a probability event and map all breakpoints?
- Is the answer in the requested form, with exact working or the stated accuracy?

## Teacher solutions

Worked Examples already contain their complete solutions. The answers below cover all Stop and Think, Your Turn and Independent Practice items. Equivalent exact expressions and valid alternative methods are acceptable unless a method is specified. The mixed question marks are suggested teaching allocations, not official Cambridge marks.

### Lesson 1.1: Solutions

**Stop and Think.** C. A continuous variable has no point mass. The density value is not a probability.

**1.1-Y1.** $c\int_0^3x\,\mathrm dx=\frac92c=1$, so $c=\frac29$.

$$P(X<2)=\int_{0}^{2} \frac{2 x}{9}\,\mathrm dx=\frac{4}{9}.$$

**1.1-Y2.** $P(X=1.5)=0$. Normalisation gives $k\frac{8-1}{3}=1$, so $k=\frac37$.

$$P(X>1.5)=\int_{\frac{3}{2}}^{2} \frac{3 x^{2}}{7}\,\mathrm dx=\frac{37}{56}.$$

**1.1-P1.** Its integral is $2\times\frac13=\frac23\ne1$. The corrected height is $\frac12$.

**1.1-P2.** As the given probability is strictly between 0 and 1, $0<3<a$. Then $\int_0^3\frac{2x}{a^2}\,\mathrm dx=\frac{9}{a^2}=\frac{1}{4}$. Thus $a=6$; the other algebraic root is negative.

**1.1-P3.** Area $\frac12\times4h=1$, so $h=\frac12$. The gradient is $-\frac18$. Thus

$$f(x)=\begin{cases}\frac{1}{2} - \frac{x}{8} & 0\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

$$P(X>1)=\int_{1}^{4} \left(\frac{1}{2} - \frac{x}{8}\right)\,\mathrm dx=\frac{9}{16}.$$

**1.1-P4.** The height is $\frac12$. Outside the support the density is zero, so

$$P(0<X<2)=\int_{1}^{2} \frac{1}{2}\,\mathrm dx=\frac{1}{2}.$$

**1.1-P5.** $c\left[\frac12x^2+2x\right]_{-1}^{2}=\frac{15c}{2}=1$, so $c=\frac2{15}$.

$$P(X<0)=\int_{-1}^{0} \left(\frac{2 x}{15} + \frac{4}{15}\right)\,\mathrm dx=\frac{1}{5}.$$

**1.1-P6.** $P(X>0.6)=1-P(X\le0.6)=1-[x^3]_0^{0.6}=1-0.216=0.784$. The endpoint has zero probability.

### Lesson 1.2: Solutions

**Stop and Think.** No. A density jump is a change in height; an isolated point has zero area. A CDF jump, not a density jump, would indicate a point mass.

**1.2-Y1.** $k(1+3)=1$, so $k=\frac14$. The same constant applies on both pieces.

$$P(0.5<X<2.5)=\int_{\frac{1}{2}}^{1} \frac{1}{4}\,\mathrm dx+\int_{1}^{\frac{5}{2}} \frac{1}{4}\,\mathrm dx=\frac{1}{2}.$$

**1.2-Y2.** $2k+6k=1\Rightarrow k=\frac18$. Split at 2 and 3; the gap has no probability.

$$P(1<X<4)=\int_{1}^{2} \frac{x}{8}\,\mathrm dx+\int_{3}^{4} \frac{1}{4}\,\mathrm dx=\frac{7}{16}.$$

**1.2-P1.** Two triangles of base 2 and height $2k$ have combined area $4k=1$, so $k=\frac14$.

$$P(1<X<3)=\int_{1}^{2} \frac{x}{4}\,\mathrm dx+\int_{2}^{3} \left(1 - \frac{x}{4}\right)\,\mathrm dx=\frac{3}{4}.$$

Or subtract the two equal tail triangles, each of area $\frac18$.

**1.2-P2.** The stated continuity gives $a=b$. Normalisation gives $a+2b=1$, so both equal $\frac13$.

$$P(X<2.5)=\int_{1}^{2} \frac{1}{3}\,\mathrm dx+\int_{2}^{\frac{5}{2}} \frac{1}{3}\,\mathrm dx=\frac{1}{2}.$$

**1.2-P3.** $P(X>3)=\frac14$ and $P(X>1)=\frac12$, so the conditional probability is $\frac12$. The gap has probability zero, so the probability for two observations is zero.

**1.2-P4.** $2b=\frac23\Rightarrow b=\frac13$. Then $\frac{a}{2}+2b=1$ gives $a=\frac23$. Exactly one exceedance has probability $2(\frac23)(\frac13)=\frac49$.

**1.2-P5.** $$P(1.5<X<3)=\int_{2}^{3} \frac{1}{4}\,\mathrm dx=\frac{1}{4}.$$

$P(X=1)=0$.

**1.2-P6.** $\frac13+\frac13(b-1)=1\Rightarrow b=3$.

$$P(X>2)=\int_{2}^{3} \frac{1}{3}\,\mathrm dx=\frac{1}{3}.$$

### Lesson 1.3: Solutions

**Stop and Think.** No. Its left limit at 2 is $\frac{1}{2}$, but $F(2)=1$. The jump of $\frac{1}{2}$ represents a point mass at 2, so it is not an entirely continuous distribution.

**1.3-Y1.** $$F(x)=\int_{-1}^{x} \frac{t}{2} + \frac{1}{2}\,\mathrm dt=\frac{x^{2}}{4} + \frac{x}{2} + \frac{1}{4}\quad(-1\le x<1)$$

Include the exterior branches:

$$F(x)=\begin{cases}0 & x<-1\\[3pt]\frac{x^{2}}{4} + \frac{x}{2} + \frac{1}{4} & -1\le x<1\\[3pt]1 & 1\le x\end{cases}$$

$$F(0.5)-F(-0.5)=\frac{9}{16}-\frac{1}{16}=\frac{1}{2}.$$

**1.3-Y2.** Differentiate the two nonconstant pieces; the constant pieces have zero derivative.

$$f(x)=\begin{cases}\frac{x}{4} & 0\le x<2\\[3pt]\frac{1}{4} & 2\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

$P(X>3)=1-F(3)=1-\frac34=\frac14$.

**1.3-P1.** $F(x)=\int_1^x\frac{2(4-t)}9\,\mathrm dt=\frac{8x-x^2-7}{9}=1-\frac{(4-x)^2}{9}$.

$$F(x)=\begin{cases}0 & x<1\\[3pt]- \frac{x^{2}}{9} + \frac{8 x}{9} - \frac{7}{9} & 1\le x<4\\[3pt]1 & 4\le x\end{cases}$$

**1.3-P2.** $$F(x)=\int_{0}^{x} \frac{1}{4}\,\mathrm dt=\frac{x}{4}\quad(0\le x<2)$$

$$F(x)=\frac{1}{2}+\int_{4}^{x} \frac{1}{2}\,\mathrm dt=\frac{x}{2} - \frac{3}{2}\quad(4\le x<5)$$

Include the exterior branches and any gaps:

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x}{4} & 0\le x<2\\[3pt]\frac{1}{2} & 2\le x<4\\[3pt]\frac{x}{2} - \frac{3}{2} & 4\le x<5\\[3pt]1 & 5\le x\end{cases}$$

![Solution sketch for 1.3-P2. The constant branch is at 1/2.](diagrams/solution_plateau.svg){width=80%}

**1.3-P3.** Continuity gives $a=\frac12$, $b+c=\frac12$ and $2b+c=1$. Therefore $b=\frac12$, $c=0$. The density is

$$f(x)=\begin{cases}x & 0\le x<1\\[3pt]\frac{1}{2} & 1\le x\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.3-P4.** $$f(x)=\begin{cases}\frac{3 x^{2}}{16} & 0\le x<2\\[3pt]\frac{1}{4} & 2\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

$$F(3)-F(1)=\frac{3}{4}-\frac{1}{16}=\frac{11}{16}.$$

**1.3-P5.** $P(2<X<7\mid X>2)=\frac{0.93-0.16}{1-0.16}=\frac{11}{12}$. For one observation $P(4<X<7)=0.93-0.61=0.32$. Neither of two independent observations lies there with probability $(1-0.32)^2=0.4624$.

**1.3-P6.** It decreases on $(1,2)$, since $F\prime(x)=2-2x<0$. Also $F(2)=0$, whereas the right-hand limit is 1, so it fails continuity. Either defect is sufficient.

### Lesson 1.4: Solutions

**Stop and Think.** The mode only. The median must have cumulative probability 0.5, so it must be greater than 1 in this distribution.

**1.4-Y1.** $F(x)=\frac{x^2}{16}$. Solve $\frac{m^2}{16}=\frac{1}{2}$ and $\frac{Q_3^2}{16}=\frac{3}{4}$, selecting the non-negative roots: $m=2\sqrt2$, $Q_3=2\sqrt3$.

**1.4-Y2.** This is a constant density $\frac{1}{3}$ on $[0,3]$, even though it was written in two pieces. $F(x)=\frac{x}{3}$ there; $Q_1=\frac{3}{4}$, $Q_3=\frac{9}{4}$, and IQR $=\frac{3}{2}$.

**1.4-P1.** The peak is at $x=2$ and the graph is symmetric about 2, so both the mode and median are 2. On the first branch $F(x)=\frac{x^2}{8}$, so $Q_1=\sqrt2$. Symmetry gives $Q_3=4-\sqrt2$. Thus IQR $=4-2\sqrt2$.

![The two equal tails explain the symmetric quartiles.](diagrams/solution_symmetric.svg){width=80%}

**1.4-P2.** $F(x)=\frac{x-1}{3}$. The 15th percentile solves $F(q)=0.15$, giving $q=1.45$. The upper-tail condition gives $F(c)=0.85$, so $c=3.55$. They refer to opposite tails.

**1.4-P3.** The decreasing density is highest at $x=0$. Its CDF is $2x-x^2$. Solving $2m-m^2=\frac{1}{2}$ yields $m=1-\frac1{\sqrt2}$ (the other root is outside the interval), which is larger than the mode.

**1.4-P4.** On $[0,2]$, $F(x)=\frac{x^2+2x}{8}$. Set $F(c)=\frac{5}{8}$, so $c^2+2c-5=0$. The admissible root is $c=\sqrt6-1$.

**1.4-P5.** $F(x)=\frac{x^2+x}{12}$, so $m^2+m=6$. The positive root is exactly $m=2$, hence 2.00 to 3 s.f.

**1.4-P6.** The second density increases to $\frac{1}{2}$ at 3; this exceeds $\frac{1}{3}$ on the first branch, so the mode (using the endpoint height) is 3. Since $F(1)=\frac{1}{3}<\frac{1}{2}$, use $F(x)=\frac13+\frac{x^2-1}{12}=\frac{x^2+3}{12}$ for $x\ge1$. Solving $F(m)=\frac{1}{2}$ gives $m=\sqrt3$, within $[1,3]$.

### Lesson 1.5: Solutions

**Stop and Think.** B. Apply the affine variance rule to $X^2$, not to $X$. Thus it equals $4\{E(X^4)-(E(X^2))^2\}$.

**1.5-Y1.** $$E(X^3)=\int_{0}^{2} \frac{x^{4}}{2}\,\mathrm dx=\frac{16}{5}.$$

$$E(X(X+1))=\int_{0}^{2} \frac{x^{2} \left(x + 1\right)}{2}\,\mathrm dx=\frac{10}{3}.$$

**1.5-Y2.** $$E(\frac1X)=\int_{1}^{4} \frac{1}{3 x}\,\mathrm dx=\frac{2 \ln{\left(2 \right)}}{3}.$$

$$E((\frac1X)^2)=\int_{1}^{4} \frac{1}{3 x^{2}}\,\mathrm dx=\frac{1}{4}.$$

$$\operatorname{Var}(\frac1X)=\frac{1}{4}-\left(\frac{2 \ln{\left(2 \right)}}{3}\right)^2=\frac{1}{4} - \frac{4 \ln{\left(2 \right)}^{2}}{9}.$$

The exact expressions may also be left as a combination of rational numbers and logarithms.

**1.5-P1.** $$E(e^X)=\int_{0}^{2} \frac{e^{x}}{2}\,\mathrm dx=- \frac{1}{2} + \frac{e^{2}}{2}.$$

**1.5-P2.** $$E((X-\frac12)^2)=\int_{0}^{1} \frac{x \left(2 x - 1\right)^{2}}{2}\,\mathrm dx=\frac{1}{12}.$$

The variance uses the squared deviation from the actual mean $E(X)=\frac{2}{3}$, not from $\frac{1}{2}$.

**1.5-P3.** $$E(X)=\int_{0}^{1} \frac{x}{2}\,\mathrm dx+\int_{1}^{3} \frac{x}{4}\,\mathrm dx=\frac{5}{4}.$$

$$E(X^2)=\int_{0}^{1} \frac{x^{2}}{2}\,\mathrm dx+\int_{1}^{3} \frac{x^{2}}{4}\,\mathrm dx=\frac{7}{3}.$$

$$\operatorname{Var}(X)=\frac{7}{3}-\left(\frac{5}{4}\right)^2=\frac{37}{48}.$$

**1.5-P4.** Use integration by parts, with $u=\ln x$ and $\mathrm dv=\frac x4\,\mathrm dx$. Then

$$E(\ln X)=\left[\frac{x^2\ln x}{8}-\frac{x^2}{16}\right]_1^3=- \frac{1}{2} + \frac{9 \ln{\left(3 \right)}}{8}.$$

**1.5-P5.** $$E(X)=\int_{0}^{2} \frac{x \left(2 - x\right)}{2}\,\mathrm dx=\frac{2}{3}.$$

By linearity, $2E(X)+a=1$ gives $a=-\frac13$.

$$E(X^2)=\int_{0}^{2} \frac{x^{2} \left(2 - x\right)}{2}\,\mathrm dx=\frac{2}{3}.$$

$$\operatorname{Var}(2X+a)=4\left(\frac{2}{3}-\left(\frac{2}{3}\right)^2\right)=\frac{8}{9}.$$

**1.5-P6.** For $x>0$ the integrand simplifies to $3x$. The endpoint value does not affect the integral, and the limit is finite.

$$E(\frac1X)=\int_{0}^{1} 3 x\,\mathrm dx=\frac{3}{2}.$$

### Lesson 1.6: Solutions

**Stop and Think.** B. This is the area of the entire tail. It equals $\frac19$.

**1.6-Y1.** The total area is $\frac{k}{2}$, so $k=2$.

$$P(T<0.5)=\int_{0}^{\frac{1}{2}} 2 e^{- 2 x}\,\mathrm dx=1 - e^{-1}.$$

$1-e^{-2m}=\frac{1}{2}\Rightarrow m=\frac12\ln2$.

**1.6-Y2.** $\int_1^\infty kx^{-4}\,\mathrm dx=\frac{k}{3}=1\Rightarrow k=3$.

$$P(X>2)=\int_{2}^{\infty} \frac{3}{x^{4}}\,\mathrm dx=\frac{1}{8}.$$

$$E(X)=\int_{1}^{\infty} \frac{3}{x^{3}}\,\mathrm dx=\frac{3}{2}.$$

**1.6-P1.** $$F(x)=\int_{0}^{x} e^{- t}\,\mathrm dt=1 - e^{- x}\quad(0\le x)$$

Include the exterior branches:

$$F(x)=\begin{cases}0 & x<0\\[3pt]1 - e^{- x} & 0\le x\end{cases}$$

$$P(2<X<4)=e^{-2}-e^{-4}.$$

**1.6-P2.** $$E(X)=\int_{1}^{\infty} \frac{4}{x^{4}}\,\mathrm dx=\frac{4}{3}.$$

$$E(X^2)=\int_{1}^{\infty} \frac{4}{x^{3}}\,\mathrm dx=2.$$

$$\operatorname{Var}(X)=2-\left(\frac{4}{3}\right)^2=\frac{2}{9}.$$

$F(x)=1-x^{-4}$ for $x\ge1$. The median is $2^{\frac{1}{4}}$.

**1.6-P3.** The first branch carries $\frac{3}{4}$ of the mass. The median satisfies $(\frac{3}{4})m=\frac{1}{2}$, giving $m=\frac{2}{3}$.

Use partial fractions on the second branch: $\frac{1}{x^3(x+1)}=\frac1x-\frac1{x^2}+\frac1{x^3}-\frac1{x+1}$.

$$E\left(\frac1{X+1}\right)=\int_{0}^{1} \frac{3}{4 \left(x + 1\right)}\,\mathrm dx+\int_{1}^{\infty} \frac{1}{2 x^{3} \left(x + 1\right)}\,\mathrm dx=- \frac{1}{4} + \frac{5 \ln{\left(2 \right)}}{4}.$$

**1.6-P4.** $e^{-3\lambda}=e^{-1}$ gives $\lambda=\frac{1}{3}$. Integration by parts gives

$$E(T)=\int_{0}^{\infty} \frac{x e^{- \frac{x}{3}}}{3}\,\mathrm dx=3.$$

$1-e^{-q/3}=0.9\Rightarrow q=3\ln10$.

**1.6-P5.** $$E(X)=\int_{0}^{\infty} 5 x e^{- 5 x}\,\mathrm dx=\frac{1}{5}.$$

$$E(X^2)=\int_{0}^{\infty} 5 x^{2} e^{- 5 x}\,\mathrm dx=\frac{2}{25}.$$

$$\operatorname{Var}(X)=\frac{2}{25}-\left(\frac{1}{5}\right)^2=\frac{1}{25}.$$

Hence the standard deviation is $\frac{1}{5}$.

**1.6-P6.** $$P(X>2)=\int_{2}^{\infty} \frac{8}{3 x^{3}}\,\mathrm dx=\frac{1}{3}.$$

$$E(X)=\int_{0}^{2} \frac{x^{2}}{3}\,\mathrm dx+\int_{2}^{\infty} \frac{8}{3 x^{2}}\,\mathrm dx=\frac{20}{9}.$$

Independence gives $(\frac{1}{3})^2=\frac{1}{9}$.

### Lesson 1.7: Solutions

**Stop and Think.** B. Take the square roots of the original endpoints. The transformed CDF must be defined outside that interval as well.

**1.7-Y1.** $F(x)=\frac{x^2}{4}$ on $[0,2]$. The support of $Y$ is $[1,5]$; $G(y)=F(\frac{y-1}{2})$.

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{y^{2}}{16} - \frac{y}{8} + \frac{1}{16} & 1\le y<5\\[3pt]1 & 5\le y\end{cases}$$

**1.7-Y2.** $F(x)=\frac{x-1}{3}$ on $[1,4]$. Therefore $G(y)=F(y^2)$ on $[1,2]$.

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{y^{2}}{3} - \frac{1}{3} & 1\le y<2\\[3pt]1 & 2\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{2 y}{3} & 1\le y\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.7-P1.** $F(x)=x-1$ on $[1,2]$. The new support is $[1,4]$.

The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le \sqrt{y}\right)=F(\sqrt{y}).$$

$$G(y)=\begin{cases}0 & y<1\\[3pt]\sqrt{y} - 1 & 1\le y<4\\[3pt]1 & 4\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{2 \sqrt{y}} & 1\le y\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.7-P2.** $F(x)=x^3$ for $0\le x\le1$. Hence $G(y)=F(\sqrt[3]y)=y$ for $0\le y\le1$.

$$G(y)=\begin{cases}0 & y<0\\[3pt]y & 0\le y<1\\[3pt]1 & 1\le y\end{cases}$$

$$g(y)=\begin{cases}1 & 0\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

The constant density 1 proves the uniform distribution.

**1.7-P3.** $5<Y<6.5\iff1<X<2.5$.

$$P(5<Y<6.5)=\int_{1}^{\frac{5}{2}} \frac{2 x}{9}\,\mathrm dx=\frac{7}{12}.$$

**1.7-P4.** The transformation is increasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\le \ln{\left(y \right)}\right)=F(\ln{\left(y \right)}).$$

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{\ln{\left(y \right)}}{\ln{\left(2 \right)}} & 1\le y<2\\[3pt]1 & 2\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{y \ln{\left(2 \right)}} & 1\le y\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

$P(Y>\sqrt2)=1-\frac{\ln(\sqrt2)}{\ln2}=\frac{1}{2}$.

**1.7-P5.** The original support $[1,3]$ maps to $[2,18]$. The inverse is $\sqrt{\frac{y}{2}}$. Since $F(x)=\frac{(x-1)^2}{4}$ on $[1,3]$,

$$G(y)=\begin{cases}0 & y<2\\[3pt]- \frac{\sqrt{2} \sqrt{y}}{4} + \frac{y}{8} + \frac{1}{4} & 2\le y<18\\[3pt]1 & 18\le y\end{cases}$$

$F(m_X)=\frac{1}{2}\Rightarrow m_X=1+\sqrt2$. Therefore $m_Y=2(1+\sqrt2)^2=6+4\sqrt2$.

**1.7-P6.** $F(x)=x^2$, so $G(y)=F(\sqrt y)=y$ on $[0,1]$. Differentiate the CDF rather than substituting directly into the PDF.

$$g(y)=\begin{cases}1 & 0\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

The proposed density integrates to $\frac{4}{3}$, not 1.

### Lesson 1.8: Solutions

**Stop and Think.** It is $10-2(4)=2$. Use the original upper quartile, because the transformation reverses order.

**1.8-Y1.** The support maps to $[3,5]$. Since $F(x)=\frac{x}{2}$ on $[0,2]$, $G(y)=1-F(5-y)=\frac{y-3}{2}$ there.

$$G(y)=\begin{cases}0 & y<3\\[3pt]\frac{y}{2} - \frac{3}{2} & 3\le y<5\\[3pt]1 & 5\le y\end{cases}$$

**1.8-Y2.** $F(x)=\frac{x-1}{2}$ on $[1,3]$. For $\frac{1}{3}\le y\le1$, $G(y)=1-F(\frac1y)=\frac{3-\frac1y}{2}$.

$$G(y)=\begin{cases}0 & y<\frac{1}{3}\\[3pt]\frac{3 y - 1}{2 y} & \frac{1}{3}\le y<1\\[3pt]1 & 1\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{2 y^{2}} & \frac{1}{3}\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.8-P1.** $F(x)=x^3$ on $[0,1]$. The mapped support is $[2,4]$. Since $X\ge \frac{4-y}{2}$, $G(y)=1-(\frac{4-y}{2})^3$ there.

$$G(y)=\begin{cases}0 & y<2\\[3pt]\frac{y^{3}}{8} - \frac{3 y^{2}}{2} + 6 y - 7 & 2\le y<4\\[3pt]1 & 4\le y\end{cases}$$

**1.8-P2.** $F(x)=\frac{x^2-4}{12}$ on $[2,4]$. The new support is $[\frac{1}{4},\frac{1}{2}]$.

The transformation is decreasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\ge \frac{1}{y}\right)=1-F(\frac{1}{y}).$$

$$G(y)=\begin{cases}0 & y<\frac{1}{4}\\[3pt]\frac{4}{3} - \frac{1}{12 y^{2}} & \frac{1}{4}\le y<\frac{1}{2}\\[3pt]1 & \frac{1}{2}\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{6 y^{3}} & \frac{1}{4}\le y\le \frac{1}{2}\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.8-P3.** $6-2X<3\iff X>\frac{3}{2}$.

$$P(Y<3)=\int_{\frac{3}{2}}^{2} \frac{x}{2}\,\mathrm dx=\frac{7}{16}.$$

**1.8-P4.** The transformation is decreasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\ge - \ln{\left(y \right)}\right)=1-F(- \ln{\left(y \right)}).$$

$$G(y)=\begin{cases}0 & y<0\\[3pt]y^{3} & 0\le y<1\\[3pt]1 & 1\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}3 y^{2} & 0\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

$G(y)=y^3$ on $[0,1]$, so $q=\sqrt[3]{\frac{1}{5}}$.

**1.8-P5.** $F(5-y)$ decreases with $y$ and reverses the boundary probabilities. Instead use $1-F(5-y)$ on $[2,4]$.

$$G(y)=\begin{cases}0 & y<2\\[3pt]\frac{y^{2}}{4} - y + 1 & 2\le y<4\\[3pt]1 & 4\le y\end{cases}$$

**1.8-P6.** $m_X=\frac{5}{2}$, $Q_{3,X}=\frac{13}{4}$. The reciprocal is decreasing on the positive support. Therefore $m_Y=\frac{2}{5}$ and $Q_{1,Y}=\frac{4}{13}$.

### Lesson 1.9: Solutions

**Stop and Think.** B. At $y=1$, the positive inverse endpoint reaches the upper limit 1, but the negative inverse endpoint is still in the support. The largest possible value is 4.

**1.9-Y1.** The breakpoint 2 maps to 4, and the support becomes $[1,16]$. Since $G(y)=F(\sqrt y)$, use the original first branch on $[1,4)$ and the second on $[4,16]$.

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{\sqrt{y}}{2} - \frac{1}{2} & 1\le y<4\\[3pt]\frac{\sqrt{y}}{4} & 4\le y<16\\[3pt]1 & 16\le y\end{cases}$$

**1.9-Y2.** For $0\le y\le3$, $G(y)=P(-y\le X\le y)=\frac{2y}{6}=\frac{y}{3}$.

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y}{3} & 0\le y<3\\[3pt]1 & 3\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{3} & 0\le y\le 3\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.9-P1.** The original CDF is $\frac{x^2}{2}$ on $[0,1]$ and $\frac{1}{2}+\frac{x-1}{4}$ on $[1,3]$. The breakpoint maps to 3, and $G(y)=F(\frac{y-1}{2})$.

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{y^{2}}{8} - \frac{y}{4} + \frac{1}{8} & 1\le y<3\\[3pt]\frac{y}{8} + \frac{1}{8} & 3\le y<7\\[3pt]1 & 7\le y\end{cases}$$

**1.9-P2.** The pieces map to $[\frac{1}{5},\frac{1}{3}]$ and $[\frac{1}{2},1]$, in this order. The gap is $\frac{1}{3}<y<\frac{1}{2}$.

The transformation is decreasing on the original support. Map its endpoints (and any internal breakpoints) before doing algebra.

$$G(y)=P(Y\le y)=P\left(X\ge \frac{1}{y}\right)=1-F(\frac{1}{y}).$$

$$G(y)=\begin{cases}0 & y<\frac{1}{5}\\[3pt]\frac{5 y - 1}{4 y} & \frac{1}{5}\le y<\frac{1}{3}\\[3pt]\frac{1}{2} & \frac{1}{3}\le y<\frac{1}{2}\\[3pt]\frac{3 y - 1}{2 y} & \frac{1}{2}\le y<1\\[3pt]1 & 1\le y\end{cases}$$

Differentiate the nonconstant pieces and set the density to zero outside the mapped support:

$$g(y)=\begin{cases}\frac{1}{4 y^{2}} & \frac{1}{5}\le y\le \frac{1}{3}\\[3pt]\frac{1}{2 y^{2}} & \frac{1}{2}\le y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

**1.9-P3.** For $0\le y<1$, the event has length $2\sqrt y$. For $1\le y\le4$, it has length $1+\sqrt y$ because its positive end is clipped at 1. Divide both lengths by 3.

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{2 \sqrt{y}}{3} & 0\le y<1\\[3pt]\frac{\sqrt{y}}{3} + \frac{1}{3} & 1\le y<4\\[3pt]1 & 4\le y\end{cases}$$

**1.9-P4.** For $0<y\le1$, $G(y)=\int_{-\sqrt y}^{\sqrt y}\frac{1+x}{2}\,\mathrm dx=\sqrt y$.

$$G(y)=\begin{cases}0 & y<0\\[3pt]\sqrt{y} & 0\le y<1\\[3pt]1 & 1\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{2 \sqrt{y}} & 0<y\le 1\\[3pt]0 & \text{otherwise}\end{cases}$$

The value at zero can be set to zero; the density is defined on $0<y\le1$.

**1.9-P5.** The two original pieces map to $[3,4]$ and $[1,3]$. The original mass above 1 is $\frac{2}{3}$, which becomes the first branch probability.

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{y}{3} - \frac{1}{3} & 1\le y<3\\[3pt]- \frac{y^{2}}{3} + \frac{8 y}{3} - \frac{13}{3} & 3\le y<4\\[3pt]1 & 4\le y\end{cases}$$

$P(1<Y<3)=\frac{2}{3}$.

**1.9-P6.** $G(y)=P(-\sqrt y\le X\le\sqrt y)=\frac{\sqrt y}{2}$ for $0\le y\le4$. Thus $\frac{\sqrt{m_Y}}{2}=\frac{1}{2}$, giving $m_Y=1$. The median of $X$ is 0, whose square is 0. The median transformation rule cannot be used here because squaring is not monotone over the support.

### Lesson 1.10: Solutions

**Stop and Think.** For the expectation, integrate $\sqrt x f(x)$ directly. For the PDF, first derive $G(y)=P(\sqrt X\le y)$, then differentiate. The two requested objects need not be obtained by the same method.

**1.10-Y1.** $F(x)=x-\frac{x^2}{4}$ on $[0,2]$. Set $F(m)=\frac{1}{2}$ to obtain $m=2-\sqrt2$.

$$E(X^2)=\int_{0}^{2} \frac{x^{2} \left(2 - x\right)}{2}\,\mathrm dx=\frac{2}{3}.$$

**1.10-Y2.** $F(x)=\frac{x^2-1}{8}$ on $[1,3]$. The new support is $[\frac{1}{3},1]$, and $G(y)=1-F(\frac1y)$.

$$G(y)=\begin{cases}0 & y<\frac{1}{3}\\[3pt]\frac{9}{8} - \frac{1}{8 y^{2}} & \frac{1}{3}\le y<1\\[3pt]1 & 1\le y\end{cases}$$

$$P(Y<\frac{1}{2})=G(\frac{1}{2})=\frac{5}{8}.$$

**1.10-P1.** **(a)** The triangle has area $2h$ and the rectangle area $3h$. Thus $5h=1$ and $h=\frac{1}{5}$. The rising line has slope $h$.

$$f(x)=\begin{cases}\frac{x}{5} & 0\le x<2\\[3pt]\frac{1}{5} & 2\le x\le 5\\[3pt]0 & \text{otherwise}\end{cases}$$

**(b)** $F(2)=\frac{2}{5}<\frac{1}{2}$. On the second branch $F(x)=\frac{2}{5}+\frac{x-2}{5}=\frac{x}{5}$, so $m=\frac{5}{2}$.

**(c)** The support becomes $[-1,9]$ and the breakpoint maps to 3. Use $G(y)=F(\frac{y+1}{2})$.

$$G(y)=\begin{cases}0 & y<-1\\[3pt]\frac{y^{2}}{40} + \frac{y}{20} + \frac{1}{40} & -1\le y<3\\[3pt]\frac{y}{10} + \frac{1}{10} & 3\le y<9\\[3pt]1 & 9\le y\end{cases}$$

Marks: (a) area, $h$, PDF (3); (b) equation and answer (2); (c) event, breakpoint, two expressions and full definition (4).

**1.10-P2.** **(a)** Continuity at 2 gives $4a=1-4b=0.3$. Thus $a=\frac{3}{40}$, $b=\frac{7}{40}$. Differentiate on each branch:

$$f(x)=\begin{cases}\frac{3 x}{20} & 0\le x<2\\[3pt]\frac{7}{5} - \frac{7 x}{20} & 2\le x\le 4\\[3pt]0 & \text{otherwise}\end{cases}$$

**(b)** Since $F(2)=0.3<0.5$, solve $1-\frac7{40}(4-m)^2=\frac{1}{2}$. Thus $4-m=\sqrt{\frac{20}{7}}$, giving $m=4-\sqrt{\frac{20}{7}}$.

**(c)** Include both branches.

$$E(X)=\int_{0}^{2} \frac{3 x^{2}}{20}\,\mathrm dx+\int_{2}^{4} \frac{7 x \left(4 - x\right)}{20}\,\mathrm dx=\frac{34}{15}.$$

Marks: (a) conditions 2, constants 1, PDF 1; (b) correct branch/equation 1, answer 1; (c) integrals 1, evaluation 2.

**1.10-P3.** **(a)** $$P(X>2)=\int_{2}^{\infty} \frac{12}{5 x^{5}}\,\mathrm dx=\frac{3}{80}.$$

**(b)** Use both intervals for the first and second moments.

$$E(X)=\int_{0}^{1} \frac{2 x}{5}\,\mathrm dx+\int_{1}^{\infty} \frac{12}{5 x^{4}}\,\mathrm dx=1.$$

$$E(X^2)=\int_{0}^{1} \frac{2 x^{2}}{5}\,\mathrm dx+\int_{1}^{\infty} \frac{12}{5 x^{3}}\,\mathrm dx=\frac{4}{3}.$$

$$\operatorname{Var}(X)=\frac{4}{3}-\left(1\right)^2=\frac{1}{3}.$$

**(c)** Multiply each piece by $\sqrt x$ before integrating.

$$E(\sqrt X)=\int_{0}^{1} \frac{2 \sqrt{x}}{5}\,\mathrm dx+\int_{1}^{\infty} \frac{12}{5 x^{\frac{9}{2}}}\,\mathrm dx=\frac{20}{21}.$$

Marks: (a) integral and answer 2; (b) first moment 2, second moment and variance 2; (c) split integral and result 2.

**1.10-P4.** **(a)** On the support $F(x)=\frac{x^3+3x}{14}$. Set $F(m)=\frac{1}{2}$. Test the endpoints of the rounding interval:

$$F(\frac{281}{200})\approx 0.499179<0.5<0.505582\approx F(\frac{283}{200}).$$

The CDF is continuous and strictly increasing, so the median is 1.41 to 3 s.f.

**(b)** The density is increasing on the support, so the mode is 2.

**(c)** Since the probability of exceeding the true median is $\frac{1}{2}$, the count of exceedances has distribution $\mathrm B(3,\frac{1}{2})$. Thus $P(N=1)=\binom31(\frac{1}{2})^3=\frac{3}{8}$.

Marks: (a) CDF and equation 2, bounds 1, conclusion 1; (b) 1; (c) binomial method and answer 2.

**1.10-P5.** **(a)** The original CDF on $[1,4]$ is $\frac{x-1}{3}$. Use $G(y)=F(y^2)$ on $[1,2]$.

$$G(y)=\begin{cases}0 & y<1\\[3pt]\frac{y^{2}}{3} - \frac{1}{3} & 1\le y<2\\[3pt]1 & 2\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{2 y}{3} & 1\le y\le 2\\[3pt]0 & \text{otherwise}\end{cases}$$

**(b)** The variance uses $Y^2=X$.

$$E(Y)=\int_{1}^{4} \frac{\sqrt{x}}{3}\,\mathrm dx=\frac{14}{9}.$$

$$E(Y^2)=\int_{1}^{4} \frac{x}{3}\,\mathrm dx=\frac{5}{2}.$$

$$\operatorname{Var}(Y)=\frac{5}{2}-\left(\frac{14}{9}\right)^2=\frac{13}{162}.$$

**(c)** Expectation is linear, not generally preserved by a nonlinear map. Here the two expressions evaluate to different values. Marks: (a) 4; (b) two expectations and variance 4; (c) 1.

**1.10-P6.** **(a)** For $0\le y<1$ both endpoints $\pm\sqrt y$ lie in the original interval, so the event has length $2\sqrt y$. For $1\le y\le4$ the positive end is clipped at 1 and the length is $1+\sqrt y$. Divide the lengths by 3.

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{2 \sqrt{y}}{3} & 0\le y<1\\[3pt]\frac{\sqrt{y}}{3} + \frac{1}{3} & 1\le y<4\\[3pt]1 & 4\le y\end{cases}$$

**(b)** $P(Y>2)=1-\frac{1+\sqrt2}{3}=\frac{2-\sqrt2}{3}$. Since $G(1)=\frac{2}{3}$, the median lies in the first branch. Set $\frac{2\sqrt m}{3}=\frac{1}{2}$, hence $m=\frac{9}{16}$.

Marks: (a) event and support 2, two expressions 2, complete definition 1; (b) tail 1, median equation and answer 2.

**1.10-P7.** **(a)** $$F(x)=\int_{1}^{x} \frac{1}{2}\,\mathrm dt=\frac{x}{2} - \frac{1}{2}\quad(1\le x<2)$$

$$F(x)=\frac{1}{2}+\int_{4}^{x} \frac{1}{4}\,\mathrm dt=\frac{x}{4} - \frac{1}{2}\quad(4\le x<6)$$

Include the exterior branches and any gaps:

$$F(x)=\begin{cases}0 & x<1\\[3pt]\frac{x}{2} - \frac{1}{2} & 1\le x<2\\[3pt]\frac{1}{2} & 2\le x<4\\[3pt]\frac{x}{4} - \frac{1}{2} & 4\le x<6\\[3pt]1 & 6\le x\end{cases}$$

**(b)** The intervals map to $[4,6]$ and $[-4,0]$. The gap is $(0,4)$ and the CDF is constant there. Apply $G(y)=1-F(\frac{8-y}{2})$.

$$G(y)=\begin{cases}0 & y<-4\\[3pt]\frac{y}{8} + \frac{1}{2} & -4\le y<0\\[3pt]\frac{1}{2} & 0\le y<4\\[3pt]\frac{y}{4} - \frac{1}{2} & 4\le y<6\\[3pt]1 & 6\le y\end{cases}$$

**(c)** Evaluate $G(3)-G(-1)$.

$$P(-1<Y<3)=\frac{1}{8}.$$

Marks: (a) 3; (b) reversed event, intervals, expressions, full definition 4; (c) method and value 2.

**1.10-P8.** **(a)** $F(x)=\frac{x^2}{4}$ gives $a=\frac{3}{2}$.

**(b)** Use the weight $(x-\frac{3}{2})^2$ against the original density.

$$E((X-a)^2)=\int_{0}^{2} \frac{x \left(2 x - 3\right)^{2}}{8}\,\mathrm dx=\frac{1}{4}.$$

**(c)** The unique median of $X$ is $\sqrt2$. The function $4-x^2$ is decreasing on the support, so the median of $Y$ is $4-(\sqrt2)^2=2$.

Marks: (a) 2; (b) setup, integration, exact value 3; (c) median of $X$, monotonicity, answer 3.

**1.10-P9.** **(a)** Integrating gives $P(T>t)=e^{-\lambda t}$. Thus $e^{-2\lambda}=\frac{1}{3}$ and $\lambda=\frac12\ln3$.

**(b)** $1-e^{-\lambda m}=\frac{1}{2}\Rightarrow m=\frac{2\ln2}{\ln3}$. The conditional probability is $\frac{e^{-5\lambda}}{e^{-2\lambda}}=e^{-3\lambda}=3^{-\frac{3}{2}}$.

**(c)** The transformation is decreasing and $0<U\le1$. For $0<u\le1$,
$$P(U\le u)=P\left(T\ge-\frac{\ln u}{\lambda}\right)=e^{\ln u}=u.$$
Thus $G(u)=u$ on $[0,1]$, zero below and one above. Differentiating gives $g(u)=1$ on $0<u<1$, zero otherwise, proving the result.

Marks: (a) 2; (b) two equations and two answers 4; (c) event, support, CDF and PDF 4.

**1.10-P10.** **(a)** $$F(x)=\int_{0}^{x} \frac{t}{4}\,\mathrm dt=\frac{x^{2}}{8}\quad(0\le x<2)$$

$$F(x)=\frac{1}{2}+\int_{2}^{x} \frac{1}{2}\,\mathrm dt=\frac{x}{2} - \frac{1}{2}\quad(2\le x<3)$$

Include the exterior branches and any gaps:

$$F(x)=\begin{cases}0 & x<0\\[3pt]\frac{x^{2}}{8} & 0\le x<2\\[3pt]\frac{x}{2} - \frac{1}{2} & 2\le x<3\\[3pt]1 & 3\le x\end{cases}$$

**(b)** $F(2)=\frac{1}{2}$. The lower quartile satisfies $\frac{Q_1^2}{8}=\frac{1}{4}$, so $Q_1=\sqrt2$. The upper quartile lies in the second branch: $\frac{1}{2}+\frac{Q_3-2}{2}=\frac{3}{4}$, so $Q_3=\frac{5}{2}$. IQR $=\frac{5}{2}-\sqrt2$.

**(c)** $[0,3]$ maps to $[0,27]$ and the internal breakpoint to 8. Use $G(y)=F(\sqrt[3]y)$.

$$G(y)=\begin{cases}0 & y<0\\[3pt]\frac{y^{\frac{2}{3}}}{8} & 0\le y<8\\[3pt]\frac{\sqrt[3]{y}}{2} - \frac{1}{2} & 8\le y<27\\[3pt]1 & 27\le y\end{cases}$$

Marks: (a) 3; (b) both quartiles and IQR 3; (c) event, pieces, full definition 3.

**1.10-P11.** **(a)** The density of $R$ equals 1 on $[1,2]$. Thus $E(A)=\pi\int_1^2r^2\,\mathrm dr=\frac{7\pi}{3}$.

**(b)** The support of $A$ is $[\pi,4\pi]$ and $P(A\le a)=P(R\le\sqrt{\frac a\pi})$. On the original support $F_R(r)=r-1$. Hence

$$G(y)=\begin{cases}0 & y<\pi\\[3pt]\frac{\sqrt{y}}{\sqrt{\pi}} - 1 & \pi\le y<4 \pi\\[3pt]1 & 4 \pi\le y\end{cases}$$

$$g(y)=\begin{cases}\frac{1}{2 \sqrt{\pi} \sqrt{y}} & \pi\le y\le 4 \pi\\[3pt]0 & \text{otherwise}\end{cases}$$

Here $y$ is a possible area in cm$^2$.

$$P(A>E(A))=P\left(R>\sqrt{\frac73}\right)=2-\sqrt{\frac73}.$$

Marks: (a) integral and result 2; (b) support, event, CDF, derivative and domain 5; (c) transformed event and result 2.

**1.10-P12.** **(a)** $$P(X>1.5)=\int_{\frac{3}{2}}^{3} \frac{x}{6}\,\mathrm dx=\frac{9}{16}.$$

**(b)** The first branch contributes a logarithm. For the second use $\frac{x}{x+1}=1-\frac1{x+1}$.

$$E\left(\frac1{X+1}\right)=\int_{0}^{1} \frac{1}{3 \left(x + 1\right)}\,\mathrm dx+\int_{1}^{3} \frac{x}{6 \left(x + 1\right)}\,\mathrm dx=\frac{\ln{\left(2 \right)}}{6} + \frac{1}{3}.$$

**(c)** The support is $[\frac{1}{4},1]$, with breakpoint $\frac{1}{2}$. The transformation is decreasing. On the original support the CDF is $\frac{x}{3}$ up to 1, and $\frac{x^2+3}{12}$ thereafter. Use $G(y)=1-F(\frac1y-1)$ on the mapped support.

$$G(y)=\begin{cases}0 & y<\frac{1}{4}\\[3pt]\frac{8 y^{2} + 2 y - 1}{12 y^{2}} & \frac{1}{4}\le y<\frac{1}{2}\\[3pt]\frac{4 y - 1}{3 y} & \frac{1}{2}\le y<1\\[3pt]1 & 1\le y\end{cases}$$

Marks: (a) 2; (b) correct integrals, method and exact value 3; (c) reverse event, support/breakpoint, two expressions, full CDF 5.

