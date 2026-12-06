# Inferential statistics

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Probability & Statistics / Chapter 02 / Review edition

Statistical inference uses data from a sample to make claims about a population. This chapter develops the ability to select an appropriate procedure, carry it out, and communicate its result. Lessons 2.1–2.2 bridge the necessary 9709 Statistics 2 knowledge; the rest builds the Paper 4 methods.

| Lesson | Topic |
|---|---|
| 2.1 | Sampling distributions and unbiased estimators |
| 2.2 | Hypothesis testing and critical regions |
| 2.3 | Student’s t-distribution and one-sample tests |
| 2.4 | Pooled estimates of population variance |
| 2.5 | Independent two-sample t-tests |
| 2.6 | Paired t-tests |
| 2.7 | Normal tests for differences in means |
| 2.8 | Confidence intervals for one mean |
| 2.9 | Confidence intervals for differences in means |
| 2.10 | Further confidence interval problems |
| 2.11 | Choosing and evaluating statistical tests |
| 2.12 | Mixed examination problems |

### Scope and notation

Aligned to [Cambridge 9231 syllabus 2026–2027, Version 5](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), §4.2 (p. 27), MF19 (pp. 38–41), and the supplied Further Probability & Statistics Coursebook, Chapter 9 (printed pp. 189–219). All examples and tasks are original; suggested marks are not official Cambridge marks. The [2027 specimen Paper 04](https://www.cambridgeinternational.org/Images/766427-2027-specimen-paper-04.pdf), Q3 and Q4, assesses matched differences and a large-sample interval; the [official mark scheme](https://www.cambridgeinternational.org/Images/766420-2027-specimen-mark-scheme-paper-04.pdf) rewards assumptions, hypotheses, calculation and conclusion separately. Welch tests, F-tests, ANOVA and formal derivations of Student's t density are outside scope. The coursebook's useful methods are retained; incorrect critical values and misleading assumptions are not reproduced.

$\mu,\sigma^2$ denote population parameters; $\bar x,s^2$ denote the sample mean and unbiased variance estimate. $s_p^2$ is the pooled variance, $\nu$ the degrees of freedom, and $\alpha$ the significance level. $t_{p,\nu}$ is the t critical value with cumulative probability $p$; $z_p$ is the corresponding standard normal quantile. Keep full calculator precision, use MF19 values or equivalent quantiles, and round final results to three significant figures unless stated otherwise. Solutions retain extra digits for checking. Contexts and data are fictional teaching examples.

## Lesson 2.1: Sampling distributions and unbiased estimators

**Learning objectives.** Distinguish parameters, estimates and standard errors; use the central limit theorem appropriately.

### Population, sample and sampling distribution

A population is described by parameters such as the mean $\mu$ and variance $\sigma^2$. The sample statistics $\bar x$ and $s^2$ vary from sample to sample. Hypotheses refer to population parameters, not the observed statistics. For $n$ independent observations with common mean and variance,
$$E(\bar X)=\mu,\qquad \operatorname{Var}(\bar X)=\frac{\sigma^2}{n}.$$
For a normal population the sampling distribution is exactly normal; for a sufficiently large independent random sample with finite variance, the CLT gives an approximate normal distribution. The necessary sample size depends on the population shape; 30 is a common guideline, not a universal boundary.

### Unbiased estimates

::: {.keybox title="Given in MF19"}
$$\bar x=\frac{\sum x}{n},\qquad s^2=\frac{\sum(x-\bar x)^2}{n-1}.$$
Equivalently,
$$S_{xx}=\sum x^2-\frac{(\sum x)^2}{n},\qquad s^2=\frac{S_{xx}}{n-1}.$$
:::

The divisor $n-1$ accounts for estimating the mean: the deviations sum to zero, so only $n-1$ are free. The variance estimate is unbiased; its square root is not generally an unbiased estimator of the population SD. The standard error (SE) of $\bar X$ is $\sigma/\sqrt n$, estimated by $s/\sqrt n$ when necessary. Distinguish descriptive SD with divisor $n$ from sample SD with divisor $n-1$ on the calculator.

![Increasing sample size reduces the standard error; the population mean stays fixed.](diagrams/sampling_means.svg){width=82%}

### Worked Example 2.1.1: Calculate estimates from raw data

Six randomly chosen deliveries take the following times (minutes). Observations: 18, 20, 19, 21, 17, 23. Find the unbiased estimates and the estimated SE.

**Solution.**

$$\sum x=118,\quad \sum x^2=2344,\quad \bar x=19.6667.$$

$$s_x^2=\frac{2344-\frac{118^2}{6}}{5}=4.66667.$$

$$\mathrm{SE}=\sqrt{\frac{4.66667}{6}}=0.881917.$$

The mean and SE have units of minutes; the variance has units of minutes squared.

### Worked Example 2.1.2: Read summarised data

A random sample gives $n=12,\ \sum x=438,\ \sum x^2=16182$. Find $\bar x$, $s^2$ and $s$. Why is the correction term necessary?

**Solution.**

$$\sum x=438,\quad \sum x^2=16182,\quad \bar x=36.5.$$

$$s_x^2=\frac{16182-\frac{438^2}{12}}{11}=17.7273.$$

$$s=\sqrt{17.7273}=4.21038.$$

The raw sum of squares is not the sum of squared deviations from the sample mean. Subtract the correction term.

### Worked Example 2.1.3: A sampling probability

An independent random sample of 36 is drawn from $N(72,144)$. Find $P(\bar X>75)$.

**Solution.**

$$\bar X\sim N(72,4),\qquad z=\frac{75-72}{2}=1.5.$$

$P(\bar X>75)=1-\Phi(1.5)=0.0668072.$ The individual SD is 12; the mean has SD 2.

### Worked Example 2.1.4: Use the CLT with care

Repair times are right-skewed with mean 30 minutes and variance 100. A random sample of 64 independent jobs is taken. Approximate $P(\bar X<28)$. Would a normal approximation be automatically justified for four jobs?

**Solution.**

$$\bar X\approx N\left(30,\frac{100}{64}\right),\qquad z=\frac{28-30}{1.25}=-1.6.$$

$P\approx\Phi(-1.6)=0.0547993.$ Four observations from a skewed population do not automatically have an approximately normal mean.

### Stop and Think

**2.1-S.** If sample size quadruples, what happens to the standard error of the sample mean (same population)?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.1-Y1.** Observations: 8, 10, 11, 7, 9. Find the unbiased estimates and estimated SE.

**2.1-Y2.** A calculator reports a descriptive SD of 5 for 11 observations. Find $s^2$ and estimated SE.

### Independent practice

**2.1-P1.** Observations: 31, 33, 37, 29, 30, 32, 35. Find estimates of the population mean and variance.

**2.1-P2.** $n=15,\ \sum x=195,\ \sum x^2=2695$. Calculate $S_{xx}$ and the unbiased variance.

**2.1-P3.** A sample has $n=20,\bar x=8,s^2=9$. Find $\sum x$ and $\sum x^2$.

**2.1-P4.** The mass of an item has distribution $N(120,16)$. For 25 independent items, find $P(\bar X>121.2)$.

**2.1-P5.** A population has mean 80 and variance 225. For a random sample of 100 find the mean and SE of $\bar X$. Explain the normal approximation.

**2.1-P6.** Two students divide the same sum of squared deviations by 9 and 10 respectively. There are ten observations. Which result is appropriate for estimating the population variance?

## Lesson 2.2: Hypothesis testing and critical regions

**Learning objectives.** Formulate hypotheses, choose one or two tails, use critical values and p-values, and conclude in context.

### From a claim to a test

The null hypothesis $H_0$ specifies a population parameter, usually equality to a claimed value. The alternative $H_1$ expresses the change or difference being investigated. Decide the direction from the question before inspecting the results. The significance level $\alpha$ is the probability of rejecting a true null for the specified continuous test. A p-value is the probability, assuming $H_0$, of a statistic at least as extreme as observed in the relevant direction(s), not the probability that $H_0$ is true.

| Wording | Null | Alternative |
|---|---|---|
| Exceeds 50 | $\mu=50$ | $\mu>50$ |
| Less than 50 | $\mu=50$ | $\mu<50$ |
| Differs from 50 | $\mu=50$ | $\mu\ne50$ |

When the normal sampling distribution is appropriate, standardise using $z=(\bar x-\mu_0)/\mathrm{SE}$. The normal table gives cumulative probabilities $\Phi(z)$. For negative arguments use symmetry. Read the right quantile for the stated alternative: one tail uses $1-\alpha$ and two tails use $1-\alpha/2$. The left critical value has a minus sign. For a continuous reference distribution, strict or non-strict boundary conventions give the same test size.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/normal_right5.svg){width=82%}

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/normal_left1.svg){width=82%}

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/normal_two5.svg){width=82%}

::: {.tipbox title="Exam tip"}

At 5%, the normal critical magnitude is 1.645 for one tail, 1.960 for two tails. The alternative hypothesis, not the sign of the observed statistic, determines the rejection region. Do not state that a non-significant result proves $H_0$.

:::

### Worked Example 2.2.1: Identify the direction of the alternative

A new filling process is intended to reduce the mean time from 25 seconds. State the hypotheses and explain why a sample mean of 26 would not change the direction of the test.

**Solution.**

Let $\mu$ be the population mean with the new process. $H_0:\mu=25$, $H_1:\mu<25$. The claim sets a left-tailed test. A positive statistic is not evidence in that direction, so the observed mean does not justify switching tails.

### Worked Example 2.2.2: A full normal test

Packet masses are normal with known SD 2 g. For 25 random independent packets, $\bar x=49.1$ g. Test at 5% whether the mean mass is below 50 g.

**Solution.**

$$\bar x=49.1,\quad \sigma^2=4.$$

$$\mathrm{SE}=\sqrt{\frac{4}{25}}=0.4.$$

$$H_0:\mu=50,\qquad H_1:\mu<50.$$

$$z=\frac{\bar x-(50)}{\mathrm{SE}}=\frac{49.1-(50)}{0.4}=-2.25.$$

Use the standard normal distribution. Read cumulative probability $0.95$; the critical value is $-1.645$. $z=-2.25<-1.645$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean filling mass is less than 50 g.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/normal_observed_left.svg){width=82%}

### Worked Example 2.2.3: Use the same evidence at two significance levels

A two-tailed normal test gives $z=1.78$. Find the p-value and make decisions at 5% and 10%.

**Solution.**

$$p=2\{1-\Phi(1.78)\}=0.075076.$$

This exceeds 0.05 but is below 0.10. Do not reject at 5%; reject at 10%. The observed statistic does not change.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/normal_observed_two.svg){width=82%}

### Stop and Think

**2.2-S.** A right-tailed test gives a negative statistic. Should the student switch to the negative critical value?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.2-Y1.** For $H_1:\mu\ne24$ at 1%, identify the cumulative probability and the critical values.

**2.2-Y2.** A normal population has known SD 6. A random sample of 16 has mean 104.2. Test for an increase above 100 at 5%.

### Independent practice

**2.2-P1.** A process is claimed to take 12 minutes on average. Investigate a change. Give hypotheses and the two normal critical values at 10%.

**2.2-P2.** A lower-tail normal test at 2.5% gives $z=-1.83$. Give the decision.

**2.2-P3.** Find the two-tailed p-value for $z=-2.12$. At which of 1%, 5%, 10% is it significant?

**2.2-P4.** A normal population has known variance 25. A random sample of 25 has mean 78.8. Test a mean of 80 at 5% against a change.

**2.2-P5.** Correct the conclusion: “The result is not significant, so the mean is exactly the null value.”

**2.2-P6.** A result is significant at 5% for a fixed two-tailed test. Can it fail to be significant at 10%? At 1%?

## Lesson 2.3: Student’s t-distribution and one-sample tests

**Learning objectives.** Use the t-table, determine degrees of freedom and carry out one-sample tests for unknown variance.

### Student's t-distribution

Replacing an unknown $\sigma$ with the sample standard deviation introduces additional uncertainty. For an independent random sample from a normal population, under $H_0:\mu=\mu_0$,
$$T=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t_{n-1}.$$
The t family is symmetric and has heavier tails than the standard normal. Its quantiles depend on $\nu=n-1$. The exact t result is valid for normal samples, not arbitrary small samples. Cambridge small-sample problems use this reference; appropriate large-sample problems can use a normal approximation.

MF19 gives the quantile $t$ for which $P(T\le t)=p$. Find the degrees-of-freedom row and cumulative-probability column. At 5% with 8 observations, use row 7: $t_{0.95,7}=1.895$ for a one-tailed test and $t_{0.975,7}=2.365$ for a two-tailed test. For a lower tail use the negative of the tabulated positive value.

**Mini t-table (training extract).** The entries below are positive quantiles, rounded to 3 d.p. to match MF19. Use the full supplied table in examinations.

| Degrees of freedom $\nu$ | $p=0.90$ | $p=0.95$ | $p=0.975$ | $p=0.99$ |
|---:|---:|---:|---:|---:|
| 5 | 1.476 | 2.015 | 2.571 | 3.365 |
| 7 | 1.415 | 1.895 | 2.365 | 2.998 |
| 8 | 1.397 | 1.860 | 2.306 | 2.896 |
| 10 | 1.372 | 1.812 | 2.228 | 2.764 |
| 16 | 1.337 | 1.746 | 2.120 | 2.583 |
| 20 | 1.325 | 1.725 | 2.086 | 2.528 |

For example, 9 observations in an upper 5% test give row 8 and column 0.95; a 95% confidence interval uses the same row but column 0.975.

![Student t has heavier tails. The distribution approaches the normal distribution as degrees of freedom increase.](diagrams/t_comparison.svg){width=82%}

::: {.keybox title="Complete one-sample t-test"}

Define $\mu$, state hypotheses, compute $\bar x$ and $s^2$, use $t=(\bar x-\mu_0)/(s/\sqrt n)$, select $\nu=n-1$ and the correct tail(s), compare with the critical value, and conclude in context.

:::

### Worked Example 2.3.1: Find critical values without a test statistic

Find the critical values for (a) upper 5%, $n=10$; (b) lower 1%, $n=6$; (c) two-tailed 5%, $n=13$.

**Solution.**

(a) $t_{0.95,9}=1.833$. (b) $-t_{0.99,5}=-3.365$. (c) $\pm t_{0.975,12}=\pm2.179$. The column is cumulative probability, not tail area.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/t_table_two.svg){width=82%}

### Worked Example 2.3.2: Raw measurements and a lower-tailed test

Independent random diameters are assumed normal with unknown variance. Observations: 19.4, 19.6, 19.8, 19.2, 20, 19.7, 19.5, 19.6. Test whether the mean diameter is below 20 mm at 5%.

**Solution.**

$$\sum x=156.8,\quad \sum x^2=3073.7,\quad \bar x=19.6.$$

$$s_x^2=\frac{3073.7-\frac{156.8^2}{8}}{7}=0.06.$$

