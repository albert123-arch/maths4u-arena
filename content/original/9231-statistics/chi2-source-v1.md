# Chi-squared tests

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Probability & Statistics / Chapter 03 / Review edition

A chi-squared test compares observed frequencies with frequencies predicted by a probability model or by independence. This chapter focuses on the full reasoning required in Paper 4: model fitting, expected counts, defensible grouping, the correct reference distribution, and evidence-based conclusions.

### Scope and notation

This original learning chapter follows the [Cambridge 9231 syllabus 2026–2027, Version 5](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), §4.3 (p. 28), and the supplied Further Probability & Statistics Coursebook, Chapter 10 (printed pp. 221–248). MF19 pp. 38, 42 provide distribution formulae and chi-squared critical values. The coursebook's useful methods are retained; the expected-count rule, right-tail convention, and independence assumptions are stated precisely. Full geometric-model tests and fitted normal examples are included. Yates' correction, Fisher's exact test, variance tests and advanced likelihood methods are outside this chapter. All contexts, examples and exercises are newly authored. Marks in the mixed section are indicative, not official Cambridge marks.

Use $O_i$ and $E_i$ for observed and expected frequencies, $N$ for the number of observations, $k$ for the final number of goodness-of-fit groups, $q$ for estimated parameters and $\nu$ for degrees of freedom. $\alpha$ is the significance level; the table's cumulative column is $1-\alpha$. Retain full precision in calculations; displayed expectations and contributions have additional digits for review. Report final numerical answers to 3 significant figures unless the question asks otherwise. Table critical values are displayed to MF19-style precision. The main method is the uncorrected Pearson statistic.



| Lesson | Topic |
| --- | --- |
| 3.1 | Introduction to chi-squared tests |
| 3.2 | Combining categories and degrees of freedom |
| 3.3 | Goodness of fit for specified discrete distributions |
| 3.4 | Goodness of fit with estimated parameters |
| 3.5 | Goodness of fit for continuous distributions |
| 3.6 | Testing normal distribution models |
| 3.7 | Contingency tables and independence |
| 3.8 | Combining rows and columns |
| 3.9 | Interpretation and reverse problems |
| 3.10 | Mixed examination problems |



## Lesson 3.1: Introduction to chi-squared tests

**Learning objectives.** Convert probabilities to expected frequencies, calculate the statistic and use MF19 to reach a contextual conclusion.

### From a model to expected frequencies
A goodness-of-fit test asks whether a proposed probability distribution is compatible with a random sample. The null hypothesis specifies the model, not equality of individual observed and expected counts. Assume independent observations, mutually exclusive categories covering all possible outcomes, and expected counts of at least 5 in the final groups.

If the sample size is $N$ and a category has model probability $p_i$, then
$$E_i=Np_i,\qquad \sum O_i=\sum E_i=N.$$
Expected frequencies may be fractional. They are not rounded to integers. A count of zero can be observed even when a model predicts a positive frequency.

::: {.keybox title="Key idea"}
$$\chi^2=\sum_i\frac{(O_i-E_i)^2}{E_i}.$$
The statistic is non-negative. Each squared difference is measured relative to the corresponding expected count. A large value is evidence against the model. With $k$ final categories and no parameters estimated from the sample, $\nu=k-1$.
:::

### Reading the critical-value table
MF19 gives the quantile $c$ satisfying $P(\chi^2_\nu\leq c)=p$. For a significance level $\alpha$ read the row $\nu$ and column $p=1-\alpha$. Both goodness-of-fit and independence tests in this chapter reject in the upper tail; do not halve $\alpha$. The chi-squared distribution is an approximation for these frequency tests. It is not the distribution of the individual observations.

![Chi-squared reference distribution, 3 degrees of freedom. Only the right tail is critical.](diagrams/upper_tail_3df.svg){width=80%}


| Degrees of freedom | 90th percentile | 95th percentile | 99th percentile |
| --- | --- | --- | --- |
| 1 | 2.706 | 3.841 | 6.635 |
| 2 | 4.605 | 5.991 | 9.21 |
| 3 | 6.251 | 7.815 | 11.34 |
| 4 | 7.779 | 9.488 | 13.28 |
| 5 | 9.236 | 11.07 | 15.09 |
| 6 | 10.64 | 12.59 | 16.81 |


**Exam tip.** State both hypotheses in context, show expected counts and contributions, state the final degrees of freedom, compare to the correct critical value, and conclude in context. A non-rejection is not proof that a distribution is correct.

![The reference distribution changes with degrees of freedom; it is non-negative and right-skewed.](diagrams/chi_family.svg){width=80%}


### Worked Example 3.1.1: Test a uniform allocation

A website randomly assigns one of four layouts with equal probability. A sample of 120 independent visits gives the following counts. Test the equal-probability model at 5%.


| Class | A | B | C | D |
| --- | --- | --- | --- | --- |
| Observed frequency | 32 | 28 | 33 | 27 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: the model with the stated proportions is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$.  Use the stated probabilities. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| A | 32 | 30 | 0.133333 |
| B | 28 | 30 | 0.133333 |
| C | 33 | 30 | 0.3 |
| D | 27 | 30 | 0.3 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=0.866667,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 0.86667 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the model with the stated proportions is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/layout_fit.svg){width=80%}



### Worked Example 3.1.2: Use a ratio as a probability model

A seed supplier expects flower colours A, B, C in the ratio 3:2:1. Test the model at 5%.


| Class | A | B | C |
| --- | --- | --- | --- |
| Observed frequency | 44 | 40 | 36 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: the model with the stated proportions is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$.  Use the stated probabilities. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| A | 44 | 60 | 4.26667 |
| B | 40 | 40 | 0 |
| C | 36 | 20 | 12.8 |

**Degrees of freedom.** $k=3$ final categories; $q=0$ fitted parameter(s). 
$$\nu=3-1-0=2.$$

$$\chi^2=17.0667,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 17.067 with 5.991. Reject $H_0$ at the 5% significance level. There is sufficient evidence that the model with the stated proportions is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/flower_ratio.svg){width=80%}



### Worked Example 3.1.3: Compare two contributions

One class has $O=18,E=12$ and another $O=36,E=30$. Which contributes more and why?

**Solution.**


$$\frac{(18-12)^2}{12}=3,\qquad \frac{(36-30)^2}{30}=1.2.$$
The first contribution is larger despite equal absolute discrepancies because the expected frequency is smaller.


### Worked Example 3.1.4: Use the correct table column

A goodness-of-fit test with 6 final classes and no fitted parameters has statistic 10.1. Give the decision at 10% and 5%.

**Solution.**

$\nu=5$. At 10%, use $p=0.90$, critical value 9.236; reject $H_0$. At 5%, use $p=0.95$, critical value 11.07; do not reject. The same data can yield different decisions at different pre-selected significance levels.


### Stop and Think

**3.1-S.** A student says that a two-sided discrepancy needs a two-tailed chi-squared test. Explain the error.

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.1-Y1.** A four-category model predicts probabilities 0.2, 0.3, 0.4, 0.1. The observed frequencies are shown. Test at 5%.


| Class | A | B | C | D |
| --- | --- | --- | --- | --- |
| Observed frequency | 17 | 35 | 36 | 12 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.1-Y2.** Given $O=(21,19,30)$ and $E=(14,28,28)$, find the three contributions and the statistic.


### Independent practice


**3.1-P1.** A sample of 180 has model probabilities in the ratio 2:3:4. Find the three expected frequencies.


**3.1-P2.** Explain why $E=7.36$ is acceptable but $O=7.36$ is not for an ordinary frequency test.


**3.1-P3.** A game allocates rewards A, B and C with probabilities 0.5, 0.3, 0.2. Test at 1%.


| Class | A | B | C |
| --- | --- | --- | --- |
| Observed frequency | 42 | 38 | 20 |

Carry out a goodness-of-fit test at the 1% significance level.


**3.1-P4.** There are five categories, all expectations at least 5, and no fitted parameters. For statistic 10.2, find the decision at 5% and at 1%.


**3.1-P5.** Prove that $\sum (O_i-E_i)^2/E_i=\sum O_i^2/E_i-N$ when the totals are both $N$.


**3.1-P6.** A survey of 200 independent participants records four preferred times. A planner proposes proportions 1:2:2:5. Test at 10%.


| Class | A | B | C | D |
| --- | --- | --- | --- | --- |
| Observed frequency | 26 | 36 | 50 | 88 |

Carry out a goodness-of-fit test at the 10% significance level.


## Lesson 3.2: Combining categories and degrees of freedom

**Learning objectives.** Combine adjacent classes when required, preserve total probability and calculate degrees of freedom from final classes.

### Pool before calculating the statistic
The Cambridge condition is **every final expected frequency must be at least 5**. It is not a requirement that every observed frequency is at least 5. For ordered numerical categories, combine adjacent categories coherently, usually at the tails, retaining as much information as possible. In nominal categories, combine only categories whose merger makes sense. If no defensible grouping with positive degrees of freedom is available, the procedure is not valid.

::: {.keybox title="Order matters"}
1. Obtain the original expected counts (estimate parameters from the original data if needed).
2. Combine observed and expected counts for the same classes.
3. Check every final expectation and the total.
4. Recalculate the contributions, then the degrees of freedom.
$$\nu=k-1-q,$$
where $k$ is the number of final groups and $q$ is the number of parameters estimated from these data.
:::

For an infinite discrete distribution include the entire final tail, even if no observations fall beyond the largest recorded value. For example, for $X\sim\operatorname{Po}(\lambda)$, $P(X\geq 5)=1-P(X\leq4)$. Do not replace this by $P(X=5)$.

**Common mistake.** Adding two pre-computed contributions is not pooling. The new contribution is $\dfrac{(O_1+O_2-E_1-E_2)^2}{E_1+E_2}$.

![Before grouping: the final two expected counts are below five.](diagrams/pool_before.svg){width=80%}

![After grouping: combine both observed and expected counts before calculating a contribution.](diagrams/pool_after.svg){width=80%}


### Worked Example 3.2.1: Pool a rare tail

A quality-control count has the specified category probabilities 0.20, 0.32, 0.30, 0.12, 0.04 and 0.02.


| Class | 0 | 1 | 2 | 3 | 4 | $\geq5$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 18 | 35 | 29 | 12 | 4 | 2 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: the stated model is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use $E_i=100p_i$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 18 | 20 |
| 1 | 35 | 32 |
| 2 | 29 | 30 |
| 3 | 12 | 12 |
| 4 | 4 | 4 |
| $\geq5$ | 2 | 2 |

At least one original expected frequency is below 5. Combine 4 + $\geq5$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 18 | 20 | 0.2 |
| 1 | 35 | 32 | 0.28125 |
| 2 | 29 | 30 | 0.0333333 |
| 3 | 12 | 12 | 0 |
| 4 to $\geq5$ | 6 | 6 | 0 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=0.514583,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 0.51458 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the stated model is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/count_pooled.svg){width=80%}



### Worked Example 3.2.2: Both tails need attention

An ordered score model predicts probabilities 0.02, 0.08, 0.40, 0.40, 0.08, 0.02. Test at 5%.


| Class | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 1 | 12 | 37 | 41 | 6 | 3 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: the stated score model is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use $E_i=100p_i$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 12 | 8 |
| 3 | 37 | 40 |
| 4 | 41 | 40 |
| 5 | 6 | 8 |
| 6 | 3 | 2 |

At least one original expected frequency is below 5. Combine 1 + 2; 5 + 6. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 to 2 | 13 | 10 | 0.9 |
| 3 | 37 | 40 | 0.225 |
| 4 | 41 | 40 | 0.025 |
| 5 to 6 | 9 | 10 | 0.1 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=1.25,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 1.25 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the stated score model is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/two_tails_pooled.svg){width=80%}



### Worked Example 3.2.3: Why contributions change

Two adjacent classes have $O_1=2,E_1=3$ and $O_2=8,E_2=4$. Compute the old sum of contributions and the valid pooled contribution. Explain the difference.

**Solution.**


$$\frac{(2-3)^2}{3}+\frac{(8-4)^2}{4}=\frac{13}{3}.$$

$$\frac{(10-7)^2}{7}=\frac97.$$
The pooled statistic uses the total discrepancy of the new class. Opposite deviations can cancel; pooling loses detail.


### Worked Example 3.2.4: Check degrees of freedom

Eight initial groups become five after pooling. A normal mean and variance are estimated from the sample. State the degrees of freedom and critical value at 5%.

**Solution.**

$k=5,q=2$, hence $\nu=5-1-2=2$. Critical value 5.991 (column 0.95).


### Stop and Think

**3.2-S.** A class has $O=1,E=8$. Must it be combined?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.2-Y1.** Expected frequencies are 2, 4, 35, 28, 3, 8. Give a valid adjacent grouping retaining as many classes as possible. No fitted parameters.


**3.2-Y2.** The final expectations are 7, 5, 18, 20. One parameter was fitted. Find the degrees of freedom.


### Independent practice


**3.2-P1.** A specified ordered model gives probabilities 0.025, 0.175, 0.4, 0.35, 0.05. Test at 5%.


| Class | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 3 | 12 | 34 | 27 | 4 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.2-P2.** For $X\sim\operatorname{Po}(2)$, write an expression for the expected number of observations with $X\geq 5$ in 200 observations.


**3.2-P3.** Explain why a test with three final classes and two estimated parameters is invalid.


**3.2-P4.** Six final groups, one fitted parameter, statistic 12.4. Test at 2.5%.


**3.2-P5.** A student combines two expected frequencies of 2.1 and 2.8 and stops. Explain and correct the rule.


**3.2-P6.** A model gives probabilities 0.01, 0.04, 0.25, 0.30, 0.35, 0.05. A random sample of 100 is recorded. Carry out a test.


| Class | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 2 | 3 | 24 | 35 | 30 | 6 |

Carry out a goodness-of-fit test at the 5% significance level.


## Lesson 3.3: Goodness of fit for specified discrete distributions

**Learning objectives.** Perform full tests for uniform, binomial, geometric and Poisson models using complete support.

### Identify the model, then calculate the expected counts
These distribution formulae for the binomial, geometric and Poisson distributions are available in MF19 (p. 38). Here $n$ is the number of binomial trials; $N$ is the number of independent observations used for the goodness-of-fit test.

| Model | Probability | Support |
|---|---|---|
| Discrete uniform | $\frac{1}{m}$ for each of $m$ equally likely values | specified finite set |
| Binomial | $\binom nr p^r(1-p)^{n-r}$ | $r=0,\ldots,n$ |
| Geometric | $p(1-p)^{r-1}$ | $r=1,2,\ldots$ |
| Poisson | $e^{-\lambda}\dfrac{\lambda^r}{r!}$ | $r=0,1,\ldots$ |

For a geometric tail, $P(X\geq r)=(1-p)^{r-1}$ (first success on trial $r$ or later). For a binomial or Poisson tail use the complement of the cumulative probability through the preceding value. If all model parameters are given, do not deduct an estimated parameter just because they are numerical values.


### Worked Example 3.3.1: A fixed binomial model

Five independent trials are performed in each of 130 experiments. The proposed model is a binomial distribution $B(5,0.4)$.


| Class | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 12 | 31 | 43 | 32 | 10 | 2 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a binomial distribution $B(5,0.4)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=130$.  Use $X\sim B(5,0.4)$ and $P(X=r)=\binom{5}{r}p^r(1-p)^{5-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 12 | 10.1088 |
| 1 | 31 | 33.696 |
| 2 | 43 | 44.928 |
| 3 | 32 | 29.952 |
| 4 | 10 | 9.984 |
| 5 | 2 | 1.3312 |

At least one original expected frequency is below 5. Combine 4 + 5. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 12 | 10.1088 | 0.353814 |
| 1 | 31 | 33.696 | 0.215706 |
| 2 | 43 | 44.928 | 0.0827365 |
| 3 | 32 | 29.952 | 0.140034 |
| 4 to 5 | 12 | 11.3152 | 0.0414443 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=0.833735,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 0.83373 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a binomial distribution $B(5,0.4)$ is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/binomial_known.svg){width=80%}



### Worked Example 3.3.2: Waiting for a first success

The trial on which a device first connects is recorded for 160 independent tests. The proposed model is a geometric distribution $\operatorname{Geo}(0.5)$.


| Class | 1 | 2 | 3 | 4 | 5 | 6 | $\geq 7$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 75 | 44 | 18 | 12 | 7 | 3 | 1 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a geometric distribution $\operatorname{Geo}(0.5)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$.  Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.5$ and $P(X\geq 7)=(1-p)^{6}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 75 | 80 |
| 2 | 44 | 40 |
| 3 | 18 | 20 |
| 4 | 12 | 10 |
| 5 | 7 | 5 |
| 6 | 3 | 2.5 |
| $\geq 7$ | 1 | 2.5 |

At least one original expected frequency is below 5. Combine 6 + $\geq 7$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 75 | 80 | 0.3125 |
| 2 | 44 | 40 | 0.4 |
| 3 | 18 | 20 | 0.2 |
| 4 | 12 | 10 | 0.4 |
| 5 | 7 | 5 | 0.8 |
| 6 to $\geq 7$ | 4 | 5 | 0.2 |

**Degrees of freedom.** $k=6$ final categories; $q=0$ fitted parameter(s). 
$$\nu=6-1-0=5.$$

$$\chi^2=2.3125,\quad \nu=5,\quad \chi^2_{0.95,5}=11.07.$$
Compare 2.3125 with 11.07. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a geometric distribution $\operatorname{Geo}(0.5)$ is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/geo_known.svg){width=80%}



