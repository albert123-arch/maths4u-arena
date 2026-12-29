import {advancedLessons} from "./public-advanced-lessons";
import type {FSChooseTestModel} from "./public-fs-choosing-statistical-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChooseTestModel>();
const choice="fsReferenceChoice",pairs="fsPairedEvidence",pool="fsPoolingAudit",small="fsUnequalSamples",tail="fsTailAudit";
const start=(...v:number[])=>[...v,0];

section("Start with the parameter and the available spread",undefined,10,[1,2,4],
  "Identify the population quantity first. A mean from one sample, a difference of independent means and a mean of paired differences require different standard errors. For a small independent sample from a normal population, use a one-sample t-test if the population spread is unknown. If the population standard deviation is known, a z-test is exact. The sample size alone cannot choose the method.",
  ["The same distance in two studies","Two normal studies each use six independent readings. The observed distance from the null is two standard errors. At 5% two-sided, known population spread gives a normal cut of 1.960 and rejection. Estimating the spread gives a t cut of 2.571 on row 5 and insufficient evidence. Choose by the source of the spread."]);
ask("Read the source of the spread","A factory independently samples six normally distributed component masses. The population standard deviation is known from the production model. Which test compares the mean with a fixed target?",
  choice,start(4,0),"One-sample z-test","Identify how many population means are being tested.",
  "There is one normal sample and a single specified mean. Its standard error can use the known population standard deviation.",
  "The standardised sample mean has an exact standard normal law under the null.",
  ["Paired t-test","One-sample z-test","Pooled two-sample t-test","One-sample t-test with five degrees of freedom"]);
ask("Recognise a sample estimate","A report says that the standard deviation calculated from six independent normal observations is 2.4 g. No population spread is known. Which reference law should a test of one population mean use?",
  choice,start(4,1),"Student t on row 5","The origin of 2.4 matters more than its numerical value.",
  "The standard deviation was estimated from the sample. The observations come from a normal population.",
  "The reference law is ~t_{6-1}=t_5~.",
  ["Standard normal because 2.4 is supplied","Student t on row 6","Student t on row 5","Student t on row 4"]);
ask("Work in standard errors","Six independent normal readings have mean 21 and sample variance 6. The target is 19 and the population variance is unknown. Calculate the test statistic.",
  choice,start(4,1),2,"Use the sample variance to estimate the variance of the mean.",
  "The estimated variance of the mean is ~6/6=1~.",
  "The standard error estimate is 1 and ~t=(21-19)/1=2~ on five degrees of freedom.");
ask("Audit a tempting shortcut","A two-sided test with known standard deviation would reject at a standardised distance 2.25. In fact the standard deviation was estimated from six normal readings. The 5% t cut is 2.571. What is the correct decision?",
  choice,start(5,1),"Do not reject using the t reference","Use the available evidence to choose the reference first.",
  "The sample supplied the standard deviation. Under the normal model the statistic has five degrees of freedom.",
  "The magnitude 2.25 is below 2.571. A normal cut of 1.960 would overstate the evidence.",
  ["Reject using 1.960","Do not reject using the t reference","Change to a one-tailed test","Use the smaller of the two cuts"]);
ask("Identify a different parameter","A supervisor asks whether the variability of a product has increased, while an analyst carries out a t-test of the mean. What is the essential problem?",
  choice,start(2,1),"The test addresses a different population parameter","Distinguish location from variability.",
  "A population mean describes location. A variance or standard deviation describes spread.",
  "A test directed at the mean cannot answer the stated claim about increased variability.",
  ["The sample must be split in two","The test addresses a different population parameter","The alternative should always be two-sided","A larger critical value would solve the problem"]);

section("Trace the link between observations",undefined,10,[6,7,9,10],
  "Ask how the two columns were formed. If the same unit is observed twice, calculate one signed difference for that unit. For independent normal differences, use a paired t-test with ~n-1~ degrees of freedom. Discarding a real link removes the covariance from the variance calculation. Creating a link by sorting two independent samples is also invalid.",
  ["A large personal baseline","Five before scores are 10, 14, 18, 22 and 26. Their follow-up scores are 11, 14, 20, 26 and 29. The changes 1, 0, 2, 4 and 3 have mean 2 and sample variance 2.5. Their SE is ~\\sqrt{2.5/5}=0.7071~ approximately. Ignoring the matching gives an inappropriate SE of about 4.4385."]);
