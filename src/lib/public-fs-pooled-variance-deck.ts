import {advancedLessons} from "./public-advanced-lessons";
import type {FSPooledVarianceModel} from "./public-fs-pooled-variance-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPooledVarianceModel>();
const within="fsWithinSpread",weights="fsPooledWeights",totals="fsCorrectedTotals",divisors="fsLostDivisors",reverse="fsPooledRoot";
const start=(...v:number[])=>[...v,0];

section("Measure spread around two centres",undefined,10,[1,2,4],
  "Suppose two independent random samples come from normal populations with a common unknown variance. Their means may differ. Measure each observation from its own sample mean. Write ~D_A=\\sum(x_A-\\bar x_A)^2~ and similarly for B. The within-group sum ~D_A+D_B~ excludes differences between the sample means.",
  ["Same spread, different locations","A contains 2, 4 and 6. B contains 10, 12 and 14. Each group has deviations −2, 0 and 2, so the within sum is ~8+8=16~. Using the overall mean 8 gives ~36+16+4+4+16+36=112~. The extra 96 measures separation between the two centres."]);
ask("Identify the common quantity","Two machines are allowed to have different average fill masses. Which assumption lets us pool their independent samples to estimate one population variance?",
  within,start(4,0),"A common population variance","Think about the target of the estimate.",
  "The two means describe the centres and can differ. Each sample variance estimates a population spread about its own centre.",
  "If the two population variances are equal, both estimates target the same quantity.",
  ["Identical sample means","A common population variance","Exactly equal sample sizes","One matched observation per machine"]);
ask("Centre the first sample","Three settings A give readings 6, 8 and 10. Find the corrected sum of squares about the mean of A.",
  within,start(2,0),8,"Subtract the mean of these three values from each reading.",
  "The mean is ~24/3=8~ and the deviations are −2, 0 and 2.",
  "The corrected sum is ~(-2)^2+0^2+2^2=8~.");
ask("Translate a group","Readings in B are 9, 11 and 13. Each is recalibrated by adding 5. What is the corrected sum of squares for B after recalibration?",
  within,start(8,0),8,"What happens to the mean when every reading increases by five?",
  "The new readings 14, 16 and 18 have mean 16. All deviations are unchanged.",
  "The corrected sum remains ~4+0+4=8~. Translation cannot change the within-group spread.");
ask("Explain the curved line","Groups A and B each contain three values. Their means are 8 and 12. The within sum is 16. Find the extra sum of squares created by using one overall mean.",
  within,start(4,0),24,"Find the grand mean, then measure each group centre from it.",
  "The groups have equal sizes so the grand mean is 10. The two centres are each two units away.",
  "The extra contribution is ~3(8-10)^2+3(12-10)^2=24~. The overall sum is therefore 40.");
ask("Test a claim about means","A student refuses to pool two samples solely because the sample means differ. What is the strongest reply?",
  within,start(5,1),"Separate means allow a common within-group spread","Identify which means are being fitted.",
  "Each corrected sum measures the variation left after fitting its own mean. Their sum does not contain the gap between centres.",
  "The common variance assumption needs justification, but differing sample means alone do not invalidate it.",
  ["All sample means must agree","Increasing both means forces equal spreads","Separate means allow a common within-group spread","Pooling estimates only the larger mean"]);

section("Weight each estimate by its information",undefined,10,[6,7,9,10],
  "A sample of size ~n_A~ provides ~n_A-1~ degrees of freedom for its variance. Its unbiased variance estimate is ~s_A^2=D_A/(n_A-1)~. For two groups the pooled estimate is ~s_p^2=(D_A+D_B)/(n_A+n_B-2)~. This is a weighted average of the two sample variances.",
  ["Unequal weights","Take sample sizes 4 and 8 with unbiased variance estimates 4 and 16 respectively. The weights are 3 and 7. Recover within sums 12 and 112. The pooled estimate is ~124/10=12.4~, closer to 16 because B supplies seven of the ten degrees of freedom."]);
ask("Count the available degrees","Samples A and B have sizes 5 and 7. Their means are estimated separately. How many degrees of freedom are available for pooling?",
  weights,start(4,0),10,"Each group loses one degree of freedom.",
  "The groups supply ~5-1=4~ and ~7-1=6~ independent deviations.",
  "The total is ~4+6=10~. Using 11 would allow for only one fitted mean.");
ask("Calculate a weighted estimate","Independent groups have sizes 5 and 7 with unbiased variance estimates 4 and 16. Calculate the pooled estimate of the common variance.",
  weights,start(4,0),"11.2","Convert both estimates back to corrected sums.",
  "The within sums are ~4(4)=16~ and ~6(16)=96~.",
  "Their total 112 is divided by 10 degrees of freedom. Hence ~s_p^2=11.2~.");
