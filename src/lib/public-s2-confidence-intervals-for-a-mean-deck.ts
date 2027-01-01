import {advancedLessons} from "./public-advanced-lessons";
import type {S2MeanIntervalsModel} from "./public-s2-confidence-intervals-for-a-mean-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2MeanIntervalsModel>();
const a="s2MeanIntervalsArea",b="s2MeanIntervalsKnown",c="s2MeanIntervalsSpread",d="s2MeanIntervalsRepeat",e="s2MeanIntervalsWidth";
const start=(...v:number[])=>[...v,0];

section("Split the unused probability",undefined,10,[1,2,4],
  "A two-sided confidence interval uses a central probability C. Each tail contains ~(1-C)/2~. The positive critical value z has left area ~(1+C)/2~ on the standard normal curve. Use the inverse normal function with that left area. In calculations use a supplied value of z when one is given.",
  ["From 95 percent to a normal score","For ~C=0.95~ the two tails together have area 0.05. Each has area 0.025, so the upper cut has left area 0.975. Hence ~z=\\Phi^{-1}(0.975)\\approx1.960~. The lower cut is its negative."]);
ask("What remains?","For a central confidence level of 90 percent, find the probability in each tail.",
  a,start(0,0,0),"1/20","Remove the central area before halving.",
  "The two tails share ~1-0.90=0.10~.",
  "Each receives ~0.10/2=0.05=1/20~.");
ask("Which left area?","For a two-sided 95 percent interval, what probability should be entered in a left-tail inverse normal function for the positive critical value?",
  a,start(12,1,0),"39/40","Add the lower tail to the central area.",
  "The lower tail is ~0.05/2=0.025~.",
  "The required probability is ~0.025+0.95=0.975=39/40~.");
ask("A higher confidence level","Find the positive standard normal critical value for a central 99 percent interval to 3 decimal places.",
  a,start(16,1,1),2.576,"The upper tail has probability 0.005.",
  "Use the left area ~1-0.005=0.995~.",
  "The critical value is ~\\Phi^{-1}(0.995)\\approx2.576~.");
ask("Find the 90 percent cut","Calculate the positive critical value for a two-sided 90 percent interval to 3 decimal places.",
  a,start(7,1,1),1.645,"Distinguish 90 percent central area from 90 percent left area.",
  "The left area at the upper cut is ~0.90+0.05=0.95~.",
  "Using the inverse normal function gives ~1.6448536\\ldots~, or 1.645.");
ask("Read the confidence level","A positive critical value has left probability 0.965. Find the central confidence level as a percentage. Enter a number from 0 to 100.",
  a,start(10,1,0),93,"The two tails have equal probability.",
  "The upper tail has area 0.035, so the two tails together have area 0.07.",
  "The central area is 0.93, giving 93 percent confidence.");

section("Use a known population variance",undefined,10,[6,7,9,10],
  "For a random sample of independent observations from a normal population with known variance ~\\sigma^2~, the mean has standard error ~\\sigma/\\sqrt n~. A two-sided interval for ~\\mu~ is ~\\bar x\\pm z\\sigma/\\sqrt n~. Its margin of error is the distance from the sample mean to either endpoint.",
  ["Calibrate a balance","Sixteen independent normal readings have sample mean 50 g and known population SD 8 g. The standard error is 2 g. Using ~z=1.96~, the 95 percent interval is ~50\\pm3.92~, or 46.08 to 53.92 g. It estimates the mean reading of the balance."]);
ask("Select the correct SD","The population is normal with known variance 64. A random sample of 16 has mean 46. Find the standard error of the mean.",
  b,start(0,0,0),2,"Convert variance to standard deviation first.",
  "The population SD is ~\\sqrt{64}=8~.",
  "Divide by ~\\sqrt{16}=4~ to get 2.");
ask("A complete interval","For a normal population with known SD 8, a sample of 16 has mean 50. Use ~z=1.96~ to give the two 95 percent confidence limits, lower first.",
  b,start(8,0,0),[46.08,53.92],"Multiply the standard error by 1.96.",
  "The margin is ~1.96(8/4)=3.92~.",
  "Calculate ~50-3.92=46.08~ and ~50+3.92=53.92~.","ordered");
