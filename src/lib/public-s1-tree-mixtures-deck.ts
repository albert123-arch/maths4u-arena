import {advancedLessons} from "./public-advanced-lessons";
import type {S1TreeMixturesModel} from "./public-s1-tree-mixtures-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1TreeMixturesModel>();
const tree="s1SourceTree",update="s1SourceUpdate",scale="s1MixtureScale",shared="s1SharedSource",retry="s1SecondChance";
const start=(...v:number[])=>[...v,0];


section("Weight every route",undefined,10,[1,2,4],
  "Choose exactly one source, A or B. The branches from each node sum to one. A second branch is conditional on the source already chosen. Multiply along a route to obtain a joint probability. Add disjoint routes to the same outcome. For success S, ~P(S)=P(A)P(S\\mid A)+P(B)P(S\\mid B)~.",
  ["A delivery tree","A third of the orders use rail and the rest use road. The on-time rates are ~9/10~ and ~3/5~ respectively. The rail contribution is ~(1/3)(9/10)=3/10~. The road contribution is ~(2/3)(3/5)=2/5~. Together they give ~7/10~ on time."]);
ask("Follow two routes","A craft shop buys ~2/5~ of its beads from A and the rest from B. The polished proportions are ~4/5~ in A and ~1/5~ in B. For a random bead give the probabilities of A and polished, then B and polished.",
  tree,start(2,4,1),["8/25","3/25"],"Find the B share before following either polishing branch.",
  "The A route has probability ~(2/5)(4/5)=8/25~.",
  "The B share is ~1-2/5=3/5~, so the B route has probability ~(3/5)(1/5)=3/25~.","ordered");
ask("Combine the polished beads","A supplies ~2/5~ of a batch, B the rest. The polished fractions are ~4/5~ for A and ~1/5~ for B. Find the probability a random bead is polished, then the probability it is unpolished.",
  tree,start(2,4,1),["11/25","14/25"],"A polished bead can come from either supplier.",
  "Add the two polished paths to obtain ~(2/5)(4/5)+(3/5)(1/5)=11/25~.",
  "The complement is ~14/25~. The unpolished paths confirm this with ~2/25+12/25=14/25~.","ordered");
ask("No success from one route","A sorter sends ~3/5~ of items to A and the others to B. None from A passes inspection. At B the pass rate is ~4/5~. Find the probability that a random item passes.",
  tree,start(3,0,4),"8/25","Only one source can supply a pass.",
  "The A route contributes ~(3/5)\\times0=0~. The B route starts with probability ~2/5~.",
  "Multiply by its pass chance to obtain ~(2/5)(4/5)=8/25~.");
ask("The error in an average","A supplies ~4/5~ of a mixture and B supplies the rest. Their success rates are ~4/5~ and ~2/5~ respectively. By how much does the correct success probability exceed the unweighted mean of the two rates?",
  tree,start(4,4,2),"3/25","First calculate the weighted and unweighted values separately.",
  "The weighted success rate is ~(4/5)(4/5)+(1/5)(2/5)=18/25~.",
  "The unweighted mean is ~(4/5+2/5)/2=3/5~. Subtract to get ~18/25-15/25=3/25~.");
ask("Check a missing leaf","A route starts at A with probability ~1/5~, otherwise at B. Success rates at A and B are ~3/5~ and ~2/5~. Find the probability of starting at B and failing, then the sum of all four terminal probabilities.",
  tree,start(1,3,2),["12/25",1],"Complement the success chance at B before multiplying.",
  "B has share ~4/5~ and the failure chance there is ~3/5~, giving ~12/25~.",
  "AS, AF, BS and BF have weights ~3,2,8,12~ out of 25. These add to 25 so the total is one.","ordered");

section("Update after observing an outcome",undefined,11,[6,7,8,10],
  "After observing S, restrict attention to all paths ending in S. The fraction from A is ~P(A\\mid S)=P(A\\cap S)/P(S)~ when ~P(S)>0~. The numerator is one complete path. The denominator includes successes through every source. A grid of equal probability units makes the change of denominator visible.",
  ["Coloured envelopes","A supplies 25 of 100 envelopes and B the rest. A has 10 gold and B has 15 gold. Among the 25 gold envelopes, 10 are from A, so ~P(A\\mid\\text{gold})=10/25=2/5~. Before observing colour, A had probability ~1/4~."]);
