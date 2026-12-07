# Probability Generating Functions

**Maths4U Arena | Cambridge Further Mathematics 9231 | Paper 4, Section 4.5 | 2026–2027**

Original student-facing teaching notes. The eight lessons cover the official syllabus and relevant applications from the supplied Chapter 12 (pp. 280–304). Formulae for mean and variance appear in MF19 p. 39. Standard PGFs and the product rule need to be understood and applied. All examples are original; these are not official Cambridge teaching notes.

# 1. Introduction to probability generating functions

**Core | 25–35 minutes**  
**Learning objectives:** Construct a PGF from a probability distribution, read the support and probabilities, determine missing constants and check validity.

## Key idea — a distribution encoded in a function

For a non-negative integer-valued random variable $X$, its probability generating function (PGF) is

$$G_X(t)=E(t^X)=\sum_{r=0}^{\infty}P(X=r)t^r.$$

The sum is finite when only finitely many outcomes are possible. The variable $t$ is a dummy variable: it is not an observed value of $X$. The power records the outcome; its coefficient records the probability. We write $[t^r]G_X(t)$ for the coefficient of $t^r$ in the expansion of $G_X$.

![One distribution, two representations](PGF_9231_Codex/assets/01-coefficients.svg)

### Worked example 1 — Build and read a PGF

A delivery locker receives 0, 1, 2 or 4 parcels during a short interval with respective probabilities $0.15,0.35,0.30,0.20$. Let $X$ be the number of parcels.

**Step 1.** Attach a power $t^r$ to each probability.

$$G_X(t)=0.15+0.35t+0.30t^2+0.20t^4.$$

**Step 2.** Read probabilities directly: $P(X=3)=0$ (no $t^3$ term); $P(X\ge2)=0.30+0.20=0.50$. The support is $\{0,1,2,4\}$.

## Normalisation and validity

Since total probability is 1, $G_X(1)=1$. For a non-negative integer-valued variable, $G_X(0)=P(X=0)$. A valid PGF must have non-negative coefficients and coefficients summing to 1. Checking $G(1)$ alone does not establish validity.

### Worked example 2 — Find a normalising constant

A game has PGF $G_X(t)=k(2+3t+5t^3)$. Find $k$ and $P(X>1)$.

Set $t=1$: $10k=1$, so $k=1/10$. The only outcome above 1 is 3; hence $P(X>1)=5k=1/2$.

### Worked example 3 — A missing coefficient

Suppose $G_X(t)=a+0.4t+0.1t^2+0.2t^5$. Find $a$ and $P(1<X\le 5)$.

The coefficients sum to 1, so $a=0.3$. The required event consists of outcomes 2 and 5, giving $0.1+0.2=0.3$.

## Stop & Think

Is $(2+2t-t^2)/3$ a valid PGF? **Reveal:** No. It equals 1 at $t=1$ but has a negative coefficient for outcome 2.

## Your Turn

1. Construct $G_X(t)$ for $P(X=0)=1/4, P(X=2)=1/2, P(X=5)=1/4$. **Hint:** use the outcome as the exponent. **Answer:** $(1+2t^2+t^5)/4$.
2. $G_Y(t)=k(1+2t+4t^4)$. Find $k$ and $P(Y\ge2)$. **Hint:** evaluate at 1. **Answer:** $k=1/7$; $P(Y\ge2)=4/7$.
3. $G_Z(t)=0.2+0.5t^2+0.3t^6$. Find $P(Z=1)$ and $P(Z<6)$. **Answer:** $0$; $0.7$.

**Common mistake:** $P(X=2)$ is not $G_X(2)$. It is the coefficient of $t^2$.

**Exam tip:** If a PGF is not expanded, find a suitable expansion before reading the probabilities. Always check the support first.

**Exit check:** I can construct a PGF, read its coefficients and check normalisation and non-negativity.


# 2. PGFs of standard distributions

**Core | 40–50 minutes**  
**Learning objectives:** Recognise and derive the four syllabus PGFs; identify the support and distinguish the two geometric counting conventions.

Let $q=1-p$. The following standard forms are not supplied as PGFs in MF19; understand their derivations rather than memorising them without context.

| Distribution | Support | PGF |
|---|---|---|
| Discrete uniform on $1,\ldots,n$ | $1,\ldots,n$ | $\dfrac{t(1-t^n)}{n(1-t)}$ |
| $\mathrm{Bin}(n,p)$ | $0,\ldots,n$ | $(q+pt)^n$ |
| $\mathrm{Geo}(p)$ (trials to first success) | $1,2,\ldots$ | $\dfrac{pt}{1-qt}$ |
| $\mathrm{Po}(\lambda)$ | $0,1,\ldots$ | $e^{\lambda(t-1)}$ |

## Discrete uniform — a finite geometric series

For equally likely integers $a,a+1,\ldots,b$, let $n=b-a+1$. Then

