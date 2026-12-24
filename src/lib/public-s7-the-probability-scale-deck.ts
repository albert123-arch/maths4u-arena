import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-probability-language",trials="lower-0862-s7-probability-experiments";

section("One fair roll",reader,5,[1,2,3],"List the faces that pass each test. A fair six-sided die is numbered 1 to 6 and each face is equally likely.",
  ["Different tests, tied chances","A score below 3 gives the faces 1 and 2. A score above 4 gives 5 and 6. Each test accepts two out of six faces, so both have probability ~\\frac26=\\frac13~."]);
ask("More than four","Roll a fair die once. Give the number of possible faces, the number greater than 4 and the probability that the score is greater than 4.","s7DieEvents",[4,0,0],[6,2,"1/3"],
  "Does four itself pass the test?","The six scores are 1 to 6. Only 5 and 6 are greater than 4.","Two of six equally likely faces give ~\\frac13~.","ordered");
ask("Two tests together","A fair die is rolled. Test A asks for a score greater than 2 and B asks for an even score. Give the counts of faces passing A, passing B and passing both.","s7DieEvents",[2,0,0],[4,3,2],
  "Make a row for each test.","A includes 3, 4, 5 and 6. B includes 2, 4 and 6.","The common scores are 4 and 6. There are two.","ordered");
ask("A different overlap","Test A accepts scores greater than 3 and B accepts odd scores on a fair die. Give the probabilities of A, B and both, in order.","s7DieEvents",[3,1,0],["1/2","1/2","1/6"],
  "Look down each column for a face in both rows.","A has 4, 5 and 6. B has 1, 3 and 5. Each accepts half the faces.","Only a 5 passes both. Its probability is ~\\frac16~.","ordered");

section("Read a trial record",trials,7,[4,5,7,8],"Count the trials, distinguish a result from a prediction and compare two records.",
  ["Eight throws","In eight throws a player scores a six twice. The observed fraction is ~\\frac28=\\frac14~. A fair die still has probability ~\\frac16~ of giving a six on the next independent roll."]);
ask("Keep a useful tally","You want to estimate how often a die shows an even number. Choose every sensible step.","chTally",[0,0],"Agree that 2, 4 and 6 count as hits|Record every throw as a hit or a miss|Divide the hit count by all throws",
  "A tally must include the outcomes that missed.","Define a hit before rolling. Record every trial exactly once, including odd numbers as misses.","The fraction of hits uses the total number of trials in its denominator.",
  ["Agree that 2, 4 and 6 count as hits","Ignore any roll below 3","Record every throw as a hit or a miss","Divide the hit count by all throws"]);
ask("Read the scores","These ten scores came from a die: 4, 6, 3, 2, 6, 1, 5, 2, 6, 5. For the event greater than 4 give the hits, misses and fraction of hits.","chTally",[0,0],[5,5,"1/2"],
  "Mark each five and each six once.","The two fives and three sixes make five hits. The other five scores are misses.","The hit fraction is ~5\\div10=\\frac12~.","ordered");
ask("Two longer columns","In 40 throws a player records 14 hits. Give the misses, the fraction of throws that hit and the hit percentage as a number.","chTally",[14,26],[26,"7/20",35],
  "Use all forty throws in the denominator.","Subtracting gives 26 misses. The hit fraction ~\\frac{14}{40}~ reduces to ~\\frac7{20}~.","Multiply by 100 for 35 percent.","ordered");
ask("Compare trial lengths","One group gets 8 hits from 20 trials, another gets 15 from 50 trials. Give each success percentage and then the difference in percentage points.","chPool",[8,12,15,35],[40,30,10],
  "Compare the shares of all attempts.","The first group gets ~8\\div20=0.4~, or 40%. The second gets ~15\\div50=0.3~, or 30%.","The first group leads by 10 percentage points despite recording fewer hits.","ordered");
ask("A combined record","Two groups record 6 hits and 9 misses, then 12 hits and 13 misses, for the same experiment. Give total hits, total trials and the combined decimal estimate.","chPool",[6,9,12,13],[18,40,0.45],
  "Pool counts before dividing.","There are 18 hits in ~15+25=40~ trials.","The estimate is ~18\\div40=0.45~. The two group sizes differ.","ordered");

section("From words to points",reader,10,[9,10,11,13,15,16],"Place impossible, unlikely, even, likely and certain events on a single scale.",
  ["An even chance","A sealed bag has four star tickets and four plain tickets. If each is equally likely, the probability of a star is ~\\frac48=0.5=50\\%~. A star is as likely as a plain ticket."]);
