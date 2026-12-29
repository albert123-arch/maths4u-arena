import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiSpecifiedModel} from "./public-fs-specified-discrete-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiSpecifiedModel>();
const faces="fsUniformFaces",bin="fsBatchThree",wait="fsWaitTail",arrivals="fsEventTail",bits="fsEndPairs";
const start=(...v:number[])=>[...v,0];

section("State the model for every outcome",undefined,10,[1,2,4],
  "Start with independent observations. Under the null hypothesis every category has a specified probability. The alternative is that at least one probability differs. Multiply by the number of observations N. For k final classes with all expected counts at least five and no estimates, compare ~X^2=\\sum (O-E)^2/E~ with the upper critical value for ~k-1~ degrees of freedom.",
  ["A symbol generator","In 100 runs the counts for A, B, C and D are 32, 18, 26 and 24. Under a uniform model each expected count is 25. The statistic is ~(49+49+1+1)/25=4~. With three degrees of freedom the 5% cut is 7.815. There is insufficient evidence against equal symbol probabilities."]);
ask("Write a testable claim","A device returns A, B, C or D independently on each run. Which null hypothesis describes a discrete uniform distribution on these four symbols?",
  faces,start(4,0),"Each symbol has probability one quarter","State the claim in terms of probabilities.",
  "A uniform law assigns equal probabilities to every member of the set.",
  "Four equal probabilities must sum to one. The observed counts can still vary.",
  ["Every group must have 25 observations","Each symbol has probability one quarter","A and B are equally likely","Exactly one symbol has probability one half"]);
ask("Calculate a common expectation","Another device is used 140 times. Under equal probabilities for its four symbols, how many occurrences of C are expected?",
  faces,start(2,0),35,"Multiply the number of runs by the chance of C.",
  "The chance of C on each run is ~1/4~.",
  "The expected frequency is ~140/4=35~.");
ask("Reconstruct one discrepancy","The uniform expectation is 25 in each group. Counts for A and B are 30 and 20, while the two other groups each have 25. Find the statistic.",
  faces,start(2,0),2,"The two nonzero discrepancies have equal magnitudes.",
  "The first two differences from expectation are 5 and −5.",
  "Both terms are ~25/25=1~, giving 2 in total.");
ask("Keep the observed proportions","For counts 32, 18, 26, 24 against four equal probabilities the statistic is 4. A fresh independent sample of 200 gives exactly the same proportions. What is its statistic?",
  faces,start(4,1),8,"Consider how both the numerator and denominator scale.",
  "All observed and expected counts are twice the original counts, so squared differences increase fourfold.",
  "Each denominator doubles. Each contribution doubles and the new statistic is ~2(4)=8~.");
ask("Contrast two sample sizes","Two independent samples of symbols give uniform-model statistics 4 and 8. Both tests use three degrees of freedom. At 5% the critical value is 7.815. Which conclusion follows?",
  faces,start(4,1),"Only the second sample gives evidence against uniformity","Compare each value with the upper cut.",
  "The first value lies below 7.815. The second lies above it.",
  "Reject for the second sample only. Neither test identifies a cause.",
  ["Reject both models","Both samples prove equal chances","Only the second sample gives evidence against uniformity","Only the first sample gives evidence against uniformity"]);

section("Separate panel size from sample size",undefined,10,[6,7,9,10],
  "For a binomial score, n is the number of independent trials in one observation and p is the fixed success probability. There are ~n+1~ possible scores including zero. For each score r multiply ~\\binom nr p^r(1-p)^{n-r}~ by the number N of observations. Do not fit p when the hypothesis specifies it.",
  ["Eighty panels","Each panel has three independent sensors. The claim is ~X\\sim\\mathrm{B}(3,0.5)~ for the number working. Against a different distribution, test using counts 12, 28, 28, 12 for scores 0 to 3. Expectations are ~80(1,3,3,1)/8~, giving 10, 30, 30, 10. The statistic is ~8/10+8/30=16/15~. It is below 7.815 on row 3, so the claim is consistent with these data at 5%."]);
ask("Include zero working sensors","Eighty panels each contain three sensors. Under a binomial model for the number working in a panel, how many distinct scores are possible before any grouping?",
  bin,start(2,0),4,"List scores from complete failure to complete success.",
  "The working count can be 0, 1, 2 or 3.",
  "That gives four groups. The 80 panels supply the observations.");
ask("Distinguish one from any one","Three independent sensors each work with probability one half. Find the probability that exactly one works.",
  bin,start(2,0),"3/8","Choose which sensor works.",
  "One particular success pattern has probability ~(1/2)^3=1/8~.",
  "Three disjoint patterns give ~3/8~ in total.");
