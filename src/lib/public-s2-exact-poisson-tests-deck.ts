import {advancedLessons} from "./public-advanced-lessons";
import type {S2PoissonTestsModel} from "./public-s2-exact-poisson-tests-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2PoissonTestsModel>();
const a="s2PoissonTestsTime",b="s2PoissonTestsLow",c="s2PoissonTestsHigh",d="s2PoissonTestsBoth",e="s2PoissonTestsRates";
const start=(...v:number[])=>[...v,0];

section("Match the null mean to the exposure",undefined,10,[1,2,4],
  "A Poisson test uses one count over a specified time, length, area or other exposure. For a constant rate r per unit exposure and an observed exposure t, the null mean is ~\\lambda_0=r_0t~. Use ~X\\sim\\mathrm{Po}(\\lambda_0)~ under the null. Check that independent occurrences and a stable rate over the window are plausible.",
  ["Service calls on a short shift","A desk usually receives four calls per hour. In 90 minutes the null expected count is ~4(90/60)=6~. To test for more calls, write ~H_0:r=4~ and ~H_1:r>4~ with r measured per hour. Compare the observed count with a Poisson variable of mean 6, using an upper tail."]);
ask("A short interval","A rate is four events per hour. Find the Poisson mean for a count during ten minutes under this rate.",
  a,start(0,0,0),"2/3","Express ten minutes as a fraction of an hour.",
  "The exposure is ~10/60=1/6~ hour.",
  "The expected count is ~4(1/6)=2/3~. A mean need not be an integer.");
ask("A half-hour watch","The benchmark is eight calls per hour. Six arrive during 30 minutes. What mean belongs in the null Poisson distribution?",
  a,start(4,1,0),4,"Use the benchmark rather than the observed count.",
  "Thirty minutes is half an hour.",
  "The null mean is ~8(1/2)=4~. Six is the observation.");
ask("A decline in arrivals","A service normally has eight arrivals per hour. A test asks whether arrivals are less frequent. If r is the current hourly rate, which alternative is correct?",
  a,start(7,1,1),"~r<8~","The direction of the change matters.",
  "The benchmark is an hourly rate of 8. Less frequent arrivals correspond to a smaller hourly rate.",
  "Write ~H_1:r<8~ and use the lower tail of the count.",["~r=8~","~r>8~","~r<8~"]);
ask("A length of cable","A reference model has three faults per 100 metres of cable. What is the expected count for a 250 metre inspection?",
  a,start(12,0,1),"15/2","Use the number of 100 metre units inspected.",
  "The exposure multiplier is ~250/100=2.5~.",
  "The null mean is ~3(2.5)=7.5=15/2~.");
ask("A model warning","A machine fault often triggers several more faults immediately afterwards. Which Poisson assumption is most directly challenged?",
  a,start(16,1,0),"Occurrences are independent","Ask whether an occurrence changes the chance of another.",
  "A fault triggering a cluster makes subsequent faults more likely.",
  "This challenges the independence expected in a simple Poisson process, so the proposed tail probabilities may be unreliable.",["A count is an integer","Occurrences are independent","The inspection has a stated duration"]);

section("Sum small counts",undefined,10,[6,7,9,10],
  "For a proposed decrease, sum from zero through the observation x. Under a null mean ~\\lambda_0~, the probability is ~e^{-\\lambda_0}\\sum_{k=0}^{x}\\lambda_0^k/k!~. Include zero and use ~0!=1~. Decide against the stated level before rounding.",
  ["Fewer interruptions","An office expects five interruptions per day. After a change only one occurs. Under ~H_0:\\lambda=5~ against ~H_1:\\lambda<5~, the probability of one or fewer is ~e^{-5}(1+5)\\approx0.04043~. At 5 percent there is evidence of a reduction in the mean daily count."]);
ask("A quiet day","A Poisson variable has null mean 5. Find the p-value for zero events in a test against a decrease, to 4 decimal places.",
  b,start(0,0,0),"0.0067","Zero is the smallest possible count.",
  "The lower tail contains just the outcome zero.",
  "The probability is ~e^{-5}5^0/0!=e^{-5}\\approx0.0067~.","precision");
