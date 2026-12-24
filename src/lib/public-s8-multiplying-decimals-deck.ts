import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("Predict the size",reader,9,[1,2,4,6,8,10],"Decide which products grow or shrink. Use a whole-number calculation to place the decimal point.",
  ["Scale both factors","For ~3.2\\times1.4~, the calculation ~32\\times14=448~ has made each factor ten times larger. Divide 448 by a hundred for 4.48. An estimate of ~3\\times1=3~ puts the result in units."]);
ask("A product below both factors","Which multiplication gives a result smaller than both positive factors?","s8MultiplyPlaces",[7,1,4,1,0],"0.7 × 0.4",
  "Multiplication by a positive fraction below one reduces a positive amount.","The product of 0.7 and 0.4 is 0.28.","Each of the two other products has at least one factor above one and exceeds the other factor.",["7 × 4","0.7 × 0.4","0.7 × 4"]);
ask("From an integer fact","Give ~37\\times6~ and then ~3.7\\times6~.","s8MultiplyPlaces",[37,1,6,0,0],[222,22.2],
  "The second calculation reduces one factor by ten.","Thirty sixes and seven sixes total ~180+42=222~.","The second product is a tenth as large, giving 22.2.","ordered");
ask("Change both digits' places","Give ~43\\times8~ and then ~4.3\\times0.8~.","s8MultiplyPlaces",[43,1,8,1,0],[344,3.44],
  "One decimal place in each factor gives two places in the product.","The integer product is 344.","Dividing by 100 gives 3.44. It is smaller than 4.3.","ordered");
ask("Cells in a rectangle","A rectangle is 0.9 unit by 0.6 unit. Give the number of hundredth-sized squares inside it and the area in square units.","s8DecArea",[9,6,0],[54,.54],
  "A tenth by a tenth has area one hundredth.","The rectangle covers nine rows of six small cells, or 54 cells.","Each cell is 0.01 square unit, giving 0.54 square unit.","ordered");
ask("A whole multiplier","Calculate ~4.08\\times3~ and ~4.08\\times30~.","s8MultiplyPlaces",[408,2,3,0,0],[12.24,122.4],
  "Scale the second product from the first.","Three lots of 408 hundredths give 1224 hundredths, or 12.24.","Ten times this amount is 122.4.","ordered");
ask("A multiplier just above one","Give ~5.4\\times1.1~ and the amount by which this exceeds 5.4.","s8MultiplyPlaces",[54,1,11,1,0],[5.94,.54],
  "Write 1.1 as one whole plus one tenth.","One tenth of 5.4 is 0.54.","The total is 5.94, an increase of 0.54.","ordered");
ask("A multiplier just below one","Give ~6.8\\times0.9~ and the amount by which it falls short of 6.8.","s8MultiplyPlaces",[68,1,9,1,0],[6.12,.68],
  "Remove one tenth of the starting value.","A tenth of 6.8 is 0.68.","The product is ~6.8-0.68=6.12~, a decrease of 0.68.","ordered");
ask("A small factor","Give the integer product ~53\\times4~ and then ~0.53\\times0.04~.","s8MultiplyPlaces",[53,2,4,2,0],[212,.0212],
  "Allow four decimal places altogether.","The integer product is 212.","The answer is 212 ten-thousandths, or 0.0212.","ordered");
ask("An internal zero","Find ~2.05\\times4~ and ~2.05\\times0.4~.","s8MultiplyPlaces",[205,2,4,1,0],[8.2,.82],
  "Use 205 as the number of hundredths.","Four groups make 820 hundredths, or 8.2.","Reducing the multiplier tenfold gives 0.82.","ordered");
ask("A close comparison","Give the products ~3.6\\times0.5~ and ~3.6\\times0.05~.","s8MultiplyPlaces",[36,1,5,2,0],[1.8,.18],
  "Start with half of 3.6.","The first product is 1.8.","The second is one tenth of that half, or 0.18.","ordered");