ask("A 99 percent margin","A random sample of 36 comes from a normal population of known SD 9. Use ~z=2.576~ to find the 99 percent margin of error.",
  b,start(10,1,1),3.864,"The margin is half the full width.",
  "The standard error is ~9/6=1.5~.",
  "Multiplying gives ~2.576(1.5)=3.864~.");
ask("Find the lower endpoint","A random sample of 25 normal measurements has mean 72. The known population variance is 100. With ~z=1.645~, find the lower 90 percent confidence limit.",
  b,start(14,1,0),68.71,"Subtract the margin from the observed mean.",
  "The standard error is ~10/5=2~. The margin is ~1.645(2)=3.29~.",
  "The lower limit is ~72-3.29=68.71~.");
ask("Recover the sample mean","A symmetric two-sided interval for a population mean has limits 14.2 and 19.8. Find the sample mean used to construct it.",
  b,start(6,1,1),17,"Locate the midpoint.",
  "In a symmetric interval the upper and lower distances from the sample mean are equal.",
  "The centre is ~(14.2+19.8)/2=17~.");

section("Estimate the standard error",undefined,11,[11,12,14,15],
  "For a large independent sample, the CLT can justify a normal approximation. When the population variance is unknown, estimate it by ~s^2=S_{xx}/(n-1)~. Use ~s/\\sqrt n~ in the margin. This is a large-sample approximation. A small sample with unknown population variance requires separate justification.",
  ["From totals to an interval","For 64 observations with mean 50 and corrected sum of squares 4032, ~s^2=4032/63=64~. The estimated standard error is ~8/8=1~. Using ~z=1.96~, the approximate 95 percent interval is 48.04 to 51.96."]);
ask("Variance from a corrected sum","A random sample of 64 gives ~\\sum(x-\\bar x)^2=1008~. Find the unbiased variance estimate.",
  c,start(0,0,0),16,"Use one less than the sample size.",
  "The corrected sum is already given. No further mean correction is needed.",
  "The estimate is ~1008/63=16~.");
ask("Estimate the standard error","A sample of 64 has unbiased variance estimate 64. Find the estimated standard error of the sample mean.",
  c,start(8,0,0),1,"Use the square root of the variance estimate.",
  "The estimated individual SD is 8.",
  "Dividing by ~\\sqrt{64}~ gives ~8/8=1~.");
ask("A large sample of orders","For 100 independent orders, mean cost is 28 and the sample SD calculated with divisor 99 is 10. Use ~z=1.96~ for an approximate 95 percent interval. Give both limits, lower first.",
  c,start(12,1,0),[26.04,29.96],"Calculate the estimated standard error before the margin.",
  "The estimated standard error is ~10/\\sqrt{100}=1~.",
  "The limits are ~28-1.96=26.04~ and ~28+1.96=29.96~.","ordered");
ask("Summary data","A random sample of 100 has ~\\sum x=2000~ and ~\\sum x^2=43564~. Use ~z=1.96~ to calculate the upper limit of an approximate 95 percent interval for the mean.",
  c,start(5,1,1),21.176,"First estimate the variance using the two totals.",
  "The mean is 20 and ~s^2=(43564-2000^2/100)/99=36~. The estimated standard error is 0.6.",
  "The upper limit is ~20+1.96(0.6)=21.176~.");
ask("A small sample","Five measurements come from a strongly skewed population of unknown variance. What is the difficulty with using a large-sample normal interval here?",
  c,start(9,0,1),"Neither the normal approximation nor a stable SD estimate is assured","Check the shape, sample size and available variance information.",
  "Five observations may retain substantial skew in their mean, and the sample SD may be unstable.",
  "These data do not justify the large-sample normal interval. A larger independent sample would help.",["The sample mean is undefined","Every possible interval has zero width","Neither the normal approximation nor a stable SD estimate is assured"]);