$$G_X(t)=\frac{t^a}{n}(1+t+\cdots+t^{n-1})=\frac{t^a(1-t^n)}{n(1-t)}.$$

At $t=1$, use the original sum or the limit; the apparent $0/0$ is removable.

### Worked example 1 — A non-standard die

A fair four-sided die is labelled 3, 4, 5, 6. Find its PGF in closed form.

$$G_X(t)=\frac{t^3+t^4+t^5+t^6}{4}=\frac{t^3(1-t^4)}{4(1-t)}.$$

If the faces are not consecutive, sum their individual powers; do not blindly use the consecutive-uniform formula.

## Binomial — a binomial expansion

If $X\sim\mathrm{Bin}(n,p)$, then

$$G_X(t)=\sum_{r=0}^n\binom nr q^{n-r}(pt)^r=(q+pt)^n.$$

A single Bernoulli trial has PGF $q+pt$; repeated independent trials multiply these factors.

## Geometric — an infinite geometric series

If $X$ counts independent trials up to and including the first success,

$$G_X(t)=pt+pqt^2+pq^2t^3+\cdots=\frac{pt}{1-qt}.$$

The geometric series converges when $|qt|<1$; for $0<p\le1$ it includes $t=1$. If $F=X-1$ counts failures before the first success, then $G_F(t)=p/(1-qt)$.

### Worked example 2 — Identify the convention

A sensor independently detects a signal with probability $0.3$ per scan. Let $X$ be the number of scans up to detection and $F$ the number of unsuccessful scans.

$$G_X(t)=\frac{0.3t}{1-0.7t},\qquad G_F(t)=\frac{0.3}{1-0.7t}.$$

The former has no constant term, because at least one scan occurs; the latter has constant term $0.3$.

## Poisson — the exponential series

For $X\sim\mathrm{Po}(\lambda)$,

$$G_X(t)=e^{-\lambda}\sum_{r=0}^{\infty}\frac{(\lambda t)^r}{r!}=e^{-\lambda}e^{\lambda t}=e^{\lambda(t-1)}.$$

### Worked example 3 — Recognise a distribution

Given $G_Y(t)=(0.65+0.35t)^7$, identify $Y$. Compare the PGF to $(q+pt)^n$: $Y\sim\mathrm{Bin}(7,0.35)$. Similarly, $e^{2.4t-2.4}$ is the PGF of $\mathrm{Po}(2.4)$.

## Stop & Think

Which is the PGF for the number of failures before success with probability $1/5$: $t/(5-4t)$ or $1/(5-4t)$? **Reveal:** the second; zero failures is possible.

## Your Turn

1. Find a closed form for a fair integer chosen from $0,1,2,3,4$. **Answer:** $(1-t^5)/(5(1-t))$, with value 1 at $t=1$.
2. Four independent items each pass a check with probability $0.8$. Construct the PGF of the number passing. **Answer:** $(0.2+0.8t)^4$.
3. Derive the PGF of $\mathrm{Po}(3)$. **Answer:** $e^{-3}\sum_{r\ge0}(3t)^r/r!=e^{3(t-1)}$.
4. Identify the distribution with PGF $2t/(5-3t)$. **Answer:** $\mathrm{Geo}(2/5)$.

**Common mistake:** Forgetting the leading $t$ for trials to first success or using $p$ in place of $q$ as the geometric ratio.

**Exam tip:** For a 'show that' question, start from the probability mass function and use the appropriate series; simply quoting the result may not earn the method marks.


# 3. Recovering probabilities from PGFs

**Core | 45–60 minutes**  
**Learning objectives:** Extract exact and cumulative probabilities; choose between binomial, geometric, exponential and partial-fraction expansions; handle gaps in the support.

## Key idea — extract a coefficient, not a function value

$$P(X=r)=[t^r]G_X(t).$$

For a PGF analytic at zero, an alternative is $P(X=r)=G_X^{(r)}(0)/r!$. Usually expanding only the terms needed is shorter. Do not differentiate a high-order polynomial repeatedly if the coefficient can be read directly. If negative powers occur, use Laurent coefficients or first shift a bounded-below support to non-negative values (Lesson 6).

| Form | Efficient method |
|---|---|
| Expanded polynomial | Read the required coefficient |
| $(a+bt)^n$ | Binomial coefficient |
| $A/(1-bt)$ | Geometric series |
| $A/(1-bt)^m$ | Negative integer binomial expansion |
| $Ae^{bt}$ | Exponential series |
| Rational product | Multiply truncated series or use partial fractions |
| $A(t)/(1-bt^k)$ | Expand in powers of $t^k$; track support |

### Worked example 1 — Negative binomial expansion as an algebraic tool

Given $G_X(t)=4/(3-t)^2$, find $P(X=3)$ and $P(X\le1)$.

