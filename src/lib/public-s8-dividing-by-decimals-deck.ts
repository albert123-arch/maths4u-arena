import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("Make the divisor an integer",reader,10,[1,2,4,6,7,9,10],"Scale both numbers by the same non-zero factor. Explain why the number of groups stays fixed.",
  ["Count equal lengths","A ribbon is 5.4 m long and each piece is 0.9 m. In tenths of a metre the division is ~54\\div9=6~. Changing the unit multiplies both numbers by ten. The ribbon still gives six pieces."]);
ask("Two new numbers","Rewrite ~8.4\\div0.7~ by multiplying both numbers by ten. Give the new dividend and divisor in order.","s8DivScale",[84,1,7,0,1,0],[84,7],
  "The dividend is the number being divided.","Ten times 8.4 is 84. Ten times 0.7 is seven.","The equivalent calculation is ~84\\div7~. Both quotients are twelve.","ordered");
ask("A whole first number","For ~18\\div0.6~, give the dividend after multiplying both numbers by ten and then the quotient.","s8DivScale",[18,0,6,0,1,0],[180,30],
  "The whole number must also be scaled.","The calculation becomes ~180\\div6~.","Thirty groups fit. Check ~30\\times0.6=18~.","ordered");
ask("A decimal can stay","For ~3.24\\div0.8~, give the new dividend after multiplying by ten, then the quotient.","s7DivideColumns",[324,1,8,0],[32.4,4.05],
  "Only the divisor needs to become an integer.","The equivalent division is ~32.4\\div8~. Four eights use 32.","The remaining 0.4 gives 0.05 per group, so the answer is 4.05.","ordered");
ask("An amount below one","For ~0.63\\div0.9~ give the scaled dividend using a divisor of nine and then the quotient.","s8DivScale",[63,2,9,0,2,0],[6.3,.7],
  "Expect a quotient below one because 0.63 is smaller than 0.9.","Scaling gives ~6.3\\div9~.","Seven tenths of nine is 6.3, giving 0.7.","ordered");
ask("A divisor above one","For ~14.4\\div1.2~ give the new divisor after scaling by ten and then the answer.","s8DivScale",[144,1,12,0,0,0],[12,12],
  "The divisor 1.2 becomes twelve.","The dividend also changes to 144.","Twelve groups of twelve make 144.","ordered");
ask("Change the sign","Use the same division fact to calculate ~6.3\\div0.7~ and ~6.3\\div(-0.7)~.","s8DivScale",[63,1,7,1,1,0],[9,-9],
  "Compare the signs before dividing.","The first calculation is ~63\\div7=9~.","The negative divisor changes only the sign, giving −9.","ordered");
ask("Both negative","Give the equivalent signed dividend and quotient for ~(-12.6)\\div(-1.4)~ when both numbers are multiplied by ten.","s8DivScale",[-126,1,14,1,1,0],[-126,9],
  "Preserve the two signs as you scale.","The calculation is ~(-126)\\div(-14)~.","Two negatives give a positive quotient of nine.","ordered");
ask("A small quotient","For ~0.048\\div0.6~, give the scaled dividend with divisor six and then the answer.","s8DivScale",[48,3,6,0,2,0],[.48,.08],
  "One change of place gives the required divisor.","The equivalent dividend is 0.48.","Forty-eight hundredths shared in sixes give eight hundredths, or 0.08.","ordered");
ask("Keep the quotient","Which calculations equal ~3.6\\div0.4~? Select every match.","s8DivScale",[36,1,4,0,0,0],"36 ÷ 4|360 ÷ 40|1.8 ÷ 0.2",
  "For each pair compare the two scale factors.","Multiplying both by ten or by a hundred, or halving both, keeps the result at nine.","Changing the divisor alone to four gives 0.9 and fails.",["36 ÷ 4","3.6 ÷ 4","360 ÷ 40","1.8 ÷ 0.2"]);
ask("Diagnose the scaling","A pupil replaces ~7.8\\div0.3~ with ~7.8\\div3~. By what factor must the new answer be multiplied to recover the original?","s8DivScale",[78,1,3,0,1,0],10,
  "Changing only the divisor reduces the quotient.","The incorrect division gives 2.6 while ~78\\div3=26~ is correct.","Multiply 2.6 by ten to recover 26.");