section("Interpret repeated coverage",undefined,10,[16,17,19],
  "The population mean is fixed. Repeated random samples give different intervals. Under the model, a procedure with 95 percent confidence covers the true mean in 95 percent of repetitions in the long run. For an observed interval, report the parameter, limits, units and confidence level.",
  ["What a set of intervals shows","A procedure gives 200 intervals from independent samples with a known population SD. At 90 percent confidence the expected number covering the fixed mean is ~200(0.90)=180~. The actual count can differ. Each observed interval either covers the mean or misses it."]);
ask("Explain a confidence statement","A 95 percent confidence interval for a population mean is 18 to 22 minutes. Which interpretation describes the confidence level?",
  d,start(0,0,0),"In repeated sampling the method covers the true mean about 95 percent of the time","Identify what varies across repetitions.",
  "Intervals vary with the sampled times. The true population mean stays fixed.",
  "The 95 percent describes long-run coverage of that mean by the method.",["95 percent of individual times lie between 18 and 22","In repeated sampling the method covers the true mean about 95 percent of the time","The sample mean lies in this interval with probability 0.95"]);
ask("Expected misses","Under an exact 99 percent procedure, how many intervals out of 500 are expected to miss the true mean?",
  d,start(8,1,0),5,"Use the complement of the confidence level.",
  "The chance of missing the mean in a repetition is ~1-0.99=0.01~.",
  "The expected count is ~500(0.01)=5~.");
ask("Observed coverage","In 80 trials, 74 intervals contain the known simulated mean. Find the observed coverage as a percentage.",
  d,start(12,0,1),92.5,"The denominator is the number of intervals constructed.",
  "The observed fraction is ~74/80=0.925~.",
  "Multiply by 100 to obtain 92.5 percent. A finite run need not match the stated confidence exactly.");
ask("Which interval misses?","In a simulation the true mean is 50. Which interval fails to cover it?",
  d,start(4,1,1),"50.2 to 56.8","Include an endpoint if it equals the true value.",
  "The second interval ends at 50, and the third contains 50 in its interior.",
  "The first has lower limit 50.2, so it lies completely above 50.",["50.2 to 56.8","47.5 to 50.0","49.6 to 52.1"]);
ask("Change the level","Using the same sample and known SD, which change occurs when a two-sided confidence level rises from 90 to 99 percent?",
  d,start(9,0,0),"The interval becomes wider about the same centre","Only the critical value changes in the formula.",
  "The positive critical value increases while the sample mean and standard error stay fixed.",
  "The margin therefore increases on both sides of the same centre.",["The sample mean must decrease","The interval becomes narrower","The interval becomes wider about the same centre"]);

section("Design for width",undefined,12,[21,22,24,26],
  "For known positive SD and confidence level, full width is ~W=2z\\sigma/\\sqrt n~. For a maximum margin d require ~n\\ge(z\\sigma/d)^2~. A width limit W gives ~d=W/2~. Round the required sample size upwards and check that the previous integer fails.",
  ["Plan a survey","With known SD 8 and ~z=1.96~, a total width no greater than 4 requires margin at most 2. Then ~n\\ge(1.96\\times8/2)^2=61.4656~. Take at least 62 observations. With 61, the margin still exceeds 2."]);
ask("From width to margin","A two-sided interval must have width no greater than 6 units. What is the largest acceptable margin of error?",
  e,start(0,0,0),3,"The margin is measured from the centre.",
  "There is one margin below and one above the sample mean.",
  "Their sum is the width, so the maximum margin is ~6/2=3~.");
ask("Minimum number of observations","A normal population has known SD 8. For 95 percent confidence take ~z=1.96~. Find the least n for a full width at most 4.",
  e,start(4,0,0),62,"Use the half-width when solving for n.",
  "The condition is ~1.96(8)/\\sqrt n\\le2~, giving ~n\\ge61.4656~.",
  "Round up to 62. At 61 the squared requirement is still unmet.");
ask("A different SD","A normal process has known SD 12. Use ~z=1.96~ to obtain the smallest sample size giving a margin of at most 2.",
  e,start(8,1,0),139,"The upper bound is already a margin.",
  "Require ~n\\ge(1.96\\times12/2)^2=138.2976~.",
  "The first integer to satisfy the inequality is 139.");