section("Signs and scale",reader,8,[11,13,15,16,18,19,21],"Predict the sign separately from the size. Compare signed products on a number line.",
  ["Signed copies","A change of −1.25 repeated six times gives −7.5. Reversing the direction of every change makes the result 7.5. Replacing six by 0.6 makes the original signed product −0.75."]);
ask("Positive and negative multipliers","Calculate ~2.7\\times8~ and ~2.7\\times(-8)~ in order.","s8MultiplyPlaces",[27,1,-8,0,0],[21.6,-21.6],
  "Use the same magnitude for both answers.","The fact ~27\\times8=216~ gives 21.6 after dividing by ten.","Exactly one negative factor gives −21.6.","ordered");
ask("A fall over four hours","A temperature changes by −1.45°C each hour. Give the signed change over four hours and the final reading from 8°C.","s8MultiplyPlaces",[-145,2,4,0,0],[-5.8,2.2],
  "Work out the change before the final reading.","Four changes give ~4(-1.45)=-5.8~ degrees.","Adding this to 8 gives 2.2°C.","ordered");
ask("Switch both signs","Give ~(-3.5)\\times0.6~ and ~(-3.5)\\times(-0.6)~.","s8MultiplyPlaces",[-35,1,6,1,0],[-2.1,2.1],
  "Count the negative factors.","The magnitude is 210 hundredths, or 2.1.","One negative gives −2.1. Two negatives give positive 2.1.","ordered");
ask("A small negative change","Give ~0.08\\times(-9)~ and ~0.08\\times(-0.9)~.","s8MultiplyPlaces",[8,2,-9,1,0],[-.72,-.072],
  "The negative multiplier is ten times smaller in magnitude in the second product.","Nine groups of eight hundredths give magnitude 0.72.","The first product is −0.72 and the second is −0.072.","ordered");
ask("Use the sign twice","Calculate ~(-0.12)\\times(-0.7)~ and ~(-1.2)\\times(-0.7)~.","s8MultiplyPlaces",[-12,2,-7,1,0],[.084,.84],
  "Both results are positive.","The product of 12 and seven is 84. Three places give 0.084.","Two places give 0.84 because the first factor has ten times the magnitude.","ordered");
ask("Crossing zero","A balance starts at 3.2 credits. A signed payment of −0.85 is made five times. Give the total signed change and the final balance.","s8MultiplyPlaces",[-85,2,5,0,0],[-4.25,-1.05],
  "Add the signed amount to the original balance.","Five payments remove 4.25 credits, giving a change of −4.25.","The final balance is ~3.20-4.25=-1.05~.","ordered");
ask("Zero beside a negative","Give ~(-6.04)\\times0~ and ~(-6.04)\\times1~.","s8MultiplyPlaces",[-604,2,0,0,0],[0,-6.04],
  "Compare zero copies with one copy.","Any number multiplied by zero gives zero.","One copy preserves the value −6.04.","ordered");
ask("A pair of opposites","Give ~(-2.04)\\times3.5~ and the number that must be added to that product to make zero.","s8MultiplyPlaces",[-204,2,35,1,0],[-7.14,7.14],
  "Calculate the product then use its additive inverse.","The integer product is 7140. Three places and one negative give −7.14.","Adding positive 7.14 brings the result to zero.","ordered");
ask("Which product lies farther right?","Compare ~-0.6\\times3~ and ~-0.6\\times0.3~. Give the smaller product then the greater product.","s8SignedCards",[-18,10,-18,2,0],[-1.8,-.18],
  "A greater negative magnitude lies farther left.","The products are −1.8 and −0.18.","The first is smaller because it lies farther left.","ordered");
ask("A missed place","The intended product is ~0.09\\times0.4~. Which correction should replace 0.36?","s8MultiplyPlaces",[9,2,4,1,0],"0.036",
  "Count the places across both factors.","Nine fours are 36 and the combined scale is thousandths.","The correct product is 0.036, which is less than 0.09.",["3.6","0.036","0.0036"]);
