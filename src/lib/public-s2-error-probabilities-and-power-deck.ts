import {advancedLessons} from "./public-advanced-lessons";
import type {S2ErrorProbabilitiesModel} from "./public-s2-error-probabilities-and-power-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2ErrorProbabilitiesModel>();
const a="s2ErrorProbabilitiesMean",b="s2ErrorProbabilitiesLimits",c="s2ErrorProbabilitiesSeeds",d="s2ErrorProbabilitiesFaults",e="s2ErrorProbabilitiesSize";
const start=(...v:number[])=>[...v,0];

section("Use one boundary under two means",undefined,10,[1,2,4],
  "Decide on the rejection region in measurement units before changing the distribution. For a normal sample mean with standard error ~s_e~ and upper rule ~\\bar X\\ge c~, the Type I probability is ~1-\\Phi((c-\\mu_0)/s_e)~. When the mean is actually ~\\mu_1>\\mu_0~, the Type II probability is ~\\Phi((c-\\mu_1)/s_e)~.",
  ["A higher machine output","A machine has normal output with known standard deviation 10. An average of 25 independent outputs has standard error 2. Reject a mean of 50 for an increase if the average reaches 54. Under 50 the false alarm area is ~1-\\Phi(2)\\approx0.0228~. Under a true mean of 56 a miss has probability ~\\Phi(-1)\\approx0.1587~."]);
ask("Which boundary moves?","A normal test rejects a mean of 50 when the sample mean reaches 54. To find the probability of missing a true mean of 56, what boundary should be used for the sample mean?",
  a,start(0,0,0),54,"Preserve the rule that would be used on the data.",
  "The testing procedure compares the average with 54 before the true mean is known.",
  "The sampling curve moves to 56, but a miss is still an average below 54.");
ask("Standardise under the null","A sample mean has null distribution ~\\mathrm N(50,4)~ and the upper rejection boundary is 54. Find the standard score of this boundary under the null.",
  a,start(11,0,1),2,"The second normal parameter is variance.",
  "Its square root gives standard error 2.",
  "The null score is ~(54-50)/2=2~.");
ask("Standardise under the change","An upper rule rejects for averages of at least 54. If the sample mean now follows ~\\mathrm N(56,4)~, what is the standard score of the boundary under this model?",
  a,start(11,0,0),-1,"Use the new centre and the same units.",
  "The boundary lies two units below 56.",
  "Divide by the standard error 2 to get ~-1~.");
ask("A moderate improvement","A test rejects a baseline of 50 when the sample mean is at least 54. The sample mean is normal with standard error 2. If the true mean is 55, find the Type II probability to 4 decimal places.",
  a,start(9,0,0),"0.3085","A missed improvement gives a mean below the threshold.",
  "Under the changed model the boundary score is ~(54-55)/2=-0.5~.",
  "The probability below it is ~\\Phi(-0.5)\\approx0.3085~.","precision");
ask("Change the direction","For a decrease from 50 a test rejects when the average is at most 46. If the average follows ~\\mathrm N(44,4)~, give the miss probability to 4 decimal places.",
  a,start(11,1,0),"0.1587","The non-rejection area is now above 46.",
  "The boundary score under mean 44 is ~(46-44)/2=1~.",
  "A miss has probability ~1-\\Phi(1)\\approx0.1587~.","precision");

section("Keep both limits for a two-sided test",undefined,10,[6,7,9,10],
  "When rejection occurs outside an interval, a Type II error requires an observation inside that interval under the changed parameter. Standardise each endpoint separately using the changed mean. Their scores will usually be asymmetric. Subtract the lower cumulative probability from the upper one.",
  ["Monitoring both directions","Reject a mean of 50 if an average is at most 46 or at least 54. The standard error is 2. The normal null rejection area is ~2\\Phi(-2)\\approx0.0455~. Under a true mean of 52 the endpoints give scores ~-3~ and 1, so the miss probability is ~\\Phi(1)-\\Phi(-3)\\approx0.8400~."]);
ask("Inside or outside?","A test rejects a mean of 50 when the average is at most 46 or at least 54. If the true mean is 53, which event gives a Type II error?",
  b,start(0,0,0),"~46<\\bar X<54~","Remove both rejection tails.",
  "The true mean differs from 50, so a miss requires non-rejection.",
  "Only the open interval between 46 and 54 avoids rejection.",["~\\bar X\\ge54~","~46<\\bar X<54~","~\\bar X\\le46~"]);
