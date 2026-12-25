import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expected-frequency";

const tally="s9ExpectedTally",trend="s9RunningFraction";
const die=(n:number,r=1)=>[n,r,4,5,6,0,0],dice=(n:number,r=1)=>[n,r,1,5,6,0,0],spin=(n:number,r=1)=>[n,r,2,5,6,0,0],bag=(n:number,r=1)=>[n,r,3,5,6,1,0];
section("From a chance to a count",reader,12,[1,3,6,8,10],
  "Multiply probability by the number of trials for an expected frequency. The observed count comes from a real or simulated run. Divide it by the number of trials for the relative frequency. Keep counts and proportions in different columns.",
  ["Compare like with like","A detector flashes on 35% of tests. In 80 tests expect ~0.35\\times80=28~ flashes. With 32 flashes, the observed proportion is ~32/80=0.4~. The count is 4 high and the proportion is 0.05 above the model."]);
ask("Predict a single face","Before rolling a fair die 12 times, predict the expected count of ones. Record the count for each other face too.",tally,[12,1,6,0,0],2,
  "Every face has the same chance.","Share the 12 rolls equally among six faces.","The expected count of each face is 12 ÷ 6 = 2.");
ask("Start a tally","Use the one-spot experiment at run 1. How many ones appear in its first 12 rolls?",trend,die(12),1,
  "Read the hits beside the total.","Each roll of a one adds one hit.","The counter records one hit from 12 rolls.");
ask("A count below target","A different group sees 3 ones in 30 rolls. How far below the expected count is this?",tally,[30,1,6,3,0],2,
  "Compare counts, not proportions.","The expected count is 30 ÷ 6 = 5.","The shortfall is 5 − 3 = 2.");
ask("Observed share","A tile lands marked side up 21 times in 60 drops. Find the relative frequency as a decimal.",tally,[60,1,2,21,0],0.35,
  "Use the actual number of successes.","The denominator counts every drop.","21 ÷ 60 = 0.35.");
ask("Turn a share back into a tally","A game records a success rate of exactly 0.425 over 80 turns. How many turns were successes?",tally,[80,2,5,0,0],34,
  "Reverse the division by the total.","Multiply the reported share by 80.","0.425 × 80 = 34 successes.");
ask("A fractional expectation","A fair eight-sector wheel has three winning sectors. Find the expected number of wins in 30 spins without rounding.",tally,[30,3,8,0,0],11.25,
  "An average count can lie between whole numbers.","The chance of winning is 3/8 on each spin.","30 × 3/8 = 11.25. A particular run must give a whole number.");
ask("Pool two samples","Two students try the same game. One wins 9 of 20, the other 15 of 60. What fraction of all turns are wins? Give a decimal.",tally,[80,3,8,24,0],0.3,
  "Add the counts before dividing.","There are 24 wins from 80 turns.","24 ÷ 80 = 0.3. The two percentages have unequal weights.");
ask("Extend a run","Use the one-spot experiment, run 1. Extend from 12 to 60 trials. How many extra ones occur?",trend,die(12),7,
  "Record both totals in the same run.","The first 12 have one hit. The first 60 have eight.","The last 48 rolls contribute 8 − 1 = 7.");
ask("Compare proportions","One-spot run 1 has 1 hit at 12 rolls and 8 at 60 rolls. Which proportion is closer to the theoretical probability?",trend,die(60),"8 out of 60",
  "Express all three with denominator 60.","The model is 10/60. The first fraction is 5/60.","The gap drops from 5/60 to 2/60.",["1 out of 12","8 out of 60","Equal gaps"]);
ask("Test a claim with a counterexample","A student claims that every extension brings the fraction closer. Compare 12 and 60 rolls in one-spot run 2. Which observation settles the claim?",trend,die(12,2),"An exact match becomes a miss",
  "Does the fraction start at 1/6?","At 12 rolls the count is 2. At 60 rolls it is 12.","The first rate equals 1/6 and the second is 1/5. One counterexample defeats the word every.",["An exact match becomes a miss","Both fractions equal 1/6","A larger count proves the claim"]);

section("Read the running proportion",reader,9,[11,13,14,16],
  "At trial n (counting from 1) the graph uses every result up to and including n. A point at height 0.4 means four tenths of the trials so far were hits. To investigate a claim, predict a value, collect evidence and compare the two.",
  ["A moving denominator","At 15 trials, 6 hits give ~6/15=0.4~. A further hit moves the graph to ~7/16=0.4375~. A miss instead would move it to ~6/16=0.375~."]);