ask("Use a second stated model","For 80 independent panels of three sensors, a different specification sets the working probability to 0.4 independently for each sensor. Find the expected number of panels where all three work.",
  bin,start(2,1),"5.12","Cube the probability before multiplying by 80.",
  "All three work with probability ~0.4^3=0.064~.",
  "The expected count is ~80(0.064)=5.12~, large enough to keep this group.");
ask("Test an unbalanced batch","Counts for 0, 1, 2 and 3 working sensors are 18, 22, 28 and 12. The specified expectations are 10, 30, 30 and 10. Find the exact test statistic.",
  bin,start(8,0),"136/15","Pair contributions with the same denominators.",
  "The differences are 8, −8, −2 and 2. Add ~68/10+68/30~.",
  "This gives ~272/30=136/15~. No count was fitted.");
ask("Reject a particular probability","A test of the specified binomial law with three trials and probability 0.5 gives ~136/15~. Four groups are retained. The 5% upper cut on row 3 is 7.815. Which conclusion is justified?",
  bin,start(8,0),"The data challenge the specified binomial law","Keep the wording as narrow as the hypothesis.",
  "No parameters were estimated, so the four classes leave three degrees of freedom.",
  "Since ~136/15>7.815~, reject this specified model. The calculation does not test every possible binomial probability.",
  ["The data challenge the specified binomial law","Every binomial model is ruled out","The success probability must be 0.4","The claim is proved"]);

section("Decide where the waiting time starts",undefined,11,[11,12,14,15],
  "Let X be the trial number of the first success in independent trials with constant probability p. Then ~P(X=r)=p(1-p)^{r-1}~ for positive integers r. The event ~X\\ge r~ asks only for the first ~r-1~ failures. An open final class includes every later success, however late.",
  ["A receiver locks on","For 96 independent runs with proposed success probability 0.5, record the first successful trial as 1, 2, 3, 4 or at least 5. The expected counts are 48, 24, 12, 6, 6. With observed counts 44, 25, 15, 8, 4 the statistic is ~16/48+1/24+9/12+4/6+4/6=59/24~. Row 4 gives 9.488 at 5%. The data give insufficient evidence against this waiting-time law."]);
ask("Translate a long wait","A receiver finds a signal on trial X. Trials are independent and each succeeds with probability 0.5. Find the chance that X is at least 5.",
  wait,start(4,0),"1/16","Which trials must have failed?",
  "No success occurs on trials 1 to 4. Trial 5 can succeed or fail.",
  "The probability is ~(1/2)^4=1/16~.");
ask("Check the endpoint convention","The first successful trial X follows a geometric distribution with success probability 0.5. In 96 runs, find the expected count for exactly 5 and then for at least 5, in that order.",
  wait,start(4,0),[3,6],"Only one event fixes what happens on trial 5.",
  "Exactly 5 requires four failures and then success, giving ~96/32=3~.",
  "At least 5 requires only the four failures, giving ~96/16=6~.","ordered");
ask("Rebuild a coarser record","Only trials 1, 2, 3 and at least 4 are recorded for 96 runs. With success probability one half, how many runs are expected in the last group?",
  wait,start(4,1),12,"Use a tail event starting at trial 4.",
  "The first three trials must fail, an event with probability ~1/8~.",
  "The expected count is ~96/8=12~.");
ask("Use a zero observation","For trials 1, 2, 3, 4 and at least 5 the observed counts are 44, 25, 15, 12, 0. The corresponding expectations are 48, 24, 12, 6, 6. Calculate the statistic.",
  wait,start(8,0),"105/8","An observed zero still has a contribution.",
  "The first three terms give ~16/48+1/24+9/12=9/8~.",
  "The last two each give ~36/6=6~. The sum is ~9/8+12=105/8~.");
ask("Explain the change in evidence","A five-group geometric test gives 13.125 against a 5% cut of 9.488. A recording system that combines the final two groups would give 1.125 against 7.815. What explains the difference?",
  wait,start(8,1),"Combining hides the imbalance inside the tail","Compare 12 and 0 with two expectations of 6.",
  "The two opposite differences of six produce large separate contributions. Their sum within the combined group is zero.",
  "The finer data reject the proposed law. Choosing a grouping after seeing the result would distort the test.",
  ["Zero observations invalidate the first test","The combined test uses more information","Combining hides the imbalance inside the tail","The second test proves the probability is correct"]);

section("Close the Poisson table",undefined,10,[16,17,19],
  "For counts in equal intervals use the proposed rate per interval. A Poisson law gives ~P(X=r)=e^{-\\lambda}\\lambda^r/r!~ for r starting at zero. Use a complement for the last group even if the largest observation is small. Round only the displayed numbers.",
  ["A scanner in 100 time slots","For a proposed Poisson mean of 1 the expected count of four or more is ~100[1-(1+1+1/2+1/6)e^{-1}]\\approx1.899~. Combine it with three. For 0, 1, 2 and at least 3 the expected counts are about 36.788, 36.788, 18.394 and 8.030. Observed counts 40, 30, 19 and 11 give ~X^2\\approx2.651~ using unrounded expectations. This is below 7.815 on row 3, so the model is plausible at 5%."]);
