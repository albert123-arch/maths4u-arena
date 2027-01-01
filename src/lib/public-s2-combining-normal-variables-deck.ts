import {advancedLessons} from "./public-advanced-lessons";
import type {S2NormalMixModel} from "./public-s2-combining-normal-variables-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2NormalMixModel>();
const a="s2NormalMixReflect",b="s2NormalMixTotal",c="s2NormalMixDifference",d="s2NormalMixBatch",e="s2NormalMixQuantile";
const start=(...v:number[])=>[...v,0];

section("Transform one normal variable",undefined,10,[1,2,4],
  "Write ~X\\sim\\mathrm N(\\mu,\\sigma^2)~ with variance as the second parameter. For ~a\\ne0~, ~aX+b~ is normal with mean ~a\\mu+b~ and variance ~a^2\\sigma^2~. A negative multiplier reflects the curve and reverses inequalities. At ~a=0~ the output is constant.",
  ["A reversed performance score","For ~X\\sim\\mathrm N(6,4)~ set ~R=10-2(X-6)~. Then ~R\\sim\\mathrm N(10,16)~. The event ~R>14~ means ~X<4~. Both routes give standard normal area ~\\Phi(-1)=0.158655\\ldots~, where ~\\Phi~ is the lower area of a standard normal variable. Reverse the multiplier in the model to see how the original tail changes."]);
ask("Recode a sensor","The voltage X has distribution ~\\mathrm N(6,4)~. For ~R=2X-2~, give the mean and variance in that order.",
  a,start(0,0,0),[10,16],"Use the multiplier twice in the variance.",
  "The new mean is ~2(6)-2=10~.",
  "The variance is ~2^2(4)=16~.","ordered");
ask("Which part of the input curve?","For ~R=22-2X~, which event in X is equivalent to ~R>12~?",
  a,start(12,1,0),"~X<5~","Isolate the term with the negative coefficient.",
  "The inequality becomes ~-2X>-10~.",
  "Dividing by −2 reverses it to ~X<5~.",["~X>5~","~X<5~","~X<10~"]);
ask("Reflected probability","For ~X\\sim\\mathrm N(6,4)~ let ~R=16-X~. Find ~P(R>9)~ to 4 decimal places.",
  a,start(4,1,1),"0.6915","It is enough to consider the original variable.",
  "The event means ~X<7~, giving ~z=(7-6)/2=0.5~.",
  "The lower area is ~\\Phi(0.5)=0.691462\\ldots~.","precision");
ask("When the scale vanishes","A normal variable X is converted to ~R=0X+10~. Find ~P(R>10)~.",
  a,start(8,0,1),0,"The equality case is excluded.",
  "R takes the value 10 with probability one.",
  "The strict upper event never occurs, so its probability is 0.");
ask("Recover the input","A score ~R=30-2X~ has distribution ~\\mathrm N(12,36)~. Find the mean and standard deviation of X, in order.",
  a,start(15,1,0),[9,3],"Undo the shift and scale separately.",
  "The equation ~30-2E(X)=12~ gives ~E(X)=9~.",
  "The score SD is 6, so the input SD is ~6/2=3~.","ordered");

section("Build a normal total",undefined,10,[6,7,9,10],
  "A sum of independent normal variables is normal. For independent normal X and Y, calculate the signed mean of ~T=aX+bY~ and add the variance contributions. After specifying the distribution, divide by the SD to standardise each cut. These results are exact under the model, even with only two observations.",
  ["Two independent stages","Times in minutes satisfy ~X\\sim\\mathrm N(10,9)~ and ~Y\\sim\\mathrm N(12,16)~ independently. Then ~T=X+Y\\sim\\mathrm N(22,25)~. The probability of finishing within 27 minutes is ~\\Phi((27-22)/5)=\\Phi(1)=0.841344\\ldots~. The times are continuous, so no half-unit adjustment is needed."]);
ask("Total weight","Independent normal masses have means 40 and 55 grams and SDs 3 and 4 grams. Give the mean and SD of their sum in grams.",
  b,start(0,0,0),[95,5],"Add squared SDs first.",
  "The mean is ~40+55=95~.",
  "The variance is ~9+16=25~, so the SD is 5.","ordered");
ask("Finish by the deadline","Independent normal times have means 10 and 12 minutes and variances 9 and 16. Find the probability their total is below 28 minutes to 4 decimal places.",
  b,start(14,0,0),"0.8849","Set up the total before applying the limit.",
  "The total has mean 22 and variance 25. Its SD is 5.",
  "The lower area is ~\\Phi((28-22)/5)=\\Phi(1.2)=0.884930\\ldots~.","precision");
