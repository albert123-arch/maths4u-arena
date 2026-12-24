import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-probability-experiments";

section("Choose and record a hit",reader,8,[1,2,4,6],"Define one trial and keep a tally of every outcome, including misses.",
  ["Which side lands up?","A model boat is tipped into a tub 30 times under the same conditions. It lands upright 21 times. The experimental probability of landing upright is ~\\frac{21}{30}=0.7~. This is an estimate for the next launch."]);
ask("A cork experiment","A cork can land on its side or on either flat end. You want to estimate the chance that it lands on a flat end. Choose every sound procedure.","chTally",[0,0],"Use the same drop height and surface|Record either end as a hit|Count side landings as trials too",
  "Agree on the event before making the first drop.","Use consistent conditions. Decide that either end counts as a hit and the side counts as a miss.","Counting all drops makes the denominator meaningful. Two named outcomes need not be equally likely.",
  ["Use the same drop height and surface","Record either end as a hit","Ignore side landings","Count side landings as trials too","Assume both outcomes have probability one half"]);
ask("First tray of results","A cork lands on a flat end 11 times in 40 drops. Give the number of misses, the hit fraction and the hit percentage as a number.","chTally",[11,29],[29,"11/40",27.5],
  "Count every drop.","The side count is ~40-11=29~. The observed fraction is ~\\frac{11}{40}~.","Multiplying by 100 gives 27.5%.","ordered");
ask("Repeat the drops","A second cork lands on a flat end 8 times and on its side 17 times. Give total drops and the decimal estimates for flat end and side.","chTally",[8,17],[25,0.32,0.68],
  "Both outcomes use the same denominator.","Twenty-five trials give fractions ~\\frac8{25}~ and ~\\frac{17}{25}~.","The decimals 0.32 and 0.68 total one.","ordered");
ask("Add one drop","A test currently has 4 hits and 5 misses. One further drop is a hit. Give the new hit count, trial count and decimal estimate.","chTally",[4,5],[5,10,.5],
  "A hit changes both numerator and denominator.","The number of hits increases to five and the total to ten.","The new fraction is ~\\frac5{10}=0.5~.","ordered");
ask("Add a miss","A target game has 9 hits from 14 throws. The next throw misses. Give the total misses, total throws and new hit fraction.","chTally",[9,5],[6,15,"3/5"],
  "The hit count stays fixed.","The original five misses become six and there are fifteen throws.","The estimate is ~\\frac9{15}=\\frac35~.","ordered");
ask("Reclassify an entry","A scorer records 18 hits and 12 misses. One marked hit should have been a miss. Give corrected hits, misses and the corrected fraction of hits.","chTally",[18,12],[17,13,"17/30"],
  "No new attempt was made.","Move one record across. Seventeen hits and thirteen misses still total thirty.","The corrected estimate is ~\\frac{17}{30}~.","ordered");

section("From counts to estimates",reader,10,[7,9,11,13,15],"Use proportions to compare different numbers of trials. Work backwards from an exact reported fraction.",
  ["Compare like quantities","Team A hits 14 of 20 targets. Team B hits 30 of 50. The proportions are 70% and 60%. Team B has more hits, but Team A has a higher observed rate."]);
ask("Ten launches","A folded glider lands inside a hoop on attempts 1, 3, 4 and 9 out of ten. Give the hit and miss fractions, then the number of hits expected in 50 similar attempts using this estimate.","chTally",[4,6],["2/5","3/5",20],
  "Count successes in the list.","Four hits give ~\\frac4{10}=\\frac25~. Six misses give three fifths.","At that rate the estimate is ~50\\times\\frac25=20~ hits. The actual count may differ.","ordered");
ask("Sticky labels","A test of 80 labels finds 14 that peel off. Give the number that stay on, the estimated failure probability and the estimated success probability as decimals.","chTally",[14,66],[66,.175,.825],
  "Use peeling off as the event recorded.","Sixty-six stay on. The failure rate is ~14\\div80=0.175~.","The remaining probability estimate is 0.825.","ordered");
