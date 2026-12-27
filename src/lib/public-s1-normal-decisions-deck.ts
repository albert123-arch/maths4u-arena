import {advancedLessons} from "./public-advanced-lessons";
import type {S1NormalDecisionsModel} from "./public-s1-normal-decisions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1NormalDecisionsModel>();
const batch="s1BatchInverse",condition="s1ConditionalBound",limit="s1RealLimit",source="s1SourceChoice",hit="s1NextHit",critical="s1CriticalCount";
const start=(...v:number[])=>[...v,0];


section("Undo a batch event",undefined,10,[1,2,3,5],
  "Mark what happens to one reading before using a normal inverse. For independent readings with the same distribution, write ~u=P(X\\le c)~. The probability that all n are below the cut is ~u^n~. At least one above has probability ~1-u^n~. Undo the complement and the power before finding a z-score.",
  ["Two safe readings","Two independent readings from ~N(56,100)~ are both below c with probability 0.64. Thus ~u=\\sqrt{0.64}=0.8~. Use ~\\Phi(0.842)\\approx0.8~. From ~Z=(X-56)/10~ set ~(c-56)/10=0.842~. The cut is approximately 64.42."]);
ask("One reading from three","Three independent normal readings all fall below c with probability 0.729. Find the probability that a single reading falls below c.",
  batch,start(14,3,0,0),.9,"Independence makes the batch probability a power.",
  "Let u be the single left probability. The event requires all three readings to be below c, so ~u^3=0.729~.",
  "The positive cube root is 0.9. Check ~0.9^3=0.729~.");
ask("Undo an alert","Two independent readings have a 0.19 chance of at least one alert. An alert means exceeding a common cut. Find the single-reading alert probability.",
  batch,start(2,2,1,0),.1,"Work first with no alerts.",
  "The probability of no alerts is ~1-0.19=0.81~. The chance that one reading is safe is ~\\sqrt{0.81}=0.9~.",
  "The alert probability for one reading is ~1-0.9=0.1~. Dividing 0.19 by two would overlook a possible double alert.");
ask("Recover a temperature setting","Three independent temperatures in °C follow ~N(56,100)~. The probability that at least one exceeds c is 0.488. Use ~\\Phi(0.842)\\approx0.80~. Estimate c.",
  batch,start(9,3,1,1),64.42,"The probability of all three being below c is 0.512.",
  "For one reading ~P(T\\le c)=\\sqrt[3]{0.512}=0.8~. Write ~Z=(T-56)/10~.",
  "Using the supplied score gives ~(c-56)/10=0.842~. Hence ~c\\approx56+10(0.842)=64.42~ °C.");
ask("A missing mean","Four independent normal measurements with standard deviation 5 are all below 34.21 with probability 0.4096. Use 0.842 for the score at left area 0.8. Estimate the mean.",
  batch,start(8,4,0,0),30,"Take the fourth root before looking at the scale.",
  "Since ~0.8^4=0.4096~, the single left area is 0.8. Standardise with ~Z=(X-\\mu)/5~.",
  "Use ~(34.21-\\mu)/5=0.842~. The estimated mean is ~34.21-5(0.842)=30~.");
ask("When the root fails","Two screens show the same normal reading. The probability that both display a value below c is 0.81. Find the probability that the first screen displays a value below c.",
  batch,start(15,2,0,0),.81,"The independent-readings experiment in the lab assumes fresh observations.",
  "The two displays always agree. The event that both are below c is exactly the event that the first is below c.",
  "The probability stays at 0.81. A square root would require independent observations.");

section("Respect a risk limit",undefined,11,[6,8,9,10],
  "If the risk is conditional, convert it to an area of the original curve. If a real cutoff must be implemented with whole numbers, test the nearest candidates against the inequality. Increasing a cutoff reduces the probability of a high reading.",
  ["A small fraction of a tail","Only positive scores are retained. To leave 10% of these above k, use ~P(Z>k)=0.10(0.5)=0.05~. Hence ~\\Phi(k)=0.95~ and ~k\\approx1.645~ using the 95th percentile."]);
ask("A fifth of the retained readings","A standard normal score is positive. A new level c must be exceeded by 20% of these positive scores. Use ~\\Phi(1.282)\\approx0.90~. Give c to three decimal places.",
  condition,start(4,0),"1.282","Recover the required fraction of all scores.",
  "The retained group has probability 0.5. The upper tail beyond c is ~0.2(0.5)=0.10~ because c must be above zero.",
  "Use ~\\Phi(c)=0.90~. The supplied inverse gives ~c\\approx1.282~.","precision");