ask("A doubled reading","Independent ~X\\sim\\mathrm N(10,9)~ and ~Y\\sim\\mathrm N(12,16)~ give ~T=X+2Y~. Give the mean and variance of T.",
  b,start(9,1,0),[34,73],"Y is measured once, with its reading doubled.",
  "The expectation is ~10+2(12)=34~.",
  "The variance is ~9+4(16)=73~, since there is one Y term with coefficient 2.","ordered");
ask("Central window","Independent normal times have means 10 and 12 and SDs 3 and 4. Find the probability that their sum lies between 17 and 27 to 4 decimal places.",
  b,start(8,0,1),"0.6827","Centre the band at the mean of the total.",
  "The distribution of the sum is ~\\mathrm N(22,25)~. The standardised limits are −1 and 1.",
  "The probability is ~2\\Phi(1)-1=0.682689\\ldots~.","precision");
ask("Check the assumptions","X and Y are each normal. No information is given about how they vary together. Which extra condition is sufficient to use the usual independent normal sum rule?",
  b,start(7,1,1),"Independence","Separate bell curves describe the individual variables.",
  "Equal means or equal spreads alone allow dependence.",
  "Independence ensures a normal sum with variance equal to the sum of the two variances.",["Independence","Equal means","Equal standard deviations"]);

section("Compare two outcomes",undefined,11,[11,12,14,15],
  "To find ~P(X>Y+c)~, form ~D=X-Y~ and use ~P(D>c)~. For independent normal variables, D is normal. Its mean is a difference but its variance is a sum. For a tolerance on absolute difference, include both positive and negative differences.",
  ["Which score is higher?","Independent scores ~X\\sim\\mathrm N(24,9)~ and ~Y\\sim\\mathrm N(21,16)~ give ~D\\sim\\mathrm N(3,25)~. The chance that X exceeds Y is ~P(D>0)=1-\\Phi(-0.6)=0.725746\\ldots~. Moving the cut from 0 to 3 lowers the probability to one half."]);
ask("A required lead","Scores X and Y are independent normal variables with means 24 and 21 and SDs 3 and 4. Find the probability X exceeds Y by more than 8 to 4 decimal places.",
  c,start(0,0,0),"0.1587","Put the required lead on the right of the inequality.",
  "The difference has mean 3 and SD 5. A lead of 8 gives ~z=1~.",
  "The right-tail probability is ~1-\\Phi(1)=0.158655\\ldots~.","precision");
ask("Arrive first","Independent journey times U and V have normal distributions with means 24 and 21 minutes and SDs 3 and 4 minutes. They start together. Find the probability U finishes first to 4 decimal places.",
  c,start(8,0,1),"0.2743","The earlier journey has the shorter time.",
  "Use ~U-V<0~. The difference is normal with mean 3 and variance 25.",
  "Its lower area is ~\\Phi(-3/5)=0.274253\\ldots~.","precision");
ask("Equal centres","Two independent normal measurements have equal means but different positive variances. Find the probability the first is greater than the second.",
  c,start(8,1,0),"1/2","Consider symmetry of the difference.",
  "The difference is normal with mean zero and positive variance.",
  "The continuous curve has half its area on each side of zero.");
ask("Fit within a tolerance","Independent normal lengths have the same mean and SDs 3 and 4 mm. Find the probability their absolute difference is below 4 mm to 4 decimal places.",
  c,start(11,1,1),"0.5763","Use a band around zero.",
  "The signed difference has distribution ~\\mathrm N(0,25)~. The limits are ~-4/5~ and ~4/5~ on the standard scale.",
  "The area is ~2\\Phi(0.8)-1=0.576289\\ldots~.","precision");
ask("A weighted comparison","Independent ~X\\sim\\mathrm N(8,4)~ and ~Y\\sim\\mathrm N(13,9)~ are compared using ~2X>Y~. Give the mean and variance of ~2X-Y~.",
  c,start(5,0,1),[3,25],"Double one measured X.",
  "The mean difference is ~2(8)-13=3~.",
  "Its variance is ~4(4)+9=25~.","ordered");

