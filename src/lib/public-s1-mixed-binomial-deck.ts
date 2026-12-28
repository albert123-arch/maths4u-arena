import {advancedLessons} from "./public-advanced-lessons";
import type {S1MixedBinomialModel} from "./public-s1-mixed-binomial-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1MixedBinomialModel>();
const groupsLab="s1GroupPairs",split="s1SourceGivenTotal",mix="s1HiddenMachine",batch="s1QualifyBatches",keep="s1ConditionalCount";
const start=(...v:number[])=>[...v,0];


section("Add counts from independent groups",undefined,10,[1,2,4],
  "Let A and B count successes in two independent groups and let ~T=A+B~. Each way to reach t has ~A=i~ and ~B=t-i~. Multiply probabilities within a route, then add across disjoint routes. A single binomial count is available when all trials are independent and share the same success chance.",
  ["Two independent calls","A morning call connects with probability ~1/3~ and an afternoon call with probability ~3/4~. Exactly one connects by success then failure or failure then success. The chance is ~(1/3)(1/4)+(2/3)(3/4)=7/12~."]);
ask("Two ways to get one","Two A tests each detect a trace with probability ~1/4~. Two B tests each detect it with probability ~3/4~. All tests are independent. Give the probability of exactly one detection in total.",
  groupsLab,start(1,1,3),"15/64","The single detection can be in either pair.",
  "For one A and no B use ~2(1/4)(3/4)(1/4)^2=6/256~. For no A and one B use ~(3/4)^2(2)(3/4)(1/4)=54/256~.",
  "Add these disjoint routes to get ~60/256=15/64~.");
ask("The middle diagonal","Let A and B be independent with distributions ~\\mathrm B(2,1/4)~ and ~\\mathrm B(2,3/4)~ respectively. Find ~P(A+B=2)~.",
  groupsLab,start(2,1,3),"59/128","Pair 0 with 2, 1 with 1 and 2 with 0.",
  "The weights for A are 9, 6, 1 and for B are 1, 6, 9, both out of 16.",
  "Multiply along the diagonal. The chance is ~(9(9)+6(6)+1(1))/256=59/128~.");
ask("Why averaging fails","Four independent attempts have success chances ~1/4,1/4,3/4,3/4~. Give the actual probability of no success, then the result from treating all four as fair.",
  groupsLab,start(0,1,3),["9/256","1/16"],"Compare the products of failure chances.",
  "The actual probability is ~(3/4)^2(1/4)^2=9/256~.",
  "Using the average gives ~(1/2)^4=1/16~. The means agree but these zero-count probabilities differ.","ordered");
ask("When one model works","Four independent fair switches are split into two pairs. Give the probability that exactly two switches are on, then the probability that exactly one in each pair is on.",
  groupsLab,start(2,2,2),["3/8","1/4"],"The second event uses only the centre cell of the diagonal.",
  "All four trials have the same chance. Exactly two on has probability ~\\binom42/16=3/8~.",
  "Each pair has probability ~2/4~ of one on. Both pairs meet this condition with probability ~(1/2)^2=1/4~.","ordered");
ask("At least three signals","Two independent channels each signal with probability ~1/4~ and two others each with probability ~3/4~. All four are independent. Find the probability of at least three signals.",
  groupsLab,start(3,1,3),"69/256","There are two routes to three signals and one to four.",
  "For three signals the weights are ~6(9)+1(6)=60~ out of 256.",
  "Four signals adds ~1(9)=9~ units. The combined probability is ~69/256~.");

section("Use the observed total",undefined,11,[6,7,8,10],
  "If the total T is known, restrict to its diagonal. Divide each joint probability there by ~P(T=t)~. This gives ~P(A=i\\mid T=t)~. Two possible allocations may have very different weights even though both give the same total.",
  ["Which call connected?","Two independent calls connect with chances ~1/3~ and ~3/4~. We know that exactly one connected. The first-only route has probability ~1/12~. The second-only route has probability ~6/12~. The chance it was the first is therefore ~1/(1+6)=1/7~."]);
ask("Allocate two wins","Three A games have win probability ~1/4~ each and two B games have win probability ~3/4~ each. All games are independent. Given exactly two wins overall, find the probability of one win in each group.",
  split,start(2,1,1),"9/23","Write the three joint weights for the possible numbers of A wins.",
  "A has weights 27, 27, 9, 1 out of 64. B has weights 1, 6, 9 out of 16. The diagonal weights are 243, 162 and 9.",
  "There are ~243+162+9=414~ units under the condition. The middle route contributes ~162/414=9/23~.");
