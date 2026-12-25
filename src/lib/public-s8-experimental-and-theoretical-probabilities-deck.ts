import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-probability-models";

const record="s8Observed",sim="s8TraceTrial",pool="s8CombineRuns",digits="s8ConstantDigits";

section("A prediction and a record",reader,10,[1,3,5,7,9],
  "Theoretical probability comes from a model. Experimental probability is the fraction of completed trials in which the event occurred. Name the event and the trial before counting.",
  ["A light on a board","Each press lights one of five lamps with equal probability. In 30 presses the corner lamp lights nine times. Theory gives ~1/5~. The experiment gives ~9/30=3/10~. The difference is ~1/10~."]);
ask("Design of the wheel","A spinner has eight equal sectors, three with a triangle. In 40 spins a triangle appears 18 times. What is its theoretical probability on a fair spin?",record,[18,22,3,5],"3/8",
  "Use the design of the wheel.","Three of the eight sectors qualify.","Each sector is equally likely, so the theoretical probability is ~3/8~.");
ask("The wheel record","A triangle appears 18 times in 40 spins of an eight-sector wheel. Find the experimental probability of a triangle.",record,[18,22,3,5],"9/20",
  "Use the number of completed spins.","There were eighteen hits in forty trials.","The recorded fraction is ~18/40=9/20~.");
ask("An expected count","Three of eight equal sectors on a fair spinner have triangles. In 40 spins there were 18 triangles. Give the expected number and how far the observed count was above it.",record,[18,22,3,5],[15,3],
  "Multiply the model probability by 40.","The expected count is ~40\\times3/8=15~.","The record is ~18-15=3~ above expectation.","ordered");
ask("Complement in the record","A model predicts a blue lamp will stay off on two thirds of presses. It lights 17 times during 50 presses. What is the experimental probability that it stays off?",record,[33,17,2,1],"33/50",
  "Count presses with no blue light.","There were ~50-17=33~ such presses.","The observed fraction is ~33/50~.");
ask("Two fair coins","Two fair independent coins show exactly one head in 23 out of 40 trials. Give the model and experimental probabilities in order.",record,[23,17,2,2],["1/2","23/40"],
  "Write HH, HT, TH and TT for the model.","Two of the four paths have one head, giving ~1/2~.","The measured probability is ~23/40~.","ordered");
ask("A complete trial","Two fair coins are tossed together 60 times. There are 16 HH, 14 HT and 18 TH results. How many TT results occurred?",record,[12,48,1,3],12,
  "Each pair is one trial.","The three named counts total ~16+14+18=48~.","The other ~60-48=12~ trials must have been TT.");
ask("A misleading total","Two coins were tossed together 60 times. Exactly one head occurred on 32 occasions. Which fraction estimates the probability of exactly one head in a pair?",record,[32,28,1,1],"32/60",
  "Count trials consisting of pairs.","There were 120 individual tosses but only 60 pairs.","The event concerns a pair, so the estimate is ~32/60~.",["32/120","32/60","60/120"]);
ask("Use an estimate","A maker predicts a jam rate of 0.1. A button jams 9 times in 75 tests under the same conditions. Use these test results to estimate the number of jams in another 250 tests.",record,[9,66,1,9],30,
  "Use the observed rate.","The estimated probability is ~9/75=3/25~.","Multiplying by 250 gives an estimate of 30 jams.");
ask("No hits yet","A fair die is rolled ten times without a six. Give the experimental probability of a six, then the chance of a six on the next independent roll.",sim,[1,10,2],[0,"1/6"],
  "Separate the observed ten rolls from the model.","The observed fraction is ~0/10=0~.","The die still has six equally likely faces, so the next chance is ~1/6~.","ordered");

section("Change the sample size",reader,12,[10,12,14,17,19,21],
  "A running proportion uses all results so far. A larger sample often gives a better estimate, though a particular new observation may take the proportion further from the theoretical value.",
  ["A changing estimate","A fair coin shows heads 5 times in 10 tosses. Another head gives ~6/11~, further from ~1/2~. A tail next gives ~6/12=1/2~. The gap need not shrink at every step."]);
