import {advancedLessons} from "./public-advanced-lessons";
import type {FSGapIntervalModel} from "./public-fs-confidence-intervals-for-differences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSGapIntervalModel>();
const reverse="fsReverseLimits",pooled="fsTwoSampleLimits",normal="fsNormalGapLimits",matched="fsPairLimits",claim="fsGapReference";
const start=(...v:number[])=>[...v,0];

section("Define the difference and identify the units",undefined,10,[1,2,4],
  "Define ~\\Delta=\\mu_A-\\mu_B~ in the order requested. An interval estimates this signed gap, with centre ~\\bar x_A-\\bar x_B~ for independent samples. Reversing the order converts limits ~[L,U]~ to ~[-U,-L]~. Keep the original units and state whether larger or smaller values represent improvement.",
  ["Time spent waiting","A boarding system gives an interval of [−4.2, −1.6] minutes for the new mean wait minus the old mean wait. Every value is negative. For the mean saving, old minus new, the interval is [1.6, 4.2] minutes. Reversing the order changes the signs and swaps the endpoints."]);
ask("Label the contrast","A trial reports mean outputs 23 for A and 20 for B. The requested population parameter is the mean of B minus the mean of A. What is its point estimate?",
  reverse,start(7,1),-3,"Place the requested group first.",
  "Estimate ~\\mu_B~ by 20 and ~\\mu_A~ by 23.",
  "The signed estimate is ~20-23=-3~ output units.");
ask("Reflect an entire interval","An interval for A minus B is [1.04, 4.96]. Give the lower and upper limits for B minus A in that order.",
  reverse,start(7,0),["-4.96","-1.04"],"Negation reverses inequalities.",
  "Every possible difference changes sign. The largest positive value becomes the smallest negative value.",
  "The new limits are −4.96 and −1.04. The width stays 3.92.","ordered");
ask("Interpret a negative difference","An interval for mean delivery time with route A minus route B is [−3.96, −0.04] minutes. Which interpretation has the correct direction?",
  reverse,start(2,0),"The interval supports a shorter mean time for A","Consider what a negative value of A minus B means.",
  "Both limits are below zero. Every difference within the interval has the A mean below the B mean.",
  "The interval supports a lower mean time for A. It makes no claim about every individual delivery.",
  ["A is slower on average","Every A delivery finishes first","The interval supports a shorter mean time for A","The two population means are equal"]);
ask("Locate equality","An interval for the population mean gap is [−0.96, 2.96]. Which statement follows for a matching test of zero gap?",
  reverse,start(5,0),"Zero remains compatible with these data","Check the signs at the two endpoints.",
  "The interval spans both negative and positive gaps.",
  "Zero lies inside, so the matching two-sided test does not reject equality. The interval also contains nonzero differences.",
  ["Zero remains compatible with these data","The positive difference is established","The true gap must be zero","A negative difference is established"]);
ask("Audit the units","The original measurements are costs in dollars. What units must the half-width of an interval for the difference of mean costs have?",
  reverse,start(6,0),"Dollars","The half-width is added to the difference of means.",
  "The parameter and its estimate are measured in dollars. A critical multiplier has no units.",
  "The standard error and the margin therefore have units of dollars.",
  ["Square dollars","Observations","Dollars","Degrees of freedom"]);

section("Use a pooled t interval for independent samples",undefined,10,[6,7,9,10],
  "Independent normal samples with a common unknown variance give a pooled t interval. Recover ~s_p^2=((n_A-1)s_A^2+(n_B-1)s_B^2)/(n_A+n_B-2)~. Multiply ~s_p\\sqrt{1/n_A+1/n_B}~ by the t multiplier on row ~n_A+n_B-2~. Add and subtract this margin from the observed gap.",
  ["Two production lines","Two independent samples of eight have means 41 and 38, variance estimates 2 and 6 and an assumed common population variance. The pooled estimate is 4, giving ~\\mathrm{SE}=\\sqrt{4(1/8+1/8)}=1~. With the row 14 multiplier 2.145, the central 95% limits are ~3\\pm2.145~, or [0.855, 5.145]."]);
