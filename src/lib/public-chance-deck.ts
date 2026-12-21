import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ChanceModel} from "./public-chance-tools";

const {groups,cards,examples,section,ask}=lessonCards<ChanceModel>();
const scale="chScale",tally="chTally",pool="chPool",run="chRun";
const single="prob-single-events",relative="prob-relative-frequency";

section("Place an event",single,12,[1,3,4],"Mark 0, one half and 1. Move the circle to represent each statement before comparing two events.",
  ["Read the notation","Let A be the event that the morning bus arrives early. ~P(A)=0.35~ means a 35% chance. A point at 0.35 lies left of one half, so an early arrival is less likely than an arrival that is not early."]);
ask("Which marks belong?","Sketch a probability scale. Which numbers could be probabilities of events? Include the endpoints.",scale,[25,50],"0|0.04|3/5|1",
  "Start with impossible and certain.","Every probability lies between 0 and 1 inclusive. The fraction 3/5 equals 0.6.",
  "The values 0, 0.04, 3/5 and 1 all fit. A negative value and a value above 1 fall outside.",["−0.05","0","0.04","3/5","1","1.03"]);
ask("No exceptions","A box contains only yellow and green counters. One is taken without looking. Write the probability of taking a blue counter, followed by the probability of taking a yellow or green counter.",scale,[0,100],[0,1],
  "Do you need the number of each colour?","There are no blue counters, so the first event is impossible.","Every counter has one of the other two colours. The second event is certain.","ordered");
ask("Read the labels","Three routes have probabilities of delay ~P(A)=0.42~, ~P(B)=45\\%~ and ~P(C)=2/5~. Put them in order from least likely to most likely to be delayed.",scale,[42,45],"C, A, B",
  "Express all three on a scale from 0% to 100%.","The percentages for A, B and C are 42%, 45% and 40%.","40 < 42 < 45, so C, A, B is the required order.",["B, A, C","C, A, B","A, C, B","C, B, A"]);
ask("Balance point","The circle is at 0.18. Place the diamond the same distance from an even chance but on the other side. Give the diamond’s probability as a decimal.",scale,[18,50],0.82,
  "Find the gap to one half.","The gap is 0.50 − 0.18 = 0.32.","Add the gap on the right. 0.50 + 0.32 = 0.82.");

section("Record trials",relative,11,[5,7,8],"Choose a hit, tally every trial and interpret the relative frequency. Compare estimates even when sample sizes differ.",
  ["A hit needs a denominator","In a survey of a machine, 14 items pass and 6 fail. The estimated pass probability is 14 ÷ (14 + 6) = 0.7. Dividing by 6 would compare passes with failures."]);
ask("Landing upright","A paper cup lands upright 9 times and on its side 15 times. Use these results to estimate the probability that the next throw lands upright. Give a fraction in simplest form.",tally,[9,15],"3/8",
  "The denominator counts every throw.","There were 9 + 15 = 24 throws. The relative frequency is 9/24.","Divide both numbers by 3 to obtain 3/8.","simplest");
ask("Compare serves","Iris serves 16 balls in from 20 attempts. Jamal serves 21 in from 30 attempts. By how many percentage points is the higher success rate above the lower one?",pool,[16,4,21,9],10,
  "Compare rates before subtracting.","Iris has 16/20 = 80%. Jamal has 21/30 = 70%.","The gap is 80 − 70 = 10 percentage points.");
ask("An empty tally","A new test has recorded no hits and no misses. Now record one miss. Which statement correctly describes the two relative frequencies?",tally,[0,0],"Undefined, then 0",
  "A share needs a positive total.","Before the first trial the fraction would be 0/0, which is undefined.","After a miss, there are 0 hits out of 1 trial. The estimate is now 0.",["0, then 0","Undefined, then 0","Undefined, then 1","0.5, then 0"]);
ask("Update the log","A player has scored on 7 of 12 attempts. The next four attempts are hit, miss, hit, hit. Update the tally. Enter the new number of trials, then the relative frequency of a hit.",tally,[7,5],"16,5/8",
  "Enter the four new results one by one in the lab.","The total becomes 12 + 4 = 16. There are 7 + 3 = 10 hits.","The new relative frequency is 10/16 = 5/8.","ordered");

section("Pool the evidence",relative,14,[9,10,11,12],"Check that the trials are comparable. Combine the actual counts and explain when a simple mean fails.",
  ["Two sets of test launches","The same launcher hits 3 targets in 5 trials and 5 in 15. Across both groups it hits 8 targets in 20 trials. The estimate is 0.4. The longer run contributes three times as many trials as the first."]);
ask("Unequal sessions","The same bottle is flipped 10 times in session A and 40 times in session B. It lands upright 8 times in A and 12 times in B. Estimate the probability of an upright landing using all the data.",pool,[8,2,12,28],"2/5",
  "Put one mark in the combined tally for every flip.","There are 8 + 12 = 20 upright landings in 10 + 40 = 50 flips.","20/50 = 2/5. The larger session has more influence.");
ask("Challenge the mean","A machine passes 9 out of 10 tests in the morning and 45 out of 90 later. An analyst averages 90% and 50%. By how many percentage points does that answer exceed the pooled pass rate?",pool,[9,1,45,45],16,
  "Compare the simple mean with successes per 100 tests.","The mean of the two percentages is 70%. Across both shifts, 54 of 100 pass.","The difference is 70 − 54 = 16 percentage points.");
