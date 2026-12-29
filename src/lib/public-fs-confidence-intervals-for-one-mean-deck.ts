import {advancedLessons} from "./public-advanced-lessons";
import type {FSMeanIntervalModel} from "./public-fs-confidence-intervals-for-one-mean-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSMeanIntervalModel>();
const band="fsCentralBand",raw="fsRawInterval",size="fsTWidths",law="fsIntervalLaw",repeat="fsCoverageRows";
const start=(...v:number[])=>[...v,0];

section("Turn central area into a multiplier",undefined,10,[1,2,4],
  "A two-sided confidence interval for a population mean uses an estimate plus or minus a margin. The margin equals a critical multiplier times the standard error. For central confidence ~1-\\alpha~, place ~\\alpha/2~ in each tail. The cumulative column for the positive multiplier is ~1-\\alpha/2~. For a small independent normal sample of size n with unknown variance use the t row ~n-1~.",
  ["Read a central 90% region","For a sample of nine normal observations with unknown variance, the reference row is 8. A central probability of 0.90 leaves 0.05 at each end. The positive entry in column 0.95 is 1.860. The central area runs from −1.860 to 1.860 on the t scale."]);
ask("Share the uncovered area","A central 95% confidence interval is required. What probability belongs in each tail of the reference distribution?",
  band,start(6,0),"0.025","Remove the central area before dividing.",
  "The uncovered probability is ~1-0.95=0.05~.",
  "Equal tails split it into ~0.05/2=0.025~ at each end.");
ask("Select the cumulative column","A central 98% interval is needed. What cumulative probability heads the column for the positive critical value?",
  band,start(7,1),"0.99","Include the left tail in the cumulative probability.",
  "The upper tail contains ~0.02/2=0.01~.",
  "The area to the left of the positive endpoint is therefore ~1-0.01=0.99~.");
ask("Recover a confidence level","A symmetric interval uses the positive critical entry from column 0.995. Give the central confidence level as a percentage, entering just the number.",
  band,start(8,0),99,"Remove both tails, each equal to one minus the column heading.",
  "Each tail has area ~1-0.995=0.005~.",
  "The central area is ~1-2(0.005)=0.99~, giving 99%.");
ask("Identify both table coordinates","A random sample of nine observations comes from a normal population of unknown variance. Give the t row and cumulative column for a central 95% interval in that order.",
  band,start(6,1),[8,"0.975"],"The sample mean costs one degree of freedom.",
  "The row is ~9-1=8~. The right tail receives ~0.05/2=0.025~.",
  "Use row 8 and column ~1-0.025=0.975~.","ordered");
ask("Compare uncertainty about spread","For a normal sample of nine, the sample standard deviation is numerically equal to the population standard deviation in a comparison model. At 95%, why is the unknown-variance interval wider?",
  band,start(6,1),"Estimating the spread requires a larger critical multiplier","Compare the two reference curves at equal central area.",
  "With the same numerical spread and sample size, both standard errors have the same value.",
  "The heavier tails of the t law give 2.306 on row 8 compared with 1.960 for the normal curve.",
  ["The centre must change","Estimating the spread requires a larger critical multiplier","The sample mean becomes a population parameter","The sample size doubles"]);

section("Build a small-sample t interval",undefined,10,[6,7,9,10],
  "For independent normal observations with unknown variance, the central interval is ~\\bar x\\pm t_{1-\\alpha/2,n-1}s/\\sqrt n~. Calculate the unbiased variance using ~s^2=(\\sum x^2-(\\sum x)^2/n)/(n-1)~. The sample standard deviation s measures individual spread. The estimated standard error ~s/\\sqrt n~ measures uncertainty about the mean.",
  ["Five cable lengths","Lengths 17, 19, 20, 21 and 23 m have mean 20 m. The squared deviations total 20, so ~s^2=5~ and the estimated standard error is 1 m. Row 4 gives 2.776 for a central 95% interval. Using that entry gives ~20\\pm2.776~, from 17.224 to 22.776 m."]);
ask("Calculate the centre","A sample of five fill masses is 19, 21, 22, 23 and 25 grams. Find the centre of the usual t interval for the population mean.",
  raw,start(6,0),22,"The interval is symmetric about a sample statistic.",
  "The total of the five masses is 110 grams.",
  "The sample mean is ~110/5=22~ grams. The multiplier will determine the width.");
ask("Use the corrected variance","Five independent normal fill masses have total 110 and sum of squares 2440. Find the unbiased estimate of population variance.",
  raw,start(6,0),5,"First find the sum of squared deviations.",
  "Subtract the mean correction to give ~2440-110^2/5=20~.",
  "Divide by four degrees of freedom to obtain ~s^2=20/4=5~.");
