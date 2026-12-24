import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-fraction-calculations";

section("Estimate before subtracting",reader,8,[1,2,3],"Round the two mixed numbers separately to check the scale of the result. Look at the fractional parts to decide whether an exchange is needed.",
  ["A quick check","~7\\frac18-2\\frac78~ is near ~7-3=4~. Exchange one whole to get ~6\\frac98-2\\frac78=4\\frac28=4\\frac14~. The estimate is a check on the exact result."]);
ask("A likely length","Estimate ~8\\frac16-3\\frac56~ by rounding each amount to the nearest whole before subtracting.","s8Exchange",[8,1,6,3,5,6,1],4,
  "The fractions lie near opposite ends of a whole.","The first amount rounds down to 8. The second rounds up to 4.","The estimate is ~8-4=4~. The exact difference is a little larger.");
ask("Choose where to exchange","For which difference must you exchange one whole if you subtract the fractional parts separately?","s8Exchange",[6,2,7,3,5,7,1],"~6\\frac27-3\\frac57~",
  "Check whether the first fractional part covers the second.","Two sevenths is less than five sevenths. Exchange one whole for seven sevenths.","The first fraction becomes nine sevenths. The other choices already have enough fractional parts.",["~6\\frac67-3\\frac57~","~6\\frac27-3\\frac57~","~6\\frac57-3\\frac57~"]);
ask("A high or low estimate","Round each amount to the nearest whole and estimate ~9\\frac79-4\\frac29~.","s8Exchange",[9,7,9,4,2,9,1],6,
  "Do the rounding before finding the difference.","The first amount rounds to 10 and the second to 4.","The estimate is 6. Rounding the first up and the second down makes this estimate high.");

const mixed="Enter the whole part, numerator and denominator of the answer in simplest mixed form.";
section("Exchange and simplify",reader,11,[4,6,8,9,11],"Find a common unit. Exchange exactly one whole when the first fractional part is too small.",
  ["Keep the value fixed","~5\\frac16=4+\\frac76~. Now ~5\\frac16-2\\frac46=2+\\frac36=2\\frac12~. Give the three parts as 2, 1, 2."]);
ask("A direct subtraction","Find ~7\\frac79-2\\frac49~. "+mixed,"s8Exchange",[7,7,9,2,4,9,1],[5,1,3],
  "Both parts are already in ninths.","The whole parts differ by 5. Subtracting the fractions leaves ~3/9~.","Simplify by dividing by 3. The answer is ~5\\frac13~.","ordered");
ask("A whole for eight parts","Find ~6\\frac18-3\\frac58~. "+mixed,"s8Exchange",[6,1,8,3,5,8,1],[2,1,2],
  "Trade one whole from 6 for eight eighths.","The first number becomes five wholes and nine eighths.","Subtract to get two wholes and four eighths. Simplifying gives ~2\\frac12~.","ordered");
ask("The same whole difference","Find ~6\\frac58-3\\frac18~. "+mixed,"s8Exchange",[6,5,8,3,1,8,1],[3,1,2],
  "Compare the order of the fractional parts.","Five eighths covers one eighth, so no exchange is needed.","Subtract to get ~3+4/8=3\\frac12~. Reversing the fractional parts would change the answer.","ordered");
ask("Match the units","Find ~8\\frac56-4\\frac13~. "+mixed,"s8Exchange",[8,5,6,4,1,3,1],[4,1,2],
  "Convert one third to two sixths.","Subtract two sixths from five sixths and four wholes from eight.","The result is ~4+3/6=4\\frac12~.","ordered");
ask("One whole becomes twelfths","Find ~5\\frac14-2\\frac23~. "+mixed,"s8Exchange",[5,1,4,2,2,3,1],[2,7,12],
  "Use twelfths to compare the two fractional parts.","~1/4=3/12~ and ~2/3=8/12~. After exchange the first amount is four wholes and 15 twelfths.","Remove two wholes and eight twelfths. The answer is ~2\\frac7{12}~.","ordered");
