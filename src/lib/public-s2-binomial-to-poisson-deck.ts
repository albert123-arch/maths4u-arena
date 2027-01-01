import {advancedLessons} from "./public-advanced-lessons";
import type {S2RareEventsModel} from "./public-s2-binomial-to-poisson-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2RareEventsModel>();
const a="s2RareEventsScreen",b="s2RareEventsPoint",c="s2RareEventsTail",d="s2RareEventsFlip",e="s2RareEventsLimit";
const start=(...v:number[])=>[...v,0];

section("Decide which count is rare",undefined,10,[1,2,4],
  "A binomial count needs a fixed number of independent trials with the same chance p of the event on each trial. When there are many trials and the event is rare, use ~Y\\sim\\mathrm{Po}(np)~ to approximate ~X\\sim\\mathrm B(n,p)~. Use ~n>50~ and ~np<5~ as approximate guidelines. Always check how the trials were generated.",
  ["A box of 120 connectors","Each connector independently has probability 0.025 of a loose pin. Count connectors with a loose pin. Then ~n=120>50~ and ~np=120(0.025)=3<5~. Compare the binomial count with ~\\mathrm{Po}(3)~. If one damaged tray affects all its connectors together, the independence assumption needs checking."]);
ask("Choose a batch","Which independent binomial batch meets both working guidelines for a Poisson approximation?",
  a,start(0,0,0),"160 trials at 0.02","Check the sample size and the product separately.",
  "The first sample has only 40 trials. In the third, the expected count is 8.",
  "The middle batch has 160 trials and ~160(0.02)=3.2<5~.",["40 trials at 0.02","160 trials at 0.02","200 trials at 0.04"]);
ask("Convert a percentage","Of 150 independent tags, each is faulty with probability 1.5%. Give the Poisson mean for the faulty count.",
  a,start(4,0,1),"9/4","Divide the percentage by 100.",
  "The single-tag probability is ~0.015~.",
  "Thus ~\\lambda=150(0.015)=2.25~.");
ask("A strict screen","Take ~n>50~ and ~np<5~ literally as design cut-offs. For ~p=0.04~, what is the largest whole number of trials allowed?",
  a,start(14,1,1),124,"Find the boundary before taking an integer.",
  "The second condition requires ~n<5/0.04=125~.",
  "The largest allowed integer is 124. An approximation does not suddenly stop working at 125.");
ask("Correlated alerts","A sensor sends 120 readings in 60 identical pairs. Each reading has alert probability 0.01. Why is treating the 120 readings as independent binomial trials unsound?",
  a,start(6,1,1),"An alert forces its partner to alert","Think about the possible counts.",
  "The mean 1.2 and the sample size pass the numerical screen.",
  "Paired alerts make the total even. The readings within each pair are dependent.",["The mean is too high","There are too few readings","An alert forces its partner to alert"]);
ask("Compare spreads","A count is ~\\mathrm B(120,0.025)~. Give the exact binomial variance followed by the variance of its matching Poisson approximation.",
  a,start(16,0,0),[2.925,3],"Both models have mean 3.",
  "The binomial variance is ~np(1-p)=3(0.975)=2.925~.",
  "The Poisson variance is its mean, 3. The difference is small here.","ordered");

section("Transfer the event",undefined,10,[6,7,9,10],
  "Keep the integer event unchanged when switching from one count model to the other. Calculate with ~P(Y=k)=e^{-\\lambda}\\lambda^k/k!~, where ~\\lambda=np~. Check whether the question asks for one bar or a group of bars. Round only after the sum.",
  ["Exactly one misprint","In a run of 100 independent labels, the probability of a misprint is 0.03 per label. The mean is 3 and both guidelines hold. The Poisson estimate of exactly one is ~3e^{-3}=0.14936\\ldots~. The exact expression is ~100(0.03)(0.97)^{99}~. Keep the two calculations distinct."]);
ask("Exactly two faults","~X\\sim\\mathrm B(120,0.02)~. Use Poisson to estimate ~P(X=2)~ to 4 decimal places.",
  b,start(0,0,0),"0.2613","Match the mean before using the mass formula.",
  "Use ~\\lambda=120(0.02)=2.4~.",
  "The estimate is ~e^{-2.4}(2.4)^2/2!=0.261267\\ldots~.","precision");
ask("A clean sheet","Each of 90 independently printed codes has a 2% error probability. Use Poisson to estimate the probability of no errors to 4 decimal places.",
  b,start(3,0,0),"0.1653","A clean sheet corresponds to count zero.",
  "The expected count is ~90(0.02)=1.8~.",
  "The zero mass is ~e^{-1.8}=0.165298\\ldots~.","precision");