### Worked Example 3.3.3: Count arrivals including an open tail

The number of requests in each of 150 independent intervals is recorded. The proposed model is a Poisson distribution $\operatorname{Po}(2.3)$.


| Class | 0 | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 17 | 38 | 39 | 30 | 14 | 8 | 4 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a Poisson distribution $\operatorname{Po}(2.3)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=2.3$; the last probability is $1-P(X\leq 5)$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 17 | 15.0388 |
| 1 | 38 | 34.5893 |
| 2 | 39 | 39.7777 |
| 3 | 30 | 30.4962 |
| 4 | 14 | 17.5353 |
| 5 | 8 | 8.06625 |
| $\geq 6$ | 4 | 4.49635 |

At least one original expected frequency is below 5. Combine 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 17 | 15.0388 | 0.255751 |
| 1 | 38 | 34.5893 | 0.336314 |
| 2 | 39 | 39.7777 | 0.0152048 |
| 3 | 30 | 30.4962 | 0.0080747 |
| 4 | 14 | 17.5353 | 0.712766 |
| 5 to $\geq 6$ | 12 | 12.5626 | 0.025196 |

**Degrees of freedom.** $k=6$ final categories; $q=0$ fitted parameter(s). 
$$\nu=6-1-0=5.$$

$$\chi^2=1.35331,\quad \nu=5,\quad \chi^2_{0.95,5}=11.07.$$
Compare 1.3533 with 11.07. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a Poisson distribution $\operatorname{Po}(2.3)$ is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/poisson_known.svg){width=80%}



### Worked Example 3.3.4: Check the model from its support

A student uses $P(X=0)=0.4$ when fitting $\operatorname{Geo}(0.4)$ to the number of attempts up to and including the first success. Explain the error and give $P(X=1)$ and $P(X\geq4)$.

**Solution.**

The support starts at 1, so $P(X=0)=0$. $P(X=1)=0.4$ and $P(X\geq4)=0.6^3=0.216$.


### Stop and Think

**3.3-S.** The value $p=0.35$ is specified by the hypothesis, not estimated. Is one degree of freedom lost for $p$?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.3-Y1.** One hundred and twenty independent first-success experiments are observed. The proposed model is a geometric distribution $\operatorname{Geo}(0.55)$.


| Class | 1 | 2 | 3 | 4 | $\geq 5$ |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 66 | 31 | 13 | 6 | 4 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.3-Y2.** Four trials are carried out in each of 160 experiments. The proposed model is a binomial distribution $B(4,0.35)$.


| Class | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 18 | 48 | 61 | 26 | 7 |

Carry out a goodness-of-fit test at the 5% significance level.


### Independent practice


**3.3-P1.** The counts of calls in 150 independent short periods are recorded. The proposed model is a Poisson distribution $\operatorname{Po}(1.8)$.


| Class | 0 | 1 | 2 | 3 | 4 | $\geq 5$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 29 | 48 | 42 | 21 | 9 | 1 |

Carry out a goodness-of-fit test at the 10% significance level.


**3.3-P2.** Six items are examined in each of 180 independent batches. The proposed model is a binomial distribution $B(6,0.45)$.


| Class | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 5 | 27 | 49 | 50 | 33 | 14 | 2 |

Carry out a goodness-of-fit test at the 1% significance level.


**3.3-P3.** The number of attempts before the first success (including that success) is recorded for 170 trials. The proposed model is a geometric distribution $\operatorname{Geo}(0.6)$.


| Class | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 94 | 40 | 19 | 10 | 6 | 1 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.3-P4.** For $X\sim B(8,0.3)$ and $N=200$, find the expected frequency for $X\geq5$. State how you would handle a small expectation.


**3.3-P5.** For $X\sim\operatorname{Geo}(0.25)$ and $N=80$, calculate the expected frequency for $X\geq 6$.


**3.3-P6.** A machine generates one of five symbols with equal probability. Test this claim at 5%.


| Class | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 21 | 28 | 25 | 40 | 36 |

Carry out a goodness-of-fit test at the 5% significance level.


## Lesson 3.4: Goodness of fit with estimated parameters

**Learning objectives.** Estimate binomial, Poisson and geometric parameters before pooling; account for fitted parameters and interpret the family test.

### Estimating a parameter from the original observations
When the distribution family is specified but its parameter is not, estimate using the sample mean and the theoretical mean. For an ordinary frequency table, $\bar x=\dfrac{\sum x_iO_i}{N}$. Use original observations or their exact summaries before any grouping for the test.

| Model | Theoretical mean (MF19) | Estimate |
|---|---|---|
| $B(n,p)$ | $np$ | $\hat p=\dfrac{\bar x}{n}$ |
| $\operatorname{Po}(\lambda)$ | $\lambda$ | $\hat\lambda=\bar x$ |
| $\operatorname{Geo}(p)$ | $\dfrac1p$ | $\hat p=\dfrac1{\bar x}$ |

A fitted family is the null hypothesis: do not treat an estimate computed from the data as a pre-specified population parameter. Deduct one degree of freedom for each estimated parameter. Keep full calculator precision while generating expectations. If the final category is open-ended, e.g. $X\geq6$, the actual values in that class are not known from its frequency alone; use the separately supplied raw total or exact values if available.


### Worked Example 3.4.1: Fit a binomial success probability

The number of successes in five trials is recorded for 150 independent groups. It is suggested that a binomial distribution is appropriate. The proposed model is a binomial distribution.


| Class | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 7 | 24 | 46 | 41 | 22 | 10 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a binomial distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$. $\bar x=\frac{377}{150}=2.51333$, so $\hat p=\frac{\bar x}{5}=0.502667$. Use $X\sim B(5,0.5026667)$ and $P(X=r)=\binom{5}{r}p^r(1-p)^{5-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 7 | 4.56383 |
| 1 | 24 | 23.0638 |
| 2 | 46 | 46.6223 |
| 3 | 41 | 47.1223 |
| 4 | 22 | 23.8138 |
| 5 | 10 | 4.81384 |

At least one original expected frequency is below 5. Combine 0 + 1; 4 + 5. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 to 1 | 31 | 27.6277 | 0.411639 |
| 2 | 46 | 46.6223 | 0.00830753 |
| 3 | 41 | 47.1223 | 0.795436 |
| 4 to 5 | 32 | 28.6277 | 0.39726 |

**Degrees of freedom.** $k=4$ final categories; $q=1$ fitted parameter(s). 
$$\nu=4-1-1=2.$$

$$\chi^2=1.61264,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 1.6126 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a binomial distribution is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/binomial_fitted.svg){width=80%}



### Worked Example 3.4.2: Estimate a Poisson rate

The number of errors on each of 160 randomly selected independent sheets is recorded. Investigate a Poisson model. The original observations contain no values above 6; estimate the Poisson mean from these original counts. The proposed model is a Poisson distribution.


| Class | 0 | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 22 | 38 | 45 | 29 | 14 | 9 | 3 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a Poisson distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$. From the unpooled observations, $\sum x=334$ and $\hat\lambda=\bar x=\frac{334}{160}=2.0875$. Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=2.0875$; the last probability is $1-P(X\leq 5)$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 22 | 19.8395 |
| 1 | 38 | 41.4149 |
| 2 | 45 | 43.2268 |
| 3 | 29 | 30.0787 |
| 4 | 14 | 15.6973 |
| 5 | 9 | 6.55362 |
| $\geq 6$ | 3 | 3.18922 |

At least one original expected frequency is below 5. Combine 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 22 | 19.8395 | 0.235281 |
| 1 | 38 | 41.4149 | 0.28158 |
| 2 | 45 | 43.2268 | 0.072737 |
| 3 | 29 | 30.0787 | 0.038682 |
| 4 | 14 | 15.6973 | 0.183524 |
| 5 to $\geq 6$ | 12 | 9.74284 | 0.522925 |

**Degrees of freedom.** $k=6$ final categories; $q=1$ fitted parameter(s). 
$$\nu=6-1-1=4.$$

$$\chi^2=1.33473,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 1.3347 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a Poisson distribution is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/poisson_fitted.svg){width=80%}



### Worked Example 3.4.3: Fit a geometric model

A test is repeated until the first success in each of 160 independent runs. No original observation exceeds 6; use the exact original counts to estimate $p$. The proposed model is a geometric distribution.


| Class | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 80 | 39 | 20 | 13 | 6 | 2 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a geometric distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$. $\bar x=\frac{312}{160}$, so $\hat p=\frac{1}{\bar x}=\frac{160}{312}=0.5128205$. Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.5128205$ and $P(X\geq 6)=(1-p)^{5}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 80 | 82.0513 |
| 2 | 39 | 39.9737 |
| 3 | 20 | 19.4744 |
| 4 | 13 | 9.48751 |
| 5 | 6 | 4.62212 |
| $\geq 6$ | 2 | 4.39102 |

At least one original expected frequency is below 5. Combine 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 80 | 82.0513 | 0.0512821 |
| 2 | 39 | 39.9737 | 0.023718 |
| 3 | 20 | 19.4744 | 0.0141873 |
| 4 | 13 | 9.48751 | 1.3004 |
| 5 to $\geq 6$ | 8 | 9.01314 | 0.113883 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=1.50347,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 1.5035 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a geometric distribution is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/geo_fitted.svg){width=80%}



### Worked Example 3.4.4: Identify a lost parameter

A colleague calculates a sample mean of 2.7, tests a Poisson model with mean 2.7 and uses $k-1$ degrees of freedom. Why is this wrong?

**Solution.**

The rate 2.7 was estimated from the same data. The fitted Poisson model uses one estimated parameter, so use $k-2$. If 2.7 had been specified independently, $k-1$ would be appropriate.


### Stop and Think

**3.4-S.** A table ends with $X\geq5$ and contains 12 observations in that class. Can their exact contribution to $\sum x$ be recovered from the class count alone?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.4-Y1.** The count per independent session is recorded for 100 sessions. The original observations contain no values above 5; estimate the Poisson mean from these original counts. The proposed model is a Poisson distribution.


| Class | 0 | 1 | 2 | 3 | 4 | $\geq 5$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 22 | 31 | 25 | 14 | 6 | 2 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.4-Y2.** A manufacturer records numbers passing a check in groups of four. The proposed model is a binomial distribution.


| Class | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 9 | 25 | 33 | 22 | 11 |

Carry out a goodness-of-fit test at the 5% significance level.


### Independent practice


**3.4-P1.** One hundred and thirty independent runs record the trial of first success. No original observation exceeds 6; use the exact original counts to estimate $p$. The proposed model is a geometric distribution.


| Class | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 61 | 33 | 19 | 10 | 5 | 2 |

Carry out a goodness-of-fit test at the 10% significance level.


**3.4-P2.** The number of correct answers out of six is recorded for 160 independent participants. The proposed model is a binomial distribution.


| Class | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 3 | 13 | 34 | 51 | 37 | 18 | 4 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.4-P3.** Numbers of printing errors are recorded for 170 independent jobs. The original observations contain no values above 6; estimate the Poisson mean from these original counts. The proposed model is a Poisson distribution.


| Class | 0 | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 26 | 46 | 43 | 32 | 16 | 5 | 2 |

Carry out a goodness-of-fit test at the 1% significance level.


**3.4-P4.** For a fitted $B(8,p)$ model, 120 samples give $\sum x=384$. Find $\hat p$ and, if six categories remain, the degrees of freedom.


**3.4-P5.** The first-success trial is recorded 90 times, with exact total 225. Find the fitted geometric probability and the expected count for $X\geq4$.


**3.4-P6.** A fitted Poisson model has mean 4 and final expected frequencies 11, 22, 30, 25, 12. A test statistic of 9.2 is obtained. Test at 5%.


## Lesson 3.5: Goodness of fit for continuous distributions

**Learning objectives.** Compute probabilities from PDFs and CDFs, handle unequal widths and pool continuous classes appropriately.

### Use probability mass, not the height of the density
For a continuous model with PDF $f$ and CDF $F$, the expected frequency in $[a,b)$ is
$$E=N\int_a^b f(x)\,\mathrm dx=N\{F(b)-F(a)\}.$$
With a uniform model $U[a,b]$, the probability of a subinterval of the support is its width divided by $b-a$. Unequal class widths are allowed; unequal widths generally imply unequal expected counts.

Include the whole support, including any exterior or open-ended classes with zero observed counts. Do not treat a continuous density value as a probability. When the given model has finite support, an observation outside that support contradicts the model directly; an impossible category with $O=E=0$ does not contribute to a chi-squared calculation.

![Each shaded interval contributes its probability mass to the expected frequency; include the entire support.](diagrams/continuous_area.svg){width=80%}


### Worked Example 3.5.1: Unequal uniform intervals

The recorded times are modelled by $U[0,10]$.


| Class | Observed frequency |
| --- | --- |
| $0\leq x<1$ | 15 |
| $1\leq x<3$ | 27 |
| $3\leq x<6$ | 39 |
| $6\leq x\leq10$ | 39 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: $U[0,10]$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$.  Each probability equals class width divided by 10. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $0\leq x<1$ | 15 | 12 | 0.75 |
| $1\leq x<3$ | 27 | 24 | 0.375 |
| $3\leq x<6$ | 39 | 36 | 0.25 |
| $6\leq x\leq10$ | 39 | 48 | 1.6875 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=3.0625,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 3.0625 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that $U[0,10]$ is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/uniform_unequal.svg){width=80%}



### Worked Example 3.5.2: Integrate a rising density

The proposed PDF is $f(x)=\frac{x}{8}$ for $0\leq x\leq4$, zero otherwise. Test the model at 5%.


| Class | $[0,1)$ | $[1,2)$ | $[2,3)$ | $[3,4]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 8 | 19 | 38 | 55 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: the stated rising density is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$.  Integrate $\frac{x}{8}$: $F(x)=\frac{x^2}{16}$ on the support. For instance $E_{[1,2)}=120\left(\frac4{16}-\frac1{16}\right)=22.5$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,1)$ | 8 | 7.5 | 0.0333333 |
| $[1,2)$ | 19 | 22.5 | 0.544444 |
| $[2,3)$ | 38 | 37.5 | 0.00666667 |
| $[3,4]$ | 55 | 52.5 | 0.119048 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=0.703492,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 0.70349 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the stated rising density is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/rising_density.svg){width=80%}



### Worked Example 3.5.3: Use an infinite continuous tail

Waiting time has proposed PDF $f(x)=\frac13e^{-x/3}$ for $x\geq0$, zero otherwise. Test at 10%.


| Class | $[0,1)$ | $[1,3)$ | $[3,6)$ | $[6,9)$ | $[9,\infty)$ |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 44 | 43 | 32 | 12 | 9 |

Carry out a goodness-of-fit test at the 10% significance level.

**Solution.**

**Hypotheses.** $H_0$: the stated exponential density is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=140$.  $F(x)=1-e^{-\frac{x}{3}}$ for $x\geq0$. Use differences and $P(X\geq9)=e^{-3}$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,1)$ | 44 | 39.6856 | 0.469034 |
| $[1,3)$ | 43 | 48.8113 | 0.691864 |
| $[3,6)$ | 32 | 32.5562 | 0.00950168 |
| $[6,9)$ | 12 | 11.9768 | 4.5134e-05 |
| $[9,\infty)$ | 9 | 6.97019 | 0.591107 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=1.76155,\quad \nu=4,\quad \chi^2_{0.9,4}=7.779.$$
Compare 1.7616 with 7.779. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that the stated exponential density is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/exp_wait.svg){width=80%}



### Worked Example 3.5.4: Read rounded class boundaries

A length is rounded to the nearest 0.1 cm. Give the original-value boundaries corresponding to the recorded class 4.0–4.4 cm.

**Solution.**

The interval is $3.95\leq x<4.45$ cm, ignoring the zero-probability tie at a rounding boundary.


### Stop and Think

**3.5-S.** A continuous uniform model has intervals of widths 1, 2 and 3, covering its whole support. Are their expected counts equal?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.5-Y1.** A proposed PDF is $f(x)=2x$ for $0\leq x\leq1$, zero otherwise. Test the model.


| Class | $[0,0.2)$ | $[0.2,0.5)$ | $[0.5,0.8)$ | $[0.8,1]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 5 | 24 | 44 | 47 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.5-Y2.** A uniform model on [2,12] is proposed for 100 measurements.


| Class | $[2,3)$ | $[3,6)$ | $[6,10)$ | $[10,12]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 8 | 30 | 44 | 18 |

Carry out a goodness-of-fit test at the 5% significance level.


### Independent practice


**3.5-P1.** A continuous model has CDF $F(x)=x^3$ on [0,1], 0 below and 1 above. Test at 5%.


| Class | $[0,0.2)$ | $[0.2,0.5)$ | $[0.5,0.75)$ | $[0.75,1]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 1 | 17 | 46 | 96 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.5-P2.** Waiting time is proposed to have density $f(x)=\frac14e^{-x/4}$ for $x\geq0$. Test at 1%.


| Class | $[0,2)$ | $[2,4)$ | $[4,8)$ | $[8,\infty)$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 61 | 35 | 33 | 21 |

Carry out a goodness-of-fit test at the 1% significance level.


**3.5-P3.** For $U[3,11]$, calculate the expected counts in [3,4), [4,7), [7,11] for 96 observations.


**3.5-P4.** A PDF has support [0,8]. An observation is reported at 9.1. Explain why simply adding a chi-squared contribution for an outside class is not appropriate.


