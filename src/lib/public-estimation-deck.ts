import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {EstimationModel} from "./public-estimation-tools";

const {groups,cards,examples,section,ask}=lessonCards<EstimationModel|"estimateFactors"|"divideCare">();
const places="estimation-rounding-places",figures="estimation-significant-figures",estimate="estimation-estimate-calculations",context="estimation-appropriate-accuracy";

section("Estimate the inputs",figures,8,[1,3,5],"Round each input to one significant figure, then calculate with the replacements.",
  ["A scale check","For ~68.1\\times0.31~, use ~70\\times0.3=21~. The original product is 21.111. A display of 211.11 deserves another look."]);
ask("A quick product","Estimate ~39.6\\times5.8~ by rounding each factor to one significant figure.","estCompare",[39.6,5.8,2,1],240,
  "Choose the nearest ten and the nearest unit.","The factors become 40 and 6.","The estimate is ~40\\times6=240~. The original product is 229.68.");
ask("A stack of pages","Three piles have masses of 297 g, 83 g and 21 g. Estimate the total in grams by rounding each mass to one significant figure.","estCompare",[297,83,0,1],400,
  "Estimate the first two piles in the lab, then include the last pile.","Use ~297\\approx300~, ~83\\approx80~ and ~21\\approx20~.","The estimated total is ~300+80+20=400~ g.");
ask("A small divisor","Round both numbers to one significant figure to estimate ~59.3\\div0.19~.","estCompare",[59.3,0.19,3,1],300,
  "How many fifths are there in one?","Use ~60\\div0.2~. Multiply both numbers by 10.","The estimate is ~600\\div2=300~. Dividing by a positive number below one increases the result.");
ask("Choose the calculation","Which line estimates ~0.48\\times19.2~ by rounding both inputs to one significant figure?","estCompare",[0.48,19.2,2,1],"~0.5\\times20~",
  "Start with the first non-zero digit in each factor.","Round 0.48 to 0.5 and 19.2 to 20.","The estimate is ~0.5\\times20=10~.",["~0.5\\times20~","~0.4\\times20~","~0.5\\times19~","~5\\times20~"]);
ask("A difference","Estimate ~821-286~ by rounding each number to one significant figure first.","estCompare",[821,286,1,1],500,
  "Both leading digits are in the hundreds column.","Use 800 and 300.","Subtract to get 500. The exact difference is 535.");

section("Choose convenient numbers",places,9,[6,8,10],"Make mental arithmetic easier while preserving the size of the answer.",
  ["Use a nearby multiple","For ~244\\div8.1~, take 240 and 8. The estimate 30 is easy to check by multiplication. The nearby pair can be more useful than a mechanical rounding rule."]);
ask("Compatible replacements","For ~356\\div5.9~, use the nearby multiple 360 and the divisor 6. What estimate does this give?","estChoose",[356,5.9,360,6,3],60,
  "Think of 36 shared into six groups.","The substitution gives ~360\\div6~.","Six lots of 60 make 360. The estimate is 60.");
ask("Two estimates","For ~248\\times3.9~, compare ~200\\times4~ with ~250\\times4~. Which is closer to the exact answer?","estChoose",[248,3.9,250,4,2],"~250\\times4~",
  "Find the absolute gap for each estimate.","The exact product is 967.2. The two estimates are 800 and 1000.","The gaps are 167.2 and 32.8, so 1000 is closer.",["~200\\times4~","~250\\times4~","They are equally close"]);
ask("A vanishing difference","Both 54.4 and 51.3 round to 50 at one significant figure. Estimate their difference by rounding each to the nearest whole number instead.","estCompare",[54.4,51.3,1,2],3,
  "Avoid making the two inputs identical.","Use 54 and 51. With both inputs in the tens, two significant figures mean whole units.","The estimate is ~54-51=3~, close to the actual 3.1.");
ask("Direction of a change","To estimate ~197\\div5.2~, use ~200\\div5~. Is this an overestimate or an underestimate?","estChoose",[197,5.2,200,5,3],"Overestimate",
  "Consider each replacement separately.","Increasing the numerator increases the quotient. Reducing the positive divisor also increases it.","Both changes act upwards, so 40 is an overestimate.",["Overestimate","Underestimate","Exact"]);
ask("A tighter estimate","Estimate ~0.24\\times81~ using a quarter and the nearest ten. Give the result.","estChoose",[0.24,81,0.25,80,2],20,
  "Replace the first factor by 0.25.","The new product is ~\\frac14\\times80~.","One quarter of 80 is 20.");

section("Keep the structure",estimate,9,[11,13,15],"Retain grouping, powers and units while replacing the numbers.",
  ["Estimate the fraction","For ~\\frac{49.1\\times3.88}{9.7}~, use ~\\frac{50\\times4}{10}=20~. The divisor still applies to the entire numerator."]);