ask("Unrelated denominators","Find ~9\\frac25-3\\frac47~. "+mixed,"s8Exchange",[9,2,5,3,4,7,1],[5,29,35],
  "The shared unit is one thirty-fifth.","The fractions become ~14/35~ and ~20/35~. Exchange one whole to get ~8+49/35~.","Subtracting gives ~5+29/35=5\\frac{29}{35}~.","ordered");
ask("Reduce after exchanging","Find ~10\\frac16-5\\frac23~. "+mixed,"s8Exchange",[10,1,6,5,2,3,2],[4,1,2],
  "Change the thirds into sixths.","Exchange one whole, then subtract ~5+4/6~ from ~9+7/6~.","The difference is ~4+3/6=4\\frac12~.","ordered");
ask("Start with a whole","Find ~12-4\\frac7{10}~. "+mixed,"s8Exchange",[12,0,10,4,7,10,1],[7,3,10],
  "Write 12 as 11 wholes plus ten tenths.","Removing four wholes leaves seven wholes.","Removing seven tenths leaves three tenths. The exact result is ~7\\frac3{10}~.","ordered");

section("Choose and check a method",reader,11,[12,14,15,17,19],"Compare regrouping with improper fractions and addition. Explain why a mistaken subtraction might look plausible.",
  ["Use an inverse","If ~8\\frac13-3\\frac34=4\\frac7{12}~, adding ~3\\frac34~ should restore the first amount. The fractional parts add to ~16/12=1\\frac13~, so the check gives ~8\\frac13~."]);
ask("Equal fractions in disguise","Find ~7\\frac36-2\\frac48~. Enter the whole-number result.","s8Exchange",[7,3,6,2,4,8,1],5,
  "Reduce the fractional parts before finding a common denominator.","Both fractions equal one half.","The fractional parts cancel. The difference is ~7-2=5~.");
ask("Spot the reversal","A pupil writes ~7\\frac15-2\\frac45=5\\frac35~. Which step caused the error?","s8Exchange",[7,1,5,2,4,5,1],"Subtracting the smaller numerator from the larger without exchanging",
  "Should the exact result be above or below five?","The first fraction is smaller, so the result must be below the whole-part difference of 5.","Exchanging gives ~6+6/5-(2+4/5)=4\\frac25~. Reversing only the fractional subtraction changes the calculation.",["Using fifths","Subtracting the smaller numerator from the larger without exchanging","Keeping the common denominator"]);
ask("A small remainder","Find ~4\\frac1{12}-3\\frac{11}{12}~ as a single fraction in lowest terms.","s8Exchange",[4,1,12,3,11,12,1],"1/6",
  "These amounts are both close to 4.","The first number becomes three wholes and 13 twelfths.","The wholes cancel, leaving ~2/12=1/6~.","simplest");
ask("Improper fractions first","Find ~6\\frac23-2\\frac38~ by writing both over 24. "+mixed,"s8Exchange",[6,2,3,2,3,8,1],[4,7,24],
  "Convert to thirds and eighths before using twenty-fourths.","~20/3=160/24~ and ~19/8=57/24~. The difference is ~103/24~.","Four wholes use 96 parts, leaving 7. The result is ~4\\frac7{24}~.","ordered");
ask("Regroup or count up","Find the difference from ~3\\frac56~ up to ~8\\frac14~. "+mixed,"s8Exchange",[8,1,4,3,5,6,2],[4,5,12],
  "First count up from the lower number to 4.","Use ~1/6~ to reach 4, then four wholes to reach 8 and a quarter more.","~1/6+1/4=5/12~, so the distance is ~4\\frac5{12}~.","ordered");