ask("Choose the denominator","A small normal sample has size 5 and unbiased variance estimate 5. Which estimated standard error should be multiplied by the t entry?",
  raw,start(6,0),1,"The variance of a mean is the population variance divided by the sample size.",
  "Estimate the variance of the mean by ~s^2/n=5/5=1~.",
  "Taking the positive square root gives ~\\mathrm{SE}=1~.");
ask("Give both endpoints","Five normal readings have mean 22 and sample variance 5. The population variance is unknown. Use the 95% t multiplier 2.776. Give the lower and upper confidence limits in that order.",
  raw,start(6,0),["19.224","24.776"],"First find the margin.",
  "The estimated standard error is ~\\sqrt{5/5}=1~. Multiply by 2.776.",
  "The limits are ~22-2.776=19.224~ and ~22+2.776=24.776~.","ordered");
ask("Observe a narrower interval","For a sample of five normal readings with mean 22, halve each deviation from the mean. The new sample variance is 1.25. Using a multiplier of 2.776, find the new full width.",
  raw,start(6,1),"2.776","A width contains two margins.",
  "The estimated standard error becomes ~\\sqrt{1.25/5}=0.5~. Each margin is ~2.776(0.5)=1.388~.",
  "The full width is ~2(1.388)=2.776~. The midpoint remains 22.");

section("Investigate sample size and confidence",undefined,11,[11,12,14,15],
  "The width of a two-sided t interval is ~2t_{1-\\alpha/2,n-1}s/\\sqrt n~. Holding the observed spread and confidence level fixed, a larger sample reduces both the multiplier and the standard error. At fixed data, higher confidence requires a larger central area and wider limits.",
  ["A controlled comparison","For mean 30, sample standard deviation 3 and nine normal observations, the standard error is 1. On row 8 the 90% and 95% multipliers are 1.860 and 2.306. The widths are 3.720 and 4.612. The interval centre stays at 30."]);
ask("Locate a row in the model","The sample-size model displays n = 4 on row 1 and increases n by one per row. Which t degrees of freedom apply to display row 6?",
  size,start(5,0),8,"First recover the sample size, then subtract one.",
  "Display row 6 corresponds to ~4+5=9~ readings.",
  "The required t row is ~9-1=8~. The graph’s row number is only a label for the design.");
ask("Compute a 90% margin","A random normal sample has size 9 and sample standard deviation 3. Use a 90% t multiplier of 1.860. Find the margin of error.",
  size,start(5,1),"1.86","Multiply the critical magnitude by the estimated standard error.",
  "The standard error estimate is ~3/\\sqrt9=1~.",
  "The margin is ~1.860(1)=1.860~. It is half the width.");
ask("Calculate the extra width","For the same standard error of 1, raising confidence changes the t multiplier from 1.860 to 2.306. By how much does the full width increase?",
  size,start(5,0),"0.892","Both ends move away from the centre.",
  "Each endpoint moves outwards by ~2.306-1.860=0.446~.",
  "The increase in full width is ~2(0.446)=0.892~.");
ask("Distinguish two effects of sample size","Two independent normal studies have the same estimated standard deviation and confidence level. Why can the smaller sample have a wider t interval?",
  size,start(0,0),"It has both a larger standard error and a larger t multiplier","Check the two factors in the margin separately.",
  "With the same s, a smaller n raises ~s/\\sqrt n~.",
  "It also reduces degrees of freedom, increasing the positive critical magnitude at the same central confidence.",
  ["The sample mean must rise","Its variance divisor must be n","It has both a larger standard error and a larger t multiplier","The confidence level falls automatically"]);
ask("Compare equal-spread designs","With sample standard deviation fixed at 3, sample size rises from 4 to 9. What fraction of the original estimated standard error remains?",
  size,start(5,0),"2/3","Compare the errors before applying any t multipliers.",
  "Initially the error is ~3/2~. At n = 9 it is ~3/3=1~.",
  "The ratio is ~1/(3/2)=2/3~. The full interval width also depends on the change of multiplier.");

section("Choose t or normal and check a claim",undefined,10,[16,17,19],
  "When normal sampling and a known population standard deviation justify a z interval, use ~\\bar x\\pm z_{1-\\alpha/2}\\sigma/\\sqrt n~. A sufficiently large independent sample with finite variance may allow an approximate normal interval using s. A two-sided test and its matching confidence interval use the same reference law and standard error.",
  ["Does 50 fit?","Take nine normal readings with mean 52.1. If the population standard deviation is known to be 3, a 95% interval using 1.960 is [50.140, 54.060]. If 3 is instead the sample standard deviation and population spread is unknown, use 2.306. The interval [49.794, 54.406] includes 50."]);