**3.5-P5.** The density is $f(x)=\frac{3x^2}{27}$ for $0\leq x\leq3$, zero otherwise. Test at 10%.


| Class | $[0,1)$ | $[1,1.5)$ | $[1.5,2.5)$ | $[2.5,3]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 4 | 12 | 66 | 53 |

Carry out a goodness-of-fit test at the 10% significance level.


**3.5-P6.** Measurements are rounded to the nearest integer. A class is labelled 15–19 and the next 20–24. State the shared boundary and explain its use.


## Lesson 3.6: Testing normal distribution models

**Learning objectives.** Handle exact and rounded class boundaries, normal probabilities, fitted parameters and both tails.

### Normal goodness-of-fit: include the tails
For $X\sim N(\mu,\sigma^2)$, standardise each class boundary: $z=\dfrac{x-\mu}{\sigma}$. The expected frequency is $N\{\Phi(z_b)-\Phi(z_a)\}$. Use $0$ and $1$ as the cumulative probabilities at the two infinite ends. If the original class ranges omit tails where no observations occurred, account for these tails and combine them with neighbouring classes where necessary. Do not truncate the theoretical model to the observed range.

For fitted normal models use the sample mean and the appropriate variance estimate (the unbiased estimate $s^2$ in the coursebook method). When grouped values alone are supplied, midpoint calculations are estimates and may be inappropriate for open-ended groups; use exact summary statistics if provided. Distinguish the population SD from its square.

| Parameters estimated from this sample | Degrees of freedom |
|---|---|
| Neither | $k-1$ |
| Mean or variance only | $k-2$ |
| Both | $k-3$ |

If a mean or variance is explicitly given by the hypothesis, do not replace it by an estimate. Use the specified method if an exam question provides an estimate or instructs you to calculate one.

![Each shaded interval contributes its probability mass to the expected frequency; include the entire support.](diagrams/normal_full_tails.svg){width=80%}


### Worked Example 3.6.1: Both parameters specified

A sample of 150 lengths is recorded. The manufacturer proposes $N(50,25)$. Test at 5%.


| Class | $x<40$ | $40\leq x<45$ | $45\leq x<50$ | $50\leq x<55$ | $55\leq x<60$ | $x\geq 60$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 5 | 26 | 43 | 47 | 25 | 4 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a normal distribution $N(50,25)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  Use the fitted/stated $N(50,25)$. Standardise each boundary using $z=\frac{x-50}{5}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| $x<40$ | 5 | 3.41252 |
| $40\leq x<45$ | 26 | 20.3858 |
| $45\leq x<50$ | 43 | 51.2017 |
| $50\leq x<55$ | 47 | 51.2017 |
| $55\leq x<60$ | 25 | 20.3858 |
| $x\geq 60$ | 4 | 3.41252 |

At least one original expected frequency is below 5. Combine $x<40$ + $40\leq x<45$; $55\leq x<60$ + $x\geq 60$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<40$ to $40\leq x<45$ | 31 | 23.7983 | 2.17934 |
| $45\leq x<50$ | 43 | 51.2017 | 1.31379 |
| $50\leq x<55$ | 47 | 51.2017 | 0.344801 |
| $55\leq x<60$ to $x\geq 60$ | 29 | 23.7983 | 1.13696 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=4.97489,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 4.9749 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution $N(50,25)$ is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/normal_known.svg){width=80%}



### Worked Example 3.6.2: Estimate the mean only

A model for the measurements is proposed to be normal with known variance 9. The exact summary statistics from the original observations are $N=150$, $\sum x=3120$, $\sum x^2=65736$. The population mean is unknown. The population variance is 9.


| Class | $x<17$ | $17\leq x<19$ | $19\leq x<21$ | $21\leq x<23$ | $23\leq x<25$ | $x\geq 25$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 8 | 24 | 51 | 40 | 21 | 6 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a normal distribution with the specified population variance is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$. $\hat\mu=\frac{3120}{150}=20.8$. Use $\sigma^2=9$. One parameter is estimated from this sample. Use the fitted/stated $N(20.8,9)$. Standardise each boundary using $z=\frac{x-20.8}{3}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<17$ | 8 | 15.3956 | 3.55262 |
| $17\leq x<19$ | 24 | 25.7424 | 0.117933 |
| $19\leq x<21$ | 51 | 37.8485 | 4.56985 |
| $21\leq x<23$ | 40 | 36.2619 | 0.385348 |
| $23\leq x<25$ | 21 | 22.6381 | 0.118539 |
| $x\geq 25$ | 6 | 12.1135 | 3.08539 |

**Degrees of freedom.** $k=6$ final categories; $q=1$ fitted parameter(s). 
$$\nu=6-1-1=4.$$

$$\chi^2=11.8297,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 11.83 with 9.488. Reject $H_0$ at the 5% significance level. There is sufficient evidence that a normal distribution with the specified population variance is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/normal_mean_fitted.svg){width=80%}



### Worked Example 3.6.3: Estimate both parameters

A sample of 150 measurements is tested for normality using the fitted normal distribution. The exact summary statistics from the original observations are $N=150$, $\sum x=2256$, $\sum x^2=35102$. The population mean is unknown. The population variance is unknown; use the usual unbiased sample variance estimate.


| Class | $x<10$ | $10\leq x<12$ | $12\leq x<14$ | $14\leq x<16$ | $16\leq x<18$ | $18\leq x<20$ | $x\geq 20$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 5 | 17 | 31 | 43 | 29 | 21 | 4 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a normal distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$. $\hat\mu=\frac{2256}{150}=15.04$.

$s^2=\frac{35102-\frac{2256^2}{150}}{149}=7.864161$. Two parameters are estimated from this sample. Use the fitted/stated $N(15.04,7.864161)$. Standardise each boundary using $z=\frac{x-15.04}{2.804311}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<10$ | 5 | 5.4224 | 0.0329046 |
| $10\leq x<12$ | 17 | 15.4535 | 0.154774 |
| $12\leq x<14$ | 31 | 32.4299 | 0.0630484 |
| $14\leq x<16$ | 43 | 41.7865 | 0.0352383 |
| $16\leq x<18$ | 29 | 33.0685 | 0.500567 |
| $18\leq x<20$ | 21 | 16.0684 | 1.51356 |
| $x\geq 20$ | 4 | 5.77073 | 0.543343 |

**Degrees of freedom.** $k=7$ final categories; $q=2$ fitted parameter(s). 
$$\nu=7-1-2=4.$$

$$\chi^2=2.84344,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 2.8434 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/normal_both_fitted.svg){width=80%}



### Worked Example 3.6.4: Grouped data and boundaries

The masses of 100 objects are rounded to the nearest gram and grouped as 40–44, 45–49, 50–54, 55–59, with 8, 32, 45, 15 observations. Find a midpoint estimate of the mean and explain the class boundaries for a normal goodness-of-fit test.

**Solution.**


$$\bar x\approx\frac{8(42)+32(47)+45(52)+15(57)}{100}=50.35.$$
Use internal boundaries 44.5, 49.5, 54.5. Include the two exterior tails by using the outer intervals $(-\infty,44.5)$ and $[54.5,\infty)$ (the observed counts outside the recorded range are zero). Midpoints estimate the mean, not the exact raw mean.


### Stop and Think

**3.6-S.** A normal goodness-of-fit test estimates two parameters and uses six final groups. Find the degrees of freedom.

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.6-Y1.** Test the specified normal model $N(100,25)$ for 100 measurements.


| Class | Observed frequency |
| --- | --- |
| $x<92$ | 6 |
| $92\leq x<96$ | 24 |
| $96\leq x<104$ | 42 |
| $104\leq x<108$ | 21 |
| $x\geq 108$ | 7 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.6-Y2.** A normal model with known variance 36 is proposed. The exact summary statistics from the original observations are $N=120$, $\sum x=4580$, $\sum x^2=178350$. The population mean is unknown. The population variance is 36.


| Class | $x<30$ | $30\leq x<35$ | $35\leq x<40$ | $40\leq x<45$ | $x\geq 45$ |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 9 | 24 | 42 | 32 | 13 |

Carry out a goodness-of-fit test at the 5% significance level.


### Independent practice


**3.6-P1.** An independent sample of standardised measurements is compared with $N(0,1)$.


| Class | Observed frequency |
| --- | --- |
| $x<-2$ | 2 |
| $-2\leq x<-1$ | 18 |
| $-1\leq x<-0.25$ | 32 |
| $-0.25\leq x<0.5$ | 49 |
| $0.5\leq x<1.5$ | 37 |
| $1.5\leq x<2.5$ | 10 |
| $x\geq 2.5$ | 2 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.6-P2.** A normal model with population mean 50 is specified. The exact summary statistics from the original observations are $N=140$, $\sum x=6970$, $\sum x^2=347836$. The population mean is 50. The population variance is unknown; use the usual unbiased sample variance estimate.


| Class | $x<46$ | $46\leq x<48$ | $48\leq x<50$ | $50\leq x<52$ | $52\leq x<54$ | $x\geq 54$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 8 | 25 | 43 | 38 | 20 | 6 |

Carry out a goodness-of-fit test at the 10% significance level.


**3.6-P3.** A fitted normal model is proposed for 130 observations. The exact summary statistics from the original observations are $N=130$, $\sum x=2372$, $\sum x^2=44170$. The population mean is unknown. The population variance is unknown; use the usual unbiased sample variance estimate.


| Class | $x<14$ | $14\leq x<16$ | $16\leq x<18$ | $18\leq x<20$ | $20\leq x<22$ | $x\geq 22$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 7 | 20 | 32 | 38 | 22 | 11 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.6-P4.** For 200 observations under $N(30,16)$, find the expected frequency in $[26,34)$ and in the full upper tail $X\geq38$.


**3.6-P5.** A fitted normal test has eight original classes, which become six after pooling; the variance is given and the mean is estimated. Find the degrees of freedom and critical value at 1%.


**3.6-P6.** Explain why expected frequencies computed only over the finite observed range of a normal sample usually sum to less than $N$.


## Lesson 3.7: Contingency tables and independence

**Learning objectives.** Construct expected tables, calculate degrees of freedom and conduct full tests of independence.

### Independence and marginal totals
A contingency table records two categorical variables for each independent observation. Under $H_0$, the variables are independent; under $H_1$, they are associated. Do not assume the variables are independent as a condition of carrying out the test: that is the hypothesis being investigated.

Let $R_i$ be row total $i$, $C_j$ column total $j$, and $N$ the grand total. Under independence,
$$P(A_i\cap B_j)=P(A_i)P(B_j),\qquad E_{ij}=N\frac{R_i}{N}\frac{C_j}{N}=\frac{R_iC_j}{N}.$$
The expected table preserves the observed row and column totals. Do not include the totals themselves in the statistic.

::: {.keybox title="Degrees of freedom"}
$$\nu=(r-1)(c-1).$$
With fixed margins only the upper-left $(r-1)\times(c-1)$ cells can be freely chosen; the last column and row are determined. Count the final rows and columns after any pooling, not the total row or total column.
:::

Use the same upper-tail statistic $\sum\frac{(O-E)^2}{E}$. For Paper 4 use the uncorrected Pearson statistic even for a $2\times2$ table; no Yates' correction.

![With fixed marginal totals, four cells in a 3 by 3 observed table are free and the other five are determined.](diagrams/free_cells.svg){width=80%}


### Worked Example 3.7.1: A two-by-two test

A survey of independently selected users classifies each by device and notification setting.


| Group | On | Off | Total |
| --- | --- | --- | --- |
| Desktop | 35 | 25 | 60 |
| Mobile | 20 | 40 | 60 |
| Total | 55 | 65 | 120 |

Test at the 5% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: device type and notification setting are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{60\times 55}{120}=27.5.$$


| Group | On | Off | Total |
| --- | --- | --- | --- |
| Desktop | 27.5 | 32.5 | 60 |
| Mobile | 27.5 | 32.5 | 60 |
| Total | 55 | 65 | 120 |

Each expectation is at least 5. The contributions are:

| Group | On | Off |
| --- | --- | --- |
| Desktop | 2.0455 | 1.7308 |
| Mobile | 2.0455 | 1.7308 |


$$\nu=(2-1)(2-1)=1.$$

$$\chi^2=7.55245,\quad \nu=1,\quad \chi^2_{0.95,1}=3.841.$$
Compare 7.5524 with 3.841. Reject $H_0$ at the 5% significance level. There is sufficient evidence of an association between device type and notification setting.

The largest contribution is at Desktop, On: $O=35, E=27.5$, so $O-E=7.5$. This is an excess relative to independence.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/device_association.svg){width=80%}



### Worked Example 3.7.2: A rectangular table

Independent customers from three store locations select a delivery option.


| Group | Home | Locker | Store | Total |
| --- | --- | --- | --- | --- |
| North | 22 | 31 | 17 | 70 |
| Central | 32 | 18 | 20 | 70 |
| South | 26 | 21 | 33 | 80 |
| Total | 80 | 70 | 70 | 220 |

Test at the 1% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: store location and delivery option are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{70\times 80}{220}=25.4545.$$


| Group | Home | Locker | Store | Total |
| --- | --- | --- | --- | --- |
| North | 25.4545 | 22.2727 | 22.2727 | 70 |
| Central | 25.4545 | 22.2727 | 22.2727 | 70 |
| South | 29.0909 | 25.4545 | 25.4545 | 80 |
| Total | 80 | 70 | 70 | 220 |

Each expectation is at least 5. The contributions are:

| Group | Home | Locker | Store |
| --- | --- | --- | --- |
| North | 0.46883 | 3.4197 | 1.2482 |
| Central | 1.6831 | 0.81967 | 0.23191 |
| South | 0.32841 | 0.77955 | 2.2367 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=11.2161,\quad \nu=4,\quad \chi^2_{0.99,4}=13.28.$$
Compare 11.216 with 13.28. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence of an association between store location and delivery option.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/delivery_association.svg){width=80%}



### Worked Example 3.7.3: Recover the last cells

A $3\times3$ observed table has row totals 40, 50, 60 and column totals 45, 55, 50. The upper-left $2\times2$ cells are 12, 15, 16, 18. Complete the table and give its degrees of freedom.

**Solution.**



|  | A | B | C | Total |
| --- | --- | --- | --- | --- |
| R1 | 12 | 15 | 13 | 40 |
| R2 | 16 | 18 | 16 | 50 |
| R3 | 17 | 22 | 21 | 60 |
| Total | 45 | 55 | 50 | 150 |

Subtract known entries from each margin. Four free cells, so $\nu=4$.


### Worked Example 3.7.4: Calculate a missing expectation

A row has total 48, a column total 75, and the grand total is 200. Find their expected frequency under independence.

**Solution.**


$$E=\frac{48\times75}{200}=18.$$



### Stop and Think

**3.7-S.** Should the variables themselves be independent before the independence test can be used?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.7-Y1.** Two separate groups choose one of two options.


| Group | Category 1 | Category 2 | Total |
| --- | --- | --- | --- |
| Group A | 21 | 29 | 50 |
| Group B | 38 | 32 | 70 |
| Total | 59 | 61 | 120 |

Test at the 5% significance level whether the row and column variables are independent.


**3.7-Y2.** A contingency table has 4 rows and 3 columns excluding margins. Give the degrees of freedom and 5% critical value.


### Independent practice


**3.7-P1.** Independent responses in two groups are classified into three categories.


| Group | Category 1 | Category 2 | Category 3 | Total |
| --- | --- | --- | --- | --- |
| Group A | 28 | 17 | 15 | 60 |
| Group B | 20 | 25 | 15 | 60 |
| Total | 48 | 42 | 30 | 120 |

Test at the 5% significance level whether the row and column variables are independent.


**3.7-P2.** Test whether group and response category are associated.


| Group | Category 1 | Category 2 | Category 3 | Total |
| --- | --- | --- | --- | --- |
| Group A | 18 | 22 | 20 | 60 |
| Group B | 25 | 35 | 20 | 80 |
| Group C | 32 | 21 | 27 | 80 |
| Total | 75 | 78 | 67 | 220 |

Test at the 10% significance level whether the row and column variables are independent.


**3.7-P3.** Row totals 24 and 36; column totals 20, 15 and 25. Obtain the expected table.


**3.7-P4.** Explain why a table of percentages alone is usually insufficient to perform the test.


**3.7-P5.** Two independent samples from different classes report their preferred study resource.


| Group | Book | Video | Website | Total |
| --- | --- | --- | --- | --- |
| Class A | 18 | 32 | 20 | 70 |
| Class B | 29 | 16 | 25 | 70 |
| Total | 47 | 48 | 45 | 140 |

Test at the 5% significance level whether the row and column variables are independent.


**3.7-P6.** For a $2\times2$ table with $\chi^2=4.10$, decide at 5% and state the correction needed for Cambridge.


## Lesson 3.8: Combining rows and columns

**Learning objectives.** Recognise small expected cells, merge complete categories, recalculate expected frequencies and state the new degrees of freedom.

### Merge whole rows or columns
If any expected cell is below 5, combine suitable **whole rows or whole columns**, not isolated cells. Calculate new margins and the expected table, then check all new expected counts and recalculate the degrees of freedom. Ordered categories can usually be combined with neighbours. Nominal categories should be combined only when the new group has a meaningful interpretation. When more than one defensible grouping is possible, show the grouping used and apply it consistently; do not choose a grouping just because it gives a preferred conclusion.