section("Compare a batch with one scaled draw",undefined,10,[16,17,19],
  "The sum of m independent normal copies has distribution ~\\mathrm N(m\\mu,m\\sigma^2)~. Scaling one observation by m gives ~\\mathrm N(m\\mu,m^2\\sigma^2)~. To test an average against a threshold k, test the total against ~mk~. An increase in batch size has different consequences in these two designs.",
  ["Four readings","Each independent reading has distribution ~\\mathrm N(4,4)~. The sum of four has mean 16 and SD 4. For their average to exceed 5, the sum must exceed 20. The chance is ~1-\\Phi(1)=0.158655\\ldots~. Repeating one measurement four times instead gives ~P(X>5)=1-\\Phi(0.5)=0.308537\\ldots~."]);
ask("Nine separate items","Nine independent masses each have distribution ~\\mathrm N(4,4)~. Give the mean and variance of their total.",
  d,start(0,0,0),[36,36],"Multiply each variance contribution by the number of readings.",
  "The mean total is ~9(4)=36~.",
  "There are nine independent variance contributions, so the variance is also 36.","ordered");
ask("A high average","Nine independent normal values each have mean 4 and SD 2. Find the probability their average exceeds 5 to 4 decimal places.",
  d,start(8,0,0),"0.0668","Compare the sum with 45.",
  "The sum has mean 36 and SD 6, so the cut is ~(45-36)/6=1.5~.",
  "The probability is ~1-\\Phi(1.5)=0.066807\\ldots~.","precision");
ask("Repeated signal","A single signal ~X\\sim\\mathrm N(4,4)~ is recorded nine times without taking a fresh reading. Find the probability the displayed total exceeds 45 to 4 decimal places.",
  d,start(8,1,0),"0.3085","Reduce the event to one observation.",
  "The total is ~9X~, so ~9X>45~ means ~X>5~.",
  "The right-tail area is ~1-\\Phi(0.5)=0.308537\\ldots~.","precision");
ask("Extra fixed mass","Four independent normal packets each have mean 20 g and SD 1.5 g. A box adds exactly 5 g. Find the probability that the full box exceeds 91 g to 4 decimal places.",
  d,start(3,0,1),"0.0228","Add the box only to the mean.",
  "The full mass has mean 85 and SD ~\\sqrt{4(1.5)^2}=3~.",
  "The cut is ~z=(91-85)/3=2~, so the probability is ~1-\\Phi(2)=0.022750\\ldots~.","precision");
ask("Unknown batch size","A sum of m independent normal readings, each with variance 9, has standard deviation 12. Find m.",
  d,start(15,0,0),16,"The variance of the total is the square of 12.",
  "Independence gives ~9m=144~.",
  "Dividing by 9 gives 16 readings.");

section("Recover a limit",undefined,12,[21,22,24,26],
  "Translate a required tail into a lower area first. If ~L\\sim\\mathrm N(\\mu,\\sigma^2)~ and ~P(L>c)=p~, then ~c=\\mu+\\sigma\\Phi^{-1}(1-p)~. Keep the quantile unrounded until the last step. For whole-unit decisions, check which direction preserves the required probability.",
  ["A service guarantee","Two independent normal stage times have means 10 and 12 and SDs 3 and 4 minutes. Their normal sum has mean 22 and SD 5. The 90th percentile is ~22+5\\Phi^{-1}(0.9)=28.407757\\ldots~ minutes. To promise at least 90% on-time completion using whole minutes, allow 29 minutes."]);
ask("Lower tenth","Independent normal processing times have means 10 and 12 and SDs 3 and 4. Find the 10th percentile of the total to 2 decimal places.",
  e,start(0,0,0),"15.59","The lower area is 0.10.",
  "The combined mean and SD are 22 and 5.",
  "Use ~22+5\\Phi^{-1}(0.10)=15.592242\\ldots~.","precision");
ask("Upper fifth","A sum of independent normal quantities has mean 22 and variance 25. Find c with ~P(L>c)=0.20~ to 2 decimal places.",
  e,start(2,0,1),"26.21","Convert to a lower area.",
  "The area below c is 0.80, so the standardised cut is ~\\Phi^{-1}(0.80)~.",
  "Then ~c=22+5\\Phi^{-1}(0.80)=26.208106\\ldots~.","precision");
ask("A whole-minute limit","Two independent normal stages have means 24 and 21 minutes and SDs 3 and 4 minutes. Find the smallest whole number of minutes allowing at least 95% of totals to finish within the limit.",
  e,start(14,1,0),54,"Find the continuous 95th percentile before choosing a whole minute.",
  "The total is ~\\mathrm N(45,25)~. Its 95th percentile is ~45+5(1.644853\\ldots)=53.224\\ldots~.",
  "Rounding down to 53 would give less than 95%. Choose 54.");