ask("Both from B","Independent counts A and B follow ~\\mathrm B(3,1/4)~ and ~\\mathrm B(2,3/4)~. Give the probability of a total of two, then the probability both came from B given that total.",
  split,start(2,1,0),["207/512","27/46"],"Use the full sample for the first answer and one diagonal for the second.",
  "The weight of the total is ~27(9)+27(6)+9(1)=414~ out of 1024, giving ~207/512~.",
  "No A and two B contribute 243 of the 414 units. The conditional probability is ~243/414=27/46~.","ordered");
ask("Which group supplied the only success?","Three trials of type A have success chance ~1/4~ each and two of type B have chance ~3/4~ each. All trials are independent. Given exactly one success, find the probability that it came from A.",
  split,start(1,1,1),"1/7","Use the weights at counts zero and one in both groups.",
  "The weight of one A and no B is ~27(1)=27~. The weight of no A and one B is ~27(6)=162~.",
  "The conditional probability is ~27/(27+162)=1/7~. The three A trials have lower success chances.");
ask("A capacity restriction","Three A trials and two B trials are mutually independent with success chances ~1/4~ and ~3/4~ respectively. Given four successes overall, give the smallest possible A count and the conditional probability that A contributes exactly one.",
  split,start(4,1,1),[2,0],"There are only two B positions.",
  "B can supply at most two successes. At least ~4-2=2~ must come from A. Both B and two A successes are possible.",
  "One A success would need three from B. This route cannot occur, so its probability is zero.","ordered");
ask("Equal chances and unequal group sizes","Five independent attempts all have success probability ~3/4~. Three belong to A and two to B. Given two successes in total, what is the chance of one in each group?",
  split,start(2,3,1),"3/5","All pairs of success positions now have equal weights.",
  "Two successes can occupy ~\\binom52=10~ pairs of positions.",
  "Choose one of the three A positions and one of the two B positions in ~3(2)=6~ ways. The probability is ~6/10=3/5~.");

section("A shared hidden cause",undefined,10,[11,12,14,15],
  "A machine is selected before production. For a shared machine, condition on its identity and mix the two complete count distributions. For an independent new choice before each item, average the item probabilities first. Ask whether learning the first outcome gives information about the next one.",
  ["Two packages from one line","Choose a line with success probability 0.2 or 0.8, with equal chances. Two items are independent given the line. The probability both succeed is ~0.5(0.2^2+0.8^2)=0.34~. Independent fresh line choices would give ~0.5^2=0.25~."]);
ask("No accepted parts","Choose A or B with equal probability for a whole run of three parts. Given the machine, parts pass independently with probability ~1/4~ on A or ~3/4~ on B. Find the probability of no passes.",
  mix,start(2,0,0),"7/32","Use one machine weight for the entire run.",
  "For A the no-pass chance is ~(3/4)^3=27/64~. For B it is ~(1/4)^3=1/64~.",
  "Weight the two routes equally to get ~(27+1)/128=7/32~.");
ask("Identify the machine","A fair choice fixes A or B for a run of three items. Conditional passes are independent with chances ~1/4~ on A and ~3/4~ on B. Given no passes, what is the probability A was used?",
  mix,start(2,0,0),"27/28","Use the joint weight of A with no passes.",
  "The two joint weights are ~0.5(3/4)^3=27/128~ and ~0.5(1/4)^3=1/128~.",
  "Divide by their sum to obtain ~27/(27+1)=27/28~.");
ask("Prior odds change the result","The chance of choosing A for a full run of three is ~1/4~, otherwise B is used. Passes are independent given the machine, with chances ~1/4~ on A and ~3/4~ on B. Given one pass, find the probability of A.",
  mix,start(1,1,0),"1/2","Include the unequal machine weights before comparing routes.",
  "One pass has chance ~27/64~ on A and ~9/64~ on B. Multiply by ~1/4~ and ~3/4~ respectively.",
  "Both joint probabilities equal ~27/256~. They share the conditional mass equally, giving ~1/2~.");
ask("Choose again each time","For each of three items independently, use A or B with equal probability. An item passes with probability ~1/4~ on A and ~3/4~ on B, using independent tests. Find the chance of no passes and the variance of the pass count.",
  mix,start(2,0,1),["1/8","3/4"],"There is a fresh random choice for every item.",
  "Each item passes with probability ~(1/4+3/4)/2=1/2~. The decisions are independent, so the count has distribution ~\\mathrm B(3,1/2)~.",
  "The chance of zero is ~1/8~ and the variance is ~3(1/2)(1/2)=3/4~.","ordered");
ask("Same mean, different spread","One machine is shared by three trials. The resulting count has weights 7, 9, 9, 7 out of 32 at 0, 1, 2, 3. Calculate its mean and variance.",
  mix,start(2,0,0),["3/2","9/8"],"Work directly from the mixed table.",
  "The mean is ~(9+18+21)/32=3/2~. The second moment is ~(9+36+63)/32=27/8~.",
  "Subtract ~9/4~ to get variance ~9/8~. This exceeds the variance for three independent fair trials.","ordered");

