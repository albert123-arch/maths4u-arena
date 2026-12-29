import {advancedLessons} from "./public-advanced-lessons";
import type {FSIntervalProblemsModel} from "./public-fs-further-interval-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSIntervalProblemsModel>();
const centre="fsRecoverCentre",spread="fsRecoverSample",change="fsChangeConfidence",plan="fsPlanSize",invert="fsInvertDecision";
const start=(...v:number[])=>[...v,0];

section("Recover the quantities behind the limits",undefined,10,[1,2,4],
  "Write a symmetric confidence interval as ~[L,U]=[\\hat\\theta-M,\\hat\\theta+M]~. Adding the limits gives twice the estimate. Subtracting gives twice the margin. Hence ~\\hat\\theta=(L+U)/2~ and ~M=(U-L)/2~. With known critical multiplier c, recover the standard error as ~M/c~. Rounded limits usually provide approximate reconstructions.",
  ["A printer loses a heading","A printout shows [29.02, 30.98] and a multiplier of 1.960. The midpoint is ~60/2=30~. The margin is ~1.96/2=0.98~. The standard error used was ~0.98/1.960=0.5~. A centre and a margin alone do not tell us the sample size."]);
ask("Read the midpoint","A symmetric confidence interval for a population mean is [28.06, 33.94]. Recover the sample mean.",
  centre,start(5,1),31,"Add the endpoints to eliminate the margin.",
  "The lower and upper limits sum to ~28.06+33.94=62~.",
  "Divide by two to obtain ~\\bar x=31~.");
ask("Identify a half-width","The reported limits for a mean are 29.06 and 34.94. Find the margin of error in the same units.",
  centre,start(6,1),"2.94","Take half the distance between the endpoints.",
  "The full width is ~34.94-29.06=5.88~.",
  "The margin is ~5.88/2=2.94~.");
ask("Recover the missing limit","A symmetric interval is centred at 27. The lower endpoint is 26.02. Find the upper endpoint.",
  centre,start(1,0),"27.98","Use the same distance on either side of the centre.",
  "The margin is ~27-26.02=0.98~.",
  "The upper endpoint is ~27+0.98=27.98~.");
ask("Undo the multiplier","A normal interval has lower endpoint 30.06 and upper endpoint 35.94. The calculation used 1.960. Recover the standard error.",
  centre,start(7,1),"3/2","Divide half the width by the stated critical magnitude.",
  "The full width is 5.88 and the margin is 2.94.",
  "The standard error is ~2.94/1.96=1.5~.");
ask("Recognise rounding limits","A researcher publishes interval endpoints rounded to the nearest whole number. What can be claimed about the original unrounded midpoint from these endpoints alone?",
  centre,start(4,0),"It can generally be estimated but need not be exact","Consider several unrounded values which display as the same integer.",
  "Each rounded endpoint may differ from its true value by up to half a unit.",
  "The midpoint of the printed limits is an estimate. The rounding errors can act in the same direction, so the exact original midpoint need not be recoverable.",
  ["It must be a whole number","It can generally be estimated but need not be exact","The endpoint errors always cancel","It equals the printed width"]);

section("Reconstruct spread and sufficient summaries",undefined,10,[6,7,9,10],
  "For a t interval from a normal sample of size n, ~M=cs/\\sqrt n~. Thus ~s=\\sqrt n M/c~ and ~s^2=n(M/c)^2~. The corrected sum of squares is ~D=(n-1)s^2~. Restore ~\\sum x^2=D+n\\bar x^2~. Check whether a question gives the full width or one margin.",
  ["Recover nine readings in summary","A 95% interval is [37.694, 42.306] with n = 9 and c = 2.306. The centre is 40 and M = 2.306. Thus SE = 1, s = 3 and the unbiased variance estimate is 9. The corrected sum of squares is ~8(9)=72~. The sum of the nine readings is 360."]);
