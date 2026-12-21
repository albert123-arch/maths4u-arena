import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const forms="fdp-fraction-forms",add="operations-fraction-add-subtract",product="operations-fraction-multiply-divide";
const change="percentages-change-and-points",reverse="percentages-reverse",interest="money-compound-interest";
const small="standard-form-small-numbers",estimate="estimation-estimate-calculations",precision="calc-precision-and-checking";

// 1–22 · Mixed review
section("Choose a representation",forms,6,[1,3,5],"Compare the same quantity as a fraction, a decimal and a percentage.",
  ["Start with a shared unit","A patch covers 18 of 40 tiles. Divide both counts by 2 for ~\\frac9{20}~. Five lots of each count give ~\\frac{45}{100}=0.45=45\\%~."]);
ask("A strip of lights","Twenty-eight of 48 lamps are lit. Express the lit fraction in its lowest terms.","eqFactor",[28,48,2],"7/12",
  "Find the largest factor of both counts.","Both 28 and 48 are multiples of 4.","Divide each by 4 to get ~\\frac7{12}~.","simplest");
ask("A mixed length","A length is made of 31 pieces, each one eighth of a metre. Give the whole metres, then the number of extra eighths.","eqMixed",[31,8],[3,7],
  "Count groups of eight pieces.","Three full groups use 24 pieces.","Seven more pieces remain, so the length is ~3\\frac78~ m.","ordered");
ask("One charge level","A battery is ~\\frac9{25}~ full. Which indicators agree?","eqHundred",[36,4],"36%|0.36",
  "Make the denominator 100.","Multiplying both numbers by 4 gives ~\\frac{36}{100}~.","The fraction is 0.36 or 36%.",["0.036","36%","0.36","~\\frac{36}{10}~"]);
ask("Compare the coverage","Panel A has ~\\frac7{11}~ of its cells active. Panel B has ~\\frac{11}{17}~ active. Which has the larger active fraction?","eqCompare",[7,11,11,17],"Panel B",
  "Try a common denominator of 187.","The numerators become ~7\\times17=119~ and ~11\\times11=121~.","Panel B has the larger fraction since 121 exceeds 119.",["Panel A","Panel B","Equal fractions"]);
ask("Complete the display","An icon shows 5 out of 8 equal sections. A second icon has 72 equal dots. How many dots must light up for the same fraction?","eqMissing",[5,8,72],45,
  "How many copies of 8 fit into 72?","The denominator grows by a factor of 9.","The numerator becomes ~5\\times9=45~.");

section("Work exactly",add,7,[6,8,9],"Choose common units for sums and differences. Cancel factors for products.",
  ["An exact difference","For ~\\frac78-\\frac16~, use twenty-fourths. The result is ~\\frac{21-4}{24}=\\frac{17}{24}~. Avoid replacing a recurring decimal by a short approximation."]);
ask("Join two offcuts","Two pieces of wire measure ~\\frac5{12}~ m and ~\\frac7{18}~ m. Find their combined length in metres as a fraction in lowest terms.","frCommon",[5,12,7,18,0],"29/36",
  "Both denominators divide 36.","The lengths are ~\\frac{15}{36}~ and ~\\frac{14}{36}~ metres.","The sum is ~\\frac{29}{36}~ m.","simplest");
ask("A missing fraction","Find ~x~ if ~x+\\frac3{14}=\\frac56~. Give a fraction in lowest terms.","frCommon",[5,6,3,14,1],"13/21",
  "Undo the addition.","Subtract using forty-seconds. This gives ~\\frac{35-9}{42}~.","Divide 26 and 42 by 2 to obtain ~\\frac{13}{21}~.","simplest");
ask("A signed product","Evaluate ~-\\frac{14}{15}\\times\\frac9{28}~ as a fraction in lowest terms.","frProduct",[-14,15,9,28],"-3/10",
  "Cancel factors before multiplying.","Simplify ~14/28~ to ~1/2~ and ~9/15~ to ~3/5~.","There is one negative factor. The answer is ~-\\frac3{10}~.","simplest");
ask("Share a length","How many lengths of ~\\frac3{16}~ m fit exactly in ~2\\frac14~ m?","frDivide",[9,4,3,16],12,
  "Convert the total to an improper fraction.","Calculate ~\\frac94\\times\\frac{16}3~.","Cancel to get ~3\\times4=12~ lengths.");

