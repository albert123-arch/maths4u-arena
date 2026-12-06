# Complex numbers

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 2 / Chapter 05 / Review edition

Complex numbers do more than solve equations involving $i$. They turn multiplication into rotation, convert powers into multiple angles, and allow trigonometric sums to be evaluated through ordinary algebra. Learn to choose the representation that exposes the structure of a problem.

| Lesson | Topic | Main examination action |
|---|---|---|
| 5.1 | De Moivre's theorem | Interpret, prove, calculate powers |
| 5.2 | Complex roots and rational powers | Find every value and plot roots |
| 5.3 | Multiple-angle identities | Expand and compare real and imaginary parts |
| 5.4 | Solving polynomial equations | Recognise trigonometric substitutions |
| 5.5 | Powers of sine and cosine | Expand, pair opposite powers, integrate |
| 5.6 | Roots of unity and their applications | Use polygons, factors and exact values |
| 5.7 | Finite complex summations | Obtain symbolic sums using $C+iS$ |
| 5.8 | Infinite complex summations | Check convergence and simplify |
| 5.9 | Binomial summations | Recognise powers and extract components |
| 5.10 | Mixed examination problems | Choose and combine methods |

### Before you begin

Recall from 9709 Pure Mathematics 3: $i^2=-1$, conjugates, the modulus and argument of $a+ib$, rectangular and modulus-argument forms, and multiplication and division of complex numbers. Recall the binomial theorem, geometric series and compound-angle formulae from 9709. All angles are in radians unless stated otherwise. Use exact answers unless an accuracy is specified. The principal argument is taken in $(-\pi,\pi]$; equivalent arguments differing by $2\pi$ describe the same point.

### Scope and how to study

Based on [Cambridge 9231 syllabus 2026–2027](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), section 2.5, p. 22, MF19 pp. 32–36, and the supplied Cambridge Further Pure Mathematics 2 Coursebook, Chapter 23, printed pp. 525–543. The teaching sequence is original. All exercises and worked examples are newly written, with suggested marks rather than official mark schemes. Rational powers are included in the core pathway. Weighted sums and differentiated finite identities are applications of earlier skills, not separate syllabus topics. No complex logarithm theory or complex calculus is needed. Work on paper before revealing a solution.

## Lesson 5.1: De Moivre's theorem

**Learning goals.** Explain the geometry of multiplication and division; prove the theorem; evaluate positive and negative integer powers.

### A short prerequisite bridge

Write $z=a+ib=R(\cos\theta+i\sin\theta)=Re^{i\theta}$, where $R=|z|=\sqrt{a^2+b^2}$ and $\theta$ is an argument. The exponential notation means $e^{i\theta}=\cos\theta+i\sin\theta$. Use the correct quadrant when recovering the argument. The argument of zero is undefined.

| Operation | Modulus | Argument (modulo $2\pi$) |
|---|---|---|
| $z_1z_2$ | $R_1R_2$ | $\theta_1+\theta_2$ |
| $\frac{z_1}{z_2}$, $z_2\ne0$ | $\frac{R_1}{R_2}$ | $\theta_1-\theta_2$ |
| $\overline z$ | $R$ | $-\theta$ |
| $\frac1z$, $z\ne0$ | $\frac1R$ | $-\theta$ |

The product rule follows by multiplying the brackets and using the addition identities. Multiplication by a fixed complex number therefore combines an enlargement centred at the origin with a rotation. Division reverses this effect.

![Multiplying by a unit complex number rotates a vector without changing its modulus.](diagrams/multiply.svg){width=65%}

::: {.keybox title="Key idea"}

For integer $n$,
$$[R(\cos\theta+i\sin\theta)]^n=R^n(\cos n\theta+i\sin n\theta).$$
For negative $n$, require $R>0$. For $n=0$ and $z\ne0$, the result is 1.

:::

### Worked Example 5.1.1: Prove the result for positive integers

Prove de Moivre's theorem for all positive integers $n$ by mathematical induction.

**Solution.**

Let $P_n$ be $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$.

**Base case.** For $n=1$, both sides are $\cos\theta+i\sin\theta$.

**Hypothesis.** Assume $P_k$ for an arbitrary positive integer $k$. Then

$$\begin{aligned}
(\cos\theta+i\sin\theta)^{k+1}
&=(\cos k\theta+i\sin k\theta)(\cos\theta+i\sin\theta)\\
&=\cos k\theta\cos\theta-\sin k\theta\sin\theta\\
&\quad+i(\sin k\theta\cos\theta+\cos k\theta\sin\theta)\\
&=\cos((k+1)\theta)+i\sin((k+1)\theta).
\end{aligned}$$

Thus $P_k\Rightarrow P_{k+1}$. By induction, $P_n$ holds for every positive integer $n$. For negative powers, take the reciprocal: $(e^{i\theta})^{-m}=e^{-im\theta}$ for positive integer $m$. Multiplying by the real modulus factor gives the full theorem.

### Worked Example 5.1.2: Choose modulus-argument form first

Find $(1-\sqrt3 i)^8$ in Cartesian form, giving an exact answer.

**Solution.**

The number lies in quadrant IV: $1-\sqrt3 i=2e^{-\tfrac{i\pi}{3}}$. Hence
$$ (1-\sqrt3 i)^8=256e^{-\tfrac{8i\pi}{3}}=256e^{-\tfrac{2i\pi}{3}}.$$
Thus $\boxed{-128-128\sqrt3 i}$. Reducing the argument before evaluating the trigonometric functions avoids unnecessary arithmetic.

![The argument of the eighth power is equivalent to $-\tfrac{2\pi}{3}$. The modulus changes from 2 to 256; the directions here are normalised.](diagrams/power8.svg){width=67%}

### Worked Example 5.1.3: Negative powers and a quotient

Let $u=2e^{\tfrac{i\pi}{6}}$ and $v=4e^{-\tfrac{i\pi}{3}}$. Express $\frac{u^{-3}}{v^2}$ in the form $a+ib$.

**Solution.**

Use the power and quotient rules separately.
$$\frac{u^{-3}}{v^2}=\frac{2^{-3}}{4^2}e^{i(-\tfrac{3\pi}{6}+\tfrac{2\pi}{3})}=\frac1{128}e^{\tfrac{i\pi}{6}}.$$
Therefore $\boxed{\frac{\sqrt3+i}{256}}$. The small modulus is consistent with taking a reciprocal power and dividing by a number of modulus 16.

### Worked Example 5.1.4: Reverse the argument calculation

The complex number $z=3e^{i\theta}$ has $0<\theta<\pi$. Given that $z^4$ is positive real, determine every possible $z$.

**Solution.**

The modulus $3^4$ is positive, so the condition is $4\theta=2k\pi$, not merely $4\theta=0$. Hence $\theta=\frac{k\pi}{2}$. Only $k=1$ lies in the stated open interval. Thus $\boxed{z=3i}$.

::: {.warnbox title="Common mistake"}

The principal argument of $z^n$ is not always $n\arg z$ as a literal real number. Reduce it modulo $2\pi$ if the question asks for the principal argument. Do not apply the integer-power rule to fractional powers without finding all branches.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

If $|z|=2$ and $\arg z=\frac{3\pi}{4}$, is $z^{-2}$ positive real, negative real or imaginary? Give its exact value.

:::

### Your Turn

**5.1-Y1.** Find $(-\sqrt3+i)^5$ in Cartesian form.

**5.1-Y2.** Explain geometrically why $z\overline z$ is real and non-negative. Hence find $z^{-1}$ when $z=2-3i$.

### Independent Practice

**5.1-P1.** Express $(-1-i)^7$ in Cartesian form. **[3]**

**5.1-P2.** Show that if $w=\cos\alpha+i\sin\alpha$, then $w^{-4}=\cos4\alpha-i\sin4\alpha$. **[3]**

**5.1-P3.** Find the smallest positive integer $m$ for which $(\sqrt3+i)^m$ is negative real. **[3]**

**5.1-P4.** Given $p=2e^{\tfrac{2i\pi}{5}}$ and $q=\frac12e^{-\tfrac{i\pi}{5}}$, find the modulus and principal argument of $p^3q^{-2}$. **[3]**

**5.1-P5.** A student claims $(2e^{\tfrac{i\pi}{4}})^{-2}=-4i$. Identify the error and give the correct answer. **[2]**

**5.1-P6.** Let $z=\cos\theta+i\sin\theta$. Prove by induction that $z^n+\overline z^{\,n}=2\cos n\theta$, using the proof of de Moivre for the relevant step. **[5]**

## Lesson 5.2: Complex roots and rational powers

**Learning goals.** Find all roots of a non-zero complex number, including positive and negative rational powers; interpret their spacing and arguments.

### Why one square root is not enough

If $z^q=W=Re^{i\alpha}$ with $R>0$ and positive integer $q$, write $z=\rho e^{i\phi}$. Equality of complex numbers gives $\rho^q=R$ and $q\phi=\alpha+2k\pi$. Hence
$$\boxed{z_k=R^{\frac1q}e^{i\frac{\alpha+2k\pi}{q}},\quad k=0,1,\ldots,q-1.}$$
These are $q$ distinct roots on a circle of radius $R^{\frac1q}$, with successive arguments differing by $\frac{2\pi}{q}$. The case $W=0$ gives just the root 0 (multiplicity $q$).

To find all values of $W^{\frac pq}$, take $p,q$ coprime, $q>0$, and solve $z^q=W^p$; equivalently raise each $q$th root of $W$ to the integer power $p$. For $p<0$ require $W\ne0$; for $W=0$ and $p>0$ the only value is 0. The expression denotes all possible values here unless the question specifies a principal value. A single principal value uses the specified principal argument of $W$ in the exponent. Reducing the fraction avoids duplicate values. This is an algebraic treatment; complex logarithm theory is not required.

![Each fifth root is separated from the next by $\tfrac{2\pi}{5}$. The argument of the first root is one fifth of the original argument.](diagrams/root_spacing.svg){width=60%}

### Worked Example 5.2.1: List all roots and reduce arguments

Solve $z^4=-81$, giving the solutions in exponential and Cartesian form.

**Solution.**

$-81=81e^{i(\pi+2k\pi)}$, hence $z=3e^{i(\frac\pi4+\frac{k\pi}2)}$ for $k=0,1,2,3$. The principal arguments are $\frac\pi4,\frac{3\pi}4,-\frac{3\pi}4,-\frac\pi4$.

The Cartesian forms are $\frac{3\sqrt2}{2}(1+i)$, $\frac{3\sqrt2}{2}(-1+i)$, $\frac{3\sqrt2}{2}(-1-i)$ and $\frac{3\sqrt2}{2}(1-i)$. Every root has modulus 3 and their fourth powers have argument $\pi$ modulo $2\pi$.

![The four roots of $-81$ form a square of circumradius 3.](diagrams/four_negative.svg){width=60%}

### Worked Example 5.2.2: A positive rational power

Find all values of $(8i)^{\frac23}$ in Cartesian form.

**Solution.**

Let $w=(8i)^{\frac23}$. Then $w^3=(8i)^2=-64$. Thus
$$w=4e^{i\frac{\pi+2k\pi}{3}},\qquad k=0,1,2.$$
The three arguments are $\frac\pi3,\pi,\frac{5\pi}3$. Hence $\boxed{2+2\sqrt3 i,\ -4,\ 2-2\sqrt3 i}$. In this calculation the principal fractional-power value (using $\arg(8i)=\frac\pi2$) is the first one.

### Worked Example 5.2.3: A negative rational power

Find all values of $(16e^{\tfrac{i\pi}{3}})^{-\frac34}$. State the common modulus and angular separation.

**Solution.**

Let $w$ denote a value. Then $w^4=16^{-3}e^{-i\pi}=-\frac1{4096}$. Therefore
$$\boxed{w=\frac18 e^{i(-\frac\pi4+\frac{k\pi}2)},\quad k=0,1,2,3.}$$
The modulus is $\frac18$ and successive roots are separated by $\frac\pi2$. Notice that the negative exponent affects both the modulus and angle.

![The four values have small modulus $\frac18$ but the same angular spacing as fourth roots of a negative real number.](diagrams/negative_rational.svg){width=58%}

### Worked Example 5.2.4: A translated root polygon

The three solutions of $(z-2+i)^3=8$ are represented by points $A,B,C$. Find the solutions and the area of triangle $ABC$.

**Solution.**

Put $w=z-2+i$. Then $w=2e^{\tfrac{2k\pi i}{3}}$ for $k=0,1,2$. Translating back gives

$$\boxed{4-i,\qquad 1+(\sqrt3-1)i,\qquad 1-(\sqrt3+1)i}.$$
 The triangle has centre $2-i$ and circumradius 2. Each side is $2\cdot2\sin(\tfrac{\pi}{3})=2\sqrt3$, so its area is $\boxed{3\sqrt3}$.

![The roots are translated from a triangle centred at the origin to one centred at $2-i$.](diagrams/translated_triangle.svg){width=66%}

::: {.tipbox title="Exam tip"}

Write the general argument $\alpha+2k\pi$ before taking the root. List exactly $q$ distinct values. Check the prescribed form: an exponential answer may not satisfy a request for $a+ib$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