ask("Recover the pooled estimate","Independent groups of size eight give unbiased variance estimates 2 and 6. Under a common variance model, what pooled estimate should enter the interval calculation?",
  pooled,start(7,0),4,"Recover each corrected sum from seven degrees of freedom.",
  "The contributions are ~7(2)=14~ and ~7(6)=42~.",
  "Their sum divided by 14 is ~56/14=4~.");
ask("Calculate a pooled standard error","Two independent samples of sizes 6 and 12 have a pooled variance estimate of 9. Find the estimated standard error of their mean difference.",
  pooled,start(6,0),"3/2","Add the two reciprocal sample sizes.",
  "The variance estimate of the difference is ~9(1/6+1/12)=9/4~.",
  "The positive square root is ~3/2=1.5~.");
ask("Pick the table row and column","A central 90% pooled t interval uses independent samples of sizes 6 and 12. Enter the row and cumulative column in that order.",
  pooled,start(4,0),[16,"0.95"],"Fit two means and allocate 5% to each tail.",
  "There are ~6+12-2=16~ degrees of freedom.",
  "A central 90% region leaves 5% on the right, giving the cumulative column 0.95.","ordered");
ask("Report a gap in either direction","Two samples of eight give a gap of −2 with pooled standard deviation 2. Using a 95% t entry of 2.145, find both limits in increasing order.",
  pooled,start(2,0),["-4.145","0.145"],"The negative centre is part of both endpoint calculations.",
  "The estimated standard error is ~2\\sqrt{1/8+1/8}=1~.",
  "The limits are ~-2-2.145=-4.145~ and ~-2+2.145=0.145~.","ordered");
ask("Measure the effect of more variation","Both independent groups have size 8. Their sample variance estimates change from 2 and 6 to 2 and 14. Assuming the same model and confidence level, by what factor does the width increase? Give three decimal places.",
  pooled,start(7,1),"1.414","Compare the pooled variances and then take the square root.",
  "The pooled variance rises from 4 to 8. The degrees of freedom and reciprocal sizes stay fixed.",
  "The width ratio is ~\\sqrt{8/4}=\\sqrt2=1.414213\\ldots~, giving 1.414.","precision");

section("Use separate variances in a normal interval",undefined,11,[11,12,14,15],
  "For independent normal populations with known variances, use a normal multiplier with ~\\mathrm{SE}=\\sqrt{\\sigma_A^2/n_A+\\sigma_B^2/n_B}~. For independent samples sufficiently large to justify a normal approximation, use the two unbiased variance estimates separately if the population variances are unknown. Equal population variances are unnecessary for these procedures.",
  ["A precision study","Independent normal samples have sizes 8 and 18 with known variances 4 and 9. The standard error is ~\\sqrt{4/8+9/18}=1~. A gap of 2 and a multiplier of 1.960 give a 95% confidence interval [0.040, 3.960]. The lower limit is just above zero."]);
ask("Name the correct procedure","Independent normal samples have sizes 8 and 18. Population standard deviations are known to be 2 and 3. Which interval method is justified?",
  normal,start(6,0),"Normal with separate known variances","Ask whether either population variance needs estimating.",
  "The independent sample means are normal and their difference has known variance.",
  "Use the standard normal multiplier with both known variance contributions. The unequal spreads cause no problem.",
  ["Paired t with seven degrees of freedom","Pooled t with 24 degrees of freedom","Normal with separate known variances","A one-sample interval for A alone"]);
ask("Calculate a known-variance margin","Population variances are 4 and 9. Independent normal samples have sizes 8 and 18. Find the margin for a 99% interval using 2.576.",
  normal,start(5,0),"2.576","Use the standard error of the difference.",
  "The variance of the difference is ~4/8+9/18=1~.",
  "The standard error is 1 so the 99% margin is 2.576. The lab shows the narrower 95% comparison.");