ask("One correction allowed","A batch of 180 independent records has correction probability 0.02 per record. Estimate the probability of at most one correction by Poisson to 4 decimal places.",
  b,start(1,1,1),"0.1257","Include the chance of no corrections.",
  "The Poisson mean is 3.6. Sum the masses for 0 and 1.",
  "This gives ~e^{-3.6}(1+3.6)=0.125689\\ldots~.","precision");
ask("Relative heights","For ~X\\sim\\mathrm B(200,0.02)~, use its Poisson approximation to find the ratio ~P(X=3)/P(X=2)~ as a fraction.",
  b,start(2,1,0),"4/3","Cancel the exponential factor.",
  "With mean 4 the ratio of the approximating masses is ~(4^3/3!)/(4^2/2!)~.",
  "Cancelling gives ~4/3~. The binomial ratio would be slightly different.");
ask("Which expression is exact?","A machine stamps 100 cards independently, with a 3% chance of a blur on each. Which expression gives the exact probability of one blur?",
  b,start(6,0,1),"~3(0.97)^{99}~","Select the blurred card and insist that the others are clear.",
  "There are 100 possible positions and each arrangement has probability ~0.03(0.97)^{99}~.",
  "Multiplying gives ~3(0.97)^{99}~. The Poisson result is only an approximation.",["~3(0.97)^{99}~","~3e^{-3}~","~1-(0.97)^{100}~"]);

section("Set the first included integer",undefined,11,[11,12,14,15],
  "For an upper tail beginning at k, subtract the probabilities up to and including ~k-1~ from 1. For strictly more than k, subtract through k. In a conditional question translate the intersection and the conditioning event separately, then use the same mean for both.",
  ["Set an escalation rule","In 150 trials with event probability 0.02, escalate if there are more than three events. The mean is 3. The first included count is 4, so the Poisson estimate is ~1-e^{-3}(1+3+9/2+27/6)=0.352768\\ldots~. Moving the boundary back to 3 adds the entire mass at 3."]);
ask("A second incident","~X\\sim\\mathrm B(150,0.01)~. Estimate the chance of at least two incidents by Poisson to 4 decimal places.",
  c,start(0,0,0),"0.4422","The excluded counts are 0 and 1.",
  "The mean is 1.5. Subtract the lower two masses.",
  "The result is ~1-2.5e^{-1.5}=0.442174\\ldots~.","precision");
ask("Alarm boundary","A counter has distribution ~\\mathrm B(300,0.01)~. By how much does its Poisson estimate for at least 3 exceed that for more than 3? Give 4 decimal places.",
  c,start(3,1,1),"0.2240","The events differ by one possible count.",
  "Only the count 3 belongs to the first event alone. The mean is 3.",
  "Use ~e^{-3}3^3/3!=0.224041\\ldots~.","precision");
ask("A finite band","Use Poisson for ~X\\sim\\mathrm B(250,0.008)~ to estimate ~P(1<X\\le4)~ to 4 decimal places.",
  c,start(2,0,0),"0.5413","List the integers in the band.",
  "The included counts are 2, 3 and 4. The mean is 2.",
  "Their mass is ~e^{-2}(2+8/6+16/24)=4e^{-2}=0.541341\\ldots~.","precision");
ask("Given a repeat","In 160 independent trials each has event probability 0.02. Given that at least two events occurred, use Poisson to estimate the chance of exactly two to 4 decimal places.",
  c,start(4,1,0),"0.2518","Divide the mass at 2 by the entire tail starting at 2.",
  "Use mean 3.2. The numerator is ~e^{-3.2}3.2^2/2~.",
  "Divide by ~1-e^{-3.2}(1+3.2)~. The ratio is ~0.251813\\ldots~.","precision");
ask("Choose a trigger","A count follows ~\\mathrm B(200,0.01)~. Use Poisson to find the smallest integer a for which ~P(X\\ge a)<0.05~.",
  c,start(5,0,1),6,"Check the cut-off on both sides.",
  "With mean 2, the tail from 5 is ~1-e^{-2}\\sum_{k=0}^{4}2^k/k!\\approx0.05265~.",
  "Removing the mass at 5 gives about 0.01656. Since the tails decrease, the first acceptable trigger is 6.");

