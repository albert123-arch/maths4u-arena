import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-fraction-calculations",order="lower-0862-s8-place-value-rounding",decimals="lower-0862-s8-decimals-percentages";

section("Read the evidence",reader,9,[1,3],"Use remainders to distinguish a rounded result from an exact value. Compare close numbers before rounding.",
  ["An exact display?","A screen gives 0.58 for ~7/12~. Long division gives 0.58333… . The remainder 4 keeps returning, so the recurring digit is 3 from place 3."]);
ask("A two-digit cycle","Divide 8 by 11. Give the first two digits after the decimal point in order. Explain why those digits repeat.","s8DotCheck",[8,6,1,1],[7,2],
  "Record what is left after each division.","~80=7\\times11+3~ and ~30=2\\times11+8~.","The digits are 7 and 2. Remainder 8 has returned, so the same two divisions repeat.","ordered");
ask("Where does the block start?","In the decimal expansion of ~13/30~, give the position of the first recurring digit and the value of that digit. Count places from 1 after the point.","s8DigitLens",[13,30,2,0],[2,3],
  "Write out the first three division steps.","~130=4\\times30+10~. Then ~100=3\\times30+10~.","The repeated 10 gives 3 at every step from position 2 onwards.","ordered");
ask("Three negative readings","Card 1 shows ~-7/9~, card 2 shows ~-0.78~ and card 3 shows ~-3/4~. Give the card numbers in increasing order of value.","s8StepCards",[7,0,0],[2,1,3],
  "Place the most negative value first.","In units of ~1/900~, the numerators are ~-700,-702,-675~.","Reading from the left gives card 2, card 1 and then card 3.","ordered");

section("Estimate and reverse",reader,15,[4,5,6],"Estimate first. For a mixed answer enter whole part, numerator and denominator, with the fraction in lowest terms.",
  ["Check the difference","~6\\frac14-2\\frac23~ is about ~6-3=3~. Exchange one unit to get ~5\\frac{15}{12}-2\\frac8{12}=3\\frac7{12}~. Adding the second amount recovers the first."]);
ask("Paint in the tank","A tank holds ~8\\frac16~ litres. A painter takes ~3\\frac34~ litres. Estimate and then give the exact amount left in litres as three mixed-number entries.","s8Exchange",[8,1,6,3,3,4,1],[4,5,12],
  "Estimate in whole litres, then use twelfths.","About ~8-4=4~ litres remain. The exact difference is ~7\\frac{14}{12}-3\\frac9{12}~.","The result is ~4\\frac5{12}~ litres. Add back ~3\\frac9{12}~ to check.","ordered");
ask("Six identical shelves","Each shelf is ~2\\frac7{12}~ m long. Give the total length of six shelves as a mixed number in metres using three entries.","s8Partition",[6,2,7,12,0],[15,1,2],
  "Compare the total with six lengths of two and a half metres.","The whole parts give 12 m and the fractions give ~42/12=3\\frac12~ m.","Together they make ~15\\frac12~ m, just above the 15 m estimate.","ordered");
ask("Bag the seed","A gardener has 11 kg of seed and bags holding ~3/4~ kg each. Give the number of full bags and the unused mass in kg.","s8MakeGroups",[11,3,4,0],[14,"1/2"],
  "Write the mass in quarter kilograms.","Forty-four quarters give fourteen groups of three, leaving two quarters.","There are 14 full bags and ~1/2~ kg left. Check ~14\\times3/4+1/2=11~.","ordered");
ask("Compare refill sizes","A tank contains 12 litres. How many ~6/7~ litre refills can it give? How many ~4/7~ litre refills could the same full tank give instead?","s8DivisorSwap",[12,6,7,4],[14,21],
  "Do the smaller refills give a larger count?","Eighty-four sevenths form ~84/6=14~ large refills.","The same quantity gives ~84/4=21~ small refills.","ordered");

section("Choose the shorter method",decimals,11,[8,10,11],"Identify an operation you can avoid by rearranging or collecting. Check that the rearrangement preserves the value.",
  ["One multiplication","~\\frac7{12}\\times16+\\frac5{12}\\times16=1\\times16~. Both terms contain 16, so the twelfths can be combined first."]);