ask("Three inputs","Estimate ~\\frac{61.3\\times7.84}{0.42}~ by rounding each input to one significant figure.","estimateFactors",[61.3,7.84,0.42],1200,
  "The divisor rounds to four tenths.","Use ~\\frac{60\\times8}{0.4}~.","This is ~4800\\div4=1200~.");
ask("A squared length","A square has side 29.6 cm. Estimate its area in square centimetres by first rounding the side to one significant figure.","estCompare",[29.6,29.6,2,1],900,
  "Use the same rounded side twice.","The side is about 30 cm.","The estimated area is ~30^2=900~ square centimetres.");
ask("A whole denominator","Estimate ~\\frac{119}{3.92+2.14}~ using 120, 4 and 2 respectively.","estChoose",[119,6.06,120,6,3],20,
  "Add the two replacements below the fraction bar.","The new denominator is ~4+2=6~.","The estimate is ~120\\div6=20~. Dividing by 4 then adding 2 changes the calculation.");
ask("Averages need a count","One pump supplies 18.9 litres per minute for 31.2 minutes. The water is shared equally among exactly 12 tanks. Estimate the litres per tank using 20 and 30 for the measured inputs.","estChoose",[589.68,12,600,12,3],50,
  "Keep the count of tanks fixed.","Estimate the volume as ~20\\times30=600~ litres.","Divide by the actual number of tanks to obtain 50 litres each.");
ask("Read the display critically","A student calculates ~\\frac{4.86\\times0.39}{20.1}~. Which display is plausible?","estimateFactors",[4.86,0.39,20.1],"0.0943",
  "Round 4.86 to 5 and 0.39 to 0.4.","The estimate is ~5\\times0.4\\div20=0.1~.","Only 0.0943 is close to one tenth. A misplaced decimal point would change the scale.",["9.43","0.943","0.0943","0.00943"]);

section("Use nearby squares",estimate,8,[16,18],"Find consecutive square numbers before estimating a square root.",
  ["Area to side","An area of 63 square units lies between 49 and 64. A square with that area has a side between 7 and 8 units. Test ~7.5^2=56.25~ to see that 8 is the nearer integer."]);
ask("Two neighbours","Between which two consecutive integers does ~\\sqrt{145}~ lie? Enter the lower integer first.","estRoot",[145,11],[12,13],
  "Start with the square of 12.","We have ~12^2=144~ and ~13^2=169~.","Since ~144<145<169~, the root lies between 12 and 13.","ordered");
ask("A useful replacement","Estimate ~\\sqrt{397}~ by replacing 397 with the nearest square number.","estRoot",[397,19],20,
  "Look either side of 397.","361 is 36 away and 400 is 3 away.","The nearer square is 400. Its square root is 20.");
ask("Nearest integer side","A square garden has area 55 m². Find the side length to the nearest metre.","estRoot",[55,8],7,
  "Compare 55 with the square of the halfway length.","The side lies between 7 and 8. The midpoint has square ~7.5^2=56.25~.","Because 55 is smaller than 56.25, the side is below 7.5 m. Round to 7 m.");
ask("Check a root estimate","A pupil suggests that ~\\sqrt{870}~ is above 30. Which fact settles the claim?","estRoot",[870,30],"~30^2=900>870~",
  "Compare 870 with the square of the proposed boundary.","For positive numbers, the larger side gives the larger square.","The square of 30 is 900, so the root must be less than 30.",["~20^2=400<870~","~30^2=900>870~","~29^2=841<870~"]);

section("How close is close?",estimate,9,[20,21,23],"Calculate an absolute gap. In the investigation use percentage error to compare scales.",
  ["Give the gap a reference","Estimating an actual 40 by 42 gives an absolute error of 2. Divide by the actual value to find percentage error, ~\\frac{2}{40}\\times100=5\\%~."]);
ask("Measure the gap","The exact total is 482 and the estimate is 500. Find the absolute error.","estError",[482,500],18,
  "The gap is a distance, so it cannot be negative.","Subtract the smaller value from the larger one.","The gap is ~500-482=18~.");
ask("Error as a percentage","A job actually takes 80 minutes. An estimate predicted 76 minutes. Find the percentage error using the actual time as the reference.","estError",[80,76],5,
  "First find the difference in minutes.","The gap is 4 minutes. Divide 4 by 80.","The percentage error is ~0.05\\times100=5\\%~.");
ask("Same gap, different scale","Two forecasts are each 6 units too high. The actual values are 30 and 120. Which forecast has the larger percentage error?","estError",[30,36],"The forecast for 30",
  "Keep the numerator at 6. Change the reference value.","The errors are ~6\\div30=20\\%~ and ~6\\div120=5\\%~.","The same gap is a larger fraction of 30.",["The forecast for 30","The forecast for 120","They are equal"]);
ask("A difference lost to rounding","The exact difference ~52-49~ is estimated by ~50-50~. What is the percentage error relative to the exact difference?","estError",[3,0],100,
  "Compare the estimate of zero to the actual difference.","The actual value and the absolute error both equal 3.","The percentage error is ~3\\div3\\times100=100\\%~.");

