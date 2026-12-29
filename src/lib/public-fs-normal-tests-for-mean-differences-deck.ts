import {advancedLessons} from "./public-advanced-lessons";
import type {FSNormalDifferenceModel} from "./public-fs-normal-tests-for-mean-differences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSNormalDifferenceModel>();
const sampling="fsGapSampling",allocation="fsKnownAllocation",exact="fsNormalTarget",large="fsSeparateEstimates",levels="fsNormalLevels";
const start=(...v:number[])=>[...v,0];

section("Describe a difference of two means",undefined,10,[1,2,4],
  "Let ~G=\\bar X_A-\\bar X_B~ for two independent random samples and ~\\Delta=\\mu_A-\\mu_B~. Then ~\\mathrm E(G)=\\Delta~ and ~\\mathrm{Var}(G)=\\sigma_A^2/n_A+\\sigma_B^2/n_B~. The second parameter of ~\\mathrm N(\\Delta,V)~ is a variance. With normal populations and known variances, the standardised difference has an exact normal law even for small samples.",
  ["Temperature sensors","Independent normal sensor errors have means 3 and 1 and known variances 9 and 16. Take 9 readings from A and 16 from B. The mean error difference has expectation ~3-1=2~ and variance ~9/9+16/16=2~. Therefore ~G\\sim\\mathrm N(2,2)~ and its standard error is ~\\sqrt2~."]);
ask("Identify the random quantity","Two independent samples estimate the difference in population mean lengths, A minus B. Which quantity varies each time we repeat the sampling?",
  sampling,start(4,0),"The difference of the two sample means","Separate a fixed population parameter from its estimate.",
  "The population means are fixed under the model. New independent samples usually have new sample means.",
  "Their difference G is random and has expectation ~\\mu_A-\\mu_B~.",
  ["The stipulated null difference","The difference of the two sample means","The chosen significance level","The known population variances"]);
ask("Write an exact normal law","Independent normal samples have sizes 9 and 16 and known population variances 9 and 16. Under a null A minus B difference of −2, give the mean and variance of G in that order.",
  sampling,start(2,0),[-2,2],"Use the stipulated difference as the centre.",
  "The mean of G is −2. Independence gives variance ~9/9+16/16=2~.",
  "The sampling law is ~\\mathrm N(-2,2)~. The standard deviation is ~\\sqrt2~.","ordered");
ask("Keep the contribution from A","Population variances are 9 and 16. Independent sample sizes are 9 and 64. Find the variance of the difference of sample means.",
  sampling,start(4,1),"5/4","Divide each variance by its own sample size.",
  "The contributions are ~9/9=1~ and ~16/64=1/4~.",
  "They add to ~5/4~. Increasing B’s sample size has left A’s contribution unchanged.");
ask("Recognise an exact test","Two independent samples of sizes 5 and 7 come from normal populations with known unequal variances. Which reference is appropriate for testing a difference of means?",
  sampling,start(5,0),"An exact standard normal reference","Check what is known before focusing on sample size.",
  "Each sample mean is exactly normal. Their independent difference is also normal with known variance.",
  "Subtracting the null difference and dividing by the known standard error gives the standard normal law.",
  ["A paired t reference on row 4","A pooled t reference on row 10","An exact standard normal reference","No test because the samples are small"]);
ask("Explain the role of independence","An analyst applies the independent variance sum to readings collected in pairs from the same units. Which term may be missing?",
  sampling,start(3,1),"Minus twice the covariance of the sample means","Expand the variance of a difference before simplifying.",
  "For random quantities U and V, ~\\mathrm{Var}(U-V)=\\mathrm{Var}(U)+\\mathrm{Var}(V)-2\\mathrm{Cov}(U,V)~.",
  "Independence would remove the last term. Within-pair dependence can make it important.",
  ["The product of the two means","Minus twice the covariance of the sample means","The sum of the sample sizes","Twice the significance level"]);