ask("When can we average?","Two groups each run the same trial a positive number of times. Which conditions, taken separately, guarantee that the simple mean of their two hit rates equals the pooled hit rate?",pool,[6,4,2,8],"Equal group sizes|Equal hit rates",
  "Try matching group sizes, then try matching percentages.","Equal sizes give each rate equal weight. Equal rates give the same answer whatever the weights.",
  "Equal hit counts alone fail. For instance 1/2 and 1/4 average to 3/8, but the combined rate is 2/6.",["Equal group sizes","Equal hit rates","Equal numbers of hits","One rate is above one half"]);
ask("Recover missing hits","A test has 14 hits in the first 25 trials. The final pooled hit rate is 0.62 after another 75 trials. How many hits came from the second group? Correct the trial counts for B in the lab to check.",pool,[14,11,40,35],48,
  "Convert the final estimate back to a count.","100 trials at 0.62 give 62 hits.","Remove the first 14 to get 48 in the second group.");

section("Expected and observed",relative,14,[13,14,15,16],"Predict the mean number of hits. Extend a simulated run, then replay the same number of trials with a different run number.",
  ["A prediction can be fractional","At a 15% hit chance, 30 independent trials have expected count 30 × 0.15 = 4.5. Every individual run has a whole number of hits. Across many runs, the mean count should be close to 4.5."]);
ask("Check a prediction","Each attempt has probability 0.6 of success. An experiment has 50 successes in 80 attempts. Give the expected count and then the number by which the observation exceeds it.",run,[60,80,17],[48,2],
  "Multiply the number of trials by the success probability.","The expected frequency is 80 × 0.6 = 48.","The observed count is 50, two above the expectation.","ordered");
ask("Replay the test","In the lab set Chance to 25%, Trials to 40 and Run to 1. Compare with Run 2. The samples have 10 and 8 hits. Enter the expected count per run and the pooled relative frequency across the two samples.",run,[25,40,1],"10,9/40",
  "Both samples use the same model probability.","Each run has expected count 40 × 0.25 = 10.","The samples have 18 hits from 80 trials together. Their combined share is 9/40.","ordered");
ask("A non-integer prediction","A seed germinates with probability 0.65. A gardener plants 30 seeds under the same conditions. Give the exact expected number that germinate.",run,[65,30,8],19.5,
  "An expected count is an average across repetitions.","30 × 0.65 = 19.5.","Keep 19.5 as the expectation. The observed number in any one tray is a whole number.");
ask("More data","For an even chance in Run 4 the hit counts after 10, 100 and 500 trials are 4, 46 and 252. Which conclusions are justified?",run,[50,10,4],"The final share is 0.504|The model chance stays at 0.5",
  "Compare each running fraction with one half.","The shares are 0.4, 0.46 and 0.504. The target probability is unchanged.",
  "These three checkpoints do not prove that the next trial must improve the estimate. Another hit at 501 trials would move it further above one half.",["The final share is 0.504","The model chance stays at 0.5","The next outcome must be a miss","More trials always reduce the error"]);

section("Exit check",relative,9,[17,18,19],"Mark a probability, combine two samples and interpret an expected count without consulting the experiment.");
ask("Exit · on the scale","A probability lies halfway between 0.4 and 0.9 on a linear scale. Find the probability.",scale,[40,90],0.65,
  "Find the midpoint of two numbers.","The gap is 0.9 − 0.4 = 0.5.","Add half the gap to 0.4. The result is 0.65.");
ask("Exit · one estimate","Two observers test the same spinner under identical conditions. The first sees a star 12 times in 20 spins. The second sees a star 21 times in 40 spins. Give the pooled estimate as a fraction in simplest form.",pool,[12,8,21,19],"11/20",
  "Use all the trials.","There are 33 stars in 60 spins.","Reduce 33/60 to 11/20.","simplest");
ask("Exit · next batch","A pilot run records 18 faulty items out of 120. Use that rate to predict the number of faulty items in a fresh batch of 260 items made under similar conditions.",run,[15,260,9],39,
  "Find a rate before scaling to the new batch.","The estimate is 18/120 = 0.15 per item.","260 × 0.15 = 39 expected faulty items. The actual number may differ.");

export const chanceDeck=assemble(course[41],groups,cards,{model:pool,seed:[7,3,16,24]},{
  hook:"One team reports a 70% hit rate and another reports 40%. If they tested the same game, can you find their combined rate without asking how many times they played?",
  objective:"Use the probability scale, pool comparable trials and interpret relative and expected frequencies.",
  success:"I can defend my choice of denominator and explain why the observed count can differ from the expected count.",
  codes:"C8.1 / E8.1 · C8.2 / E8.2",
  homework:"Choose a target chance different from 50%. Record the hits after 10, 50 and 200 trials for two different run numbers. Pool the two 200-trial samples only. Explain why adding the earlier checkpoints would double-count trials.",
  examples,
  notes:[
    ["Event","An outcome is one possible result. An event is a collection of outcomes. ~P(A)~ denotes the probability that event A happens."],
    ["Scale","~0\\leq P(A)\\leq1~. Zero marks impossible, one marks certain and one half gives an even chance."],
    ["Relative frequency","Divide the number of hits by the number of trials. With no trials this estimate is undefined."],
    ["Pooling","For comparable, separate groups add their hits and divide by the total number of trials. Larger groups carry more weight."],
    ["Expected count","With probability p on each of n trials, expected frequency is ~np~. It can be fractional. A single observed count is a whole number."],
    ["Experiment","Changing the run number gives a different simulated sample. Extending one run keeps the previous trials. In a stable independent process a longer run usually gives a better estimate, with fluctuations along the way."]
  ]
});
