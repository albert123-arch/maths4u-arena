import {advancedLessons} from "./public-advanced-lessons";
import type {S1SampleSpacesModel} from "./public-s1-sample-spaces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1SampleSpacesModel>();
const grid="s1SumGrid",trial="s1DieTrial",regions="s1EventRegions",test="s1EventTest",spin="s1SpinWeights";
const start=(...v:number[])=>[...v,0];


section("Choose equally likely outcomes",undefined,10,[1,2,4],
  "The sample space lists possible elementary outcomes. An event consists of the outcomes that meet a condition. For equally likely outcomes divide the favourable count by the total count. Two independent fair dice give equally likely ordered pairs. The possible sums have different numbers of pairs.",
  ["Two equal spinners","Two independent spinners each give 1, 2 or 3 with equal probabilities. The nine ordered pairs include (1, 3), (2, 2) and (3, 1) for a sum of 4. Its probability is ~3/9=1/3~. The sum 6 occurs only at (3, 3), with probability ~1/9~."]);
ask("Count a diagonal","Two independent fair six-sided dice numbered 1 to 6 are rolled. Give the number of ordered pairs with total 5 and the probability of this total, in order.",
  grid,start(5,6,0),[4,"1/9"],"The first die fixes the required value of the second.",
  "The pairs are (1, 4), (2, 3), (3, 2) and (4, 1). Reversing the two different scores gives a different ordered outcome.",
  "There are four favourable pairs out of ~6^2=36~, so the probability is ~4/36=1/9~.","ordered");
ask("Ten or more","Find the probability that two independent fair dice numbered 1 to 6 have total at least 10.",
  grid,start(10,6,1),"1/6","Count sums 10, 11 and 12 separately.",
  "Total 10 has three pairs, 11 has two and 12 has one. A pair cannot produce two different sums.",
  "The favourable count is ~3+2+1=6~ out of 36. The probability is ~1/6~.");
ask("Use the other cells","Find the probability that two independent fair dice numbered 1 to 6 have total strictly below 10.",
  grid,start(10,6,2),"5/6","The excluded totals start at 10.",
  "There are six ordered outcomes with total at least 10, leaving ~36-6=30~ below 10.",
  "The required probability is ~30/36=5/6~. This is the complement of a total of at least 10.");
ask("Compare two four-sided totals","Two independent fair dice have faces 1 to 4. Give the probability of total 5 and then the probability of total 8.",
  grid,start(5,4,0),["1/4","1/16"],"Both fractions start with a denominator of 16.",
  "The four pairs (1, 4), (2, 3), (3, 2), (4, 1) give 5. Only (4, 4) gives 8.",
  "The probabilities are ~4/16=1/4~ and ~1/16~. The two totals are not equally likely.","ordered");
ask("A different pair of dice","Two independent fair dice are each numbered 1 to 5. Find the probability of a total of at least 7.",
  grid,start(7,5,1),"2/5","Count down from the maximum total.",
  "The totals 10, 9, 8 and 7 have 1, 2, 3 and 4 ordered outcomes respectively.",
  "There are ~1+2+3+4=10~ favourable pairs out of 25, giving ~2/5~.");

section("Test the die model",undefined,8,[6,7,9,10],
  "In n trials an observed relative frequency is the event count divided by n. A model probability p gives an expected count ~np~. Actual counts fluctuate. Predict the sixes in 120 rolls, extend the same sample to 600 and try another sample. A larger sample can improve the estimate without guaranteeing a smaller error every time.",
  ["Compare a rate with a prediction","A fair die gives 22 sixes in 120 rolls. The observed rate is ~22/120=11/60~. The model predicts ~120/6=20~ sixes on average. An excess of two on one run does not establish bias."]);
ask("Read the first batch","In sample 2 of the fair die experiment, 27 of 120 rolls are sixes. Give the observed relative frequency as a fraction and then the model’s expected count.",
  trial,start(1,0,2),["9/40",20],"Use 27 for the observation and the model probability for the prediction.",
  "The observed rate is ~27/120=9/40~.",
  "Under the fair model a six has probability ~1/6~, giving an expected ~120/6=20~ sixes.","ordered");
ask("Extend the same run","A die gives 27 sixes in the first 120 rolls and 108 in the first 600. Give the number of sixes in the extra 480 rolls and the observed rate for the full 600.",
  trial,start(5,0,2),[81,"9/50"],"The larger count already includes the first batch.",
  "The extra rolls give ~108-27=81~ sixes.",
  "Use the full count for the overall rate, ~108/600=9/50~. Adding 27 to 108 would count the first batch twice.","ordered");