ask("Find the share from B","Samples of 9 and 3 give variance estimates for A and B. What fraction of the total degrees of freedom belongs to B?",
  weights,start(8,0),"1/5","Use the number of deviations that can vary freely in B.",
  "The contribution of B has ~3-1=2~ degrees of freedom out of ~8+2=10~.",
  "The required share is ~2/10=1/5~. Its share of the observations would be a different fraction.");
ask("Locate the midpoint","Two samples have different variance estimates 4 and 16. When does their pooled estimate equal 10?",
  weights,start(5,0),"When their sample sizes are equal","The midpoint gives equal weight to the two distinct estimates.",
  "With weight w on the first estimate the equation is ~4w+16(1-w)=10~. It gives ~w=1/2~.",
  "Equal degrees of freedom imply equal sample sizes.",
  ["Whenever their means are equal","For any independent samples","Only when nA is twice nB","When their sample sizes are equal"]);
ask("Predict the effect of an exchange","Group A has 8 observations and B has 4. Originally their variance estimates were 4 and 16. After a label correction A has variance estimate 16 and B has 4. Calculate the corrected pooled estimate.",
  weights,start(7,1),"12.4","The sizes stay with the groups.",
  "Seven degrees of freedom now multiply 16 and three multiply 4.",
  "Thus ~s_p^2=(112+12)/10=12.4~. The larger estimate now receives the larger weight.");

section("Work from observations and totals",undefined,11,[11,12,14,15],
  "For a sample of size n with total ~T=\\sum x~ and sum of squares ~Q=\\sum x^2~, use ~D=Q-T^2/n~. Calculate this correction separately in each group. If the values are already centred deviations, check that their sum is zero before using their squares directly.",
  ["Two instruments","Four measurements have total 20 and sum of squares 118. Six from another instrument have total 48 and sum of squares 396. The within sums are ~118-20^2/4=18~ and ~396-48^2/6=12~. Pool to obtain ~30/(4+6-2)=3.75~."]);
ask("Recover an instrument total","Four readings are 3, 5, 5 and 7. Find their sum of squares and corrected sum of squares in that order.",
  totals,start(2,0),[108,8],"Square and add before correcting for the fitted mean.",
  "The total is 20 and the squares sum to ~9+25+25+49=108~.",
  "Subtract ~20^2/4=100~ to give ~D=8~.","ordered");
ask("Pool from raw data","An independent sample A is 3, 5, 5, 7. Sample B is 6, 7, 7, 9, 9, 10. Assuming a common variance, find its pooled estimate.",
  totals,start(2,0),"5/2","Find the deviations separately about 5 and 8.",
  "A contributes ~4+0+0+4=8~. B contributes ~4+1+1+1+1+4=12~.",
  "The divisor is ~4+6-2=8~, giving ~20/8=2.5~.");
ask("Keep the correction separate","Two samples have sizes 4 and 6 and totals 20 and 48. What total correction must be subtracted from the sum of all squared readings to obtain the pooled numerator?",
  totals,start(3,1),484,"Form one correction term for each sample.",
  "The separate corrections are ~20^2/4=100~ and ~48^2/6=384~.",
  "Subtract ~100+384=484~. A combined correction would fit a single centre.");
ask("Use summaries after a spread change","A has size 4, total 20 and sum of squares 132. B has size 6, total 48 and sum of squares 432. Find the pooled variance estimate.",
  totals,start(4,1),10,"The totals determine the corrections even if the spreads change.",
  "A contributes ~132-100=32~. B contributes ~432-384=48~.",
  "With eight degrees of freedom, the estimate is ~80/8=10~.");
ask("Reverse the summary calculation","For size 4 and total 20, the sum of squares of A is missing. Group B has size 6 and corrected sum 12. The pooled variance is 7.75. Find the missing uncorrected sum of squares of A.",
  totals,start(5,0),150,"Undo pooling, remove B and restore the correction for A.",
  "The pooled numerator is ~8(7.75)=62~. Subtract 12 to get ~D_A=50~.",
  "Restore the correction ~20^2/4=100~. The original sum of squares is 150.");

section("Read the divisor before pooling",undefined,10,[16,17,19],
  "Some reports give unbiased estimates ~D/(n-1)~. Others give mean squared deviations ~D/n~. To recover D multiply by the divisor that was actually used. A reported standard deviation must be squared first. The denominator of the pooled unbiased estimate remains the sum of the degrees of freedom.",
  ["Two conventions in one report","For A the reported mean squared deviation is 5 using divisor 4 for four readings. For B the unbiased variance estimate is 6 from six readings. Thus ~D_A=4(5)=20~ and ~D_B=5(6)=30~. Pooling gives ~50/8=6.25~."]);