ask("A common width","Two strips of width 18 cm have lengths ~5/8~ cm and ~7/8~ cm. Give the combined length in cm and the combined area in square centimetres.","s8JoinTerms",[5,7,8,18,1,0],["3/2",27],
  "Put the two lengths end to end.","~5/8+7/8=12/8=3/2~ cm.","Multiply once. ~18\\times3/2=27~ square centimetres.","ordered");
ask("Protect the minus sign","For ~\\frac9{11}-\\frac56+\\frac2{11}~, give the sum of the positive terms and the final result.","s8JoinTerms",[9,2,11,1,1,0],[1,"1/6"],
  "Keep the subtraction attached to five sixths.","The positive terms make ~11/11=1~.","Subtract ~5/6~ to leave ~1/6~.","ordered");
ask("Count, then deduct","Find ~16\\div\\frac8{11}-3~. Give the result of the division and the answer to the whole expression.","s8MakeGroups",[16,8,11,0],[22,19],
  "Look for a factor of 8 before multiplying.","~16\\times11/8=2\\times11=22~.","Subtract three to get 19.","ordered");
ask("Move just one pair of brackets","Evaluate ~\\frac25+\\frac45\\times5~ and then ~(\\frac25+\\frac45)\\times5~. Explain the gap.","s8ChangeBrackets",[2,4,5,5,0,0],["22/5",6],
  "Which term receives the extra multiplier?","The first gives ~2/5+4=22/5~. The second gives ~6/5\\times5=6~.","Four extra copies of ~2/5~ explain the difference of ~8/5~.","ordered");

section("Improve the argument",order,10,[12,13,15],"Look for a missing justification. Test claims on a zoomed number line and give a second method.",
  ["Can a rounded value prove equality?","Both ~1/3~ and ~33/100~ round to 0.33. Their exact difference is ~1/300~, so they occupy distinct positions."]);
ask("A shared display","Two screens show 0.67 for ~2/3~ and ~67/100~ to two decimal places. Which statement is justified?","s8SignedLine",[2,3,67,100,0],"Two thirds is smaller",
  "Rewrite both numbers with denominator 300.","~2/3=200/300~ while ~67/100=201/300~.","Two thirds is smaller by ~1/300~. Rounding hid this gap.",["They are equal","Two thirds is smaller","Two thirds is larger"]);
ask("An open interval","Find every multiple of ~1/60~ strictly between ~7/12~ and ~13/20~. Enter the numerators over 60 in increasing order.","s8Between",[7,12,13,20,60],[36,37,38],
  "Decide how to treat the endpoints.","The endpoints are ~35/60~ and ~39/60~.","Only the numerators 36, 37 and 38 lie strictly between 35 and 39.","ordered");
ask("An inclusive endpoint","How many integers ~n~ satisfy ~-2/3<n/24\\leq -1/2~?","s8SignedLine",[-2,3,-1,2,1],4,
  "Multiply both sides by the same positive denominator.","This gives ~-16<n\\leq -12~.","The values are ~-15,-14,-13,-12~. Four integers work.");
ask("Test a shortcut","A student says the sum of two positive proper fractions must be less than one. Which pair gives a counterexample?","s8JoinTerms",[5,4,8,1,1,0],"Five eighths and one half",
  "A single sum of one or more would defeat this claim.","One third plus one half gives ~5/6~, and two fifths plus a quarter gives ~13/20~.","Five eighths plus one half gives ~9/8~. It exceeds one.",["One third and one half","Five eighths and one half","Two fifths and a quarter"]);

section("Plan a workshop",reader,10,[16,17,18,19],"Eight teams need ribbon. Work out what remains, decide how many whole kits fit and improve the cutting plan.",
  ["Use an inverse check","If each kit needs ~2/3~ m, 7 m will make 10 complete kits. Check ~10\\times2/3\\leq7<11\\times2/3~."]);