ask("Split an existing tail","A value c splits the region ~Z>1~ into two pieces of equal area. Using ~\\Phi(1)=0.8413~, find the cumulative probability to enter in the inverse for c.",
  condition,start(10,2),.92065,"Half the retained area lies above the new cut.",
  "The area above 1 is ~1-0.8413=0.1587~. Half of it is ~0.1587/2=0.07935~.",
  "The required left probability is ~1-0.07935=0.92065~. Its inverse must exceed 1.");
ask("Choose the first safe integer","A reading X follows ~N(56,64)~. Find the least integer k such that ~P(X>k)\\le0.10~. Take the 90th percentile of Z as 1.282.",
  limit,start(10,2),67,"Equality gives the boundary for real cutoffs. Then use the required side.",
  "We need a left area of at least 0.90. Using ~Z=(X-56)/8~, require ~(k-56)/8\\ge1.282~ to the stated accuracy.",
  "The real threshold is about ~56+8(1.282)=66.256~. Hence 66 fails and 67 is the first allowed integer.");
ask("A two-reading limit","Two independent readings from ~N(56,100)~ trigger a warning if either exceeds k. The risk must be at most 0.19. Find the least integer k using ~\\Phi(1.282)\\approx0.90~.",
  limit,start(12,3),69,"The chance that both stay below the limit must be at least 0.81.",
  "A single reading must have left probability at least ~\\sqrt{0.81}=0.9~. Standardise using ~Z=(X-56)/10~.",
  "The real bound from ~(k-56)/10\\ge1.282~ is about 68.82. Thus 68 fails and 69 qualifies.");
ask("Is a half-unit needed?","A continuous temperature is compared directly with an integer alarm setting. Which reason explains why we use the setting itself as the normal boundary?",
  limit,start(7,1),"The measured variable is continuous","Ask whether the random variable or only the setting takes integer values.",
  "The reading can fall anywhere on a continuous scale. The event is the actual temperature exceeding the chosen setting.",
  "Only the setting is restricted to integers. No discrete count bar is being replaced by a continuous area.",
  ["The setting must be positive","The measured variable is continuous","An integer setting always needs a half-unit correction","The mean is known"]);

section("Choose a source once or repeatedly",undefined,11,[11,13,15],
  "If each item gets a fresh independent source choice, first find the overall hit rate. If a single source supplies the batch, condition on that source first. Readings within a source are independent given the source. The two experiments can have identical single-item rates and different batch probabilities.",
  ["Compare two sampling rules","Sources A and B have hit rates 0.1 and 0.3 and equal shares. For two fresh draws the chance of a hit at least once is ~1-0.8^2=0.36~. With one source for both draws it is ~1-0.5(0.9^2+0.7^2)=0.35~."]);
ask("A weighted normal tail","A is selected with probability 0.6, otherwise B. On A the score at the alarm limit is 1 and on B it is 0. Use ~\\Phi(1)=0.8413~. Find the single probability of exceeding the limit.",
  source,start(12,2,2),.29522,"Find the upper area on each source before combining.",
  "The two upper areas are ~1-0.8413=0.1587~ and ~1-0.5=0.5~.",
  "The sources are disjoint paths. Their contributions give ~0.6(0.1587)+0.4(0.5)=0.29522~.");
ask("Fresh draws from the mixture","Each of two independent items uses a fresh source choice. The overall probability of a high reading per item is 0.29522. Find the chance of at least one high reading to four decimal places.",
  source,start(12,2,2),"0.5033","Multiply the chances of no high reading.",
  "On each independent draw the chance of an ordinary reading is ~1-0.29522=0.70478~.",
  "The probability of at least one high reading is ~1-0.70478^2\\approx0.5033~.","precision");
ask("One source for the pair","A supplies both readings with probability 0.6 and B supplies both otherwise. Given the source the readings are independent with high rates 0.1587 on A and 0.5 on B. Find the chance of at least one high reading to four decimal places.",
  source,start(12,2,2),"0.4753","Calculate two no-hit probabilities before mixing.",
  "If A supplies both items the no-hit probability is ~0.8413^2~. For B it is ~0.5^2~.",
  "The chance of a hit is ~1-0.6(0.8413)^2-0.4(0.5)^2\\approx0.4753~.","precision");
