import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiEstimatedModel} from "./public-fs-estimated-discrete-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiEstimatedModel>();
const bin="fsThreeEstimate",events="fsEventEstimate",wait="fsWaitingEstimate",same="fsFixedOrFitted",last="fsLastDegree";
const start=(...v:number[])=>[...v,0];

section("Fit the chance of success from all trials",undefined,10,[1,2,4],
  "A family hypothesis allows an unknown parameter. For independent scores with a proposed ~\\mathrm{B}(n,p)~ law, match the observed mean to ~np~. With N scores and T successes the estimate is ~\\hat p=T/(nN)~. Use the original data even when the final test requires larger groups. For k final groups and q estimated parameters use ~\\nu=k-1-q~.",
  ["Three attempts in a round","A game gives scores 0, 1, 2, 3 with counts 24, 40, 28, 8 in 100 rounds. Test the binomial family with three attempts against a different score distribution. The success total is ~40+56+24=120~, so ~\\hat p=120/300=0.4~. The expectations are 21.6, 43.2, 28.8, 6.4. Adding the four squared deviations divided by their expectations gives 0.926. This is below 5.991 on row 2, so there is insufficient evidence against the family at 5%."]);
ask("Count successes, not rounds","In 100 rounds of three attempts the scores 0 to 3 occur 24, 40, 28 and 8 times. Find the total number of successes.",
  bin,start(0,0),120,"Each score of three contributes three successes.",
  "Weight each count by its score, including a zero weight for the first category.",
  "The total is ~0(24)+40+2(28)+3(8)=120~.");
ask("Divide by the trial total","One hundred independent three-attempt rounds contain 120 successes. Estimate p in the binomial family with three trials.",
  bin,start(0,0),"2/5","The mean score is not itself a probability.",
  "The mean score is ~120/100=1.2~ and the model mean is ~3p~.",
  "Solve ~3\\hat p=1.2~ to get ~\\hat p=0.4=2/5~.");
ask("Move five complete rounds","A recorder changes five zero scores to scores of three. The original total was 120 successes in 100 rounds of three. Find the revised estimate of p.",
  bin,start(5,0),"0.45","The number of attempts is unchanged.",
  "The correction adds ~5(3)=15~ successes, giving 135.",
  "Divide by 300 to obtain ~135/300=0.45~.");
ask("Build a fitted expected frequency","Fit a binomial score with three trials to 100 rounds using ~\\hat p=0.4~. Find the expected number of rounds containing exactly two successes.",
  bin,start(0,0),"28.8","Include all three possible positions for the failure.",
  "The fitted probability is ~3(0.4)^2(0.6)=0.288~.",
  "The expected frequency is ~100(0.288)=28.8~.");
ask("Name the family under test","For scores from three attempts a student estimates p as 0.4 from the observations. Which null hypothesis describes the family test?",
  bin,start(0,0),"A binomial law with three trials and some common p","Ask what was specified before the data were collected.",
  "Only the number of attempts and the binomial form were specified.",
  "The estimate is used in the calculation. It was not a preassigned probability.",
  ["The mean is exactly 0.4","A binomial law with probability fixed at 0.4 beforehand","A binomial law with three trials and some common p","The scores are equally likely"]);

section("Estimate an event rate before pooling",undefined,10,[6,7,9,10],
  "A Poisson variable counting events per interval has mean ~\\lambda~. Use equal-length independent intervals and estimate the rate by the total number of events divided by the number of intervals. A grouped tail is useful for testing, but its label may hide the actual event total. Preserve the ungrouped summary.",
  ["Inspection records","In 100 visits the counts of 0, 1, 2, 3 and 4 defects are 42, 28, 21, 6 and 3. No visit has more than four. The total ~28+42+18+12=100~ gives a fitted mean of 1. The expected number of visits with four or more is about 1.899, so join that tail to three. Expected counts for 0, 1, 2 and at least 3 are approximately 36.788, 36.788, 18.394 and 8.030. The observed row 42, 28, 21, 9 gives 3.324. Use row 2. The data are consistent with a Poisson law at 5% since 3.324 is below 5.991."]);
ask("Match the Poisson mean","In 100 intervals the counts of exactly 0, 1, 2, 3 and 4 events are 42, 28, 21, 6 and 3. No larger counts occur. Estimate the rate per interval.",
  events,start(4,0),1,"Use every event in the last two classes.",
  "The weighted sum is ~28+2(21)+3(6)+4(3)=100~.",
  "The rate estimate is ~100/100=1~ event per interval.");