ask("Higher confidence","With population SD 8 and ~z=2.576~, find the least sample size giving a 99 percent interval of width at most 4.",
  e,start(6,0,1),107,"Set the desired margin equal to 2.",
  "The calculation gives ~n\\ge(2.576\\times8/2)^2=106.172416~.",
  "Choosing 106 would fall short, so use 107.");
ask("Achieved width","Known population SD is 8, sample size is 256 and ~z=1.96~. Calculate the full width of the interval.",
  e,start(12,0,0),1.96,"First find the margin and then double it.",
  "The standard error is ~8/16=0.5~ and the margin is 0.98.",
  "Thus the full width is ~2(0.98)=1.96~.");
ask("Recover the SD","A two-sided interval constructed with ~z=1.96~ and sample size 100 has width 3.92. Find the known population SD used.",
  e,start(14,1,0),10,"Reverse the width calculation.",
  "The margin is 1.96, so ~1.96\\sigma/10=1.96~.",
  "Cancelling the positive critical value gives ~\\sigma=10~.");
ask("Reduce the width","A sample of 50 gives a certain interval width. At the same confidence level and known positive SD, find the sample size that reduces it to one third.",
  e,start(16,1,1),450,"Width varies inversely with the square root of n.",
  "A factor of three in the denominator requires multiplying n by nine.",
  "The new sample size is ~9(50)=450~.");

section("Exit check",undefined,7,[28,29,30],
  "State whether the interval uses known variance under normality or a large-sample approximation. Identify the critical value from both tails and keep the margin distinct from the full width.",
  ["Stated confidence in context","A normal mass measurement has known SD 3 g. For 36 independent measurements with mean 12 g and ~z=1.96~, the margin is ~1.96(3/6)=0.98~ g. We are 95 percent confident that the population mean mass is between 11.02 and 12.98 g."]);
ask("Exit · critical area","Find the left-tail probability for the positive critical value of a central 98 percent interval.",
  a,start(15,1,0),"99/100","Split the missing probability evenly.",
  "The excluded area is 0.02, leaving 0.01 on each side.",
  "The left area at the upper cut is ~1-0.01=0.99~.");
ask("Exit · known spread","A random sample of 36 normal readings has mean 15. Use known SD 6 and ~z=1.96~ to find the lower 95 percent confidence limit.",
  b,start(11,1,0),13.04,"Use the standard error of the mean.",
  "The standard error is ~6/6=1~ and the margin is 1.96.",
  "Subtract to obtain ~15-1.96=13.04~.");
ask("Exit · estimated spread","For 100 observations with unbiased variance estimate 64, find the approximate 95 percent margin of error using ~z=1.96~.",
  c,start(8,1,0),1.568,"Take the square root of the variance estimate.",
  "The estimated standard error is ~8/10=0.8~.",
  "The margin is ~1.96(0.8)=1.568~.");

export const s2MeanIntervalsDeck=assemble(advancedLessons.find(l=>l.id==="s2MeanIntervals")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"If confidence is 95 percent, what stays fixed and what changes when we repeat the survey?",
  objective:"Construct and interpret a two-sided confidence interval for a population mean and plan a sample size for a given width.",
  success:"I can choose the standard error, split the tails and explain confidence through repeated sampling.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"A normal process has known SD 5 ml. A random sample of 25 fills has mean 102 ml. Use z equal to 1.96 to calculate a 95 percent interval. Explain what the confidence level means. Determine the smallest sample size for a total width of at most 2 ml.",
  examples,notes:[
    ["Critical value","For central confidence C use left area ~(1+C)/2~."],
    ["Known SD","Use ~\\bar x\\pm z\\sigma/\\sqrt n~ for a normal population."],
    ["Large sample","With unknown variance estimate the standard error by ~s/\\sqrt n~."],
    ["Meaning","Confidence measures long-run coverage of the true mean."],
    ["Precision","The full width is twice the margin."]
  ]
});