section("Estimate and divide",reader,8,[11,12,14,15,16,17],"Round both inputs to one significant figure to check the scale. Use short division with the original numbers for the answer.",
  ["Estimate a unit cost","A length of 2.1 m costs 12.60 credits. An estimate is ~10\\div2=5~ credits per metre. The exact calculation is ~126\\div21=6~. Multiplying by 2.1 returns 12.60."]);
ask("Estimate a price","Give an estimate using one figure per input for ~16.38\\div1.8~, then the exact quotient.","s7DivideColumns",[1638,1,18,0],[10,9.1],
  "First compare with twenty divided by two.","The estimate is ten. The scaled calculation is ~163.8\\div18~.","Nine eighteens give 162. Another tenth gives 1.8, so the result is 9.1.","ordered");
ask("Choose the decimal position","Estimate ~9.84\\div2.4~ with one figure per input, then calculate exactly.","s7DivideColumns",[984,1,24,0],[5,4.1],
  "The dividend rounds to ten.","The estimate is ~10\\div2=5~. Exact division uses ~98.4\\div24~.","Four groups use 96 and a tenth uses 2.4, giving 4.1.","ordered");
ask("A changing rate","Divide 7.56 by 1.2. Give the estimate from one significant figure per input and the exact quotient.","s7DivideColumns",[756,1,12,0],[8,6.3],
  "The divisor rounds down to one.","The estimate is ~8\\div1=8~. The scaled calculation is ~75.6\\div12~.","Six groups use 72. The remaining 3.6 gives three tenths, so the quotient is 6.3.","ordered");
ask("Below the estimate","For ~2.94\\div0.7~, give the one-figure-per-input estimate as a fraction, then the exact value of the original calculation.","s7DivideColumns",[294,1,7,0],["30/7",4.2],
  "Use three divided by seven tenths as the estimate. A fraction is fine.","The estimate ~3\\div0.7=30/7~ is about 4.29.","The original gives ~29.4\\div7=4.2~. The estimate is slightly high.","ordered");
ask("Check an answer by multiplication","For ~8.55\\div1.5~, give the quotient and the product of that quotient with 1.5.","s7DivideColumns",[855,1,15,0],[5.7,8.55],
  "Calculate ~85.5\\div15~.","Five fifteens make 75 and another 0.7 of fifteen gives 10.5.","This gives 5.7. The product ~5.7\\times1.5=8.55~ checks it.","ordered");
ask("A quick magnitude check","Which is a sensible estimate for ~41.8\\div2.1~?","s8DivScale",[418,1,21,0,2,0],"20",
  "Replace the inputs by nearby simple numbers.","Forty divided by two gives twenty.","A quotient close to twenty is consistent with multiplying by 2.1 to get about 42.",["2","20","200"]);
ask("Divide tenths by tenths","What is the exact value of ~14.7\\div2.1~?","s7DivideColumns",[147,0,21,0],7,
  "Change both amounts into tenths.","Divide 147 by 21.","Seven times 21 is 147, so the quotient is seven.");

section("Choose a unit price",reader,12,[18,19,21,23,24,26,27,29],"Calculate a price for one unit. Reverse the calculation with a trial rate to check both the amount and the units.",
  ["Look for one metre","If 1.6 m of cloth costs 7.20 credits, then ~7.2\\div1.6=72\\div16=4.5~. A rate of 4.50 per metre gives ~1.6\\times4.50=7.20~."]);
ask("A length of cord","A 2.5 m cord costs 9.50 credits. Which calculation finds the price per metre?","s8UnitRate",[950,25,300,0],"9.50 ÷ 2.5",
  "The price for one metre multiplied by the length must give the total.","Divide the total price by the number of metres.","The result is ~95\\div25=3.8~ credits per metre.",["2.5 ÷ 9.50","9.50 × 2.5","9.50 ÷ 2.5"]);
ask("A roll of felt","A 1.8 m piece costs 11.34 credits. Find the rate per metre and the cost for 4 m at that rate.","s7DivideColumns",[1134,1,18,0],[6.3,25.2],
  "Divide by the length before multiplying by four.","The calculation ~113.4\\div18~ gives 6.3 credits per metre.","Four metres cost ~4\\times6.3=25.2~ credits.","ordered");
