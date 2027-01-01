import {advancedLessons} from "./public-advanced-lessons";
import type {S2ProportionIntervalsModel} from "./public-s2-confidence-intervals-for-a-proportion-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2ProportionIntervalsModel>();
const a="s2ProportionIntervalsCount",b="s2ProportionIntervalsBounds",c="s2ProportionIntervalsFault",d="s2ProportionIntervalsPoll",e="s2ProportionIntervalsPlan";
const start=(...v:number[])=>[...v,0];

section("Identify the proportion",undefined,10,[1,2,4],
  "Define a success consistently and use ~\\hat p=x/n~, where x is the number of successes in a random sample of size n. With independent observations, the estimated standard error is ~\\sqrt{\\hat p(1-\\hat p)/n}~. Check that both observed outcome counts are sufficiently large for a normal approximation. A large n alone may be misleading for rare outcomes.",
  ["One survey, two outcomes","In a random sample of 400 travellers, 100 used an app. The estimated user proportion is 0.25 and the non-user proportion is 0.75. Each has estimated standard error ~\\sqrt{0.25(0.75)/400}\\approx0.02165~. Reversing the outcome leaves the product unchanged."]);
ask("A point estimate","In a random sample of 100 homes, 10 have solar panels. Estimate the population proportion with panels.",
  a,start(0,0,0),"1/10","The denominator counts all sampled homes.",
  "There are 10 successes among 100 observations.",
  "The estimated proportion is ~10/100=1/10~.");
ask("Use the complement","Among 200 randomly selected passengers, 120 use a travel pass. Find the estimated proportion who do not use a pass.",
  a,start(10,1,1),"2/5","Count the other outcome.",
  "The number without a pass is ~200-120=80~.",
  "The estimate is ~80/200=2/5~.");
ask("Equal groups","A poll of 100 people gives 50 positive answers. Find the estimated standard error of the sample proportion.",
  a,start(8,0,0),"1/20","Use proportions on the scale from 0 to 1.",
  "With ~\\hat p=0.5~, the estimated variance is ~0.5(0.5)/100=0.0025~.",
  "Its square root is ~0.05=1/20~.");
ask("Exchange the outcome","A random sample of 100 products includes 20 sold online and 80 sold in person. Find the estimated standard error for the proportion sold in person.",
  a,start(2,0,1),"1/25","Multiplication is unchanged when the outcomes are reversed.",
  "For in-person sales, ~\\hat p=0.8~ and ~1-\\hat p=0.2~.",
  "The standard error is ~\\sqrt{0.8(0.2)/100}=0.04=1/25~.");
ask("A sparse outcome","Of 500 independent deliveries only one is lost. Why should a simple normal confidence interval for the loss proportion be treated cautiously?",
  a,start(16,1,0),"There is only one observed loss","Inspect both outcome counts.",
  "The counts are 1 and 499. Almost all observations are in one category.",
  "A single loss gives weak support for a symmetric normal approximation, despite the large total.",["The sample size is odd","There is only one observed loss","A proportion has no upper limit"]);

section("Construct the interval",undefined,10,[6,7,9,10],
  "For a large random sample with enough successes and failures use the approximate confidence interval ~\\hat p\\pm z\\sqrt{\\hat p(1-\\hat p)/n}~. The critical value z has standard normal left area ~(1+C)/2~ for central confidence C. Keep proportions as decimals throughout, then convert both bounds to percentages if needed.",
  ["A delivery target","Of 400 orders, 320 arrive on time. Then ~\\hat p=0.8~ and the estimated standard error is ~\\sqrt{0.16/400}=0.02~. Using ~z=1.96~, the approximate 95 percent interval is ~0.8\\pm0.0392~, or 76.08 to 83.92 percent."]);
ask("The margin","A survey has ~n=100~ and ~\\hat p=0.5~. Use ~z=1.96~ to find the approximate 95 percent margin of error as a proportion.",
  b,start(0,0,0),0.098,"The estimated standard error is 0.05.",
  "The margin is the critical value times the standard error.",
  "This gives ~1.96(0.05)=0.098~.");