ask("The single probability","Under a Poisson null mean of 5, calculate the probability of exactly one event to 4 decimal places.",
  b,start(1,0,1),"0.0337","This asks for one term only.",
  "The mass at 1 is ~e^{-5}5/1!~.",
  "This gives approximately 0.0337. A test for fewer events would add the mass at zero.","precision");
ask("At most two","A baseline count has a Poisson distribution of mean 6. Calculate the probability of two or fewer events to 4 decimal places.",
  b,start(2,0,0),"0.0620","Include the terms at 0, 1 and 2.",
  "Summing gives ~e^{-6}(1+6+6^2/2)=25e^{-6}~.",
  "This is ~0.0619688\\ldots~, which rounds to 0.0620.","precision");
ask("A quieter junction","A junction has a benchmark mean of 8 arrivals per minute. Three occur in one minute. Calculate the lower-tail p-value under a Poisson model to 4 decimal places.",
  b,start(3,1,0),"0.0424","Sum the first four probabilities.",
  "The required probability is ~e^{-8}(1+8+8^2/2+8^3/6)~.",
  "The result is about 0.0424. It supports a decrease in the arrival rate at 5 percent.","precision");
ask("One term is insufficient","For a Poisson mean of 6 the probability at 2 is approximately 0.04462. The probability at or below 2 is approximately 0.06197. Which result applies to a 5 percent lower test observing 2?",
  b,start(2,1,1),"Do not reject using 0.06197","A lower result would also count against the null.",
  "Both zero and one support a decrease more strongly than two. Include them in the p-value.",
  "Since ~0.06197>0.05~, there is insufficient evidence for a reduction.",["Do not reject using 0.06197","Reject using 0.04462","Use the probability above 2"]);

section("Complete the upper tail",undefined,11,[11,12,14,15],
  "A Poisson count has no finite upper endpoint. For an increase use ~P(X\\ge x)=1-P(X\\le x-1)~. This avoids stopping an infinite sum at an arbitrary count. Evaluate the finite lower sum using the null mean for the full exposure.",
  ["Unexpected alerts","A detector normally gives four alerts a day. It gives eight today. Test for an increase under ~\\mathrm{Po}(4)~. The upper probability is ~1-P(X\\le7)\\approx0.05113~. The result just misses significance at 5 percent. The probability of exactly eight alerts would be too small to represent this tail."]);
ask("The last count to subtract","In an upper Poisson test observing 11 events, write the required probability as ~1-P(X\\le k)~. Find k.",
  c,start(0,0,0),10,"Remove only counts strictly less than 11.",
  "The required upper event includes 11.",
  "Its complement includes 0 through 10, so ~k=10~.");
ask("Check the borderline","Events occur with null Poisson mean 4 per day. For an observed daily count of 8 find the upper-tail p-value to 4 decimal places.",
  c,start(5,0,0),"0.0511","Subtract the lower cumulative probability through seven.",
  "Compute ~1-e^{-4}\\sum_{k=0}^7 4^k/k!~.",
  "This gives ~0.0511336\\ldots~, or 0.0511. It exceeds 0.05.","precision");
ask("Move to nine","For ~X\\sim\\mathrm{Po}(4)~ evaluate ~P(X\\ge9)~ to 4 decimal places.",
  c,start(6,0,1),"0.0214","The complementary lower sum ends at eight.",
  "Subtract ~e^{-4}\\sum_{k=0}^8 4^k/k!~ from one.",
  "The result is ~0.0213634\\ldots~, or 0.0214.","precision");
ask("More calls in a shift","Calls follow a Poisson process with reference rate four per hour. Eleven calls arrive in 90 minutes. Find the upper p-value to 4 decimal places.",
  c,start(8,1,0),"0.0426","Convert the rate before using the count.",
  "The null mean is ~4(1.5)=6~. Evaluate ~1-P(X\\le10)~ for ~X\\sim\\mathrm{Po}(6)~.",
  "The probability is about 0.0426, evidence at 5 percent of an increase in the hourly rate.","precision");
ask("A longer inspection","Five faults are expected per kilometre. A two-kilometre section has 16 faults. Under a constant Poisson rate find the upper probability to 4 decimal places.",
  c,start(13,1,1),"0.0487","Use mean 10 over two kilometres.",
  "Under the null, ~X\\sim\\mathrm{Po}(10)~. Subtract the probability through 15 from one.",
  "The result is ~0.0487404\\ldots~, giving 0.0487.","precision");