ask("Undo an uncorrected divisor","A device calculates the mean squared deviation of four readings using divisor 4 and displays 6. Find the corrected sum of squares about their mean.",
  divisors,start(6,1),24,"Undo the device’s actual division.",
  "The display gives ~D_A/4=6~.",
  "Multiply by four to recover ~D_A=24~. The unbiased variance estimate would then be ~24/3=8~.");
ask("Use two full-size divisors","Samples of sizes 4 and 6 have mean squared deviations 6 and 4 calculated using divisors 4 and 6 respectively. Estimate the common variance without bias.",
  divisors,start(6,1),6,"Recover both sums before applying the unbiased pooled divisor.",
  "The within sums are ~4(6)=24~ and ~6(4)=24~.",
  "Two fitted means leave eight degrees of freedom. The result is ~48/8=6~.");
ask("Compare with corrected inputs","Suppose 6 and 4 are instead unbiased sample variances from groups of sizes 4 and 6 respectively. What is the pooled variance estimate?",
  divisors,start(6,0),"19/4","Use degrees of freedom to undo each variance calculation.",
  "The corrected sums are ~3(6)=18~ and ~5(4)=20~.",
  "The estimate is ~38/8=19/4=4.75~. Different original divisors explain the change.");
ask("Start from standard deviations","Samples of sizes 4 and 6 have standard deviations 2 and 3 calculated with variance divisors 3 and 5. Find the pooled variance.",
  divisors,start(4,0),"57/8","Square each standard deviation before applying weights.",
  "The sample variances are 4 and 9. The two within sums are ~3(4)=12~ and ~5(9)=45~.",
  "The pooled variance is ~57/8=7.125~ in squared units.");
ask("Diagnose a double correction","A report already gives an unbiased variance estimate for a sample of 12. Which multiplier recovers the corrected sum of squares?",
  divisors,start(5,0),11,"Identify the denominator implicit in an unbiased sample variance.",
  "The estimate equals ~D/(12-1)~.",
  "Multiplying it by 11 restores D. A second correction by ~12/11~ would inflate it.");

section("Work backwards and check the units",undefined,12,[21,22,24,26],
  "The pooled standard deviation ~s_p=\\sqrt{s_p^2}~ returns to the original measurement unit. Recover a missing variance by undoing the square root, restoring the total sum of squares and subtracting the known contribution. A weighted average of estimated variances lies between the two estimates.",
  ["Retrieve a laboratory result","Groups of sizes 3 and 7 have a pooled standard deviation of 2.5 mm. A has unbiased sample variance 4 square mm. The pooled numerator is ~8(2.5^2)=50~. Remove ~2(4)=8~, leaving 42 for B. Divide by 6 to recover ~s_B^2=7~ square mm."]);
ask("Find the pooled standard deviation","Two groups of size 3 give variance estimates 4 and 8 square mm. Calculate the pooled standard deviation in mm to three decimal places.",
  reverse,start(8,0),"2.449","Equal weights simplify the variance before the square root.",
  "The pooled variance is ~(4+8)/2=6~ square mm.",
  "Its square root is ~\\sqrt6=2.449489\\ldots~ mm, giving 2.449 mm.","precision");
ask("Recover the missing variance","Groups A and B have sizes 3 and 7. The pooled variance estimate is 5.5. A contributes an unbiased variance estimate of 4. Find B’s unbiased variance estimate.",
  reverse,start(6,1),6,"Multiply by eight before removing A.",
  "The within sums total ~8(5.5)=44~. A contributes ~2(4)=8~.",
  "B contributes 36 from six degrees of freedom, giving ~36/6=6~.");
ask("Reject an impossible report","The two unbiased variance estimates are 2 and 7, each with positive weight. Which proposed pooled estimate is impossible for every such pair of sample sizes?",
  reverse,start(7,1),"7.4","A weighted average with positive weights is between its inputs.",
  "Write the result as ~2w+7(1-w)~ where ~0<w<1~.",
  "It must lie strictly between 2 and 7. The value 7.4 lies above both estimates.",
  ["3","4.5","7.4","6"]);
ask("Recover a group size","The variance estimates of A and B are 4 and 8. A has size 3. The pooled estimate is 7. Find the size of B.",
  reverse,start(8,1),7,"Solve for B’s degrees of freedom before its sample size.",
  "Let ~d=n_B-1~. The equation is ~8+8d=7(2+d)~, giving ~d=6~.",
  "Add one to recover ~n_B=7~. Its weight is three times that of A.");