ask("A statement about size","Which statement applies when any negative number is multiplied by 0.2?","s8MultiplyPlaces",[-46,1,2,1,0],"It stays negative and moves closer to zero",
  "The multiplier is positive and below one.","The product keeps the sign and has one fifth of the original magnitude.","It remains on the negative side and gets closer to zero.",["It becomes positive","It stays negative and moves closer to zero","It moves farther below zero"]);

section("Find the missing multiplier",reader,7,[22,24,26,28,29],"Look for known integer facts, check the sign and scale, then substitute the missing factor.",
  ["From products back to factors","Suppose ~0.7a=2.8~. Seven times four gives 28, so a is four. In ~0.7b=0.028~ the target is one hundred times smaller, so b is 0.04."]);
ask("A row of sixes","Find a and b in ~6a=4.2~ and ~6b=0.42~.","s8MultiplyPlaces",[6,0,7,1,0],[.7,.07],
  "Use six times seven.","A factor of seven tenths makes 42 tenths.","A factor of seven hundredths makes 42 hundredths.","ordered");
ask("Keep the first factor","Find x and y in ~0.8x=5.6~ and ~0.8y=56~.","s8MultiplyPlaces",[8,1,7,0,0],[7,70],
  "Check which product needs a larger partner.","Eight tenths multiplied by seven gives 5.6.","Ten times the product needs ten times the factor. The second answer is 70.","ordered");
ask("Different signs, same target","Find m and n for ~1.3m=-5.2~ and ~(-1.3)n=-5.2~.","s8MultiplyPlaces",[13,1,-4,0,0],[-4,4],
  "First find the common magnitude.","Since ~13\\times4=52~, both factors have magnitude four.","The first needs a negative sign and the second needs a positive sign.","ordered");
ask("Place a decimal point","Find p and q when ~2.5p=1.5~ and ~2.5q=0.15~.","s8MultiplyPlaces",[25,1,6,1,0],[.6,.06],
  "Try six times 25 before adjusting place values.","The total 150 needs two decimal places for 1.5, so p is 0.6.","For 0.15 use another decimal place. The factor q is 0.06.","ordered");
ask("An unchanged product","Give the missing factors for ~0.09a=0.72~ and ~0.9b=0.72~.","s8MultiplyPlaces",[9,2,8,0,0],[8,.8],
  "The second known factor is ten times the first.","Nine hundredths multiplied by eight give 0.72.","To offset the enlargement use a tenth of eight, giving 0.8.","ordered");
ask("A negative partner","Find the partners a and b in ~-0.35a=1.4~ and ~0.35b=1.4~.","s8MultiplyPlaces",[-35,2,-4,0,0],[-4,4],
  "Each product must be positive.","Four groups of 35 hundredths make 1.4.","The negative factor needs −4 as its partner. The positive factor needs four.","ordered");
ask("A scaling puzzle","Given ~41\\times23=943~, find the products ~4.1\\times2.3~ and ~0.041\\times23~.","s8MultiplyPlaces",[41,1,23,1,0],[9.43,.943],
  "The digits of the integer product stay together.","Two decimal places give 9.43.","The second calculation needs three places, giving 0.943.","ordered");
ask("Choosing a pair","Two equal positive factors have product 0.49. Give one factor, then the result if each factor is multiplied by ten.","s8MultiplyPlaces",[7,1,7,1,0],[.7,49],
  "Recall a square with digits 49.","Seven tenths squared gives 49 hundredths.","Each new factor is seven. The new product is 49.","ordered");

section("Build a web of factor pairs",reader,9,[30,31,33,35,37,39,41,42],"Choose a branch, recover its partner and explain the compensating change. Generalise to a pair outside the web.",
  ["A common target","For a product of 3.6 use ~4\\times0.9~ or ~0.4\\times9~. Dividing one factor by ten and multiplying the other by ten leaves the product unchanged."]);
ask("Target 4.8","Find the partners of 6 and 0.6 respectively for a product of 4.8.","s8FactorWeb",[6,8,1,2,0],[.8,8],
  "Start with the known product of six and eight.","Six needs eight tenths.","The factor 0.6 needs a partner ten times larger, which is eight.","ordered");