ask("Construct the known-spread interval","Nine independent normal readings have mean 52.1 and known population standard deviation 3. Using 1.960, enter the 95% lower and upper limits in order.",
  law,start(7,0),["50.14","54.06"],"Use the population spread directly.",
  "The standard error is ~3/\\sqrt9=1~. The margin is 1.960.",
  "Subtract and add 1.960 to obtain 50.140 and 54.060.","ordered");
ask("Reconsider an estimated spread","Nine independent normal readings have mean 52.1 and sample standard deviation 3. The population variance is unknown. Use row 8 and multiplier 2.306. Find the lower 95% confidence limit.",
  law,start(7,1),"49.794","Use the sample spread with the t multiplier.",
  "The estimated margin is ~2.306(3/3)=2.306~.",
  "The lower limit is ~52.1-2.306=49.794~. It lies below 50.");
ask("Explain a test decision","A 95% t interval for a population mean is [49.794, 54.406]. What would the matching two-sided t-test of a mean of 50 conclude at 5%?",
  law,start(7,1),"Insufficient evidence of a difference from 50","Check whether the target lies inside the interval.",
  "The value 50 lies strictly between the bounds.",
  "The observed statistic is inside the central t region. The test does not establish that the mean differs from 50.",
  ["The population mean is exactly 50","Insufficient evidence of a difference from 50","The mean is certainly larger than 50","The result must be significant at 1%"]);
ask("Construct a large-sample approximation","An independent random sample of 144 delivery times from a population of finite variance has mean 26 minutes and sample standard deviation 6 minutes. Assume the large-sample approximation is suitable. Use 1.960 to find the approximate 95% margin.",
  law,start(4,0),"0.98","Estimate the standard error with the sample standard deviation.",
  "The estimated standard error is ~6/\\sqrt{144}=0.5~ minute.",
  "The approximate normal margin is ~1.960(0.5)=0.98~ minute.");
ask("Explain an unreliable interval","A convenience sample of the first six online reviews gives a narrow interval for the mean rating of all customers. Which issue survives even a correct t calculation?",
  law,start(5,1),"The sample may systematically miss other customers","Check how the observations entered the sample.",
  "Leaving a review and responding early may be related to a customer’s experience.",
  "The interval calculation cannot correct selection bias. Its nominal coverage need not apply to all customers.",
  ["The lower limit must be negative","The confidence must be exactly 50%","The sample may systematically miss other customers","Changing units would fix the sample"]);

section("Understand repeated coverage",undefined,12,[21,22,24,26],
  "For a valid 95% confidence procedure the population mean is fixed. Before sampling, the interval is random. In repeated sampling under the model, about 95% of the intervals will contain the true mean in the long run. A particular computed interval either covers that mean or misses it. The interval concerns a population mean, not the range of individual readings.",
  ["A small display of intervals","Nine illustrative sample means are shown around a fixed population mean of 100. Each standard error is 1. Using a normal margin of 1.960, the example means 97.9 and 102.8 give intervals missing 100. Seven of the nine cover it. A small chosen display need not reproduce the long-run rate."]);
ask("Read a missed interval","In row 4 of the coverage model, the sample mean is 97.9 and the known standard error is 1. Using a margin of 1.960, find the upper endpoint.",
  repeat,start(4,0),"99.86","Add the positive margin to the sample mean.",
  "The upper limit is ~97.9+1.960=99.860~.",
  "It lies below the fixed mean of 100, so this illustrative interval misses it.");
ask("Change the procedure","Keep the row 4 sample mean of 97.9 and known standard error of 1. With a 99% normal multiplier of 2.576, does the interval cover 100?",
  repeat,start(4,1),"Yes, its upper endpoint is 100.476","Compare the distance to 100 with the new margin.",
  "The interval is ~97.9\\pm2.576~, giving [95.324, 100.476].",
  "The fixed mean 100 lies inside these bounds. The same data previously gave a narrower interval.",
  ["No, the centre is below 100","Yes, its upper endpoint is 100.476","Yes, its centre becomes 100","No, the interval moves to the left"]);
ask("Inspect every row","Use 99% confidence in the repeated-sample model. How many of its nine illustrative intervals still miss the true mean 100?",
  repeat,start(8,1),1,"A row misses if its centre is more than 2.576 units from 100.",
  "The row with mean 102.8 is 2.8 units above the true mean. Its lower endpoint is about 100.224.",
  "All other centres are closer than 2.576 units, so exactly one interval misses.");
ask("Interpret the confidence level","Which statement gives the repeated-sampling meaning of a 95% confidence procedure for a population mean?",
  repeat,start(6,0),"About 95% of intervals from repeated samples cover the fixed mean","Think about which quantity varies across samples.",
  "Every fresh sample produces new limits. The population parameter stays fixed.",
  "Under the model the long-run proportion of intervals containing that parameter is about 0.95.",
  ["95% of all readings lie within the observed interval","About 95% of intervals from repeated samples cover the fixed mean","The population mean changes in 95% of studies","Exactly 19 intervals in every 20 cover the mean"]);
