import {advancedLessons} from "./public-advanced-lessons";
import type {S2ErrorTypesModel} from "./public-s2-types-of-error-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2ErrorTypesModel>();
const a="s2ErrorTypesGrid",b="s2ErrorTypesAlarm",c="s2ErrorTypesMiss",d="s2ErrorTypesRate",e="s2ErrorTypesBalance";
const start=(...v:number[])=>[...v,0];

section("Separate the decision from the truth",undefined,10,[1,2,4],
  "A test makes one of two decisions. In reality the null hypothesis is either true or false. Rejecting a true null is a Type I error. Failing to reject a false null is a Type II error. In practice the truth is usually unknown. An exercise can specify it so that a decision can be classified.",
  ["Damaged parcels","A depot inspects 16 independent parcels, testing ~H_0:p=0.25~ against ~H_1:p>0.25~ for damage. It raises an alarm at eight or more damaged parcels. If eight are damaged the depot rejects. If the true probability is 0.25 this is a Type I error. If it is 0.5 the same decision is correct."]);
ask("What is known?","A test rejects the null. Nothing is known about the true population parameter. What can be said about the decision?",
  a,start(0,0,0),"It may be correct or a Type I error","Fix the decision first and consider both possible truths.",
  "Rejecting when the null is true is a Type I error.",
  "Rejecting when the null is false is correct. These exhaust the possibilities.",["It must be a Type I error","It may be correct or a Type I error","It may be a Type II error"]);
ask("A false alarm","A depot rejects ~p=0.25~ when eight or more of 16 parcels are damaged. It finds eight. The true damage probability is 0.25. How should this be classified?",
  a,start(8,0,0),"Type I error","The boundary count is included.",
  "Eight triggers rejection even at the boundary.",
  "Since the benchmark probability really holds, the rejection is a Type I error.",["Type I error","Type II error","Correct decision"]);
ask("A missed increase","A depot with a null damage probability of 0.25 raises an alarm from eight damaged parcels. The true probability is 0.5 and it finds seven. What happened?",
  a,start(7,1,0),"Type II error","Compare seven with the alarm threshold.",
  "Seven does not trigger the alarm, so the depot fails to reject.",
  "The true probability exceeds 0.25. Missing that increase is a Type II error.",["Correct non-rejection","False alarm","Type II error"]);
ask("Raise the threshold","For 16 parcels the true damage probability has risen from 0.25 to 0.5. Eight are damaged. If the alarm threshold changes from eight to nine, how many of these two rules make a mistake on this sample?",
  a,start(8,1,1),1,"Apply both rules to the same count.",
  "The original rule rejects and correctly detects the increase.",
  "The revised rule misses it, so exactly one rule makes an error.");
ask("Count the cases","A decision table has two possible truths about the null and two decisions. How many cells correspond to correct decisions?",
  a,start(12,0,0),2,"Each truth has one correct response.",
  "With a true null, non-rejection is correct.",
  "With a false null, rejection is correct. That gives two cells, without implying that they are equally likely.");

section("Measure a Type I error",undefined,10,[6,7,9,10],
  "Let R denote the rejection region. A Type I error has probability ~P(X\\in R\\mid H_0\\text{ true})~. Use the null distribution and every outcome in R. This long-run probability is fixed by the rule. The p-value for an individual observation can vary from sample to sample.",
  ["An alarm rule","Under the depot benchmark ~X\\sim\\mathrm B(16,0.25)~. For a rule that rejects from eight, sum the probabilities for 8 through 16. The probability of a Type I error is about 0.02713. Even a count of ten, with a smaller upper p-value, leaves this rule unchanged."]);
ask("Choose the reference","An alarm tests the benchmark ~p=0.25~ against a rise. The process may have reached ~p=0.5~. Which p belongs in the Type I error calculation?",
  b,start(0,0,0),"1/4","A false alarm occurs when the benchmark still holds.",
  "Assume the null is true.",
  "Use the benchmark ~0.25=1/4~ in the binomial model.");
ask("Count the terms","With 16 trials a test rejects for at least eight successes. How many different counts contribute to the Type I probability?",
  b,start(8,0,0),9,"Include both endpoints in the upper sum.",
  "The count runs from 8 to 16 inclusive.",
  "The number of terms is ~16-8+1=9~.");