ask("Compare two hoops","A player hits hoop A on 9 of 15 throws and hoop B on 14 of 25 throws. Give both hit percentages and the gap in percentage points.","chPool",[9,6,14,11],[60,56,4],
  "The greater count need not be the greater fraction.","The percentages are ~9\\div15\\times100=60~ and ~14\\div25\\times100=56~.","Hoop A is ahead by four percentage points.","ordered");
ask("Recover the tally","A machine test reports an exact failure fraction of ~\\frac3{20}~ after 120 trials. Give failures, successes and the percentage successful.","chTally",[18,102],[18,102,85],
  "There are six groups of twenty trials.","Six groups of three failures give 18. That leaves 102 successes.","Dividing 102 by 120 gives 0.85, or 85%.","ordered");
ask("Unknown trial total","A recorder notes 16 hits with an exact hit rate of 0.4. Give the total number of trials, the number of misses and the miss percentage.","chTally",[16,24],[40,24,60],
  "Sixteen represents four tenths of the total.","The total is ~16\\div0.4=40~. Subtract 16 for 24 misses.","The misses are six tenths, or 60%.","ordered");
ask("More recordings","There are 7 hits from 20 trials. The next 20 trials give 13 hits. Give the overall hits, misses and estimated hit probability.","chPool",[7,13,13,7],[20,20,.5],
  "Add counts across the two sets.","The total of 40 trials has ~7+13=20~ hits.","The other 20 are misses. The estimate is 0.5.","ordered");
ask("Pool carefully","A tester records 4 failures from 10 items and 9 failures from 90 more. Give the two failure percentages and the combined percentage.","chPool",[4,6,9,81],[40,10,13],
  "Do not give ten trials the same weight as ninety.","The separate percentages are 40% and 10%.","There are 13 failures in 100 items. The combined rate is 13%.","ordered");
ask("One damaged sheet","Of 75 checked sheets, 3 are damaged. Use the observed rate to give the estimated damaged fraction and the predicted counts of damaged and undamaged sheets among 400 similar sheets.","chTally",[3,72],["1/25",16,384],
  "Simplify three out of seventy-five first.","The estimate is one in 25, giving ~400\\div25=16~ damaged sheets.","Subtracting gives a prediction of 384 undamaged sheets.","ordered");
ask("A new target","A player has 11 hits in 25 throws. How many more consecutive hits are needed to reach exactly a half? Give the number of extra hits, then the new totals for hits and throws.","chTally",[11,14],[3,14,28],
  "For a half, hits and misses must match.","Fourteen throws missed. Catch up from eleven hits to fourteen hits.","Three more hits give 14 of 28 throws, exactly half.","ordered");

section("What can the sample tell us?",reader,9,[16,17,18,20,22],"Check whether the trials match the question. Distinguish disjoint groups from overlapping counts.",
  ["Choose a fair comparison","Ten easy shots and a hundred difficult shots tell us about different conditions. More data cannot repair a mismatch in the question. Repeat the same shot from the same mark before comparing hit proportions."]);
ask("Two sessions","A player scores 8 times in 10 attempts from a short distance and 12 times in 30 from farther away. Give the two observed rates and the pooled decimal rate for all attempts.","chPool",[8,2,12,18],[0.8,0.4,0.5],
  "Keep the two distances separate until the last calculation.","The rates are ~8\\div10=0.8~ and ~12\\div30=0.4~.","The combined rate is ~20\\div40=0.5~. It describes this mix of distances.","ordered");
ask("The next fixture","A team won 9, drew 3 and lost 8 matches. Choose every conclusion supported by this record.","s7GroupOdds",[9,3,8,0,1,0],"The win fraction is 9/20|The team avoided defeat in 60% of the matches|The next result remains uncertain",
  "These are records of past matches.","Nine wins and three draws make 12 out of 20 without defeat. That is 60%.","The win fraction is nine twentieths. Future opponents may be different.",
  ["The win fraction is 9/20","The team avoided defeat in 60% of the matches","The next result remains uncertain","Exactly nine of the next twenty matches must be wins"]);