ask("Choose the unit of analysis","Five people are tested twice, with independent people and normally distributed changes. Which test should investigate a nonzero population mean change?",
  pairs,start(8,0),"Paired t-test on five signed differences","Each follow-up belongs to the person who supplied its baseline.",
  "The repeated scores on the same person are related. Form one difference for each person.",
  "The five differences are the observations for a one-sample t procedure with four degrees of freedom.",
  ["Two independent samples of five","One sample of ten raw scores","Paired t-test on five signed differences","Two tests using only the column means"]);
ask("Compute the relevant variance","Paired changes are 1, 0, 2, 4 and 3. Calculate the unbiased estimate of the variance of these changes.",
  pairs,start(8,0),"5/2","Centre the signed changes at their own mean.",
  "The mean is 2. The squared deviations are 1, 4, 0, 4 and 1.",
  "Divide their sum by 4, giving ~10/4=2.5~.");
ask("Recover the paired statistic","A study has five complete pairs, mean gain 2 and sample variance of gains 2.5. For zero mean gain under the null, give the statistic to three decimal places.",
  pairs,start(8,0),"2.828","Divide by the standard error of the mean change.",
  "The estimated standard error is ~\\sqrt{2.5/5}=\\sqrt{1/2}~.",
  "The statistic is ~2/\\sqrt{1/2}=2\\sqrt2=2.828427\\ldots~, giving 2.828.","precision");
ask("Compare two calculations","Five linked observations give a paired statistic of 2.828 on row 4. The two-sided 5% cut is 2.776. A calculation that discards the pairing yields 0.4506. Which analysis should guide the report, assuming independent normal changes?",
  pairs,start(8,1),"Use the paired result and report evidence of a change","Select from the design, even if the two verdicts disagree.",
  "Each after score is linked to its own before score. The paired statistic uses this design and ~2.828>2.776~.",
  "There is evidence of a mean change at 5%. The independent calculation is invalid for these matched measurements.",
  ["Choose 0.4506 because it is smaller","Use the paired result and report evidence of a change","Average the two statistics","Use whichever result agrees with the expected effect"]);
ask("Reject an artificial match","Independent sets of nine runners are selected from two clubs. Each runner is timed once. The lists are the same length. What would be needed to justify a paired design?",
  pairs,start(5,0),"A real matching link determined by the study design","Compare list position with an actual sampling relationship.",
  "Two lists of nine have equal sample sizes. This alone creates no link between their entries.",
  "Pairs would need a meaningful design feature, such as a prespecified match of runners on relevant baseline characteristics.",
  ["Row numbers that agree","Equal sample means","A real matching link determined by the study design","Ordering both lists by the final times"]);

section("Check the assumptions behind pooling",undefined,11,[11,12,14,15],
  "A pooled two-sample t-test for small independent groups assumes normal populations with a common unknown variance. Without a credible common variance the usual pooled reference lacks justification. For independent sufficiently large samples with finite variances, separate estimates can support an approximate normal comparison. Similar answers from two calculations do not guarantee that both methods are justified.",
  ["Equal sizes hide the difference","With independent samples of 80, variance estimates 4 and 36 give separate estimated variance ~4/80+36/80=0.5~. Pooling produces 20 and the same value ~20(2/80)=0.5~. The numbers agree because the sample sizes match. Equality of population variances has not been established."]);
ask("Recognise the pooled test","Two independent random samples of sizes 7 and 11 come from normal populations with a common unknown variance. What t-table row should be used for comparing their population means?",
  pool,start(4,1),16,"The common variance estimate combines the two within-group sums.",
  "The first group supplies six degrees of freedom and the second supplies ten.",
  "Use ~7+11-2=16~ degrees of freedom for the pooled t procedure.");
ask("Detect an unsupported model","Two small independent normal samples come from processes known to have markedly different unknown variances. Which assessment of the usual pooled t-test is justified?",
  pool,start(0,0),"The common variance model is unsuitable","Ask which population assumption pooling imposes.",
  "Normality alone does not ensure equal population variance. The design provides evidence against sharing one variance.",
  "A pooled t-test is unjustified. A suitable unequal-variance analysis would need separate justification.",
  ["Both normal populations must have equal variance","The common variance model is unsuitable","A paired test automatically solves the problem","The larger sample variance should replace both"]);
