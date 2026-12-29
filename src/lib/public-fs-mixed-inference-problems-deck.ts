import {advancedLessons} from "./public-advanced-lessons";
import type {FSInferenceProblemsModel} from "./public-fs-mixed-inference-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSInferenceProblemsModel>();
const cool="fsCoolingTimes",thread="fsThreadStrength",pack="fsPackingPairs",gauge="fsTwoGauges",study="fsResponseStudy";
const start=(...v:number[])=>[...v,0];

section("Investigation A · Cooling cycles",undefined,10,[1,2,4],
  "A manufacturer asks whether a change has reduced the population mean cooling time from 19.2 seconds. Begin by defining the parameter, the sampling unit and the planned direction. For each calculation decide where the spread came from and how much information remains after estimating the centre.",
  ["A trial run","Six independent normal times average 18 s and have corrected sum of squares 7.5. Estimate the variance by ~7.5/5=1.5~ and the standard error by ~\\sqrt{1.5/6}=0.5~. For a fall from 19.2 s, the statistic is −2.4 on five degrees of freedom. It crosses the 5% lower boundary −2.015. There is evidence of a reduction."]);
ask("Describe the production claim","Ten independent cooling times are sampled from a normal process of unknown spread. The question is whether its population mean μ has fallen from 19.2 s. Which hypotheses fit?",
  cool,start(1,0),"H₀: μ = 19.2, H₁: μ < 19.2","The direction comes from the aim of the investigation.",
  "Define μ as the current population mean cooling time in seconds.",
  "A reduction means a smaller population mean, so use equality at 19.2 against a lower alternative.",
  ["H₀: μ = 19.2, H₁: μ ≠ 19.2","H₀: μ = 19.2, H₁: μ < 19.2","H₀: μ = 17.6, H₁: μ < 17.6","H₀: μ = 19.2, H₁: μ > 19.2"]);
ask("Recover the spread of a cycle","For ten cooling times, ~\\sum x=176~ and ~\\sum x^2=3155.2~. Calculate the unbiased estimate of the population variance.",
  cool,start(1,0),"6.4","Remove the contribution of the sample mean.",
  "The corrected sum is ~3155.2-176^2/10=57.6~.",
  "Divide by nine degrees of freedom to obtain ~57.6/9=6.4~ square seconds.");
ask("Locate the trial result","Ten independent normal times give mean 17.6 s and unbiased variance estimate 6.4 square seconds. Calculate the signed test statistic for a reference time of 19.2 s.",
  cool,start(1,0),-2,"Distinguish variation of a cycle from variation of a mean.",
  "The estimated standard error is ~\\sqrt{6.4/10}=0.8~ second.",
  "The statistic is ~(17.6-19.2)/0.8=-2~. Use the t law on row 9.");
ask("Report the planned result","For a planned reduction in mean cooling time the statistic is −2 on row 9. The entries for 0.95 and 0.975 are 1.833 and 2.262. What is the 5% conclusion?",
  cool,start(1,0),"Evidence that mean cooling time has fallen","Reflect the positive cut for the required tail.",
  "The lower 5% boundary is −1.833. The observed result is smaller than this boundary.",
  "Reject the reference mean at 5%. The sample provides evidence of a reduction in mean cooling time.",
  ["Insufficient evidence because 2 is below 2.262","Evidence that mean cooling time has fallen","Every cycle is now shorter","The population mean equals 17.6 s"]);
ask("Reconcile a second report","A different analyst is asked about any change from 19.2 s. The ten-cycle mean is 17.6 s with estimated SE of 0.8 s. Use 2.262 to find the upper limit of a central 95% interval.",
  cool,start(1,1),"19.4096","The margin extends above the sample mean in the same units.",
  "The margin is ~2.262(0.8)=1.8096~ seconds.",
  "The upper endpoint is ~17.6+1.8096=19.4096~. The interval contains 19.2, so the two-sided 5% question has a different verdict.");