ask("False alarms at the depot","A test with null model ~\\mathrm B(16,0.25)~ rejects from eight successes. Calculate the Type I probability to 4 decimal places.",
  b,start(10,0,0),"0.0271","Use the complement of at most seven.",
  "Compute ~1-\\sum_{k=0}^7\\binom{16}{k}0.25^k0.75^{16-k}~.",
  "This gives ~0.0271299\\ldots~, or 0.0271.","precision");
ask("A stricter alarm","Under ~\\mathrm B(16,0.25)~ an inspector now rejects for nine or more. Find the Type I probability to 4 decimal places.",
  b,start(9,1,0),"0.0075","Remove the probability at exactly eight from the former region.",
  "The new probability is ~P(X\\ge8)-\\binom{16}{8}0.25^8 0.75^8~.",
  "It is ~0.0074697\\ldots~, which rounds to 0.0075.","precision");
ask("A correct quiet inspection","The null count is ~\\mathrm B(16,0.25)~. With rejection from eight, find the chance of a correct decision when the null is true, to 4 decimal places.",
  b,start(10,0,1),"0.9729","Use the other decision in the same row of the table.",
  "A correct decision here is ~X\\le7~ under the null.",
  "The probability is ~1-0.0271299\\ldots\\approx0.9729~.","precision");

section("Measure a Type II error",undefined,11,[11,12,14,15],
  "For a specific parameter value under the alternative, calculate the chance of falling outside R using that new distribution. Keep the original rule. Two different true increases generally give different probabilities of a missed increase.",
  ["A changed process","The rule still rejects for at least eight damaged parcels. If the true probability is now 0.5, a miss means at most seven. Under ~\\mathrm B(16,0.5)~ this has probability ~26333/65536\\approx0.40181~. The null false alarm probability does not enter this sum."]);
ask("Last missed count","A rule rejects ~p=0.25~ in favour of a rise if at least eight out of 16 parcels are damaged. If a rise has occurred, what is the largest count producing a Type II error?",
  c,start(0,0,0),7,"Write the complement on the integers.",
  "Missing the rise means the count is below eight.",
  "The last integer in this region is seven.");
ask("Direct probability of a miss","For a test rejecting from eight in 16 independent trials, calculate the probability of missing a true rise from 0.25 to 0.5. Give 4 decimal places.",
  c,start(7,0,0),"0.4018","Sum under the true probability of 0.5.",
  "The miss probability is ~2^{-16}\\sum_{k=0}^7\\binom{16}{k}~.",
  "The sum gives ~26333/65536\\approx0.4018~.","precision");
ask("A larger increase","Keep the rejection boundary at eight out of 16. If the damage probability rises from 0.25 to 0.6, calculate the Type II probability to 4 decimal places.",
  c,start(7,1,0),"0.1423","Change the model while keeping the acceptance region.",
  "Under the changed model evaluate ~\\sum_{k=0}^7\\binom{16}{k}0.6^k0.4^{16-k}~.",
  "This is ~0.1422697\\ldots~, giving 0.1423.","precision");
ask("Count eight becomes a miss","The true success probability has risen to 0.5. A rule with 16 trials is changed to reject from nine. Calculate the new Type II probability to 4 decimal places.",
  c,start(8,0,1),"0.5982","Now include eight in the non-rejection region.",
  "The probability becomes ~P(X\\le7)+P(X=8)~ under ~\\mathrm B(16,0.5)~.",
  "This gives ~(26333+12870)/65536\\approx0.5982~.","precision");
ask("Missing information","A test specifies a null damage probability of 0.25 and a rejection rule for a rise. What more is needed to calculate one numerical Type II probability?",
  c,start(4,1,0),"A particular true probability above 0.25","The alternative describes many possible distributions.",
  "The rule fixes which counts miss the rise.",
  "To weight those counts we need a particular probability under the alternative.",["A particular true probability above 0.25","The observed count only","A second significance level"]);

