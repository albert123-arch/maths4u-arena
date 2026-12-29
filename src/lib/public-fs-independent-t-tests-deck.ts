import {advancedLessons} from "./public-advanced-lessons";
import type {FSIndependentTModel} from "./public-fs-independent-t-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSIndependentTModel>();
const order="fsContrastOrder",budget="fsAllocateSamples",test="fsPooledTails",target="fsThresholdGap",evidence="fsGapDecision";
const start=(...v:number[])=>[...v,0];

section("Choose a contrast and a design",undefined,10,[1,2,4],
  "Take two independent random samples from normal populations with a common unknown variance. Define the difference in a stated order, for example ~\\Delta=\\mu_A-\\mu_B~. State ~H_0:\\Delta=\\delta_0~ and choose the alternative before looking at the sample results. For a test of equal means, ~\\delta_0=0~. A matched study needs a different analysis.",
  ["A shorter build time","Different randomly selected machines run software A and software B. Smaller times are better. Define ~\\Delta=\\mu_A-\\mu_B~ in seconds. To find evidence that A is faster, test ~H_0:\\Delta=0~ against ~H_1:\\Delta<0~. Sample means 16 and 20 seconds give an observed gap of −4 seconds."]);
ask("Distinguish independent groups","Which design could support an independent pooled t-test of two mean scores, assuming normal populations with a common unknown variance?",
  order,start(6,0),"Disjoint random groups each try one method","Find the unit that supplies each score.",
  "An independent test requires one group’s observations to be independent of the other group’s observations.",
  "Disjoint independent samples meet that condition when each person contributes only one score and participants are sampled independently.",
  ["Each pupil tries both methods","Disjoint random groups each try one method","Every observation is copied into both groups","Twins are deliberately matched across groups"]);
ask("Preserve a direction","A study asks whether the population mean yield under A exceeds that under B. Let ~\\Delta=\\mu_A-\\mu_B~. Which alternative expresses the claim?",
  order,start(5,0),"Δ > 0","Subtract B from each side of the proposed inequality.",
  "The research question is ~\\mu_A>\\mu_B~. Subtracting the same value preserves the sign.",
  "Use ~H_1:\\Delta>0~ and the upper tail.",
  ["Δ < 0","Δ = 0","Δ > 0","Δ ≠ 0"]);
ask("Reverse the subtraction","Mean outputs are 23 for A and 20 for B. The analyst uses B minus A throughout. Calculate the observed difference with that convention.",
  order,start(7,1),-3,"Follow the order specified by the analyst.",
  "The first term is the mean of B, which is 20.",
  "The gap is ~20-23=-3~. A claim that A yields more would now use a lower tail.");
ask("Write a nonzero null","The claim is that the population mean lifetime of A exceeds that of B by more than 2 hours. For ~\\Delta=\\mu_A-\\mu_B~, which pair uses the boundary of that claim as the null?",
  order,start(8,0),"H₀: Δ = 2, H₁: Δ > 2","Identify exactly how large the improvement must be.",
  "Any positive difference is weaker than the stated requirement. A gap of exactly two hours is the boundary.",
  "Test ~H_0:\\Delta=2~ against ~H_1:\\Delta>2~.",
  ["H₀: Δ = 0, H₁: Δ > 0","H₀: Δ = 2, H₁: Δ > 2","H₀: Δ = 2, H₁: Δ < 2","H₀: Δ = 0, H₁: Δ ≠ 2"]);
ask("Check the model first","Two small independent samples come from normal populations known to have very different variances. What prevents an exact pooled t analysis?",
  order,start(3,0),"The common variance assumption fails","Review what the two sample variances must estimate.",
  "The pooled estimate is designed to estimate one shared population variance.",
  "Here the spreads are known to differ. The usual pooled standard error and its exact t law lack the required justification.",
  ["The sample means might differ","The observations are independent","The common variance assumption fails","The null difference could be zero"]);