section("Use separate budgets for the tails",undefined,10,[16,17,19],
  "For a test of a change, allocate half the level to each tail. A Poisson distribution can be skewed, so choose the critical counts using direct probabilities on both sides. When the probability of zero exceeds the lower budget, there is no non-empty lower rejection tail within that allowance.",
  ["Two-sided monitoring","The null mean is 4 and each tail has budget 0.025. On the left ~P(X=0)\\approx0.01832~ but ~P(X\\le1)\\approx0.09158~. On the right ~P(X\\ge9)\\approx0.02136~ but ~P(X\\ge8)\\approx0.05113~. Reject for 0 or at least 9. The actual size is about 0.03968."]);
ask("A change in either direction","A Poisson mean per shift is usually 4. Managers ask whether it has changed. Which alternative should they specify?",
  d,start(0,0,0),"~\\lambda\\ne4~","No single direction has been singled out.",
  "Both a rise and a fall would answer the managers’ question.",
  "Use ~H_1:\\lambda\\ne4~ and a two-sided test.",["~\\lambda<4~","~\\lambda\\ne4~","~\\lambda>4~"]);
ask("Size of an asymmetric test","The null count follows ~\\mathrm{Po}(4)~. Find the probability of the region ~X=0~ or ~X\\ge9~ to 4 decimal places.",
  d,start(9,0,0),"0.0397","Add the disjoint tail areas.",
  "Use ~e^{-4}+1-P(X\\le8)~ under the null.",
  "With unrounded probabilities this gives ~0.0396791\\ldots~, which rounds to 0.0397.","precision");
ask("Lower boundary for nine","A 5 percent equal-tail test has null Poisson mean 9. Find its largest lower critical count.",
  d,start(3,1,0),3,"Compare the lower tail at 3 with the one at 4.",
  "The probabilities are approximately 0.02123 at or below 3 and 0.05496 at or below 4.",
  "Only the first fits the 0.025 budget. The lower critical region is ~X\\le3~.");
ask("Upper boundary for nine","For a 5 percent equal-tail Poisson test with null mean 9, find the smallest upper critical count.",
  d,start(16,1,0),16,"Each tail may have probability at most 0.025.",
  "The upper probabilities starting at 15 and 16 are about 0.04147 and 0.02204.",
  "The first is too large, so the upper region starts at 16.");
ask("No lower rejection outcome","With a null Poisson mean 4, how many outcomes can a non-randomised lower rejection tail contain in a 1 percent equal-tail two-sided test?",
  d,start(1,0,1),0,"Compare the probability of zero with 0.005.",
  "The smallest count has probability ~e^{-4}\\approx0.01832~, exceeding the budget.",
  "Every non-empty lower tail would contain zero. The only permitted lower tail is empty.");

section("Check a complete decision rule",undefined,12,[21,22,24,26],
  "First state the rate, exposure and direction. For a critical region, calculate both the probability at the proposed cutoff and the one that would add another outcome. For an observation, state whether it belongs to the region and explain what that means for the process.",
  ["Inspect a revised system","A network usually has six interruptions per week. To test for more interruptions at 5 percent use ~H_1:\\lambda>6~. Under ~\\mathrm{Po}(6)~, the upper probabilities from 10 and 11 are about 0.08392 and 0.04262. Thus reject for at least 11. Observing 10 provides insufficient evidence of an increase."]);
ask("Exact critical count","A daily count under the null follows ~\\mathrm{Po}(2)~. Find the smallest upper critical count at 5 percent.",
  e,start(0,0,0),6,"Test the neighbouring counts 5 and 6.",
  "The probabilities for at least 5 and at least 6 are 0.05265 and 0.01656 approximately.",
  "The largest permitted upper region starts at 6.");
ask("A quiet period under mean three","For a Poisson mean of 3, what is the largest lower critical count at 5 percent?",
  e,start(2,1,0),0,"Check whether the smallest outcome fits the level.",
  "The probabilities of zero and at most one are ~e^{-3}\\approx0.04979~ and ~4e^{-3}\\approx0.19915~.",
  "Zero qualifies but one does not. The cutoff is 0.");