ask("Work from a t interval","Nine independent normal readings give a t interval [38.847, 41.153] using c = 2.306. Find the estimated standard error.",
  spread,start(1,0),"1/2","The centre is 40. Measure the distance from 40 to either endpoint.",
  "The margin is ~41.153-40=1.153~.",
  "The estimated standard error is ~1.153/2.306=0.5~.");
ask("Return to individual spread","A t interval for a mean uses nine readings and an estimated standard error of 1.25. Recover the sample standard deviation.",
  spread,start(4,0),"15/4","Multiply by the square root of the sample size.",
  "Since ~s/\\sqrt9=1.25~, the sample standard deviation is ~3(1.25)~.",
  "This gives 3.75 in the units of an individual reading.");
ask("Recover the variance","A sample of nine gives a 90% t interval with endpoints 37.21 and 42.79. Using c = 1.860, calculate the unbiased variance estimate.",
  spread,start(5,1),"20.25","Undo the multiplier and recover the sample standard deviation before squaring.",
  "The margin is 2.79. The estimated standard error is ~2.79/1.86=1.5~.",
  "Hence ~s=1.5\\sqrt9=4.5~ and ~s^2=20.25~.");
ask("Recover the sum of squared readings","Nine observations give mean 40 and estimated standard error 1. The variance estimate used divisor 8. Find the uncorrected sum of squared readings.",
  spread,start(3,0),14472,"Reconstruct the corrected sum and then add back the correction for the mean.",
  "The variance estimate is ~9(1^2)=9~, so the corrected sum is ~8(9)=72~.",
  "The raw sum of squares is ~72+9(40^2)=14472~.");
ask("Check whether information is sufficient","A 95% t interval for a single mean is reported, but n and the t row are both missing. Why can its sample variance generally not be recovered exactly?",
  spread,start(7,0),"Both the multiplier and the conversion from SE to s depend on n","Trace the two places where sample size enters the formula.",
  "The stated confidence level determines the column. The t row still depends on n.",
  "Even if the standard error were known, recovering the variance would require multiplying its square by n.",
  ["The two endpoints cannot give a midpoint","The confidence level fixes every t row","Both the multiplier and the conversion from SE to s depend on n","A t interval never uses a sample variance"]);

section("Change confidence without changing the sample",undefined,11,[11,12,14,15],
  "For a fixed sample and method the point estimate and standard error stay fixed. Replace the old multiplier by the new multiplier. The margins satisfy ~M_2=M_1c_2/c_1~. With t intervals, keep the original degrees of freedom. Use the stated table precision for the calculation.",
  ["Two independent means","A normal interval for a difference is [0.432, 3.568], constructed with 1.960. The gap is 2 and the standard error is ~1.568/1.960=0.8~. Changing to 90% with multiplier 1.645 gives margin 1.316 and interval [0.684, 3.316]."]);
ask("Identify the invariant","A 95% confidence interval for a difference of independent means is replaced by a 99% interval using the same observations and method. What stays fixed?",
  change,start(8,0),"The point estimate and standard error","Separate data summaries from the chosen level.",
  "The sample means, estimated spreads and group sizes are unchanged.",
  "Only the critical magnitude needs to change. The higher-confidence interval is wider and has the same centre.",
  ["The margin and both endpoints","The point estimate and standard error","Only the lower endpoint","The total tail probability"]);
ask("Convert a reported margin","A normal interval uses 1.960 and has margin 1.568. Calculate the new margin when the multiplier is 1.645.",
  change,start(5,0),"1.316","Recover the standard error first.",
  "The standard error is ~1.568/1.960=0.8~.",
  "The new margin is ~1.645(0.8)=1.316~.");
