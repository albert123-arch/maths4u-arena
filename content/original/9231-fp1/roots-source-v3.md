# Roots of polynomial equations

**Arena Maths4U --- Cambridge International AS & A Level Further Mathematics (9231), Further Pure Mathematics 1. Chapter 01. Review edition 3.**

You can learn a great deal about the roots of an equation from its coefficients alone. When asked to construct a new equation, work with the relationship between the old and new roots instead of trying to solve the original equation.

## Before you begin

You should be able to expand and factorise polynomials, rearrange equations (including fractions), use exact fractions and index laws, and understand the quadratic discriminant. The chapter introduces Cambridge-style sum notation and power sums as needed.

## How to use these notes

Read the key idea and worked examples. Attempt Stop and Think and Your Turn before looking at the answers. Complete the independent practice in order; later questions combine skills from earlier lessons. For a 40-minute class, use the worked examples and selected practice questions; finish the remaining questions independently.

Original instructional material and original exercises prepared for Arena Maths4U. Coverage follows Cambridge 9231 (2026--2027), topic 1.1; the supplied coursebook chapter was used to guide progression, not as a source of copied questions or solutions.

---

## Lesson 01: Quadratic equations

**Learning goals.** Connect roots to coefficients, construct a quadratic from its root information, and use relationships between roots to determine unknown coefficients.

### Learn

#### 1. What can the coefficients tell us?

Suppose $\alpha$ and $\beta$ are the roots of $ax^2+bx+c=0$, where $a\ne0$. The equation can be written in factored form, even if we do not know the numerical values of its roots:

$$
a(x-\alpha)(x-\beta)=a\big[x^2-(\alpha+\beta)x+\alpha\beta\big].
$$

Comparing the coefficient of each power with $ax^2+bx+c$ gives $-a(\alpha+\beta)=b$ and $a\alpha\beta=c$.

#### Key idea: Vieta's formulae

$$
\boxed{\alpha+\beta=-\frac{b}{a}}\qquad\boxed{\alpha\beta=\frac{c}{a}}
$$

These identities include real, complex and repeated roots. We also write $\sum\alpha =\alpha+\beta=S_1$ and $\sum\alpha\beta =\alpha\beta$. If the sum $s$ and product $p$ are known, the monic equation is

$$
x^2-sx+p=0.
$$

#### Worked Example 1: Read the roots without solving

The equation $3x^2+5x-7=0$ has roots $\alpha$ and $\beta$. Find $\alpha+\beta$, $\alpha\beta$ and $(\alpha-\beta)^2$.

**Step 1. Identify the coefficients.**

Here $a=3$, $b=5$, $c=-7$. Therefore

$$
\alpha+\beta=-\frac{5}{3},\qquad \alpha\beta=-\frac{7}{3}.
$$

**Step 2. Rewrite the expression using these two quantities.**

$$
\begin{aligned}(\alpha-\beta)^2&=(\alpha+\beta)^2-4\alpha\beta\\&=\left(-\frac{5}{3}\right)^2-4\left(-\frac{7}{3}\right)\\&=\frac{25}{9}+\frac{84}{9}=\boxed{\frac{109}{9}}.\end{aligned}
$$

Notice that neither root had to be calculated.

#### Common mistake

The sum is $-\dfrac{b}{a}$, not $\dfrac{b}{a}$. If the leading coefficient is not 1, both formulae require division by $a$.

### Apply: Use relationships between roots

#### 2. Turning root information into equations

A condition such as "one root is three times the other" is an algebraic relationship. Represent the roots as $t$ and $3t$; their sum and product are $4t$ and $3t^2$. This means

$$
(\alpha+\beta)^2=16t^2=\frac{16}{3}\alpha\beta.
$$

If two real roots differ by $d$, we instead use

$$
(\alpha+\beta)^2-4\alpha\beta=d^2.
$$

This connects the unknown coefficients directly to the condition in the question.

#### Worked Example 2: Find an unknown coefficient

The equation $x^2-kx+27=0$ has two positive real roots, one of which is three times the other. Find $k$.

**Step 1. Use the sum and product.**

$$
\alpha+\beta=k,\qquad \alpha\beta=27.
$$

**Step 2. Use the relationship between the roots.**

Because the roots are in the ratio $1:3$,

$$
k^2=\frac{16}{3}\times27=144.
$$

**Step 3. Apply the given condition.**

$k=\pm12$, but the sum of two positive roots must be positive. Hence $\boxed{k=12}$.

#### Stop and Think

The roots of $2x^2-7x+9=0$ are $\alpha,\beta$. What is $\alpha\beta$?

- **A** $-\frac{9}{2}$
- **B** $\frac{9}{2}$
- **C** $9$
- **D** $\frac{7}{2}$

#### Exam tip

When a parameter has two possible values, use all the conditions in the question before rejecting either one. Do not assume the roots are positive or distinct unless this is stated or can be proved.

#### Your Turn

**A.** The equation $4x^2+3x-8=0$ has roots $\alpha$ and $\beta$. Find their sum and product.

**B.** The equation $x^2+px+20=0$ has two positive roots differing by 1. Find $p$.

*Check the solutions in the teacher section after attempting both.*

### Quadratic equations: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

#### Core skills

1.  The equation $5x^2-4x-3=0$ has roots $\alpha$ and $\beta$. Find $\alpha+\beta$ and $\alpha\beta$.

2.  The equation $x^2+7x+11=0$ has roots $\alpha$ and $\beta$. Find $(\alpha-\beta)^2$.

3.  The roots of a monic quadratic equation have sum $-4$ and product $7$. Find the equation.

4.  The roots of $3x^2+px+q=0$ have sum $\frac{5}{3}$ and product $-4$. Find $p$ and $q$.

#### Exam-style practice

5.  The equation $x^2-kx+18=0$ has two positive roots, one of which is twice the other. Find $k$.

6.  The equation $2x^2-(m+1)x+8=0$ has a repeated real root. Find both possible values of $m$.

7.  The real roots of $x^2-(t+2)x+4t=0$ differ by 2, where $t>0$. Find $t$.

#### Before moving on

Can you read the sum and product without solving? Can you reconstruct a quadratic equation? Can you translate a ratio or a difference between roots into an equation involving the coefficients?

---

## Lesson 02: Cubic and quartic equations

**Learning goals.** Use root--coefficient relations for degrees 3 and 4, interpret missing terms, and reconstruct equations from symmetric root information.

### Learn

#### 1. From two roots to three

A cubic equation has three roots, counting multiplicity. Expand the three factors:

$$
\begin{aligned}
(x-\alpha)(x-\beta)(x-\gamma)
&=x^3-(\alpha+\beta+\gamma)x^2\\
&\quad+(\alpha\beta+\beta\gamma+\gamma\alpha)x-\alpha\beta\gamma.
\end{aligned}
$$

#### Key idea: cubic equations

If $ax^3+bx^2+cx+d=0$ has roots $\alpha,\beta,\gamma$, then

$$
\begin{aligned}\sum\alpha =\alpha+\beta+\gamma&=-\frac{b}{a},\\\sum\alpha\beta =\alpha\beta+\beta\gamma+\gamma\alpha&=\frac{c}{a},\\\sum\alpha\beta\gamma =\alpha\beta\gamma&=-\frac{d}{a}.\end{aligned}
$$

Each sum includes every indicated combination of root positions once, even if some roots are equal. Thus $S_1=\sum\alpha$. The monic equation is $x^3-(\sum\alpha )x^2+(\sum\alpha\beta )x-\alpha\beta\gamma=0$.

#### Worked Example 1: A non-monic cubic

The equation $2x^3-5x^2-3x+7=0$ has roots $\alpha,\beta,\gamma$. Find the sum of the roots, the sum of their pairwise products, and their product.

**Identify the coefficients, then apply the formulae.**

$$
\begin{aligned}
\alpha+\beta+\gamma&=-\frac{-5}{2}=\boxed{\frac{5}{2}},\\
\alpha\beta+\beta\gamma+\gamma\alpha&=\boxed{-\frac{3}{2}},\\
\alpha\beta\gamma&=-\frac{7}{2}=\boxed{-\frac{7}{2}}.
\end{aligned}
$$

#### Common mistake

A missing term has coefficient zero. For instance, in $3x^3+2x^2-5=0$, the coefficient of $x$ is 0, so $\sum\alpha\beta =0$. This does not mean that any particular root is zero.

### Apply: Extend the pattern to quartics

#### 2. Four roots, four symmetric sums

If $ax^4+bx^3+cx^2+dx+e=0$ has roots $\alpha,\beta,\gamma,\delta$, the same alternating-sign pattern holds. To build the coefficient of $x^2$, take all six distinct products of two roots; for the coefficient of $x$, take all four products of three.

#### Key idea: quartic equations

$$
\begin{aligned}
\sum\alpha &=\alpha+\beta+\gamma+\delta=-\frac{b}{a},\\
\sum\alpha\beta &=\alpha\beta+\alpha\gamma+\alpha\delta+\beta\gamma+\beta\delta+\gamma\delta=\frac{c}{a},\\
\sum\alpha\beta\gamma &=\alpha\beta\gamma+\alpha\beta\delta+\alpha\gamma\delta+\beta\gamma\delta=-\frac{d}{a},\\
\sum\alpha\beta\gamma\delta &=\alpha\beta\gamma\delta=\frac{e}{a}.
\end{aligned}
$$

The monic equation is $x^4-S_1x^3+(\sum\alpha\beta )x^2-(\sum\alpha\beta\gamma )x+\alpha\beta\gamma\delta=0$.

#### Worked Example 2: Reconstruct a quartic

A quartic has $\sum\alpha =-2$, $\sum\alpha\beta =3$, $\sum\alpha\beta\gamma =5$ and $\sum\alpha\beta\gamma\delta =-7$. Find its monic equation. Substitute these values in the coefficient pattern:

$$
x^4-(-2)x^3+3x^2-5x+(-7)=0.
$$

Hence the equation is $\boxed{x^4+2x^3+3x^2-5x-7=0}$.

#### Stop and Think

In $ax^4+bx^3+cx^2+dx+e=0$, which coefficient ratio equals the sum of all products of three roots?

- **A** $\dfrac{d}{a}$
- **B** $-\dfrac{c}{a}$
- **C** $-\dfrac{d}{a}$
- **D** $\dfrac{e}{a}$

#### Exam tip

Write the degree and the full coefficient pattern first. A quartic's $\sum\alpha\beta$ contains six products, not just products of consecutive roots.

#### Your Turn

**A.** The equation $3x^3+2x^2-5=0$ has roots $\alpha,\beta,\gamma$. Find $\sum\alpha ,\sum\alpha\beta ,\sum\alpha\beta\gamma$.

**B.** Find the monic quartic equation with $\sum\alpha =3$, $\sum\alpha\beta =-2$, $\sum\alpha\beta\gamma =7$, $\sum\alpha\beta\gamma\delta =-4$.

*Check the solutions in the teacher section after attempting both.*

### Cubic and quartic equations: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

#### Core skills

1.  The equation $x^3+4x^2-2x-9=0$ has roots $\alpha,\beta,\gamma$. Find $\alpha+\beta+\gamma$, $\alpha\beta+\beta\gamma+\gamma\alpha$ and $\alpha\beta\gamma$.

2.  The equation $4x^4-3x^3+2x-5=0$ has roots $\alpha,\beta,\gamma,\delta$. Find $\sum\alpha ,\sum\alpha\beta ,\sum\alpha\beta\gamma ,\sum\alpha\beta\gamma\delta$.

3.  Find the monic cubic equation with $\sum\alpha =2$, $\sum\alpha\beta =-7$, $\sum\alpha\beta\gamma =-3$.

4.  The roots of $2x^3+px^2+qx+6=0$ satisfy $\sum\alpha =3$ and $\sum\alpha\beta =-4$. Find $p,q$ and the product of the roots.

#### Exam-style practice

5.  The roots of $x^3-8x^2+px-20=0$ are $\alpha,\beta,\gamma$. Given that $\gamma=\alpha+\beta$, find $p$.

6.  The roots of $x^4+px^3+qx^2-6x+8=0$ satisfy $\sum\alpha =-3$ and $\sum\alpha\beta =5$. Find $p,q,\sum\alpha\beta\gamma ,\sum\alpha\beta\gamma\delta$.

7.  **Challenge.** The equation $x^4+3x^3-x^2+px-6=0$ has a pair of opposite non-zero real roots. By writing the quartic in the form $(x^2-u)(x^2+vx+w)$, find $p$.

#### Before moving on

You should be able to go in both directions: read the elementary symmetric sums from a polynomial, or construct a polynomial from the sums. Never forget to divide by the leading coefficient.

---

## Lesson 03: Symmetric functions of roots

**Learning goals.** Evaluate sums of squares, cubes and reciprocals and other expressions unchanged by permuting the roots.

### Learn

#### 1. Build expressions from known sums

An expression is symmetric if swapping the roots leaves it unchanged. For three roots, expand the square of their sum:

$$
(\alpha+\beta+\gamma)^2=\alpha^2+\beta^2+\gamma^2+2(\alpha\beta+\beta\gamma+\gamma\alpha).
$$

#### Key idea: symmetric identities

For a quadratic, cubic or quartic, $S_2=\sum\alpha^2=S_1^2-2\sum\alpha\beta$. For cubics and quartics, multiplying out $S_1^3$ and $S_1(\sum\alpha\beta )$ gives

$$
S_3=\sum\alpha^3=S_1^3-3S_1(\sum\alpha\beta )+3\sum\alpha\beta\gamma .
$$

For a quadratic, omit the triple-product term. The identity follows by expanding the cube of the sum and subtracting the mixed terms. Write $S_n=\sum\alpha^n$, the sum of the $n$th powers of all roots. In particular, $S_1=\sum\alpha$. Do not confuse $S_2$ with $S_1^2$.

#### 2. Reciprocal expressions

If none of the three roots is zero,

$$
\frac{1}{\alpha}+\frac{1}{\beta}+\frac{1}{\gamma}=\frac{\beta\gamma+\gamma\alpha+\alpha\beta}{\alpha\beta\gamma}=\frac{\sum\alpha\beta }{\alpha\beta\gamma}.
$$

The pairwise products of the reciprocals add to $\frac{S_1}{\alpha\beta\gamma}$. Squaring their sum and subtracting twice this pairwise sum gives

$$
S_{-2}=\left(\frac{\sum\alpha\beta }{\alpha\beta\gamma}\right)^2-2\frac{S_1}{\alpha\beta\gamma}.
$$

For four roots the reciprocal sum is $\frac{\sum\alpha\beta\gamma }{\alpha\beta\gamma\delta}$, and the pairwise reciprocal sum is $\frac{\sum\alpha\beta }{\alpha\beta\gamma\delta}$. For two roots the corresponding quantities are $\frac{S_1}{\alpha\beta}$ and $\frac{1}{\alpha\beta}$.

#### Worked Example 1: Evaluate powers and reciprocals

The equation $2x^3+3x^2-4x+5=0$ has roots $\alpha,\beta,\gamma$. Find $S_2,S_3,S_{-1},S_{-2}$. The coefficients give $\sum\alpha =-\frac{3}{2}$, $\sum\alpha\beta =-2$, $\sum\alpha\beta\gamma =-\frac{5}{2}$. Thus

$$
\begin{aligned}
S_2&=\frac{9}{4}+4=\boxed{\frac{25}{4}},\\
S_3&=\left(-\frac{3}{2}\right)^3-3\left(-\frac{3}{2}\right)(-2)+3\left(-\frac{5}{2}\right)=\boxed{-\frac{159}{8}},\\
S_{-1}&=(-2)\left(-\frac{2}{5}\right)=\boxed{\frac{4}{5}},\\
S_{-2}&=\frac{16}{25}-2\left(-\frac{3}{2}\right)\left(-\frac{2}{5}\right)=\boxed{-\frac{14}{25}}.
\end{aligned}
$$

A negative sum of squares is possible because the roots need not all be real.

### Apply: Build less familiar expressions

#### 3. Use expansion rather than memorising every identity

For three roots, the pairwise products are $\alpha\beta,\beta\gamma,\gamma\alpha$. Expanding their sum squared yields

