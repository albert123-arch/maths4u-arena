import {advancedLessons} from "./public-advanced-lessons";
import type {S1BinomialModelsModel} from "./public-s1-binomial-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1BinomialModelsModel>();
const box="s1ReplaceTrial",order="s1PatternCount",board="s1Binostat",tail="s1TailBoundary",band="s1CountWindow";
const start=(...v:number[])=>[...v,0];


section("Decide what a success means",undefined,10,[1,3,4],
  "Let X count successes in n independent trials. Use ~X\\sim\\mathrm B(n,p)~ if n is fixed in advance and the same success probability p applies on every trial. Give every outcome exactly one label, success or failure. Compare the next success chance after two different first outcomes to look for dependence.",
  ["A sensor with three lights","Each of eight independent tests shows green, amber or red with probabilities 0.6, 0.3 and 0.1 respectively. Define success as a warning, amber or red. These outcomes are disjoint, so ~p=0.3+0.1=0.4~. With the same conditions on every test the warning count has distribution ~\\mathrm B(8,0.4)~."]);
ask("After the first draw","Two of six tickets are marked. Draw two uniformly without replacement. Give the probability the second is marked if the first was marked, then if the first was blank.",
  box,start(2,1,1),["1/5","2/5"],"Count the marked tickets among the five left.",
  "Removing a mark leaves one mark in five. Removing a blank leaves both marks in five.",
  "The probabilities ~1/5~ and ~2/5~ differ. Knowing the first result changes the chance on the second draw.","ordered");
ask("Restore the box","Three tickets out of six carry a star. Make four independent uniform draws with replacement. For the number of stars, give n and p in that order.",
  box,start(3,0,2),[4,"1/2"],"Each draw has the same six possibilities.",
  "There are exactly four trials. A star is a success, and the other tickets are failures.",
  "Return each ticket, so ~p=3/6=1/2~ at every draw. Hence ~X\\sim\\mathrm B(4,1/2)~.","ordered");
ask("Group several outcomes","Each of nine spins independently selects one of the letters in PLANET with equal chances. Count vowels, taking A and E as vowels. Give the two binomial parameters n and p.",
  box,start(2,0,0),[9,"1/3"],"Which letters count as a success?",
  "Each spin has six outcomes, two of which are successes. The other four form a single failure category.",
  "There are nine independent spins with unchanged ~p=2/6~. Thus the model is ~\\mathrm B(9,1/3)~.","ordered");
ask("Which counts fit?","Select every experiment in which the stated count has a binomial model.",
  box,start(2,0,1),"Six independent fair rolls, count sixes|Five independent shots at fixed p, count hits","Check the stopping rule as well as independence.",
  "The dice and the five shots each have a fixed number of independent trials with constant success chance.",
  "Drawing until a mark gives a waiting time. Two draws without replacement from mixed tickets change the remaining proportions.",
  ["Six independent fair rolls, count sixes","Draw with replacement until a mark, count draws","From two marks and four blanks take two without replacement, count marks","Five independent shots at fixed p, count hits"]);
ask("A batch effect","A single switch is set high or low with equal probability and left there. Each of four devices then passes independently given that setting, with chance 0.8 on high or 0.2 on low. Give the probability one specified device passes, then the probability the first two both pass.",
  box,start(3,0,0),["1/2","17/50"],"Condition on the switch once for the whole batch.",
  "A single device passes with probability ~0.5(0.8+0.2)=0.5~.",
  "Both pass with probability ~0.5(0.8^2+0.2^2)=0.34~. This exceeds ~0.5^2~, so the shared switch prevents independence.","ordered");

section("From one path to a count",undefined,11,[6,7,8,10],
  "Write S for success and F for failure. Any one specified string with r successes has probability ~p^r(1-p)^{n-r}~. The r successful positions can be chosen in ~\\binom nr~ ways. These strings are disjoint, so ~P(X=r)=\\binom nr p^r(1-p)^{n-r}~ for integer r from 0 to n.",
  ["Three hits in four attempts","With independent hit chance ~2/3~, HHMH has probability ~(2/3)^3(1/3)=8/81~. The miss could occupy any one of four positions. Exactly three hits therefore has probability ~4(8/81)=32/81~."]);
ask("Read a single string","Five independent packets each carry a badge with probability ~1/4~. Write S for a badge. Find the probability of SSFFF in this order.",
  order,start(2,1,0),"27/1024","Each of the five positions is already fixed.",
  "The first two packets each contribute ~1/4~. The other three each contribute ~3/4~.",
  "Multiply to get ~(1/4)^2(3/4)^3=27/1024~. No other order is included.");
