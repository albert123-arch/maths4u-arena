# Summation of series

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Pure Mathematics 1 / Chapter 03 / Review edition 2

A series is not a set of numbers to add one by one. Find its structure, rewrite it in a useful form, calculate the finite sum, and use that result to answer the next question.

| Lesson | Topic | Main examination action |
|---|---|---|
| 3.1 | Standard summation formulae | Expand, apply, factorise |
| 3.2 | Recognising patterns in series | Find a general term, group or exclude terms |
| 3.3 | Summations with different limits | Reuse a result with new limits |
| 3.4 | Method of differences | Decompose and show cancellation |
| 3.5 | More advanced method of differences | Verify identities, combine differences |
| 3.6 | Convergence and remainders | Take a limit, find an error bound |
| 3.7 | Mixed examination problems | Choose and combine methods |

::: {.keybox title="Before you begin"}
You should be able to expand and factorise polynomials, use arithmetic series, split algebraic fractions with distinct linear factors into partial fractions, and solve simple inequalities. You will use exact fractions throughout.
:::

### How to use these notes

Read the explanation and attempt the examples without looking ahead. Answer Stop and Think and both Your Turn questions independently. The practice progresses from the central skill to less familiar applications. Use the teacher solutions only after attempting the questions. For a 40-minute lesson, select examples and practice questions; the remaining work can be completed independently.

### Scope and sources

The original examples and questions below are independently authored for Maths4U. The syllabus for Cambridge 9231 (2026–2027), section 1.3, p. 16, defines the three core skills: standard power sums, finite sums by differences, and convergence established from finite sums. The supplied Further Pure Mathematics 1 coursebook, Chapter 3, pp. 45–57, informed progression and notation, including changing limits, patterned series and remainder bounds. The 2027 specimen Paper 1 mark scheme, Question 1, informs the emphasis on showing cancellation. Suggested marks in Lesson 3.7 are original teaching guidance, not an official mark scheme.