ask("Report a revised interval","The observed mean difference is 2 and the standard error is 0.8. Use the normal multiplier 2.576 to find the new 99% lower and upper endpoints in that order.",
  change,start(8,0),["-0.0608","4.0608"],"Multiply the standard error by the supplied number before rounding.",
  "The margin is ~2.576(0.8)=2.0608~.",
  "The limits are ~2-2.0608=-0.0608~ and ~2+2.0608=4.0608~.","ordered");
ask("Change a pooled t interval","A pooled interval on 10 degrees of freedom has centre 2 and standard error 0.8. To change to 90% use the row 10 multiplier 1.812. What is the new full width?",
  change,start(5,1),"2.8992","Keep the same t row and double the new margin.",
  "One margin is ~1.812(0.8)=1.4496~.",
  "The full width is ~2(1.4496)=2.8992~. The model uses the unrounded quantile, so its final digit may differ.");
ask("Reverse a confidence change","A central 90% normal interval has width 3.29 using c = 1.645. Calculate the width of the corresponding 95% interval using 1.960.",
  change,start(5,0),"3.92","Widths and margins have the same multiplier ratio.",
  "The 90% half-width is 1.645. Dividing by 1.645 gives SE = 1.",
  "The new width is ~2(1.960)(1)=3.92~.");

section("Choose the smallest sufficient sample",undefined,10,[16,17,19],
  "For independent observations from a normal population of known standard deviation ~\\sigma~, require a margin at most m. Solving ~c\\sigma/\\sqrt n\\le m~ gives ~n\\ge(c\\sigma/m)^2~. Use the smallest whole number satisfying the inequality. For a bound on total width, first halve it. With unknown spread, planning requires a justified estimate and attention to any n-dependent t multiplier.",
  ["A one-unit margin","A laboratory knows ~\\sigma=5~. It wants a 95% margin at most 1 using 1.960. The lower bound is ~n\\ge(1.96\\times5)^2=96.04~. Take 97 readings. At n = 96 the margin is about 1.0002, so rounding to the nearest integer would miss the requirement."]);
ask("Convert a width requirement","A normal interval must have total width at most 2.4 cm. What maximum margin should enter the sample-size calculation?",
  plan,start(4,0),"1.2","There is one margin on each side of the estimate.",
  "The total width is twice the margin.",
  "Use ~m=2.4/2=1.2~ cm in the inequality.");
ask("Calculate a minimum at 90%","Known population standard deviation is 5. For a 90% interval use 1.645. What is the minimum n giving margin at most 1?",
  plan,start(2,1),68,"Square the positive ratio and round in the direction required by the inequality.",
  "The lower bound is ~n\\ge(1.645\\times5)^2=67.650625~.",
  "The least acceptable integer is 68. A sample of 67 has too large a margin.");
ask("Raise the confidence to 99%","A normal mean interval must have width at most 2 when the known population standard deviation is 5. Use the 99% multiplier 2.576. Find the smallest sample size.",
  plan,start(8,2),166,"A full width of 2 means a margin of 1.",
  "The inequality requires ~n\\ge(2.576\\times5)^2=165.8944~.",
  "The first permissible integer is 166.");
ask("Check a boundary integer","A technician proposes 96 readings because the calculation for the smallest sample size gives 96.04. Which response meets the requirement that the margin must not exceed its target?",
  plan,start(4,0),"Use 97 because 96 is below the lower bound","Interpret the inequality before rounding.",
  "The sample size is required to satisfy ~n\\ge96.04~.",
  "The integer 96 is too small. The integer 97 satisfies the inequality and is minimal.",
  ["Use 96 because the first decimal is zero","Use 97 because 96 is below the lower bound","Use 98 because every bound requires two extra readings","The size is unrestricted"]);
ask("Plan a change in precision","With a known spread and fixed confidence, the required margin is reduced to one third of its previous value. By what factor does the theoretical sample-size bound increase?",
  plan,start(5,0),9,"Study the dependence on m before integer rounding.",
  "The bound is proportional to ~1/m^2~.",
  "Replacing m by ~m/3~ multiplies the bound by ~3^2=9~.");