ask("Use separate estimates","Independent large samples of sizes 40 and 120 have unbiased variance estimates 4 and 36. What is the estimated variance of their mean difference using separate estimates?",
  pool,start(0,0),"2/5","Pair each sample variance with its own group size.",
  "The contributions are ~4/40=0.1~ and ~36/120=0.3~.",
  "These add to ~0.4=2/5~. The estimated standard error is the positive square root.");
ask("Swap the sizes","For large independent samples with variance estimates 4 and 36, A now has size 120 and B size 40. Find the estimated variance of the mean difference using separate estimates.",
  pool,start(8,0),"14/15","The smaller group now has the larger variance estimate.",
  "The contributions are ~4/120=1/30~ and ~36/40=9/10~.",
  "The total is ~1/30+27/30=14/15~. This allocation gives a less precise comparison.");
ask("Explain identical standard errors","With equally sized independent samples, the separate and pooled standard errors can agree even if the sample variances differ. What can this agreement establish?",
  pool,start(4,0),"Only that the formulas give the same number for these sizes","Write both formulas with a common sample size n.",
  "When both groups have size n, the pooled variance is the arithmetic mean of the two variances.",
  "Multiplying that average by ~2/n~ gives the same result as adding the separate contributions. The identity says nothing about true equality of spreads.",
  ["The two population means are equal","Only that the formulas give the same number for these sizes","Both populations are normal","The groups must be paired"]);

section("Look beyond the combined sample size",undefined,10,[16,17,19],
  "A normal approximation for an independent contrast needs a defensible sampling model for each contribution. A very large first group cannot repair severe skew or dependence in a tiny second group. Assess how much each group contributes to the uncertainty. Check the sampling method before relying on a nominally large count.",
  ["A narrow source of information","Two independent groups have variance estimates of 4. Sizes 100 and 4 give contributions 0.04 and 1 to the estimated variance of the difference. The second group supplies ~1/1.04~, about 96.15% of the total. If it is highly skewed, the combined count of 104 provides little reassurance."]);
ask("Calculate the total contribution","Two independent samples have sizes 100 and 4. Both have unbiased variance estimate 4. What is the separate estimate of the variance of the difference of means?",
  small,start(0,0),"1.04","Add the individual estimated mean variances.",
  "The large group contributes ~4/100=0.04~ and the small group contributes ~4/4=1~.",
  "The total is ~1.04~. Calculating it alone does not validate a normal reference.");
ask("Quantify a small group’s influence","Two groups with equal variance estimates have sizes 100 and 4. What fraction of the estimated variance of the gap comes from the smaller group?",
  small,start(0,0),"25/26","Divide the smaller group’s variance contribution by the total.",
  "The common variance factor cancels. Use ~(1/4)/(1/100+1/4)~.",
  "Multiplying top and bottom by 100 gives ~25/26~.");
ask("Increase only the larger sample","The large sample rises to 900 readings. B still supplies four observations from a strongly skewed population. Why might an approximate z-test still fail?",
  small,start(0,1),"The distribution of the small group’s mean remains a concern","Identify which part of the sampling design improved.",
  "A now has more observations, but B still has four. Increasing A has not changed the sampling law of B’s mean.",
  "If B dominates the uncertainty, skew in its mean can still make a normal reference unreliable.",
  ["A z-test always needs equal sample sizes","Both samples now have size 904","The distribution of the small group’s mean remains a concern","The sample means must coincide"]);
ask("Check effective independence","A survey records 300 answers, all from 15 households with 20 related responses per household. Which concern should be checked before treating the data as 300 independent observations?",
  small,start(6,0),"Responses within households may be dependent","Identify observations that may share circumstances.",
  "Members of the same household may have similar experiences and responses.",
  "A standard error that ignores clustering may misrepresent the uncertainty. Examine the sampling design and account for the links.",
  ["The total is divisible by 15","The responses must be normal because there are 300","Responses within households may be dependent","The total variance is automatically zero"]);