$$G_X(t)=\frac49(1-t/3)^{-2}=\frac49\left(1+\frac{2t}{3}+\frac{3t^2}{9}+\frac{4t^3}{27}+\cdots\right).$$

Thus $P(X=3)=16/243$ and $P(X\le1)=4/9+8/27=20/27$. In general, $[t^r](1-at)^{-m}=\binom{m+r-1}{r}a^r$ for positive integer $m$.

### Worked example 2 — Polynomial times exponential

Suppose $G_X(t)=(1+t)e^{2(t-1)}/2$. Find $P(X=2)$.

Only terms up to degree 2 are needed:

$$G_X(t)=\frac{e^{-2}}2(1+t)(1+2t+2t^2+\cdots).$$

The coefficient of $t^2$ is $e^{-2}(2+2)/2=2e^{-2}$. No higher term contributes.

### Worked example 3 — Partial fractions

Let $G_X(t)=3/((2-t)(4-t))$. This has $G_X(1)=1$. Find $P(X=r)$ for $r\ge0$.

Write

$$G_X(t)=\frac{3/2}{2-t}-\frac{3/2}{4-t}=
\frac{3/4}{1-t/2}-\frac{3/8}{1-t/4}.$$

Expand each term separately:

$$P(X=r)=\frac34\left(\frac12\right)^r-\frac38\left(\frac14\right)^r.$$

For example, $P(X=2)=21/128$. Although one partial-fraction term has a minus sign, the combined coefficients are non-negative.

### Worked example 4 — Odd and even powers

Let $G_X(t)=(t+t^2)/(3-t^2)$. Then

$$G_X(t)=\frac13(t+t^2)\sum_{j=0}^{\infty}(t^2/3)^j.$$

Hence $P(X=2j+1)=P(X=2j+2)=3^{-(j+1)}$ for $j\ge0$. In particular $P(X=5)=1/27$.

## Cumulative events

For non-negative $X$, $P(X\le r)=\sum_{j=0}^r[t^j]G_X(t)$, and $P(X\ge r)=1-P(X\le r-1)$. Use the complement when it is shorter.

## Stop & Think

Which is faster for $P(X=4)$ when $G(t)=(0.8+0.2t)^{10}$: four derivatives or a binomial coefficient? **Reveal:** the latter gives $\binom{10}{4}0.2^4 0.8^6$ directly.

## Your Turn

1. $G_X(t)=2/(5-3t)$. Find $P(X=2)$. **Answer:** $(2/5)(3/5)^2=18/125$.
2. $G_X(t)=(1+t^2)e^{t-1}/2$. Find $P(X=3)$. **Hint:** use terms of degrees 3 and 1 in the exponential. **Answer:** $7/(12e)$.
3. $G_X(t)=2/(4-t^2)\cdot 3/2=3/(4-t^2)$. Find $P(X=4)$ and $P(X=3)$. **Answer:** $3/64$ and $0$.
4. $G_X(t)=2/(3-t)$; find $P(X\ge3)$. **Answer:** $1/27$.

**Common mistake:** Expanding the denominator without first making its constant term 1, or forgetting a factor such as $e^{-\lambda}$.

**Exam tip:** Show the term or coefficient that generates the requested probability. For rational products, partial fractions are an option, not mandatory when a truncated product is shorter.


# 4. Expected value, variance and unknown parameters

**Core | 40–50 minutes**  
**Learning objectives:** Apply the MF19 identities, explain why they work, differentiate before substitution and solve inverse problems involving unknown probabilities.

## Key idea — differentiate, then evaluate at one

For finite first and second moments,

$$E(X)=G'_X(1),\qquad G''_X(1)=E[X(X-1)].$$

The second identity follows by differentiating $\sum p_rt^r$ twice; a term becomes $r(r-1)p_rt^{r-2}$. Therefore

$$E(X^2)=G''_X(1)+G'_X(1),$$

$$\operatorname{Var}(X)=G''_X(1)+G'_X(1)-[G'_X(1)]^2.$$

MF19 supplies the mean and variance formulae. It does not turn the second derivative alone into a variance.

### Worked example 1 — Polynomial and independent cross-check

Let $G_X(t)=0.2+0.3t+0.5t^3$.

$$G'_X(t)=0.3+1.5t^2,\quad G''_X(t)=3t.$$

At 1 these are $1.8$ and $3$. Thus $E(X)=1.8$ and $\operatorname{Var}(X)=3+1.8-1.8^2=1.56$.

Cross-check using the distribution: $E(X^2)=0.3+9(0.5)=4.8$; subtract $1.8^2$ to get $1.56$.

### Worked example 2 — Rational PGF

Let $G_Y(t)=3t/(5-2t)$. Differentiate before setting $t=1$:

$$G'_Y(t)=\frac{15}{(5-2t)^2},\quad G''_Y(t)=\frac{60}{(5-2t)^3}.$$

$$E(Y)=\frac53,\qquad \operatorname{Var}(Y)=\frac{20}{9}+\frac53-\frac{25}{9}=\frac{10}{9}.$$