ask("First checkpoint","A fair coin simulation records seven heads in its first ten tosses. Find the proportion of heads.",sim,[0,10,1],"0.7",
  "Divide by all ten tosses.","Seven of the ten trials were hits.","The fraction ~7/10~ equals ~0.7~.");
ask("Second checkpoint","The same coin run gives 16 heads in its first 20 tosses. What is the new proportion?",sim,[0,20,1],"0.8",
  "The first ten tosses are already included.","Use the cumulative count 16 and cumulative total 20.","The running fraction is ~16/20=0.8~.");
ask("Between checkpoints","Coin run 1 shows 7 heads after 10 tosses and 16 heads after 20 tosses. What fraction of tosses 11 to 20 were heads?",sim,[0,20,1],"9/10",
  "Subtract the cumulative counts and the cumulative totals.","There were ~16-7=9~ new heads in ~20-10=10~ new tosses.","The fraction for this block was ~9/10~.");
ask("Distance from a half","At 10 tosses the observed head proportion is 0.7. At 20 it is 0.8. Give the absolute gaps from 0.5 in order.",sim,[0,20,1],["0.2","0.3"],
  "Measure distance from the same target.","The first distance is ~0.7-0.5=0.2~.","The second is ~0.8-0.5=0.3~. It has increased.","ordered");
ask("A claim about every run","An observed proportion changes from 0.7 after ten fair tosses to 0.8 after twenty. Which claim does this refute?",sim,[0,20,1],"Doubling the sample always reduces the gap",
  "Compare both values with one half.","The distance from one half has grown from 0.2 to 0.3.","One counterexample refutes an assertion about every doubling.",["Doubling the sample always reduces the gap","A fair coin has two faces","Proportions can change"]);
ask("Two hundred tosses","Coin run 1 gives 115 heads after 200 tosses. Find the experimental probability of tails.",sim,[0,200,1],"17/40",
  "The curve records heads.","There were ~200-115=85~ tails.","The tails fraction is ~85/200=17/40~.");
ask("A longer run","Coin run 1 gives 532 heads after 1000 tosses. By how many percentage points does the head rate exceed 50%?",sim,[0,1000,1],"3.2",
  "Convert the observed fraction to a percentage first.","The observed rate is ~532/1000=53.2\\%~.","The gap is ~53.2-50=3.2~ percentage points.");
ask("A different sequence","In coin run 2 there are 101 heads at 200 tosses. In run 1 there are 115 at 200 tosses. Which is closer to the fair model?",sim,[0,200,2],"Run 2",
  "Compare each count with half of 200.","The gaps from 100 are 1 and 15 respectively.","Both totals are 200, so the smaller gap makes run 2 closer.",["Run 1","Run 2","Equally close"]);
ask("Equal totals, different rates","Two runs of 1000 tosses have 532 and 511 heads. Find the difference between the observed proportions.",sim,[0,1000,2],"0.021",
  "There is a shared denominator.","There are ~532-511=21~ more heads in the first run.","Divide the difference by 1000 to obtain ~0.021~.");
ask("Count or proportion?","A fair wheel has one star on four equal sectors. Run A has 6 stars in 20 spins. Run B has 54 in 200. Which proportion is closer to the model?",pool,[6,14,54,146],"B",
  "Compare each fraction with a quarter.","The fractions are ~0.30~ and ~0.27~. Their gaps from ~0.25~ are ~0.05~ and ~0.02~.","B is closer despite having a larger error in its raw count.",["A","B","Equal gaps"]);
ask("What changes next?","A team spins a fair wheel with one star in four equal sectors and records 12 stars in 50 trials. If the next trial gives a star, find the new proportion.",record,[13,38,1,3],"13/51",
  "Both counts increase by one.","The new hit count is 13 and the total is 51.","The fraction is ~13/51~.");