section("Reverse the rejection direction",undefined,10,[16,17,19],
  "For a lower-tail test the error definitions stay the same. A small count can now create a false alarm. A large count can miss a real reduction. First mark the rejection rule, then write its exact complement before switching to the specified true parameter.",
  ["Equipment breakdowns","A team tests for fewer daily breakdowns than the Poisson benchmark of 6. It rejects for at most one. If the mean is 6 the false claim of improvement has probability ~7e^{-6}\\approx0.01735~. If the mean has dropped to 2, the probability of missing it is ~1-3e^{-2}\\approx0.59399~."]);
ask("A false claim of improvement","A Poisson test rejects a daily mean of 6 in favour of a decrease when there is at most one breakdown. There are no breakdowns, but the true mean is still 6. Which decision is made?",
  d,start(0,0,0),"A Type I error occurs","Zero lies in the lower rejection region.",
  "The team rejects and claims evidence of improvement.",
  "The mean has not fallen, so rejecting the true null is a Type I error.",["A reduction is missed","A Type I error occurs","The decision is correct"]);
ask("The lower false alarm probability","For a lower Poisson test with rejection at zero or one and null mean 6, find the Type I probability to 4 decimal places.",
  d,start(1,0,0),"0.0174","Add the two probabilities under the null.",
  "The probability is ~e^{-6}+6e^{-6}=7e^{-6}~.",
  "This is ~0.017351\\ldots~, giving 0.0174.","precision");
ask("First count that misses","A daily breakdown mean has dropped from 6 to 2. The test rejects for a count of one or less. What is the smallest count giving a Type II error?",
  d,start(2,1,0),2,"Take the complement of a lower tail.",
  "A miss occurs when the count exceeds one.",
  "The count is an integer, so this region starts at two.");
ask("A real improvement","A test for fewer breakdowns rejects for at most one. If the true Poisson mean has fallen from 6 to 2, give the probability of missing the reduction to 4 decimal places.",
  d,start(4,1,0),"0.5940","Keep the rule but use mean 2.",
  "A miss is ~X\\ge2~, giving ~1-P(X\\le1)=1-3e^{-2}~.",
  "The result is ~0.593994\\ldots~, or 0.5940.","precision");
ask("Expand the lower region","The decision rule now rejects for at most two breakdowns. With a true Poisson mean reduced from 6 to 2, find the Type II probability to 4 decimal places.",
  d,start(2,1,1),"0.3233","Move the first missed count from two to three.",
  "The probability is ~1-e^{-2}(1+2+2^2/2)~.",
  "This gives ~1-5e^{-2}\\approx0.3233~.","precision");

section("Compare risks in repeated use",undefined,12,[21,22,24,26],
  "Keep two reference groups separate. Under the null, multiply the Type I probability by the number of such inspections to find expected false alarms. Under a specified alternative, do the same with Type II probability to find expected misses. These probabilities condition on different truths.",
  ["One thousand of each kind","An alarm from eight out of 16 gives a false alarm rate of about 0.02713 at ~p=0.25~ and a miss rate of about 0.40181 at ~p=0.5~. In 1000 inspections of each kind expect about 27 false alarms and 402 misses. These are long-run averages, not guaranteed totals."]);
ask("A rule that always rejects","A test of a rise rejects for every possible count. What is the probability of a Type I error when the null is true?",
  e,start(0,0,0),1,"Imagine the benchmark holds in every trial.",
  "The rejection region contains the entire sample space.",
  "Every decision is then a false alarm, so its probability is one.");
ask("Expected false alarms","A testing rule has Type I probability 0.03. It is used 500 times in situations where the null holds. How many false alarms are expected?",
  e,start(8,0,1),15,"Multiply the risk by the number of relevant inspections.",
  "All 500 uses belong to the null group.",
  "The expected count is ~500(0.03)=15~.");
ask("Expected misses","A specific real increase is missed with probability 0.32. For 150 inspections under that increase, find the expected number of misses.",
  e,start(8,1,1),48,"Use the alternative group.",
  "A missed increase is a Type II error in this group.",
  "Its expected frequency is ~150(0.32)=48~.");
ask("Cost of a stricter threshold","For a binomial upper test with positive probability at every count, raising the first rejecting count from eight to nine has which effect?",
  e,start(9,0,0),"Type I falls and Type II rises","Track the count eight under both distributions.",
  "Removing eight from rejection removes its null mass from the false alarm probability.",
  "The same count now belongs to the miss region, adding its alternative mass to the Type II probability.",["Both risks increase","Both risks decrease","Type I falls and Type II rises"]);
