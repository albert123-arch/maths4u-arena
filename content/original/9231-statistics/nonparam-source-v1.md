# Non-parametric tests

**Arena Maths4U · Cambridge International AS & A Level Further Mathematics (9231)**

Further Probability & Statistics / Chapter 04 / Review edition

This chapter develops five examination methods from the ideas of signs, ranks and independent or matched samples. The focus is selecting a valid method, carrying it out accurately and explaining the resulting statistical evidence.

### Scope and notation

Aligned with [Cambridge 9231 syllabus 2026–2027, Version 5](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf), §4.4 (p. 28), the supplied Further Probability & Statistics Coursebook Chapter 11 (pp. 250–278), and MF19 (Wilcoxon tables, pp. 43–44 of the syllabus). All examples and questions are newly authored. Normal approximations are core material; tied ranks, zero-difference pairs and observations equal to the tested median are not examined in this section. Mann–Whitney U and Kruskal–Wallis procedures are not needed. Suggested marks are not official Cambridge mark allocations.

Use $S$ for the number of positive signs, $P$ and $Q$ for the positive and negative rank sums, $T$ for their minimum, and $R_m$ and $W$ for the rank-sum test. Use $m_0$ for a hypothesised median and $m_D$ for the population median difference. Retain unrounded probabilities until the final decision; give numerical answers to 3 significant figures unless otherwise stated. The critical-value extracts are for practice; the full MF19 is the examination reference.



| Lesson | Topic |
| --- | --- |
| 4.1 | Understanding non-parametric tests |
| 4.2 | Single-sample sign tests |
| 4.3 | Paired sign tests and normal approximations |
| 4.4 | Single-sample Wilcoxon signed-rank tests |
| 4.5 | Wilcoxon matched-pairs signed-rank tests |
| 4.6 | Normal approximations for signed-rank tests |
| 4.7 | Wilcoxon rank-sum tests |
| 4.8 | Normal approximations for rank-sum tests |
| 4.9 | Comparing and evaluating statistical tests |
| 4.10 | Mixed examination problems |



## Lesson 4.1: Understanding non-parametric tests

**Learning objectives.** Distinguish parametric and non-parametric methods; choose a method using sample design, population shape and target.

### Why test a median?
A hypothesis test compares a statistic calculated from a random sample with its behaviour under a null hypothesis. A parametric test uses a specified distributional model (or a justified approximation). For small samples from a population whose shape is not known, the normal-population assumption for a t-test may be unreasonable. Non-parametric tests in this chapter use signs or ranks rather than the original numerical magnitudes. They still have assumptions.


![A normal population supports a t-test when the other assumptions hold.](diagrams/normal_shape.svg){width=78%}



![Skewed data: the median is a useful measure of centre; symmetry cannot be assumed.](diagrams/skew_shape.svg){width=78%}



![Symmetry does not imply normality.](diagrams/symmetric_shape.svg){width=78%}


### A method-selection map
The design matters as much as the shape. Matched observations are linked; independent samples are not. For paired methods the variable tested is the difference $D=Y-X$; the population median of differences need not equal the difference of the two population medians.


![Matched pairs (linked measurements) and independent groups.](diagrams/sampling_designs.svg){width=78%}



| Design | Assumptions in this chapter | Suitable test |
| --- | --- | --- |
| One sample, median | Independent continuous observations | Sign test |
| One sample, median | Also symmetric population | Wilcoxon signed-rank |
| Paired samples | Independent pairs, continuous differences | Paired sign test |
| Paired samples | Also symmetric differences | Matched-pairs signed-rank |
| Independent samples | Continuous symmetric populations; comparable shape for a location comparison | Wilcoxon rank-sum |



![Signs, signed ranks and pooled ranks use different information.](diagrams/information_retained.svg){width=78%}



::: {.keybox title="Key idea"}
For the rank-sum test, the null model is identity of population distributions. A difference in location/median can be interpreted under a comparable-shape location model. Cambridge requires symmetry for Wilcoxon methods. A sign test does not require symmetry. No ties or zero differences occur in the examination questions in this section.
:::


### Worked Example 4.1.1 — Choose using shape and target

A random sample of 11 delivery times is strongly right-skewed. A manager wishes to test whether the population median exceeds 20 minutes. State a suitable method and two assumptions.

**Solution.**

Use the single-sample sign test. Assume the observations are independent and from a continuous population. A t-test targets the mean and the small sample does not justify normality. Wilcoxon signed-rank would need symmetry.


### Worked Example 4.1.2 — Recognise matched data

A company measures the vibration of the same 12 machines before and after a repair. The differences are symmetric but not normal. Which non-parametric method is preferable to a sign test?

**Solution.**

Wilcoxon matched-pairs signed-rank, assuming independent machine pairs and continuous symmetric differences. The signed-rank test uses relative magnitudes as well as signs, unlike the sign test.


### Worked Example 4.1.3 — Choose for independent samples

Two randomly selected groups of 8 and 9 runners use different training plans. Their improvement measurements are continuous and both population distributions can be assumed symmetric with the same shape. Which non-parametric test is suitable? Explain why the paired test is not suitable.

**Solution.**

Wilcoxon rank-sum. These are independent groups, not matched pairs. Rank the combined observations. With comparable shapes, a location difference may be interpreted as a median difference.


### Worked Example 4.1.4 — Critique assumptions

A pilot study collects paired differences: -3, -2, -1, 1, 2, 4, 18. A student says the paired t-test must be valid because there are seven pairs. Evaluate the claim and suggest a non-parametric alternative.

**Solution.**

Seven pairs are not a large sample. The long positive tail makes normality and symmetry questionable. A paired sign test is appropriate if pairs are independent and the difference distribution is continuous; it does not need symmetry.


### Stop and Think 4.1

Which test uses absolute deviations and their signs?

| Option | Answer |
| --- | --- |
| A | Sign test |
| B | Wilcoxon signed-rank |
| C | Wilcoxon rank-sum |
| D | Chi-squared independence test |




### Your Turn 4.1


**4.1-Y1.** Ten independent measurements of waiting time are not plausibly normal and are skewed. Which test can assess a median of 5 minutes?


**4.1-Y2.** Two groups are originally described as independent, but the observations are later found to be matched person by person. Which rank-based method replaces rank-sum if the differences are symmetric?


### Practice 4.1


**4.1-P1.** A researcher tests the median of a small symmetric continuous population. Give two non-parametric tests and explain which uses more information.


**4.1-P2.** For an independent two-sample experiment, an analyst subtracts the first row from the second row despite no matching. Explain the error.


**4.1-P3.** A matched-pairs test compares a new and old production process. State precisely which population must be symmetric for a signed-rank test.


**4.1-P4.** A student states that non-parametric means that the observations need not be independent. Correct the statement.


**4.1-P5.** Times of 9 independent jobs are 1.2, 1.5, 1.7, 2.1, 2.3, 2.6, 3.1, 4.8, 14.6. Explain which median test is most defensible.


**4.1-P6.** Why is failure to reject the null hypothesis not proof of equality of population medians?


## Lesson 4.2: Single-sample sign tests

**Learning objectives.** Form hypotheses, count signs, compute inclusive binomial tails and obtain exact decisions.

### Convert each observation to a sign
Let $m_0$ be the median in the null hypothesis. The observation $x_i$ is assigned a positive sign if $x_i>m_0$ and a negative sign if $x_i<m_0$. Cambridge excludes observations equal to the tested median. For independent observations from a continuous population with median $m_0$, the positive sign has probability $0.5$.


![The dashed threshold separates negative (violet) and positive (teal) signs.](diagrams/sign_threshold.svg){width=78%}



::: {.keybox title="Null model"}
Let $S$ count positive signs. Under $H_0$, $S\sim B(n,0.5)$. A large $S$ supports $m>m_0$; a small $S$ supports $m<m_0$.
:::



| Alternative | Exact p-value |
| --- | --- |
| $m>m_0$ | $P(S\geq s)$ |
| $m<m_0$ | $P(S\leq s)$ |
| $m\ne m_0$ | $\min\{1,2P(S\leq\min(s,n-s))\}$ |



![Upper tail: include the observed count and every more extreme count in the direction of the alternative.](diagrams/sign_upper_12.svg){width=78%}



![Two-tailed test: equally extreme counts in both tails.](diagrams/sign_two_15.svg){width=78%}



![A count of 2 cannot support an increase: the upper-tail probability includes most of the distribution.](diagrams/sign_wrong_direction.svg){width=78%}


Reject $H_0$ if the p-value is at most the significance level $\alpha$. Alternatively compare the observed tail probability to $\alpha/2$ for a two-tailed test. Use inclusive inequalities: the probability of exactly the observed count is only one term. The direction is fixed by the claim before examining the data.


### Worked Example 4.2.1 — An exact upper-tail test

A workshop records the time taken to assemble 12 components (minutes). The target median is 50. The observations are 42, 51, 53, 56, 48, 55, 57, 59, 61, 63, 65, 54.  Carry out a sign test at the 5% significance level to investigate whether the population median assembly time exceeds 50 minutes. Assume independent observations from a continuous population.

**Solution.**

Let $m$ denote the population median of the measured variable.

$$H_0:m=50,\qquad H_1:m>50.$$

Compare each value with 50. There are 10 positive and 2 negative signs.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=10.$$



$$P(S\geq 10)=\sum_{j=10}^{12}\binom{12}j(0.5)^{12}=0.0192871.$$

 Compare $p=0.0192871$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median assembly time exceeds 50 minutes.


### Worked Example 4.2.2 — A two-tailed test

A bakery weighs 15 randomly selected loaves in grams. The stated median is 400. The observations are 384, 386, 388, 390, 392, 393, 394, 396, 398, 399, 395, 391, 403, 405, 408.  Carry out a sign test at the 5% significance level to investigate whether the population median loaf weight differs from 400 g. Assume independent observations from a continuous population.

**Solution.**

Let $m$ denote the population median of the measured variable.

$$H_0:m=400,\qquad H_1:m\ne 400.$$

Compare each value with 400. There are 3 positive and 12 negative signs.

$$S\sim B(15,0.5)\quad\text{under }H_0,\qquad s=3.$$



$$p=\min\left(1,2P(S\leq 3)\right)=0.0351562.$$

 Compare $p=0.0351562$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median loaf weight differs from 400 g.


### Worked Example 4.2.3 — The observed direction opposes the claim

A factory claims that the median drying time has increased from 30 seconds. A random sample gives the following deviations. The observations are 18, 21, 22, 23, 24, 26, 27, 28, 29, 25, 31, 33.  Carry out a sign test at the 5% significance level to investigate whether the population median drying time exceeds 30 seconds. Assume independent observations from a continuous population.

**Solution.**

Let $m$ denote the population median of the measured variable.

$$H_0:m=30,\qquad H_1:m>30.$$

Compare each value with 30. There are 2 positive and 10 negative signs.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=2.$$



$$P(S\geq 2)=\sum_{j=2}^{12}\binom{12}j(0.5)^{12}=0.996826.$$

 Compare $p=0.996826$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median drying time exceeds 30 seconds.


### Worked Example 4.2.4 — Find a critical region

For $S\sim B(12,0.5)$ find the least number of positive signs that permits rejection in a 5% upper-tail sign test.

**Solution.**

$P(S\geq9)=0.072998$, while $P(S\geq10)=0.0192871$. The upper-tail probabilities decrease as the count increases. The least count is **10**. The actual size of the test is 0.0192871.


### Stop and Think 4.2

For a claim that the median is below $m_0$, what is the p-value when the positive count is 3?

| Option | Answer |
| --- | --- |
| A | $P(S=3)$ |
| B | $P(S\geq3)$ |
| C | $P(S\leq3)$ |
| D | $2P(S\leq3)$ |




### Your Turn 4.2


**4.2-Y1.** A sample of 10 queue times is compared with the median of 20 minutes. The observations are 13, 14, 15, 16, 17, 18, 19, 12, 22, 23.  Carry out a sign test at the 5% significance level to investigate whether the population median queue time is less than 20 minutes. Assume independent observations from a continuous population.


**4.2-Y2.** A test is based on 14 independent measurements. Of 14 independent observations, 11 exceed 60 and the remainder are below it.  Carry out a sign test at the 10% significance level to investigate whether the population median differs from 60. Assume independent observations from a continuous population.


### Practice 4.2


**4.2-P1.** The median service time is claimed to be 25 minutes. The observations are 21, 22, 24, 26, 27, 28, 29, 30, 31, 32, 33.  Carry out a sign test at the 5% significance level to investigate whether the population median exceeds 25 minutes. Assume independent observations from a continuous population.


**4.2-P2.** A sample of 13 lengths is compared with 80 mm. The observations are 73, 74, 75, 76, 77, 78, 79, 72, 71, 70, 81, 82, 83.  Carry out a sign test at the 10% significance level to investigate whether the population median length is below 80 mm. Assume independent observations from a continuous population.


**4.2-P3.** A sample of 16 independent measurements is compared with 12. Of 16 independent observations, 13 exceed 12 and the remainder are below it.  Carry out a sign test at the 5% significance level to investigate whether the population median differs from 12. Assume independent observations from a continuous population.


**4.2-P4.** A one-tailed sign test uses $n=9$. Find the rejection region for an increase in the median at the 5% level.


**4.2-P5.** A researcher expects a reduction in typical travel time. Of 12 independent observations, 10 exceed 40 and the remainder are below it.  Carry out a sign test at the 5% significance level to investigate whether the population median travel time is below 40 minutes. Assume independent observations from a continuous population.


**4.2-P6.** A student finds $P(S=11)=0.0222168$ with $S\sim B(14,0.5)$ and rejects a two-sided test. Identify the error and make the correct decision at 5%.


## Lesson 4.3: Paired sign tests and normal approximations

**Learning objectives.** Use matched differences and apply exact or normal-approximation sign tests with the appropriate correction.

### Reduce the pairs to one sample of differences
Choose and state the direction, for example second minus first. Under the null hypothesis of median difference zero, the number of positive differences follows $B(n,0.5)$ where $n$ is the number of pairs. The pairs must be independent and their differences continuous. Symmetry is not required.


![Illustrative paired measurements: teal lines increase; violet lines decrease. The sign test counts directions rather than slopes.](diagrams/paired_changes.svg){width=78%}


### Large-sample sign test
If the sample is sufficiently large, use $S\approx N(n/2,n/4)$ under $H_0$. Cambridge may ask for a suitable approximation. For a small sample use exact binomial probabilities; for larger $n$ use the approximation when requested or justified. The usual checks for the binomial approximation are that $np$ and $n(1-p)$ are sufficiently large.


::: {.keybox title="Continuity correction"}
$P(S\leq s)\approx P(Y<s+0.5)$ and $P(S\geq s)\approx P(Y>s-0.5)$. Standardise the corrected boundary, not the integer count.
:::



![Example upper-tail boundary: 27 positive signs is represented by 26.5 and above.](diagrams/sign_cc_upper.svg){width=78%}



![Example lower-tail boundary: 17 positive signs includes the interval up to 17.5.](diagrams/sign_cc_lower.svg){width=78%}


For a two-tailed test find the smaller corrected tail and double it (at most 1). Keep full precision until the final decision. The sign count $S$, not the minimum of the positive and negative counts, has the stated binomial mean and variance.


### Worked Example 4.3.1 — Paired exact test

Ten workers complete the same type of task on two days. Measurements are in seconds; the second day uses a new process.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 102 |
| 2 | 107 | 110 |
| 3 | 114 | 110 |
| 4 | 121 | 126 |
| 5 | 105 | 111 |
| 6 | 112 | 119 |
| 7 | 119 | 127 |
| 8 | 103 | 102 |
| 9 | 110 | 119 |
| 10 | 117 | 127 |

 Carry out a sign test at the 5% significance level to investigate whether the population median second-minus-first completion time is positive. Assume independent pairs and continuous differences.