$$
\begin{aligned} (\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2&=(\sum\alpha\beta )^2-2S_1\alpha\beta\gamma.\end{aligned}
$$

To see why, notice that $(\alpha\beta)(\beta\gamma)+(\beta\gamma)(\gamma\alpha)+(\gamma\alpha)(\alpha\beta)=\alpha\beta\gamma(\alpha+\beta+\gamma)=S_1\alpha\beta\gamma$. A second useful expansion is

$$
\alpha\beta(\alpha+\beta)+\beta\gamma(\beta+\gamma)+\gamma\alpha(\gamma+\alpha)=S_1(\sum\alpha\beta )-3\alpha\beta\gamma.
$$

Indeed, expanding $S_1(\sum\alpha\beta )$ produces these six terms plus three copies of $\alpha\beta\gamma$.

#### Worked Example 2: Products and ratios

The equation $x^3-2x^2+5x+3=0$ has roots $\alpha,\beta,\gamma$. Find the sum of the squares of the pairwise products and the sum of all six ratios of different roots, e.g. $\frac{\alpha}{\beta}$. Here $\sum\alpha =2$, $\sum\alpha\beta =5$, $\sum\alpha\beta\gamma =-3$.

$$
\begin{aligned}
(\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2&=5^2-2(2)(-3)=\boxed{37}.
\end{aligned}
$$

For the ratio sum, multiply the sum of roots by the sum of their reciprocals. This gives nine terms, three of which are 1. Subtract them:

$$
\begin{aligned}
\left(\alpha+\beta+\gamma\right)\left(\frac{1}{\alpha}+\frac{1}{\beta}+\frac{1}{\gamma}\right)-3
&=2\left(-\frac{5}{3}\right)-3=\boxed{-\frac{19}{3}}.
\end{aligned}
$$

#### Stop and Think

Which expression equals $(\alpha+\beta+\gamma)^2-S_2$?

- **A** $\sum\alpha\beta$
- **B** $2(\sum\alpha\beta )$
- **C** $\sum\alpha\beta\gamma$
- **D** $2(\sum\alpha\beta\gamma )$

#### Common mistake

Do not confuse $S_2$ with $(S_1)^2$. Also, negative powers require every root to be non-zero. Check the constant term of the original equation first.

#### Your Turn

**A.** For $x^3+2x^2-3x+7=0$, find $S_2,S_3,S_{-1}$.

**B.** For $x^3-4x^2+2x-5=0$, find $(\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2$ and $\alpha\beta(\alpha+\beta)+\beta\gamma(\beta+\gamma)+\gamma\alpha(\gamma+\alpha)$.

*Check the solutions in the teacher section after attempting both.*

### Symmetric functions: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

#### Core skills

1.  The equation $3x^2-2x+4=0$ has roots $\alpha$ and $\beta$. Find $\alpha^2+\beta^2$ and $\frac{1}{\alpha}+\frac{1}{\beta}$. Deduce whether both roots can be real.

2.  For $x^3+3x^2+2x-4=0$, find $S_2,S_{-1},S_{-2}$.

3.  For $2x^3-x^2+3x+6=0$, find $S_3$.

4.  The equation $x^3-3x^2-2x+7=0$ has roots $\alpha,\beta,\gamma$. Find

    $$
    \text{(a) }(\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2,\qquad\text{(b) }\alpha\beta(\alpha+\beta)+\beta\gamma(\beta+\gamma)+\gamma\alpha(\gamma+\alpha).
    $$

#### Exam-style practice

5.  The equation $x^4+2x^3+5x^2-3x+4=0$ has roots $\alpha,\beta,\gamma,\delta$. Find $S_2,S_{-1},S_{-2}$. Explain why not all roots are real.

6.  The equation $x^3+px^2+qx-6=0$ has $S_1=-2$ and $S_2=10$. Find $p,q$ and $S_{-1}$.

7.  The equation $x^3-2x^2+3x-5=0$ has roots $\alpha,\beta,\gamma$. Find

    $$
    \text{(a) }\frac{\alpha}{\beta}+\frac{\alpha}{\gamma}+\frac{\beta}{\alpha}+\frac{\beta}{\gamma}+\frac{\gamma}{\alpha}+\frac{\gamma}{\beta},\qquad
    \text{(b) }\alpha^2(\beta+\gamma)+\beta^2(\gamma+\alpha)+\gamma^2(\alpha+\beta).
    $$

#### Before moving on

If a new expression looks complicated, try expanding a known symmetric product, combining fractions, or treating pairwise products as a new set of numbers. These are more reliable than memorising a large list of identities.

---

## Lesson 04: Power sums and recurrence relations

**Learning goals.** Derive recurrence relations from an equation satisfied by every root; calculate higher and negative powers without knowing the individual roots.

### Learn

#### 1. The notation $S_n$

For a cubic, write $S_n=\sum\alpha^n=\alpha^n+\beta^n+\gamma^n$; for a quartic add $\delta^n$. For a polynomial of degree $m$, define $S_0=m$: each root contributes one term. When all roots are non-zero, negative indices are also allowed.

#### 2. Derive a recurrence for a cubic

Every root satisfies $ax^3+bx^2+cx+d=0$. Multiplying by $x^n$ and using $x=\alpha,\beta,\gamma$ in turn gives three equations. Add them to obtain

#### Key idea: cubic recurrence

$$
\boxed{aS_{n+3}+bS_{n+2}+cS_{n+1}+dS_n=0.}
$$

For $n=0$, the last term is $dS_0=3d$. Start with $S_1=\sum\alpha =-\frac{b}{a}$ and $S_2=S_1^2-2\sum\alpha\beta$. If $n<0$, the roots must all be non-zero.

#### Worked Example 1: Find higher powers using a recurrence

The equation $2x^3-x^2-4x+5=0$ has roots $\alpha,\beta,\gamma$. Find $S_3$ and $S_4$.

**Step 1. Find the starting values.**

$$
S_1=\frac{1}{2},\qquad S_2=\left(\frac{1}{2}\right)^2-2(-2)=\frac{17}{4}.
$$

**Step 2. Add the three original root equations.**

$$
\begin{aligned}2S_3-S_2-4S_1+15&=0\\2S_3&=\frac{17}{4}+2-15\\S_3&=\boxed{-\frac{35}{8}}.\end{aligned}
$$

**Step 3. Multiply the original equation by $x$ and add again.**

$$
\begin{aligned}2S_4-S_3-4S_2+5S_1&=0\\S_4&=\frac{1}{2}\left(-\frac{35}{8}+17-\frac{5}{2}\right)=\boxed{\frac{81}{16}}.\end{aligned}
$$

### Apply: Negative powers and quartics

#### 3. Change the power before adding

For a quartic $ax^4+bx^3+cx^2+dx+e=0$, the same method gives

$$
aS_{n+4}+bS_{n+3}+cS_{n+2}+dS_{n+1}+eS_n=0.
$$

For a quadratic, use $aS_{n+2}+bS_{n+1}+cS_n=0$. To reach negative indices, divide the original equation by a suitable power of $x$. This is valid only if no root is zero.

#### Worked Example 2: Choose the right power of $x$

The equation $x^4-2x^3+3x^2+4x-2=0$ has roots $\alpha,\beta,\gamma,\delta$. Find $S_3$ and $S_{-2}$.

**Step 1. Calculate the initial sums.**

$$
S_1=2,\qquad S_2=2^2-2(3)=-2,\qquad S_{-1}=-\frac{4}{-2}=2.
$$

**Step 2. Divide the equation by $x$, then sum over the roots.**

$$
\begin{aligned}x^3-2x^2+3x+4-2x^{-1}&=0\\S_3-2S_2+3S_1+16-2S_{-1}&=0\\S_3+4+6+16-4&=0\quad\Rightarrow\quad \boxed{S_3=-22}.\end{aligned}
$$

**Step 3. Divide the original equation by $x^2$ and add.**

$$
\begin{aligned}S_2-2S_1+12+4S_{-1}-2S_{-2}&=0\\-2-4+12+8-2S_{-2}&=0\quad\Rightarrow\quad\boxed{S_{-2}=7}.\end{aligned}
$$

#### Stop and Think

A cubic has three non-zero roots. What is $S_0$?

- **A** $0$
- **B** $1$
- **C** $3$
- **D** The constant term

#### Common mistake

When an exponent becomes zero, its coefficient is counted once per root. In a quartic, $4x^0$ summed over the four roots is $16$, not $4$.

#### Your Turn

**A.** For $x^3+2x^2-x+3=0$, find $S_3$ and $S_4$.

**B.** For $x^4+x^3-2x^2+3x-5=0$, find $S_{-2}$ by dividing by $x^2$.

*Check the solutions in the teacher section after attempting both.*

### Power sums: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

#### Core skills

1.  The equation $x^2-3x+5=0$ has roots $\alpha$ and $\beta$. Find $S_2,S_3,S_4$ using a recurrence.

2.  The equation $x^3-2x+4=0$ has roots $\alpha,\beta,\gamma$. Find $S_2,S_3,S_4,S_5$.

3.  The equation $2x^3+3x^2-x-4=0$ has roots $\alpha,\beta,\gamma$. Show that $2S_{n+3}+3S_{n+2}-S_{n+1}-4S_n=0$, and hence find $S_{-2}$.

4.  For $x^4+2x^3-x^2+3x+5=0$, find $S_3$ and $S_4$ using a recurrence or otherwise.

#### Exam-style practice

5.  For $2x^4-x^3+3x^2-4x+6=0$, find $S_1,S_2,S_{-1}$ and hence find $S_{-2}$.

6.  The equation $x^3+px^2+qx+2=0$ satisfies $S_1=1$ and $S_2=5$. Find $p,q$ and hence $S_4$.

7.  The equation $x^3-x^2+2x-3=0$ has roots $\alpha,\beta,\gamma$.

    **(a)** Show that $S_{n+3}=S_{n+2}-2S_{n+1}+3S_n$.

    **(b)** Find $S_4$ and $S_5$.

    **(c)** Hence determine $\alpha^4(\beta+\gamma)+\beta^4(\gamma+\alpha)+\gamma^4(\alpha+\beta)$.

#### Exam tip

Write the recurrence in full before substituting numbers. Keep a short table of the $S_n$ values you already know; it is especially useful for higher powers and negative indices.

---

## Lesson 05: Linear transformations of roots

**Learning goals.** Construct a new equation when each new root is a linear function of an original root, and choose the substitution independently.

### Learn

#### 1. What does a transformation of roots mean?

If $P(x)=0$ has roots $\alpha,\beta,\gamma$, an equation whose roots are $2\alpha+3,2\beta+3,2\gamma+3$ must have a variable representing the transformed root. We do not need the values of $\alpha,\beta,\gamma$.

#### Key idea: work backwards

$$
\underbrace{x}_{\text{old root}}\ \xrightarrow{\ y=mx+k\ }\ \underbrace{y}_{\text{new root}}
\qquad (m\ne0)
$$

Rearrange to $x=\dfrac{y-k}{m}$. Substitute this expression into the *old* equation. Clear denominators, expand and simplify. The degree remains the same because the transformation is invertible.

#### 2. The four-step method

1.  Identify the rule that turns an old root into a new one.

2.  Write it as $y=f(x)$ and rearrange to express $x$ in terms of $y$.

3.  Substitute into the original equation and clear denominators.

4.  Expand, simplify and check the degree of the result.

#### Worked Example 1: A scale and a shift

The equation $2x^2+3x-4=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation whose roots are $3\alpha-2$ and $3\beta-2$.

**Step 1. Choose the substitution.**

$$
y=3x-2\quad\Rightarrow\quad x=\frac{y+2}{3}.
$$

**Step 2. Substitute and multiply by 9.**

$$
2\left(\frac{y+2}{3}\right)^2+3\left(\frac{y+2}{3}\right)-4=0
$$

$$
2(y+2)^2+9(y+2)-36=0.
$$

**Step 3. Expand and simplify.**

$$
\boxed{2y^2+17y-10=0}.
$$

#### Common mistake

For the new roots $3\alpha-2$, substituting $x=3y-2$ is backwards. First write $y=3x-2$, then rearrange for $x$.

### Apply: Shifts, scaling and reflection

#### Worked Example 2: A transformation that changes the sign

The equation $x^3-2x^2+4x-7=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $2-\alpha,2-\beta,2-\gamma$.

**Step 1. Express the old variable in terms of the new one.**

$$
y=2-x\quad\Rightarrow\quad x=2-y.
$$

**Step 2. Substitute.**

$$
(2-y)^3-2(2-y)^2+4(2-y)-7=0.
$$

**Step 3. Expand each bracket.**

$$
\begin{aligned}8-12y+6y^2-y^3-8+8y-2y^2+8-4y-7&=0\\-y^3+4y^2-8y+1&=0.\end{aligned}
$$

Multiplying by $-1$ gives the equivalent equation

$$
\boxed{y^3-4y^2+8y-1=0}.
$$

#### 3. A quick way to check the new equation

The sum of the old roots is 2. The sum of the new roots is

$$
(2-\alpha)+(2-\beta)+(2-\gamma)=6-2=4.
$$

Our new equation has sum $-(-4)=4$, as expected. This does not check every coefficient, but it is an excellent first check.

#### Stop and Think

The required roots are $2\alpha+5,2\beta+5,2\gamma+5$. Which expression for $x$ must be substituted?

- **A** $2y+5$
- **B** $\frac{y+5}{2}$
- **C** $\frac{y-5}{2}$
- **D** $2y-5$

#### Exam tip

A non-zero constant multiple of an equation has the same roots. Unless a monic equation is requested, integer coefficients are often preferable to fractions. Check that the final degree is the same as the original.

#### Your Turn

**A.** The equation $x^2-3x+8=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\alpha+4,\beta+4$.

**B.** The equation $x^3+2x^2-5x+6=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $-2\alpha,-2\beta,-2\gamma$.

*Check the solutions in the teacher section after attempting both.*

### Linear transformations: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

Find each required equation by choosing a suitable substitution. The substitution is deliberately not provided.

#### Core skills

1.  The equation $x^2+4x-7=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $2\alpha,2\beta$.

2.  The equation $3x^2-x+5=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\alpha-2,\beta-2$.

3.  The equation $x^3+3x^2-4x+2=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $1-\alpha,1-\beta,1-\gamma$.

4.  The equation $2x^3-x^2+3x-5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $2\alpha+1,2\beta+1,2\gamma+1$.

#### Exam-style practice

5.  The equation $x^4-4x^3+2x^2+3x-6=0$ has roots $\alpha,\beta,\gamma,\delta$. Find the quartic equation with roots $\alpha-1,\beta-1,\gamma-1,\delta-1$.

6.  The equation $x^3+6x^2-x+4=0$ has roots $\alpha,\beta,\gamma$. Find $k$ so that the roots $\alpha+k,\beta+k,\gamma+k$ have sum zero. Find the corresponding cubic equation.

7.  The equation $x^2-4x+7=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\dfrac{3-\alpha}{2}$ and $\dfrac{3-\beta}{2}$. Hence find the sum of the squares of these two new roots.

#### Before moving on

Can you write the inverse substitution from the required roots without prompting? Can you check the sum of the transformed roots using Vieta's formulae?

---

## Lesson 06: Reciprocal and fractional transformations

**Learning goals.** Form equations with reciprocal, shifted reciprocal and fractional linear roots; recognise the restrictions on denominators.

### Learn

#### 1. Reciprocal roots

Suppose $P(x)=0$ has degree $m$ and a non-zero constant term. Its roots are non-zero, so their reciprocals are defined. If $y=\frac{1}{x}$, then $x=\frac{1}{y}$.

#### Key idea: reverse the coefficients

For a cubic $ax^3+bx^2+cx+d=0$ with $d\ne0$, substitution gives

$$
\frac{a}{y^3}+\frac{b}{y^2}+\frac{c}{y}+d=0\quad\Longrightarrow\quad dy^3+cy^2+by+a=0.
$$

The coefficients are reversed, including any zeros. The same idea applies to quadratics and quartics, using $y^2$ or $y^4$ to clear denominators.

#### Worked Example 1: Reciprocals of the roots

The equation $2x^3-3x^2+x+5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $\dfrac{1}{\alpha},\dfrac{1}{\beta},\dfrac{1}{\gamma}$.

Since the constant term is 5, none of the original roots is zero. Let $y=\frac{1}{x}$, so $x=\frac{1}{y}$.

$$
\frac{2}{y^3}-\frac{3}{y^2}+\frac{1}{y}+5=0.
$$

Multiplying by $y^3$ gives $\boxed{5y^3+y^2-3y+2=0}$.

#### 2. Shifted reciprocals

For roots $\dfrac{1}{\alpha-h},\dfrac{1}{\beta-h},\dfrac{1}{\gamma-h}$, use

$$
y=\frac{1}{x-h}\quad\Longrightarrow\quad x=h+\frac{1}{y}.
$$

#### Worked Example 2: A reciprocal after a translation

The equation $x^3-2x^2+5x-3=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $\frac{1}{\alpha+1},\frac{1}{\beta+1},\frac{1}{\gamma+1}$.

Let $y=\frac{1}{x+1}$, so $x=\frac{1-y}{y}$. The original polynomial has value $-11$ at $x=-1$, so every denominator is non-zero.

$$
(1-y)^3-2y(1-y)^2+5y^2(1-y)-3y^3=0.
$$

Expanding and changing the sign gives $\boxed{11y^3-12y^2+5y-1=0}$.

### Apply: Fractional linear transformations

#### 3. Rearrange a fraction carefully

When the new root is $y=\dfrac{Ax+B}{Cx+D}$, multiply by the denominator and collect the terms in $x$:

$$
y(Cx+D)=Ax+B\quad\Rightarrow\quad (Cy-A)x=B-Dy\quad\Rightarrow\quad x=\frac{B-Dy}{Cy-A}.
$$

Assume $AD-BC\ne0$ and $Cx+D\ne0$ at each original root. This ensures the transformation is invertible on the relevant roots.

#### Worked Example 3: A fraction involving the root twice

The equation $2x^2+3x+5=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\dfrac{2\alpha+1}{\alpha-1}$ and $\dfrac{2\beta+1}{\beta-1}$.

**Step 1. Rearrange.**

$$
y=\frac{2x+1}{x-1}\quad\Rightarrow\quad xy-y=2x+1\quad\Rightarrow\quad x=\frac{y+1}{y-2}.
$$

The old polynomial is not zero at $x=1$, and $y=2$ cannot occur under this transformation.

**Step 2. Substitute and multiply by $(y-2)^2$.**

$$
2(y+1)^2+3(y+1)(y-2)+5(y-2)^2=0.
$$

**Step 3. Expand.**

$$
\boxed{10y^2-19y+16=0}.
$$

The new polynomial is non-zero at $y=2$, so clearing denominators has not introduced that forbidden value.

#### Stop and Think

The equation $x^3-4x+2=0$ has three roots. Which equation has their reciprocals as roots?

- **A** $2y^3-4y+1=0$
- **B** $2y^3-4y^2+1=0$

- **C** $y^3-4y^2+2=0$
- **D** $2y^3+4y^2+1=0$

#### Common mistake

Before dividing, check that the denominator cannot be zero at an old root. To check $x-h\ne0$, evaluate $P(h)$; if it is zero, that transformation is not defined for every root.

#### Your Turn

**A.** The equation $x^2+2x-6=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\frac{1}{\alpha-1},\frac{1}{\beta-1}$.

**B.** The equation $x^3+2x^2-3x+4=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\frac{\alpha+2}{\alpha-1},\frac{\beta+2}{\beta-1},\frac{\gamma+2}{\gamma-1}$.

*Check the solutions in the teacher section after attempting both.*

### Reciprocal and fractional transformations: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

#### Core skills

1.  The equation $3x^2-5x-2=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\dfrac{1}{\alpha},\dfrac{1}{\beta}$.

2.  The equation $x^4+2x^3-x^2+4x-3=0$ has roots $\alpha,\beta,\gamma,\delta$. Find the quartic equation with roots $\dfrac{1}{\alpha},\dfrac{1}{\beta},\dfrac{1}{\gamma},\dfrac{1}{\delta}$.

3.  The equation $x^3+x^2-4x+6=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\frac{1}{\alpha+2},\frac{1}{\beta+2},\frac{1}{\gamma+2}$.

4.  The equation $2x^2+x+4=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation with roots $\frac{\alpha-1}{\alpha}$ and $\frac{\beta-1}{\beta}$.

#### Exam-style practice

5.  The equation $x^3-x^2+2x-5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\frac{2\alpha+3}{\alpha+1},\frac{2\beta+3}{\beta+1},\frac{2\gamma+3}{\gamma+1}$.

6.  The equation $x^3+3x^2+2x-5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\frac{1}{\alpha-2},\frac{1}{\beta-2},\frac{1}{\gamma-2}$. Hence find

    $$
    \frac{1}{(\alpha-2)^2}+\frac{1}{(\beta-2)^2}+\frac{1}{(\gamma-2)^2}.
    $$

7.  The equation $x^3-2x^2+4x-7=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\frac{\alpha}{\alpha+2},\frac{\beta}{\beta+2},\frac{\gamma}{\gamma+2}$. Hence find the product of these new roots.

#### Before moving on

Can you reverse the coefficients for reciprocal roots? Can you derive the inverse of a fractional expression? Can you use the coefficients of a transformed equation to find a new symmetric sum?

---

## Lesson 07: Squares and cubes of roots

**Learning goals.** Eliminate the old variable algebraically, preserve multiplicities, and use transformed equations to calculate higher power sums.

### Learn

#### 1. Why is $y=x^2$ different?

Unlike a linear transformation, squaring is not one-to-one: two different old roots can have the same square. We must keep both contributions to the new polynomial, including repeated roots. Do not choose only one square-root branch.

#### Key idea: separate even and odd powers

Write the old equation in the form $E(x^2)+xO(x^2)=0$, where $E$ and $O$ are polynomials. Then

$$
E(x^2)=-xO(x^2)\quad\Rightarrow\quad E(y)^2=yO(y)^2,\qquad y=x^2.
$$

Every term now involves $y$ only. This produces the polynomial with the squared roots (up to a non-zero scalar). The degree is unchanged: repeated transformed roots are retained.

#### Worked Example 1: Square the roots of a cubic

The equation $2x^3-3x^2+x+4=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $\alpha^2,\beta^2,\gamma^2$.

**Step 1. Collect the even and odd powers separately.**

$$
2x^3+x=3x^2-4\quad\Rightarrow\quad x(2x^2+1)=3x^2-4.
$$

**Step 2. Square both sides.**

$$
x^2(2x^2+1)^2=(3x^2-4)^2.
$$

**Step 3. Replace $x^2$ by $y$, then expand.**

$$
\begin{aligned}y(2y+1)^2&=(3y-4)^2\\4y^3+4y^2+y&=9y^2-24y+16\\\boxed{4y^3-5y^2+25y-16=0}.\end{aligned}
$$

#### Why this works, even with repeated roots

If $P(x)=a\prod_i(x-r_i)$ has degree $m$, then $P(x)P(-x)=(-1)^m a^2\prod_i(x^2-r_i^2)$. Separating even and odd terms gives exactly $E(y)^2-yO(y)^2$, with the appropriate constant multiplier. Therefore repeated squared roots are retained.

#### Common mistake

Do not divide by $O(y)$ or another expression that might be zero. Doing so can remove legitimate roots or reduce their multiplicities.

### Apply: Quartics, cubes and higher sums

#### Worked Example 2: Square the roots of a quartic

The equation $x^4-2x^3+3x^2+x-5=0$ has roots $\alpha,\beta,\gamma,\delta$. Find the quartic equation whose roots are $\alpha^2,\beta^2,\gamma^2,\delta^2$. Group even and odd terms, then square:

$$
x^4+3x^2-5=x(2x^2-1)\quad\Rightarrow\quad (x^4+3x^2-5)^2=x^2(2x^2-1)^2.
$$

Let $y=x^2$. Thus $(y^2+3y-5)^2=y(2y-1)^2$. Expanding gives

$$
\boxed{y^4+2y^3+3y^2-31y+25=0}.
$$

#### Worked Example 3: Cube the roots, then find a higher power sum

The equation $x^3-4x+2=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $\alpha^3,\beta^3,\gamma^3$. Hence find $S_6$ for the original equation.

**Step 1. Isolate a term so that cubing gives only powers of $x^3$.**

$$
x^3+2=4x\quad\Rightarrow\quad(x^3+2)^3=64x^3.
$$

Let $y=x^3$. Then $(y+2)^3=64y$, giving

$$
\boxed{y^3+6y^2-52y+8=0}.
$$

**Step 2. Find the sum of squares of the new roots.**

Because $(\alpha^3)^2=\alpha^6$, the required sum is

$$
S_6=(-6)^2-2(-52)=\boxed{140}.
$$

#### When cubing is not straightforward

The rearrangement method works when the exponents on each side belong to one residue class modulo 3 (e.g. $0,3$ on one side and $1$ on the other). For a general cubic, another method is to use Vieta's formulae: the new sum, pairwise sum and product are $S_3$, $(\sum\alpha\beta )^3-3(\sum\alpha\beta )(\sum\alpha )\alpha\beta\gamma+3(\alpha\beta\gamma)^2$ and $(\alpha\beta\gamma)^3$. The middle identity is the cube-sum formula applied to $\alpha\beta,\beta\gamma,\gamma\alpha$.

#### Stop and Think

Why is choosing only $x=\sqrt{y}$ unsafe when forming the polynomial of squared roots?

- **A** It always increases the degree.
- **B** It can miss a branch.

- **C** All old roots are positive.
- **D** Squaring is one-to-one.

#### Your Turn

**A.** For $x^3+2x^2+x-6=0$, find the cubic equation with roots $\alpha^2,\beta^2,\gamma^2$.

**B.** For $x^3+3x^2-4=0$, find the cubic equation with roots $\alpha^3,\beta^3,\gamma^3$.

*Check the solutions in the teacher section after attempting both.*

### Squares and cubes: practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

#### Core skills

1.  The equation $x^2-3x+7=0$ has roots $\alpha$ and $\beta$. Find the quadratic equation whose roots are $\alpha^2,\beta^2$.

2.  The equation $x^3-2x^2+3x+5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $\alpha^2,\beta^2,\gamma^2$.

3.  The equation $x^4+x^3-2x^2+3x+4=0$ has roots $\alpha,\beta,\gamma,\delta$. Find the quartic equation whose roots are $\alpha^2,\beta^2,\gamma^2,\delta^2$.

4.  The equation $x^3+2x-5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $\alpha^3,\beta^3,\gamma^3$.

#### Exam-style practice

5.  The equation $x^4-2x^3+5=0$ has roots $\alpha,\beta,\gamma,\delta$. Find the quartic equation with roots $\alpha^3,\beta^3,\gamma^3,\delta^3$.

6.  The equation $x^3-3x^2+x-2=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\alpha^2,\beta^2,\gamma^2$. Hence find $S_4$ for the original equation.

7.  The equation $x^3-2x^2-5x+10=0$ has roots $\alpha,\beta,\gamma$. Without finding the original roots, form a cubic equation with roots $\alpha^2,\beta^2,\gamma^2$. Show that the transformed equation has a repeated root and explain why the degree is still 3.

8.  **Extension.** The equation $x^3-2x^2+x+3=0$ has roots $\alpha,\beta,\gamma$. Use symmetric identities to find the cubic equation whose roots are $\alpha^3,\beta^3,\gamma^3$.

#### Exam tip

In a "hence" question, use the new equation. A sum such as $\alpha^6+\beta^6+\gamma^6$ is just $S_2$ for the equation of cubed roots. A second lengthy recurrence for the original equation is usually unnecessary.

---

## Lesson 08: Mixed examination problems

**Learning goals.** Select an efficient method, combine transformations, interpret relationships between roots, and use a transformed equation to deduce further results.

### Learn

#### 1. Choose a method before starting the algebra

| **If the question asks for...**  | **Start with...**                                  |
|:----------------------------------|:----------------------------------------------------|
| A symmetric expression            | Vieta's formulae, expansion or common denominators. |
| Higher or negative powers         | A recurrence with the appropriate starting values.  |
| A new equation, roots $f(\alpha)$ | Write $y=f(x)$, then eliminate $x$.                 |
| Roots involving two old roots     | Express each new root using the remaining old root. |

#### 2. Pairwise sums and products of cubic roots

If the three roots have sum $\sum\alpha$ and product $\alpha\beta\gamma\ne0$, then

$$
\alpha+\beta=S_1-\gamma,\qquad \alpha\beta=\frac{\alpha\beta\gamma}{\gamma}.
$$

The same applies to the other pairs. We can transform one old root at a time even though the question appears to involve two roots.

#### Worked Example 1: Use the remaining root

The equation $x^3-4x^2+2x+5=0$ has roots $\alpha,\beta,\gamma$. Find cubic equations whose roots are (a) $\alpha+\beta,\beta+\gamma,\gamma+\alpha$ and (b) $\alpha\beta,\beta\gamma,\gamma\alpha$.

**(a) Pairwise sums.**

Since $\sum\alpha =4$, the required transformation is $y=4-x$, so $x=4-y$.

$$
(4-y)^3-4(4-y)^2+2(4-y)+5=0.
$$

After expansion and multiplication by $-1$:

$$
\boxed{y^3-8y^2+18y-13=0}.
$$

**(b) Pairwise products.**

Since $\alpha\beta\gamma=-5$, take $y=-\frac{5}{x}$, so $x=-\frac{5}{y}$. Substitute and multiply by $y^3$:

$$
-125-100y-10y^2+5y^3=0.
$$

Divide by 5 to obtain $\boxed{y^3-2y^2-20y-25=0}$.

#### Alternative check

For the pairwise products, the sum is $\sum\alpha\beta$, the sum of pairwise products is $(\sum\alpha )\alpha\beta\gamma$, and the product is $(\alpha\beta\gamma)^2$. This method remains valid even when an old root is zero.

### Apply: Combine transformations and deductions

#### Worked Example 2: Use a new equation to evaluate a sum

The equation $x^3-x^2+3x+2=0$ has roots $\alpha,\beta,\gamma$. **(a)** Find the cubic equation whose roots are

$$
\frac{1}{\alpha+2},\qquad\frac{1}{\beta+2},\qquad\frac{1}{\gamma+2}.
$$

**(b)** Hence find $\dfrac{1}{(\alpha+2)^2}+\dfrac{1}{(\beta+2)^2}+\dfrac{1}{(\gamma+2)^2}$.

**Part (a). Choose the substitution.**

$$
y=\frac{1}{x+2}\quad\Rightarrow\quad x=\frac{1-2y}{y}.
$$

The original polynomial at $x=-2$ is $-16$, so all denominators are non-zero. Substitute and multiply by $y^3$:

$$
(1-2y)^3-y(1-2y)^2+3y^2(1-2y)+2y^3=0.
$$

Expanding gives $1-7y+19y^2-16y^3=0$, so

$$
\boxed{16y^3-19y^2+7y-1=0}.
$$

**Part (b). Interpret the requested expression.**

It is $S_2$ for the equation in $y$. Using its coefficients,

$$
S_2=\left(\frac{19}{16}\right)^2-2\left(\frac{7}{16}\right)=\boxed{\frac{137}{256}}.
$$

#### 3. When a transformation has more than one stage

For roots such as $(\alpha-1)^2$, first translate all the roots by $-1$, using $u=x-1$. Next square the roots of the resulting equation, using $y=u^2$. This avoids working with an unwieldy composite substitution.

#### Stop and Think

The roots of a cubic are $\alpha,\beta,\gamma$ with product $\alpha\beta\gamma\ne0$. Which rule transforms its roots into $\alpha\beta,\beta\gamma,\gamma\alpha$?

- **A** $y=(\alpha\beta\gamma)x$
- **B** $y=\frac{\alpha\beta\gamma}{x}$
- **C** $y=\frac{x}{\alpha\beta\gamma}$
- **D** $y=\alpha\beta\gamma-x$

#### Your Turn

**A.** For $2x^3+3x^2-5x+4=0$, find the cubic equation with roots $\alpha\beta,\beta\gamma,\gamma\alpha$.

**B.** For $x^3-2x^2-x+4=0$, find the cubic equation with roots $(\alpha-1)^2,(\beta-1)^2,(\gamma-1)^2$.

*Check the solutions in the teacher section after attempting both.*

### Mixed examination practice

*Use exact values. Do not find the original roots unless the question explicitly asks you to. Count roots with their multiplicities.*

The questions below are original exam-style problems. Marks are indicative, not an official mark scheme.

1.  The equation $3x^3-2x^2+px-9=0$ has roots $\alpha,\beta,\gamma$ and $S_2=\frac{22}{9}$. Find $p$, $S_{-1}$ and $S_3$. **[5]**

2.  The equation $x^4-3x^3+5x^2+2x-4=0$ has roots $\alpha,\beta,\gamma,\delta$.

    **(a)** Find $S_2$ and explain why not all four roots are real. **[2]**

    **(b)** Find the quartic equation with roots $\dfrac{1}{\alpha},\dfrac{1}{\beta},\dfrac{1}{\gamma},\dfrac{1}{\delta}$, and hence find $S_{-2}$. **[4]**

3.  The equation $x^3+2x^2-3x-4=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation with roots $\alpha+\beta,\beta+\gamma,\gamma+\alpha$ and state their product. **[4]**

4.  The equation $2x^3-3x^2-x+5=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are

    $$
    \frac{1}{(\alpha+1)^2},\qquad \frac{1}{(\beta+1)^2},\qquad \frac{1}{(\gamma+1)^2}.\quad \text{[6]}
    $$

5.  The equation $x^3-x^2+4x-6=0$ has roots $\alpha,\beta,\gamma$. Find the cubic equation whose roots are $1+\alpha\beta,1+\beta\gamma,1+\gamma\alpha$. Hence find the sum of their squares. **[6]**

6.  The equation $x^4-x^3+3x^2-5=0$ has roots $\alpha,\beta,\gamma,\delta$.

    **(a)** Find the quartic equation whose roots are $\alpha^2,\beta^2,\gamma^2,\delta^2$. **[4]**

    **(b)** Hence, or otherwise, find $S_8$ for the original equation. **[4]**

7.  The equation $x^4-8x^3+19x^2-12x+2=0$ has roots $\alpha,\beta,\gamma,\delta$. Find the quartic equation with roots $\alpha-2,\beta-2,\gamma-2,\delta-2$. Hence solve the original equation exactly. **[5]**

#### Final check

For each transformed polynomial, check its degree, any denominator restrictions and, where convenient, the sum or product of its roots. Only calculate individual roots if the question explicitly requires them.

---

## Revision sheet: Formula and method sheet

### 1. Root--coefficient relations

| Equation                | $\sum\alpha$    | $\sum\alpha\beta$ | $\sum\alpha\beta\gamma$ | $\sum\alpha\beta\gamma\delta$ |
|:------------------------|:----------------|:------------------|:------------------------|:------------------------------|
| $ax^2+bx+c=0$           | $-\dfrac{b}{a}$ | $\dfrac{c}{a}$    | --                      | --                            |
| $ax^3+bx^2+cx+d=0$      | $-\dfrac{b}{a}$ | $\dfrac{c}{a}$    | $-\dfrac{d}{a}$         | --                            |
| $ax^4+bx^3+cx^2+dx+e=0$ | $-\dfrac{b}{a}$ | $\dfrac{c}{a}$    | $-\dfrac{d}{a}$         | $\dfrac{e}{a}$                |

### 2. Symmetric sums

$$
S_n=\sum\alpha^n,\quad S_1=\sum\alpha ,\quad S_2=S_1^2-2\sum\alpha\beta .
$$

$$
S_3=S_1^3-3S_1(\sum\alpha\beta )+3\sum\alpha\beta\gamma .
$$

Omit the triple-product term for quadratics. If the degree is $m$, then $S_0=m$. For non-zero roots, $S_{-1}=-\dfrac{\text{linear coefficient}}{\text{constant term}}$ and $S_{-2}=S_{-1}^2-2\dfrac{\text{coefficient of }x^2}{\text{constant term}}$. For a cubic:

$$
\begin{aligned}
(\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2&=(\sum\alpha\beta )^2-2S_1\alpha\beta\gamma,\\
\alpha\beta(\alpha+\beta)+\beta\gamma(\beta+\gamma)+\gamma\alpha(\gamma+\alpha)&=S_1(\sum\alpha\beta )-3\alpha\beta\gamma.
\end{aligned}
$$

### 3. Recurrence relations

$$
\begin{aligned}
ax^2+bx+c=0&\Rightarrow aS_{n+2}+bS_{n+1}+cS_n=0,\\
ax^3+bx^2+cx+d=0&\Rightarrow aS_{n+3}+bS_{n+2}+cS_{n+1}+dS_n=0,\\
ax^4+bx^3+cx^2+dx+e=0&\Rightarrow aS_{n+4}+bS_{n+3}+cS_{n+2}+dS_{n+1}+eS_n=0.
\end{aligned}
$$

Negative $n$ requires all roots to be non-zero. Use the elementary sums for initial values.

### 4. Transformations of roots

| New root                  | Method                                                                                                                            |
|:--------------------------|:----------------------------------------------------------------------------------------------------------------------------------|
| $mx+k$                    | Substitute $x=\frac{y-k}{m}$, $m\ne0$.                                                                                            |
| $\frac{1}{x}$             | Substitute $x=\frac{1}{y}$; reverse coefficients.                                                                                 |
| $\frac{1}{x-h}$           | Substitute $x=h+\frac{1}{y}$; check $P(h)\ne0$.                                                                                   |
| $\frac{Ax+B}{Cx+D}$       | Substitute $x=\frac{B-Dy}{Cy-A}$; check domain.                                                                                   |
| $x^2$                     | Separate even and odd powers, square, set $y=x^2$.                                                                                |
| $x^3$                     | Rearrange to suitable powers, cube, set $y=x^3$, or use symmetric identities for cubics.                                          |
| Pairwise sums (cubic)     | $y=S_1-x$.                                                                                                                        |
| Pairwise products (cubic) | $y=\frac{\alpha\beta\gamma}{x}$ if $\alpha\beta\gamma\ne0$, or use $\sum\alpha\beta ,S_1\alpha\beta\gamma,(\alpha\beta\gamma)^2$. |

### Three rules that prevent common errors

Do not find the original roots unless asked. Do not divide by a possibly zero expression. Do not discard repeated roots when forming a transformed polynomial.

---

## Teacher solutions
### Lesson 01: Quadratic equations

#### Stop and Think / Your Turn

**Stop and Think**. B. $\alpha\beta=\frac{c}{a}=\frac{9}{2}$.

**Your Turn A**. $\alpha+\beta=-\frac{3}{4}$, $\alpha\beta=-\frac{8}{4}=-2$.

**Your Turn B**. $\alpha+\beta=-p$, $\alpha\beta=20$. The squared difference is $p^2-80=1$, hence $p=\pm9$. Both roots are positive, so $-p>0$ and $\boxed{p=-9}$.

#### Independent practice

**1**. $\alpha+\beta=-\frac{-4}{5}=\boxed{\frac{4}{5}}$, $\alpha\beta=\boxed{-\frac{3}{5}}$.

**2**. $(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta=(-7)^2-44=\boxed{5}$.

**3**. Use $x^2-(\alpha+\beta)x+\alpha\beta=0$: $\boxed{x^2+4x+7=0}$.

**4**. $-\frac{p}{3}=\frac{5}{3}$ and $\frac{q}{3}=-4$. Hence $\boxed{p=-5,\ q=-12}$.

**5**. Represent the roots as $u,2u$. Then $(\alpha+\beta)^2=9u^2$ and $\alpha\beta=2u^2$, so $k^2=\frac{9}{2}\cdot18=81$. Positive roots imply $k>0$, giving $\boxed{k=9}$.

**6**. A repeated real root requires zero discriminant: $(m+1)^2-4(2)(8)=0$. Thus $m+1=\pm8$ and $\boxed{m=7\text{ or }-9}$.

**7**. The sum is $t+2$, the product $4t$. Then $(t+2)^2-16t=4$, giving $t^2-12t=0$. Since $t>0$, $\boxed{t=12}$. The discriminant is indeed $4>0$, so the real-root condition is satisfied.

#### Teacher note

Use this lesson to establish the habit of writing the sum and product first. If learners try the quadratic formula in questions 1--5, ask them to identify the expression that can be obtained more directly from the coefficients.

### Lesson 02: Cubic and quartic equations

#### Stop and Think / Your Turn

**Stop and Think**. C. The sum of products of three roots is $-\dfrac{d}{a}$.

**Your Turn A**. $\boxed{\sum\alpha =-\frac{2}{3},\ \sum\alpha\beta =0,\ \sum\alpha\beta\gamma =\frac{5}{3}}$.

**Your Turn B**. $x^4-S_1x^3+(\sum\alpha\beta )x^2-(\sum\alpha\beta\gamma )x+\alpha\beta\gamma\delta=0$, hence $\boxed{x^4-3x^3-2x^2-7x-4=0}$.

#### Independent practice

**1**. The coefficients give $\boxed{\sum\alpha =-4,\ \sum\alpha\beta =-2,\ \sum\alpha\beta\gamma =9}$.

**2**. $\boxed{\sum\alpha =\frac{3}{4},\ \sum\alpha\beta =0,\ \sum\alpha\beta\gamma =-\frac{1}{2},\ \sum\alpha\beta\gamma\delta =-\frac{5}{4}}$.

**3**. Substitute into $x^3-S_1x^2+(\sum\alpha\beta )x-\alpha\beta\gamma=0$: $\boxed{x^3-2x^2-7x+3=0}$.

**4**. $-\frac{p}{2}=3$, $\frac{q}{2}=-4$, $\sum\alpha\beta\gamma =-\frac{6}{2}$, so $\boxed{p=-6,\ q=-8,\ \sum\alpha\beta\gamma =-3}$.

**5**. The sum is $8$. Since $\gamma=\alpha+\beta$, we have $2\gamma=8$, so $\gamma=4$. Substitute this known root: $64-128+4p-20=0$, yielding $\boxed{p=21}$.

**6**. $-p=-3$, $q=5$, $\sum\alpha\beta\gamma =-(-6)=6$, $\sum\alpha\beta\gamma\delta =8$. Thus $\boxed{p=3,\ q=5,\ \sum\alpha\beta\gamma =6,\ \sum\alpha\beta\gamma\delta =8}$.

**7**. If the opposite real roots are $r,-r$, let $u=r^2>0$. Then

$$
(x^2-u)(x^2+vx+w)=x^4+vx^3+(w-u)x^2-uvx-uw.
$$

Compare coefficients: $v=3$, $w-u=-1$, $uw=6$, $p=-3u$. Hence $u(u-1)=6$, so $(u-3)(u+2)=0$. Because $u>0$, $u=3$, $w=2$ and $\boxed{p=-9}$.

#### Teacher note

The point of question 5 is to use a given relationship to infer one root, not to factorise a general cubic. Question 7 is deliberately harder and may be assigned as extension practice.

### Lesson 03: Symmetric functions of roots

#### Stop and Think / Your Turn

**Stop and Think**. B. Expanding $S_1^2$ gives $S_2+2(\sum\alpha\beta )$.

**Your Turn A**. $\sum\alpha =-2,\sum\alpha\beta =-3,\sum\alpha\beta\gamma =-7$. Then $S_2=4+6=10$, $S_3=-8-18-21=-47$, $S_{-1}=\frac{-3}{-7}=\frac{3}{7}$.

**Your Turn B**. $\sum\alpha =4,\sum\alpha\beta =2,\sum\alpha\beta\gamma =5$. The two expressions are $(\sum\alpha\beta )^2-2S_1\alpha\beta\gamma=4-40=\boxed{-36}$ and $S_1(\sum\alpha\beta )-3\alpha\beta\gamma=8-15=\boxed{-7}$.

#### Independent practice

**1**. $\sum\alpha =\frac{2}{3},\sum\alpha\beta =\frac{4}{3}$. Then $S_2=\frac{4}{9}-\frac{8}{3}=\boxed{-\frac{20}{9}}$ and $S_{-1}=\frac{S_1}{\alpha\beta}=\boxed{\frac{1}{2}}$. Since squares of real numbers are non-negative, both roots cannot be real.

**2**. $\sum\alpha =-3,\sum\alpha\beta =2,\sum\alpha\beta\gamma =4$. Hence $S_2=9-4=\boxed{5}$, $S_{-1}=\boxed{\frac{1}{2}}$ and $S_{-2}=(\frac{1}{2})^2-2(-\frac{3}{4})=\boxed{\frac{7}{4}}$.

**3**. $\sum\alpha =\frac{1}{2},\sum\alpha\beta =\frac{3}{2},\sum\alpha\beta\gamma =-3$. Then $S_3=\frac{1}{8}-3(\frac{1}{2})(\frac{3}{2})+3(-3)=\boxed{-\frac{89}{8}}$.

**4**. $\sum\alpha =3,\sum\alpha\beta =-2,\sum\alpha\beta\gamma =-7$. (a) $(-2)^2-2(3)(-7)=\boxed{46}$. (b) $3(-2)-3(-7)=\boxed{15}$.

**5**. $\sum\alpha =-2,\sum\alpha\beta =5,\sum\alpha\beta\gamma =3,\sum\alpha\beta\gamma\delta =4$. Therefore $S_2=4-10=\boxed{-6}$ and $S_{-1}=\frac{\sum\alpha\beta\gamma }{\alpha\beta\gamma\delta}=\boxed{\frac{3}{4}}$. Also $S_{-2}=(\frac{3}{4})^2-2(\frac{5}{4})=\boxed{-\frac{31}{16}}$. Negative $S_2$ implies at least one non-real root.

**6**. $\sum\alpha =-p=-2$, so $p=2$. Then $10=4-2q$, so $q=-3$. As $\sum\alpha\beta\gamma =6$, $S_{-1}=\frac{q}{6}=-\frac{1}{2}$. Answer: $\boxed{p=2,\ q=-3,\ S_{-1}=-\frac{1}{2}}$.

**7**. $\sum\alpha =2,\sum\alpha\beta =3,\sum\alpha\beta\gamma =5$. (a) The six ratios sum to $S_1\frac{\sum\alpha\beta }{\alpha\beta\gamma}-3=\frac{6}{5}-3=\boxed{-\frac{9}{5}}$. (b) Expand $S_1(\sum\alpha\beta )$ and subtract $3\sum\alpha\beta\gamma$: $2(3)-15=\boxed{-9}$.

#### Teacher note

Question 5 deliberately has a negative sum of squares. It is sufficient to conclude that not all roots are real; a non-negative sum of squares would not prove that all roots are real.

### Lesson 04: Power sums and recurrence relations

#### Stop and Think / Your Turn

**Stop and Think**. C. Each of the three roots contributes 1.

**Your Turn A**. $S_1=-2,S_2=6$. From $S_3+2S_2-S_1+9=0$ obtain $S_3=-23$. From $S_4+2S_3-S_2+3S_1=0$ obtain $S_4=58$.

**Your Turn B**. $S_1=-1,S_2=5,S_{-1}=\frac{3}{5}$. Divide by $x^2$ and sum: $S_2+S_1-8+3S_{-1}-5S_{-2}=0$. Thus $S_{-2}=-\frac{11}{25}$.

#### Independent practice

**1**. $S_1=3,S_0=2$; use $S_{n+2}=3S_{n+1}-5S_n$. Thus $S_2=9-10=-1$, $S_3=-3-15=-18$, $S_4=-54+5=-49$.

**2**. $S_1=0,S_2=4$; use $S_{n+3}=2S_{n+1}-4S_n$. Thus $\boxed{S_2=4,\ S_3=-12,\ S_4=8,\ S_5=-40}$.

**3**. Multiply by $x^n$ and sum to obtain $2S_{n+3}+3S_{n+2}-S_{n+1}-4S_n=0$. With $n=-2$, $S_1=-\frac{3}{2}$, $S_{-1}=-\frac{1}{4}$ and $S_0=3$, we get $-3+9+\frac{1}{4}-4S_{-2}=0$. Hence $\boxed{S_{-2}=\frac{25}{16}}$.

**4**. $S_1=-2,S_2=6,S_{-1}=-\frac{3}{5}$. Divide by $x$ and sum: $S_3+2S_2-S_1+12+5S_{-1}=0$, giving $S_3=-23$. Then $S_4+2S_3-S_2+3S_1+20=0$, giving $\boxed{S_4=38}$.

**5**. $\boxed{S_1=\frac{1}{2},\ S_2=-\frac{11}{4},\ S_{-1}=\frac{2}{3}}$. Dividing by $x^2$ and summing gives $2S_2-S_1+12-4S_{-1}+6S_{-2}=0$. Substitute to obtain $\frac{10}{3}+6S_{-2}=0$ and $\boxed{S_{-2}=-\frac{5}{9}}$.

**6**. $-p=1$ and $1-2q=5$, so $p=-1,q=-2$. Then $S_3-S_2-2S_1+6=0$ gives $S_3=1$. Next $S_4-S_3-2S_2+2S_1=0$, hence $\boxed{S_4=9}$.

**7**. (a) Multiply by $x^n$ and sum to obtain the required recurrence. (b) $S_1=1,S_2=-3$, then $S_3=4$, $S_4=4+6+3=13$, $S_5=13-8-9=-4$. (c) As $\beta+\gamma=S_1-\alpha$, the expression is $S_1S_4-S_5=13-(-4)=\boxed{17}$.

#### Teacher note

For zero roots, the recurrence still works for non-negative $n$, defining $S_0$ by the number of root occurrences. Negative $n$ is not allowed. For quartics with zero constant term, find $S_3$ with the identity from Lesson 3 rather than dividing by $x$.

### Lesson 05: Linear transformations of roots

#### Stop and Think / Your Turn

**Stop and Think**. C. Rearrange $y=2x+5$ to $x=\frac{y-5}{2}$.

**Your Turn A**. Use $x=y-4$. Then $(y-4)^2-3(y-4)+8=0$, so $\boxed{y^2-11y+36=0}$.

**Your Turn B**. Use $x=-\frac{y}{2}$. Multiply the substituted equation by $-8$.

$\boxed{y^3-4y^2-20y-48=0}$.

#### Independent practice

**1**. $x=\frac{y}{2}$. Multiply by 4: $y^2+8y-28=0$.

**2**. $x=y+2$. Expand $3(y+2)^2-(y+2)+5=0$ to give $\boxed{3y^2+11y+15=0}$.

**3**. $x=1-y$. Substitute $(1-y)^3+3(1-y)^2-4(1-y)+2=0$. Expand and multiply by $-1$: $\boxed{y^3-6y^2+5y-2=0}$.

**4**. $x=\frac{y-1}{2}$. Multiply by 8:

$$
2(y-1)^3-2(y-1)^2+12(y-1)-40=0.
$$

Expand and divide by 2 to obtain $\boxed{y^3-4y^2+11y-28=0}$.

**5**. $x=y+1$. Expand $(y+1)^4-4(y+1)^3+2(y+1)^2+3(y+1)-6=0$, so $\boxed{y^4-4y^2-y-4=0}$. Note that the cubic term disappears.

**6**. The new root sum is $-6+3k=0$, hence $k=2$. Use $x=y-2$ and expand $(y-2)^3+6(y-2)^2-(y-2)+4=0$. The answer is $\boxed{y^3-13y+22=0}$.

**7**. $y=\frac{3-x}{2}$, so $x=3-2y$. Substitution gives $(3-2y)^2-4(3-2y)+7=4y^2-4y+4=0$. Divide by 4: $\boxed{y^2-y+1=0}$. The new sum is 1 and product is 1; the requested sum of squares is $1^2-2(1)=\boxed{-1}$.

#### Teacher note

Accept any non-zero scalar multiple of the final polynomial unless the task explicitly requests monic or primitive integer coefficients. In interactive tasks, equivalent forms should be accepted.

### Lesson 06: Reciprocal and fractional transformations

#### Stop and Think / Your Turn

**Stop and Think**. B. Reverse all four coefficients, including the zero.

**Your Turn A**. Use $x=1+\frac{1}{y}$. The original polynomial at 1 is $-3$. Multiplication by $y^2$ gives $-3y^2+4y+1=0$, or $\boxed{3y^2-4y-1=0}$.

**Your Turn B**. Use $x=\frac{y+2}{y-1}$. The original polynomial at 1 is 4. Multiply by $(y-1)^3$: $(y+2)^3+2(y+2)^2(y-1)-3(y+2)(y-1)^2+4(y-1)^3=0$. Expand to get $\boxed{4y^3+33y-10=0}$.

#### Independent practice

**1**. Set $x=\frac{1}{y}$, multiply by $y^2$ and change sign: $\boxed{2y^2+5y-3=0}$.

**2**. Set $x=\frac{1}{y}$, multiply by $y^4$ and change sign: $\boxed{3y^4-4y^3+y^2-2y-1=0}$.

**3**. Set $x=\frac{1-2y}{y}$. After multiplication by $y^3$, $(1-2y)^3+y(1-2y)^2-4y^2(1-2y)+6y^3=0$. Thus $\boxed{10y^3+4y^2-5y+1=0}$.

**4**. From $y=1-\frac{1}{x}$, use $x=\frac{1}{1-y}$. Then $2+(1-y)+4(1-y)^2=0$, giving $\boxed{4y^2-9y+7=0}$.

**5**. Rearrange $y=\frac{2x+3}{x+1}$ to $x=\frac{3-y}{y-2}$. Multiply by $(y-2)^3$ and expand:

$$
(3-y)^3-(3-y)^2(y-2)+2(3-y)(y-2)^2-5(y-2)^3=0.
$$

Changing the sign gives $\boxed{9y^3-61y^2+140y-109=0}$.

**6**. $x=\frac{2y+1}{y}$. Multiply by $y^3$ to get

$(2y+1)^3+3y(2y+1)^2+2y^2(2y+1)-5y^3=0$, or $\boxed{19y^3+26y^2+9y+1=0}$.

Thus the sum is $(-\frac{26}{19})^2-2(\frac{9}{19})=\boxed{\frac{334}{361}}$.

**7**. $x=\frac{2y}{1-y}$. Multiply by $(1-y)^3$ to get $8y^3-8y^2(1-y)+8y(1-y)^2-7(1-y)^3=0$. Hence $\boxed{31y^3-45y^2+29y-7=0}$. Product of new roots $=\boxed{\frac{7}{31}}$.

Domain check: the original constant terms in 1, 2, 4 are non-zero; for 3, 5, 6, 7 the original polynomial values at the excluded points $-2,-1,2,-2$ are $10,-9,19,-31$ respectively. No forbidden values are introduced by the cleared equations.

### Lesson 07: Squares and cubes of roots

#### Stop and Think / Your Turn

**Stop and Think**. B. Choosing one square-root branch can omit old roots.

**Your Turn A**. Write $x(x^2+1)=6-2x^2$. Square and set $y=x^2$. Then $y(y+1)^2=(6-2y)^2$.

Hence $\boxed{y^3-2y^2+25y-36=0}$.

**Your Turn B**. Write $x^3-4=-3x^2$. Cube and put $y=x^3$: $(y-4)^3=-27y^2$.

Hence $\boxed{y^3+15y^2+48y-64=0}$.

#### Independent practice

**1**. The original sum is 3 and product is 7. For the new roots the sum is $3^2-2(7)=-5$ and product $7^2=49$. Thus $\boxed{y^2+5y+49=0}$.

**2**. $x(x^2+3)=2x^2-5$. Square and set $y=x^2$: $y(y+3)^2=(2y-5)^2$, hence $\boxed{y^3+2y^2+29y-25=0}$.

**3**. $x^4-2x^2+4=-x(x^2+3)$. Square and substitute: $(y^2-2y+4)^2=y(y+3)^2$. Expand to obtain $\boxed{y^4-5y^3+6y^2-25y+16=0}$.

**4**. $x^3-5=-2x$. Cube and set $y=x^3$: $(y-5)^3=-8y$, giving $\boxed{y^3-15y^2+83y-125=0}$.

**5**. $x^4=2x^3-5$. Cube to get $x^{12}=(2x^3-5)^3$. With $y=x^3$, $y^4=(2y-5)^3$.

Hence $\boxed{y^4-8y^3+60y^2-150y+125=0}$.

**6**. $x(x^2+1)=3x^2+2$. Thus $y(y+1)^2=(3y+2)^2$ where $y=x^2$. Expand to get $\boxed{y^3-7y^2-11y-4=0}$. The original $S_4$ is the sum of squares of the new roots: $7^2-2(-11)=\boxed{71}$.

**7**. $x(x^2-5)=2(x^2-5)$. Square and set $y=x^2$: $y(y-5)^2=4(y-5)^2$. Move all terms to one side (do not divide): $\boxed{(y-4)(y-5)^2=0}$, or $y^3-14y^2+65y-100=0$. The transformed root 5 occurs twice, so the degree is 3 when multiplicity is counted.

**8**. $\sum\alpha =2,\sum\alpha\beta =1,\sum\alpha\beta\gamma =-3$. The cubed roots have sum $8-6-9=-7$, sum of pairwise products $1-3(1)(2)(-3)+3(9)=46$ and product $(-3)^3=-27$. Hence $\boxed{y^3+7y^2+46y+27=0}$.

#### Teacher note

Questions 2, 3 and 6 deliberately require separating odd and even terms with more than one term in each group. Do not accept a method that simply chooses the positive square-root branch or loses the repeated root in question 7.

### Lesson 08: Mixed examination problems

#### Stop and Think / Your Turn

**Stop and Think**. B. $\alpha\beta=\frac{\alpha\beta\gamma}{\gamma}$, and similarly for the other pairs.

**Your Turn A**. $\sum\alpha =-\frac{3}{2},\sum\alpha\beta =-\frac{5}{2},\sum\alpha\beta\gamma =-2$. The new sum is $\sum\alpha\beta$, the new pairwise sum is $(\sum\alpha )\alpha\beta\gamma=3$, and the new product is $(\alpha\beta\gamma)^2=4$. Thus $\boxed{2y^3+5y^2+6y-8=0}$.

**Your Turn B**. Set $u=x-1$, so $x=u+1$. The equation becomes $u^3+u^2-2u+2=0$. Rearrange $u(u^2-2)=-u^2-2$. With $y=u^2$, square to obtain $y(y-2)^2=(y+2)^2$. Hence $\boxed{y^3-5y^2-4=0}$.

#### Independent practice

**1**. $\sum\alpha =\frac{2}{3}$, $\frac{22}{9}=\frac{4}{9}-2\frac{p}{3}$, so $\boxed{p=-3}$. Then $S_{-1}=-\frac{-3}{-9}=\boxed{-\frac{1}{3}}$. The recurrence gives $3S_3-2S_2-3S_1-27=0$, hence $S_3=\frac{\tfrac{44}{9}+2+27}{3}=\boxed{\frac{305}{27}}$.

**2**. (a) $S_1=3,\sum\alpha\beta =5$, so $S_2=9-10=\boxed{-1}$. Not all roots can be real. (b) Reverse coefficients.

$\boxed{4y^4-2y^3-5y^2+3y-1=0}$. Then $S_{-2}=(\frac{2}{4})^2-2(-\frac{5}{4})=\boxed{\frac{11}{4}}$.

**3**. $\sum\alpha =-2$, so $y=-2-x$. Substitute $x=-2-y$, expand and change sign to obtain $\boxed{y^3+4y^2+y-2=0}$. Product $=\boxed{2}$.

**4**. First put $u=\frac{1}{x+1}$; $P(-1)=1$. Multiply by $u^3$ after substituting $x=\frac{1}{u}-1$ to get $u^3+11u^2-9u+2=0$. Then $u(u^2-9)=-11u^2-2$. Square with $y=u^2$: $y(y-9)^2=(11y+2)^2$. Thus $\boxed{y^3-139y^2+37y-4=0}$.

**5**. $\sum\alpha =1,\sum\alpha\beta =4,\sum\alpha\beta\gamma =6$. Pair products have equation $u^3-4u^2+6u-36=0$. Now use $y=1+u$ (so $u=y-1$) and expand: $\boxed{y^3-7y^2+17y-47=0}$. Sum of squares $=7^2-2(17)=\boxed{15}$.

**6**. (a) $x^4+3x^2-5=x^3$. Square, then put $y=x^2$: $(y^2+3y-5)^2=y^3$.

Therefore $\boxed{y^4+5y^3-y^2-30y+25=0}$. (b) Write $T_n$ for sums of powers of the new roots. $T_1=-5,T_2=27,T_3=(-5)^3-3(-5)(-1)+3(30)=-50$. Then $T_4+5T_3-T_2-30T_1+100=0$, giving $T_4=27$. Hence $\boxed{S_8=27}$.

**7**. Put $x=y+2$. The new equation is $\boxed{y^4-5y^2+6=0}$. Factor as $(y^2-2)(y^2-3)=0$; $y=\pm\sqrt2,\pm\sqrt3$. Thus $\boxed{x=2\pm\sqrt2,\ 2\pm\sqrt3}$. Here finding the original roots is explicitly requested.

Curriculum reference: Cambridge International AS & A Level Further Mathematics 9231, 2026--2027 syllabus, topic 1.1, p.16. [Official syllabus](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf). Supplied Further Pure Mathematics 1 coursebook, chapter 1, printed pp.2--15, used for skill coverage. Original practice is not represented as official Cambridge past-paper material.