ask("Estimate and compare","For ~9\\frac18-2\\frac34~, give the estimate obtained by rounding both to whole numbers, then the exact answer as an improper fraction.","s8Exchange",[9,1,8,2,3,4,1],[6,"51/8"],
  "Round 9.125 and 2.75 first.","The estimate is ~9-3=6~. In eighths the original quantities are ~73/8~ and ~22/8~.","The difference is ~51/8=6\\frac38~, close to six.","ordered");
ask("Check by adding back","A proposed difference for ~11\\frac3{10}-6\\frac45~ is ~4\\frac12~. Add that proposed difference to the second amount. "+mixed,"s7MixedTrade",[6,4,5,4,1,2,1],[11,3,10],
  "Use tenths for the check.","~4/5+1/2=8/10+5/10=1+3/10~.","The wholes total ~6+4+1=11~. The check returns ~11\\frac3{10}~, confirming the subtraction.","ordered");
ask("Judge before calculating","Is ~8\\frac29-5\\frac47~ greater than, equal to or less than 3?","s8Exchange",[8,2,9,5,4,7,1],"Less than 3",
  "The whole-number parts differ by exactly 3.","~2/9<4/7~ because ~2\\times7<4\\times9~.","The subtraction of the fractional parts takes a positive amount away from 3, so the result is smaller.",["Greater than 3","Equal to 3","Less than 3"]);

section("Find the missing amount",reader,8,[20,22,23,25],"Write an equation before choosing the operation. Give exact values and include the correct unit in your working.",
  ["Find the amount removed","A full container held ~5\\frac13~ litres. After pouring, ~2\\frac56~ litres remain. The amount poured is the difference ~32/6-17/6=15/6=2\\frac12~ litres."]);
ask("Complete the balance","A parcel and its box weigh ~5\\frac18~ kg. The contents weigh ~4\\frac58~ kg. Find the box mass in kilograms as a fraction in lowest terms.","s8Exchange",[5,1,8,4,5,8,1],"1/2",
  "Subtract the contents from the combined mass.","Exchange one whole so the fractional subtraction is ~9/8-5/8~.","The whole parts cancel, leaving ~4/8=1/2~ kg.","simplest");
ask("Find the removed amount","A tank starts with ~8\\frac35~ litres and ends with ~5\\frac35~ litres. How many litres were used?","s8Exchange",[8,3,5,5,3,5,1],3,
  "Which part of both readings agrees?","Both amounts have the same three fifths.","Subtract the whole parts. Exactly 3 litres were used.");
ask("A missing start","After ~2\\frac38~ km of a walk there are ~4\\frac58~ km left. How long is the whole walk in kilometres?","s7MixedTrade",[2,3,8,4,5,8,0],7,
  "The full distance is the amount covered plus the amount left.","The fractional parts sum to ~8/8=1~.","Add the wholes and this extra kilometre. The route is ~2+4+1=7~ km.");
ask("How far below the whole parts?","The whole-number parts in ~10\\frac16-4\\frac34~ differ by 6. By how much is the exact answer below 6? Enter a fraction in lowest terms.","s8Exchange",[10,1,6,4,3,4,1],"7/12",
  "Compare just the two fractional parts.","The second fraction exceeds the first by ~3/4-1/6=9/12-2/12~.","The exact answer is ~7/12~ below 6. It equals ~5\\frac5{12}~.","simplest");
ask("Find the blank numerator","Find the whole number n in ~6\\frac n8-2\\frac78=3\\frac34~.","s8Exchange",[6,2,8,2,7,8,1],5,
  "Recover the first amount by adding back the second.","~3\\frac34+2\\frac78=5+6/8+7/8=6+5/8~.","Matching the original eighths gives ~n=5~. Try that numerator in the model.");
ask("Roll of fabric","A roll is ~13\\frac13~ m long. A maker needs ~8\\frac34~ m. How much remains in metres? "+mixed,"s8Exchange",[13,1,3,8,3,4,1],[4,7,12],
  "The fractional parts become four and nine twelfths.","After exchange there are 12 wholes and 16 twelfths in the original amount.","Removing eight wholes and nine twelfths leaves ~4\\frac7{12}~ m.","ordered");