ask("Count quiet intervals","For 100 independent intervals a Poisson model specifies a mean of one event per interval. Find the expected number with zero events to three decimal places.",
  arrivals,start(2,0),"36.788","Substitute zero into the mass function.",
  "The zero probability is ~e^{-1}~ because ~0!=1~.",
  "The expected count is ~100e^{-1}\\approx36.788~.","precision");
ask("Keep three or more","For a Poisson random variable with mean 1, which expression gives the probability of at least three events?",
  arrivals,start(2,1),"1 − 2.5 exp(−1)","Subtract the probabilities of 0, 1 and 2.",
  "Their sum is ~e^{-1}(1+1+1/2)~.",
  "The complement is ~1-2.5e^{-1}~ and includes exactly three.",
  ["exp(−1) / 6","1 − 2.5 exp(−1)","1 − 2 exp(−1)","2.5 exp(−1)"]);
ask("Predict a larger sample","With a specified Poisson mean of 1, how many of 200 independent slots are expected to contain at least three events? Give three decimal places.",
  arrivals,start(4,1),"16.060","Use the complement through two events.",
  "The last frequency is ~200(1-2.5e^{-1})~.",
  "This is about 16.060279, giving 16.060 to three decimal places.","precision");
ask("Choose the final row","A Poisson rate of one is specified before collecting data. Counts for 0, 1, 2, 3 and at least 4 are recorded. Combine the final two categories to meet the frequency condition. Find the degrees of freedom.",
  arrivals,start(6,1),3,"Does a stated rate need to be estimated?",
  "There are four remaining class totals with one fixed sum.",
  "The proposed rate is supplied, so ~4-1=3~.");
ask("Check a close decision","For 100 slots a Poisson model with mean 1 predicts probabilities ~e^{-1}, e^{-1}, e^{-1}/2, 1-2.5e^{-1}~. The corresponding counts are 46, 24, 19, 11. Find the statistic to three decimal places.",
  arrivals,start(8,1),"7.870","Use full precision for the probabilities.",
  "Set ~a=100e^{-1}~. The expected row is ~a,a,a/2,100-2.5a~.",
  "Using ~\\sum O^2/E-100~ gives ~7.8704\\ldots~. This just exceeds 7.815, the 5% cut on row 3.","precision");

section("Plan a complete test before calculating",undefined,12,[21,22,24,26],
  "For 64 independent four-bit signals let X count the active bits. Test ~X\\sim\\mathrm{B}(4,0.5)~ against a different score distribution. Fixed parameters give specified expected counts. Use those expectations to choose groups, then combine the observations and test the result.",
  ["Test a signal model","The original expected counts for scores 0 through 4 are 4, 16, 24, 16, 4. Merge the pairs at the ends to obtain 20, 24, 20. Original counts 4, 24, 24, 8, 4 become 28, 24, 12. The statistic is ~64/20+64/20=6.4~. With two degrees of freedom this exceeds 5.991. At 5% there is evidence against the specified grouped signal model."]);
ask("Count active bits","Four independent bits each have probability 0.5 of being active. In 64 independent signals, find the expected number with exactly two active bits.",
  bits,start(6,0),24,"Choose a pair of active positions.",
  "There are ~\\binom42=6~ choices, each with probability ~1/16~.",
  "The expectation is ~64(6/16)=24~.");
ask("Select the groups in advance","Expected frequencies for active bit counts 0 to 4 are 4, 16, 24, 16, 4. What grouping keeps as many ordered categories as possible with every expectation at least five?",
  bits,start(6,0),"0–1, 2, 3–4","Repair each failing edge with its closest neighbour.",
  "Both end classes need a neighbour, while the central class is already large enough.",
  "The three groups have expectations 20, 24 and 20.",
  ["0, 1–3, 4","0–1, 2, 3–4","0–3, 4","0–2, 3–4"]);
ask("Collect matching observations","In increasing score order the observed frequencies are 4, 23, 24, 9 and 4. Enter the grouped frequencies for scores at most 1, exactly 2 and at least 3, in that order.",
  bits,start(5,1),[27,24,13],"The middle score stays separate.",
  "Combine ~4+23=27~ at the left and ~9+4=13~ at the right.",
  "Keeping 24 in the middle gives 27, 24, 13 with total 64.","ordered");
ask("Calculate below the threshold","A specified signal model predicts grouped counts 20, 24 and 20. The observed frequencies are 27, 24 and 13. Find the statistic.",
  bits,start(5,1),"4.9","Compare the two outer deviations.",
  "Each has magnitude 7 and expected count 20. The middle term vanishes.",
  "Hence ~X^2=2(49/20)=4.9~.");