ask("Recover the approximate variance","Large independent groups of sizes 100 and 144 give unbiased sample variances 36 and 64. Calculate the estimated variance of their mean difference as an exact fraction.",
  normal,start(6,1),"181/225","Simplify both contributions before adding.",
  "The estimate is ~36/100+64/144=9/25+4/9~.",
  "Using a common denominator gives ~(81+100)/225=181/225~.");
ask("Find a large-sample lower limit","A large-sample comparison gives a gap of 2 with estimated variance of the gap ~181/225~. Using 1.960, calculate the approximate lower 95% confidence limit to three decimal places.",
  normal,start(6,1),"0.242","Keep the square root unrounded until the end.",
  "The standard error estimate is ~\\sqrt{181}/15~.",
  "The lower limit is ~2-1.960\\sqrt{181}/15=0.242\\ldots~, giving 0.242.","precision");
ask("Diagnose an automatic pooling rule","An analyst pools two sample variances simply because both samples are large. What should guide the decision?",
  normal,start(7,1),"Whether a common population variance is justified","Compare the assumptions behind separate estimates and pooled estimates.",
  "Large samples may support an approximate normal law for the difference of means.",
  "They cannot by themselves justify equal population variances. Separate estimates allow the two spreads to differ.",
  ["Whether the sample means match","Whether a common population variance is justified","Whether the samples contain the same number of readings","Whether the interval is positive"]);

section("Estimate a mean change for matched pairs",undefined,10,[16,17,19],
  "If measurements are paired, define ~D=Y-X~ and analyse the list of signed changes. For n independent pairs with normally distributed differences and unknown variance, the interval is ~\\bar d\\pm t_{1-\\alpha/2,n-1}s_D/\\sqrt n~. The within-pair relationship is included in the variance of D.",
  ["Calibration before and after","Five signed changes are −1, 1, 2, 3 and 5. Their mean is 2, their variance estimate is ~20/4=5~ and their estimated standard error is 1. Using 2.776 on row 4 gives [−0.776, 4.776]. The data do not establish a nonzero mean change at the matching 5% level."]);
ask("Find a mean paired gain","Five speakers are recorded using two microphones. Their B minus A readings differ by 0, 2, 3, 4 and 6 units. Find the centre of the confidence interval for the mean paired gain.",
  matched,start(7,0),3,"Use one value per speaker, including the unchanged reading.",
  "The signed gains sum to 15 units from five speakers.",
  "The point estimate is ~15/5=3~ units.");
ask("Calculate a paired interval","Five independent normal changes give mean 3 and corrected sum of squares 20. The t entry is 2.776. Enter the 95% limits in increasing order.",
  matched,start(7,0),["0.224","5.776"],"Estimate the variance of the changes before dividing by five.",
  "The sample variance is ~20/4=5~, giving estimated standard error 1.",
  "The limits are ~3\\pm2.776~, or 0.224 and 5.776.","ordered");
ask("Distinguish paired uncertainty","A matched study reports two separate column standard deviations but omits the individual changes and the covariance. Why might the paired margin be impossible to calculate?",
  matched,start(5,0),"The variance of a change depends on the within-pair association","Consider how a large before value might be related to its after value.",
  "The variance of after minus before includes a covariance term.",
  "The two spreads alone need not determine the spread of the paired changes. Request that spread or equivalent joint information.",
  ["Both standard deviations must be identical","A paired study has no sample mean","The variance of a change depends on the within-pair association","A t table contains no paired rows"]);
ask("Explore more consistent gains","Five paired gains have mean 2. The sample variance of the differences is now 1.25. Use the multiplier 2.776 to calculate the lower 95% limit.",
  matched,start(6,1),"0.612","Calculate the new standard error of the mean change.",
  "The standard error estimate is ~\\sqrt{1.25/5}=0.5~.",
  "The lower limit is ~2-2.776(0.5)=0.612~. It is positive even though the mean gain is unchanged.");