section("Investigation B · Stronger thread",undefined,10,[6,7,9,10],
  "The manufacturer requires the mean breaking force of A to exceed that of B by more than 2 N. Independent random samples come from normal populations with a common unknown variance. Group A has six readings and group B has eight. Use the order A minus B and keep the improvement target separate from the measured gap.",
  ["A comparison batch","The within sums are 15 and 21. Together they supply 12 degrees of freedom and a pooled variance estimate of 3. Thus ~\\mathrm{SE}=\\sqrt{3(1/6+1/8)}=\\sqrt{7/8}~ N. If the observed gap is 3 N, the excess is only 1 N, giving a statistic about 1.069. This misses the 5% upper cut of 1.782."]);
ask("Choose a model for the thread batches","Independent normal batches of six and eight have a common unknown variance. Which procedure directly tests whether the population gap exceeds 2 N?",
  thread,start(6,0),"Pooled comparison on row 12 against a gap of 2","Check whether the observations are linked and how spread is modelled.",
  "The samples are independent and the population variance is shared but unknown.",
  "Use the pooled t law on ~6+8-2=12~ degrees of freedom. Subtract 2 from the observed gap.",
  ["Paired comparison on row 5","Pooled comparison on row 12 against a gap of 2","Normal comparison with known variances","Pooled comparison against a gap of zero"]);
ask("Recover the variance contribution","The within-group sums for independent normal thread samples of sizes 6 and 8 are 15 and 21. Assuming a shared variance, find the estimated variance of the difference of the sample means.",
  thread,start(6,0),"7/8","Recover the common estimate, then account for both sample sizes.",
  "The pooled estimate is ~(15+21)/12=3~.",
  "The estimated variance of the difference is ~3(1/6+1/8)=7/8~ square newtons.");
ask("Standardise the excess","The thread samples have means 45 and 41 N. The estimated variance of the difference is ~7/8~. For a reference advantage of 2 N, give the test statistic to three decimal places.",
  thread,start(6,0),"2.138","The numerator is the observed advantage minus the stated advantage.",
  "The excess is ~45-41-2=2~ N. The estimated standard error is ~\\sqrt{7/8}~ N.",
  "The statistic ~2/\\sqrt{7/8}=2.138089\\ldots~ rounds to 2.138.","precision");
ask("Compare the two claims","The excess above the 2 N target gives a statistic of 2.138 on row 12. The upper 5% and 2.5% entries are 1.782 and 2.179. Which planned test rejects at 5%?",
  thread,start(6,0),"Only the test for an advantage above 2 N","The tests use the same target but different alternatives.",
  "The statistic exceeds 1.782 but its magnitude falls below 2.179.",
  "There is evidence for the upper alternative at 5%. A prespecified two-sided test of a departure from 2 N would not reject.",
  ["Both tests","Neither test","Only the test for a departure in either direction","Only the test for an advantage above 2 N"]);
ask("Calculate a lower bound for the report","A central 95% interval for a thread strength gap has centre 4 N and estimated standard error ~\\sqrt{7/8}~ N. Use the multiplier 2.179 to find its lower endpoint to three decimal places.",
  thread,start(6,1),"1.962","Subtract the full unrounded product from 4.",
  "The margin is ~2.179\\sqrt{7/8}=2.038267\\ldots~ N.",
  "The lower endpoint is about 1.962 N. The central interval includes the target of 2 N.","precision");

section("Investigation C · A packing station",undefined,11,[11,12,14,15],
  "Eight independently selected operators each try two packing stations in random order. Define d to be the new time minus the old time for one operator. Assume the population of differences is normal. Use the joint observations throughout. When reporting a saving, reverse the sign of the change.",
  ["Time saved on an earlier run","Eight paired differences have total −8 and sum of squares 22. The mean is −1 and the corrected sum is ~22-64/8=14~. The estimated standard error is ~\\sqrt{(14/7)/8}=0.5~. A central 95% interval using 2.365 is [−2.1825, 0.1825] s. The data permit a small increase as well as a reduction."]);