ask("Detect a biased shortcut","Counts of intervals with 0, 1, 2 and at least 3 events are 42, 28, 21 and 9. The actual total was 100 events. How many events would be lost by treating every observation in the tail as exactly three?",
  events,start(4,1),3,"Subtract the reconstructed minimum total from the true total.",
  "The shortcut gives ~28+42+27=97~ events.",
  "It misses ~100-97=3~ events and would underestimate the rate.");
ask("Predict no arrivals","A fitted Poisson model has mean 1 event per interval. For 150 intervals, find the expected number containing no events to three decimal places.",
  events,start(0,1),"55.182","The zero term is the exponential factor.",
  "The fitted probability is ~e^{-1}~.",
  "The expected frequency is ~150e^{-1}=55.1819\\ldots~, or 55.182.","precision");
ask("Deduct one fitted rate","After estimating the rate, a Poisson test combines 3 with 4 or more and retains classes 0, 1, 2 and at least 3. Which reference row is needed?",
  events,start(4,1),2,"Use the number of groups after pooling.",
  "There are four final frequencies, with their sum fixed.",
  "One estimated rate reduces the row to ~4-1-1=2~.");
ask("Compare shapes at a fixed mean","Two single-event intervals are replaced by a zero-event interval and a two-event interval. For a Poisson family test, which statement is always true?",
  events,start(5,1),"The fitted rate stays fixed but the statistic can change","Compare totals before and after the replacement.",
  "There are still two intervals containing two events in total.",
  "The mean and fitted expectations are unchanged. The observed frequencies have moved, so the discrepancies may change.",
  ["Both the rate and statistic must stay fixed","The fitted rate stays fixed but the statistic can change","The estimated rate doubles","One more parameter is now fitted"]);

section("Use every trial in a waiting-time estimate",undefined,11,[11,12,14,15],
  "If X counts trials up to and including a first success, the geometric mean is ~1/p~. With N independent completed runs and T trials in all, ~\\hat p=N/T~. If a table ends with a class such as five or more, its frequency alone generally cannot recover T. An exact total or equivalent extra information is needed for this method.",
  ["Repeated connections","In 80 runs the counts for trials 1, 2, 3, 4 and at least 5 are 42, 18, 8, 7 and 5. A separate counter gives 160 trials. The estimate ~80/160=0.5~ yields expectations 40, 20, 10, 5, 5. The statistic is ~4/40+4/20+4/10+4/5=1.5~. The five classes give row 3 after fitting, and 1.5 is below 7.815. At 5% there is insufficient evidence against a geometric waiting time."]);
ask("Find the least possible trial total","The waiting-time counts for 1, 2, 3, 4 and at least 5 trials are 42, 18, 8, 7 and 5. Find the smallest total number of trials compatible with the table.",
  wait,start(5,0),155,"Give each run in the last group the smallest allowed value.",
  "The first four groups account for ~42+36+24+28=130~ trials.",
  "The last five runs require at least 25 trials, giving a minimum total of 155.");
ask("Fit a geometric probability","The exact total for 80 completed runs is 160 trials including successes. Estimate the probability of success for each independent trial.",
  wait,start(5,0),"1/2","Each run finishes with one success.",
  "The sample mean wait is ~160/80=2~ trials.",
  "Equate ~1/p~ to 2. This gives ~\\hat p=1/2~.");
ask("Change the hidden total","Another set of 80 completed runs uses 163 trials. Find the fitted success probability as an exact fraction.",
  wait,start(8,0),"80/163","Invert the sample mean wait.",
  "The mean number of trials is ~163/80~.",
  "The success estimate is its reciprocal, ~80/163~.");
ask("Check the final expectation","For 80 geometric waits with fitted probability one half, calculate the expected number taking at least five trials.",
  wait,start(5,0),5,"Reach the fifth trial by failing the first four.",
  "The fitted tail probability is ~(1-1/2)^4=1/16~.",
  "Thus ~80/16=5~. This group reaches the required minimum exactly.");
ask("Recover an omitted total","A run log records 42, 18, 8, 7 and 5 waits of lengths 1, 2, 3, 4 and at least 5. The fitted geometric probability is exactly one half. How many trials were used in total by the last five runs?",
  wait,start(5,0),30,"Find the total trial count implied by the estimate.",
  "The 80 completed runs used ~80/(1/2)=160~ trials.",
  "The first four groups account for 130, leaving ~160-130=30~ for the final runs.");

