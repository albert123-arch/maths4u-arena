import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links",calc="lower-0862-s7-calculating-decimals",methods="lower-0862-s7-calculating-fractions";

section("One scale, several forms",reader,6,[1],"Choose one common form for all four values. Draw a number line from 0.5 to 0.7 and mark the cards. Write a true comparison using each of the symbols =, ≠, < and >.",
  ["Compare as thousandths","~11/20=0.55=55\\%~. Written as 550 thousandths this exceeds 0.549 by one thousandth."]);
ask("Order the labels","Four labels show 0.605, 62%, ~3/5~ and 0.59. List them in increasing order as decimals. Explain where 60% would fit.","s7DecCompare",[605,3,6,1,0],[.59,.6,.605,.62],
  "Write the values in thousandths.","The cards give 605, 620, 600 and 590 thousandths. Sorting gives 590, 600, 605, 620.","The order is 0.59, 0.6, 0.605, 0.62. A 60% label ties with three fifths.","ordered");

section("Estimate and repair",calc,6,[2,3],"Estimate the result before adjusting. State the whole-number jump and the correction separately. Compare the correction signs for adding and subtracting a number just below an integer.",
  ["A small correction","To remove 2.98, subtract 3 and put back 0.02. To add 2.98, add 3 and remove 0.02."]);
ask("Extra weight","A 12.36 kg load is increased by 4.99 kg. Enter its mass after adding 5 and then its true final mass in kg.","s7Adjust",[1236,499,0,0],[17.36,17.35],
  "Is the whole jump slightly too big?","Adding 5 gives 17.36 kg. The jump added 0.01 kg extra.","Take away 0.01 kg to leave 17.35 kg. This is close to the estimate of 17 kg.","ordered");
ask("An almost equal deduction","From a 12.36 m roll remove 4.99 m. Enter the remaining length after a trial subtraction of 5, then the corrected length in metres.","s7Adjust",[1236,499,1,0],[7.36,7.37],
  "Removing too much leaves too little.","The trial result is ~12.36-5=7.36~ m.","Return 0.01 m to leave 7.37 m. The correction has the opposite sign from the addition adjustment.","ordered");

section("Check the point and sign",calc,10,[4,5,6,7],"Predict the whole-number size and sign. For each signed calculation, state whether magnitudes combine or partly cancel. Use a column calculation to check the decimal places.",
  ["Which direction?","~-2.7+4.16~ starts below zero and moves right by more than 2.70. The result ~4.16-2.70=1.46~ is positive."]);
ask("Two readings","Find ~8.705+0.69~. Check the sum with an estimate.","s7DecTotal",[8705,3,69,2,0,0],9.395,
  "Roughly 9 plus 1 suggests a result near 10.","Align 8.705 and 0.690. The sum is 9395 thousandths.","9.395 lies between 9 and 10. Subtract 0.690 to return to 8.705.");
ask("A missing piece","A strip is 9.2 m long after a piece of 3.458 m has been added. How many metres long was the strip before?","s7DecTotal",[92,1,3458,3,1,0],5.742,
  "Subtract the amount added from the new length.","In thousandths calculate ~9200-3458=5742~.","The strip measured 5.742 m. Adding 3.458 gives 9.200 m.");
ask("Cross the starting line","A clock correction adds 2.75 s to a reading of −4.08 s. Find the adjusted reading in seconds.","s7CrossZero",[-408,275,0,0],-1.33,
  "Estimate −4 plus 3. The change is too small to reach zero.","The positive change cancels part of the negative reading. The distance left is ~4.08-2.75=1.33~.","The reading remains below zero at −1.33 s.");
ask("Two below zero","A sensor rises from −6.4°C to −1.85°C. Calculate the change in °C with its sign.","s7CrossZero",[-185,-640,1,0],4.55,
  "Use the final reading minus the initial reading.","~-1.85-(-6.40)=-1.85+6.40~.","The rise is positive 4.55°C. Adding it to −6.40°C gives −1.85°C.");