section("Name the reference",change,6,[10,12,13],"Distinguish the original amount, percentage points and relative change.",
  ["Points and relative change","A share rises from 20% to 26%. The difference is 6 percentage points. Relative to its starting value the rise is ~6/20=30\\%~."]);
ask("Visitors return","A museum has 320 visitors one morning and 376 the next. Find the percentage increase.","pcChange",[320,376],17.5,
  "The increase is compared with the first morning.","The change is 56 visitors.","Calculate ~56\\div320\\times100=17.5\\%~.");
ask("Find the share","Of 360 entries, 81 are selected. What percentage is this?","pcShare",[81,360],22.5,
  "Which number represents all entries?","Use ~81/360=9/40~.","In hundredths, the fraction is 22.5%.");
ask("Increase in attendance","Attendance rises from 64% to 80%. Enter the rise in percentage points, then the percentage increase relative to 64%.","pcPoints",[64,80],[16,25],
  "Subtract first. Then compare the difference with 64.","The rise is ~80-64=16~ percentage points.","The relative increase is ~16\\div64\\times100=25\\%~.","ordered");
ask("Deduct a fee","A stall takes $480 before a 7.5% fee. How much remains in dollars?","pcMultiplier",[480,-7.5],444,
  "Identify the percentage retained.","The stall retains 92.5%, so use a factor of 0.925.","The remainder is ~480\\times0.925=444~ dollars.");

section("Read powers of ten",small,7,[14,16,18],"Read and calculate with standard form. Use the calculator on calculator papers.",
  ["Combine unlike powers","Write ~5.3\\times10^{-4}+9\\times10^{-5}~ using a shared power to get ~(5.3+0.9)\\times10^{-4}=6.2\\times10^{-4}~."]);
ask("A speck of dust","A particle has mass 0.0000408 g. Write the value in standard form ~A\\times10^n~. Enter ~A~ then ~n~.","sfPlace",[4.08,-4],[4.08,-5],
  "Find the first non-zero digit.","The 4 lies in the fifth decimal place.","The result is ~4.08\\times10^{-5}~ g.","ordered");
ask("Recover an integer","A display shows 8.03 E+07 events. Give the number as an ordinary integer.","calcScreen",[8.03,7,0],80300000,
  "The exponent counts places from the coefficient.","Multiply 8.03 by ten million.","The result is 80 300 000 events.");
ask("Align the measurements","Add ~6.4\\times10^{-3}~ m and ~8.5\\times10^{-4}~ m. In standard form enter the coefficient then the exponent.","sfSum",[6.4,-3,8.5,-4,0],[7.25,-3],
  "Express both measurements in thousandths.","Use ~(6.4+0.85)\\times10^{-3}~.","The sum is ~7.25\\times10^{-3}~ m.","ordered");
ask("A quotient of powers","Find ~(9.1\\times10^5)\\div(1.3\\times10^{-3})~ in standard form. Enter the coefficient then the exponent.","calcGroup",[9.1,5,1.3,-3,0],[7,8],
  "Group the full divisor.","The coefficient is ~9.1\\div1.3=7~ and the exponent is ~5-(-3)=8~.","The result is ~7\\times10^8~.","ordered");
ask("A key too many","A student enters 2.45 × 10 EXP (−) 4 for ~2.45\\times10^{-4}~. Which value actually appears?","calcEntry",[2.45,4,1,1],"0.00245",
  "EXP already introduces a power of ten.","The extra factor adds 1 to the intended exponent.","The entry gives ~2.45\\times10^{-3}=0.00245~.",["0.000245","0.00245","0.0000245","24500"]);

section("Test the scale",estimate,5,[19,21],"Use mental replacements before trusting a calculated value.",
  ["Make division easy","A useful estimate for ~398\\div5.1~ is ~400\\div5=80~. The two replacements both raise the quotient, so the actual value should be slightly below 80."]);
ask("Estimate before dividing","Estimate ~\\frac{29.6\\times4.83}{0.62}~ by rounding each input to one significant figure.","estimateFactors",[29.6,4.83,0.62],250,
  "The denominator is near six tenths.","The estimate is ~30\\times5\\div0.6~.","Calculate ~1500\\div6=250~.");
ask("Direction check","A calculator evaluates ~322\\div8.2~. How does ~320\\div8~ compare with the actual value?","estChoose",[322,8.2,320,8,3],"Too high",
  "Test the estimated quotient by multiplication.","The estimate is 40 and ~40\\times8.2=328~.","As 328 exceeds 322, the estimate 40 is too high.",["Too high","Too low","Exactly right"]);