section("Switch to failures",undefined,10,[16,17,19],
  "If successes are common then failures may be rare. Write ~F=n-S~. With independent trials and success probability p, use ~F\\sim\\mathrm B(n,1-p)~ and check the conditions for F. Translate the event before approximating. A lower limit on S gives an upper limit on F.",
  ["A high pass rate","Each of 100 independent items passes with probability 0.98. At least 99 passes means at most one failure. The failure mean is ~100(0.02)=2~. The estimated chance of meeting the target is ~e^{-2}(1+2)=0.406005\\ldots~. Count the small minority even when the question is written in terms of the majority."]);
ask("Almost all pass","Of 80 independent switches, each passes with probability 0.975. Estimate the chance that at least 79 pass using a Poisson model for failures. Give 4 decimal places.",
  d,start(0,0,0),"0.4060","Work out how many may fail.",
  "Failure probability is 0.025, giving mean 2. At least 79 passes allows zero or one failure.",
  "The estimate is ~3e^{-2}=0.406005\\ldots~.","precision");
ask("Two absent","Each of 200 guests independently attends with probability 0.994. Estimate by Poisson the probability exactly 198 attend. Give 4 decimal places.",
  d,start(7,0,1),"0.2169","Count absences.",
  "The absence mean is ~200(0.006)=1.2~. Exactly two guests are absent.",
  "Use ~e^{-1.2}1.2^2/2=0.216859\\ldots~.","precision");
ask("Short of the target","Each of 300 packets arrives independently with probability 0.993. Use Poisson to estimate the probability that at most 296 arrive. Give 4 decimal places.",
  d,start(10,1,1),"0.1614","At most 296 arrivals means at least four losses.",
  "The loss mean is ~300(0.007)=2.1~.",
  "The estimate is ~1-e^{-2.1}(1+2.1+2.1^2/2+2.1^3/6)=0.161357\\ldots~.","precision");
ask("Reverse both limits","There are 90 trials. Given that between 85 and 88 succeed inclusive, give the least and greatest possible numbers of failures, in that order.",
  d,start(4,1,0),[2,5],"The largest success count gives the smallest failure count.",
  "For 88 successes the failure count is ~90-88=2~.",
  "For 85 successes it is ~90-85=5~. Both endpoints are included.","ordered");
ask("Three clear runs","Each run consists of 100 independent trials with success probability 0.995. The runs are independent. Use Poisson to estimate the probability that all three runs have no failures to 4 decimal places.",
  d,start(13,0,1),"0.2231","Start from the failure mean per run.",
  "A run has mean ~100(0.005)=0.5~ failures and approximate zero probability ~e^{-0.5}~.",
  "Independence gives ~(e^{-0.5})^3=e^{-1.5}=0.223130\\ldots~.","precision");

section("Measure the approximation error",undefined,12,[21,22,24,26],
  "Keep ~\\lambda=np~ fixed and increase n, so that ~p=\\lambda/n~ falls. Compare exact and approximate probabilities for the same event. The binomial variance ~\\lambda(1-p)~ tends to ~\\lambda~. A small absolute error can matter if a decision boundary lies between the two answers.",
  ["A decision made near a boundary","For 80 independent trials with ~p=0.05~, the mean is 4. The exact chance of zero is ~0.95^{80}\\approx0.01652~ to five decimal places, while the estimate is ~e^{-4}\\approx0.01832~ to five decimal places. If the limit is 0.017, the two lead to different decisions. Use the exact model when possible near such a boundary."]);
ask("Exact benchmark","Find the exact binomial probability of no events for ~n=100~ and ~p=0.02~, rounded to 4 decimal places.",
  e,start(0,0,0),"0.1326","All 100 trials must be non-events.",
  "Independence gives ~P(X=0)=(1-0.02)^{100}~.",
  "Evaluating ~0.98^{100}~ gives ~0.132619\\ldots~.","precision");
ask("Absolute discrepancy","For the zero count with ~n=100~ and ~p=0.02~, find the absolute difference between the Poisson estimate and the exact binomial probability to 4 decimal places.",
  e,start(9,0,0),"0.0027","Subtract before rounding.",
  "The Poisson mean is 2, so compare ~e^{-2}~ and ~0.98^{100}~.",
  "Their absolute difference is ~0.0027157\\ldots~, with the Poisson value larger.","precision");
ask("Variance difference","With 200 independent trials at probability 0.02, by how much does the Poisson variance exceed the exact binomial variance?",
  e,start(11,1,0),"2/25","Factor out the common mean.",
  "The gap is ~np-np(1-p)=np^2~.",
  "Substitution gives ~200(0.02)^2=0.08~.");