ask("Choose the number of free deviations","Eleven independent participants each make a reading before and after training. All 11 changes are available and normally distributed. With unknown variance, what t row is used for the interval?",
  matched,start(6,0),10,"There is one estimated mean of the differences.",
  "Each complete pair contributes a single observation of D.",
  "Use ~11-1=10~ degrees of freedom. The two original columns are linked.");

section("Interpret zero and other reference values",undefined,12,[21,22,24,26],
  "Compare a signed interval with the value in the claim. Zero represents equal population means. A practical threshold can be positive or negative. If the interval excludes zero but contains a target of 1.5, it supports a difference while leaving that target compatible with the data. Match a central confidence interval to a two-sided test with the same assumptions.",
  ["An improvement standard","Suppose a 95% interval uses a gap of 3 with standard error 1 and t multiplier 2.306. The interval [0.694, 5.306] lies entirely above zero but includes 1.5. A positive mean gap is supported. The lower limit does not clear the required 1.5-unit improvement."]);
ask("Compare a confidence interval with zero","Two independent normal samples of size 5 with common unknown variance give a gap of 3 and estimated SE of 1. Use row 8 and 2.306. Find the 95% lower limit.",
  claim,start(6,0),"0.694","The lower limit subtracts a margin from the gap.",
  "The margin is ~2.306(1)=2.306~.",
  "The lower limit is ~3-2.306=0.694~, which is positive.");
ask("Check a nonzero claim","A 95% interval for the mean output gap is [0.694, 5.306]. What does it say about zero and 1.5 units?",
  claim,start(6,1),"Zero is excluded and 1.5 is included","Place both reference values on the interval scale.",
  "The lower limit is above zero but below 1.5. The upper limit is above both values.",
  "The matching two-sided 5% test rejects zero. It would not reject 1.5.",
  ["Both are excluded","Both are included","Zero is excluded and 1.5 is included","Zero is included and 1.5 is excluded"]);
ask("Solve for a threshold","An interval for a population gap is centred at g with margin 2.306. At what value of g is its lower endpoint exactly 1.5?",
  claim,start(8,1),"3.806","Set the lower endpoint equal to the target.",
  "The equation is ~g-2.306=1.5~.",
  "Add 2.306 to obtain ~g=3.806~. A strictly greater g places the entire interval above 1.5.");
ask("Compare two levels","Using the same estimate of 2 and SE of 1, a pooled t comparison on row 8 has 90% multiplier 1.860 and 95% multiplier 2.306. Which intervals contain zero?",
  claim,start(4,0),"Only the 95% interval","Calculate the lower endpoint for each interval.",
  "The 90% interval starts at 0.140. The 95% interval starts at −0.306.",
  "Both upper endpoints are positive. Only the wider 95% interval contains zero.",
  ["Both intervals","Only the 90% interval","Neither interval","Only the 95% interval"]);
ask("Avoid interpreting the endpoints as limits on individuals","The interval for A minus B in mean strength is [0.7, 4.1] N. Which interpretation is appropriate?",
  claim,start(6,0),"It estimates a positive difference of population means","Identify the population parameter being estimated.",
  "The bounds apply to the difference between two population means.",
  "Individual observations may overlap considerably. The interval does not impose an ordering on every pair of specimens.",
  ["Every A specimen is stronger","It estimates a positive difference of population means","The variance of A exceeds that of B","The population gap is certainly 2.4 N"]);
