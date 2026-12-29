import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiMixedModel} from "./public-fs-mixed-chi-squared-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiMixedModel>();
const select="fsSelectQuestion",repair="fsRepairWait",fit="fsFitAudit",hub="fsDispatchAudit",area="fsAreaDecision";
const start=(...v:number[])=>[...v,0];

section("Decide what the claim predicts",undefined,10,[1,2,4],
  "For goodness of fit, one variable is compared with a proposed probability law. For independence, two classifications of each observation give a table whose expected counts come from the observed margins. State the null and alternative for the question asked. Different questions can use the same dataset and even the same reference row.",
  ["Signal routing","At sources P and Q the counts for channels X, Y, Z are 14, 14, 12 and 12, 15, 13. The proposed overall ratio 1 to 2 to 1 predicts 20, 40, 20. The combined counts 26, 29, 25 give ~36/20+121/40+25/20=6.075~. This exceeds 5.991 on row 2. At 5% the data challenge the overall ratio. A separate test of independence uses expected rows 13, 14.5, 12.5 and gives only 0.228. These independent signals give insufficient evidence of association between source and channel."]);
ask("Choose a procedure","A technician records the source and channel of each of 80 independent signals. Which procedure addresses whether channel choice depends on the source?",
  select,start(4,0),"A test of independence on the two-way table","Both classifications matter for this question.",
  "The null hypothesis is that source and channel are independent. The alternative is an association.",
  "Use a contingency table retaining the source of every signal.",
  ["A fit test on the combined channel totals","A test of independence on the two-way table","A comparison of the sample mean with zero","A test that the three channels are equally likely"]);
ask("Build a separate null row","Under a proposed overall channel ratio of 1 to 2 to 1, give the expected counts for X, Y and Z in that order for 80 signals.",
  select,start(4,0),[20,40,20],"Find the number of equal parts in the ratio.",
  "The four parts each represent ~80/4=20~ signals.",
  "The middle channel has two parts, giving the expected row 20, 40, 20.","ordered");
ask("Evaluate the channel claim","The combined channel observations are 26, 29 and 25. Against expectations 20, 40 and 20 find the statistic.",
  select,start(4,0),"6.075","The largest discrepancy is in the middle class.",
  "The three deviations are 6, −11 and 5.",
  "The sum ~36/20+121/40+25/20~ equals 6.075.");
ask("Change to an association question","Of 80 signals, 40 come from source P and 29 use channel Y. Find the expected number from P on Y under independence of source and channel.",
  select,start(4,1),"14.5","Use the observed channel total in the joint table.",
  "Half the signals come from P.",
  "Under independence the expectation is ~40(29)/80=14.5~. No rounding to a whole signal is required.");
ask("Reconcile two decisions","For the same data the overall ratio test rejects at 5%, while the independence test does not. What explains this?",
  select,start(4,1),"The overall allocation and its association with source are different claims","Consider whether both sources could share a departure from the proposed ratio.",
  "The combined channel pattern can differ from the ratio even if the two source distributions are similar.",
  "The decisions answer separate questions. Neither test determines the other result.",
  ["One statistic must be wrong","All signals must have the same source","The overall allocation and its association with source are different claims","A test of independence fixes a theoretical ratio"]);

section("Fit a law with an open end",undefined,10,[6,7,9,10],
  "A geometric model for the trial of first success starts at one. Estimate its success probability using the exact total of all trials. Keep an open final category for long waits. Combine adjacent waits if necessary and allow for one fitted probability in the reference row.",
  ["Repeated handshake attempts","Sixty-four independent connections use 128 attempts in all. The counts for waits of 1, 2, 3, 4 and at least 5 are 36, 12, 7, 5, 4. Under a geometric law the fitted probability is 0.5, predicting 32, 16, 8, 4, 4. The last two groups must be joined. The final observations 36, 12, 7, 9 give ~16/32+16/16+1/8+1/8=1.75~. With ~4-1-1=2~ degrees of freedom this is below 5.991. A geometric model is consistent with the data at 5%."]);
ask("Use the exact trial log","In 64 runs the first success ends each run. The counter records 128 trials. Find the estimate of the geometric success probability.",
  repair,start(6,0),"1/2","Each completed run contributes one success.",
  "The observed mean wait is ~128/64=2~.",
  "The theoretical mean is ~1/p~, giving ~\\hat p=1/2~.");
ask("Check the two tail counts","Under the fitted geometric probability one half, 64 runs are recorded. Give the expected counts for exactly four trials and for at least five trials, in order.",
  repair,start(6,0),[4,4],"One event ends in success on trial four. The other needs four failures.",
  "Exactly four trials has probability ~(1/2)^3(1/2)=1/16~.",
  "At least five has probability ~(1/2)^4=1/16~ too. Multiplying each by 64 gives 4, 4.","ordered");
ask("Retain hidden attempts","Out of 64 completed connections, 36 take one attempt, 12 take two, seven take three and five take four. The full log gives 128 attempts. Find the number of attempts in total among the remaining four connections.",
  repair,start(6,0),27,"Subtract attempts used by the four exact groups.",
  "These groups account for ~36+24+21+20=101~ attempts.",
  "The remaining four take ~128-101=27~ attempts. Replacing each by five would miss seven attempts.");
ask("Compare after combining","The fitted geometric row after grouping is 32, 16, 8, 8 and the observed row is 36, 12, 7, 9. Calculate the statistic.",
  repair,start(6,1),"7/4","Use the new final entry only once.",
  "The discrepancies are 4, −4, −1 and 1.",
  "The sum is ~16/32+16/16+1/8+1/8=7/4~.");
ask("State the family decision","For a fitted geometric law the final four groups give statistic 1.75. One probability was estimated. On row 2 the upper 5% cut is 5.991. Which report is correct?",
  repair,start(6,1),"Insufficient evidence against the geometric family","Keep the source of the success probability in mind.",
  "The reference row is ~4-1-1=2~. The statistic lies below its critical value.",
  "The family is not rejected at 5%. The estimated probability is not established as the exact population value.",
  ["The population probability must be one half","Insufficient evidence against the geometric family","All waiting times are equally likely","Reject the family on five degrees of freedom"]);

section("Audit a fitted normal test",undefined,11,[11,12,14,15],
  "Use original sample summaries to estimate unknown normal parameters. For this analysis use the unbiased variance estimate. Standardise each true boundary with the standard deviation. Include both open tails and use full precision for every contribution. Recheck how many parameters were supplied in the hypothesis.",
  ["Instrument readings","For 81 measurements the sum is 972 and the sum of squared deviations from the mean is 320. The estimates are ~\\bar x=12~ and ~s^2=320/80=4~. At exact cuts 10, 12 and 14 the fitted expected row is approximately 12.851, 27.649, 27.649, 12.851. The observations 17, 23, 24, 17 give ~X^2\\approx3.942~. Row 1 applies because both parameters were estimated. The 5% cut is 3.841, giving evidence against the normal family."]);
ask("Rebuild the fitted parameters","There are 81 independent measurements with sum 972 and sum of squared deviations 320. Give the sample mean followed by the square root of the unbiased variance estimate.",
  fit,start(3,0),[12,2],"The two denominators are different.",
  "The mean is ~972/81=12~. The variance estimate is ~320/80=4~.",
  "Take its positive square root to give a standard deviation of 2.","ordered");
ask("Predict an outer interval","For the fitted normal mean 12 and standard deviation 2, find the expected number below 10 out of 81. Use ~\\Phi(-1)=0.158655~ and give three decimal places.",
  fit,start(3,0),"12.851","Calculate the lower z-value.",
  "The standardised cut is ~(10-12)/2=-1~.",
  "The prediction is ~81(0.158655)=12.851055~, giving 12.851.","precision");
ask("Use a rounded display correctly","The exact boundaries 10, 12 and 14 produce displayed expected counts 12.851, 27.649, 27.649 and 12.851. Which calculation gives the most accurate statistic when the fitted normal parameters are available?",
  fit,start(3,0),"Use unrounded cumulative differences until the final statistic","The display may hide digits.",
  "Each expected frequency is the sample size times a class probability.",
  "Retain full precision for the expectations and all terms before rounding the final result.",
  ["Round all expectations to integers","Omit both outer groups","Use unrounded cumulative differences until the final statistic","Round the observations to match the predictions"]);
ask("Count the fitted quantities","Four groups remain. Both the normal mean and variance came from the same observations. How many degrees of freedom are used?",
  fit,start(3,0),1,"Allow once for the total and once for each fitted parameter.",
  "The four frequencies have one fixed total.",
  "Two fitted quantities leave ~4-1-2=1~ degree of freedom.");
ask("Separate the two hypotheses","A statistic of 3.942 comes from four groups. With both parameters fitted the 5% cut is 3.841. With both supplied independently it is 7.815. If the numerical parameters agree, what happens?",
  fit,start(3,1),"Only the fitted-family test rejects","Use the reference row determined by each question.",
  "For estimated parameters 3.942 exceeds the row 1 cut. For stated parameters 3.942 is below the row 3 cut.",
  "Only the first procedure rejects at 5%. The two analyses use different constraints.",
  ["Both tests reject","Only the fitted-family test rejects","Only the specified test rejects","Parameter estimation never affects the comparison"]);

section("Repair a table before interpreting delays",undefined,10,[16,17,19],
  "When the aim is to compare classifications, keep the two-way structure. Combine a sparse category consistently across every row or column and check all new expectations. The resulting test concerns only the distinctions retained in the new table.",
  ["Dispatch hubs","At hubs A, B and C the on-time, short-delay and long-delay rows are 26, 11, 3 then 14, 20, 6 then 20, 17, 3. Each hub has 40 independent shipments and each long-delay expectation is four. Combine both delay categories. The new rows are 26, 14 then 14, 26 then 20, 20. Each expected cell is 20. The statistic ~4(36/20)=7.2~ exceeds 5.991 on row 2, giving evidence at 5% of an association between hub and whether a shipment was late."]);
ask("Check a late category","Three hubs each handle 40 of the 120 sampled shipments. Twelve shipments have long delays. Under independence, what is the expected number of long delays at hub B?",
  hub,start(6,0),4,"Hub B accounts for one third of the shipments.",
  "The expectation is ~40(12)/120~.",
  "This gives 4. The category cannot stand alone under the required frequency rule.");
ask("Recover all late shipments","The counts for short and long delays at hubs A, B and C are 11 and 3, 20 and 6, 17 and 3. Give the three observed counts for any delay, in hub order.",
  hub,start(6,1),[14,26,20],"Keep the hubs separate.",
  "The first two totals are ~11+3=14~ and ~20+6=26~.",
  "The third total is ~17+3=20~, so there are 60 late shipments.","ordered");
ask("Evaluate the hub test","Grouped on-time and late counts are 26, 14 then 14, 26 then 20, 20. The expected count in each cell is 20. Find the statistic.",
  hub,start(6,1),"7.2","Count the cells with nonzero discrepancies.",
  "There are four deviations of magnitude six. The two counts at C equal expectation.",
  "The statistic is ~4(36/20)=7.2~.");
ask("Interpret the difference in context","At A, 14 of 40 shipments are late. At B, 26 of 40 are late. By how many percentage points does the late rate at B exceed the rate at A?",
  hub,start(6,1),30,"Subtract the two conditional rates and express the gap in percentage points.",
  "At A the late rate is 35%. At B it is 65%.",
  "Their difference is ~65-35=30~ percentage points.");
ask("Keep the conclusion within the data","The grouped hub test rejects independence of hub and late status. Which conclusion is justified?",
  hub,start(6,1),"The data suggest an association between hub and any delay","The new column combines all delays.",
  "The grouped test compares on-time and late proportions.",
  "It supports an association. It does not isolate long delays or prove a cause.",
  ["Hub B causes long delays","The data suggest an association between hub and any delay","The three hubs have identical delay rates","Only long delays explain the result"]);

section("Test unequal intervals and a reversed question",undefined,12,[21,22,24,26],
  "For ~f(x)=2x~ on 0 to 1 use ~F(x)=x^2~ on that interval. The exact class boundaries are 0, one quarter, one half and 1. A grouped test uses each probability once. To reverse the test express the statistic in terms of the unknown count, then check the integer limits.",
  ["A graded material sample","For 80 readings the three probabilities are ~1/16,3/16,12/16~ and the expectations are 5, 15, 60. Counts 9, 15, 56 give ~16/5+16/60=52/15~. This is below 5.991 on row 2. With twice as many independent readings at the same proportions the statistic would be ~104/15~, which exceeds the 5% cut."]);
ask("Check the proposed law","The proposed density is ~2x~ for x from zero to one and zero elsewhere. Find the probability from 0 to one quarter.",
  area,start(4,0),"1/16","Integrate from the start of the support.",
  "The antiderivative is ~x^2~.",
  "The probability is ~(1/4)^2-0=1/16~.");
ask("Predict the three groups","Eighty readings have proposed cumulative function ~F(x)=x^2~ on 0 to 1. Interior boundaries are one quarter and one half. Give the three expected counts in order.",
  area,start(4,0),[5,15,60],"Use both cumulative values and the remaining area.",
  "The two cumulative probabilities are ~1/16~ and ~4/16~. The three masses are ~1/16,3/16,12/16~.",
  "Multiplying by 80 gives 5, 15 and 60. Every expectation reaches five.","ordered");
ask("Write a statistic in terms of a shift","Observed counts are ~5+d,15,60-d~ against 5, 15, 60. Find the coefficient of ~d^2~ in the test statistic.",
  area,start(4,0),"13/60","Only the first and third cells change.",
  "The two terms are ~d^2/5~ and ~d^2/60~.",
  "The coefficient is ~1/5+1/60=13/60~.");
ask("Solve the rejection inequality","The statistic is ~13d^2/60~ and the 5% critical value is 5.991. Find the smallest positive integer shift d that gives rejection.",
  area,start(6,0),6,"Compare the adjacent whole-number shifts.",
  "The condition is ~d^2>60(5.991)/13~. The right side is about 27.65.",
  "Five squared is 25 and six squared is 36. The first rejection is at six.");
ask("Recover the starting counts","In the model with observations ~5+d,15,60-d~ and expectations 5, 15, 60, the statistic equals ~52/15~. If d is positive, find the observed first and last counts in that order.",
  area,start(4,0),[9,56],"Solve for the shift before adding and subtracting it.",
  "The equation ~13d^2/60=52/15~ gives ~d^2=16~.",
  "The positive shift is 4, giving 9 and 56.","ordered");
ask("Scale a test with fixed groups","An independent sample twice the original size has the same proportions, and both analyses retain all three groups. The smaller statistic was ~52/15~. Find the new statistic.",
  area,start(4,1),"104/15","Each squared discrepancy increases fourfold.",
  "The expected count in each denominator also doubles.",
  "Each contribution doubles, so the new statistic is ~104/15~.");
ask("Read a p-value bracket","The statistic ~104/15~ is compared with upper critical values 5.991 at 5% and 9.210 at 1% on row 2. Which statement follows?",
  area,start(4,1),"0.01 < p < 0.05","The larger critical value has the smaller upper probability.",
  "The statistic is about 6.933. It exceeds 5.991 but does not reach 9.210.",
  "The p-value is therefore below 0.05 and above 0.01.",
  ["p > 0.10","p < 0.01","0.01 < p < 0.05","p = 0.05"]);

section("Exit check · present the full argument",undefined,7,[28,29,30],
  "Identify the hypothesis, build the expected frequencies, check grouping and show the statistic. State which row and significance level you used. Finish with a decision that addresses the actual claim.",
  ["Another shipment table","Suppose the grouped on-time and late rows are 25, 15 then 15, 25 then 20, 20. Each of the six expectations is 20, so ~X^2=4(25/20)=5~. The degrees of freedom are ~2(1)=2~. Five is below 5.991, so there is insufficient evidence of association at 5%."]);
ask("Exit · restore a missing count","In a geometric waiting-time test, 64 completed runs produce grouped counts 36, 12, 7 and an unknown number for at least four trials. Find the missing count.",
  repair,start(6,1),9,"Use the total number of runs.",
  "The first three classes contain ~36+12+7=55~ runs.",
  "The remaining number is ~64-55=9~.");
ask("Exit · allocate the reference row","A geometric law was fitted using the exact total number of trials. Four classes remain after combining the upper tail. Find the number of degrees of freedom.",
  repair,start(6,1),2,"Count the estimated success probability once.",
  "Four final class counts have one fixed total and one estimated parameter.",
  "The test uses ~4-1-1=2~ degrees of freedom.");
ask("Exit · audit the report","A student writes that a fitted geometric model with statistic 1.75 below the 5% cut of 5.991 proves that the true success probability is 0.5. Which revision is accurate?",
  repair,start(6,1),"The test gives insufficient evidence against a geometric law at 5%","Separate a fitted estimate from the null family.",
  "The statistic does not enter the rejection region. The null hypothesis allowed an unknown probability.",
  "The result is consistent with a geometric law and does not establish an exact population probability.",
  ["The true probability must be greater than one half","The test gives insufficient evidence against a geometric law at 5%","The statistic is the success probability","The sample proves independence of all trials"]);

export const fsChiMixedDeck=assemble(advancedLessons.find(l=>l.id==="fsChiMixed")!,groups,cards,{model:select,seed:start(4,0)},{
  hook:"Two correct analyses of the same signals give statistics 6.075 and 0.228. Which question does each answer?",
  objective:"Choose and carry out goodness-of-fit or independence tests with estimation, grouping, inverse calculations and evidence-based conclusions.",
  success:"I can defend the choice of test, reproduce the expected counts and explain precisely what my decision means.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Mixed applications",
  homework:"A sample of 90 shipments has rows 18, 10, 2 then 12, 15, 3 then 15, 14, 1 for on time, short delay and long delay at hubs A, B and C. State the hypotheses and check the expectations. Combine both delay categories at every hub and compute the statistic. Compare with the upper 5% cut of 5.991 on row 2 and describe the evidence.",
  examples,notes:[
    ["Question","Compare one variable with a law or two classifications with independence."],
    ["Data","Retain exact summaries before estimation and grouping."],
    ["Validity","Use complete support and check every final expectation."],
    ["Calculation","Rebuild terms from the final counts and select the appropriate reference row."],
    ["Evidence","Give a contextual conclusion without treating a fitted value as proved."]
  ]
});