ask("Compare three-item batches","A is chosen with probability 0.75. The hit rates on A and B are 0.2 and 0.6. Find the probability of at least one hit in three trials under fresh independent choices, then under one shared choice. Assume independent trials given the source.",
  source,start(15,1,3),[.657,.6],"Use a single mixed rate only for fresh choices.",
  "With fresh draws the single rate is ~0.75(0.2)+0.25(0.6)=0.3~. The batch chance is ~1-0.7^3=0.657~.",
  "With a shared source the result is ~1-0.75(0.8)^3-0.25(0.4)^3=0.6~. Enter the fresh result first.","ordered");
ask("Recover a route weight","A high result occurs with probability 0.2 on A and 0.6 on B. Two fresh independent choices give a 0.51 chance of at least one high result. Find the probability of choosing A on each draw.",
  source,start(10,1,2),.75,"Undo the batch before the weighted average.",
  "The probability of no hits is 0.49. The single miss rate is ~\\sqrt{0.49}=0.7~, giving hit rate 0.3.",
  "If A has share w, then ~0.2w+0.6(1-w)=0.3~. Solve ~0.4w=0.3~ to get ~w=0.75~.");
ask("Find the source of dependence","Both readings use one randomly chosen source. The two sources have different hit rates and positive shares. Why can seeing a high first reading affect the chance of a high second reading?",
  source,start(10,3,2),"It changes how likely each source is","The chosen source is hidden but shared.",
  "A hit favours the source with the higher hit rate. Both readings use the same source, so this information is relevant to the second reading.",
  "Conditional independence within each source does not imply independence before the source is known.",
  ["The second reading changes the first","It changes how likely each source is","All normal readings are dependent","A hit forces another hit"]);

section("Decide how many trials",undefined,9,[17,18,20],
  "For independent readings with the same chance p of a hit, the chance of at least one hit is ~1-(1-p)^n~. Increase n until the target is reached. Justify the minimum by showing that one fewer trial fails. A logarithm is optional.",
  ["A high target","A hit has probability 0.5. For at least a 0.99 chance of one or more hits, require ~0.5^n\\le0.01~. At six trials the miss probability is 0.015625 and at seven it is 0.0078125. The least n is 7."]);
ask("An equation for the first crossing","Each independent reading has a 0.2 chance of exceeding a limit. Select every equivalent way to require a chance of at least 0.9 of one or more exceedances in n readings.",
  hit,start(9,1),"~1-0.8^n\\ge0.9~|~0.8^n\\le0.1~","Write the probability of no exceedances.",
  "No exceedance has probability ~0.8^n~. Its complement must be at least 0.9.",
  "Thus ~1-0.8^n\\ge0.9~ is equivalent to ~0.8^n\\le0.1~. A power of 0.2 would refer to every reading exceeding the limit.",
  ["~1-0.8^n\\ge0.9~","~0.2^n\\ge0.9~","~0.8^n\\le0.1~","~0.8^n\\ge0.1~"]);
ask("An integer sample size","Independent readings have hit rate 0.2. Find the minimum number needed for at least a 0.9 chance of one or more hits.",
  hit,start(10,1),11,"Test powers of 0.8 near 0.1.",
  "We need ~0.8^n\\le0.1~. At 10 readings the miss probability is about 0.10737, still too high.",
  "At 11 it is about 0.08590. Since the miss probability decreases with n, the minimum is 11.");
ask("Use the normal tail first","A reading X follows ~N(18,4)~. A hit means ~X>20~. Use ~\\Phi(1)=0.8413~. Find the least number of independent readings needed for a 0.90 or greater chance of a hit.",
  hit,start(12,6),14,"The miss probability for one reading is the left area.",
  "Use ~Z=(X-18)/2~. The cut gives ~(20-18)/2=1~, so we require ~0.8413^n\\le0.1~.",
  "The chance of a hit is about 0.8942 for 13 readings and 0.9110 for 14. Thus 14 is the least count.");
ask("A rarer signal","Normal readings independently exceed a signal level with probability 0.10. Find the least number of readings for at least a 0.90 chance of a signal.",
  hit,start(21,4),22,"One more reading multiplies the no-signal probability by 0.9.",
  "Require ~0.9^n\\le0.1~. At 21 readings ~0.9^{21}\\approx0.10942~, so the target is missed.",
  "At 22 readings ~0.9^{22}\\approx0.09848~. This is the first count to meet the target.");