How many distinct values has $(2+i)^{-\frac46}$? Explain without calculating them.

:::

### Your Turn

**5.2-Y1.** Solve $z^3=27i$ in exponential form and sketch the roots.

**5.2-Y2.** Find all values of $(-32)^{-\frac25}$ in exponential form.

### Independent Practice

**5.2-P1.** Solve $z^6=64e^{-\tfrac{i\pi}{2}}$. State the principal arguments of the roots. **[4]**

**5.2-P2.** Find all values of $(9e^{\tfrac{2i\pi}{3}})^{\frac32}$ and express them as real numbers. **[3]**

**5.2-P3.** Find the value of $(8e^{-\tfrac{i\pi}{2}})^{-\frac23}$ whose imaginary part is positive, and state whether the other values are real or non-real. **[4]**

**5.2-P4.** A regular hexagon centred at the origin has one vertex $2e^{\tfrac{i\pi}{12}}$. Show that its vertices are the roots of one equation $z^6=W$, and find $W$. **[3]**

**5.2-P5.** The solutions of $(z+1-2i)^4=16$ are vertices of a square. Sketch the square and determine its centre, perimeter and area. **[5]**

**5.2-P6.** The equation $z^5=R e^{i\alpha}$, with $R>0$, has a root $3e^{-\tfrac{i\pi}{10}}$. Determine $R$ and a principal value of $\alpha$, then show that the sum of the five roots is zero. **[5]**

## Lesson 5.3: Multiple-angle identities

**Learning goals.** Expand the correct complex power, compare real and imaginary parts, and express multiple-angle ratios using the fundamental angle.

### A reliable procedure

Let $c=\cos\theta$, $s=\sin\theta$ and $z=c+is$. By de Moivre, $z^n=\cos n\theta+i\sin n\theta$. Expand $(c+is)^n$ using the binomial theorem. The powers of $i$ repeat: $1,i,-1,-i,1,\ldots$. The even-indexed terms are real, the odd-indexed terms imaginary. Comparing the two components gives identities for $\cos n\theta$ and $\sin n\theta$.

Use $s^2=1-c^2$ for expressions in cosine alone, or $c^2=1-s^2$ for sine alone. If the parity of the angle requires a remaining factor of $c$ or $s$, keep that factor rather than replacing it with an unjustified square root. For tangent divide imaginary by real and then divide numerator and denominator by $c^n$ where $c\ne0$. For cotangent reverse this ratio and divide by $s^n$. Work on the common domain where the displayed ratios exist.

![The signs and components of the five terms in a fourth-power expansion.](diagrams/binomial4.svg){width=90%}

### Worked Example 5.3.1: Compare both components

Use de Moivre's theorem to express $\cos4\theta$ in powers of $\cos\theta$ and $\sin4\theta$ as a product involving $\sin\theta$ and $\cos\theta$.

**Solution.**

$$\begin{aligned}
\cos4\theta+i\sin4\theta&=(c+is)^4\\
&=c^4+4ic^3s-6c^2s^2-4ics^3+s^4.
\end{aligned}$$
Comparing real parts and using $s^2=1-c^2$,
$$c^4-6c^2(1-c^2)+(1-c^2)^2=8c^4-8c^2+1.$$
Comparing imaginary parts gives $4c^3s-4cs^3=4cs(c^2-s^2)$. Thus
$$\boxed{\cos4\theta=8\cos^4\theta-8\cos^2\theta+1},$$
$$\boxed{\sin4\theta=4\sin\theta\cos\theta(1-2\sin^2\theta)}.$$
Check at $\theta=0$: real part 1, imaginary part 0.

### Worked Example 5.3.2: A high odd power

Find $\sin5\theta$ as a polynomial in $\sin\theta$.

**Solution.**

$$\begin{aligned}
(c+is)^5={}&c^5+5ic^4s-10c^3s^2\\
&-10ic^2s^3+5cs^4+is^5.
\end{aligned}$$
The imaginary coefficient is $5c^4s-10c^2s^3+s^5$. Replace every even power of $c$:
$$5(1-s^2)^2s-10(1-s^2)s^3+s^5=5s-20s^3+16s^5.$$
Hence $\boxed{\sin5\theta=16\sin^5\theta-20\sin^3\theta+5\sin\theta}$. This is not an expression for $\sin^5\theta$ in terms of multiple angles; Lesson 5.5 treats that reverse task.

![The polynomial expression in $\sin\theta$ agrees with $\sin5\theta$ across the whole interval.](diagrams/sin5_poly.svg){width=76%}

### Worked Example 5.3.3: Derive a tangent identity

Show that, where both sides are defined,
$$\tan3\theta=\frac{3t-t^3}{1-3t^2},\qquad t=\tan\theta.$$

**Solution.**

$$(c+is)^3=c^3-3cs^2+i(3c^2s-s^3).$$
The real part is $\cos3\theta$ and the imaginary coefficient is $\sin3\theta$. Therefore
$$\tan3\theta=\frac{3c^2s-s^3}{c^3-3cs^2}.$$
Divide both numerator and denominator by $c^3$, obtaining the stated result. Here $c\ne0$ and $1-3t^2\ne0$, the latter condition ensuring $\cos3\theta\ne0$.

### Worked Example 5.3.4: A reciprocal-ratio identity

By taking real parts of $(c+is)^3$, express $\sec3\theta$ in terms of $v=\sec\theta$.

**Solution.**

The real part gives $\cos3\theta=c^3-3cs^2=4c^3-3c$. Substitute $c=\frac1v$:
$$\cos3\theta=\frac4{v^3}-\frac3v=\frac{4-3v^2}{v^3}.$$
Taking the reciprocal gives $\boxed{\sec3\theta=\frac{v^3}{4-3v^2}}$ on the common domain. In real-angle problems $|v|\ge1$; this matters when using the identity to solve a polynomial.

::: {.warnbox title="Common mistake"}

The imaginary part of $a+ib$ is the real number $b$, not $ib$. When comparing imaginary parts, drop the common factor $i$. Keep the alternating signs from $i^2=-1$.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Which expression will be obtained by comparing real parts of $(\cos\theta+i\sin\theta)^6$: $\cos6\theta$ or $\cos^6\theta$?

:::

### Your Turn

**5.3-Y1.** Use de Moivre to express $\cos3\theta$ in powers of $\cos\theta$.

**5.3-Y2.** Show that $\cot3\theta=\frac{u^3-3u}{3u^2-1}$ where $u=\cot\theta$ and both sides exist.

### Independent Practice

**5.3-P1.** Find $\cos5\theta$ in powers of $\cos\theta$, showing the binomial expansion used. **[5]**

**5.3-P2.** Prove that $\sin3\theta=3\sin\theta-4\sin^3\theta$. Hence find the exact value of $3\sin\frac\pi{18}-4\sin^3\frac\pi{18}$. **[4]**

**5.3-P3.** Using de Moivre, express $\tan4\theta$ in terms of $t=\tan\theta$. State the denominator which must not be zero. **[5]**

**5.3-P4.** Deduce an expression for $\operatorname{cosec}3\theta$ in terms of $v=\operatorname{cosec}\theta$. **[3]**

**5.3-P5.** Show that $\cos6\theta=32c^6-48c^4+18c^2-1$, where $c=\cos\theta$. **[5]**

**5.3-P6.** A proposed identity is $\sin4\theta=4\sin\theta\cos\theta(1-\sin^2\theta)$. Explain why it is false, and correct it using de Moivre. **[4]**

## Lesson 5.4: Solving polynomial equations

**Learning goals.** Use a multiple-angle identity in reverse, track domains and all distinct solutions, and deduce exact values from polynomial roots.

### Recognise the structure, not the degree alone

A polynomial built from a multiple-angle identity can be solved by a trigonometric substitution. The variable is often $\sin\theta$, $\cos\theta$, $\tan\theta$, $\cot\theta$, $\sec\theta$ or $\operatorname{cosec}\theta$. First identify the identity and rearrange the equation. Then choose an angle interval on which the substitution represents each allowed real input once.

| Substitution | Convenient interval | Real values represented |
|---|---|---|
| $x=\cos\theta$ | $0\le\theta\le\pi$ | $-1\le x\le1$ |
| $x=\sin\theta$ | $-\frac\pi2\le\theta\le\frac\pi2$ | $-1\le x\le1$ |
| $x=\tan\theta$ | $-\frac\pi2<\theta<\frac\pi2$ | all real $x$ |
| $x=\cot\theta$ | $0<\theta<\pi$ | all real $x$ |
| $x=\sec\theta$ | $[0,\pi]\setminus\{\frac\pi2\}$ | $|x|\ge1$ |

If the substitution does not represent all real numbers, establish that all roots required by the question are found, for example by obtaining as many distinct roots as the polynomial degree. Never divide by an expression that could be zero without checking that case. In particular, if a rational identity is used, verify that its denominator is not zero for the roots you list.

![On its principal open interval, tangent represents each real input once.](diagrams/tan_domain.svg){width=70%}

### Worked Example 5.4.1: Recognise the triple-angle equation

By considering $\tan3\theta$, find all roots of $x^3-3x^2-3x+1=0$ in exact trigonometric form.

**Solution.**

The equation is equivalent to $3x-x^3=1-3x^2$. If $1-3x^2=0$, the left side equals $\frac83x\ne0$, so no root is lost by division. Let $x=\tan\theta$ with $-\frac\pi2<\theta<\frac\pi2$. Lesson 5.3 gives
$$\frac{3x-x^3}{1-3x^2}=1\quad\Longrightarrow\quad\tan3\theta=1.$$
Thus $3\theta=\frac\pi4+k\pi$, so $\theta=\frac\pi{12}+\frac{k\pi}3$. In the stated interval the three angles are $-\frac\pi4,\frac\pi{12},\frac{5\pi}{12}$.

The roots are $\boxed{-1,\ \tan\frac\pi{12},\ \tan\frac{5\pi}{12}}$. The three values are distinct; a cubic can have no more. Using the subtraction and addition formulae they are $-1,2-\sqrt3,2+\sqrt3$.

![Three intersections with the level 1 on the one-to-one interval for $x=\tan\theta$. Dashed lines are asymptotes of $\tan3\theta$.](diagrams/tan3_solutions.svg){width=82%}

### Worked Example 5.4.2: A polynomial built from an odd multiple angle

Use $\cos5\theta$ to find the four roots of $16x^4-20x^2+5=0$. Hence find $\cos^2\frac\pi{10}\cos^2\frac{3\pi}{10}$.

**Solution.**

From the fifth power of $c+is$,
$$\cos5\theta=c(16c^4-20c^2+5).$$
Set $c=\cos\theta$. The equation $\cos5\theta=0$ for $0\le\theta\le\pi$ gives
$$\theta=\frac\pi{10},\frac{3\pi}{10},\frac\pi2,\frac{7\pi}{10},\frac{9\pi}{10}.$$
The middle angle gives $c=0$, which is not a root of the quartic (constant term 5). The other four give distinct roots $\boxed{\pm\cos\frac\pi{10},\ \pm\cos\frac{3\pi}{10}}$. Since the degree is four these are all roots.

The squares of the two positive roots are the roots of $16u^2-20u+5=0$. By the product of roots,
$$\boxed{\cos^2\frac\pi{10}\cos^2\frac{3\pi}{10}=\frac5{16}}.$$

![Five zeros of $\cos5\theta$ on $[0,\pi]$. The middle one gives the factor $c$, not the quartic.](diagrams/cos5_roots.svg){width=82%}

### Worked Example 5.4.3: Use a reciprocal-ratio substitution

Find all roots of $x^3+6x^2-8=0$ using the identity for $\sec3\theta$. Give answers as exact secants.

**Solution.**

Rearrange $x^3=2(4-3x^2)$. A zero denominator $4-3x^2=0$ would also require $x^3=0$, which is impossible. With $x=\sec\theta$, the identity gives $\sec3\theta=2$, so $\cos3\theta=\frac12$.

On $0\le\theta\le\pi$, the solutions of this trigonometric equation are $\theta=\frac\pi9,\frac{5\pi}9,\frac{7\pi}9$. All are valid for secant. Therefore the roots are
$$\boxed{\sec\frac\pi9,\quad\sec\frac{5\pi}9,\quad\sec\frac{7\pi}9}.$$
They are three distinct roots of a cubic, proving completeness even though secant does not represent values with $|x|<1$.

### Worked Example 5.4.4: Recover a quadratic for exact trigonometric values

Use $\cos4\theta$ to show that $\cos^2\frac\pi8$ and $\cos^2\frac{3\pi}8$ satisfy the same quadratic. Deduce their exact values.

**Solution.**

$\cos4\theta=8\cos^4\theta-8\cos^2\theta+1$. At both stated angles $\cos4\theta=0$. Thus $u=\cos^2\theta$ satisfies $8u^2-8u+1=0$. The quadratic formula gives
$$u=\frac{2\pm\sqrt2}{4}.$$
Since $\cos\theta$ decreases and remains positive on $(0,\frac\pi2)$, the larger value corresponds to $\theta=\frac\pi8$. Thus
$$\boxed{\cos^2\frac\pi8=\frac{2+\sqrt2}{4},\qquad \cos^2\frac{3\pi}8=\frac{2-\sqrt2}{4}}.$$