ask("Source of a marked ticket","A supplies 20% of tickets and B the rest. Among A tickets 70% are marked, compared with 10% in B. A random ticket is marked. Find the probability it came from A.",
  update,start(2,7,1),"7/11","Model a hundred equally likely units.",
  "A contributes ~20(0.7)=14~ marked units and B contributes ~80(0.1)=8~.",
  "Restrict to the 22 marked units. The required probability is ~14/22=7/11~.");
ask("Use the unmarked group","Twenty percent of tickets are from A and the rest from B. Marking rates are 70% in A and 10% in B. A random ticket is unmarked. Find the probability it is from A.",
  update,start(2,7,1),"1/13","Use the two failure rates.",
  "Out of 100 probability units, ~20(0.3)=6~ are unmarked from A and ~80(0.9)=72~ unmarked from B.",
  "Divide by the unmarked total to get ~6/(6+72)=1/13~.");
ask("Rare source, strong signal","A makes 10% of a factory's products and B the rest. A tag appears on 90% of A products and 10% of B products. For a random product give the probability of a tag and the probability of A given a tag.",
  update,start(1,9,1),["9/50","1/2"],"A high tagging rate applies to a small source.",
  "In 100 units, A supplies 9 tagged units and B also supplies 9. The probability of a tag is ~18/100=9/50~.",
  "Of the 18 tagged units, 9 are from A, so the reverse conditional is ~9/18=1/2~.","ordered");
ask("No information gained","A accounts for 30% of orders, the rest coming from B. The confirmation rate is 60% in both groups. Find the probability an order came from A given confirmation, then given no confirmation.",
  update,start(3,6,6),["3/10","3/10"],"The signal is equally common in both groups.",
  "In 100 units there are 60 confirmations, with 18 in A. Therefore ~P(A\\mid S)=18/60=3/10~.",
  "A contributes 12 of the 40 unconfirmed units. This gives ~12/40=3/10~ too. The source share stays unchanged.","ordered");
ask("Can the update be made?","A supplies 40% of items and B 60%. Neither source ever produces a striped item. Select every valid statement for a random item.",
  update,start(4,0,0),"The probability of stripes is zero.|The source given stripes cannot be determined by the conditional ratio.|Given no stripes the A share is 40%.","Check the denominator for each observation.",
  "No route reaches stripes, so the stripe probability is zero. The ratio for A given stripes would divide zero by zero.",
  "Every item is unstriped. Restricting to that certain event leaves the original 40% share from A.",
  ["The probability of stripes is zero.","The source given stripes cannot be determined by the conditional ratio.","Given no stripes the A share is 40%.","The probability of A given stripes is zero."]);

section("Solve for an unknown weight or rate",undefined,10,[11,12,13,15],
  "Write ~x~ for the share from A and ~1-x~ for the rest. If the success rates are ~a,b~, the total is ~ax+b(1-x)~. It must lie between the two rates. Recover an unknown by solving this equation, checking the interval from zero to one and substituting the answer back.",
  ["Two workshops","Pass rates are 90% in A and 50% in B. Overall 74% pass. Solve ~0.9x+0.5(1-x)=0.74~, giving ~0.4x=0.24~ and ~x=0.6~. The check is ~0.54+0.20=0.74~."]);
ask("Find the source share","Source A has success rate 80% and B has 30%. The combined success rate is 45%. What fraction comes from A?",
  scale,start(2,0,0),"3/10","Each unit shifted from B to A increases the rate by 0.5 times that unit.",
  "Let the A share be ~x~. Then ~0.8x+0.3(1-x)=0.45~, so ~0.5x=0.15~.",
  "This gives ~x=3/10~. The contributions are ~0.24+0.21=0.45~.");
ask("A lower rate in A","The rates of a smooth finish are 20% from A and 70% from B. Half of all surfaces are smooth. Find the share from A.",
  scale,start(5,1,1),"2/5","Increasing the share from A now lowers the overall rate.",
  "Set ~0.2x+0.7(1-x)=0.5~. Simplify to ~0.7-0.5x=0.5~.",
  "Hence ~x=0.4=2/5~. Substitution gives ~0.08+0.42=0.50~.");
