import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-place-value-rounding";

section("One starting value, two operations",reader,10,[1,2,3,4,5],"Predict the direction of the change. Use place values and counting to explain products and quotients.",
  ["Watch the zero","From 0.704, a move two columns right gives 0.00704. Two columns left gives 70.4. These are the product and quotient with 0.01. The zero between seven and four remains in both results."]);
ask("Keep the internal gap","Calculate ~30.7\\times0.1~ and ~30.7\\div0.1~ in order.","s8DecShift",[307,1,1,0],[3.07,307],
  "Keep the zero between three and seven.","A tenth share is 3.07.","Counting tenths in 30.7 gives 307.","ordered");
ask("Across one whole","An amount is 0.76. Find one hundredth of it and then the number of hundredths in the original amount.","s8DecShift",[76,2,2,0],[.0076,76],
  "The first calculation takes a share. The second counts cells.","A hundredth share is ~0.76/100=0.0076~.","The starting amount contains 76 hundredths.","ordered");
ask("From a grid to two counts","For 2.07 squares give the number of tenths including partial rows, then the number of individual hundredths.","s8Portions",[207,0,0],[20.7,207],
  "Count complete rows and unused cells.","Two squares contain twenty rows. The final seven cells form 0.7 row.","The counts are 20.7 tenths and 207 hundredths.","ordered");
ask("Place a large order","A shop divides 64.05 kg into packs of 0.1 kg. Give the number of complete packs and the remaining mass in kg.","s8DecShift",[6405,2,3,0],[640,.05],
  "Decide whether a partial pack can be counted.","Division gives 640.5 packfuls. There are 640 complete packs weighing 64 kg.","There is 0.05 kg left.","ordered");
ask("Read a scale drawing","A real length is 38.04 m. The scale factor is 0.01. Give the drawing length in metres and then in centimetres.","s8ReverseScale",[3804,2,2,4,0],[.3804,38.04],
  "Keep the two unit changes separate.","One hundredth of 38.04 m is 0.3804 m.","Each metre contains a hundred centimetres, giving 38.04 cm.","ordered");

section("Recover or replace the operation",reader,9,[6,7,8,9],"Work backwards from the last card. Generalise by comparing the combined movements.",
  ["Start from the end","A chain multiplies by 0.1 and divides by 0.01 to finish at 3.6. Reverse the division to get 0.036, then reverse the multiplication to get 0.36. The whole chain multiplies by ten."]);
ask("From an ending card","A number multiplied by 0.1 gives 0.308. Give the starting number and its quotient when divided by 0.01.","s8ReverseScale",[308,3,3,4,0],[3.08,308],
  "Undo the multiplication before using the new operation.","The input is ~0.308\\times10=3.08~.","There are 308 hundredths in 3.08.","ordered");
ask("A mixed pair","Start with 52.6, multiply by 0.01 then divide by 0.1. Give the intermediate and final values.","s8ReverseScale",[526,1,2,3,0],[.526,5.26],
  "Two places right, then one place left.","A hundredth of 52.6 is 0.526.","The next operation counts tenths, giving 5.26.","ordered");
ask("A missing pair of divisors","Find p and q when ~4.73\\div p=47.3~ and ~4.73\\div q=473~.","s8DecShift",[473,2,3,0],[.1,.01],
  "Which divisor moves each digit one place to the left?","A divisor of 0.1 has the effect of multiplying by ten.","A divisor of 0.01 multiplies the starting value by a hundred.","ordered");
ask("Test the combined rule","A chain divides by 0.01 and then multiplies by 0.1. Give the single equivalent multiplier and the result for input 0.089.","s8ReverseScale",[89,3,4,1,0],[10,.89],
  "Combine the movements before calculating.","Two places left and one right leave one place left, equivalent to multiplying by ten.","The intermediate is 8.9 and the result is 0.89.","ordered");

section("Compare the two cuts",reader,14,[10,11,12,13,14,15],"For each original number, report significant figures first and decimal places second. Show all required zeros.",
  ["Keep the two starting points separate","For 0.01762 to two significant figures start at one, giving 0.018. To two decimal places stop at the hundredths column and use the seven to round up, giving 0.02."]);
