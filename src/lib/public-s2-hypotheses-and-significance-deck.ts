import {advancedLessons} from "./public-advanced-lessons";
import type {S2HypothesesModel} from "./public-s2-hypotheses-and-significance-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2HypothesesModel>();
const a="s2HypothesesMatch",b="s2HypothesesTail",c="s2HypothesesLevel",d="s2HypothesesEvidence",e="s2HypothesesDecision";
const start=(...v:number[])=>[...v,0];

section("State two competing claims",undefined,10,[1,2,4],
  "A hypothesis is a statement about a population parameter. The null hypothesis ~H_0~ supplies a reference value. The alternative ~H_1~ describes the change for which we seek evidence. Use ~\\mu~ for a population mean, p for a probability and ~\\lambda~ for a Poisson mean over a stated interval. Choose the alternative before examining the sample.",
  ["A filling machine","A producer is concerned that the mean fill may have fallen below 250 ml. Let ~\\mu~ be the current population mean fill in ml. Use ~H_0:\\mu=250~ and ~H_1:\\mu<250~. A small sample mean will count against the reference. The hypotheses do not use the observed sample mean."]);
ask("Name the parameter","A bottler investigates whether the population mean fill has fallen below 250 ml. Which quantity belongs in the hypotheses?",
  a,start(0,0,0),"The population mean fill","Identify the quantity the producer wants to learn about.",
  "A particular sample is used to provide evidence about all current fills.",
  "The population mean fill is the unknown parameter. The individual observations and sample size describe the evidence.",["The sample size","The population mean fill","The smallest observed fill"]);
ask("A rise in returns","A shop believes the probability p that an order is returned has risen above 0.08. Select the alternative hypothesis.",
  a,start(1,0,0),"~p>0.08~","Translate the word risen into an inequality.",
  "The null value for p is 0.08. A rise means a larger population probability.",
  "The alternative is ~H_1:p>0.08~.",["~p>0.08~","~p<0.08~","~p=0.08~"]);
ask("A change in call rate","A help desk usually receives a Poisson mean of five calls per hour. It tests for a change in either direction. Select the alternative for the hourly mean.",
  a,start(2,0,0),"~\\lambda\\ne5~","Both unusually small and unusually large counts matter.",
  "Define ~\\lambda~ as the present hourly mean. The reference is ~H_0:\\lambda=5~.",
  "Both directions are possible under ~H_1:\\lambda\\ne5~.",["~\\lambda=5~","~\\lambda>5~","~\\lambda\\ne5~"]);
ask("Use the correct exposure","A process has a reference Poisson mean of two breaks per week at a constant rate. What null mean should be used for a count over three weeks?",
  a,start(5,0,1),6,"Match the time units of the count and parameter.",
  "The expected number for one week is 2.",
  "Over three weeks the null expected count is ~3(2)=6~.");
ask("Observed versus claimed","A training centre tests whether its pass probability has increased from 0.70. In a sample, 39 of 50 pass. What is the value of p under the null?",
  a,start(7,0,1),"7/10","Separate the reference probability from the observed fraction.",
  "The sample gives ~39/50=0.78~, which provides evidence for the test.",
  "The reference remains ~p=0.70=7/10~ under the null.");

section("Choose the tail",undefined,10,[6,7,9,10],
  "A test statistic is a quantity calculated from the data. When larger values support the alternative, use the upper tail. When smaller values support it, use the lower tail. A two-tailed test allows evidence in either direction. A critical region is the set of test statistic values for which we reject the null.",
  ["A shorter delay","A dispatcher tests whether mean delay has dropped below 10 minutes. The statistic is the sample mean delay. The alternative ~\\mu<10~ points to a lower-tail test. A very large observed delay would point in the opposite direction, even if it were surprising under the null."]);
ask("Which direction?","A manufacturer wants evidence that its new battery lasts longer on average. The statistic is sample mean lifetime. Which test is suitable?",
  b,start(0,0,0),"Upper-tailed","Consider what larger lifetimes do to the statistic.",
  "Longer lifetimes tend to make the sample mean larger than the reference.",
  "Use the upper tail for evidence of an increase.",["Lower-tailed","Upper-tailed","Two-tailed because two hypotheses are used"]);
ask("Fewer faults","A technician wants evidence of fewer faults per roll than before. The statistic is the number of faults on a fixed length. Which tail provides evidence?",
  b,start(2,1,0),"Lower tail","Identify values that favour an improvement.",
  "Fewer faults correspond to small observed counts.",
  "Use the lower tail, including the observed count and all smaller counts.",["Lower tail","Upper tail","Both tails equally"]);
ask("Recalibration","A laboratory checks whether a balance has shifted away from a mean reading of 80 g. Either direction matters. How many tails should be used?",
  b,start(3,0,1),2,"Read the words either direction.",
  "Both large and small mean readings could contradict the calibration.",
  "The critical region should extend into two tails.");
ask("Wrong direction","A lower-tailed test of a mean gives an observed standard score of 2.4. Is this evidence for a decrease?",
  b,start(14,1,0),"No, the score points towards an increase","Compare the sign of the score with the direction of the alternative.",
  "A positive score means the observation is above its null centre.",
  "The lower tail up to 2.4 is large. The data do not supply evidence for a decrease.",["Yes, every large absolute value supports a decrease","Yes, because the score is positive","No, the score points towards an increase"]);
ask("Decide before looking","An analyst sees a high count, then changes a planned two-tailed test to an upper-tailed test to obtain a smaller probability. What is the main issue?",
  b,start(12,0,1),"The data were used to choose the direction","Consider how the stated significance level was set.",
  "Under this strategy the analyst could choose whichever direction looked more extreme.",
  "The chosen rule no longer has the advertised one-tailed error control. The alternative should have been set in advance.",["Upper tails never apply to counts","The data were used to choose the direction","The observed count must be zero"]);

section("Allocate the significance level",undefined,11,[11,12,14,15],
  "Set a significance level ~\\alpha~ before collecting the evidence. It limits the probability of rejecting a true null under the specified model. A continuous test can often attain this value. A discrete test may have a smaller actual rejection probability. For equal-tail two-sided tests allocate ~\\alpha/2~ to each end.",
  ["A 5 percent design","For a standard normal statistic at the 5 percent level, an upper-tail test puts 0.05 above ~z\\approx1.645~. A two-tailed design puts 0.025 at each end, outside approximately ~-1.960~ and ~1.960~. A score of 1.8 is significant for the first design but not for the second."]);
ask("Convert the level","A test has significance level 1 percent. Express this level as a probability.",
  c,start(0,0,0),"1/100","A percentage is a fraction of 100.",
  "The chosen level is ~1\\div100~.",
  "It is ~1/100=0.01~.");
ask("Split 5 percent","Find the allowed probability in each tail of a two-sided equal-tail test at the 5 percent level.",
  c,start(4,1,0),"1/40","Divide the total level equally.",
  "The probability budget is 0.05 for both tails together.",
  "Each is allocated ~0.05/2=0.025=1/40~.");
ask("Central probability","In an exact continuous equal-tail test at level 0.10, find the probability under the null of landing outside the rejection region.",
  c,start(9,1,1),"9/10","The non-rejection event is the complement.",
  "The two rejection tails have total probability 0.10.",
  "The remaining area is ~1-0.10=0.90~.");
ask("Read a critical value","Under the null Z is standard normal. For an upper-tailed test at 5 percent, find the critical value to 3 decimal places.",
  c,start(4,0,0),1.645,"The left probability at this cut is 0.95.",
  "Solve ~P(Z>c)=0.05~, so ~\\Phi(c)=0.95~.",
  "The positive cutoff is ~\\Phi^{-1}(0.95)\\approx1.645~.");
ask("Significance and truth","What does a significance level of 0.01 control?",
  c,start(0,1,0),"The chance of rejecting the null when it is true","State the assumption under which the rejection region is chosen.",
  "We first suppose the null model holds. The critical region is chosen to have small probability under that model.",
  "The level limits the chance of a false rejection. It does not assign a probability to the hypothesis.",["The chance of rejecting the null when it is true","The probability that the null is true","The percentage of errors in each sample"]);

section("Compare a tail probability with the level",undefined,10,[16,17,19],
  "A p-value is a probability under ~H_0~ of a result at least as extreme as the observed one, measured in the chosen direction. For a standard normal score z, an upper test uses ~1-\\Phi(z)~, a lower test uses ~\\Phi(z)~ and a symmetric two-sided test uses ~2[1-\\Phi(\\lvert z\\rvert)]~. Reject when the p-value is at most the chosen level.",
  ["A positive score","With observed standard score 2.1, the upper-tail probability is ~1-\\Phi(2.1)\\approx0.0179~. The two-sided probability is approximately 0.0357 using the unrounded tail. Both are below 0.05 and above 0.01. The conclusion must use the planned direction and level."]);
ask("An upper tail","Under the null Z is standard normal. The observed score is 1.5 for a test against an increase. Find its p-value to 4 decimal places.",
  d,start(0,0,0),"0.0668","Select the area to the right of the positive score.",
  "The probability is ~P(Z\\ge1.5)=1-\\Phi(1.5)~.",
  "This is approximately 0.0668, above the 5 percent level.","precision");
ask("A lower tail","A lower-tailed standard normal test gives ~z=-1.5~. Find the p-value to 4 decimal places.",
  d,start(3,1,0),"0.0668","Use the probability below the observed score.",
  "Under the null the probability is ~\\Phi(-1.5)~.",
  "Symmetry gives ~1-\\Phi(1.5)\\approx0.0668~.","precision");
ask("Both tails","A two-sided standard normal test gives ~z=2.1~. Find the p-value to 4 decimal places.",
  d,start(15,0,1),"0.0357","Double the unrounded upper tail.",
  "The null curve is symmetric, so both tails contribute ~2[1-\\Phi(2.1)]~ together.",
  "This equals ~0.0357288\\ldots~, giving 0.0357.","precision");
ask("Exactly central","An equal-tail two-sided test using a standard normal statistic has observed score zero. Find the p-value.",
  d,start(8,0,1),1,"Ask what fraction of scores have absolute value at least zero.",
  "Both tails at zero have probability one half.",
  "Their total is 1. No score is closer to the centre than zero.");
ask("Compare two levels","A planned upper-tailed test produces a p-value of 0.036. At which of the levels 0.05 and 0.01 is the result significant?",
  d,start(14,0,0),"Only 0.05","Reject when the p-value is no larger than the level.",
  "The probability 0.036 is less than 0.05 but greater than 0.01.",
  "The evidence is significant at 5 percent only.",["Both levels","Only 0.01","Only 0.05"]);

section("Write the decision in context",undefined,12,[21,22,24,26],
  "State whether the evidence is sufficient for the alternative at the chosen level. Name the parameter and the direction the study asks about. Failure to reject the null leaves uncertainty. It does not establish equality or prove that the process has stayed unchanged.",
  ["A comparison of journey times","An upper-tailed test of a mean journey time against 40 seconds has observed mean 43.6 seconds and standard error 2 seconds. The score is 1.8 and the p-value is about 0.0359. At 5 percent there is evidence that the mean exceeds 40 seconds. At 1 percent that evidence would be insufficient."]);
ask("Standardise a timing trial","A mean of 35.2 seconds is compared with a null value of 40 seconds using standard error 2 seconds. Find the observed standard score.",
  e,start(0,0,0),"-12/5","Subtract the null value first.",
  "The deviation is ~35.2-40=-4.8~ seconds.",
  "Dividing by 2 gives ~z=-2.4=-12/5~.");
ask("Evidence for longer times","A test of whether the mean time exceeds 40 seconds has p-value 0.0359. Which conclusion is appropriate at 5 percent?",
  e,start(14,0,0),"There is evidence that the mean exceeds 40 seconds","Compare the p-value with 0.05.",
  "The p-value is smaller, so reject the null at this level.",
  "The alternative concerns the population mean. There is evidence of a mean above 40 seconds.",["There is evidence that the mean exceeds 40 seconds","Every time exceeds 40 seconds","The null has probability 0.0359"]);
ask("A stricter decision","The same upper-tail p-value of 0.0359 is compared with a 1 percent level specified in advance. Which statement is justified?",
  e,start(14,0,1),"There is insufficient evidence of an increase","Compare the p-value with 0.01 this time.",
  "Since ~0.0359>0.01~, do not reject the null.",
  "The result does not give sufficient evidence of a higher mean at 1 percent. It does not prove equality.",["The population mean equals 40 exactly","There is insufficient evidence of an increase","The new mean must be smaller than 40"]);
ask("Shorter journeys","A lower-tailed standard normal test of a mean journey time gives a score of −2.1. Find the p-value to 4 decimal places.",
  e,start(1,1,0),"0.0179","Small means favour the stated alternative.",
  "The left probability is ~\\Phi(-2.1)~.",
  "This is 0.0179 to four places, providing evidence of shorter journeys at 5 percent.","precision");
ask("Which statistic?","A study takes 25 independent timing readings to investigate their population mean. Which is the natural statistic to compare with a proposed mean?",
  e,start(10,1,0),"The average of the 25 readings","Choose a quantity calculated from the new observations.",
  "The proposed mean and the planned level are specified before the observations are taken.",
  "The sample average is a statistic based on the data and measures their centre.",["The proposed value itself","The planned significance level","The average of the 25 readings"]);
ask("Recover a sample mean","The reference time is 40 seconds and the standard error is 2 seconds. What observed mean gives a standard score of 1.2?",
  e,start(12,0,0),"212/5","Undo standardisation.",
  "Write ~(\\bar x-40)/2=1.2~.",
  "Hence ~\\bar x=40+2.4=42.4=212/5~ seconds.");
ask("Evidence at one percent","A planned upper-tailed test for longer times has observed score 2.4 under a standard normal null model. Find the p-value to 4 decimal places.",
  e,start(16,0,1),"0.0082","Use the upper area and compare with 0.01.",
  "The p-value is ~1-\\Phi(2.4)\\approx0.0082~.",
  "This is below 0.01, providing evidence of an increase even at the 1 percent level.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Write the null and alternative in terms of a population parameter, select the tail from the question and compare evidence with the chosen level. Close with a sentence explaining what the data support.",
  ["A change in attendance","A club tests whether its usual attendance proportion of 0.60 has changed. The hypotheses are ~H_0:p=0.60~ and ~H_1:p\\ne0.60~. A two-sided p-value of 0.074 exceeds 0.05. There is insufficient evidence at 5 percent that the population attendance proportion has changed."]);
ask("Exit · identify the reference","An investigation asks whether the renewal probability has increased from 0.60. State the null value of the renewal probability.",
  a,start(16,0,1),"3/5","The reference appears in the claim.",
  "The proposed increase corresponds to ~p>0.60~.",
  "The null value is ~0.60=3/5~.");
ask("Exit · split a level","A two-sided equal-tail test has significance level 1 percent. What probability is allocated to each tail?",
  c,start(0,1,0),"1/200","Halve 0.01.",
  "The total probability budget is 0.01.",
  "Each tail receives ~0.01/2=0.005=1/200~.");
ask("Exit · decide","A test for any change in mean output gives a two-sided p-value of 0.08. What can be concluded at the 5 percent level?",
  d,start(12,0,1),"There is insufficient evidence of a change","Compare the given two-sided probability directly with 0.05.",
  "The p-value exceeds the chosen level. Do not reject the null.",
  "There is insufficient evidence at 5 percent to conclude that the population mean output has changed.",["There is insufficient evidence of a change","The mean is proved unchanged","The output has definitely increased"]);

export const s2HypothesesDeck=assemble(advancedLessons.find(l=>l.id==="s2Hypotheses")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can the same observation be significant for a planned increase but inconclusive for a test of any change?",
  objective:"Formulate hypotheses, choose a tail and explain a significance decision in context.",
  success:"I can distinguish a parameter from a statistic and explain a p-value using the null model.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A plant tests whether mean drying time has fallen from 30 minutes. State both hypotheses and the tail. A standard normal test gives a score of −1.9. Calculate the p-value and interpret it at the 5 percent level.",
  examples,notes:[
    ["Null","State a reference value for the population parameter."],
    ["Alternative","Choose an increase, a decrease or a change before looking at the data."],
    ["Level","Limit the probability of a false rejection under the null."],
    ["Evidence","Calculate a tail probability under the null in the chosen direction."],
    ["Conclusion","State what the evidence supports at the given level."]
  ]
});
