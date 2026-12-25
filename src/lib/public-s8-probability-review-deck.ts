import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-probability-models";

const scale="s8EventScale",draw="s8DigitDraw",grid="s8PairGrid",tally="s8Observed",trial="s8TraceTrial";

section("Which outcomes are missing?",reader,6,[1],
  "Describe the complete set of possibilities in words. Identify two events that cannot both happen and that account for every outcome. The whole has probability 1.",
  ["A damaged label","A label is readable with probability 0.962. The probability of an unreadable label is ~1-0.962=0.038~. A torn label could still be readable, so torn would be an unsuitable complement."]);
ask("The dispatch deadline","A parcel arrives before noon with probability 0.63 and exactly at noon with probability 0.04. Find the probability that it arrives after noon. Assume every parcel arrives.",scale,[670,0],"0.33",
  "Decide what happens to a parcel at exactly noon.","By noon covers both earlier cases. Its probability is ~0.63+0.04=0.67~.","The complement is later than noon, with probability ~1-0.67=0.33~.");

section("Audit a digit list",reader,11,[2,3,4,5],
  "Make an organised list. Keep the first digit fixed while finding every valid ending. For uniform draws without replacement, each eligible digit has the same chance at its turn.",
  ["A missing row","From 2, 6 and 9, draw two cards without replacement. The row starting with 6 contains 62 and 69. There are six numbers in all. Choosing one uniformly gives a probability of ~2/6~ of starting with 6."]);
const digits="Draw two different cards from 1, 3, 4 and 8 in order, choosing uniformly without replacement. ";
ask("Restore the row",digits+"A list has all numbers except those starting with 3. Enter the missing numbers in ascending order.",draw,[2,2,40],[31,34,38],
  "The 3 card is already on the table.","The possible units digits are 1, 4 and 8.","The row is 31, 34, 38. Adding 33 would use a card twice.","ordered");
ask("A gap in the middle",digits+"Find the probability that the resulting two-digit number is strictly between 30 and 45.",draw,[2,2,45],"5/12",
  "Check the thirties and the forties separately.","31, 34, 38, 41 and 43 qualify.","Five of the ~4\\times3=12~ equally likely numbers qualify, giving ~5/12~.");
ask("An odd result above forty",digits+"What is the probability that the number is odd and greater than 40?",draw,[2,3,40],"1/3",
  "The tens digit must be 4 or 8.","The units digit must be 1 or 3. This gives 41, 43, 81 and 83.","Four of twelve numbers give ~4/12=1/3~.");
ask("Neither of two digits",digits+"Find the chance of using neither 1 nor 4.",draw,[2,5,40],"1/6",
  "Which cards are still available?","Only the digits 3 and 8 can be used. They give 38 and 83.","Both orders count, so the answer is ~2/12=1/6~.");

section("Two independent choices",reader,12,[6,7,8,9],
  "Draw a grid with a row for each score on the first device and a column for each score on the second. Record repeated scores in all their cells. Decide whether counting each label just once is valid.",
  ["A gap of zero","Two independent spinners each give 1, 2 or 3 uniformly. Equal scores occur in three of the nine cells, so the probability of zero difference is ~1/3~."]);
const spinners="A uniform spinner shows 1 to 4. Another independently shows 1 to 6 uniformly. ";
ask("Complete the rectangle",spinners+"How many ordered score pairs and how many different sums are possible?",grid,[4,6,0,5,0],[24,9],
  "Count the cells, then count from the smallest sum to the largest.","There are ~4\\times6=24~ cells.","Sums run from 2 through 10, giving ~10-2+1=9~ distinct sums.","ordered");
ask("Total of seven",spinners+"Find the probability that the sum is 7.",grid,[4,6,0,7,0],"1/6",
  "Start with 1 on the first spinner and work down the rows.","The pairs are ~(1,6),(2,5),(3,4),(4,3)~.","There are four favourable cells out of 24, giving ~1/6~.");
ask("A product of twelve",spinners+"Find the probability of a product of 12.",grid,[4,6,1,12,0],"1/8",
  "Test each factor from 1 to 4 as the first score.","The valid pairs are ~(2,6),(3,4),(4,3)~. The first spinner cannot give 6.","Three pairs give ~3/24=1/8~.");
ask("Compare the prizes",spinners+"A star is awarded when the absolute difference is 1. A dot is awarded for equal scores. By how many favourable pairs does the star exceed the dot?",grid,[4,6,2,1,0],3,
  "Check each row for neighbours of its first score.","Gap one occurs in 1, 2, 2 and 2 cells by row, giving seven. Four cells have equal scores.","The star has ~7-4=3~ more pairs.");

section("Interpret a record",reader,8,[10,11],
  "An expected count is a prediction under a model. A recorded count describes a set of trials. Check the event, denominator and units before comparing them.",
  ["Red lights","A red light is expected once in five presses. If it appears 13 times in 50 presses, the observed fraction is ~13/50~. The expected count was ten, so three extra red lights appeared."]);
ask("The test bench","A switch is predicted to flash on two out of five presses. It flashes 57 times in 150 presses. Give the expected count and the observed probability.",tally,[57,93,2,3],[60,"0.38"],
  "Use the prediction for the count and the data for the rate.","The expected count is ~150(2/5)=60~.","The observed rate is ~57/150=19/50=0.38~.","ordered");