::: {.tipbox title="Exam tip"}

If the question says *Hence*, use the identity just established. A calculator root list does not show the required connection. If the equation is quartic and four distinct valid roots have been found, completeness follows from its degree.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

When $\cos5\theta=c(16c^4-20c^2+5)$, why can $\theta=\frac\pi2$ not be included in the solution of the quartic?

:::

### Your Turn

**5.4-Y1.** Use $\sin3\theta$ to find the roots of $4x^3-3x=0$ and verify them by factorisation.

**5.4-Y2.** Show that the roots of $x^3-3x^2-3x+1=0$ have sum 3, using the exact trigonometric values from the worked example.

### Independent Practice

**5.4-P1.** By using the formula for $\tan3\theta$, solve $x^3+3x^2-3x-1=0$ in exact trigonometric form. **[5]**

**5.4-P2.** Show that the four roots of $8x^4-8x^2+1=0$ can be written as cosines of angles between 0 and $\pi$. State the angles. **[4]**

**5.4-P3.** Using $\sin5\theta$, find all non-zero roots of $16x^5-20x^3+5x=0$. **[5]**

**5.4-P4.** Let $u=\cot\theta$. Use the cotangent triple-angle identity to solve $u^3-3u=0$, giving both the angles in $(0,\pi)$ and the corresponding values. **[4]**

**5.4-P5.** Use the identity for $\cos3\theta$ to derive a polynomial equation with roots

$$\cos\frac\pi9,\quad\cos\frac{5\pi}9,\quad\cos\frac{7\pi}9.$$

Hence find their product. **[5]**

**5.4-P6.** The equation $x^4-4x^3-6x^2+4x+1=0$ is given. Rearrange it to recognise an equation in $\tan4\theta$, and determine all roots. **[6]**

## Lesson 5.5: Powers of sine and cosine

**Learning goals.** Turn powers into sums of multiple angles by expanding and pairing opposite powers; apply the resulting identities to integration.

### The reverse direction

Here the question starts with $\cos^n\theta$ or $\sin^n\theta$, not $\cos n\theta$ or $\sin n\theta$. Put $z=e^{i\theta}$, so $|z|=1$ and $z^{-1}=\overline z$. Adding and subtracting conjugates gives
$$z+\frac1z=2\cos\theta,\qquad z-\frac1z=2i\sin\theta.$$
For every positive integer $k$,
$$z^k+\frac1{z^k}=2\cos k\theta,\qquad z^k-\frac1{z^k}=2i\sin k\theta.$$
Raise the first pair of identities to the required power, write out the complete binomial expansion, then pair $z^k$ with $z^{-k}$. Equal-sign pairs become cosines; opposite-sign pairs become sines. A middle constant term occurs only for even powers. Retain $(2i)^n$ until the sign or factor $i$ has been evaluated correctly.

![For an even sine power, coefficients alternate in sign; opposite exponents have equal coefficients and pair into cosines.](diagrams/pairing6.svg){width=94%}

### Worked Example 5.5.1: An odd cosine power

Using complex numbers, express $\cos^5\theta$ as a linear combination of cosines of multiple angles.

**Solution.**

$$32\cos^5\theta=\left(z+\frac1z\right)^5$$
$$=z^5+5z^3+10z+\frac{10}{z}+\frac5{z^3}+\frac1{z^5}.$$
Pair opposite powers:
$$\begin{aligned}
32\cos^5\theta={}&\left(z^5+\frac1{z^5}\right)+5\left(z^3+\frac1{z^3}\right)\\
&+10\left(z+\frac1z\right)\\
={}&2\cos5\theta+10\cos3\theta+20\cos\theta.
\end{aligned}$$
Thus $\boxed{\cos^5\theta=\frac{\cos5\theta+5\cos3\theta+10\cos\theta}{16}}$. At $\theta=0$ the numerator is 16, as required.

### Worked Example 5.5.2: An even sine power: keep the sign of i

Show that
$$\sin^6\theta=\frac{10-15\cos2\theta+6\cos4\theta-\cos6\theta}{32}.$$

**Solution.**

Start with $(2i\sin\theta)^6=-64\sin^6\theta$. Then
$$\begin{aligned}
-64\sin^6\theta&=\left(z-\frac1z\right)^6\\
&=z^6-6z^4+15z^2-20\\
&\quad+\frac{15}{z^2}-\frac6{z^4}+\frac1{z^6}\\
&=\left(z^6+\frac1{z^6}\right)-6\left(z^4+\frac1{z^4}\right)\\
&\quad+15\left(z^2+\frac1{z^2}\right)-20\\
&=2\cos6\theta-12\cos4\theta+30\cos2\theta-20.
\end{aligned}$$
Divide by $-64$ to obtain the required expression. At $\theta=0$ it gives 0; at $\theta=\frac\pi2$ it gives 1.

![The original sine power and its multiple-angle expression coincide; their constant term controls the integral over a full period.](diagrams/sin6_harmonic.svg){width=84%}

### Worked Example 5.5.3: An odd sine power and exact integration

Using complex numbers, express $\sin^3 x$ in terms of $\sin x$ and $\sin3x$, then evaluate the following integral exactly:

$$\int_0^{\tfrac{\pi}{3}}\sin^3 x\,\mathrm dx.$$

**Solution.**

With $z=e^{ix}$,
$$\begin{aligned}
-8i\sin^3x&=\left(z-\frac1z\right)^3\\
&=z^3-3z+\frac3z-\frac1{z^3}\\
&=\left(z^3-\frac1{z^3}\right)-3\left(z-\frac1z\right)\\
&=2i\sin3x-6i\sin x.
\end{aligned}$$
Thus $\sin^3x=\frac{3\sin x-\sin3x}{4}$. The integral is
$$\left[-\frac34\cos x+\frac1{12}\cos3x\right]_0^{\tfrac{\pi}{3}}=\boxed{\frac5{24}}.$$

![The shaded area is evaluated using a sum of simple sine terms.](diagrams/sine_cube_area.svg){width=72%}

### Worked Example 5.5.4: A product rather than a single power

Use complex numbers to express $\sin^2\theta\cos^2\theta$ in terms of a constant and $\cos4\theta$. Hence find its integral from 0 to $\pi$.

**Solution.**

$$ (2i\sin\theta)(2\cos\theta)=\left(z-\frac1z\right)\left(z+\frac1z\right)=z^2-\frac1{z^2}.$$
Squaring gives
$$-16\sin^2\theta\cos^2\theta=z^4-2+\frac1{z^4}=2\cos4\theta-2.$$
Hence $\sin^2\theta\cos^2\theta=\frac{1-\cos4\theta}{8}$. The integral is
$$\left[\frac\theta8-\frac{\sin4\theta}{32}\right]_0^\pi=\boxed{\frac\pi8}.$$

::: {.warnbox title="Common mistake"}

For $\sin^6\theta$, $(2i)^6=-64$, not $64$. For odd sine powers the opposite signs must be grouped as differences. A quick check at $\theta=0$ or $\frac\pi2$ catches many sign errors, but it is not a proof.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

In the expansion of $(z+z^{-1})^7$, is there a constant term? Which multiple angles can appear?

:::

### Your Turn

**5.5-Y1.** Using the pairing method, obtain $\cos^3\theta$ in terms of multiple angles.

**5.5-Y2.** Express $\sin^4\theta$ as a constant plus cosines of multiple angles.

### Independent Practice

**5.5-P1.** Obtain $\cos^6\theta$ in terms of $\cos2\theta,\cos4\theta,\cos6\theta$ and a constant. **[5]**

**5.5-P2.** Find $\sin^5\theta$ in terms of sines of multiple angles. Hence give its exact integral from $0$ to $\frac\pi2$. **[6]**

**5.5-P3.** Using complex numbers, show that $\cos^4\theta-\sin^4\theta=\cos2\theta$. **[4]**

**5.5-P4.** Find an expression for $\cos^4\theta+2\sin^4\theta$ and hence evaluate its integral from 0 to $\pi$. **[5]**

**5.5-P5.** Use $z=e^{i\theta}$ to express $\sin\theta\cos^3\theta$ in terms of two sine functions of multiple angles. **[5]**

**5.5-P6.** Without integrating a high power directly, use your expression for $\sin^6\theta$ to evaluate $\displaystyle\int_0^{\tfrac{\pi}{2}}\sin^6\theta\,\mathrm d\theta$. Explain why only one term contributes. **[4]**

## Lesson 5.6: Roots of unity and their applications

**Learning goals.** Use the geometry and algebra of roots of unity, pair conjugates to factor polynomials, and deduce exact trigonometric values.

### A special family of roots

For integer $n>1$, choose $\omega=e^{\tfrac{2\pi i}{n}}$. All roots of $z^n=1$ are
$$1,\omega,\omega^2,\ldots,\omega^{n-1}.$$
They form a regular $n$-gon of circumradius 1. Multiplication by $\omega$ rotates the polygon by one vertex; powers of $\omega$ may be reduced modulo $n$. Since $\omega\ne1$, the finite geometric sum gives
$$1+\omega+\cdots+\omega^{n-1}=\frac{1-\omega^n}{1-\omega}=0.$$
This is also the sum of the roots of $z^n-1$, by the coefficient of $z^{n-1}$. Geometrically their vectors cancel. More generally for a positive or negative integer $m$ (or $m=0$),
$$\sum_{r=0}^{n-1}\omega^{mr}=\begin{cases}n,&n\mid m,\\0,&n\nmid m.\end{cases}$$
If $n\mid m$, the ratio is 1 and every term is 1; otherwise apply the geometric formula. The sum is not always zero when powers of roots are being summed.

![Cube and fifth roots of unity: both polygons are centred at the origin.](diagrams/unity_three_five.svg){width=86%}

### Worked Example 5.6.1: Use modular powers

Let $\omega=e^{\tfrac{2\pi i}{7}}$. Simplify $\omega^{16}+\omega^{-5}+\omega^{23}$. Then evaluate $\sum_{r=0}^6\omega^{3r}$.

**Solution.**

Since $\omega^7=1$, all three exponents are congruent to 2 modulo 7: $16=14+2$, $-5=-7+2$, $23=21+2$. Therefore the first expression is $\boxed{3\omega^2}$.

For the sum, the ratio is $\omega^3\ne1$ and $(\omega^3)^7=1$, so the sum is $\boxed{0}$. It visits the seven roots in a different order.

![Multiplying repeatedly by $\omega^3$ visits all seven vertices, not just three of them.](diagrams/unity_seven.svg){width=68%}

### Worked Example 5.6.2: Pair conjugates to obtain real factors

Factorise $z^8-1$ completely into linear and real quadratic factors.

**Solution.**

The roots are $e^{\tfrac{ik\pi}{4}}$ for $k=0,\ldots,7$. Real roots are $1,-1$. For a non-real conjugate pair $e^{i\theta},e^{-i\theta}$,
$$\begin{aligned}
(z-e^{i\theta})(z-e^{-i\theta})&=z^2-z(e^{i\theta}+e^{-i\theta})+1\\
&=z^2-2z\cos\theta+1.
\end{aligned}$$
The three pairs use angles $\frac\pi4,\frac\pi2,\frac{3\pi}4$. Hence
$$\boxed{(z-1)(z+1)(z^2-\sqrt2z+1)(z^2+1)(z^2+\sqrt2z+1)}.$$
The degrees sum to eight and all factors are monic.

![The three non-real conjugate pairs give three quadratic factors; the two real roots give linear factors.](diagrams/unity_eight.svg){width=66%}

### Worked Example 5.6.3: Obtain an exact cosine

Let $\omega=e^{\tfrac{2\pi i}{5}}$. Show that $u=\omega+\omega^{-1}$ satisfies $u^2+u-1=0$. Hence determine the exact value of $\cos\frac{2\pi}5$.

**Solution.**

From $1+\omega+\omega^2+\omega^3+\omega^4=0$ and $\omega^5=1$,
$$1+(\omega+\omega^{-1})+(\omega^2+\omega^{-2})=0.$$
Squaring $u=\omega+\omega^{-1}$ gives $u^2=\omega^2+2+\omega^{-2}$, so the equation becomes $1+u+u^2-2=0$. Hence
$$u=\frac{-1\pm\sqrt5}{2}.$$
Since $u=2\cos\frac{2\pi}5>0$ (the angle is in the first quadrant), choose the positive value. Thus
$$\boxed{\cos\frac{2\pi}5=\frac{\sqrt5-1}{4}}.$$
The negative solution corresponds to $2\cos\frac{4\pi}5$.

![The real coordinates of the two conjugate pairs of fifth roots are the two cosine values.](diagrams/unity_five_projection.svg){width=70%}

### Worked Example 5.6.4: Distances and angles in a root polygon

The six roots of $z^6=64$ are labelled $A_0,\ldots,A_5$ in increasing argument starting from the positive real axis. Find $|A_0A_2|$ and the area of triangle $A_0A_2A_4$.

**Solution.**