ask("Count all badge patterns","Five independent packets each carry a badge with probability ~1/4~. How many patterns have exactly two badges, and what is their combined probability?",
  order,start(2,1,2),[10,"135/512"],"Choose two badge positions from five.",
  "There are ~\\binom52=10~ strings. Each has two successes and three failures.",
  "Their total is ~10(1/4)^2(3/4)^3=270/1024=135/512~.","ordered");
ask("Define success as a fault","A component passes independently with probability ~3/4~. Among five components, find the probability exactly one fails.",
  order,start(4,3,1),"405/1024","One failure means four passes.",
  "Choose the position of the failure in five ways. A specified string has probability ~(1/4)(3/4)^4~.",
  "The probability is ~5(1/4)(3/4)^4=405/1024~.");
ask("Compare adjacent counts","For ~X\\sim\\mathrm B(5,1/4)~, calculate ~P(X=2)/P(X=1)~. Give the exact ratio as a single number.",
  order,start(2,1,1),"2/3","Cancel the common powers before evaluating.",
  "The coefficient ratio is ~\\binom52/\\binom51=10/5=2~.",
  "Replacing one failure by a success multiplies the probability of each string by ~(1/4)/(3/4)=1/3~. The ratio is ~2/3~.");
ask("First and last positions","Five independent trials have success probability ~1/4~. Given exactly two successes, find the probability that the first and last trials were both successes.",
  order,start(2,1,4),"1/10","Under the condition all ten possible pairs of positions are equally likely.",
  "The denominator counts ~\\binom52=10~ strings. All have the same two successes and three failures.",
  "Only SFFFS meets the extra requirement. Its conditional probability is ~1/10~.");

section("Run the Binostat",undefined,10,[11,12,13,15],
  "A ball passes through six rows of gates. At each row it independently goes right with probability p or left with probability ~1-p~. The slot number X counts right turns. Drop one ball and trace it. Increase the batch size and compare the measured proportions with the theoretical bars. Use Drop again to compare different runs of the same size.",
  ["All left on a smaller board","A three-row board has right chance ~1/4~. Slot 0 requires three left turns. The chance is ~(3/4)^3=27/64~. For 64 independent balls the expected frequency is ~64(27/64)=27~, although a batch need not land exactly 27 there."]);
ask("Trace the final ball","On a six-row board with right chance ~1/2~, a ball turns right five times. Give the slot number and the theoretical probability of that slot.",
  board,start(2,2,1),[5,"3/32"],"Count the places for the single left turn.",
  "Five right turns put the ball in slot 5. There are six ways to place the left turn.",
  "Each path has probability ~1/64~. The exact slot probability is ~6/64=3/32~.","ordered");
ask("Check the centre","For six independent fair turns, find the number of paths ending in slot 3 and the exact probability of that slot.",
  board,start(2,3,2),[20,"5/16"],"Choose three of the six turns to go right.",
  "The number of routes is ~\\binom63=20~. Six fair choices produce ~2^6=64~ equally likely routes.",
  "The required probability is ~20/64=5/16~.","ordered");
ask("Measure the gap","A fair six-row board sends 25 out of 256 balls to slot 5. Give the observed fraction and its absolute difference from the theoretical probability.",
  board,start(2,2,1),["25/256","1/256"],"Express the exact probability with denominator 256.",
  "The observed proportion is ~25/256~. Theory gives ~\\binom65/64=6/64=24/256~.",
  "The gap is ~|25-24|/256=1/256~. Sampling variation can produce such a difference.","ordered");
ask("Tilt every gate","Each of six independent turns now goes right with probability ~1/4~. Find the probability of landing in slot 2.",
  board,start(1,2,3),"1215/4096","Two right turns leave four left turns.",
  "Each path contributes ~(1/4)^2(3/4)^4=81/4096~.",
  "There are ~\\binom62=15~ such paths. Their probability is ~15(81/4096)=1215/4096~.");
ask("Reflect the board","Board A has right probability ~1/4~ and board B has right probability ~3/4~. Both have six independent rows. Reflect every path ending in slot 1 on A by exchanging left and right. Give the new slot on B and its probability.",
  board,start(3,3,1),[5,"729/2048"],"One right and five left turns become five right and one left.",
  "After reflection the slot is ~6-1=5~. Each new right turn has the old left-turn probability.",
  "On B the probability is ~6(3/4)^5(1/4)=1458/4096=729/2048~.","ordered");