section("Estimate the uncertainty of a difference",undefined,10,[6,7,9,10],
  "For independent sample means, the variance of their difference is the sum of their variances. Estimate the common population variance by ~s_p^2=((n_A-1)s_A^2+(n_B-1)s_B^2)/(n_A+n_B-2)~. The estimated standard error of the difference is ~s_p\\sqrt{1/n_A+1/n_B}~. Use unbiased sample variances in the weighted sum.",
  ["A balanced design","Two independent samples of size 6 have unbiased variance estimates 2 and 4. Their within sums are 10 and 20. Thus ~s_p^2=30/10=3~. The estimated variance of the difference is ~3(1/6+1/6)=1~, so the estimated standard error is 1."]);
ask("Add the two variance contributions","Independent samples of sizes 4 and 8 give pooled variance 4. Calculate the estimated variance of the difference of means.",
  budget,start(2,0),"3/2","The variable asked for has squared units.",
  "A contributes ~4/4=1~ and B contributes ~4/8=1/2~.",
  "Independence makes the covariance zero. The estimated variance is ~1+1/2=3/2~.");
ask("Convert variance into an error","Take sizes 4 and 8 and a pooled standard deviation of 2. Find the estimated standard error of the difference to three decimal places.",
  budget,start(2,0),"1.225","Calculate the variance first and take its positive square root.",
  "The variance estimate is ~2^2(1/4+1/8)=1.5~.",
  "Thus ~\\mathrm{SE}=\\sqrt{1.5}=1.224744\\ldots~, giving 1.225.","precision");
ask("Explain the addition","Why do the variance contributions add when one independent sample mean is subtracted from another?",
  budget,start(3,0),"The coefficient −1 is squared and the covariance is zero","Apply the variance rule to a linear combination.",
  "The variance term for B contains ~(-1)^2=1~.",
  "Independence removes the covariance term. Both remaining variance terms are positive for populations with positive spread.",
  ["Their means are equal","Subtraction halves each variance","The coefficient −1 is squared and the covariance is zero","The group sizes must agree"]);
ask("Allocate twelve observations","Use the allocation model with pooled standard deviation held at 2. Twelve observations are available, at least two per group. How many should go to A to minimise the standard error?",
  budget,start(4,0),6,"Write the sum of reciprocals as a single fraction.",
  "Write ~n_A=k~. Then ~1/k+1/(12-k)=12/(k(12-k))~.",
  "The denominator is ~36-(k-6)^2~, largest at 6. A balanced allocation minimises uncertainty.");
ask("Recover a pooled variance","Samples of sizes 5 and 7 have unbiased variances 2 and 7. Find the pooled estimate of the common population variance.",
  budget,start(3,0),5,"Use the degrees of freedom of each group.",
  "The corrected sums are ~4(2)=8~ and ~6(7)=42~.",
  "The total is 50 over ten degrees of freedom. Hence ~s_p^2=5~.");

section("Test for equality of the means",undefined,11,[11,12,14,15],
  "Under ~H_0:\\Delta=0~ the statistic is ~t=(\\bar x_A-\\bar x_B)/\\mathrm{SE}~. Use ~\\nu=n_A+n_B-2~ degrees of freedom. A two-sided 5% test rejects for ~|t|~ beyond the positive entry in cumulative column 0.975. For a directional test use the specified signed tail.",
  ["A difference in tensile strength","Two independent normal samples each contain eight fibres. Assume a common variance. The observed means are 53 and 50 N and the variance estimates are 2 and 6. The pooled variance is 4 and the standard error is 1 N. For equality against a difference, ~|t|=3>2.145~ on row 14. At 5% there is evidence that the mean strengths differ."]);
ask("Find the reference row","Eight independent readings from each of two normal populations with common unknown variance are compared. Which t-table row is needed?",
  test,start(7,0),14,"The two group means are both fitted.",
  "Each sample has seven degrees of freedom for estimating variance.",
  "Pooling gives ~7+7=14~ degrees of freedom.");
ask("Compute a signed statistic","Independent groups of size 8 have means 48 and 50 and unbiased variances 2 and 6 respectively. Assume equal population variances. Test the first mean minus the second against zero. Calculate t.",
  test,start(2,0),-2,"Equal sizes give the two variance estimates equal weights.",
  "The pooled variance is ~4~ and the estimated standard error is ~\\sqrt{4(1/8+1/8)}=1~.",
  "The statistic is ~(48-50)/1=-2~.");