**Solution.**

Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. The differences are 2, 3, -4, 5, 6, 7, 8, -1, 9, 10. There are 8 positive and 2 negative signs.

$$S\sim B(10,0.5)\quad\text{under }H_0,\qquad s=8.$$



$$P(S\geq 8)=\sum_{j=8}^{10}\binom{10}j(0.5)^{10}=0.0546875.$$

 Compare $p=0.0546875$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median second-minus-first completion time is positive.


### Worked Example 4.3.2 — Lower tail with paired observations

A training programme is assessed using 12 matched pairs of measured times.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 92 |
| 2 | 107 | 100 |
| 3 | 114 | 108 |
| 4 | 121 | 116 |
| 5 | 105 | 101 |
| 6 | 112 | 109 |
| 7 | 119 | 117 |
| 8 | 103 | 102 |
| 9 | 110 | 111 |
| 10 | 117 | 119 |
| 11 | 101 | 104 |
| 12 | 108 | 112 |

 Carry out a sign test at the 10% significance level to investigate whether the population median change in time is negative. Assume independent pairs and continuous differences.

**Solution.**

Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. The differences are -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4. There are 4 positive and 8 negative signs.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=4.$$



$$P(S\leq 4)=\sum_{j=0}^{4}\binom{12}j(0.5)^{12}=0.193848.$$

 Compare $p=0.193848$ with $\alpha=0.1$. Do not reject $H_0$. There is insufficient evidence that the population median change in time is negative.


### Worked Example 4.3.3 — Normal approximation, upper tail

A factory compares a new measurement procedure with its old procedure. Of 40 independent pairs, 27 have positive second-minus-first differences and the remainder have negative differences.  Carry out a normal-approximation sign test at the 5% significance level to investigate whether the population median change is positive. Assume independent pairs and continuous differences.

**Solution.**

Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Observed $s=27$, $n=40$.

$$S\sim B(40,0.5)\quad\text{under }H_0,\qquad s=27.$$

Under $H_0$, approximate $S$ by $Y\sim N(20,10)$ (variance, not standard deviation).

$$P(S\geq27)\approx P(Y>26.5),\qquad z=\frac{27-0.5-20}{\sqrt{10}}=2.0555.$$

The upper-tail probability is 0.0199163. Thus approximate $p=0.0199163$. Compare $p=0.0199163$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median change is positive.


### Worked Example 4.3.4 — Normal approximation, lower tail

A sample of 50 measurements is taken to test the stated median 100. Of 50 independent observations, 17 exceed 100 and the remainder are below it.  Carry out a normal-approximation sign test at the 5% significance level to investigate whether the population median is below 100. Assume independent observations from a continuous population.

**Solution.**

Let $m$ denote the population median of the measured variable.

$$H_0:m=100,\qquad H_1:m<100.$$

Observed $s=17$, $n=50$.

$$S\sim B(50,0.5)\quad\text{under }H_0,\qquad s=17.$$

Under $H_0$, approximate $S$ by $Y\sim N(25,12.5)$ (variance, not standard deviation).

$$P(S\leq17)\approx P(Y<17.5),\qquad z=\frac{17+0.5-25}{\sqrt{12.5}}=-2.1213.$$

The lower-tail probability is 0.0169474. Thus approximate $p=0.0169474$. Compare $p=0.0169474$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median is below 100.


### Stop and Think 4.3

Which corrected boundary estimates $P(S\geq 24)$?

| Option | Answer |
| --- | --- |
| A | 23.5 |
| B | 24 |
| C | 24.5 |
| D | 25 |




### Your Turn 4.3


**4.3-Y1.** A quality-control trial measures paired differences. Of 15 independent pairs, 12 have positive second-minus-first differences and the remainder have negative differences.  Carry out a sign test at the 5% significance level to investigate whether the population median difference is nonzero. Assume independent pairs and continuous differences.


**4.3-Y2.** A large independent sample is compared with a target median of 80. Of 60 independent observations, 39 exceed 80 and the remainder are below it.  Carry out a normal-approximation sign test at the 5% significance level to investigate whether the population median differs from 80. Assume independent observations from a continuous population.


### Practice 4.3


**4.3-P1.** A technician compares two instruments using matched measurements.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 91 |
| 2 | 107 | 99 |
| 3 | 114 | 107 |
| 4 | 121 | 115 |
| 5 | 105 | 100 |
| 6 | 112 | 108 |
| 7 | 119 | 116 |
| 8 | 103 | 101 |
| 9 | 110 | 109 |
| 10 | 117 | 119 |
| 11 | 101 | 104 |
| 12 | 108 | 112 |

 Carry out a sign test at the 5% significance level to investigate whether the population median second-minus-first reading is negative. Assume independent pairs and continuous differences.


**4.3-P2.** A sample of pairs is used to assess a proposed improvement. Of 18 independent pairs, 15 have positive second-minus-first differences and the remainder have negative differences.  Carry out a sign test at the 1% significance level to investigate whether the population median change is positive. Assume independent pairs and continuous differences.


**4.3-P3.** A study of 80 matched observations records the signs of the changes. Of 80 independent pairs, 49 have positive second-minus-first differences and the remainder have negative differences.  Carry out a normal-approximation sign test at the 5% significance level to investigate whether the population median change is positive. Assume independent pairs and continuous differences.


**4.3-P4.** A random sample of 100 measurements is compared with 30. Of 100 independent observations, 63 exceed 30 and the remainder are below it.  Carry out a normal-approximation sign test at the 2% significance level to investigate whether the population median differs from 30. Assume independent observations from a continuous population.


**4.3-P5.** For an upper-tail normal-approximation sign test with $n=64$ at 5%, find the least number of positive signs required.


**4.3-P6.** A student approximates $P(S\leq15)$ for $S\sim B(40,0.5)$ by $P(Y<14.5)$. Correct the boundary and state the approximate probability.


## Lesson 4.4: Single-sample Wilcoxon signed-rank tests

**Learning objectives.** Rank absolute deviations, retain their signs and interpret the MF19 critical values.

### Add information to a sign test
For an independent sample from a continuous symmetric population, form $d_i=x_i-m_0$. Rank $|d_i|$ from smallest to largest, then attach the original signs. Cambridge questions do not include zero deviations or tied ranks.


![Rank by absolute magnitude, not the signed numerical order. Teal = positive; violet = negative.](diagrams/signed_ranks.svg){width=78%}



::: {.keybox title="Rank sums"}
$P$ is the sum of ranks corresponding to positive differences; $Q$ is the sum of ranks corresponding to negative differences. $P+Q=n(n+1)/2$, and $T=\min(P,Q)$.
:::


For a two-sided test use $T$ and the two-tailed MF19 column. For a one-sided test first decide which direction supports the alternative. An increase corresponds to small $Q$, a decrease to small $P$. Use the one-tailed table and reject if the relevant small sum is at most its critical value. If using $T$, verify that the observed direction agrees with $H_1$.


![For n = 10 the one-tailed 5% rejection region for the relevant sum is at or below 10.](diagrams/signed_exact_tail.svg){width=78%}



![A rank total of 55 is split into positive and negative sums.](diagrams/boundary_rank_sums.svg){width=78%}



![For six distinct ranks, the reference distribution of a single rank sum is symmetric about 10.5.](diagrams/signed_rank_n6.svg){width=78%}



| $n$ | 5% one-tailed | 5% two-tailed | 1% one-tailed |
| --- | --- | --- | --- |
| 7 | 3 | 2 | 0 |
| 8 | 5 | 3 | 1 |
| 10 | 10 | 8 | 5 |
| 12 | 17 | 13 | 9 |
| 15 | 30 | 25 | 19 |
| 20 | 60 | 52 | 43 |


Read the exact critical values from MF19. The table above is a small practice extract; dashes mean no rejection value is available. The critical value is the largest value leading to rejection, so equality is included. The rank total check is a useful arithmetic diagnostic, not a test of statistical assumptions.


### Worked Example 4.4.1 — Ranking deviations correctly

A sample of 8 calibration readings is compared with the target median 100. Measurements: 97, 108, 101, 96, 107, 102, 106, 105.  Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median reading exceeds 100. Assume independent observations from a continuous, symmetric population.

**Solution.**

Let $m$ be the population median of the measured variable.

$$H_0:m=100,\qquad H_1:m>100.$$

Subtract 100 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -3 | 3 | 3 | -3 |
| 8 | 8 | 8 | +8 |
| 1 | 1 | 1 | +1 |
| -4 | 4 | 4 | -4 |
| 7 | 7 | 7 | +7 |
| 2 | 2 | 2 | +2 |
| 6 | 6 | 6 | +6 |
| 5 | 5 | 5 | +5 |



$$P=29,\quad Q=7,\quad P+Q=36=\frac{8(8+1)}2,\quad T=7.$$

Read the 5% one-tailed column and row $n=8$ of MF19. The critical value is 5. The relevant lower-tail statistic is $Q=7$; it exceeds the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Do not reject $H_0$. There is insufficient evidence that the population median reading exceeds 100.


### Worked Example 4.4.2 — Equality with the critical value

A laboratory tests the stated median of 50. Measurements: 56, 49, 60, 53, 41, 55, 52, 58, 54, 57.  Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median reading exceeds 50. Assume independent observations from a continuous, symmetric population.

**Solution.**

Let $m$ be the population median of the measured variable.

$$H_0:m=50,\qquad H_1:m>50.$$

Subtract 50 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| 6 | 6 | 6 | +6 |
| -1 | 1 | 1 | -1 |
| 10 | 10 | 10 | +10 |
| 3 | 3 | 3 | +3 |
| -9 | 9 | 9 | -9 |
| 5 | 5 | 5 | +5 |
| 2 | 2 | 2 | +2 |
| 8 | 8 | 8 | +8 |
| 4 | 4 | 4 | +4 |
| 7 | 7 | 7 | +7 |



$$P=45,\quad Q=10,\quad P+Q=55=\frac{10(10+1)}2,\quad T=10.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=10$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median reading exceeds 50.


### Worked Example 4.4.3 — Do not reject in the wrong direction

A small sample of reaction times is compared with a median of 35 seconds. Measurements: 27, 26, 25, 28, 29, 36, 30, 31, 37, 32.  Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median reaction time exceeds 35 seconds. Assume independent observations from a continuous, symmetric population.

**Solution.**

Let $m$ be the population median of the measured variable.

$$H_0:m=35,\qquad H_1:m>35.$$

Subtract 35 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -8 | 8 | 8 | -8 |
| -9 | 9 | 9 | -9 |
| -10 | 10 | 10 | -10 |
| -7 | 7 | 7 | -7 |
| -6 | 6 | 6 | -6 |
| 1 | 1 | 1 | +1 |
| -5 | 5 | 5 | -5 |
| -4 | 4 | 4 | -4 |
| 2 | 2 | 2 | +2 |
| -3 | 3 | 3 | -3 |



$$P=3,\quad Q=52,\quad P+Q=55=\frac{10(10+1)}2,\quad T=3.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=52$; it exceeds the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Do not reject $H_0$. There is insufficient evidence that the population median reaction time exceeds 35 seconds.


### Worked Example 4.4.4 — Two-tailed signed-rank test

A quality-control sample has 12 deviations from a target median of 75. Measurements: 63, 65, 66, 67, 68, 70, 71, 72, 76, 77, 81, 86.  Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median differs from 75. Assume independent observations from a continuous, symmetric population.

**Solution.**

Let $m$ be the population median of the measured variable.

$$H_0:m=75,\qquad H_1:m\ne 75.$$

Subtract 75 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -12 | 12 | 12 | -12 |
| -10 | 10 | 10 | -10 |
| -9 | 9 | 9 | -9 |
| -8 | 8 | 8 | -8 |
| -7 | 7 | 7 | -7 |
| -5 | 5 | 5 | -5 |
| -4 | 4 | 4 | -4 |
| -3 | 3 | 3 | -3 |
| 1 | 1 | 1 | +1 |
| 2 | 2 | 2 | +2 |
| 6 | 6 | 6 | +6 |
| 11 | 11 | 11 | +11 |



$$P=20,\quad Q=58,\quad P+Q=78=\frac{12(12+1)}2,\quad T=20.$$

Read the 5% two-tailed column and row $n=12$ of MF19. The critical value is 13. The relevant lower-tail statistic is $T=20$; it exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population median differs from 75.


### Stop and Think 4.4

The differences are -9, 2, -4, 1. Which is the rank of -9?

| Option | Answer |
| --- | --- |
| A | 1 |
| B | 2 |
| C | 3 |
| D | 4 |




### Your Turn 4.4


**4.4-Y1.** A sample of nine readings is compared with a target of 20. Measurements: 24, 19, 27, 23, 29, 28, 18, 26, 25.  Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median exceeds 20. Assume independent observations from a continuous, symmetric population.


**4.4-Y2.** For $n=14$, $P=21$ and $Q=84$, test a decrease in the population median at 5%. State the relevant critical value.


### Practice 4.4


**4.4-P1.** An independent sample of symmetric thickness measurements is compared with 30. Measurements: 28, 31, 33, 36, 34, 35, 38, 37.  Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median exceeds 30. Assume independent observations from a continuous, symmetric population.


**4.4-P2.** A sample of eleven measurements is compared with 70. Measurements: 59, 68, 62, 65, 64, 63, 60, 71, 61, 67, 74.  Carry out a Wilcoxon signed-rank test at the 1% significance level to investigate whether the population median is below 70. Assume independent observations from a continuous, symmetric population.


**4.4-P3.** A symmetric population is tested against median 25. Measurements: 24, 27, 28, 29, 30, 19, 32, 33, 16, 35.  Carry out a Wilcoxon signed-rank test at the 10% significance level to investigate whether the population median differs from 25. Assume independent observations from a continuous, symmetric population.


**4.4-P4.** A signed-rank test has $n=12$ and $Q=9$. Find $P$ and $T$. State the decision at 1% for a claim that the median has increased.


**4.4-P5.** A sample is assessed against median 45. The sample size is 15; the positive and negative rank sums are $P=85$ and $Q=35$. Carry out a Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median is below 45. Assume independent observations from a continuous, symmetric population.


**4.4-P6.** A report for $n=9$ gives $P=32$ and $Q=14$. Explain why the report cannot be correct.


## Lesson 4.5: Wilcoxon matched-pairs signed-rank tests

**Learning objectives.** Construct paired differences, rank them, and use exact one- and two-sided critical regions.

### The paired signed-rank procedure
Use one difference per pair, in a stated direction. Rank absolute differences, restore signs and add the positive and negative ranks separately. Test a null median difference of zero. In addition to independent pairs and continuous differences, the Wilcoxon test requires the population of differences to be symmetric; neither original population need be normal.


![Illustrative paired measurements: compare within each pair.](diagrams/matched_pair_lines.svg){width=78%}



![Rank the differences, not the original two columns.](diagrams/matched_ranks.svg){width=78%}



![A small positive rank sum indicates mostly negative changes; it cannot support an increase.](diagrams/wrong_direction.svg){width=78%}



::: {.exambox title="Exam technique"}
Show the original differences, unsigned ranks, P and Q. State the significance level and correct table entry; use the direction of the alternative. If the question asks for a conclusion, name the measured quantity and population.
:::


### Worked Example 4.5.1 — Matched-pairs boundary decision

Ten devices are measured before and after recalibration. The readings are on the same scale.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 86 |
| 2 | 93 | 92 |
| 3 | 106 | 116 |
| 4 | 88 | 91 |
| 5 | 101 | 92 |
| 6 | 83 | 88 |
| 7 | 96 | 98 |
| 8 | 109 | 117 |
| 9 | 91 | 95 |
| 10 | 104 | 111 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median reading increases after recalibration. Assume independent pairs with continuous, symmetric differences.