section("Compare the same value in two hypotheses",undefined,10,[16,17,19],
  "Two analyses can use identical expected frequencies yet require different reference rows. Ask whether the value came from the observations under test. Decide which question to ask before comparing with the critical values.",
  ["Four attempts in each of 64 games","The observed score counts are 4, 20, 16, 20, 4 for 0 through 4. The mean is 2, so the binomial estimate is 0.5. Expectations 4, 16, 24, 16, 4 require two end mergers. The final rows 24, 16, 24 and 20, 24, 20 give ~X^2=64/15~. The fitted test uses row 1 and rejects at 5% since 4.267 exceeds 3.841. A half specified in advance would instead use row 2 with cut 5.991. These are different tests."]);
ask("Recover the success chance","Scores 0 through 4 in 64 games have counts 4, 20, 16, 20 and 4. Each game consists of four attempts. Find the fitted binomial probability.",
  same,start(3,0),"1/2","Use the original five counts.",
  "The success total is ~20+32+60+16=128~.",
  "There were ~4(64)=256~ attempts, giving ~128/256=1/2~.");
ask("Compute the common discrepancy","The grouped counts are 24, 16, 24 against expected counts 20, 24, 20. Find the exact chi-squared statistic.",
  same,start(3,0),"64/15","Both outside contributions are equal.",
  "The deviations are 4, −8 and 4.",
  "The sum is ~32/20+64/24=8/5+8/3=64/15~.");
ask("Keep track of the source","For three final classes, enter the degrees of freedom first when one probability was estimated and then when the same numerical probability was given beforehand.",
  same,start(3,1),[1,2],"The sum constraint applies in both cases.",
  "Estimating one parameter gives ~3-1-1=1~.",
  "A specified probability gives ~3-1=2~.","ordered");
ask("Choose the correct comparison","A fitted statistic is ~64/15~. There are three final classes and one parameter was estimated. The 5% cuts on rows 1 and 2 are 3.841 and 5.991. What is the decision?",
  same,start(3,0),"Reject the fitted family using row 1","Use the information in the word fitted.",
  "Use one degree of freedom since ~3-1-1=1~.",
  "The statistic is about 4.267, greater than 3.841. This provides evidence against the family at 5%.",
  ["Use row 2 and do not reject","Use row 1 and do not reject","Reject because the estimate equals a half","Reject the fitted family using row 1"]);
ask("Explain an unchanged probability","In four-attempt games, two scores of 2 are replaced by one score of 1 and one score of 3. How much does the estimated p change?",
  same,start(4,0),0,"Check the total number of successes.",
  "Two scores of 2 and the scores 1 and 3 each give four successes.",
  "Neither the success total nor the number of attempts changes. The estimate has change zero.");

section("Recognise when a test cannot be completed",undefined,12,[21,22,24,26],
  "The expected-frequency condition and a positive reference row must both hold. For paired trials with a fitted common probability a rare score may force grouping down to two classes. A numerical sum of contributions alone then supplies no valid chi-squared decision by this method.",
  ["A rare pair of successes","In 100 pairs the success counts 0, 1 and 2 have frequencies 66, 28 and 6. Estimate ~p=(28+12)/200=0.2~. The fitted expectations 64, 32, 4 require the last two groups to be joined. The grouped observations are 66 and 34 against 64 and 36. With ~2-1-1=0~ degrees of freedom the proposed test cannot be used."]);
ask("Estimate from a two-trial score","An experiment records 66 pairs with zero successes, 28 with one and 6 with two. Estimate the common binomial probability.",
  last,start(2,0),"1/5","Count two successes for each complete pair.",
  "There are ~28+2(6)=40~ successes in 200 trials.",
  "The estimate is ~40/200=1/5~.");
ask("Find the limiting category","For 100 pairs the fitted chance of an individual success is 0.2. Under the fitted binomial law, what is the expected frequency of two successes?",
  last,start(2,0),4,"Both trials must succeed.",
  "The fitted probability is ~0.2^2=0.04~.",
  "The expected count is ~100(0.04)=4~, so this class cannot stand alone.");
ask("Retain the combined data","Observed counts 66, 28 and 6 correspond to fitted expected frequencies 64, 32 and 4. After joining scores 1 and 2, give the observed and expected totals of the joined class in that order.",
  last,start(2,1),[34,36],"Keep the two rows separate.",
  "The observed total is ~28+6=34~.",
  "The expected total is ~32+4=36~. Both full rows still sum to 100.","ordered");
ask("Stop at the right step","A two-trial binomial family test has two final groups after necessary pooling. One probability was estimated. What should the analyst report?",
  last,start(2,1),"There is no valid chi-squared reference row","Check both conditions before reporting a decision.",
  "The final expectations may both reach five, but the degrees of freedom are ~2-1-1=0~.",
  "This method gives no usable test. A small discrepancy alone would not establish fit.",
  ["Use the original three groups","There is no valid chi-squared reference row","Report a perfect fit","Use the 5% cut on row 1"]);