ask("Retain precision until the decision","An independent two-sample test gives ~t=2.140~ with 14 degrees of freedom. The 5% two-sided critical magnitude is 2.145. Which conclusion follows?",
  test,start(6,0),"Do not reject at 5%","Compare the values before rounding them to one decimal place.",
  "The statistic is 0.005 below the positive critical value.",
  "It falls inside the central region. The evidence of a difference is insufficient at 5%.",
  ["Reject at 5%","Equality has been proved","Do not reject at 5%","Use the upper 5% tail instead"]);
ask("Change only the spread","Two samples of eight give a mean gap of 3 and sample variances 2 and 14. Under the common variance model, find the statistic for zero difference to three decimal places.",
  test,start(7,1),"2.121","Use the new pooled estimate before standardising.",
  "The pooled variance is ~8~ and the estimated standard error is ~\\sqrt{8(1/8+1/8)}=\\sqrt2~.",
  "The statistic is ~3/\\sqrt2=2.121320\\ldots~, just below 2.145.","precision");
ask("Explain a changed verdict","For a fixed gap of 3, the two-sided 5% test on row 14 uses a critical magnitude of 2.145. The original SE is 1. After correcting a spread estimate the SE is ~\\sqrt2~. Which verdict is right?",
  test,start(7,0),"Reject only with the original SE","Compare the same numerator with two different denominators.",
  "The original statistic 3 exceeds 2.145. The corrected statistic is about 2.121.",
  "Only the original value is in the rejection region. The corrected data provide insufficient evidence at 5%.",
  ["Reject in both cases","Reject only with the corrected SE","Reject only with the original SE","Neither rejects"]);

section("Test a specified margin",undefined,10,[16,17,19],
  "For ~H_0:\\Delta=\\delta_0~ subtract the target from the sample gap. Calculate ~t=((\\bar x_A-\\bar x_B)-\\delta_0)/\\mathrm{SE}~. A positive statistic means that the observed difference exceeds the stated margin. The margin and sample gap must use the same units and order.",
  ["A minimum improvement","An engineer tests ~H_1:\\mu_A-\\mu_B>2~ against equality at 2. With a gap of 3.5 and SE of 1, the statistic is ~3.5-2=1.5~. The upper 5% entry on row 14 is 1.761. There is insufficient evidence of an improvement greater than two units."]);
ask("Subtract the margin","Mean lifetimes are 34 and 31 hours. The claim concerns an improvement greater than 2 hours for A. With SE of 1 hour, find the statistic at the boundary of the claim.",
  target,start(6,0),1,"Subtract B first and then subtract the required improvement.",
  "The observed gap is ~34-31=3~ hours. The excess over the hypothesised gap is ~3-2=1~ hour.",
  "The statistic is ~1/1=1~.");
ask("Distinguish two research questions","The observed gap is 3 units with SE of 1. The one-sided 5% critical value is 1.761. Which planned test rejects, an improvement above 0 or an improvement above 2?",
  target,start(6,0),"Only the improvement above zero","Compute both standardised excesses.",
  "Against zero the statistic is 3. Against a margin of two it is 1.",
  "Only 3 exceeds 1.761. There is evidence of an improvement but insufficient evidence that it exceeds two units.",
  ["Both tests","Only the improvement above zero","Only the improvement above two","Neither test"]);
ask("Translate a critical value","An upper test uses a reference gap of 2 and observed SE of 1. The critical t is 1.761. Using that rounded entry, find the corresponding critical observed gap.",
  target,start(7,0),"3.761","Solve the standardisation equation for the gap.",
  "Write the observed gap as g. At the boundary ~g-2=1.761~.",
  "Add the target back to get ~g=3.761~.");
ask("Reverse a nonzero comparison","The planned study tests ~\\mu_A-\\mu_B>2~. A report uses B minus A. Which alternative and reference value must it show?",
  order,start(7,1),"B − A < −2, with reference −2","Negate both sides of the comparison.",
  "Multiplication by −1 reverses the inequality and changes the sign of the margin.",
  "The equivalent alternative is ~\\mu_B-\\mu_A<-2~. The boundary is −2.",
  ["B − A > 2, with reference 2","B − A < 2, with reference 2","B − A > −2, with reference −2","B − A < −2, with reference −2"]);