ask("Reach a quarter","A team has 12 stars from 50 spins of a wheel with a one-in-four star chance. The next two spins bring the running proportion to one quarter. How many new stars were there?",record,[13,39,1,3],1,
  "Find a quarter of the new total.","A quarter of 52 is 13.","Only ~13-12=1~ new star was needed.");

section("Combine the evidence",reader,12,[22,24,25,27,29,30],
  "Pool results only when the trials measure the same event under comparable conditions. Add the successes and the trial counts separately. Each trial then has equal weight.",
  ["Two different sample sizes","Two groups test the same light. They record 2 successes in 5 trials and 12 in 15. Together the estimate is ~14/20=0.7~. Averaging 0.4 and 0.8 would give the groups equal weight despite the different sizes."]);
ask("Two tables of rolls","Two groups roll the same die. Group A records 5 sixes in 20 rolls and B records 9 sixes in 60 rolls. Give their experimental probabilities in order.",pool,[5,15,9,51],["1/4","3/20"],
  "Reduce the two fractions separately.","A gives ~5/20=1/4~.","B gives ~9/60=3/20~.","ordered");
ask("Pool the rolls","The same die gives 5 sixes in 20 rolls and 9 sixes in a separate 60 rolls. Find the combined estimate of the chance of a six.",pool,[5,15,9,51],"7/40",
  "Add raw counts before dividing.","The total is 14 sixes in 80 rolls.","The pooled estimate is ~14/80=7/40~.");
ask("Challenge the mean","One group finds a six rate of 0.25 from 20 rolls. Another finds 0.15 from 60 rolls of the same die. Why would a simple mean give the wrong combined rate?",pool,[5,15,9,51],"It gives equal weight to unequal samples",
  "Think of each roll as one vote.","The second group supplies three times as many rolls.","A simple mean weights each group equally. Pooling gives ~14/80=0.175~.",["It gives equal weight to unequal samples","A probability cannot be a decimal","It includes misses"]);
ask("A missing batch","Across 120 rolls there are 22 sixes. An earlier batch of 80 rolls contained 14 sixes. How many sixes were in the last batch and what was their fraction of that batch?",pool,[14,66,8,32],[8,"1/5"],
  "Subtract the earlier batch from the totals.","There were ~22-14=8~ sixes in ~120-80=40~ rolls.","The rate in this batch was ~8/40=1/5~.","ordered");
ask("Compare with a fair die","A die gives 22 sixes in 120 trials. Give the expected number for a fair die and the absolute difference between the observed and theoretical probabilities.",record,[22,98,1,5],[20,"1/60"],
  "Convert one sixth to a fraction with denominator 120.","A fair die gives an expectation of ~120/6=20~.","The gap is ~(22-20)/120=1/60~.","ordered");
ask("Choose a follow-up","A die has produced 22 sixes in 120 rolls. Which plan best checks the suspicion that it favours six?",record,[22,98,1,5],"Roll the same die 600 more times and log every face",
  "A reliable check needs a fixed plan and comparable trials.","A gap of two sixes can result from random variation.","A new large sample with a fixed stopping rule provides stronger evidence.",["Stop at the next six","Replace the die after a six","Roll the same die 600 more times and log every face"]);
ask("Does one face settle it?","A die gives exactly 60 sixes in 360 rolls. Does this prove the die is fair?",record,[60,300,1,5],"No, check the other faces too",
  "Could other faces have different chances?","The six rate agrees with ~1/6~, but the other faces could be uneven.","A finite record cannot prove fairness. Check all faces and repeat.",["Yes, the fraction matches","No, check the other faces too","No, 60 is too many"]);
ask("Pool or separate?","One group rolls a die and counts sixes. Another rolls the same die and counts even scores. Can their hit counts be pooled to estimate the chance of a six?",sim,[1,50,3],"No, the events differ",
  "What was counted as a hit?","The second record also counts 2 and 4 as hits.","Without the separate face counts it cannot supply a count of sixes.",["Yes, the die is the same","No, the events differ","Yes, if the samples are equal"]);