$$\mathrm{SE}=\sqrt{\frac{0.06}{8}}=0.0866025.$$

$$H_0:\mu=20,\qquad H_1:\mu<20.$$

$$t=\frac{\bar x-(20)}{\mathrm{SE}}=\frac{19.6-(20)}{0.0866025}=-4.6188.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $-1.895$. $t=-4.6188<-1.895$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean diameter is below 20 mm.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/t_lower_diameter.svg){width=82%}

### Worked Example 2.3.3: A two-tailed test from sums

A random normal sample has unknown variance. $n=10,\ \sum x=514,\ \sum x^2=26502$. Test for a change from 50 at 5%.

**Solution.**

$$\sum x=514,\quad \sum x^2=26502,\quad \bar x=51.4.$$

$$s_x^2=\frac{26502-\frac{514^2}{10}}{9}=9.15556.$$

$$\mathrm{SE}=\sqrt{\frac{9.15556}{10}}=0.956847.$$

$$H_0:\mu=50,\qquad H_1:\mu\ne50.$$

$$t=\frac{\bar x-(50)}{\mathrm{SE}}=\frac{51.4-(50)}{0.956847}=1.46314.$$

Use Student’s t with $\nu=9$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.262$. $|t|=1.46314<2.262$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean differs from 50.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/t_two_summary.svg){width=82%}

### Worked Example 2.3.4: Find the threshold sample mean

For $H_0:\mu=40$, $H_1:\mu>40$, a normal sample has $n=9$ and $s^2=25$. Treating $s^2$ as fixed, find the range of means for rejection at 5%.

**Solution.**

$$t=\frac{\bar x-40}{5/3},\quad t_{0.95,8}=1.860.$$

$$\bar x>40+1.860\times\frac53\approx 43.0992.$$

This is a threshold conditional on the observed variance; it is not a universal critical interval for raw means.

### Stop and Think

**2.3-S.** For $n=8$ and a two-tailed 5% test, a student uses $t_{0.95,8}$. Identify both errors.

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.3-Y1.** A small random normal sample has $n=7,\ \bar x=33.8,\ s^2=4$. Test at 5% for a mean above 32.

**2.3-Y2.** A random sample from a normal population is given. Observations: 13, 12, 16, 14, 13, 15. Test at 10% for a mean below 15.

### Independent practice

**2.3-P1.** State the t critical values: (a) upper 2.5% with 12 observations; (b) two-tailed 2% with 9 observations.

**2.3-P2.** An independent normal sample gives $n=8,\ \sum x=162,\ \sum x^2=3300$. Test at 5% for a mean different from 20.

**2.3-P3.** Nine randomly chosen strengths are normally distributed. Observations: 91, 97, 93, 94, 95, 90, 92, 96, 94. Test whether the mean strength is less than 96 at 1%.

**2.3-P4.** A statistic $t=-2.02$ has 10 degrees of freedom. Compare the 5% decisions for a left-tailed and a two-tailed test.

**2.3-P5.** A two-sided t-test has $n=16,s=4$ and $\mu_0=12$. Find the range of observed $\bar x$ for non-rejection at 5%.

**2.3-P6.** A sample of seven strongly skewed repair times has unknown variance. A student chooses a t-test only because the sample is small. Explain the problem.

## Lesson 2.4: Pooled estimates of population variance

**Learning objectives.** Calculate pooled variance with raw, summary or already calculated sample statistics and explain the weights.

### Why pool the variances?

Two independent random samples from normal populations with the same unknown variance $\sigma^2$ can each supply information about that common variance. Combine the within-group sums of squares, not all observations about one combined mean. The means of the two populations need not be equal in order to estimate their common variance. Each sample loses one degree of freedom when its own mean is estimated.

::: {.keybox title="Pooled estimate — MF19 gives the first form"}
$$s_p^2=\frac{S_{xx}+S_{yy}}{n_x+n_y-2}=\frac{(n_x-1)s_x^2+(n_y-1)s_y^2}{n_x+n_y-2}.$$
The denominator is $\nu=n_x+n_y-2$. The pooled standard deviation is $s_p=\sqrt{s_p^2}$.
:::

A larger sample supplies more degrees of freedom. The pooled estimate must lie between the two component variance estimates. It is not the arithmetic mean of the two variances unless sample sizes are equal (or the variances happen to coincide). If a question gives standard deviations, square them before pooling. Do not pool for matched pairs; do not assume equal population variances merely because the sample variances are close.

![Variance estimates 4 and 12 receive weights 5 and 15.](diagrams/pooling_weights.svg){width=82%}

### Worked Example 2.4.1: Pool raw measurements

Independent normal samples have common unknown variance.

Group A: Observations: 18, 19, 21, 20, 22.

Group B: Observations: 23, 19, 20, 24, 21, 22, 25.

Calculate the pooled estimate.

**Solution.**

$$\sum x=100,\quad \sum x^2=2010,\quad \bar x=20.$$

$$s_x^2=\frac{2010-\frac{100^2}{5}}{4}=2.5.$$

$$\sum y=154,\quad \sum y^2=3416,\quad \bar y=22.$$

$$s_y^2=\frac{3416-\frac{154^2}{7}}{6}=4.66667.$$

$$s_p^2=\frac{4\times 2.5+6\times 4.66667}{10}=3.8.$$

### Worked Example 2.4.2: Use the within-group sums of squares directly

Independent normal samples of a common variance have $n_x=8,\sum x=72,\sum x^2=676$, and $n_y=10,\sum y=110,\sum y^2=1264$. Find the pooled variance and degrees of freedom.

**Solution.**

$$S_{xx}=676-\frac{72^2}{8}=28,\qquad S_{yy}=1264-\frac{110^2}{10}=54.$$

$$s_p^2=\frac{28+54}{8+10-2}=5.125.$$

$\nu=16$. There is no need to divide by each sample’s degrees of freedom before pooling if the two corrected sums of squares are already known.

### Worked Example 2.4.3: Recover a missing contribution

Samples of sizes 6 and 10 have a pooled variance of 7.5. The first sample has unbiased variance 4.8. Find the unbiased variance of the second sample.

**Solution.**

$$7.5=\frac{5(4.8)+9s_y^2}{14}.$$

Thus $9s_y^2=105-24=81$, giving $s_y^2=9$. Check: the pooled variance lies between 4.8 and 9.

![Variance estimates 4.8 and 9 receive weights 5 and 9.](diagrams/pooling_inverse.svg){width=82%}

### Stop and Think

**2.4-S.** Can the pooled estimate lie above both sample variance estimates? Explain.

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.4-Y1.** For independent samples with common variance, calculate the pooled estimate.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 9 | 20 | 16 |
| B | 13 | 25 | 9 |

**2.4-Y2.** Independent normal samples of a common variance give $n_x=7,\sum x=105,\sum x^2=1603$ and $n_y=9,\sum y=144,\sum y^2=2344$. Find $s_p^2$.

### Independent practice

**2.4-P1.** Sample sizes are 8 and 12, and sample SDs are 5 and 4. Find the pooled variance and pooled SD.

**2.4-P2.** Independent normal samples with common variance give A: Observations: 4, 6, 8, 7, 5. B: Observations: 8, 10, 9, 6, 11, 7. Find the pooled variance.

**2.4-P3.** The corrected sums of squares are 38 and 54 for sample sizes 9 and 7. Find $s_p^2$ and $\nu$.

**2.4-P4.** $s_p^2=6$, $n_x=5,n_y=11$, and $s_x^2=3.5$. Find $s_y^2$.

**2.4-P5.** Two equally sized independent samples have unbiased variances 9 and 16. Explain why their pooled estimate is 12.5.

**2.4-P6.** An experiment measures each object twice. A student pools the variances of the two columns to estimate the variance of the changes. Explain the mistake.

## Lesson 2.5: Independent two-sample t-tests

**Learning objectives.** Choose the independent pooled t-test, calculate its statistic, and handle nonzero hypothesised differences.

### Compare two independent means

Let independent random samples be taken from two normal populations with a common unknown variance. Define the contrast $\Delta=\mu_A-\mu_B$ in the order requested. Test $H_0:\Delta=\delta_0$ against the stated alternative. Often $\delta_0=0$, but the question may specify a nonzero difference.

Since the samples are independent, variances add when taking a difference of means. Under the common-variance assumption, the estimated standard error is
$$\mathrm{SE}=s_p\sqrt{\frac1{n_x}+\frac1{n_y}}.$$
Thus under $H_0$,
$$T=\frac{(\bar X-\bar Y)-\delta_0}{S_p\sqrt{1/n_x+1/n_y}}\sim t_{n_x+n_y-2}.$$
The degrees of freedom come from both samples. Equal sample sizes do not make two samples paired. If the populations have different unknown variances and the samples are small, do not automatically use the pooled procedure; that model is not justified. No Welch correction is required in 9231.

### Worked Example 2.5.1: Two independent samples from raw data

Two teaching methods are used with separate randomly selected groups. Scores in each group may be modelled by normal distributions with a common unknown variance.

A: Observations: 16, 17, 19, 20, 18, 21.

B: Observations: 14, 16, 13, 17, 15, 18, 16.

Test at 5% whether method A has the higher population mean.

**Solution.**

$$\sum x=111,\quad \sum x^2=2071,\quad \bar x=18.5.$$

$$s_x^2=\frac{2071-\frac{111^2}{6}}{5}=3.5.$$

$$\sum y=109,\quad \sum y^2=1715,\quad \bar y=15.5714.$$

$$s_y^2=\frac{1715-\frac{109^2}{7}}{6}=2.95238.$$

$$s_p^2=\frac{5\times 3.5+6\times 2.95238}{11}=3.2013.$$

$$\mathrm{SE}=\sqrt{3.2013\left(\frac{1}{6}+\frac{1}{7}\right)}=0.995429.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B>0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{2.92857-(0)}{0.995429}=2.94202.$$

Use Student’s t with $\nu=11$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.796$. $t=2.94202>1.796$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the mean score for method A exceeds that for method B.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/pooled_raw.svg){width=82%}

### Worked Example 2.5.2: Two-tailed test with unequal sample sizes

Independent normal samples have a common unknown variance.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 8 | 28.4 | 5.2 |
| B | 12 | 30.1 | 7.3 |

Test at 5% for a difference between population means.

**Solution.**

$$\bar x=28.4,\quad s_x^2=5.2.$$

$$\bar y=30.1,\quad s_y^2=7.3.$$

$$s_p^2=\frac{7\times 5.2+11\times 7.3}{18}=6.48333.$$

$$\mathrm{SE}=\sqrt{6.48333\left(\frac{1}{8}+\frac{1}{12}\right)}=1.16219.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-1.7-(0)}{1.16219}=-1.46275.$$

Use Student’s t with $\nu=18$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.101$. $|t|=1.46275<2.101$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population means differ.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/pooled_two.svg){width=82%}

### Worked Example 2.5.3: Test a nonzero difference

Independent normal samples with the same unknown variance give $n_x=6,\sum x=312,\sum x^2=16284$ and $n_y=9,\sum y=414,\sum y^2=19134$. Is the population mean for A more than 4 units higher at 5%?

**Solution.**

$$\sum x=312,\quad \sum x^2=16284,\quad \bar x=52.$$

$$s_x^2=\frac{16284-\frac{312^2}{6}}{5}=12.$$

$$\sum y=414,\quad \sum y^2=19134,\quad \bar y=46.$$

$$s_y^2=\frac{19134-\frac{414^2}{9}}{8}=11.25.$$

$$s_p^2=\frac{5\times 12+8\times 11.25}{13}=11.5385.$$

$$\mathrm{SE}=\sqrt{11.5385\left(\frac{1}{6}+\frac{1}{9}\right)}=1.79029.$$

$$H_0:\mu_A-\mu_B=4,\qquad H_1:\mu_A-\mu_B>4.$$

$$t=\frac{\bar x-\bar y-(4)}{\mathrm{SE}}=\frac{6-(4)}{1.79029}=1.11714.$$

Use Student’s t with $\nu=13$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.771$. $t=1.11714<1.771$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the mean for group A exceeds that for group B by more than 4 units.

### Worked Example 2.5.4: Reverse the argument to find a threshold

Independent normal samples have sizes 7 and 11, unbiased variances 9 and 16. Group B has mean 40. Treat these summaries as fixed except for the mean of A. Find the minimum boundary for $\bar x$ to give significance at 5% in an upper-tailed test of equal means.

**Solution.**

$$s_p^2=\frac{6\times 9+10\times 16}{16}=13.375.$$

$$\mathrm{SE}=1.76823,\quad \frac{\bar x-40}{1.76823}>1.746.$$

Reject for $\bar x>43.0871$ approximately. The boundary is calculated from the 16-df quantile; retain full precision when deciding close cases.

### Stop and Think

**2.5-S.** For two independent samples with sizes 7 and 9, which degrees of freedom are used: 6, 8, 14 or 15?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.5-Y1.** Assume independent random normal samples with common unknown variance.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 9 | 12.1 | 2.1 |
| B | 7 | 10.3 | 2.5 |

Test for a greater mean in A at 5%.

**2.5-Y2.** Assume independent normal samples with common unknown variance.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 6 | 26.2 | 9 |
| B | 10 | 28 | 4 |

Test at 10% whether the mean of A is smaller.

### Independent practice

**2.5-P1.** Independent normal lifetimes (hours) from machines A and B have a common unknown variance. A: Observations: 24, 26, 27, 23, 28, 25. B: Observations: 27, 28, 30, 26, 29. Test for a difference at 5%.

**2.5-P2.** Samples of sizes 10 and 8 have means 43.1 and 41.7 and SDs 2.5 and 2.0. Assume independence, normality and common variance. Investigate whether A has the greater mean at 1%.

**2.5-P3.** Independent normal samples with common unknown variance are summarised below.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 7 | 57 | 12 |
| B | 9 | 53 | 10 |

Test the claim that the mean for A exceeds B by more than 2 at 5%.

**2.5-P4.** A two-sample t-test has $n_x=8,n_y=12$. At 5%, state the critical values for a two-tailed test.

**2.5-P5.** A lower-tailed test compares A with B, whose sample mean is 20. Sizes are 9 and 7, sample variances 9 and 4, common unknown variance. Find the range of A means giving significance at 5%, with the other summaries fixed.

**2.5-P6.** For two small independent samples a student uses $s_x^2/n_x+s_y^2/n_y$ with $n_x+n_y-2$ t degrees of freedom. The question specifies equal unknown population variances. Explain how to correct the standard error.

## Lesson 2.6: Paired t-tests

**Learning objectives.** Recognise paired designs, calculate signed differences and conduct the paired t-test.

### Pairing is a feature of the design

In a before-and-after experiment the two observations on the same unit are usually related. Treat the **differences** as the sample. For example, define $D=Y-X$ if improvement means an increase. The sign convention fixes the interpretation of $\mu_d$ and of the alternative hypothesis. Keep all signed differences, including zero. The independent sampling units are the pairs, not the individual measurements within a pair.