ask("Target 0.72","Give the missing factors in ~9a=0.72~ and ~0.09b=0.72~.","s8FactorWeb",[9,8,2,2,0],[.08,8],
  "Compare the first factors, which differ by a factor of a hundred.","Nine times 0.08 gives 0.72.","The second partner must be a hundred times larger, namely eight.","ordered");
ask("Target 1.44","A factor web has centre 1.44. Find the partners for 0.12 and 1.2, in order.","s8FactorWeb",[12,12,2,4,0],[12,1.2],
  "Begin with twelve squared.","Twelve times twelve is 144, so 0.12 times twelve gives 1.44.","Multiplying 1.2 by 1.2 gives the same target.","ordered");
ask("Target 0.315","Give the partners of 4.5 and 0.45 when the product is 0.315.","s8FactorWeb",[45,7,3,3,0],[.07,.7],
  "The digits come from 45 times seven.","The first pair needs two more decimal places after the one in 4.5.","The partners are 0.07 and 0.7, producing three places in each product.","ordered");
ask("Target 12.6","A branch reads 42 times a and another reads 4.2 times b. Their product is 12.6 in each case. Find a and b.","s8FactorWeb",[42,3,1,2,0],[.3,3],
  "Forty-two times three gives 126.","The first partner must be three tenths.","As the first factor falls to 4.2 the second grows to three.","ordered");
ask("Extend the web","For a target of 0.24, give the partners of 0.006 and 60 in that order.","s8FactorWeb",[6,4,2,5,0],[40,.004],
  "Use ~6\\times4=24~ and track the scale.","Six thousandths times forty gives 240 thousandths, or 0.24.","Sixty times four thousandths is also 0.24.","ordered");
ask("An extra branch","The centre is 2.16. Find the partners of 0.018 and 180 in that order.","s8FactorWeb",[18,12,2,5,0],[120,.012],
  "Use the branch 18 times 0.12.","A thousandfold reduction in 18 requires multiplying 0.12 by a thousand to get 120.","Ten times 18 requires a tenth of 0.12, or 0.012.","ordered");
ask("Both grow","Start with ~0.23\\times1.5~. Give the original product and then the product if both factors increase tenfold.","s8MultiplyPlaces",[23,2,15,1,0],[.345,34.5],
  "Each change brings a factor of ten.","The original uses 345 thousandths, giving 0.345.","Two tenfold increases multiply the product by a hundred, giving 34.5.","ordered");
ask("Different changes","The product of two positive numbers is 8.4. Multiply the first by 100 and divide the second by ten. Give the overall scale factor and the new product.","s8MultiplyPlaces",[12,1,7,0,0],[10,84],
  "Combine the scale factors.","The multiplier is ~100/10=10~.","Ten times 8.4 gives 84.","ordered");
ask("Increase and decrease","Start with ~1.25\\times0.48~. Give the product, then the product after doubling the first factor and halving the second.","s8MultiplyPlaces",[125,2,48,2,0],[.6,.6],
  "Check whether the two changes cancel.","The original is 6000 ten-thousandths, or 0.6.","The changes multiply the result by ~2/2=1~, keeping 0.6.","ordered");
ask("Follow a repeated change","Start with ~0.8\\times0.9~. Make each factor one tenth as large. Give the original product and the new product.","s8MultiplyPlaces",[8,1,9,1,0],[.72,.0072],
  "Count the extra decimal places across both factors.","The original product is 0.72.","The new product is ~0.08\\times0.09=0.0072~.","ordered");
ask("A general rule","For any numbers a and b, which expression always has the value of ~ab~?","s8FactorWeb",[24,5,2,3,0],"(10a)(b ÷ 10)",
  "Combine all the numerical multipliers.","Ten times one tenth is one.","One factor grows by ten while the other shrinks by ten, leaving the product unchanged.",["(10a)(10b)","(10a)(b ÷ 10)","(a ÷ 10)(b ÷ 10)"]);