ask("Double the chance weight","A die model gives face 6 twice the probability of each individual face from 1 to 5. Find the probability of a six and the exact expected number of sixes in 120 rolls.",
  trial,start(1,1,1),["2/7","240/7"],"The five ordinary faces have one weight each.",
  "There are ~5+2=7~ units of probability weight. A six takes two, so its probability is ~2/7~.",
  "The expected count is ~120(2/7)=240/7~. An expectation may be non-integer even though a realised count is an integer.","ordered");
ask("Compare a strongly biased run","Face 6 has weight 5 and each other face has weight 1. A run of 600 rolls produces 299 sixes. Give the expected count and the absolute difference between this count and the observed count.",
  trial,start(5,2,1),[300,1],"Divide the weight of a six by the sum of all six weights.",
  "The model probability of a six is ~5/(5+5)=1/2~. The expected count is 300.",
  "The absolute difference is ~|299-300|=1~.","ordered");
ask("Does more data guarantee improvement?","A fair die gives 20 sixes in the first 120 rolls and 96 in the first 600. Select every statement supported by these figures.",
  trial,start(5,0,1),"The first rate equals the model probability.|The rate after 600 rolls is below the model probability.","Compare the two rates with one sixth.",
  "The first rate is ~20/120=1/6~. The longer run gives ~96/600=4/25~, below ~1/6~.",
  "The longer result is further from the model in this run. A difference in one sample does not prove the die is biased.",
  ["The first rate equals the model probability.","The rate after 600 rolls is below the model probability.","A longer run must always be closer.","These figures prove bias."]);

section("Keep four separate regions",undefined,12,[11,12,13,15],
  "Write ~A\\cap B~ for both events, ~A\\cup B~ for A or B or both, and ~A'~ for the complement of A. Then ~P(A')=1-P(A)~. Count A only, both, B only and neither separately. Inclusive or includes the overlap once. Exactly one omits it. Neither is the complement of inclusive or.",
  ["Two skills","Of 20 people, 11 can sew, 8 can knit and 4 can do both. The four regions are 7 sew only, 4 both, 4 knit only and 5 neither. A uniformly chosen person has probability ~15/20=3/4~ of at least one skill and ~11/20~ of exactly one."]);
ask("Fill the missing counts","Of 24 club members, 12 cycle, 8 swim and 5 do both. Give the counts who cycle only, swim only and do neither, in order.",
  regions,start(5,0,0),[7,3,9],"Remove the overlap from each individual count.",
  "Cycling only gives ~12-5=7~ and swimming only gives ~8-5=3~.",
  "The first three regions contain ~7+5+3=15~ people. The other ~24-15=9~ do neither.","ordered");
ask("Inclusive or","Of 24 members, 12 cycle, 8 swim and 5 do both. One member is chosen uniformly. Find the probability of cycling or swimming or both.",
  regions,start(5,0,0),"5/8","Adding the two event counts includes the common members twice.",
  "The number in the union is ~12+8-5=15~.",
  "The probability is ~15/24=5/8~. Those who do both belong in this event.");
ask("Exactly one and neither","Of 24 members, 12 cycle, 8 swim and 5 do both. Give the probabilities that a uniformly chosen member does exactly one activity and does neither, in order.",
  regions,start(5,2,0),["5/12","3/8"],"Use the two single-activity regions for the first answer.",
  "There are ~7+3=10~ people doing exactly one, giving ~10/24=5/12~.",
  "Nine do neither, giving ~9/24=3/8~. The remaining probability belongs to people doing both.","ordered");
ask("Find the overlap","Of 30 volunteers, 12 can drive and 10 can translate. A uniform choice has probability ~3/5~ of at least one skill. How many volunteers have both skills?",
  regions,start(3,0,1),4,"Recover the count in the union first.",
  "The union contains ~30(3/5)=18~ volunteers.",
  "The two skill counts add to 22. The extra ~22-18=4~ counts are the four people who were counted twice.");
ask("Not both or not A","Of 36 people, 18 belong to A, 12 to B and 7 to both. For a uniform choice give the probability of not belonging to both, then the probability of not belonging to A.",
  regions,start(7,6,2),["29/36","1/2"],"Take the complement of the particular event named in each part.",
  "The complement of the intersection contains ~36-7=29~ people, giving ~29/36~.",
  "The complement of A contains ~36-18=18~ people, giving ~18/36=1/2~.","ordered");

section("Distinguish exclusion and independence",undefined,12,[16,17,19],
  "Mutually exclusive events have no common outcome. Independent events satisfy ~P(A\\cap B)=P(A)P(B)~. For two events of positive probability, mutual exclusion makes independence impossible. If one event is impossible its probability and the intersection probability are both zero, so test the definition directly.",
  ["A number from 1 to 8","Choose a label uniformly. Let A mean even and B mean at most 4. Their common labels are 2 and 4. The intersection probability ~2/8=1/4~ equals the product ~(4/8)(4/8)~. They are independent and can happen together."]);