ask("Recover the second branch","A accounts for 60% of production with an 80% pass rate. The rest comes from B. The combined pass rate is 60%. Find B's pass probability.",
  scale,start(6,0,2),"3/10","The B contribution is its share times the missing rate.",
  "A supplies ~0.6(0.8)=0.48~ of the total as passes. If B passes with probability ~b~, then ~0.48+0.4b=0.60~.",
  "Solve to get ~b=0.12/0.4=3/10~. Both contributions sum to the stated total.");
ask("Check the range","Two sources have success rates 80% and 30%. Which overall rates could a mixture of these sources achieve, allowing either source to have zero share? Select all possible rates.",
  scale,start(9,0,4),"30%|47%|80%","Look at the two endpoints of the mixture line.",
  "Writing ~0.3+0.5x~ with ~0\\le x\\le1~ gives every total from 30% to 80% inclusive.",
  "The rates 30%, 47% and 80% are possible. A rate of 90% exceeds both endpoints.",["30%","47%","80%","90%"]);
ask("When the line is flat","A and B each have a 60% success rate. If the combined rate is 60%, what can be inferred about the A share?",
  scale,start(5,2,2),"Every share from zero to one works.","Expand the mixture equation.",
  "For share ~x~, the combined rate is ~0.6x+0.6(1-x)=0.6~. The coefficient of ~x~ cancels.",
  "The observation gives no unique share. Every ~x~ in the interval from zero to one produces the same total.",
  ["The share must be 1/2.","The share must be 3/5.","Every share from zero to one works.","No share works."]);

section("Choose the source once or twice",undefined,10,[16,17,19],
  "Two trials can be independent given the source and dependent when the source is hidden. If one source is kept for both, square its success rate before weighting. If a fresh source is selected independently each time, the two trials use independent mixtures. Then square the overall success probability.",
  ["Two pots","Choose a pot uniformly. One gives red with probability ~3/4~, the other with probability ~1/4~. Draw twice independently within the chosen pot. Both red has probability ~((3/4)^2+(1/4)^2)/2=5/16~. With a fresh independent pot choice for each draw the result is ~(1/2)^2=1/4~."]);
ask("Keep one machine","Choose A with probability ~2/5~ and B otherwise. Success rates are ~4/5~ and ~1/5~. Test twice independently given the chosen machine, keeping it for both. Find the probability of two successes.",
  shared,start(2,4,1),"7/25","Each path includes its source choice just once.",
  "The A route has probability ~(2/5)(4/5)^2=32/125~. The B route has probability ~(3/5)(1/5)^2=3/125~.",
  "Add to obtain ~35/125=7/25~.");
ask("Choose again","Before each of two independent tests select A with probability ~2/5~ and B otherwise. Their success rates are ~4/5~ and ~1/5~. Find the probability both tests succeed.",
  shared,start(2,4,1),"121/625","Find one overall success probability, then combine independent repetitions.",
  "Each test succeeds with probability ~(2/5)(4/5)+(3/5)(1/5)=11/25~.",
  "Fresh independent choices give ~(11/25)^2=121/625~ for two successes.");
ask("Measure the gap","A is chosen with probability ~2/5~, B otherwise. Success rates are ~4/5~ and ~1/5~. With trials independent given the source, how much larger is the chance of two successes using one source choice than using two independent source choices?",
  shared,start(2,4,1),"54/625","Use a common denominator after computing both models.",
  "One shared source gives ~(2/5)(4/5)^2+(3/5)(1/5)^2=7/25=175/625~.",
  "Two independent choices give ~(11/25)^2=121/625~. The difference is ~54/625~.");
ask("A first success is evidence","One machine is chosen for two tests, A with probability ~2/5~, B otherwise. Its tests are independent given the machine, with success rates ~4/5~ for A and ~1/5~ for B. Given that test one succeeds, find the chance test two succeeds.",
  shared,start(2,4,1),"7/11","Divide the probability of two successes by the probability of the first success.",
  "Two successes have probability ~(2/5)(4/5)^2+(3/5)(1/5)^2=7/25~. The first success has probability ~11/25~.",
  "The conditional probability is ~(7/25)/(11/25)=7/11~. A success makes the higher-rate source more likely.");