section("Make a decision",context,11,[24,25,27,28],"Test a close decision using full values. Let the context determine how to round.",
  ["Check the last few cents","Seven tickets at $4.24 cost roughly $28 if the price is replaced by $4. With only $29 available, check the full cost. It is $29.68, so there is a shortfall."]);
ask("An order near the limit","A class has $60 for 12 kits at $5.12 each. Round the price to one significant figure, then check the actual total. What happens?","estBudget",[12,5.12,60],"The estimate fits but the actual cost is too high",
  "Keep all 12 kits in both calculations.","The estimate is ~12\\times5=60~ dollars. The actual cost is ~12\\times5.12=61.44~ dollars.","The exact order exceeds the budget by $1.44.",["Both costs fit","The estimate fits but the actual cost is too high","Both costs exceed the budget"]);
ask("A false alarm","The budget is $88. There are 15 sets at $5.74 each. An estimate using $6 per set suggests the budget is too small. How much is actually left in dollars? Give two decimal places.","estBudget",[15,5.74,88],"1.90",
  "Find the actual cost before making the decision.","The estimate is $90. The exact cost is ~15\\times5.74=86.10~ dollars.","The balance is ~88.00-86.10=1.90~ dollars.","precision");
ask("A budget gap","Twenty-four plant pots cost $3.85 each. How much more than $90 is needed? Give dollars to two decimal places.","estBudget",[24,3.85,90],"2.40",
  "An estimate using $4 gives $96. Check with the original price.","The pots cost ~24\\times3.85=92.40~ dollars.","The shortfall is $2.40.","precision");
ask("Every crate travels","A vehicle takes at most 28 crates per trip. Find the fewest trips for 365 crates.","divideCare",[365,28,1],14,
  "Can part of a trip move the last crate?","Thirteen trips can take ~13\\times28=364~ crates.","One more crate needs a fourteenth trip.");
ask("Only full bundles","A florist has 365 stems. Each full bundle uses 28 stems. How many full bundles can be made?","divideCare",[365,28,2],13,
  "A leftover stem is insufficient for another complete bundle.","There are ~365=13\\times28+1~ stems.","The florist can supply 13 full bundles. The remaining stem stays separate.");

section("Exit check",context,6,[29,30,31],"Estimate a quotient, challenge a display and resolve a close decision.");
ask("Exit · Three replacements","Estimate ~\\frac{78.9\\times0.51}{1.96}~ by rounding each input to one significant figure.","estimateFactors",[78.9,0.51,1.96],20,
  "Round the inputs before operating.","Use ~80\\times0.5\\div2~.","The estimate is ~40\\div2=20~.");
ask("Exit · Screen check","Which value could be the product of 0.39 and 52.1, rounded to three significant figures?","estCompare",[0.39,52.1,2,1],"20.3",
  "Estimate with 0.4 and 50.","The estimate is 20. The full product is 20.319.","The display should give 20.3 after rounding.",["0.203","2.03","20.3","203"]);
ask("Exit · Decide with cents","Nine lunches cost $6.79 each. A group has $62. How many cents will be left?","estBudget",[9,6.79,62],89,
  "A $7 estimate is too close to settle this. Work in cents.","The exact cost is ~9\\times679=6111~ cents.","Subtract from 6200 cents to get 89 cents.");

export const estimationDeck=assemble(course[30],groups,cards,{model:"estBudget",seed:[12,5.12,60]},{
  hook:"A club can spend $60 on twelve kits. The price is just over $5. A quick estimate says $60. Is that enough evidence to place the order?",
  objective:"Choose useful approximations, check the scale of a calculation and decide when a more accurate result is needed.",
  success:"I can justify my replacement values, preserve the structure of the calculation, compare the estimate with an unrounded answer and explain a decision.",
  codes:"C1.9 / E1.9 · C1.14 / E1.14",
  homework:"Make up two orders with the same budget. In one case let rounding the price change the decision. For each, record the estimate, exact total and absolute gap. Investigate which order has the larger percentage error.",
  examples,
  notes:[
    ["First estimate","Follow the question’s rounding instruction. For one significant figure, find the first non-zero digit and use the following digit to decide how to round."],
    ["Choose replacements","If the method is open, look for compatible values such as multiples, simple fractions or nearby squares. Keep counts fixed when estimating a cost for an exact number of items."],
    ["Keep grouping","Preserve the operations, powers and brackets. A fraction bar groups the complete numerator and denominator."],
    ["Check the scale","Use an estimate to spot an incorrect sign or decimal position. Return to the original inputs for an accurate result. Use three significant figures for a non-exact answer unless the question or context specifies another accuracy."],
    ["Investigate error","Absolute error is the positive gap or zero. For a positive actual value, percentage error is ~\\frac{\\text{absolute error}}{\\text{actual value}}\\times100\\%~."],
    ["Decide","Near a limit, compare the full cost with the budget. For complete groups take only those you can fill. For capacity include enough groups for every item."]
  ]
});