ask("Starting from a four","Write 4.085 to two significant figures and to two decimal places.","s8CutCompare",[4085,3,2,0],["4.1","4.09"],
  "The zero counts as the second significant digit.","The eight raises the zero in tenths. The first result is 4.1.","The final five raises the hundredths digit to nine for 4.09.","precision");
ask("A leading run of zeros","Round 0.003726 to three significant figures and then to three decimal places.","s8CutCompare",[3726,6,3,0],["0.00373","0.004"],
  "Mark the thousandths column for both rules.","Three significant figures reach the two, which rounds up to three.","Three places stop at the first three. Seven raises it to four thousandths.","precision");
ask("A common cut","Write 0.8049 to three significant figures and to three decimal places.","s8CutCompare",[8049,4,3,0],["0.805","0.805"],
  "Where is the first significant digit?","It sits in tenths, so both cuts follow the four.","The nine gives 0.805 in both cases.","precision");
ask("Carry across the point","Write 9.995 to three significant figures and three decimal places in that order.","s8CutCompare",[9995,3,3,0],["10.0","9.995"],
  "Round the significant figures and then count again.","The midpoint raises 9.99 to ten. Write 10.0 for three significant figures.","There are already three decimal places. The second answer stays 9.995.","precision");
ask("Different zeros, same value","Round 0.03004 to two significant figures and to two decimal places.","s8CutCompare",[3004,5,2,0],["0.030","0.03"],
  "A written zero may show accuracy.","Counting from three keeps through thousandths. The following zero leaves 0.030.","To two places the cut is after three, giving 0.03.","precision");
ask("A larger number","Round 146.975 to two significant figures and then to two decimal places.","s8CutCompare",[146975,3,2,0],["150","146.98"],
  "The first cut lies before the units digit.","Six raises fourteen tens to fifteen tens, giving 150.","The final five raises seven hundredths to eight, giving 146.98.","precision");

section("Design a museum label",reader,12,[16,17,18,19,20],"Choose what to estimate and what to report. Support a judgement about accuracy with a calculation.",
  ["Area for a display","A photo measures 7.24 cm by 3.06 cm. Rounding both to one significant figure gives ~7\\times3=21~ square cm. The actual product is 22.1544 square cm, or 22.2 square cm to three significant figures."]);
ask("Frame area","A label measures 6.25 cm by 3.18 cm. Estimate its area using lengths to one significant figure. Then give the original product, in square cm.","s8AreaPrecision",[625,318,1,0],[18,19.875],
  "Use rounded dimensions only for the estimate.","The estimate is ~6\\times3=18~ square cm.","The original product is ~6.25\\times3.18=19.875~ square cm.","ordered");
ask("Prepare two versions","An area is 19.875 square cm. Report this to three significant figures and to two decimal places.","sigLens",[19875,3,3],["19.9","19.88"],
  "Use the unrounded number each time.","The seven after eight gives 19.9.","The final five gives 19.88 for the second version.","precision");
ask("Cost of paper","There are 48 labels costing 0.21 credit each. Give the estimate using one significant figure per input and then the exact total.","estimateFactors",[48,.21,1],[10,10.08],
  "Estimate with fifty labels and a fifth of a credit each.","The estimate is ~50\\times0.2=10~ credits.","The exact cost is ~48\\times21/100=10.08~ credits.","ordered");
ask("A disputed estimate","For a positive rectangle 4.9 cm by 7.1 cm, both sides are rounded to one significant figure. Which statement about area is true?","s8AreaPrecision",[490,710,1,0],"The estimate is 0.21 square cm too high",
  "The lengths change in opposite directions, so compare the products.","The rough product is 35. The actual area is ~4.9\\times7.1=34.79~ square cm.","The difference is 0.21 square cm above the actual value.",["The estimate is 0.21 square cm too low","The estimate is exact","The estimate is 0.21 square cm too high"]);
ask("A rounded reading","A width of 1.249 cm is to be reported to one decimal place. Give the direct reading and then the reading if it is rounded to two decimal places first.","roundRace",[1249,3,1],["1.2","1.3"],
  "Mark the deciding digit in the original.","The four keeps 1.2. Rounding to two places first gives 1.25.","Rounding that new number gives 1.3. Use the direct reading.","precision");