ask("A fair comparison","A designer changes 80 trials at probability 0.05 to 320 trials. Find the new event probability as a fraction if the Poisson mean is unchanged.",
  e,start(7,1,1),"1/80","Keep the product constant.",
  "The original product is ~80(0.05)=4~.",
  "Solve ~320p=4~ to get ~p=1/80~.");
ask("Act on the exact answer","A process is accepted only if its probability of zero faults is below 0.017. The independent fault count is ~\\mathrm B(80,0.05)~. Which models imply acceptance?",
  e,start(5,1,0),"Exact binomial only","Evaluate both zero probabilities with extra digits.",
  "The exact chance is ~0.95^{80}\\approx0.016515~, which is below the limit.",
  "The Poisson value ~e^{-4}\\approx0.018316~ is above it. Use the exact result for this decision.",["Both models","Exact binomial only","Poisson approximation only","Neither model"]);
ask("Direction of error","For ~0<p<1~, use ~\\ln(1-p)<-p~ to compare the Poisson estimate and the exact probability of zero for a positive number of trials.",
  e,start(14,0,0),"Poisson is larger","Multiply by n and undo the logarithm.",
  "Since n is positive, ~n\\ln(1-p)<-np~.",
  "Exponentiation preserves the order, giving ~(1-p)^n<e^{-np}~.",["Poisson is larger","They are equal","Binomial is larger"]);
ask("Recover the design","A Poisson approximation gives probability ~e^{-3}~ of zero faults in a sample of 240 independent items. Find the implied single-item fault probability.",
  e,start(16,0,1),"1/80","Match the exponent of the zero probability.",
  "The approximate zero probability is ~e^{-240p}~.",
  "Equating exponents gives ~240p=3~, hence ~p=1/80~.");

section("Exit check",undefined,7,[28,29,30],
  "Name the count, check rarity and trial assumptions, and mark the first and last allowed integers. Report an estimate as an estimate.",
  ["Read the service promise","A system has 120 independent links, each working with probability 0.99. At least 119 working means at most one failure. With failure mean 1.2, the Poisson estimate is ~e^{-1.2}(1+1.2)=0.662627\\ldots~."]);
ask("Exit · rate","A plant has 400 independent checks with a 0.6% fault probability at each check. Find the mean of the approximating distribution for the number of faults.",
  a,start(10,0,1),"12/5","Turn 0.6% into a probability.",
  "Use ~p=0.006~.",
  "This gives ~np=400(0.006)=2.4~.");
ask("Exit · two or more","For ~X\\sim\\mathrm B(100,0.025)~, use Poisson to estimate ~P(X\\ge2)~ to 4 decimal places.",
  c,start(2,1,0),"0.7127","Complement zero or one.",
  "Use a mean of ~100(0.025)=2.5~.",
  "Then ~P(X\\ge2)\\approx1-e^{-2.5}(1+2.5)=0.712702\\ldots~.","precision");
ask("Exit · rare losses","Each of 160 independent transmissions succeeds with probability 0.99. Use Poisson to estimate the chance that more than 158 succeed to 4 decimal places.",
  d,start(8,0,0),"0.5249","Translate the strict inequality first.",
  "At least 159 must succeed, so at most one can fail. The failure mean is 1.6.",
  "The estimate is ~e^{-1.6}(1+1.6)=0.524930\\ldots~.","precision");

export const s2RareEventsDeck=assemble(advancedLessons.find(l=>l.id==="s2RareEvents")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a success probability of 0.99 be a reason to use a rare-event approximation?",
  objective:"Check the conditions for a Poisson approximation, transfer binomial events and judge the resulting error.",
  success:"I can name the rare count, show why the model is suitable and compare its answer with an exact probability.",
  codes:"9709 Probability & Statistics 2 · 6.1 · The Poisson distribution",
  homework:"A batch contains 200 independent devices. Each works with probability 0.98. Justify a Poisson model for the failure count. Estimate the chance that at least 198 devices work. Compare this estimate with the exact binomial result and state whether the estimate is high or low.",
  examples,notes:[
    ["Screen","Start with independent trials and constant p. Use ~n>50~ and ~np<5~ as guidelines."],
    ["Match","Approximate ~\\mathrm B(n,p)~ by ~\\mathrm{Po}(np)~ for a rare event."],
    ["Boundary","Keep integer endpoints. A tail starting at k excludes counts through ~k-1~."],
    ["Reverse","If successes are common, count failures with mean ~n(1-p)~."],
    ["Check","Compare the same event using unrounded probabilities before deciding."]
  ]
});