ask("The combined risk","A normal sample mean has null centre 50 and standard error 2. The test rejects at or beyond 46 and 54. Find the Type I probability to 4 decimal places.",
  b,start(3,0,1),"0.0455","Use symmetry under the null.",
  "Each boundary is two standard errors from 50.",
  "Add the two tail areas to obtain ~2\\Phi(-2)\\approx0.0455~.","precision");
ask("An asymmetric pair","The non-rejection interval runs from 46 to 54. Under a true mean of 53 and standard error 2, give the lower and upper standard scores in order.",
  b,start(5,0,0),["-7/2","1/2"],"Subtract 53 at both endpoints.",
  "The lower score is ~(46-53)/2=-3.5~.",
  "The upper score is ~(54-53)/2=0.5~.","ordered");
ask("Probability between limits","A test fails to reject for averages between 46 and 54. The true mean is 53 instead of 50 and the sample mean is normal with standard error 2. Find the Type II probability to 4 decimal places.",
  b,start(5,0,0),"0.6912","Use the two different standard scores.",
  "The interval becomes ~-3.5<Z<0.5~.",
  "Subtract ~\\Phi(-3.5)~ from ~\\Phi(0.5)~ to obtain approximately 0.6912.","precision");
ask("Reflect the actual mean","A symmetric normal test about 50 with fixed spread has miss probability 0.69123 at a true mean of 53. At which true mean below 50 is the same probability obtained?",
  b,start(5,1,0),47,"Reflect the changed centre about 50.",
  "The displacement above the null mean is 3.",
  "A displacement of 3 below it gives 47, interchanging the tail areas.");

section("Evaluate binomial error probabilities directly",undefined,11,[11,12,14,15],
  "Keep the trial count fixed. For a lower test rejecting when ~X\\le c~, use the binomial lower sum at the null probability for a false alarm. At a particular smaller probability, a miss uses counts from ~c+1~ to n inclusive. A change in probability changes the weights on every count.",
  ["Seed viability","Twelve independent seeds are tested for a fall from a germination probability of 0.75. Reject if at most five germinate. Directly summing under 0.75 gives Type I probability 0.01425. If the true probability is 0.5, a miss requires at least six. Its probability is ~2510/4096\\approx0.61279~."]);
ask("Last count in the first sum","A seed test rejects for fewer than six germinations in 12 trials. What is the last count included in the Type I lower sum?",
  c,start(0,0,0),5,"Interpret the strict inequality on whole numbers.",
  "Fewer than six means zero through five.",
  "Thus the largest count in the rejection region is five.");
ask("Check the benchmark rule","Twelve independent trials have null success probability 0.75. The rule rejects for at most five successes. Find the Type I probability to 4 decimal places.",
  c,start(10,0,1),"0.0143","Use the lower sum at the benchmark.",
  "Evaluate ~\\sum_{k=0}^5\\binom{12}{k}(0.75)^k(0.25)^{12-k}~.",
  "The sum is ~0.01425278\\ldots~, or 0.0143.","precision");
ask("A fair chance per seed","A test rejects a germination probability of 0.75 for at most five out of 12. If the true probability is 0.5, give the exact Type II probability as a fraction.",
  c,start(10,0,0),"1255/2048","Count the outcomes with at least six successes.",
  "With probability 0.5 every ordered string has probability ~1/4096~.",
  "Summing the coefficients for 6 through 12 gives ~2510/4096=1255/2048~.");
ask("A more serious decline","A test rejects from the lower side for at most five successes in 12 trials. The true probability has dropped from 0.75 to 0.4. Give the miss probability to 4 decimal places.",
  c,start(5,0,0),"0.3348","Use the true probability in the complement.",
  "Calculate ~1-\\sum_{k=0}^5\\binom{12}{k}0.4^k0.6^{12-k}~.",
  "The probability of six or more is ~0.3347914\\ldots~, giving 0.3348.","precision");
ask("Can six be included?","Under a binomial null with 12 trials and success probability 0.75, the probabilities of at most five and at most six are 0.01425 and 0.05440. For a lower test of size at most 5 percent, which rule is the widest allowed?",
  c,start(10,1,1),"Reject through five","Locate the first cumulative probability above the allowance.",
  "Including six would exceed 0.05 and any larger lower region would do so too.",
  "Stopping at five respects the bound and gives the largest allowed lower tail.",["Reject through five","Reject through six","Reject through seven"]);