The vertices are $2e^{\tfrac{ik\pi}{3}}$. The central angle between $A_0$ and $A_2$ is $\frac{2\pi}3$. Their distance is the chord length
$$2(2)\sin\frac\pi3=2\sqrt3.$$
The three alternate vertices form an equilateral triangle of side $2\sqrt3$, so its area is $\frac{\sqrt3}4(2\sqrt3)^2=\boxed{3\sqrt3}$. Thus $\boxed{|A_0A_2|=2\sqrt3}$.

![The alternate vertices form an equilateral triangle inside the root hexagon.](diagrams/unity_hex_chord.svg){width=63%}

::: {.tipbox title="Exam tip"}

Pair complex conjugates to build real quadratic factors. Use the factor theorem or geometric sum to justify a root relation; then take real or imaginary parts only after simplifying it.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Let $\omega=e^{\tfrac{2\pi i}{6}}$. Find $\sum_{r=0}^5\omega^{6r}$ and explain why the usual zero-sum result does not apply.

:::

### Your Turn

**5.6-Y1.** Factorise $z^6-1$ into real linear and quadratic factors.

**5.6-Y2.** Show that $1+2\cos\frac{2\pi}7+2\cos\frac{4\pi}7+2\cos\frac{6\pi}7=0$.

### Independent Practice

**5.6-P1.** Let $\omega=e^{\tfrac{2\pi i}{9}}$. Determine $\omega^{25}+\omega^{-2}$ and $\sum_{r=0}^8\omega^{3r}$. **[4]**

**5.6-P2.** Given $w=e^{\tfrac{2\pi i}{5}}$, deduce from the roots of unity that $\cos\frac{2\pi}5+\cos\frac{4\pi}5=-\frac12$. **[3]**

**5.6-P3.** The roots of $z^{10}=1$ include two real roots. Write the monic real quadratic factor containing $e^{\tfrac{i\pi}{5}}$ and determine its constant term. **[3]**

**5.6-P4.** The roots of $z^4=16$ form a square. Find the length of a diagonal and the product of the roots. **[3]**

**5.6-P5.** Show that the five roots of $(z-3i)^5=32$ have sum $15i$. Give their common distance from $3i$. **[4]**

**5.6-P6.** Let $\omega=e^{\tfrac{2\pi i}{7}}$ and $u=\omega+\omega^{-1}$. Show that $u^3+u^2-2u-1=0$. Hence state three real roots of this cubic in trigonometric form. **[6]**

## Lesson 5.7: Finite complex summations

**Learning goals.** Build a complex geometric series, find a symbolic sum in terms of $n$ and $\theta$, and handle exceptional ratios and changed indices.

### The $C+iS$ method

When $C$ and $S$ are corresponding cosine and sine sums, combine them as one complex expression using $\cos\phi+i\sin\phi=e^{i\phi}$. For example, with $z=e^{i\theta}$,
$$C+iS=\sum_{r=0}^{n-1}z^r=\frac{1-z^n}{1-z}\quad(z\ne1).$$
Do not replace $\sum\cos r\theta$ by a geometric series directly: the cosine terms do not usually have a constant ratio. The complex terms do.

Two useful rearrangements turn the quotient into a usable expression:
$$e^{iA}-e^{iB}=2i e^{i\frac{A+B}{2}}\sin\frac{A-B}{2},$$
$$e^{iA}+e^{iB}=2e^{i\frac{A+B}{2}}\cos\frac{A-B}{2}.$$
They follow by factoring out the mean exponential. For a denominator such as $1-ae^{i\theta}$ with real $a\ne1$, multiply numerator and denominator by its conjugate instead. This makes the denominator real: $(1-ae^{i\theta})(1-ae^{-i\theta})=1-2a\cos\theta+a^2$.

![The difference of two unit complex numbers is a chord vector: its direction is a right-angle rotation of the mean direction (with signed sine factor).](diagrams/chord_factor.svg){width=70%}

### Worked Example 5.7.1: Derive both symbolic sums

Let $C=\sum_{r=1}^n\cos r\theta$ and $S=\sum_{r=1}^n\sin r\theta$. Obtain expressions for $C$ and $S$ when $\theta$ is not a multiple of $2\pi$. State the remaining case.

**Solution.**

Put $z=e^{i\theta}$. The first term of the complex GP is $z$, not 1, so
$$C+iS=z+z^2+\cdots+z^n=\frac{z(1-z^n)}{1-z}.$$
Substitute the exponential form and factor the mean exponential from each difference:
$$\begin{aligned}
C+iS&=e^{i\theta}\frac{1-e^{in\theta}}{1-e^{i\theta}}\\
&=e^{i\theta}\frac{-2i e^{\tfrac{in\theta}{2}}\sin\frac{n\theta}2}{-2i e^{\tfrac{i\theta}{2}}\sin\frac\theta2}\\
&=\frac{\sin\frac{n\theta}2}{\sin\frac\theta2}e^{i\frac{(n+1)\theta}{2}}.
\end{aligned}$$
Equating real and imaginary parts gives
$$\boxed{C=\frac{\sin\frac{n\theta}2\cos\frac{(n+1)\theta}2}{\sin\frac\theta2}},$$
$$\boxed{S=\frac{\sin\frac{n\theta}2\sin\frac{(n+1)\theta}2}{\sin\frac\theta2}}.$$
When $\theta=2k\pi$, the complex ratio is 1; directly $C=n$, $S=0$. These formulas need not be memorised: construct them from the GP.

![The sum of four unit vectors at successive angles: the endpoint has real coordinate $C$ and imaginary coordinate $S$.](diagrams/finite_path.svg){width=66%}

### Worked Example 5.7.2: Odd indices: use the correct ratio

Show that
$$\sum_{r=1}^n\sin(2r-1)\theta=\frac{\sin^2 n\theta}{\sin\theta},\quad \sin\theta\ne0.$$

**Solution.**

The complex sum is $z+z^3+\cdots+z^{2n-1}$. It has $n$ terms, first term $z$ and ratio $z^2$. Hence
$$\begin{aligned}
C+iS&=\frac{z(1-z^{2n})}{1-z^2}\\
&=e^{i\theta}\frac{-2i e^{in\theta}\sin n\theta}{-2i e^{i\theta}\sin\theta}\\
&=\frac{\sin n\theta}{\sin\theta}(\cos n\theta+i\sin n\theta).
\end{aligned}$$
The imaginary part is the required $\frac{\sin^2 n\theta}{\sin\theta}$. If $\sin\theta=0$, the original sine sum is 0 and the cosine sum equals $n\cos\theta$.

### Worked Example 5.7.3: A weighted geometric sum with a real denominator

Find an expression for $\displaystyle\sum_{r=0}^{n-1}2^r\cos r\theta$ in terms of $n$ and $\theta$.

**Solution.**

Let $z=e^{i\theta}$ and combine the cosine sum with the corresponding sine sum. Then
$$C+iS=\frac{1-2^n e^{in\theta}}{1-2e^{i\theta}}.$$
The ratio cannot equal 1 since its modulus is 2. Multiply numerator and denominator by $1-2e^{-i\theta}$:
$$C+iS=\frac{1-2e^{-i\theta}-2^ne^{in\theta}+2^{n+1}e^{i(n-1)\theta}}{5-4\cos\theta}.$$
Therefore
$$\boxed{C=\frac{1-2\cos\theta-2^n\cos n\theta+2^{n+1}\cos(n-1)\theta}{5-4\cos\theta}}.$$
Check $n=1$: the expression becomes 1, matching its only term.

### Worked Example 5.7.4: Change the first index

Find the exact value of $\sum_{r=2}^{6}\cos\frac{r\pi}{3}$ without listing the five cosine values separately.

**Solution.**

Let $z=e^{\tfrac{i\pi}{3}}$. Since $z$ is a sixth root of unity, $\sum_{r=1}^6z^r=0$. Therefore $\sum_{r=2}^6z^r=-z$. Taking the real part gives $\boxed{-\frac12}$. When the angles span a complete cycle, roots of unity may be faster than a general formula.

![One full cycle of the sixth roots sums to zero. Removing the first term leaves its negative.](diagrams/six_cancel.svg){width=66%}

::: {.warnbox title="Common mistake"}

From $r=m$ to $r=n$ there are $n-m+1$ terms. If the common ratio is 1, the geometric fraction is invalid; use the original terms. For a complex quotient, simplify the whole quotient before taking the real or imaginary part.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

What is the first term, common ratio and number of terms of $\sum_{r=2}^{n}(3e^{i\theta})^r$ for $n\ge2$?

:::

### Your Turn

**5.7-Y1.** Derive the expression for $\sum_{r=0}^{n-1}\cos r\theta$ in terms of $n,\theta$ for $\theta\notin2\pi\mathbb Z$.

**5.7-Y2.** Find $\sum_{r=1}^n\cos(2r-1)\theta$, $\sin\theta\ne0$, using the imaginary-sum worked example.

### Independent Practice

**5.7-P1.** Show that for $\sin\theta\ne0$, $\sum_{r=1}^n\cos2r\theta=\frac{\sin n\theta\cos(n+1)\theta}{\sin\theta}$. **[5]**

**5.7-P2.** Find a symbolic expression for $\sum_{r=1}^{n}3^r\sin r\theta$. **[6]**

**5.7-P3.** Evaluate $\sum_{r=0}^{11}\sin\frac{r\pi}6$ and $\sum_{r=3}^{11}\sin\frac{r\pi}6$. Explain the relationship. **[4]**

**5.7-P4.** Let $T=\sum_{r=0}^{n-1}\cos(\alpha+r\theta)$. Derive a formula for $T$ for $\sin\frac\theta2\ne0$. **[5]**

**5.7-P5.** A formula for $\sum_{r=1}^n\cos r\theta$ contains $\sin\frac\theta2$ in the denominator. Find the original sum when $\theta=4\pi$ and explain why a limiting or direct method is needed. **[3]**

**5.7-P6.** Use complex numbers to show that, whenever $\cos\theta\ne-1$,

$$\sum_{r=0}^{n-1}(-1)^r\cos r\theta=\frac{1+\cos\theta-(-1)^n[\cos n\theta+\cos(n-1)\theta]}{2+2\cos\theta}.$$ **[6]**

## Lesson 5.8: Infinite complex summations

**Learning goals.** Establish convergence of a complex geometric series, extract real and imaginary parts, and use exact infinite sums.

### The convergence condition is about the complex ratio

For real $a$ and $z=e^{i\theta}$, the ratio $az$ has modulus $|a|$. The finite sum tends to an infinite sum when $|a|<1$ because $(az)^n\to0$. Thus
$$\begin{aligned}
C+iS&=\sum_{r=0}^{\infty}a^re^{ir\theta}=\frac1{1-ae^{i\theta}}\\
&=\frac{1-ae^{-i\theta}}{1-2a\cos\theta+a^2}.
\end{aligned}$$
The real and imaginary parts are respectively
$$C=\frac{1-a\cos\theta}{1-2a\cos\theta+a^2},\qquad S=\frac{a\sin\theta}{1-2a\cos\theta+a^2}.$$
If the sum begins at $r=1$, subtract 1 from $C$; $S$ is unchanged. If $a$ is negative, keep the sign in both numerator and denominator. A complex geometric series with modulus at least 1 cannot converge unless its first term is zero; individual real or imaginary sums can have special zero cases. Always use the convergence condition before applying the complex infinite GP formula.

![Successive partial sums of a complex geometric series with ratio $\frac12e^{\tfrac{i\pi}{3}}$ approach the limiting point.](diagrams/infinite_spiral.svg){width=68%}

### Worked Example 5.8.1: Find a pair of exact sums

Evaluate $\displaystyle\sum_{r=0}^{\infty}\frac{\cos(\tfrac{r\pi}{3})}{2^r}$ and $\displaystyle\sum_{r=0}^{\infty}\frac{\sin(\tfrac{r\pi}{3})}{2^r}$.

**Solution.**

The ratio has modulus $\frac12<1$. Using the GP,
$$C+iS=\frac1{1-\frac12e^{\tfrac{i\pi}{3}}}=\frac{1-\frac12e^{-\tfrac{i\pi}{3}}}{1-\cos\frac\pi3+\frac14}.$$
The numerator is $\frac34+\frac{\sqrt3}{4}i$ and the denominator $\frac34$. Hence
$$\boxed{C=1,\qquad S=\frac{\sqrt3}{3}}.$$

### Worked Example 5.8.2: Start at a later index

Evaluate $\displaystyle\sum_{r=2}^{\infty}\frac{\cos(\tfrac{r\pi}{2})}{3^r}$ exactly.

**Solution.**

Let $q=\frac i3$ with $|q|=\frac13<1$. The complex sum is $\frac{q^2}{1-q}$. Multiply by the conjugate:
$$\frac{-\frac19}{1-\frac i3}=\frac{-\frac19(1+\frac i3)}{1+\frac19}=-\frac1{10}-\frac i{30}.$$
The real part is $\boxed{-\frac1{10}}$. The first non-zero cosine term at $r=2$ is negative, consistent with the answer.

### Worked Example 5.8.3: Determine a parameter from a sum