A single merged row reduces the row count by one; a single merged column reduces the column count by one. For example, merging two adjacent columns in a $3\times4$ table gives $3\times3$, changing the degrees of freedom from 6 to 4.

**Exam tip.** If the question asks which rows or columns could be combined, justify the choice using expected counts and any relevant interpretation, then show the final table. If the table collapses to only one row or column, an independence test cannot be performed.


### Worked Example 3.8.1: Combine adjacent response levels

Independent participants choose a satisfaction level. The last two categories can be combined into a single dissatisfied category.


| Group | High | Medium | Low | Very low | Total |
| --- | --- | --- | --- | --- | --- |
| A | 32 | 20 | 5 | 1 | 58 |
| B | 28 | 30 | 8 | 2 | 68 |
| C | 25 | 28 | 5 | 1 | 59 |
| Total | 85 | 78 | 18 | 4 | 185 |

Test at the 5% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: participant group and satisfaction level are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{58\times 85}{185}=26.6486.$$


| Group | High | Medium | Low | Very low | Total |
| --- | --- | --- | --- | --- | --- |
| A | 26.6486 | 24.4541 | 5.64324 | 1.25405 | 58 |
| B | 31.2432 | 28.6703 | 6.61622 | 1.47027 | 68 |
| C | 27.1081 | 24.8757 | 5.74054 | 1.27568 | 59 |
| Total | 85 | 78 | 18 | 4 | 185 |

Combine the complete columns Low + Very low.
The smallest original expected frequency is 1.25405. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | High | Medium | Low + Very low | Total |
| --- | --- | --- | --- | --- |
| A | 32 | 20 | 6 | 58 |
| B | 28 | 30 | 10 | 68 |
| C | 25 | 28 | 6 | 59 |
| Total | 85 | 78 | 22 | 185 |

Recalculate the expected frequencies:

| Group | High | Medium | Low + Very low | Total |
| --- | --- | --- | --- | --- |
| A | 26.6486 | 24.4541 | 6.8973 | 58 |
| B | 31.2432 | 28.6703 | 8.08649 | 68 |
| C | 27.1081 | 24.8757 | 7.01622 | 59 |
| Total | 85 | 78 | 22 | 185 |

Each expectation is at least 5. The contributions are:

| Group | High | Medium | Low + Very low |
| --- | --- | --- | --- |
| A | 1.0746 | 0.81126 | 0.11673 |
| B | 0.33667 | 0.061673 | 0.4528 |
| C | 0.16394 | 0.39241 | 0.14719 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=3.55728,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 3.5573 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between participant group and satisfaction level.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/pool_columns.svg){width=80%}



### Worked Example 3.8.2: Combine adjacent age bands

Each independently selected member chooses one of three plans. Merge the last two age bands.


| Group | Basic | Plus | Premium | Total |
| --- | --- | --- | --- | --- |
| 18–29 | 24 | 20 | 16 | 60 |
| 30–49 | 23 | 25 | 17 | 65 |
| 50–59 | 5 | 5 | 3 | 13 |
| 60+ | 3 | 4 | 2 | 9 |
| Total | 55 | 54 | 38 | 147 |

Test at the 5% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: age band and plan choice are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{60\times 55}{147}=22.449.$$


| Group | Basic | Plus | Premium | Total |
| --- | --- | --- | --- | --- |
| 18–29 | 22.449 | 22.0408 | 15.5102 | 60 |
| 30–49 | 24.3197 | 23.8776 | 16.8027 | 65 |
| 50–59 | 4.86395 | 4.77551 | 3.36054 | 13 |
| 60+ | 3.36735 | 3.30612 | 2.32653 | 9 |
| Total | 55 | 54 | 38 | 147 |

Combine the complete rows 50–59 + 60+.
The smallest original expected frequency is 2.32653. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | Basic | Plus | Premium | Total |
| --- | --- | --- | --- | --- |
| 18–29 | 24 | 20 | 16 | 60 |
| 30–49 | 23 | 25 | 17 | 65 |
| 50–59 + 60+ | 8 | 9 | 5 | 22 |
| Total | 55 | 54 | 38 | 147 |

Recalculate the expected frequencies:

| Group | Basic | Plus | Premium | Total |
| --- | --- | --- | --- | --- |
| 18–29 | 22.449 | 22.0408 | 15.5102 | 60 |
| 30–49 | 24.3197 | 23.8776 | 16.8027 | 65 |
| 50–59 + 60+ | 8.23129 | 8.08163 | 5.68707 | 22 |
| Total | 55 | 54 | 38 | 147 |

Each expectation is at least 5. The contributions are:

| Group | Basic | Plus | Premium |
| --- | --- | --- | --- |
| 18–29 | 0.10716 | 0.18896 | 0.015467 |
| 30–49 | 0.071616 | 0.052765 | 0.0023162 |
| 50–59 + 60+ | 0.0064991 | 0.10436 | 0.083008 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=0.632157,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 0.63216 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between age band and plan choice.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/pool_rows.svg){width=80%}



### Worked Example 3.8.3: Pool rows and columns when specified

The following table records independent survey responses by visit frequency and response level. Group the two infrequent visit rows, and combine the final two response categories as instructed.


| Group | A | B | C | D | Total |
| --- | --- | --- | --- | --- | --- |
| Daily | 24 | 27 | 8 | 3 | 62 |
| Weekly | 19 | 24 | 7 | 2 | 52 |
| Monthly | 9 | 13 | 4 | 1 | 27 |
| Rarely | 8 | 11 | 4 | 1 | 24 |
| Total | 60 | 75 | 23 | 7 | 165 |

Test at the 5% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: visit frequency and response level are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{62\times 60}{165}=22.5455.$$


| Group | A | B | C | D | Total |
| --- | --- | --- | --- | --- | --- |
| Daily | 22.5455 | 28.1818 | 8.64242 | 2.6303 | 62 |
| Weekly | 18.9091 | 23.6364 | 7.24848 | 2.20606 | 52 |
| Monthly | 9.81818 | 12.2727 | 3.76364 | 1.14545 | 27 |
| Rarely | 8.72727 | 10.9091 | 3.34545 | 1.01818 | 24 |
| Total | 60 | 75 | 23 | 7 | 165 |

Combine the complete rows Monthly + Rarely.
Combine the complete columns C + D.
The smallest original expected frequency is 1.01818. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | A | B | C + D | Total |
| --- | --- | --- | --- | --- |
| Daily | 24 | 27 | 11 | 62 |
| Weekly | 19 | 24 | 9 | 52 |
| Monthly + Rarely | 17 | 24 | 10 | 51 |
| Total | 60 | 75 | 30 | 165 |

Recalculate the expected frequencies:

| Group | A | B | C + D | Total |
| --- | --- | --- | --- | --- |
| Daily | 22.5455 | 28.1818 | 11.2727 | 62 |
| Weekly | 18.9091 | 23.6364 | 9.45455 | 52 |
| Monthly + Rarely | 18.5455 | 23.1818 | 9.27273 | 51 |
| Total | 60 | 75 | 30 | 165 |

Each expectation is at least 5. The contributions are:

| Group | A | B | C + D |
| --- | --- | --- | --- |
| Daily | 0.093842 | 0.04956 | 0.0065982 |
| Weekly | 0.00043706 | 0.0055944 | 0.021853 |
| Monthly + Rarely | 0.12879 | 0.028877 | 0.057041 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=0.39259,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 0.39259 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between visit frequency and response level.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/pool_both.svg){width=80%}



### Worked Example 3.8.4: Why a merger can be inappropriate

A table of transport mode by satisfaction has an expected count of 2 in one cell. A student adds only that cell to its neighbour in the same row. Explain why this is invalid.

**Solution.**

It destroys the rectangular table and no longer corresponds to the same set of column categories for every row. Combine whole categories consistently, then recalculate the table and its degrees of freedom.


### Stop and Think

**3.8-S.** After combining two columns of a $4\times5$ table, how many degrees of freedom remain?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.8-Y1.** Independent observations are classified by service type and rating. Combine the final two ratings.


| Group | Good | Fair | Poor | Very poor | Total |
| --- | --- | --- | --- | --- | --- |
| A | 26 | 22 | 7 | 1 | 56 |
| B | 20 | 25 | 6 | 2 | 53 |
| C | 25 | 23 | 9 | 1 | 58 |
| Total | 71 | 70 | 22 | 4 | 167 |

Test at the 5% significance level whether the row and column variables are independent.


**3.8-Y2.** A $3\times4$ table has a small expected count in the final column. Explain what to recompute after combining the last two columns.


### Independent practice


**3.8-P1.** Independent passengers report one of three responses. Combine the last two time bands and carry out the test at 10%.


| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Morning | 26 | 20 | 14 | 60 |
| Afternoon | 19 | 22 | 19 | 60 |
| Evening | 7 | 5 | 4 | 16 |
| Night | 4 | 3 | 3 | 10 |
| Total | 56 | 50 | 40 | 146 |

Test at the 10% significance level whether the row and column variables are independent.


**3.8-P2.** Test association between store and rating, merging the two negative rating columns.


| Group | Good | Neutral | Poor | Very poor | Total |
| --- | --- | --- | --- | --- | --- |
| Store A | 35 | 25 | 8 | 1 | 69 |
| Store B | 28 | 22 | 9 | 3 | 62 |
| Total | 63 | 47 | 17 | 4 | 131 |

Test at the 5% significance level whether the row and column variables are independent.


**3.8-P3.** A table has two rows and two columns. Merging either dimension would leave just one row or column. Some expected counts are below 5. What should you conclude about the Cambridge chi-squared method?


**3.8-P4.** A survey classifies independent visitors by frequency and preference. Combine the final two frequency rows as justified by low expectations.


| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Often | 25 | 20 | 15 | 60 |
| Sometimes | 28 | 25 | 17 | 70 |
| Rarely | 7 | 6 | 5 | 18 |
| Never | 5 | 4 | 3 | 12 |
| Total | 65 | 55 | 40 | 160 |

Test at the 5% significance level whether the row and column variables are independent.


**3.8-P5.** Why is it inappropriate to try many possible groupings until a significant result is obtained?


**3.8-P6.** Independent customers are grouped by age and category. Combine the final two columns and test at 1%.


| Group | A | B | C | D | Total |
| --- | --- | --- | --- | --- | --- |
| Young | 38 | 27 | 9 | 2 | 76 |
| Middle | 35 | 30 | 10 | 1 | 76 |
| Older | 22 | 24 | 9 | 1 | 56 |
| Total | 95 | 81 | 28 | 4 | 208 |

Test at the 1% significance level whether the row and column variables are independent.


## Lesson 3.9: Interpretation and reverse problems

**Learning objectives.** Interpret discrepancies and proportions; solve inverse problems on significance, sample size and missing counts.

### Use the statistic, then interpret the pattern
A large cell contribution indicates a large discrepancy relative to expectation, but it does not show its direction. Check $O-E$ to decide whether the observed count is above or below expectation. When comparing proportions in groups, also compare conditional proportions (such as failures divided by all observations in that group). An association is not evidence of a causal relationship by itself.

### Reverse problems
If every observed and expected count is multiplied by the same positive factor $m$, while the grouping and fitted-model constraints stay unchanged,
$$\chi^2_{\rm new}=\sum\frac{(mO-mE)^2}{mE}=m\chi^2_{\rm old}.$$
Use the relevant critical value to solve an inequality for $m$. Respect the question's integer requirement and check that the new expected counts satisfy the rule. If the grouping changes, the critical value and statistic must be recalculated rather than simply scaled.

For a given observed statistic, the approximate p-value is its upper-tail probability under $H_0$. MF19 may only let you bracket it. At significance level $\alpha$, a sufficiently small p-value gives rejection. Use the table's precision and do not pretend a table gives an exact p-value.

![Chi-squared reference distribution, 4 degrees of freedom. Only the right tail is critical.](diagrams/reverse_pvalue.svg){width=80%}


### Worked Example 3.9.1: Interpret a reliability table

Independent trips are classified by operator and whether they arrived late. Test independence and identify the largest contribution. Compare the observed late proportions.


| Group | On time | Late | Total |
| --- | --- | --- | --- |
| A | 72 | 8 | 80 |
| B | 65 | 15 | 80 |
| C | 50 | 30 | 80 |
| Total | 187 | 53 | 240 |

Test at the 5% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: operator and arrival status are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{80\times 187}{240}=62.3333.$$


| Group | On time | Late | Total |
| --- | --- | --- | --- |
| A | 62.3333 | 17.6667 | 80 |
| B | 62.3333 | 17.6667 | 80 |
| C | 62.3333 | 17.6667 | 80 |
| Total | 187 | 53 | 240 |

Each expectation is at least 5. The contributions are:

| Group | On time | Late |
| --- | --- | --- |
| A | 1.4991 | 5.2893 |
| B | 0.11408 | 0.40252 |
| C | 2.4403 | 8.6101 |


$$\nu=(3-1)(2-1)=2.$$

$$\chi^2=18.3554,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 18.355 with 5.991. Reject $H_0$ at the 5% significance level. There is sufficient evidence of an association between operator and arrival status.

The largest contribution is at C, Late: $O=30, E=17.667$, so $O-E=12.333$. This is an excess relative to independence.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/reliability_heat.svg){width=80%}


Observed late proportions are $\frac{8}{80}=0.10$, $\frac{15}{80}=0.1875$ and $\frac{30}{80}=0.375$. Operator C has the highest observed late proportion. This is a descriptive comparison; the overall test does not establish cause.


### Worked Example 3.9.2: Scale a statistic

For a valid $2\times3$ table the statistic is 2.70. New samples have exactly $m$ times the original counts in every cell, where $m$ is a positive integer. Find the least $m$ giving rejection at 1%, assuming the grouping stays unchanged.

**Solution.**

$\nu=2$, critical value 9.210. Require $2.70m>9.210$, so $m>3.4111$. The least integer is $\boxed{4}$; the new statistic is 10.8.


### Worked Example 3.9.3: Bracket the p-value

A goodness-of-fit statistic is 10.8 with 4 degrees of freedom. Use MF19 to bracket its p-value, and state whether the test rejects at 5% or 2.5%.

**Solution.**

For $\nu=4$, critical values 9.488 at $p=0.95$ and 11.14 at $p=0.975$ bracket 10.8. Therefore $0.025<\text{p-value}<0.05$. Reject at 5%; do not reject at 2.5%.


### Worked Example 3.9.4: Recover a missing count and test

The total sample size is 120. Under a model with equal probabilities for four categories, the observed counts are 24, 39, $a$, 30. Find $a$ and test at 10%.

**Solution.**

$a=120-24-39-30=27$. Every expected count is 30.

| O | E | Contribution |
| --- | --- | --- |
| 24 | 30 | 1.2 |
| 39 | 30 | 2.7 |
| 27 | 30 | 0.3 |
| 30 | 30 | 0 |

$\chi^2=4.2$, $\nu=3$. The 10% critical value is 6.251. Do not reject $H_0$; there is insufficient evidence against equal probabilities.


### Stop and Think

**3.9-S.** Does the largest contribution alone indicate which group has the highest observed failure proportion?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.9-Y1.** A valid goodness-of-fit test with 3 degrees of freedom has statistic 3.20. Counts are multiplied by a positive integer $m$, with grouping unchanged. Find the least $m$ for rejection at 5%.


**3.9-Y2.** For 2 degrees of freedom, statistic 6.2, bracket the upper-tail p-value using the 0.95 and 0.975 columns.


### Independent practice


**3.9-P1.** The statistic 12.2 has 5 degrees of freedom. Use MF19 to determine the decisions at 10%, 5% and 1%.


**3.9-P2.** A valid test with 4 degrees of freedom has statistic 1.84. All counts are multiplied by $m$, preserving grouping and constraints. Find the least positive integer $m$ for rejection at 5%.


**3.9-P3.** Two cells have $O=36,E=24$ and $O=12,E=24$. Find each contribution and explain the difference in interpretation.


**3.9-P4.** Test the relationship between operator and complaint status. Identify the largest contribution and the direction of its discrepancy.


| Group | No complaint | Complaint | Total |
| --- | --- | --- | --- |
| A | 44 | 6 | 50 |
| B | 33 | 17 | 50 |
| C | 28 | 22 | 50 |
| Total | 105 | 45 | 150 |

Test at the 5% significance level whether the row and column variables are independent.


**3.9-P5.** A test of independence finds a significant association between preferred activity and school year. A student concludes that school year causes the preference. Explain the limitation.


**3.9-P6.** In a valid test with fixed grouping, $O=(12,18,30)$ and $E=(15,15,30)$. Find the statistic and the statistic if the counts are tripled.


## Lesson 3.10: Mixed examination problems

**Learning objectives.** Select and justify methods in unfamiliar contexts; combine estimation, pooling, test decisions and interpretation.

### Examination method checklist
Read the situation before choosing a procedure. If the question supplies a theoretical model, carry out goodness of fit. If it asks whether two categorical variables are associated, use a contingency table. Estimate only the parameters not specified, using the original information. Construct a complete set of expected counts; check their sum and pool if necessary. State the hypotheses, statistic, degrees of freedom and comparison, and give the conclusion in context.

**For independent practice:** each question is original and has indicative marks, not official Cambridge marks. Full worked answers follow the revision sheet. A valid alternative pooling may produce a different statistic and critical value. The solution records one defensible grouping. Use the question's requested grouping where one is specified.


### Worked Example 3.10.1: Fit a first-success model and test

An analyst records the attempt at which the first satisfactory measurement occurs in independent runs. No original observation exceeds 6; use the exact original counts to estimate $p$. The proposed model is a geometric distribution.