ask("Design a class trial","Each of 24 pupils makes 20 independent rolls of a fair die. Give the class total of rolls and the expected number of sixes.",sim,[1,480,2],[480,80],
  "Pool the equally defined trials.","There are ~24\\times20=480~ rolls.","The expected count is ~480/6=80~. The observed count can differ.","ordered");

section("Test a claim about digits",reader,8,[31,33,34,35],
  "The decimal expansion of π is fixed. Choose one of the displayed positions uniformly to define a chance experiment. A frequency in these positions says nothing certain about the next digit.",
  ["A small data set","In the string 1002142040 the digit 0 appears five times. Picking one position uniformly gives probability ~5/10~ of 0. A model with ten equally likely digits would give ~1/10~."]);
ask("First ten places","The first ten digits after the decimal point of π are 14159 26535. How many 5s are there?",digits,[10,5],3,
  "Leave out the integer part of π.","The first block contains one 5. The second contains two.","Together there are three 5s.");
ask("Choose a position","Choose a position uniformly among the ten digits 14159 26535. Find the probability it holds a 5.",digits,[10,5],"3/10",
  "There are ten positions even if digits repeat.","Three positions contain the chosen digit.","The chance is ~3/10~.");
ask("Inspect a longer prefix","Use the first 30 decimal places of π, shown in blocks of five. In 14159 26535 89793 23846 26433 83279, which digit occurs most often and how many times?",digits,[30,3],[3,6],
  "Tally one block at a time.","The counts for 3 in the six blocks are 0, 1, 1, 1, 2 and 1.","Digit 3 occurs six times. Every other digit occurs at most four times.","ordered");
ask("An equal-frequency prediction","Among the first 60 digits after the decimal point of π, the digit 9 appears ten times. If all ten digits appeared equally often, how many 9s would there be? How many extra were observed?",digits,[60,9],[6,4],
  "Share sixty places among ten digits.","Equal frequencies would give ~60/10=6~ of each digit.","There are ~10-6=4~ extra 9s.","ordered");
ask("What can be concluded?","Among the first 60 digits after the decimal point of π, there are three 0s and ten 9s. Which statement follows?",digits,[60,0],"These 60 positions have unequal digit counts",
  "Restrict a conclusion to the positions examined.","Three and ten are different counts.","This refutes exact equality in the sample. It neither predicts the next digit nor settles behaviour in an infinite sequence.",["The next digit must be zero","These 60 positions have unequal digit counts","Nine will always lead"]);

section("Plan and repeat a simulation",reader,13,[36,37,39,40,41,42],
  "Choose a model and a rule for a hit. Fix the sample size in advance, record every trial, then repeat whole runs. A run number lets you reproduce the same simulated data and extend the run without replacing earlier results.",
  ["A fair four-sector wheel","Use random integers 1 to 4 with equal chances. Count a hit only on 1. Plan several runs of 100 spins, each with an expected 25 hits. Compare the observed proportions rather than choosing a run that looks typical."]);
ask("Three dice, one trial","Three independent fair dice are rolled and their scores multiplied. Which rule correctly records a hit for an even product?",sim,[3,20,1],"At least one score is even",
  "A product is odd only if every factor is odd.","Any even factor contributes a factor of two.","Record one hit when at least one die is even, even if two or three dice are even.",["All scores must be even","At least one score is even","Exactly one score is even"]);
ask("Model the product","Three independent fair dice are rolled. Find the probability that their product is even.",sim,[3,20,1],"7/8",
  "Find the chance of three odd results.","Each die has three odd faces out of six. All three are odd with probability ~(1/2)^3=1/8~.","The chance of an even product is ~1-1/8=7/8~.");
ask("Expected hits","One trial uses three independent fair dice. In 200 trials how many even products are expected?",sim,[3,200,1],175,
  "Each trial gives exactly one product.","The chance of an odd product is ~1/8~, so 25 odd products are expected.","The remaining ~200-25=175~ products are expected to be even.");