ask("Equalise the sources","A is chosen with probability ~1/5~ and B otherwise. Both have success probability ~3/5~. Given the source, attempts are independent. Give the probabilities of two successes using a shared choice and using independent fresh choices.",
  shared,start(1,3,3),["9/25","9/25"],"The source label now makes no difference to the success rate.",
  "For one choice the result is ~(1/5)(3/5)^2+(4/5)(3/5)^2=9/25~.",
  "A fresh choice still gives a single-trial chance ~3/5~, so two successes again have probability ~9/25~.","ordered");

section("A third stage only when needed",undefined,12,[21,22,24,26],
  "A successful first attempt ends the experiment. A failed attempt leads to a retry with its own conditional chance. Keep the short pass routes alongside the longer retry routes. To work backwards from a final pass, divide the relevant pass paths by all the pass paths.",
  ["An extra check","An item passes immediately with probability ~3/4~. If it fails, a second check passes it with probability ~2/3~. Immediate and rescued passes are disjoint, giving ~3/4+(1/4)(2/3)=11/12~. Among passes the share rescued is ~(1/6)/(11/12)=2/11~."]);
ask("Pass at the second check","A handles ~2/5~ of orders and B the rest. First pass rates are ~4/5~ in A and ~2/5~ in B. Each first failure gets one retry with pass chance ~3/5~. Find the probability of using B and passing on the retry.",
  retry,start(2,0,3),"27/125","Follow B, first failure, retry pass.",
  "B handles ~3/5~. A B order fails initially with probability ~1-2/5=3/5~.",
  "Multiply by the conditional retry success chance to get ~(3/5)(3/5)(3/5)=27/125~.");
ask("All successful routes","A handles ~2/5~ of items and B the rest. First pass rates are ~4/5~ and ~2/5~. Only first failures retry, passing with probability ~3/5~. Give the probability of an immediate pass and then the probability of a final pass.",
  retry,start(2,0,3),["14/25","103/125"],"Use the total first failure chance to find the extra pass paths.",
  "Immediate passes have probability ~(2/5)(4/5)+(3/5)(2/5)=14/25~.",
  "Failures have probability ~11/25~. The retry adds ~(11/25)(3/5)=33/125~. The total is ~70/125+33/125=103/125~.","ordered");
ask("Among the final passes","A processes ~2/5~ of items, B the rest. First pass rates are ~4/5~ and ~2/5~. Only failures receive one retry, successful with probability ~3/5~. Given a final pass, find the probability that a retry was needed.",
  retry,start(2,0,3),"33/103","Include immediate passes in the denominator.",
  "First passes contribute ~(2/5)(4/5)+(3/5)(2/5)=14/25~. Rescued items contribute ~(11/25)(3/5)=33/125~.",
  "The required fraction of the successful group is ~(33/125)/(103/125)=33/103~.");
ask("Which source supplied a pass?","A receives ~2/5~ of items and B the rest. They pass first time with probabilities ~4/5~ and ~2/5~. First failures retry once with pass chance ~3/5~. Given a final pass, find the probability of A.",
  retry,start(2,0,3),"46/103","The numerator now includes both A pass routes.",
  "A passes contribute ~(2/5)(4/5)+(2/5)(1/5)(3/5)=46/125~.",
  "B passes contribute ~(3/5)(2/5)+(3/5)(3/5)(3/5)=57/125~. Divide the A weight by the total to get ~46/103~.");
ask("The last failure","A handles ~2/5~ of cases and B the rest. The first pass probabilities are ~4/5~ and ~2/5~. A single retry after failure succeeds with probability ~3/5~. Find the probability of failing both attempts.",
  retry,start(2,0,3),"22/125","A final failure must pass through the first failure node.",
  "First failures have probability ~(2/5)(1/5)+(3/5)(3/5)=11/25~.",
  "The chance of then failing is ~2/5~, giving ~(11/25)(2/5)=22/125~.");