section("Connect the interval and the test",undefined,12,[21,22,24,26],
  "Using the same two-sided method, ~|\\hat\\theta-\\theta_0|>c\\,\\mathrm{SE}~ places the proposed value strictly outside the confidence interval and leads to rejection. Values strictly inside are not rejected. A 95% central interval matches a two-sided 5% test. Avoid decisions from rounded limits when the target is extremely close to an endpoint.",
  ["A change of level","A pooled estimate of a gap is 2 with estimated SE of 1 on row 8. The 95% interval [−0.306, 4.306] includes zero. The 90% interval [0.140, 3.860] excludes zero. The corresponding two-sided tests of equality do not reject at 5% but reject at 10%."]);
ask("Match two levels","Which central confidence level, as a percentage, corresponds to a two-sided test at 10%? Enter only the number.",
  invert,start(4,1),90,"The confidence region keeps the part outside both rejection tails.",
  "The two tails have total probability 0.10.",
  "The central area is ~1-0.10=0.90~, or 90%.");
ask("Evaluate a specified gap","A pooled comparison estimates a population difference as 2 with SE of 1. For a null difference of −1, what is the signed test statistic?",
  invert,start(2,0),3,"Subtract the proposed difference, including its sign.",
  "The numerator is ~2-(-1)=3~.",
  "Divide by 1 to obtain ~t=3~. On row 8 this exceeds the positive 5% two-sided boundary of 2.306.");
ask("Choose a compatible target","An interval for a mean gap is [−0.306, 4.306]. Which proposed value is inside it?",
  invert,start(5,0),"0.5","Compare each proposed value with both bounds.",
  "A compatible value must be greater than −0.306 and less than 4.306 for this list.",
  "Only 0.5 satisfies both inequalities. The matching two-sided test would not reject it.",
  ["−1","−0.5","0.5","4.5"]);
ask("Apply two matching tests","For zero difference a pooled statistic on row 8 equals 2. The two-sided critical magnitudes are 1.860 at 10% and 2.306 at 5%. Which result is correct?",
  invert,start(4,0),"Reject at 10% only","Compare the same magnitude with the two entries.",
  "The statistic is above 1.860 but below 2.306.",
  "It lies outside the central 90% region and inside the central 95% region. The test rejects at 10% only.",
  ["Reject at both levels","Reject at 5% only","Reject at 10% only","Reject at neither level"]);
ask("Avoid a one-tail mismatch","A central 95% interval contains zero. A colleague concludes that every one-sided 5% test of zero must also retain it. What is the flaw?",
  invert,start(4,0),"A one-sided 5% test uses a different critical magnitude","Compare cumulative columns 0.95 and 0.975.",
  "A central 95% interval puts 0.025 in each tail. An upper 5% test places all 0.05 in the upper tail.",
  "For t = 2 on row 8, an upper 5% test rejects using 1.860 even though the matching two-sided test does not reject using 2.306.",
  ["The sample size must change","A one-sided 5% test uses a different critical magnitude","Zero cannot be tested","Confidence intervals never relate to tests"]);
ask("Handle uncertain rounding","A 95% lower endpoint is reported as 10.0 to one decimal place and the upper endpoint is 14.8. A proposed value is 10.00. What should the analyst do before a close two-sided decision?",
  centre,start(4,1),"Recover the unrounded endpoint or calculate the statistic","A value just above or below 10 can round to 10.0.",
  "Lower limits of 9.98 and 10.02 would both display as 10.0. Their positions relative to the claim are different.",
  "More precision is required. Use the original data or the unrounded limit.",
  ["Reject from the rounded limit alone","Accept equality as proved","Recover the unrounded endpoint or calculate the statistic","Round the claim to the nearest ten"]);