### Worked example 3 — Recover three probabilities

Let $G_X(t)=a+bt+ct^2$, with $E(X)=0.9$ and $\operatorname{Var}(X)=0.49$. Find $a,b,c$.

Normalisation gives $a+b+c=1$. Also $G'_X(1)=b+2c=0.9$, and

$$G''_X(1)=0.49+0.9^2-0.9=0.4=2c.$$

Thus $c=0.2$, $b=0.5$, $a=0.3$. Verify all are non-negative and sum to 1.

### Worked example 4 — A proof for Poisson

If $G_X(t)=e^{\lambda(t-1)}$, then $G'_X(t)=\lambda G_X(t)$ and $G''_X(t)=\lambda^2G_X(t)$. Evaluating at 1 gives $\lambda$ and $\lambda^2$, so $E(X)=\lambda$ and $\operatorname{Var}(X)=\lambda$. This is a derivation using the PGF, not just a quotation of known moments.

## Stop & Think

A student obtains $G'(1)=2$ and $G''(1)=5$. Is the variance 5? **Reveal:** No, it is $5+2-4=3$.

## Your Turn

1. $G_X(t)=(1+2t+t^2)/4$. Find $E(X)$ and $\operatorname{Var}(X)$. **Answer:** $1$ and $1/2$.
2. $G_Y(t)=4/(5-t)$. Find its mean and variance using derivatives. **Answer:** $1/4$ and $5/16$.
3. $G_Z(t)=a+bt+ct^2$, $E(Z)=1.2$, $\operatorname{Var}(Z)=0.56$. Find the coefficients. **Answer:** $a=0.2,b=0.4,c=0.4$.
4. $G_W(t)=(0.75+0.25t)^8$. Prove using derivatives that its mean is 2 and variance is 1.5. **Answer:** $G'(1)=2,G''(1)=3.5$; variance $3.5+2-4=1.5$.

**Common mistake:** Substituting $t=1$ before differentiating turns the PGF into a constant and destroys the moment information.

**Exam tip:** If the instruction is 'using the PGF', show the relevant derivatives and their values at 1. A standard distribution formula alone does not demonstrate the required method.


# 5. Sums of independent random variables

**Core | 40–50 minutes**  
**Learning objectives:** Explain convolution, calculate a probability from the product PGF, identify closure of standard distributions and recover a missing summand.

## Key idea — independence allows multiplication

For independent integer-valued $X,Y$,

$$G_{X+Y}(t)=E(t^Xt^Y)=E(t^X)E(t^Y)=G_X(t)G_Y(t).$$

If $p_i=P(X=i)$ and $q_j=P(Y=j)$, the coefficient of $t^r$ in the product is $\sum_i p_iq_{r-i}$. Each product corresponds to an independent pair of outcomes with total $r$.

![Convolution pairs for a total of two](PGF_9231_Codex/assets/02-convolution.svg)

### Worked example 1 — Finite distributions

Let $G_X(t)=0.2+0.3t+0.5t^2$ and $G_Y(t)=0.6+0.4t$, with independence.

$$G_S(t)=(0.2+0.3t+0.5t^2)(0.6+0.4t)$$
$$=0.12+0.26t+0.42t^2+0.20t^3.$$

Thus $P(S=2)=0.3(0.4)+0.5(0.6)=0.42$. The two pairs are $(1,1)$ and $(2,0)$.

### Worked example 2 — Recognise the resulting law

If $X\sim\mathrm{Po}(1.5)$ and $Y\sim\mathrm{Po}(2.5)$ independently, then $G_S(t)=e^{4(t-1)}$, so $S\sim\mathrm{Po}(4)$. Likewise independent $\mathrm{Bin}(m,p)$ and $\mathrm{Bin}(n,p)$ sum to $\mathrm{Bin}(m+n,p)$. If the success probabilities differ, this binomial closure does not generally apply.

### Worked example 3 — Two different geometric distributions

Let independent $X\sim\mathrm{Geo}(1/2)$ and $Y\sim\mathrm{Geo}(1/4)$. Find $P(X+Y=4)$.

$$G_S(t)=\frac{t^2}{(2-t)(4-3t)}.$$

The coefficient of $t^4$ is the coefficient of $t^2$ in $1/((2-t)(4-3t))$. Expand each factor only to degree 2:

$$P(S=4)=\frac18\left(\frac14+\frac38+\frac9{16}\right)=\frac{19}{128}.$$

If a general formula is required, write $1/((2-t)(4-3t))=-1/[2(2-t)]+3/[2(4-3t)]$ and expand the two geometric series.

### Worked example 4 — Recover a summand