ask("Which answer is credible?","A square has area 628 cm². Which length is closest to its side?","estRoot",[628,24],"25 cm",
  "Square the proposed side lengths.","The square numbers 625 and 676 enclose 628. The root lies between 25 and 26.","As ~25.5^2=650.25>628~, the closest length is 25 cm.",["24 cm","25 cm","26 cm","31 cm"]);
ask("Choose the precision","A ribbon is cut into complete pieces of length 18 cm. The roll measures 457 cm. How many complete pieces can be sold?","divideCare",[457,18,2],25,
  "Look at the remainder before deciding how to round.","We have ~457=25\\times18+7~.","The remaining 7 cm cannot make another piece. The answer is 25.");

// 23–33 · Original exam-style problems
section("Show exact working",product,7,[23,25,26],"Work without a calculator. Keep fractions exact until the last step.",
  ["Part of the remainder","After using two fifths of a roll, three fifths remain. Using a quarter of that remainder uses ~\\frac14\\times\\frac35=\\frac3{20}~ of the original."]);
ask("Two days of use","A workshop uses ~\\frac38~ of its clay on Monday and ~\\frac25~ of the remainder on Tuesday. What fraction of the original is still available? Give lowest terms.","frStages",[3,5,2,3],"3/8",
  "Find the fraction retained each day.","After Monday, ~\\frac58~ remains. On Tuesday, ~\\frac35~ of that stays unused.","The fraction left is ~\\frac58\\times\\frac35=\\frac38~.","simplest");
ask("Rebuild a whole","A baker uses ~\\frac7{12}~ of a bag of flour. The unused flour weighs 425 g. What was the full mass in grams?","frRecover",[5,7,425],1020,
  "Which fraction weighs 425 g?","Five parts weigh 425 g, so one part weighs 85 g.","Twelve parts weigh ~12\\times85=1020~ g.");
ask("A fraction inside a quotient","Without a calculator, evaluate ~\\left(\\frac34-\\frac16\\right)\\div\\frac78~. Give a fraction in lowest terms.","frDivide",[7,12,7,8],"2/3",
  "Use twelfths inside the brackets.","The difference is ~\\frac{9-2}{12}=\\frac7{12}~.","Multiply by ~\\frac87~ to get ~\\frac8{12}=\\frac23~.","simplest");
ask("Explain a cancellation","Which cancellation is valid when working out ~\\frac{5+7}{7}\\times\\frac7{18}~?","frProduct",[12,7,7,18],"Cancel the denominator 7 against the second numerator 7",
  "The sum in the first numerator stays together.","The product contains a factor of 7 above and below the fraction bar.","Cancel these two factors to get ~\\frac{12}{18}=\\frac23~.",["Cancel the denominator 7 against the second numerator 7","Cancel the 7 inside the sum against the denominator 7","Cancel 5 against 18"]);

section("Extended · Work backwards",reverse,7,[27,29],"Undo a multiplier and distinguish two successive changes from a single change.",
  ["Reconstruct the starting amount","After a 12% rise the value is 336. It is 112% of the original. Divide by 1.12 to obtain 300. Check that adding 36 gives 336."]);
ask("Before the discount","A bicycle sells for $459 after a 15% discount. Find the original price in dollars.","pcUndo",[459,-15],540,
  "The sale price represents 85%.","Divide 459 by 0.85.","The original price is $540. A 15% discount removes $81.");
ask("Two changes","A school has 640 tickets available. It increases capacity by 25%, then removes 15% of the new seats for repairs. How many tickets remain available?","pcTwice",[640,25,-15],680,
  "Use the changed capacity as the second reference.","Increasing by 25% gives ~640\\times1.25=800~ tickets.","Keeping 85% of 800 leaves 680.");
ask("Recover the original count","After an increase of 20% and then a reduction of 10%, a club has 324 members. Find the original membership.","pcTwice",[250,20,-10],300,
  "The combined multiplier is a product.","Calculate ~1.2\\times0.9=1.08~.","Divide 324 by 1.08 to obtain 300 members. Check via 360.");

section("Separate interest and balance",interest,9,[30,32,33],"Identify the starting amount, rate and period. Report only the quantity requested.",
  ["Read the last line","A deposit of $500 grows at 4% compound interest per year. After two years the balance is ~500(1.04)^2=540.80~ dollars. The interest alone is $40.80."]);