ask("Check the shop's claim","A label says 3.2 m of wire costs 15.36 credits. The shop claims 4.90 per metre. How many credits above the label would that rate charge for 3.2 m?","s8UnitRate",[1536,32,490,0],.32,
  "Test the stated rate against the whole length.","The trial cost is ~4.90\\times3.2=15.68~ credits.","The excess is ~15.68-15.36=0.32~ credit.");
ask("Two items from a strip","A 2.4 m strip costs 10.08 credits. Give the price per metre and the cost of 0.5 m.","s7DivideColumns",[1008,1,24,0],[4.2,2.1],
  "Use the scaled division ~100.8\\div24~.","Four groups of 24 leave 4.8, which provides a further 0.2.","The rate is 4.2 per metre and half a metre costs 2.1 credits.","ordered");
ask("Which supplier?","Supplier A asks 8.40 credits for 1.5 m. B asks 10.80 credits for 2 m. Who offers the lower price per metre?","s8UnitRate",[840,15,540,0],"Supplier B",
  "Divide each total by its own length.","A costs ~84\\div15=5.6~ per metre. B costs ~10.8\\div2=5.4~.","B costs 0.2 credit less per metre.",["Supplier A","Supplier B","Same rate"]);
ask("A ribbon shorter than one metre","A length of 0.8 m costs 3.48 credits. Give the price of 1 m and then 2 m.","s7DivideColumns",[348,1,8,0],[4.35,8.7],
  "One metre will cost more than the original piece.","The unit price is ~34.8/8=4.35~ credits.","Twice that amount is 8.70 credits.","ordered");
ask("A missing unit","An invoice for 3.5 m totals 21.70 credits. Which conclusion has both the correct number and the correct unit?","s8UnitRate",[2170,35,600,0],"6.20 credits per metre",
  "Divide credits by metres.","The calculation is ~217\\div35=6.2~.","Multiplying 6.20 credits per metre by 3.5 m gives 21.70 credits.",["6.20 metres per credit","6.20 credits per metre","62 credits per metre"]);
ask("A fresh juice rate","A 1.2 litre jug costs 5.10 credits. Give the price per litre and the price of 0.4 litre.","s7DivideColumns",[510,1,12,0],[4.25,1.7],
  "Use 51 divided by twelve for the unit price.","The price per litre is 4.25 credits.","Four tenths of that is 1.70 credits. Equivalently 0.4 litre is a third of the jug.","ordered");
ask("Judge a low estimate","A rope of length 4.5 m costs 28.80 credits. A pupil estimates six credits per metre. How much less than the total would that rate charge?","s8UnitRate",[2880,45,600,0],1.8,
  "Find the total charge at the suggested rate.","At six per metre, 4.5 metres would cost 27 credits.","This is 1.80 credits short.");
ask("Weighing fruit","A bag containing 1.6 kg of fruit costs 6.88 credits. Give the price per kg and the cost of 2.5 kg.","s7DivideColumns",[688,1,16,0],[4.3,10.75],
  "Find the unit price with ~68.8\\div16~.","The price is 4.30 credits per kg.","Two kilograms cost 8.60 and another half costs 2.15. The total is 10.75.","ordered");
ask("Recover a single length","A cable costs 18.36 credits for 2.7 m. Find the price of one metre in credits.","s8UnitRate",[1836,27,650,0],6.8,
  "Use an integer divisor of 27.","The calculation is ~183.6\\div27~. Six groups use 162, leaving 21.6.","The remaining 0.8 group gives 6.8 credits per metre.");
ask("A longer order","Piping costs 9.66 credits for 2.1 m. Give the cost of one metre and then the cost of 6.3 m.","s7DivideColumns",[966,1,21,0],[4.6,28.98],
  "The new length is three times the original.","The unit rate is ~96.6\\div21=4.6~.","Three times 9.66 is 28.98 credits.","ordered");

section("A zero has a job",reader,11,[30,31,33,34,35,37,38,40],"Keep zero placeholders in a quotient. Convert a remainder to tenths and hundredths and check by multiplication.",
  ["Continue after a remainder","For ~4.92\\div1.2~, divide 49.2 by twelve. Four groups leave one whole and two tenths. This is twelve tenths, so the next digit is one. The quotient is 4.1."]);