ask("Recover a retry rate","A handles ~2/5~ of tests, B the rest. Their immediate pass rates are ~4/5~ and ~2/5~. Only failures retry once. The final pass probability is ~92/125~. Find the common conditional pass probability on a retry.",
  retry,start(2,0,1),"2/5","Subtract the immediate passes before dividing by the chance of needing a retry.",
  "Immediate passes contribute ~14/25=70/125~. Thus the retry contributes ~22/125~ and the chance of reaching it is ~11/25~.",
  "Solve ~(11/25)r=22/125~. This gives ~r=2/5~, a valid rate producing ~92/125~.");
ask("A common retry factor","The source shares are ~2/5~ for A and ~3/5~ for B. Initial pass probabilities are ~4/5~ and ~2/5~. First failures retry once and each succeeds with the same positive probability. Given success on the retry, find the probability of source B.",
  retry,start(2,0,4),"9/11","The retry probability cancels from the two contributions.",
  "A first failures have weight ~2/25~, B first failures ~9/25~. Each is multiplied by the same retry rate ~r>0~.",
  "Divide the B contribution by both contributions to obtain ~9r/(2r+9r)=9/11~.");

section("Exit check",undefined,7,[28,29,30],
  "Before multiplying, mark every random choice, including how often the source is selected. To reverse a condition, list all paths consistent with the observation. For an inverse problem, test the answer in the original mixture and check the branch is a valid probability.",
  ["A source check","Source A has share ~1/4~ and success rate ~3/5~. Source B has rate ~1/5~. The overall success probability is ~3/20+3/20=3/10~. The successes split equally, so the A share among successes is ~1/2~."]);
ask("A reverse shipment","A supplies 30% of parcels and B the rest. Fast delivery rates are 80% and 20% respectively. Give the overall probability of fast delivery and the probability of A given fast delivery.",
  update,start(3,8,2),["19/50","12/19"],"Count fast deliveries separately in the two groups.",
  "Per 100 units, ~30(0.8)=24~ are fast from A and ~70(0.2)=14~ from B. This gives ~38/100=19/50~.",
  "Within the fast group A has share ~24/38=12/19~.","ordered");
ask("Recover the shipment mix","Two sources have pass rates 90% for A and 10% for B. A mixture gives a 34% rate. Find the exact A share.",
  scale,start(4,3,5),"3/10","The change above the B-only rate is proportional to the share from A.",
  "Set ~0.9x+0.1(1-x)=0.34~. Then ~0.8x=0.24~.",
  "This gives ~x=3/10~. Check that ~0.9(0.3)+0.1(0.7)=0.34~.");
ask("One choice, two observations","Choose A with probability ~3/5~, otherwise B. Their success rates are ~2/5~ and ~3/5~ respectively. Use the chosen source for two conditionally independent attempts. Find the probability of two successes, then the probability of A given both successes.",
  shared,start(3,2,3),["6/25","2/5"],"Weight each squared rate once.",
  "A contributes ~(3/5)(2/5)^2=12/125~ and B contributes ~(2/5)(3/5)^2=18/125~. Together they give ~30/125=6/25~.",
  "The A share within these paths is ~12/30=2/5~.","ordered");

export const s1TreeMixturesDeck=assemble(advancedLessons.find(l=>l.id==="s1TreeMixtures")!,groups,cards,{model:update,seed:start(1,9,1)},{
  hook:"Only one item in ten comes from A. How could A still supply half of the marked items?",
  objective:"Calculate total probabilities through a tree, reverse an observed condition and model repeated tests with or without a shared source.",
  success:"I can identify all routes to the observation, recover a missing rate and explain when the source choice creates dependence.",
  codes:"9709 S1 · 5.3 Probability · Trees and mixtures",
  homework:"A supplies 40% of parts. The rest come from B. Blue rates are 70% and 20% respectively. Find the A share among blue parts. Using those same shares and rates, choose one source and take two independent parts given that source. Find the probability of two blue parts. If 60% of items pass immediately and half the failures pass on one retry, find the fraction of final passes needing that retry.",
  examples,notes:[
    ["Paths","Multiply conditional factors along a path. The outgoing probabilities at each node sum to one."],
    ["Observation","Use all paths consistent with the observation as the denominator."],
    ["Mixtures","An overall rate lies between the source rates."],
    ["Shared source","Square the rate within each group before weighting two conditional successes."],
    ["Stopping","Include immediate passes and retry passes once each."]
  ]
});