ask("The two ends","Give the probability of an impossible event, an even chance and a certain event as numbers on a scale from zero to one.","s7RankChance",[0,50,100,10,0],[0,0.5,1],
  "The middle is halfway between the ends.","An impossible event sits at 0 and a certain event at 1.","An even chance is halfway along at 0.5.","ordered");
ask("Two positions","A marker is at 0.3 and a second is at 0.8 on a probability scale. Give the two percentages and the distance between their positions on the zero-to-one scale.","chScale",[30,80],[30,80,0.5],
  "Keep the final distance on the original scale.","Multiplying by 100 gives 30% and 80%.","The distance is ~0.8-0.3=0.5~.","ordered");
ask("Possible values","Select all numbers that can be probabilities.","s7RankChance",[0,72,100,10,0],"0|0.72|100%|1",
  "Both endpoints are allowed.","A probability can range from zero to one inclusive. Here 100% means one.","The number −0.04 is below zero and 1.07 is above one.",
  ["0","−0.04","0.72","100%","1.07","1"]);
ask("Twelve equal steps","A probability scale from 0 to 1 has twelve equal intervals. Give the value of one step, then the values of the third and ninth marks after zero.","s7RankChance",[25,50,75,12,0],["1/12","1/4","3/4"],
  "The number of intervals is the denominator.","Each step has value ~\\frac1{12}~.","Three steps give ~\\frac3{12}=\\frac14~ and nine give ~\\frac9{12}=\\frac34~.","ordered");
ask("Two forecasts","Red has a 65% chance of scoring in a game. Green has probability 0.58 of scoring in a different game. Give both values as decimals, then the advantage of Red in percentage points.","chScale",[65,58],[0.65,0.58,7],
  "Convert both forecasts to the same form.","The decimals are 0.65 and 0.58. Both are above an even chance.","The difference is 0.07, equal to seven percentage points.","ordered");
ask("Across the halfway mark","A forecast moves from ~\\frac25~ to 0.55. Give the starting and ending percentages, then the rise in percentage points.","s7RankChance",[40,50,55,20,0],[40,55,15],
  "Write fifths as twentieths or hundredths.","Two fifths is 40%. The new estimate is 55%.","The rise is 15 percentage points. The forecast is now above half.","ordered");
ask("A certain draw","A bag has 8 star tickets and no plain tickets. One ticket is drawn at random. Select every true statement.","s7TicketBag",[8,0,0],"A star is certain|A plain ticket is impossible|The probability of a star is 1",
  "Every ticket has the same symbol.","All eight tickets are stars. The probability of a star is ~8\\div8=1~.","No plain ticket is present, so drawing a plain one is impossible.",
  ["A star is certain","A plain ticket is impossible","Both kinds have an even chance","The probability of a star is 1"]);
ask("Just below half","A ticket is drawn at random from a bag of 5 stars and 7 plain tickets. Choose every true description.","s7TicketBag",[5,7,0],"A star is possible but less likely than plain|The star probability is 5/12|Plain has probability greater than one half",
  "Compare the two counts with half of twelve.","There are twelve tickets. Five are stars, fewer than six.","A star has probability ~\\frac5{12}~. Plain has probability ~\\frac7{12}~, above half.",
  ["A star is possible but less likely than plain","The star probability is 5/7","The star probability is 5/12","Plain has probability greater than one half"]);

section("Make and defend a statement",reader,8,[17,19,20,22],"Separate a judgement about the future from an exact probability based on known outcomes.",
  ["Two kinds of claim","An organiser estimates a 70% chance of rain. A bag with 7 blue and 3 red counters gives a 70% chance of blue on a random draw. The points coincide on a scale. New information can change the forecast while the same fair draw keeps the same probability."]);
ask("A near miss","Forecast A is 48% and forecast B is 51%. Give both distances from an even chance in percentage points, then the distance between them in percentage points.","s7RankChance",[48,50,51,10,0],[2,1,3],
  "Measure from 50% for the first two answers.","A is two points below 50%. B is one point above.","The gap is three percentage points.","ordered");
ask("Build a matching pair","A chance is 15 percentage points above 50%. Give its percentage, the percentage equally far below 50% and the sum of the two decimals.","chScale",[65,35],[65,35,1],
  "Start at 50 and move the same distance in both directions.","The percentages are 65% and 35%.","The decimals ~0.65+0.35~ add to 1.","ordered");
ask("Order the claims","A bus is estimated to arrive on time with probability 0.8. A fair die shows a six with probability one sixth. A random draw from a bag with only stars gives a star. Select every true claim.","s7RankChance",[80,50,100,5,0],"The bus estimate exceeds an even chance|A six is the least likely of these three events|A star is certain",
  "Find the exact positions that lie below or above a half.","One sixth is less than a half and 0.8 is more than a half.","A star has probability 1. The bus forecast can be high and still allow a delay.",
  ["The bus estimate exceeds an even chance","A six is the least likely of these three events","An estimate of 0.8 guarantees success","A star is certain"]);
