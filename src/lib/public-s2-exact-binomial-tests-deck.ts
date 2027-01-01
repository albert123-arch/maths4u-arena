import {advancedLessons} from "./public-advanced-lessons";
import type {S2BinomialTestsModel} from "./public-s2-exact-binomial-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2BinomialTestsModel>();
const a="s2BinomialTestsNull",b="s2BinomialTestsLower",c="s2BinomialTestsUpper",d="s2BinomialTestsSplit",e="s2BinomialTestsTrials";
const start=(...v:number[])=>[...v,0];

section("Set up the binomial model",undefined,10,[1,2,4],
  "Let X count successes in a fixed number n of independent trials with the same success probability p. A single observation of X summarises all n trials. Under ~H_0:p=p_0~, use ~X\\sim\\mathrm B(n,p_0)~. The alternative refers to p. Define success carefully, since a fall in the probability of a fault is an improvement.",
  ["A new packing process","Historically a quarter of parcels need repacking. For 20 independent parcels from a new process, test whether this probability has fallen. Count a parcel needing repacking as a success for the model. Use ~H_0:p=0.25~, ~H_1:p<0.25~ and ~X\\sim\\mathrm B(20,0.25)~ under the null. The null mean count is 5."]);
ask("Name the null model","A shop tests whether its return probability exceeds 0.10. It records ten returns in 20 independent sales with a common probability. Which model describes the return count under the null?",
  a,start(0,0,0),"~\\mathrm B(20,0.10)~","Use the stated reference probability.",
  "There are 20 trials, and the null specifies p equal to 0.10.",
  "Thus ~X\\sim\\mathrm B(20,0.10)~ under the null. The observed fraction 0.50 is not the reference.",["~\\mathrm B(20,0.10)~","~\\mathrm B(20,0.50)~","~\\mathrm B(10,0.20)~"]);
ask("An observed proportion","Fourteen of 20 sampled orders are delivered in one day. Find the observed proportion delivered in one day.",
  a,start(3,1,0),"7/10","Divide the number meeting the target by the fixed sample size.",
  "The count is 14 among 20 trials.",
  "The observed fraction is ~14/20=7/10~. This need not be the null probability.");
ask("Define success","The historical pass probability is 0.8. If X counts failures among 20 candidates under the null model, what probability is used per trial?",
  a,start(8,0,1),"1/5","The counted outcome is failure.",
  "Each trial has pass and fail as its two outcomes.",
  "The probability of the counted outcome is ~1-0.8=0.2=1/5~.");
ask("Expected count","Fifteen independent customers each have the same reference probability 0.4 of asking for a receipt. Find the null expectation of the number asking.",
  a,start(6,0,0),6,"Use n times the reference probability.",
  "Under the null the count is binomial with 15 trials.",
  "Its expectation is ~15(0.4)=6~.");
ask("Check independence","A club records 20 votes, but a person can submit the same vote repeatedly. What is the main obstacle to treating the votes as independent binomial trials?",
  a,start(10,1,1),"Several votes can depend on one person’s choice","Think about what creates each recorded outcome.",
  "Repeated votes from one person may be linked even when the total number of records is fixed.",
  "The usual independent trial model may fail, so the binomial tail could be misleading.",["Twenty is not a possible binomial sample size","Every vote must have three outcomes","Several votes can depend on one person’s choice"]);

section("Include the observed count in a lower tail",undefined,10,[6,7,9,10],
  "To test ~H_1:p<p_0~ after observing x successes, calculate ~P_{H_0}(X\\le x)~. This includes every result from zero through x. A point probability ~P(X=x)~ alone generally understates the tail. Compare the unrounded probability with the significance level.",
  ["A drop in repacking","For ~X\\sim\\mathrm B(20,0.25)~ under the null, one parcel needs repacking. The lower tail is ~0.75^{20}+20(0.25)(0.75)^{19}\\approx0.02431~. This is below 0.05. There is evidence at 5 percent that the repacking probability has fallen."]);
ask("No successes","Under ~\\mathrm B(20,0.25)~, calculate the exact lower-tail probability for an observation of zero, giving its value to 4 decimal places.",
  b,start(0,0,0),"0.0032","Only one outcome belongs in this tail.",
  "All 20 trials must be failures for the count to be zero.",
  "Thus ~P(X\\le0)=0.75^{20}\\approx0.0032~.","precision");
ask("Isolate one bar","For ~X\\sim\\mathrm B(20,0.25)~, find ~P(X=1)~ to 4 decimal places.",
  b,start(1,0,1),"0.0211","Count the possible positions for the one success.",
  "There are 20 possible positions, each with probability ~0.25(0.75)^{19}~.",
  "The point probability is ~20(0.25)(0.75)^{19}\\approx0.0211~. A lower test must also include zero.","precision");