| Class | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 54 | 39 | 24 | 13 | 8 | 2 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a geometric distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=140$. $\bar x=\frac{308}{140}$, so $\hat p=\frac{1}{\bar x}=\frac{140}{308}=0.4545455$. Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.4545455$ and $P(X\geq 6)=(1-p)^{5}$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 54 | 63.6364 | 1.45922 |
| 2 | 39 | 34.7107 | 0.53003 |
| 3 | 24 | 18.9331 | 1.35599 |
| 4 | 13 | 10.3272 | 0.691773 |
| 5 | 8 | 5.633 | 0.994621 |
| $\geq 6$ | 2 | 6.7596 | 3.35135 |

**Degrees of freedom.** $k=6$ final categories; $q=1$ fitted parameter(s). 
$$\nu=6-1-1=4.$$

$$\chi^2=8.38298,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 8.383 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a geometric distribution is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/exam_geo.svg){width=80%}



### Worked Example 3.10.2: Normal model using original summaries

A sample of 120 measurements is investigated for a fitted normal model. The exact summary statistics from the original observations are $N=120$, $\sum x=3182$, $\sum x^2=85160$. The population mean is unknown. The population variance is unknown; use the usual unbiased sample variance estimate.


| Class | $x<22$ | $22\leq x<24$ | $24\leq x<26$ | $26\leq x<28$ | $28\leq x<30$ | $x\geq 30$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 5 | 17 | 25 | 38 | 25 | 10 |

Carry out a goodness-of-fit test at the 5% significance level.

**Solution.**

**Hypotheses.** $H_0$: a normal distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$. $\hat\mu=\frac{3182}{120}=26.51667$.

$s^2=\frac{85160-\frac{3182^2}{120}}{119}=6.587955$. Two parameters are estimated from this sample. Use the fitted/stated $N(26.51667,6.587955)$. Standardise each boundary using $z=\frac{x-26.51667}{2.566701}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| $x<22$ | 5 | 4.70735 |
| $22\leq x<24$ | 17 | 14.9028 |
| $24\leq x<26$ | 25 | 30.8179 |
| $26\leq x<28$ | 38 | 35.7727 |
| $28\leq x<30$ | 25 | 23.3148 |
| $x\geq 30$ | 10 | 10.4845 |

At least one original expected frequency is below 5. Combine $x<22$ + $22\leq x<24$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<22$ to $22\leq x<24$ | 22 | 19.6102 | 0.291239 |
| $24\leq x<26$ | 25 | 30.8179 | 1.09831 |
| $26\leq x<28$ | 38 | 35.7727 | 0.138683 |
| $28\leq x<30$ | 25 | 23.3148 | 0.121804 |
| $x\geq 30$ | 10 | 10.4845 | 0.0223891 |

**Degrees of freedom.** $k=5$ final categories; $q=2$ fitted parameter(s). 
$$\nu=5-1-2=2.$$

$$\chi^2=1.67242,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 1.6724 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution is not a suitable model.
![Observed counts and the model expectations after any necessary pooling.](diagrams/exam_normal.svg){width=80%}



### Worked Example 3.10.3: Complete test with grouping and interpretation

Independent subscribers indicate which plan they prefer. Combine the last two levels of use and investigate association; identify the cell with the largest contribution.


| Group | Basic | Standard | Premium | Total |
| --- | --- | --- | --- | --- |
| Heavy | 32 | 27 | 16 | 75 |
| Regular | 26 | 28 | 17 | 71 |
| Occasional | 8 | 6 | 4 | 18 |
| Rare | 7 | 5 | 4 | 16 |
| Total | 73 | 66 | 41 | 180 |

Test at the 5% significance level whether the row and column variables are independent.

**Solution.**

**Hypotheses.** $H_0$: usage level and plan preference are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{75\times 73}{180}=30.4167.$$


| Group | Basic | Standard | Premium | Total |
| --- | --- | --- | --- | --- |
| Heavy | 30.4167 | 27.5 | 17.0833 | 75 |
| Regular | 28.7944 | 26.0333 | 16.1722 | 71 |
| Occasional | 7.3 | 6.6 | 4.1 | 18 |
| Rare | 6.48889 | 5.86667 | 3.64444 | 16 |
| Total | 73 | 66 | 41 | 180 |

Combine the complete rows Occasional + Rare.
The smallest original expected frequency is 3.64444. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | Basic | Standard | Premium | Total |
| --- | --- | --- | --- | --- |
| Heavy | 32 | 27 | 16 | 75 |
| Regular | 26 | 28 | 17 | 71 |
| Occasional + Rare | 15 | 11 | 8 | 34 |
| Total | 73 | 66 | 41 | 180 |

Recalculate the expected frequencies:

| Group | Basic | Standard | Premium | Total |
| --- | --- | --- | --- | --- |
| Heavy | 30.4167 | 27.5 | 17.0833 | 75 |
| Regular | 28.7944 | 26.0333 | 16.1722 | 71 |
| Occasional + Rare | 13.7889 | 12.4667 | 7.74444 | 34 |
| Total | 73 | 66 | 41 | 180 |

Each expectation is at least 5. The contributions are:

| Group | Basic | Standard | Premium |
| --- | --- | --- | --- |
| Heavy | 0.08242 | 0.0090909 | 0.068699 |
| Regular | 0.2712 | 0.14857 | 0.04237 |
| Occasional + Rare | 0.10637 | 0.17255 | 0.008433 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=0.909702,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 0.9097 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between usage level and plan preference.

The largest contribution is at Regular, Basic: $O=26, E=28.794$, so $O-E=-2.7944$. This is a deficit relative to independence.
![Signed differences O − E. Red means above the expected count; blue means below it.](diagrams/exam_contingency.svg){width=80%}



### Stop and Think

**3.10-S.** A study asks whether a categorical response is independent of school attended. Should the model be a Poisson goodness-of-fit test or an independence test?

### Your Turn

Work independently. For a full test, show the hypotheses, expected frequencies, grouping, degrees of freedom, comparison and contextual conclusion.


**3.10-Y1.** A model is proposed for the count of defects per independent batch. The proposed model is a Poisson distribution $\operatorname{Po}(1.9)$.


| Class | 0 | 1 | 2 | 3 | 4 | $\geq 5$ |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 30 | 45 | 38 | 20 | 12 | 5 |

Carry out a goodness-of-fit test at the 5% significance level.


**3.10-Y2.** Independent respondents select one of three options. Test for independence.


| Group | X | Y | Z | Total |
| --- | --- | --- | --- | --- |
| Group A | 25 | 31 | 14 | 70 |
| Group B | 37 | 21 | 12 | 70 |
| Total | 62 | 52 | 26 | 140 |

Test at the 5% significance level whether the row and column variables are independent.


### Mixed examination practice


**3.10-P1.** A sample of 140 independent groups of five trials is recorded. The proposed model is a binomial distribution $B(5,0.4)$.


| Class | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 10 | 29 | 44 | 37 | 16 | 4 |

(a) Calculate the expected frequencies under the proposed model. [3]

(b) Carry out the test at 5%, explaining any pooling and stating the degrees of freedom. [5]


**3.10-P2.** A researcher models the number of attempts to first success using a specified geometric distribution. The proposed model is a geometric distribution $\operatorname{Geo}(0.5)$.


| Class | 1 | 2 | 3 | 4 | 5 | 6 | $\geq 7$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 83 | 48 | 22 | 13 | 9 | 4 | 1 |

(a) Show how to obtain the expected frequency of the final open class. [2]

(b) Test the model at 5%, using all of its support. [6]


**3.10-P3.** The counts in independent time intervals are recorded. The original observations contain no values above 6; estimate the Poisson mean from these original counts. The proposed model is a Poisson distribution.


| Class | 0 | 1 | 2 | 3 | 4 | 5 | $\geq 6$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 24 | 38 | 43 | 27 | 16 | 8 | 4 |

(a) Find an estimate of the parameter. [2]

(b) Explain which classes are combined and carry out a 5% goodness-of-fit test. [6]


**3.10-P4.** A sample records successes out of five attempts. The proposed model is a binomial distribution.


| Class | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 8 | 23 | 45 | 42 | 27 | 5 |

(a) Estimate $p$. [2]

(b) Find expected frequencies and test the fitted model at 1%. [6]


**3.10-P5.** A continuous random variable has the proposed density $f(x)=\frac{x}{18}$ on [0,6], zero elsewhere.


| Class | $[0,1)$ | $[1,2)$ | $[2,4)$ | $[4,6]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 4 | 14 | 50 | 76 |

(a) Obtain the CDF on the support. [2]

(b) Find expected counts and carry out a test at 5%. [6]


**3.10-P6.** Times in minutes are modelled by $U[0,20]$.


| Class | $[0,2)$ | $[2,5)$ | $[5,10)$ | $[10,20]$ |
| --- | --- | --- | --- | --- |
| Observed frequency | 8 | 16 | 25 | 51 |

(a) Explain why the expected counts are not all equal. [1]

(b) Carry out the test at 10%. [6]


**3.10-P7.** A proposed normal model is $N(50,9)$. Observed frequencies are given for independent measurements.


| Class | $x<45$ | $45\leq x<47$ | $47\leq x<49$ | $49\leq x<51$ | $51\leq x<53$ | $53\leq x<55$ | $x\geq 55$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Observed frequency | 4 | 17 | 35 | 48 | 35 | 17 | 4 |

(a) Find the expected counts, including the two exterior tails. [3]

(b) Carry out the goodness-of-fit test at 5%. [5]


**3.10-P8.** The data are proposed to follow a normal distribution. The exact summary statistics from the original observations are $N=120$, $\sum x=1378$, $\sum x^2=16368$. The population mean is unknown. The population variance is 6.25.


| Class | $x<8$ | $8\leq x<10$ | $10\leq x<12$ | $12\leq x<14$ | $x\geq 14$ |
| --- | --- | --- | --- | --- | --- |
| Observed frequency | 6 | 24 | 40 | 35 | 15 |

(a) Estimate the unknown parameter. [2]

(b) Calculate the expected frequencies and carry out a test at 5%. [6]


**3.10-P9.** Independent delivery orders are classified by depot and delivery outcome.


| Group | Early | On time | Late | Total |
| --- | --- | --- | --- | --- |
| A | 42 | 18 | 10 | 70 |
| B | 31 | 25 | 14 | 70 |
| C | 22 | 31 | 17 | 70 |
| Total | 95 | 74 | 41 | 210 |

(a) Calculate the expected table. [3]

(b) Test independence at 5%. [5]

(c) Identify the largest contribution and whether it reflects an excess or deficit. [2]


**3.10-P10.** A sample of independent responses is grouped by region and satisfaction. Combine the last two satisfaction categories.


| Group | Good | Fair | Poor | Very poor | Total |
| --- | --- | --- | --- | --- | --- |
| North | 33 | 22 | 8 | 1 | 64 |
| South | 27 | 26 | 9 | 1 | 63 |
| East | 25 | 29 | 8 | 2 | 64 |
| Total | 85 | 77 | 25 | 4 | 191 |

(a) Explain why the two columns need combining, using the initial expected frequencies. [2]

(b) Conduct the test at 5%, using the combined table. [6]


**3.10-P11.** A $2\times3$ table from a survey gives a statistic of 3.15 and all expected frequencies are at least 5. A second survey is planned with $m$ times the frequency in every cell. (a) Test independence at 5%. [3] (b) Find the least positive integer $m$ that would give rejection at 1% if the proportions and grouping remain unchanged. [3]


**3.10-P12.** A candidate fits a normal distribution using both estimated mean and variance. After pooling there are seven classes and the statistic is 11.0. (a) Calculate the degrees of freedom. [1] (b) Use MF19 to bracket the p-value. [2] (c) Give the conclusions at 5% and 2.5% and explain why they differ. [3]


## Revision Sheet

### Given in MF19

- Binomial, geometric and Poisson probability formulae and their printed means; the binomial and Poisson variances.
- Sample mean and unbiased variance estimator; normal distribution table.
- Chi-squared quantiles: $P(\chi^2_\nu\leq c)=p$ (p. 42).

### You need to know

$$E_i=Np_i,\qquad E_i=N\{F(b_i)-F(a_i)\}$$
$$\chi^2=\sum\frac{(O_i-E_i)^2}{E_i},\qquad \nu=k-1-q.$$
$$E_{ij}=\frac{R_iC_j}{N},\qquad \nu=(r-1)(c-1).$$
$$\hat p_{\rm binomial}=\frac{\bar x}{n},\qquad \hat\lambda=\bar x,\qquad \hat p_{\rm geometric}=\frac{1}{\bar x}.$$

### Full-test sequence

State a contextual $H_0$ and $H_1$. Calculate expected counts over all categories. Check all final $E\geq5$. Combine coherent categories, using the same grouping for observed and expected counts. Compute each contribution. Count the final degrees of freedom, read MF19's $1-\alpha$ column, compare with the upper critical value, and conclude in context. Do not reject is not the same as accepting or proving $H_0$.

### Common mistakes

| Mistake | Correction |
|---|---|
| Round expectations to whole numbers | Retain decimal counts and calculator precision |
| Group because $O<5$ | Use the expected-count rule |
| Add previously calculated contributions | Pool counts, then recalculate |
| Forget the infinite tails | Include the entire support |
| Estimate after grouping | Fit from the original information |
| Deduct parameters given in the hypothesis | Deduct only parameters fitted to these data |
| Use two critical tails | Use the entire significance level in the right tail |
| Merge only one contingency cell | Merge entire rows or columns |
| Claim an association proves causation | Describe evidence and limitations |

## Teacher solutions

The solutions record one appropriate grouping. Different sensible groupings that satisfy the expected-count condition may be acceptable unless the question prescribes one. All full tests assume independently sampled observations and mutually exclusive, exhaustive classes. The conclusion is always about evidence under the stated model, not a proof that a model is true.


### Lesson 3.1 answers

**3.1-S.** Positive and negative discrepancies both increase the squared statistic. Only large values of the statistic are evidence against the model, so use the upper tail with the whole significance level.


**3.1-Y1.**

**Hypotheses.** $H_0$: the model with the stated proportions is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use the stated probabilities. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| A | 17 | 20 | 0.45 |
| B | 35 | 30 | 0.833333 |
| C | 36 | 40 | 0.4 |
| D | 12 | 10 | 0.4 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=2.08333,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 2.0833 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the model with the stated proportions is not a suitable model.


**3.1-Y2.**


$$\frac{49}{14}=3.5,\quad\frac{81}{28}=2.892857,\quad\frac4{28}=0.142857.$$
Sum = 6.535714 (6.54 to 3 s.f.).


**3.1-P1.**

Total ratio units = 9. Expected frequencies are 40, 60, 80.


**3.1-P2.**

Expected frequencies are theoretical mean counts; observed frequencies count actual observations and must be non-negative integers.


**3.1-P3.**

**Hypotheses.** $H_0$: the model with the stated proportions is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use the stated probabilities. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| A | 42 | 50 | 1.28 |
| B | 38 | 30 | 2.13333 |
| C | 20 | 20 | 0 |

**Degrees of freedom.** $k=3$ final categories; $q=0$ fitted parameter(s). 
$$\nu=3-1-0=2.$$

$$\chi^2=3.41333,\quad \nu=2,\quad \chi^2_{0.99,2}=9.21.$$
Compare 3.4133 with 9.21. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence that the model with the stated proportions is not a suitable model.


**3.1-P4.**

Degrees of freedom 4. Compare with 9.488 at 5% (reject), and 13.28 at 1% (do not reject).


**3.1-P5.**

Expand each square and divide by $E_i$: $\sum\frac{O_i^2}{E_i}-2\sum O_i+\sum E_i=\sum\frac{O_i^2}{E_i}-2N+N$. The result requires the two totals to agree.


**3.1-P6.**

**Hypotheses.** $H_0$: the model with the stated proportions is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=200$.  Use the stated probabilities. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| A | 26 | 20 | 1.8 |
| B | 36 | 40 | 0.4 |
| C | 50 | 40 | 2.5 |
| D | 88 | 100 | 1.44 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=6.14,\quad \nu=3,\quad \chi^2_{0.9,3}=6.251.$$
Compare 6.14 with 6.251. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that the model with the stated proportions is not a suitable model.


### Lesson 3.2 answers

**3.2-S.** No. The rule is on expected frequencies, not observed frequencies.


**3.2-Y1.**

Combine the first two (6) and the last two (11). Final expected frequencies 6, 35, 28, 11. Degrees of freedom 3.


**3.2-Y2.**

All expectations meet the rule, including exactly 5. $\nu=4-1-1=2$.


**3.2-P1.**

**Hypotheses.** $H_0$: the specified ordered model is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=80$.  Multiply by 80. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 3 | 2 |
| 2 | 12 | 14 |
| 3 | 34 | 32 |
| 4 | 27 | 28 |
| 5 | 4 | 4 |

At least one original expected frequency is below 5. Combine 1 + 2; 4 + 5. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 to 2 | 15 | 16 | 0.0625 |
| 3 | 34 | 32 | 0.125 |
| 4 to 5 | 31 | 32 | 0.03125 |

**Degrees of freedom.** $k=3$ final categories; $q=0$ fitted parameter(s). 
$$\nu=3-1-0=2.$$

$$\chi^2=0.21875,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 0.21875 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the specified ordered model is not a suitable model.


**3.2-P2.**


$$E=200\left(1-e^{-2}\sum_{r=0}^{4}\frac{2^r}{r!}\right)$$
 = 10.5306.