section("Rebuild the product",calc,12,[8,9,10,11,12],"Choose a related whole-number product or draw a grid. Use the estimate to check the point. Explain why your method fits the numbers well.",
  ["Estimate before scaling","A 0.32 kg parcel is roughly a third of a kilogram. Eighteen parcels should be about 6 kg. Multiplying 32 by 18 gives 576 hundredths or 5.76 kg."]);
ask("Scale a fact","Use ~216\\times7=1512~ to evaluate ~2.16\\times7~ and ~0.216\\times7~ in order.","s7ScaleProduct",[216,2,7,0],[15.12,1.512],
  "Compare each new first factor with 216.","For 2.16 use 1512 hundredths, giving 15.12.","For 0.216 use 1512 thousandths, giving 1.512.","ordered");
ask("A decimal smaller than a tenth","Find ~0.074\\times12~. Check that it is smaller than 1.","s7ScaleProduct",[74,3,12,0],.888,
  "Use 0.08 times 12 as an upper estimate.","~74\\times12=740+148=888~. The units are thousandths.","The result is 0.888, less than the upper estimate 0.96.");
ask("Correct a misread product","A pupil gives 122.4 for ~1.02\\times12~. Give the correct answer and explain the error.","s7ScaleProduct",[102,2,12,0],12.24,
  "Twelve copies of just over 1 give just over 12.","~102\\times12=1224~ counts hundredths. The trial treated them as tenths.","1224 hundredths give 12.24. This is one tenth of the proposed result.");
ask("Two dozen cups","A cup holds 0.375 litre. How many litres do 24 cups hold altogether?","s7ScaleProduct",[375,3,24,0],9,
  "Find the capacity of eight cups first.","Eight cups hold 3000 thousandths of a litre, or 3 litres.","Three sets of eight hold 9 litres.");
ask("A row on the grid","For ~6.15\\times24~, give the product with 20, the product with 4 and the total in order.","s7PartsGrid",[615,2,24,0],[123,24.6,147.6],
  "Use the row headings 20 and 4.","Twenty copies give ~120+3=123~. Four give ~24+0.60=24.60~.","The total is 147.60, close to the estimate ~6\\times24=144~.","ordered");

section("Short division and its check",calc,11,[13,14,15,16],"Line up the points and exchange each remainder for smaller units. Consult a table for a two-digit divisor. Multiply back to distinguish an exact quotient from a rounded reading.",
  ["Trial a digit","When dividing 68 tenths by 13, take 5 tenths for each share and keep 3 tenths. These become 30 hundredths before the next digit is brought down."]);
ask("A zero in the quotient","Work out ~7.28\\div7~. Why is a zero needed in the answer?","s7DivideColumns",[728,2,7,0],1.04,
  "After dividing the ones, count the available tenths.","The 2 tenths cannot give a full tenth to each of seven groups. Write 0 in tenths.","The 28 hundredths give 4 each. Multiplication gives ~1.04\\times7=7.28~.");
ask("Prepare to divide by 13","There are 85 tenths to share between 13 teams. How many full tenths per team and how many tenths remain? Give the two counts in order.","s7DivisorTable",[13,85,5],[6,7],
  "Find two consecutive multiples with 85 between them.","Six groups of 13 make 78. Seven would make 91, which exceeds 85.","Each team gets six tenths, leaving seven tenths to exchange.","ordered");
ask("Continue the division","A batch of 8.58 kg is shared equally among 13 teams. Find each share in kg.","s7DivideColumns",[858,2,13,0],.66,
  "Start with 85 tenths and remember the final 8 hundredths.","Six tenths for each team leaves 7 tenths. Combine with 8 hundredths to get 78 hundredths.","Share 78 hundredths equally to get 6 hundredths each. Each team gets 0.66 kg.");
ask("Repair the decimal point","A learner gives 3.6 for ~2.88\\div8~. Enter the product of that trial and 8, then the correct quotient.","s7MultiplyBack",[288,2,8,36,1],[28.8,.36],
  "The proposed answer exceeds the whole amount shared.","~3.6\\times8=28.8~, ten times the original dividend.","Divide the trial by ten. ~0.36\\times8=2.88~.","ordered");

