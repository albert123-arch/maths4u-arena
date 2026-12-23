import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-fractions",links="lower-0862-s7-fraction-links";

section("Compare before rounding",links,16,[1,2,3,4,5,6],"Use whole parts, equivalent fractions and exact comparisons. Give reasons for your ordering.",
  ["A fair race","Two teams finish in ~1\\frac38~ and 1.37 minutes. The whole minutes match. Compare ~375/1000~ and ~370/1000~. The second team takes five thousandths of a minute less."]);
ask("Name the whole parts","A rope is ~\\frac{23}6~ m long and another is ~\\frac{31}8~ m long. Enter the number of whole metres in each, then the extra length of the longer rope in metres as a fraction.","eqMixed",[23,6],[3,3,"1/24"],
  "Write both fractional parts in twenty-fourths.","Both have 3 whole metres. The parts are ~5/6=20/24~ and ~7/8=21/24~.","The second rope is longer by one twenty-fourth of a metre.","ordered");
ask("The same score","A judge gives ~2\\frac7{20}~ points. A display shows 2.35. Enter both scores in hundredths of a point, then their absolute difference in hundredths.","s7DigitRace",[47,20,235,100,1,0],[235,235,0],
  "How many hundredths are in a twentieth?","Seven twentieths make 35 hundredths. Two points make 200 hundredths.","The scores are equal at 235 hundredths. Their difference is zero.","ordered");
ask("Order three journeys","Trip 1 takes ~\\frac{19}8~ hours, trip 2 takes ~2.4~ hours and trip 3 takes ~2\\frac13~ hours. Enter the trip numbers from shortest to longest.","eqCompare",[19,8,12,5],[3,1,2],
  "Compare the parts after two hours in units of one hundred and twentieths.","The extra parts are ~45/120~, ~48/120~ and ~40/120~ in trip order.","Since ~40<45<48~, the order is trip 3, trip 1, trip 2.","ordered");
ask("Just below four","Two jumps measure ~3\\frac{11}{12}~ m and ~3.92~ m. Both round to 3.9 m to one decimal place. Give the exact distances still needed to reach 4 m, in order, as fractions of a metre. Which jump was longer?","s7DigitRace",[47,12,98,25,1,1],["1/12","2/25"],
  "Compare what is missing from four.","The first gap is ~1/12=25/300~ m. The second is ~0.08=2/25=24/300~ m.","The second gap is smaller, so the second jump was longer. The rounded results hide a difference of ~1/300~ m.","ordered");
ask("Inspect the labels","Bag A holds ~1\\frac59~ kg and bag B holds 1.55 kg. A pupil claims ~A<B~ because the first display stops at 1.55. Express the two masses in units of ~1/180~ kg and enter the counts in order. Correct the sign.","s7DigitRace",[14,9,155,100,2,0],[280,279],
  "Convert 1.55 to a fraction in twentieths.","~14/9=280/180~ and ~31/20=279/180~.","~A>B~ since ~280>279~. Cutting off the first number at two places gives a misleading tie.","ordered");
ask("Closest pair","Three records in seconds are ~1\\frac{13}{20}~, ~1.625~ and ~\\frac{19}{12}~. Put them in increasing order on paper. Enter the smaller gap between neighbours first, then the larger gap, both as fractions of a second.","s7DigitRace",[13,8,19,12,2,0],["1/40","1/24"],
  "Convert all three to multiples of one hundred and twentieths of a second.","The times in order are ~190/120~, ~195/120~, ~198/120~. The two gaps are ~5/120~ and ~3/120~.","From smaller to larger gap, ~3/120=1/40~ and ~5/120=1/24~.","ordered");

section("Trade a whole or keep the parts?",reader,10,[7,8],"Estimate first. Check if the sum of the fractional parts reaches one.",
  ["A reason to carry","In ~3\\frac7{10}+1\\frac25~, the parts are ~7/10+4/10=11/10~. Add the extra one to the four wholes for ~5\\frac1{10}~."]);
ask("Two lengths of cable","A technician joins ~2\\frac56~ m and ~3\\frac7{12}~ m. Round each to the nearest metre and add for an estimate. Enter the estimate, then the whole part and the reduced fractional part of the exact total in metres.","s7MixedTrade",[2,5,6,3,7,12,0],[7,6,"5/12"],
  "Try twelfths. Are the parts together greater than one?","Rounding gives ~3+4=7~. The exact fractional sum is ~10/12+7/12=1\\frac5{12}~.","With the original 5 wholes the exact length is ~6\\frac5{12}~ m.","ordered");
ask("Challenge an estimate","Mina says ~1\\frac38+2\\frac5{12}~ must be at least 4 because both parts are close to a half. Give the actual whole part, the reduced fractional part and the shortfall from 4. Explain her mistake.","s7MixedTrade",[1,3,8,2,5,12,0],[3,"19/24","5/24"],
  "Compare each fractional part with one half.","Both parts are smaller than a half. Together they make ~9/24+10/24=19/24~.","The total is ~3\\frac{19}{24}~, exactly ~5/24~ below 4. Rounding both parts up gives an upper bound.","ordered");

section("Identify the unit",reader,11,[9,10],"Distinguish taking a share from measuring the number of groups. Draw the model before checking the answer.",
  ["Shelves and strips","Half of three fifths is ~3/10~. In contrast, ~3/5~ m divided into half-metre lengths makes one full length plus a fifth of another. The unit in the second calculation is half a metre."]);