ask("Handle a negative target","A team uses the gap A minus B and tests against a target of −4 minutes. Its observed gap is −5.5 minutes and its SE is 0.75 minutes. Find the signed statistic.",
  target,start(0,3),-2,"Subtract a negative quantity by adding its opposite.",
  "The excess over the target is ~-5.5-(-4)=-1.5~ minutes.",
  "Divide by 0.75 to obtain ~t=-2~. The observed gap is more negative than the target.");

section("Use the appropriate tail area",undefined,12,[21,22,24,26],
  "Choose the tail using the planned alternative. For a lower test use the probability at or below the observed statistic. For an upper test use the probability at or above it. A two-sided test doubles the upper area beyond the absolute statistic. Report the population difference in its original context.",
  ["A reduction in wear","Two independent samples of size 6 give an A minus B gap of −1.9 and a pooled variance of 3. Assume normal populations with equal variance. Test equality against lower mean wear under A. Then SE is 1 and ~t=-1.9~ on row 10. The lower p-value is about 0.04331, giving evidence of lower wear at 5%. A planned two-sided test would have p about 0.08662."]);
ask("Select a cumulative probability","For a planned fall in A relative to B the statistic is −1.5 on row 10. The cumulative probability at +1.5 is 0.91775. Using this entry, find the lower p-value.",
  evidence,start(2,0),"0.08225","Reflect the given probability across zero.",
  "The lower area at −1.5 equals the upper area at +1.5.",
  "Subtract from one to obtain ~1-0.91775=0.08225~.");
ask("Count equally distant outcomes","An observed statistic of −2.25 on row 10 has lower area 0.02409. Use this rounded value to calculate the two-sided p-value.",
  evidence,start(1,1),"0.04818","Include the opposite tail.",
  "By symmetry the area above +2.25 is also 0.02409.",
  "The combined area is ~2(0.02409)=0.04818~.");
ask("State a two-sided conclusion","A two-sided test of equal mean fuel use gives p = 0.04818. Which statement is justified?",
  evidence,start(1,1),"Evidence of a difference at 5% but insufficient evidence at 1%","Locate the p-value between the two levels.",
  "The observed p-value is below 0.05 and above 0.01.",
  "The test rejects equality at 5% only. It does not specify how large a difference would be useful.",
  ["No evidence at 5%","Evidence of a difference at 5% but insufficient evidence at 1%","The probability of equal means is 0.04818","Proof of a difference at 1%"]);
ask("Inspect a surprising sign","The planned alternative is ~\\mu_A<\\mu_B~. A minus B gives ~t=1.5~ on row 10. The cumulative probability at 1.5 is 0.91775. What p-value must be used with this table entry?",
  evidence,start(6,0),"0.91775","The tail is chosen before observing the sign.",
  "A planned reduction uses the probability below the observed statistic.",
  "That area is 0.91775. The positive gap points in the opposite direction from the claim.");
ask("Separate significance from size","A test finds evidence of a difference in mean cutting time. What additional information is needed to judge its practical value?",
  evidence,start(0,1),"The size and uncertainty of the time saving relative to operating needs","Consider the decision the workshop must make.",
  "A p-value concerns compatibility with the null model. A small time difference may be detectable but unhelpful.",
  "Compare the estimated saving and its uncertainty with the cost and time thresholds that matter.",
  ["Only the table row","The sign of the pooled variance","The size and uncertainty of the time saving relative to operating needs","Only whether both sample sizes are even"]);
ask("Apply unequal sample sizes","Independent normal groups have sizes 6 and 12, with common variance estimated as 4. The observed mean gap is −2.4. Calculate the statistic for testing equal means.",
  evidence,start(1,0),"-2.4","Add reciprocals before multiplying by the variance.",
  "The estimated variance of the difference is ~4(1/6+1/12)=1~.",
  "The standard error is 1, giving ~t=-2.4~ on ~6+12-2=16~ degrees of freedom.");