For $0<a<1$, the real part of $\sum_{r=0}^{\infty}a^r e^{\tfrac{ir\pi}{2}}$ equals $\frac45$. Find $a$ and the corresponding imaginary part.

**Solution.**

The ratio is $ai$. As $|a|<1$, the sum is
$$\frac1{1-ai}=\frac{1+ai}{1+a^2}.$$
Equating real parts gives $\frac1{1+a^2}=\frac45$, so $a^2=\frac14$. The positive solution is $a=\frac12$. The imaginary part is $\frac{a}{1+a^2}=\boxed{\frac25}$.

![For $\theta=\tfrac{\pi}{2}$, the real part decreases with $a$ on $(0,1)$. The level $\frac45$ gives $a=\frac12$.](diagrams/param_sum.svg){width=75%}

::: {.tipbox title="Exam tip"}

Show $|q|<1$ explicitly. If the first term is not 1, use the correct numerator in $\frac{a_1}{1-q}$. In an infinite sum, a shift of index changes the first term but not the common ratio.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Does the formula $\frac1{1-e^{i\theta}}$ give the infinite sum $\sum_{r=0}^{\infty}e^{ir\theta}$ when $\theta\notin2\pi\mathbb Z$?

:::

### Your Turn

**5.8-Y1.** Find $\sum_{r=1}^{\infty}2^{-r}\sin\frac{r\pi}{2}$.

**5.8-Y2.** Evaluate $\sum_{r=0}^{\infty}(-\frac12)^r\cos\frac{r\pi}3$.

### Independent Practice

**5.8-P1.** Show that $\sum_{r=1}^{\infty}\frac{\sin r\theta}{4^r}=\frac{4\sin\theta}{17-8\cos\theta}$. **[4]**

**5.8-P2.** Find $\sum_{r=1}^{\infty}\frac{\cos(\tfrac{r\pi}{3})}{3^r}$ in exact form. **[4]**

**5.8-P3.** Show that $\sum_{r=0}^{\infty}a^r\cos r\theta$ is positive for all real $\theta$ if $|a|<1$. **[4]**

**5.8-P4.** Find the exact sum $\sum_{r=0}^{\infty}\frac{\sin((2r+1)\tfrac{\pi}{3})}{4^r}$. **[5]**

**5.8-P5.** The sum $\sum_{r=0}^{\infty}a^r e^{ir\pi}$ is $\frac34$, where $|a|<1$. Determine $a$. **[3]**

**5.8-P6.** Given that $0<a<1$ and $\sum_{r=0}^{\infty}a^r\cos\frac{r\pi}2=2\sum_{r=0}^{\infty}a^r\sin\frac{r\pi}2$, determine $a$ and both sums. **[5]**

## Lesson 5.9: Binomial summations

**Learning goals.** Recognise finite sums arising from binomial expansion, simplify a complex binomial base, and use related weighted identities.

### The coefficients reveal the method

A sum containing $\binom nr$ is usually not a GP. Instead combine the sine and cosine terms into a complex binomial expansion:
$$C+iS=\sum_{r=0}^n\binom nr z^r=(1+z)^n,\quad z=e^{i\theta}.$$
The essential intermediate step is
$$1+e^{i\theta}=e^{\tfrac{i\theta}{2}}(e^{-\tfrac{i\theta}{2}}+e^{\tfrac{i\theta}{2}})=2\cos\frac\theta2\,e^{\tfrac{i\theta}{2}}.$$
The coefficient $2\cos\frac\theta2$ is real; it is not necessarily positive if an arbitrary angle is used. It may be raised to an integer power algebraically even if negative or zero. For a negative sign in the binomial use
$$1-e^{i\theta}=-2i\sin\frac\theta2\,e^{\tfrac{i\theta}{2}}.$$
If the sum starts at $r=1$, remove its $r=0$ contribution. For a weighted sum with an extra $r$, the identity $r\binom nr=n\binom{n-1}{r-1}$ or ordinary polynomial differentiation can reduce the problem. This is an application of binomial expansion and calculus from earlier chapters.

![The sum $1+e^{i\theta}$ lies in the mean direction for $|\theta|<\pi$, with modulus $2\cos(\tfrac{\theta}{2})$.](diagrams/binomial_geometry.svg){width=70%}

### Worked Example 5.9.1: Derive the symbolic binomial sums

For positive integer $n$, show that
$$\sum_{r=0}^n\binom nr\sin2r\theta=2^n\cos^n\theta\sin n\theta.$$
Deduce the corresponding cosine sum.

**Solution.**

Combine the two sums: $C+iS=\sum_{r=0}^n\binom nr e^{2ir\theta}=(1+e^{2i\theta})^n$.

Factor the base before taking its power:
$$1+e^{2i\theta}=e^{i\theta}(e^{-i\theta}+e^{i\theta})=2\cos\theta\,e^{i\theta}.$$
Therefore
$$C+iS=2^n\cos^n\theta(\cos n\theta+i\sin n\theta).$$
Equate imaginary and real parts respectively:
$$\boxed{S=2^n\cos^n\theta\sin n\theta},\qquad \boxed{C=2^n\cos^n\theta\cos n\theta}.$$
The result remains valid when $\cos\theta=0$ because the original binomial base is zero and $n>0$.

### Worked Example 5.9.2: Alternating signs

Evaluate $\sum_{r=0}^6(-1)^r\binom6r\cos\frac{r\pi}{3}$.

**Solution.**

The complex expression is $(1-e^{\tfrac{i\pi}{3}})^6$. Now
$$1-e^{\tfrac{i\pi}{3}}=1-\left(\frac12+\frac{\sqrt3}2i\right)=e^{-\tfrac{i\pi}{3}}.$$
Thus the sixth power is $e^{-2\pi i}=1$. Its real part is $\boxed{1}$. The imaginary sum is zero.

![Subtracting a unit vector gives the complex binomial base $1-e^{\tfrac{i\pi}{3}}$ of modulus 1.](diagrams/binomial_minus.svg){width=63%}

### Worked Example 5.9.3: An index-weighted binomial sum

Show that
$$\sum_{r=1}^n r\binom nr\cos r\theta=n2^{n-1}\cos^{n-1}\frac\theta2\cos\frac{(n+1)\theta}2,$$
for integer $n\ge2$.

**Solution.**

Differentiate the finite polynomial $(1+z)^n=\sum_{r=0}^n\binom nr z^r$ with respect to the formal variable $z$ and multiply by $z$:
$$\sum_{r=1}^n r\binom nr z^r=nz(1+z)^{n-1}.$$
This is ordinary polynomial algebra, not complex calculus theory. Put $z=e^{i\theta}$ and use the half-angle factorisation:
$$\begin{aligned}
C+iS&=ne^{i\theta}(2\cos\tfrac\theta2)^{n-1}e^{\tfrac{i(n-1)\theta}{2}}\\
&=n2^{n-1}\cos^{n-1}\tfrac\theta2 e^{\tfrac{i(n+1)\theta}{2}}.
\end{aligned}$$
Taking the real part gives the required identity. The corresponding sine sum is obtained from the imaginary part.

### Worked Example 5.9.4: Differentiate a finite identity with respect to the angle

By differentiating
$$\sum_{r=1}^n\sin(2r-1)\theta=\frac{\sin^2 n\theta}{\sin\theta},$$
find $\sum_{r=1}^n(2r-1)\cos\frac{(2r-1)\pi}{2n}$ for integer $n\ge2$.

**Solution.**

Differentiating a finite sum term by term gives
$$\sum_{r=1}^n(2r-1)\cos(2r-1)\theta=\frac{n\sin2n\theta}{\sin\theta}-\frac{\sin^2 n\theta\cos\theta}{\sin^2\theta}.$$
At $\theta=\frac\pi{2n}$, $\sin2n\theta=0$ and $\sin^2 n\theta=1$. Hence
$$\boxed{-\frac{\cos\frac\pi{2n}}{\sin^2\frac\pi{2n}}}.$$
The differentiation is valid near this angle because its sine is not zero.

::: {.warnbox title="Common mistake"}

The term with $r=0$ contributes 1 to an ordinary binomial cosine sum, but 0 to the sine sum. Remove it only when the question starts at 1. For weighted sums, the factor $r$ makes the zero-index term vanish.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Which complex expression represents $\sum_{r=0}^n\binom nr(-2)^r\sin r\theta$ as its imaginary part?

:::

### Your Turn

**5.9-Y1.** Express $\sum_{r=1}^n\binom nr\cos r\theta$ symbolically.

**5.9-Y2.** Evaluate $\sum_{r=0}^4\binom4r\sin\frac{r\pi}2$.

### Independent Practice

**5.9-P1.** Show that $\sum_{r=0}^n\binom nr\cos2r\theta=2^n\cos^n\theta\cos n\theta$ by writing down the complete complex sum. **[4]**

**5.9-P2.** Find the exact value of $\sum_{r=0}^8\binom8r\cos\frac{r\pi}2$. **[3]**

**5.9-P3.** Using $1-z=-2i e^{\tfrac{i\theta}{2}}\sin\frac\theta2$, obtain the sum $\sum_{r=0}^{4m}(-1)^r\binom{4m}{r}\cos r\theta$ for positive integer $m$. **[5]**

**5.9-P4.** Evaluate $\sum_{r=1}^5 r\binom5r\sin\frac{r\pi}3$. **[5]**

**5.9-P5.** Find $\sum_{r=2}^6\binom6r\cos\frac{r\pi}{3}$ without separately evaluating all five terms. **[4]**

**5.9-P6.** Explain how differentiating the finite cosine sum gives the corresponding weighted sine sum,

$$\sum_{r=0}^{n-1}r\sin r\theta.$$

Apply your method for $n=4$ at $\theta=\frac\pi2$. **[5]**

## Lesson 5.10: Mixed examination problems

**Learning goals.** Recognise the structure of a multi-part problem and use the result of an earlier part rather than starting again.

### Decide what the question is asking

| Signal in the question | First mathematical move |
|---|---|
| A large integer power or division | Write in modulus-argument form |
| All values of a rational power | Equate moduli and all arguments |
| Multiple angle in powers of one ratio | Expand $(c+is)^n$ |
| Powers in terms of multiple angles | Expand $z\pm z^{-1}$ and pair |
| A polynomial built from trig coefficients | Rearrange and choose a substitution |
| Sum of equispaced complex roots | Use the geometric sum or conjugates |
| Sum with an exponential weight | Build a complex GP |
| Sum with binomial coefficients | Build a complex binomial power |

The examiner may combine several of these. Before selecting a method, check the required form of the answer, angular domain, number of solutions, and whether a previous result must be used.

### Worked Example 5.10.1: Derive, then solve and deduce

(a) Use de Moivre's theorem to establish $\tan5\theta$ in terms of $t=\tan\theta$. [5]

(b) Hence show that $t=\tan\frac\pi5$ and $t=\tan\frac{2\pi}5$ satisfy $t^4-10t^2+5=0$. [2]

(c) Find the exact value of $\tan\frac\pi5\tan\frac{2\pi}5$. [2]

**Solution.**

**(a)** Write $c=\cos\theta$, $s=\sin\theta$. De Moivre and the binomial theorem give
$$\begin{aligned}
\cos5\theta+i\sin5\theta={}&c^5+5ic^4s-10c^3s^2\\
&-10ic^2s^3+5cs^4+is^5.
\end{aligned}$$
Divide the imaginary coefficient by the real component and then divide top and bottom by $c^5$:
$$\boxed{\tan5\theta=\frac{5t-10t^3+t^5}{1-10t^2+5t^4}}.$$
This holds when the two tangent ratios exist.

**(b)** At $\theta=\frac\pi5$ and $\theta=\frac{2\pi}5$, the multiple angle is $\pi$ or $2\pi$. The numerator must vanish, and $t\ne0$ at both angles. Hence $t^4-10t^2+5=0$; both denominators are non-zero because $\cos5\theta=\pm1$.

**(c)** Their squares are two distinct roots of $u^2-10u+5=0$, so their product is 5. Both tangents are positive. Taking the positive square root gives $\boxed{\sqrt5}$.

![The two marked positive angles are zeros of $\tan5\theta$. Both lie in the principal interval of tangent.](diagrams/tan5_levels.svg){width=79%}

### Worked Example 5.10.2: Use a root polygon to establish a factorisation

(a) Solve $z^6=-64$ in exponential form. [3]

(b) Show that the six roots can be grouped into three conjugate pairs. [2]

(c) Hence factorise $z^6+64$ into three real monic quadratic factors. [3]

**Solution.**

**(a)** $-64=64e^{i(\pi+2k\pi)}$. Thus $z=2e^{i(\tfrac{\pi}{6}+\tfrac{k\pi}{3})}$, $k=0,\ldots,5$.

**(b)** The arguments can be arranged as $\pm\frac\pi6,\pm\frac\pi2,\pm\frac{5\pi}6$. Each pair has the same modulus and opposite arguments, so the roots are conjugates.

**(c)** A conjugate pair $2e^{\pm i\alpha}$ gives the factor $z^2-4z\cos\alpha+4$. Therefore
$$\boxed{(z^2-2\sqrt3z+4)(z^2+4)(z^2+2\sqrt3z+4)}.$$
As a check, multiplying the outer quadratics gives $(z^2+4)^2-12z^2=z^4-4z^2+16$. Multiplication by $z^2+4$ gives $z^6+64$.