ask("Even and divisible by three","Choose a label uniformly from 1 to 6. A means even and B means divisible by 3. Give the probability of the intersection and then the product of the two individual probabilities.",
  test,start(1,3,0),["1/6","1/6"],"The only common label is 6.",
  "A contains 2, 4, 6 and B contains 3, 6. The intersection has probability ~1/6~.",
  "The product is ~(3/6)(2/6)=1/6~. The equality confirms independence, even though the events overlap.","ordered");
ask("Even and odd","Choose a label uniformly from 1 to 6. A means even and B means odd. Select every true statement.",
  test,start(0,3,0),"They are mutually exclusive.|They are dependent.|Their union is certain.","Test for overlap and then compare the intersection probability with the product.",
  "No label is both even and odd. Every label is one of the two, so the intersection is empty and the union is certain.",
  "The product is ~1/2\\times1/2=1/4~, different from the intersection probability 0. The events are dependent.",
  ["They are mutually exclusive.","They are independent.","They are dependent.","Their union is certain."]);
ask("An event inside another","Choose a label uniformly from 1 to 8. A means even and B means a multiple of 4. Give the intersection probability and then the product of the event probabilities.",
  test,start(2,4,0),["1/4","1/8"],"Every multiple of four is even.",
  "The intersection is B, containing 4 and 8. Its probability is ~2/8=1/4~.",
  "The product is ~(4/8)(2/8)=1/8~. The unequal values show dependence.","ordered");
ask("Test a proposed independence claim","A label from 1 to 10 is selected uniformly. A means odd and B means at most 3. Find the intersection probability minus the product of the individual probabilities.",
  test,start(4,5,1),"1/20","Count 1 and 3 in the intersection.",
  "The intersection probability is ~2/10=1/5~. The individual probabilities are ~5/10~ and ~3/10~.",
  "The difference is ~1/5-(1/2)(3/10)=1/20~. It is non-zero, so the claim of independence fails.");
ask("An impossible event","A label is chosen uniformly from 1 to 6. A means even and B means greater than 6. Which description is correct?",
  test,start(6,3,0),"Mutually exclusive and independent","Test the two definitions rather than assuming the events have positive probability.",
  "B has no outcomes, so the intersection is empty. This makes the events mutually exclusive.",
  "Also ~P(A)P(B)=(1/2)(0)=0=P(A\\cap B)~. They satisfy the independence test.",
  ["Mutually exclusive and independent","Mutually exclusive and dependent","Independent but able to occur together","Dependent and able to occur together"]);

section("Weight a two-stage experiment",undefined,11,[21,22,24,27],
  "Suppose a spinner has equal sectors but colours occupy different numbers of sectors. Two independent spins make ordered sector pairs equally likely. For a given ordered colour pair multiply the two colour probabilities. Add the weights of disjoint pairs that satisfy the event. A colour grid with nine cells need not give each cell probability one ninth.",
  ["A small colour grid","Four equal sectors are red, red, blue and green. For two independent spins there are 16 ordered sector pairs. Matching colours give ~2^2+1^2+1^2=6~ pairs and probability ~6/16=3/8~."]);
ask("Matching colours","A spinner has six equal sectors, three red, two blue and one green. Spin it independently twice. Find the probability of matching colours.",
  spin,start(3,2,2),"7/18","Add the probabilities of RR, BB and GG.",
  "There are 36 equally likely sector pairs. Matching colours give ~3^2+2^2+1^2=14~ pairs.",
  "The probability is ~14/36=7/18~. The three matching colours have different weights.");
ask("Exactly one red","Two independent spins each have three red, two blue and one green sector of equal size. Find the probability of exactly one red.",
  spin,start(3,2,1),"1/2","There are three red and three non-red sectors.",
  "Red followed by non-red contributes ~(3/6)(3/6)=1/4~.",
  "The reverse order contributes another quarter. These cannot both happen, so the result is ~1/2~.");
ask("One red and one blue","A spinner has three red, two blue and one green sector, all equal in size. For two independent spins, find the probability of a red and a blue in either order.",
  spin,start(3,2,5),"1/3","Include both RB and BR.",
  "The first order has ~3(2)=6~ sector pairs. The other gives ~2(3)=6~.",
  "There are 12 favourable outcomes among 36, giving ~1/3~.");
ask("No red","A spinner has six equal sectors with three red, two blue and one green. Two independent spins are made. What is the probability of no red?",
  spin,start(3,2,4),"1/4","Either blue or green qualifies on each spin.",
  "The chance of avoiding red on one spin is ~3/6=1/2~.",
  "Independence gives ~(1/2)^2=1/4~ for two non-red results.");