Suppose independent $X,Y$ satisfy $G_{X+Y}(t)=(0.7+0.3t)^6$ and $G_X(t)=(0.7+0.3t)^2$. Divide to obtain $G_Y(t)=(0.7+0.3t)^4$. Thus $Y\sim\mathrm{Bin}(4,0.3)$. Check that the quotient is a valid PGF; independence is essential.

## Moments of sums

Differentiate the product, using $G_X(1)=G_Y(1)=1$:

$$G'_S(1)=G'_X(1)+G'_Y(1),$$
$$G''_S(1)=G''_X(1)+2G'_X(1)G'_Y(1)+G''_Y(1).$$

Substitution into the variance formula cancels the cross term: $\operatorname{Var}(S)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ for independent variables. Expectations add even without independence.

## Stop & Think

If $X\sim\mathrm{Bin}(3,0.2)$ and $Y\sim\mathrm{Bin}(4,0.8)$ independently, is $X+Y\sim\mathrm{Bin}(7,0.5)$? **Reveal:** No; the individual success probabilities differ.

## Your Turn

1. $G_X=(1+t)/2$, $G_Y=(1+2t^2)/3$, independent. Find $P(X+Y=3)$. **Answer:** $1/3$.
2. Independent $X\sim\mathrm{Po}(2)$ and $Y\sim\mathrm{Po}(3)$. Use PGFs to identify $X+Y$ and find $P(X+Y=1)$. **Answer:** $\mathrm{Po}(5)$; $5e^{-5}$.
3. Independent $X\sim\mathrm{Bin}(2,1/2)$, $Y\sim\mathrm{Po}(1)$. Find $P(X+Y=1)$. **Answer:** $3/(4e)$.
4. $G_{X+Y}=(1+t)^3/8$, $G_X=(1+t)/2$, with independence. Find $G_Y$. **Answer:** $(1+t)^2/4$.

**Common mistake:** Adding the PGFs instead of multiplying; the resulting value at $t=1$ would be 2 rather than 1.

**Exam tip:** If asked only for the minimum possible sum or its probability, use the lowest non-zero powers and their coefficients; do not expand a large product unnecessarily.


# 6. Transformations and linear combinations

**Core application of PGFs | 35–45 minutes**  
**Learning objectives:** Construct PGFs after shifts, scaling and integer linear combinations; distinguish a transformed variable from independent copies; use signed powers correctly.

## Key idea — transform the powers, not the probabilities

For integers $a,b$, wherever the expectation exists,

$$G_{aX+b}(t)=E(t^{aX+b})=t^bG_X(t^a).$$

Shifting adds to every exponent; scaling multiplies every exponent. When $a=0$, the variable is constant $b$ and its generating function is $t^b$.

![Shift, stretch and reflect a distribution](PGF_9231_Codex/assets/03-transformations.svg)

### Worked example 1 — A scoring rule

Let $G_X(t)=(1+2t+t^2)/4$, and $Y=3X+2$. Then

$$G_Y(t)=t^2G_X(t^3)=\frac{t^2+2t^5+t^8}{4}.$$

So $P(Y=5)=1/2$ and $P(Y=6)=0$. The support is $\{2,5,8\}$.

### Worked example 2 — Negative values

Let $G_X(t)=(2+t+3t^2)/6$ and $Y=1-2X$. The transformed support is $\{1,-1,-3\}$ and

$$G_Y(t)=tG_X(t^{-2})=\frac{2t+t^{-1}+3t^{-3}}6.$$

Consequently $P(Y=-3)=1/2$. This is a generating function with negative powers (a Laurent polynomial). Do not evaluate it at zero or apply the ordinary Maclaurin coefficient rule there. Here $G_Y(1)=1$, and the mean/variance derivative identities remain valid at 1 because the moments exist.

### Worked example 3 — Linear combination of independent variables

Let independent $X\sim\mathrm{Bin}(2,1/2)$ and $Y\sim\mathrm{Geo}(1/3)$. Find the generating function of $W=2X+Y-1$.

$$G_W(t)=t^{-1}G_X(t^2)G_Y(t)=\frac{(1+t^2)^2}{4(3-2t)}.$$

The factor $t^{-1}$ cancels the leading $t$ from $G_Y(t)$. Thus $P(W=0)=1/12$. Although the transformation includes a negative shift, the resulting support is non-negative.

## General rule and independence

For mutually independent integer-valued variables $X_i$ and integer coefficients $a_i,c$,

$$G_{c+\sum_i a_iX_i}(t)=t^c\prod_iG_{X_i}(t^{a_i})$$

where defined. In particular $G_{X-Y}(t)=G_X(t)G_Y(t^{-1})$ for independent $X,Y$. If the support extends negatively, use coefficient reasoning where the Laurent series converges; at $t=1$ the required derivatives need finite moments. No advanced theory of complex generating functions is needed.

### Worked example 4 — Dependence trap

If $X$ is a fair Bernoulli variable, then $G_{2X}(t)=(1+t^2)/2$. For two independent copies, $G_{X_1+X_2}(t)=(1+2t+t^2)/4$. In the first case the probability of total 1 is 0, in the second it is $1/2$.