**3.2-P3.**

Degrees of freedom $3-1-2=0$; there is no usable positive-df reference distribution.


**3.2-P4.**

Degrees of freedom 4. Critical value 11.14, so reject $H_0$ at 2.5%.


**3.2-P5.**

The new expected frequency is 4.9, still below 5. Combine further with a coherent adjacent group, adding both counts, then recalculate degrees of freedom.


**3.2-P6.**

**Hypotheses.** $H_0$: the specified model is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use $E_i=100p_i$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 2 | 1 |
| 2 | 3 | 4 |
| 3 | 24 | 25 |
| 4 | 35 | 30 |
| 5 | 30 | 35 |
| 6 | 6 | 5 |

At least one original expected frequency is below 5. Combine 1 + 2. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 to 2 | 5 | 5 | 0 |
| 3 | 24 | 25 | 0.04 |
| 4 | 35 | 30 | 0.833333 |
| 5 | 30 | 35 | 0.714286 |
| 6 | 6 | 5 | 0.2 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=1.78762,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 1.7876 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the specified model is not a suitable model.


### Lesson 3.3 answers

**3.3-S.** No. Only parameters estimated from the same sample reduce the goodness-of-fit degrees of freedom.


**3.3-Y1.**

**Hypotheses.** $H_0$: a geometric distribution $\operatorname{Geo}(0.55)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$.  Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.55$ and $P(X\geq 5)=(1-p)^{4}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 66 | 66 |
| 2 | 31 | 29.7 |
| 3 | 13 | 13.365 |
| 4 | 6 | 6.01425 |
| $\geq 5$ | 4 | 4.92075 |

At least one original expected frequency is below 5. Combine 4 + $\geq 5$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 66 | 66 | 0 |
| 2 | 31 | 29.7 | 0.0569024 |
| 3 | 13 | 13.365 | 0.0099682 |
| 4 to $\geq 5$ | 10 | 10.935 | 0.0799474 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=0.146818,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 0.14682 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a geometric distribution $\operatorname{Geo}(0.55)$ is not a suitable model.


**3.3-Y2.**

**Hypotheses.** $H_0$: a binomial distribution $B(4,0.35)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$.  Use $X\sim B(4,0.35)$ and $P(X=r)=\binom{4}{r}p^r(1-p)^{4-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 18 | 28.561 |
| 1 | 48 | 61.516 |
| 2 | 61 | 49.686 |
| 3 | 26 | 17.836 |
| 4 | 7 | 2.401 |

At least one original expected frequency is below 5. Combine 3 + 4. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 18 | 28.561 | 3.90514 |
| 1 | 48 | 61.516 | 2.96967 |
| 2 | 61 | 49.686 | 2.57631 |
| 3 to 4 | 33 | 20.237 | 8.04932 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=17.5004,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 17.5 with 7.815. Reject $H_0$ at the 5% significance level. There is sufficient evidence that a binomial distribution $B(4,0.35)$ is not a suitable model.


**3.3-P1.**

**Hypotheses.** $H_0$: a Poisson distribution $\operatorname{Po}(1.8)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=1.8$; the last probability is $1-P(X\leq 4)$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 29 | 24.7948 | 0.71319 |
| 1 | 48 | 44.6307 | 0.254358 |
| 2 | 42 | 40.1676 | 0.0835892 |
| 3 | 21 | 24.1006 | 0.398894 |
| 4 | 9 | 10.8453 | 0.313961 |
| $\geq 5$ | 1 | 5.461 | 3.64412 |

**Degrees of freedom.** $k=6$ final categories; $q=0$ fitted parameter(s). 
$$\nu=6-1-0=5.$$

$$\chi^2=5.40811,\quad \nu=5,\quad \chi^2_{0.9,5}=9.236.$$
Compare 5.4081 with 9.236. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that a Poisson distribution $\operatorname{Po}(1.8)$ is not a suitable model.


**3.3-P2.**

**Hypotheses.** $H_0$: a binomial distribution $B(6,0.45)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=180$.  Use $X\sim B(6,0.45)$ and $P(X=r)=\binom{6}{r}p^r(1-p)^{6-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 5 | 4.98252 |
| 1 | 27 | 24.4596 |
| 2 | 49 | 50.031 |
| 3 | 50 | 54.5793 |
| 4 | 33 | 33.4919 |
| 5 | 14 | 10.961 |
| 6 | 2 | 1.49468 |

At least one original expected frequency is below 5. Combine 0 + 1; 5 + 6. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 to 1 | 32 | 29.4421 | 0.222221 |
| 2 | 49 | 50.031 | 0.0212478 |
| 3 | 50 | 54.5793 | 0.384214 |
| 4 | 33 | 33.4919 | 0.00722328 |
| 5 to 6 | 16 | 12.4556 | 1.00857 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=1.64348,\quad \nu=4,\quad \chi^2_{0.99,4}=13.28.$$
Compare 1.6435 with 13.28. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence that a binomial distribution $B(6,0.45)$ is not a suitable model.


**3.3-P3.**

**Hypotheses.** $H_0$: a geometric distribution $\operatorname{Geo}(0.6)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=170$.  Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.6$ and $P(X\geq 6)=(1-p)^{5}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 94 | 102 |
| 2 | 40 | 40.8 |
| 3 | 19 | 16.32 |
| 4 | 10 | 6.528 |
| 5 | 6 | 2.6112 |
| $\geq 6$ | 1 | 1.7408 |

At least one original expected frequency is below 5. Combine 4 + 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 94 | 102 | 0.627451 |
| 2 | 40 | 40.8 | 0.0156863 |
| 3 | 19 | 16.32 | 0.440098 |
| 4 to $\geq 6$ | 17 | 10.88 | 3.4425 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=4.52574,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 4.5257 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a geometric distribution $\operatorname{Geo}(0.6)$ is not a suitable model.


**3.3-P4.**


$$E=200\{1-P(X\leq4)\}$$
 = 11.5935. Combine adjacent tail categories if the final expected count is below 5.


**3.3-P5.**


$$E=80(0.75)^5=18.984375.$$
The class includes every possible value from 6 onward.


**3.3-P6.**

**Hypotheses.** $H_0$: the model with the stated proportions is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  Use the stated probabilities. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| A | 21 | 30 | 2.7 |
| B | 28 | 30 | 0.133333 |
| C | 25 | 30 | 0.833333 |
| D | 40 | 30 | 3.33333 |
| E | 36 | 30 | 1.2 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=8.2,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 8.2 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the model with the stated proportions is not a suitable model.


### Lesson 3.4 answers

**3.4-S.** No. Their total is at least 60 but their exact values are unknown.


**3.4-Y1.**

**Hypotheses.** $H_0$: a Poisson distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$. From the unpooled observations, $\sum x=157$ and $\hat\lambda=\bar x=\frac{157}{100}=1.57$. Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=1.57$; the last probability is $1-P(X\leq 4)$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 22 | 20.8045 |
| 1 | 31 | 32.6631 |
| 2 | 25 | 25.6405 |
| 3 | 14 | 13.4185 |
| 4 | 6 | 5.26678 |
| $\geq 5$ | 2 | 2.20654 |

At least one original expected frequency is below 5. Combine 4 + $\geq 5$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 22 | 20.8045 | 0.0686955 |
| 1 | 31 | 32.6631 | 0.0846791 |
| 2 | 25 | 25.6405 | 0.0160011 |
| 3 | 14 | 13.4185 | 0.0251959 |
| 4 to $\geq 5$ | 8 | 7.47332 | 0.0371181 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=0.23169,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 0.23169 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a Poisson distribution is not a suitable model.


**3.4-Y2.**

**Hypotheses.** $H_0$: a binomial distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$. $\bar x=\frac{201}{100}=2.01$, so $\hat p=\frac{\bar x}{4}=0.5025$. Use $X\sim B(4,0.5025)$ and $P(X=r)=\binom{4}{r}p^r(1-p)^{4-r}$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 9 | 6.12593 | 1.34841 |
| 1 | 25 | 24.75 | 0.00252513 |
| 2 | 33 | 37.4981 | 0.539577 |
| 3 | 22 | 25.25 | 0.418315 |
| 4 | 11 | 6.37594 | 3.35353 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=5.66236,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 5.6624 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a binomial distribution is not a suitable model.


**3.4-P1.**

**Hypotheses.** $H_0$: a geometric distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=130$. $\bar x=\frac{261}{130}$, so $\hat p=\frac{1}{\bar x}=\frac{130}{261}=0.4980843$. Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.4980843$ and $P(X\geq 6)=(1-p)^{5}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 61 | 64.751 |
| 2 | 33 | 32.4995 |
| 3 | 19 | 16.312 |
| 4 | 10 | 8.18726 |
| 5 | 5 | 4.10931 |
| $\geq 6$ | 2 | 4.14092 |

At least one original expected frequency is below 5. Combine 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 61 | 64.751 | 0.217289 |
| 2 | 33 | 32.4995 | 0.00770711 |
| 3 | 19 | 16.312 | 0.442939 |
| 4 | 10 | 8.18726 | 0.401359 |
| 5 to $\geq 6$ | 7 | 8.25024 | 0.189461 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=1.25875,\quad \nu=3,\quad \chi^2_{0.9,3}=6.251.$$
Compare 1.2588 with 6.251. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that a geometric distribution is not a suitable model.


**3.4-P2.**

**Hypotheses.** $H_0$: a binomial distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$. $\bar x=\frac{496}{160}=3.1$, so $\hat p=\frac{\bar x}{6}=0.516667$. Use $X\sim B(6,0.5166667)$ and $P(X=r)=\binom{6}{r}p^r(1-p)^{6-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 3 | 2.03986 |
| 1 | 13 | 13.0832 |
| 2 | 34 | 34.9638 |
| 3 | 51 | 49.8335 |
| 4 | 37 | 39.9527 |
| 5 | 18 | 17.0832 |
| 6 | 4 | 3.04357 |

At least one original expected frequency is below 5. Combine 0 + 1; 5 + 6. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 to 1 | 16 | 15.1231 | 0.0508459 |
| 2 | 34 | 34.9638 | 0.0265699 |
| 3 | 51 | 49.8335 | 0.0273045 |
| 4 | 37 | 39.9527 | 0.218224 |
| 5 to 6 | 22 | 20.1268 | 0.174338 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=0.497282,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 0.49728 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a binomial distribution is not a suitable model.


**3.4-P3.**

**Hypotheses.** $H_0$: a Poisson distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=170$. From the unpooled observations, $\sum x=329$ and $\hat\lambda=\bar x=\frac{329}{170}=1.935294$. Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=1.935294$; the last probability is $1-P(X\leq 5)$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 26 | 24.5449 |
| 1 | 46 | 47.5016 |
| 2 | 43 | 45.9648 |
| 3 | 32 | 29.6518 |
| 4 | 16 | 14.3462 |
| 5 | 5 | 5.55284 |
| $\geq 6$ | 2 | 2.43781 |

At least one original expected frequency is below 5. Combine 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 26 | 24.5449 | 0.0862623 |
| 1 | 46 | 47.5016 | 0.0474686 |
| 2 | 43 | 45.9648 | 0.191233 |
| 3 | 32 | 29.6518 | 0.18596 |
| 4 | 16 | 14.3462 | 0.190637 |
| 5 to $\geq 6$ | 7 | 7.99065 | 0.122817 |

**Degrees of freedom.** $k=6$ final categories; $q=1$ fitted parameter(s). 
$$\nu=6-1-1=4.$$

$$\chi^2=0.824379,\quad \nu=4,\quad \chi^2_{0.99,4}=13.28.$$
Compare 0.82438 with 13.28. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence that a Poisson distribution is not a suitable model.


**3.4-P4.**


$$\hat p=\frac{384}{120\times8}=0.4,\qquad \nu=6-1-1=4.$$



**3.4-P5.**


$$\hat p=\frac{90}{225}=0.4,\quad E=90(0.6)^3=19.44.$$



**3.4-P6.**

Five groups and one fitted parameter give 3 degrees of freedom. Compare 9.2 with 7.815: reject the fitted Poisson model at 5%.


### Lesson 3.5 answers

**3.5-S.** No. Their expected counts are in the ratio 1:2:3.


**3.5-Y1.**

**Hypotheses.** $H_0$: the stated PDF is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$.  $F(x)=x^2$ on the support. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| $[0,0.2)$ | 5 | 4.8 |
| $[0.2,0.5)$ | 24 | 25.2 |
| $[0.5,0.8)$ | 44 | 46.8 |
| $[0.8,1]$ | 47 | 43.2 |

At least one original expected frequency is below 5. Combine $[0,0.2)$ + $[0.2,0.5)$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,0.2)$ to $[0.2,0.5)$ | 29 | 30 | 0.0333333 |
| $[0.5,0.8)$ | 44 | 46.8 | 0.167521 |
| $[0.8,1]$ | 47 | 43.2 | 0.334259 |

**Degrees of freedom.** $k=3$ final categories; $q=0$ fitted parameter(s). 
$$\nu=3-1-0=2.$$

$$\chi^2=0.535114,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 0.53511 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the stated PDF is not a suitable model.


**3.5-Y2.**

**Hypotheses.** $H_0$: $U[2,12]$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use widths divided by 10. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[2,3)$ | 8 | 10 | 0.4 |
| $[3,6)$ | 30 | 30 | 0 |
| $[6,10)$ | 44 | 40 | 0.4 |
| $[10,12]$ | 18 | 20 | 0.2 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=1,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 1 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that $U[2,12]$ is not a suitable model.


**3.5-P1.**

**Hypotheses.** $H_0$: the stated CDF is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$.  $E=N(F(b)-F(a))$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| $[0,0.2)$ | 1 | 1.28 |
| $[0.2,0.5)$ | 17 | 18.72 |
| $[0.5,0.75)$ | 46 | 47.5 |
| $[0.75,1]$ | 96 | 92.5 |

At least one original expected frequency is below 5. Combine $[0,0.2)$ + $[0.2,0.5)$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,0.2)$ to $[0.2,0.5)$ | 18 | 20 | 0.2 |
| $[0.5,0.75)$ | 46 | 47.5 | 0.0473684 |
| $[0.75,1]$ | 96 | 92.5 | 0.132432 |

**Degrees of freedom.** $k=3$ final categories; $q=0$ fitted parameter(s). 
$$\nu=3-1-0=2.$$

$$\chi^2=0.379801,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 0.3798 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the stated CDF is not a suitable model.


**3.5-P2.**

**Hypotheses.** $H_0$: the stated waiting-time density is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  $F(x)=1-e^{-\frac{x}{4}}$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,2)$ | 61 | 59.0204 | 0.0663976 |
| $[2,4)$ | 35 | 35.7977 | 0.0177748 |
| $[4,8)$ | 33 | 34.8816 | 0.101501 |
| $[8,\infty)$ | 21 | 20.3003 | 0.0241174 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=0.20979,\quad \nu=3,\quad \chi^2_{0.99,3}=11.34.$$
Compare 0.20979 with 11.34. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence that the stated waiting-time density is not a suitable model.


**3.5-P3.**

Widths 1, 3, 4 out of 8 give probabilities 1/8, 3/8, 4/8. Expected counts 12, 36, 48.


**3.5-P4.**

The model assigns probability zero outside [0,8], so an observed value there contradicts the model (or signals a data problem); its expected count is zero, making the ordinary contribution undefined.


**3.5-P5.**

**Hypotheses.** $H_0$: the stated cubic CDF model is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=135$.  $F(x)=\frac{x^3}{27}$ on [0,3]. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,1)$ | 4 | 5 | 0.2 |
| $[1,1.5)$ | 12 | 11.875 | 0.00131579 |
| $[1.5,2.5)$ | 66 | 61.25 | 0.368367 |
| $[2.5,3]$ | 53 | 56.875 | 0.264011 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=0.833694,\quad \nu=3,\quad \chi^2_{0.9,3}=6.251.$$
Compare 0.83369 with 6.251. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that the stated cubic CDF model is not a suitable model.


**3.5-P6.**

Use 19.5 as the common boundary in the underlying continuous distribution, rather than 19 or 20.


### Lesson 3.6 answers

**3.6-S.** Three: $6-1-2=3$.


**3.6-Y1.**

**Hypotheses.** $H_0$: a normal distribution $N(100,25)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Use the fitted/stated $N(100,25)$. Standardise each boundary using $z=\frac{x-100}{5}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<92$ | 6 | 5.47993 | 0.0493571 |
| $92\leq x<96$ | 24 | 15.7056 | 4.3804 |
| $96\leq x<104$ | 42 | 57.6289 | 4.23855 |
| $104\leq x<108$ | 21 | 15.7056 | 1.78475 |
| $x\geq 108$ | 7 | 5.47993 | 0.421651 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=10.8747,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 10.875 with 9.488. Reject $H_0$ at the 5% significance level. There is sufficient evidence that a normal distribution $N(100,25)$ is not a suitable model.


**3.6-Y2.**

**Hypotheses.** $H_0$: a normal distribution with the specified population variance is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$. $\hat\mu=\frac{4580}{120}=38.16667$. Use $\sigma^2=36$. One parameter is estimated from this sample. Use the fitted/stated $N(38.16667,36)$. Standardise each boundary using $z=\frac{x-38.16667}{6}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<30$ | 9 | 10.4087 | 0.190655 |
| $30\leq x<35$ | 24 | 25.4505 | 0.0826684 |
| $35\leq x<40$ | 42 | 38.5442 | 0.30984 |
| $40\leq x<45$ | 32 | 30.3116 | 0.0940447 |
| $x\geq 45$ | 13 | 15.285 | 0.341583 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=1.01879,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 1.0188 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution with the specified population variance is not a suitable model.