ask("Decide what is independent","The same eight operators each try both packing stations. Which observations should supply the variance estimate for the comparison?",
  pack,start(1,0),"The eight within-operator differences","Identify which observations share a person.",
  "An operator’s two times can be strongly linked. Subtract within operator first.",
  "Use the eight signed changes as the independent observations. The variance estimate has seven degrees of freedom.",
  ["All sixteen times as one group","Only the eight times on the new station","The eight within-operator differences","Eight differences formed after sorting each column separately"]);
ask("Recover the change variance","The eight new-minus-old times have total −12 s and sum of squares 32 square seconds. Find the unbiased sample variance of the differences.",
  pack,start(1,0),2,"The square of a negative total is positive.",
  "The corrected sum of squares is ~32-(-12)^2/8=14~.",
  "The sample variance of the differences is ~14/7=2~ square seconds.");
ask("Check the zero-change claim","For eight independent normal changes the mean is −1.5 s and the sample variance is 2. Calculate the signed statistic under zero population mean change.",
  pack,start(1,0),-3,"Divide the observed mean change by its estimated standard error.",
  "The standard error estimate is ~\\sqrt{2/8}=0.5~ s.",
  "The signed statistic is ~-1.5/0.5=-3~ on row 7.");
ask("Report the mean saving","A paired study has estimated change −1.5 s with estimated SE 0.5 s, where change means new minus old. For the mean saving, old minus new, use multiplier 2.365. Enter the two central 95% limits in increasing order using the supplied multiplier.",
  pack,start(1,1),["0.3175","2.6825"],"Negate the point estimate of the change. Keep the same standard error.",
  "The mean saving is 1.5 s. The margin using the supplied value is ~2.365(0.5)=1.1825~ s.",
  "The saving limits are 0.3175 and 2.6825 s. The graph uses the full quantile and shows its endpoints to three decimal places.","ordered");
ask("Decide what to promise","An estimated interval for the population mean time saving is [0.3175, 2.6825] s. Which recommendation is supported?",
  pack,start(1,1),"Report evidence of a positive mean saving without promising a full second","Compare the interval with zero and with one.",
  "The interval excludes zero but includes gains less than one second.",
  "A positive mean saving is supported. The interval does not establish a minimum one-second gain or an improvement for every operator.",
  ["Guarantee every operator saves time","Rule out any positive saving","Report evidence of a positive mean saving without promising a full second","Guarantee a mean saving of at least two seconds"]);

section("Investigation D · Calibrating gauges",undefined,10,[16,17,19],
  "Two gauges supply independent random samples of 16 normally distributed errors each. Their population standard deviations are known to be 3 and 4 units. Use A minus B. Compare the question of equal mean errors with the question of whether a one-unit calibration offset explains the difference.",
  ["An earlier reading","The standard error is ~\\sqrt{9/16+16/16}=1.25~. At an observed gap of 1.25 units and a reference gap of zero, the standardised result is 1. A normal table gives an upper probability near 0.15866. The two-sided p-value is about 0.31732. There is insufficient evidence of unequal means at 5%."]);
ask("Choose the calibration reference","The gauge errors have known population spreads 3 and 4. The samples are independent, normal and each has size 16. What is the exact reference for the standardised difference under the null?",
  gauge,start(8,0),"Standard normal","Check whether the stated spreads were estimated from these samples.",
  "The difference of independent normal sample means is normal. Both variance contributions are known.",
  "Centre at the null difference and divide by the known standard error to obtain the standard normal law.",
  ["Student t on row 30","Student t on row 15","Standard normal","Student t on row 31"]);
ask("Compute uncertainty in error units","Both gauges provide 16 readings. The known population standard deviations are 3 and 4. Find the standard error of the difference of mean errors.",
  gauge,start(8,0),"5/4","Combine the squares before extracting a root.",
  "The variance of the difference is ~3^2/16+4^2/16=25/16~.",
  "The positive root is ~5/4=1.25~ units.");
ask("Use a table area","A two-sided calibration test gives a standardised distance of 2. A table gives cumulative probability 0.97725 at 2. Calculate the p-value using the table entry.",
  gauge,start(8,0),"0.0455","Count large discrepancies of either sign.",
  "The upper area is ~1-0.97725=0.02275~.",
  "The p-value is ~2(0.02275)=0.04550~.");