section("Measure precision and allocate observations",undefined,10,[6,7,9,10],
  "The standard error is the positive square root of the variance of G. Keep each population standard deviation with its own group and square it before dividing by the group size. With a fixed total number of readings, a group with more variation may need more observations.",
  ["Compare two designs","For population standard deviations 6 and 10, an equal split of 160 gives variance ~36/80+100/80=1.7~. Allocating 60 to A and 100 to B gives ~36/60+100/100=1.6~. With equal costs, the second allocation estimates the difference more precisely."]);
ask("Square the spreads","Independent groups have known population standard deviations of 6 and 10 and sample sizes 80 and 80. Find the variance of the estimated mean gap.",
  allocation,start(6,0),"1.7","Square both standard deviations first.",
  "The contributions are ~6^2/80=0.45~ and ~10^2/80=1.25~.",
  "The variance is ~0.45+1.25=1.70~.");
ask("Report a standard error","Known population standard deviations are 6 and 10. Independent groups have sample sizes 60 and 100. Calculate the standard error of the mean difference to three decimal places.",
  allocation,start(4,0),"1.265","Add the variance contributions before taking a root.",
  "The variance is ~36/60+100/100=1.6~.",
  "Taking the square root gives ~1.264911\\ldots~, so report 1.265.","precision");
ask("Investigate the minimum","In the allocation lab use population standard deviations 6 and 10. Among the displayed designs with total size 160, which size for A gives the smallest standard error?",
  allocation,start(4,0),60,"Compare near the lowest point of the curve.",
  "For A sizes 50, 60 and 70 the variances are about 1.6291, 1.6000 and 1.6254. The other displayed values are larger.",
  "The minimum occurs at 60. Equivalently, allocate the readings in the ratio of the standard deviations, ~6:10~.");
ask("Use equal spreads instead","The populations now both have standard deviation 6. Keep 160 independent observations at equal cost. How many observations should be allocated to B to minimise variance?",
  allocation,start(6,1),80,"Use symmetry and the fixed total.",
  "If B has size k, the variance is ~36(160)/(k(160-k))~.",
  "The denominator ~80^2-(k-80)^2~ is largest at 80. Equal allocation is optimal here.");
ask("Determine a limiting precision","A has known standard deviation 6 and remains at size 36. B has a fixed finite population variance but its sample size grows without bound. What limiting standard error is approached?",
  allocation,start(7,0),1,"The contribution from B tends to zero.",
  "A continues to contribute ~6^2/36=1~ to the variance.",
  "The limiting standard error is ~\\sqrt{1+0}=1~. Increasing B alone cannot remove uncertainty about A.");

section("Use known variances and a specified target",undefined,11,[11,12,14,15],
  "For ~H_0:\\Delta=\\delta_0~, standardise using ~z=(g-\\delta_0)/\\mathrm{SE}~, where g is the observed A minus B difference. Choose a tail from the planned alternative. The two-sided 5% region uses the boundaries ~\\pm1.960~. A one-sided 5% boundary has magnitude about 1.645.",
  ["A departure from a promised advantage","A and B have independent normal samples of sizes 8 and 18 with known variances 4 and 9. The SE is ~\\sqrt{4/8+9/18}=1~. To test a promised gap of 1 against a difference in either direction, an observed gap of 3 gives ~z=(3-1)/1=2~. Since ~2>1.960~, reject at 5%."]);
ask("Form the known-variance denominator","Two independent groups have n = 8 and 18. Their known population standard deviations are 2 and 3. Find the standard error of their mean difference.",
  exact,start(7,0),1,"The group sizes need not match.",
  "The two variance contributions are ~4/8=1/2~ and ~9/18=1/2~.",
  "Their sum is 1, so the standard error is 1.");
ask("Keep the reference sign","Sample means are 22.5 and 24. A planned test uses A minus B with a null difference of 1 and known standard error 1. Calculate z.",
  exact,start(2,1),"-5/2","First write down the signed sample gap.",
  "The gap is ~22.5-24=-1.5~. The hypothesised gap is positive.",
  "Thus ~z=(-1.5-1)/1=-2.5~.");