**3.6-P1.**

**Hypotheses.** $H_0$: a normal distribution $N(0,1)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  Use the fitted/stated $N(0,1)$. Standardise each boundary using $z=\frac{x-0}{1}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| $x<-2$ | 2 | 3.41252 |
| $-2\leq x<-1$ | 18 | 20.3858 |
| $-1\leq x<-0.25$ | 32 | 36.3958 |
| $-0.25\leq x<0.5$ | 49 | 43.5253 |
| $0.5\leq x<1.5$ | 37 | 36.2596 |
| $1.5\leq x<2.5$ | 10 | 9.08963 |
| $x\geq 2.5$ | 2 | 0.93145 |

At least one original expected frequency is below 5. Combine $x<-2$ + $-2\leq x<-1$; $1.5\leq x<2.5$ + $x\geq 2.5$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<-2$ to $-2\leq x<-1$ | 20 | 23.7983 | 0.60622 |
| $-1\leq x<-0.25$ | 32 | 36.3958 | 0.530906 |
| $-0.25\leq x<0.5$ | 49 | 43.5253 | 0.688614 |
| $0.5\leq x<1.5$ | 37 | 36.2596 | 0.0151206 |
| $1.5\leq x<2.5$ to $x\geq 2.5$ | 12 | 10.0211 | 0.390789 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=2.23165,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 2.2316 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution $N(0,1)$ is not a suitable model.


**3.6-P2.**

**Hypotheses.** $H_0$: a normal distribution with the specified population mean is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=140$. Use $\mu=50$. $s^2=\frac{347836-\frac{6970^2}{140}}{139}=5.96814$. One parameter is estimated from this sample. Use the fitted/stated $N(50,5.96814)$. Standardise each boundary using $z=\frac{x-50}{2.442978}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<46$ | 8 | 7.10907 | 0.111654 |
| $46\leq x<48$ | 25 | 21.799 | 0.470029 |
| $48\leq x<50$ | 43 | 41.0919 | 0.0886032 |
| $50\leq x<52$ | 38 | 41.0919 | 0.232644 |
| $52\leq x<54$ | 20 | 21.799 | 0.148471 |
| $x\geq 54$ | 6 | 7.10907 | 0.173024 |

**Degrees of freedom.** $k=6$ final categories; $q=1$ fitted parameter(s). 
$$\nu=6-1-1=4.$$

$$\chi^2=1.22443,\quad \nu=4,\quad \chi^2_{0.9,4}=7.779.$$
Compare 1.2244 with 7.779. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that a normal distribution with the specified population mean is not a suitable model.


**3.6-P3.**

**Hypotheses.** $H_0$: a normal distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=130$. $\hat\mu=\frac{2372}{130}=18.24615$.

$s^2=\frac{44170-\frac{2372^2}{130}}{129}=6.900179$. Two parameters are estimated from this sample. Use the fitted/stated $N(18.24615,6.900179)$. Standardise each boundary using $z=\frac{x-18.24615}{2.626819}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<14$ | 7 | 6.88964 | 0.00176786 |
| $14\leq x<16$ | 20 | 18.6231 | 0.101797 |
| $16\leq x<18$ | 32 | 34.6344 | 0.200382 |
| $18\leq x<20$ | 38 | 37.0704 | 0.0233105 |
| $20\leq x<22$ | 22 | 22.838 | 0.030749 |
| $x\geq 22$ | 11 | 9.94441 | 0.11205 |

**Degrees of freedom.** $k=6$ final categories; $q=2$ fitted parameter(s). 
$$\nu=6-1-2=3.$$

$$\chi^2=0.470057,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 0.47006 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution is not a suitable model.


**3.6-P4.**


$$E_1=200\{\Phi(1)-\Phi(-1)\},\quad E_2=200\{1-\Phi(2)\}.$$
Expected counts 136.538 and 4.55003. The second count is below 5, so would need pooling with a suitable adjacent class.


**3.6-P5.**

$\nu=6-1-1=4$. Critical value 13.28.


**3.6-P6.**

Normal probability extends beyond both ends; include those probabilities in the model, even if the observed outside counts are zero. Use open-ended tails and pool if required.


### Lesson 3.7 answers

**3.7-S.** No. Assume independent observations; the independence of the variables is what $H_0$ states.


**3.7-Y1.**

**Hypotheses.** $H_0$: group and chosen option are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{50\times 59}{120}=24.5833.$$


| Group | Category 1 | Category 2 | Total |
| --- | --- | --- | --- |
| Group A | 24.5833 | 25.4167 | 50 |
| Group B | 34.4167 | 35.5833 | 70 |
| Total | 59 | 61 | 120 |

Each expectation is at least 5. The contributions are:

| Group | Category 1 | Category 2 |
| --- | --- | --- |
| Group A | 0.52232 | 0.50519 |
| Group B | 0.37308 | 0.36085 |


$$\nu=(2-1)(2-1)=1.$$

$$\chi^2=1.76144,\quad \nu=1,\quad \chi^2_{0.95,1}=3.841.$$
Compare 1.7614 with 3.841. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between group and chosen option.


**3.7-Y2.**

$\nu=3\times2=6$; critical value 12.59.


**3.7-P1.**

**Hypotheses.** $H_0$: group and response category are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{60\times 48}{120}=24.$$


| Group | Category 1 | Category 2 | Category 3 | Total |
| --- | --- | --- | --- | --- |
| Group A | 24 | 21 | 15 | 60 |
| Group B | 24 | 21 | 15 | 60 |
| Total | 48 | 42 | 30 | 120 |

Each expectation is at least 5. The contributions are:

| Group | Category 1 | Category 2 | Category 3 |
| --- | --- | --- | --- |
| Group A | 0.66667 | 0.7619 | 0 |
| Group B | 0.66667 | 0.7619 | 0 |


$$\nu=(2-1)(3-1)=2.$$

$$\chi^2=2.85714,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 2.8571 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between group and response category.


**3.7-P2.**

**Hypotheses.** $H_0$: group and response category are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{60\times 75}{220}=20.4545.$$


| Group | Category 1 | Category 2 | Category 3 | Total |
| --- | --- | --- | --- | --- |
| Group A | 20.4545 | 21.2727 | 18.2727 | 60 |
| Group B | 27.2727 | 28.3636 | 24.3636 | 80 |
| Group C | 27.2727 | 28.3636 | 24.3636 | 80 |
| Total | 75 | 78 | 67 | 220 |

Each expectation is at least 5. The contributions are:

| Group | Category 1 | Category 2 | Category 3 |
| --- | --- | --- | --- |
| Group A | 0.29455 | 0.024864 | 0.16327 |
| Group B | 0.18939 | 1.5527 | 0.78155 |
| Group C | 0.81939 | 1.9117 | 0.28528 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=6.02275,\quad \nu=4,\quad \chi^2_{0.9,4}=7.779.$$
Compare 6.0227 with 7.779. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence of an association between group and response category.


**3.7-P3.**



|  | C1 | C2 | C3 | Total |
| --- | --- | --- | --- | --- |
| R1 | 8 | 6 | 10 | 24 |
| R2 | 12 | 9 | 15 | 36 |
| Total | 20 | 15 | 25 | 60 |




**3.7-P4.**

The statistic uses frequencies and depends on sample size. Equal percentages can correspond to different evidence when sample sizes differ.


**3.7-P5.**

**Hypotheses.** $H_0$: class and study-resource preference are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{70\times 47}{140}=23.5.$$


| Group | Book | Video | Website | Total |
| --- | --- | --- | --- | --- |
| Class A | 23.5 | 24 | 22.5 | 70 |
| Class B | 23.5 | 24 | 22.5 | 70 |
| Total | 47 | 48 | 45 | 140 |

Each expectation is at least 5. The contributions are:

| Group | Book | Video | Website |
| --- | --- | --- | --- |
| Class A | 1.2872 | 2.6667 | 0.27778 |
| Class B | 1.2872 | 2.6667 | 0.27778 |


$$\nu=(2-1)(3-1)=2.$$

$$\chi^2=8.46336,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 8.4634 with 5.991. Reject $H_0$ at the 5% significance level. There is sufficient evidence of an association between class and study-resource preference.

The largest contribution is at Class A, Video: $O=32, E=24$, so $O-E=8$. This is an excess relative to independence.


**3.7-P6.**

Degrees of freedom 1; compare with 3.841, reject $H_0$. No Yates correction is required.


### Lesson 3.8 answers

**3.8-S.** Final dimensions $4\times4$, so 9 degrees of freedom.


**3.8-Y1.**

**Hypotheses.** $H_0$: service type and rating are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{56\times 71}{167}=23.8084.$$


| Group | Good | Fair | Poor | Very poor | Total |
| --- | --- | --- | --- | --- | --- |
| A | 23.8084 | 23.4731 | 7.37725 | 1.34132 | 56 |
| B | 22.5329 | 22.2156 | 6.98204 | 1.26946 | 53 |
| C | 24.6587 | 24.3114 | 7.64072 | 1.38922 | 58 |
| Total | 71 | 70 | 22 | 4 | 167 |

Combine the complete columns Poor + Very poor.
The smallest original expected frequency is 1.26946. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | Good | Fair | Poor + Very poor | Total |
| --- | --- | --- | --- | --- |
| A | 26 | 22 | 8 | 56 |
| B | 20 | 25 | 8 | 53 |
| C | 25 | 23 | 10 | 58 |
| Total | 71 | 70 | 26 | 167 |

Recalculate the expected frequencies:

| Group | Good | Fair | Poor + Very poor | Total |
| --- | --- | --- | --- | --- |
| A | 23.8084 | 23.4731 | 8.71856 | 56 |
| B | 22.5329 | 22.2156 | 8.2515 | 53 |
| C | 24.6587 | 24.3114 | 9.02994 | 58 |
| Total | 71 | 70 | 26 | 167 |

Each expectation is at least 5. The contributions are:

| Group | Good | Fair | Poor + Very poor |
| --- | --- | --- | --- |
| A | 0.20174 | 0.092442 | 0.059222 |
| B | 0.28473 | 0.34899 | 0.0076654 |
| C | 0.0047244 | 0.070737 | 0.10421 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=1.17446,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 1.1745 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between service type and rating.


**3.8-Y2.**

Combine the complete columns, recompute the column totals and expected table, check every expectation, compute new contributions and use $(3-1)(3-1)=4$ degrees of freedom.


**3.8-P1.**

**Hypotheses.** $H_0$: time band and passenger response are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{60\times 56}{146}=23.0137.$$


| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Morning | 23.0137 | 20.5479 | 16.4384 | 60 |
| Afternoon | 23.0137 | 20.5479 | 16.4384 | 60 |
| Evening | 6.13699 | 5.47945 | 4.38356 | 16 |
| Night | 3.83562 | 3.42466 | 2.73973 | 10 |
| Total | 56 | 50 | 40 | 146 |

Combine the complete rows Evening + Night.
The smallest original expected frequency is 2.73973. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Morning | 26 | 20 | 14 | 60 |
| Afternoon | 19 | 22 | 19 | 60 |
| Evening + Night | 11 | 8 | 7 | 26 |
| Total | 56 | 50 | 40 | 146 |

Recalculate the expected frequencies:

| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Morning | 23.0137 | 20.5479 | 16.4384 | 60 |
| Afternoon | 23.0137 | 20.5479 | 16.4384 | 60 |
| Evening + Night | 9.9726 | 8.90411 | 7.12329 | 26 |
| Total | 56 | 50 | 40 | 146 |

Each expectation is at least 5. The contributions are:

| Group | A | B | C |
| --- | --- | --- | --- |
| Morning | 0.38751 | 0.014612 | 0.36169 |
| Afternoon | 0.70001 | 0.10261 | 0.39919 |
| Evening + Night | 0.10584 | 0.091802 | 0.0021338 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=2.1654,\quad \nu=4,\quad \chi^2_{0.9,4}=7.779.$$
Compare 2.1654 with 7.779. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence of an association between time band and passenger response.


**3.8-P2.**

**Hypotheses.** $H_0$: store and rating are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{69\times 63}{131}=33.1832.$$


| Group | Good | Neutral | Poor | Very poor | Total |
| --- | --- | --- | --- | --- | --- |
| Store A | 33.1832 | 24.7557 | 8.9542 | 2.10687 | 69 |
| Store B | 29.8168 | 22.2443 | 8.0458 | 1.89313 | 62 |
| Total | 63 | 47 | 17 | 4 | 131 |

Combine the complete columns Poor + Very poor.
The smallest original expected frequency is 1.89313. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | Good | Neutral | Poor + Very poor | Total |
| --- | --- | --- | --- | --- |
| Store A | 35 | 25 | 9 | 69 |
| Store B | 28 | 22 | 12 | 62 |
| Total | 63 | 47 | 21 | 131 |

Recalculate the expected frequencies:

| Group | Good | Neutral | Poor + Very poor | Total |
| --- | --- | --- | --- | --- |
| Store A | 33.1832 | 24.7557 | 11.0611 | 69 |
| Store B | 29.8168 | 22.2443 | 9.93893 | 62 |
| Total | 63 | 47 | 21 | 131 |

Each expectation is at least 5. The contributions are:

| Group | Good | Neutral | Poor + Very poor |
| --- | --- | --- | --- |
| Store A | 0.09947 | 0.0024104 | 0.38405 |
| Store B | 0.1107 | 0.0026825 | 0.42741 |


$$\nu=(2-1)(3-1)=2.$$

$$\chi^2=1.02672,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 1.0267 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between store and rating.


**3.8-P3.**

The usual Pearson chi-squared independence test under the required expected-count rule is not appropriate for this table; there is no valid merger with positive degrees of freedom.


**3.8-P4.**

**Hypotheses.** $H_0$: visit frequency and preference are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{60\times 65}{160}=24.375.$$


| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Often | 24.375 | 20.625 | 15 | 60 |
| Sometimes | 28.4375 | 24.0625 | 17.5 | 70 |
| Rarely | 7.3125 | 6.1875 | 4.5 | 18 |
| Never | 4.875 | 4.125 | 3 | 12 |
| Total | 65 | 55 | 40 | 160 |

Combine the complete rows Rarely + Never.
The smallest original expected frequency is 3. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Often | 25 | 20 | 15 | 60 |
| Sometimes | 28 | 25 | 17 | 70 |
| Rarely + Never | 12 | 10 | 8 | 30 |
| Total | 65 | 55 | 40 | 160 |

Recalculate the expected frequencies:

| Group | A | B | C | Total |
| --- | --- | --- | --- | --- |
| Often | 24.375 | 20.625 | 15 | 60 |
| Sometimes | 28.4375 | 24.0625 | 17.5 | 70 |
| Rarely + Never | 12.1875 | 10.3125 | 7.5 | 30 |
| Total | 65 | 55 | 40 | 160 |

Each expectation is at least 5. The contributions are:

| Group | A | B | C |
| --- | --- | --- | --- |
| Often | 0.016026 | 0.018939 | 0 |
| Sometimes | 0.0067308 | 0.036526 | 0.014286 |
| Rarely + Never | 0.0028846 | 0.0094697 | 0.033333 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=0.138195,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 0.1382 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between visit frequency and preference.


**3.8-P5.**

The grouping should be justified by the expected-count condition and subject matter, not selected to manufacture a rejection. Trying many analyses changes the intended error properties.


**3.8-P6.**

**Hypotheses.** $H_0$: age group and category are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{76\times 95}{208}=34.7115.$$


| Group | A | B | C | D | Total |
| --- | --- | --- | --- | --- | --- |
| Young | 34.7115 | 29.5962 | 10.2308 | 1.46154 | 76 |
| Middle | 34.7115 | 29.5962 | 10.2308 | 1.46154 | 76 |
| Older | 25.5769 | 21.8077 | 7.53846 | 1.07692 | 56 |
| Total | 95 | 81 | 28 | 4 | 208 |

Combine the complete columns C + D.
The smallest original expected frequency is 1.07692. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | A | B | C + D | Total |
| --- | --- | --- | --- | --- |
| Young | 38 | 27 | 11 | 76 |
| Middle | 35 | 30 | 11 | 76 |
| Older | 22 | 24 | 10 | 56 |
| Total | 95 | 81 | 32 | 208 |

Recalculate the expected frequencies:

| Group | A | B | C + D | Total |
| --- | --- | --- | --- | --- |
| Young | 34.7115 | 29.5962 | 11.6923 | 76 |
| Middle | 34.7115 | 29.5962 | 11.6923 | 76 |
| Older | 25.5769 | 21.8077 | 8.61538 | 56 |
| Total | 95 | 81 | 32 | 208 |

Each expectation is at least 5. The contributions are:

| Group | A | B | C + D |
| --- | --- | --- | --- |
| Young | 0.31154 | 0.22773 | 0.040992 |
| Middle | 0.0023972 | 0.0055106 | 0.040992 |
| Older | 0.50023 | 0.22039 | 0.22253 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=1.57231,\quad \nu=4,\quad \chi^2_{0.99,4}=13.28.$$
Compare 1.5723 with 13.28. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence of an association between age group and category.


### Lesson 3.9 answers

**3.9-S.** No. A contribution has no sign, and counts depend on row sizes. Examine signed deviations and failure proportions.


**3.9-Y1.**