ask("Identify a missing mean","Independent normal X and Y have SDs 3 and 4. The mean of X is 10. If ~P(X+Y<22)=0.5~, find the mean of Y.",
  e,start(8,0,0),12,"The median of a normal distribution equals its mean.",
  "The normal sum has its centre at 22.",
  "Its mean is ~10+E(Y)~, so ~E(Y)=12~.");
ask("Design a central interval","A normal total has mean 45 and variance 25. Find the half-width of the central 95% interval to 2 decimal places.",
  e,start(11,1,1),"9.80","Place 2.5% in each tail.",
  "The upper standardised cut is ~\\Phi^{-1}(0.975)=1.959963\\ldots~.",
  "The half-width is ~5\\Phi^{-1}(0.975)=9.799819\\ldots~.","precision");
ask("Solve for the spread","Independent normal variables have a sum of mean 30. Its upper-tail probability above 40 equals ~1-\\Phi(2)~. If the first variable has variance 9, find the variance of the second.",
  e,start(5,1,0),16,"Relate the 10-unit displacement to two standard deviations.",
  "The total SD is ~10/2=5~, so the total variance is 25.",
  "Subtract the first variance to obtain ~25-9=16~.");
ask("Mass above a cut","Two independent normal masses have means 24 and 21 grams and SDs 3 and 4 grams. Find the threshold exceeded by only 1% of total masses to 2 decimal places.",
  e,start(16,1,1),"56.63","Use the 99th percentile.",
  "The sum has mean 45 and SD 5.",
  "Its 99th percentile is ~45+5\\Phi^{-1}(0.99)=56.631739\\ldots~.","precision");

section("Exit check",undefined,7,[28,29,30],
  "State the combined variable, justify its normal distribution, and label the variance. Decide whether a requested comparison gives a lower area, an upper area or a band.",
  ["Compare a double with a single","For independent ~X\\sim\\mathrm N(8,4)~ and ~Y\\sim\\mathrm N(13,9)~, the variable ~2X-Y~ is normal with mean 3 and variance 25. Hence ~P(2X>Y)=P(2X-Y>0)=\\Phi(0.6)=0.725746\\ldots~."]);
ask("Exit · a new scale","If ~X\\sim\\mathrm N(7,9)~, give the mean and variance of ~20-3X~.",
  a,start(10,1,0),[-1,81],"Use the sign for the mean and the square for the variance.",
  "The mean is ~20-3(7)=-1~.",
  "The variance is ~9(9)=81~.","ordered");
ask("Exit · another lead","Two independent normal scores have means 24 and 21 and variances 9 and 16. Find the probability that the first leads by more than 5 to 4 decimal places.",
  c,start(12,0,0),"0.3446","Express the lead as a difference.",
  "The lead has distribution ~\\mathrm N(3,25)~. The cut is ~z=(5-3)/5=0.4~.",
  "The upper area is ~1-\\Phi(0.4)=0.344578\\ldots~.","precision");
ask("Exit · four independent runs","Each of four independent runs has a normal time with mean 10 and variance 4. Find the probability their total is under 46 to 4 decimal places.",
  d,start(3,0,1),"0.9332","Find the SD of the total.",
  "The sum has mean 40 and SD ~\\sqrt{4(4)}=4~.",
  "The lower area is ~\\Phi(1.5)=0.933192\\ldots~.","precision");

export const s2NormalMixDeck=assemble(advancedLessons.find(l=>l.id==="s2NormalMix")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Is doubling one reading as reliable as adding two independent readings?",
  objective:"Find distributions of normal combinations, use them to compare outcomes and calculate a threshold for a specified area.",
  success:"I can explain why the combination is normal, calculate its variance and choose the correct tail.",
  codes:"9709 Probability & Statistics 2 · 6.2 · Linear combinations of random variables",
  homework:"Two independent normal stage times have means 18 and 12 and SDs 4 and 3 minutes. Find the distribution of their total. Find the probability that the first stage lasts more than 11 minutes longer than the second. Find the smallest whole-minute allowance for the total that covers at least 90% of cases.",
  examples,notes:[
    ["Model","Independent normal inputs give a normal linear combination with positive variance when at least one coefficient is nonzero."],
    ["Spread","Use ~a^2\\sigma_X^2+b^2\\sigma_Y^2~ for independent terms."],
    ["Compare","Write ~X>Y+c~ as ~X-Y>c~ before standardising."],
    ["Copies","Distinguish a new independent draw from a repeated reading."],
    ["Inverse","An upper probability p corresponds to lower area ~1-p~."]
  ]
});