ask("Find the two boundary gaps","A two-sided 5% normal test concerns a mean gap of 1 with known SE of 1. Use critical values ±1.960. Give the lower and upper boundary gaps in increasing order.",
  exact,start(7,1),["-0.96","2.96"],"Translate back to the observed gap scale.",
  "At either boundary, ~(g-1)/1=\\pm1.960~.",
  "Therefore ~g=1\\pm1.960~, giving −0.96 and 2.96.","ordered");
ask("Compare two null statements","An observed gap of 2.25 has known standard error 1. Which two-sided null is rejected at 5% with critical magnitude 1.960, a difference of 0 or a difference of 1?",
  exact,start(7,0),"Only a difference of zero","Standardise about both proposed centres.",
  "For the zero null, z = 2.25. For the one-unit null, z = 1.25.",
  "Only the first magnitude exceeds 1.960. The tests concern distinct claims.",
  ["Only a difference of zero","Only a difference of one","Both differences","Neither difference"]);
ask("Test a decrease in duration","An independent normal comparison of A minus B gives a gap of −0.9 minutes with known SE of 0.5 minutes. Test equality against a lower mean for A. Calculate z.",
  exact,start(3,0),"-9/5","Use zero as the reference difference.",
  "The numerator is ~-0.9-0=-0.9~.",
  "The standardised result is ~-0.9/0.5=-1.8~. It is inside the lower 5% critical region because ~-1.8<-1.645~.");

section("Use a normal approximation with estimated variances",undefined,10,[16,17,19],
  "For two independent sufficiently large random samples from populations with finite variance, the central limit theorem can justify an approximate normal comparison. Estimate the variance by ~s_A^2/n_A+s_B^2/n_B~. Use separate unbiased estimates. Assess each sample size and the shape of its population. A large combined size alone is insufficient.",
  ["Late arrivals","Independent samples have sizes 64 and 100 with unbiased variance estimates 16 and 75. The estimated standard error is ~\\sqrt{16/64+75/100}=1~ minute. If the mean gap is 1.5 minutes, ~z=1.5~ for equality. The approximate upper probability is 0.06681. There is insufficient evidence of a positive gap at 5%."]);
ask("Choose the approximate model","Two large independent random samples from moderately skewed populations with finite variances have different estimated spreads. How should the standard error of the difference be estimated for a large-sample normal test?",
  large,start(7,0),"Use each variance estimate with its own sample size","Look for a method that allows different population variances.",
  "For each mean, estimate its variance by dividing that group’s unbiased variance estimate by its sample size.",
  "Add these two contributions and take their square root. There is no requirement here for a common variance.",
  ["Use the smaller standard deviation only","Subtract the two sample variances","Use each variance estimate with its own sample size","Force both groups to have the same variance"]);
ask("Compute from corrected sums","Independent samples have sizes 64 and 100. Their corrected sums of squares are 1008 and 7425. Calculate the estimated standard error of their mean difference using separate variance estimates.",
  large,start(6,0),1,"Recover unbiased variance estimates using 63 and 99.",
  "The estimates are ~1008/63=16~ and ~7425/99=75~.",
  "The estimated standard error is ~\\sqrt{16/64+75/100}=\\sqrt1=1~.");
ask("Change both sizes","The original estimated standard error is 1. Both sample sizes are multiplied by four, while each unbiased variance estimate stays unchanged. What is the new estimated standard error?",
  large,start(6,1),"1/2","Distinguish the variance from its root.",
  "Each variance contribution falls to one quarter, so their sum becomes 0.25.",
  "The new standard error estimate is ~\\sqrt{0.25}=0.5~.");
ask("Make an approximate decision","Two sufficiently large independent samples give a mean gap of 1 with estimated SE 0.5. Test equality against a positive population gap using the normal approximation. Which decision follows at 5% with upper cut 1.645?",
  large,start(6,1),"Evidence of a positive population gap","Calculate z for a reference gap of zero.",
  "The standardised gap is ~1/0.5=2~.",
  "It exceeds 1.645. The approximate one-sided test supports a positive difference at 5%.",
  ["Proof that the gap equals 1","Evidence of a positive population gap","Evidence that every A value exceeds B","Insufficient evidence because 1 is below 1.645"]);