ask("Review an apparently matched design","Two independent groups each contain ten people. A colleague sorts each list of scores from low to high and matches equal ranks for a paired test. Which objection applies?",
  order,start(6,1),"The ranking creates no genuine observational pairs","A real pairing arises from the way the data were collected.",
  "Sorting by outcomes aligns values that were observed on unrelated participants.",
  "An independent comparison is appropriate under the stated sampling design. Sorting cannot supply the missing link between individuals.",
  ["The first list must be longer","The ranking creates no genuine observational pairs","A paired test requires unequal sample sizes","Sorting changes both sample means"]);

section("Complete a margin test from raw data",undefined,7,[28,29,30],
  "State the population difference and target, reconstruct the pooled variance, evaluate the standard error, compare the signed result with the correct table entry and finish in the original units. Retain enough working for the choice of test to be checked.",
  ["Output from two lines","Line A has four readings with mean 27 and corrected sum 12. B has eight with mean 23 and corrected sum 28. Assume independent normal samples with common variance. For an improvement above 2, ~s_p^2=40/10=4~ and ~t=(4-2)/\\sqrt{1.5}=1.633~. Row 10 has upper 5% cut 1.812. The data give insufficient evidence that the improvement exceeds 2."]);
ask("Exit · calculate the pooled spread","Two independent samples of five battery lifetimes in hours are A = 30, 31, 32, 33, 34 and B = 27, 28, 29, 30, 31. Assuming normal populations of equal variance, calculate the pooled variance.",
  budget,start(4,0),"5/2","Work around the separate means of 32 and 29.",
  "Both groups have deviations −2, −1, 0, 1, 2 and each contributes a corrected sum of 10.",
  "The pooled variance estimate is ~20/(5+5-2)=2.5~ square hours.");
ask("Exit · test an extra hour","Two independent samples of five batteries give means 32 and 29 hours and pooled variance 2.5 square hours. The study asks whether the first population mean exceeds the second by more than one hour. Find the statistic.",
  target,start(6,2),2,"Subtract one hour from the observed difference before standardising.",
  "The variance of the difference is estimated by ~2.5(1/5+1/5)=1~. Thus SE is one hour.",
  "At the boundary ~\\Delta=1~, the statistic is ~((32-29)-1)/1=2~.");
ask("Exit · interpret the margin","A test of ~H_0:\\mu_A-\\mu_B=1~ against ~H_1:\\mu_A-\\mu_B>1~ gives ~t=2~ on row 8. Columns 0.95 and 0.975 give 1.860 and 2.306. What is the 5% conclusion about mean battery lifetime?",
  target,start(6,2),"Evidence that A lasts more than one hour longer on average","Use the planned right tail.",
  "The right tail has area 0.05 under the null, so use column 0.95. The statistic 2 exceeds 1.860.",
  "There is sufficient evidence at 5% that the population mean lifetime for A exceeds that for B by more than one hour.",
  ["Insufficient evidence because 2 is below 2.306","Evidence that A lasts more than one hour longer on average","Every A battery lasts longer than every B battery","The true improvement equals exactly two hours"]);

export const fsIndependentTDeck=assemble(advancedLessons.find(l=>l.id==="fsIndependentT")!,groups,cards,{model:order,seed:start(6,0)},{
  hook:"A new battery lasts three hours longer on average in a sample. Is that enough to show the true gain exceeds two hours?",
  objective:"Choose and carry out a pooled two-sample t-test for an independent comparison with a zero or nonzero reference gap.",
  success:"I can justify pooling, keep a consistent subtraction order and explain what the evidence says about the required improvement.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Independent two-sample t-tests",
  homework:"Independent normal samples with common unknown variance give A of size 6 with mean 19 and corrected sum 10, and B of size 6 with mean 16.8 and corrected sum 20. Estimate the pooled variance and SE. Test for a positive A minus B difference at 5% using 1.812. Repeat for an improvement greater than 1 and compare conclusions.",
  examples,notes:[
    ["Design","Check independence, normality and a common population variance."],
    ["Order","Keep the same signed gap in the hypotheses and statistic."],
    ["Uncertainty","Add both variance contributions before taking the root."],
    ["Target","Subtract the stated margin before dividing by the standard error."],
    ["Decision","Use the planned tail and explain the result in context."]
  ]
});