ask("A graph coordinate","Read the blue-token experiment at 40 draws in run 1. What is the height of the solid graph at that point?",trend,bag(40),0.35,
  "Read blue hits over all draws.","There are 14 blue hits so far.","14 ÷ 40 = 0.35.");
ask("Project from evidence","Use only the observed blue rate of 14 in 40 to predict the count in a fresh batch of 180 draws.",trend,bag(40),63,
  "Use the experimental fraction for this estimate.","The observed rate is 0.35.","0.35 × 180 = 63. A model based on equal colours would predict 90.");
ask("Compare two readings","In blue-token run 1, compare the graph at 20 and 100 draws. By how much does the blue proportion increase?",trend,bag(100),0.03,
  "Convert each count into a fraction of its own total.","The two readings are 8/20 and 43/100.","0.43 − 0.4 = 0.03.");
ask("Between checkpoints","Blue-token run 1 shows 14 hits after 40 draws and 43 after 100. How many hits occurred on draws 41 to 100 inclusive?",trend,bag(100),29,
  "The second total includes the first.","Remove the hits already counted at 40.","43 − 14 = 29.");
ask("Design a fair test","A folded card might land crease up more often than down. Make a prediction, then choose the most useful plan to check it.",tally,[100,1,2,0,0],"Use a fixed drop height and record all 100 drops",
  "Avoid selecting results after seeing them.","Decide in advance how to drop, classify and record the card.","A fixed method and a prearranged total allow the prediction to be challenged.",["Stop at the first crease-up result","Use a fixed drop height and record all 100 drops","Count only the best round"]);
ask("Convince a partner","A class saw 7 crease-up landings in 10 drops and 51 in a separate 100. Use both batches. How many more hits than a half-chance model predicts were recorded?",tally,[110,1,2,58,0],3,
  "Combine the totals and test the prediction.","Half of 110 is 55. There were 58 hits.","The excess is 3. It is weak evidence for a strong preference, so repeat the test.");

section("Build a quarter-chance event",reader,11,[17,19,21,22,23],
  "Roll a red die and a white die. Each ordered pair has the same chance. Choose a range of sums containing a quarter of the cells, then predict and compare counts for two sizes of experiment. Try to find a second range that works.",
  ["A different target","A sum of 10 occurs at (4, 6), (5, 5) and (6, 4). That makes ~3/36=1/12~. In 84 rolls we expect 7 such sums."]);
ask("Choose the target size","Two independent fair dice are rolled. How many equally likely ordered pairs must be marked to make the probability exactly one quarter?",trend,dice(12),9,
  "Count the rows and columns.","There are 6 × 6 = 36 equal cells.","One quarter of 36 is 9.");
ask("Two routes to the target","A student chooses totals 8 or 9. Use the sum grid to decide if this also gives a quarter chance.",trend,[12,1,1,8,9,0,0],"Yes, five cells plus four",
  "List the first die values that work.","For 8 they are 2 through 6. For 9 they are 3 through 6.","The two totals use 5 + 4 = 9 distinct cells out of 36.",["No, two sums out of eleven","Yes, five cells plus four","No, six cells plus five"]);
ask("Count the short diagonal","For a new game mark all pairs giving a total of 5. How many cells are on that diagonal?",trend,[12,1,1,5,5,0,0],4,
  "The red die can start at 1.","The pairs are (1, 4), (2, 3), (3, 2) and (4, 1).","Four ordered pairs work.");
ask("Complete the event","Now win on a sum of 5 or 6. Give the winning probability as a fraction in simplest form.",trend,dice(12),"1/4",
  "Add disjoint diagonals.","There are four ways to make 5 and five ways to make 6.","9/36 reduces to 1/4.","reduced");
ask("Predict before rolling","For wins on 5 or 6, predict how many wins to expect from 120 pairs of rolls.",trend,dice(12),30,
  "The model uses 9 cells of 36.","Each roll of the pair has probability 1/4 of winning.","120 × 1/4 = 30.");
ask("Test the rule","Set the sum endpoints to 5 and 6. Simulate 120 pairs using run 1. By how many wins does the observed count exceed the expectation?",trend,dice(120),4,
  "Read the hit counter as a count.","The simulation gives 34 wins against the prediction of 30.","The excess is 34 − 30 = 4.");