ask("A selective survey","A pupil estimates the chance that a school visitor arrives by bicycle by watching only the cycle gate for an hour. Choose every sound criticism.","chTally",[18,2],"Visitors using other gates may be missed|Time of day could affect the result|Observing every gate over several times could improve the estimate",
  "Ask who has a chance to be counted.","The gate favours cyclists. Another hour at the same gate may keep the same problem.","Cover all entry routes and sample different times to represent the desired group better.",
  ["Visitors using other gates may be missed","Time of day could affect the result","Counting more people at that gate guarantees fairness","Observing every gate over several times could improve the estimate"]);
ask("A short test","The first four drops of a bottle cap all land rim down. In the next 16 drops only 6 land rim down. Give the first estimate, the second batch estimate and the combined estimate as decimals.","chPool",[4,0,6,10],[1,.375,.5],
  "The second batch excludes the first four.","The first fraction is four fourths. The second is six sixteenths, or 0.375.","Together ten of twenty are rim down. A first estimate of one did not show certainty.","ordered");
ask("Compare equal rates","Two batches give 3 hits in 5 and 72 hits in 120. Give the two percentages and the number of additional trials in the longer record.","chPool",[3,2,72,48],[60,60,115],
  "Use proportions and sample sizes as separate evidence.","Both fractions simplify to three fifths, or 60%.","The larger record has 115 extra trials. Under comparable conditions its estimate is usually more stable.","ordered");
ask("The next delivery","In 60 deliveries, 48 arrived early, 9 on time and 3 late. Give the observed fractions early, on time and late, in order.","s7GroupOdds",[16,3,1,0,1,0],["4/5","3/20","1/20"],
  "All delivery outcomes together must total 60.","Divide each frequency by 60. The model shows the same proportions in twenty positions.","The fractions are sixteen, three and one twentieths, adding to one.","ordered");
ask("Can we add these counts?","Of 30 test days, 12 were sunny, 10 windy and 4 both sunny and windy. Choose every true statement.","vpSurvey",[30,12,10,4,7,0],"The overlap is four days|The count for sunny or windy is 18|The observed fraction for neither is 2/5",
  "Count the shared days once.","The total with at least one feature is ~12+10-4=18~.","Twelve of thirty days have neither feature. The fraction reduces to two fifths.",
  ["The overlap is four days","The count for sunny or windy is 18","The two groups are mutually exclusive","The observed fraction for neither is 2/5"]);

section("Prediction and evidence",reader,8,[23,24,25,28],"Find the theoretical chance and the observed proportion separately, then compare them.",
  ["A fair spinner","Two of five identical sectors are marked. In 50 spins a player gets 17 hits. The theoretical probability is ~\\frac25=0.4~ and the experimental estimate is ~\\frac{17}{50}=0.34~. A difference in a short record is possible even for a fair wheel."]);
ask("An unusual start","A fair coin starts with four heads in a row. After 20 tosses there are 12 heads. Give the fractions of heads at these two stages and the chance of a head next, assuming independent tosses.","chTally",[12,8],[1,.6,.5],
  "The next toss has no memory.","The first four give ~4\\div4=1~. After 20 the estimate is ~12\\div20=0.6~.","The theoretical chance stays at 0.5.","ordered");
ask("A coloured wheel","A fair spinner has 3 equal red sectors and 5 equal white sectors, all the same size. In 80 spins red appears 26 times. Give the theoretical and observed red probabilities and their absolute difference.","s7GroupOdds",[3,5,0,1,1,0],["3/8","13/40","1/20"],
  "Write the theoretical count for 80 spins as a comparison.","The model gives ~\\frac38=\\frac{30}{80}~. The observed fraction is ~\\frac{26}{80}~.","The difference is ~\\frac4{80}=\\frac1{20}~.","ordered");