section("A whole batch becomes a trial",undefined,10,[16,18,19],
  "Choose a precise qualifying rule for one batch. Find its probability q from the item model. If the same rule is applied to m independent, identically produced batches, the qualifying count Y has distribution ~\\mathrm B(m,q)~. Check that the batches have no shared random cause.",
  ["A pair with a match","Two independent fair lights match when both are on or both off. A pair qualifies with probability ~1/4+1/4=1/2~. Among three independent pairs the chance of exactly two matches is ~3(1/2)^3=3/8~."]);
ask("Pass a panel","A panel qualifies if at least two of three independent fair votes are positive. Four independent panels vote. Give the probability one panel qualifies, then the probability exactly two panels qualify.",
  batch,start(2,2,0),["1/2","3/8"],"Solve one panel before considering four panels.",
  "The qualifying outcomes have two or three positive votes, so ~q=(3+1)/8=1/2~.",
  "Exactly two qualifying panels has probability ~\\binom42 q^2(1-q)^2=6/16=3/8~.","ordered");
ask("Exactly two on each panel","Each panel has three independent fair votes. A panel qualifies only with exactly two positive votes. Find the probability that exactly two of four independent panels qualify.",
  batch,start(2,2,1),"675/2048","Three positive votes no longer qualify.",
  "There are three strings with exactly two positives, giving ~q=3/8~.",
  "The probability for four panels is ~6(3/8)^2(5/8)^2=1350/4096=675/2048~.");
ask("A perfect batch","A set of three independent fair trials qualifies if all succeed. Four such sets are independent. Find the probability of exactly one qualifying set.",
  batch,start(1,3,0),"343/1024","Identify the probability of a non-qualifying set.",
  "The qualifying chance is ~1/8~, so the chance a set misses is ~7/8~.",
  "Choose the qualifying set in four ways. The result is ~4(1/8)(7/8)^3=343/1024~.");
ask("Moments at the outer level","Four independent panels each use three independent fair votes. A panel qualifies with exactly two positive votes. Give the expected number of qualifying panels and its variance.",
  batch,start(2,2,1),["3/2","15/16"],"Use the number of panels as n.",
  "A panel qualifies with probability ~3/8~. Thus the mean qualifying count is ~4(3/8)=3/2~.",
  "Its variance is ~(3/2)(5/8)=15/16~.","ordered");
ask("Audit the outer trial","A batch qualifies with two or more passes. Which conditions together justify a binomial count of qualifying batches? Select all that are required by the independent trial model.",
  batch,start(3,2,0),"A fixed number of batches|Independent qualification events|The same qualifying chance","Think at batch level. There may be several ways for a batch to qualify.",
  "The batch count must be fixed in advance. The yes or no events must be independent with a common chance.",
  "The chance of a batch qualifying need not equal the chance of a single item passing.",
  ["A fixed number of batches","Independent qualification events","The same qualifying chance","The item and batch chances must agree"]);

section("Reweight a count after a report",undefined,12,[21,22,24,26],
  "Let H be a report about X with positive probability. Cross out counts outside H. Divide the remaining weights by their new sum. To find a conditional mean or variance, use this new distribution with the original count labels. The retained count need not follow a binomial distribution.",
  ["Remove the empty case","For ~X\\sim\\mathrm B(3,1/2)~, condition on at least one success. The remaining weights are 3, 3, 1 at 1, 2, 3. The conditional probability of two is ~3/7~ and the mean is ~(3+6+3)/7=12/7~."]);
ask("At least one registered","Four independent fair sensors give a count X of active sensors. Give the probability at least one is active, then the conditional probability exactly two are active given at least one.",
  keep,start(1,2,0),["15/16","2/5"],"Remove the single all-off pattern.",
  "Sixteen strings are equally likely and fifteen remain, so ~P(X\\ge1)=15/16~.",
  "Six of the retained strings have exactly two active. The conditional probability is ~6/15=2/5~.","ordered");
ask("A revised expected count","Let ~X\\sim\\mathrm B(4,1/2)~. Find ~E(X\\mid X\\ge1)~.",
  keep,start(1,2,0),"32/15","Use the remaining four labels and their weights.",
  "Removing zero leaves weights 4, 6, 4, 1 at counts 1 to 4.",
  "The new mean is ~(4+12+12+4)/15=32/15~. Removing zero changes the denominator.");
ask("A conditional variance","For ~X\\sim\\mathrm B(4,1/2)~, find the variance given at least one success.",
  keep,start(1,2,0),"176/225","Calculate both moments with denominator 15.",
  "The remaining weights at 1 to 4 are 4, 6, 4, 1. The mean is ~32/15~ and the second moment is ~(4+24+36+16)/15=16/3~.",
  "The variance is ~16/3-(32/15)^2=176/225~.");