**Solution.**

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| 6 | 6 | 6 | +6 |
| -1 | 1 | 1 | -1 |
| 10 | 10 | 10 | +10 |
| 3 | 3 | 3 | +3 |
| -9 | 9 | 9 | -9 |
| 5 | 5 | 5 | +5 |
| 2 | 2 | 2 | +2 |
| 8 | 8 | 8 | +8 |
| 4 | 4 | 4 | +4 |
| 7 | 7 | 7 | +7 |



$$P=45,\quad Q=10,\quad P+Q=55=\frac{10(10+1)}2,\quad T=10.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=10$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median reading increases after recalibration.


### Worked Example 4.5.2 — A claim of reduction

Nine machines are tested under two settings, first and second.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 73 |
| 2 | 93 | 87 |
| 3 | 106 | 101 |
| 4 | 88 | 84 |
| 5 | 101 | 102 |
| 6 | 83 | 75 |
| 7 | 96 | 87 |
| 8 | 109 | 111 |
| 9 | 91 | 88 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median second-minus-first measurement is negative. Assume independent pairs with continuous, symmetric differences.

**Solution.**

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -7 | 7 | 7 | -7 |
| -6 | 6 | 6 | -6 |
| -5 | 5 | 5 | -5 |
| -4 | 4 | 4 | -4 |
| 1 | 1 | 1 | +1 |
| -8 | 8 | 8 | -8 |
| -9 | 9 | 9 | -9 |
| 2 | 2 | 2 | +2 |
| -3 | 3 | 3 | -3 |



$$P=3,\quad Q=42,\quad P+Q=45=\frac{9(9+1)}2,\quad T=3.$$

Read the 5% one-tailed column and row $n=9$ of MF19. The critical value is 8. The relevant lower-tail statistic is $P=3$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median second-minus-first measurement is negative.


### Worked Example 4.5.3 — Two-sided comparison

The same eight items are measured by two methods.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 72 |
| 2 | 93 | 94 |
| 3 | 106 | 100 |
| 4 | 88 | 90 |
| 5 | 101 | 94 |
| 6 | 83 | 86 |
| 7 | 96 | 92 |
| 8 | 109 | 104 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 10% significance level to investigate whether the population median difference between methods is nonzero. Assume independent pairs with continuous, symmetric differences.

**Solution.**

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D\ne 0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -8 | 8 | 8 | -8 |
| 1 | 1 | 1 | +1 |
| -6 | 6 | 6 | -6 |
| 2 | 2 | 2 | +2 |
| -7 | 7 | 7 | -7 |
| 3 | 3 | 3 | +3 |
| -4 | 4 | 4 | -4 |
| -5 | 5 | 5 | -5 |



$$P=6,\quad Q=30,\quad P+Q=36=\frac{8(8+1)}2,\quad T=6.$$

Read the 10% two-tailed column and row $n=8$ of MF19. The critical value is 5. The relevant lower-tail statistic is $T=6$; it exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population median difference between methods is nonzero.


### Worked Example 4.5.4 — Check the direction before rejecting

A paired signed-rank calculation has $n=10$, $P=8$, $Q=47$. A student rejects a 5% test of an increase because $T=8<10$. Explain why this is invalid.

**Solution.**

The differences were defined as after minus before. An increase requires a small negative rank sum $Q$. Here $Q=47$ exceeds the critical value 10. The small $P$ indicates a decrease instead, so do not reject in favour of an increase.


### Stop and Think 4.5

For paired data, symmetry is required for which quantity?

| Option | Answer |
| --- | --- |
| A | The first sample only |
| B | The second sample only |
| C | The paired differences |
| D | Both sample sizes |




### Your Turn 4.5


**4.5-Y1.** Eight pairs are collected to compare two processes.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 79 |
| 2 | 93 | 101 |
| 3 | 106 | 113 |
| 4 | 88 | 94 |
| 5 | 101 | 106 |
| 6 | 83 | 87 |
| 7 | 96 | 99 |
| 8 | 109 | 111 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median second-minus-first measurement is positive. Assume independent pairs with continuous, symmetric differences.


**4.5-Y2.** Twelve matched measurements are available. The sample size is 12; the positive and negative rank sums are $P=15$ and $Q=63$. Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median difference is nonzero. Assume independent pairs with continuous, symmetric differences.


### Practice 4.5


**4.5-P1.** A team records 9 matched measurements under two conditions.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 89 |
| 2 | 93 | 95 |
| 3 | 106 | 113 |
| 4 | 88 | 94 |
| 5 | 101 | 96 |
| 6 | 83 | 87 |
| 7 | 96 | 99 |
| 8 | 109 | 108 |
| 9 | 91 | 99 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 1% significance level to investigate whether the population median difference is positive. Assume independent pairs with continuous, symmetric differences.


**4.5-P2.** A workshop measures the same ten objects before and after adjustment.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 78 |
| 2 | 93 | 92 |
| 3 | 106 | 101 |
| 4 | 88 | 81 |
| 5 | 101 | 97 |
| 6 | 83 | 80 |
| 7 | 96 | 86 |
| 8 | 109 | 103 |
| 9 | 91 | 99 |
| 10 | 104 | 95 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median adjustment is negative. Assume independent pairs with continuous, symmetric differences.


**4.5-P3.** Eleven matched readings are obtained by two methods.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 69 |
| 2 | 93 | 94 |
| 3 | 106 | 97 |
| 4 | 88 | 91 |
| 5 | 101 | 94 |
| 6 | 83 | 88 |
| 7 | 96 | 94 |
| 8 | 109 | 113 |
| 9 | 91 | 85 |
| 10 | 104 | 96 |
| 11 | 86 | 76 |

 Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median difference is nonzero. Assume independent pairs with continuous, symmetric differences.


**4.5-P4.** For 16 matched pairs, $P=105$ and $Q=31$. Find $T$ and test an increase at the 5% level.


**4.5-P5.** A before-and-after trial is summarised by rank sums. The sample size is 18; the positive and negative rank sums are $P=43$ and $Q=128$. Carry out a Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median difference is positive. Assume independent pairs with continuous, symmetric differences.


**4.5-P6.** A researcher sees a long right tail in the paired differences and still chooses signed-rank. Suggest a more defensible test and explain what is lost.


## Lesson 4.6: Normal approximations for signed-rank tests

**Learning objectives.** Use the MF19 normal approximation for an individual rank sum, including both continuity corrections and two-tailed probabilities.

### Why the rank sum has a normal approximation
Under the null hypothesis and symmetry, each absolute rank is equally likely to have a positive or negative sign. The separate sums $P$ and $Q$ have identical distributions. Since $P+Q=n(n+1)/2$, each has mean half this total. If the ranks are distinct, each can be viewed as an independent random contribution of either 0 or its rank under the null model. Thus the variance is one quarter of the sum of the squared ranks. MF19 supplies these results:


::: {.keybox title="Given in MF19"}
$$P,Q\ \text{each approximately }N\left(\frac{n(n+1)}4,\frac{n(n+1)(2n+1)}{24}\right)$$ for larger $n$. This approximation is for an individual sum, **not** for the minimum $T$.
:::


The signed-rank table covers $6\leq n\leq20$. Use the normal approximation for larger samples, or when specifically requested. For a claim of increase use the upper tail of $P$ (or equivalently the lower tail of $Q$); for a decrease use the lower tail of $P$. In either case the continuity correction follows the chosen tail.


![Upper-tail test: if P = 330, use the normal boundary 329.5.](diagrams/signed_normal_upper.svg){width=78%}



![Lower-tail test: the boundary includes the observed rank sum.](diagrams/signed_normal_lower.svg){width=78%}



![Two-sided test: double the smaller corrected tail.](diagrams/signed_normal_two.svg){width=78%}



::: {.exambox title="Common mistake"}
Do not write $T\sim N(\mu,\sigma^2)$. You may compute the smaller observed rank sum and use its corresponding lower-tail probability for a two-tailed test; then double that probability. This is not the same as saying the minimum itself has the supplied mean and variance.
:::


### Worked Example 4.6.1 — Upper tail of P

A continuous symmetric population is tested against median 25. The sample size is 30; the positive and negative rank sums are $P=330$ and $Q=135$. Carry out a normal-approximation Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median exceeds 25. Assume independent observations from a continuous, symmetric population.

**Solution.**

Let $m$ be the population median of the measured variable.

$$H_0:m=25,\qquad H_1:m>25.$$

The rank sums are already given.

$$P=330,\quad Q=135,\quad P+Q=465=\frac{30(30+1)}2,\quad T=135.$$

Under $H_0$, approximate $P$ by $Y\sim N(232.5,2363.75)$ (variance, not standard deviation).

$$P(P\geq330)\approx P(Y>329.5),\qquad z=\frac{330-0.5-232.5}{\sqrt{2363.75}}=1.9951.$$

The upper-tail probability is 0.0230144. Thus approximate $p=0.0230144$. Reject $H_0$. There is sufficient evidence that the population median exceeds 25.


### Worked Example 4.6.2 — Lower-tail approximation

A paired trial compares two operating conditions. The sample size is 28; the positive and negative rank sums are $P=110$ and $Q=296$. Carry out a normal-approximation Wilcoxon matched-pairs signed-rank test at the 1% significance level to investigate whether the population median second-minus-first change is negative. Assume independent pairs with continuous, symmetric differences.

**Solution.**

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

The rank sums are already given.

$$P=110,\quad Q=296,\quad P+Q=406=\frac{28(28+1)}2,\quad T=110.$$

Under $H_0$, approximate $P$ by $Y\sim N(203,1928.5)$ (variance, not standard deviation).

$$P(P\leq110)\approx P(Y<110.5),\qquad z=\frac{110+0.5-203}{\sqrt{1928.5}}=-2.1064.$$

The lower-tail probability is 0.0175867. Thus approximate $p=0.0175867$. Do not reject $H_0$. There is insufficient evidence that the population median second-minus-first change is negative.


### Worked Example 4.6.3 — Two-tailed approximation

A laboratory has a random sample of 24 continuous symmetric measurements. The sample size is 24; the positive and negative rank sums are $P=86$ and $Q=214$. Carry out a normal-approximation Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median differs from 100. Assume independent observations from a continuous, symmetric population.

**Solution.**

Let $m$ be the population median of the measured variable.

$$H_0:m=100,\qquad H_1:m\ne 100.$$

The rank sums are already given.

$$P=86,\quad Q=214,\quad P+Q=300=\frac{24(24+1)}2,\quad T=86.$$

Under $H_0$, approximate $P$ by $Y\sim N(150,1225)$ (variance, not standard deviation).

$$P(P\leq86)\approx P(Y<86.5),\qquad z=\frac{86+0.5-150}{\sqrt{1225}}=-1.8143.$$

The lower-tail probability is 0.0348169. Double the smaller tail (cap at 1), giving approximate $p=0.0696337$. Do not reject $H_0$. There is insufficient evidence that the population median differs from 100.


### Worked Example 4.6.4 — Reverse a normal critical region

For $n=32$, calculate the mean and variance of $P$. For a 5% one-tailed test of an increase, find the least integer value of $P$ that leads to rejection using the normal approximation.

**Solution.**

$\mu=32(33)/4=264$, $\sigma^2=32(33)(65)/24=2860$. Require $(P-0.5-264)/\sqrt{2860}\geq1.64485$, so $P\geq352.465\ldots$. The least integer is **353**.


### Stop and Think 4.6

Which random variable has mean $n(n+1)/4$?

| Option | Answer |
| --- | --- |
| A | $T=\min(P,Q)$ |
| B | $P$ only when all signs are positive |
| C | $P$ under the null hypothesis |
| D | $P+Q$ |




### Your Turn 4.6


**4.6-Y1.** A study measures paired changes. The sample size is 40; the positive and negative rank sums are $P=505$ and $Q=315$. Carry out a normal-approximation Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median change is positive. Assume independent pairs with continuous, symmetric differences.


**4.6-Y2.** A random sample of continuous symmetric values is compared with median 55. The sample size is 26; the positive and negative rank sums are $P=237$ and $Q=114$. Carry out a normal-approximation Wilcoxon signed-rank test at the 10% significance level to investigate whether the population median differs from 55. Assume independent observations from a continuous, symmetric population.


### Practice 4.6


**4.6-P1.** A sample of 36 values has the following signed-rank totals. The sample size is 36; the positive and negative rank sums are $P=435$ and $Q=231$. Carry out a normal-approximation Wilcoxon signed-rank test at the 1% significance level to investigate whether the population median exceeds 15. Assume independent observations from a continuous, symmetric population.


**4.6-P2.** A set of matched measurements is summarised by rank totals. The sample size is 25; the positive and negative rank sums are $P=95$ and $Q=230$. Carry out a normal-approximation Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median change is negative. Assume independent pairs with continuous, symmetric differences.


**4.6-P3.** A random sample of 45 symmetric continuous measurements is compared with 72. The sample size is 45; the positive and negative rank sums are $P=700$ and $Q=335$. Carry out a normal-approximation Wilcoxon signed-rank test at the 5% significance level to investigate whether the population median differs from 72. Assume independent observations from a continuous, symmetric population.


**4.6-P4.** An experiment is intended to increase a measured response. The sample size is 30; the positive and negative rank sums are $P=100$ and $Q=365$. Carry out a normal-approximation Wilcoxon matched-pairs signed-rank test at the 5% significance level to investigate whether the population median change is positive. Assume independent pairs with continuous, symmetric differences.


**4.6-P5.** A report gives $n=50$, $P=720$ and $Q=550$. Find the error before conducting a test.


**4.6-P6.** A two-tailed test has $n=30$ and $P=155$. Calculate the corrected z-value and explain how to use a normal table.


## Lesson 4.7: Wilcoxon rank-sum tests

**Learning objectives.** Combine independent samples, use the smaller sample and its reversed ranks, and read MF19 correctly.

### Ranking two independent samples
Rank all observations together from smallest to largest. Keep their original group labels. Under identity of the two continuous distributions, all allocations of the ranks to groups of the fixed sample sizes are equally likely. For the Cambridge rank-sum method assume independent samples, independent observations and symmetric underlying populations. For a median/location interpretation assume comparable shape as well.


![The values from both groups share one ordered set of ranks. A is teal circles; B is violet diamonds.](diagrams/pooled_ranks.svg){width=78%}


Let the smaller sample have size $m$, the other size $n$, where $m\leq n$. If the sizes are equal, choose either group and maintain the correct direction. Let $R_m$ be the sum of ranks of the chosen smaller sample. In reverse ranking, rank $r$ becomes $m+n+1-r$; hence the reversed sum is $m(m+n+1)-R_m$.


![Reversing ranks changes the rank sum of the same group, not the identity of the group.](diagrams/rank_reversal.svg){width=78%}



![With equal sample sizes either group can be selected; maintain the correct direction.](diagrams/ranksum_equal.svg){width=78%}



::: {.keybox title="Given in MF19"}
$$W=\min\bigl(R_m,\ m(m+n+1)-R_m\bigr).$$ For a two-sided test compare $W$ to the table. For a one-sided test choose the direction that supports the alternative: low ranks indicate smaller values when ranking from smallest to largest. A high rank sum can be converted to a small reversed sum.
:::



![Exact null distribution for a smaller group of size 4 among 10 observations. The shaded region includes the 5% lower-tail critical value.](diagrams/ranksum_exact.svg){width=78%}