ask("Assess a proposed offset","The observed A minus B gap is 2.5 units. The standard error is 1.25. Calculate the statistic if the null allows a gap of 1 unit.",
  gauge,start(8,1),"6/5","The proposed offset is removed before dividing.",
  "Subtract 1 to obtain a discrepancy of 1.5 units.",
  "The statistic is ~1.5/1.25=1.2~. Its magnitude is smaller than for a zero reference gap.");
ask("Explain the pair of decisions","Two planned two-sided 5% tests give p-values 0.04550 for zero gap and 0.23014 for a one-unit gap. What do these results show?",
  gauge,start(8,1),"Reject zero but do not reject one unit","Compare each probability with the same threshold.",
  "The first is below 0.05 and the second is above 0.05.",
  "Equal mean errors are rejected at 5%. A one-unit gap remains compatible with the results, without being proved exact.",
  ["Reject both proposed gaps","Reject zero but do not reject one unit","The offset is exactly one unit","Reject one unit but do not reject zero"]);

section("Investigation E · A response-time survey",undefined,12,[21,22,24,26],
  "Two sufficiently large independent surveys give sample means 25.4 and 23 seconds. Sizes are 100 and 144 and unbiased variance estimates are 36 and 92.16. Both populations have finite variances. Use separate estimates to assess an observed A minus B gap. The planning team cares about an advantage above one second.",
  ["Interpret a narrower target","If the gap were 2 s, the estimated standard error would still be ~\\sqrt{36/100+92.16/144}=1~ s. Using 1.960 gives an approximate 95% interval [0.04, 3.96] s. This supports a positive difference, but the interval also includes gains smaller than one second."]);
ask("Select the survey procedure","Two large independent surveys estimate different population variances. The distribution of each sample mean is approximately normal. Which method is appropriate for their difference?",
  study,start(6,0),"Approximate normal interval with separate variance estimates","Use the stated approximation and sampling design.",
  "Both group means have a suitable normal approximation. Their variance contributions can be estimated separately.",
  "Use a normal multiplier with the square root of the sum of those contributions. Population variances were estimated, so label the interval approximate.",
  ["An exact paired interval","Approximate normal interval with separate variance estimates","An exact normal interval treating estimates as known","A pooled interval justified by sample size alone"]);
ask("Find the second contribution","The second survey has size 144 and unbiased variance estimate 92.16 square seconds. Find its contribution to the estimated variance of the difference of means.",
  study,start(6,0),"0.64","Divide the individual variance estimate by the sample size.",
  "The second sample mean has estimated variance ~92.16/144~.",
  "This gives 0.64 square seconds. It will be added to the first contribution.");
ask("Find the standard error","The separate variance contributions of the survey means are 0.36 and 0.64 square seconds. Find the estimated standard error of their difference.",
  study,start(6,0),1,"Take the root only after adding the two terms.",
  "Independence gives an estimated gap variance of ~0.36+0.64=1~.",
  "Its square root is 1 second. Adding the two individual standard errors would give a different result.");
ask("Construct the survey interval","The mean response gap is 2.4 s with estimated SE of 1 s. Use 1.960 for the approximate 95% interval. Enter lower and upper limits in order.",
  study,start(6,0),["0.44","4.36"],"Keep the signed gap at the centre.",
  "The margin is ~1.960(1)=1.960~ s.",
  "Compute ~2.4\\pm1.96~, giving the limits 0.44 and 4.36 seconds.","ordered");
ask("Consider the operational target","The approximate 95% interval for the population mean response gap is [0.44, 4.36] s. Which claim does the interval support?",
  study,start(6,0),"The mean gap is positive but a gap below one second remains plausible","Compare each target with the lower endpoint.",
  "The interval lies wholly above zero. It also contains values from 0.44 up to one second.",
  "The interval supports a positive mean difference. A required advantage above one second is not established by these limits.",
  ["The mean gap exceeds four seconds","The mean gap is positive but a gap below one second remains plausible","Every respondent saves time","A positive difference is ruled out"]);