section("Choose evidence",reader,9,[21,22,23],"Make a claim and decide what would count as evidence. Distinguish an example from a general rule.",
  ["A claim about size","The claim that multiplication by 0.1 makes every number smaller fails at zero. For positive x a tenth of x is less than x. Giving the domain makes the rule precise."]);
ask("Which claim survives zero?","Which statement is true for every non-negative number, including zero?","s8ReverseScale",[13,1,4,2,0],"Dividing by 0.01 and then multiplying by 0.01 restores the input",
  "Look at the combined multiplier and try zero.","A factor of a hundred followed by one hundredth gives a factor of one.","The product and quotient themselves stay zero when the input is zero. A strict change in size cannot always hold.",["Dividing by 0.01 always gives a larger value","Dividing by 0.01 and then multiplying by 0.01 restores the input","Multiplying by 0.1 always gives a smaller value"]);
ask("An example and a counterexample","Select every input where rounding to two significant figures and two decimal places gives different numerical values.","s8CutCompare",[3268,3,2,0],"3.268|0.03268",
  "Test the position of the first significant digit.","For 3.268 the results are 3.3 and 3.27. For 0.03268 they are 0.033 and 0.03.","For 0.3268 both give 0.33. For 3.0001 the reports 3.0 and 3.00 agree numerically.",["0.3268","3.268","0.03268","3.0001"]);
ask("Can a measurement meet both targets?","Select every reading that rounds to 0.4 to one significant figure and to 0.42 to two decimal places.","s8CutCompare",[416,3,2,0],"0.415|0.423",
  "Test the second decimal place first, including a midpoint.","The readings from 0.415 inclusive to 0.425 exclusive give 0.42.","All of these also give 0.4 to one significant figure. The two matches are 0.415 and 0.423.",["0.414","0.415","0.423","0.425"]);

section("Exit · explain the decision",reader,6,[24,25,26],"Check an operation, write a precise value and audit an estimate.");
ask("Exit · recover and scale","A number divided by 0.01 gives 672. Give the number and one tenth of it.","s8ReverseScale",[672,0,2,1,0],[6.72,.672],
  "Use multiplication to reverse the original division.","The number is ~672\\times0.01=6.72~.","Another place right gives 0.672.","ordered");
ask("Exit · preserve accuracy","Give 0.08999 to two significant figures and then to two decimal places.","s8CutCompare",[8999,5,2,0],["0.090","0.09"],
  "The first significant figure is in hundredths.","Two figures give 0.090 after carrying through nine.","Two decimal places give 0.09. The values agree, with different written precision.","precision");
ask("Exit · audit a quotient","For ~63\\div0.21~ give the estimate using one significant figure per input, then the exact quotient.","estimateFactors",[63,1,.21],[300,300],
  "Compare the effect of scaling both inputs.","The estimate is ~60\\div0.2=300~.","The original quotient is ~6300\\div21=300~. Both inputs have been reduced in the same ratio.","ordered");

export const scalesReviewDeck=assemble(lowerLessons[103],groups,cards,{model:"s8ReverseScale",seed:[526,1,2,3,0]},{
  hook:"One group changes a digit's place and another changes the accuracy of the report. Can you explain which changes affect the measured value?",
  objective:"Use place value to check decimal calculations and compare rounding rules in calculations and reports.",
  success:"I can reverse scale changes, preserve written accuracy and supply examples that support or challenge a claim.",
  codes:"8Np.01 · 8Np.02 · TWM.02 · TWM.03 · TWM.01 · TWM.04",
  homework:"Measure a rectangle. Record the dimensions, estimate its area and report the original product to three significant figures. Compare with three decimal places. Design a different rectangle that changes whether the two reports agree.",
  examples,notes:[
    ["Scale","Counting tenths or hundredths multiplies an amount by ten or a hundred."],
    ["Undo","Read a chain backwards, reversing each operation."],
    ["Count","Begin significant figures at the first non-zero digit. Count decimal places from the point."],
    ["Evidence","A single counterexample rejects an always claim. A general rule needs a reason."],
    ["Accuracy","Estimate first and use original data for a final result. Write zeros to show the requested accuracy."]
  ]
});