| $m$ | $n$ | 5% one-tailed | 5% two-tailed |
| --- | --- | --- | --- |
| 4 | 5 | 12 | 11 |
| 4 | 6 | 13 | 12 |
| 5 | 7 | 21 | 20 |
| 6 | 8 | 31 | 29 |
| 7 | 9 | 43 | 40 |
| 8 | 10 | 56 | 53 |
| 10 | 10 | 82 | 78 |


Use the $m$ block, then the $n$ row and correct significance column. For a 5% two-tailed test use the column labelled 0.05 two-tailed (0.025 one-tailed). Reject if the relevant lower-tail sum is at most the critical value. Check the direction for one-tailed tests.


### Worked Example 4.7.1 — Pooled ranks and reversed sum

Two independent samples of product lengths are recorded in mm. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 12, 14, 17, 21 |
| B | 9, 10, 13, 15, 16 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether group A has a larger population median length than group B.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 3, 5, 8, 9 | 25 |
| B | 1, 2, 4, 6, 7 | 20 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 9 | B | 1 |
| 10 | B | 2 |
| 12 | A | 3 |
| 13 | B | 4 |
| 14 | A | 5 |
| 15 | B | 6 |
| 16 | B | 7 |
| 17 | A | 8 |
| 21 | A | 9 |

Use group A for the table because its size is no larger than the other. Thus $m=4$, $n=5$. The alternative for this group is upper.

$$R_m=25,\quad m(m+n+1)-R_m=40-25=15,\quad W=15.$$

Use the $m=4$ block, $n=5$ row, 5% one-tailed column in MF19. The critical value is 12; the relevant lower-tail statistic is 15. It exceeds the critical value. The ranking direction has been chosen so that small values support the stated alternative. Do not reject $H_0$. There is insufficient evidence that group A has a larger population median length than group B.


### Worked Example 4.7.2 — The smaller group is B

Two independent populations of machine cycle times are compared. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 24, 26, 28, 30, 32, 34 |
| B | 11, 13, 15, 17 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether group A has a greater population median cycle time.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 5, 6, 7, 8, 9, 10 | 45 |
| B | 1, 2, 3, 4 | 10 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 11 | B | 1 |
| 13 | B | 2 |
| 15 | B | 3 |
| 17 | B | 4 |
| 24 | A | 5 |
| 26 | A | 6 |
| 28 | A | 7 |
| 30 | A | 8 |
| 32 | A | 9 |
| 34 | A | 10 |

Use group B for the table because its size is no larger than the other. Thus $m=4$, $n=6$. The alternative for this group is lower.

$$R_m=10,\quad m(m+n+1)-R_m=44-10=34,\quad W=10.$$

Use the $m=4$ block, $n=6$ row, 5% one-tailed column in MF19. The critical value is 13; the relevant lower-tail statistic is 10. It is at most the critical value. The ranking direction has been chosen so that small values support the stated alternative. Reject $H_0$. There is sufficient evidence that group A has a greater population median cycle time.


### Worked Example 4.7.3 — Equal sample sizes

Two independent groups are tested using a continuous response. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 11, 13, 15, 18, 20 |
| B | 2, 4, 8, 16, 19 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 10% significance level to investigate whether the population medians of groups A and B differ.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 4, 5, 6, 8, 10 | 33 |
| B | 1, 2, 3, 7, 9 | 22 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 2 | B | 1 |
| 4 | B | 2 |
| 8 | B | 3 |
| 11 | A | 4 |
| 13 | A | 5 |
| 15 | A | 6 |
| 16 | B | 7 |
| 18 | A | 8 |
| 19 | B | 9 |
| 20 | A | 10 |

Use group A for the table because its size is no larger than the other. Thus $m=5$, $n=5$. The alternative for this group is two-sided.

$$R_m=33,\quad m(m+n+1)-R_m=55-33=22,\quad W=22.$$

Use the $m=5$ block, $n=5$ row, 10% two-tailed column in MF19. The critical value is 19; the relevant lower-tail statistic is 22. It exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population medians of groups A and B differ.


### Worked Example 4.7.4 — Already ranked observations

A researcher records the pooled ranks of two independent batches (measurements have no ties). The pooled ranks are already given (rank 1 = smallest):

| Group | Pooled ranks |
| --- | --- |
| A | 2, 4, 6, 8, 10 |
| B | 1, 3, 5, 7, 9, 11, 12 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether the population median for A is smaller than that for B.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A<m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 2, 4, 6, 8, 10 | 30 |
| B | 1, 3, 5, 7, 9, 11, 12 | 48 |

Use group A for the table because its size is no larger than the other. Thus $m=5$, $n=7$. The alternative for this group is lower.

$$R_m=30,\quad m(m+n+1)-R_m=65-30=35,\quad W=30.$$

Use the $m=5$ block, $n=7$ row, 5% one-tailed column in MF19. The critical value is 21; the relevant lower-tail statistic is 30. It exceeds the critical value. The ranking direction has been chosen so that small values support the stated alternative. Do not reject $H_0$. There is insufficient evidence that the population median for A is smaller than that for B.


### Stop and Think 4.7

For $m=4$, $n=6$, and $R_m=29$, what is the reversed rank sum?

| Option | Answer |
| --- | --- |
| A | 11 |
| B | 15 |
| C | 29 |
| D | 55−29 |




### Your Turn 4.7


**4.7-Y1.** The measured lengths of two types of cable are compared. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 11, 14, 16, 19 |
| B | 2, 4, 6, 9, 13, 17 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether the median cable length for A is greater than for B.


**4.7-Y2.** In a rank-sum test, $m=5$, $n=7$ and $R_m=46$. Find the reversed sum, $W$, and the two-sided 5% decision.


### Practice 4.7


**4.7-P1.** The two groups contain measured masses. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 19, 21, 23, 25 |
| B | 11, 13, 15, 17, 18, 20 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether group A has the greater median mass.


**4.7-P2.** A team compares two types of sensor. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 2, 4, 6, 8, 10, 12 |
| B | 1, 3, 5, 7, 9 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether group A has the smaller median reading.


**4.7-P3.** Independent samples of times are compared. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 2, 4, 6, 9, 10, 11, 15 |
| B | 1, 3, 5, 7, 8, 12, 13, 14, 16 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 5% significance level to investigate whether the population median times differ.


**4.7-P4.** Pooled ranks from two groups are shown. The pooled ranks are already given (rank 1 = smallest):

| Group | Pooled ranks |
| --- | --- |
| A | 1, 2, 3, 4 |
| B | 5, 6, 7, 8, 9, 10 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a Wilcoxon rank-sum test at the 1% significance level to investigate whether the population median for A is smaller.


**4.7-P5.** Two samples of sizes 6 and 8 have rank sums 31 and 74. Find the total required, check the values, then conduct a 5% one-tailed test that the smaller sample comes from a population with a lower median.


**4.7-P6.** For $m=7$, $n=9$, $R_m=78$, a student uses $136-78=58$ as the reverse sum. Explain the error and obtain the correct statistic.


## Lesson 4.8: Normal approximations for rank-sum tests

**Learning objectives.** Apply the MF19 normal model to the selected rank sum and choose the tail even when the smaller sample is not the one named in the claim.

### The distribution of an individual rank sum
MF19 gives the following parameters for the normal approximation when the sample sizes are larger than those covered by the rank-sum table:


::: {.keybox title="Given in MF19"}
$$R_m\approx N\left(\frac{m(m+n+1)}2,\frac{mn(m+n+1)}{12}\right).$$ The formula describes $R_m$, not its minimum with the reversed rank sum.
:::


The approximation is appropriate for larger samples, with both sample sizes sufficiently large; MF19 lists exact critical values for $3\leq m\leq n\leq10$. Follow the question if it requests a suitable approximation. Determine the expected direction for the selected smaller group. Use $+0.5$ for an inclusive lower-tail probability and $-0.5$ for an inclusive upper-tail probability. When a two-tailed test is required, use the smaller tail and double it.


![A larger observed rank sum uses an upper-tail boundary of R minus 0.5.](diagrams/rank_normal_upper.svg){width=78%}



![For two tails, compare equally extreme rank sums on either side of the null mean.](diagrams/rank_normal_two.svg){width=78%}



::: {.exambox title="Exam tip"}
When the smaller sample is B but the question asks whether A is greater than B, use a lower tail for B. Label the group explicitly. If data are already ranked, check which order the question uses: rank 1 can mean smallest or highest.
:::


### Worked Example 4.8.1 — Upper-tail approximation

Two independent groups of instruments are measured. The two independent samples have sizes $n_A=12$ and $n_B=15$. Ranking the observations together in increasing order gives $R_A=205$ and $R_B=173$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 5% significance level to investigate whether the population median reading for A is greater than for B.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=12$, $n=15$. The alternative for this group is upper.

$$R_m=205,\quad m(m+n+1)-R_m=336-205=131,\quad W=131.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(168,420)$ (variance, not standard deviation).

$$P(R_m\geq205)\approx P(Y>204.5),\qquad z=\frac{205-0.5-168}{\sqrt{420}}=1.781.$$

The upper-tail probability is 0.0374548. Thus approximate $p=0.0374548$. Reject $H_0$. There is sufficient evidence that the population median reading for A is greater than for B.


### Worked Example 4.8.2 — Smaller group B requires lower tail

Two groups of response times are compared. The two independent samples have sizes $n_A=22$ and $n_B=16$. Ranking the observations together in increasing order gives $R_A=497$ and $R_B=244$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 5% significance level to investigate whether the population median response time for A exceeds that for B.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

The ranks are given. Use group B for the table because its size is no larger than the other. Thus $m=16$, $n=22$. The alternative for this group is lower.

$$R_m=244,\quad m(m+n+1)-R_m=624-244=380,\quad W=244.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(312,1144)$ (variance, not standard deviation).

$$P(R_m\leq244)\approx P(Y<244.5),\qquad z=\frac{244+0.5-312}{\sqrt{1144}}=-1.9957.$$

The lower-tail probability is 0.0229844. Thus approximate $p=0.0229844$. Reject $H_0$. There is sufficient evidence that the population median response time for A exceeds that for B.


### Worked Example 4.8.3 — Two-tailed approximation

Two independent random samples are summarised by their pooled ranks. The two independent samples have sizes $n_A=14$ and $n_B=16$. Ranking the observations together in increasing order gives $R_A=155$ and $R_B=310$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 2% significance level to investigate whether the population medians differ.

**Solution.**

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=14$, $n=16$. The alternative for this group is two-sided.

$$R_m=155,\quad m(m+n+1)-R_m=434-155=279,\quad W=155.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(217,578.66667)$ (variance, not standard deviation).

$$P(R_m\leq155)\approx P(Y<155.5),\qquad z=\frac{155+0.5-217}{\sqrt{578.66667}}=-2.5566.$$

The lower-tail probability is 0.0052852. Double the smaller tail (cap at 1), giving approximate $p=0.0105704$. Reject $H_0$. There is sufficient evidence that the population medians differ.


### Worked Example 4.8.4 — Work backwards from the significance level

In a normal-approximation rank-sum test, $m=15$, $n=20$. Find the least rank sum of the smaller group needed for a 5% upper-tail test.

**Solution.**

$\mu=15(36)/2=270$, $\sigma^2=15(20)(36)/12=900$. Require $(R_m-0.5-270)/30\geq1.64485$, i.e. $R_m\geq319.8455$. The least integer is **320**.


### Stop and Think 4.8

A test of A > B uses the smaller sample B, ranked from smallest to largest. Which probability is required?

| Option | Answer |
| --- | --- |
| A | $P(R_B\geq r_B)$ |
| B | $P(R_B\leq r_B)$ |
| C | $P(R_B=r_B)$ |
| D | Always double the smaller tail |




### Your Turn 4.8


**4.8-Y1.** A researcher compares two independent groups. The two independent samples have sizes $n_A=15$ and $n_B=18$. Ranking the observations together in increasing order gives $R_A=190$ and $R_B=371$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 5% significance level to investigate whether the median for A is less than for B.


**4.8-Y2.** The rank sums for independent groups are available. The two independent samples have sizes $n_A=20$ and $n_B=24$. Ranking the observations together in increasing order gives $R_A=365$ and $R_B=625$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 5% significance level to investigate whether the population medians differ.


### Practice 4.8


**4.8-P1.** Two methods of measuring strength are compared. The two independent samples have sizes $n_A=18$ and $n_B=25$. Ranking the observations together in increasing order gives $R_A=470$ and $R_B=476$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 1% significance level to investigate whether the population median strength for A is greater.


**4.8-P2.** Two independent samples of waiting times have been ranked together. The two independent samples have sizes $n_A=30$ and $n_B=21$. Ranking the observations together in increasing order gives $R_A=710$ and $R_B=616$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 5% significance level to investigate whether the population median waiting time for A is less.


**4.8-P3.** Two groups of continuous measurements have equal size. The two independent samples have sizes $n_A=16$ and $n_B=16$. Ranking the observations together in increasing order gives $R_A=214$ and $R_B=314$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 10% significance level to investigate whether the population medians differ.


**4.8-P4.** Two groups are compared at the 5% level. The two independent samples have sizes $n_A=12$ and $n_B=18$. Ranking the observations together in increasing order gives $R_A=125$ and $R_B=340$. Assume independent random observations from continuous symmetric populations of comparable shape. Carry out a normal-approximation Wilcoxon rank-sum test at the 5% significance level to investigate whether the population median for A exceeds that for B.


**4.8-P5.** The sizes are $m=12$, $n=18$ and the smaller sample has $R_m=125$. Find the reversed sum and explain why using it to claim the smaller group is greater is inappropriate.


**4.8-P6.** For independent samples with sizes 20 and 25, find the mean and variance supplied by the normal rank-sum approximation. State whether the variance is the standard deviation.


## Lesson 4.9: Comparing and evaluating statistical tests

**Learning objectives.** Select a test without being told which one to use, assess its assumptions, compare conclusions and evaluate experimental design.

### Read the context before calculating
Identify the population or difference being tested, the sample design, and the distributional assumptions. A t-test can be more efficient when the relevant normal assumptions are justified and the mean is the target. A sign test is useful when symmetry is not defensible. Signed-rank uses more of the information when symmetry is credible. Rank-sum compares independent groups. A skewed sample suggests caution; it does not prove the shape of the population.


![A long right tail makes a symmetry assumption questionable for a small sample.](diagrams/skewed_times.svg){width=78%}



![Changing a positive observation to a much larger positive value leaves the sign count unchanged.](diagrams/sign_outlier.svg){width=78%}


### Evaluate the design
Matched pairs remove some between-subject variability. The order of two treatments can introduce a practice, fatigue or carry-over effect. Randomising or counterbalancing order helps avoid systematic bias. A larger representative independent sample may improve precision; it does not cure biased sampling. Conclusions should refer to the tested variable and population, not prove a causal effect without a suitable design.


| Method | Uses | Key condition beyond independence |
| --- | --- | --- |
| Sign test | Directions | Continuous population or differences |
| Signed-rank | Directions and ranked magnitudes | Continuity and symmetry |
| Rank-sum | Ranks across independent samples | Continuity and Cambridge symmetry; comparable shape for median claims |
| Paired t-test | Numerical differences | Normally distributed differences for an exact small-sample t-test |



::: {.keybox title="Exam technique"}
If asked to choose a test, name it and explain why the design and assumptions justify it. If a test is unsuitable, identify the exact violated assumption. For two tests on the same data, compare their conclusions without claiming that the different decisions are contradictory.
:::


### Worked Example 4.9.1 — Two valid tests, different conclusions