ask("A stricter upper rule","With a Poisson null mean of 4, find the upper critical count for a 1 percent test of an increase.",
  e,start(4,0,1),10,"Use the budget 0.01 for a single upper tail.",
  "Under the null, ~P(X\\ge9)\\approx0.02136~ and ~P(X\\ge10)\\approx0.00813~.",
  "Ten is the smallest count giving rejection.");
ask("Actual size","Under ~\\mathrm{Po}(5)~ the rule rejects for counts at most 1. Calculate its actual significance level as a probability to 4 decimal places.",
  e,start(6,1,0),"0.0404","Add the first two Poisson probabilities.",
  "Under the null, ~P(X\\le1)=e^{-5}(1+5)~.",
  "The result is ~0.0404277\\ldots~, giving actual size 0.0404.","precision");
ask("Interpret the decision","A 5 percent upper test for extra interruptions rejects from 11 onwards. The observed count is 10. What should the investigator report?",
  e,start(8,0,0),"Insufficient evidence that the interruption rate rose","Compare the integer count directly with 11.",
  "The observed 10 is outside the critical region.",
  "Do not reject. There is insufficient evidence of an increase at 5 percent.",["Ten proves the rate has fallen","The reference rate is known to be correct","Insufficient evidence that the interruption rate rose"]);
ask("Rate per day","An investigation records 16 failures over two days. The null rate is four failures per day. Find the mean in the distribution used to test this two-day count.",
  e,start(12,0,0),8,"Scale the null rate, not the observation.",
  "The exposure is two days at a benchmark rate of four.",
  "Use null mean ~4(2)=8~. The observation remains 16.");
ask("Largest observation giving evidence","For a Poisson null mean of 10, find the largest count giving evidence of a decrease at 5 percent.",
  e,start(16,1,0),4,"Compare two adjacent lower sums.",
  "The cumulative probabilities at 4 and 5 are about 0.02925 and 0.06709.",
  "Four is the largest count with lower probability at most 0.05.");

section("Exit check",undefined,7,[28,29,30],
  "Keep the same units for the null mean and the count. Include the observed count in the tail, use the correct budget and write the conclusion for the rate or mean in question.",
  ["Fewer defects per metre","A material normally has two defects per metre. The total in three metres is one. Under the null the count has mean 6, giving a lower-tail probability of ~7e^{-6}\\approx0.01735~. There is evidence at 5 percent of a lower defect rate."]);
ask("Exit · scale a rate","A scanner normally finds six errors per hour. What is the null expected count for 45 minutes?",
  a,start(12,0,0),"9/2","Express the window in hours.",
  "The window is ~45/60=3/4~ hour.",
  "The mean is ~6(3/4)=9/2~.");
ask("Exit · a lower probability","For a null Poisson mean of 8, calculate the probability of at most one event to 4 decimal places.",
  b,start(1,1,0),"0.0030","Include zero as well as one.",
  "Add ~e^{-8}+8e^{-8}=9e^{-8}~.",
  "The result is ~0.003019\\ldots~, or 0.0030.","precision");
ask("Exit · an upper probability","A Poisson test has null mean 3 and observes seven events. Find the upper-tail p-value to 4 decimal places.",
  c,start(4,0,0),"0.0335","Include seven in the tail.",
  "Evaluate ~1-e^{-3}\\sum_{k=0}^{6}3^k/k!~.",
  "The result is approximately 0.0335. It supports an increase at 5 percent.","precision");

export const s2PoissonTestsDeck=assemble(advancedLessons.find(l=>l.id==="s2PoissonTests")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why can six arrivals look unusual in ten minutes but ordinary in a longer window?",
  objective:"Carry out exact Poisson tests by matching the exposure, selecting inclusive tails and checking critical counts.",
  success:"I can explain both the time or length used for a Poisson mean and the decision reached from the count.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A service normally gets three calls per hour. It receives 12 calls in two hours. State the null model and alternative for a suspected increase. Calculate the exact upper p-value and interpret it at 5 percent. Find the two critical boundaries for an equal-tail 5 percent test of any change.",
  examples,notes:[
    ["Exposure","Multiply the null rate by the observed exposure in matching units."],
    ["Lower tail","Sum all probabilities from zero through the observation."],
    ["Upper tail","Subtract the cumulative probability through the preceding count from one."],
    ["Two-sided","Check each side separately against half the level."],
    ["Decision","Explain the evidence about the population rate in the named units."]
  ]
});