ask("Audit a proposed minimum","A high reading has probability 0.15 on each independent trial. Someone proposes 18 trials for at least a 0.95 chance of a high reading. Give the correct minimum.",
  hit,start(18,3),19,"Compare two consecutive values of one minus the miss probability.",
  "At 18 trials, ~1-0.85^{18}\\approx0.94635~, which is below 0.95. Do not round it to two decimal places before comparing.",
  "At 19 trials, ~1-0.85^{19}\\approx0.95440~. The minimum is therefore 19.");

section("Invert a corrected count",undefined,12,[22,23,24,26],
  "When a count X is approximated by a normal variable Y, first write the boundary in terms of the unknown integer k. For ~X\\ge k~ use ~k-0.5~ and for ~X\\le k~ use ~k+0.5~. Solve the probability inequality, then test the neighbouring integer in the same approximation. The exact binomial decision can differ.",
  ["The first acceptable high count","For ~B(100,0.5)~ both expected counts are 50. Use ~Y\\sim N(50,25)~ and ~Z=(Y-50)/5~. Require ~P(X\\ge k)\\le0.10~ in this approximation. Using the 90th percentile 1.282 gives ~(k-0.5-50)/5\\ge1.282~. Hence ~k\\ge56.91~ approximately, so choose 57. The corrected score at 56 is 1.1, too small."]);
ask("Set up the upper boundary","For ~X\\sim B(64,0.5)~, use the normal approximation to require ~P(X\\ge k)\\le0.05~. Given the 95th percentile 1.645, which inequality should be solved?",
  critical,start(6,2,0),"~(k-0.5-32)/4\\ge1.645~","Use the left edge of the first included bar and a positive score.",
  "Both expected counts are 32. Use ~Y\\sim N(32,16)~ with ~Z=(Y-32)/4~. Start the upper tail at ~k-0.5~.",
  "To keep its area at most 0.05 the left area must be at least 0.95. This gives ~(k-0.5-32)/4\\ge1.645~.",
  ["~(k-32)/4\\ge1.645~","~(k+0.5-32)/4\\ge1.645~","~(k-0.5-32)/4\\ge1.645~","~(k-0.5-32)/4\\le1.645~"]);
ask("Find the first high count","Using the corrected normal model for ~X\\sim B(64,0.5)~, find the least integer k with ~P(X\\ge k)\\le0.05~. Use 1.645 for the 95th percentile.",
  critical,start(7,2,0),40,"Find a lower bound on k including the half-unit shift.",
  "Both expected counts are 32. Use ~Z=(Y-32)/4~. The inequality ~(k-0.5-32)/4\\ge1.645~ gives ~k\\ge39.08~ approximately.",
  "Choose 40. At 39 the corrected score is ~6.5/4=1.625~, below 1.645. At 40 it is ~7.5/4=1.875~, which passes.");
ask("Find the last low count","For ~X\\sim B(64,0.5)~, use the corrected normal approximation to find the greatest integer k satisfying ~P(X\\le k)\\le0.05~. Use −1.645 as the fifth percentile.",
  critical,start(7,2,1),24,"A left tail ends half a unit above k.",
  "The expected counts are 32 and 32. With ~Z=(Y-32)/4~ require ~(k+0.5-32)/4\\le-1.645~. Thus ~k\\le24.92~ approximately.",
  "Use 24. Its corrected score is −1.875. Moving to 25 gives −1.625 and too much left area.");
ask("An unbalanced count","Use the corrected normal approximation for ~X\\sim B(100,0.2)~. Find the least k for which ~P(X\\ge k)\\le0.10~. Use 1.282 for the 90th percentile.",
  critical,start(5,3,0),26,"Use the standard deviation of the count, not the expected failures.",
  "The expected counts 20 and 80 pass. Use ~Y\\sim N(20,16)~ and ~Z=(Y-20)/4~.",
  "Require ~(k-0.5-20)/4\\ge1.282~, giving ~k\\ge25.628~ approximately. At 25 the score is only 1.125. The least integer is 26.");
ask("Exact model or approximation?","For ~B(100,0.2)~, the rule of at least 25 hits has a normal estimate of 0.1303 and an exact binomial value of 0.1314, both rounded to four decimal places. A policy requires actual risk at most 0.1310. Which decision is justified?",
  critical,start(5,7,0),"Reject the rule using the exact risk","The two calculations lie on opposite sides of the limit.",
  "The corrected normal estimate would pass because 0.1303 is below 0.1310. The exact binomial probability is above the limit even allowing for the displayed rounding.",
  "Use the exact model for this decision. Reject the rule because 0.1314 exceeds 0.1310.",
  ["Accept the rule using the approximation","Reject the rule using the exact risk","Average the two answers","They imply the same decision"]);