section("Cuts and side lengths",reader,10,[26,27,29,31],"Subtract known lengths from a total. Confirm the answer by putting the pieces back together.",
  ["Leave the gap","A 9 m strip has cuts of ~2\\frac38~ m and ~3\\frac58~ m taken from its ends. The cuts add to 6 m. A 3 m gap remains. Combining the cuts first avoids two exchanges."]);
ask("Two cuts","A board is ~9\\frac12~ m long. Pieces of ~2\\frac34~ m and ~3\\frac18~ m are removed. Find the length remaining in metres. "+mixed,"s8MixedPieces",[22,29,25,8,0,0],[3,5,8],
  "Use eighths for all three measurements.","The board is ~76/8~ m. The cuts total ~(22+25)/8=47/8~ m.","The remaining ~29/8~ m is ~3\\frac58~ m. Reveal B to check.","ordered");
ask("A whole third side","A triangle has perimeter 15 cm and two sides ~4\\frac13~ cm and ~5\\frac23~ cm. Find the third length in centimetres.","s8MixedPieces",[13,15,17,3,0,0],5,
  "Pair complementary fractional parts.","The given sides total ~4+5+1=10~ cm.","The third length is ~15-10=5~ cm. The two shorter sides together exceed the longest.");
ask("Measure the third edge","Two sides of a triangle are ~3\\frac56~ cm and ~4\\frac13~ cm. The perimeter is ~12\\frac23~ cm. Find the third side in centimetres. "+mixed,"s8MixedPieces",[23,27,26,6,0,0],[4,1,2],
  "Write every length in sixths.","The two given lengths use ~23+26=49~ sixths. The full perimeter contains 76 sixths.","There are 27 sixths left, so the third side is ~4\\frac12~ cm.","ordered");
ask("Finish a trail","After walking ~6\\frac7{10}~ km of an ~11\\frac14~ km trail, how many kilometres remain? "+mixed,"s8Exchange",[11,1,4,6,7,10,1],[4,11,20],
  "Change to twentieths and exchange one whole.","The fractional parts are 5 twentieths and 14 twentieths. Rewrite the total as ~10+25/20~.","The difference is ~4+11/20=4\\frac{11}{20}~ km.","ordered");
ask("Height above a marker","A pole reaches ~7\\frac29~ m above ground. A band is ~3\\frac56~ m above ground. Find the distance from the band to the top, in metres. "+mixed,"s8Exchange",[7,2,9,3,5,6,2],[3,7,18],
  "The least common denominator is 18.","The heights are ~7+4/18~ and ~3+15/18~. Exchange to obtain ~6+22/18~ for the first.","The difference is ~3\\frac7{18}~ m.","ordered");
ask("Reel comparison","A full reel holds ~14\\frac58~ m of wire. A used reel holds ~9\\frac7{12}~ m. How many more metres does the full reel hold? "+mixed,"s8Exchange",[14,5,8,9,7,12,1],[5,1,24],
  "Compare ~5/8~ and ~7/12~ carefully.","Over 24 the numerators are 15 and 14, so no exchange is needed.","The difference is ~5\\frac1{24}~ m.","ordered");

section("Rebuild the total",reader,7,[32,34,35],"Use addition to reverse subtraction. Check whether a missing length occurs once or twice.",
  ["A doubled centre","For the bottom row A, B, C of an addition pyramid, the next row is A + B and B + C. The top is ~A+2B+C~. Subtract both outside entries and divide the remaining amount by 2."]);
ask("Check the subtraction","A pupil says ~7\\frac13-3\\frac56=4\\frac12~. Which operation on the proposed result should recover the starting number if the calculation were correct?","s7MixedTrade",[4,1,2,3,5,6,1],"Add the amount subtracted",
  "The starting amount equals the difference plus the removed amount.","Add ~3\\frac56~ to ~4\\frac12~. The sum is ~8\\frac13~, one whole too large.","The check fails. The correct result is ~3\\frac12~.",["Subtract the same amount again","Add the amount subtracted","Double the proposed result"]);