![The roots of $-64$ have three conjugate pairs and no real roots.](diagrams/six_negative.svg){width=61%}

### Worked Example 5.10.3: Recognise the same complex ratio in two questions

Let $q=\frac12e^{i\theta}$.

(a) Obtain an expression for the imaginary part of $\sum_{r=0}^{n-1}q^r$. [5]

(b) Deduce its limit as $n\to\infty$. [2]

(c) At $\theta=\frac\pi2$, find the least positive integer $n$ for which the magnitude of the error in the complex sum is less than $\frac1{100}$. [3]

**Solution.**

**(a)** With $z=e^{i\theta}$ the complex sum is $\frac{1-2^{-n}z^n}{1-\frac12z}$. Multiply by $1-\frac12z^{-1}$:
$$\frac{1-\frac12 z^{-1}-2^{-n}z^n+2^{-n-1}z^{n-1}}{\frac54-\cos\theta}.$$
Its imaginary part is
$$\boxed{\frac{\frac12\sin\theta-2^{-n}\sin n\theta+2^{-n-1}\sin(n-1)\theta}{\frac54-\cos\theta}}.$$
**(b)** Since $|q|=\frac12<1$, the terms multiplied by $2^{-n}$ tend to zero. Limit $\frac{2\sin\theta}{5-4\cos\theta}$.

**(c)** The complex remainder is $\frac{q^n}{1-q}$. At the given angle $q=\frac i2$, its modulus equals $\frac{2}{\sqrt5}\,2^{-n}$. Require $2^n>\frac{200}{\sqrt5}$. Since $2^6=64$ and $2^7=128$, the least value is $\boxed{7}$.

![Partial sums for $q=\frac i2$ approach a fixed limit. The distance to the limit is the modulus of the complex remainder.](diagrams/remainder.svg){width=73%}

::: {.tipbox title="Exam technique"}

A result in a *Show that* question needs an algebraic chain, not numerical verification. A later *Hence* part should visibly use that chain. In root problems state all distinct values, then justify that the list is complete.

:::

### Stop and Think

::: {.keybox title="Think before revealing"}

Which method is most efficient for each: (i) $\cos^7\theta$ in multiple angles, (ii) $\cos7\theta$ in powers, (iii) $\sum_{r=0}^n\binom nr\cos r\theta$?

:::

### Your Turn

**5.10-Y1.** A student finds the first root of $z^5=32i$ to be $2e^{\tfrac{i\pi}{10}}$. Without solving again, give the other four roots and explain their angular spacing.

**5.10-Y2.** Show that $\sum_{r=0}^{10}\binom{10}{r}\sin\frac{r\pi}2=32$.

### Mixed Examination Practice

**5.10-P1.** (a) Use mathematical induction to establish $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ for positive integers $n$. [4]

(b) Hence evaluate $(\sqrt3-i)^{-5}$ exactly in Cartesian form. [3]

**5.10-P2.** (a) Find all values of $(64e^{\tfrac{i\pi}{4}})^{-\frac23}$ in exponential form. [4]

(b) Show that the points representing the values form an equilateral triangle and find its exact area. [3]

**5.10-P3.** (a) Starting from $(\cos\theta+i\sin\theta)^6$, obtain $\cos6\theta$ as a polynomial in $\cos\theta$. [4]

(b) Show that $32x^6-48x^4+18x^2-1=0$ has six distinct real roots. State them in trigonometric form. [4]

(c) Deduce the product of the squares of its three positive roots. [2]

**5.10-P4.** (a) Using de Moivre's theorem, show that $\cot4\theta=\frac{u^4-6u^2+1}{4u^3-4u}$, where $u=\cot\theta$ and both sides exist. [4]

(b) Hence determine all four roots of $x^4-8x^3-6x^2+8x+1=0$ in exact trigonometric form. [5]

**5.10-P5.** (a) Use complex numbers to express $\sin^2\theta\cos^4\theta$ as a constant and cosines of multiple angles. [5]

(b) Hence find $\displaystyle\int_0^{\tfrac{\pi}{2}}\sin^2\theta\cos^4\theta\,\mathrm d\theta$. [3]

**5.10-P6.** Let $\omega=e^{\tfrac{2\pi i}{9}}$.

(a) Show that $\omega^6+\omega^3+1=0$ and that $\omega^6$ is not 1. [2]

(b) Show that the six roots of $z^6+z^3+1=0$ are the ninth roots with exponents $1,2,4,5,7,8$. [3]

(c) Use conjugate pairs and a triple-angle identity to determine the sum and product of $\cos\frac{2\pi}9,\cos\frac{4\pi}9,\cos\frac{8\pi}9$. [4]

**5.10-P7.** (a) Obtain an expression for $\sum_{r=0}^{n-1}\sin(\alpha+2r\theta)$ for $\sin\theta\ne0$. [5]

(b) Deduce the sum of $\sin\frac\pi{12}+\sin\frac\pi4+\sin\frac{5\pi}{12}+\sin\frac{7\pi}{12}+\sin\frac{3\pi}4+\sin\frac{11\pi}{12}$. [3]

**5.10-P8.** For $0<a<1$, let $C+iS=\sum_{r=1}^{\infty}a^r e^{\tfrac{ir\pi}{2}}$.

(a) Express $C$ and $S$ in terms of $a$. [3]

(b) Given that $C=-\frac19$, determine $a$ and the exact value of $S$. [3]

(c) Explain why the negative solution for $a$ cannot be used. [1]

**5.10-P9.** (a) Let $z=e^{i\theta}$. Show that $(1-z)^2=-4\sin^2\frac\theta2 e^{i\theta}$. [2]

(b) Deduce $\sum_{r=0}^{2m}(-1)^r\binom{2m}{r}\sin r\theta$ in terms of $m,\theta$. [3]

(c) Find the exact value of the sum when $m=3$, $\theta=\frac\pi6$. [2]

**5.10-P10.** (a) Establish $\sum_{r=1}^n\cos r\theta=\frac{\sin((n+\frac12)\theta)}{2\sin(\tfrac{\theta}{2})}-\frac12$, where $\sin\frac\theta2\ne0$. [5]

(b) By differentiating, deduce $\sum_{r=1}^n r\sin\frac{2r\pi}{2n+1}$. [4]

**5.10-P11.** Let $w=e^{\tfrac{2\pi i}{5}}$.

(a) Show that $w+w^{-1}$ is a positive root of $u^2+u-1=0$. [3]

(b) Find the exact value of $\sum_{r=0}^{\infty}2^{-r}\cos\frac{2r\pi}5$ using your result in part (a). [4]

**5.10-P12.** (a) Use complex numbers to show that $128\sin^8\theta=35-56\cos2\theta+28\cos4\theta-8\cos6\theta+\cos8\theta$. [5]

(b) Hence determine the mean value of $\sin^8\theta$ on $0\le\theta\le2\pi$. [2]

(c) A second function is $g(\theta)=\cos^8\theta$. Explain why it has the same mean without expanding it. [2]

## Revision Sheet

### Provided in MF19 (Pure Mathematics section, pp. 32–33)

| Tool | Use in this chapter |
|---|---|
| Finite GP: $S_n=\frac{a(1-r^n)}{1-r}$, $r\ne1$ | Complex finite sums |
| Infinite GP: $S_\infty=\frac{a}{1-r}$, $|r|<1$ | Convergent complex sums |
| Binomial theorem; $\binom nr=\frac{n!}{r!(n-r)!}$ | Multiple angles, powers, binomial sums |
| Compound-angle and double-angle identities | De Moivre proof; simplification |
| Quadratic formula | Exact trigonometric values from polynomial roots |

Use the complex modulus of the ratio when applying the infinite GP. These are supporting formulas; the complex-specific results below are not listed in MF19. If asked to prove or derive a result, show the required derivation even when a supporting formula is supplied.

### Know and be able to use

$$e^{i\theta}=\cos\theta+i\sin\theta,\qquad z^n=R^ne^{in\theta}\quad(z=Re^{i\theta}).$$

For non-zero $z$ and integer $n$ (positive, negative or zero), multiply arguments and raise the modulus to the power. For positive $n$ know the proof by induction.

$$w^q=Re^{i\alpha}\quad\Longrightarrow\quad w_k=R^{\frac1q}e^{i\frac{\alpha+2k\pi}{q}},\quad k=0,\ldots,q-1.$$

For all values of $z^{\frac pq}$ with $p,q$ coprime and $q>0$, solve $w^q=z^p$. For $p<0$ exclude $z=0$. The $q$ roots are equally spaced. State the principal argument only if requested; equivalent arguments are allowed in exponential form.

### Choose the right expansion

| Target | Start with |
|---|---|
| $\cos n\theta$ or $\sin n\theta$ in powers | $(\cos\theta+i\sin\theta)^n$ |
| $\tan n\theta$ in terms of $\tan\theta$ | Imaginary coefficient divided by real component |
| $\cos^n\theta$ in multiple angles | $(z+z^{-1})^n=2^n\cos^n\theta$ |
| $\sin^n\theta$ in multiple angles | $(z-z^{-1})^n=(2i)^n\sin^n\theta$ |

For $z=e^{i\theta}$, $z^k+z^{-k}=2\cos k\theta$ and $z^k-z^{-k}=2i\sin k\theta$. Pair the terms explicitly. Take care with $(2i)^n$ and the middle constant for even powers.

### Roots of unity

For $n>1$, $\omega=e^{\tfrac{2\pi i}{n}}$, all roots are $\omega^k$, $k=0,\ldots,n-1$, and their sum is zero. The sum of their $m$th powers equals $n$ if $n$ divides $m$, and 0 otherwise. Pair conjugates to obtain real factors:
$$(z-e^{i\theta})(z-e^{-i\theta})=z^2-2z\cos\theta+1.$$

### Complex sums: construct, simplify, extract

$$\begin{aligned}
\sum_{r=0}^{n-1}z^r&=\frac{1-z^n}{1-z}\quad(z\ne1),\\
\sum_{r=0}^{\infty}q^r&=\frac1{1-q}\quad(|q|<1),\\
\sum_{r=0}^n\binom nr z^r&=(1+z)^n.
\end{aligned}$$

Useful transformations:
$$1-e^{i\theta}=-2i\sin\frac\theta2 e^{\tfrac{i\theta}{2}},\qquad 1+e^{i\theta}=2\cos\frac\theta2 e^{\tfrac{i\theta}{2}}.$$

Factor the numerator and denominator for unit-modulus geometric ratios. For a weighted ratio, multiply by the conjugate of the denominator. If the ratio equals 1, count the original terms; do not divide by zero. Weighted binomial sums can be obtained from $\sum r\binom nr z^r=nz(1+z)^{n-1}$. Real-angle differentiation of a finite sum gives further weighted identities.

### Before handing in an answer

Check all distinct roots and requested forms; check the signs of real and imaginary terms; use the correct starting index and convergence condition; and show the link in every *Hence* part. Do not memorise a separate high-angle or high-power identity when you can derive it efficiently.

## Teacher solutions

The worked examples have their solutions beside them. The following provide the reasoning and answers for Stop and Think, Your Turn and Independent Practice, including the mixed examination questions. Marks are suggested for teaching purposes only; equivalent exact forms and alternative valid methods are accepted unless a particular method is specified. The geometric sketches should show axes, root positions, equal radii and angular spacing.

### Lesson 5.1: De Moivre's theorem

**Stop and Think.** $z^{-2}=\frac14e^{-\tfrac{3i\pi}{2}}=\frac i4$, so it is positive imaginary.

**5.1-Y1.** $-\sqrt3+i=2e^{\tfrac{5i\pi}{6}}$, so the power is $32e^{\tfrac{25i\pi}{6}}=32e^{\tfrac{i\pi}{6}}=16\sqrt3+16i$.

**5.1-Y2.** The arguments cancel and the modulus is $|z|^2$, so $z\overline z=13$. Thus $z^{-1}=\frac{2+3i}{13}$.

**5.1-P1.** $(-1-i)=\sqrt2e^{-\tfrac{3i\pi}{4}}$. The seventh power has modulus $8\sqrt2$ and argument $-\tfrac{21\pi}{4}\equiv3\tfrac{\pi}{4}$, giving $-8+8i$.

**5.1-P2.** $w^{-1}=\overline w=\cos\alpha-i\sin\alpha$. Applying the theorem with angle $-\alpha$ gives the result.

**5.1-P3.** The argument is $\tfrac{\pi}{6}$ and modulus is 2. Require $\tfrac{m\pi}{6}=(2k+1)\pi$. The least positive $m$ is 6.

**5.1-P4.** The modulus is $2^3(\frac12)^{-2}=32$. Argument $\tfrac{6\pi}{5}+\tfrac{2\pi}{5}=\tfrac{8\pi}{5}\equiv-\tfrac{2\pi}{5}$.

**5.1-P5.** The angle is correctly negated and doubled, but the modulus must also be raised to $-2$. Thus $\frac14e^{-\tfrac{i\pi}{2}}=-\frac i4$.