ask("Count expected misses","A laboratory repeatedly uses a valid 95% procedure in 240 independent trials. What is the expected number of intervals that miss the true mean?",
  repeat,start(2,0),12,"Each interval misses with probability 0.05.",
  "The expected number is the sum of the 240 miss probabilities.",
  "Thus ~240(0.05)=12~. An actual batch can have a different count.");
ask("Interpret an individual prediction","A confidence interval for a population mean mass is [99, 103] g. Which conclusion about the next object is justified by this interval alone?",
  repeat,start(9,0),"The interval gives no stated coverage for the next individual mass","Identify the parameter being estimated.",
  "The calculation quantifies uncertainty in the population mean using the standard error of a mean.",
  "An individual mass has its own variability. Predicting it requires a separate prediction procedure.",
  ["The next mass must be in this interval","The next mass is exactly 101 g","The interval gives no stated coverage for the next individual mass","Every object outside it is defective"]);
ask("Measure a translation","A correction adds 0.4 units to every reading in one sample. The estimated standard deviation and sample size remain unchanged. By how much does the lower confidence limit increase at the same level?",
  raw,start(5,0),"0.4","Consider the centre and the margin separately.",
  "The sample mean increases by 0.4, while each deviation from that mean stays unchanged.",
  "The margin is unchanged, so the lower and upper limits each move up by 0.4.");

section("Report a small-sample interval",undefined,7,[28,29,30],
  "State the population mean being estimated. Identify the sampling assumptions and whether the population spread is known. Show the standard error, reference row and cumulative column, then report both limits in context. Use the same reference for any matching two-sided test.",
  ["A balance check","Nine independent normal readings average 30 g with sample standard deviation 3 g. Unknown variance requires the t reference. Using the central 95% multiplier 2.306 gives [27.694, 32.306] g. The target 33 g falls outside these limits, so the matching two-sided test rejects at 5%."]);
ask("Exit · reconstruct the margin","Five independent normal measurements of solution volume have total 100 ml and sum of squares 2020 square ml. Population variance is unknown. Using 2.776, find the 95% margin.",
  raw,start(4,0),"2.776","Recover the corrected sum before using the t multiplier.",
  "The corrected sum is ~2020-100^2/5=20~. Thus ~s^2=5~ and the estimated standard error is 1 ml.",
  "The margin is ~2.776(1)=2.776~ ml.");
ask("Exit · state the interval","Five solution volumes average 20 ml and give a 95% margin of 2.776 ml. Enter the lower and upper confidence limits in that order.",
  raw,start(4,0),["17.224","22.776"],"Move equally far down and up from the centre.",
  "The lower confidence limit is ~20-2.776=17.224~ ml.",
  "The upper confidence limit is ~20+2.776=22.776~ ml.","ordered");
ask("Exit · evaluate a specification","A 95% t interval for a population mean volume is [17.224, 22.776] ml. A supplier claims that the mean is 23 ml. What follows from the matching two-sided 5% test?",
  raw,start(4,0),"Evidence that the population mean differs from 23 ml","Check the claim against both limits.",
  "The value 23 ml is above 22.776 ml and outside the interval.",
  "Reject the claim of a mean of 23 ml at 5%. This conclusion concerns the population mean, with no guarantee about any one container.",
  ["Every container holds less than 23 ml","Evidence that the population mean differs from 23 ml","The population mean equals 20 ml exactly","Insufficient evidence because 23 lies near the interval"]);

export const fsMeanIntervalDeck=assemble(advancedLessons.find(l=>l.id==="fsMeanInterval")!,groups,cards,{model:band,seed:start(6,1)},{
  hook:"Nine intervals come from nine different samples. The true mean is fixed. Which of the intervals will reach it?",
  objective:"Construct and interpret a confidence interval for one mean, including a small normal sample of unknown variance.",
  success:"I can justify the multiplier, calculate a margin and explain coverage across repeated samples.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Intervals for one mean",
  homework:"Sixteen independent normal times have mean 12 s and sample standard deviation 2 s. Find the estimated standard error. Use the 95% t multiplier 2.131 to construct the interval. A proposed mean is 13 s. Compare the matching 5% decision with the decision if 2 s were a known population standard deviation and the multiplier were 1.960.",
  examples,notes:[
    ["Estimate","Use the sample mean as the centre."],
    ["Reference","Check the design, normality and the source of the spread."],
    ["Column","Split the uncovered probability equally between two tails."],
    ["Width","Multiply the standard error by the critical magnitude and double the margin."],
    ["Coverage","Repeat the sampling procedure while keeping the population mean fixed."]
  ]
});
