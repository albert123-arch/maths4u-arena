import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-probability-language",theory="lower-0862-s7-probability-experiments";

section("Read the scale",reader,11,[1,2,3,4],"Compare statements using one scale. Decide which probabilities are justified by the information given.",
  ["One representation","A storm is rated 35% likely and a delay 0.4. Write 35% as 0.35. It lies to the left of 0.4. The estimates differ by 0.05, or five percentage points."]);
ask("Can it go on the line?","Select every number that could be the probability of an event.","s7RankChance",[0,80,100,5,0],"0|Four fifths|0.08|100%",
  "Check against both ends of the scale.","Four fifths equals 0.8. Both 0.8 and 0.08 fit between zero and one.","The endpoints 0 and 100% also fit. A negative number or a value over one cannot be a probability.",
  ["0","Four fifths","−0.2","0.08","105%","100%"]);
ask("Three predictions","A school rates the chance of a library trip as 0.45, an art trip as ~\\frac25~ and a music trip as 42%. Enter the three chances from least to greatest as percentages.","s7RankChance",[45,40,42,5,0],[40,42,45],
  "Count two of the five intervals to place the art trip.","Two fifths is 0.4, equal to 40%. The other two are 45% and 42%.","The art trip lies furthest left, followed by music and then the library.","ordered");
ask("A pair of markers","A scale has 20 equal intervals from impossible to certain. Marker A is 7 intervals after zero. Marker B is 4 intervals below one. Give the two decimal values and their difference.","s7RankChance",[35,80,50,20,0],[0.35,0.8,0.45],
  "Each interval has width 0.05.","A is at ~7\\times0.05=0.35~. B is at ~1-4\\times0.05=0.80~.","The gap is 0.45.","ordered");
ask("Defend an order","A coach forecasts a 75% chance of scoring. A ticket draw gives a prize on 6 of 8 equally likely tickets. Choose every defensible claim.","chScale",[75,75],"Both values occupy the same point|The scoring forecast could change with new evidence|The ticket chance follows from the counts",
  "One chance is an estimate, the other uses a stated model.","The fraction ~\\frac68=0.75~ matches the estimate. The ticket calculation uses equally likely tickets.","The coaching estimate could change. Neither event is certain.",
  ["Both values occupy the same point","The scoring forecast could change with new evidence","Both events are certain","The ticket chance follows from the counts"]);

section("Count outcomes once",theory,15,[5,6,7,8,9],"Enumerate positions, test for overlap and make sure the probabilities of a complete set add to one.",
  ["What counts as one result?","On the cards 1 to 8, three labels exceed 5 and four labels are even. The cards 6 and 8 satisfy both. The count satisfying at least one test is ~3+4-2=5~."]);
ask("A word on tiles","One tile is drawn at random from the nine letter tiles in BUTTERFLY. Give the chance of T, the chance of a letter from the set A, E, I, O, U, and the chance of neither.","s7GroupOdds",[2,2,5,0,1,0],["2/9","2/9","5/9"],
  "Use the positions, including repeated letters. Use only the vowels listed.","T occurs twice. U and E give two more positions with no overlap.","The five remaining tiles are B, R, F, L and Y.","ordered");
ask("Two tests on twelve cards","One of the numbers 1 to 12 is chosen at random. A means a multiple of 4. B means a multiple of 6. Give the number passing both tests, then the probabilities of passing at least one and passing neither.","vpPick",[2,1,1,8,7,0],[1,"1/3","2/3"],
  "Write the lists before adding their lengths.","A includes 4, 8 and 12. B includes 6 and 12. Only 12 belongs to both.","Four different numbers pass at least one test. The other eight pass neither.","ordered");
ask("A missing probability","Each ticket shows only one of three letters. The probabilities of P and Q are 0.3 and 0.45. Give the probabilities of R, of Q or R and of both P and Q on one ticket.","s7GroupOdds",[6,9,5,0,1,0],[.25,.7,0],
  "The three labels cover all tickets.","The remainder is ~1-0.3-0.45=0.25~. Q or R covers 0.70.","P and Q are mutually exclusive. Both together has probability zero.","ordered");
ask("Codes ending in two","A code is chosen uniformly from 00 to 99. Give the count ending in 2, the count with a 2 in either or both positions and the probability of exactly one 2.","s7PairGrid",[4,2,0],[10,19,"9/50"],
  "Count one column, then the row. The code 22 is shared.","Ten end in 2. The union has ~10+10-1=19~ codes.","Removing 22 leaves 18 codes. The probability is ~\\frac{18}{100}=\\frac9{50}~.","ordered");
ask("Which pairs cannot happen?", "A fair die shows a number from 1 to 6. Select every pair of events that is mutually exclusive on a single roll.","s7DieEvents",[3,0,0],"Below 3 and above 3|Even and odd|A 6 and a prime",
  "Try to find one score in both events.","The three listed pairs share no possible score. Six has factors other than one and itself.","The other pairs overlap. Four is even and above 3, and 2 is both prime and even.",
  ["Below 3 and above 3","Even and above 3","Even and odd","A 6 and a prime","Prime and even"]);

section("Investigate a spinner",theory,18,[10,11,12,13],"Predict, then follow a single run from 20 to 500 trials. Record estimates before using the model to check.",
  ["Keep the run fixed","If a game wins on 4 of 10 equal sectors, the expected wins in 50 trials are ~50\\times0.4=20~. Seeing 24 wins gives an experimental estimate of 0.48. Another run can produce a different count."]);
