import {advancedLessons} from "./public-advanced-lessons";
import type {S2MeanTestModel} from "./public-s2-testing-a-population-mean-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2MeanTestModel>();
const a="s2MeanTestSpread",b="s2MeanTestFill",c="s2MeanTestLimits",d="s2MeanTestService",e="s2MeanTestSize";
const start=(...v:number[])=>[...v,0];

section("Select the sampling distribution",undefined,10,[1,2,4],
  "For independent observations from a normal population with known variance ~\\sigma^2~, the null distribution of the mean is exactly ~\\mathrm N(\\mu_0,\\sigma^2/n)~. With a sufficiently large random sample and finite variance a normal approximation can be used. If necessary estimate the variance from the large sample. Distinguish the spread of one measurement from that of an average.",
  ["Lids from one production line","Lids have normally distributed masses with known standard deviation 12 g. For 16 independent lids the mean has standard error ~12/4=3~ g. Under ~H_0:\\mu=250~ the mean has distribution ~\\mathrm N(250,9)~. A sample mean of 253 g is only one standard error above the target."]);
ask("Four independent fills","A normal filling process has known standard deviation 12 ml. What is the standard error, in ml, of the average of four independent fills?",
  a,start(0,0,0),6,"Divide by the square root of the sample size.",
  "An average of four has variance ~144/4=36~.",
  "Its standard deviation is ~\\sqrt{36}=6~ ml.");
ask("Which variance?","A population variance is 144. In the null normal model for the average of 36 independent readings, what is the variance?",
  a,start(4,0,0),4,"Variance scales differently from standard deviation.",
  "Use ~\\operatorname{Var}(\\bar X)=\\sigma^2/n~.",
  "Dividing 144 by 36 gives 4. The standard error is 2.");
ask("An exact test","Which sample supports an exact normal test of a mean with a sample size of 16?",
  a,start(2,1,0),"Independent normal readings with known variance","Check the population model and independence.",
  "Independent normal variables have a normal average, even in small samples.",
  "Known variance fixes its standard error. Skewness or repeated copies do not provide this justification.",["Independent normal readings with known variance","A strongly skewed sample with unknown variance","Sixteen copies of one reading"]);
ask("A noisier instrument","An instrument has known measurement standard deviation 18 units. Find the standard error of the mean of 64 independent measurements.",
  a,start(6,1,0),"9/4","Take the square root of 64 first.",
  "The square root is 8.",
  "The required error is ~18/8=9/4~ units.");
ask("Halve the spread","With population variance fixed, by what factor must a random sample size be multiplied to halve the standard error?",
  a,start(10,0,1),4,"Write the new size as ~kn~.",
  "The ratio of standard errors is ~1/\\sqrt{k}~.",
  "Setting this to ~1/2~ gives ~\\sqrt{k}=2~, hence ~k=4~.");

section("Test a suspected fall",undefined,10,[6,7,9,10],
  "State the null and alternative in terms of the population mean. Use ~z=(\\bar x-\\mu_0)/(\\sigma/\\sqrt n)~ and retain its sign. For a lower test use ~\\Phi(z)~. A continuous sample mean needs no half-unit correction.",
  ["Juice cartons","Fills are normal with known standard deviation 12 ml. A sample of 36 has mean 246.5 ml. For ~H_0:\\mu=250~ against ~H_1:\\mu<250~, the score is ~-3.5/2=-1.75~ and the lower area is 0.0401. There is evidence at 5 percent that the mean fill has fallen below 250 ml."]);
ask("The underfilling claim","A regulator tests whether the mean volume has fallen below 250 ml. Which alternative states this claim?",
  b,start(0,0,0),"~\\mu<250~","Describe all cartons from the process.",
  "The target quantity is the population mean, not a particular sample average.",
  "The direction is down, so the alternative is ~\\mu<250~.",["~\\bar x<250~","~\\mu<250~","~\\mu\\ne250~"]);
ask("Retain the sign","Normal fills have known standard deviation 12 ml. A random sample of 36 has mean 246 ml. Find the z score under a target of 250 ml.",
  b,start(4,0,0),-2,"Subtract the target from the sample mean.",
  "The numerator is ~246-250=-4~ and the standard error is 2.",
  "The signed score is ~-4/2=-2~.");