ask("A second sample","For totals 5 or 6, run 3 has 140 wins in 600 trials. Which run has a smaller absolute gap in proportion from a quarter, this one or 34 in 120?",trend,dice(600,3),"140 in 600",
  "Compare the gaps using a common total.","The first rate scales to 170/600, while the model gives 150/600.","The gaps are 10/600 and 20/600. The rate 140/600 is closer despite a larger count error.",["140 in 600","34 in 120","Both are equally close"]);

section("Make and test a spinner",reader,14,[24,26,27,29,31,33],
  "Draw an equilateral triangle ABC. Mark its centre where the medians meet. Place a freely turning pointer there. Score the nearest corner direction, spinning again on a boundary. The model assumes a uniformly random direction.",
  ["Use angles to predict","If an outcome occupies 90° about a pivot, its probability is ~90/360=1/4~. Even a very long pointer gives the same chance if the scoring angles stay fixed."]);
ask("Set the pivot","Draw a triangle with three sides of 9 cm. Which point is equally far from its three corners?",trend,spin(12),"Intersection of the perpendicular bisectors",
  "Which line consists of points equally far from A and B?","A perpendicular bisector gives all points equally far from its segment ends.","Intersect two such lines to locate the centre. In this triangle it is also the intersection of the medians.",["Midpoint of AB","Intersection of the perpendicular bisectors","Vertex C"]);
ask("Space the directions","Measure the smaller angle at the centre between the rays towards A and B. What should it be in degrees?",trend,spin(12),120,
  "Three equal turns return the pointer to its start.","Each is a third of a full turn.","360° ÷ 3 = 120°.");
ask("Mark the boundaries","For the nearest-corner rule, how many degrees can the pointer move away from A towards B before it reaches the tie line?",trend,spin(12),60,
  "A tie means equal angles from two corner directions.","Bisect the 120° angle.","The boundary is 60° from A and 60° from B.");
ask("Plan the tally","In 90 spins of the ideal triangular spinner, how many times should A be expected?",trend,spin(12),30,
  "Combine both 60° halves of the A region.","A has 120° out of 360°.","The expectation is 90 ÷ 3 = 30.");
ask("Test a short sequence","Read spinner run 3 after 12 spins. How many more A results appear than expected?",trend,spin(12,3),3,
  "Compare the A tally with one third of the total.","Seven spins give A and the expectation is four.","7 − 4 = 3.");
ask("Extend without restarting","Spinner run 3 gives A on 29 of 60 spins and 37 of 90. What is the fraction of spins 61 to 90 that give A? Simplify.",trend,spin(90,3),"4/15",
  "Remove the first block from both totals.","There are 37 − 29 = 8 hits in 30 new spins.","8/30 = 4/15.","reduced");
ask("Read a plateau carefully","Spinner run 1 has 15 hits in 60 spins, then 25 hits in 100. The two graph heights agree. How many hits were added between these readings?",trend,spin(100),10,
  "Equal rates can come from different counts.","Check that 15/60 and 25/100 both give 0.25.","The hit count increased by 25 − 15 = 10.");
ask("Sketch the next step","A spinner graph is currently at 25 hits from 100. The next spin gives B. What happens to the A graph?",trend,spin(100),"It falls to 25/101",
  "Only the denominator changes.","A miss leaves the number of A results at 25.","Dividing by 101 instead of 100 reduces the fraction.",["It falls to 25/101","It stays at 25/100","It rises to 26/101"]);
ask("Compare long trials","Choose spinner run 2 and 600 trials. What absolute difference separates the A count from its expectation?",trend,spin(600,2),2,
  "Use one third of the total.","The expected count is 200 and the simulation gives 202.","The difference is 2.");
ask("Replicate the design","Test your paper spinner in batches of 30. A partner gets 6, 11 and 10 hits in three batches. Find the combined experimental probability as a decimal.",trend,spin(90,2),0.3,
  "Keep every batch in the calculation.","There are 6 + 11 + 10 = 27 hits and 90 spins.","27/90 = 0.3. Try another spinner before deciding whether the design favours a corner.");