ask("A sensible revision","A coach estimates a 60% chance of a win. The referee then checks a fair coin for the toss. Select every valid claim.","chScale",[60,50],"A win is rated more likely than a loss if draws are impossible|New team news could change the estimate|The fair coin has an even chance of heads",
  "Which statement describes a model with two equally likely outcomes?","The coin has two equally likely outcomes, so heads has probability 0.5.","The win estimate may change. With no draws, the remaining 40% is a loss.",
  ["A win is rated more likely than a loss if draws are impossible","The chance of heads rises to 60%","New team news could change the estimate","The fair coin has an even chance of heads"]);
ask("Near the right end","An event has probability 0.99. Which descriptions are correct?","s7RankChance",[99,100,50,10,0],"Very likely|Failure is possible|The probability is 99%",
  "Compare 0.99 with exactly one.","The probability is 99%, just below the right endpoint.","A 1% chance remains for failure. Only probability one would be certain here.",
  ["Very likely","Certain","Failure is possible","The probability is 99%"]);
ask("Design a likely event","A star ticket is to be more likely than a plain one, but drawing either must be possible. Choose every suitable bag for a fair draw.","s7TicketBag",[6,4,0],"6 stars and 4 plain|9 stars and 1 plain|11 stars and 8 plain",
  "Both counts must be positive and stars must be in the majority.","The pairs 6 and 4, 9 and 1, and 11 and 8 meet both conditions.","Equal counts give an even chance. With no plain tickets a star would be certain.",
  ["6 stars and 4 plain","5 stars and 5 plain","9 stars and 1 plain","4 stars and 0 plain","11 stars and 8 plain"]);

section("Read and compare arrows",reader,11,[23,24,26,27,28,30],"Use fractions, decimals and percentages on the same scale and check the width of each interval.",
  ["A close comparison","Compare ~\\frac58~, 0.6 and 63%. In decimals these are 0.625, 0.600 and 0.630. The gap between the two largest probabilities is 0.005. Do not round before deciding their order."]);
ask("A single face","A fair die shows 1 to 6. For the event greater than 3 give the number of successful faces, the probability as a decimal and the percentage.","s7DieEvents",[3,0,0],[3,0.5,50],
  "Count the scores 4 to 6 inclusive.","Three out of six faces succeed. The fraction is one half.","The decimal is 0.5 and the percentage is 50%.","ordered");
ask("Least to greatest","Order 0.68, 70% and ~\\frac35~. Enter the three probabilities from least to greatest as decimals.","s7RankChance",[68,70,60,10,0],[0.6,0.68,0.7],
  "Convert three fifths to tenths.","Three fifths is 0.60. The other values are 0.68 and 0.70.","The order is 0.60, 0.68, 0.70.","ordered");
ask("Check a tie","Give the percentage for ~\\frac7{20}~, the decimal for 35%, then the distance between the two points on a zero-to-one scale.","s7RankChance",[35,35,50,20,0],[35,0.35,0],
  "Multiply both terms of the fraction by five.","The fraction is 35 hundredths, or 35%.","Both positions are at 0.35. The distance between them is zero.","ordered");
ask("Close to a quarter","A marker at 0.24 competes with markers at ~\\frac14~ and 27%. Give all three percentages in increasing order, then the spread in percentage points.","s7RankChance",[24,25,27,4,0],[24,25,27,3],
  "One quarter of 100 is 25.","The positions are 24%, 25% and 27%.","Subtract 24 from 27 to get a gap of three points.","ordered");
ask("Between estimates","A forecast is midway between 45% and 0.71. Give the lower value as a decimal, the higher value as a decimal and the midpoint as a decimal.","s7RankChance",[45,58,71,10,0],[0.45,0.71,0.58],
  "Halve the distance, then add it to the lower value.","The endpoints are 0.45 and 0.71. The gap is 0.26.","Half the gap is 0.13, so the midpoint is 0.58.","ordered");
ask("Fifths on a line","A scale from 0 to 1 is split into five equal intervals. Arrows A, B and C stand two, four and one steps after zero. Enter their decimals in letter order.","s7RankChance",[40,80,20,5,0],[0.4,0.8,0.2],
  "Each step is one fifth.","One fifth equals 0.2.","Multiply by 2, 4 and 1 to obtain 0.4, 0.8 and 0.2.","ordered");