ask("Ribbon available","A spool holds ~13\\frac58~ m. A display takes ~4\\frac78~ m. How much ribbon remains in metres? Give the exact value as a fraction.","s8Exchange",[13,5,8,4,7,8,1],"35/4",
  "Exchange a metre for eight eighths.","~12\\frac{13}8-4\\frac78=8\\frac68~.","This is ~8\\frac34=35/4~ m.");
ask("Eight team kits","Each of eight kits needs ~1\\frac1{16}~ m. Give the length needed for all kits and the amount left from ~8\\frac34~ m, in metres.","s8Partition",[8,1,1,16,0],["17/2","1/4"],
  "Add eight sixteenths to the eight whole metres.","The kits require ~8+8/16=17/2~ m.","The remaining length is ~35/4-34/4=1/4~ m.","ordered");
ask("Tags for the teams","A separate 5 m strip is cut into tags of length ~3/8~ m. Give the largest number of tags and the leftover length in metres.","s8MakeGroups",[5,3,8,0],[13,"1/8"],
  "Count eighths and form complete groups only.","There are 40 eighths, enough for 13 groups of three.","The leftover length is ~1/8~ m. A fourteenth tag would need another ~2/8~ m.","ordered");
ask("Avoid waste","The strip can instead be cut into 16 equal tags with no waste. Give the length of each in metres and the decrease from ~3/8~ m.","frCommon",[3,8,5,16,1],["5/16","1/16"],
  "All sixteen lengths together must be five metres.","Each tag measures ~5/16~ m, so eight teams can have two each.","The decrease is ~6/16-5/16=1/16~ m.","ordered");

section("Exit · three independent checks",reader,5,[20,21,22],"Recognise a recurring decimal, reverse a product and check the effect of brackets.");
ask("Exit · a repeating pair","Write ~0.454545\\ldots~ as a fraction in lowest terms.","s8DotCheck",[45,14,1,2],"5/11",
  "Call the decimal x. The repeating block has length two.","Subtract ~x~ from ~100x~ to obtain ~99x=45~.","Simplify ~45/99~ to ~5/11~.");
ask("Exit · one piece","Seven identical panels have combined width ~9\\frac13~ m. Give the width of one panel in metres as an improper fraction.","frDivide",[28,3,7,1],"4/3",
  "Change the total to thirds.","Divide ~28/3~ by 7 to get ~4/3~ m.","Check that seven copies of ~1\\frac13~ m recover the total.");
ask("Exit · which part is divided?","Find the exact value of ~\\frac5{12}+\\frac7{12}\\div7~.","s8ChangeBrackets",[5,7,12,7,1,0],"1/2",
  "Divide only the second term.","Seven twelfths divided by 7 gives one twelfth.","Add to get ~6/12=1/2~.");

export const fractionReview8Deck=assemble(lowerLessons[123],groups,cards,{model:"s8SignedLine",seed:[2,3,67,100,0]},{
  hook:"Two screens show exactly the same digits. Does that prove that the numbers are equal? Try to find evidence that the screen hides.",
  objective:"Connect recurring decimals, fraction order and exact calculations. Use an estimate and an inverse operation to test a practical decision.",
  success:"I can justify an exact comparison, improve a calculation and check that the units of a remainder match the question.",
  codes:"8Nf.01 · 8Nf.06 · 8Nf.02 · 8Nf.03 · 8Nf.04",
  homework:"Choose a strip length and two fractional tag lengths. Find how many complete tags fit in each plan and how much material remains. Change one length so there is no waste. Verify every total.",
  examples,notes:[
    ["Remainder","A repeating non-zero remainder produces a repeating block of digits. A zero remainder ends the division."],
    ["Order","Convert to a common positive denominator. For two negative numbers, the one farther from zero is smaller."],
    ["Regroup","Write the fractions in equal units and exchange a whole when necessary."],
    ["Groups","Multiplying gives the total. Dividing the total by a group size gives the number of groups."],
    ["Improve","First estimate, then calculate exactly. Check using an inverse operation and state the unit."]
  ]
});