ask("Explain a correction","A learner writes ~0.6\\times0.3=1.8~. Which observation is sufficient to disprove it?","s8MultiplyPlaces",[6,1,3,1,0],"The answer must be less than 0.6",
  "Check the size before calculating.","The multiplier 0.3 takes only three tenths of 0.6.","So the product must be below 0.6. In fact it is 0.18.",["The answer is positive","The answer must be less than 0.6","The answer has a digit 8"]);

section("Read every region",reader,11,[43,45,47,49,51,53,55],"Split each factor. Use the four parts to check a decimal product and diagnose a missing contribution.",
  ["A grid calculation","For ~2.4\\times3.2~, split the sides into ~2+0.4~ and ~3+0.2~. The products are 6, 1.2, 0.4 and 0.08. Their sum is 7.68."]);
ask("A small corner matters","For ~3.7\\times2.4~ give the product of the two fractional parts, then the full product.","s8DecArea",[37,24,0],[.28,8.88],
  "The last region is seven tenths by four tenths.","The corner has area 0.28. The other regions are 6, 1.4 and 1.2.","Their total is 8.88.","ordered");
ask("Use a convenient split","To calculate ~1.6\\times3.5~, find ~1.6\\times0.5~ first. Give this partial product and then the full one.","s8MultiplyPlaces",[16,1,35,1,0],[.8,5.6],
  "Use three copies and half a copy.","Half of 1.6 is 0.8 and three copies make 4.8.","The total is ~4.8+0.8=5.6~.","ordered");
ask("A factor just under ten","For ~9.8\\times2.6~ give the product using ten in place of 9.8 and then the corrected answer.","s8MultiplyPlaces",[98,1,26,1,0],[26,25.48],
  "Subtract the extra 0.2 copies.","Ten lots of 2.6 give 26. The excess is ~0.2\\times2.6=0.52~.","The required answer is ~26-0.52=25.48~.","ordered");
ask("A quarter of a product","Use ~0.25=1/4~ to find ~0.25\\times7.6~ and ~0.25\\times0.76~.","s8MultiplyPlaces",[25,2,76,1,0],[1.9,.19],
  "Halve twice.","Half of 7.6 is 3.8 and half again is 1.9.","The second amount is ten times smaller, giving 0.19.","ordered");
ask("Use an integer calculation","Give ~206\\times15~ and ~2.06\\times1.5~.","s8MultiplyPlaces",[206,2,15,1,0],[3090,3.09],
  "Use ten copies plus five copies.","The integer result is ~2060+1030=3090~.","Three decimal places give 3.090, or 3.09.","ordered");
ask("Rate for a journey","A walker covers 4.6 km each hour. Find the distance in 0.5 hour and in 2.5 hours, in km.","s8MultiplyPlaces",[46,1,25,1,0],[2.3,11.5],
  "Use two full hours plus half an hour.","Half an hour gives 2.3 km.","Two more hours add 9.2 km for 11.5 km.","ordered");
ask("Fabric purchase","A metre costs 3.25 credits. Find the cost of 0.4 m and of 2.4 m.","s8MultiplyPlaces",[325,2,24,1,0],[1.3,7.8],
  "Find four tenths of the unit price.","The short piece costs ~3.25\\times0.4=1.30~.","Two metres cost 6.50. The combined cost is 7.80 credits.","ordered");
ask("Inspect the decimal point","A product uses ~72\\times16=1152~. Which result equals ~0.72\\times1.6~?","s8MultiplyPlaces",[72,2,16,1,0],"1.152",
  "The factors have three decimal places altogether.","The integer answer needs division by a thousand.","This gives 1.152. It is greater than 0.72 and below twice 0.72.",["0.1152","11.52","1.152"]);
ask("Choose an equal calculation","Which expression equals ~8.4\\times0.03~?","s8MultiplyPlaces",[84,1,3,2,0],"0.84 × 0.3",
  "Compensate for a tenfold change in the first factor.","Dividing 8.4 by ten gives 0.84. Multiplying 0.03 by ten gives 0.3.","The resulting product stays at 0.252.",["0.84 × 0.03","0.84 × 0.3","84 × 0.3"]);