ask("An internal zero","Find ~8.04\\div0.4~.","s7DivideColumns",[804,1,4,0],20.1,
  "The equivalent calculation is ~80.4\\div4~.","Eighty divided by four is twenty. The units digit is zero.","The remaining four tenths give one tenth, so write 20.1.");
ask("A gap in the quotient","For ~6.03\\div1.5~, give the quotient and its tenths digit.","s7DivideColumns",[603,1,15,0],[4.02,0],
  "After four groups of fifteen only 0.3 is left.","The remaining ~0.3/15=0.02~.","The answer is 4.02, with a zero tenths digit.","ordered");
ask("Extend the scale","Give the exact answer to ~0.042\\div0.8~.","s7DivideColumns",[42,2,8,0],.0525,
  "Scale to ~0.42\\div8~ and append zeros as needed.","Forty-two hundredths divided by eight is 5.25 hundredths.","Five hundredths and another 0.0025 make 0.0525.");
ask("One more column","For ~7.5\\div1.2~, use ~75\\div12~. Give the whole-number remainder in this scaled division and then the exact quotient.","s7DivideColumns",[75,0,12,0],[3,6.25],
  "Find the largest multiple of twelve below 75.","Six twelves give 72, leaving three.","Three twelfths is a quarter. The answer is 6.25.","ordered");
ask("Multiples guide the next step","Scale ~9.7\\div1.6~ to ~97\\div16~. Give the greatest multiple of sixteen below 97 and the remainder.","s7DivisorTable",[16,97,5],[96,1],
  "Try a digit that lets the product fit without going over.","Six sixteens make 96. Seven would give 112.","Subtracting 96 leaves one.","ordered");
ask("Continue the same division","For ~97\\div16~ give the fractional part of the answer as a decimal and then the full quotient.","s7DivideColumns",[97,0,16,0],[.0625,6.0625],
  "Share the remaining one among sixteen.","One sixteenth is 0.0625. The zero tenths digit comes from ten being less than sixteen.","Add six complete groups for a quotient of 6.0625.","ordered");
ask("Reject an estimate","Which value is closest to ~0.54\\div2.7~?","s8DivScale",[54,2,27,0,2,0],"0.2",
  "The first value is smaller than the divisor.","Dividing both by 0.27 gives the equivalent ratio of two to ten.","The exact answer is 0.2.",["0.02","0.2","2"]);
ask("Another multiple","For ~17.8\\div2.3~, use ~178\\div23~. Give the first quotient digit and the remainder after this digit.","s7DivisorTable",[23,178,5],[7,17],
  "Find consecutive multiples surrounding 178.","Seven times 23 is 161. Eight times 23 is 184.","Choose seven. The remainder is ~178-161=17~.","ordered");
ask("A leading zero","For ~0.081\\div1.2~, give the quotient and its hundredths digit.","s7DivideColumns",[81,2,12,0],[.0675,6],
  "Calculate ~0.81\\div12~.","The quotient is 0.0675 because twelve copies give 0.81.","The tenths digit is zero and the hundredths digit is six.","ordered");
ask("Find a false check","Which product fails to check ~3.24\\div0.6=5.4~?","s8MultiplyPlaces",[54,1,6,1,0],"5.4 × 0.06 = 3.24",
  "The product should restore the dividend.","The products ~5.4\\times0.6~ and ~0.6\\times5.4~ both give 3.24.","The factor 0.06 instead gives 0.324, a tenth of the required value.",["5.4 × 0.6 = 3.24","0.6 × 5.4 = 3.24","5.4 × 0.06 = 3.24"]);
ask("Rebuild a rectangle","A rectangle has area 7.92 square cm and width 2.4 cm. Give its length in cm and its perimeter in cm.","s8DecArea",[33,24,0],[3.3,11.4],
  "Divide the area by the known width.","The length is ~79.2/24=3.3~ cm. Multiplication gives 7.92 again.","Twice the sum of 3.3 and 2.4 is 11.4 cm.","ordered");