section("Evaluate Poisson risks for the same exposure",undefined,10,[16,17,19],
  "For an upper Poisson test rejecting from k, the Type I probability is ~1-P_{\\lambda_0}(X\\le k-1)~. Under a specified higher mean ~\\lambda_1~, use ~P_{\\lambda_1}(X\\le k-1)~ for Type II. Check the time or length represented by each mean.",
  ["Faults per roll","A plant expects four faults per roll. It rejects for nine or more. The Type I probability is ~1-P_4(X\\le8)\\approx0.02136~. If the mean has risen to seven, the Type II probability is ~P_7(X\\le8)\\approx0.72909~. Here the subscript on P gives the Poisson mean."]);
ask("A two-hour watch","An alarm operates on a two-hour total. The event rate rises from two per hour to 3.5 per hour. What Poisson mean is needed for a Type II calculation?",
  d,start(0,0,0),7,"Use the changed rate for the whole watch.",
  "The alternative rate is 3.5 per hour.",
  "Over two hours the mean is ~2(3.5)=7~.");
ask("A direct false alarm sum","Reject a Poisson mean of 4 for an increase if nine or more events occur. Find the Type I probability to 4 decimal places.",
  d,start(4,0,1),"0.0214","Subtract the lower sum through eight.",
  "The probability is ~1-e^{-4}\\sum_{k=0}^8 4^k/k!~.",
  "Direct evaluation gives ~0.0213634\\ldots~, or 0.0214.","precision");
ask("Missed extra faults","A Poisson test rejects for at least nine faults. If the true mean per roll has risen from 4 to 7, find the Type II probability to 4 decimal places.",
  d,start(4,0,0),"0.7291","A miss is a count of eight or less.",
  "Use ~e^{-7}\\sum_{k=0}^8 7^k/k!~.",
  "This gives ~0.7290912\\ldots~, hence 0.7291.","precision");
ask("A lower alarm threshold","An inspector now raises an alarm from eight faults. If the Poisson mean per roll has doubled from 4 to 8, find the chance of missing that rise to 4 decimal places.",
  d,start(6,1,0),"0.4530","Use seven as the final missed count.",
  "The lower sum at the changed mean is ~e^{-8}\\sum_{k=0}^7 8^k/k!~.",
  "Its value is ~0.4529608\\ldots~, giving 0.4530.","precision");
ask("Double the exposure","A two-roll inspection rejects for 15 or more faults in total. The true mean has risen from four to five per roll. Which expression gives the miss probability for a Poisson process?",
  d,start(10,0,0),"~P_{\\!10}(X\\le14)~","The subscript is the mean over the entire inspection.",
  "The changed mean for two rolls is ten.",
  "Missing the rise means strictly fewer than 15 faults, so sum through 14 at mean ten.",["~P_{\\!5}(X\\le14)~","~P_{\\!10}(X\\le15)~","~P_{\\!10}(X\\le14)~"]);

section("Compare sample sizes at a fixed level",undefined,12,[21,22,24,26],
  "For each planned sample size, find its own critical sample mean under the null before measuring the chance of a miss. With known spread, a larger sample reduces the standard error. As an optional extension, the probability of correctly detecting a particular change is called power. It equals one minus the Type II probability for that change.",
  ["Planning a comparison","For a normal population with known standard deviation 10, test 50 against an increase at 5 percent. With 100 observations the critical average is ~50+\\Phi^{-1}(0.95)\\approx51.64485~. If the true mean is 52, the miss probability is ~\\Phi(\\Phi^{-1}(0.95)-2)\\approx0.3612~. With 225 observations it falls to about 0.0877."]);
ask("A design with 16 readings","The known population standard deviation is 10. For an independent sample of size 16, find the standard error used to plan the test.",
  e,start(0,0,0),"5/2","Use the standard deviation of the average.",
  "The square root of 16 is 4.",
  "The standard error is ~10/4=5/2~.");
ask("A planned upper threshold","A normal mean test has target 50, known standard deviation 10 and sample size 100. Use critical score 1.645 exactly. Find the critical sample mean.",
  e,start(6,0,0),"10329/200","Add the required number of standard errors to 50.",
  "The standard error is ~10/\\sqrt{100}=1~.",
  "The boundary is ~50+1.645=51.645~.");
ask("Optional · a complement","For a particular improvement the Type II probability is 0.36. What is the probability of correctly detecting that improvement?",
  e,start(6,0,1),"16/25","Keep the same changed population.",
  "A miss and a detection exhaust the outcomes under this change.",
  "The probability of detection, or power, is ~1-0.36=0.64~.");