ask("A sign check","Select the exact product ~-1.8\\times(-0.05)~.","s8MultiplyPlaces",[-18,1,-5,2,0],"0.09",
  "Decide the sign first.","Two negatives multiply to a positive. Eighteen fives give ninety.","There are three decimal places, so the answer is 0.090.",["−0.09","0.9","0.09"]);
ask("Missing region","For ~5.2\\times1.3~ a grid shows 5, 0.2 and 1.5. What area is missing?","s8DecArea",[52,13,3],.06,
  "Check the product of the two tenths parts.","The missing region is 0.2 by 0.3.","Its area is six hundredths, or 0.06.");
ask("Find the omitted contribution","A pupil totals ~8+1.2+0.12~ for ~4.6\\times2.2~. Give the missing partial product.","s8DecArea",[46,22,0],.8,
  "Check every row against both column headings.","The products are ~4(2)=8~, ~0.6(2)=1.2~, ~4(0.2)=0.8~ and ~0.6(0.2)=0.12~.","The missing region contributes 0.8.");
ask("Second row of a grid","Split ~6.3\\times2.7~ as ~(6+0.3)(2+0.7)~. Find the total contribution from the row of height 0.7.","s8DecArea",[63,27,2],4.41,
  "Multiply the entire width by 0.7.","The two products are ~6(0.7)=4.2~ and ~0.3(0.7)=0.21~.","The row total is 4.41.");

section("Calculation, estimate, answer",reader,11,[56,58,59,61,63,64,66],"For each pair, round the two factors to one significant figure for an estimate. Use the original factors for the signed exact answer.",
  ["Test the order of magnitude","For ~-4.8\\times2.1~, use ~-5\\times2=-10~ as the estimate. The exact product is ~-1008/100=-10.08~. Both the sign and the size agree with the estimate."]);
ask("Two positive factors","Estimate ~6.2\\times4.1~ using one figure per factor and give the exact product second.","s8MultiplyPlaces",[62,1,41,1,0],[24,25.42],
  "Both factors round down.","The estimate is ~6\\times4=24~.","The exact product is ~2542/100=25.42~.","ordered");
ask("A negative whole factor","Estimate ~3.89\\times(-7)~ using one figure per factor and give the exact product.","s8MultiplyPlaces",[389,2,-7,0,0],[-28,-27.23],
  "The sign stays negative.","Four times negative seven estimates −28.","Multiplying 389 by seven gives 2723. Restore the sign and two places for −27.23.","ordered");
ask("A product below one","Give the estimate from one figure per factor and the exact value of ~0.48\\times0.31~.","s8MultiplyPlaces",[48,2,31,2,0],[.15,.1488],
  "Estimate with five tenths and three tenths.","The estimate is 0.15.","The integer product is 1488. Four places give 0.1488.","ordered");
ask("One small negative","Give a one-figure-per-factor estimate and the original product for ~-0.72\\times5.8~.","s8MultiplyPlaces",[-72,2,58,1,0],[-4.2,-4.176],
  "Estimate the magnitude before applying the sign.","The estimate is ~-0.7\\times6=-4.2~.","The product is negative and ~72\\times58=4176~, giving −4.176.","ordered");
ask("A measurement in metres","A roll is 12.4 m long and costs 2.7 credits per metre. Give the estimate using one figure per factor and the exact cost.","s8MultiplyPlaces",[124,1,27,1,0],[30,33.48],
  "The rough length is ten metres.","The estimate is ~10\\times3=30~ credits.","The full cost is ~124\\times27/100=33.48~ credits.","ordered");
ask("A precise scale","Estimate ~0.092\\times0.18~ by rounding both factors to one significant figure. Then give the exact answer.","s8MultiplyPlaces",[92,3,18,2,0],[.018,.01656],
  "Nine hundredths times two tenths is in thousandths.","The estimate is ~0.09\\times0.2=0.018~.","The product 1656 needs five decimal places, giving 0.01656.","ordered");