A trial measures the same ten machines before and after an adjustment.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 102 |
| 2 | 107 | 104 |
| 3 | 114 | 122 |
| 4 | 121 | 114 |
| 5 | 105 | 106 |
| 6 | 112 | 117 |
| 7 | 119 | 129 |
| 8 | 103 | 112 |
| 9 | 110 | 114 |
| 10 | 117 | 123 |

 Assume independent pairs and continuous symmetric differences. At the 5% significance level: (a) Carry out a sign test to investigate whether the population median adjustment is positive. (b) Carry out the corresponding Wilcoxon signed-rank test. (c) Explain why the results differ.

**Solution.**

**(a) Sign test.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. The differences are 2, -3, 8, -7, 1, 5, 10, 9, 4, 6. There are 8 positive and 2 negative signs.

$$S\sim B(10,0.5)\quad\text{under }H_0,\qquad s=8.$$



$$P(S\geq 8)=\sum_{j=8}^{10}\binom{10}j(0.5)^{10}=0.0546875.$$

 Compare $p=0.0546875$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median adjustment is positive.

**(b) Wilcoxon test.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| 2 | 2 | 2 | +2 |
| -3 | 3 | 3 | -3 |
| 8 | 8 | 8 | +8 |
| -7 | 7 | 7 | -7 |
| 1 | 1 | 1 | +1 |
| 5 | 5 | 5 | +5 |
| 10 | 10 | 10 | +10 |
| 9 | 9 | 9 | +9 |
| 4 | 4 | 4 | +4 |
| 6 | 6 | 6 | +6 |



$$P=45,\quad Q=10,\quad P+Q=55=\frac{10(10+1)}2,\quad T=10.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=10$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median adjustment is positive.

**(c)** The sign test uses only the signs; signed-rank additionally uses the relative magnitudes. Under symmetry this can produce different sensitivity. Here the two decisions differ.


### Worked Example 4.9.2 — Interpret shape and choose the test

A sample of 10 independent waiting times is 1, 2, 3, 4, 5, 6, 8, 10, 14, 24 minutes. A researcher proposes a t-test for a median of 5.5 minutes. Suggest a suitable alternative and explain.

**Solution.**

A t-test tests a mean; for such a small skewed sample the normal model is also doubtful. A Wilcoxon signed-rank test requires symmetry, which is questionable. A single-sample sign test for the median is appropriate if observations are independent and continuous.


### Worked Example 4.9.3 — Evaluate experiment design

A pupil takes two tests in a fixed order, and the second score tends to be higher. A researcher concludes that the second teaching method caused the improvement. What flaw remains even if a paired test is significant?

**Solution.**

A practice or order effect can cause the improvement. Randomise/counterbalance the order where possible; a statistical difference alone does not establish the cause.


### Worked Example 4.9.4 — Re-evaluate the method when design changes

Two samples of six response times were originally assumed independent. The researcher later learns that the same six people provided both measurements in the same order. Describe the change in analysis.

**Solution.**

Use within-person differences. If differences are continuous and symmetric, choose matched-pairs signed-rank instead of pooled rank-sum. If symmetry is doubtful, use paired sign. Independence is required between people, not within each pair.


### Stop and Think 4.9

Two non-parametric tests give different decisions on the same symmetric paired sample. Which explanation is best?

| Option | Answer |
| --- | --- |
| A | One test must be invalid |
| B | Sign and signed-rank use different information |
| C | The null hypothesis has been proved |
| D | The significance levels must have been different |




### Your Turn 4.9


**4.9-Y1.** A lab compares a stated median of 45 with ten independent observations. The observations are 44, 43, 48, 49, 50, 51, 52, 53, 54, 55.  Assume independent observations from a continuous symmetric population. At the 5% significance level: (a) Carry out a sign test to investigate whether the population median is above 45. (b) Carry out the corresponding Wilcoxon signed-rank test. (c) Explain why the results differ.


**4.9-Y2.** A study measures one plant in each of 12 plots. Plants are measured twice, before and after a treatment. Differences are skewed. Name the test and state its assumptions.


### Practice 4.9


**4.9-P1.** A matched experiment measures changes in reaction time.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 99 |
| 2 | 107 | 105 |
| 3 | 114 | 111 |
| 4 | 121 | 117 |
| 5 | 105 | 100 |
| 6 | 112 | 106 |
| 7 | 119 | 112 |
| 8 | 103 | 95 |
| 9 | 110 | 119 |
| 10 | 117 | 127 |

 Assume independent pairs and continuous symmetric differences. At the 5% significance level: (a) Carry out a sign test to investigate whether the population median change is negative. (b) Carry out the corresponding Wilcoxon signed-rank test. (c) Explain why the results agree here, but need not always agree.


**4.9-P2.** Why is ranking the original observations from both groups inappropriate in a matched-pairs signed-rank test?


**4.9-P3.** A sample of 9 symmetric differences has one unusually large negative difference. Explain how the sign and signed-rank statistics respond if that magnitude increases but remains the largest.


**4.9-P4.** An investigator wants to compare the medians of two independent samples with very different distribution shapes. Explain why a significant rank-sum result should not automatically be described as a pure median shift.


**4.9-P5.** A non-parametric test rejects at 5%. A report claims there is a 95% probability that the alternative is true. Correct the interpretation.


**4.9-P6.** A paired study measures a response before and after a new software feature. Every person is exposed to the old version first. Suggest an improvement to the design.


## Lesson 4.10: Mixed examination problems

**Learning objectives.** Combine the full test workflow, including independent choice, assumptions, calculation, decision and contextual conclusion.

### Your Paper 4 checklist
Before calculating, identify what the question asks: a population median, a median of differences, or equality of two independent distributions. State the hypotheses with a clearly defined population quantity. Check the design and assumptions. Show the sign counts or rank table, then choose the correct null distribution/table and tail. Finish with a decision and contextual conclusion.


::: {.exambox title="Marking guidance"}
In the mixed practice, marks are suggested for classroom review, not official Cambridge mark schemes. For an extended test show hypotheses, sign/rank working, reference distribution or critical value, comparison and conclusion. If asked, explain test selection and assumptions explicitly.
:::


### Worked Example 4.10.1 — Choose a test for a skewed population

A researcher records 18 independent, skewed continuous observations to assess a median of 70. Of 18 independent observations, 14 exceed 70 and the remainder are below it.  Carry out an appropriate non-parametric test at the 5% significance level to investigate whether the population median differs from 70. Assume independent observations from a continuous population. **[6 marks]**

**Solution.**

A single-sample sign test is justified; use a two-sided binomial tail.

Let $m$ denote the population median of the measured variable.

$$H_0:m=70,\qquad H_1:m\ne 70.$$

Observed $s=14$, $n=18$.

$$S\sim B(18,0.5)\quad\text{under }H_0,\qquad s=14.$$



$$p=\min\left(1,2P(S\leq 4)\right)=0.0308838.$$

 Compare $p=0.0308838$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median differs from 70.


### Worked Example 4.10.2 — Choose a test for independent groups

Two independent groups of measurements are known to be symmetric and comparable in shape. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 13, 15, 17, 19, 20 |
| B | 5, 7, 9, 11, 12, 14 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out an appropriate non-parametric test at the 5% significance level to investigate whether the population medians differ. **[7 marks]**

**Solution.**

Use Wilcoxon rank-sum and the 5% two-tailed critical-value column.

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 6, 8, 9, 10, 11 | 44 |
| B | 1, 2, 3, 4, 5, 7 | 22 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 5 | B | 1 |
| 7 | B | 2 |
| 9 | B | 3 |
| 11 | B | 4 |
| 12 | B | 5 |
| 13 | A | 6 |
| 14 | B | 7 |
| 15 | A | 8 |
| 17 | A | 9 |
| 19 | A | 10 |
| 20 | A | 11 |

Use group A for the table because its size is no larger than the other. Thus $m=5$, $n=6$. The alternative for this group is two-sided.

$$R_m=44,\quad m(m+n+1)-R_m=60-44=16,\quad W=16.$$

Use the $m=5$ block, $n=6$ row, 5% two-tailed column in MF19. The critical value is 18; the relevant lower-tail statistic is 16. It is at most the critical value.  Reject $H_0$. There is sufficient evidence that the population medians differ.


### Worked Example 4.10.3 — A large paired study

A trial reports positive and negative rank sums for a large set of independent paired changes; their distribution is continuous and symmetric. The sample size is 32; the positive and negative rank sums are $P=370$ and $Q=158$. Use an appropriate normal approximation at the 5% significance level to investigate whether the population median change is positive. Assume independent pairs with continuous, symmetric differences. **[7 marks]**

**Solution.**

Use the normal approximation to the matched-pairs signed-rank statistic P.

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

The rank sums are already given.

$$P=370,\quad Q=158,\quad P+Q=528=\frac{32(32+1)}2,\quad T=158.$$

Under $H_0$, approximate $P$ by $Y\sim N(264,2860)$ (variance, not standard deviation).

$$P(P\geq370)\approx P(Y>369.5),\qquad z=\frac{370-0.5-264}{\sqrt{2860}}=1.9727.$$

The upper-tail probability is 0.0242627. Thus approximate $p=0.0242627$. Reject $H_0$. There is sufficient evidence that the population median change is positive.


### Stop and Think 4.10

For a one-tailed test of an increase, the observed positive rank sum is far below its null mean. What is the correct action?

| Option | Answer |
| --- | --- |
| A | Use the small lower tail and reject |
| B | Use the upper tail for the claim; do not reject |
| C | Always use a two-tailed test |
| D | Ignore the direction of the alternative |




### Your Turn 4.10


**4.10-Y1.** Twelve independent pairs are measured. Their continuous differences may be asymmetric. Of 12 independent pairs, 2 have positive second-minus-first differences and the remainder have negative differences.  Carry out an appropriate non-parametric test at the 5% significance level to investigate whether the population median difference is negative. Assume independent pairs and continuous differences. **[6 marks]**


**4.10-Y2.** Independent groups of measured responses are compared. The two independent samples have sizes $n_A=13$ and $n_B=18$. Ranking the observations together in increasing order gives $R_A=150$ and $R_B=346$. Assume independent random observations from continuous symmetric populations of comparable shape. Use an appropriate normal approximation at the 5% significance level to investigate whether the population medians differ. **[7 marks]**


### Practice 4.10


**4.10-P1.** A warehouse wishes to investigate whether the median loading time exceeds 45 minutes. A small random sample from a continuous population is markedly right-skewed. The observations are 41, 48, 50, 53, 54, 55, 56, 59, 61, 64, 70, 80.  Carry out an appropriate non-parametric test at the 5% significance level to investigate whether the population median loading time exceeds 45 minutes. Assume independent observations from a continuous population. **[7 marks]**


**4.10-P2.** A small random sample of independent thickness measurements is believed to come from a symmetric but non-normal population. Measurements: 28, 31, 33, 35, 38, 37, 36, 39, 34, 40.  Carry out an appropriate rank-based non-parametric test at the 5% significance level to investigate whether the population median thickness exceeds 30. Assume independent observations from a continuous, symmetric population. **[7 marks]**


**4.10-P3.** A researcher records before-and-after measurements on the same devices. The distribution of changes is not known to be symmetric.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 93 |
| 2 | 107 | 108 |
| 3 | 114 | 108 |
| 4 | 121 | 116 |
| 5 | 105 | 101 |
| 6 | 112 | 109 |
| 7 | 119 | 117 |
| 8 | 103 | 111 |
| 9 | 110 | 101 |
| 10 | 117 | 107 |
| 11 | 101 | 90 |
| 12 | 108 | 96 |

 Carry out an appropriate non-parametric test at the 5% significance level to investigate whether the population median second-minus-first change is negative. Assume independent pairs and continuous differences. **[7 marks]**


**4.10-P4.** The response of the same eight machines is measured under two conditions. The population of differences is symmetric.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 80 | 72 |
| 2 | 93 | 95 |
| 3 | 106 | 99 |
| 4 | 88 | 82 |
| 5 | 101 | 96 |
| 6 | 83 | 79 |
| 7 | 96 | 97 |
| 8 | 109 | 106 |

 Carry out an appropriate rank-based non-parametric test at the 5% significance level to investigate whether the population median second-minus-first change is negative. Assume independent pairs with continuous, symmetric differences. **[8 marks]**


**4.10-P5.** Two independent groups of laboratory specimens are tested. Both populations are symmetric and comparable in shape. The independent samples are:

| Group | Observations |
| --- | --- |
| A | 31, 35, 39, 41, 42 |
| B | 18, 20, 23, 25, 27, 29, 33 |

 Assume independent random observations from continuous symmetric populations of comparable shape. Carry out an appropriate non-parametric test at the 5% significance level to investigate whether the population median for A exceeds that for B. **[8 marks]**


**4.10-P6.** A survey investigates whether a population median exceeds 100. The data are continuous and asymmetric. Of 80 independent observations, 51 exceed 100 and the remainder are below it.  Use a suitable normal approximation at the 5% significance level to investigate whether the population median exceeds 100. Assume independent observations from a continuous population. **[7 marks]**


**4.10-P7.** A large matched study provides signed-rank sums for continuous symmetric paired differences. The sample size is 35; the positive and negative rank sums are $P=420$ and $Q=210$. Use an appropriate normal approximation at the 5% significance level to investigate whether the population median difference is nonzero. Assume independent pairs with continuous, symmetric differences. **[8 marks]**


**4.10-P8.** Two independent samples of production times are symmetric and comparable in shape. The two independent samples have sizes $n_A=24$ and $n_B=15$. Ranking the observations together in increasing order gives $R_A=520$ and $R_B=260$. Assume independent random observations from continuous symmetric populations of comparable shape. Use an appropriate normal approximation at the 1% significance level to investigate whether the population median time for A is lower than for B. **[8 marks]**


**4.10-P9.** In a matched trial, the second-minus-first measurements are recorded.

| Pair | First | Second |
| --- | --- | --- |
| 1 | 100 | 110 |
| 2 | 107 | 105 |
| 3 | 114 | 122 |
| 4 | 121 | 127 |
| 5 | 105 | 98 |
| 6 | 112 | 115 |
| 7 | 119 | 120 |
| 8 | 103 | 112 |
| 9 | 110 | 115 |
| 10 | 117 | 121 |

 Assume independent pairs and continuous symmetric differences. At the 5% significance level: (a) Carry out a sign test to investigate whether the population median change is positive. (b) Carry out the corresponding Wilcoxon signed-rank test. (c) Explain why the results differ. **[10 marks]**


**4.10-P10.** A signed-rank test for an increase has $n=12$, $P=7$, $Q=71$. A student uses $T=7$ and rejects at 1%. (a) Verify the total rank sum. (b) Identify the correct critical value and decision. (c) State an assumption. **[6 marks]**


**4.10-P11.** In a rank-sum test the smaller sample has 12 observations and the other has 18. The claim is that the smaller sample comes from a population with a greater median. (a) Find the null mean and variance of its rank sum. (b) Find the least integer rank sum that leads to rejection at 5%, using the normal approximation. (c) Explain the condition for interpreting the result as a median difference. **[8 marks]**


**4.10-P12.** A study compares two teaching methods. Ten independent students initially appear to be in each group, and the distributions are symmetric. Later the researcher discovers the same ten students took both tests, in the same order. (a) Name the initial non-parametric test. (b) Name the revised test, assuming symmetric differences. (c) Explain what to do if differences are skewed. (d) Describe a possible flaw in the experiment. **[6 marks]**

## Revision Sheet

### Choosing a test


| Situation | Method | Required assumptions |
| --- | --- | --- |
| One sample, population median | Sign | Independent, continuous; symmetry not needed |
| One sample, population median | Wilcoxon signed-rank | Independent, continuous, symmetric population |
| Matched observations | Paired sign | Independent pairs, continuous differences |
| Matched observations | Matched-pairs signed-rank | Independent pairs, continuous symmetric differences |
| Independent samples | Wilcoxon rank-sum | Independent continuous symmetric populations; comparable shapes for median/location interpretation |