![Independent copies versus one doubled observation](PGF_9231_Codex/assets/04-copies.svg)

## Stop & Think

Is $G_{X-Y}=G_X/G_Y$? **Reveal:** No. Subtracting outcomes means replacing $t$ by $t^{-1}$ in the second generating function, with independence required for multiplication.

## Your Turn

1. $G_X=(1+3t)/4$. Find $G_{2X+3}$. **Answer:** $(t^3+3t^5)/4$.
2. $G_X=(1+2t+t^2)/4$. Find $G_{2-X}$. **Answer:** $(1+2t+t^2)/4$ (symmetry of this particular law).
3. Independent $G_X=(1+t)/2$ and $G_Y=(1+t^2)/2$. Find $G_{X-Y}$ and $P(X-Y=-1)$. **Answer:** $(1+t)(1+t^{-2})/4$; $1/4$.
4. $G_X=(2+t)/3$. Compare $G_{3X}$ and $G_{X_1+X_2+X_3}$ for independent copies. **Answer:** $(2+t^3)/3$ and $(2+t)^3/27$.

**Common mistake:** Writing $aG_X(t)+b$ for a transformation. PGFs encode powers of outcomes, not expected values directly.

**Exam tip:** Simplify cancelled powers before extracting coefficients, and explicitly state independence when multiplying different variables' PGFs.


# 7. Repeated independent observations

**Core | 35–45 minutes**  
**Learning objectives:** Construct PGFs for repeated independent observations, extract selected probabilities efficiently, recognise the earliest possible outcomes and solve inverse problems.

## Key idea — powers describe independent copies

For $n$ independent copies $X_1,\ldots,X_n$ of $X$,

$$G_{S_n}(t)=[G_X(t)]^n,\qquad S_n=X_1+\cdots+X_n.$$

If the moments exist, $E(S_n)=nE(X)$ and $\operatorname{Var}(S_n)=n\operatorname{Var}(X)$. Do not confuse the variance of the sum with $\operatorname{Var}(nX)=n^2\operatorname{Var}(X)$.

### Worked example 1 — Minimum and next possible total

A fair spinner has scores 2, 4 and 7. Four independent spins are made. The smallest total is $8$ and its probability is $(1/3)^4=1/81$. The next possible total is $10$, when exactly one score is 4 and the rest are 2; the coefficient of $t^{10}$ in $(t^2+t^4+t^7)^4/81$ is $4/81$.

### Worked example 2 — Repeated geometric trials

Three independent observations from $\mathrm{Geo}(0.4)$ are added. Then

$$G_S(t)=\frac{0.4^3t^3}{(1-0.6t)^3}.$$

Find $P(S=5)$. The leading factor is $t^3$, so extract the coefficient of $t^2$ in $(1-0.6t)^{-3}$:

$$P(S=5)=0.4^3\binom42(0.6)^2=0.13824.$$

More generally, for $n$ independent geometric counts with parameter $p$,

$$P(S_n=n+k)=p^n\binom{n+k-1}{k}q^k\quad(k=0,1,\ldots).$$

This follows from the expansion; learning a separate named distribution is not required by 4.5.

### Worked example 3 — Recover the individual law

Three independent identically distributed variables sum to $S$, with PGF $G_S(t)=(0.4+0.6t)^9$. On $0\le t\le1$, the PGF of each variable is non-negative, so the real non-negative cube root is $(0.4+0.6t)^3$. Each variable has distribution $\mathrm{Bin}(3,0.6)$. Check the root is a valid PGF, rather than choosing a formal algebraic root arbitrarily.

### Worked example 4 — Mixed weights

Let $X_1,X_2,X_3$ be independent fair Bernoulli variables and $S=X_1+2X_2+3X_3$.

$$G_S(t)=\frac{(1+t)(1+t^2)(1+t^3)}8.$$

Two selections give total 3: the weight-3 item only, or the weight-1 and weight-2 items. Therefore $P(S=3)=2/8=1/4$.

## Stop & Think

If the minimum of $X$ is 2, can the sum of three independent copies be 5? **Reveal:** No, the minimum is 6.

## Your Turn

1. $G_X=(1+2t)/3$. Find the PGF of the sum of five independent copies. **Answer:** $(1+2t)^5/243$.
2. Four independent $\mathrm{Geo}(1/2)$ counts are added. Find $P(S=5)$. **Answer:** $4(1/2)^5=1/8$.
3. The sum of two independent identically distributed variables has PGF $(0.3+0.7t)^8$. Identify each law. **Answer:** $\mathrm{Bin}(4,0.7)$.
4. If $E(X)=2$, $\operatorname{Var}(X)=3$, compare the variance of four independent copies with the variance of $4X$. **Answer:** 12 and 48.