ask("Find a missing addend","Solve ~x+4\\frac7{12}=9\\frac16~. "+mixed,"s8Exchange",[9,1,6,4,7,12,1],[4,7,12],
  "Subtract the known addend from the total.","The fractional parts become two and seven twelfths. Exchange one whole to give ~8+14/12~.","The result is ~4+7/12=4\\frac7{12}~.","ordered");
ask("Rebuild the pyramid","The bottom row of an addition pyramid is ~2\\frac14~, B, ~3\\frac34~. Each block is the sum of the two below. The top is 11. Find B as an improper fraction in lowest terms.","s8MixedPieces",[9,10,15,4,1,0],"5/2",
  "Trace both routes from B to the top.","The outer numbers total 6. Removing them leaves ~11-6=5~, which contains two copies of B.","Divide 5 by 2. The missing block is ~5/2=2\\frac12~.","simplest");
ask("Walk the perimeter","A rectangular plot has perimeter ~22\\frac12~ m and length ~7\\frac23~ m. Find its width in metres. "+mixed,"s8Exchange",[11,1,4,7,2,3,1],[3,7,12],
  "Halve the perimeter before subtracting one length.","One length plus one width is ~11\\frac14~ m. Use twelfths to subtract ~7\\frac23~.","The width is ~10+15/12-(7+8/12)=3\\frac7{12}~ m.","ordered");

section("Exit · exchange and check",reader,5,[36,37,38],"Estimate, subtract exactly and check an answer by addition.");
ask("Exit · estimate first","Estimate ~12\\frac19-5\\frac78~ by rounding each amount to the nearest whole.","s8Exchange",[12,1,9,5,7,8,1],6,
  "One amount rounds down and the other up.","The first becomes 12 and the second becomes 6.","The estimated difference is 6.");
ask("Exit · one exchange","Find ~8\\frac13-3\\frac56~. "+mixed,"s8Exchange",[8,1,3,3,5,6,1],[4,1,2],
  "Write one third as two sixths.","Exchange one whole to obtain seven wholes and eight sixths.","Subtracting gives ~4+3/6=4\\frac12~.","ordered");
ask("Exit · check by addition","A difference is ~2\\frac7{10}~. The amount subtracted was ~4\\frac3{10}~. What was the original number?","s7MixedTrade",[2,7,10,4,3,10,0],7,
  "Put the removed amount back.","The fractional parts make ~10/10=1~.","The original amount was ~2+4+1=7~.");

export const mixedDifferencesDeck=assemble(lowerLessons[119],groups,cards,{model:"s8Exchange",seed:[6,1,4,3,2,3,1]},{
  hook:"You have six and a quarter scoops. A recipe uses three and a half. How can you take away a half when the fraction you see is only a quarter?",
  objective:"Estimate and subtract mixed numbers, choose when to regroup and give the exact result in simplest mixed form.",
  success:"I can explain an exchange without changing a quantity, simplify the remaining fraction and check a subtraction by adding back.",
  codes:"8Nf.02",
  homework:"Create ten improper fractions with single-digit denominators. Exchange with a partner and convert each to a simplified mixed number. Choose two pairs, one needing an exchange and one without. Estimate, subtract and check both.",
  examples,notes:[
    ["Estimate","Round each amount before subtracting. Use the result as a check."],
    ["Common unit","Choose equivalent fractions with a common denominator."],
    ["Exchange","If the first fractional part is too small, turn one whole into a full set of those parts."],
    ["Simplify","Reduce the remaining fraction. Include the whole part and the correct unit."],
    ["Check","Add the result and the amount removed to recover the starting value."]
  ]
});