ask("How much evidence?","A fair six-sided die is tested with 30 throws. No six appears. Select every valid statement.","chTally",[0,30],"The observed frequency of six is zero|A fair die can give this record|A longer well-controlled test could give more evidence",
  "Zero hits in a record differs from a model with no successful outcome.","The experiment gives zero sixes, but a six remains a possible outcome on a fair die.","This unusual record deserves checking. It cannot prove that six is impossible.",
  ["The observed frequency of six is zero","A fair die can give this record","A six is impossible on this die","A longer well-controlled test could give more evidence"]);
ask("A repeated symbol","A fair die has two sun faces among six faces. In 120 throws a sun appears 45 times. Give the theoretical probability, expected number of suns and observed probability.","s7GroupOdds",[2,4,0,0,1,0],["1/3",40,"3/8"],
  "Each face counts as one equally likely position.","Two out of six is one third, giving an expected 40 suns.","The observed chance estimate is ~45\\div120=\\frac38~.","ordered");
ask("Compare two estimates","The model probability is 0.3. Run A gives 11 hits in 40 and run B gives 32 in 100. Give both estimates and then their absolute distances from 0.3 in the same order.","chPool",[11,29,32,68],[.275,.32,.025,.02],
  "Use the size of the gap regardless of sign.","The rates are 0.275 and 0.32.","A is 0.025 below the model. B is 0.02 above, so B is slightly closer.","ordered");
ask("An odd number of stars","A bag of 10 tickets contains an odd number of stars. In 100 draws with replacement, 64 stars appear. Of the possible bags, give the star count whose theoretical probability is nearest to the estimate, its probability and the absolute gap.","s7TicketBag",[5,5,0],[7,.7,.06],
  "List possible tenths with odd numerators. Use 0.64 as the estimate.","The closest candidates are 0.5 and 0.7. The distances are 0.14 and 0.06.","Seven stars give the closest model. The data do not prove this is the actual bag.","ordered");

section("Open a mystery bag",reader,11,[29,30,31,33,34],"Predict first, compare 10 and 100 draws, then reveal the bag. Re-run with a partner to look for a counterexample.",
  ["Read the experiment","A run number keeps the same sequence when you extend a trial. In a sample with 4 A, 3 B and 3 C after ten draws, the estimates are 0.4, 0.3 and 0.3. Another run can produce a different split from the same bag."]);
ask("Plan before opening","The hidden bag contains ten counters. You want repeated draws with the same probability of each type. Select all suitable steps.","s7MysteryBag",[1,8,1,0],"Draw without looking|Put each counter back and mix|Record a prediction before looking inside",
  "Preserve the contents between trials.","A blind draw and thorough mixing help make the counters equally likely. Returning each counter restores the original counts.","A written prediction lets you compare your estimate with the later reveal.",
  ["Draw without looking","Keep each counter out until the end","Put each counter back and mix","Record a prediction before looking inside"]);
ask("First ten draws","Bag 1, run 8 gives counts A = 0, B = 6 and C = 4 after ten draws. Give the three decimal estimates in order. Before extending the run, decide whether A must be missing.","s7MysteryBag",[1,8,10,0],[0,.6,.4],
  "An unseen type can still be in the bag.","Divide each count by ten. The estimates are 0, 0.6 and 0.4.","No A has appeared in these ten draws. That does not rule out A in the bag.","ordered");
ask("Extend the same run","After 100 draws from bag 1 in run 8 the cumulative counts are 24 A, 45 B and 31 C. Give the three estimates and the number of B results in draws 11 to 100 if the first ten gave six B results.","s7MysteryBag",[1,8,100,0],[.24,.45,.31,39],
  "The longer record already contains the first ten trials.","Divide by 100 to get 0.24, 0.45 and 0.31.","The additional ninety draws contain ~45-6=39~ results of type B.","ordered");