### Given in MF19
For the signed-rank test, $P$ and $Q$ are sums of positive and negative ranks; $T=\min(P,Q)$. For larger $n$, each separate rank sum is approximately normal with mean and variance
$$\mu=\frac{n(n+1)}4,\qquad \sigma^2=\frac{n(n+1)(2n+1)}{24}.$$
For the rank-sum test, $m\leq n$; $R_m$ is the rank sum of the smaller sample.
$$W=\min\bigl(R_m,m(m+n+1)-R_m\bigr).$$
For larger samples, $R_m$ has a normal approximation with
$$\mu=\frac{m(m+n+1)}2,\qquad \sigma^2=\frac{mn(m+n+1)}{12}.$$
The tables give inclusive critical values. Binomial probability formulae and normal tables are also given in MF19.

### You need to know
Under the null hypothesis, the sign count is $S\sim B(n,0.5)$; for large $n$ use $N(n/2,n/4)$ when appropriate. Count positive signs for an upper-tail claim and calculate $P(S\geq s)$; for a lower-tail claim calculate $P(S\leq s)$. For a two-sided test double the smaller exact tail, capped at 1.

Rank absolute differences, then restore signs. Check $P+Q=n(n+1)/2$. For independent groups rank the pooled observations and check that the two rank sums add to $(m+n)(m+n+1)/2$. Reverse the ranks of the same sample, not the other group. One-sided Wilcoxon tests require the correct direction even when using the minimum statistic.

For an integer statistic $X$ and normal approximation $Y$:
$$P(X\leq k)\approx P(Y<k+0.5),\qquad P(X\geq k)\approx P(Y>k-0.5).$$
For two tails use the smaller corrected tail and double it. The supplied variances apply to individual sums, not their minima. Use $z=(\text{corrected boundary}-\mu)/\sigma$ with $\sigma=\sqrt{\sigma^2}$.

### The full test
State hypotheses, justify the method if asked, give the statistic and its reference model, read the correct table or calculate the p-value, compare at the stated significance level and conclude in context. Non-rejection is insufficient evidence, not proof of equality.

## Teacher solutions

### Solutions for Lesson 4.1

**Stop and Think.** **B.** Signed ranks preserve both direction and the ordering of deviation magnitudes.


**4.1-Y1.** Single-sample sign test; symmetry is not required.


**4.1-Y2.** Wilcoxon matched-pairs signed-rank. Use within-person differences rather than pooled original observations.


**4.1-P1.** Sign test and single-sample signed-rank. Signed-rank uses the order of absolute deviations as well as their signs; it may be more powerful under symmetry.


**4.1-P2.** Arbitrary differences do not represent meaningful paired observations. If the Cambridge symmetry and continuity assumptions hold, use rank-sum on the combined sample.


**4.1-P3.** The population of within-pair differences must be symmetric, not necessarily either original population separately.


**4.1-P4.** Non-parametric methods do not require a specified parametric shape in the same way as t-tests, but still require independence of the observations or of pairs and other method-specific assumptions.


**4.1-P5.** The sample suggests right skew, especially the large final value. Use a sign test if the observations are continuous and independent; no symmetry assumption is needed.


**4.1-P6.** Sampling variability and limited power may obscure a real difference. Non-rejection means insufficient evidence against the null hypothesis at the chosen significance level.


### Solutions for Lesson 4.2

**Stop and Think.** **C.** The lower tail includes every value at most 3.


**4.2-Y1.** Let $m$ denote the population median of the measured variable.

$$H_0:m=20,\qquad H_1:m<20.$$

Compare each value with 20. There are 2 positive and 8 negative signs.

$$S\sim B(10,0.5)\quad\text{under }H_0,\qquad s=2.$$



$$P(S\leq 2)=\sum_{j=0}^{2}\binom{10}j(0.5)^{10}=0.0546875.$$

 Compare $p=0.0546875$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median queue time is less than 20 minutes.


**4.2-Y2.** Let $m$ denote the population median of the measured variable.

$$H_0:m=60,\qquad H_1:m\ne 60.$$

Observed $s=11$, $n=14$.

$$S\sim B(14,0.5)\quad\text{under }H_0,\qquad s=11.$$



$$p=\min\left(1,2P(S\leq 3)\right)=0.057373.$$

 Compare $p=0.057373$ with $\alpha=0.1$. Reject $H_0$. There is sufficient evidence that the population median differs from 60.


**4.2-P1.** Let $m$ denote the population median of the measured variable.

$$H_0:m=25,\qquad H_1:m>25.$$

Compare each value with 25. There are 8 positive and 3 negative signs.

$$S\sim B(11,0.5)\quad\text{under }H_0,\qquad s=8.$$



$$P(S\geq 8)=\sum_{j=8}^{11}\binom{11}j(0.5)^{11}=0.113281.$$

 Compare $p=0.113281$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median exceeds 25 minutes.


**4.2-P2.** Let $m$ denote the population median of the measured variable.

$$H_0:m=80,\qquad H_1:m<80.$$

Compare each value with 80. There are 3 positive and 10 negative signs.

$$S\sim B(13,0.5)\quad\text{under }H_0,\qquad s=3.$$



$$P(S\leq 3)=\sum_{j=0}^{3}\binom{13}j(0.5)^{13}=0.0461426.$$

 Compare $p=0.0461426$ with $\alpha=0.1$. Reject $H_0$. There is sufficient evidence that the population median length is below 80 mm.


**4.2-P3.** Let $m$ denote the population median of the measured variable.

$$H_0:m=12,\qquad H_1:m\ne 12.$$

Observed $s=13$, $n=16$.

$$S\sim B(16,0.5)\quad\text{under }H_0,\qquad s=13.$$



$$p=\min\left(1,2P(S\leq 3)\right)=0.0212708.$$

 Compare $p=0.0212708$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median differs from 12.


**4.2-P4.** $P(S\geq7)=46/512=0.08984375$ and $P(S\geq8)=10/512=0.01953125$. Therefore reject for $S\geq8$.


**4.2-P5.** Let $m$ denote the population median of the measured variable.

$$H_0:m=40,\qquad H_1:m<40.$$

Observed $s=10$, $n=12$.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=10.$$



$$P(S\leq 10)=\sum_{j=0}^{10}\binom{12}j(0.5)^{12}=0.996826.$$

 Compare $p=0.996826$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median travel time is below 40 minutes.


**4.2-P6.** The point probability alone is not the p-value. A two-sided p-value is $2P(S\geq11)=2(364+91+14+1)/16384=0.0573730$. Do not reject at 5%.


### Solutions for Lesson 4.3

**Stop and Think.** **A.** The mass at 24 occupies the interval from 23.5 to 24.5.


**4.3-Y1.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D\ne 0.$$

Observed $s=12$, $n=15$.

$$S\sim B(15,0.5)\quad\text{under }H_0,\qquad s=12.$$



$$p=\min\left(1,2P(S\leq 3)\right)=0.0351562.$$

 Compare $p=0.0351562$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median difference is nonzero.


**4.3-Y2.** Let $m$ denote the population median of the measured variable.

$$H_0:m=80,\qquad H_1:m\ne 80.$$

Observed $s=39$, $n=60$.

$$S\sim B(60,0.5)\quad\text{under }H_0,\qquad s=39.$$

Under $H_0$, approximate $S$ by $Y\sim N(30,15)$ (variance, not standard deviation).

$$P(S\geq39)\approx P(Y>38.5),\qquad z=\frac{39-0.5-30}{\sqrt{15}}=2.1947.$$

The upper-tail probability is 0.0140929. Double the smaller tail (cap at 1), giving approximate $p=0.0281858$. Compare $p=0.0281858$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median differs from 80.


**4.3-P1.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. The differences are -9, -8, -7, -6, -5, -4, -3, -2, -1, 2, 3, 4. There are 3 positive and 9 negative signs.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=3.$$



$$P(S\leq 3)=\sum_{j=0}^{3}\binom{12}j(0.5)^{12}=0.072998.$$

 Compare $p=0.072998$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median second-minus-first reading is negative.


**4.3-P2.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Observed $s=15$, $n=18$.

$$S\sim B(18,0.5)\quad\text{under }H_0,\qquad s=15.$$



$$P(S\geq 15)=\sum_{j=15}^{18}\binom{18}j(0.5)^{18}=0.00376892.$$

 Compare $p=0.00376892$ with $\alpha=0.01$. Reject $H_0$. There is sufficient evidence that the population median change is positive.


**4.3-P3.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Observed $s=49$, $n=80$.

$$S\sim B(80,0.5)\quad\text{under }H_0,\qquad s=49.$$

Under $H_0$, approximate $S$ by $Y\sim N(40,20)$ (variance, not standard deviation).

$$P(S\geq49)\approx P(Y>48.5),\qquad z=\frac{49-0.5-40}{\sqrt{20}}=1.9007.$$

The upper-tail probability is 0.0286734. Thus approximate $p=0.0286734$. Compare $p=0.0286734$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median change is positive.


**4.3-P4.** Let $m$ denote the population median of the measured variable.

$$H_0:m=30,\qquad H_1:m\ne 30.$$

Observed $s=63$, $n=100$.

$$S\sim B(100,0.5)\quad\text{under }H_0,\qquad s=63.$$

Under $H_0$, approximate $S$ by $Y\sim N(50,25)$ (variance, not standard deviation).

$$P(S\geq63)\approx P(Y>62.5),\qquad z=\frac{63-0.5-50}{\sqrt{25}}=2.5.$$

The upper-tail probability is 0.00620967. Double the smaller tail (cap at 1), giving approximate $p=0.0124193$. Compare $p=0.0124193$ with $\alpha=0.02$. Reject $H_0$. There is sufficient evidence that the population median differs from 30.


**4.3-P5.** $\mu=32$, $\sigma=4$. Require $(s-0.5-32)/4\geq 1.64485$. Thus $s\geq39.0794$ and the least integer is **40**. At $s=39$ the corrected $z=1.625$, which is insufficient.


**4.3-P6.** Use $Y\sim N(20,10)$ and boundary $15.5$. Thus $z=(15.5-20)/\sqrt{10}=-1.4230$, so the probability is approximately $0.0774$.


### Solutions for Lesson 4.4

**Stop and Think.** **D.** Its absolute magnitude is the largest.


**4.4-Y1.** Let $m$ be the population median of the measured variable.

$$H_0:m=20,\qquad H_1:m>20.$$

Subtract 20 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| 4 | 4 | 4 | +4 |
| -1 | 1 | 1 | -1 |
| 7 | 7 | 7 | +7 |
| 3 | 3 | 3 | +3 |
| 9 | 9 | 9 | +9 |
| 8 | 8 | 8 | +8 |
| -2 | 2 | 2 | -2 |
| 6 | 6 | 6 | +6 |
| 5 | 5 | 5 | +5 |



$$P=42,\quad Q=3,\quad P+Q=45=\frac{9(9+1)}2,\quad T=3.$$

Read the 5% one-tailed column and row $n=9$ of MF19. The critical value is 8. The relevant lower-tail statistic is $Q=3$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median exceeds 20.


**4.4-Y2.** $P+Q=105$. A decrease is supported by small $P$. MF19 gives 25 at the 5% one-tailed level. $21\leq25$, so reject $H_0$; sufficient evidence of a decrease.


**4.4-P1.** Let $m$ be the population median of the measured variable.

$$H_0:m=30,\qquad H_1:m>30.$$

Subtract 30 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -2 | 2 | 2 | -2 |
| 1 | 1 | 1 | +1 |
| 3 | 3 | 3 | +3 |
| 6 | 6 | 6 | +6 |
| 4 | 4 | 4 | +4 |
| 5 | 5 | 5 | +5 |
| 8 | 8 | 8 | +8 |
| 7 | 7 | 7 | +7 |



$$P=34,\quad Q=2,\quad P+Q=36=\frac{8(8+1)}2,\quad T=2.$$

Read the 5% one-tailed column and row $n=8$ of MF19. The critical value is 5. The relevant lower-tail statistic is $Q=2$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median exceeds 30.


**4.4-P2.** Let $m$ be the population median of the measured variable.

$$H_0:m=70,\qquad H_1:m<70.$$

Subtract 70 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -11 | 11 | 11 | -11 |
| -2 | 2 | 2 | -2 |
| -8 | 8 | 8 | -8 |
| -5 | 5 | 5 | -5 |
| -6 | 6 | 6 | -6 |
| -7 | 7 | 7 | -7 |
| -10 | 10 | 10 | -10 |
| 1 | 1 | 1 | +1 |
| -9 | 9 | 9 | -9 |
| -3 | 3 | 3 | -3 |
| 4 | 4 | 4 | +4 |



$$P=5,\quad Q=61,\quad P+Q=66=\frac{11(11+1)}2,\quad T=5.$$

Read the 1% one-tailed column and row $n=11$ of MF19. The critical value is 7. The relevant lower-tail statistic is $P=5$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median is below 70.


**4.4-P3.** Let $m$ be the population median of the measured variable.

$$H_0:m=25,\qquad H_1:m\ne 25.$$

Subtract 25 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -1 | 1 | 1 | -1 |
| 2 | 2 | 2 | +2 |
| 3 | 3 | 3 | +3 |
| 4 | 4 | 4 | +4 |
| 5 | 5 | 5 | +5 |
| -6 | 6 | 6 | -6 |
| 7 | 7 | 7 | +7 |
| 8 | 8 | 8 | +8 |
| -9 | 9 | 9 | -9 |
| 10 | 10 | 10 | +10 |



$$P=39,\quad Q=16,\quad P+Q=55=\frac{10(10+1)}2,\quad T=16.$$

Read the 10% two-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $T=16$; it exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population median differs from 25.


**4.4-P4.** $P=78-9=69$, $T=9$. For an increase use $Q$. At 1% one-tailed, critical value is 9; reject $H_0$.


**4.4-P5.** Let $m$ be the population median of the measured variable.

$$H_0:m=45,\qquad H_1:m<45.$$

The rank sums are already given.

$$P=85,\quad Q=35,\quad P+Q=120=\frac{15(15+1)}2,\quad T=35.$$

Read the 5% one-tailed column and row $n=15$ of MF19. The critical value is 30. The relevant lower-tail statistic is $P=85$; it exceeds the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Do not reject $H_0$. There is insufficient evidence that the population median is below 45.


**4.4-P6.** $P+Q$ must be $9(10)/2=45$, but $32+14=46$. Check the ranks and addition.


### Solutions for Lesson 4.5

**Stop and Think.** **C.** The matched-pairs signed-rank test is a one-sample signed-rank test on the differences.


**4.5-Y1.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -1 | 1 | 1 | -1 |
| 8 | 8 | 8 | +8 |
| 7 | 7 | 7 | +7 |
| 6 | 6 | 6 | +6 |
| 5 | 5 | 5 | +5 |
| 4 | 4 | 4 | +4 |
| 3 | 3 | 3 | +3 |
| 2 | 2 | 2 | +2 |



$$P=35,\quad Q=1,\quad P+Q=36=\frac{8(8+1)}2,\quad T=1.$$

Read the 5% one-tailed column and row $n=8$ of MF19. The critical value is 5. The relevant lower-tail statistic is $Q=1$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median second-minus-first measurement is positive.


**4.5-Y2.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D\ne 0.$$

The rank sums are already given.

$$P=15,\quad Q=63,\quad P+Q=78=\frac{12(12+1)}2,\quad T=15.$$

Read the 5% two-tailed column and row $n=12$ of MF19. The critical value is 13. The relevant lower-tail statistic is $T=15$; it exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population median difference is nonzero.