ask("Give both limits","A sample of 400 tickets includes 320 bought in advance. Using ~z=1.96~, give the approximate 95 percent confidence limits as proportions, lower first.",
  b,start(6,1,0),[0.7608,0.8392],"Calculate the centre and the half-width separately.",
  "The estimate is 0.8 and the margin is ~1.96\\sqrt{0.8(0.2)/400}=0.0392~.",
  "The lower and upper limits are ~0.8-0.0392=0.7608~ and ~0.8+0.0392=0.8392~.","ordered");
ask("Higher confidence","Exactly 200 of 400 sampled people cycle to work. For a 99 percent confidence interval use ~z=2.576~. Find the upper confidence limit.",
  b,start(6,0,1),0.5644,"Calculate the standard error from one half and 400.",
  "The standard error is ~0.5/20=0.025~ and the margin is ~2.576(0.025)=0.0644~.",
  "Add the margin to 0.5 to obtain 0.5644.");
ask("A lower percentage","In a random sample of 900 parts, 720 pass inspection. Use ~z=1.96~ to find the lower 95 percent confidence limit as a percentage to 2 decimal places.",
  b,start(16,1,0),77.39,"Convert to a percentage only at the end.",
  "The lower bound is ~0.8-1.96\\sqrt{0.16/900}=0.773866\\ldots~.",
  "Multiplying by 100 and rounding gives 77.39 percent.");
ask("Full width in percentage points","An approximate 95 percent interval has ends 0.451 and 0.549. Find its full width in percentage points.",
  b,start(6,0,0),9.8,"Subtract lower from upper, then convert units.",
  "The difference is ~0.549-0.451=0.098~.",
  "On the percentage scale this is 9.8 percentage points.");

section("Diagnose an incorrect method",undefined,11,[11,12,14,15],
  "Check the denominator, the square root, the confidence level and the units of the result. In particular ~\\hat p(1-\\hat p)/n~ estimates a variance. The margin needs its square root. If a calculation gives a probability outside the possible range, examine the approximation and the arithmetic before reporting it.",
  ["A misplaced square root","A student uses ~1.96(0.5)(0.5)/400=0.001225~ as a margin. The factor multiplied by 1.96 is a variance. The correct standard error is ~\\sqrt{0.25/400}=0.025~, so the margin is ~1.96(0.025)=0.049~."]);
ask("Missing denominator","A proposed margin is ~1.96\\sqrt{\\hat p(1-\\hat p)}~ for a sample of 200. What is missing?",
  c,start(0,0,0),"Divide the product by 200 inside the square root","The uncertainty should depend on sample size.",
  "The expression uses the estimated SD for one binary observation.",
  "For the sample proportion divide the product by 200 before taking its square root.",["The observed count must be added","The 1.96 must be squared","Divide the product by 200 inside the square root"]);
ask("Variance or standard error?","A proposed standard error for 100 successes out of 200 is ~0.5(0.5)/200~. What quantity has actually been calculated?",
  c,start(8,1,0),"The estimated variance of the sample proportion","Identify which operation turns a variance into a standard error.",
  "The displayed quantity equals 0.00125.",
  "It estimates the variance of the proportion. Its square root is needed for the standard error.",["The estimated variance of the sample proportion","The sample proportion","The full confidence interval width"]);
ask("Correct a percentage input","A student enters 25 as the proportion for 100 successes in 400 trials. What decimal value should replace 25?",
  c,start(3,1,1),"1/4","Use a number from 0 to 1 in the formula.",
  "The count divided by the total is ~100/400~.",
  "This equals 0.25, or one quarter. The number 25 is the percentage.");
ask("Check the critical area","A student uses ~\\Phi^{-1}(0.95)~ for a two-sided 95 percent interval. Which left probability should replace 0.95?",
  c,start(9,0,1),"39/40","Allocate half the remaining probability to each tail.",
  "The right tail needs area ~0.05/2=0.025~.",
  "The correct left probability is ~1-0.025=0.975=39/40~.");
ask("A boundary problem","A poll of 40 randomly chosen people has no positive replies. The simple formula gives width zero. Which conclusion is justified?",
  c,start(11,1,1),"The normal interval is unreliable here","Check the observed number of successes.",
  "Substitution of zero makes the estimated standard error vanish. That does not show that a positive reply is impossible in the population.",
  "With no observed successes the usual normal approximation is unsuitable.",["The population proportion is certainly zero","The normal interval is unreliable here","The sample proportion is one"]);