ask("Look inside","Bag 1 contains 2 A, 5 B and 3 C. Run 8 gave 24 A, 45 B and 31 C per hundred draws. Give the absolute gaps between observed and theoretical percentages for A, B and C in percentage points.","s7MysteryBag",[1,8,100,1],[4,5,1],
  "Convert the ten counters to percentages.","The theoretical percentages are 20%, 50% and 30%.","Compare with 24%, 45% and 31%. The distances are 4, 5 and 1 percentage points.","ordered");
ask("Double the bag","Imagine replacing the bag contents 2 A, 5 B and 3 C by 4 A, 10 B and 6 C. Give the new theoretical probabilities in order and the expected count of A in 500 draws with replacement.","s7GroupOdds",[4,10,6,0,1,0],["1/5","1/2","3/10",100],
  "The new bag holds twenty counters.","All three fractions are unchanged because every count doubled.","A has probability one fifth, giving ~500\\div5=100~ expected hits.","ordered");
ask("Is longer always closer?","For bag 1 in run 3 the first ten draws contain 5 B, the first hundred contain 52 B and the first 500 contain 252 B. Give the three observed proportions, then the absolute gap of the last from 0.5.","s7MysteryBag",[1,3,10,0],[.5,.52,.504,.004],
  "Compare each cumulative result with the true B probability of a half.","The fractions are ~5\\div10=0.5~, ~52\\div100=0.52~ and ~252\\div500=0.504~.","The last is 0.004 above the model. The first was exact, so extra trials need not improve every estimate.","ordered");

section("Follow a digit",reader,9,[35,36,38,40,41],"Read a running fraction. Compare a repeatable simulation of random digits with a fixed list of digits.",
  ["One more position","A digit appears twice in the first eight positions. The running estimate is ~\\frac28=0.25~. If the next digit is a miss, the fraction becomes ~\\frac29~. If it is a hit instead, the fraction becomes ~\\frac39~. The horizontal axis counts positions."]);
ask("First ten digits","Track the digit 4 in the first ten digits of simulated run 7, written 9545677448. Give its count, the experimental probability and the model probability for a uniformly generated digit.","s7DigitLog",[4,10,7,0,0],[3,.3,.1],
  "Look at positions 3, 8 and 9.","There are three hits out of ten, giving 0.3.","The model gives one favourable digit among ten equally likely digits, so its probability is 0.1.","ordered");
ask("The next two digits","A run contains three 4s in ten positions. Digits 11 and 12 are 3 and 4. Give the new running fractions at positions 11 and 12, then the number of hits after 12 digits.","s7DigitLog",[4,12,7,0,0],["3/11","1/3",4],
  "Increase the denominator at each step.","The first new digit misses, so the fraction becomes three elevenths.","The next is a hit. Four twelfths is one third.","ordered");
ask("Two checkpoints","In run 7 the digit 4 appears 5 times in 20 positions and 9 times in 50. Give the two running proportions and the hit count among positions 21 to 50.","s7DigitLog",[4,50,7,0,1],[.25,.18,4],
  "Use each position as the denominator for its cumulative count.","The rates are ~5\\div20=0.25~ and ~9\\div50=0.18~.","The second interval has ~9-5=4~ further hits.","ordered");
ask("Compare with the model","In run 7 there are 14 fours among 100 simulated digits. Give the expected number for uniform random digits, the actual percentage and the difference in percentage points from the model.","s7DigitLog",[4,100,7,0,1],[10,14,4],
  "There are ten equally likely digit values.","One tenth of 100 gives an expected ten hits. The observed percentage is 14%.","This is four percentage points above the model.","ordered");
ask("Read a falling line","A running hit fraction falls from one position to the next in a digit search. Choose every conclusion that must follow.","s7DigitLog",[4,11,7,0,0],"The latest digit was a miss|The cumulative hit count stayed unchanged|At least one earlier digit was a hit",
  "Imagine adding a hit to a fraction smaller than one.","A hit cannot lower the fraction. A miss adds one to the denominator only.","A fall needs an earlier positive count because zero cannot fall any lower.",
  ["The latest digit was a miss","The cumulative hit count stayed unchanged","The cumulative hit count fell","At least one earlier digit was a hit"]);