ask("New evidence","The same switch flashes 57 times in 150 presses and 45 times in a further 100. Give the combined rate and its absolute gap from 0.4.", "s8CombineRuns",[57,93,45,55],["0.408","0.008"],
  "Weight each press equally.","Together there are ~57+45=102~ flashes in 250 presses. The rate is ~102/250=0.408~.","The difference from the prediction is ~0.408-0.4=0.008~.","ordered");

section("Defend a conclusion",reader,17,[12,13,14,15,16,17],
  "Challenge a claim by constructing a counterexample or checking every possible result. Compare repeated samples of the same size before making a claim about variation.",
  ["Is this a fair comparison?","One hit out of two trials and fifty out of a hundred both give a half. A single extra hit changes the rates to ~2/3~ and ~51/101~. The small sample moves much further."]);
ask("Test a partition","On a fair die A means below 4 and B means even. Find the probability of belonging to both and then the probability of belonging to neither.", "s8EventWheel",[3,3,2],["1/6","1/6"],
  "Write A and B as lists.","A contains 1, 2, 3. B contains 2, 4, 6. The overlap is 2, and 5 is outside both.","Each region has probability ~1/6~. Having probabilities that add to one does not guarantee complements.","ordered");
ask("Spot the missing branch","Four independent tosses of a fair coin start with a head. Given that first result, what is the chance of exactly two heads overall?", "s8FlipPaths",[3,1,0],"3/8",
  "Keep the first head fixed. Draw only the remaining three tosses.","The remaining routes with one head are HTT, THT and TTH.","These are three of eight equally likely remaining paths, giving ~3/8~.");
ask("An unreliable conclusion","A simulated die gives no sixes in ten rolls and six sixes after fifty rolls in total. How many rolls were added, and what fraction of these added rolls gave a six?",trial,[1,50,2],[40,"3/20"],
  "Subtract the earlier checkpoint.","There were ~50-10=40~ new rolls, with ~6-0=6~ sixes.","The rate in the added rolls was ~6/40=3/20~.","ordered");
ask("A larger sample","Two independently run experiments each use 1000 rolls of the same fair die. One records 157 sixes, the other 176. Give the range of the two proportions.",trial,[1,1000,1],"0.019",
  "Find the difference in counts and use the shared sample size.","The counts differ by ~176-157=19~.","The proportion range is ~19/1000=0.019~.");
ask("Design a test","A six-sector wheel has three green sectors of equal size to the other sectors. Which plan gives useful evidence about its chance of green?", "s8EventWheel",[3,3,3],"Fix 200 spins and record every result",
  "Decide on the number of spins before seeing the results.","A stopping rule based on the observed colour can favour a particular result.","A fixed sample with all results recorded can be compared with the model probability of one half.",["Stop on the first green","Fix 200 spins and record every result","Repeat only the green results"]);
ask("Change the target","A wheel gives green with a predicted probability of 0.5. The record is 92 green in 200 spins. If the next 20 spins bring the rate to exactly 0.5, how many of them were green?",tally,[92,108,1,1],18,
  "Work backwards from the required total.","Half of 220 spins is 110 green results.","The difference is ~110-92=18~ green spins out of the next twenty.");

section("Exit · three justifications",reader,6,[18,19,20],"State the complement, draw a complete sample space and distinguish an estimate from a prediction.");
ask("Exit · rejected tickets","The chance of a ticket being accepted is 0.976. Find the chance of rejection if these are the only outcomes.",scale,[976,1],"0.024",
  "The two chances sum to 1.","The accepted probability is 976 thousandths.","The remaining 24 thousandths give ~0.024~.");
ask("Exit · more than two","Two independent fair spinners each show 1 to 4 in equal sectors. What is the probability that their scores differ by more than 2?",grid,[4,4,2,2,2],"1/8",
  "Only a gap of 3 is large enough.","The favourable pairs are ~(1,4)~ and ~(4,1)~.","The probability is ~2/16=1/8~.");
ask("Exit · predict a frequency","A fair wheel has two gold sectors out of seven equal sectors. In one run there are 17 gold results in 70 spins. Use the record to estimate the gold count for another 210 spins, then give the theoretical expected count.",tally,[17,53,2,5],[51,60],
  "Use two different probabilities on the same 210 trials.","The observed rate predicts ~210(17/70)=51~.","The model gives ~210(2/7)=60~. Neither number is guaranteed.","ordered");

export const probabilityReview8Deck=assemble(lowerLessons[149],groups,cards,{model:grid,seed:[4,6,2,1,0]},{
  hook:"Two events each have probability a half. Is that enough to make them complements?",
  objective:"Choose a suitable sample space, audit a probability claim and use experimental evidence with the correct denominator.",
  success:"I can explain why two events are complementary, list a complete set of outcomes and justify how I combined two samples.",
  codes:"8Sp.01 · 8Sp.02 · 8Sp.03 · 8Sp.04 · TWM.04 · TWM.07",
  homework:"Choose two of the scoring rules in this review. Draw the complete grid and give the win probabilities. Use a repeatable experiment to compare the model with one small and one large sample. Write a correction to a claim a friend might make.",
  examples,notes:[
    ["Complements","An event and its complement cover the whole space once."],
    ["Order","Keep both orders when the devices are distinguishable."],
    ["Arrangements","Without replacement, remove the chosen digit before choosing again."],
    ["Predictions","Use the model for an expectation and the record for an experimental estimate."],
    ["Evidence","Pooling requires comparable trials. Record both totals and hits."]
  ]
});