**5.1-P6.** Induct on $z^n=\cos n\theta+i\sin n\theta$: true for 1; multiplying the assumed equality by $z$ and applying addition formulae establishes it for $k+1$. Taking conjugates gives $\overline z^{\,n}=\cos n\theta-i\sin n\theta$. Add the two equalities.

### Lesson 5.2: Complex roots and rational powers

**Stop and Think.** Reduce $-\frac46=-\frac23$. The equation $w^3=(2+i)^{-2}$ has three distinct roots because its right-hand side is non-zero.

**5.2-Y1.** $z=3e^{i(\frac\pi6+\frac{2k\pi}3)}$, $k=0,1,2$. The arguments are $\frac\pi6,\frac{5\pi}6,-\frac\pi2$. Equilateral triangle, radius 3.

**5.2-Y2.** $w^5=(-32)^{-2}=\frac1{1024}$, so $w=\frac14e^{\tfrac{2k\pi i}{5}}$ for $k=0,\ldots,4$.

**5.2-P1.** $z=2e^{i(-\frac\pi{12}+\frac{k\pi}3)}$ for $k=0,\ldots,5$. Principal arguments: $-\frac\pi{12},\frac\pi4,\frac{7\pi}{12},\frac{11\pi}{12},-\frac{3\pi}4,-\frac{5\pi}{12}$.

**5.2-P2.** $w^2=9^3e^{2i\pi}=729$, so $w=\pm27$.

**5.2-P3.** $w^3=8^{-2}e^{i\pi}=-\frac1{64}$; $w=\frac14e^{i(\frac\pi3+\frac{2k\pi}3)}$. Positive imaginary value $\frac18+\frac{\sqrt3}8i$; the others are $-\frac14$ and its non-real conjugate partner $\frac18-\frac{\sqrt3}8i$.

**5.2-P4.** All vertex arguments differ by $\frac\pi3$. On raising to the sixth power all moduli become 64 and arguments become $\frac\pi2+2k\pi$. Thus $W=64i$.

**5.2-P5.** $z=-1+2i+2e^{\tfrac{ik\pi}{2}}$, $k=0,1,2,3$. Centre $-1+2i$, side $2\sqrt2$, perimeter $8\sqrt2$, area 8.

**5.2-P6.** $R=3^5=243$, $\alpha=-\frac\pi2$. The roots form a GP with ratio $e^{\tfrac{2\pi i}{5}}\ne1$ whose fifth power is 1; their sum is $3e^{-\tfrac{i\pi}{10}}\frac{1-e^{2\pi i}}{1-e^{\tfrac{2\pi i}{5}}}=0$.

### Lesson 5.3: Multiple-angle identities

**Stop and Think.** $\cos6\theta$, because the entire complex sixth power is $\cos6\theta+i\sin6\theta$. The leading term alone is $\cos^6\theta$.

**5.3-Y1.** The real component is $c^3-3cs^2=c^3-3c(1-c^2)=4c^3-3c$.

**5.3-Y2.** From the cubic expansion, take real divided by imaginary: $\frac{c^3-3cs^2}{3c^2s-s^3}$. Divide by $s^3$ to obtain the result.

**5.3-P1.** The expansion of $(c+is)^5$ gives real terms $c^5-10c^3s^2+5cs^4$. Use $s^2=1-c^2$ to get $16c^5-20c^3+5c$.

**5.3-P2.** Imaginary component of $(c+is)^3$ is $3c^2s-s^3=3s-4s^3$. At $\theta=\frac\pi{18}$ this equals $\sin\frac\pi6=\frac12$.

**5.3-P3.** From fourth power, imaginary component $4c^3s-4cs^3$, real component $c^4-6c^2s^2+s^4$. Divide both by $c^4$: $\frac{4t-4t^3}{1-6t^2+t^4}$, with $c\ne0$ and denominator non-zero.

**5.3-P4.** From $\sin3\theta=3s-4s^3$, replace $s=\frac1v$ and invert: $\frac{v^3}{3v^2-4}$. Require $\sin\theta\ne0$ and $3v^2-4\ne0$.

**5.3-P5.** Real terms of sixth power are $c^6-15c^4s^2+15c^2s^4-s^6$. Use $s^2=1-c^2$ and expand to obtain the polynomial.

**5.3-P6.** At $\theta=\frac\pi4$ the left side is zero but the right side is 1. The imaginary component is $4c^3s-4cs^3=4cs(c^2-s^2)=4cs(1-2s^2)$.

### Lesson 5.4: Solving polynomial equations

**Stop and Think.** It corresponds to $c=0$ and the quartic then equals 5, not zero. It is a zero of the additional factor $c$.

**5.4-Y1.** Set $x=\sin\theta$ on $[-\frac\pi2,\frac\pi2]$. The equation gives $\sin3\theta=0$, angles $-\frac\pi3,0,\frac\pi3$. Roots $-\frac{\sqrt3}2,0,\frac{\sqrt3}2$, matching $x(4x^2-3)$.

**5.4-Y2.** The roots are $-1,2-\sqrt3,2+\sqrt3$; their sum is 3, agreeing with the coefficient of $x^2$.

**5.4-P1.** $3x-x^3=-(1-3x^2)$, so $\tan3\theta=-1$. On $(-\frac\pi2,\frac\pi2)$, $\theta=-\frac{5\pi}{12},-\frac\pi{12},\frac\pi4$. No denominator-zero solution; the three roots are their tangents.

**5.4-P2.** Use $\cos4\theta=0$. The angles are $\frac\pi8,\frac{3\pi}8,\frac{5\pi}8,\frac{7\pi}8$. Cosine is one-to-one on $[0,\pi]$, giving four distinct roots.

**5.4-P3.** With $x=\sin\theta$ on $[-\frac\pi2,\frac\pi2]$, $5\theta=k\pi$, $k=-2,-1,0,1,2$. Non-zero roots $\pm\sin\frac\pi5,\pm\sin\frac{2\pi}5$. The fifth root is zero.

**5.4-P4.** $\cot3\theta=0$ gives $3\theta=\frac\pi2+k\pi$, hence $\theta=\frac\pi6,\frac\pi2,\frac{5\pi}6$. Corresponding $u=\sqrt3,0,-\sqrt3$; $3u^2-1$ is non-zero for each.

**5.4-P5.** At each angle $\cos3\theta=\frac12$. Thus $4x^3-3x=\frac12$, or $8x^3-6x-1=0$. Distinct roots exhaust cubic. Product $-\frac{-1}{8}=\frac18$.

**5.4-P6.** $1-6x^2+x^4=4x^3-4x$. Thus $\tan4\theta=-1$ with $x=\tan\theta$. If the denominator vanishes, numerator must vanish; $x=0,\pm1$ cannot make the denominator zero. On the principal tangent interval, $\theta=-\frac\pi{16}+\frac{k\pi}4$, $k=-1,0,1,2$, giving the four tangent values. They are distinct and exhaust the quartic.

### Lesson 5.5: Powers of sine and cosine

**Stop and Think.** The exponents are $7,5,3,1,-1,-3,-5,-7$, so there is no constant term. Pairing gives $\cos7\theta,\cos5\theta,\cos3\theta,\cos\theta$.

**5.5-Y1.** $8\cos^3\theta=z^3+3z+\frac3z+\frac1{z^3}=2\cos3\theta+6\cos\theta$. Hence $\frac14(\cos3\theta+3\cos\theta)$.

**5.5-Y2.** $16\sin^4\theta=z^4-4z^2+6-\frac4{z^2}+\frac1{z^4}=2\cos4\theta-8\cos2\theta+6$. Divide by 16.

**5.5-P1.** $64\cos^6\theta=z^6+6z^4+15z^2+20+\frac{15}{z^2}+\frac6{z^4}+\frac1{z^6}$. Pair to obtain $\frac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}$.

**5.5-P2.** $(2i)^5=32i$. Expand $z^5-5z^3+10z-\frac{10}{z}+\frac5{z^3}-\frac1{z^5}$. Pair differences and divide by $32i$: $\frac{\sin5\theta-5\sin3\theta+10\sin\theta}{16}$. Integrating gives $\frac1{16}(\frac15-\frac53+10)=\frac8{15}$.

**5.5-P3.** $16\cos^4\theta=2\cos4\theta+8\cos2\theta+6$; $16\sin^4\theta=2\cos4\theta-8\cos2\theta+6$, from the two binomial expansions. Subtract and divide by 16.

**5.5-P4.** The paired expansions yield $\frac{3\cos4\theta-4\cos2\theta+9}{8}$. The cosine integrals vanish on the interval; answer $\frac{9\pi}{8}$.

**5.5-P5.** $16i\sin\theta\cos^3\theta=(z-z^{-1})(z+z^{-1})^3=z^4+2z^2-2z^{-2}-z^{-4}$. Hence $\frac{\sin4\theta+2\sin2\theta}{8}$.

**5.5-P6.** The multiple-angle identity is given in Worked Example 5.5.2. All cosine terms have even multiples, so their sine antiderivatives vanish at 0 and $\frac\pi2$. The constant $\frac{10}{32}$ gives $\frac{5\pi}{32}$.

### Lesson 5.6: Roots of unity and their applications

**Stop and Think.** Each term is 1, so the sum is 6. The geometric ratio is $\omega^6=1$, and the formula with denominator $1-\omega^6$ would be undefined.

**5.6-Y1.** Roots $\pm1$, and conjugate pairs with arguments $\pm\frac\pi3,\pm\frac{2\pi}3$. Therefore $(z-1)(z+1)(z^2-z+1)(z^2+z+1)$.

**5.6-Y2.** Sum the seventh roots of unity and group the three conjugate pairs. The result is real and equals zero by the geometric sum.

**5.6-P1.** Both exponents are congruent to 7 modulo 9; first answer $2\omega^7$. The ratio $\omega^3\ne1$ and its ninth power is 1, so the sum is zero (each cube root occurs three times).

**5.6-P2.** $1+w+w^2+w^3+w^4=0$. Since $w^4=\overline w$, $w^3=\overline{w^2}$, the real sum gives $1+2\cos\frac{2\pi}5+2\cos\frac{4\pi}5=0$.

**5.6-P3.** The other root is $e^{-\tfrac{i\pi}{5}}$. The factor is $z^2-2z\cos\frac\pi5+1$ and constant term 1, since their product is 1.

**5.6-P4.** Vertices are $2,2i,-2,-2i$, so diagonal length 4. The product is the constant term $-16$ of the monic quartic, or direct multiplication.

**5.6-P5.** Each root is $3i+2\omega^k$ for $\omega=e^{\tfrac{2\pi i}{5}}$. Sum $5(3i)+2\sum\omega^k=15i$ and distance 2.

**5.6-P6.** Group the seven-root sum: $1+u+(u^2-2)+(u^3-3u)=0$, since $u^3=\omega^3+3u+\omega^{-3}$. This gives the cubic. Replace $\omega$ by $\omega^2$ and $\omega^3$, which are also primitive seventh roots; all roots are $2\cos\frac{2\pi}7,2\cos\frac{4\pi}7,2\cos\frac{6\pi}7$. They are distinct.

### Lesson 5.7: Finite complex summations

**Stop and Think.** First term $9e^{2i\theta}$, ratio $3e^{i\theta}$, number of terms $n-1$.

**5.7-Y1.** $C+iS=\frac{1-z^n}{1-z}=e^{\tfrac{i(n-1)\theta}{2}}\frac{\sin(\tfrac{n\theta}{2})}{\sin(\tfrac{\theta}{2})}$. Taking the real part gives $\frac{\sin\frac{n\theta}2\cos\frac{(n-1)\theta}2}{\sin\frac\theta2}$.

**5.7-Y2.** Take the real part of $\frac{\sin n\theta}{\sin\theta}e^{in\theta}$: $\frac{\sin n\theta\cos n\theta}{\sin\theta}=\frac{\sin2n\theta}{2\sin\theta}$.

**5.7-P1.** Sum the GP with first term $e^{2i\theta}$ and ratio $e^{2i\theta}$. Factoring the differences gives $\frac{\sin n\theta}{\sin\theta}e^{i(n+1)\theta}$. Real part gives the result.

**5.7-P2.** $C+iS=\frac{3z(1-3^nz^n)}{1-3z}$. Multiply by $1-3z^{-1}$ to obtain numerator $3z-9-3^{n+1}z^{n+1}+3^{n+2}z^n$, denominator $10-6\cos\theta$. Imaginary part $\frac{3\sin\theta-3^{n+1}\sin(n+1)\theta+3^{n+2}\sin n\theta}{10-6\cos\theta}$.

**5.7-P3.** The full sum of the 12th roots is zero. Remove $r=0,1,2$ to obtain the negative of their imaginary sum: $-\frac{1+\sqrt3}{2}$.

**5.7-P4.** Multiply the ordinary complex sum by $e^{i\alpha}$; it becomes $\frac{\sin\frac{n\theta}2}{\sin\frac\theta2}e^{i(\alpha+\tfrac{(n-1)\theta}{2})}$. Thus $T=\frac{\sin\frac{n\theta}2\cos(\alpha+\frac{(n-1)\theta}2)}{\sin\frac\theta2}$.