ask("Identify the exact exception","Samples have sizes 100 and 4. Which extra information would justify an exact normal comparison of their means?",
  small,start(0,0),"Independent normal samples with known population variances","A small group can still have an exactly normal sample mean.",
  "Normal populations give normal sample means for any positive sample sizes. Independence makes their mean difference normal with additive variance.",
  "Known population variances give its exact standard error. A large-sample argument is unnecessary.",
  ["The sample totals are positive","Both sample variances are exactly 4","Independent normal samples with known population variances","The larger sample exceeds 50"]);

section("Audit the decision rule and the claim",undefined,12,[21,22,24,26],
  "Specify the alternative, level and analysis before observing the result. If the direction is selected after inspecting the sign, the actual rejection region may contain both tails. Evaluate the size of the complete procedure under the null. A p-value concerns the data under the null model. Practical decisions also depend on the magnitude and consequences of an effect.",
  ["Two chances to reject","An analyst waits for the sign of z and then uses an upper or lower 5% test accordingly. This rule rejects whenever ~|z|>1.645~ approximately. Under a standard normal null, either tail can trigger rejection. Their total probability is about 10%, twice the stated level."]);
ask("Count both opportunities","A rule checks the sign first and uses a 5% tail in whichever direction the sample favours. The two tails are disjoint. What is the actual null rejection rate as a percentage? Enter just the number.",
  tail,start(7,1),10,"Count all outcomes that would trigger rejection before seeing a sample.",
  "A 5% upper tail and 5% lower tail each cause rejection.",
  "The total probability is ~0.05+0.05=0.10~, or 10%.");
ask("Restore the intended size","For a planned normal test for a change in either direction at 5%, what is the correct positive critical value to three decimal places?",
  tail,start(7,0),"1.960","Split the total level equally before looking up the entry.",
  "Each tail takes 0.025. The cumulative probability at the positive boundary is 0.975.",
  "The standard normal quantile is about 1.959964, which rounds to 1.960.","precision");
ask("Find a changed conclusion","A planned two-sided 5% normal test yields z = −1.8. An analyst proposes a lower 5% test after seeing the sign. What does the planned analysis say?",
  tail,start(1,0),"Insufficient evidence of a change at 5%","Use the rejection region fixed by the research question.",
  "The magnitude 1.8 is below the two-sided cut of 1.960.",
  "The planned test does not reject. A later one-sided comparison cannot be reported as the original 5% decision.",
  ["Reject because −1.8 is below −1.645","Insufficient evidence of a change at 5%","The null is certain","The p-value is negative"]);
ask("Choose the parameter in a report","Two independent groups have been compared to test whether the mean output of A exceeds that of B by more than 4 units. Which alternative belongs in the report?",
  tail,start(8,0),"Population mean A minus population mean B exceeds 4","Keep the improvement threshold and refer to the underlying populations.",
  "The improvement is defined by ~\\mu_A-\\mu_B~. The boundary of the claim is 4.",
  "Use ~H_1:\\mu_A-\\mu_B>4~. The observed sample gap provides evidence for this claim.",
  ["The sample gap is exactly 4","The population gap is positive","Population mean A minus population mean B exceeds 4","The two population variances differ"]);
ask("Evaluate evidence in context","A properly designed upper test gives p = 0.031. Which statement communicates the strength of evidence correctly?",
  tail,start(7,0),"Evidence at 5% but insufficient evidence at 1%","Compare the number with the prespecified levels.",
  "The observed probability 0.031 lies below 0.05 and above 0.01.",
  "Reject at 5% and do not reject at 1%. This probability is calculated under the null, rather than being a probability assigned to the hypothesis.",
  ["The null has probability 0.031","Evidence at 5% but insufficient evidence at 1%","The effect is certainly large","The null is false with probability 0.969"]);
ask("Avoid overclaiming","A process comparison gives p = 0.43 at the 5% level. A manager says the two population means are identical. Which response is justified?",
  tail,start(5,0),"The data provide insufficient evidence of a difference","Consider the precision of the study and what the test can establish.",
  "Since ~0.43>0.05~, the result does not reject equality.",
  "Many possible differences may fit imprecise data. A claim about equivalence would need a suitable margin and analysis.",
  ["The manager has proved equality","The data provide insufficient evidence of a difference","The p-value is the mean difference","The two variances must be equal"]);