ask("Patchwork corner","A rectangular cloth has 8 equal columns and 5 equal rows. Seven columns are patterned. Stars cover the first 3 rows of just the patterned part. Predict if stars cover more than half the cloth. Enter the number of star cells, the total number of cells and the fraction with stars.","s7Portions",[7,1,3,2,1,0],[21,40,"21/40"],
  "Count the overlap of the patterned columns with the selected rows.","There are ~7\\times3=21~ star cells among ~8\\times5=40~ cells.","~\\frac78\\times\\frac35=\\frac{21}{40}~. This is one cell above half the cloth.","ordered");
ask("A part of a scoop","A jar holds ~0.84~ litres of oats. One scoop holds ~0.32~ litres. Enter the number of complete scoops, the litres left as a decimal and the fraction of one scoop that this remainder fills.","s7HundredGroups",[84,32,0],[2,0.2,"5/8"],
  "Measure in hundredths of a litre. How many of these units fill one scoop?","Two full scoops use 64 hundredths, leaving 20 hundredths or 0.20 litres.","The leftover fills ~20/32=5/8~ of a scoop. Check that ~2\\frac58\\times0.32=0.84~.","ordered");

section("Choose your shortcut",reader,13,[11,12,13],"Try two methods. Explain why the faster one preserves the value.",
  ["Painted seats","To find ~\\frac{13}{14}~ of 112, remove one fourteenth. Splitting by 7 then 2 gives 8 per part. Now ~112-8=104~, the same as ~13\\times8~."]);
ask("Rows of bulbs","A garden has 432 bulbs. Find ~\\frac{17}{48}~ of them. Divide first by 8 and then by 6. Enter each division result in turn, then the number of bulbs selected.","s7FactorPath",[9,8,6,17,0],[54,9,153],
  "The product of the two divisors must be 48.","~432\\div8=54~ and ~54\\div6=9~. A forty-eighth contains nine bulbs.","Seventeen groups give ~17\\times9=153~ bulbs.","ordered");
ask("Switch the grouping","For ~\\frac9{16}\\times96~, Esme doubles the fraction and halves the whole number. Enter her new fraction in simplest form, the new whole number and the product. Explain why this works.","frScale",[9,8,48],["9/8",48,54],
  "What is the product of 2 and one half?","Doubling the fraction gives ~18/16=9/8~. Halving 96 gives 48.","The new factors give ~9\\times6=54~. The changes multiply the original product by ~2\\times\\frac12=1~.","ordered");
ask("Nearly a full order","A shop delivers ~\\frac{22}{25}~ of 375 invitations. Someone subtracts just 3 from 375. Enter the value of one part, the number still to deliver and the number delivered.","s7TakeRest",[15,25,3,0],[15,45,330],
  "The difference between 25 and 22 counts parts. What does one part contain?","One part is 15 invitations. Three parts are ~3\\times15=45~ invitations.","The shop delivers ~375-45=330~. Subtracting three invitations would treat each part as one invitation.","ordered");

section("Independent check",reader,10,[14,15,16],"Complete the three checks without the models, then use a different representation to justify one answer.");
ask("Exit · compare a total","A walk of ~1\\frac7{10}~ km is followed by ~1\\frac58~ km. How much farther is that than 3.3 km? Enter a fraction of a kilometre in lowest terms.","s7MixedTrade",[1,7,10,1,5,8,0],"1/40",
  "Measure all distances in fortieths of a kilometre.","The walks give ~68/40+65/40=133/40~ km.","The target is ~132/40~ km. The difference is ~1/40~ km.","simplest");
ask("Exit · contrast two operations","Find ~\\frac34~ of ~\\frac59~. Then find how many groups of ~\\frac59~ fit in ~\\frac34~, including a partial group. Give both results as fractions in order.","s7DivisionRoutes",[3,4,5,9,1],["5/12","27/20"],
  "The first answer is below three quarters. The second is above one.","Multiply to get ~15/36=5/12~.","Divide by multiplying by the reciprocal to get ~\\frac34\\times\\frac95=27/20~.","ordered");
ask("Exit · count copies","Find ~21\\times\\frac{11}{15}+9\\times\\frac{11}{15}~ without working out the two products separately.","s7CopiesOf",[11,15,21,9,0],22,
  "Which fractional unit occurs in both terms?","There are ~21+9=30~ copies of the same fraction.","~30\\times\\frac{11}{15}=2\\times11=22~.");

export const fractionsReviewDeck=assemble(lowerLessons[37],groups,cards,{model:"s7DigitRace",seed:[47,12,98,25,1,1]},{
  hook:"Two times round to the same tenth of a second. Does that prove the runners tied? Give a pair that would settle the argument.",
  objective:"Compare exact values, estimate and add mixed numbers, multiply and divide proper fractions and justify efficient methods.",
  success:"I can check a comparison using common units, explain the meaning of a fractional remainder and correct a faulty shortcut.",
  codes:"7Nf.06 · 7Nf.02 · 7Nf.03 · 7Nf.04 · TWM.04 · TWM.07",
  homework:"Make two mixed numbers whose sum is just below four. Prove your claim. Use their fractional parts to make a product and a quotient, estimate each, then calculate them. Identify one useful shortcut and one that would fail.",
  examples,notes:[
    ["Compare","After equal whole parts, compare fractional parts in matching units. A tie after rounding does not prove equality."],
    ["Estimate","Use zero, a half and one to judge fractional parts. Check the sum exactly before carrying a whole."],
    ["Multiply","A fraction of a fraction is the area of the overlap as a share of the original rectangle."],
    ["Divide","A leftover amount is measured against the size of one group. Multiply the quotient by the divisor to check it."],
    ["Explain","Factor the denominator, balance opposite changes or subtract the omitted parts. Name the quantity each number counts."]
  ]
});