Assume independent randomly selected pairs and a normal distribution of population differences. No equal-variance assumption is needed for the two original measurements. Compute $\bar d$, $s_d^2$ using the unbiased formula, and test
$$t=\frac{\bar d-d_0}{s_d/\sqrt n},\qquad \nu=n-1.$$
For summary data the sum of squares of the differences can be recovered from paired cross-products:
$$\sum d=\sum y-\sum x,\qquad \sum d^2=\sum y^2+\sum x^2-2\sum xy.$$
The two marginal means and variances alone are not sufficient to calculate the variance of the differences. Do not take absolute differences and do not remove zero changes.

### Worked Example 2.6.1: A before-and-after study

Eight randomly selected trainees take a test before and after training. Assume independent pairs and normal differences.

| Unit | Before | After |
|---|---:|---:|
| 1 | 34 | 38 |
| 2 | 41 | 43 |
| 3 | 28 | 27 |
| 4 | 37 | 42 |
| 5 | 44 | 44 |
| 6 | 32 | 36 |
| 7 | 40 | 46 |
| 8 | 35 | 38 |

Test at 5% whether the mean score increases.

**Solution.**

Define $d=\text{after}-\text{before}$. The differences are 4, 2, -1, 5, 0, 4, 6, 3.

$$\sum d=23,\quad \sum d^2=107,\quad \bar d=2.875.$$

$$s_d^2=\frac{107-\frac{23^2}{8}}{7}=5.83929.$$

$$\mathrm{SE}=\sqrt{\frac{5.83929}{8}}=0.854348.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d>0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{2.875-(0)}{0.854348}=3.36514.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.895$. $t=3.36514>1.895$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean score increases after the training.

![Join each matched pair; calculate one signed difference for each experimental unit.](diagrams/paired_training.svg){width=82%}

### Worked Example 2.6.2: A nonzero paired null hypothesis

Eight independent paired improvements (marks) are normally distributed. Observations: 4, 5, -1, 3, 8, 2, 7, 4. Test at 5% whether mean improvement exceeds 2 marks.

**Solution.**

$$\sum d=32,\quad \sum d^2=184,\quad \bar d=4.$$

$$s_d^2=\frac{184-\frac{32^2}{8}}{7}=8.$$

$$\mathrm{SE}=\sqrt{\frac{8}{8}}=1.$$

$$H_0:\mu_d=2,\qquad H_1:\mu_d>2.$$

$$t=\frac{\bar d-(2)}{\mathrm{SE}}=\frac{4-(2)}{1}=2.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.895$. $t=2>1.895$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that mean improvement exceeds 2 marks.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/paired_nonzero.svg){width=82%}

### Worked Example 2.6.3: Use cross-product summaries

For 6 independent pairs of normal differences, $\sum x=57$, $\sum y=65$, $\sum x^2=559$, $\sum y^2=719$, $\sum xy=629$. Test at 5% for a nonzero mean change $Y-X$.

**Solution.**

$$\sum d=65-57=8,\quad \sum d^2=719+559-2(629)=20.$$

$$\sum d=8,\quad \sum d^2=20,\quad \bar d=1.33333.$$

$$s_d^2=\frac{20-\frac{8^2}{6}}{5}=1.86667.$$

$$\mathrm{SE}=\sqrt{\frac{1.86667}{6}}=0.557773.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d\ne0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{1.33333-(0)}{0.557773}=2.39046.$$

Use Student’s t with $\nu=5$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.571$. $|t|=2.39046<2.571$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean paired change is nonzero.

### Worked Example 2.6.4: Equal column sizes do not establish pairing

Two factories each supply eight items for testing. Another investigation measures eight individual items before and after adjustment. Which experiment calls for a paired test? Give the assumptions.

**Solution.**

Only the second has a natural pair for each item. For the paired t-test, the differences should be normally distributed and the pairs independently sampled. For the factory comparison the observations are independent between groups; a pooled t-test is appropriate for small independent normal samples with a common unknown variance.

### Stop and Think

**2.6-S.** In a paired t-test, a difference is zero. Should it be removed?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.6-Y1.** Independent pairs and normal differences are assumed.

| Unit | Before | After |
|---|---:|---:|
| 1 | 20 | 21 |
| 2 | 22 | 25 |
| 3 | 17 | 19 |
| 4 | 26 | 26 |
| 5 | 23 | 27 |
| 6 | 25 | 24 |

Test at 5% for a positive mean change.

**2.6-Y2.** Ten independent paired differences are normal with sample mean -1.8 and unbiased variance 4.4. Test at 5% whether the population mean change is below -1.

### Independent practice

**2.6-P1.** Time in seconds is measured on the same seven devices before and after an update. Independent pairs and normal reductions are assumed.

| Unit | Before | After |
|---|---:|---:|
| 1 | 19 | 17 |
| 2 | 21 | 20 |
| 3 | 18 | 17 |
| 4 | 24 | 23 |
| 5 | 23 | 19 |
| 6 | 20 | 18 |
| 7 | 22 | 21 |

Test at 5% whether mean time is reduced.

**2.6-P2.** Independent normal paired differences are Observations: 1, 2, 3, 0, -1, 4, 1, 2. Test at 5% for a mean difference.

**2.6-P3.** A sample of 12 independent normal differences gives $\sum d=42$ and $\sum d^2=202$. Investigate whether the mean gain exceeds 2 at 2.5%.

**2.6-P4.** A study records 9 pairs. The alternative is $\mu_d<0$ at 1%. State the t critical value.

**2.6-P5.** For 8 pairs, $\sum x=100,\sum y=116,\sum x^2=1300,\sum y^2=1736,\sum xy=1490$. Calculate $\bar d$ and $s_d^2$ for $d=y-x$.

**2.6-P6.** Two sets of marginal summary statistics have been saved, but their pairing identifiers have been lost. Can a paired t statistic always be recovered? Explain.

## Lesson 2.7: Normal tests for differences in means

**Learning objectives.** Use normal tests for independent means, distinguishing known variances from large-sample estimates.

### Two-sample normal procedure

If two independent sample means have normal sampling distributions, then their difference has mean $\mu_A-\mu_B$ and variance
$$\operatorname{Var}(\bar X-\bar Y)=\frac{\sigma_A^2}{n_A}+\frac{\sigma_B^2}{n_B}.$$
Notice the plus sign in the variance, even though the means are subtracted. For independent normal samples with known population variances the standard normal reference is exact. For independent sufficiently large samples of finite variance, use the CLT and the separate unbiased estimates when the variances are unknown; the reference is approximate.

::: {.keybox title="Normal test for a difference in means"}
$$z=\frac{(\bar x-\bar y)-\delta_0}{\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}}.$$
For large samples and unknown variances, replace $\sigma_A^2,\sigma_B^2$ with $s_A^2,s_B^2$ respectively. Do not pool these terms merely because both sample sizes are large. Equality of the population variances is not required for this separate-variance normal procedure.
:::

Use $H_0:\mu_A-\mu_B=\delta_0$ and the correct alternative. Reversing the order reverses both the contrast and direction of a one-tailed hypothesis; it does not change the substantive decision.

### Worked Example 2.7.1: Known variances, even when samples are small

Independent samples from normal populations A and B have sizes 8 and 12, means 28 and 24, and known population variances 9 and 16. Test at 5% whether the population mean for A exceeds B.

**Solution.**

The sampling means are exactly normal and the variances are known; a normal test is appropriate.

$$\mathrm{SE}=\sqrt{\frac{9}{8}+\frac{16}{12}}=1.56791.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B>0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{4-(0)}{1.56791}=2.55117.$$

Use the standard normal distribution. Read cumulative probability $0.95$; the critical value is $1.645$. $z=2.55117>1.645$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean for A is greater than for B.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/known_two_normal.svg){width=82%}

### Worked Example 2.7.2: Large independent samples with unknown variances

Independent random samples of completion times give the following unbiased estimates.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 64 | 42.8 | 36 |
| B | 50 | 45.5 | 49 |

Test at 5% whether A is faster on average.

**Solution.**

Both sample sizes are sufficiently large for the CLT. Use separate variance estimates and a left-tailed normal test.

$$\mathrm{SE}=\sqrt{\frac{36}{64}+\frac{49}{50}}=1.24197.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B<0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-2.7-(0)}{1.24197}=-2.17396.$$

Use the standard normal distribution. Read cumulative probability $0.95$; the critical value is $-1.645$. $z=-2.17396<-1.645$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean time for A is shorter.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/large_normal_left.svg){width=82%}

### Worked Example 2.7.3: Find possible significance levels

A two-sided test of equal means is made from independent large samples with $n_x=80,\bar x=16.1,s_x^2=9$ and $n_y=60,\bar y=14.8,s_y^2=16$. Determine the p-value and the range of significance levels $\alpha$ at which $H_0$ is not rejected.

**Solution.**

$$\mathrm{SE}=\sqrt{\frac{9}{80}+\frac{16}{60}}=0.615765.$$

$$z=\frac{16.1-14.8}{0.615765}=2.11119.$$

$$p=2\{1-\Phi(|z|)\}=0.0347556.$$

With the convention reject if $p<\alpha$, non-rejection occurs for $0<\alpha\le 0.0347556$, approximately. If expressed as percentages, the boundary is 3.47556%. A table-based value may differ slightly due to rounding.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/normal_inverse_alpha.svg){width=82%}

### Stop and Think

**2.7-S.** Must the two population variances be equal to use the large-sample normal test with separate variance estimates?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.7-Y1.** Two independent large samples yield the following estimates.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 40 | 28 | 25 |
| B | 55 | 30 | 16 |

Test for a difference at 5%.

**2.7-Y2.** Two independent normal populations have known variances 25 and 36. The samples have sizes 12 and 16 and means 55 and 51. Test whether A exceeds B by more than 1 at 5%.

### Independent practice

**2.7-P1.** Independent large samples give the summaries below.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 50 | 71 | 100 |
| B | 64 | 74 | 81 |

Investigate at 2.5% whether A has the lower population mean.

**2.7-P2.** The populations are independent and normal with known SDs 4 and 5. Sample sizes are 16 and 25, sample means 104 and 102. Test equality of means at 1%.

**2.7-P3.** A normal test of $H_0:\Delta=0$ against $H_1:\Delta>0$ gives $z=1.88$. Find the range of significance levels in percent that lead to rejection.

**2.7-P4.** Explain why $\operatorname{Var}(\bar X-\bar Y)$ is a sum of two variance terms, rather than a difference, when the samples are independent.

**2.7-P5.** Large independent samples have sizes 100 and 64 with unbiased variances 25 and 16. The mean of B is 47. Determine the values of the mean of A that lead to a two-sided 5% rejection of equal means.

**2.7-P6.** One random sample contains 70 observations; the other contains only six strongly skewed observations, with unknown variance. Does the CLT automatically justify a two-sample normal test?

## Lesson 2.8: Confidence intervals for one mean

**Learning objectives.** Build confidence intervals for a population mean and interpret the confidence level.

### Confidence intervals are estimates of parameters

A confidence interval uses a sample to estimate a fixed unknown population mean. It has the general form
$$\text{point estimate}\ \pm\ \text{critical magnitude}\times\text{standard error}.$$
For an independent random normal sample with unknown variance, use
$$\bar x\pm t_{1-\alpha/2,n-1}\frac{s}{\sqrt n}.$$
When the sampling mean is normal with known variance, use $\bar x\pm z_{1-\alpha/2}\sigma/\sqrt n$. For a suitable large sample, use $s$ instead of $\sigma$ in the normal approximation. A central 95% interval has 2.5% in each tail; a 90% interval uses cumulative probability 0.95. The confidence interval formula is not printed in MF19, but the tables are provided.

A 95% confidence procedure means that in repeated independent sampling, about 95% of the intervals constructed in that way would contain the fixed population mean (exactly 95% under the exact model). It does not mean that 95% of individual observations lie within this interval, nor that the fixed mean has a new 95% probability of belonging to this particular realised interval. The interval provides a set of plausible parameter values at the specified confidence level.

![Shaded rejection region under the null hypothesis. Critical values are read using the specified tail(s).](diagrams/ci_central_t.svg){width=82%}

![Intervals with their point estimates and a reference value.](diagrams/ci_repeated_samples.svg){width=82%}

### Worked Example 2.8.1: A small-sample interval from raw data

Seven independently sampled times are assumed normal. Observations: 12.4, 11.6, 13.8, 12.1, 14, 13.2, 11.9. Calculate a 95% confidence interval for the population mean.

**Solution.**

$$\sum x=89,\quad \sum x^2=1137.02,\quad \bar x=12.7143.$$

$$s_x^2=\frac{1137.02-\frac{89^2}{7}}{6}=0.908095.$$

$$\mathrm{SE}=0.360178.$$

Use t with 6 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.447$.

$$\bar x\pm c\,\mathrm{SE}=12.7143\pm 2.447\times 0.360178.$$

The 95% confidence interval for $\mu$ is $(11.833,\ 13.5956)$.

![Intervals with their point estimates and a reference value.](diagrams/ci_one_raw.svg){width=82%}

### Worked Example 2.8.2: Known variance — use the normal reference

A normal population has known variance 16. A random sample of 25 has mean 83.4. Find a 90% confidence interval for the population mean.

**Solution.**

$$\bar x=83.4,\quad \sigma^2=16.$$

$$\mathrm{SE}=0.8.$$

Use the standard normal distribution; the cumulative probability is $0.95$ and the critical magnitude is $1.645$.

$$\bar x\pm c\,\mathrm{SE}=83.4\pm 1.645\times 0.8.$$

The 90% confidence interval for $\mu$ is $(82.0841,\ 84.7159)$.

### Worked Example 2.8.3: Relate an interval to a two-tailed test

A normal random sample has $n=9,\bar x=53,s^2=16$. Find a 95% confidence interval and decide whether a claim $\mu=50$ is rejected by the corresponding two-tailed 5% test.

**Solution.**

$$\bar x=53,\quad s_x^2=16.$$

$$\mathrm{SE}=1.33333.$$

Use t with 8 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.306$.

$$\bar x\pm c\,\mathrm{SE}=53\pm 2.306\times 1.33333.$$

The 95% confidence interval for $\mu$ is $(49.9253,\ 56.0747)$.

50 is inside the interval. For the matching two-tailed 5% test, do not reject $H_0$. Check using the test: 

$$\bar x=53,\quad s_x^2=16.$$

$$\mathrm{SE}=\sqrt{\frac{16}{9}}=1.33333.$$

$$H_0:\mu=50,\qquad H_1:\mu\ne50.$$

$$t=\frac{\bar x-(50)}{\mathrm{SE}}=\frac{53-(50)}{1.33333}=2.25.$$

Use Student’s t with $\nu=8$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.306$. $|t|=2.25<2.306$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean differs from 50.