section("Audit the report",reader,9,[34,35,37,39],
  "An exact reported rate multiplied by the number of trials must give a possible whole count. A rounded rate represents a range of values. When every trial has exactly one of two outcomes, their running proportions must add to one.",
  ["Check before rounding","A rate of exactly 0.18 from 40 trials would require 7.2 hits, which is impossible. But ~7/40=0.175~ rounds to 0.18 to two decimal places."]);
ask("An impossible claim","A club reports a hit rate of exactly 0.32 in 45 trials. What count would that require, even if impossible?",tally,[45,8,25,14,0],14.4,
  "Use the reported rate, not a rounded tally.","Multiply by the stated total.","0.32 × 45 = 14.4. A hit tally must be an integer.");
ask("Check the rounding interval","A different report gives a rate of 0.32 to two decimal places from 50 trials. Which whole count works?",tally,[50,8,25,0,0],16,
  "Use the interval from 0.315 inclusive up to 0.325 exclusive.","Multiplying by 50 gives at least 15.75 and less than 16.25.","The only integer in this interval is 16.");
ask("Two colours only","A bag contains equal numbers of blue and gold tokens. Draw one at random, replace and mix. What is the expected count of gold tokens in 150 draws?",trend,bag(150),75,
  "Replacement keeps the two chances equal.","Each draw gives gold with probability 1/2.","150 × 1/2 = 75.");
ask("Reflect the graph","In the blue-token experiment, run 2 has 32 blue results in 60 draws. What is the exact relative frequency of gold? Simplify.",trend,bag(60,2),"7/15",
  "The gold line is the complement of the blue line.","There are 60 − 32 = 28 gold results.","The gold proportion is 28/60 = 7/15.","reduced");
ask("Identify a meeting point","At 40 draws two running proportion graphs for blue and gold meet. How many blue draws have occurred?",trend,bag(40,15),20,
  "There is exactly one colour on each draw.","The two equal fractions sum to 1.","Each count is half of 40, so blue has occurred 20 times.");
ask("Explain opposite changes","The blue proportion rises from 0.4 to 0.47. By how much does the gold proportion fall?",trend,bag(90,2),0.07,
  "Each pair of graph heights must add to 1.","Gold goes from 0.60 to 0.53.","The fall is 0.07, equal to the blue rise.");

section("Exit check",reader,5,[40,41,42],
  "Work from a probability, then from evidence. Explain why a prediction is allowed to differ from a tally.");
ask("Exit · Winning pairs","A game scores if two fair independent dice total 9. Predict the number of scores in 270 trials.",trend,[12,1,1,9,9,0,0],30,
  "Find the length of the diagonal labelled 9.","Four of 36 ordered pairs give 9.","270 × 4/36 = 30.");
ask("Exit · Future flashes","In a laboratory 42 flashes occur during 150 tests. Using that experimental rate, estimate the number in another 250 tests under the same conditions.",tally,[150,1,4,42,0],70,
  "Divide by 150 before projecting.","The observed rate is 42/150 = 0.28.","250 × 0.28 = 70.");
ask("Exit · Evidence for a claim","A coin gives heads on 17 of 30 tosses and 302 of 600 in a second experiment. Which conclusion is supported?",trend,bag(600,2),"The longer run is closer to half",
  "Compare the fractions using 600 as a denominator.","17/30 scales to 340/600. Half is 300/600.","The longer run differs by 2/600 rather than 40/600. Neither run proves fairness.",["The longer run is closer to half","Fairness is now certain","The shorter run is closer to half"]);

export const trials9Deck=assemble(lowerLessons[219],groups,cards,{model:trend,seed:die(12)},{
  hook:"Can the number of extra hits grow while the proportion gets closer to its target?",
  objective:"Design a chance experiment, predict counts and compare small and large samples using running relative frequencies.",
  success:"I can form a conjecture, simulate repeatable trials and support or challenge a claim with counts and proportions.",
  codes:"9Sp.04 · TWM.03, TWM.04",
  homework:"Choose a small folded paper shape with two recognisable landing positions. Define how to handle other landings. Predict a probability, test at 12 and 60 trials, plot both proportions and use the evidence to defend or revise your conjecture.",
  examples,notes:[
    ["Expected count","Multiply the model probability by the number of trials."],
    ["Relative frequency","Divide the number of hits by the number of trials so far."],
    ["Check a claim","Recover a whole count or check the rounding interval."],
    ["Two outcomes","Complementary proportions add to one at every trial."],
    ["Evidence","Compare repeated runs. A larger sample can still move away from a target."]
  ]
});
