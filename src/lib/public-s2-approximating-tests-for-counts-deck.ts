import {advancedLessons} from "./public-advanced-lessons";
import type {S2ApproximateCountsModel} from "./public-s2-approximating-tests-for-counts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2ApproximateCountsModel>();
const a="s2ApproximateCountsScale",b="s2ApproximateCountsEdge",c="s2ApproximateCountsRate",d="s2ApproximateCountsTwo",e="s2ApproximateCountsCompare";
const start=(...v:number[])=>[...v,0];

section("Choose a count model under the null",undefined,10,[1,2,4],
  "For a fixed number n of independent trials with common success probability ~p_0~, match ~\\mathrm{B}(n,p_0)~ to ~\\mathrm{N}(np_0,np_0(1-p_0))~. The second normal parameter is variance. Both expected counts should be comfortably large. For a Poisson count with large null mean ~\\lambda_0~, use ~\\mathrm{N}(\\lambda_0,\\lambda_0)~. Check the exposure first.",
  ["Two hundred seedlings","A nursery tests whether a germination probability has risen above 0.2. Under ~H_0:p=0.2~ the expected counts are 40 and 160. The variance is ~40(0.8)=32~. For ~H_1:p>0.2~ use an upper tail of ~\\mathrm{N}(40,32)~ as an approximation."]);
ask("A balanced tray","A count has null model ~\\mathrm{B}(100,0.5)~. What variance should the normal approximation use?",
  a,start(0,0,0),25,"Multiply the expected successes by the failure probability.",
  "The expected success count is ~100(0.5)=50~.",
  "The variance is ~50(0.5)=25~. The standard deviation is 5.");
ask("Expected failures","A sample of 100 trials tests a success probability of 0.1 against an increase. How many failures are expected under the null?",
  a,start(16,1,0),90,"The outcome categories exhaust the trials.",
  "The null failure probability is ~1-0.1=0.9~.",
  "The failure count has expectation ~100(0.9)=90~.");
ask("A rare outcome","Only two successes are expected under a binomial null model with 20 trials. Which approach avoids a poor normal tail approximation?",
  a,start(0,1,0),"Use the exact binomial tail","Look at the smaller expected count.",
  "The success mean of 2 is close to the lower limit of zero and the distribution is skewed.",
  "Summing binomial probabilities directly retains that shape and limit.",["Replace the variance by 20","Use the exact binomial tail","Change the null probability to 0.5"]);
ask("Which proportion?","A company tests ~H_0:p=0.4~ against an increase and records 49 successes in 100 trials. Which proportion determines the variance of the null count?",
  a,start(12,0,0),"2/5","Use the distribution being challenged.",
  "The sample proportion is 0.49, a description of the observation.",
  "The reference distribution has parameter ~0.4=2/5~, giving variance ~100(0.4)(0.6)~.");
ask("A wider window","A Poisson count averages 25 events per hour under the null. Find the standard deviation of the approximating normal count over four hours.",
  a,start(4,1,0),10,"Scale the Poisson mean before taking its square root.",
  "Four hours give mean and variance ~4(25)=100~.",
  "The standard deviation of the four-hour total is ~\\sqrt{100}=10~.");

section("Place the boundary between counts",undefined,10,[6,7,9,10],
  "Think of integer k as a cell from ~k-0.5~ to ~k+0.5~. For ~X\\ge k~ start the continuous area at the left edge. For ~X\\le k~ finish at the right edge. Settle strict inequalities on the integers first. Then use ~z=(\\text{edge}-\\mu_0)/\\sigma_0~.",
  ["Is the hit rate higher?","A player hits 59 of 100 independent targets. Test ~H_0:p=0.5~ against ~p>0.5~. The upper region includes all of cell 59, so use 58.5. The score is ~1.7~ and the normal upper area is approximately 0.0446. At 5 percent the approximation supports an improvement."]);
ask("First included cell","What continuous boundary represents at least 60 successes in an upper-tail test?",
  b,start(0,0,0),"119/2","Keep all of the cell centred at 60.",
  "The first qualifying integer is 60.",
  "Start half a unit earlier at ~60-0.5=59.5~.");