![Intervals with their point estimates and a reference value.](diagrams/ci_test_relation.svg){width=82%}

### Stop and Think

**2.8-S.** Does a 95% confidence interval for the mean contain 95% of individual observations?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.8-Y1.** For an independent small normal sample, $n=8,\ \bar x=15.4,\ s^2=4$. Find a 90% confidence interval for the mean.

**2.8-Y2.** A random large sample gives $n=64,\ \bar x=76,\ s^2=25$. Use the normal approximation to construct a 99% confidence interval for the population mean.

### Independent practice

**2.8-P1.** Six independent normal observations are 47, 49, 52, 48, 50, 51. Construct a 95% confidence interval for the population mean.

**2.8-P2.** A normal random sample with unknown variance gives $n=10,\ \sum x=212,\ \sum x^2=4528$. Find a 90% interval for the population mean.

**2.8-P3.** A normal population has known SD 3. A random sample of 49 gives mean 32.6. Find a 95% confidence interval.

**2.8-P4.** The 95% confidence interval for mean mass is (98.6, 101.2) g. Comment on a claim that the population mean is 100 g and on a claim that it is 103 g.

**2.8-P5.** For $n=12$, state the t critical magnitudes for 90%, 95% and 99% intervals. Which is widest for the same data?

**2.8-P6.** A student uses 1.96 for a 95% interval from an independent sample of size 7 from a normal population of unknown variance. Explain the error and give the correct multiplier.

## Lesson 2.9: Confidence intervals for differences in means

**Learning objectives.** Choose and construct pooled t, normal or paired confidence intervals for mean differences.

### Estimate a contrast, not two separate means

Define $\Delta=\mu_A-\mu_B$ in the requested order. The centre of an interval for independent groups is $\bar x-\bar y$. For paired data, the centre is $\bar d$, with the sign of each difference defined consistently.

| Design | Reference and standard error |
|---|---|
| Independent normal samples, common unknown variance | $t_{n_x+n_y-2}$; $s_p\sqrt{1/n_x+1/n_y}$ |
| Independent normal samples with known variances | $N(0,1)$; $\sqrt{\sigma_A^2/n_x+\sigma_B^2/n_y}$ |
| Independent large samples, variances unknown | Approximate $N(0,1)$; $\sqrt{s_x^2/n_x+s_y^2/n_y}$ |
| Independent matched pairs, normal differences | $t_{n-1}$; $s_d/\sqrt n$ |

For each case take estimate $\pm$ the central confidence multiplier times SE. The paired interval requires normal differences, not equal variances of the original variables. An interval for the opposite contrast is obtained by negating both endpoints and reversing their order.

### Interpreting zero and nonzero reference values

An interval entirely above zero gives evidence of a positive difference under the corresponding two-sided test. If it contains zero, the data do not establish a difference at that level. The same logic applies to any proposed value $\delta_0$, not just zero. Do not compare two separate confidence intervals for individual means as a substitute for constructing an interval for their difference.

![Intervals with their point estimates and a reference value.](diagrams/ci_sign_interpretation.svg){width=82%}

### Worked Example 2.9.1: Small independent samples

Two independent random normal samples have the same unknown variance.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 8 | 24 | 4 |
| B | 10 | 21.5 | 9 |

Find the 95% confidence interval for $\mu_A-\mu_B$ and interpret the result.

**Solution.**

$$s_p^2=\frac{7\times 4+9\times 9}{16}=6.8125.$$

$$\mathrm{SE}=\sqrt{6.8125\left(\frac{1}{8}+\frac{1}{10}\right)}=1.23807.$$

Use t with 16 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.120$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=2.5\pm 2.120\times 1.23807.$$

The 95% confidence interval for $\mu_A-\mu_B$ is $(-0.124587,\ 5.12459)$.

The interval contains zero. There is insufficient evidence of a difference at the matching two-sided 5% level.

![Intervals with their point estimates and a reference value.](diagrams/ci_pooled_contrast.svg){width=82%}

### Worked Example 2.9.2: Large-sample interval with separate variances

Independent large samples give the following estimates.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 64 | 52.8 | 36 |
| B | 81 | 50.1 | 25 |

Find a 90% confidence interval for $\mu_A-\mu_B$.

**Solution.**

Use the normal approximation with separate unbiased variance estimates.

$$\mathrm{SE}=\sqrt{\frac{36}{64}+\frac{25}{81}}=0.93335.$$

Use the standard normal distribution; the cumulative probability is $0.95$ and the critical magnitude is $1.645$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=2.7\pm 1.645\times 0.93335.$$

The 90% confidence interval for $\mu_A-\mu_B$ is $(1.16478,\ 4.23522)$.

![Intervals with their point estimates and a reference value.](diagrams/ci_large_contrast.svg){width=82%}

### Worked Example 2.9.3: Confidence interval for paired improvements

The same eight units are measured before and after a change; the pairs are independently sampled and their differences normal.

| Unit | Before | After |
|---|---:|---:|
| 1 | 18 | 19 |
| 2 | 23 | 25 |
| 3 | 21 | 24 |
| 4 | 26 | 27 |
| 5 | 20 | 19 |
| 6 | 19 | 22 |
| 7 | 24 | 26 |
| 8 | 22 | 22 |

Find a 95% confidence interval for the population mean change.

**Solution.**

Use after minus before: 1, 2, 3, 1, -1, 3, 2, 0.

$$\sum d=11,\quad \sum d^2=29,\quad \bar d=1.375.$$

$$s_d^2=\frac{29-\frac{11^2}{8}}{7}=1.98214.$$

$$\mathrm{SE}=0.497763.$$

Use t with 7 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.365$.

$$\bar d\pm c\,\mathrm{SE}=1.375\pm 2.365\times 0.497763.$$

The 95% confidence interval for $\mu_d$ is $(0.197978,\ 2.55202)$.

![Join each matched pair; calculate one signed difference for each experimental unit.](diagrams/paired_ci_measurements.svg){width=82%}

### Worked Example 2.9.4: Reverse the contrast and interpret

A 90% confidence interval for $\mu_A-\mu_B$ is $(-4.7,-1.2)$. State the interval for $\mu_B-\mu_A$. Explain its meaning.

**Solution.**

If $-4.7<\Delta<-1.2$, then $1.2<-\Delta<4.7$. The interval is $(1.2,4.7)$. It excludes zero and is wholly positive, giving evidence at the two-sided 10% level that B has the greater mean.

![Intervals with their point estimates and a reference value.](diagrams/ci_reverse.svg){width=82%}

### Stop and Think

**2.9-S.** Why is the number of degrees of freedom for a paired confidence interval based on the number of pairs rather than twice that number?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.9-Y1.** Independent normal samples with common variance have these summaries.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 7 | 17 | 6 |
| B | 9 | 15.8 | 5 |

Find a 90% interval for the difference A minus B.

**2.9-Y2.** Eight independent normal paired differences are 3, -1, 0, 2, 4, 1, 5, 2. Find the 95% interval for their population mean.

### Independent practice

**2.9-P1.** Two independent normal samples with common unknown variance give: 

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 10 | 65.4 | 12 |
| B | 12 | 61.7 | 18 |

Calculate a 95% CI for the difference A minus B.

**2.9-P2.** Two independent random samples of sizes 80 and 60 have sample means 34.3 and 33.1 respectively. The corrected sums of squares are $S_{xx}=711$ and $S_{yy}=944$. Find the 99% confidence interval for the population mean difference $\mu_A-\mu_B$.

**2.9-P3.** Independent normal populations have known variances 4 and 9. Samples of 9 and 16 have means 22 and 20.5. Find the 95% CI for A minus B.

**2.9-P4.** An interval for $\mu_X-\mu_Y$ is $(-1.6,2.8)$. Obtain the interval for $\mu_Y-\mu_X$ and comment on equality.

**2.9-P5.** For ten independent matched pairs with normal differences, $\sum d=28,\sum d^2=116$. Find a 90% confidence interval for $\mu_d$.

**2.9-P6.** A 95% interval for $\mu_A-\mu_B$ is $(2.1,5.3)$. What can you conclude about proposed differences 0, 3 and 6?

## Lesson 2.10: Further confidence interval problems

**Learning objectives.** Recover sample summaries from intervals, change confidence levels, and link intervals with tests.

### Work backwards from an interval

If a two-sided confidence interval is $(L,U)$, then its midpoint and margin of error are
$$\widehat\theta=\frac{L+U}{2},\qquad M=\frac{U-L}{2}.$$
The same sample and reference distribution have the same point estimate and SE at every confidence level. Since $M=c\,\mathrm{SE}$, recover $\mathrm{SE}=M/c$ before changing the confidence multiplier. For a t interval, the sample size (and therefore the degrees of freedom) is needed to find the new multiplier. Use the specified confidence level, not the significance probability, as the central area. Rounded endpoints can give slightly different recovered estimates.

### Connection to tests

The central $100(1-\alpha)$% interval contains exactly those parameter values not rejected by the corresponding two-sided test at level $\alpha$, using the same SE and reference distribution. This does not automatically give the decision for a one-tailed test with the same numerical significance level. A two-sided 90% interval and a one-tailed 5% test share the same critical magnitude, but for a one-tailed test the direction matters.

Increasing confidence makes the interval wider, with the same data. Increasing the sample size reduces the SE for a fixed variance; in a t interval the multiplier also changes. For a normal interval with known variance, a required margin $M$ gives $n\ge(c\sigma/M)^2$; round up to a whole observation.

### Worked Example 2.10.1: Change the confidence level

A normal-based 90% confidence interval for a population mean difference is $(7.0196,9.9804)$. Find the 99% confidence interval based on the same sample.

**Solution.**

$$\widehat\Delta=\frac{7.0196+9.9804}{2}=8.5,\qquad M=1.48037.$$

$$\mathrm{SE}=\frac{M}{1.64485}\approx0.9.$$

Use the standard normal distribution; the cumulative probability is $0.995$ and the critical magnitude is $2.576$.

$$\widehat\Delta\pm c\,\mathrm{SE}=8.5\pm 2.576\times 0.9.$$

The 99% confidence interval for $\Delta$ is $(6.18175,\ 10.8182)$.

![Intervals with their point estimates and a reference value.](diagrams/ci_confidence_widths.svg){width=82%}

### Worked Example 2.10.2: Recover the mean and unbiased variance

A 95% t interval for a population mean based on 10 observations is $(16.39027,20.00973)$. Recover $\bar x$ and $s^2$ to three significant figures.

**Solution.**

$$\bar x=\frac{L+U}{2}=18.2,\quad M=\frac{U-L}{2}\approx 1.80973.$$

$$\mathrm{SE}=\frac{M}{2.26216}\approx0.8,\qquad s^2=10\mathrm{SE}^2\approx6.4.$$

The interval endpoints were rounded, so the recovered summaries are approximate.

### Worked Example 2.10.3: Plan a sample size

A normal population has known SD 8. Find the least sample size needed for a 95% interval for its mean with total width at most 3.

**Solution.**

$$2\times1.95996\frac{8}{\sqrt n}\le3\quad\Longrightarrow\quad n\ge\left(\frac{2(1.95996)(8)}{3}\right)^2=109.268.$$

The least integer is 110. Width means twice the margin of error. Use the unrounded quantile when a boundary is close.

### Worked Example 2.10.4: One-tailed significance and a two-tailed interval

Eight independent normal paired improvements are 4, 5, -1, 3, 8, 2, 7, 4. Test at 5% whether mean improvement exceeds 2 marks. Then construct a 95% CI and explain the results.

**Solution.**

$$\sum d=32,\quad \sum d^2=184,\quad \bar d=4.$$

$$s_d^2=\frac{184-\frac{32^2}{8}}{7}=8.$$

$$\mathrm{SE}=\sqrt{\frac{8}{8}}=1.$$

$$H_0:\mu_d=2,\qquad H_1:\mu_d>2.$$

$$t=\frac{\bar d-(2)}{\mathrm{SE}}=\frac{4-(2)}{1}=2.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.895$. $t=2>1.895$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean improvement exceeds 2 marks.

$$\sum d=32,\quad \sum d^2=184,\quad \bar d=4.$$

$$s_d^2=\frac{184-\frac{32^2}{8}}{7}=8.$$

$$\mathrm{SE}=1.$$

Use t with 7 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.365$.

$$\bar d\pm c\,\mathrm{SE}=4\pm 2.365\times 1.$$

The 95% confidence interval for $\mu_d$ is $(1.63538,\ 6.36462)$.

The one-tailed test rejects whereas the central 95% interval contains 2. This is not contradictory: the two procedures use different critical magnitudes. The matching central 90% interval has a lower endpoint above 2.

![Intervals with their point estimates and a reference value.](diagrams/ci_one_tail_vs_two.svg){width=82%}

### Stop and Think

**2.10-S.** For the same sample, which interval is wider: 90% or 99%? Does the midpoint change?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.10-Y1.** A normal-based 95% interval is (11.04, 14.96). Recover its midpoint and SE, then find the 90% interval.

**2.10-Y2.** A 95% t interval for $n=9$ is $(8.694,13.306)$. Find the mean and unbiased variance (to 3 s.f.).

### Independent practice

**2.10-P1.** A 90% normal interval is $(25.533,28.467)$. Find the 95% interval for the same sample.

**2.10-P2.** A 90% t confidence interval, based on 12 observations, is $(28.44472,31.55528)$. Calculate a 99% interval using the same data.

**2.10-P3.** A normal population has known SD 5. What is the least sample size for a 99% CI whose half-width is at most 1.2?

**2.10-P4.** A 95% interval for $\Delta$ is $(0.4,4.8)$. State the conclusion for testing $H_0:\Delta=0$ against $H_1:\Delta\ne0$ at 5%, and against $H_1:\Delta<0$ at 5%.

**2.10-P5.** Two confidence intervals calculated from the same sample and normal procedure have midpoints 24.1 and 25.0. Explain why this cannot be caused solely by changing the confidence level.

**2.10-P6.** A two-sided normal test gives $|z|=2.08$. At what confidence levels would the corresponding central CI exclude the null value?

## Lesson 2.11: Choosing and evaluating statistical tests

**Learning objectives.** Select the procedure independently, justify assumptions and detect invalid methods.

### A decision guide for the methods in Paper 4

Start with the sampling design and parameter, not the formula. Is the question about one mean, a contrast of two independent means, or the mean of matched differences? For paired observations, reduce the data to one signed difference per pair. For independent samples, check whether variances are known, both samples are sufficiently large, or the populations are normal with a common unknown variance.

| Circumstances | Procedure | Assumptions to state when requested |
|---|---|---|
| One small sample, variance unknown | One-sample t | Independent random observations; normal population |
| Matched pairs | Paired t | Independent random pairs; normally distributed differences |
| Two small independent samples, common unknown variance | Pooled two-sample t | Independent random samples; both populations normal; equal population variances |
| Independent samples with known variances | Normal test | Normal sampling distributions (normal populations or justified CLT); independence |
| Two sufficiently large independent samples, unknown variances | Approximate normal test | Independent random samples; finite variance; CLT justified |