$3.20m>7.815$, hence $m>2.442$; least integer 3.


**3.9-Y2.**

5.991 < 6.2 < 7.378, so the p-value lies between 0.025 and 0.05.


**3.9-P1.**

Critical values 9.236, 11.07 and 15.09 respectively. Reject at 10% and 5%; do not reject at 1%.


**3.9-P2.**

$1.84m>9.488$, so $m>5.1565$; least integer 6.


**3.9-P3.**

Both contributions are $\frac{144}{24}=6$. The first has $O-E=12$ (excess), the second $O-E=-12$ (deficit).


**3.9-P4.**

**Hypotheses.** $H_0$: operator and complaint status are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{50\times 105}{150}=35.$$


| Group | No complaint | Complaint | Total |
| --- | --- | --- | --- |
| A | 35 | 15 | 50 |
| B | 35 | 15 | 50 |
| C | 35 | 15 | 50 |
| Total | 105 | 45 | 150 |

Each expectation is at least 5. The contributions are:

| Group | No complaint | Complaint |
| --- | --- | --- |
| A | 2.3143 | 5.4 |
| B | 0.11429 | 0.26667 |
| C | 1.4 | 3.2667 |


$$\nu=(3-1)(2-1)=2.$$

$$\chi^2=12.7619,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 12.762 with 5.991. Reject $H_0$ at the 5% significance level. There is sufficient evidence of an association between operator and complaint status.

The largest contribution is at A, Complaint: $O=6, E=15$, so $O-E=-9$. This is a deficit relative to independence.


**3.9-P5.**

The test provides evidence of association, not causation. Other variables may explain the pattern; the study design would need to justify a causal claim.


**3.9-P6.**

$\chi^2=\frac9{15}+\frac9{15}=1.2$. Tripling gives 3.6. This scaling assumes the same groups and model.


### Lesson 3.10 answers

**3.10-S.** Independence test: there are two categorical variables and the question concerns association.


**3.10-Y1.**

**Hypotheses.** $H_0$: a Poisson distribution $\operatorname{Po}(1.9)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$.  Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=1.9$; the last probability is $1-P(X\leq 4)$. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 30 | 22.4353 | 2.55066 |
| 1 | 45 | 42.6271 | 0.132096 |
| 2 | 38 | 40.4957 | 0.153807 |
| 3 | 20 | 25.6473 | 1.24348 |
| 4 | 12 | 12.1825 | 0.00273268 |
| $\geq 5$ | 5 | 6.61221 | 0.393094 |

**Degrees of freedom.** $k=6$ final categories; $q=0$ fitted parameter(s). 
$$\nu=6-1-0=5.$$

$$\chi^2=4.47587,\quad \nu=5,\quad \chi^2_{0.95,5}=11.07.$$
Compare 4.4759 with 11.07. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a Poisson distribution $\operatorname{Po}(1.9)$ is not a suitable model.


**3.10-Y2.**

**Hypotheses.** $H_0$: group and selected option are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{70\times 62}{140}=31.$$


| Group | X | Y | Z | Total |
| --- | --- | --- | --- | --- |
| Group A | 31 | 26 | 13 | 70 |
| Group B | 31 | 26 | 13 | 70 |
| Total | 62 | 52 | 26 | 140 |

Each expectation is at least 5. The contributions are:

| Group | X | Y | Z |
| --- | --- | --- | --- |
| Group A | 1.1613 | 0.96154 | 0.076923 |
| Group B | 1.1613 | 0.96154 | 0.076923 |


$$\nu=(2-1)(3-1)=2.$$

$$\chi^2=4.3995,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 4.3995 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between group and selected option.


**3.10-P1.**

**Hypotheses.** $H_0$: a binomial distribution $B(5,0.4)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=140$.  Use $X\sim B(5,0.4)$ and $P(X=r)=\binom{5}{r}p^r(1-p)^{5-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 10 | 10.8864 |
| 1 | 29 | 36.288 |
| 2 | 44 | 48.384 |
| 3 | 37 | 32.256 |
| 4 | 16 | 10.752 |
| 5 | 4 | 1.4336 |

At least one original expected frequency is below 5. Combine 4 + 5. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 10 | 10.8864 | 0.0721731 |
| 1 | 29 | 36.288 | 1.46371 |
| 2 | 44 | 48.384 | 0.397228 |
| 3 | 37 | 32.256 | 0.697716 |
| 4 to 5 | 20 | 12.1856 | 5.01123 |

**Degrees of freedom.** $k=5$ final categories; $q=0$ fitted parameter(s). 
$$\nu=5-1-0=4.$$

$$\chi^2=7.64205,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 7.6421 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a binomial distribution $B(5,0.4)$ is not a suitable model.


**3.10-P2.**

**Hypotheses.** $H_0$: a geometric distribution $\operatorname{Geo}(0.5)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=180$.  Use $P(X=r)=p(1-p)^{r-1}$ with $p=0.5$ and $P(X\geq 7)=(1-p)^{6}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 1 | 83 | 90 |
| 2 | 48 | 45 |
| 3 | 22 | 22.5 |
| 4 | 13 | 11.25 |
| 5 | 9 | 5.625 |
| 6 | 4 | 2.8125 |
| $\geq 7$ | 1 | 2.8125 |

At least one original expected frequency is below 5. Combine 6 + $\geq 7$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 1 | 83 | 90 | 0.544444 |
| 2 | 48 | 45 | 0.2 |
| 3 | 22 | 22.5 | 0.0111111 |
| 4 | 13 | 11.25 | 0.272222 |
| 5 | 9 | 5.625 | 2.025 |
| 6 to $\geq 7$ | 5 | 5.625 | 0.0694444 |

**Degrees of freedom.** $k=6$ final categories; $q=0$ fitted parameter(s). 
$$\nu=6-1-0=5.$$

$$\chi^2=3.12222,\quad \nu=5,\quad \chi^2_{0.95,5}=11.07.$$
Compare 3.1222 with 11.07. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a geometric distribution $\operatorname{Geo}(0.5)$ is not a suitable model.


**3.10-P3.**

**Hypotheses.** $H_0$: a Poisson distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$. From the unpooled observations, $\sum x=333$ and $\hat\lambda=\bar x=\frac{333}{160}=2.08125$. Use $P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!}$ with $\lambda=2.08125$; the last probability is $1-P(X\leq 5)$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 24 | 19.9639 |
| 1 | 38 | 41.5498 |
| 2 | 43 | 43.2378 |
| 3 | 27 | 29.9962 |
| 4 | 16 | 15.6074 |
| 5 | 8 | 6.49658 |
| $\geq 6$ | 4 | 3.14843 |

At least one original expected frequency is below 5. Combine 5 + $\geq 6$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 | 24 | 19.9639 | 0.815994 |
| 1 | 38 | 41.5498 | 0.303275 |
| 2 | 43 | 43.2378 | 0.00130732 |
| 3 | 27 | 29.9962 | 0.299276 |
| 4 | 16 | 15.6074 | 0.00987613 |
| 5 to $\geq 6$ | 12 | 9.64501 | 0.575009 |

**Degrees of freedom.** $k=6$ final categories; $q=1$ fitted parameter(s). 
$$\nu=6-1-1=4.$$

$$\chi^2=2.00474,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 2.0047 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a Poisson distribution is not a suitable model.


**3.10-P4.**

**Hypotheses.** $H_0$: a binomial distribution is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=150$. $\bar x=\frac{372}{150}=2.48$, so $\hat p=\frac{\bar x}{5}=0.496$. Use $X\sim B(5,0.496)$ and $P(X=r)=\binom{5}{r}p^r(1-p)^{5-r}$. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| 0 | 8 | 4.87802 |
| 1 | 23 | 24.003 |
| 2 | 45 | 47.244 |
| 3 | 42 | 46.494 |
| 4 | 27 | 22.878 |
| 5 | 5 | 4.50298 |

At least one original expected frequency is below 5. Combine 0 + 1; 4 + 5. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| 0 to 1 | 31 | 28.881 | 0.155471 |
| 2 | 45 | 47.244 | 0.106581 |
| 3 | 42 | 46.494 | 0.434388 |
| 4 to 5 | 32 | 27.381 | 0.779196 |

**Degrees of freedom.** $k=4$ final categories; $q=1$ fitted parameter(s). 
$$\nu=4-1-1=2.$$

$$\chi^2=1.47564,\quad \nu=2,\quad \chi^2_{0.99,2}=9.21.$$
Compare 1.4756 with 9.21. Do not reject $H_0$ at the 1% significance level. There is insufficient evidence that a binomial distribution is not a suitable model.


**3.10-P5.**

**Hypotheses.** $H_0$: the proposed density is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=144$.  $F(x)=\frac{x^2}{36}$ within the support. Multiply each probability by $N$.


| Class | O | E (before pooling) |
| --- | --- | --- |
| $[0,1)$ | 4 | 4 |
| $[1,2)$ | 14 | 12 |
| $[2,4)$ | 50 | 48 |
| $[4,6]$ | 76 | 80 |

At least one original expected frequency is below 5. Combine $[0,1)$ + $[1,2)$. Add the observed counts and expected counts separately. All resulting expectations are at least 5.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,1)$ to $[1,2)$ | 18 | 16 | 0.25 |
| $[2,4)$ | 50 | 48 | 0.0833333 |
| $[4,6]$ | 76 | 80 | 0.2 |

**Degrees of freedom.** $k=3$ final categories; $q=0$ fitted parameter(s). 
$$\nu=3-1-0=2.$$

$$\chi^2=0.533333,\quad \nu=2,\quad \chi^2_{0.95,2}=5.991.$$
Compare 0.53333 with 5.991. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that the proposed density is not a suitable model.


**3.10-P6.**

**Hypotheses.** $H_0$: the uniform model is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=100$.  Divide interval widths by 20. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $[0,2)$ | 8 | 10 | 0.4 |
| $[2,5)$ | 16 | 15 | 0.0666667 |
| $[5,10)$ | 25 | 25 | 0 |
| $[10,20]$ | 51 | 50 | 0.02 |

**Degrees of freedom.** $k=4$ final categories; $q=0$ fitted parameter(s). 
$$\nu=4-1-0=3.$$

$$\chi^2=0.486667,\quad \nu=3,\quad \chi^2_{0.9,3}=6.251.$$
Compare 0.48667 with 6.251. Do not reject $H_0$ at the 10% significance level. There is insufficient evidence that the uniform model is not a suitable model.


**3.10-P7.**

**Hypotheses.** $H_0$: a normal distribution $N(50,9)$ is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=160$.  Use the fitted/stated $N(50,9)$. Standardise each boundary using $z=\frac{x-50}{3}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<45$ | 4 | 7.64646 | 1.73893 |
| $45\leq x<47$ | 17 | 17.7384 | 0.0307362 |
| $47\leq x<49$ | 35 | 33.7258 | 0.0481428 |
| $49\leq x<51$ | 48 | 41.7788 | 0.926396 |
| $51\leq x<53$ | 35 | 33.7258 | 0.0481428 |
| $53\leq x<55$ | 17 | 17.7384 | 0.0307362 |
| $x\geq 55$ | 4 | 7.64646 | 1.73893 |

**Degrees of freedom.** $k=7$ final categories; $q=0$ fitted parameter(s). 
$$\nu=7-1-0=6.$$

$$\chi^2=4.56201,\quad \nu=6,\quad \chi^2_{0.95,6}=12.59.$$
Compare 4.562 with 12.59. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution $N(50,9)$ is not a suitable model.


**3.10-P8.**

**Hypotheses.** $H_0$: a normal distribution with the specified population variance is a suitable model for the data. $H_1$: it is not a suitable model.

**Expected frequencies.** The total is $N=120$. $\hat\mu=\frac{1378}{120}=11.48333$. Use $\sigma^2=6.25$. One parameter is estimated from this sample. Use the fitted/stated $N(11.48333,6.25)$. Standardise each boundary using $z=\frac{x-11.48333}{2.5}$, subtract successive cumulative probabilities, and retain both exterior tails. Multiply each probability by $N$.


Every expected frequency is at least 5, so no pooling is needed. The following table shows the expected frequencies and their contributions.


| Final class | O | E | Contribution |
| --- | --- | --- | --- |
| $x<8$ | 6 | 9.81114 | 1.48044 |
| $8\leq x<10$ | 24 | 23.3663 | 0.0171836 |
| $10\leq x<12$ | 40 | 36.6463 | 0.306915 |
| $12\leq x<14$ | 35 | 31.3305 | 0.429777 |
| $x\geq 14$ | 15 | 18.8457 | 0.784763 |

**Degrees of freedom.** $k=5$ final categories; $q=1$ fitted parameter(s). 
$$\nu=5-1-1=3.$$

$$\chi^2=3.01908,\quad \nu=3,\quad \chi^2_{0.95,3}=7.815.$$
Compare 3.0191 with 7.815. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence that a normal distribution with the specified population variance is not a suitable model.


**3.10-P9.**

**Hypotheses.** $H_0$: depot and delivery outcome are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{70\times 95}{210}=31.6667.$$


| Group | Early | On time | Late | Total |
| --- | --- | --- | --- | --- |
| A | 31.6667 | 24.6667 | 13.6667 | 70 |
| B | 31.6667 | 24.6667 | 13.6667 | 70 |
| C | 31.6667 | 24.6667 | 13.6667 | 70 |
| Total | 95 | 74 | 41 | 210 |

Each expectation is at least 5. The contributions are:

| Group | Early | On time | Late |
| --- | --- | --- | --- |
| A | 3.3719 | 1.8018 | 0.98374 |
| B | 0.014035 | 0.0045045 | 0.0081301 |
| C | 2.9509 | 1.6261 | 0.81301 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=11.5742,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 11.574 with 9.488. Reject $H_0$ at the 5% significance level. There is sufficient evidence of an association between depot and delivery outcome.

The largest contribution is at A, Early: $O=42, E=31.667$, so $O-E=10.333$. This is an excess relative to independence.


**3.10-P10.**

**Hypotheses.** $H_0$: region and satisfaction are independent. $H_1$: they are associated (not independent). Assume independent observations.

Under independence $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, 
$$E_{11}=\frac{64\times 85}{191}=28.4817.$$


| Group | Good | Fair | Poor | Very poor | Total |
| --- | --- | --- | --- | --- | --- |
| North | 28.4817 | 25.801 | 8.37696 | 1.34031 | 64 |
| South | 28.0366 | 25.3979 | 8.24607 | 1.31937 | 63 |
| East | 28.4817 | 25.801 | 8.37696 | 1.34031 | 64 |
| Total | 85 | 77 | 25 | 4 | 191 |

Combine the complete columns Poor + Very poor.
The smallest original expected frequency is 1.31937. At least one cell is below 5; the regrouping must be checked using the new table.

After regrouping, the observed table is:

| Group | Good | Fair | Poor + Very poor | Total |
| --- | --- | --- | --- | --- |
| North | 33 | 22 | 9 | 64 |
| South | 27 | 26 | 10 | 63 |
| East | 25 | 29 | 10 | 64 |
| Total | 85 | 77 | 29 | 191 |

Recalculate the expected frequencies:

| Group | Good | Fair | Poor + Very poor | Total |
| --- | --- | --- | --- | --- |
| North | 28.4817 | 25.801 | 9.71728 | 64 |
| South | 28.0366 | 25.3979 | 9.56545 | 63 |
| East | 28.4817 | 25.801 | 9.71728 | 64 |
| Total | 85 | 77 | 29 | 191 |

Each expectation is at least 5. The contributions are:

| Group | Good | Fair | Poor + Very poor |
| --- | --- | --- | --- |
| North | 0.71679 | 0.55998 | 0.052946 |
| South | 0.03833 | 0.014274 | 0.019742 |
| East | 0.42561 | 0.39662 | 0.0082258 |


$$\nu=(3-1)(3-1)=4.$$

$$\chi^2=2.23251,\quad \nu=4,\quad \chi^2_{0.95,4}=9.488.$$
Compare 2.2325 with 9.488. Do not reject $H_0$ at the 5% significance level. There is insufficient evidence of an association between region and satisfaction.


**3.10-P11.**

(a) $\nu=2$; $3.15<5.991$, so do not reject the hypothesis of independence. There is insufficient evidence of association. (b) With unchanged grouping, $\chi^2_{new}=3.15m$. Require $3.15m>9.210$, i.e. $m>2.9238$. Least integer $m=3$.


**3.10-P12.**

(a) $\nu=7-1-2=4$. (b) $9.488<11.0<11.14$, hence $0.025<p\text{-value}<0.05$. (c) Reject at 5% (evidence against a normal model); do not reject at 2.5%. The 2.5% test has a more demanding rejection threshold.


## Teacher and implementation notes

The online learning path should make complete test write-ups, interpretation, and unequal-width class examples required content. For Your Turn, assess the method as well as the final statistic: expected frequencies, grouping choice, degrees of freedom, critical value, decision, and conclusion. Numeric inputs should allow reasonable rounding tolerance; group selection should be validated by checking every final expected count and the coherent grouping, not by assuming exactly one possible answer. For independent written exam practice, use the teacher solutions after students attempt the question. Do not remove the existing Arena exam bank until its items have been separately reviewed.

**Source basis:** Cambridge International AS & A Level Further Mathematics 9231 syllabus 2026–2027, §4.3, and MF19; supplied Cambridge Further Probability & Statistics Coursebook, Chapter 10. This document uses original problems, independently generated expected frequencies and newly drawn SVG diagrams. No official past-paper wording has been reproduced.