**Common mistake:** Ignoring the leading power in geometric sums and extracting degree $r$ rather than degree $r-n$.

**Exam tip:** For a large number of copies, keep the PGF factorised and use the binomial coefficient or the first few terms needed.


# 8. Unfamiliar distributions and exam modelling

**Exam standard | 45–60 minutes**  
**Learning objectives:** Build a PGF directly from a probability model, distinguish stopping rules, use series and derivatives, and solve multi-part unfamiliar questions.

## A reliable modelling workflow

1. Define the random variable and check whether zero is possible.
2. List the first few probabilities or describe mutually exclusive cases.
3. Find a pattern; decide whether the model is finite, geometric, periodic or a mixture.
4. Encode probabilities as coefficients and simplify the PGF.
5. Verify $G(1)=1$ and support. Extract the requested coefficient or differentiate, depending on the question.

### Worked example 1 — Alternating trials

Two independent devices A and B are tested alternately, starting with A. Each A test succeeds with probability $1/3$ and each B test with probability $1/2$. The process stops at the first success. Let $X$ be the number of tests. A failed pair has probability $(2/3)(1/2)=1/3$.

$$P(X=2j+1)=\frac13\left(\frac13\right)^j,\qquad P(X=2j+2)=\frac23\cdot\frac12\left(\frac13\right)^j$$

for $j=0,1,\ldots$. Thus

$$G_X(t)=\frac{(t+t^2)/3}{1-t^2/3}=\frac{t+t^2}{3-t^2}.$$

Both parities must be included. Differentiating,

$$G'_X(t)=\frac{t^2+6t+3}{(3-t^2)^2},\qquad G'_X(1)=\frac52.$$

A second derivative gives $G''_X(1)=7$, hence $\operatorname{Var}(X)=7+2.5-2.5^2=13/4$. Also $P(X=4)=1/9$.

![Alternating trial structure](PGF_9231_Codex/assets/05-alternating.svg)

### Worked example 2 — A capped process

A student may attempt a quiz at most three times, stopping on the first pass. Attempts independently pass with probability $0.6$. Let $N$ be the number attempted, not the number passed.

$P(N=1)=0.6$, $P(N=2)=0.4(0.6)=0.24$, and $P(N=3)=0.4^2=0.16$. The last probability includes both success and failure on the third attempt, since the third attempt is made in either case.

$$G_N(t)=0.6t+0.24t^2+0.16t^3.$$

So $E(N)=0.6+0.48+0.48=1.56$. Do not use an uncapped geometric PGF.

### Worked example 3 — A mixture is not a sum

A factory chooses machine A with probability $1/4$ and machine B with probability $3/4$. The selected machine produces a number of flaws with distribution $\mathrm{Po}(1)$ or $\mathrm{Po}(3)$ respectively. Let $X$ be the number of flaws from the selected machine.

Condition on the choice:

$$G_X(t)=\tfrac14e^{t-1}+\tfrac34e^{3(t-1)}.$$

This is a weighted sum of PGFs, not a product: only one machine is selected. At 1, $G'_X(1)=5/2$ and $G''_X(1)=7$. Thus $\operatorname{Var}(X)=7+5/2-25/4=13/4$.

### Worked example 4 — Conditional distribution

Let $Y$ have the distribution of $X\sim\mathrm{Po}(2)$ conditional on $X>0$. Remove the zero term and renormalise:

$$G_Y(t)=\frac{e^{2(t-1)}-e^{-2}}{1-e^{-2}}=\frac{e^{2t}-1}{e^2-1}.$$

It has $G_Y(0)=0$, $G_Y(1)=1$, and $P(Y=2)=2/(e^2-1)$. This is an application of conditional probability to the PGF definition, not a new syllabus distribution.

## Stop & Think

Which operation models choosing one of two games at random, and which models adding the scores of two independent games? **Reveal:** A weighted sum for the choice; a product for the sum.

## Your Turn

1. A and B alternate, starting with A. Their independent success probabilities are $1/2$ and $1/4$. Find the PGF of the number of trials to first success. **Hint:** failed pair probability is $3/8$. **Answer:** $(4t+t^2)/(8-3t^2)$.
2. Up to four independent attempts are made, success probability $1/2$, stopping on success. Let $N$ count attempts. **Answer:** $G_N(t)=t/2+t^2/4+t^3/8+t^4/8$.
3. Choose one of two Bernoulli models with probabilities $1/3,2/3$; their success probabilities are $1/4,3/4$. Find the PGF of the result. **Answer:** $5/12+7t/12$.
4. For $G(t)=(t^2+t^3)/(4-2t^2)$, check whether it is valid and find $P(X=5)$. **Answer:** valid; $P(X=5)=1/8$.

**Common mistake:** Assuming every waiting-time problem has an ordinary geometric distribution. Check whether the success probability is constant and whether there is a cap.