section("Use a related fact",reader,8,[41,43,45,46,48,49],"Predict the effect of changing the dividend or divisor. Distinguish a change to one input from scaling both.",
  ["A family of divisions","From ~45\\div5=9~ we get ~4.5\\div0.5=9~. Keeping 45 and changing just the divisor to 0.5 gives 90. Ten times as many smaller groups fit."]);
ask("Same divisor","Calculate ~8.4\\div0.6~ and ~0.84\\div0.6~.","s8DivScale",[84,1,6,0,1,0],[14,1.4],
  "Compare the two dividends.","The first is ~84\\div6=14~.","A tenth of the dividend gives a tenth of the quotient, or 1.4.","ordered");
ask("Change just the divisor","Find ~6.4\\div8~ and ~6.4\\div0.8~.","s8DivScale",[64,1,8,0,1,0],[.8,8],
  "Smaller groups fit more times.","The first quotient is eight tenths.","Dividing by one tenth of the first divisor multiplies the quotient by ten, giving eight.","ordered");
ask("Scale the pair","Use ~195\\div15=13~ to calculate ~19.5\\div1.5~ and ~1.95\\div1.5~.","s8DivScale",[195,1,15,0,1,0],[13,1.3],
  "The first division scales both numbers.","Their ratio stays at thirteen.","The second dividend is a tenth as large, giving 1.3.","ordered");
ask("Change opposite ways","Find ~1.6\\div0.4~ and ~16\\div0.2~. Explain how both changes affect the answer.","s8DivScale",[16,0,2,0,0,0],[4,80],
  "Ten times the dividend and half the divisor both increase the quotient.","The first quotient is four.","The second is ~4\\times10\\times2=80~.","ordered");
ask("A partner for a quotient","Select the equivalent calculation for ~12.96\\div1.8~ in which the divisor is eighteen.","s8DivScale",[1296,2,18,0,1,0],"129.6 ÷ 18",
  "The new divisor is ten times the original.","Ten times 12.96 is 129.6.","The equivalent division is 129.6 divided by 18.",["12.96 ÷ 18","129.6 ÷ 18","1296 ÷ 18"]);
ask("Choose a signed pair","Give ~(-13.5)\\div0.9~ and ~(-13.5)\\div(-0.9)~.","s8DivScale",[-135,1,9,1,0,0],[-15,15],
  "Scale first and preserve the signs.","Dividing −135 by nine gives −15.","Dividing −135 by −9 gives positive 15.","ordered");
ask("A missing dividend","For ~a\\div0.7=4.6~ and ~b\\div1.4=4.6~, find a and b.","s8DivScale",[322,2,7,0,1,0],[3.22,6.44],
  "Multiply the common quotient by each divisor.","The first dividend is ~0.7\\times4.6=3.22~.","Double the divisor with the quotient fixed and the dividend doubles to 6.44.","ordered");
ask("A missing divisor","Find a and b if ~2.52\\div a=4.2~ and ~2.52\\div b=2.1~.","s8DivScale",[252,2,6,0,1,0],[.6,1.2],
  "Find what multiplies each quotient to make 2.52.","The first partner is 0.6 because ~4.2\\times0.6=2.52~.","The second quotient halves so its partner doubles to 1.2.","ordered");
ask("Scale and compare","Find ~3.96\\div0.9~ and ~39.6\\div0.9~.","s8DivScale",[396,2,9,0,1,0],[4.4,44],
  "Use ~396\\div9~ as a starting fact.","The larger dividend gives ~396\\div9=44~.","The smaller dividend gives 4.4. Enter 4.4 and 44 in question order.","ordered");

section("Round the final quotient once",reader,6,[50,52,53,55],"Keep enough digits to decide the required place from the original quotient. Use the context to report units and precision.",
  ["A repeating result","For ~2.3\\div0.6~, divide 23 by six to get ~3.8333\\ldots~. The third decimal digit is three, so the report to two places is 3.83. A rounded product check will be close to the original."]);
ask("Read the next digit","Give ~5.8\\div0.7~ to two decimal places.","s8DivScale",[58,1,7,0,2,0],"8.29",
  "Continue past the second decimal place.","The scaled quotient is ~58/7=8.285714\\ldots~.","Five in thousandths raises eight hundredths to nine. Write 8.29.","precision");