ask("Low fill probability","An underfilling test has standard normal score ~-2~. Give its p-value to 4 decimal places.",
  b,start(4,0,0),"0.0228","Use the area to the left.",
  "A deficit points towards the lower tail.",
  "The probability is ~\\Phi(-2)=0.022750\\ldots~, which rounds to 0.0228.","precision");
ask("Return to millilitres","For a lower test of a mean of 250 ml the standard error is 2 ml. Using a critical z of ~-1.645~, find the sample mean at the boundary in ml.",
  b,start(6,0,1),"24671/100","Undo the standardisation.",
  "Solve ~(\\bar x-250)/2=-1.645~.",
  "The critical sample mean is ~250-3.29=246.71~ ml.");
ask("The wrong direction","A test planned to detect an increase produces a score of ~-2~. Find the one-sided p-value to 4 decimal places.",
  b,start(4,1,0),"0.9772","Keep the planned direction.",
  "For an increase the required area is on the right of the observed score.",
  "Use ~1-\\Phi(-2)=0.977249\\ldots~, giving 0.9772.","precision");

section("Allow for movement either way",undefined,11,[11,12,14,15],
  "When the alternative is ~\\mu\\ne\\mu_0~, use both normal tails. The two-sided p-value is ~2\\Phi(-\\lvert z\\rvert)~. To obtain critical sample means, move the same number of standard errors above and below the null centre.",
  ["Cut lengths","Cut lengths are normal with known standard deviation 4 cm. Sixteen independent lengths average 42 cm. Test a change from 40 cm. The standard error is 1 cm, so ~z=2~ and ~p\\approx0.0455~. At 5 percent there is evidence of a change in mean length. At 1 percent the evidence is insufficient."]);
ask("One tail of a change","A 5 percent test checks whether the population mean differs from 40. What probability is assigned to the lower rejection tail?",
  c,start(0,0,0),"1/40","Symmetry fixes the split.",
  "The total level is 0.05.",
  "Half belongs to each end, giving ~0.025=1/40~.");
ask("Twin boundaries","A two-sided test of a mean of 40 cm uses standard error 1 cm and critical scores ~\\pm1.96~. Find the lower and upper boundaries in cm, in that order.",
  c,start(16,0,0),[38.04,41.96],"Move outwards from the centre by equal amounts.",
  "The distance is ~1.96(1)=1.96~ cm.",
  "Subtract and add it to 40 to obtain 38.04 and 41.96.","ordered");
ask("A shorter sample","A process with known standard deviation 4 cm gives 16 independent normal readings of average 38.25 cm. For a change from 40 cm find the p-value to 4 decimal places.",
  c,start(1,0,0),"0.0801","Double the probability below the observed mean.",
  "The standard error is 1 cm, so ~z=-1.75~.",
  "Use ~2\\Phi(-1.75)=0.080118\\ldots~, giving 0.0801.","precision");
ask("A demanding level","An investigator obtains a two-sided p-value of 0.0455 for mean length. Which statement is justified at 1 percent?",
  c,start(16,0,1),"Insufficient evidence of a change","Use the planned level as a probability.",
  "The p-value exceeds 0.01 so the test does not reject.",
  "It leaves a change possible but unsupported at this level.",["The mean is exactly 40 cm","The cutter has certainly changed","Insufficient evidence of a change"]);
ask("Same mean, different claim","A sample gives ~z=1.75~ when testing a normal mean. At 5 percent, which planned alternative leads to rejection?",
  c,start(15,1,0),"An increase only","Compare 1.75 with 1.645 and 1.96.",
  "It exceeds the one-sided upper cutoff of 1.645.",
  "It falls short of the two-sided cutoff of 1.96, so only the upper test rejects.",["An increase only","A change only","Both alternatives"]);