For a confidence interval use the same design and SE, then take the central quantile. A normal assumption refers to the population (or paired differences), not a requirement that a small observed sample look perfectly bell-shaped. A random sample design supports inference; equal sample sizes alone do not imply matching. If conditions are not met, explain the limitation. A suitable non-parametric procedure may be appropriate in later chapters; do not force a t-test onto every small dataset.

### Reporting evidence

A test can support a claim about a population parameter under stated assumptions, not prove that a proposed mechanism caused the change. A significant result can be small in practical terms. An interval indicates uncertainty and possible effect sizes. Select the alternative based on the stated question, even if the observed difference has the opposite sign.

![The independent groups have no pairwise links; each matched pair supplies one difference.](diagrams/sampling_design.svg){width=82%}

### Worked Example 2.11.1: Select without calculating

Identify the method for each situation: (a) nine normal observations, unknown variance; (b) ten matched before/after measurements, normal differences; (c) two independent normal samples of sizes 8 and 11, equal unknown variance; (d) two random samples of 70 and 90, unknown variances.

**Solution.**

(a) One-sample t, 8 df. (b) Paired t, 9 df. (c) Pooled t, 17 df. (d) Normal approximation using separate estimates. These choices follow the sampling design and variance assumptions, not the names of the variables.

### Worked Example 2.11.2: Detect an unjustified assumption

A laboratory measures two independent groups of size 5. Each group is strongly skewed, with noticeably different spreads. A student uses a pooled t-test. Explain two reasons why its model is questionable. Suggest what could improve the investigation.

**Solution.**

The small samples do not justify the normal approximation, and the common-variance assumption for the pooled t model is questionable. Larger independently sampled groups may permit the separate-variance normal approximation. Alternatively, a suitable non-parametric method could be considered if its own conditions are met. A formal F-test or Welch calculation is not required here.

### Worked Example 2.11.3: Why discarding the pairing can change a decision

Eight items are measured twice. Assume independent pairs and normally distributed differences.

| Unit | Before | After |
|---|---:|---:|
| 1 | 40 | 43 |
| 2 | 45 | 47 |
| 3 | 30 | 33 |
| 4 | 60 | 61 |
| 5 | 42 | 45 |
| 6 | 52 | 54 |
| 7 | 36 | 38 |
| 8 | 55 | 58 |

Choose and perform the appropriate 5% test for a mean increase. Explain why treating these as independent samples could lose information.

**Solution.**

Use the paired differences. $$\sum d=19,\quad \sum d^2=49,\quad \bar d=2.375.$$

$$s_d^2=\frac{49-\frac{19^2}{8}}{7}=0.553571.$$

$$\mathrm{SE}=\sqrt{\frac{0.553571}{8}}=0.263052.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d>0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{2.375-(0)}{0.263052}=9.02863.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.895$. $t=9.02863>1.895$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean paired increase is positive.

If the columns were incorrectly treated as independent groups, the pooled statistic would be 0.479146, much smaller in this example than the paired statistic 9.02863. The within-item changes vary much less than the original measurements. The pooled independent model is not justified because the measurements on the same item are linked.

![Join each matched pair; calculate one signed difference for each experimental unit.](diagrams/pairing_reduces_variability.svg){width=82%}

### Stop and Think

**2.11-S.** If a question supplies two small normal samples but says nothing about equal variances, what extra assumption is needed before applying the pooled t-test?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.11-Y1.** A factory compares two independent random samples of 45 and 55 with unknown, possibly unequal variances. Identify the test, assumptions and SE formula.

**2.11-Y2.** Six randomly selected trees have leaf sizes measured before and after treatment. The normal distributions of the individual measurements are not specified. State the appropriate assumption and how to define the test statistic.

### Independent practice

**2.11-P1.** Choose the appropriate procedure for independent normal samples of size 8 and 12 if both population variances are known. Explain why sample size alone is not decisive.

**2.11-P2.** Two sample variances are 8.2 and 8.4. Does this prove the population variances equal?

**2.11-P3.** A study reports a statistically significant difference from zero but the 95% interval for the increase is (0.01, 0.04) units. Explain why a manager might still not adopt the change.

**2.11-P4.** A student tests two independent samples using $n_x+n_y$ as the t degrees of freedom. Correct the expression and explain the two lost degrees of freedom.

**2.11-P5.** The alternative is that a new method reduces mean duration. A student defines $d=\text{old}-\text{new}$ and uses a lower-tailed test. Correct the alternative.

**2.11-P6.** A sample of 8 participants is chosen by the experimenter because they improved most. Can a small p-value from a t-test establish a claim about the entire population?

## Lesson 2.12: Mixed examination problems

**Learning objectives.** Combine method selection, testing, interval construction, assumptions and reverse calculations in examination-style problems.

### Plan before calculating

In this final lesson, titles do not identify which statistical procedure to use. Read the context and parameter first. Write population hypotheses, select the correct reference distribution and degrees of freedom, retain the requested contrast, and end with a contextual conclusion. Where a test statistic is used, show its calculation and compare it with a critical value (or an equivalent p-value). Where an interval is requested, show the critical quantile and SE. All marks below are suggested practice allocations, not official Cambridge marks.

### Worked Example 2.12.1: Example A — manufacturing adjustment

A calibration process is applied to eight instruments. The same instrument is measured before and after calibration.

| Unit | Before | After |
|---|---:|---:|
| 1 | 12 | 14 |
| 2 | 15 | 16 |
| 3 | 13 | 12 |
| 4 | 16 | 19 |
| 5 | 11 | 13 |
| 6 | 14 | 15 |
| 7 | 13 | 16 |
| 8 | 17 | 18 |

(a) State a necessary distributional assumption. [1]

(b) Investigate a change in mean at the 5% level. [6]

(c) Calculate a matching confidence interval. [3]

**Solution.**

(a) The population of differences is normal; pairs are independently sampled.

(b) Use paired differences after minus before: 2, 1, -1, 3, 2, 1, 3, 1.

$$\sum d=12,\quad \sum d^2=30,\quad \bar d=1.5.$$

$$s_d^2=\frac{30-\frac{12^2}{8}}{7}=1.71429.$$

$$\mathrm{SE}=\sqrt{\frac{1.71429}{8}}=0.46291.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d\ne0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{1.5-(0)}{0.46291}=3.24037.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.365$. $|t|=3.24037>2.365$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean changes.

(c) $$\sum d=12,\quad \sum d^2=30,\quad \bar d=1.5.$$

$$s_d^2=\frac{30-\frac{12^2}{8}}{7}=1.71429.$$

$$\mathrm{SE}=0.46291.$$

Use t with 7 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.365$.

$$\bar d\pm c\,\mathrm{SE}=1.5\pm 2.365\times 0.46291.$$

The 95% confidence interval for $\mu_d$ is $(0.405392,\ 2.59461)$.

![Join each matched pair; calculate one signed difference for each experimental unit.](diagrams/mixed_calibration.svg){width=82%}

### Worked Example 2.12.2: Example B — two independent samples

Two independently sampled normal populations have a common unknown variance. Group A gives $n_x=7,\sum x=168,\sum x^2=4104$; B gives $n_y=9,\sum y=189,\sum y^2=4029$. (a) Find the pooled variance. [3] (b) Test at 5% whether A has the greater population mean. [5] (c) Find a 90% interval for A minus B. [3]

**Solution.**

$$\sum x=168,\quad \sum x^2=4104,\quad \bar x=24.$$

$$s_x^2=\frac{4104-\frac{168^2}{7}}{6}=12.$$

$$\sum y=189,\quad \sum y^2=4029,\quad \bar y=21.$$

$$s_y^2=\frac{4029-\frac{189^2}{9}}{8}=7.5.$$

(a) $$s_p^2=\frac{6\times 12+8\times 7.5}{14}=9.42857.$$

(b) $$\sum x=168,\quad \sum x^2=4104,\quad \bar x=24.$$

$$s_x^2=\frac{4104-\frac{168^2}{7}}{6}=12.$$

$$\sum y=189,\quad \sum y^2=4029,\quad \bar y=21.$$

$$s_y^2=\frac{4029-\frac{189^2}{9}}{8}=7.5.$$

$$s_p^2=\frac{6\times 12+8\times 7.5}{14}=9.42857.$$

$$\mathrm{SE}=\sqrt{9.42857\left(\frac{1}{7}+\frac{1}{9}\right)}=1.54744.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B>0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{3-(0)}{1.54744}=1.93869.$$

Use Student’s t with $\nu=14$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.761$. $t=1.93869>1.761$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean for A is greater.

(c) $$s_p^2=\frac{6\times 12+8\times 7.5}{14}=9.42857.$$

$$\mathrm{SE}=\sqrt{9.42857\left(\frac{1}{7}+\frac{1}{9}\right)}=1.54744.$$

Use t with 14 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.761$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=3\pm 1.761\times 1.54744.$$

The 90% confidence interval for $\mu_A-\mu_B$ is $(0.274485,\ 5.72551)$.

![Intervals with their point estimates and a reference value.](diagrams/mixed_pooled_interval.svg){width=82%}

### Worked Example 2.12.3: Example C — a claim from large samples

Two independent large random samples give the following unbiased estimates.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 80 | 14.4 | 16 |
| B | 64 | 13.2 | 25 |

(a) State the reason for the normal approximation. [1] (b) Test equality of means at 5%. [5] (c) Find a 95% CI for A minus B and comment on the claim of equality. [3]

**Solution.**

(a) Both samples are sufficiently large for the CLT, assuming finite variances. Use separate estimates.

(b) $$\mathrm{SE}=\sqrt{\frac{16}{80}+\frac{25}{64}}=0.768521.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{1.2-(0)}{0.768521}=1.56144.$$

Use the standard normal distribution. Read cumulative probability $0.975$; the critical values are $\pm1.960$. $|z|=1.56144<1.960$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population means differ.

(c) $$\mathrm{SE}=\sqrt{\frac{16}{80}+\frac{25}{64}}=0.768521.$$

Use the standard normal distribution; the cumulative probability is $0.975$ and the critical magnitude is $1.960$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=1.2\pm 1.960\times 0.768521.$$

The 95% confidence interval for $\mu_A-\mu_B$ is $(-0.306274,\ 2.70627)$.

The interval includes zero, which agrees with the corresponding two-sided test.

### Stop and Think

**2.12-S.** What should be identified before choosing a formula: the two sample sizes or the relationship between the observations?

### Your Turn

Work independently. For tests, show the method, hypotheses, statistic, critical value and contextual conclusion.

**2.12-Y1.** A random normal sample with unknown variance gives $n=9,\ \bar x=6.7,\ s^2=1.44$. Test whether the population mean exceeds 6 at 5%, then construct the 90% confidence interval.

**2.12-Y2.** Two independent large samples give the following summaries.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 50 | 82 | 36 |
| B | 45 | 80 | 49 |

Select a test, state hypotheses, calculate the statistic and give the decision and contextual conclusion at 5%.

### Examination practice

**2.12-P1.** The same eight pupils complete a timed accuracy test before and after a course. Scores are shown below.

| Unit | Before | After |
|---|---:|---:|
| 1 | 62 | 65 |
| 2 | 58 | 57 |
| 3 | 67 | 70 |
| 4 | 71 | 76 |
| 5 | 55 | 59 |
| 6 | 60 | 63 |
| 7 | 64 | 66 |
| 8 | 68 | 68 |

(a) Explain why a paired procedure is appropriate and state a distributional assumption. [2]

(b) Test at 5% whether the mean score increases. [6]

(c) Find a 95% confidence interval for the mean increase. [3] **[11 marks]**

**2.12-P2.** Random independent samples from two normal populations of common unknown variance give $n_x=10,\sum x=306,\sum x^2=9420$ and $n_y=8,\sum y=232,\sum y^2=6784$. (a) Calculate the pooled variance. [3] (b) Test equality of population means at 5%. [5] (c) Find a 95% CI for the difference A minus B. [3] **[11 marks]**

**2.12-P3.** Independent random samples of large sizes give these unbiased estimates.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 48 | 103.2 | 16 |
| B | 64 | 105.4 | 36 |

(a) Justify the choice of reference distribution. [1] (b) Test whether A has a smaller mean at 2.5%. [5] (c) Construct the 95% interval for A minus B. [3] (d) State the interval for B minus A. [1] **[10 marks]**

**2.12-P4.** A random sample of seven readings is assumed to be drawn from a normal population with unknown variance. Observations: 7.6, 8.2, 7.8, 8.4, 7.7, 8.1, 8. (a) Find unbiased estimates of mean and variance. [2] (b) Find the 99% CI for the population mean. [3] (c) Use the interval to assess a claim that the mean is 8. [2] **[7 marks]**

**2.12-P5.** For six independently sampled pairs with normal differences, $$\sum x=111,\qquad \sum y=119,\qquad \sum xy=2225,$$

$$\sum x^2=2083,\qquad \sum y^2=2387.$$

Let $D=Y-X$. (a) Obtain $\sum d$ and $\sum d^2$. [2] (b) Calculate the unbiased variance of $D$. [2] (c) Test whether the mean increase exceeds 1 at 5%. [5] **[9 marks]**

**2.12-P6.** A 95% t interval based on 12 observations from a normal population is

$$(22.72926,\ 25.27074).$$

(a) Recover the sample mean and unbiased variance to 3 s.f. [3] (b) Calculate a 90% confidence interval. [2] (c) State whether a two-sided test at 10% rejects a population mean of 23. [1] **[6 marks]**

**2.12-P7.** Independent large samples provide the following unbiased estimates.

| Group | Sample size | Mean | Unbiased variance |
|---|---:|---:|---:|
| A | 60 | 42 | 25 |
| B | 80 | 40.4 | 36 |

A two-tailed normal test of equal population means is performed at $k$%. Find the set of values of $k$ for which the null hypothesis is not rejected. Show your method. **[5 marks]**

**2.12-P8.** Independent normal populations have common unknown variance. Sample B has $n_y=10,\bar y=76,s_y^2=25$. Sample A has $n_x=8,s_x^2=16$ and unknown mean $k$. (a) Find $s_p^2$. [2] (b) Determine the range of $k$ giving rejection of $H_0:\mu_A-\mu_B=2$ in favour of $H_1:\mu_A-\mu_B>2$ at 5%. [4] **[6 marks]**

**2.12-P9.** An independent two-sample t interval is to be constructed under the common-variance model. The first sample has size 10 and SD 3; the second has size 15. The pooled estimate is $13.2609$. (a) Recover the second sample SD (3 s.f.). [3] (b) Explain whether a pooled t-test requires the two observed variances to be identical. [1] **[4 marks]**

**2.12-P10.** Two independent normal populations have known SDs 2.5 and 3.0. Random samples of sizes 9 and 16 have means 24 and 21. (a) State why a normal procedure can be used. [1] (b) Test at 5% whether the mean of A exceeds B by more than one unit. [5] (c) Construct a 90% CI for the mean difference and relate its lower endpoint to the test. [3] **[9 marks]**