ask("Add the next outcome","For 20 independent trials with null probability 0.25, calculate ~P(X\\le2)~ to 4 decimal places.",
  b,start(2,0,0),"0.0913","Sum exactly three terms.",
  "Use ~\\sum_{k=0}^{2}\\binom{20}{k}0.25^k0.75^{20-k}~.",
  "The sum is about 0.0912604, which gives 0.0913.","precision");
ask("A lower test in context","The reference probability of a successful connection is 0.6. Only three of 12 independent attempts connect. For a test of a decrease calculate the p-value to 4 decimal places.",
  b,start(3,1,0),"0.0153","Use the null distribution for the count.",
  "With ~X\\sim\\mathrm B(12,0.6)~, sum ~\\binom{12}{k}0.6^k0.4^{12-k}~ from 0 to 3.",
  "The result is about 0.0153. This supports a decrease at 5 percent.","precision");
ask("A misleading bar","For ~X\\sim\\mathrm B(18,0.3)~ the observed count is 2. The point probability is 0.04576 and the lower tail is 0.05995. What is the correct decision for a 5 percent test of a decrease?",
  b,start(2,1,1),"Do not reject using 0.05995","Outcomes 0 and 1 also favour a decrease.",
  "The relevant probability includes all results up to and including 2.",
  "Since ~0.05995>0.05~, there is insufficient evidence of a decrease.",["Reject using 0.04576","Do not reject using 0.05995","Reject because two successes are impossible"]);

section("Use a complement for an upper tail",undefined,11,[11,12,14,15],
  "For ~H_1:p>p_0~ the evidence is an unusually large count. Use ~P_{H_0}(X\\ge x)=1-P_{H_0}(X\\le x-1)~. Subtracting the cumulative probability through x would omit the observation. A test using the exact binomial distribution needs no continuity correction.",
  ["A higher take-up rate","A new service records 9 sign-ups from 20 independent invitations. Compare with a benchmark of 0.25 using an upper test. Under the null ~X\\sim\\mathrm B(20,0.25)~. The probability ~1-P(X\\le8)\\approx0.04093~ is below 0.05, providing evidence of higher take-up."]);
ask("Correct the endpoint","For an observed count of 8 in an upper binomial test, find k in ~P(X\\ge8)=1-P(X\\le k)~.",
  c,start(0,0,0),7,"The observed count belongs to the upper group.",
  "The complement contains 0 through the count immediately before 8.",
  "Therefore ~k=7~.");
ask("Eight successes","For ~X\\sim\\mathrm B(20,0.2)~, find ~P(X\\ge8)~ to 4 decimal places.",
  c,start(4,1,0),"0.0321","Subtract the cumulative probability through 7.",
  "Compute ~1-\\sum_{k=0}^7\\binom{20}{k}0.2^k0.8^{20-k}~.",
  "This gives ~0.0321427\\ldots~, so the answer is 0.0321.","precision");
ask("Nine sign-ups","Under a reference sign-up probability 0.25 and 20 independent invitations, find the upper-tail p-value for nine sign-ups to 4 decimal places.",
  c,start(5,0,0),"0.0409","Include 9 through 20.",
  "Subtract the binomial cumulative probability through 8 from 1.",
  "The tail is ~0.0409252\\ldots~, which rounds to 0.0409.","precision");
ask("Keep full precision","Nine successes are observed under ~\\mathrm B(20,0.2)~. Test for a rise at 1 percent. The upper probability is ~0.00998179\\ldots~. What should be done?",
  c,start(5,1,0),"Reject because the unrounded probability is below 0.01","Decide before rounding the probability.",
  "The exact upper tail is smaller than 0.01, even though the rounded value looks equal.",
  "Reject at 1 percent. The result supports a probability above 0.2.",["Reject because the unrounded probability is below 0.01","Do not reject because the probability rounds to 0.0100","Use the lower tail instead"]);
ask("Cumulative error","Under ~\\mathrm B(20,0.2)~, a student uses ~1-P(X\\le9)~ in a test with observed count 9. What is the smallest count in the tail actually calculated?",
  c,start(6,1,1),10,"Complement the written inequality.",
  "The complement of ~X\\le9~ is ~X>9~.",
  "Its first count is 10, so this expression excludes the observation.");