section("Choose and defend a strategy",methods,9,[17,18,19],"Try two methods and explain which is quicker for each example. Challenge a classmate to spot the first step where a method changes the value.",
  ["Test the change","Changing ~1.4\\times12~ to ~2.8\\times6~ preserves the product. For ~1.4\\div12~, the same change would alter the quotient."]);
ask("Transform a product","Rewrite ~0.35\\times40~ by multiplying the first factor by 10 and dividing the second by 10. Enter the new first factor, second factor and product.","s7KeepValue",[35,4,10,0],[3.5,4,14],
  "Group forty copies into four tens.","Ten copies are worth 3.5. The new product is ~3.5\\times4~.","The two changes cancel. The answer is 14.","ordered");
ask("Critique a shortcut","For ~7.25\\times29~, a learner calculates 30 copies and subtracts 1. Enter the amount that should be subtracted instead, then the correct product.","s7NearTen",[725,29,0],[7.25,210.25],
  "What does one complete copy contribute?","Thirty copies give 217.50. Remove one copy worth 7.25.","~217.50-7.25=210.25~. Subtracting 1 would leave 216.50, too much.","ordered");
ask("A division decision","For ~18.9\\div27~, divide both numbers by 3. Enter the new dividend, the new divisor and the answer. Explain why tripling the dividend instead would fail.","s7KeepValue",[630,9,3,1],[6.3,9,.7],
  "Use the same operation on both parts of the fraction.","Both reduce by 3 to give ~6.3\\div9=0.7~. Check ~0.7\\times27=18.9~.","Tripling the dividend and dividing the divisor by 3 would make the quotient nine times as large.","ordered");

section("Exit check",calc,6,[20,21,22],"Check a negative result, choose a multiplication method and round an exact division to a stated place.");
ask("Exit · a negative change","A balance of 3.18 dollars is reduced by 5.7 dollars. Enter the new balance in dollars.","s7CrossZero",[318,570,1,0],-2.52,
  "A reduction of 3.18 would reach zero.","Another ~5.70-3.18=2.52~ dollars comes off.","The balance is −2.52 dollars. Adding 5.70 restores 3.18.");
ask("Exit · mental product","Calculate ~0.95\\times38~ and explain a quick method.","s7NearTen",[95,38,0],36.1,
  "Take two copies away from forty.","Forty copies make 38. Two copies make 1.90.","~38-1.90=36.10~. A second method removes 0.05 from each of 38 whole units.");
ask("Exit · round at the end","Share 8.72 kg equally among six boxes. Give each mass in kg to one decimal place.","s7DivideColumns",[872,2,6,0],"1.5",
  "Continue to the hundredths column.","The quotient begins 1.453. The hundredths digit is 5.","Report 1.5 kg. The rounded shares add to 9 kg, so retain the exact quotient in later work.","precision");

export const decimalsReviewDeck=assemble(lowerLessons[23],groups,cards,{model:"s7DecCompare",seed:[605,3,6,1,0]},{
  hook:"Can the same digits 6 and 5 describe a share smaller than 0.61 and one larger than 0.61? Explain the role of zeros before you start.",
  objective:"Review decimal order, signed arithmetic, estimation, products and quotients with whole numbers, and the choice of efficient methods.",
  success:"I can choose a representation, decide if an answer is reasonable and explain why another method succeeds or fails.",
  codes:"7Nf.01 · 7Nf.04 · 7Nf.06 · 7Nf.07 · 7Nf.08 · TWM.07",
  homework:"Make a four-question challenge. Include a mixed list to order, a signed difference, a product and a quotient. Record estimates and exact answers. Add a convincing error to one solution for a partner to identify and repair.",
  examples,notes:[
    ["Compare","Rename quantities on one scale. Compare from the largest place. A final zero in the decimal part preserves the value."],
    ["Add and subtract","Line up the points. For a change across zero mark the start, direction and distance."],
    ["Multiply","Use a related integer product and restore the place value of the units you counted."],
    ["Divide","Exchange a remainder for smaller units. Multiply an exact answer by the divisor to check it."],
    ["Simplify","Regroup copies when multiplying. For division use the same non-zero scale on both numbers."],
    ["Explain","A useful check combines size, sign and a second calculation. Keep full precision until the final rounding step."]
  ]
});