**2.12-P11.** A study has six unrelated patients receiving treatment and six unrelated patients receiving a control. Their outcomes are highly skewed. The report states that a paired t-test was chosen because the group sizes are equal and a non-significant result proves the treatments equally effective. (a) Identify the sampling-design error. [1] (b) Explain a distributional difficulty for small-sample parametric tests. [1] (c) Correct the interpretation. [1] (d) Suggest one improvement to the design or method. [1] **[4 marks]**

**2.12-P12.** Nine randomly selected devices are measured before and after an upgrade. The independent signed gains are 2, 3, 0, 1, 4, 2, -1, 3, 2. (a) State the assumption needed to carry out a t-test. [1] (b) Test whether the mean gain is positive at 5%. [5] (c) Find a 95% CI for the mean gain. [3] (d) Explain whether the data establish that the mean gain exceeds 1 unit at the two-sided 5% level. [1] **[10 marks]**

## Revision Sheet

### Given in MF19 (pages 38–41 of the 2026–2027 syllabus)

$$\bar x=\frac{\sum x}{n},\quad s^2=\frac{\sum(x-\bar x)^2}{n-1}=\frac{1}{n-1}\left\{\sum x^2-\frac{(\sum x)^2}{n}\right\}.$$
$$\bar X\approx N\left(\mu,\frac{\sigma^2}{n}\right)\text{ under the CLT};\qquad s_p^2=\frac{S_{xx}+S_{yy}}{n_x+n_y-2}.$$

Normal cumulative probability and t critical value tables are provided. The t table has cumulative probability columns, not significance-level columns. The row $\nu=\infty$ corresponds to the normal quantiles.

### You need to know: choose the correct standard error

| Design | Standard error | Reference |
|---|---|---|
| One small normal sample | $s/\sqrt n$ | $t_{n-1}$ |
| One sample, normal mean, known variance | $\sigma/\sqrt n$ | $N(0,1)$ |
| One suitable large sample | $s/\sqrt n$ | Approx. $N(0,1)$ |
| Two independent normal samples, equal unknown variance | $s_p\sqrt{1/n_x+1/n_y}$ | $t_{n_x+n_y-2}$ |
| Independent normal means, known variances | $\sqrt{\sigma_A^2/n_x+\sigma_B^2/n_y}$ | $N(0,1)$ |
| Independent sufficiently large samples | $\sqrt{s_x^2/n_x+s_y^2/n_y}$ | Approx. $N(0,1)$ |
| Independent matched pairs, normal differences | $s_d/\sqrt n$ | $t_{n-1}$ |

$$s_p^2=\frac{(n_x-1)s_x^2+(n_y-1)s_y^2}{n_x+n_y-2},\qquad d_i=y_i-x_i.$$

$$\text{Test statistic}=\frac{\text{estimate}-\text{null parameter value}}{\mathrm{SE}}.$$
$$\text{Confidence interval}=\text{estimate}\pm c\,\mathrm{SE}.$$

| Procedure | Cumulative probability for positive critical value |
|---|---|
| Upper/lower one-tailed test at $\alpha$ | $1-\alpha$ (negative critical value for lower tail) |
| Two-tailed test at $\alpha$ | $1-\alpha/2$ |
| Central $100(1-\alpha)$% CI | $1-\alpha/2$ |

### Examination checklist

- Define the population parameter and the order of the contrast. Identify the sampling design.
- State hypotheses in population notation and the necessary assumptions. Do not use sample means in $H_0$.
- Use unbiased variance estimates; keep zero and signed paired differences; use pooled variance only under the common-variance model.
- Choose the correct distribution, degrees of freedom, tail, critical value and standard error. Show working.
- Compare with the critical region or p-value; state reject or do not reject $H_0$. Conclude in context, without claiming proof of equality.
- Give interval endpoints in the requested order and interpret whether the reference value is included. Keep full precision and round only at the end.

## Teacher solutions

Worked Examples already contain complete solutions. All Stop and Think, Your Turn and Independent/Examination Practice answers follow. Equivalent methods and equivalent rounding are acceptable. Unless otherwise specified, numerical answers may be rounded to three significant figures. For thresholds, use unrounded values or the published table consistently.

### Lesson 2.1: Solutions

**2.1-S.** It halves. The population mean and population SD do not change.

**2.1-Y1.** $$\sum x=45,\quad \sum x^2=415,\quad \bar x=9.$$

$$s_x^2=\frac{415-\frac{45^2}{5}}{4}=2.5.$$

SE $=0.707107.$

**2.1-Y2.** $s^2=\frac{11}{10}\times25=27.5$; $\mathrm{SE}=\sqrt{27.5/11}=1.58114$.

**2.1-P1.** $$\sum x=227,\quad \sum x^2=7409,\quad \bar x=32.4286.$$

$$s_x^2=\frac{7409-\frac{227^2}{7}}{6}=7.95238.$$

**2.1-P2.** $$\sum x=195,\quad \sum x^2=2695,\quad \bar x=13.$$

$$s_x^2=\frac{2695-\frac{195^2}{15}}{14}=11.4286.$$ The numerator is $S_{xx}=160$.

**2.1-P3.** $\sum x=160$ and $\sum x^2=19(9)+160^2/20=1451$.

**2.1-P4.** $\bar X\sim N(120,0.64)$, $z=1.5$. Probability $=0.0668072$.

**2.1-P5.** $E(\bar X)=80$, $\mathrm{SE}=15/10=1.5$. The CLT applies to a sufficiently large independent sample with finite variance.

**2.1-P6.** Divide by 9 for an unbiased estimate. Dividing by 10 gives the descriptive variance of the observed sample.

### Lesson 2.2: Solutions

**2.2-S.** No. The alternative defines the right tail. A negative statistic is not in that rejection region.

**2.2-Y1.** $p=0.995$, critical values $\pm2.576$.

**2.2-Y2.** $$\bar x=104.2,\quad \sigma^2=36.$$

$$\mathrm{SE}=\sqrt{\frac{36}{16}}=1.5.$$

$$H_0:\mu=100,\qquad H_1:\mu>100.$$

$$z=\frac{\bar x-(100)}{\mathrm{SE}}=\frac{104.2-(100)}{1.5}=2.8.$$

Use the standard normal distribution. Read cumulative probability $0.95$; the critical value is $1.645$. $z=2.8>1.645$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that mean output exceeds 100 units.

**2.2-P1.** $H_0:\mu=12$, $H_1:\mu\ne12$. Critical values $\pm1.645$.

**2.2-P2.** $-1.83>-1.960$; do not reject $H_0$.

**2.2-P3.** $p=2\Phi(-2.12)=0.034006$. At 5% and 10%, but not 1%.

**2.2-P4.** $$\bar x=78.8,\quad \sigma^2=25.$$

$$\mathrm{SE}=\sqrt{\frac{25}{25}}=1.$$

$$H_0:\mu=80,\qquad H_1:\mu\ne80.$$

$$z=\frac{\bar x-(80)}{\mathrm{SE}}=\frac{78.8-(80)}{1}=-1.2.$$

Use the standard normal distribution. Read cumulative probability $0.975$; the critical values are $\pm1.960$. $|z|=1.2<1.960$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean differs from 80.

**2.2-P5.** There is insufficient evidence to support the alternative at the stated significance level; non-rejection does not prove the null value.

**2.2-P6.** No at 10% because the rejection region is larger; yes at 1% because it is smaller.

### Lesson 2.3: Solutions

**2.3-S.** Use $\nu=7$ and cumulative probability 0.975. The magnitude is 2.365.

**2.3-Y1.** $$\bar x=33.8,\quad s_x^2=4.$$

$$\mathrm{SE}=\sqrt{\frac{4}{7}}=0.755929.$$

$$H_0:\mu=32,\qquad H_1:\mu>32.$$

$$t=\frac{\bar x-(32)}{\mathrm{SE}}=\frac{33.8-(32)}{0.755929}=2.38118.$$

Use Student’s t with $\nu=6$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.943$. $t=2.38118>1.943$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean exceeds 32.

**2.3-Y2.** $$\sum x=83,\quad \sum x^2=1159,\quad \bar x=13.8333.$$

$$s_x^2=\frac{1159-\frac{83^2}{6}}{5}=2.16667.$$

$$\mathrm{SE}=\sqrt{\frac{2.16667}{6}}=0.600925.$$

$$H_0:\mu=15,\qquad H_1:\mu<15.$$

$$t=\frac{\bar x-(15)}{\mathrm{SE}}=\frac{13.8333-(15)}{0.600925}=-1.94145.$$

Use Student’s t with $\nu=5$ degrees of freedom. Read cumulative probability $0.9$; the critical value is $-1.476$. $t=-1.94145<-1.476$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 10% significance level to suggest that the population mean is below 15.

**2.3-P1.** (a) $2.201$. (b) $\pm2.896$.

**2.3-P2.** $$\sum x=162,\quad \sum x^2=3300,\quad \bar x=20.25.$$

$$s_x^2=\frac{3300-\frac{162^2}{8}}{7}=2.78571.$$

$$\mathrm{SE}=\sqrt{\frac{2.78571}{8}}=0.590097.$$

$$H_0:\mu=20,\qquad H_1:\mu\ne20.$$

$$t=\frac{\bar x-(20)}{\mathrm{SE}}=\frac{20.25-(20)}{0.590097}=0.423659.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.365$. $|t|=0.423659<2.365$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean differs from 20.

**2.3-P3.** $$\sum x=842,\quad \sum x^2=78816,\quad \bar x=93.5556.$$

$$s_x^2=\frac{78816-\frac{842^2}{9}}{8}=5.27778.$$

$$\mathrm{SE}=\sqrt{\frac{5.27778}{9}}=0.76578.$$

$$H_0:\mu=96,\qquad H_1:\mu<96.$$

$$t=\frac{\bar x-(96)}{\mathrm{SE}}=\frac{93.5556-(96)}{0.76578}=-3.1921.$$

Use Student’s t with $\nu=8$ degrees of freedom. Read cumulative probability $0.99$; the critical value is $-2.896$. $t=-3.1921<-2.896$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 1% significance level to suggest that the population mean strength is less than 96.

**2.3-P4.** Left: $-2.02<-1.812$, reject. Two-tailed: $2.02<2.228$, do not reject.

**2.3-P5.** $|\bar x-12|\le2.131(4/4)$, so approximately $9.869\le\bar x\le14.131$.

**2.3-P6.** Small size alone does not justify a t-test; the exact reference requires a normal population and independent random observations.

### Lesson 2.4: Solutions

**2.4-S.** No. Its formula is a weighted mean with positive weights $n_x-1$ and $n_y-1$.

**2.4-Y1.** $$s_p^2=\frac{8\times 16+12\times 9}{20}=11.8.$$

**2.4-Y2.** $$\sum x=105,\quad \sum x^2=1603,\quad \bar x=15.$$

$$s_x^2=\frac{1603-\frac{105^2}{7}}{6}=4.66667.$$

$$\sum y=144,\quad \sum y^2=2344,\quad \bar y=16.$$

$$s_y^2=\frac{2344-\frac{144^2}{9}}{8}=5.$$

$$s_p^2=\frac{6\times 4.66667+8\times 5}{14}=4.85714.$$

**2.4-P1.** $$s_p^2=\frac{7\times 25+11\times 16}{18}=19.5.$$

$s_p=4.41588.$

**2.4-P2.** $$\sum x=30,\quad \sum x^2=190,\quad \bar x=6.$$

$$s_x^2=\frac{190-\frac{30^2}{5}}{4}=2.5.$$

$$\sum y=51,\quad \sum y^2=451,\quad \bar y=8.5.$$

$$s_y^2=\frac{451-\frac{51^2}{6}}{5}=3.5.$$

$$s_p^2=\frac{4\times 2.5+5\times 3.5}{9}=3.05556.$$

**2.4-P3.** $\nu=14$ and $s_p^2=\frac{38+54}{14}=\frac{46}{7}$.

**2.4-P4.** $14(6)=4(3.5)+10s_y^2$, so $s_y^2=7$.

**2.4-P5.** Equal sample sizes imply equal degrees-of-freedom weights, so the weighted average is the ordinary average.

**2.4-P6.** The observations are paired. The relevant sample consists of the signed differences; the variance of differences depends on how the two measurements are associated.

### Lesson 2.5: Solutions

**2.5-S.** $\nu=7+9-2=14$.

**2.5-Y1.** $$\bar x=12.1,\quad s_x^2=2.1.$$

$$\bar y=10.3,\quad s_y^2=2.5.$$

$$s_p^2=\frac{8\times 2.1+6\times 2.5}{14}=2.27143.$$

$$\mathrm{SE}=\sqrt{2.27143\left(\frac{1}{9}+\frac{1}{7}\right)}=0.75952.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B>0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{1.8-(0)}{0.75952}=2.36992.$$

Use Student’s t with $\nu=14$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.761$. $t=2.36992>1.761$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that A has the greater population mean.

**2.5-Y2.** $$\bar x=26.2,\quad s_x^2=9.$$

$$\bar y=28,\quad s_y^2=4.$$

$$s_p^2=\frac{5\times 9+9\times 4}{14}=5.78571.$$

$$\mathrm{SE}=\sqrt{5.78571\left(\frac{1}{6}+\frac{1}{10}\right)}=1.24212.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B<0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-1.8-(0)}{1.24212}=-1.44914.$$

Use Student’s t with $\nu=14$ degrees of freedom. Read cumulative probability $0.9$; the critical value is $-1.345$. $t=-1.44914<-1.345$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 10% significance level to suggest that A has the smaller population mean.

**2.5-P1.** $$\sum x=153,\quad \sum x^2=3919,\quad \bar x=25.5.$$

$$s_x^2=\frac{3919-\frac{153^2}{6}}{5}=3.5.$$

$$\sum y=140,\quad \sum y^2=3930,\quad \bar y=28.$$

$$s_y^2=\frac{3930-\frac{140^2}{5}}{4}=2.5.$$

$$s_p^2=\frac{5\times 3.5+4\times 2.5}{9}=3.05556.$$

$$\mathrm{SE}=\sqrt{3.05556\left(\frac{1}{6}+\frac{1}{5}\right)}=1.05848.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-2.5-(0)}{1.05848}=-2.36189.$$

Use Student’s t with $\nu=9$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.262$. $|t|=2.36189>2.262$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the mean lifetimes differ.

**2.5-P2.** $$\bar x=43.1,\quad s_x^2=6.25.$$

$$\bar y=41.7,\quad s_y^2=4.$$

$$s_p^2=\frac{9\times 6.25+7\times 4}{16}=5.26562.$$

$$\mathrm{SE}=\sqrt{5.26562\left(\frac{1}{10}+\frac{1}{8}\right)}=1.08847.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B>0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{1.4-(0)}{1.08847}=1.28621.$$