section("Estimate spread from a large sample",undefined,10,[16,17,19],
  "For a sufficiently large independent sample from a population of finite variance, use the central limit theorem. With unknown variance estimate it using ~s^2=\\sum(x_i-\\bar x)^2/(n-1)~. The approximate standard error is ~s/\\sqrt n~. The quality of the approximation depends on sample size and population shape.",
  ["Service times","For 100 independent times the average is 31.8 seconds and the sum of squares about this average is 9900. Then ~s^2=9900/99=100~ and the estimated standard error is 1 second. For ~\\mu=30~ against ~\\mu>30~, the score is 1.8. The approximate p-value 0.0359 supports a longer mean time at 5 percent."]);
ask("A sum about the mean","A sample of 100 service times has ~\\sum(x_i-\\bar x)^2=9900~. Give the unbiased estimate of population variance.",
  d,start(0,0,0),100,"One degree of freedom was used for the mean.",
  "Divide the centred sum by ~100-1=99~.",
  "The variance estimate is ~9900/99=100~.");
ask("More observations","A random sample of 144 service times has estimated population variance 100 square seconds. Give the estimated standard error in seconds.",
  d,start(8,1,0),"5/6","Convert variance to standard deviation.",
  "The estimated standard deviation is 10 seconds.",
  "Divide by 12 to obtain ~10/12=5/6~ second.");
ask("Estimate and test","A sample of 144 times averages 31.5 seconds with sample standard deviation 10 seconds. Find the approximate z score against a benchmark of 30 seconds.",
  d,start(7,1,0),"9/5","Use the standard error of the mean.",
  "The excess is 1.5 seconds and the estimated standard error is ~10/12~.",
  "The score is ~1.5(12)/10=1.8~.");
ask("A longer wait","For 100 independent waits the average is 32 seconds and the unbiased estimate of variance is 100. Test for a rise above 30 seconds. Find the approximate p-value to 4 decimal places.",
  d,start(8,0,1),"0.0228","Use the upper side of the normal distribution.",
  "The estimated standard error is 1 second, giving ~z=2~.",
  "The upper area is ~1-\\Phi(2)\\approx0.0228~, evidence of an increase at 5 percent.","precision");
ask("Recover the centred sum","A random sample of size 144 has unbiased variance estimate 100. Find the sum of squared deviations from the sample mean.",
  d,start(8,1,1),14300,"Reverse the variance estimate.",
  "Multiply the estimate by ~n-1=143~.",
  "The required sum is ~143(100)=14300~.");

section("Design and interpret a test",undefined,12,[21,22,24,26],
  "A critical sample mean is ~\\mu_0+z_c\\sigma/\\sqrt n~ for an upper test with cutoff ~z_c~. To find a minimum sample size for a specified observed difference, solve the score inequality and check adjacent integers. Plan the sample size in advance. Repeatedly testing until significant changes the error probability.",
  ["Can a difference of three be significant?","For normal data with known standard deviation 12 and target 250, an average of 253 has score ~\\sqrt n/4~. To reject in a 5 percent upper test require ~n\\ge(4\\times1.645)^2=43.2964~. At 43 the score is about 1.639, at 44 about 1.658. The smallest size is 44."]);
ask("A fixed difference","A normal sample of 36 has mean 253, known population standard deviation 12 and null mean 250. Find the score.",
  e,start(0,0,0),"3/2","The mean difference is three.",
  "The standard error is ~12/6=2~.",
  "The difference is ~3/2~ standard errors above the target.");
ask("Just below the boundary","For an upper test the observed score is ~\\sqrt{43}/4~. Give the normal p-value to 4 decimal places.",
  e,start(7,0,0),"0.0506","Do not round the score before using it.",
  "The score is about 1.63936.",
  "The upper probability is ~1-\\Phi(\\sqrt{43}/4)\\approx0.0506~, just above 5 percent.","precision");
ask("First rejection","The observed difference is 3 and the known population standard deviation is 12. What is the least sample size that would reject in a normal upper test with cutoff 1.645?",
  e,start(8,0,0),44,"Isolate the square root of the sample size.",
  "Require ~3\\sqrt n/12\\ge1.645~ or ~n\\ge43.2964~.",
  "Round upwards to 44 because 43 misses the threshold.");