**4.5-P1.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| 9 | 9 | 9 | +9 |
| 2 | 2 | 2 | +2 |
| 7 | 7 | 7 | +7 |
| 6 | 6 | 6 | +6 |
| -5 | 5 | 5 | -5 |
| 4 | 4 | 4 | +4 |
| 3 | 3 | 3 | +3 |
| -1 | 1 | 1 | -1 |
| 8 | 8 | 8 | +8 |



$$P=39,\quad Q=6,\quad P+Q=45=\frac{9(9+1)}2,\quad T=6.$$

Read the 1% one-tailed column and row $n=9$ of MF19. The critical value is 3. The relevant lower-tail statistic is $Q=6$; it exceeds the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Do not reject $H_0$. There is insufficient evidence that the population median difference is positive.


**4.5-P2.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -2 | 2 | 2 | -2 |
| -1 | 1 | 1 | -1 |
| -5 | 5 | 5 | -5 |
| -7 | 7 | 7 | -7 |
| -4 | 4 | 4 | -4 |
| -3 | 3 | 3 | -3 |
| -10 | 10 | 10 | -10 |
| -6 | 6 | 6 | -6 |
| 8 | 8 | 8 | +8 |
| -9 | 9 | 9 | -9 |



$$P=8,\quad Q=47,\quad P+Q=55=\frac{10(10+1)}2,\quad T=8.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $P=8$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median adjustment is negative.


**4.5-P3.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D\ne 0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -11 | 11 | 11 | -11 |
| 1 | 1 | 1 | +1 |
| -9 | 9 | 9 | -9 |
| 3 | 3 | 3 | +3 |
| -7 | 7 | 7 | -7 |
| 5 | 5 | 5 | +5 |
| -2 | 2 | 2 | -2 |
| 4 | 4 | 4 | +4 |
| -6 | 6 | 6 | -6 |
| -8 | 8 | 8 | -8 |
| -10 | 10 | 10 | -10 |



$$P=13,\quad Q=53,\quad P+Q=66=\frac{11(11+1)}2,\quad T=13.$$

Read the 5% two-tailed column and row $n=11$ of MF19. The critical value is 10. The relevant lower-tail statistic is $T=13$; it exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population median difference is nonzero.


**4.5-P4.** $P+Q=136$ and $T=31$. Use $Q=31$ for an increase. The 5% one-tailed critical value is 35. Reject $H_0$; sufficient evidence of a positive median change.


**4.5-P5.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

The rank sums are already given.

$$P=43,\quad Q=128,\quad P+Q=171=\frac{18(18+1)}2,\quad T=43.$$

Read the 5% one-tailed column and row $n=18$ of MF19. The critical value is 47. The relevant lower-tail statistic is $Q=128$; it exceeds the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Do not reject $H_0$. There is insufficient evidence that the population median difference is positive.


**4.5-P6.** Use a paired sign test; it does not require symmetric differences. It discards the order of magnitudes, retaining only whether changes are positive or negative.


### Solutions for Lesson 4.6

**Stop and Think.** **C.** The minimum does not have the same distribution as an individual rank sum.


**4.6-Y1.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

The rank sums are already given.

$$P=505,\quad Q=315,\quad P+Q=820=\frac{40(40+1)}2,\quad T=315.$$

Under $H_0$, approximate $P$ by $Y\sim N(410,5535)$ (variance, not standard deviation).

$$P(P\geq505)\approx P(Y>504.5),\qquad z=\frac{505-0.5-410}{\sqrt{5535}}=1.2702.$$

The upper-tail probability is 0.102006. Thus approximate $p=0.102006$. Do not reject $H_0$. There is insufficient evidence that the population median change is positive.


**4.6-Y2.** Let $m$ be the population median of the measured variable.

$$H_0:m=55,\qquad H_1:m\ne 55.$$

The rank sums are already given.

$$P=237,\quad Q=114,\quad P+Q=351=\frac{26(26+1)}2,\quad T=114.$$

Under $H_0$, approximate $P$ by $Y\sim N(175.5,1550.25)$ (variance, not standard deviation).

$$P(P\geq237)\approx P(Y>236.5),\qquad z=\frac{237-0.5-175.5}{\sqrt{1550.25}}=1.5493.$$

The upper-tail probability is 0.0606576. Double the smaller tail (cap at 1), giving approximate $p=0.121315$. Do not reject $H_0$. There is insufficient evidence that the population median differs from 55.


**4.6-P1.** Let $m$ be the population median of the measured variable.

$$H_0:m=15,\qquad H_1:m>15.$$

The rank sums are already given.

$$P=435,\quad Q=231,\quad P+Q=666=\frac{36(36+1)}2,\quad T=231.$$

Under $H_0$, approximate $P$ by $Y\sim N(333,4051.5)$ (variance, not standard deviation).

$$P(P\geq435)\approx P(Y>434.5),\qquad z=\frac{435-0.5-333}{\sqrt{4051.5}}=1.5946.$$

The upper-tail probability is 0.0553982. Thus approximate $p=0.0553982$. Do not reject $H_0$. There is insufficient evidence that the population median exceeds 15.


**4.6-P2.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

The rank sums are already given.

$$P=95,\quad Q=230,\quad P+Q=325=\frac{25(25+1)}2,\quad T=95.$$

Under $H_0$, approximate $P$ by $Y\sim N(162.5,1381.25)$ (variance, not standard deviation).

$$P(P\leq95)\approx P(Y<95.5),\qquad z=\frac{95+0.5-162.5}{\sqrt{1381.25}}=-1.8028.$$

The lower-tail probability is 0.0357127. Thus approximate $p=0.0357127$. Reject $H_0$. There is sufficient evidence that the population median change is negative.


**4.6-P3.** Let $m$ be the population median of the measured variable.

$$H_0:m=72,\qquad H_1:m\ne 72.$$

The rank sums are already given.

$$P=700,\quad Q=335,\quad P+Q=1035=\frac{45(45+1)}2,\quad T=335.$$

Under $H_0$, approximate $P$ by $Y\sim N(517.5,7848.75)$ (variance, not standard deviation).

$$P(P\geq700)\approx P(Y>699.5),\qquad z=\frac{700-0.5-517.5}{\sqrt{7848.75}}=2.0543.$$

The upper-tail probability is 0.0199717. Double the smaller tail (cap at 1), giving approximate $p=0.0399433$. Reject $H_0$. There is sufficient evidence that the population median differs from 72.


**4.6-P4.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

The rank sums are already given.

$$P=100,\quad Q=365,\quad P+Q=465=\frac{30(30+1)}2,\quad T=100.$$

Under $H_0$, approximate $P$ by $Y\sim N(232.5,2363.75)$ (variance, not standard deviation).

$$P(P\geq100)\approx P(Y>99.5),\qquad z=\frac{100-0.5-232.5}{\sqrt{2363.75}}=-2.7356.$$

The upper-tail probability is 0.996887. Thus approximate $p=0.996887$. Do not reject $H_0$. There is insufficient evidence that the population median change is positive.


**4.6-P5.** The total should be $50(51)/2=1275$, but $720+550=1270$. Check the rank calculations; neither exact nor approximate testing is valid until corrected.


**4.6-P6.** $\mu=232.5$, $\sigma^2=2363.75$. The corrected lower boundary is 155.5, giving $z=-1.584\ldots$. Double $\Phi(z)$ to obtain a two-tailed p-value of about 0.113. Do not reject at 5%.


### Solutions for Lesson 4.7

**Stop and Think.** **B.** The reverse sum is $4(11)-29=15$, not the rank sum of the other sample.


**4.7-Y1.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 5, 7, 8, 10 | 30 |
| B | 1, 2, 3, 4, 6, 9 | 25 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 2 | B | 1 |
| 4 | B | 2 |
| 6 | B | 3 |
| 9 | B | 4 |
| 11 | A | 5 |
| 13 | B | 6 |
| 14 | A | 7 |
| 16 | A | 8 |
| 17 | B | 9 |
| 19 | A | 10 |

Use group A for the table because its size is no larger than the other. Thus $m=4$, $n=6$. The alternative for this group is upper.

$$R_m=30,\quad m(m+n+1)-R_m=44-30=14,\quad W=14.$$

Use the $m=4$ block, $n=6$ row, 5% one-tailed column in MF19. The critical value is 13; the relevant lower-tail statistic is 14. It exceeds the critical value. The ranking direction has been chosen so that small values support the stated alternative. Do not reject $H_0$. There is insufficient evidence that the median cable length for A is greater than for B.


**4.7-Y2.** $5(13)-46=19$. Thus $W=19$. MF19 gives the critical value 20; $19\leq20$, so reject $H_0$. There is evidence of a difference under the location model.


**4.7-P1.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 6, 8, 9, 10 | 33 |
| B | 1, 2, 3, 4, 5, 7 | 22 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 11 | B | 1 |
| 13 | B | 2 |
| 15 | B | 3 |
| 17 | B | 4 |
| 18 | B | 5 |
| 19 | A | 6 |
| 20 | B | 7 |
| 21 | A | 8 |
| 23 | A | 9 |
| 25 | A | 10 |

Use group A for the table because its size is no larger than the other. Thus $m=4$, $n=6$. The alternative for this group is upper.

$$R_m=33,\quad m(m+n+1)-R_m=44-33=11,\quad W=11.$$

Use the $m=4$ block, $n=6$ row, 5% one-tailed column in MF19. The critical value is 13; the relevant lower-tail statistic is 11. It is at most the critical value. The ranking direction has been chosen so that small values support the stated alternative. Reject $H_0$. There is sufficient evidence that group A has the greater median mass.


**4.7-P2.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A<m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 2, 4, 6, 8, 10, 11 | 41 |
| B | 1, 3, 5, 7, 9 | 25 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 1 | B | 1 |
| 2 | A | 2 |
| 3 | B | 3 |
| 4 | A | 4 |
| 5 | B | 5 |
| 6 | A | 6 |
| 7 | B | 7 |
| 8 | A | 8 |
| 9 | B | 9 |
| 10 | A | 10 |
| 12 | A | 11 |

Use group B for the table because its size is no larger than the other. Thus $m=5$, $n=6$. The alternative for this group is upper.

$$R_m=25,\quad m(m+n+1)-R_m=60-25=35,\quad W=25.$$

Use the $m=5$ block, $n=6$ row, 5% one-tailed column in MF19. The critical value is 20; the relevant lower-tail statistic is 35. It exceeds the critical value. The ranking direction has been chosen so that small values support the stated alternative. Do not reject $H_0$. There is insufficient evidence that group A has the smaller median reading.


**4.7-P3.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 2, 4, 6, 9, 10, 11, 15 | 57 |
| B | 1, 3, 5, 7, 8, 12, 13, 14, 16 | 79 |

Use group A for the table because its size is no larger than the other. Thus $m=7$, $n=9$. The alternative for this group is two-sided.

$$R_m=57,\quad m(m+n+1)-R_m=119-57=62,\quad W=57.$$

Use the $m=7$ block, $n=9$ row, 5% two-tailed column in MF19. The critical value is 40; the relevant lower-tail statistic is 57. It exceeds the critical value.  Do not reject $H_0$. There is insufficient evidence that the population median times differ.


**4.7-P4.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A<m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 1, 2, 3, 4 | 10 |
| B | 5, 6, 7, 8, 9, 10 | 45 |

Use group A for the table because its size is no larger than the other. Thus $m=4$, $n=6$. The alternative for this group is lower.

$$R_m=10,\quad m(m+n+1)-R_m=44-10=34,\quad W=10.$$

Use the $m=4$ block, $n=6$ row, 1% one-tailed column in MF19. The critical value is 11; the relevant lower-tail statistic is 10. It is at most the critical value. The ranking direction has been chosen so that small values support the stated alternative. Reject $H_0$. There is sufficient evidence that the population median for A is smaller.


**4.7-P5.** Total ranks $=14(15)/2=105$; $31+74=105$. For the smaller sample, use $R_m=31$. The 5% one-tailed critical value is 31. Reject at equality, supporting a lower median (under comparable population shapes).


**4.7-P6.** $136$ is the total of all 16 ranks; $136-78$ is the other group’s sum. Reverse the same seven ranks: $7(17)-78=41$. Hence $W=41$.


### Solutions for Lesson 4.8

**Stop and Think.** **B.** If A tends to be larger, B tends to have smaller pooled ranks.


**4.8-Y1.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A<m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=15$, $n=18$. The alternative for this group is lower.

$$R_m=190,\quad m(m+n+1)-R_m=510-190=320,\quad W=190.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(255,765)$ (variance, not standard deviation).

$$P(R_m\leq190)\approx P(Y<190.5),\qquad z=\frac{190+0.5-255}{\sqrt{765}}=-2.332.$$

The lower-tail probability is 0.00985028. Thus approximate $p=0.00985028$. Reject $H_0$. There is sufficient evidence that the median for A is less than for B.


**4.8-Y2.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=20$, $n=24$. The alternative for this group is two-sided.

$$R_m=365,\quad m(m+n+1)-R_m=900-365=535,\quad W=365.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(450,1800)$ (variance, not standard deviation).

$$P(R_m\leq365)\approx P(Y<365.5),\qquad z=\frac{365+0.5-450}{\sqrt{1800}}=-1.9917.$$

The lower-tail probability is 0.0232029. Double the smaller tail (cap at 1), giving approximate $p=0.0464057$. Reject $H_0$. There is sufficient evidence that the population medians differ.


**4.8-P1.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=18$, $n=25$. The alternative for this group is upper.

$$R_m=470,\quad m(m+n+1)-R_m=792-470=322,\quad W=322.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(396,1650)$ (variance, not standard deviation).

$$P(R_m\geq470)\approx P(Y>469.5),\qquad z=\frac{470-0.5-396}{\sqrt{1650}}=1.8094.$$

The upper-tail probability is 0.035191. Thus approximate $p=0.035191$. Do not reject $H_0$. There is insufficient evidence that the population median strength for A is greater.


**4.8-P2.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A<m_B.$$

The ranks are given. Use group B for the table because its size is no larger than the other. Thus $m=21$, $n=30$. The alternative for this group is upper.

$$R_m=616,\quad m(m+n+1)-R_m=1092-616=476,\quad W=476.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(546,2730)$ (variance, not standard deviation).

$$P(R_m\geq616)\approx P(Y>615.5),\qquad z=\frac{616-0.5-546}{\sqrt{2730}}=1.3302.$$

The upper-tail probability is 0.091733. Thus approximate $p=0.091733$. Do not reject $H_0$. There is insufficient evidence that the population median waiting time for A is less.


**4.8-P3.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=16$, $n=16$. The alternative for this group is two-sided.

$$R_m=214,\quad m(m+n+1)-R_m=528-214=314,\quad W=214.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(264,704)$ (variance, not standard deviation).

$$P(R_m\leq214)\approx P(Y<214.5),\qquad z=\frac{214+0.5-264}{\sqrt{704}}=-1.8656.$$

The lower-tail probability is 0.0310486. Double the smaller tail (cap at 1), giving approximate $p=0.0620971$. Reject $H_0$. There is sufficient evidence that the population medians differ.


**4.8-P4.** Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=12$, $n=18$. The alternative for this group is upper.

$$R_m=125,\quad m(m+n+1)-R_m=372-125=247,\quad W=125.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(186,558)$ (variance, not standard deviation).

$$P(R_m\geq125)\approx P(Y>124.5),\qquad z=\frac{125-0.5-186}{\sqrt{558}}=-2.6035.$$

The upper-tail probability is 0.995386. Thus approximate $p=0.995386$. Do not reject $H_0$. There is insufficient evidence that the population median for A exceeds that for B.