**Exam tip:** A 'hence' instruction asks you to use an earlier result. A 'show that' instruction requires visible algebraic steps. Give exact answers unless rounding is requested or appropriate under the paper's general instructions.

**Chapter mastery:** I can construct, interpret and use PGFs of standard and unfamiliar discrete distributions, calculate mean and variance via derivatives, and combine independent variables correctly.


# Diagnostic and revision

## Before starting: 12 quick checks

1. A random variable takes values 0, 1, 3 with probabilities $1/4,1/2,1/4$. Find its mean.
2. For the same variable find its variance.
3. If $X\sim\mathrm{Bin}(5,0.3)$, find $P(X=2)$.
4. If $X\sim\mathrm{Geo}(0.4)$ counts trials to first success, find $P(X=3)$.
5. If $X\sim\mathrm{Po}(2)$, find $P(X=3)$ exactly.
6. Sum $1+t+t^2+t^3$ in closed form.
7. Sum $1+0.4t+(0.4t)^2+\cdots$ where it converges.
8. Find the coefficient of $t^2$ in $(2+t)^5$.
9. Expand $(1-t)^{-2}$ up to degree 3.
10. Expand $e^{2t}$ up to degree 3.
11. Differentiate $t/(3-2t)$ twice.
12. Independent $X,Y$ have means 2, 3 and variances 4, 5. Find the mean and variance of $2X-Y$.

**Diagnostic answers:** 1. $5/4$. 2. $19/16$. 3. $0.3087$. 4. $0.144$. 5. $4e^{-2}/3$. 6. $(1-t^4)/(1-t)$, value 4 at 1. 7. $1/(1-0.4t)$ for $|0.4t|<1$. 8. $80$. 9. $1+2t+3t^2+4t^3+\cdots$. 10. $1+2t+2t^2+4t^3/3+\cdots$. 11. $3/(3-2t)^2$, $12/(3-2t)^3$. 12. $1$, $21$.

If 1–5 are missed, revise 9709 discrete distributions. If 6–10 are missed, revise geometric/binomial/exponential series. If 11 is missed, revise chain and quotient rules. If 12 is missed, revise linear combinations of random variables. The course itself remains 9231 Paper 4.

## Mixed review (original questions)

1. A discrete random variable has PGF $G(t)=k(2+t+3t^2)$. (a) Find $k$. [1] (b) Find $E(X)$ and $\operatorname{Var}(X)$ using the PGF. [4]
2. Independent $X\sim\mathrm{Geo}(1/2)$, $Y\sim\mathrm{Po}(2)$. (a) Find $G_{X+Y}(t)$. [2] (b) Find $P(X+Y=2)$ exactly. [3]
3. Three independent observations of a count with PGF $(2+t^2)/3$ are added. (a) Find the PGF of the sum. [2] (b) Find $P(S=4)$. [2] (c) Compare with $P(3X=4)$. [1]
4. Independent trials pass with probability $1/4$ up to a maximum of three attempts, stopping at the first pass. Let $N$ count attempts. (a) Find the PGF. [3] (b) Use the PGF to find its mean and variance. [4]

### Solutions and author-created mark allocation

1. (a) $6k=1$, $k=1/6$ (B1). (b) $G'(t)=(1+6t)/6$, $G''(t)=1$ (M1); $E(X)=7/6$ (A1); $\operatorname{Var}(X)=1+7/6-49/36=29/36$ (M1 A1).
2. (a) $G_S(t)=te^{2(t-1)}/(2-t)$ (M1 A1). (b) $X=1,Y=1$ or $X=2,Y=0$ (M1); $\frac12(2e^{-2})+\frac14e^{-2}$ (M1); $5e^{-2}/4$ (A1).
3. (a) $G_S=(2+t^2)^3/27$ (M1 A1). (b) coefficient is $\binom32(2/3)(1/3)^2=2/9$ (M1 A1). (c) $3X$ can be 0 or 6, so probability 0 (B1).
4. (a) probabilities $1/4,3/16,9/16$ (M1 A1), $G_N=t/4+3t^2/16+9t^3/16$ (A1). (b) $G_N'(1)=37/16$, $G_N''(1)=15/4$ (M1 A1); variance $15/4+37/16-(37/16)^2=183/256$ (M1 A1).

## Revision card

- Definition and coefficients; $G(1)=1$; $G(0)=P(X=0)$ for non-negative support.
- Derive uniform, binomial, geometric and Poisson PGFs; distinguish geometric trials and failures.
- Extract coefficients by choosing the right expansion; use partial fractions when helpful.
- MF19: mean $G'(1)$ and variance $G''(1)+G'(1)-[G'(1)]^2$.
- Product for independent sums; $t^bG_X(t^a)$ for transformations; $G_X(t)^n$ for independent copies.
- Model a new process from its probabilities before selecting an algebraic method.


**Source:** Cambridge International, Further Mathematics 9231 syllabus 2026–2027, pp. 28 and 39. https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf
