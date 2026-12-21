import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const single="prob-single-events",trials="prob-relative-frequency",grid="prob-sample-spaces",venn="prob-two-set-venn",tree="prob-trees-with-replacement";

section("Start with the outcomes",single,6,[1,3,5],"Identify the equally likely objects before using a fraction. Check that every probability lies between 0 and 1 inclusive.",
  ["A repeated letter","Six tiles read BANANA. A random tile has probability 3/6 = 1/2 of carrying A. The denominator counts the six tiles even though there are only three different letters."]);
ask("Mark the scale","Select every value that could be a probability.","chScale",[0,100],"0|7/8|100%",
  "Include both endpoints.","A probability must be at least zero and at most one. Here 100% means 1.","Zero, 7/8 and 100% are valid. A negative number and a number above one are excluded.",["0","−0.02","7/8","1.07","100%"]);
ask("A marker from a pouch","A pouch contains 6 circles, 3 triangles and 1 square on otherwise identical markers. One is selected randomly. Find P(circle).","thBag",[6,3,1],"3/5",
  "Count all the markers first.","There are 6 + 3 + 1 = 10 markers.","Six are circles, so P(circle) = 6/10 = 3/5.");
ask("A divisor on a card","One of the cards numbered 1 through 16 is selected at random. What is the probability its number divides 12 exactly?","thCards",[16,4,12,0],"3/8",
  "List the factor pairs, including 1 and 12.","The successful cards are 1, 2, 3, 4, 6 and 12.","Six of the sixteen qualify, giving 6/16 = 3/8.");
ask("Count squares","The cards are numbered from 1 to 21. One card is drawn uniformly. Find the probability of a square number greater than 1.","thCards",[21,3,2,0],"1/7",
  "Start with the squares shown in the model and remove any value that fails the second condition.","The squares are 1, 4, 9 and 16. Only 4, 9 and 16 are greater than 1.","The chance is 3/21 = 1/7.");
ask("A wheel with three labels","A fair wheel has twelve equal sectors carrying five As, four Bs and three Cs. Why is a chance of 1/3 for each letter incorrect?","thWheel",[5,4,0],"The physical sectors have equal areas but the labels occur different numbers of times",
  "Look at the sector positions before the letters.","The chances of A, B and C are respectively 5/12, 4/12 and 3/12.","Only B has chance 1/3.",
  ["The physical sectors have equal areas but the labels occur different numbers of times","All letters must be equally likely on a fair wheel","The next letter depends on the previous spin"]);
ask("Change the contents","There are three circle tokens and five triangle tokens. A square token is added, then a circle token is relabelled with a square. Find the chance of a square on one random draw.","thBag",[3,5,0],"2/9",
  "Only the first change increases the total.","Adding a square gives nine tokens. Changing one label leaves the total at nine.","There are now two square tokens. The probability is 2/9.");

section("Use observed evidence",trials,7,[7,8,12],"Use all recorded trials. Compare proportions when the sample sizes differ and explain the limits of a prediction.",
  ["Combine two sessions","A robot scores 6 hits from 10 throws, then 9 from 30. The combined estimate is 15/40 = 3/8. Averaging the two percentages would give too much weight to the shorter session."]);
ask("Calibration run","A scanner reads 27 codes correctly and fails to read 48. Estimate the probability that it reads the next similar code correctly.","chTally",[27,48],"9/25",
  "Failures are trials too.","There are 75 recorded attempts.","The estimate is 27/75 = 9/25.");
ask("Merge two logs","A sensor detects 11 of 20 passages on Monday and 24 of 80 on Tuesday. Combine both logs to estimate its detection probability.","chPool",[11,9,24,56],"7/20",
  "Add counts before dividing.","The two days give 35 detections from 100 passages.","The pooled estimate is 35/100 = 7/20.");
ask("Forecast returns","In a trial, 14 of 50 envelopes were returned. Using this rate, how many returns would you expect from a similar batch of 300?","coPlan",[28,300,0],84,
  "A batch of 300 is six times the size of the trial.","Estimate the chance of return as 14/50 = 0.28.","The expected number is 300 × 0.28 = 84.");
ask("Which has the higher rate?","A scores 21 hits from 35 attempts. B scores 19 hits from 30 attempts. Which has the higher observed hit rate?","chPool",[21,14,19,11],"B",
  "Compare both rates in thirtieths.","A scores 21/35 = 3/5 = 18/30. B scores 19/30.","B has the higher rate despite fewer hits.",["A","B","Equal rates"]);
ask("One missing total","A machine accepted 72 parcels. The relative frequency of acceptance was 0.75. How many parcels were tested?","chTally",[72,24],96,
  "Find the whole when three quarters is known.","Three quarters of the whole equals 72, so one quarter is 24.","Four quarters give 96 parcels.");
ask("Short-run variation","A model predicts 35% successes. In the lab compare several runs of 20 and 200 trials. Which statement can be defended without knowing the next random outcome?","chRun",[35,20,2],"A larger sample can still depart from the model",
  "A probability is a prediction over repetitions.","For 200 trials the expected number is 70. The observed count can differ.","More trials generally improve the estimate, but a particular longer run can still be further from 35%.",
  ["Every run of 20 gives seven successes","A larger sample can still depart from the model","The 200th trial compensates for earlier misses"]);

section("Find the missing part",single,6,[13,16,18],"A complement includes every other outcome. Use the whole probability or the whole number of trials as a check.",
  ["A complete tally","A delivery is early, on time or late. With 18 early, 61 on time and 21 late, the share that is not on time is (18 + 21)/100 = 0.39."]);
ask("Unread tags","A random tag can be read on the first pass with probability 0.965. Find the probability it cannot be read on the first pass.","coBalance",[193,7],"7/200",
  "Use the complement of success.","A tag either can or cannot be read on this pass.","1 − 0.965 = 0.035 = 7/200.");
ask("Exclude one column","A log contains 28 morning, 19 afternoon and 13 evening bookings. One is chosen uniformly. Find the probability it is not an afternoon booking.","coTable",[28,19,13,2],"41/60",
  "Which two parts stay in the count?","There are 60 bookings and 19 must be excluded.","The chance is (60 − 19)/60 = 41/60.");
ask("Outside a set of cards","One card is chosen from cards 1 to 22, each equally likely. Find the probability that it is not a multiple of 4.","thCards",[22,1,4,1],"17/22",
  "Find how many multiples to exclude.","The multiples are 4, 8, 12, 16 and 20.","Seventeen of the twenty-two cards remain, so the probability is 17/22.");
ask("Two forecasts","A ticket machine checks a ticket successfully on the first attempt with probability 0.94. For 250 tickets give the expected numbers of first-attempt successes and failures in order.","coPlan",[94,250,0],[235,15],
  "Use the same number of trials in each calculation.","The expected successes are 250 × 0.94 = 235.","The failures account for 250 − 235 = 15. Both counts add to 250.","ordered");
ask("Reverse the forecast","A factory expects 18 out of 450 components to fail a test. What probability of passing did it use?","coPlan",[96,450,1],"24/25",
  "Calculate the failure probability first.","The failure probability is 18/450 = 1/25.","The probability of passing is 1 − 1/25 = 24/25.");
ask("Read the prime rule","A card is taken at random from cards 1 to 18. Event A is drawing a prime. Enter P(A) and P(not A), in order.","thCards",[18,2,2,0],"7/18,11/18",
  "Check how you classified the number 1.","The seven primes are 2, 3, 5, 7, 11, 13 and 17. The number 1 belongs outside A.","The two probabilities are 7/18 and 11/18.","ordered");

section("Organise the possibilities",grid,8,[19,22,24],"Count outcomes by position, keeping the order of the two results. Test the score rule on every cell.",
  ["A score can repeat","Independent fair spinners show 1 to 2 and 1 to 4. A product of 4 appears at (1, 4) and (2, 2). Its chance is 2/8 = 1/4."]);
ask("Narrow rectangle","Two independent fair spinners show 1 to 3 and 1 to 6. Give the size of the sample space and then the probability that the sum is 7.","psGrid",[3,6,1,7],"18,1/6",
  "For each first result, find its partner.","There are 3 × 6 = 18 cells. The pairs (1, 6), (2, 5) and (3, 4) qualify.","The three cells give 3/18 = 1/6.","ordered");
ask("A fixed difference","Two independent fair dice numbered 1 to 6 are thrown. Find the probability that their scores differ by 4.","psGrid",[6,6,3,4],"1/9",
  "Both orders give the same gap.","The four pairs are (1, 5), (5, 1), (2, 6) and (6, 2).","The probability is 4/36 = 1/9.");
ask("An odd product","Two fair spinners show 1 to 5 and 1 to 4 independently. What is the chance that the product is odd?","psEvent",[5,4,2,2],"3/10",
  "Use the complement of the product being divisible by two.","Both results must be odd. There are three odd labels on the first wheel and two on the second.","Six of twenty pairs qualify, giving 3/10.");
ask("Repeated values","Two fair dice, each marked 1, 1, 2, 2, 3, 3, are rolled independently. What is the chance of a total of 4?","psFaces",[2,2,1,4],"1/3",
  "Distinguish face positions even when the printed scores match.","The three score pairs are (1, 3), (2, 2) and (3, 1). Each occurs in four face pairs.","The probability is 12/36 = 1/3.");
ask("Higher first score","Two independent fair spinners each have labels 1 to 5. What is the probability the first score is strictly higher?","psEvent",[5,5,5,2],"2/5",
  "Remove the diagonal before using symmetry.","Five of the 25 pairs are ties. The other 20 split equally between first higher and second higher.","There are 10 favourable cells, giving 10/25 = 2/5.");
ask("Two meanings of a six","Two ordinary fair dice are rolled independently. Enter the probability of at least one six and then of two sixes.","psEvent",[6,6,3,6],"11/36,1/36",
  "Look at the shared cell of the last row and the last column.","At least one six covers 6 + 6 − 1 = 11 cells. Both sixes occupy just the shared cell.","The probabilities are 11/36 and 1/36.","ordered");
ask("Expected sums","A pair of ordinary fair dice is thrown independently 288 times. How many totals of 9 are expected?","psSample",[9,288,1],32,
  "Locate the four ways to score 9.","The pairs (3, 6), (4, 5), (5, 4) and (6, 3) give probability 4/36 = 1/9.","The expected count is 288 ÷ 9 = 32.");

section("Choose between a diagram and a tree",venn,8,[26,28,31],"Use one diagram for membership of two sets and a path for successive independent turns. Explain each sum and product.",
  ["One member or two draws?","A team has eight walkers, five cyclists and three who do both. This accounts for 8 + 5 − 3 = 10 distinct people. If two names are drawn with replacement, each draw starts again with the whole team."]);
ask("A community garden","Of 45 volunteers, 20 water plants, 18 keep records and 7 do both. One name is chosen at random. Find the probability the person does at least one of those jobs.","peVenn",[13,7,11,14,1],"31/45",
  "One person can belong to both lists.","Subtract the seven duplicated names once. The union has 20 + 18 − 7 = 31 names.","The probability is 31/45.");
ask("Exclusive membership","A club has 26 pupils. Eleven are in drama only, eight are in dance only and five are in both. Find the chance a randomly chosen pupil is in exactly one of the groups.","peVenn",[11,5,8,2,3],"19/26",
  "Check the meaning of only in the given counts.","The five members of both groups are already excluded from the two single counts.","Add 11 and 8 to get 19. The chance is 19/26.");
ask("Independence on a grid","Of 36 tickets, 12 have a star, 15 have a border and 5 have both. One ticket is selected uniformly. Which description is correct?","peTest",[7,5,10,14],"The events are independent and can occur together",
  "Compare the product with the actual shared probability.","The product is 12/36 × 15/36 = 5/36.","That equals the positive joint probability. The events are independent and overlap.",
  ["The events cannot occur together","The events are independent and can occur together","Any overlap proves dependence"]);
ask("Use both orders","A bag contains 2 red and 3 blue counters. Draw at random twice, replacing and mixing between draws. Find the probability of one red and one blue in either order.","peTree",[2,3,2,3,5],"12/25",
  "Draw two different paths.","Red then blue gives 2/5 × 3/5 = 6/25. The reverse order gives another 6/25.","The total probability is 12/25.");
ask("Unchanged denominator?","Four of ten identical discs carry a dot. A disc is drawn and set aside. Which claim is correct about a second random draw? Compare this with the replacement tree in the lab.","peTree",[4,6,4,6,1],"Nine discs remain and the dot count depends on the first result",
  "Work out what remains after each possible first result.","After a dot there are three dotted discs left. After a plain disc there are four.","The second denominator is nine in both cases. The two dot branches would be 3/9 and 4/9.",
  ["The second branches both have probability 4/10 of a dot","Nine discs remain and the dot count depends on the first result","The second draw must match the first"]);
ask("A relay system","Two relays work independently with probabilities 0.9 and 0.8. A circuit works if at least one relay works. Find the probability the circuit works.","peTree",[9,1,4,1,7],"49/50",
  "Focus on the one way the circuit can fail.","The relays fail together with probability 0.1 × 0.2 = 0.02.","The circuit works with probability 1 − 0.02 = 0.98 = 49/50.");

section("Exam-style problems · frequency",trials,9,[32,35,37],"Show the total number of trials and keep exact fractions until you have scaled an estimate.",
  ["A missing tally","A player tries 50 shots. A hit rate of 0.64 means 32 hits, leaving 18 misses. If ten further attempts are all hits, the new rate is 42/60 = 0.7."]);
ask("Missing station total","A bike survey counted 120 journeys at three stations. Station A recorded 38, and B recorded 47. Give the missing frequency for C and its relative frequency, in order.","coTable",[38,47,35,3],"35,7/24",
  "Every journey was recorded at exactly one station.","Station C recorded 120 − 38 − 47 = 35 journeys.","The relative frequency is 35/120 = 7/24.","ordered");
ask("Join the surveys","In a sample of 80 journeys, 30% used a bridge. In a second sample of 120 journeys, 45% used it. Give the two bridge counts and the combined relative frequency, in order.","chPool",[24,56,54,66],"24,54,39/100",
  "Convert each percentage using its own sample size.","The bridge counts are 0.30 × 80 = 24 and 0.45 × 120 = 54.","The combined share is 78/200 = 39/100.","ordered");
ask("Find a lost entry","A goalkeeper saved 18 of the first 30 shots and then faced 20 more. The overall save rate became 68%. How many of the last 20 shots were saved?","chPool",[18,12,16,4],16,
  "Find the final number of saves.","The final 50 shots include 0.68 × 50 = 34 saves.","The later session accounts for 34 − 18 = 16 saves.");
ask("Tally and predict","Out of 150 products, 9 need repair. Estimate the probability of no repair and the number needing no repair in a similar batch of 850. Give both answers in order.","coPlan",[94,850,0],"47/50,799",
  "Determine the good share from the sample.","There are 141 good products, a share of 141/150 = 47/50.","Scale the estimate by 850 to get 47 × 17 = 799 products.","ordered");
ask("Inconsistent totals","A record of 90 single spins lists 29 As, 41 Bs and 22 Cs. Exactly one letter appears per spin. Which statement must be true?","coTable",[29,41,22,1],"The recorded counts total two more than the number of spins",
  "Check the sum before calculating any percentages.","The counts total 29 + 41 + 22 = 92.","The excess is two. The totals alone do not identify which entry needs correction.",
  ["There were definitely two extra As","The recorded counts total two more than the number of spins","The three relative frequencies add to 1"]);
ask("Reach the target","A basketball player has scored on 27 of 45 throws. She makes every one of her next throws. What is the smallest number of further throws needed to reach a success rate of at least 70%?","chTally",[27,18],15,
  "Both the successes and the total increase. The number of misses is fixed.","There are 18 misses. For these to be at most 30% of the total, the total must be at least 18 ÷ 0.30 = 60.","She needs 60 − 45 = 15 more throws. Then 42/60 = 70%.");
ask("Risk from the sample","A batch of 400 parts is expected to include 12 faulty parts. A sample of 100 from a similar process contains 5 faulty parts. Enter the model percentage and the observed percentage as numbers, then the difference in percentage points.","coPlan",[3,400,0],[3,5,2],
  "Use each count with its own total.","The model gives 12/400 × 100 = 3%. The sample gives 5/100 × 100 = 5%.","The difference is 5 − 3 = 2 percentage points.","ordered");

section("Exam-style problems · scoring",tree,9,[39,42,45],"Translate a score into disjoint outcomes and include every permissible order. Check a threshold at its boundary.",
  ["Two routes to five","A fair spinner has labels 1, 2 and 3. Two independent spins sum to 5 in the orders (2, 3) and (3, 2). Their total probability is 2 × 1/9 = 2/9."]);
ask("A prize total","Two independent fair wheels have numbers 1 to 4 on one and 1 to 5 on the other, once each on equal sectors. A prize requires a sum of at least 8. Give the probability of a prize and the expected number of prizes in 160 plays.","psEvent",[4,5,1,8],"3/20,24",
  "List the pairs giving exactly 8 as well as those giving more.","The winning pairs are (3, 5), (4, 4) and (4, 5), a chance of 3/20.","The expected prize count is 160 × 3/20 = 24.","ordered");
ask("Target products","An ordinary fair die and an independent fair spinner numbered 1 to 4 produce two scores. Which products can each be made by exactly two ordered pairs? Select all that apply.","psGrid",[6,4,2,12],"8|3",
  "Check the range on each axis. Try every first score from 1 to 6.","Eight has (2, 4) and (4, 2). Ten has only (5, 2). Nine has only (3, 3).","Twelve has (3, 4), (4, 3) and (6, 2). Three has (1, 3) and (3, 1), giving exactly two ways like eight.",
  ["8","9","10","12","3"]);
ask("Two prize bands","Two ordinary fair dice are thrown independently. A small prize is given for a sum of 10 and a large prize for a sum of 11 or 12. Find the probability of any prize.","psEvent",[6,6,1,10],"1/6",
  "The three sums are mutually exclusive.","There are 3 ways to score 10, 2 to score 11 and 1 to score 12.","The six winning pairs give 6/36 = 1/6.");
ask("A repeated symbol","A fair spinner gives two points on 2 of its 5 equal sectors and zero points on the others. Three independent spins are made. Find the probability of a total of exactly two points.","peRepeat",[2,3,3,4],"54/125",
  "Exactly one of the three spins must score.","One order, score then two blanks, has probability 2/5 × 3/5 × 3/5 = 18/125.","The score could come first, second or third. Multiply by 3 to obtain 54/125.");
ask("A score of four","Each of three independent throws scores either 2 points with probability 1/3 or 0 points otherwise. Find the probability that the total is 4.","peRepeat",[2,1,3,4],"2/9",
  "Treat a blank as the event to count in the lab. Exactly one throw must be blank.","Two scores and a blank in one particular order have probability 1/3 × 1/3 × 2/3 = 2/27.","There are three positions for the blank, so the required probability is 6/27 = 2/9.");
ask("Maximum score wins","Two independent fair spinners are numbered 1 to 4. The higher result is the final score, with ties taking that same score. Find the probability that the final score is 3.","psGrid",[4,4,4,3],"5/16",
  "Count scores at most 3, then subtract scores at most 2.","There are 3 × 3 = 9 pairs with maximum at most 3 and 2 × 2 = 4 with maximum at most 2.","Five pairs have maximum exactly 3, giving probability 5/16.");
ask("Two ways to qualify","Two independent machines each give a pass or a fail. The first passes with probability 3/5 and the second with probability 1/4. A contestant qualifies if both give the same result. Give the probability of qualifying and the expected number of qualifiers from 240 contestants.","peTree",[3,2,1,3,6],"9/20,108",
  "Both passes and both failures count.","Both pass has probability 3/20 and both fail has probability 2/5 × 3/4 = 6/20. The sum is 9/20.","The expected number is 240 × 9/20 = 108.","ordered");

section("Exit check",grid,7,[46,47,48],"Use an observed rate, exclude an overlap correctly and count ordered pairs.");
ask("Exit · combine two samples","One camera finds 17 of 25 moving objects. A second trial of the same camera finds 22 of 35. Estimate the overall detection probability.","chPool",[17,8,22,13],"13/20",
  "Use the same weight for each object.","There are 17 + 22 = 39 detections from 25 + 35 = 60 opportunities.","The estimate is 39/60 = 13/20.");
ask("Exit · outside both groups","Of 72 names, 30 are on list A and 26 on list B, with 14 on both. Find the probability a name chosen uniformly from the 72 is on neither.","peVenn",[16,14,12,30,4],"5/12",
  "Form the union before subtracting.","The names on at least one list total 30 + 26 − 14 = 42.","The remaining 30 give probability 30/72 = 5/12.");
ask("Exit · an exact product","Two independent fair spinners each show 1 to 5. Find the probability of a product of 6.","psGrid",[5,5,2,6],"2/25",
  "Check whether 6 appears on either spinner.","Only (2, 3) and (3, 2) qualify. A pair using 1 would require a 6.","There are 25 equally likely pairs, so the answer is 2/25.");

export const probabilityReviewDeck=assemble(course[46],groups,cards,{model:"thWheel",seed:[5,4,0]},{
  hook:"Three letters appear on a wheel. What would you have to check before offering the same prize for each letter?",
  objective:"Select a probability model, justify the outcomes and check predictions against observed frequencies.",
  success:"I can distinguish a model from an estimate, correct a double count and explain why I add or multiply.",
  codes:"C8.1 / E8.1 · C8.2 / E8.2 · C8.3 / E8.3",
  homework:"Design a game with two fair four-sided spinners. Draw the grid and choose a winning rule with probability 3/8. Predict the wins in 32 plays, then record a trial and compare. Explain how adding a second winning rule could cause double counting.",
  examples,
  notes:[
    ["Scale","An impossible event has probability 0 and a certain event has probability 1. An event and its complement fill the whole scale together."],
    ["Sample","Estimate a chance by dividing the count of successes by all attempts. When combining samples, add the counts before dividing."],
    ["Prediction","The expected frequency is the number of trials multiplied by the probability. One observed count may differ."],
    ["Outcomes","Count positions on fair devices, including repeated labels. In a grid the row and column have different roles."],
    ["Combination","An inclusive or counts the overlap once. Multiply along a tree path, then add separate winning paths. Check whether a draw changes the next set of chances."]
  ]
});