ask("A length to one place","A 7.1 m strip is 2.3 times as long as a sample. Give the sample length to one decimal place in metres.","s8DivScale",[71,1,23,0,1,0],"3.1",
  "Use the ratio of lengths.","Divide ~71/23=3.0869\\ldots~.","The eight raises zero tenths to one, so report 3.1 m.","precision");
ask("Preserve the hundredths","Give ~9.61\\div1.2~ to two decimal places.","s7DivideColumns",[961,1,12,0],"8.01",
  "Continue beyond the first zero after the point.","Divide 96.1 by twelve to get ~8.00833\\ldots~.","The eight in thousandths gives 8.01 to two places.","precision");
ask("Two reports from one calculation","Find ~5.9\\div1.6~ to two decimal places and then to one decimal place, using the original quotient both times.","s7DivideColumns",[59,0,16,0],["3.69","3.7"],
  "Keep the full quotient 59 divided by sixteen until both reports are made.","The exact quotient 3.6875 rounds to 3.69 at two places.","The eight in hundredths gives 3.7 to one decimal place.","precision");
ask("A misleading intermediate zero","Give ~4.81\\div2.4~ to two and then three decimal places.","s7DivideColumns",[481,1,24,0],["2.00","2.004"],
  "The scaled calculation is ~48.1\\div24~.","The quotient starts ~2.004166\\ldots~. The four gives 2.00 to two places.","The next digit one leaves 2.004 to three places.","precision");
ask("Measure a rounding difference","Calculate ~7.34\\div2.0~ to one decimal place, then give the absolute difference from the exact answer.","s7DivideColumns",[734,1,20,0],[3.7,.03],
  "Keep the exact quotient for the difference.","The exact answer is 3.67, so one decimal place gives 3.7.","The absolute difference is ~3.70-3.67=0.03~.","ordered");

section("Exit · scale and report",reader,5,[56,57,58],"Find an equivalent calculation, interpret a rate and give a correctly rounded quotient.");
ask("Exit · a decimal remains","For ~1.26\\div0.3~, give the dividend after scaling to a divisor of three and then the exact answer.","s8DivScale",[126,2,3,0,1,0],[12.6,4.2],
  "Multiply both numbers by ten.","Use ~12.6\\div3~.","The answer 4.2 checks because ~4.2\\times0.3=1.26~.","ordered");
ask("Exit · a price tag","A fabric piece costs 13.68 credits for 1.9 m. Give the price per metre and the cost of 0.5 m.","s8UnitRate",[1368,19,700,0],[7.2,3.6],
  "Use 136.8 divided by nineteen.","The rate is 7.2 credits per metre, since ~19\\times7.2=136.8~.","Half a metre costs 3.6 credits.","ordered");
ask("Exit · a recurring decimal","Give ~4.9\\div1.2~ to two decimal places.","s8DivScale",[49,1,12,0,2,0],"4.08",
  "Divide 49 by twelve.","The quotient is ~4.08333\\ldots~.","The three in thousandths leaves 4.08.","precision");

export const equivalentDivisionsDeck=assemble(lowerLessons[106],groups,cards,{model:"s8DivScale",seed:[324,2,8,0,2,0]},{
  hook:"A shop quotes a price for 1.8 metres. Why can you multiply both the length and the price by ten without changing the price per metre?",
  objective:"Estimate and divide decimals by numbers with one decimal place. Use related facts, preserve zero placeholders and verify a unit rate.",
  success:"I can make the divisor an integer, distinguish a remainder from a decimal part and round the quotient once.",
  codes:"8Nf.08",
  homework:"Create a table with a calculation, estimate and answer for three decimal divisions. Scale both numbers in one row and only the divisor in another. Check the exact answers by multiplication and explain which quotient stays fixed.",
  examples,notes:[
    ["Scale together","With a one-place divisor, multiply both numbers by ten to form a whole divisor."],
    ["Predict","Use a sign check and a simple estimate before working through the exact digits."],
    ["Continue","Write a zero when the current amount is smaller than the divisor. Exchange a remainder for ten times as many smaller units."],
    ["Check","The quotient multiplied by the divisor returns the dividend."],
    ["Report","Use the first discarded digit of the original quotient and show any required final zeros."]
  ]
});