ask("Question an unbalanced design","One sample has size 600 and the other has size 4 from a strongly skewed population of unknown variance. Why is a routine large-sample normal test doubtful?",
  large,start(5,0),"The smaller mean and its uncertainty may be poorly approximated","Inspect the two sources of uncertainty separately.",
  "The central limit theorem may give a good approximation for the first mean. Four strongly skewed readings give little support for the same approximation for the second.",
  "The small group may also dominate the standard error. A combined total of 604 does not resolve either issue.",
  ["Both samples must have exactly 30 values","Unknown variance always prevents inference","The smaller mean and its uncertainty may be poorly approximated","The first mean must be zero"]);

section("Recover possible significance levels",undefined,12,[21,22,24,26],
  "For a fixed test, reject whenever the p-value is at most the significance level ~\\alpha~. The p-value is the smallest such level under this rule. A two-sided normal p-value is ~2\\Phi(-|z|)~. Keep probabilities and percentages on the same scale.",
  ["A result just short of 5%","For a two-sided result ~z=1.8~, the upper area is approximately 0.03593. Doubling gives p about 0.07186. This test rejects at 10% but does not reject at 5% or 1%. The observed sign alone cannot change a planned two-sided test into a one-sided one."]);
ask("Find a lower p-value","A planned lower test gives z = −1.8. The normal table gives ~\\Phi(1.8)=0.96407~. Using this entry, find the p-value.",
  levels,start(2,2),"0.03593","Reflect the positive value.",
  "The lower area at −1.8 equals the upper area at 1.8.",
  "The p-value is ~1-0.96407=0.03593~.");
ask("Compare three levels","A two-sided normal comparison yields z = 2.1. The upper area is 0.01786. At which of 1%, 5% and 10% does the test reject?",
  levels,start(7,1),"5% and 10% only","Count both tails before comparing levels.",
  "The two-sided probability is approximately ~2(0.01786)=0.03572~.",
  "It exceeds 0.01 but is below both 0.05 and 0.10. Only the two larger levels lead to rejection.",
  ["1% only","10% only","5% and 10% only","All three levels"]);
ask("Express the threshold in per cent","An analyst reports an upper p-value of 0.01786. Using this reported value, give the smallest significance level for rejection as a percentage. Enter just the number.",
  levels,start(7,0),"1.786","Convert the probability to a percentage.",
  "At the threshold ~\\alpha=p=0.01786~.",
  "Multiply by 100 to obtain 1.786%.");
ask("Infer a range for p","A test rejects at 10% but does not reject at 5%. With rejection for ~p\\le\\alpha~, which interval must contain the p-value?",
  levels,start(6,1),"0.05 < p ≤ 0.10","Translate each decision into one inequality.",
  "Rejection at 10% requires ~p\\le0.10~. Failure to reject at 5% requires ~p>0.05~.",
  "Combining these gives ~0.05<p\\le0.10~.",
  ["0 ≤ p ≤ 0.05","0.05 < p ≤ 0.10","0.05 ≤ p < 0.10","0.10 < p ≤ 1"]);
ask("Use the planned upper tail","An upper test gives z = −2.1. A normal table gives ~\\Phi(2.1)=0.98214~. Using this entry, find the upper p-value.",
  levels,start(1,0),"0.98214","A negative result is in the opposite direction from the alternative.",
  "The probability required is ~\\mathrm P(Z\\ge-2.1)~.",
  "By symmetry this is ~\\Phi(2.1)=0.98214~. There is little support for a positive gap.");
ask("Test at one per cent","A planned two-sided normal comparison gives ~z=-2.6~. The lower area is 0.00466. Using the stated area, find the two-sided p-value.",
  levels,start(0,1),"0.00932","The second tail has the same probability.",
  "The event is a statistic at least 2.6 in magnitude in either direction.",
  "This gives ~2(0.00466)=0.00932~, below 0.01.");