ask("Miss probability at a stated threshold","A normal sample mean has standard error 1 and a test for an increase rejects at 51.645 or higher. For a true mean of 52 find the Type II probability to 4 decimal places. Use the given threshold exactly.",
  e,start(6,0,0),"0.3613","The supplied threshold has already been rounded.",
  "For the changed model the boundary is ~51.645-52=-0.355~ standard errors from the mean.",
  "The required area is ~\\Phi(-0.355)\\approx0.3613~.","precision");
ask("A larger study","Test a normal mean of 50 for an increase at 5 percent. The known standard deviation is 10 and the sample size is 225. At a true mean of 52 find the Type II probability to 4 decimal places using the unrounded normal quantile.",
  e,start(11,0,0),"0.0877","Measure the true shift in standard errors.",
  "The standard error is ~10/15=2/3~ and the shift is three standard errors.",
  "The probability is ~\\Phi(\\Phi^{-1}(0.95)-3)\\approx0.0877~.","precision");
ask("Tighten the test","For a normal upper test at fixed sample size, change the significance level from 5 percent to 1 percent. What happens to the chance of missing the same true increase?",
  e,start(6,1,0),"It rises","Track where the upper boundary moves.",
  "A smaller upper null area puts the boundary further to the right.",
  "The non-rejection region grows, so the probability of missing the same increase rises.",["It falls","It rises","It stays fixed"]);
ask("Quantify the stricter design","With known normal standard deviation 10 and 100 readings, a test of mean 50 for an increase uses a 1 percent level. If the true mean is 52, find the Type II probability to 4 decimal places using the unrounded quantile.",
  e,start(6,1,0),"0.6279","The standard error is one.",
  "The critical average is ~50+\\Phi^{-1}(0.99)~.",
  "Under 52 the miss area is ~\\Phi(\\Phi^{-1}(0.99)-2)\\approx0.6279~.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Always state which parameter is true in the calculation and which observations would give the wrong decision. Use direct sums for the count models and the correct sampling distribution for a normal mean.",
  ["Same rule, new mean","A normal average has standard error 2. Reject a mean of 50 for an increase at an average of at least 54. When the true mean is 54, the boundary passes through the centre of the changed distribution. Exactly half of the changed distribution lies below the boundary, so the miss probability is 0.5."]);
ask("Exit · centre on the boundary","A lower test rejects for averages at most 46. The null mean is 50. If the true mean is 46 and the sample mean is normally distributed with positive variance, find the Type II probability.",
  a,start(7,0,0),"1/2","Look for symmetry under the changed model.",
  "A miss is an average above 46.",
  "The changed distribution is centred at 46, placing half its area above this value.");
ask("Exit · a binomial miss","A rule rejects for six or fewer successes in 12 independent trials. When the probability has fallen from 0.75 to 0.5, find the miss probability to 4 decimal places.",
  c,start(10,1,0),"0.3872","Start the upper sum at seven.",
  "The required probability is ~2^{-12}\\sum_{k=7}^{12}\\binom{12}{k}~.",
  "It equals ~1586/4096\\approx0.3872~.","precision");
ask("Exit · a Poisson miss","A test rejects a Poisson mean of 4 when at least nine faults occur. If the true mean has risen to 10, calculate the Type II probability to 4 decimal places.",
  d,start(10,0,0),"0.3328","Use the new mean but keep the same last missed count.",
  "Evaluate ~e^{-10}\\sum_{k=0}^8 10^k/k!~.",
  "This gives ~0.3328196\\ldots~, or 0.3328.","precision");

export const s2ErrorProbabilitiesDeck=assemble(advancedLessons.find(l=>l.id==="s2ErrorProbabilities")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can the same decision boundary have a small false alarm probability but miss most real changes?",
  objective:"Calculate Type I and Type II probabilities under normal, binomial and Poisson models and compare decisions across designs.",
  success:"I can hold the rule fixed, change the true parameter and explain which area or sum describes an error.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A normal test rejects a mean of 60 for a decrease when the average is at most 57. The standard error is 2. Calculate the Type I probability. Find the Type II probability if the true mean is 55. Recalculate both risks with standard error 1 and the same boundary, and explain what changed.",
  examples,notes:[
    ["Rule","Mark the fixed rejection region before switching distributions."],
    ["Normal","Standardise the same limits separately under each proposed mean."],
    ["Binomial","Keep the trial count fixed and use the success probability for the assumed truth."],
    ["Poisson","Scale each mean to the whole exposure and include the correct integer endpoints."],
    ["Optional connection","At a specified alternative the chance of correct detection is one minus the chance of a miss."]
  ]
});