ask("Last included cell","A lower test counts 40 or fewer successful transmissions. Find the corrected upper endpoint of this area.",
  b,start(10,1,0),"81/2","Finish on the far side of cell 40.",
  "The whole of cell 40 belongs to the event.",
  "The boundary between 40 and 41 is ~40.5~.");
ask("Strictly fewer","What boundary is used to approximate the probability of strictly fewer than 42 successes?",
  b,start(9,1,0),"83/2","Identify the largest allowed integer first.",
  "Strictly fewer than 42 means at most 41.",
  "Stop at ~41+0.5=41.5~ to include cell 41.");
ask("A corrected score","For ~X\\sim\\mathrm{B}(100,0.5)~ under the null, 60 successes are observed in a test for an increase. Find the corrected z score.",
  b,start(10,0,0),"19/10","Use a standard deviation of five.",
  "The observed upper tail starts at 59.5 on the continuous scale.",
  "Standardise to obtain ~(59.5-50)/5=1.9~.");
ask("Cutting through a cell","For an upper test with 60 successes from ~\\mathrm{B}(100,0.5)~, what happens to the approximate upper area if 60 replaces the corrected boundary?",
  b,start(10,0,1),"The area gets smaller","Compare 60 with the left edge.",
  "The boundary moves right from 59.5 to 60.",
  "The area between those values is lost, reducing the upper probability.",["The area gets larger","It stays the same","The area gets smaller"]);

section("Test an event rate",undefined,11,[11,12,14,15],
  "Write hypotheses about a rate with its units. Use the entire exposure to find the null count mean. Take its square root for the standard deviation. Subtract half a unit for an inclusive upper tail or add half a unit for an inclusive lower tail, then use the tail specified by the alternative.",
  ["A busy exchange","A switchboard expects 32 calls per hour. In two hours 78 calls arrive. For ~H_0:r=32~ against ~H_1:r>32~, the count has null mean 64. Approximate ~P(X\\ge78)~ using ~z=(77.5-64)/8=1.6875~. The upper area is about 0.0458, evidence at 5 percent of a higher rate."]);
ask("The rate hypothesis","A depot normally receives 16 deliveries per hour. It investigates a slowdown over four hours. With r per hour, which alternative is appropriate?",
  c,start(0,0,0),"~r<16~","Keep the rate separate from the window total.",
  "The reference rate is 16 per hour and the null count mean is 64.",
  "A slowdown means the hourly rate is below 16.",["~r<16~","~r<64~","~r>16~"]);
ask("A quiet depot","A Poisson test uses null mean 64 and observes 48 events. Find the continuity-corrected score for a lower test.",
  c,start(8,0,1),"-31/16","Include all counts through 48.",
  "The edge is 48.5 and the standard deviation is 8.",
  "The score is ~(48.5-64)/8=-1.9375~.");
ask("Evidence for a decrease","Use a corrected normal approximation for the probability of at most 48 events at null Poisson mean 64. Give 4 decimal places.",
  c,start(8,0,1),"0.0263","Use the lower area at a negative score.",
  "The normal model is ~\\mathrm N(64,64)~, with edge 48.5.",
  "Thus ~\\Phi(-1.9375)\\approx0.0263~, below 0.05.","precision");
ask("One fewer arrival","A Poisson model predicts 64 arrivals. In a test for an increase, 77 are observed. Calculate the corrected approximate p-value to 4 decimal places.",
  c,start(5,0,0),"0.0591","Start the normal area at 76.5.",
  "Under the null the standard score is ~(76.5-64)/8=1.5625~.",
  "The upper probability is ~1-\\Phi(1.5625)\\approx0.0591~.","precision");
ask("Two different methods","An investigation uses a Poisson null mean of 100. Which calculation for at least 117 events needs a half-unit correction?",
  c,start(7,1,0),"Using a continuous normal area","Consider which model places mass at integers.",
  "Direct summation already includes the entire mass at 117.",
  "The normal approximation spreads this mass over a cell and starts at 116.5.",["Directly summing Poisson masses","Using a continuous normal area","Both calculations"]);