ask("Compare directly","Two separate 95% intervals for individual population means overlap slightly. Why should an analyst compute an interval for the gap itself?",
  claim,start(5,0),"The gap has its own standard error determined by the design","Think about adding variance contributions instead of adding margins.",
  "Each separate interval estimates one mean. Overlap of their endpoints is a different comparison.",
  "The interval for the difference uses the correct combined uncertainty, including pairing when present.",
  ["Overlap proves equality","The gap has its own standard error determined by the design","The wider individual interval is always correct","Every overlap guarantees significance"]);
ask("Recover the width from a sign change","An interval for a population difference has width 4.612. The analyst reverses the order of subtraction and recomputes with the same two-sided procedure. What is the new width?",
  reverse,start(2,1),"4.612","Reflect the two endpoint positions.",
  "The old width is ~U-L~. The new limits are ~-U~ and ~-L~.",
  "The new width is ~(-L)-(-U)=U-L=4.612~.");

section("Justify the whole interval",undefined,7,[28,29,30],
  "State the order of the population means and the measurement units. Decide whether the samples are paired or independent. Explain the reference law and critical value, show the standard error, calculate both endpoints and interpret the interval against the stated target.",
  ["Comparing two batches","Independent normal groups have sizes 6 and 12, a common unknown variance, a gap of 4 and a pooled variance estimate of 9. The estimated standard error is 1.5. With 16 degrees of freedom and multiplier 2.120 the 95% limits are ~4\\pm3.18~, or [0.82, 7.18]. The interval excludes zero."]);
ask("Exit · determine the standard error","Two independent normal batches each supply five readings. They share a common unknown variance. Their corrected sums of squares are 8 and 12. Find the estimated standard error for their mean difference.",
  claim,start(8,1),1,"First pool the corrected sums with eight degrees of freedom.",
  "The pooled estimate is ~20/8=2.5~.",
  "The estimated standard error is ~\\sqrt{2.5(1/5+1/5)}=1~.");
ask("Exit · build the signed interval","Five independent readings in each of two normal groups give a gap of 4 units and a pooled standard error of 1. Use the 95% t entry 2.306. Give the limits in order.",
  claim,start(8,1),["1.694","6.306"],"The centre is the observed difference.",
  "The margin is ~2.306(1)=2.306~ units.",
  "The lower limit is ~4-2.306=1.694~ and the upper limit is ~4+2.306=6.306~.","ordered");
ask("Exit · report against the practical threshold","A 95% interval for the population mean gain A minus B is [1.694, 6.306] units. The improvement target is 1.5 units. Which statement is supported?",
  claim,start(8,1),"The entire interval exceeds the target mean gain","Inspect the endpoint closest to the target.",
  "The lower endpoint is 1.694, greater than 1.5.",
  "The interval supports a population mean gain above the target. It does not guarantee a gain of 1.5 for each individual unit.",
  ["Every individual gain exceeds 1.5","The interval includes the target","Equality of population means is compatible","The entire interval exceeds the target mean gain"]);

export const fsGapIntervalDeck=assemble(advancedLessons.find(l=>l.id==="fsGapInterval")!,groups,cards,{model:reverse,seed:start(7,0)},{
  hook:"A process shows a positive mean gain. Can the same interval still leave an important improvement target in doubt?",
  objective:"Choose a pooled, paired or normal confidence interval for a difference of means and interpret signed limits.",
  success:"I can match the uncertainty calculation to the design, reverse an interval correctly and compare it with a practical target.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Intervals for differences",
  homework:"Eight independent matched pairs have gains with mean 4 minutes and corrected sum of squares 56. Estimate the standard error of the mean gain. Use 2.365 on row 7 to construct a central 95% interval. Reverse the subtraction order and explain whether the original interval lies entirely above 2 minutes.",
  examples,notes:[
    ["Order","Write which population mean comes first."],
    ["Independent groups","Use a pooled t interval only with a justified common variance."],
    ["Separate spreads","A normal interval can use known or suitable large-sample variance estimates."],
    ["Pairing","Work with the actual within-pair changes."],
    ["Interpretation","Compare both limits with zero or the stated target."]
  ]
});