**4.8-P5.** Reverse sum $=12(31)-125=247$. The observed small $R_m=125$ supports smaller, not larger, measurements for the selected group. A claim of larger measurements needs the upper tail of $R_m$, not the smaller of the two probabilities.


**4.8-P6.** $\mu=20(46)/2=460$, $\sigma^2=20(25)(46)/12=1916.666\ldots$. The standard deviation is $\sqrt{1916.666\ldots}=43.7797\ldots$, not 1916.666.


### Solutions for Lesson 4.9

**Stop and Think.** **B.** Different statistics can have different power and produce different decisions.


**4.9-Y1.** **(a) Sign test.** Let $m$ denote the population median of the measured variable.

$$H_0:m=45,\qquad H_1:m>45.$$

Compare each value with 45. There are 8 positive and 2 negative signs.

$$S\sim B(10,0.5)\quad\text{under }H_0,\qquad s=8.$$



$$P(S\geq 8)=\sum_{j=8}^{10}\binom{10}j(0.5)^{10}=0.0546875.$$

 Compare $p=0.0546875$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median is above 45.

**(b) Wilcoxon test.** Let $m$ be the population median of the measured variable.

$$H_0:m=45,\qquad H_1:m>45.$$

Subtract 45 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -1 | 1 | 1 | -1 |
| -2 | 2 | 2 | -2 |
| 3 | 3 | 3 | +3 |
| 4 | 4 | 4 | +4 |
| 5 | 5 | 5 | +5 |
| 6 | 6 | 6 | +6 |
| 7 | 7 | 7 | +7 |
| 8 | 8 | 8 | +8 |
| 9 | 9 | 9 | +9 |
| 10 | 10 | 10 | +10 |



$$P=52,\quad Q=3,\quad P+Q=55=\frac{10(10+1)}2,\quad T=3.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=3$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median is above 45.

**(c)** The sign test uses only the signs; signed-rank additionally uses the relative magnitudes. Under symmetry this can produce different sensitivity. Here the two decisions differ.


**4.9-Y2.** Paired sign test. Pairs are independent and differences continuous; no symmetry is required.


**4.9-P1.** **(a) Sign test.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. The differences are -1, -2, -3, -4, -5, -6, -7, -8, 9, 10. There are 2 positive and 8 negative signs.

$$S\sim B(10,0.5)\quad\text{under }H_0,\qquad s=2.$$



$$P(S\leq 2)=\sum_{j=0}^{2}\binom{10}j(0.5)^{10}=0.0546875.$$

 Compare $p=0.0546875$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median change is negative.

**(b) Wilcoxon test.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -1 | 1 | 1 | -1 |
| -2 | 2 | 2 | -2 |
| -3 | 3 | 3 | -3 |
| -4 | 4 | 4 | -4 |
| -5 | 5 | 5 | -5 |
| -6 | 6 | 6 | -6 |
| -7 | 7 | 7 | -7 |
| -8 | 8 | 8 | -8 |
| 9 | 9 | 9 | +9 |
| 10 | 10 | 10 | +10 |



$$P=19,\quad Q=36,\quad P+Q=55=\frac{10(10+1)}2,\quad T=19.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $P=19$; it exceeds the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Do not reject $H_0$. There is insufficient evidence that the population median change is negative.

**(c)** The sign test uses only the signs; signed-rank additionally uses the relative magnitudes. Under symmetry this can produce different sensitivity. Here both decisions agree. Neither decision proves the null or alternative hypothesis.


**4.9-P2.** The analysis must use one within-pair difference per subject. Rank absolute differences and restore signs; pooled ranking ignores the pairing.


**4.9-P3.** The sign count is unchanged and the signed rank stays at the largest rank, so both statistics are unchanged. A mean-based statistic may change substantially.


**4.9-P4.** Rank-sum tests compatibility with identical distributions; unlike a comparable-shape location model, different shapes or spreads may also account for differences in ranks. For Cambridge Wilcoxon tests also state the symmetry condition.


**4.9-P5.** The significance level bounds the probability of rejecting the null under the null model; it is not the probability that a hypothesis is true. State sufficient evidence for the alternative in context.


**4.9-P6.** Counterbalance or randomise which version is tested first, and control conditions. This reduces order and learning effects while preserving pairing.


### Solutions for Lesson 4.10

**Stop and Think.** **B.** Evidence in the opposite direction does not support the stated increase.


**4.10-Y1.** Choose a paired sign test.

Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Observed $s=2$, $n=12$.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=2.$$



$$P(S\leq 2)=\sum_{j=0}^{2}\binom{12}j(0.5)^{12}=0.0192871.$$

 Compare $p=0.0192871$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median difference is negative.


**4.10-Y2.** Choose a normal-approximation rank-sum test under the stated assumptions.

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A\ne m_B.$$

The ranks are given. Use group A for the table because its size is no larger than the other. Thus $m=13$, $n=18$. The alternative for this group is two-sided.

$$R_m=150,\quad m(m+n+1)-R_m=416-150=266,\quad W=150.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(208,624)$ (variance, not standard deviation).

$$P(R_m\leq150)\approx P(Y<150.5),\qquad z=\frac{150+0.5-208}{\sqrt{624}}=-2.3018.$$

The lower-tail probability is 0.010672. Double the smaller tail (cap at 1), giving approximate $p=0.0213441$. Reject $H_0$. There is sufficient evidence that the population medians differ.


**4.10-P1.** A single-sample sign test is suitable: the target is a median and symmetry is not assumed.

Let $m$ denote the population median of the measured variable.

$$H_0:m=45,\qquad H_1:m>45.$$

Compare each value with 45. There are 11 positive and 1 negative signs.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=11.$$



$$P(S\geq 11)=\sum_{j=11}^{12}\binom{12}j(0.5)^{12}=0.00317383.$$

 Compare $p=0.00317383$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median loading time exceeds 45 minutes.


**4.10-P2.** Use a single-sample Wilcoxon signed-rank test; symmetry and continuity justify ranking absolute deviations.

Let $m$ be the population median of the measured variable.

$$H_0:m=30,\qquad H_1:m>30.$$

Subtract 30 from every measurement. Rank absolute deviations, retaining signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -2 | 2 | 2 | -2 |
| 1 | 1 | 1 | +1 |
| 3 | 3 | 3 | +3 |
| 5 | 5 | 5 | +5 |
| 8 | 8 | 8 | +8 |
| 7 | 7 | 7 | +7 |
| 6 | 6 | 6 | +6 |
| 9 | 9 | 9 | +9 |
| 4 | 4 | 4 | +4 |
| 10 | 10 | 10 | +10 |



$$P=53,\quad Q=2,\quad P+Q=55=\frac{10(10+1)}2,\quad T=2.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=2$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median thickness exceeds 30.


**4.10-P3.** Use a paired sign test because the observations are matched and symmetry of differences is not assumed.

Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. The differences are -7, 1, -6, -5, -4, -3, -2, 8, -9, -10, -11, -12. There are 2 positive and 10 negative signs.

$$S\sim B(12,0.5)\quad\text{under }H_0,\qquad s=2.$$



$$P(S\leq 2)=\sum_{j=0}^{2}\binom{12}j(0.5)^{12}=0.0192871.$$

 Compare $p=0.0192871$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median second-minus-first change is negative.


**4.10-P4.** Use the matched-pairs signed-rank test; test the difference distribution rather than pooled observations.

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D<0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| -8 | 8 | 8 | -8 |
| 2 | 2 | 2 | +2 |
| -7 | 7 | 7 | -7 |
| -6 | 6 | 6 | -6 |
| -5 | 5 | 5 | -5 |
| -4 | 4 | 4 | -4 |
| 1 | 1 | 1 | +1 |
| -3 | 3 | 3 | -3 |



$$P=3,\quad Q=33,\quad P+Q=36=\frac{8(8+1)}2,\quad T=3.$$

Read the 5% one-tailed column and row $n=8$ of MF19. The critical value is 5. The relevant lower-tail statistic is $P=3$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median second-minus-first change is negative.


**4.10-P5.** Use Wilcoxon rank-sum on the pooled original measurements, choosing sample A.

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A>m_B.$$

Rank both samples together, from smallest to largest.

| Group | Ranks | Sum |
| --- | --- | --- |
| A | 7, 9, 10, 11, 12 | 49 |
| B | 1, 2, 3, 4, 5, 6, 8 | 29 |



| Ordered value | Group | Rank |
| --- | --- | --- |
| 18 | B | 1 |
| 20 | B | 2 |
| 23 | B | 3 |
| 25 | B | 4 |
| 27 | B | 5 |
| 29 | B | 6 |
| 31 | A | 7 |
| 33 | B | 8 |
| 35 | A | 9 |
| 39 | A | 10 |
| 41 | A | 11 |
| 42 | A | 12 |

Use group A for the table because its size is no larger than the other. Thus $m=5$, $n=7$. The alternative for this group is upper.

$$R_m=49,\quad m(m+n+1)-R_m=65-49=16,\quad W=16.$$

Use the $m=5$ block, $n=7$ row, 5% one-tailed column in MF19. The critical value is 21; the relevant lower-tail statistic is 16. It is at most the critical value. The ranking direction has been chosen so that small values support the stated alternative. Reject $H_0$. There is sufficient evidence that the population median for A exceeds that for B.


**4.10-P6.** Use the sign count. A normal approximation to the binomial is suitable for this large sample.

Let $m$ denote the population median of the measured variable.

$$H_0:m=100,\qquad H_1:m>100.$$

Observed $s=51$, $n=80$.

$$S\sim B(80,0.5)\quad\text{under }H_0,\qquad s=51.$$

Under $H_0$, approximate $S$ by $Y\sim N(40,20)$ (variance, not standard deviation).

$$P(S\geq51)\approx P(Y>50.5),\qquad z=\frac{51-0.5-40}{\sqrt{20}}=2.3479.$$

The upper-tail probability is 0.00944052. Thus approximate $p=0.00944052$. Compare $p=0.00944052$ with $\alpha=0.05$. Reject $H_0$. There is sufficient evidence that the population median exceeds 100.


**4.10-P7.** Use a normal approximation to an individual signed-rank sum, not the minimum.

Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D\ne 0.$$

The rank sums are already given.

$$P=420,\quad Q=210,\quad P+Q=630=\frac{35(35+1)}2,\quad T=210.$$

Under $H_0$, approximate $P$ by $Y\sim N(315,3727.5)$ (variance, not standard deviation).

$$P(P\geq420)\approx P(Y>419.5),\qquad z=\frac{420-0.5-315}{\sqrt{3727.5}}=1.7116.$$

The upper-tail probability is 0.0434833. Double the smaller tail (cap at 1), giving approximate $p=0.0869666$. Do not reject $H_0$. There is insufficient evidence that the population median difference is nonzero.


**4.10-P8.** Use a normal approximation to the smaller group B’s rank sum. The claim A < B corresponds to high ranks for B.

Let $m_A$ and $m_B$ be the population medians. Under the common-shape location model, the hypotheses are 

$$H_0:m_A=m_B,\qquad H_1:m_A<m_B.$$

The ranks are given. Use group B for the table because its size is no larger than the other. Thus $m=15$, $n=24$. The alternative for this group is upper.

$$R_m=260,\quad m(m+n+1)-R_m=600-260=340,\quad W=260.$$

Under $H_0$, approximate $R_m$ by $Y\sim N(300,1200)$ (variance, not standard deviation).

$$P(R_m\geq260)\approx P(Y>259.5),\qquad z=\frac{260-0.5-300}{\sqrt{1200}}=-1.1691.$$

The upper-tail probability is 0.878825. Thus approximate $p=0.878825$. Do not reject $H_0$. There is insufficient evidence that the population median time for A is lower than for B.


**4.10-P9.** **(a) Sign test.** Let $m_D$ denote the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. The differences are 10, -2, 8, 6, -7, 3, 1, 9, 5, 4. There are 8 positive and 2 negative signs.

$$S\sim B(10,0.5)\quad\text{under }H_0,\qquad s=8.$$



$$P(S\geq 8)=\sum_{j=8}^{10}\binom{10}j(0.5)^{10}=0.0546875.$$

 Compare $p=0.0546875$ with $\alpha=0.05$. Do not reject $H_0$. There is insufficient evidence that the population median change is positive.

**(b) Wilcoxon test.** Let $m_D$ be the population median of second minus first.

$$H_0:m_D=0,\qquad H_1:m_D>0.$$

Use second minus first. Rank the absolute differences, then restore their signs.

| Difference | $\lvert d\rvert$ | Rank | Signed rank |
| --- | --- | --- | --- |
| 10 | 10 | 10 | +10 |
| -2 | 2 | 2 | -2 |
| 8 | 8 | 8 | +8 |
| 6 | 6 | 6 | +6 |
| -7 | 7 | 7 | -7 |
| 3 | 3 | 3 | +3 |
| 1 | 1 | 1 | +1 |
| 9 | 9 | 9 | +9 |
| 5 | 5 | 5 | +5 |
| 4 | 4 | 4 | +4 |



$$P=46,\quad Q=9,\quad P+Q=55=\frac{10(10+1)}2,\quad T=9.$$

Read the 5% one-tailed column and row $n=10$ of MF19. The critical value is 10. The relevant lower-tail statistic is $Q=9$; it is at most the critical value. The smaller of $P$ and $Q$ is meaningful for a one-tailed test only if it is in the direction of $H_1$. Reject $H_0$. There is sufficient evidence that the population median change is positive.

**(c)** The sign test uses only the signs; signed-rank additionally uses the relative magnitudes. Under symmetry this can produce different sensitivity. Here the two decisions differ.


**4.10-P10.** (a) $P+Q=78=12(13)/2$. (b) The critical value is 9 at 1% one-tailed. An increase requires small $Q$, but $Q=71>9$, so do not reject; insufficient evidence of an increase. (c) Observations must be independent, continuous and symmetrically distributed (or differences if paired).


**4.10-P11.** (a) $\mu=12(31)/2=186$, $\sigma^2=12(18)(31)/12=558$. (b) Require $(R_m-0.5-186)/\sqrt{558}\geq1.64485$, giving $R_m\geq225.354\ldots$, so **226**. (c) Independent continuous symmetric populations with comparable shapes justify the location interpretation.


**4.10-P12.** (a) Wilcoxon rank-sum. (b) Matched-pairs signed-rank, with independent pairs and continuous symmetric differences. (c) Use the paired sign test. (d) Fixed order may introduce practice or fatigue effects; counterbalance/randomise the order.

## Teacher and implementation notes

The chapter deliberately uses a consistent direction convention (second minus first) and pooled rank 1 as the smallest observation, unless a question specifies otherwise. Positive signs/ranks use teal and negative signs/ranks violet; independent sample labels A and B use teal and violet respectively. Amber denotes rejection regions and continuity-correction boundaries. The labels, signs, markers and line styles also communicate meaning without colour. Figures are standalone SVGs. The optional `arena-tables.css` supplies a coordinated accessible table theme for the Markdown renderer; it does not require a particular application framework.

For online checking, separate method selection, assumptions, sign count/rank entries, null-model parameter values, critical region or p-value, and contextual conclusion. Accept equivalent valid definitions of differences and rank order when the hypothesis and tail are consistent. Exact critical values are inclusive. Do not penalise alternative valid notation or differences in unrounded versus correctly rounded numeric answers. Do not automatically reject a conclusion merely because a different valid tail representation was used. No ties or zero differences are intentionally used in calculation tasks.

**Source alignment:** §4.4 (all five tests and appropriate normal approximations); MF19 pp. 43–44; Coursebook Chapter 11. Classroom exercises are original, not reproduced past papers. Existing Arena question banks have not been edited or validated here.