ask("A two-sided design","The observed difference from the null mean is 3 and the known normal standard deviation is 12. Using critical values ~\\pm1.96~, find the least sample size that would reject for a change.",
  e,start(16,1,0),62,"Set the absolute score at least as large as 1.96.",
  "Solve ~\\sqrt n/4\\ge1.96~, so ~n\\ge61.4656~.",
  "The smallest whole number meeting this bound is 62.");
ask("A 1 percent test","An upper test uses cutoff 2.326. With known normal standard deviation 12, what is the minimum sample size for an average three above the null mean to reject?",
  e,start(10,0,1),87,"The score is proportional to the square root of sample size.",
  "Solve ~\\sqrt n\\ge4(2.326)=9.304~.",
  "Squaring gives ~n\\ge86.564416~, hence at least 87 observations.");
ask("The evidence in words","A 5 percent upper test of mean output against 250 gives p-value 0.041. Which statement is justified?",
  e,start(10,0,0),"There is evidence that mean output exceeds 250","Interpret the population parameter.",
  "The upper p-value is less than 0.05, so reject the null.",
  "The evidence concerns an increased population average, with individual observations still free to vary.",["Every output exceeds 250","There is evidence that mean output exceeds 250","The null has probability 0.041"]);
ask("Doubling the difference","In a normal test with fixed known spread, the sample size is quartered and the observed difference is doubled. Find the new score divided by the old non-zero score.",
  e,start(12,1,0),1,"The standard error changes as well.",
  "Using one quarter of the sample size doubles the standard error.",
  "Both numerator and denominator double, so their ratio stays the same.");

section("Exit check",undefined,7,[28,29,30],
  "Check why the sample mean has a normal or approximately normal reference distribution. Use its standard error, choose the tail before seeing the data and state the conclusion in the original context.",
  ["Screen brightness","Independent normal brightness readings have known standard deviation 8. A sample of 64 has mean 97.9. Against a target of 100 the score is ~-2.1~. For a reduction, ~\\Phi(-2.1)\\approx0.0179~ gives evidence at 5 percent of lower mean brightness."]);
ask("Exit · variance to error","A normal population has known variance 64. A sample contains 64 independent readings. What is the standard error of its mean?",
  a,start(6,0,0),1,"Divide the variance by 64 first.",
  "The variance of the average is ~64/64=1~.",
  "Its standard deviation is 1.");
ask("Exit · an average below target","A normal sample of 25 has mean 19.1 and known population standard deviation 2. Test against a target of 20. Find the signed score.",
  b,start(3,0,0),"-9/4","Keep the deficit negative.",
  "The standard error is ~2/5=0.4~.",
  "The score is ~(19.1-20)/0.4=-2.25~.");
ask("Exit · check both directions","A test of a normal population mean against any change gives score ~-2.25~. Give the two-sided p-value to 4 decimal places.",
  c,start(0,0,0),"0.0244","Use symmetry around zero.",
  "The lower area is ~\\Phi(-2.25)\\approx0.0122245~.",
  "The combined area is ~2\\Phi(-2.25)\\approx0.0244~.","precision");

export const s2MeanTestDeck=assemble(advancedLessons.find(l=>l.id==="s2MeanTest")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a three-millilitre difference be convincing in one trial and quite ordinary in another?",
  objective:"Test a population mean with known variance or an appropriate large-sample estimate.",
  success:"I can justify the sampling model, find its standard error and explain a one-sided or two-sided decision.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A process normally averages 50 seconds. An independent sample of 100 runs averages 51.5 seconds with a centred sum of squares of 6336. Estimate the population variance and standard error. Test for an increase at 5 percent using a large-sample approximation. Determine whether a planned two-sided test at the same level would reject.",
  examples,notes:[
    ["Reference","Use the null population mean as the centre of the sampling distribution."],
    ["Spread","Divide the population standard deviation by the square root of sample size."],
    ["Large samples","Estimate an unknown variance with the centred sum divided by n minus one."],
    ["Tail","Follow the population alternative and keep the sign until the tail is selected."],
    ["Conclusion","State the evidence about the mean in context at the chosen level."]
  ]
});