ask("A tempting subtraction","A test has Type I probability 0.04. What does 0.96 represent?",
  e,start(8,0,0),"Correct non-rejection under the null","Stay in the same conditional distribution.",
  "Taking a complement changes the event but leaves the true parameter fixed.",
  "Thus 0.96 is the chance of not rejecting when the null is true.",["Correct non-rejection under the null","A miss under every alternative","The chance that the null is true"]);
ask("Two inspection groups","A rule gives 0.02 false alarm probability under the null and 0.3 miss probability under a specified change. It is used on 600 unchanged and 200 changed batches. Find the expected total errors.",
  e,start(7,1,1),72,"Compute each expectation using its own group size.",
  "The unchanged batches contribute ~600(0.02)=12~ false alarms.",
  "The changed batches contribute ~200(0.3)=60~ misses, giving 72 errors in total.");
ask("A weighted risk","An inspection chosen at random comes from an unchanged process with probability 0.8 and a specified changed process otherwise. False alarm and miss probabilities are 0.05 and 0.25 respectively. Find the probability of an error.",
  e,start(9,0,1),"9/100","Use mutually exclusive routes to an error.",
  "The unchanged route contributes ~0.8(0.05)=0.04~.",
  "The changed route contributes ~0.2(0.25)=0.05~, so the total is 0.09.");

section("Exit check",undefined,7,[28,29,30],
  "State the decision rule, choose the truth and identify the wrong decision under that truth. Use the null distribution for a false rejection and a specified alternative distribution for a missed change.",
  ["Shorter waiting times","A test rejects a mean of 20 minutes for a lower mean if the sample average is below 18. The standard error is 1 minute and the sample mean is normal. If the true mean is 17, a miss requires at least 18, so its probability is ~1-\\Phi(1)\\approx0.1587~."]);
ask("Exit · an unrecognised change","A test fails to reject a claim of mean 20 when the true mean is 17 and the alternative is a reduction. What is the outcome?",
  a,start(6,1,0),"A Type II error","Check first whether the null is true.",
  "The mean is 17, so the null claim of 20 is false.",
  "Failing to reject the false claim is a Type II error.",["A correct rejection","A Type I error","A Type II error"]);
ask("Exit · a smaller reduction","A Poisson lower test of mean 6 rejects for at most one event. If the true mean is 3, calculate the Type II probability to 4 decimal places.",
  d,start(3,1,0),"0.8009","Use the complement of the two smallest counts under mean 3.",
  "The probability is ~1-e^{-3}(1+3)~.",
  "Evaluating gives ~0.8008517\\ldots~, which rounds to 0.8009.","precision");
ask("Exit · correct decisions","A test misses a specified change with probability 0.18. In 250 independent uses with that change present, how many correct rejections are expected?",
  e,start(8,1,1),205,"Complement the miss probability within the changed group.",
  "The chance of identifying the change is ~1-0.18=0.82~.",
  "Multiplying by 250 gives 205 correct rejections in expectation.");

export const s2ErrorTypesDeck=assemble(advancedLessons.find(l=>l.id==="s2ErrorTypes")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can two inspectors see exactly the same result yet only one of their decisions be a mistake?",
  objective:"Distinguish Type I and Type II errors in context and calculate each probability under the appropriate model.",
  success:"I can mark both error events, choose the right distribution and interpret expected numbers of errors.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A Poisson process has mean 6 and a proposed improvement would reduce it to 4. A test rejects for at most two events. Describe each error in this context. Calculate both error probabilities by direct evaluation. Compare the expected numbers of errors in 1000 runs under each truth if the boundary moves down to one.",
  examples,notes:[
    ["Type I","Reject a true null. Sum over the rejection region under the null model."],
    ["Type II","Fail to reject a false null. Sum outside the rejection region under a specific alternative."],
    ["Boundary","Write the complementary inequality for integer counts before calculating."],
    ["Context","Explain what the wrong decision would mean for the process."],
    ["Repeated tests","Apply each risk to the appropriate group before adding expected counts."]
  ]
});