section("Interpret a survey",undefined,10,[16,17,19],
  "An interval estimates the population proportion for the specified group and outcome. Confidence refers to how often the method covers the fixed population proportion in repeated sampling. The normal interval is approximate. Even a very narrow interval may miss the intended target if the sample is biased.",
  ["What the limits mean","An independent random poll gives an approximate 95 percent interval from 0.41 to 0.49 for support for an extra bus route. We are 95 percent confident that 41 to 49 percent of the target population support the proposal. A value of 0.50 is outside this interval. The result depends on the poll representing the intended population."]);
ask("Identify the target","A random survey of adults in a town gives an interval for the proportion who use its library. What does the interval aim to estimate?",
  d,start(0,0,0),"The proportion of all adults in the town who use the library","Return to the population in the question.",
  "The sample proportion is already known from the responses.",
  "The unknown target is the proportion of the town’s entire adult population who use the library.",["The number of books in the town","The proportion of all adults in the town who use the library","The proportion among the sampled adults only"]);
ask("Check coverage","A simulated population has proportion 0.40. Which approximate interval misses this value?",
  d,start(5,0,1),"0.41 to 0.59","Compare each pair of bounds with the fixed value.",
  "Both of the first two intervals contain 0.40, including equality at the lower end.",
  "The final interval starts above 0.40, so it misses the target.",["0.32 to 0.46","0.40 to 0.57","0.41 to 0.59"]);
ask("Count the misses","In a simulation 188 out of 200 intervals cover the true proportion. Find the percentage of intervals that miss it.",
  d,start(10,1,0),6,"Count the complement first.",
  "The number missing the target is ~200-188=12~.",
  "The percentage is ~100(12/200)=6~.");
ask("A voluntary poll","A large voluntary poll on a cycling club website is used to estimate the fraction of all residents who cycle. Why might its narrow interval be misleading?",
  d,start(4,1,0),"Visitors may cycle more than other residents","Compare those likely to reply with the target population.",
  "Cycling club visitors are likely to be unusually interested in cycling. Other residents may be underrepresented.",
  "A narrow interval describes estimated sampling variation. It does not correct this selection problem.",["Visitors may cycle more than other residents","Every large sample is unbiased","The website cannot display percentages"]);
ask("Estimate the opposite outcome","An interval for the proportion who agree is 0.62 to 0.74. Give the corresponding limits for the proportion who disagree, lower first, if these are the only outcomes.",
  d,start(11,0,0),[0.26,0.38],"The function ~1-p~ reverses the order of the endpoints.",
  "The lowest disagreement proportion corresponds to agreement at 0.74, giving ~1-0.74=0.26~.",
  "The upper limit is ~1-0.62=0.38~.","ordered");

section("Plan for a chosen margin",undefined,12,[21,22,24,26],
  "If a planning value p is available, requiring a margin at most d gives ~n\\ge z^2p(1-p)/d^2~. The product ~p(1-p)=1/4-(p-1/2)^2~ is largest at ~p=0.5~. Using 0.5 is conservative when the proportion is unknown. Round the sample size up.",
  ["Plan a community poll","At 95 percent confidence with ~z=1.96~ and target margin 0.05, using ~p=0.5~ gives ~n\\ge1.96^2(0.25)/0.05^2=384.16~. Plan for 385 completed responses. Invitations may need to exceed this if some people do not reply."]);
ask("Maximum product","What is the maximum value of ~p(1-p)~ for ~0\\le p\\le1~?",
  e,start(0,0,0),"1/4","Complete the square.",
  "Write the product as ~1/4-(p-1/2)^2~.",
  "The subtracted square has minimum zero at ~p=1/2~, so the maximum product is ~1/4~.");
ask("A conservative design","For ~z=1.96~, unknown proportion and margin at most 0.05, find the minimum conservative sample size.",
  e,start(8,0,0),385,"Use the planning value that maximises the standard error.",
  "At ~p=0.5~ the lower bound is ~1.96^2(0.25)/0.05^2=384.16~.",
  "A sample of 384 falls short. Round up to 385.");
ask("Three percentage points","Use the conservative planning proportion, ~z=1.96~ and a target margin of 3 percentage points. Find the minimum sample size.",
  e,start(8,1,0),1068,"Express the margin as 0.03.",
  "The lower bound is ~1.96^2(0.25)/0.03^2=1067.111\\ldots~.",
  "The minimum whole number is 1068.");