section("Test for a change",undefined,10,[16,17,19],
  "For a two-sided test with equal tail budgets, check the lower and upper tail probabilities against ~\\alpha/2~. Reject if either inclusive tail is small enough. For a skewed binomial distribution the critical counts need not be mirror images. Calculate the actual size by adding the probabilities in the two disjoint critical tails.",
  ["A change in the quarter rate","With 20 trials and null probability 0.25, allow 0.025 in each tail. On the left ~P(X\\le1)\\approx0.02431~ but ~P(X\\le2)\\approx0.09126~. On the right ~P(X\\ge10)\\approx0.01386~ but ~P(X\\ge9)\\approx0.04093~. Reject at 1 or below or at 10 or above. The actual size is about 0.03818."]);
ask("Identify the alternative","A research team tests whether a success probability differs from 0.25 in either direction. Select the appropriate alternative.",
  d,start(0,0,0),"~p\\ne0.25~","A difference includes both a rise and a fall.",
  "Under the null the success probability equals 0.25.",
  "The alternative excludes just this reference value, so ~p\\ne0.25~.",["~p<0.25~","~p>0.25~","~p\\ne0.25~"]);
ask("Compare a two-sided result","In a 5 percent equal-tail test with ~X\\sim\\mathrm B(20,0.25)~ under the null, nine successes are observed. The upper tail is 0.04093 and the lower tail is 0.98614. What is the decision?",
  d,start(5,0,0),"Do not reject because both tails exceed 0.025","Each direction has only half the total allowance.",
  "Compare each inclusive tail with 0.025. Neither qualifies.",
  "Do not reject. The observation gives insufficient evidence of a change at 5 percent.",["Reject because 0.04093 is below 0.05","Do not reject because both tails exceed 0.025","Reject because the lower probability is large"]);
ask("Actual size of the two tails","For ~X\\sim\\mathrm B(20,0.25)~, calculate the null probability of the region ~X\\le1~ or ~X\\ge10~ to 4 decimal places.",
  d,start(6,0,0),"0.0382","Use both disjoint regions and unrounded probabilities.",
  "Add ~P(X\\le1)+1-P(X\\le9)~.",
  "The exact binomial sum is ~0.0381770\\ldots~, giving 0.0382.","precision");
ask("Symmetric critical counts","Twelve independent trials have null success probability 0.5. At 5 percent use equal tails. Find the two inclusive critical boundaries, lower first.",
  d,start(6,1,0),[2,10],"Try counts 2 and 3, then reflect about 6.",
  "The lower probabilities through 2 and 3 are about 0.01929 and 0.07300. Only the first fits the 0.025 budget.",
  "By symmetry the upper cutoff is ~12-2=10~. Reject at or below 2 or at or above 10.","ordered");
ask("Exact size under symmetry","For 12 fair binary trials, what is the exact probability of getting at most 2 or at least 10 successes? Give a fraction.",
  d,start(9,1,1),"79/2048","Count equally likely sequences in one tail and double.",
  "The lower count is ~1+12+66=79~ sequences out of ~2^{12}=4096~.",
  "Symmetry gives ~2(79)/4096=79/2048~.");

section("Connect the calculation to the claim",undefined,12,[21,22,24,26],
  "Define p in context, state the hypotheses and significance level, then identify the null distribution. Show the correct probability or critical region. Compare with the level before rounding. The same number of successes can carry very different evidence when the trial count changes.",
  ["Eight correct identifications","A fair guess succeeds with probability 0.5. With eight correct out of ten, the upper tail is ~(45+10+1)/1024=0.0546875~. At 5 percent this is insufficient evidence of better performance. Eight correct out of sixteen has an even larger upper tail because eight is now the null mean."]);
ask("An exact upper fraction","A participant gets eight or more correct out of ten independent fair guesses. Calculate the null probability as a fraction.",
  e,start(0,0,0),"7/128","Count the sequences with 8, 9 or 10 successes.",
  "There are ~\\binom{10}{8}+\\binom{10}{9}+1=56~ qualifying sequences.",
  "Divide by ~2^{10}=1024~ and simplify to ~7/128~.");
ask("Decision at 10 percent","A one-sided test for better guessing yields an upper probability of 0.0546875. What follows at the 10 percent level?",
  e,start(0,0,1),"Evidence of a success probability above one half","Compare with the specified level.",
  "The probability is below 0.10, so the 10 percent upper test rejects the reference chance.",
  "There is evidence for better-than-chance identification at this level. The conclusion would differ at 5 percent.",["Evidence of a success probability above one half","Proof of perfect identification","Insufficient evidence because 0.0546875 is above 0.05"]);
ask("Find the critical success count","Ten independent trials each have null success probability 0.5. Determine the smallest count giving rejection for an increase at 5 percent.",
  e,start(2,0,0),9,"Compare the upper tails at 8 and 9.",
  "The upper probability at 8 is ~56/1024>0.05~. At 9 it is ~11/1024<0.05~.",
  "The critical region is ~X\\ge9~, so the minimum count is 9.");