Official references: [9231 syllabus (2026–2027)](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf) and [9231/01 specimen mark scheme for 2027](https://www.cambridgeinternational.org/Images/766384-2027-specimen-mark-scheme-paper-01.pdf).

---

## Lesson 3.1: Standard summation formulae

**Learning goals.** Interpret sigma notation, transform a polynomial summand into standard sums, factorise an expression in $n$, and recover an unknown coefficient from a sum.

### 1. Read the summation before calculating

A sequence has terms $u_1,u_2,u_3,\ldots$. A series adds these terms. The notation

$$S_n=\sum_{r=1}^{n}u_r=u_1+u_2+\cdots+u_n$$

means that $r$ takes every integer value from $1$ to $n$. The index $r$ changes; the upper limit $n$ is fixed during the addition. For example, $\sum_{r=1}^{4}(2r+3)=5+7+9+11=32$.

The same expression can use a different dummy index, such as $k$. Do not change the upper or lower limit unless you also change the terms correctly.

::: {.keybox title="Key idea: standard results"}
For a positive integer $n$, the three power-sum formulae supplied in MF19 are:

$$\begin{aligned}
\sum_{r=1}^{n}r&=\frac{n(n+1)}{2},\\
\sum_{r=1}^{n}r^2&=\frac{n(n+1)(2n+1)}{6},\\
\sum_{r=1}^{n}r^3&=\frac{n^2(n+1)^2}{4}.
\end{aligned}$$

**Additional rule (not listed in MF19):** $\displaystyle\sum_{r=1}^{n}1=n$.

For constants $a,b,c,d$ independent of $r$, expand and separate terms:

$$\sum_{r=1}^{n}(ar^3+br^2+cr+d)=a\sum_{r=1}^{n}r^3+b\sum_{r=1}^{n}r^2+c\sum_{r=1}^{n}r+dn.$$
:::

The formula for $\sum r$ comes from adding an arithmetic series. One way to understand the formula for $\sum r^2$ is to sum the identity $(r+1)^3-r^3=3r^2+3r+1$:

$$ (n+1)^3-1=3\sum_{r=1}^{n}r^2+3\sum_{r=1}^{n}r+n. $$

Substitute the result for $\sum r$ and rearrange to obtain $\dfrac{n(n+1)(2n+1)}6$. The formula for cubes follows similarly from fourth powers. On Paper 1, the three power-sum formulae are supplied in MF19; the main skill is selecting and applying them.

### Worked Example 1.1: Separate the terms and simplify

Find a simplified expression in terms of $n$ for $\displaystyle\sum_{r=1}^{n}(4r^2-3r+5)$.

**Step 1.** Use linearity; the constant 5 occurs $n$ times.

$$S_n=4\sum_{r=1}^{n}r^2-3\sum_{r=1}^{n}r+5n.$$

**Step 2.** Substitute the standard results.

$$S_n=\frac{4n(n+1)(2n+1)}6-\frac{3n(n+1)}2+5n.$$

**Step 3.** Take out the common factor before expanding.

$$\begin{aligned}
S_n&=\frac n6\big[4(n+1)(2n+1)-9(n+1)+30\big]\\
&=\boxed{\frac{n(8n^2+3n+25)}6}.
\end{aligned}$$

Check $n=1$: the first term is 6, and the formula gives 6.

### Worked Example 1.2: Show that a given result is true

Show that

$$\sum_{r=1}^{n}r(2r-1)=\frac{n(n+1)(4n-1)}6.$$

Start with the left-hand side. Expanding gives $2r^2-r$, so

$$\begin{aligned}
\sum_{r=1}^{n}r(2r-1)&=2\sum_{r=1}^{n}r^2-\sum_{r=1}^{n}r\\
&=\frac{2n(n+1)(2n+1)}6-\frac{n(n+1)}2\\
&=\frac{n(n+1)}6\big[2(2n+1)-3\big]\\
&=\frac{n(n+1)(4n-1)}6,\quad\text{as required.}
\end{aligned}$$

A given answer is a target, not an assumption. Show the intermediate algebra that reaches it.

### Worked Example 1.3: Keep useful factors in a cubic sum

Find $\displaystyle\sum_{r=1}^{n}r(r+2)(r-1)$, giving your answer in fully factorised form.

**Step 1.** Expand $r(r+2)(r-1)=r^3+r^2-2r$.

$$\begin{aligned}
S_n&=\frac{n^2(n+1)^2}4+\frac{n(n+1)(2n+1)}6-n(n+1)\\
&=\frac{n(n+1)}{12}\big[3n(n+1)+2(2n+1)-12\big]\\
&=\frac{n(n+1)}{12}(3n^2+7n-10)\\
&=\boxed{\frac{n(n-1)(n+1)(3n+10)}{12}}.
\end{aligned}$$

**Step 2.** Interpret the factor $n-1$. The first term is zero, so $S_1=0$; the factor is consistent with the series.

::: {.tipbox title="Common mistake"}
$\sum r^2$ is not $(\sum r)^2$. Also $\sum (r+1)^2$ is not $\sum r^2+n$; the cross term $2r$ must be included. Avoid multiplying two separate sums when the original general term is a product.
:::

::: {.keybox title="Exam tip"}
If the answer must be factorised, take out $n$ or $n(n+1)$ early. Check $S_1=u_1$ and, when useful, $S_n-S_{n-1}=u_n$. These are checks, not substitutes for a proof.
:::

::: {.keybox title="Stop and Think"}
Which expression equals $\sum_{r=1}^{n}(r+2)^2$? A: $\sum r^2+4n$; B: $\sum r^2+4\sum r+4n$; C: $(\sum r+2n)^2$; D: $\sum r^2+2\sum r+4n$. All sums have limits $1$ to $n$.
:::

### Your Turn

**YT 3.1.1.** Find a simplified expression for $\displaystyle\sum_{r=1}^{n}(3r^2+2r-4)$.

**YT 3.1.2.** Show that $\displaystyle\sum_{r=1}^{n}r(r+3)=\dfrac{n(n+1)(n+5)}3$.

---

### Lesson 3.1 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**3.1.1.** Express $\displaystyle\sum_{r=1}^{n}(5r-2)$ in factorised form.

**3.1.2.** Show that $\displaystyle\sum_{r=1}^{n}(2r^2-5r+4)=\dfrac{n(4n^2-9n+11)}6$.

**3.1.3.** Find $\displaystyle\sum_{r=1}^{n}r^2(r+2)$, leaving your answer as a product of factors.

**3.1.4.** A student claims that $\sum_{r=1}^{n}(r+1)(2r-3)=2\sum_{r=1}^{n}r^2-3n$. Explain the error and give the correct sum.

**3.1.5.** Prove that $\displaystyle\sum_{r=1}^{n}r(r+1)(r+2)=\dfrac{n(n+1)(n+2)(n+3)}4$.

**3.1.6.** For every positive integer $n$, $\displaystyle\sum_{r=1}^{n}(ar+4)=3n^2+7n$, where $a$ is a constant. Determine $a$ and verify the identity.

**3.1.7.** Find $\displaystyle\sum_{r=1}^{n}r(r-1)$. Hence determine the least positive integer $n$ for which this sum exceeds $100$.

---

## Lesson 3.2: Recognising patterns in series

**Learning goals.** Identify a general term from an expanded series; distinguish the number of terms from the last value; group alternating terms and remove unwanted subsequences.

### 1. Find the pattern before using a formula

A series written with dots may conceal its index. For an arithmetic pattern of bases $a,a+d,a+2d,\ldots$, the $r$th base is $a+(r-1)d$. Apply any power or product to the whole base, not just to $r$.

| Bases | $r$th base | $n$th base |
|---|---|---|
| $2,4,6,\ldots$ | $2r$ | $2n$ |
| $1,3,5,\ldots$ | $2r-1$ | $2n-1$ |
| $3,7,11,\ldots$ | $4r-1$ | $4n-1$ |

::: {.keybox title="Key idea: choose the index"}
Write the first two terms and the final term implied by your $u_r$. If they match the question, you can sum $u_r$ from $r=1$ to $n$. When terms come in repeating groups, let $r$ count groups instead of individual terms.
:::

### Worked Example 2.1: Find the general term from the displayed series

Find an expression in terms of $n$ for

$$2^2+5^2+8^2+\cdots+(3n-1)^2.$$

The bases start at 2 and increase by 3. The $r$th base is $2+3(r-1)=3r-1$; at $r=n$ it is $3n-1$.

$$\begin{aligned}
S_n&=\sum_{r=1}^{n}(3r-1)^2\\
&=9\sum_{r=1}^{n}r^2-6\sum_{r=1}^{n}r+n\\
&=\frac{9n(n+1)(2n+1)}6-3n(n+1)+n\\
&=\boxed{\frac{n(6n^2+3n-1)}2}.
\end{aligned}$$

The answer depends on the number of terms, not the largest base.

### 2. Group terms when the signs repeat

Alternating signs need not be written as $(-1)^r$. Pairing often converts a difficult-looking sum into a polynomial in the group index. With three repeating signs, collect three terms per group.

### Worked Example 2.2: Pair alternating cubes

Find the sum

$$2^3-1^3+4^3-3^3+\cdots+(2n)^3-(2n-1)^3.$$

There are $2n$ individual terms, but $n$ pairs.

| Pair $r$ | Positive term | Negative term | Combined |
|---|---|---|---|
| 1 | $2^3$ | $-1^3$ | $7$ |
| 2 | $4^3$ | $-3^3$ | $37$ |
| $r$ | $(2r)^3$ | $-(2r-1)^3$ | $12r^2-6r+1$ |

Now the sum uses only squares, linear terms and constants:

$$\begin{aligned}
S&=\sum_{r=1}^{n}(12r^2-6r+1)\\
&=2n(n+1)(2n+1)-3n(n+1)+n\\
&=\boxed{n^2(4n+3)}.
\end{aligned}$$

### Worked Example 2.3: Remove an unwanted subsequence

Find the sum of the squares of the positive integers not divisible by 4 and less than $4n$.

**Step 1.** Begin with all integers from 1 to $4n$. Remove $4,8,12,\ldots,4n$; removing $4n$ also ensures the required upper endpoint is excluded.

**Step 2.** Subtract the unwanted squares.

$$\begin{aligned}
S&=\sum_{r=1}^{4n}r^2-\sum_{r=1}^{n}(4r)^2\\
&=\frac{4n(4n+1)(8n+1)}6-\frac{16n(n+1)(2n+1)}6\\
&=\boxed{2n(8n^2-1)}.
\end{aligned}$$

For $n=1$, the required sum is $1^2+2^2+3^2=14$, which agrees.

::: {.tipbox title="Common mistake"}
In a series ending with $(2n)^2$, there may be $n$ even terms, $2n$ consecutive terms, or $n$ pairs. Read the first few terms. The final expression alone does not determine the number of terms.
:::

::: {.keybox title="Exam tip"}
If the pattern is not immediately obvious, label the groups $r=1,2,3$. Find the base of each member of group $r$, then combine them. When a pattern removes regularly spaced terms, subtract a second sum instead of listing all the retained terms.
:::

::: {.keybox title="Stop and Think"}
How many groups are there in $1^2+2^2-3^2+4^2+5^2-6^2+\cdots+(3n-2)^2+(3n-1)^2-(3n)^2$? Write one general group.
:::

### Your Turn

**YT 3.2.1.** Find the sum of the first $n$ terms of $3^2+5^2+7^2+\cdots$.

**YT 3.2.2.** Find $1^2+2^2-3^2+4^2+5^2-6^2+\cdots+(3n-2)^2+(3n-1)^2-(3n)^2$.

---

### Lesson 3.2 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**3.2.1.** Find the sum of the cubes of the first $n$ positive even integers.

**3.2.2.** Show that the sum $3^2+7^2+11^2+\cdots+(4n-1)^2$ is $\dfrac{n(16n^2+12n-1)}3$.

**3.2.3.** Evaluate $1^2-2^2+3^2-4^2+\cdots+99^2-100^2$ without adding individual squares.

**3.2.4.** A series contains $n$ groups with signs $+,+,-$: $1+2-3+4+5-6+\cdots+(3n-2)+(3n-1)-3n$. Find its sum.

**3.2.5.** Find the sum of the cubes of all positive integers at most $3n$ that are not multiples of 3.

**3.2.6.** The series $4^2+7^2+10^2+\cdots+31^2$ has $N$ terms. Find $N$ and the exact value of the series.

**3.2.7.** Use the difference between successive squares to show that $2^2-1^2+4^2-3^2+\cdots+(2n)^2-(2n-1)^2=n(2n+1)$. Hence explain why the result is always divisible by $n$.

---

## Lesson 3.3: Summations with different limits

**Learning goals.** Count the terms between arbitrary integer limits, use prefix sums to change limits, and use a previous result to find a related sum without repeating the full calculation.

### 1. A sum need not start at 1

Let $F(n)=\sum_{r=1}^{n}u_r$ with $F(0)=0$. To calculate a sum beginning at $r=a$, subtract the terms that precede $a$.

$$\underbrace{u_1+\cdots+u_{a-1}}_{F(a-1)}+\underbrace{u_a+\cdots+u_b}_{\text{required sum}}=F(b).$$

::: {.keybox title="Key idea: the missing prefix"}
For integers $1\le a\le b$,

$$\boxed{\sum_{r=a}^{b}u_r=F(b)-F(a-1)}.$$

The number of terms is $b-a+1$. Thus $\sum_{r=a}^{b}c=c(b-a+1)$ for a constant $c$.
:::

For example, the terms from $n+1$ to $2n$ number $n$, while those from $n$ to $2n$ number $n+1$.

### Worked Example 3.1: Evaluate a sum with numerical limits

Evaluate $\displaystyle\sum_{r=13}^{36}(2r^2-r+1)$.

First find a general prefix sum:

$$\begin{aligned}
F(n)&=\frac{2n(n+1)(2n+1)}6-\frac{n(n+1)}2+n\\
&=\frac{n(4n^2+3n+5)}6.
\end{aligned}$$

The required sum starts at 13, so the preceding sum ends at 12.

$$\begin{aligned}
F(36)-F(12)&=31782-1234\\&=\boxed{30548}.
\end{aligned}$$

### Worked Example 3.2: Use a previous result (Hence)

(a) Show that $\displaystyle\sum_{r=1}^{n}r(r+2)=\dfrac{n(n+1)(2n+7)}6$.

(b) Hence find $\displaystyle\sum_{r=n+1}^{3n}r(r+2)$, simplifying your answer.

**Part (a).** Expand and use standard formulae:

$$F(n)=\frac{n(n+1)(2n+1)}6+n(n+1)=\frac{n(n+1)(2n+7)}6.$$

**Part (b).** Use the same formula with two different upper limits.

$$\begin{aligned}
F(3n)-F(n)&=\frac{3n(3n+1)(6n+7)-n(n+1)(2n+7)}6\\
&=\frac n6(52n^2+72n+14)\\
&=\boxed{\frac{n(26n^2+36n+7)}3}.
\end{aligned}$$

We did not change the summand $r(r+2)$. Only the upper limit in the result changed.

### Worked Example 3.3: When the lower limit is $n$

Find $\displaystyle\sum_{r=n}^{2n}(3r+2)$ in terms of $n$.

Use $F(k)=\dfrac{k(3k+7)}2$. Since the first required term is $u_n$, subtract $F(n-1)$:

$$\begin{aligned}
S&=\frac{2n(6n+7)-(n-1)(3n+4)}2\\
&=\boxed{\frac{(n+1)(9n+4)}2}.
\end{aligned}$$

**Alternative.** This is an arithmetic series with $n+1$ terms, first term $3n+2$ and last term $6n+2$. Its sum is $\dfrac{n+1}{2}[(3n+2)+(6n+2)]$, which gives the same result.

::: {.tipbox title="Common mistake"}
$\sum_{r=n}^{2n}u_r$ is $F(2n)-F(n-1)$, not $F(2n)-F(n)$. If the index starts at $0$, either add $u_0$ separately or reindex; do not apply formulae with an incorrect number of constant terms.
:::

::: {.keybox title="Exam tip"}
The word Hence usually directs you towards a result already established. Write the connection explicitly, for example $F(2n)-F(n)$, before substituting. This also helps to avoid errors with the endpoints.
:::

::: {.keybox title="Stop and Think"}
Which is correct for $\sum_{r=2n}^{4n}u_r$? A: $F(4n)-F(2n)$; B: $F(4n)-F(2n-1)$; C: $F(2n)$; D: $F(4n)-F(n)$.
:::

### Your Turn

**YT 3.3.1.** Evaluate $\displaystyle\sum_{r=6}^{15}r(r+1)$.

**YT 3.3.2.** Find a factorised expression for $\displaystyle\sum_{r=n+1}^{2n}r^2$.

---

### Lesson 3.3 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**3.3.1.** Calculate $\displaystyle\sum_{r=5}^{12}(4r^2-r)$.

**3.3.2.** Express $\displaystyle\sum_{r=n}^{3n}(2r-3)$ as a product of factors.

**3.3.3.** (a) Show that $\displaystyle\sum_{r=1}^{n}(r^2+r)=\dfrac{n(n+1)(n+2)}3$. (b) Hence find $\displaystyle\sum_{r=2n+1}^{4n}(r^2+r)$.

**3.3.4.** Find $2^3+3^3+\cdots+10^3$ by using a standard summation result.

**3.3.5.** Find $\displaystyle\sum_{r=0}^{n}(2r+5)$. Explain why the constant term contributes $5(n+1)$ rather than $5n$.

**3.3.6.** A student writes $\sum_{r=n+1}^{2n}r^2=\sum_{r=1}^{n}(2r)^2$. Is the identity true for all positive integers $n$? Justify your answer with a counterexample and give the correct expression for the left-hand side.

**3.3.7.** Given $\displaystyle\sum_{r=1}^{m}r(r-1)=330$, determine the positive integer $m$. Justify uniqueness.

---

## Lesson 3.4: Method of differences

**Learning goals.** Rewrite a fraction as a difference, expand a finite sum from both ends, identify the surviving terms and handle shifts of one, two or three indices.

### 1. Why cancellation works

Suppose the $r$th term can be written as $f(r)-f(r+1)$. Then

$$\begin{aligned}
\sum_{r=1}^{n}[f(r)-f(r+1)]={}&[f(1)-\cancel{f(2)}]\\
&+[\cancel{f(2)}-\cancel{f(3)}]+\cdots\\
&+[\cancel{f(n)}-f(n+1)]\\
={}&f(1)-f(n+1).
\end{aligned}$$

The positive and negative copies of each interior term have equal magnitude. This is the **method of differences** (also called telescoping). The expression may not look like a difference at first: partial fractions are often the key.

::: {.keybox title="Key idea: obtain a useful difference"}
If $a\ne b$ and the denominators are non-zero, then

$$\frac{C}{(r+a)(r+b)}=\frac{C}{b-a}\left(\frac1{r+a}-\frac1{r+b}\right).$$

To derive this, combine the two fractions: their numerator becomes $(r+b)-(r+a)=b-a$. You can also solve for the partial-fraction coefficients by equating numerators.
:::

### Worked Example 4.1: Find the finite sum from partial fractions

Use the method of differences to find $\displaystyle\sum_{r=1}^{n}\frac{6}{(r+1)(r+2)}$.

**Step 1.** Write $\dfrac{6}{(r+1)(r+2)}=\dfrac A{r+1}+\dfrac B{r+2}$. Then

$$6=A(r+2)+B(r+1).$$

Set $r=-1$ to obtain $A=6$ and $r=-2$ to obtain $B=-6$.

**Step 2.** Substitute and write the first and last terms of the finite sum.

$$\begin{aligned}
S_n=6\Bigg[&\left(\frac12-\cancel{\frac13}\right)+\left(\cancel{\frac13}-\cancel{\frac14}\right)+\cdots\\
&+\left(\cancel{\frac1n}-\cancel{\frac1{n+1}}\right)+\left(\cancel{\frac1{n+1}}-\frac1{n+2}\right)\Bigg].
\end{aligned}$$

**Step 3.** The first positive fraction and final negative fraction remain.

$$S_n=6\left(\frac12-\frac1{n+2}\right)=\boxed{3-\frac6{n+2}}.$$

The displayed cancellation pattern is for sufficiently many terms; the result also holds for small $n$ by direct substitution.

### 2. When terms cancel two or three positions apart

For $f(r)-f(r+2)$, the negative copy of $f(r+2)$ cancels the positive copy two rows below. Two terms at each end remain. The following table shows the arrangement for $n\ge4$.

| Index | Positive part | Negative part |
|---|---|---|
| $1$ | $\color{blue}{f(1)}$ | $-f(3)$ |
| $2$ | $\color{blue}{f(2)}$ | $-f(4)$ |
| $3$ | $f(3)$ | $-f(5)$ |
| $\vdots$ | $\vdots$ | $\vdots$ |
| $n-1$ | $f(n-1)$ | $\color{blue}{-f(n+1)}$ |
| $n$ | $f(n)$ | $\color{blue}{-f(n+2)}$ |

Blue terms survive. The interior terms occur once with each sign. A shift of three produces three boundary terms at each end, provided the sum has at least three terms. The corresponding boundary expression remains valid for shorter sums after overlapping terms cancel.

### Worked Example 4.2: A shift of two

Find, in terms of $n$,

$$\sum_{r=1}^{n}\frac{4}{(r+2)(r+4)}.$$

**Step 1.** Obtain the decomposition.

$$\frac{4}{(r+2)(r+4)}=2\left(\frac1{r+2}-\frac1{r+4}\right).$$

**Step 2.** Show cancellation. For $n\ge4$, a compact representation is

$$\begin{aligned}
\frac{S_n}{2}={}&\underbrace{\frac13+\frac14}_{\text{first two}}+\cancel{\frac15+\cdots+\frac1{n+2}}\\
&-\cancel{\left(\frac15+\cdots+\frac1{n+2}\right)}-\underbrace{\left(\frac1{n+3}+\frac1{n+4}\right)}_{\text{last two}}.
\end{aligned}$$

Equivalently, write the row expansion:

$$\begin{aligned}
\frac{S_n}{2}={}&\left(\frac13-\frac15\right)+\left(\frac14-\frac16\right)+\cdots\\
&+\left(\frac1{n+1}-\frac1{n+3}\right)+\left(\frac1{n+2}-\frac1{n+4}\right).
\end{aligned}$$

**Step 3.** Retain the boundary terms and restore the factor 2.

$$\boxed{S_n=\frac76-\frac2{n+3}-\frac2{n+4}}.$$

### Worked Example 4.3: A different starting index and a shift of three

For $n\ge2$, find $\displaystyle\sum_{r=2}^{n}\frac{9}{(r-1)(r+2)}$.

First decompose:

$$\frac{9}{(r-1)(r+2)}=3\left(\frac1{r-1}-\frac1{r+2}\right).$$

For a sufficiently long sum, the first three and last three rows are

$$\begin{aligned}
\frac{S}{3}={}&\left(1-\frac14\right)+\left(\frac12-\frac15\right)+\left(\frac13-\frac16\right)+\cdots\\
&+\left(\frac1{n-3}-\frac1n\right)+\left(\frac1{n-2}-\frac1{n+1}\right)\\
&+\left(\frac1{n-1}-\frac1{n+2}\right).
\end{aligned}$$

The positive denominators run from $1$ to $n-1$, while the negative denominators run from $4$ to $n+2$. The overlap cancels, leaving

$$S=3\left(1+\frac12+\frac13-\frac1n-\frac1{n+1}-\frac1{n+2}\right).$$

$$\boxed{S=\frac{11}2-\frac3n-\frac3{n+1}-\frac3{n+2}}.$$

For short sums, overlapping boundary terms cancel as well, so this formula still gives the correct sum for every $n\ge2$.

::: {.tipbox title="Common mistake"}
Do not assume every difference leaves just one term from each end. Count the shift in the argument of the same function. For a general linear denominator $ar+b$, a difference of $2a$ between constants corresponds to a shift of two indices, not $2a$ indices.
:::

::: {.keybox title="Exam tip"}
When the method of differences is requested, write the transformed summand, enough early and late terms to establish the pattern, and the uncancelled expression. A final answer alone may not show the required method.
:::

::: {.keybox title="Stop and Think"}
For $\sum_{r=1}^{n}[g(r)-g(r+3)]$, where $n\ge3$, how many boundary terms of each sign remain? Which negative terms survive?
:::

### Your Turn

**YT 3.4.1.** Use the method of differences to evaluate $\displaystyle\sum_{r=1}^{n}\frac{3}{(r+3)(r+4)}$.

**YT 3.4.2.** Show that $\displaystyle\sum_{r=1}^{n}\frac{6}{r(r+2)}=\frac92-\frac3{n+1}-\frac3{n+2}$.

---

### Lesson 3.4 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**3.4.1.** Obtain an expression in terms of $n$ for $\displaystyle\sum_{r=1}^{n}\frac5{r(r+1)}$.

**3.4.2.** Show that, for $n\ge3$, $\displaystyle\sum_{r=3}^{n}\frac8{(r-1)(r+1)}=\frac{10}3-\frac4n-\frac4{n+1}$.

**3.4.3.** Express $\dfrac3{(2r+1)(2r+3)}$ in partial fractions. Hence find its sum from $r=1$ to $r=n$.

**3.4.4.** Without adding seven separate fractions, evaluate $\displaystyle\sum_{r=4}^{10}\frac6{(r+1)(r+3)}$.

**3.4.5.** The identity $\displaystyle\sum_{r=1}^{n}\frac{k}{r(r+2)}=3-\frac2{n+1}-\frac2{n+2}$ holds for all positive integers $n$. Find $k$ and verify the identity by the method of differences.

**3.4.6.** A student writes $\sum_{r=1}^{n}(h(r)-h(r+2))=h(1)-h(n+2)$. Identify the two missing terms and write the correct result.

**3.4.7.** Find $\displaystyle\sum_{r=n+1}^{2n}\frac{2}{r(r+1)}$, giving your answer as a single fraction.

---

## Lesson 3.5: More advanced method of differences

**Learning goals.** Recognise hidden differences, verify identities with three or more factors, organise three partial fractions into cancelling sums, and choose a method without being told the decomposition.

### 1. Look for matching expressions before decomposing everything

Three consecutive linear factors can often be treated as the difference of two products of two factors. For example,

$$\frac{1}{(r+a)(r+a+1)}-\frac{1}{(r+a+1)(r+a+2)}=\frac{2}{(r+a)(r+a+1)(r+a+2)}.$$

The two fractions share the middle factor. Their difference has numerator 2. This is useful when a question first asks you to establish an identity and then asks you to sum the series.

### Worked Example 5.1: Verify an identity and use it

(a) Show that

$$\frac{3}{(r+2)(r+3)(r+4)}=\frac32\left[\frac1{(r+2)(r+3)}-\frac1{(r+3)(r+4)}\right].$$

(b) Hence find the sum of the expression on the left from $r=1$ to $r=n$.

**Part (a).** Use a common denominator on the right:

$$\frac32\cdot\frac{(r+4)-(r+2)}{(r+2)(r+3)(r+4)}=\frac3{(r+2)(r+3)(r+4)}.$$

**Part (b).** Define $f(r)=\dfrac1{(r+2)(r+3)}$. The summand is $\dfrac32[f(r)-f(r+1)]$.

$$\begin{aligned}
S_n=\frac32\Bigg[&\left(\frac1{3\cdot4}-\frac1{4\cdot5}\right)+\left(\frac1{4\cdot5}-\frac1{5\cdot6}\right)+\cdots\\
&+\left(\frac1{(n+2)(n+3)}-\frac1{(n+3)(n+4)}\right)\Bigg].
\end{aligned}$$

Each interior product appears with both signs. Thus

$$\boxed{S_n=\frac18-\frac{3}{2(n+3)(n+4)}}.$$

### 2. Three partial fractions: organise the signs

For distinct linear factors, write the appropriate partial-fraction form and multiply through by the denominator. Substitution at the three roots finds the coefficients. When the coefficients sum to zero and the denominators are shifted copies of the same expression, look for combinations of differences.

### Worked Example 5.2: Use all three partial fractions

Find a simplified expression for

$$\sum_{r=1}^{n}\frac{3r+5}{(r+1)(r+2)(r+3)}.$$

**Step 1.** Let the fraction equal $\dfrac A{r+1}+\dfrac B{r+2}+\dfrac C{r+3}$. Multiply through:

$$3r+5=A(r+2)(r+3)+B(r+1)(r+3)+C(r+1)(r+2).$$

Substituting $r=-1,-2,-3$ gives respectively $2=2A$, $-1=-B$, $-4=2C$. Therefore $A=1$, $B=1$, $C=-2$.

**Step 2.** Split the negative coefficient into two equal parts. The summand becomes

$$\left(\frac1{r+1}-\frac1{r+3}\right)+\left(\frac1{r+2}-\frac1{r+3}\right).$$

**Step 3.** Apply cancellation to the two groups.

$$\begin{aligned}
S_n={}&\Bigg[\left(\frac12-\frac14\right)+\left(\frac13-\frac15\right)+\cdots\\
&\qquad\quad+\left(\frac1n-\frac1{n+2}\right)+\left(\frac1{n+1}-\frac1{n+3}\right)\Bigg]\\
&+\left[\left(\frac13-\frac14\right)+\cdots+\left(\frac1{n+2}-\frac1{n+3}\right)\right]\\[2pt]
={}&\frac12+\frac13-\frac1{n+2}-\frac1{n+3}+\frac13-\frac1{n+3}.
\end{aligned}$$

In the first group two boundary terms remain at each end, and in the second group only one. Hence

$$\boxed{S_n=\frac76-\frac1{n+2}-\frac2{n+3}}.$$

### Worked Example 5.3: A difference hidden in a radical expression

Find the sum of the first $n$ terms of the series with general term

$$u_r=\frac1{\sqrt{r+3}+\sqrt{r+2}}.$$

**Step 1.** Rationalise the denominator. This reveals a difference:

$$u_r=\frac{\sqrt{r+3}-\sqrt{r+2}}{(r+3)-(r+2)}=\sqrt{r+3}-\sqrt{r+2}.$$

**Step 2.** Write the early and late terms.

$$\begin{aligned}
S_n={}&(\cancel{\sqrt4}-\sqrt3)+(\cancel{\sqrt5}-\cancel{\sqrt4})+\cdots\\
&+(\sqrt{n+3}-\cancel{\sqrt{n+2}})\\
={}&\boxed{\sqrt{n+3}-\sqrt3}.
\end{aligned}$$

This example illustrates that the method of differences is not restricted to rational functions. A radical difference is useful practice in recognising a structure rather than a particular denominator.

::: {.tipbox title="Common mistake"}
When decomposing three fractions, equal and opposite terms may cancel only after combining coefficients. Do not cross out unequal terms. Write the difference groups explicitly or align identical denominators.
:::

::: {.keybox title="Exam tip"}
If a question defines $f(r)$ and asks you to show that a general term is a multiple of $f(r)-f(r+1)$, use that identity. Full partial fractions are unnecessary unless they are specifically requested. Try a common denominator before attempting a long decomposition.
:::

::: {.keybox title="Stop and Think"}
The expression $\dfrac1{(r+1)(r+2)}-\dfrac1{(r+2)(r+3)}$ equals $\dfrac{K}{(r+1)(r+2)(r+3)}$. Find $K$.
:::

### Your Turn

**YT 3.5.1.** Use a difference of two fractions, each with a quadratic denominator, to sum $\displaystyle\sum_{r=1}^{n}\frac4{(r+1)(r+2)(r+3)}$.

**YT 3.5.2.** Find the partial fractions of $\dfrac{2r+5}{(r+1)(r+2)(r+3)}$ and hence obtain the sum from $1$ to $n$.

---

### Lesson 3.5 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**3.5.1.** Find $\displaystyle\sum_{r=1}^{n}\frac6{(r+3)(r+4)(r+5)}$ by writing the summand as a difference.

**3.5.2.** Let $f(r)=\dfrac1{r(r+1)}$. (a) Verify that $f(r)-f(r+2)=\dfrac{4r+6}{r(r+1)(r+2)(r+3)}$. (b) Hence find the sum of the fraction on the right from $r=1$ to $n$.

**3.5.3.** Express $\dfrac{2r+7}{(r+1)(r+2)(r+3)}$ in partial fractions, and deduce a formula for its sum to $n$ terms.

**3.5.4.** Given that $\dfrac{3r+8}{(r+2)(r+3)(r+4)}=\dfrac1{r+2}+\dfrac1{r+3}-\dfrac2{r+4}$, use the method of differences to show that its sum from $1$ to $n$ is $\dfrac56-\dfrac1{n+3}-\dfrac2{n+4}$.

**3.5.5.** For $n\ge2$, find $\displaystyle\sum_{r=2}^{n}\frac1{\sqrt{r+1}+\sqrt r}$, without approximating the radicals.

**3.5.6.** Determine $\displaystyle\sum_{r=1}^{n}\frac1{(2r+1)(2r+5)}$. Explain why the shift is two indices rather than four.

**3.5.7.** Let $g(r)=r(r+1)(r+2)$. (a) Show that $g(r)-g(r-1)=3r(r+1)$. (b) Use the method of differences, without using the standard sum of squares, to obtain $\sum_{r=1}^{n}r(r+1)$.

---

## Lesson 3.6: Convergence and remainders

**Learning goals.** Determine convergence directly from the finite sum, evaluate the sum to infinity, find an exact remainder, and establish an accuracy bound or least number of terms.

### 1. Convergence is about the sum, not just the terms

For a series $u_1+u_2+\cdots$, define $S_n=\sum_{r=1}^{n}u_r$. If $S_n$ approaches a finite real number $L$ as $n\to\infty$, the series is convergent, and $S_\infty=L$.

::: {.keybox title="Key idea: the finite sum comes first"}
$$S_\infty=\lim_{n\to\infty}S_n,$$
provided the limit exists and is finite. For example, if $S_n=A-\dfrac B{n+c}$, then the fraction tends to zero and $S_\infty=A$. If the terms start at $r=a$, use the finite sum from $a$ to $n$; its limit gives the infinite sum from $a$.
:::

This chapter does not require a catalogue of convergence tests. Calculate the finite sum and inspect its behaviour. For rational expressions in $n$, divide by the highest relevant power of $n$ or identify terms that tend to zero.

### Worked Example 6.1: Find a sum to infinity

(a) Find $\displaystyle S_n=\sum_{r=1}^{n}\frac{10}{(r+2)(r+3)}$.

(b) Deduce $\displaystyle\sum_{r=1}^{\infty}\frac{10}{(r+2)(r+3)}$.

**Part (a).** Decompose the summand as $10[\dfrac1{r+2}-\dfrac1{r+3}]$.

$$\begin{aligned}
S_n&=10\left[\left(\frac13-\frac14\right)+\left(\frac14-\frac15\right)+\cdots+\left(\frac1{n+2}-\frac1{n+3}\right)\right]\\
&=\frac{10}3-\frac{10}{n+3}.
\end{aligned}$$

**Part (b).** As $n\to\infty$, $\dfrac{10}{n+3}\to0$. Hence the series converges and

$$\boxed{S_\infty=\frac{10}3}.$$

Do not substitute $\infty$ as if it were a real number: explain what happens to the variable term.

### 2. The remainder after $n$ terms

When the series is convergent, the remainder is the sum of the terms not yet included.

$$\underbrace{u_1+\cdots+u_n}_{S_n}+\underbrace{u_{n+1}+u_{n+2}+\cdots}_{R_n}=S_\infty.$$

Hence $R_n=S_\infty-S_n=\displaystyle\sum_{r=n+1}^{\infty}u_r$. For positive terms, $R_n>0$. For a general signed series, the absolute error is $|R_n|$.

### Worked Example 6.2: Find the least integer for a given accuracy

The series has general term $u_r=\dfrac3{(r+1)(r+2)}$. Find the least positive integer $n$ for which the sum of the first $n$ terms differs from the sum to infinity by less than $0.01$.

**Step 1.** Find the partial sum by differences:

$$S_n=3\left[\left(\frac12-\frac13\right)+\cdots+\left(\frac1{n+1}-\frac1{n+2}\right)\right]=\frac32-\frac3{n+2}.$$

Therefore $S_\infty=\dfrac32$ and $R_n=\dfrac3{n+2}>0$.

**Step 2.** Translate the accuracy condition into an inequality.

$$\begin{aligned}
\frac3{n+2}&<\frac1{100}\\
300&<n+2\\
n&>298.
\end{aligned}$$

The denominator is positive, so multiplying does not change the direction of the inequality. Since the inequality is strict, the smallest possible integer is $\boxed{299}$.

At $n=298$ the error is exactly $0.01$, which is not allowed.

### Worked Example 6.3: Terms tending to zero are not enough

Investigate whether the series $\displaystyle\sum_{r=1}^{\infty}\frac1{\sqrt{r+1}+\sqrt r}$ converges.

As $r\to\infty$, the general term tends to zero. This is not sufficient to prove convergence. Rationalise and find the finite sum:

$$\begin{aligned}
S_n&=\sum_{r=1}^{n}(\sqrt{r+1}-\sqrt r)\\
&=(\sqrt2-1)+(\sqrt3-\sqrt2)+\cdots+(\sqrt{n+1}-\sqrt n)\\
&=\sqrt{n+1}-1.
\end{aligned}$$

As $n\to\infty$, $S_n\to+\infty$. The series is **divergent**. It has no finite sum to infinity even though $u_r\to0$.

::: {.tipbox title="Common mistake"}
Do not conclude convergence merely because $u_n\to0$. A finite limit of $S_n$ is the required evidence here. Also distinguish a remainder (which may be negative) from its absolute value, the size of the error.
:::

::: {.keybox title="Exam tip"}
For a positive tail such as $\dfrac{K}{(n+a)(n+b)}$ with $K,a,b>0$, compare the denominator with $n^2$: the tail is strictly less than $\dfrac K{n^2}$. For a least-integer question, solve the inequality and check the two integers around the boundary.
:::

::: {.keybox title="Stop and Think"}
A series has $S_n=\dfrac{4n+1}{n+3}$. Is it convergent? If so, give its sum to infinity.
:::

### Your Turn

**YT 3.6.1.** Find $S_n$ and $S_\infty$ for the series $\displaystyle\sum_{r=1}^{\infty}\frac8{r(r+2)}$. Give the remainder after $n$ terms.

**YT 3.6.2.** A positive convergent series has remainder $R_n=\dfrac2{(n+2)(n+3)}$. Find the least positive integer $n$ such that $R_n<0.002$.

---

### Lesson 3.6 — Independent practice

Show your working. Give exact answers unless the question states otherwise.

**3.6.1.** Show that $\displaystyle\sum_{r=1}^{\infty}\frac7{(r+3)(r+4)}$ converges, and find its sum.

**3.6.2.** The sum to infinity of $\displaystyle\sum_{r=1}^{\infty}\frac{A}{(r+4)(r+5)}$ is $\dfrac95$. Determine the constant $A$.

**3.6.3.** Find the exact value of $\displaystyle\sum_{r=n+1}^{\infty}\frac6{(r+1)(r+2)}$, where $n$ is a positive integer.

**3.6.4.** A positive series has $S_n=\dfrac54-\dfrac5{n+4}$. How many terms are needed for its sum to differ from the sum to infinity by less than $\dfrac1{200}$?

**3.6.5.** Consider the series with general term $-\dfrac4{r(r+1)}$. Find its sum to infinity and the least $n$ for which the absolute error is less than $\dfrac1{50}$.

**3.6.6.** Let $f(r)=\dfrac{2r}{r+2}$. Find the sum to infinity of $\displaystyle\sum_{r=1}^{\infty}[f(r)-f(r+1)]$, explaining why the limit exists.

**3.6.7.** (a) Show that $\displaystyle\sum_{r=1}^{n}\frac6{(r+1)(r+2)(r+3)}=\frac12-\frac3{(n+2)(n+3)}$. (b) Deduce that the sum of the terms after the first $n$ is less than $\dfrac3{n^2}$.

---

## Lesson 3.7: Mixed examination problems

**Learning goals.** Choose a method from the structure of the series, use a result in a later part, prove a claim rather than merely quoting it, and present enough working for examination credit.

### 1. Decide what the question is actually asking

| Clue in the question | First action |
|---|---|
| Polynomial in $r$ | Expand and separate powers. |
| Terms displayed with dots | Identify the general term and count the terms or groups. |
| A sum starting at $n+1$ | Look for a previous prefix sum. |
| Product of shifted factors in a denominator | Look for partial fractions or a hidden difference. |
| An identity involving $f(r)$ | Verify it, then use the difference. |
| Sum to infinity or error bound | Obtain $S_n$ first; then take its limit and subtract. |

The command word matters: *show that* requires algebra reaching the stated result; *hence* calls for using the previous result; *deduce* requires a logical connection; *find* requires an answer with appropriate working. The questions below combine these skills rather than announce the method in advance.

### Worked Example 7.1: Recognise a series, then reuse its sum

(a) Find a simplified expression for the first $n$ terms of

$$1\cdot5+3\cdot7+5\cdot9+\cdots.$$

(b) Hence obtain the sum of the terms numbered $n+1$ to $2n$.

**Part (a).** The first factors are $1,3,5,\ldots$ and the second factors are $5,7,9,\ldots$. The $r$th term is $(2r-1)(2r+3)=4r^2+4r-3$.

$$\begin{aligned}
F(n)&=\frac{4n(n+1)(2n+1)}6+2n(n+1)-3n\\
&=\frac n3[2(n+1)(2n+1)+6(n+1)-9]\\
&=\boxed{\frac{n(4n^2+12n-1)}3}.
\end{aligned}$$

**Part (b).** The terms numbered $n+1$ to $2n$ are counted by $F(2n)-F(n)$.

$$\begin{aligned}
F(2n)-F(n)&=\frac{2n(16n^2+24n-1)-n(4n^2+12n-1)}3\\
&=\boxed{\frac{n(28n^2+36n-1)}3}.
\end{aligned}$$

A typical allocation of marks would reward the correct general term, use of the standard formulae, accurate simplification, and the explicit subtraction in part (b).

### Worked Example 7.2: From an identity to a bound

Let $f(r)=\dfrac1{(2r+1)(2r+3)}$.

(a) Show that $f(r)-f(r+1)=\dfrac4{(2r+1)(2r+3)(2r+5)}$.

(b) Hence find the sum of the first $n$ terms of the series with general term $\dfrac5{(2r+1)(2r+3)(2r+5)}$, and deduce its sum to infinity.

(c) Show that the remainder after $n$ terms is less than $\dfrac5{16n^2}$.

**Part (a).** Combine the fractions:

$$\begin{aligned}
f(r)-f(r+1)&=\frac1{(2r+1)(2r+3)}-\frac1{(2r+3)(2r+5)}\\
&=\frac{(2r+5)-(2r+1)}{(2r+1)(2r+3)(2r+5)}\\
&=\frac4{(2r+1)(2r+3)(2r+5)}.
\end{aligned}$$

**Part (b).** Use the identity from (a) to write the summand as $\dfrac54[f(r)-f(r+1)]$.

$$\begin{aligned}
S_n=\frac54\Bigg[&\left(\frac1{3\cdot5}-\frac1{5\cdot7}\right)+\left(\frac1{5\cdot7}-\frac1{7\cdot9}\right)+\cdots\\
&+\left(\frac1{(2n+1)(2n+3)}-\frac1{(2n+3)(2n+5)}\right)\Bigg]\\
=\frac1{12}&-\frac5{4(2n+3)(2n+5)}.
\end{aligned}$$

As $n\to\infty$ the final fraction tends to zero, so $\boxed{S_\infty=\dfrac1{12}}$.

**Part (c).** $R_n=\dfrac5{4(2n+3)(2n+5)}$. Since $n>0$, $(2n+3)(2n+5)>4n^2$ and the denominators are positive. Taking reciprocals gives

$$\boxed{0<R_n<\frac5{16n^2}},$$

as required. This is an exact algebraic comparison, not a numerical approximation.

### Worked Example 7.3: Determine an unknown constant from an infinite sum

The convergent series with general term

$$u_r=\frac{kr+6}{(r+1)(r+2)(r+3)}$$

has sum to infinity $\dfrac32$, where $k$ is a constant. Determine $k$ and find $S_n$ for this value.

**Step 1.** Find the partial fractions in terms of $k$. Multiplying through and substituting $r=-1,-2,-3$ gives

$$A=\frac{6-k}{2},\qquad B=2k-6,\qquad C=\frac{6-3k}{2}.$$

Since $A+B+C=0$, write

$$u_r=A\left(\frac1{r+1}-\frac1{r+2}\right)-C\left(\frac1{r+2}-\frac1{r+3}\right).$$

**Step 2.** Both differences telescope. The first and last pairs of each are $(\dfrac12-\dfrac13),\ldots,(\dfrac1{n+1}-\dfrac1{n+2})$ and $(\dfrac13-\dfrac14),\ldots,(\dfrac1{n+2}-\dfrac1{n+3})$.

$$S_n=A\left(\frac12-\frac1{n+2}\right)-C\left(\frac13-\frac1{n+3}\right).$$

The limit is $\dfrac A2-\dfrac C3$.

**Step 3.** Use the given infinite sum.

$$\frac{6-k}4-\frac{6-3k}6=\frac{k+2}4=\frac32.$$

Thus $\boxed{k=4}$. Then $A=1,C=-3$, giving

$$\boxed{S_n=\frac32-\frac1{n+2}-\frac3{n+3}}.$$

Check that $S_0=0$ and that the limiting value is the one given in the question.

::: {.tipbox title="Common mistake"}
Do not substitute numerical values of $n$ when an expression in terms of $n$ is required. Do not discard the final boundary terms until the finite sum has been written down. They may be needed for another part of the same question.
:::

::: {.keybox title="Exam tip: evidence of method"}
Show the essential calculation for every part. For a power sum, this means the correct expansion and substitutions. For a difference, it means the identity or decomposition and cancellation. For a limit or bound, identify the quantity that tends to zero or the positive inequality used. Alternative valid methods are acceptable unless the question specifies a particular method.
:::

::: {.keybox title="Stop and Think"}
A question gives an identity for $u_r$ in terms of $f(r)-f(r+2)$, then says "Hence find $S_n$ and deduce $S_\infty$". What three lines of working would you plan before starting any arithmetic?
:::

### Your Turn

**YT 3.7.1.** (a) Find the sum of the first $n$ terms of $1^3+4^3+7^3+\cdots$. (b) Hence obtain the sum of the terms numbered $n+1$ to $2n$.

**YT 3.7.2.** The series has general term $\dfrac{12}{(r+2)(r+3)(r+4)}$. Find its sum to infinity and the least number of terms for which the remainder is less than $\dfrac1{100}$.

---

### Lesson 3.7 — Mixed examination practice

Show your working. Give exact answers unless the question states otherwise. The marks are suggested practice allocations, not official marks.

**3.7.1.** (a) Find an expression in terms of $n$ for the sum of the first $n$ terms of $2\cdot4+5\cdot7+8\cdot10+\cdots$. [4] (b) Hence find the sum of terms numbered $n+1$ to $2n$, simplifying your answer. [2]

**3.7.2.** Let $T_n=1^3+2^3-3^3+4^3+5^3-6^3+\cdots+(3n-2)^3+(3n-1)^3-(3n)^3$. (a) Show that $T_n=\dfrac{9n^2(3n^2-6n-5)}4$. [4] (b) Find the least positive integer $n$ for which $T_n>0$. [2]

**3.7.3.** (a) Express $\dfrac{4r+9}{(r+1)(r+2)(r+3)}$ in partial fractions. [3] (b) Use the method of differences to find the sum to $n$ terms. [3] (c) Deduce the sum to infinity and show that the remainder is less than $\dfrac4n$. [3]

**3.7.4.** The finite sum $U_n$ is $\displaystyle\sum_{r=2}^{n+1}\frac{15}{(r+1)(r+4)}$. (a) By expressing the summand as partial fractions, find $U_n$. [4] (b) Evaluate its limit as $n\to\infty$. [1] (c) Show that the difference between this limit and $U_n$ is less than $\dfrac{15}{n+3}$. [2]

**3.7.5.** For each positive integer $r$, let $u_r=(2r+1)(2r+3)$. (a) Find $\displaystyle\sum_{r=1}^{n}u_r$ in terms of $n$. [3] (b) Determine $\displaystyle\sum_{r=1}^{n}\dfrac1{u_r}$ and deduce its limit. [4]

**3.7.6.** A series has sum to $n$ terms $S_n=\dfrac56-\dfrac5{(n+2)(n+3)}$. (a) Obtain its general term $u_r$ as a single fraction. [3] (b) Find the sum to infinity. [1] (c) Determine the least number of terms needed for an error less than $0.01$. [3]

**3.7.7.** Let $f(r)=\dfrac{r}{r+3}$. (a) Verify that $f(r+2)-f(r)=\dfrac6{(r+3)(r+5)}$. [2] (b) Hence determine $\displaystyle\sum_{r=1}^{n}\frac6{(r+3)(r+5)}$ in terms of $n$, using $f$. [3] (c) Deduce its sum to infinity. [1]

**3.7.8.** The series with general term $\dfrac{A}{(r+1)(r+3)}$ has sum to infinity $\dfrac52$. (a) Find $A$. [4] (b) The sum of its first $m$ terms is $\dfrac{95}{56}$. Determine the positive integer $m$, explaining why no other positive integer is possible. [3]

---

## Revision sheet — summation of series

### 1. Standard results supplied in MF19

$$\sum_{r=1}^{n}r=\frac{n(n+1)}2,\qquad
\sum_{r=1}^{n}r^2=\frac{n(n+1)(2n+1)}6,\qquad
\sum_{r=1}^{n}r^3=\frac{n^2(n+1)^2}4.$$

**Additional rule (not listed in MF19):** $\displaystyle\sum_{r=1}^{n}1=n$.

Expand first; use linearity. A constant is multiplied by the number of terms. For a pattern of arithmetic bases, write $a+(r-1)d$ before raising it to a power. For alternating or repeating signs, group the terms. For omitted terms, subtract a second sum.

### 2. Changing limits and using a previous result

$$F(n)=\sum_{r=1}^{n}u_r,\qquad F(0)=0,\qquad \sum_{r=a}^{b}u_r=F(b)-F(a-1).$$

Number of terms: $b-a+1$. General term: $u_n=S_n-S_{n-1}$, where $S_0=0$.

### 3. Method of differences

$$\frac C{(r+a)(r+b)}=\frac C{b-a}\left(\frac1{r+a}-\frac1{r+b}\right),\quad a\ne b.$$

For a shift of one: $\displaystyle\sum_{r=1}^{n}[f(r)-f(r+1)]=f(1)-f(n+1)$.

For a shift of two: $\displaystyle\sum_{r=1}^{n}[f(r)-f(r+2)]=f(1)+f(2)-f(n+1)-f(n+2)$.

For a general positive integer shift $k$, the first $k$ positive and last $k$ negative boundary terms remain (with overlap cancelling for short sums). Write enough actual terms to show cancellation on the exam.

For three adjacent factors, try

$$\frac1{(r+a)(r+a+1)}-\frac1{(r+a+1)(r+a+2)}=\frac2{(r+a)(r+a+1)(r+a+2)}.$$

### 4. Convergence and accuracy

$$S_\infty=\lim_{n\to\infty}S_n,\qquad R_n=S_\infty-S_n=\sum_{r=n+1}^{\infty}u_r.$$

Use a finite limit of $S_n$ to justify convergence. The condition $u_n\to0$ alone is not sufficient. Solve $|R_n|<\varepsilon$ for a strict error tolerance $\varepsilon>0$; check the least integer and the preceding one.

::: {.keybox title="Final examination checklist"}
Can you identify a general term without a supplied sigma expression? Can you use Hence without starting again? Can you show the first and last pairs or triples that cancel? Can you retain a finite remainder until you have proved convergence? Can you justify a strict inequality exactly?
:::

---

## Teacher solutions

The following answers show the essential working. Equivalent algebraic forms are valid unless a particular form is requested. In a method-of-differences question, a correct final expression must be supported by appropriate cancellation. In short sums, overlapping boundary terms cancel; displayed expansions with ellipses illustrate the general sufficiently long case. Suggested exam marks are for the original mixed questions only.

---

### Solutions 3.1 — Standard summation formulae

**Stop and Think.** **B.** Expand $(r+2)^2=r^2+4r+4$ before adding.

#### Your Turn solutions

**YT 3.1.1.** $S_n=\dfrac{3n(n+1)(2n+1)}6+n(n+1)-4n=\boxed{\dfrac{n(2n^2+5n-5)}2}$.

**YT 3.1.2.** Expand $r^2+3r$. Then $S_n=\dfrac{n(n+1)}6[(2n+1)+9]=\dfrac{n(n+1)(n+5)}3$, as required.

#### Practice solutions

**3.1.1.** $S_n=\dfrac{5n(n+1)}2-2n=\boxed{\dfrac{n(5n+1)}2}$.

**3.1.2.** $S_n=\dfrac n6[2(n+1)(2n+1)-15(n+1)+24]=\dfrac{n(4n^2-9n+11)}6$.

**3.1.3.** $r^2(r+2)=r^3+2r^2$. Thus $S_n=\dfrac{n(n+1)}{12}[3n(n+1)+4(2n+1)]=\boxed{\dfrac{n(n+1)(3n^2+11n+4)}{12}}$.

**3.1.4.** The expansion is $2r^2-r-3$; the linear term was omitted. $S_n=\dfrac n6[2(n+1)(2n+1)-3(n+1)-18]=\boxed{\dfrac{n(4n^2+3n-19)}6}$.

**3.1.5.** Expanding gives $r^3+3r^2+2r$. Substitution yields $\dfrac{n(n+1)}4[n(n+1)+2(2n+1)+4]=\dfrac{n(n+1)}4(n+2)(n+3)$, as required.

**3.1.6.** $S_n=\dfrac a2 n^2+(\dfrac a2+4)n$. Comparing coefficients gives $\dfrac a2=3$, hence $\boxed{a=6}$. The coefficient of $n$ is then $3+4=7$, as required.

**3.1.7.** $S_n=\dfrac{n(n+1)(2n+1)}6-\dfrac{n(n+1)}2=\dfrac{n(n-1)(n+1)}3$. It increases for $n\ge1$ (new terms are positive for $r\ge2$). $S_6=70$, $S_7=112$, so $\boxed{n=7}$.

---

### Solutions 3.2 — Recognising patterns in series

**Stop and Think.** There are $n$ groups, each equal to $(3r-2)^2+(3r-1)^2-(3r)^2$ for $1\le r\le n$.

#### Your Turn solutions

**YT 3.2.1.** The general term is $(2r+1)^2=4r^2+4r+1$. Hence $S_n=\dfrac{2n(n+1)(2n+1)}3+2n(n+1)+n=\boxed{\dfrac{n(4n^2+12n+11)}3}$.

**YT 3.2.2.** Group the terms. $(3r-2)^2+(3r-1)^2-(3r)^2=9r^2-18r+5$. Thus $S=\dfrac{9n(n+1)(2n+1)}6-9n(n+1)+5n=\boxed{\dfrac{n(6n^2-9n-5)}2}$.

#### Practice solutions

**3.2.1.** $S=\sum_{r=1}^{n}(2r)^3=8\cdot\dfrac{n^2(n+1)^2}4=\boxed{2n^2(n+1)^2}$.

**3.2.2.** Use $(4r-1)^2=16r^2-8r+1$. Substituting gives $\dfrac{8n(n+1)(2n+1)}3-4n(n+1)+n=\dfrac{n(16n^2+12n-1)}3$.

**3.2.3.** Group into $50$ pairs: $(2r-1)^2-(2r)^2=1-4r$. The sum of $n$ pairs is $n-2n(n+1)=-n(2n+1)$. For $n=50$, $\boxed{-5050}$.

**3.2.4.** The $r$th group is $3r-3$. Thus $S=\dfrac{3n(n+1)}2-3n=\boxed{\dfrac{3n(n-1)}2}$.

**3.2.5.** Subtract cubes of multiples of 3: $\dfrac{9n^2(3n+1)^2}4-\dfrac{27n^2(n+1)^2}4=\boxed{\dfrac{9n^2(3n^2-1)}2}$.

**3.2.6.** $3N+1=31$, so $N=10$. Summing $(3r+1)^2=9r^2+6r+1$ gives $\dfrac{N(6N^2+15N+11)}2$; at $N=10$ this is $\boxed{3805}$.

**3.2.7.** Each pair is $4r-1$, so the sum is $2n(n+1)-n=n(2n+1)$. The other factor $2n+1$ is an integer, proving divisibility.

---

### Solutions 3.3 — Summations with different limits

**Stop and Think.** **B.** The sum before the first included term ends at $2n-1$. There are $2n+1$ required terms.

#### Your Turn solutions

**YT 3.3.1.** $F(k)=\dfrac{k(k+1)(k+2)}3$. Therefore $F(15)-F(5)=1360-70=\boxed{1290}$.

**YT 3.3.2.** $F(2n)-F(n)=\dfrac{2n(2n+1)(4n+1)-n(n+1)(2n+1)}6=\boxed{\dfrac{n(2n+1)(7n+1)}6}$.

#### Practice solutions

**3.3.1.** $F(k)=\dfrac{k(k+1)(8k+1)}6$. Thus $F(12)-F(4)=2522-110=\boxed{2412}$.

**3.3.2.** There are $2n+1$ terms. Their first and last values are $2n-3,6n-3$, so the sum is $\dfrac{2n+1}{2}(8n-6)=\boxed{(2n+1)(4n-3)}$.

**3.3.3.** (a) $F(n)=\dfrac{n(n+1)}6[(2n+1)+3]=\dfrac{n(n+1)(n+2)}3$. (b) $$\begin{aligned}F(4n)-F(2n)&=\frac{4n(4n+1)(4n+2)-2n(2n+1)(2n+2)}3\\&=\boxed{\frac{4n(2n+1)(7n+1)}3}.\end{aligned}$$

**3.3.4.** The total from 1 to 10 is $\dfrac{10^2\cdot11^2}4=3025$. Subtract $1^3$ to obtain $\boxed{3024}$.

**3.3.5.** The indices are $0,1,\ldots,n$ so there are $n+1$ constants. The linear part contributes $n(n+1)$, since the term at zero is zero. Hence $S=\boxed{(n+1)(n+5)}$.

**3.3.6.** At $n=2$, the left side is $3^2+4^2=25$, whereas the right side is $2^2+4^2=20$. They are different sets of terms. Correct result: $F(2n)-F(n)=\boxed{\dfrac{n(2n+1)(7n+1)}6}$.

**3.3.7.** $\dfrac{m(m-1)(m+1)}3=330$, so $m^3-m=990$. $m=10$ satisfies it. Since each new term $m(m-1)$ is positive for $m\ge2$, the partial sums are strictly increasing after $m=1$. Thus $\boxed{m=10}$.

---

### Solutions 3.4 — Method of differences

**Stop and Think.** Three of each sign. The remaining negative terms are $-g(n+1),-g(n+2),-g(n+3)$.

#### Your Turn solutions

**YT 3.4.1.** $3[\dfrac1{r+3}-\dfrac1{r+4}]$. The sum is $3[(\dfrac14-\dfrac15)+\cdots+(\dfrac1{n+3}-\dfrac1{n+4})]$. Interior terms cancel, giving $\boxed{\dfrac34-\dfrac3{n+4}}$.

**YT 3.4.2.** The summand is $3[\dfrac1r-\dfrac1{r+2}]$. Expanding gives $3[(1-\dfrac13)+(\dfrac12-\dfrac14)+\cdots+(\dfrac1{n-1}-\dfrac1{n+1})+(\dfrac1n-\dfrac1{n+2})]$. Cancel the common denominators $3$ to $n$ when present to obtain the given expression.

#### Practice solutions

**3.4.1.** $5[(1-\dfrac12)+(\dfrac12-\dfrac13)+\cdots+(\dfrac1n-\dfrac1{n+1})]=\boxed{5-\dfrac5{n+1}}$.

**3.4.2.** The summand equals $4[\dfrac1{r-1}-\dfrac1{r+1}]$. The first positive terms have denominators 2 and 3; the last negative terms have denominators $n,n+1$. Writing $4[(\dfrac12-\dfrac14)+(\dfrac13-\dfrac15)+\cdots+(\dfrac1{n-2}-\dfrac1n)+(\dfrac1{n-1}-\dfrac1{n+1})]$ for sufficiently large $n$ shows the cancellation. The result also holds for $n=3,4$ by substitution.

**3.4.3.** $\dfrac32[\dfrac1{2r+1}-\dfrac1{2r+3}]$. The sum is $\dfrac32[(\dfrac13-\dfrac15)+\cdots+(\dfrac1{2n+1}-\dfrac1{2n+3})]=\boxed{\dfrac12-\dfrac3{2(2n+3)}}$.

**3.4.4.** Use $3[\dfrac1{r+1}-\dfrac1{r+3}]$. The positive denominators are 5 to 11 and negative denominators 7 to 13. After cancellation, $3(\dfrac15+\dfrac16-\dfrac1{12}-\dfrac1{13})=\boxed{\dfrac{161}{260}}$.

**3.4.5.** The summand is $\dfrac k2[\dfrac1r-\dfrac1{r+2}]$. The partial sum is $\dfrac k2(1+\dfrac12-\dfrac1{n+1}-\dfrac1{n+2})$. Comparing constants or using $n=1$ gives $\boxed{k=4}$. Substitution gives exactly the stated result.

**3.4.6.** The missing terms are $+h(2)$ and $-h(n+1)$. The positive list runs from $h(1)$ to $h(n)$; the negative list runs from $h(3)$ to $h(n+2)$. Thus $\boxed{h(1)+h(2)-h(n+1)-h(n+2)}$.

**3.4.7.** The sum is $2[(\dfrac1{n+1}-\dfrac1{n+2})+\cdots+(\dfrac1{2n}-\dfrac1{2n+1})]$. It becomes $2(\dfrac1{n+1}-\dfrac1{2n+1})=\boxed{\dfrac{2n}{(n+1)(2n+1)}}$.

---

### Solutions 3.5 — More advanced method of differences

**Stop and Think.** The numerator after combining is $(r+3)-(r+1)=2$, so $\boxed{K=2}$.

#### Your Turn solutions

**YT 3.5.1.** The summand is $2[\dfrac1{(r+1)(r+2)}-\dfrac1{(r+2)(r+3)}]$. Summing $2[(\dfrac1{2\cdot3}-\dfrac1{3\cdot4})+\cdots+(\dfrac1{(n+1)(n+2)}-\dfrac1{(n+2)(n+3)})]$ gives $\boxed{\dfrac13-\dfrac2{(n+2)(n+3)}}$.

**YT 3.5.2.** Coefficients from $r=-1,-2,-3$ are $\dfrac32,-1,-\dfrac12$. Regroup as $\dfrac32(\dfrac1{r+1}-\dfrac1{r+2})+\dfrac12(\dfrac1{r+2}-\dfrac1{r+3})$. The two adjacent differences sum to $\dfrac32(\dfrac12-\dfrac1{n+2})+\dfrac12(\dfrac13-\dfrac1{n+3})=\boxed{\dfrac{11}{12}-\dfrac3{2(n+2)}-\dfrac1{2(n+3)}}$.

#### Practice solutions

**3.5.1.** The summand is $3[\dfrac1{(r+3)(r+4)}-\dfrac1{(r+4)(r+5)}]$. The first pair is $3(\dfrac1{4\cdot5}-\dfrac1{5\cdot6})$ and the last is $3(\dfrac1{(n+3)(n+4)}-\dfrac1{(n+4)(n+5)})$. All interior terms cancel. Result: $\boxed{\dfrac3{20}-\dfrac3{(n+4)(n+5)}}$.

**3.5.2.** (a) The combined numerator is $(r+2)(r+3)-r(r+1)=4r+6$. (b) Write $[f(1)-f(3)]+[f(2)-f(4)]+\cdots+[f(n-1)-f(n+1)]+[f(n)-f(n+2)]$. The result, including $n=1$ by overlap, is $f(1)+f(2)-f(n+1)-f(n+2)=\boxed{\dfrac23-\dfrac1{(n+1)(n+2)}-\dfrac1{(n+2)(n+3)}}$.

**3.5.3.** The coefficients are $\dfrac52,-3,\dfrac12$. Regroup as $\dfrac52(\dfrac1{r+1}-\dfrac1{r+2})-\dfrac12(\dfrac1{r+2}-\dfrac1{r+3})$. The two sums telescope to $\dfrac52(\dfrac12-\dfrac1{n+2})-\dfrac12(\dfrac13-\dfrac1{n+3})$. Therefore $\boxed{S_n=\dfrac{13}{12}-\dfrac5{2(n+2)}+\dfrac1{2(n+3)}}$.

**3.5.4.** Group $[\dfrac1{r+2}-\dfrac1{r+4}]+[\dfrac1{r+3}-\dfrac1{r+4}]$. The first group runs from $(\dfrac13-\dfrac15)+(\dfrac14-\dfrac16)$ to $(\dfrac1{n+1}-\dfrac1{n+3})+(\dfrac1{n+2}-\dfrac1{n+4})$; the second from $(\dfrac14-\dfrac15)$ to $(\dfrac1{n+3}-\dfrac1{n+4})$. The remaining terms are $\dfrac13+\dfrac14-\dfrac1{n+3}-\dfrac1{n+4}$ and $\dfrac14-\dfrac1{n+4}$. Adding gives the required expression.

**3.5.5.** Rationalise to obtain $\sqrt{r+1}-\sqrt r$. Then $(\sqrt3-\sqrt2)+(\sqrt4-\sqrt3)+\cdots+(\sqrt{n+1}-\sqrt n)=\boxed{\sqrt{n+1}-\sqrt2}$.

**3.5.6.** $\dfrac14[\dfrac1{2r+1}-\dfrac1{2r+5}]$. Since $2(r+2)+1=2r+5$, the shift is 2. Write the first pairs $(\dfrac13-\dfrac17)+(\dfrac15-\dfrac19)$ and the last pairs $(\dfrac1{2n-1}-\dfrac1{2n+3})+(\dfrac1{2n+1}-\dfrac1{2n+5})$. Cancel the overlap and restore the factor $\dfrac14$ to obtain $\boxed{\dfrac14(\dfrac13+\dfrac15-\dfrac1{2n+3}-\dfrac1{2n+5})}$.

**3.5.7.** (a) Factor $r(r+1)[(r+2)-(r-1)]=3r(r+1)$. (b) $\dfrac13[(g(1)-g(0))+(g(2)-g(1))+\cdots+(g(n)-g(n-1))]=\dfrac13(g(n)-g(0))=\boxed{\dfrac{n(n+1)(n+2)}3}$ since $g(0)=0$.

---

### Solutions 3.6 — Convergence and remainders

**Stop and Think.** Yes. Divide numerator and denominator by $n$ to obtain $\dfrac{4+\frac1n}{1+\frac3n}\to4$. Hence $\boxed{S_\infty=4}$.

#### Your Turn solutions

**YT 3.6.1.** Decompose as $4(\dfrac1r-\dfrac1{r+2})$. Two terms remain at each end, so $S_n=6-\dfrac4{n+1}-\dfrac4{n+2}$. The last two fractions tend to zero, hence $\boxed{S_\infty=6}$ and $\boxed{R_n=\dfrac4{n+1}+\dfrac4{n+2}}$.

**YT 3.6.2.** $R_n<\dfrac1{500}$ iff $(n+2)(n+3)>1000$. At $n=29$ the product is 992; at $n=30$ it is 1056. The product increases for positive $n$, so $\boxed{n=30}$.

#### Practice solutions

**3.6.1.** $S_n=7[(\dfrac14-\dfrac15)+\cdots+(\dfrac1{n+3}-\dfrac1{n+4})]=\dfrac74-\dfrac7{n+4}$. The fraction tends to zero; $\boxed{S_\infty=\dfrac74}$.

**3.6.2.** $S_n=A(\dfrac15-\dfrac1{n+5})$, hence its limit is $\dfrac A5$. Equate to $\dfrac95$: $\boxed{A=9}$.

**3.6.3.** From $r=n+1$ to $r=N$ the sum is $6(\dfrac1{n+2}-\dfrac1{N+2})$. Letting $N\to\infty$ gives $\boxed{\dfrac6{n+2}}$.

**3.6.4.** $S_\infty=\dfrac54$, so $R_n=\dfrac5{n+4}$. Solve $\dfrac5{n+4}<\dfrac1{200}$: $n+4>1000$, or $n>996$. Least integer: $\boxed{997}$.

**3.6.5.** The finite sum is $-4(1-\dfrac1{n+1})=-4+\dfrac4{n+1}$. Thus $S_\infty=-4$ and $R_n=-\dfrac4{n+1}$. Its magnitude is $\dfrac4{n+1}<\dfrac1{50}$ iff $n>199$. Answer: $\boxed{S_\infty=-4,\ n=200}$.

**3.6.6.** The finite sum is $f(1)-f(n+1)=\dfrac23-\dfrac{2(n+1)}{n+3}$. Since the ratio tends to 2, the finite limit is $\boxed{-\dfrac43}$.

**3.6.7.** (a) $u_r=3[\dfrac1{(r+1)(r+2)}-\dfrac1{(r+2)(r+3)}]$. Expanding first and last pairs leaves $3[\dfrac1{2\cdot3}-\dfrac1{(n+2)(n+3)}]$, as required. (b) $S_\infty=\dfrac12$, so $R_n=\dfrac3{(n+2)(n+3)}$. For $n>0$, $(n+2)(n+3)=n^2+5n+6>n^2$. Taking reciprocals gives $0<R_n<\dfrac3{n^2}$.

---

### Solutions 3.7 — Mixed examination problems

**Stop and Think.** Use the identity to express $S_n$ as a difference sum; write the first two and last two terms and cancel the overlap; take the limit of the resulting finite expression, provided it is finite.

#### Your Turn solutions

**YT 3.7.1.** (a) The general term is $(3r-2)^3=27r^3-54r^2+36r-8$. Substitute the standard formulae and factorise to get $F(n)=\boxed{\dfrac{n(3n-1)(9n^2-3n-4)}4}$. (b) $F(2n)-F(n)=\boxed{\dfrac{n(9n-1)(45n^2-9n-4)}4}$.

**YT 3.7.2.** Write $u_r=6[\dfrac1{(r+2)(r+3)}-\dfrac1{(r+3)(r+4)}]$. First and last pairs give $S_n=\dfrac12-\dfrac6{(n+3)(n+4)}$. Thus $S_\infty=\dfrac12$. The remainder condition is $(n+3)(n+4)>600$. At $n=21$ equality holds; at $n=22$ the product is 650. The product increases, hence $\boxed{n=22}$.

#### Practice solutions

**3.7.1.** (a) General term $(3r-1)(3r+1)=9r^2-1$. Then $F(n)=\dfrac{9n(n+1)(2n+1)}6-n=\boxed{\dfrac{n(6n^2+9n+1)}2}$. (b) $F(2n)-F(n)=\boxed{\dfrac{n(42n^2+27n+1)}2}$. **Suggested marks [6]:** (a) 1 general term, 1 expansion and formula substitution, 1 intermediate simplification, 1 correct final expression; (b) 1 correct use of difference of sums, 1 correct result.

**3.7.2.** (a) Group into triples. Expand $(3r-2)^3+(3r-1)^3-(3r)^3=27r^3-81r^2+45r-9$. Hence $T_n=\dfrac{27n^2(n+1)^2}4-\dfrac{81n(n+1)(2n+1)}6+\dfrac{45n(n+1)}2-9n$. Taking out $\dfrac{9n}{4}$ and simplifying gives $\dfrac{9n^2(3n^2-6n-5)}4$. (b) The sign depends on $3n^2-6n-5$. At $n=1,2$ it is negative; at $n=3$ it is positive. Thus $\boxed{n=3}$. **Suggested marks [6]:** (a) 1 grouping, 1 correct expansion, 1 formula substitution, 1 proof of stated result; (b) 1 correct sign condition, 1 least integer.

**3.7.3.** (a) Clearing denominators and setting $r=-1,-2,-3$ gives coefficients $\dfrac52,-1,-\dfrac32$. (b) Write $\dfrac52(\dfrac1{r+1}-\dfrac1{r+2})+\dfrac32(\dfrac1{r+2}-\dfrac1{r+3})$. The first group expands from $(\dfrac12-\dfrac13)$ to $(\dfrac1{n+1}-\dfrac1{n+2})$, and the second from $(\dfrac13-\dfrac14)$ to $(\dfrac1{n+2}-\dfrac1{n+3})$. Cancel each to obtain $\boxed{S_n=\dfrac74-\dfrac5{2(n+2)}-\dfrac3{2(n+3)}}$. (c) Both fractions tend to zero, so $S_\infty=\dfrac74$. The remainder $\dfrac5{2(n+2)}+\dfrac3{2(n+3)}<\dfrac5{2n}+\dfrac3{2n}=\dfrac4n$ since $n>0$. **Suggested marks [9]:** (a) 1 decomposition method, 2 correct coefficients; (b) 1 grouping, 1 evidence of cancellation, 1 finite sum; (c) 1 limit, 1 exact tail, 1 valid bound.

**3.7.4.** (a) The summand equals $5(\dfrac1{r+1}-\dfrac1{r+4})$. For a sufficiently long sum, the first three pairs have denominators $(3,6),(4,7),(5,8)$ and the last three $(n,n+3),(n+1,n+4),(n+2,n+5)$. Cancelling the overlap yields $\boxed{U_n=\dfrac{47}{12}-\dfrac5{n+3}-\dfrac5{n+4}-\dfrac5{n+5}}$, valid also for small $n$ by overlap. (b) All three variable fractions tend to zero; limit $\dfrac{47}{12}$. (c) Each remaining positive fraction is at most $\dfrac5{n+3}$, and two are strictly smaller. The sum is strictly less than $\dfrac{15}{n+3}$. **Suggested marks [7]:** (a) 1 decomposition method, 1 correct coefficient, 1 boundary cancellation, 1 result; (b) 1 limit; (c) 1 tail, 1 proof.

**3.7.5.** (a) Expand $4r^2+8r+3$. The sum is $\dfrac{4n(n+1)(2n+1)}6+4n(n+1)+3n=\boxed{\dfrac{n(4n^2+18n+23)}3}$. (b) $\dfrac1{u_r}=\dfrac12[\dfrac1{2r+1}-\dfrac1{2r+3}]$. The finite sum is $\dfrac12[(\dfrac13-\dfrac15)+\cdots+(\dfrac1{2n+1}-\dfrac1{2n+3})]=\boxed{\dfrac16-\dfrac1{2(2n+3)}}$. It tends to $\boxed{\dfrac16}$. **Suggested marks [7]:** (a) 1 expansion, 1 substitution, 1 result; (b) 1 decomposition, 1 cancellation, 1 finite sum, 1 limit.

**3.7.6.** (a) $S_0=0$, so for $r\ge1$, $u_r=S_r-S_{r-1}=\dfrac5{(r+1)(r+2)}-\dfrac5{(r+2)(r+3)}=\boxed{\dfrac{10}{(r+1)(r+2)(r+3)}}$. (b) $S_\infty=\dfrac56$. (c) $R_n=\dfrac5{(n+2)(n+3)}<\dfrac1{100}$ iff $(n+2)(n+3)>500$. At $n=19$ the product is 462, at $n=20$ it is 506; the product is increasing, so $\boxed{n=20}$. **Suggested marks [7]:** (a) 1 difference of partial sums, 1 common denominator, 1 result; (b) 1 limit; (c) 1 error expression, 1 correct inequality, 1 least integer.

**3.7.7.** (a) The numerator is $(r+2)(r+3)-r(r+5)=6$. (b) Expand $[f(3)-f(1)]+[f(4)-f(2)]+\cdots+[f(n+1)-f(n-1)]+[f(n+2)-f(n)]$. For short sums the overlapping boundary terms also cancel. The result is $f(n+1)+f(n+2)-f(1)-f(2)=\boxed{\dfrac{n+1}{n+4}+\dfrac{n+2}{n+5}-\dfrac{13}{20}}$. (c) Each variable fraction tends to 1, so the sum to infinity is $2-\dfrac{13}{20}=\boxed{\dfrac{27}{20}}$. **Suggested marks [6]:** (a) 1 common denominator, 1 identity; (b) 1 substitution, 1 boundary terms, 1 correct expression; (c) 1 limit.

**3.7.8.** (a) The summand is $\dfrac A2[\dfrac1{r+1}-\dfrac1{r+3}]$. Cancellation leaves $S_n=\dfrac A2(\dfrac12+\dfrac13-\dfrac1{n+2}-\dfrac1{n+3})$. The limit $\dfrac{5A}{12}=\dfrac52$ implies $\boxed{A=6}$. (b) Now $S_m=\dfrac52-\dfrac3{m+2}-\dfrac3{m+3}$. Equate this to $\dfrac{95}{56}$, so $\dfrac3{m+2}+\dfrac3{m+3}=\dfrac{45}{56}$. Clearing positive denominators gives $56(2m+5)=15(m+2)(m+3)$, or $(m-5)(15m+38)=0$. Only $\boxed{m=5}$ is a positive integer. **Suggested marks [7]:** (a) 1 decomposition, 1 cancellation, 1 limit, 1 value of $A$; (b) 1 correct finite expression/equation, 1 correct equation or solution method, 1 unique positive integer.