ask("Two sources of digits","Compare a uniform random-digit simulation with counting the first 100 decimal places of pi. Select all correct claims.","s7DigitLog",[4,100,7,1,1],"The digits of pi in these positions are fixed|Changing a simulation run can change a count|A count in 100 positions cannot prove a pattern for all later digits",
  "One list comes from a constant, the other from a simulated process.","The decimal expansion of pi has fixed digits. A new simulated run can give different results.","A finite count describes only those positions and cannot establish long-run frequencies.",
  ["The digits of pi in these positions are fixed","Changing a simulation run can change a count","Every group of ten simulated digits contains one 4","A count in 100 positions cannot prove a pattern for all later digits"]);
ask("Check a fixed list","The first twenty digits after the decimal point of pi are 1415926535 8979323846. Count the 4s. A further eight 4s occur in the next eighty positions. Give the first count, the total count and the fraction of 4s among the first hundred digits.","s7DigitLog",[4,20,7,1,0],[2,10,"1/10"],
  "Exclude the whole-number part of pi.","Positions 2 and 19 contain 4. The next eighty digits add eight more.","Ten of the first hundred digits are 4, a fraction of one tenth.","ordered");

section("Exit check",reader,5,[42,43,44],"Calculate one estimate, pool two samples and explain why chance varies.");
ask("Exit · paper planes","Of 32 planes, 12 cross a line. Give the observed fraction crossing, the number missing and the predicted crossings for 80 similar trials.","chTally",[12,20],["3/8",20,30],
  "Simplify the hit fraction.","Twelve out of 32 is three eighths. The other twenty miss.","Using this rate gives ~80\\times\\frac38=30~ predicted crossings.","ordered");
ask("Exit · a combined test","A sensor succeeds in 6 of its first 8 tests and 15 of the next 22. Give the total successes, total tests and the combined success percentage.","chPool",[6,2,15,7],[21,30,70],
  "Combine the two disjoint records.","There are 21 successes in 30 tests.","The fraction is seven tenths, or 70%.","ordered");
ask("Exit · the next draw","A bag contains equal counts of two colours. Every draw is blind, with replacement and mixing. Nine of ten draws were pink. Give the observed pink proportion, the theoretical pink probability and the expected pink count in 40 further draws.","chRun",[50,40,8],[.9,.5,20],
  "Base the prediction on the known contents.","The first ten give 0.9. The unchanged bag gives a probability of one half next time.","The expected count is 20. A simulated run may differ.","ordered");

export const trialRecordsDeck=assemble(lowerLessons[65],groups,cards,{model:"s7MysteryBag",seed:[1,8,10,0]},{
  hook:"A colour never appears in ten draws. Is it missing from the bag? Decide what evidence you would collect before looking inside.",
  objective:"Plan and run a chance experiment, calculate experimental probabilities, compare short and long records and evaluate an estimate against a known model.",
  success:"I can define a trial, pool counts correctly, interpret a running fraction and use evidence to explain why longer runs need not always be closer.",
  codes:"7Sp.05 · 7Sp.04",
  homework:"Pick another hidden bag. Write a prediction for each type before drawing. Record estimates after 10, 100 and 500 trials, then reveal the contents and find the three absolute errors each time. Ask a partner to repeat with a different run. Explain the effect of replacing each counter.",
  examples,notes:[
    ["Experiment","Define one trial, keep the conditions consistent and record every outcome."],
    ["Estimate","Experimental probability is the number of hits divided by the number of trials."],
    ["Pool","For comparable disjoint records add the hit counts and total trials separately, then divide."],
    ["Compare","A theoretical probability comes from a model. A recorded fraction can vary from one run to another."],
    ["More data","With many independent trials under the same conditions the proportion usually settles nearer the underlying chance. A particular run can still move away."]
  ]
});