ask("A revised checkout","Ten out of 15 customers use a new checkout. Under a benchmark probability 0.4, find the exact-test p-value for increased use to 4 decimal places.",
  e,start(5,1,0),"0.0338","Use 15 as the trial count and 0.4 as the null probability.",
  "Add ~\\binom{15}{k}0.4^k0.6^{15-k}~ from ~k=10~ through 15.",
  "The result is ~0.0338333\\ldots~, giving evidence of higher use at 5 percent.","precision");
ask("Critical boundary from a new model","Under ~\\mathrm B(18,0.3)~, find the smallest upper critical count at 5 percent.",
  e,start(8,1,0),10,"Test both 9 and 10.",
  "The exact probabilities are ~P(X\\ge9)\\approx0.05959~ and ~P(X\\ge10)\\approx0.02097~.",
  "Starting at 9 would exceed 0.05. Starting at 10 gives the largest allowed upper region.");
ask("A decline in demand","Only two out of 15 customers request a printed copy. Test for a fall from probability 0.4 by finding the lower p-value to 4 decimal places.",
  e,start(10,1,1),"0.0271","Include outcomes 0, 1 and 2.",
  "Compute ~\\sum_{k=0}^2\\binom{15}{k}0.4^k0.6^{15-k}~.",
  "The probability is approximately 0.0271. There is evidence of a decline at 5 percent.","precision");
ask("A non-significant result","A study asking whether a success probability has increased finds a p-value of 0.16 at a planned 5 percent level. What is justified?",
  e,start(15,0,1),"There is insufficient evidence of an increase","Focus on the direction of the study.",
  "Since 0.16 exceeds 0.05 the null is not rejected.",
  "The study has not established an increase. It cannot prove equality or a decrease.",["The chance has decreased","The null probability has been proved","There is insufficient evidence of an increase"]);

section("Exit check",undefined,7,[28,29,30],
  "Name the counted event and the fixed number of independent trials. Write the probability model under the null. Use an inclusive tail for the observation and compare with the full or half level as the design requires.",
  ["Only one damaged case","Under the reference model ~X\\sim\\mathrm B(20,0.2)~, the probability of one or fewer damaged cases is ~0.8^{20}+20(0.2)(0.8)^{19}\\approx0.06918~. At 5 percent this gives insufficient evidence of less damage."]);
ask("Exit · zero cases","For 12 independent trials with null success probability 0.25, find the probability of zero successes to 4 decimal places.",
  b,start(0,0,0),"0.0317","All 12 trials must give the other outcome.",
  "The probability of failure on one trial is 0.75.",
  "By independence the result is ~0.75^{12}\\approx0.0317~.","precision");
ask("Exit · an upper probability","For ~X\\sim\\mathrm B(12,0.25)~, find ~P(X\\ge7)~ to 4 decimal places.",
  c,start(3,0,0),"0.0143","Use the cumulative probability through 6.",
  "The upper tail is ~1-\\sum_{k=0}^6\\binom{12}{k}0.25^k0.75^{12-k}~.",
  "This is approximately 0.0143, including the outcome 7.","precision");
ask("Exit · a two-sided decision","A two-tailed binomial test allocates a 10 percent level equally. The smaller inclusive tail at the observed count is 0.043. What is the decision?",
  d,start(8,1,1),"Reject because 0.043 is below 0.05","Halve the stated level.",
  "Each tail can use up to 0.05. The smaller observed tail is below that limit.",
  "Reject the null. The data support a change at the stated 10 percent level.",["Reject because 0.043 is below 0.05","Do not reject because 0.043 exceeds 0.01","Do not reject because only one tail is small"]);

export const s2BinomialTestsDeck=assemble(advancedLessons.find(l=>l.id==="s2BinomialTests")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why might the probability of exactly two successes be below 5 percent while two successes still fail a lower-tail test?",
  objective:"Carry out exact binomial tests using the null probability and inclusive one-sided or equal-tail regions.",
  success:"I can explain the counted event, check the correct tail boundary and state a conclusion for the population probability.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A door sensor normally fails on 20 percent of independent trials. A technician suspects an increase and observes nine failures in 20 trials. State the hypotheses and null model. Calculate the exact upper probability and decide at 1 percent. Find the smallest count giving rejection at that level.",
  examples,notes:[
    ["Model","Use the fixed trial count and the null success probability."],
    ["Lower tail","Sum from zero through the observed count."],
    ["Upper tail","Subtract the cumulative probability through one less than the observation from one."],
    ["Two tails","Test each inclusive tail against half the level for an equal-tail rule."],
    ["Conclusion","Compare unrounded values before explaining the decision in context."]
  ]
});