ask("Change confidence","For a survey gap of 2.4 and estimated SE of 1, use 2.576 to calculate the lower limit of the approximate 99% interval.",
  study,start(6,1),"-0.176","The higher level increases the margin.",
  "The 99% margin is ~2.576(1)=2.576~.",
  "The lower limit is ~2.4-2.576=-0.176~. Zero now lies inside the interval.");
ask("Recover an omitted sample mean","The survey interval is [0.44, 4.36] for A minus B. The sample mean for B is 23. Recover the sample mean for A.",
  study,start(6,0),"25.4","Recover the gap from the midpoint and then undo subtraction.",
  "The midpoint is ~(0.44+4.36)/2=2.4~.",
  "Since ~\\bar x_A-\\bar x_B=2.4~, add 23 to obtain 25.4 seconds.");

section("Investigation F · Audit a short report",undefined,7,[28,29,30],
  "Start with what the surviving summaries tell you. Recover the point estimate and its uncertainty. Check the critical entry against the design and match the confidence level with the planned alternative. End with a conclusion about the population and measurement units.",
  ["A half-width check","A central 90% interval from ten independent normal observations has endpoints 16.5336 and 19.4664. The row 9 multiplier was 1.833. The midpoint is 18 and the recovered standard error is ~1.4664/1.833=0.8~. The sample variance is ~10(0.8)^2=6.4~."]);
ask("Exit · recover the centre","A second cooling report gives a central 90% interval of [16.1336, 19.0664] seconds. Find the reported sample mean.",
  cool,start(1,0),"17.6","The endpoints are equally far from the point estimate.",
  "The sum of the endpoints is 35.2 seconds.",
  "Halving gives 17.6 seconds.");
ask("Exit · recover the uncertainty","A central 90% interval from ten normal cycles is [16.1336, 19.0664] using the row 9 multiplier 1.833. Recover the estimated standard error.",
  cool,start(1,0),"0.8","Calculate the margin before dividing by the multiplier.",
  "The margin is ~(19.0664-16.1336)/2=1.4664~ seconds.",
  "The standard error estimate is ~1.4664/1.833=0.8~ second.");
ask("Exit · choose the supported conclusion","Ten independent normal cycle times have mean 17.6 s and estimated standard error 0.8 s. A reduction from 19.2 s was specified in advance. Row 9 gives 1.833 and 2.262 for upper areas 5% and 2.5%. Which conclusion is accurate?",
  cool,start(1,0),"The lower 5% test supports a reduction, while the two-sided 5% test does not reject","Compare the same signed statistic with two different planned regions.",
  "The statistic is ~-1.6/0.8=-2~. It lies below −1.833 but between −2.262 and 2.262.",
  "The planned lower test supports a reduction at 5%. An investigation testing for any change at 5% would require a more extreme result.",
  ["Both tests reject at 5%","Neither test rejects at 5%","The lower 5% test supports a reduction, while the two-sided 5% test does not reject","The two-sided test alone rejects"]);

export const fsInferenceProblemsDeck=assemble(advancedLessons.find(l=>l.id==="fsInferenceProblems")!,groups,cards,{model:cool,seed:start(1,0)},{
  hook:"How can an investigation support a reduction at 5% while a central 95% interval still includes the original target?",
  objective:"Combine the study design, signed comparison, test statistic, confidence limits and practical conclusion in linked inference problems.",
  success:"I can choose and justify a method from the data description and reconcile different statements about the same investigation.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Mixed examination problems",
  homework:"Nine operators each try two tools in random order. Independent normal new-minus-old differences have total −18 s and sum of squares 108 square seconds. Recover the mean and unbiased variance. Test for a reduction at 5% using 1.860. Construct a central 95% interval for the mean saving using 2.306 and explain why the two results can coexist.",
  examples,notes:[
    ["Design","Identify the independent unit and whether readings are matched."],
    ["Reference","Locate the source of each variance and justify the distribution."],
    ["Target","Define the signed difference and the comparison value."],
    ["Calculation","Keep precision until the last step and label the units."],
    ["Report","Distinguish a planned direction from a two-sided investigation and from a practical target."]
  ]
});