ask("Allow a group with no variation","Independent groups A and B have sizes 3 and 7 and unbiased variances 4 and 0. Calculate the pooled variance estimate under the common variance model.",
  reverse,start(0,1),1,"A zero sum of squares still comes with degrees of freedom.",
  "A contributes 8. The identical observations in B contribute zero to the numerator.",
  "All eight degrees of freedom still count, giving ~8/8=1~. In practice also check rounding and the common variance assumption.");
ask("Track the units","Coating thicknesses are measured in micrometres. The pooled variance estimate is 6.25 square micrometres. Which statement describes the pooled standard deviation?",
  reverse,start(7,1),"2.5 micrometres","Take the positive square root of the variance, including its unit.",
  "A standard deviation has the same units as the readings.",
  "The positive square root of 6.25 is 2.5. The result is 2.5 micrometres.",
  ["6.25 micrometres","2.5 square micrometres","2.5 micrometres","3.125 square micrometres"]);
ask("Check a modelling assumption","Two independent normal processes are known from their design to have very different population variances. What should happen before using a common-variance t procedure?",
  reverse,start(2,0),"Reconsider the equal-variance model","A numerical weighted average is always possible. What would it estimate here?",
  "There is no single shared population variance under the stated conditions.",
  "A pooled calculation would not justify the usual common-variance test. Choose an analysis that allows the differing spreads.",
  ["Use only the larger sample mean","Force equal means","Reconsider the equal-variance model","Replace both variances by zero"]);

section("Audit a pair of samples",undefined,7,[28,29,30],
  "First identify whether each input is a total, a sum of squares, an estimate of variance or a standard deviation. Reconstruct the two within sums, count the free deviations, pool and check the result against the separate variances. Take a square root only when a standard deviation is required.",
  ["An independent check","Five observations have corrected sum 12. Seven others have corrected sum 48. The separate estimates are 3 and 8. Pooling gives ~(12+48)/(4+6)=6~. It lies between the inputs and nearer 8, as expected from the larger second weight."]);
ask("Exit · reconstruct the first group","A sensor sample has size 4, total 20 and sum of squares 118. Find its unbiased estimate of variance.",
  totals,start(3,0),6,"Correct for the mean and divide by the number of free deviations.",
  "The within sum is ~118-20^2/4=18~.",
  "Divide by three degrees of freedom to get ~18/3=6~.");
ask("Exit · combine two sources","The first sensor has a sample of size 4 with corrected sum 18. A second independent sample of size 6 gives an unbiased variance estimate of 6. Find the pooled estimate of the common variance.",
  weights,start(5,0),6,"Convert the second input into the same form as the first.",
  "The second within sum is ~5(6)=30~. The first sum is already corrected.",
  "Divide ~18+30=48~ by ~3+5=8~. The pooled estimate is 6, equal to both separate estimates.");
ask("Exit · defend the denominator","Two independent groups of sizes 4 and 6 have total within sum 48. A colleague divides by nine to estimate a common population variance. Which explanation corrects this?",
  divisors,start(6,1),"Two fitted group means leave eight degrees of freedom","Count the constraints on the two sets of deviations.",
  "The four deviations in A sum to zero, and so do the six deviations in B. These are two separate constraints.",
  "The pooled divisor is ~10-2=8~. The unbiased estimate is ~48/8=6~.",
  ["One fitted mean leaves nine degrees of freedom","The two group means must be equal","Two fitted group means leave eight degrees of freedom","All ten readings give free deviations"]);

export const fsPooledVarianceDeck=assemble(advancedLessons.find(l=>l.id==="fsPooledVariance")!,groups,cards,{model:within,seed:start(4,0)},{
  hook:"Two machines make parts with the same scatter around different target lengths. What happens if every length is measured from a single centre?",
  objective:"Reconstruct the within-group sums and calculate or reverse a pooled estimate of a common population variance.",
  success:"I can choose the correct divisors, justify the weights and distinguish a variance from its square root.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Pooled estimates",
  homework:"A has five readings with total 60 and sum of squares 752. Independent sample B has nine readings and unbiased variance estimate 5. Find both corrected sums. Estimate the common variance and its standard deviation. Keeping both sample sizes and A fixed, find the variance estimate of B that would make the pooled variance 8.",
  examples,notes:[
    ["Assumption","The two independent populations share a variance. They may have different means."],
    ["Corrections","Subtract the squared total divided by sample size separately for each sample."],
    ["Weights","Use degrees of freedom when combining unbiased variances."],
    ["Divisors","Undo the original division before applying the pooled divisor."],
    ["Units","Root the final variance to report standard deviation in the original unit."]
  ]
});