ask("Two negative inputs","Give the estimate to one figure per factor and then the exact value of ~(-4.1)\\times(-3.9)~.","s8MultiplyPlaces",[-41,1,-39,1,0],[16,15.99],
  "Both magnitudes are close to four.","The estimate is positive sixteen.","The product of 41 and 39 is 1599, so the exact product is 15.99.","ordered");
ask("A parcel rate","A courier charges 0.83 credit per kg for 9.7 kg. Give the estimate using one significant figure per input and the exact charge before currency rounding.","s8MultiplyPlaces",[83,2,97,1,0],[8,8.051],
  "Use 0.8 and ten.","The estimate is eight credits.","The integer product is 8051. The unrounded charge is 8.051 credits.","ordered");
ask("Cooling over time","A temperature changes by −2.9°C per hour for 3.2 hours. Estimate the signed change using one figure per factor and then give the exact change in degrees.","s8MultiplyPlaces",[-29,1,32,1,0],[-9,-9.28],
  "Preserve the direction of the change.","The estimate is ~-3\\times3=-9~ degrees.","The exact change is ~-928/100=-9.28~ degrees.","ordered");
ask("A near-ten factor","Give the estimate using one significant figure per factor and the exact value of ~9.96\\times0.54~.","s8MultiplyPlaces",[996,2,54,2,0],[5,5.3784],
  "Round the first factor through ten.","The estimate is ~10\\times0.5=5~.","The exact calculation is ~5.4-0.04(0.54)=5.3784~.","ordered");
ask("Verify a tiny product","Estimate ~0.063\\times0.052~ with one figure per factor. Then calculate the exact product.","s8MultiplyPlaces",[63,3,52,3,0],[.003,.003276],
  "The estimate uses six hundredths and five hundredths.","Their product is 30 ten-thousandths, or 0.003.","The integer product 3276 needs six decimal places, giving 0.003276.","ordered");

section("Exit · sign, partner and area",reader,5,[67,68,69],"Explain the scale of a signed product, preserve a target and complete a grid.");
ask("Exit · estimate a fall","Give the estimate using one figure per factor and the exact value for ~-6.8\\times1.9~.","s8MultiplyPlaces",[-68,1,19,1,0],[-14,-12.92],
  "Round to negative seven and positive two.","The estimate is −14.","The exact product is negative 1292 hundredths, or −12.92.","ordered");
ask("Exit · two missing partners","Find a and b in ~0.15a=1.35~ and ~15b=1.35~.","s8FactorWeb",[15,9,2,4,0],[9,.09],
  "Start from fifteen times nine.","The first factor needs nine to give 1.35.","The known factor in the second equation is a hundred times larger, so b is one hundredth of nine, or 0.09.","ordered");
ask("Exit · area model","A rectangle is 2.8 m by 1.6 m. Give its area in square metres.","s8DecArea",[28,16,0],4.48,
  "Split at two metres and one metre.","The four regions have areas 2, 0.8, 1.2 and 0.48 square metres.","The total is 4.48 square metres.");

export const scaledProductsDeck=assemble(lowerLessons[105],groups,cards,{model:"s8DecArea",seed:[37,24,0]},{
  hook:"A rectangle has sides below one unit. Can its area be smaller than either side's numerical measure? Check with a grid.",
  objective:"Estimate and multiply decimals by integers and decimals. Predict signs and justify the scale of the exact product.",
  success:"I can use an integer fact, reconstruct a missing factor and explain a product using a partitioned rectangle.",
  codes:"8Nf.07",
  homework:"Make a table with columns for calculation, estimate and answer. Start with two decimal factors. Change the sign, make one factor ten times greater, then compensate with the other. Check your exact answers and explain any differences from the estimates.",
  examples,notes:[
    ["Sign","One negative factor gives a negative product. Two negative factors give a positive product. A zero factor makes zero."],
    ["Size","For positive inputs, a multiplier between zero and one reduces the first number."],
    ["Place","Count the total decimal places when restoring the scale of the integer product."],
    ["Area","Multiply every row by every column. Tenths times tenths give hundredths."],
    ["Verify","Use the rounded factors to predict the size and the original factors for the exact answer."]
  ]
});