ask("A 99 percent poll","With ~z=2.576~, find the conservative sample size required for an approximate 99 percent interval with margin at most 0.05.",
  e,start(8,0,1),664,"Use a planning proportion of 0.5.",
  "The inequality is ~n\\ge2.576^2(0.25)/0.05^2=663.5776~.",
  "The first whole number meeting it is 664.");
ask("Use an earlier survey","A previous survey suggests a planning proportion of 0.4. For ~z=1.96~ and margin 0.04, find the least planned sample size using this value.",
  e,start(6,0,0),577,"Substitute the previous estimate in the product.",
  "We need ~n\\ge1.96^2(0.4)(0.6)/0.04^2=576.24~.",
  "Round up to 577. This plan assumes the earlier proportion is a good guide.");
ask("Width and margin","The maximum full width allowed is 0.08. Use planning proportion 0.8 and ~z=1.96~. Determine the minimum planned sample size.",
  e,start(14,1,0),385,"The margin is half the width.",
  "With ~d=0.04~, the lower bound is ~1.96^2(0.8)(0.2)/0.04^2=384.16~.",
  "The required whole number is 385.");
ask("Collect enough responses","A plan requires 600 completed responses. If exactly 75 percent of invitees respond, how many people should be invited?",
  e,start(16,1,1),800,"Distinguish invitations from completed responses.",
  "With N invitations the expected count under this stated rate is ~0.75N~.",
  "Solving ~0.75N=600~ gives 800 invitations.");

section("Exit check",undefined,7,[28,29,30],
  "Write the event defining a success, calculate its observed proportion and check both counts. Then calculate the estimated standard error and use a two-sided critical value. Interpret the result for the whole target group.",
  ["On-time buses","A random sample of 625 services includes 500 on-time arrivals. The estimated proportion is 0.8 and the estimated standard error is ~\\sqrt{0.16/625}=0.016~. With ~z=1.96~ the interval is ~0.8\\pm0.03136~, giving 0.76864 to 0.83136."]);
ask("Exit · sample proportion","In a random sample of 240 voters, 84 support a proposal. Estimate the population proportion in favour.",
  a,start(5,0,0),"7/20","Use all sampled voters in the denominator.",
  "The observed proportion is ~84/240~.",
  "Simplify by dividing both terms by 12, giving ~7/20~.");
ask("Exit · lower limit","A random sample of 400 gives a sample proportion of 0.5. Using ~z=1.96~, find the lower approximate 95 percent confidence limit.",
  b,start(6,0,0),0.451,"The standard error is ~0.5/20~.",
  "The margin is ~1.96(0.025)=0.049~.",
  "Subtract to obtain ~0.5-0.049=0.451~.");
ask("Exit · choose a planning value","If no planning estimate is available, what value of p gives the widest two-sided normal interval at a fixed n and confidence level?",
  e,start(8,0,0),"1/2","Maximise the product under the square root.",
  "The product is ~1/4-(p-1/2)^2~.",
  "Its maximum occurs at ~p=1/2~, giving the widest interval.");

export const s2ProportionIntervalsDeck=assemble(advancedLessons.find(l=>l.id==="s2ProportionIntervals")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can making a poll four times as large cut its margin of error in half?",
  objective:"Construct an approximate confidence interval for a proportion, identify calculation errors and plan for a target margin.",
  success:"I can verify both counts, use the standard error on the correct scale and explain what the interval estimates.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"A random sample of 625 customers includes 125 who requested a receipt. Estimate the population proportion. Use z equal to 1.96 for an approximate 95 percent interval and interpret it. Find the conservative sample size needed for a margin of 0.04 at the same level.",
  examples,notes:[
    ["Estimate","Divide the success count by the sample size."],
    ["Check","Look for independence, a representative sample and sufficient counts of both outcomes."],
    ["Spread","~\\mathrm{SE}=\\sqrt{\\hat p(1-\\hat p)/n}~ is the estimated standard error."],
    ["Interval","Add and subtract z times the estimated standard error."],
    ["Planning","Use ~p=0.5~ for the largest possible product and round n up."]
  ]
});