ask("A lower-tail report","For ~X\\sim\\mathrm B(4,1/2)~, a report says at most one success. Give the conditional mean and variance.",
  keep,start(1,2,1),["4/5","4/25"],"Only counts zero and one remain.",
  "The weights at 0 and 1 are 1 and 4. The conditional mean is ~4/5~.",
  "The second moment is also ~4/5~. Subtract ~(4/5)^2~ to get ~4/25~.","ordered");
ask("Condition on a rarer tail","Let ~X\\sim\\mathrm B(4,1/4)~. Given ~X\\ge2~, find the probability of exactly two and the conditional mean.",
  keep,start(2,1,0),["54/67","148/67"],"The retained weights are proportional to the original point probabilities.",
  "The weights for 2, 3 and 4 are ~6(3^2)=54~, ~4(3)=12~ and 1. Their total is 67.",
  "The probability is ~54/67~. The mean is ~(2(54)+3(12)+4)/67=148/67~.","ordered");
ask("Intersect the two instructions","A binomial count has four trials with success chance ~1/4~. Given at least two successes, find the probability of fewer than four.",
  keep,start(2,1,0),"66/67","Include the counts that satisfy both instructions.",
  "The retained counts are 2, 3, 4 with weights 54, 12, 1. The joint event leaves 2 and 3.",
  "The conditional probability is ~(54+12)/(54+12+1)=66/67~.");
ask("A report with no spread","For ~X\\sim\\mathrm B(4,3/4)~, find the conditional mean and variance given ~X\\ge4~.",
  keep,start(4,3,0),[4,0],"Check how many possible values survive.",
  "Four is the largest possible count. The condition has positive probability and forces ~X=4~.",
  "The mean is 4. With only one possible count the variance is zero.","ordered");

section("Choose the correct trial",undefined,7,[28,29,30],
  "Identify the unit before choosing a formula. A total can have several allocations. A hidden source can be shared. A qualifying batch has its own success probability. A report changes the denominator.",
  ["An event at either level","Two independent fair trials make a batch. At least one success qualifies it, with chance ~1-1/4=3/4~. If two such batches are independent, exactly one qualifies with chance ~2(3/4)(1/4)=3/8~."]);
ask("Exit · a joint allocation","Independent counts A and B have distributions ~\\mathrm B(2,1/4)~ and ~\\mathrm B(2,3/4)~. Given a total of two, find the chance both successes came from B.",
  groupsLab,start(2,1,3),"81/118","Keep every allocation that produces the total.",
  "The weights on the total-two diagonal are ~9(9)=81~, ~6(6)=36~ and ~1(1)=1~.",
  "Both from B is the first of these routes. Divide 81 by ~81+36+1=118~.");
ask("Exit · a successful run","A fair choice of machine fixes the pass probability at ~1/4~ for A or ~3/4~ for B for three independent tests on that machine. Given three passes, find the probability of A.",
  mix,start(2,3,0),"1/28","Weight both all-pass routes by their prior chances.",
  "The joint chances of A and all passes, then B and all passes, are ~1/128~ and ~27/128~.",
  "Their ratio is 1 to 27, so the probability of A given three passes is ~1/28~.");
ask("Exit · no perfect batch","Four independent batches each contain three independent fair trials. A batch qualifies only if all three succeed. Find the probability that no batch qualifies.",
  batch,start(0,3,1),"2401/4096","A batch can fail to qualify in seven of eight equally likely ways.",
  "The chance of missing qualification in one batch is ~1-(1/2)^3=7/8~.",
  "Multiply for four batches to obtain ~(7/8)^4=2401/4096~.");

export const s1MixedBinomialDeck=assemble(advancedLessons.find(l=>l.id==="s1MixedBinomial")!,groups,cards,{model:mix,seed:start(2,0,0)},{
  hook:"Two factories have the same individual pass chance. Does choosing one machine for the whole run change the chance that everything fails?",
  objective:"Combine separate groups, condition on a total, distinguish shared and fresh choices and set up a binomial model for qualifying batches.",
  success:"I can name the trial, justify independence at that level and rebuild the distribution after a report.",
  codes:"9709 S1 · 5.4 Discrete random variables · Conditional counts",
  homework:"Independent A and B counts follow B(2, 1/4) and B(2, 3/4). Given exactly one success overall, find the chance it came from A. Three independent panels each need all three independent fair votes to qualify. Find the probability at least one qualifies. For X with distribution B(4, 1/2), find its mean given at least two successes.",
  examples,notes:[
    ["Totals","Sum products along the diagonal of feasible allocations."],
    ["Sources","Divide a selected allocation by the weight of the observed total."],
    ["Shared causes","For a shared choice mix distributions after conditioning on the choice."],
    ["Outer counts","Use the probability of a qualifying batch in the outer model."],
    ["Reports","Use the retained weights for both conditional moments."]
  ]
});