section("Read both tails",undefined,10,[16,17,19],
  "For an integer count, fewer than k stops at ~k-1~. More than k starts at ~k+1~. To find ~P(X\\ge k)~, subtract ~P(X\\le k-1)~ from one. For at least one, the excluded event consists of a single string of failures.",
  ["A backup link","Four independent links each work with probability 0.6. The system needs at least one working link. All four fail with probability ~0.4^4=0.0256~. The system works with probability ~1-0.0256=0.9744~."]);
ask("Up to two","For ~X\\sim\\mathrm B(5,1/4)~, find ~P(X\\le 2)~.",
  tail,start(2,1,0),"459/512","Include counts 0, 1 and 2.",
  "In units of ~1/1024~ the weights are ~3^5=243~, ~5(3^4)=405~ and ~10(3^3)=270~.",
  "Their sum is 918. Thus the probability is ~918/1024=459/512~.");
ask("Stop before two","Among five independent orders, each is delayed with probability ~1/4~. Find the probability that fewer than two are delayed.",
  tail,start(2,1,1),"81/128","A count of two is excluded.",
  "No delays has probability ~(3/4)^5~. One delay has probability ~5(1/4)(3/4)^4~.",
  "Add to get ~(243+405)/1024=81/128~.");
ask("At least two delays","There are five independent deliveries with delay probability ~1/4~ each. Find the probability of two or more delays.",
  tail,start(2,1,2),"47/128","The complement has zero or one delay.",
  "The excluded weight out of 1024 is ~3^5+5(3^4)=648~.",
  "Subtract this probability from one to get ~376/1024=47/128~.");
ask("A strict upper tail","A repair holds with probability ~3/4~ independently at each of five sites. Find the probability that it holds at more than three sites.",
  tail,start(3,3,3),"81/128","List the two admissible counts.",
  "The probabilities for four and five are ~5(3/4)^4(1/4)~ and ~(3/4)^5~.",
  "Adding gives ~(405+243)/1024=81/128~. The boundary count 3 is excluded.");
ask("An alarm at least once","Five independent scans each flag a parcel with probability ~1/4~. Calculate the probability of at least one flag.",
  tail,start(1,1,2),"781/1024","One flag or more is the complement of none.",
  "All scans must miss for the complementary event. This has probability ~(3/4)^5=243/1024~.",
  "Subtract to obtain ~1-243/1024=781/1024~.");

section("Build intervals from whole counts",undefined,12,[21,23,25,27],
  "Write the allowed integers before evaluating an interval. If the excluded values form shorter tails, subtract both tails from one. When a condition is given, first restrict to the allowed outcomes and then divide by the probability of that condition.",
  ["Open on one side","For ~Y\\sim\\mathrm B(4,1/2)~, the event ~1<Y\\le3~ includes 2 and 3. The five weights are 1, 4, 6, 4, 1 out of 16. Adding gives ~(6+4)/16=5/8~."]);
ask("Between two open ends","Let ~X\\sim\\mathrm B(6,1/2)~. Give ~P(1<X<5)~.",
  band,start(1,5,3),"25/32","Only three integers remain.",
  "The counts are 2, 3 and 4. Their weights are ~\\binom62=15~, ~\\binom63=20~ and ~\\binom64=15~.",
  "Divide by ~2^6~ to get ~50/64=25/32~.");
ask("Leave one end closed","Six independent fair trials give a success count X. Find ~P(1\\le X<5)~.",
  band,start(1,5,2),"7/8","Add the weight at 1 but leave out 5.",
  "The allowed counts 1 through 4 have weights 6, 15, 20 and 15.",
  "The probability is ~56/64=7/8~.");
ask("Distance from the centre","A fair coin is tossed independently six times. X counts heads. Find ~P(|X-3|\\ge2)~.",
  band,start(2,4,0),"7/32","The complement lies strictly within two of 3.",
  "The excluded counts 2, 3 and 4 have combined weight ~15+20+15=50~ out of 64.",
  "The two outer tails contain 0, 1, 5 and 6. They have probability ~1-50/64=7/32~.");
ask("A non-integer interval","Let ~X\\sim\\mathrm B(6,1/2)~. Give the smallest and largest possible counts satisfying ~1.8<X\\le4.2~, then give the probability of that event.",
  band,start(2,4,0),[2,4,"25/32"],"Which integer comes immediately after 1.8?",
  "The smallest integer above 1.8 is 2. The greatest at most 4.2 is 4.",
  "Include 2, 3 and 4, which contribute ~(15+20+15)/64=25/32~.","ordered");