ask("Simple interest only","A deposit of $750 earns simple interest at 4% a year for 3 years. Find the total interest in dollars.","pcGrowth",[750,4,3],90,
  "The same amount earns interest each year.","One year earns ~750\\times0.04=30~ dollars.","Three years earn $90. The deposit is excluded from the interest.");
ask("Compound balance","A saver deposits $1200 at 5% compound interest each year for 2 years. Give the balance in dollars to two decimal places.","pcGrowth",[1200,5,2],"1323.00",
  "Use the new balance in year two.","The first year gives ~1200\\times1.05=1260~ dollars.","After the second year the balance is ~1260\\times1.05=1323.00~ dollars.","precision");
ask("Interest from the balance","A deposit of $800 earns 3% compound interest per year for 3 years. Find the interest earned in dollars to the nearest cent.","pcGrowth",[800,3,3],"74.18",
  "Keep the full amount until subtracting the deposit.","The balance before rounding is ~800(1.03)^3=874.1816~ dollars.","Subtract 800 and round to obtain $74.18 interest.","precision");
ask("Compare offers","Two accounts each start with $1600 at 5% per year for 3 years. One earns simple interest and the other earns compound interest annually. How many dollars more does compounding earn? Give two decimal places.","pcGrowth",[1600,5,3],"12.20",
  "Compare like quantities after the same period.","The simple interest is $240. The compound interest is ~1600(1.05)^3-1600=252.20~ dollars.","The difference is ~252.20-240.00=12.20~ dollars.","precision");

section("Exit check",precision,6,[34,35,36],"Give an exact fraction, check a percentage and round a final quotient once.");
ask("Exit · Exact sum","Calculate ~\\frac5{16}+\\frac7{24}~ in lowest terms.","frCommon",[5,16,7,24,0],"29/48",
  "Use the lowest common denominator.","Convert to ~\\frac{15}{48}+\\frac{14}{48}~.","The result is ~\\frac{29}{48}~.","simplest");
ask("Exit · Rate of decrease","A journey time falls from 96 minutes to 78 minutes. Find the percentage decrease.","pcChange",[96,78],18.75,
  "Use 96 minutes as the reference.","The decrease is 18 minutes.","The size of the decrease is ~18\\div96\\times100=18.75\\%~.");
ask("Exit · Standard form","Calculate ~\\frac{7.8\\times10^{-5}}{2.9\\times10^3}~ to three significant figures in standard form. Enter the coefficient then the exponent.","calcResult",[7.8,-5,2.9,3,1],[2.69,-8],
  "Keep both factors below the line together.","The quotient begins ~2.689655\\ldots\\times10^{-8}~.","Round the coefficient once to get ~2.69\\times10^{-8}~.","ordered");

export const fractionsReviewDeck=assemble(course[31],groups,cards,{model:"pcPoints",seed:[20,26]},{
  hook:"A survey result moves from 20% to 26%. One reporter says the rise is 6 percentage points. Another says it is 30%. Can both be correct?",
  objective:"Select an exact or approximate method for a mixed problem. Connect representations, check the scale and identify the quantity requested.",
  success:"I can show exact working, justify the reference amount, use a calculator efficiently and distinguish the final balance from interest earned.",
  codes:"C1.4 / E1.4 · C1.6 / E1.6 · C1.13 / E1.13 · C1.8 / E1.8 · C1.9 / E1.9 · C1.14 / E1.14",
  homework:"Write one problem about a reduction and a second that asks for the starting amount. Include a fraction or a percentage in each. Solve both exactly, estimate the scale and check by reversing the operation.",
  examples,
  notes:[
    ["Equivalent forms","Multiply or divide the numerator and denominator by the same non-zero factor. Convert to a percentage by expressing the fraction in hundredths."],
    ["Exact working","Use common denominators for sums and differences. Cancel factors across a product. For division multiply by the reciprocal of the non-zero divisor."],
    ["Name the base","A percentage change uses the starting value as the base. A percentage-point change compares two percentages by subtraction."],
    ["Extended","Multiply successive factors, then divide by their product to recover the original. A reduction of 20% leaves a factor of 0.8."],
    ["Interest","Simple interest uses the same principal each year. Compound interest uses the changing balance. To give interest alone, subtract the starting deposit."],
    ["Powers","In standard form the coefficient is at least 1 and below 10. Align powers for addition. A single exponent key includes the power of ten."],
    ["Check","Estimate first. Use grouping and keep intermediate values. Recheck the final accuracy, units and whether the context needs complete items or enough capacity."]
  ]
});