ask("Design the wheel","The prize sectors of a fair wheel must cover 30% of the circle. There are 20 equal sectors. Give the number of prize sectors, the number of other sectors and the expected prize count in 500 spins.","s7GroupOdds",[6,14,0,1,1,0],[6,14,150],
  "Use the same probability for each spin.","Thirty percent of twenty gives six prize sectors. Fourteen do not pay a prize.","The expected count is ~500\\times0.3=150~.","ordered");
ask("Twenty spins","In simulated run 27 with a 30% chance, 11 of the first 20 spins win. Give the expected count, observed percentage and difference in percentage points above the model.","chRun",[30,20,27],[6,55,25],
  "Compare the count with 20 and the percentage with 30.","The expected count is six. Eleven of twenty gives 55%.","The observed rate is 25 percentage points above the model.","ordered");
ask("One hundred spins","Extend run 27 at 30% to 100 spins. There are 36 wins in total including 11 in the first 20. Give the wins in the next 80 spins, their hit fraction and the overall hit fraction.","chRun",[30,100,27],[25,"5/16","9/25"],
  "The first twenty spins are already counted in the hundred.","There are ~36-11=25~ more wins. The fraction for the extra spins is ~\\frac{25}{80}=\\frac5{16}~.","The overall fraction is ~\\frac{36}{100}=\\frac9{25}~.","ordered");
ask("Five hundred spins","The same run has 166 wins after 500 spins. Give the observed probability as a decimal, the excess of wins over the expected count, and the absolute gap from 30% in percentage points.","chRun",[30,500,27],[.332,16,3.2],
  "Use 500 as the denominator. Compare rates in the same units.","The observed proportion is ~166\\div500=0.332~. The model expects 150 wins, so the excess is 16.","The rate is 33.2%. The gap is 3.2 percentage points, smaller than the earlier gaps of 25 and 6.","ordered");

section("Check a claim",theory,8,[14],"Use the two sample sizes to critique a comparison. Decide which conditions a new test should control.",
  ["A larger crop","If 40 of 50 seeds grow in plot A and 60 of 100 in B, the rates are 80% and 60%. Plot B has more plants but a lower success rate. Compare soil and watering before explaining why."]);
ask("A nursery trial","In tray A, 27 of 36 seeds sprout. In tray B, 42 of 60 sprout. Give both percentages, the difference in percentage points and the fraction sprouting across the two trays.","chPool",[27,9,42,18],[75,70,5,"23/32"],
  "Compare the rates before pooling. Discuss whether the two trays had the same conditions.","The rates are 75% and 70%. Tray A leads by five percentage points.","The combined fraction is ~\\frac{69}{96}=\\frac{23}{32}~. To compare seed types fairly repeat with equal watering, light and soil.","ordered");

section("Exit check",reader,8,[15,16,17],"Judge a chance, complete a model and interpret a trial record.");
ask("Exit · chance order","Order ~\\frac9{20}~, 0.52 and 49% from least to greatest. Enter the ordered probabilities as decimals.","s7RankChance",[45,52,49,20,0],[.45,.49,.52],
  "Compare in hundredths.","Nine twentieths is 0.45 and 49% is 0.49.","Both lie below 0.52. The smaller of the two is 0.45.","ordered");
ask("Exit · three prizes","A box holds 4 gold, 7 silver and 9 bronze tickets. Each bears one prize. One ticket is picked at random. Give three probabilities in order. First find the chance of gold. Next find the chance of either silver or bronze. Finally find the chance of gold and bronze together.","s7GroupOdds",[4,7,9,0,1,0],["1/5","4/5",0],
  "For the second answer combine silver with bronze only.","Gold accounts for four of twenty, or one fifth. The other sixteen give four fifths.","The chance of gold and bronze on one ticket is zero.","ordered");
ask("Exit · short and long","A game has a win probability of 0.4. A player wins 7 of the first 10 plays and 39 of the first 100 in total. Give both experimental probabilities, then the absolute gap between the longer estimate and the model.","chPool",[7,3,32,58],[.7,.39,.01],
  "The hundred plays include the first ten.","The estimates are ~7\\div10=0.7~ and ~39\\div100=0.39~.","The longer estimate is 0.01 below the model. Another sequence could give a different result.","ordered");

export const probabilityReviewDeck=assemble(lowerLessons[66],groups,cards,{model:"s7RankChance",seed:[35,40,50,20,0]},{
  hook:"Would 11 wins in 20 spins make you reject a 30% model immediately? Predict what a longer run might show.",
  objective:"Use the probability scale, count mutually exclusive outcomes and evaluate experimental estimates against a model.",
  success:"I can defend the denominator I chose, identify overlaps, and explain what changes when I collect more data.",
  codes:"7Sp.01 · 7Sp.02 · 7Sp.03 · 7Sp.04 · 7Sp.05 · TWM.02 · TWM.04 · TWM.07",
  homework:"Design a wheel with a 35% winning chance. Choose a suitable sector count, then simulate 20, 100 and 500 spins without changing the run. Compare the three estimates with the model and repeat using a different run. Write a conclusion supported by both records.",
  examples,notes:[
    ["Scale","Compare all chances in one form between zero and one."],
    ["Outcomes","A complete set of mutually exclusive outcomes has probabilities adding to one."],
    ["Model","With equally likely positions, divide favourable positions by all positions."],
    ["Estimate","Count every trial once. A cumulative total already includes the earlier trials."],
    ["Explain","Compare proportions for samples of different sizes and check how the data were collected."]
  ]
});