Use Student’s t with $\nu=16$ degrees of freedom. Read cumulative probability $0.99$; the critical value is $2.583$. $t=1.28621<2.583$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 1% significance level to suggest that A has the greater mean.

**2.5-P3.** $$\bar x=57,\quad s_x^2=12.$$

$$\bar y=53,\quad s_y^2=10.$$

$$s_p^2=\frac{6\times 12+8\times 10}{14}=10.8571.$$

$$\mathrm{SE}=\sqrt{10.8571\left(\frac{1}{7}+\frac{1}{9}\right)}=1.66053.$$

$$H_0:\mu_A-\mu_B=2,\qquad H_1:\mu_A-\mu_B>2.$$

$$t=\frac{\bar x-\bar y-(2)}{\mathrm{SE}}=\frac{4-(2)}{1.66053}=1.20443.$$

Use Student’s t with $\nu=14$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.761$. $t=1.20443<1.761$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the mean for A exceeds B by more than 2 units.

**2.5-P4.** $\nu=18$; $\pm t_{0.975,18}=\pm2.101$.

**2.5-P5.** $$s_p^2=\frac{8\times 9+6\times 4}{14}=6.85714.$$

$\bar x<20-1.761\sqrt{6.85714(1/9+1/7)}\approx17.6757$.

**2.5-P6.** Pool the two unbiased estimates under the common variance assumption. Use $\mathrm{SE}=s_p\sqrt{1/n_x+1/n_y}$. The pooled t reference uses $n_x+n_y-2$ degrees of freedom.

### Lesson 2.6: Solutions

**2.6-S.** No. It is a valid observation of the change. Keep it and use the original number of pairs in $n-1$.

**2.6-Y1.** Differences: 1, 3, 2, 0, 4, -1.

$$\sum d=9,\quad \sum d^2=31,\quad \bar d=1.5.$$

$$s_d^2=\frac{31-\frac{9^2}{6}}{5}=3.5.$$

$$\mathrm{SE}=\sqrt{\frac{3.5}{6}}=0.763763.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d>0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{1.5-(0)}{0.763763}=1.96396.$$

Use Student’s t with $\nu=5$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $2.015$. $t=1.96396<2.015$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean change is positive.

**2.6-Y2.** $$\bar d=-1.8,\quad s_d^2=4.4.$$

$$\mathrm{SE}=\sqrt{\frac{4.4}{10}}=0.663325.$$

$$H_0:\mu_d=-1,\qquad H_1:\mu_d<-1.$$

$$t=\frac{\bar d-(-1)}{\mathrm{SE}}=\frac{-1.8-(-1)}{0.663325}=-1.20605.$$

Use Student’s t with $\nu=9$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $-1.833$. $t=-1.20605>-1.833$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population mean change is below -1.

**2.6-P1.** Use $d=\text{before}-\text{after}$. $$\sum d=12,\quad \sum d^2=28,\quad \bar d=1.71429.$$

$$s_d^2=\frac{28-\frac{12^2}{7}}{6}=1.2381.$$

$$\mathrm{SE}=\sqrt{\frac{1.2381}{7}}=0.42056.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d>0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{1.71429-(0)}{0.42056}=4.0762.$$

Use Student’s t with $\nu=6$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.943$. $t=4.0762>1.943$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean time is reduced.

**2.6-P2.** $$\sum d=12,\quad \sum d^2=36,\quad \bar d=1.5.$$

$$s_d^2=\frac{36-\frac{12^2}{8}}{7}=2.57143.$$

$$\mathrm{SE}=\sqrt{\frac{2.57143}{8}}=0.566947.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d\ne0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{1.5-(0)}{0.566947}=2.64575.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.365$. $|t|=2.64575>2.365$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the population mean difference is nonzero.

**2.6-P3.** $$\sum d=42,\quad \sum d^2=202,\quad \bar d=3.5.$$

$$s_d^2=\frac{202-\frac{42^2}{12}}{11}=5.$$

$$\mathrm{SE}=\sqrt{\frac{5}{12}}=0.645497.$$

$$H_0:\mu_d=2,\qquad H_1:\mu_d>2.$$

$$t=\frac{\bar d-(2)}{\mathrm{SE}}=\frac{3.5-(2)}{0.645497}=2.32379.$$

Use Student’s t with $\nu=11$ degrees of freedom. Read cumulative probability $0.975$; the critical value is $2.201$. $t=2.32379>2.201$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 2.5% significance level to suggest that the population mean gain exceeds 2 units.

**2.6-P4.** $\nu=8$, critical value $-2.896$.

**2.6-P5.** $\sum d=16$, $\sum d^2=56$. Hence $\bar d=2$ and $s_d^2=\frac{56-16^2/8}{7}=\frac{24}{7}$.

**2.6-P6.** No. The variance of differences requires the pairwise cross-product or the individual paired differences. Marginal summaries do not determine it.

### Lesson 2.7: Solutions

**2.7-S.** No. The sampling distributions must be approximately normal and samples independent; separate variances are allowed.

**2.7-Y1.** $$\mathrm{SE}=\sqrt{\frac{25}{40}+\frac{16}{55}}=0.957031.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-2-(0)}{0.957031}=-2.0898.$$

Use the standard normal distribution. Read cumulative probability $0.975$; the critical values are $\pm1.960$. $|z|=2.0898>1.960$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the two population means differ.

**2.7-Y2.** $$\mathrm{SE}=\sqrt{\frac{25}{12}+\frac{36}{16}}=2.08167.$$

$$H_0:\mu_A-\mu_B=1,\qquad H_1:\mu_A-\mu_B>1.$$

$$z=\frac{\bar x-\bar y-(1)}{\mathrm{SE}}=\frac{4-(1)}{2.08167}=1.44115.$$

Use the standard normal distribution. Read cumulative probability $0.95$; the critical value is $1.645$. $z=1.44115<1.645$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that A exceeds B by more than 1 unit.

**2.7-P1.** $$\mathrm{SE}=\sqrt{\frac{100}{50}+\frac{81}{64}}=1.8071.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B<0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-3-(0)}{1.8071}=-1.66011.$$

Use the standard normal distribution. Read cumulative probability $0.975$; the critical value is $-1.960$. $z=-1.66011>-1.960$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 2.5% significance level to suggest that the population mean for A is below that for B.

**2.7-P2.** $$\mathrm{SE}=\sqrt{\frac{16}{16}+\frac{25}{25}}=1.41421.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{2-(0)}{1.41421}=1.41421.$$

Use the standard normal distribution. Read cumulative probability $0.995$; the critical values are $\pm2.576$. $|z|=1.41421<2.576$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 1% significance level to suggest that the population means differ.

**2.7-P3.** $p=1-\Phi(1.88)=0.030054$. With strict rejection, $100\alpha>3.0054$ (up to 100%).

**2.7-P4.** $\operatorname{Var}(-\bar Y)=(-1)^2\operatorname{Var}(\bar Y)$. Independence removes covariance, so variances add.

**2.7-P5.** $$\mathrm{SE}=\sqrt{25/100+16/64}=0.707107.$$

Reject if $|\bar x-47|>1.960\times 0.707107$, i.e. $\bar x<45.6141$ or $\bar x>48.3859$ approximately.

**2.7-P6.** No. Both sampling means need suitable normal sampling distributions; a large first sample does not remove the problem of a small skewed second sample.

### Lesson 2.8: Solutions

**2.8-S.** No. It estimates the population mean, not the distribution of individual observations.

**2.8-Y1.** $$\bar x=15.4,\quad s_x^2=4.$$

$$\mathrm{SE}=0.707107.$$

Use t with 7 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.895$.

$$\bar x\pm c\,\mathrm{SE}=15.4\pm 1.895\times 0.707107.$$

The 90% confidence interval for $\mu$ is $(14.0603,\ 16.7397)$.

**2.8-Y2.** $$\bar x=76,\quad s_x^2=25.$$

$$\mathrm{SE}=0.625.$$

Use the standard normal distribution; the cumulative probability is $0.995$ and the critical magnitude is $2.576$.

$$\bar x\pm c\,\mathrm{SE}=76\pm 2.576\times 0.625.$$

The 99% confidence interval for $\mu$ is $(74.3901,\ 77.6099)$.

**2.8-P1.** $$\sum x=297,\quad \sum x^2=14719,\quad \bar x=49.5.$$

$$s_x^2=\frac{14719-\frac{297^2}{6}}{5}=3.5.$$

$$\mathrm{SE}=0.763763.$$

Use t with 5 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.571$.

$$\bar x\pm c\,\mathrm{SE}=49.5\pm 2.571\times 0.763763.$$

The 95% confidence interval for $\mu$ is $(47.5367,\ 51.4633)$.

**2.8-P2.** $$\sum x=212,\quad \sum x^2=4528,\quad \bar x=21.2.$$

$$s_x^2=\frac{4528-\frac{212^2}{10}}{9}=3.73333.$$

$$\mathrm{SE}=0.61101.$$

Use t with 9 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.833$.

$$\bar x\pm c\,\mathrm{SE}=21.2\pm 1.833\times 0.61101.$$

The 90% confidence interval for $\mu$ is $(20.0799,\ 22.3201)$.

**2.8-P3.** $$\bar x=32.6,\quad \sigma^2=9.$$

$$\mathrm{SE}=0.428571.$$

Use the standard normal distribution; the cumulative probability is $0.975$ and the critical magnitude is $1.960$.

$$\bar x\pm c\,\mathrm{SE}=32.6\pm 1.960\times 0.428571.$$

The 95% confidence interval for $\mu$ is $(31.76,\ 33.44)$.

**2.8-P4.** 100 lies in the interval, so the corresponding two-sided 5% test does not reject it. 103 is outside, so it is rejected. The interval provides evidence that the mean is less than 103 g, under the assumptions.

**2.8-P5.** $\nu=11$: $1.796$, $2.201$, $3.106$ respectively. The 99% interval is widest because the multiplier is greatest.

**2.8-P6.** Use t with 6 degrees of freedom and cumulative probability 0.975: 2.447. The normal multiplier neglects the additional uncertainty of estimating the variance.

### Lesson 2.9: Solutions

**2.9-S.** There is one observed difference per pair. The paired interval is a one-sample t interval for those differences.

**2.9-Y1.** $$s_p^2=\frac{6\times 6+8\times 5}{14}=5.42857.$$

$$\mathrm{SE}=\sqrt{5.42857\left(\frac{1}{7}+\frac{1}{9}\right)}=1.17417.$$

Use t with 14 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.761$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=1.2\pm 1.761\times 1.17417.$$

The 90% confidence interval for $\mu_A-\mu_B$ is $(-0.868085,\ 3.26808)$.

**2.9-Y2.** $$\sum d=16,\quad \sum d^2=60,\quad \bar d=2.$$

$$s_d^2=\frac{60-\frac{16^2}{8}}{7}=4.$$

$$\mathrm{SE}=0.707107.$$

Use t with 7 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.365$.

$$\bar d\pm c\,\mathrm{SE}=2\pm 2.365\times 0.707107.$$

The 95% confidence interval for $\mu_d$ is $(0.327958,\ 3.67204)$.

**2.9-P1.** $$s_p^2=\frac{9\times 12+11\times 18}{20}=15.3.$$

$$\mathrm{SE}=\sqrt{15.3\left(\frac{1}{10}+\frac{1}{12}\right)}=1.67481.$$

Use t with 20 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.086$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=3.7\pm 2.086\times 1.67481.$$

The 95% confidence interval for $\mu_A-\mu_B$ is $(0.2064,\ 7.1936)$.

**2.9-P2.** First calculate $s_x^2=711/79=9$ and $s_y^2=944/59=16$. The samples are large, so use the normal approximation with separate estimates.

$$\mathrm{SE}=\sqrt{\frac{9}{80}+\frac{16}{60}}=0.615765.$$

Use the standard normal distribution; the cumulative probability is $0.995$ and the critical magnitude is $2.576$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=1.2\pm 2.576\times 0.615765.$$

The 99% confidence interval for $\mu_A-\mu_B$ is $(-0.386106,\ 2.78611)$.

**2.9-P3.** $$\mathrm{SE}=\sqrt{\frac{4}{9}+\frac{9}{16}}=1.00347.$$

Use the standard normal distribution; the cumulative probability is $0.975$ and the critical magnitude is $1.960$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=1.5\pm 1.960\times 1.00347.$$

The 95% confidence interval for $\mu_A-\mu_B$ is $(-0.466758,\ 3.46676)$.

**2.9-P4.** $(-2.8,1.6)$. Zero is included: there is insufficient evidence to reject equal means by the matching two-sided test.

**2.9-P5.** $$\sum d=28,\quad \sum d^2=116,\quad \bar d=2.8.$$

$$s_d^2=\frac{116-\frac{28^2}{10}}{9}=4.17778.$$

$$\mathrm{SE}=0.646357.$$

Use t with 9 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.833$.

$$\bar d\pm c\,\mathrm{SE}=2.8\pm 1.833\times 0.646357.$$

The 90% confidence interval for $\mu_d$ is $(1.61515,\ 3.98485)$.

**2.9-P6.** 0 and 6 are outside the interval and rejected by the matching two-sided tests. 3 lies inside and is not rejected. This is evidence of a positive difference, not proof of any exact value.

### Lesson 2.10: Solutions

**2.10-S.** 99% is wider. The multiplier increases; the midpoint and SE remain unchanged.

**2.10-Y1.** Midpoint 13; margin 1.96. SE $=1.96/1.960\approx1$. The 90% interval is $13\pm1.645$, or $(11.355,14.645)$ approximately.

**2.10-Y2.** Midpoint $11$; margin $2.306$; $t_{0.975,8}=2.306$. SE is approximately 1, so $s^2\approx9$.

**2.10-P1.** Midpoint $27$, margin $1.467$. SE $=1.467/1.645\approx0.892$. New margin $1.96(0.892)\approx1.748$. The interval is approximately $(25.25,28.75)$.

**2.10-P2.** Midpoint $30$; SE $=(U-L)/(2t_{0.95,11})\approx0.866025$.

Use t with 11 degrees of freedom; the cumulative probability is $0.995$ and the critical magnitude is $3.106$.

$$\bar x\pm c\,\mathrm{SE}=30\pm 3.106\times 0.866025.$$

The 99% confidence interval for $\mu$ is $(27.3103,\ 32.6897)$.

**2.10-P3.** $n\ge(2.57583\times5/1.2)^2=115.189$; least integer 116.

**2.10-P4.** The two-tailed test rejects zero. The left-tailed test does not reject: the estimate is positive, not in the lower rejection tail.

**2.10-P5.** Changing only the confidence level changes the margin, not the point estimate; at least one calculation or stated sample must differ.

**2.10-P6.** The two-sided p-value is $2\{1-\Phi(2.08)\}=0.0375255$. The corresponding interval excludes the null when $\alpha>p$, so confidence level $1-\alpha<0.962474$, approximately (between 0 and this boundary).