ask("Plan a larger investigation","A planning value of 0.2 is used for the success probability in independent pairs. What minimum number of pairs makes the expected count of two successes at least five?",
  last,start(0,0),125,"Solve a lower bound using the rare event probability.",
  "The planned expected count is ~N(0.2)^2=0.04N~.",
  "Require ~N\\ge5/0.04=125~. A future fitted value must still be checked.");
ask("Keep separate external information","For two final groups and expected counts 64 and 36, a different study tests a probability fixed by design before sampling. No parameter is estimated. Find the degrees of freedom.",
  last,start(2,1),1,"No fitted parameter is deducted in this separate study.",
  "Two final counts have one fixed sum.",
  "The degree count is ~2-1=1~.");
ask("Match the conclusion to the evidence","A valid 5% test of a fitted Poisson family fails to reject. Which conclusion is appropriate?",
  events,start(4,1),"There is insufficient evidence against a Poisson model","Separate the family from the estimated numerical value.",
  "The null hypothesis allows the rate to be fitted from the data.",
  "A non-rejection supports no claim of certainty about the family or its true rate.",
  ["The rate estimate is the exact population rate","The data prove independent arrivals","There is insufficient evidence against a Poisson model","Every proposed rate would pass"]);

section("Exit check · fit, check, interpret",undefined,7,[28,29,30],
  "Use the raw total to estimate the parameter. Construct the complete expected row and inspect its smallest entry. Count the final groups and parameters separately before giving a decision about the family.",
  ["A two-switch board","For 80 boards the counts of 0, 1 and 2 working switches are 24, 32 and 24. The estimated chance is ~(32+48)/160=0.5~. Expected frequencies 20, 40, 20 all reach five. The statistic is ~16/20+64/40+16/20=3.2~, below 3.841 on row 1. There is insufficient evidence against a two-trial binomial law at 5%."]);
ask("Exit · fit a probability","One hundred two-switch boards give counts 30, 40 and 30 for 0, 1 and 2 working switches. Estimate the probability that a switch works under a binomial model.",
  last,start(5,2),"1/2","Use the 200 individual switches.",
  "There are ~40+2(30)=100~ working switches.",
  "The estimate is ~100/200=1/2~.");
ask("Exit · check the fitted frequencies","The fitted score expectations for 100 boards are 25, 50 and 25. The observed frequencies are 30, 40 and 30. Calculate the statistic.",
  last,start(5,2),4,"The middle discrepancy has magnitude ten.",
  "The two end terms are each ~25/25=1~.",
  "The middle term is ~100/50=2~, so the total is 4.");
ask("Exit · test the board model","A test of the two-trial binomial family has three final groups, one estimated probability and statistic 4. The 5% cuts on rows 1 and 2 are 3.841 and 5.991. What is the conclusion?",
  last,start(5,2),"There is evidence against the binomial family at 5%","Use the reference row after fitting.",
  "The degrees of freedom are ~3-1-1=1~.",
  "Since ~4>3.841~, reject the family at 5%. This alone does not explain the physical cause.",
  ["There is evidence against the binomial family at 5%","The true probability is zero","The model is proved because 4 is below 5.991","The test has zero degrees of freedom"]);

export const fsChiEstimatedDeck=assemble(advancedLessons.find(l=>l.id==="fsChiEstimated")!,groups,cards,{model:bin,seed:start(0,0)},{
  hook:"A log records five or more attempts for each of the slowest connections. Can you reconstruct the chance of success from that table alone?",
  objective:"Estimate one unknown parameter from complete totals, construct fitted counts and test a distribution family with the appropriate degrees of freedom.",
  success:"I can explain why fitting a value changes the reference row and recognise when the grouped data leave no usable test.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Estimated parameters",
  homework:"A register shows 96 independent waits for the first success. Counts for 1, 2, 3, 4 and at least 5 trials are 52, 20, 12, 6 and 6. The complete log records 192 trials. Fit a geometric law and calculate all five expectations. Find the statistic and degrees of freedom. Use the 5% upper cut of 7.815 and describe the evidence about the model.",
  examples,notes:[
    ["Binomial","Divide the success total by the number of trials across every run."],
    ["Poisson","Divide the event total by the number of equal intervals."],
    ["Geometric","Divide completed runs by total trials including successes."],
    ["Pooling","Use exact original summaries for estimates before grouping either row."],
    ["Reference row","Subtract one for the fixed total and one for each fitted parameter."]
  ]
});