**5.7-P5.** Every cosine term equals 1, so the sum is $n$. The denominator of the formula is zero because the geometric ratio is 1; the fraction cannot be used directly.

**5.7-P6.** Sum the GP with ratio $-z$: $\frac{1-(-z)^n}{1+z}$. Multiply by $1+z^{-1}$; denominator $2+2\cos\theta$, numerator $1+z^{-1}-(-1)^nz^n-(-1)^nz^{n-1}$. Real part gives the result. If $z=-1$, the original sum is $n$.

### Lesson 5.8: Infinite complex summations

**Stop and Think.** No. The ratio has modulus 1, and the complex terms have modulus 1 rather than tending to zero. A non-zero denominator alone does not imply convergence.

**5.8-Y1.** $q=\frac i2$, $|q|<1$. Imaginary part of $\frac1{1-q}$ (subtracting 1 does not change it) is $\frac{\frac12}{1+\frac14}=\frac25$.

**5.8-Y2.** $a=-\frac12$, modulus of ratio $\frac12$. Real numerator $1-a\cos\theta=\frac54$, denominator $1-2a\cos\theta+a^2=\frac74$. Answer $\frac57$.

**5.8-P1.** Let $q=\frac14e^{i\theta}$, $|q|<1$. Sum from 0 and subtract 1. Imaginary part of $\frac{1-\frac14e^{-i\theta}}{1-\frac12\cos\theta+\frac1{16}}$ is $\frac{4\sin\theta}{17-8\cos\theta}$.

**5.8-P2.** From $a=\frac13$, denominator $1-\frac13+\frac19=\frac79$, real numerator $1-\frac16=\frac56$. The sum from 0 is $\frac{15}{14}$; subtract 1 to give $\frac1{14}$.

**5.8-P3.** The numerator $1-a\cos\theta\ge1-|a|>0$. The denominator $|1-ae^{i\theta}|^2>0$. The complex sum converges since the modulus of its ratio is $|a|<1$.

**5.8-P4.** First complex term $z=e^{\tfrac{i\pi}{3}}$, ratio $\frac14z^2$ of modulus $\frac14$. The sum is $\frac{z}{1-\frac{z^2}{4}}=\frac{z-\frac{z^{-1}}4}{1-\frac12\cos(\tfrac{2\pi}{3})+\frac1{16}}$. Imaginary numerator $\frac54\sin\frac\pi3$, denominator $\frac{21}{16}$, giving $\frac{10\sqrt3}{21}$.

**5.8-P5.** The ratio is $-a$. Sum $\frac1{1+a}=\frac34$, hence $a=\frac13$, which satisfies the condition.

**5.8-P6.** The complex sum is $\frac{1+ai}{1+a^2}$. The equality gives $1=2a$, hence $a=\frac12$. The sums are $\frac45$ and $\frac25$.

### Lesson 5.9: Binomial summations

**Stop and Think.** $(1-2e^{i\theta})^n$. Expand by the binomial theorem; there is no GP formula for these coefficients.

**5.9-Y1.** $(1+e^{i\theta})^n=2^n\cos^n\frac\theta2 e^{\tfrac{in\theta}{2}}$. Extract the real part and subtract 1: $2^n\cos^n\frac\theta2\cos\frac{n\theta}2-1$.

**5.9-Y2.** Imaginary part of $(1+i)^4=-4$, hence zero.

**5.9-P1.** $\sum\binom nr e^{2ir\theta}=(1+e^{2i\theta})^n=(2\cos\theta)^ne^{in\theta}$. Take real parts.

**5.9-P2.** Real part of $(1+i)^8=(\sqrt2)^8e^{2\pi i}=16$.

**5.9-P3.** The complex sum is $(1-z)^{4m}=2^{4m}\sin^{4m}\frac\theta2 e^{2mi\theta}$ since $(-i)^{4m}=1$. Take real parts to give $2^{4m}\sin^{4m}\frac\theta2\cos2m\theta$.

**5.9-P4.** Weighted complex sum $5z(1+z)^4$ with $z=e^{\tfrac{i\pi}{3}}$ and $1+z=\sqrt3 e^{\tfrac{i\pi}{6}}$. This equals $45e^{i\pi}=-45$. Imaginary sum zero.

**5.9-P5.** The full complex sum $(1+e^{\tfrac{i\pi}{3}})^6=27e^{i\pi}=-27$. Remove real contributions 1 and $6\cos\frac\pi3=3$. Answer $-31$.

**5.9-P6.** Differentiate the cosine sum and negate the derivative. For $n=4$, the closed form is $\frac{\sin2\theta\cos(\tfrac{3\theta}{2})}{\sin(\tfrac{\theta}{2})}$. At $\theta=\frac\pi2$ the numerator's sine factor is zero, so its derivative is $\frac{2\cos\pi\cos(\tfrac{3\pi}{4})}{\sin(\tfrac{\pi}{4})}=2$. The required sum is $-2$.

### Lesson 5.10: Mixed examination problems

**Stop and Think.** (i) Expand $(z+z^{-1})^7$ and pair. (ii) Take real parts of $(c+is)^7$. (iii) Take real parts of $(1+e^{i\theta})^n$ after simplifying its base.

**5.10-Y1.** The roots are $2e^{i(\tfrac{\pi}{10}+\tfrac{2k\pi}{5})}$, $k=1,2,3,4$. Successive fifth powers agree because the argument increases by $2\pi$.

**5.10-Y2.** The sum is the imaginary part of $(1+i)^{10}=(\sqrt2)^{10}e^{\tfrac{5\pi i}{2}}=32i$.

**5.10-P1.** **(a)** The base $n=1$ is immediate. Assume the formula for arbitrary $k\ge1$. Multiply by $\cos\theta+i\sin\theta$; the real and imaginary components are the cosine and sine addition formulas for $(k+1)\theta$. Conclude by induction. **(b)** $\sqrt3-i=2e^{-\tfrac{i\pi}{6}}$. Thus the negative fifth power is $\frac1{32}e^{\tfrac{5i\pi}{6}}=\frac{-\sqrt3+i}{64}$.

**5.10-P2.** **(a)** $w^3=64^{-2}e^{-\tfrac{i\pi}{2}}$. Thus $w=\frac1{16}e^{i(-\tfrac{\pi}{6}+\tfrac{2k\pi}{3})}$, $k=0,1,2$. **(b)** Equal moduli $\frac1{16}$ and equal angular spacings $\frac{2\pi}3$ give an equilateral triangle. Each side is $\frac{\sqrt3}{16}$, area $\frac{3\sqrt3}{1024}$.

**5.10-P3.** **(a)** The real part is $c^6-15c^4s^2+15c^2s^4-s^6$. Substitute $s^2=1-c^2$ to obtain $32c^6-48c^4+18c^2-1$. **(b)** On $[0,\pi]$, $\cos6\theta=0$ gives $\theta=\frac{(2k+1)\pi}{12}$, $k=0,\ldots,5$. Their cosines are distinct and all satisfy the polynomial, so they exhaust it. **(c)** Set $u=x^2$; the three squared positive roots solve $32u^3-48u^2+18u-1=0$. Product $\frac1{32}$.

**5.10-P4.** **(a)** From the fourth power, divide the real part $c^4-6c^2s^2+s^4$ by the imaginary coefficient $4c^3s-4cs^3$, then divide top and bottom by $s^4$. **(b)** Rearrange to $x^4-6x^2+1=2(4x^3-4x)$. A denominator-zero candidate $x=0,\pm1$ does not satisfy the equation. Set $x=\cot\theta$ with $0<\theta<\pi$. Then $\cot4\theta=2$. Let $\alpha=\tan^{-1}\frac12$, with $0<\alpha<\frac\pi2$. The four angles are $\frac{\alpha+k\pi}{4}$ for $k=0,1,2,3$. Their cotangents are distinct and exhaust the quartic.

**5.10-P5.** **(a)** With $z=e^{i\theta}$, expand $(z-z^{-1})^2(z+z^{-1})^4$. Equivalently use $\sin^2\theta\cos^4\theta=\cos^4\theta-\cos^6\theta$. Pair the expansions of $(z+z^{-1})^4$ and $(z+z^{-1})^6$: $\cos^4\theta=\frac{3+4\cos2\theta+\cos4\theta}{8}$ and $\cos^6\theta=\frac{10+15\cos2\theta+6\cos4\theta+\cos6\theta}{32}$. Subtract to get $\frac{2+\cos2\theta-2\cos4\theta-\cos6\theta}{32}$. **(b)** Each multiple-angle cosine integrates to zero on this interval. The constant contributes $\frac{2}{32}\frac\pi2=\frac\pi{32}$.

**5.10-P6.** **(a)** $\omega^3$ is a cube root distinct from 1, so its three-term geometric sum is zero. $\omega^6=e^{\tfrac{4\pi i}{3}}\ne1$. **(b)** $z^9-1=(z^3-1)(z^6+z^3+1)$. Remove the three cube roots (exponents 0,3,6); none satisfies the second factor since it would give 3. **(c)** Conjugate pairs of the six roots have arguments $\pm2\tfrac{\pi}{9},\pm4\tfrac{\pi}{9},\pm8\tfrac{\pi}{9}$. Their sum is zero by the coefficient of $z^5$, giving a cosine sum of zero. Each angle has $\cos3\theta=-\frac12$, so the three cosine values solve $8u^3-6u+1=0$. They are distinct; their product is $-\frac18$.

**5.10-P7.** **(a)** The complex sum is $\frac{e^{i\alpha}(1-e^{2in\theta})}{1-e^{2i\theta}}$. Factor both differences to get $e^{i(\alpha+(n-1)\theta)}\frac{\sin n\theta}{\sin\theta}$. Imaginary part $\frac{\sin n\theta\sin(\alpha+(n-1)\theta)}{\sin\theta}$. **(b)** $\alpha=\theta=\frac\pi{12}$ and $n=6$. Both numerator sines are 1, so sum $\operatorname{cosec}\frac\pi{12}=\sqrt6+\sqrt2$.

**5.10-P8.** **(a)** Ratio $ai$ has modulus $a<1$; the sum from 1 is $\frac1{1-ai}-1=\frac{-a^2+ai}{1+a^2}$. Hence $C=-\frac{a^2}{1+a^2}$ and $S=\frac a{1+a^2}$. **(b)** $9a^2=1+a^2$, so $a^2=\frac18$, $a=\frac{\sqrt2}{4}$. Thus $S=\frac{\frac{\sqrt2}{4}}{\frac98}=\frac{2\sqrt2}{9}$. **(c)** The other algebraic root violates $0<a<1$.

**5.10-P9.** **(a)** Factor $1-z=-2i\sin\frac\theta2 e^{\tfrac{i\theta}{2}}$ and square. **(b)** By binomial theorem the complex sum is $(1-z)^{2m}=(-4)^m\sin^{2m}\frac\theta2 e^{im\theta}$. The imaginary part is $(-4)^m\sin^{2m}\frac\theta2\sin m\theta$. **(c)** $\sin m\theta=1$; answer $-64\sin^6\frac\pi{12}=-(2-\sqrt3)^3$ since $\sin^2\frac\pi{12}=\frac{2-\sqrt3}{4}$.

**5.10-P10.** **(a)** Use the complex GP and mean-exponential factorisation to obtain

$$\frac{\sin(\tfrac{n\theta}{2})\cos(\tfrac{(n+1)\theta}{2})}{\sin(\tfrac{\theta}{2})}.$$ The product-to-sum identity turns its numerator into $\frac12[\sin((n+\frac12)\theta)-\sin(\tfrac{\theta}{2})]$. **(b)** Differentiate the finite identity: the negative derivative equals the weighted sine sum. At $\theta=\frac{2\pi}{2n+1}$, the numerator sine vanishes and its derivative is $-(n+\frac12)$. Hence the answer is $\boxed{\frac{2n+1}{4\sin\frac\pi{2n+1}}}$.

**5.10-P11.** **(a)** Pair the five-root sum to give $1+u+(u^2-2)=0$; positivity follows from $\frac{2\pi}5<\frac\pi2$. Thus $\cos\frac{2\pi}5=\frac{\sqrt5-1}{4}$. **(b)** The ratio $\frac w2$ has modulus $\frac12$. Taking real parts after rationalising $\frac1{1-\frac w2}$ gives $\frac{1-\frac12 c}{\frac54-c}$ with $c=\cos\frac{2\pi}5$. Substitute to obtain $\frac{9-\sqrt5}{2(6-\sqrt5)}=\boxed{\frac{49+3\sqrt5}{62}}$.

**5.10-P12.** **(a)** $(2i)^8=256$; expand $(z-z^{-1})^8$ as $z^8-8z^6+28z^4-56z^2+70-56z^{-2}+28z^{-4}-8z^{-6}+z^{-8}$. Pair to obtain $2\cos8\theta-16\cos6\theta+56\cos4\theta-112\cos2\theta+70$, then divide by 2. **(b)** All non-constant cosine terms integrate to zero over a full period; mean $\frac{35}{128}$. **(c)** $\cos^8\theta=\sin^8(\theta+\frac\pi2)$; translation does not change the integral over a full period, so the mean is unchanged.