section("Test for change in either direction",undefined,10,[16,17,19],
  "A symmetric normal approximation uses two equal tails for an alternative of change. For an observation away from the mean, correct the nearer edge towards the centre and double the area beyond its absolute z score. Equivalently compare one extreme tail with half the significance level.",
  ["A balanced spinner","A spinner lands on blue 60 times out of 100. Test ~H_0:p=0.5~ against ~H_1:p\\ne0.5~. The symmetric outcomes are at least 60 and at most 40. The scores at 59.5 and 40.5 are ~\\pm1.9~. Twice the upper area gives 0.0574, insufficient evidence of bias at 5 percent."]);
ask("Two budgets","A normal approximation tests a count for a change with total significance level 1 percent. What probability is assigned to each tail?",
  d,start(0,0,0),"1/200","Express the level as a probability.",
  "The combined area is ~0.01~.",
  "Divide by two to obtain ~0.005=1/200~.");
ask("Reflect a count","A fair binary process has 39 successes in 100 trials. For a two-sided test, which integer begins the upper tail as far from 50 as this observation?",
  d,start(11,1,0),61,"Measure the displacement below the mean.",
  "The count is ~50-39=11~ below the centre.",
  "Reflect to ~50+11=61~, with continuous boundary 60.5.");
ask("A two-sided probability","Test a success probability of 0.5 for a change using 61 successes in 100 trials. Give the corrected approximate two-sided p-value to 4 decimal places.",
  d,start(11,0,0),"0.0357","Double the upper area from 60.5.",
  "The corrected positive score is ~(60.5-50)/5=2.1~.",
  "Compute ~2(1-\\Phi(2.1))\\approx0.0357~ before rounding.","precision");
ask("Direction matters","A team sees 40 successes in 100 trials under a benchmark probability of 0.5. The corrected lower probability is 0.02872. At 5 percent which pre-planned test would reject?",
  d,start(10,1,0),"A test for a decrease only","Compare one tail with 0.05 and 0.025.",
  "A test for a decrease compares 0.02872 with 0.05 and rejects.",
  "A test for a change doubles the probability to about 0.05744 and does not reject.",["A test for a decrease only","Both a decrease and any change","A test for any change only"]);
ask("A stricter boundary","Test ~p=0.5~ against ~p\\ne0.5~ in 100 trials at 1 percent. Use a corrected normal approximation with positive critical score 2.576. Find the smallest rejecting count above 50.",
  d,start(13,0,1),64,"Apply the critical score to the lower edge of the first included cell.",
  "Require ~k-0.5\\ge50+5(2.576)=62.88~.",
  "This requires ~k\\ge63.38~, so the first integer is 64.");

section("Check the approximation before concluding",undefined,12,[21,22,24,26],
  "A corrected normal area remains an estimate. When the area lies close to the significance level, evaluate the discrete tail if possible. If a question specifies an approximation, report its decision clearly and identify any separate exact check. Never change the alternative to obtain significance.",
  ["An important disagreement","A counter records 117 events where a Poisson model predicts 100. For an increase the corrected score is ~1.65~ and the normal upper area is about 0.04947. The exact Poisson tail is about 0.05222. At 5 percent the approximate test rejects while direct evaluation gives insufficient evidence of an increase."]);
ask("Move to the next count","At a Poisson null mean of 100, use a corrected upper normal test at 5 percent with cutoff 1.645. What is the smallest rejecting count?",
  e,start(0,0,0),117,"Work back from z to the cell edge.",
  "The edge must reach ~100+10(1.645)=116.45~.",
  "Solve ~k-0.5\\ge116.45~ to obtain the first integer 117.");
ask("Discrete cross-check","A Poisson count of 117 is tested for an increase above mean 100. The direct upper probability is 0.05222. Which conclusion follows from direct evaluation at 5 percent?",
  e,start(7,0,0),"Insufficient evidence of an increase","Use the specified probability.",
  "The discrete upper probability exceeds 0.05.",
  "Do not reject. This does not prove the original mean.",["The mean definitely equals 100","Insufficient evidence of an increase","Evidence of an increase"]);
ask("Keep the guard digits","A Poisson upper test has mean 49 and count 61. Find the corrected approximate p-value to 4 decimal places.",
  e,start(5,1,0),"0.0502","Standardise using 7 and avoid early rounding.",
  "The score is ~(60.5-49)/7=23/14~.",
  "Then ~1-\\Phi(23/14)\\approx0.0502~, just above the 5 percent level.","precision");