### Lesson 2.11: Solutions

**2.11-S.** Equal population variances, as well as independent random samples. Do not infer equality from the two observed sample variances alone.

**2.11-Y1.** Two-sample normal approximation. Independent sufficiently large random samples with finite variances. $\mathrm{SE}=\sqrt{s_x^2/45+s_y^2/55}$; no common-variance assumption is needed.

**2.11-Y2.** Use paired differences if they are normally distributed and pairs independent. Define $d=\text{after}-\text{before}$, then $t=\bar d/(s_d/\sqrt6)$ for equality of means, 5 df.

**2.11-P1.** Use a normal test with known-variance standard error: both sample means are normal, so their independent difference is normal exactly.

**2.11-P2.** No. Both are estimates subject to sampling variation. The pooled model requires a common population variance assumption.

**2.11-P3.** The effect is statistically distinguishable from zero under the model but may be practically too small to justify the cost. Statistical significance does not measure practical importance.

**2.11-P4.** $n_x+n_y-2$. Each estimated group mean imposes one constraint on its deviations.

**2.11-P5.** A reduction gives positive $d$, so $H_1:\mu_d>0$. Alternatively define $d=\text{new}-\text{old}$ and use the lower tail.

**2.11-P6.** The selection is biased towards improvement, not a random or representative sample. Even if the arithmetic is correct, the sampling model does not justify generalising the result to the population.

### Lesson 2.12: Solutions

**2.12-S.** Identify the sampling design and parameter first. Then use sample sizes, population conditions and known or unknown variances to select the reference distribution.

**2.12-Y1.** $$\bar x=6.7,\quad s_x^2=1.44.$$

$$\mathrm{SE}=\sqrt{\frac{1.44}{9}}=0.4.$$

$$H_0:\mu=6,\qquad H_1:\mu>6.$$

$$t=\frac{\bar x-(6)}{\mathrm{SE}}=\frac{6.7-(6)}{0.4}=1.75.$$

Use Student’s t with $\nu=8$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.860$. $t=1.75<1.860$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the mean output exceeds 6.

$$\bar x=6.7,\quad s_x^2=1.44.$$

$$\mathrm{SE}=0.4.$$

Use t with 8 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.860$.

$$\bar x\pm c\,\mathrm{SE}=6.7\pm 1.860\times 0.4.$$

The 90% confidence interval for $\mu$ is $(5.95618,\ 7.44382)$.

**2.12-Y2.** $$\mathrm{SE}=\sqrt{\frac{36}{50}+\frac{49}{45}}=1.34495.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{2-(0)}{1.34495}=1.48704.$$

Use the standard normal distribution. Read cumulative probability $0.975$; the critical values are $\pm1.960$. $|z|=1.48704<1.960$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population means differ.

**2.12-P1.** (a) The pupils are matched with themselves; assume normal differences and independent pairs. (b) Use after minus before. Differences: 3, -1, 3, 5, 4, 3, 2, 0.

$$\sum d=19,\quad \sum d^2=73,\quad \bar d=2.375.$$

$$s_d^2=\frac{73-\frac{19^2}{8}}{7}=3.98214.$$

$$\mathrm{SE}=\sqrt{\frac{3.98214}{8}}=0.705527.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d>0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{2.375-(0)}{0.705527}=3.36628.$$

Use Student’s t with $\nu=7$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.895$. $t=3.36628>1.895$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that mean scores increase.

(c) $$\sum d=19,\quad \sum d^2=73,\quad \bar d=2.375.$$

$$s_d^2=\frac{73-\frac{19^2}{8}}{7}=3.98214.$$

$$\mathrm{SE}=0.705527.$$

Use t with 7 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.365$.

$$\bar d\pm c\,\mathrm{SE}=2.375\pm 2.365\times 0.705527.$$

The 95% confidence interval for $\mu_d$ is $(0.706695,\ 4.04331)$.

**2.12-P2.** $$\sum x=306,\quad \sum x^2=9420,\quad \bar x=30.6.$$

$$s_x^2=\frac{9420-\frac{306^2}{10}}{9}=6.26667.$$

$$\sum y=232,\quad \sum y^2=6784,\quad \bar y=29.$$

$$s_y^2=\frac{6784-\frac{232^2}{8}}{7}=8.$$

(a) $$s_p^2=\frac{9\times 6.26667+7\times 8}{16}=7.025.$$

(b) $$\sum x=306,\quad \sum x^2=9420,\quad \bar x=30.6.$$

$$s_x^2=\frac{9420-\frac{306^2}{10}}{9}=6.26667.$$

$$\sum y=232,\quad \sum y^2=6784,\quad \bar y=29.$$

$$s_y^2=\frac{6784-\frac{232^2}{8}}{7}=8.$$

$$s_p^2=\frac{9\times 6.26667+7\times 8}{16}=7.025.$$

$$\mathrm{SE}=\sqrt{7.025\left(\frac{1}{10}+\frac{1}{8}\right)}=1.25723.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B\ne0.$$

$$t=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{1.6-(0)}{1.25723}=1.27264.$$

Use Student’s t with $\nu=16$ degrees of freedom. Read cumulative probability $0.975$; the critical values are $\pm2.120$. $|t|=1.27264<2.120$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the population means differ.

(c) $$s_p^2=\frac{9\times 6.26667+7\times 8}{16}=7.025.$$

$$\mathrm{SE}=\sqrt{7.025\left(\frac{1}{10}+\frac{1}{8}\right)}=1.25723.$$

Use t with 16 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.120$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=1.6\pm 2.120\times 1.25723.$$

The 95% confidence interval for $\mu_A-\mu_B$ is $(-1.06521,\ 4.26521)$.

**2.12-P3.** (a) CLT and independence; use separate estimates.

(b) $$\mathrm{SE}=\sqrt{\frac{16}{48}+\frac{36}{64}}=0.946485.$$

$$H_0:\mu_A-\mu_B=0,\qquad H_1:\mu_A-\mu_B<0.$$

$$z=\frac{\bar x-\bar y-(0)}{\mathrm{SE}}=\frac{-2.2-(0)}{0.946485}=-2.32439.$$

Use the standard normal distribution. Read cumulative probability $0.975$; the critical value is $-1.960$. $z=-2.32439<-1.960$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 2.5% significance level to suggest that the mean for A is smaller.

(c) $$\mathrm{SE}=\sqrt{\frac{16}{48}+\frac{36}{64}}=0.946485.$$

Use the standard normal distribution; the cumulative probability is $0.975$ and the critical magnitude is $1.960$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=-2.2\pm 1.960\times 0.946485.$$

The 95% confidence interval for $\mu_A-\mu_B$ is $(-4.05508,\ -0.344924)$.

(d) $(0.344924, 4.05508)$.

**2.12-P4.** (a) $$\sum x=55.8,\quad \sum x^2=445.3,\quad \bar x=7.97143.$$

$$s_x^2=\frac{445.3-\frac{55.8^2}{7}}{6}=0.082381.$$

(b) $$\sum x=55.8,\quad \sum x^2=445.3,\quad \bar x=7.97143.$$

$$s_x^2=\frac{445.3-\frac{55.8^2}{7}}{6}=0.082381.$$

$$\mathrm{SE}=0.108484.$$

Use t with 6 degrees of freedom; the cumulative probability is $0.995$ and the critical magnitude is $3.707$.

$$\bar x\pm c\,\mathrm{SE}=7.97143\pm 3.707\times 0.108484.$$

The 99% confidence interval for $\mu$ is $(7.56923,\ 8.37362)$.

(c) 8 is included, so do not reject $H_0$ at the two-sided 1% level. The data do not establish exact equality.

**2.12-P5.** $$\sum d=119-111=8,\quad \sum d^2=2387+2083-2(2225)=20.$$

(b) $$\sum d=8,\quad \sum d^2=20,\quad \bar d=1.33333.$$

$$s_d^2=\frac{20-\frac{8^2}{6}}{5}=1.86667.$$

(c) $$\sum d=8,\quad \sum d^2=20,\quad \bar d=1.33333.$$

$$s_d^2=\frac{20-\frac{8^2}{6}}{5}=1.86667.$$

$$\mathrm{SE}=\sqrt{\frac{1.86667}{6}}=0.557773.$$

$$H_0:\mu_d=1,\qquad H_1:\mu_d>1.$$

$$t=\frac{\bar d-(1)}{\mathrm{SE}}=\frac{1.33333-(1)}{0.557773}=0.597614.$$

Use Student’s t with $\nu=5$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $2.015$. $t=0.597614<2.015$; the statistic is outside the rejection region. Do not reject $H_0$. There is insufficient evidence at the 5% significance level to suggest that the mean paired increase is more than 1.

**2.12-P6.** (a) Midpoint $24$; margin $=1.27074$. SE $=M/2.201\approx0.57735$, hence $s^2=12\mathrm{SE}^2\approx4$.

(b) Use t with 11 degrees of freedom; the cumulative probability is $0.95$ and the critical magnitude is $1.796$.

$$\bar x\pm c\,\mathrm{SE}=24\pm 1.796\times 0.57735.$$

The 90% confidence interval for $\mu$ is $(22.9631,\ 25.0369)$.

(c) 23 lies inside; do not reject.

**2.12-P7.** $$\mathrm{SE}=\sqrt{25/60+36/80}=0.930949.$$

$$z=\frac{42-40.4}{0.930949}=1.71868,\quad p=2\{1-\Phi(|z|)\}=0.0856734.$$

Non-rejection for $0<k\le8.56734$ approximately, using rejection for $p<k/100$.

**2.12-P8.** $$s_p^2=\frac{7\times 16+9\times 25}{16}=21.0625.$$

$$t=\frac{k-76-2}{2.17694}>t_{0.95,16}=1.746.$$

$k>81.8007$ approximately. The sample variances are held fixed.

**2.12-P9.** $$23s_p^2=9(9)+14s_y^2\quad\Longrightarrow\quad s_y^2\approx16.$$

$s_y=4$ (3 s.f.). (b) No, it assumes the population variances are equal, not the realised sample estimates.

**2.12-P10.** (a) Normal populations, independent samples and known variances give an exact normal sampling distribution.

(b) $$\mathrm{SE}=\sqrt{\frac{6.25}{9}+\frac{9}{16}}=1.12114.$$

$$H_0:\mu_A-\mu_B=1,\qquad H_1:\mu_A-\mu_B>1.$$

$$z=\frac{\bar x-\bar y-(1)}{\mathrm{SE}}=\frac{3-(1)}{1.12114}=1.78391.$$

Use the standard normal distribution. Read cumulative probability $0.95$; the critical value is $1.645$. $z=1.78391>1.645$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that A exceeds B by more than one unit.

(c) $$\mathrm{SE}=\sqrt{\frac{6.25}{9}+\frac{9}{16}}=1.12114.$$

Use the standard normal distribution; the cumulative probability is $0.95$ and the critical magnitude is $1.645$.

$$\bar x-\bar y\pm c\,\mathrm{SE}=3\pm 1.645\times 1.12114.$$

The 90% confidence interval for $\mu_A-\mu_B$ is $(1.1559,\ 4.8441)$. The lower endpoint is above 1, consistent with the upper-tailed 5% test.

**2.12-P11.** (a) Equal group size does not create pairs: the patients are independent groups. (b) The strong skewness casts doubt on a normal-population model and the samples are too small to rely automatically on the CLT. (c) A non-significant result is insufficient evidence of a difference, not proof of equality. (d) For example, increase the sample sizes with independent random selection, or consider an appropriate non-parametric test subject to its assumptions.

**2.12-P12.** (a) Normally distributed population of paired gains.

(b) $$\sum d=16,\quad \sum d^2=48,\quad \bar d=1.77778.$$

$$s_d^2=\frac{48-\frac{16^2}{9}}{8}=2.44444.$$

$$\mathrm{SE}=\sqrt{\frac{2.44444}{9}}=0.521157.$$

$$H_0:\mu_d=0,\qquad H_1:\mu_d>0.$$

$$t=\frac{\bar d-(0)}{\mathrm{SE}}=\frac{1.77778-(0)}{0.521157}=3.41121.$$

Use Student’s t with $\nu=8$ degrees of freedom. Read cumulative probability $0.95$; the critical value is $1.860$. $t=3.41121>1.860$; the statistic is in the rejection region. Reject $H_0$. There is sufficient evidence at the 5% significance level to suggest that the mean gain is positive.

(c) $$\sum d=16,\quad \sum d^2=48,\quad \bar d=1.77778.$$

$$s_d^2=\frac{48-\frac{16^2}{9}}{8}=2.44444.$$

$$\mathrm{SE}=0.521157.$$

Use t with 8 degrees of freedom; the cumulative probability is $0.975$ and the critical magnitude is $2.306$.

$$\bar d\pm c\,\mathrm{SE}=1.77778\pm 2.306\times 0.521157.$$

The 95% confidence interval for $\mu_d$ is $(0.575987,\ 2.97957)$.

(d) The interval contains 1, so the two-sided test of a mean of 1 would not reject; no such evidence is established.

## Teacher notes and implementation

This is a self-contained bridge to 9231 §4.2, not a replacement for the entire 9709 S2 course. The chapter uses the structure of the supplied coursebook (Chapter 9, pp. 189–219), but all teaching examples and exercises are newly authored. The current syllabus requires selecting the appropriate test; the published formula booklet supplies the common variance formula but not the t test statistic or confidence interval formulas. The normal and t table conventions used here match MF19.

Corrections to the supplied coursebook: on p. 198 the one-tailed 5% normal critical value should be 1.645 rather than 1.96; the 90% central interval on p. 207 corresponds to a 10% two-tailed significance level; the paired model on p. 217 requires normal differences and independent pairs, not equality of original population variances. The large-sample normal procedure with separate variance terms does not require equal variances. Avoid the p. 199 rule of a universal sample-size threshold. In Worked Example 9.12 the value 6.999 is the SD, not the variance (the variance is approximately 48.982). These corrections are deliberate.

For online practice, assess the stages separately rather than awarding full credit for the final statistic alone. The items marked Your Turn can be divided into: method, assumptions, population hypotheses, variance estimate, degrees of freedom, statistic, critical value or interval, and decision/conclusion. For example, in 2.12-P1(a–b) award two suggested marks for identifying paired observations and assuming normal differences, one for correct population hypotheses, one for signed differences, one for the unbiased variance and mean, one for a correctly substituted statistic, one for the critical value and decision, and one for a contextual conclusion. The interval in part (c) can receive one mark each for the correct multiplier, standard error with correct centre, and endpoints. A numerical answer checker should accept 3 s.f. answers and equivalent rounding from the printed table. For open conclusions, provide a model answer and a self-marking checklist rather than requiring an exact string. Permit equivalent hypotheses if the contrast is reversed consistently. No change to the existing Arena question bank is assumed; review old questions separately before replacing or migrating them.