ask("Steps from either end","On a scale with twenty equal intervals, A is three steps after 0 and B is three steps before 1. Give A, B and their distance as decimals.","s7RankChance",[15,85,50,20,0],[0.15,0.85,0.7],
  "The step is 0.05. Measure B from the right.","A is 0.15 and B is ~1-0.15=0.85~.","The distance is ~0.85-0.15=0.70~.","ordered");
ask("Count spaces carefully","A scale has 11 equally spaced marks including 0 and 1. Give the number of intervals, the value at the seventh mark counting 0 as the first mark, and the distance from that value to 1.","s7RankChance",[60,100,0,10,0],[10,0.6,0.4],
  "There is one fewer gap than marks.","The scale has ten equal gaps. The seventh mark is six tenths from zero.","It is at 0.6, leaving 0.4 to the right endpoint.","ordered");

section("Challenge a prediction",reader,13,[31,33,35,36,38,39],"Convince a partner with counts or a position on the scale. Identify the assumption that makes each prediction valid.",
  ["A new draw","Three stars in ten tickets gives a chance of 0.3. Put every ticket back and mix well before the next draw. Even after five plain tickets, the next draw still uses three stars among ten. Without replacement the contents would have changed."]);
ask("A quarter of the bag","Choose every bag where a random ticket has a one-in-four chance of being a star.","s7TicketBag",[3,9,0],"1 star and 3 plain|3 stars and 9 plain|4 stars and 12 plain",
  "Plain tickets must number three times as many as stars.","The first share must be one of four total parts.","The correct counts give fractions 1/4, 3/12 and 4/16. One star and four plain would give 1/5.",
  ["1 star and 3 plain","1 star and 4 plain","3 stars and 9 plain","4 stars and 12 plain"]);
ask("Change the draw","A bag has 2 stars and 8 plain tickets. Choose every change that makes the star probability greater than 0.2.","s7TicketBag",[2,8,0],"Add one star|Remove two plain tickets|Replace one plain ticket with a star",
  "Check the new total as well as the number of stars.","The three changes give ~\\frac3{11}~, ~\\frac28~ and ~\\frac3{10}~. Each is greater than one fifth.","Doubling both counts keeps the fraction the same. Adding plain tickets alone reduces it.",
  ["Add one star","Double both counts","Remove two plain tickets","Add two plain tickets","Replace one plain ticket with a star"]);
ask("A misleading count","Bag A has 4 stars and 6 plain tickets. Bag B has 6 stars and 14 plain tickets. For one random ticket from the chosen bag, select all correct claims.","s7RankChance",[40,30,50,10,0],"A gives a 40% chance of a star|B gives a 30% chance of a star|A is the better choice for a star",
  "The bags have different totals.","A gives ~4\\div10=0.4~. B gives ~6\\div20=0.3~.","Bag A has fewer stars but a greater star fraction.",
  ["A gives a 40% chance of a star","B gives a 30% chance of a star","B must be better because it has more stars","A is the better choice for a star"]);
ask("No draw yet","An empty bag has no tickets. Choose every true claim about making a random draw.","s7TicketBag",[0,0,0],"There is no ticket to choose|The expression 0 divided by 0 gives no probability|Adding one plain ticket makes a star impossible on a draw",
  "Distinguish a missing experiment from a possible experiment with no stars.","An empty bag allows no draw at all. Division by zero cannot assign a probability.","A bag with a single plain ticket permits a draw, and the chance of a star is then zero.",
  ["There is no ticket to choose","The star probability is one half because both counts match","The expression 0 divided by 0 gives no probability","Adding one plain ticket makes a star impossible on a draw"]);
ask("An even chance after a trade","There are 3 star and 5 plain tickets. Select every change that gives an even chance of a star on a random draw.","s7TicketBag",[3,5,0],"Trade one plain ticket for a star|Add two stars|Remove two plain tickets",
  "Look for equal positive counts after the change.","A trade gives 4 and 4. Adding two stars gives 5 and 5.","Removing two plain tickets gives 3 and 3. Adding one of each leaves the gap unchanged.",
  ["Trade one plain ticket for a star","Add two stars","Add one of each","Remove two plain tickets"]);
ask("Does rain disprove the forecast?","A weather service forecast a 15% chance of rain today. It rained. Choose every defensible statement.","chScale",[15,85],"Rain was rated unlikely|Rain was possible|Many comparable forecasts would give better evidence about accuracy",
  "A low probability can still describe an event that happens.","The forecast was above 0 and below 0.5. Rain was possible but unlikely.","One rainy day cannot establish whether the estimate is reliable. Compare many days with the same forecast.",
  ["Rain was rated unlikely","Rain was possible","The forecast had to be 100% because it rained","Many comparable forecasts would give better evidence about accuracy"]);
ask("Two thirds or 67%?","A pupil says a win forecast of 67% exactly equals a probability of two thirds. Choose every correct response.","chScale",[67,66],"Two thirds is slightly smaller|Two thirds rounds to 67% to the nearest whole percent|Multiplying both probabilities by 300 gives 200 and 201",
  "Use a denominator divisible by 3 and by 100.","Two thirds is ~\\frac{200}{300}~ and 67% is ~\\frac{201}{300}~.","The two numbers are close but unequal. The scale control moves in whole percentages, so it cannot show two thirds exactly.",
  ["Two thirds is slightly smaller","Two thirds rounds to 67% to the nearest whole percent","They are exactly equal","Multiplying both probabilities by 300 gives 200 and 201"]);
ask("After a streak","A fair coin gives heads on five consecutive independent tosses. Give the observed fraction of heads so far, then the probabilities of heads and tails on the next toss.","chRun",[50,6,4],[1,"1/2","1/2"],
  "The simulation is another possible series. It need not start with the same five results.","In the stated sequence all five tosses are heads, so the observed fraction is one.","The coin is fair and tosses are independent. The next toss still has probability one half for each side.","ordered");
ask("Check the order","A model assigns an outdoor lesson a 72% chance of going ahead. A fair bag draw gives a star with probability ~\\frac34~. Another group estimates a 0.7 chance of a dry path. Give all three probabilities in increasing order as percentages, then the gap between the two largest in percentage points.","s7RankChance",[72,75,70,4,0],[70,72,75,3],
  "Write all three in hundredths before comparing.","The estimates are 72% and 70%. The exact draw has probability 75%.","The order is 70, 72, 75. The two largest differ by three percentage points.","ordered");

section("Exit check",reader,6,[40,41,42],"Make a probability, read a scale and judge a claim about a future trial.");
ask("Exit · a basket","There are 9 star and 11 plain tickets in a basket. Give the probability of a star on a random draw as a fraction, a decimal and a percentage number.","s7TicketBag",[9,11,0],["9/20",0.45,45],
  "Count the total first.","Nine stars among twenty tickets gives ~\\frac9{20}=\\frac{45}{100}~.","The decimal is 0.45 and the percentage is 45%.","ordered");
ask("Exit · read both arrows","A scale has ten equal intervals from 0 to 1. A is at the third step after 0 and B at the second step before 1. Give A, B and their distance as decimals.","s7RankChance",[30,80,50,10,0],[0.3,0.8,0.5],
  "A step is one tenth.","A is 0.3. B is two steps back from 1, so B is 0.8.","The distance is ~0.8-0.3=0.5~.","ordered");
ask("Exit · who is due?","A fair die has shown no six in its last twelve independent rolls. Select every true statement.","s7DieEvents",[5,0,0],"A six is possible next|The next chance of six is 1/6|The last twelve rolls had a six frequency of zero",
  "Separate the record from the next roll.","There were zero sixes in twelve rolls. That describes the past.","Each face still has a one-in-six chance next time. A six is possible with no guarantee.",
  ["A six is possible next","A six must come next","The next chance of six is 1/6","The last twelve rolls had a six frequency of zero"]);

export const chanceMarksDeck=assemble(lowerLessons[63],groups,cards,{model:"s7RankChance",seed:[10,50,80,10,0]},{
  hook:"If an event rated 10% happens, must the prediction have been wrong? Decide what one result can tell you.",
  objective:"Use probability language, place equivalent forms on the scale from zero to one and justify comparisons of chances.",
  success:"I can tell a forecast from a known chance or a recorded frequency and challenge an incorrect ordering with evidence.",
  codes:"7Sp.01 · 7Sp.02 · 7Sp.03 · 7Sp.05 · TWM.04 · TWM.07",
  homework:"Prepare six event cards including impossible, unlikely, even, likely and certain events. Put a fraction, decimal or percentage on each back. Ask a partner to order the fronts. Reveal the values, defend each exact probability and discuss which estimates could reasonably change.",
  examples,notes:[
    ["Fair outcomes","Equally likely outcomes have the same chance. An event may include several outcomes."],
    ["Scale","Zero represents impossible and one represents certain in these finite models. An even chance is halfway between."],
    ["Compare","Convert to a common form before ordering. A point further right represents a greater chance."],
    ["Trials","Divide the number of hits by all trials. A short record can differ from the underlying chance."],
    ["Evidence","A forecast can be revised. Earlier independent tosses do not change the chance on the next toss."]
  ]
});