ask("Discover the missing reference","A symmetric mean interval has margin 2 and centre 8. Can the confidence level be determined from those two numbers alone?",
  centre,start(3,0),"No, the standard error and reference law are needed","The same margin can be made with many multiplier and error pairs.",
  "The relation ~M=c\\,\\mathrm{SE}~ fixes only the product.",
  "Determine the standard error to find c. Then identify the reference distribution, including any required degrees of freedom, to find the central probability.",
  ["Yes, it must be 95%","No, the standard error and reference law are needed","Yes, the ratio 2 to 8 fixes the level","No, because the centre must be negative"]);

section("Rebuild a missing report",undefined,7,[28,29,30],
  "Read what the endpoints reveal, identify exactly which sample summaries and table entries are supplied and restore the calculation in reverse. State where rounded values were used. Check a new interval against the original centre, the direction of the change in width and any related test decision.",
  ["Restore a pooled estimate","A pooled interval for a mean difference is [−0.306, 4.306] using c = 2.306. Its midpoint is 2 and margin 2.306, so SE = 1. For independent sample sizes 5 and 5, ~s_p^2=1^2/(1/5+1/5)=2.5~. With eight degrees of freedom the within sums total 20."]);
ask("Exit · infer the error","A 95% pooled t interval for a mean difference has endpoints −0.306 and 4.306. Treat the printed multiplier 2.306 as exact for this exercise. Find the estimated standard error.",
  invert,start(4,0),1,"Divide the full width by twice the multiplier.",
  "The margin is ~(4.306+0.306)/2=2.306~.",
  "Dividing by 2.306 gives ~\\mathrm{SE}=1~.");
ask("Exit · replace the multiplier","The sample gap is 2 and its estimated standard error is 1 on eight degrees of freedom. Use 1.860 to calculate the 90% interval. Give lower and upper limits in order.",
  invert,start(4,1),["0.14","3.86"],"Apply the new multiplier to the same standard error.",
  "The new margin is ~1.860(1)=1.860~.",
  "The endpoints are ~2-1.860=0.140~ and ~2+1.860=3.860~.","ordered");
ask("Exit · compare a proposed gap","A 90% interval for the A minus B population mean gap is [0.140, 3.860]. The matching two-sided test proposes a gap of 0.5. What is the 10% decision?",
  invert,start(5,1),"Do not reject the proposed gap of 0.5","Use the reference in the question, which differs from zero.",
  "The value 0.5 is strictly between 0.140 and 3.860.",
  "The matching test does not reject a gap of 0.5. The same interval would lead to rejection of zero.",
  ["Reject because zero is excluded","Do not reject the proposed gap of 0.5","The gap must be 0.5","The confidence level is too small to make a decision"]);

export const fsIntervalProblemsDeck=assemble(advancedLessons.find(l=>l.id==="fsIntervalProblems")!,groups,cards,{model:centre,seed:start(4,0)},{
  hook:"An interval survives after the original calculation is lost. Which sample statistics can be rebuilt, and how much information is still missing?",
  objective:"Work backwards from limits, update the confidence level, plan a minimum sample size and match an interval to a two-sided test.",
  success:"I can identify which assumptions and table entries matter when reversing an interval or planning a new study.",
  codes:"9231 Further Probability & Statistics · 4.2 Inference · Further interval problems",
  homework:"A 95% interval for a mean from 16 independent normal observations is [10.9345, 13.0655] using t = 2.131. Recover the sample mean and variance. Replace the multiplier by 1.753 for a 90% interval. Use the two intervals to compare the matching two-sided decisions for a proposed mean of 13.",
  examples,notes:[
    ["Midpoint","Add the endpoints and divide by two."],
    ["Margin","Halve the width before dividing by the multiplier."],
    ["Spread","For one sample multiply the squared estimated standard error by n to recover the sample variance."],
    ["Planning","Solve the inequality and verify the smallest whole sample size."],
    ["Testing","Match the reference law, sidedness and level before interpreting inclusion."]
  ]
});