ask("Check practical value","A well-powered comparison finds a difference of 0.02 units with a 95% interval [0.01, 0.03]. The smallest operationally useful improvement is 0.5 units. Which assessment fits the evidence?",
  tail,start(8,0),"The estimated gain is positive but far below the practical target","Compare the interval with zero and with the stated requirement.",
  "The interval lies above zero. Its upper endpoint 0.03 remains below 0.5.",
  "Statistical evidence of a positive difference does not by itself justify a change requiring a gain of 0.5.",
  ["The operational target has been met","The estimated gain is positive but far below the practical target","The difference must be negative","The change affects all units equally"]);

section("Defend a complete analysis",undefined,7,[28,29,30],
  "A sound justification identifies the unit, the population parameter, the sampling design, assumptions about spread and distribution, and the planned alternative. Show how these determine the statistic and reference law. Finish with a claim no stronger than the evidence permits.",
  ["An equipment comparison","Twelve independent technicians each use both tools in a randomised order. Define D as time using the new tool minus time using the old tool. If differences are normal, use a paired t statistic on 11 degrees of freedom. To test for a reduction use ~H_0:\\mu_D=0~ against ~H_1:\\mu_D<0~. A comparison for two independent groups would lose the technician link."]);
ask("Exit · defend the test","Six independent operators each try two devices. Differences in time, new minus old, are normally distributed with unknown variance. Which method tests for a reduction in mean time?",
  pairs,start(0,0),"Lower-tailed paired t-test","A shorter new time gives a negative change.",
  "Each operator provides one linked pair. There are six independent differences.",
  "The population mean difference is tested against zero using a lower tail and the t law on row 5.",
  ["Two-sided independent z-test","Upper-tailed pooled t-test","Lower-tailed paired t-test","One-sample z-test with known variance"]);
ask("Exit · compute from changes","For six paired time changes the sample mean is −2.25 seconds and the unbiased variance estimate is 6 square seconds. Find the statistic for zero mean change.",
  choice,start(5,2),"-9/4","Treat the changes as one sample.",
  "The estimated standard error is ~\\sqrt{6/6}=1~ second.",
  "The signed statistic is ~(-2.25-0)/1=-2.25~. Its magnitude is 2.25.");
ask("Exit · apply the planned direction","A reduction was the prespecified alternative for six paired normal changes. The statistic is −2.25 on row 5. The upper 5% and 2.5% entries are 2.015 and 2.571. What is the 5% conclusion?",
  choice,start(5,2),"Evidence of a reduction in population mean time","The investigation prespecified a lower tail. Choose the corresponding one-tail entry.",
  "Reflect the one-tail upper entry to obtain the boundary −2.015. The observed statistic is smaller.",
  "Reject at 5%. There is evidence of reduced mean time. The two-sided cut of 2.571 would address a different question.",
  ["Insufficient evidence because the magnitude is below 2.571","Evidence of an increase","Evidence of a reduction in population mean time","Every operator will improve"]);

export const fsChooseTestDeck=assemble(advancedLessons.find(l=>l.id==="fsChooseTest")!,groups,cards,{model:choice,seed:start(4,0)},{
  hook:"One calculation gives a statistic near 2.83. Another gives 0.45 for the very same readings. Which details of the study decide which one makes sense?",
  objective:"Select a defensible test for means and evaluate the effect of lost pairing, unjustified pooling, sample imbalance and an unplanned tail.",
  success:"I can justify my reference law and identify an invalid analysis even when its numerical result appears plausible.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Test selection and evaluation",
  homework:"Ten independently sampled drivers each complete two routes in randomised order. Normal paired differences A minus B have mean −1.8 minutes and sample standard deviation 3 minutes. Choose the test and state the hypotheses for a shorter mean time on A. Calculate the statistic. Use the upper row 9 entries 1.833 and 2.262 to compare the planned lower 5% test with a two-sided 5% test.",
  examples,notes:[
    ["Parameter","Identify the population quantity and the proposed difference."],
    ["Link","Use the actual observation units to decide whether samples are paired."],
    ["Spread","Justify any common variance and distinguish known from estimated spread."],
    ["Sample size","Check the contribution of each group to an approximation."],
    ["Direction","Count every rejection outcome permitted by the planned decision rule."]
  ]
});