ask("Restrict a report","For six independent fair spins, X counts wins. Given that the report says ~1<X<5~, what is the probability of exactly three wins?",
  band,start(1,5,3),"2/5","Take the ratio of the central weight to the retained total.",
  "The condition leaves 15, 20 and 15 strings at 2, 3 and 4. Their total is 50.",
  "Twenty of those give three wins. The conditional probability is ~20/50=2/5~.");
ask("An impossible request","A score X counts successes in six independent fair trials. A display lights if ~3<X<4~. Give the probability it lights, then the probability if both limits are included.",
  band,start(3,4,3),[0,"35/64"],"The first interval contains no integer.",
  "Strictly between 3 and 4 there are no possible counts, so the first probability is zero.",
  "The closed interval contains 3 and 4. Their weights give ~(20+15)/64=35/64~.","ordered");
ask("Design a symmetric band","For ~X\\sim\\mathrm B(6,1/2)~, find the least non-negative integer d such that ~P(|X-3|\\le d)\\ge0.85~. Give d and the actual probability.",
  band,start(1,5,0),[2,"31/32"],"Compare the bands of radius one and two.",
  "Radius 1 captures only ~50/64=0.78125~. Every smaller band captures at most this much.",
  "Radius 2 excludes only 0 and 6. It gives ~62/64=31/32~, so the least d is 2.","ordered");

section("Check the model and event",undefined,7,[28,29,30],
  "Define a trial, justify constant probability and independence, and state which count you want. Distinguish a named path from a set of paths. Check that the probability plus its complement equals one.",
  ["Does a count fix the order?","For three independent attempts with a fixed hit probability strictly between 0 and 1, suppose there is exactly one hit. HMM, MHM and MMH have equal probability. Only one ends with H, so the conditional probability is ~1/3~."]);
ask("Exit · a colour count","A spinner has six equal sectors, two violet and four gold. It is spun independently four times. Give the probability of exactly two violet results.",
  box,start(2,0,1),"8/27","Use four independent trials with violet probability one third.",
  "Each string with two violet results has probability ~(1/3)^2(2/3)^2=4/81~.",
  "Choose the two violet positions in six ways to obtain ~24/81=8/27~.");
ask("Exit · a fixed prefix","Five independent trials each succeed with probability ~3/4~. Find the probability that the first two fail and the remaining three succeed, then the probability of exactly two failures anywhere.",
  order,start(3,3,2),["27/1024","135/512"],"First multiply along one path, then count all admissible paths.",
  "FFSSS has probability ~(1/4)^2(3/4)^3=27/1024~.",
  "Choose any two failure positions in ~\\binom52=10~ ways. The count probability is ~270/1024=135/512~.","ordered");
ask("Exit · a conditional interval","A fair coin is tossed independently six times. Given at least two heads, find the probability of fewer than five heads.",
  band,start(2,5,2),"50/57","The denominator includes counts from 2 up to 6.",
  "Remove the strings with zero or one head. There are ~64-1-6=57~ retained strings.",
  "The joint event contains 2, 3 or 4 heads, giving ~15+20+15=50~ strings. Divide to get ~50/57~.");

export const s1BinomialModelsDeck=assemble(advancedLessons.find(l=>l.id==="s1BinomialModels")!,groups,cards,{model:board,seed:start(2,0,1)},{
  hook:"Which slot will catch the most balls? Follow a single path through six rows, then compare it with the landings of a whole batch.",
  objective:"Justify a binomial model and calculate probabilities for a specified path, an exact count, a tail and an interval.",
  success:"I can explain the combination factor, select the right endpoints and distinguish a predicted chance from an observed fraction.",
  codes:"9709 S1 · 5.4 Discrete random variables · Binomial probabilities",
  homework:"A fair die is rolled independently four times. Count multiples of 3. Find the probability of exactly one. For five independent switches with fault probability 0.2 each, find the chance of at least two faults. For six independent fair tosses, given the number of heads is even, find the chance of exactly two heads.",
  examples,notes:[
    ["Model","Fix the trial count. Check independence and a constant chance for the same definition of success."],
    ["Orders","Multiply for one path. Count disjoint paths for a total."],
    ["Binostat","The slot number counts right turns. Simulated frequencies vary between runs."],
    ["Tails","Write the first or last admissible integer before taking a complement."],
    ["Windows","For conditional probabilities divide by the mass of the retained set."]
  ]
});