ask("Run a comparison","Select Three dice, run 1. There are 176 even products from 200 trials. Give the observed proportion and its absolute gap from ~7/8~.",sim,[3,200,1],["0.88","0.005"],
  "Use the 200 products as the denominator.","The observed proportion is ~176/200=0.88~.","The theoretical probability is ~0.875~, so the gap is ~0.005~.","ordered");
ask("A short run with no misses","Three dice, run 4, gives 20 even products out of 20. Which conclusion is justified?",sim,[3,20,4],"This run has rate 1, but an odd product is possible",
  "Try naming an odd product.","Rolling 1, 3 and 5 gives an odd product.","The sample rate is 1. The model still gives probability ~1/8~ of an odd product on the next trial.",["Even products are certain","This run has rate 1, but an odd product is possible","The next product must be odd"]);
ask("Measure variation","Three short runs of 20 trials each give 16, 15 and 17 hits. Find the range of their observed proportions.",sim,[3,20,3],"0.1",
  "Subtract the smallest rate from the largest.","The largest rate is ~17/20~ and the smallest is ~15/20~.","The range is ~2/20=0.1~.");
ask("Extend all three runs","Extend Three dice runs 1, 2 and 3 to 1000 trials each. Their counts are 872, 872 and 864. Enter the range of the three proportions and discuss how it compares with 0.1.",sim,[3,1000,3],"0.008",
  "Enter the range. Compare it with 0.1 in your explanation.","The counts differ by at most ~872-864=8~.","The range ~8/1000=0.008~ is smaller than 0.1. This is evidence from these runs. Other runs may vary.");

section("Exit · what counts as a trial?",reader,5,[43,44,45],"Connect a theoretical chance, an observed fraction and a decision about the strength of evidence.");
ask("Exit · compare","A fair five-sector spinner has one gold sector. Gold occurs 16 times in 100 spins. Give the model probability and the observed fraction, in order.",record,[16,84,1,4],["1/5","4/25"],
  "One denominator counts sectors, the other counts spins.","The model probability is ~1/5~.","The observed fraction is ~16/100=4/25~.","ordered");
ask("Exit · combine","Two separate samples from the same experiment have 4 successes in 12 trials and 17 in 48. Find the pooled rate.",pool,[4,8,17,31],"7/20",
  "Add the two counts and the two sample sizes.","There are 21 successes in 60 trials.","The pooled fraction is ~21/60=7/20~.");
ask("Exit · repeat fairly","A group plans to compare estimates from short and long runs. Which rule gives a fair comparison?",sim,[2,100,2],"Fix sizes in advance and keep all runs",
  "Can the results influence when a run stops?","Stopping near the target or discarding extremes selects results unfairly.","Plan the sizes, use the same event and compare every run.",["Keep only the closest runs","Stop when the prediction matches","Fix sizes in advance and keep all runs"]);

export const experimentalProb8Deck=assemble(lowerLessons[148],groups,cards,{model:sim,seed:[0,20,1]},{
  hook:"Five heads in ten tosses matches a fair coin perfectly. Can the next toss make the estimate worse?",
  objective:"Design a repeatable experiment, compare observations with a model and measure how estimates vary across sample sizes.",
  success:"I can identify one trial, calculate a pooled rate and explain why a long run may still miss the predicted proportion.",
  codes:"8Sp.04 · 8Sp.02 · 8Sp.03 · TWM.03 · TWM.07",
  homework:"Choose a fair wheel or coin. Predict an event probability and decide how to record a hit. Use five fresh run numbers and record the proportions at 20 and 200 trials for each. Compare the two ranges and explain what the evidence supports.",
  examples,notes:[
    ["Theory","Use equally likely cases and a stated model."],
    ["Experiment","Divide hits by the number of trials."],
    ["Expected count","Multiply the number of trials by the model probability."],
    ["Pooling","Combine successes and totals separately for comparable samples."],
    ["Variation","Longer runs tend to give more stable proportions. A single run can move away from the model."],
    ["Simulation","Record the rule, sample size and run number so that a result can be checked."]
  ]
});