ask("Find a rejection boundary","The observed counts are ~20+d,24,20-d~ against expectations 20, 24, 20. The 5% critical value is 5.991. What is the smallest positive integer d giving rejection?",
  bits,start(6,1),8,"Express the statistic in terms of d.",
  "It is ~2d^2/20=d^2/10~. Rejection requires ~d^2>59.91~.",
  "Seven gives 49 and eight gives 64, so the smallest d is 8.");
ask("Change the test level","For a signal test the statistic is 6.4 on two degrees of freedom. The upper cuts are 5.991 at 5% and 9.210 at 1%. Which statement is correct?",
  bits,start(6,1),"Reject at 5% but not at 1%","A stricter significance level requires stronger evidence.",
  "The observed statistic lies strictly between the two critical values.",
  "It enters the 5% rejection region only. The p-value lies between 0.01 and 0.05.",
  ["Reject at both levels","Reject only at 1%","Reject at 5% but not at 1%","Neither test rejects"]);
ask("Avoid an unsupported diagnosis","A grouped goodness-of-fit test rejects the specified binomial score distribution for four-bit signals. What can be said about the physical cause?",
  bits,start(7,1),"The test alone does not identify the cause","Separate the tested score distribution from its physical explanation.",
  "Dependence between bits or unequal activation probabilities could alter the distribution.",
  "The test compares counts with predictions. It cannot choose between those mechanisms.",
  ["The first bit is faulty","The test alone does not identify the cause","All four bits are dependent","The number of signals was too large"]);

section("Exit check · one law, one full support",undefined,7,[28,29,30],
  "Read the definition of the variable, write the support and account for all its probability. Use final groups to determine the reference row. Finish by interpreting the comparison in the language of the experiment.",
  ["A second waiting-time test","With success probability one half, 80 runs grouped as 1, 2, 3 and at least 4 have expectations 40, 20, 10, 10. Counts 44, 20, 8, 8 give ~16/40+4/10+4/10=1.2~. All expectations reach five. Since 1.2 is below 7.815 on row 3, the specified geometric model is consistent with the data at 5%."]);
ask("Exit · include late successes","For 160 runs, X is the first successful trial with independent success probability 0.5. The reported classes are 1, 2, 3 and at least 4. Find the final expected count.",
  wait,start(3,1),20,"Include all runs with three initial failures.",
  "The tail probability is ~(1/2)^3=1/8~.",
  "The expected count is ~160/8=20~.");
ask("Exit · measure lack of fit","The observed counts for these four waiting-time groups are 96, 32, 16 and 16. The specified expected row is 80, 40, 20 and 20. Find the statistic.",
  wait,start(4,1),"6.4","Compute four terms before adding.",
  "The contributions are ~256/80,64/40,16/20,16/20~.",
  "Their sum is ~3.2+1.6+0.8+0.8=6.4~.");
ask("Exit · state the conclusion","A test of a specified geometric model has four groups and statistic 6.4. The 5% critical values on rows 2, 3 and 4 are 5.991, 7.815 and 9.488. Which conclusion is supported?",
  wait,start(4,1),"There is insufficient evidence against this waiting-time model","Check how many parameters were estimated.",
  "The success probability was fixed. Use ~4-1=3~ degrees of freedom.",
  "Since 6.4 is below 7.815, do not reject at 5%. The test has not proved the model.",
  ["The waiting-time law is certain","Reject because 6.4 exceeds 5.991","There is insufficient evidence against this waiting-time model","The success probability must be estimated again"]);

export const fsChiSpecifiedDeck=assemble(advancedLessons.find(l=>l.id==="fsChiSpecified")!,groups,cards,{model:faces,seed:start(4,0)},{
  hook:"A receiver succeeds independently on each trial with probability one half. Why does the model predict twice as many runs lasting at least five trials as runs ending on trial five?",
  objective:"Test four specified discrete laws, preserve complete support, group small expectations and interpret the final comparison.",
  success:"I can distinguish the number of trials from the sample size and justify each tail probability and reference row.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Specified distributions",
  homework:"One hundred and sixty independent boards each have three switches. Under the claim the switches work independently with probability one half. Counts of boards with 0, 1, 2 and 3 working switches are 28, 52, 56 and 24. State both hypotheses and derive the expected frequencies. Calculate the statistic. Use the 5% critical value 7.815 and explain the outcome in context.",
  examples,notes:[
    ["Uniform","Divide the observation total equally across all possible symbols."],
    ["Binomial","Include zero through n and multiply each probability by N."],
    ["Geometric","At least r trials means r minus one initial failures."],
    ["Poisson","Start at zero and keep every larger count in the upper tail."],
    ["Decision","Use the final number of groups less one for a fully specified law."]
  ]
});