ask("Check the lower inequality","Using a corrected normal approximation for ~X\\sim B(100,0.8)~, find the greatest k with ~P(X\\le k)\\le0.05~. Use −1.645 for the fifth percentile.",
  critical,start(7,4,1),72,"Count from the large mean 80. The small tail lies below it.",
  "The expected counts 80 and 20 pass. Write ~Z=(Y-80)/4~. Use ~(k+0.5-80)/4\\le-1.645~.",
  "This gives ~k\\le72.92~ approximately. At 72 the score is −1.875 while at 73 it is −1.625. Choose 72.");

section("Exit check",undefined,7,[28,29,30],
  "State what is repeated, which event is restricted and whether the variable represents a measurement or a count. When a decision requires an integer, state why the neighbouring choice fails.",
  ["A batch check","The independent single miss probability is 0.75. The chance of a hit in 10 trials is ~1-0.75^{10}\\approx0.9437~. In 11 it is about 0.9578, so the first count giving at least 0.95 is 11."]);
ask("Exit · a batch percentile","Three independent readings follow ~N(60,25)~. At least one must exceed a real cut with probability 0.271. Estimate the cut using 1.282 for the 90th percentile of Z.",
  batch,start(5,3,1,2),66.41,"The chance of three readings below the cut is 0.729.",
  "Use ~u^3=0.729~, giving ~u=0.9~. With ~Z=(X-60)/5~, the real cutoff satisfies ~(c-60)/5=1.282~ using the given score.",
  "This gives ~c\\approx60+5(1.282)=66.41~. The question asks for a real cutoff, so no integer adjustment is needed.");
ask("Exit · source shared across three","A and B are equally likely. A supplies high readings with probability 0.1 and B with probability 0.3. One source is selected for three readings which are independent given that source. Find the probability of at least one high reading.",
  source,start(10,3,3),.464,"Raise the two miss rates to the third power separately.",
  "On A the chance of no high reading is ~0.9^3=0.729~. On B it is ~0.7^3=0.343~.",
  "Half the sum is ~0.5(0.729+0.343)=0.536~. Subtract from one to obtain 0.464.");
ask("Exit · a stricter count limit","For ~X\\sim B(36,0.5)~, find the least k making ~P(X\\ge k)\\le0.025~ in the corrected normal approximation. Use the 97.5th percentile 1.96.",
  critical,start(6,5,0),25,"Combine the percentile and the left edge of the first included bar.",
  "Both expected counts are 18. Use ~Y\\sim N(18,9)~ and ~Z=(Y-18)/3~. Require ~(k-0.5-18)/3\\ge1.96~.",
  "The real bound is ~k\\ge24.38~. At 24 the corrected score is ~5.5/3<1.96~, while at 25 it is ~6.5/3>1.96~. Choose 25.");

export const s1NormalDecisionsDeck=assemble(advancedLessons.find(l=>l.id==="s1NormalDecisions")!,groups,cards,{model:batch,seed:start(12,2,0,1)},{
  hook:"A warning is allowed in only one batch out of ten on average. Which probability belongs in the normal inverse, and where should the cut go?",
  objective:"Work backwards through independent and conditional events, select a sampling model and justify integer thresholds.",
  success:"I can recover an individual normal probability, distinguish shared and fresh sources and check both sides of an integer decision.",
  codes:"9709 S1 · 5.5 The normal distribution · Mixed decisions",
  homework:"Find the single hit rate when four independent trials have probability 0.6561 of no hits. For independent trials with hit rate 0.25, find the least n giving at least a 0.90 chance of one or more hits. Use a corrected normal model and score 1.96 to find the least k making ~P(X\\ge k)\\le0.025~ for ~X\\sim B(100,0.5)~. Check both adjacent counts.",
  examples,notes:[
    ["Batch inversion","Find the no-hit probability, then take the appropriate root for one observation."],
    ["Conditional inverse","Multiply the conditional fraction by the given probability to recover the overlap."],
    ["Sources","If a source is chosen once, work within each source before weighting. For fresh independent choices, mix the individual rates first."],
    ["Integer decisions","Check the proposed count and its neighbour in the same model. A rounded probability near a limit can mislead."],
    ["Continuity correction","Use half-units for count bars. A continuous reading compared directly with a set threshold needs no such correction."]
  ]
});