ask("Separate reliability from importance","Two large samples give a very small p-value for a difference of 0.03 seconds in processing time. What else is needed before recommending an expensive change?",
  levels,start(8,0),"The size and uncertainty of the saving relative to cost","A very precise estimate can detect a small effect.",
  "The p-value describes how unusual the data would be under the null model.",
  "A practical decision requires the estimated time saving, its uncertainty and the value of the saving relative to the expense.",
  ["Proof that p is zero","The size and uncertainty of the saving relative to cost","Exactly equal sample sizes","A change to a larger significance level"]);

section("Choose a law and report the result",undefined,7,[28,29,30],
  "Check independence and whether the variances are known. Justify an exact normal law or state why an approximation is appropriate. Set the signed population contrast and target, give the standard error and z, compare the p-value with the planned level and report a conclusion in context.",
  ["A manufacturing tolerance","Independent samples of sizes 25 and 36 from normal populations have known standard deviations 3 and 4.8. Thus ~\\mathrm{SE}=\\sqrt{9/25+23.04/36}=1~. The measured length gap is 3.1 mm. For ~H_0:\\Delta=1~ against ~H_1:\\Delta>1~, the exact statistic is ~z=2.1~. The upper probability of about 0.01786 supports a gap above 1 mm at 5%."]);
ask("Exit · build the variance","Two sufficiently large independent samples of shipment delays have sizes 64 and 100 and unbiased variance estimates 16 and 75 square minutes. Find the estimated variance of the sample mean gap.",
  large,start(7,0),1,"Use separate contributions from the two groups.",
  "The two contributions are ~16/64=0.25~ and ~75/100=0.75~.",
  "The estimated variance is 1 square minute. Its square root is one minute.");
ask("Exit · use a nonzero delay target","Mean shipment delays are 12.8 and 10 minutes. The estimated standard error of their independent difference is 1 minute. Find z for a null population gap of 1 minute.",
  levels,start(6,0),"9/5","Remove the target from the observed difference.",
  "The observed gap is ~12.8-10=2.8~ minutes.",
  "The standardised result is ~(2.8-1)/1=1.8~.");
ask("Exit · interpret the approximation","A large-sample test asks if the mean delay for A exceeds that for B by more than 1 minute. It gives z = 1.8 and approximate upper probability 0.03593. What is the 5% conclusion?",
  levels,start(6,0),"Evidence that the population mean delay gap exceeds one minute","Compare the upper probability with 0.05.",
  "For ~H_0:\\Delta=1~ against ~H_1:\\Delta>1~, the approximate p-value is below 0.05.",
  "Reject at 5%. The data support a population mean delay gap greater than one minute. The normal reference here is approximate.",
  ["Every A shipment is delayed longer","The population gap must be 2.8 minutes","Evidence that the population mean delay gap exceeds one minute","No evidence because the probability exceeds 0.01"]);

export const fsNormalDifferenceDeck=assemble(advancedLessons.find(l=>l.id==="fsNormalDifference")!,groups,cards,{model:sampling,seed:start(4,0)},{
  hook:"Can a normal test be exact with five observations per group yet questionable with more than six hundred observations overall?",
  objective:"Test differences between independent means using known variances or separate large-sample estimates and justify the reference law.",
  success:"I can standardise a signed gap, choose the planned tail and recover which significance levels support rejection.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Normal tests for differences in means",
  homework:"Independent samples from normal populations have sizes 16 and 25 with known standard deviations 2.4 and 4 minutes. Find the standard error of the difference. The observed gap is 3.1 minutes. Test whether the population gap exceeds 1 minute at 5% using Φ(2.1) = 0.98214. Compare with a planned two-sided test at 1%.",
  examples,notes:[
    ["Sampling","The mean gap subtracts centres and adds independent variance contributions."],
    ["Precision","Divide each variance by its own sample size."],
    ["Reference","Known spreads with normal populations give an exact normal test."],
    ["Estimates","For a large-sample approximation assess each group separately."],
    ["Levels","Compare the p-value with each level on the same probability scale."]
  ]
});