ask("Change the colours","A spinner has six equal sectors, four red, one blue and one green. On two independent spins find the probability of matching colours.",
  spin,start(4,1,2),"1/2","Use the new sector counts even though there are still three colours.",
  "The matching pairs have total weight ~4^2+1^2+1^2=18~.",
  "There are 36 ordered sector pairs. The probability is ~18/36=1/2~.");
ask("Different colours","A spinner has four equal sectors, two red, one blue and one green. Find the probability of different colours on two independent spins.",
  spin,start(2,1,3),"5/8","Subtract the matching outcomes from all outcomes.",
  "The total number of ordered sector pairs is 16. Matching outcomes have weight ~4+1+1=6~.",
  "Different colours have weight ~16-6=10~, giving ~10/16=5/8~.");
ask("Recover the red count","A spinner has two blue sectors, one green sector and between one and four red sectors. All sectors are equal. Two independent spins give one red and one blue in either order with probability ~1/4~. Find the red sector count.",
  spin,start(2,2,5),1,"Let r count red sectors. Then count both orders of one red and one blue.",
  "There are ~4r~ favourable pairs out of ~(r+3)^2~. Equating the fraction to a quarter gives ~16r=(r+3)^2~.",
  "Rearranging gives ~(r-1)(r-9)=0~. Only ~r=1~ is in the allowed range. The grid then gives 4 favourable pairs out of 16.");

section("Choose the correct test",undefined,7,[28,29,30],
  "Decide whether the listed outcomes are equally likely. Choose a complement when it has fewer cases. When comparing two events, check their intersection separately from the product of the probabilities. Use the event descriptions to decide whether the common region must be included.",
  ["A quick complement","Two fair independent four-sided dice numbered 1 to 4 are rolled. To find the probability of a total above 3, remove (1, 1), (1, 2) and (2, 1). The probability is ~1-3/16=13/16~."]);
ask("Remove the upper corner","Two independent fair dice numbered 1 to 6 are rolled. Find the probability of a total strictly less than 11.",
  grid,start(11,6,2),"11/12","Count totals 11 and 12 first.",
  "Only (5, 6), (6, 5) and (6, 6) reach at least 11.",
  "Their complement has ~36-3=33~ outcomes. The required probability is ~33/36=11/12~.");
ask("Rebuild both regions","Among 30 people, 12 belong to A, 10 belong to B and 14 belong to exactly one of the two. Give the number in both groups and then the number in neither.",
  regions,start(4,2,1),[4,12],"The sum of the two individual counts counts each common member twice.",
  "Write x for the overlap. Then ~12+10=14+2x~, giving ~x=4~.",
  "The union contains ~14+4=18~ people, leaving ~30-18=12~ in neither group.","ordered");
ask("Overlapping and independent","Choose a label uniformly from 1 to 12. A means even and B means at most 2. Give the probability of their intersection and the product of their probabilities, in order.",
  test,start(3,6,0),["1/12","1/12"],"Compare the common label count with the product of the two fractions.",
  "Only label 2 belongs to both events. The intersection probability is ~1/12~.",
  "The product is ~(6/12)(2/12)=1/12~. The probabilities agree, so the events are independent and can occur together.","ordered");

export const s1SampleSpacesDeck=assemble(advancedLessons.find(l=>l.id==="s1SampleSpaces")!,groups,cards,{model:trial,seed:start(1,0,2)},{
  hook:"A fair die gives exactly 20 sixes in 120 rolls. Will extending the same run to 600 necessarily give exactly 100?",
  objective:"Build sample spaces, compare observed and model probabilities, and distinguish inclusive or, complements, mutual exclusion and independence.",
  success:"I can justify the weights of outcomes, interpret an experiment and use separate tests for exclusion and independence.",
  codes:"9709 S1 · 5.3 Probability · Sample spaces and event relations",
  homework:"Find the probability of a sum below 6 on two fair independent dice numbered 1 to 6. Among 40 people, 18 choose A, 17 choose B and 9 choose both. Find the probability of exactly one for a uniform choice. On two independent spins of five equal sectors with two red, two blue and one green, find the probability of matching colours.",
  examples,notes:[
    ["Sample space","A count ratio needs equally likely elementary outcomes."],
    ["Experiment","The expected count is ~np~. An individual sample can differ."],
    ["Regions","Inclusive or includes the overlap once. Exactly one omits it."],
    ["Independence","Check ~P(A\\cap B)=P(A)P(B)~ separately from exclusion."],
    ["Weights","Multiply for independent stages and add disjoint favourable outcomes."]
  ]
});