ask("A new observation","A Poisson upper test has mean 49. Now 62 events occur. Calculate the corrected approximate p-value to 4 decimal places.",
  e,start(6,1,0),"0.0371","Update the lower edge by one unit.",
  "The corrected edge 61.5 gives ~z=12.5/7~.",
  "The approximate area ~1-\\Phi(12.5/7)\\approx0.0371~ supports an increase at 5 percent.","precision");
ask("Require stronger evidence","For a Poisson test the corrected normal probability is 0.04947 and the direct probability is 0.05222. Which methods reject at 1 percent?",
  e,start(7,0,1),"Neither method","Keep the level fixed at 0.01.",
  "Even the smaller probability exceeds 0.01.",
  "Both methods give insufficient evidence at this level.",["Both methods","Only the normal method","Neither method"]);
ask("Size of a gap","For a large count the two reported upper probabilities are 0.04947 and 0.05222. Express their absolute difference in percentage points.",
  e,start(6,0,0),"11/40","Convert a probability difference to percentage points.",
  "Subtract to get ~0.05222-0.04947=0.00275~.",
  "Multiplying by 100 gives 0.275 percentage points.");
ask("An exact boundary","An upper Poisson test at 5 percent has exact probabilities 0.05222 for at least 117 and 0.04284 for at least 118. Find the first rejecting integer.",
  e,start(8,0,0),118,"An upper tail shrinks as the boundary rises.",
  "A boundary of 117 uses more than the allowed 0.05.",
  "At 118 the area falls below 0.05, so this is the smallest valid boundary.");

section("Exit check",undefined,7,[28,29,30],
  "Identify the null distribution and its variance. Translate the inclusive count into a continuous boundary. Compare an unrounded tail area with the planned level and state which method supports your conclusion.",
  ["An inspection target","The reference defect probability is 0.2 in 400 inspections. Only 65 defects are found. For a decrease, use a mean of 80 and standard deviation 8. The corrected score is ~(65.5-80)/8=-1.8125~. The lower area is approximately 0.0350, supporting a reduction at 5 percent."]);
ask("Exit · spread","For a count with null model ~\\mathrm B(400,0.2)~, find the standard deviation used in a normal test.",
  a,start(16,0,0),8,"Form the variance before taking its square root.",
  "The null variance is ~400(0.2)(0.8)=64~.",
  "Hence the standard deviation is 8.");
ask("Exit · strict upper count","A quality test rejects for more than 93 defects. What lower boundary belongs to the corresponding normal area?",
  b,start(8,1,0),"187/2","First write the event with an inclusive integer.",
  "More than 93 means at least 94.",
  "The continuous area starts at ~94-0.5=93.5~.");
ask("Exit · double an area","A fair coin yields 38 heads in 100 independent tosses. For a test against bias in either direction find the corrected normal p-value to 4 decimal places.",
  d,start(12,1,0),"0.0214","Reflect the edge at 38.5 about 50.",
  "The lower score is ~(38.5-50)/5=-2.3~.",
  "Two tails give ~2\\Phi(-2.3)\\approx0.0214~, evidence of bias at 5 percent.","precision");

export const s2ApproximateCountsDeck=assemble(advancedLessons.find(l=>l.id==="s2ApproximateCounts")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Could two sound calculations put the same count on opposite sides of a test decision?",
  objective:"Test binomial and Poisson observations with an appropriate normal model and a continuity correction.",
  success:"I can identify the edge of an inclusive count, select one or two tails and distinguish an estimated decision from an exact check.",
  codes:"9709 Probability & Statistics 2 · 6.5 · Hypothesis tests",
  homework:"A sensor normally records 36 events per shift. It records 47. Set up a Poisson test for an increase and give the matching normal model. Calculate the corrected approximate upper probability and decide at 5 percent. Check by direct Poisson summation and compare the first rejecting integer under both methods.",
  examples,notes:[
    ["Model","Check the null expected counts and match the variance."],
    ["Correction","Include every qualifying integer cell up to its outer edge."],
    ["Standardise","Subtract the null mean from the boundary and divide by the null standard deviation."],
    ["Two tails","Double the more extreme normal tail after correcting towards the centre."],
    ["Precision","Keep guard digits and check close decisions directly when possible."]
  ]
});
