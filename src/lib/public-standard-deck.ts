import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {StandardModel} from "./public-standard-tools";

const {groups,cards,examples,section,ask}=lessonCards<StandardModel>();
const large="standard-form-large-numbers",small="standard-form-small-numbers";
const product="standard-form-multiply-divide",sum="standard-form-add-subtract";
function form(title:string,prompt:string,model:StandardModel,seed:number[],answer:[number,number],hint:string,first:string,last:string){
  ask(title,prompt+" Use ~A\\times10^n~. Enter ~A~ then ~n~.",model,seed,answer,hint,first,last,"ordered");
}

// 1–38 · Place value and calculations with large numbers
section("Locate the leading digit",large,6,[1,4,7],"Write a positive number with one non-zero digit before the decimal point and check the exponent by expanding.",
  ["Count places, not zeros","For ~4\\,070\\,000~, move the decimal point six places left to get 4.07. Multiplying by ~10^6~ restores the original. The zero between 4 and 7 must stay."]);
form("A stadium crowd","Write 63 000 in standard form.","sfPlace",[6.3,0],[6.3,4],
  "Locate the column containing 6.","The digit 6 is worth sixty thousand, so the leading column is ten-thousands.","The coefficient is 6.3 and ~6.3\\times10^4=63\\,000~.");
form("Keep the internal zero","Write 805 000 in standard form.","sfPlace",[8.05,0],[8.05,5],
  "The 5 is two places to the right of the 8.","The decimal point moves five places to give 8.05.","The value is ~8.05\\times10^5~. A coefficient of 8.5 would give 850 000.");
ask("Read the power","Write ~3.72\\times10^6~ as an ordinary whole number.","sfPlace",[3.72,6],3720000,
  "The first digit belongs in the millions column.","Move the decimal point six places to the right. The 7 lands in the hundred-thousands column.","The number is 3 720 000.");
ask("Choose a valid coefficient","Which expression writes 420 000 in standard form?","sfBalance",[4.2,5,1],"~4.2\\times10^5~",
  "Check both the value and the range of the coefficient.","The coefficient must be at least 1 and strictly less than 10.","Only ~4.2\\times10^5~ satisfies that range and expands to 420 000.",["~42\\times10^4~","~4.2\\times10^5~","~0.42\\times10^6~","~4.2\\times10^4~"]);
ask("A missing exponent","Find ~n~ if ~6.08\\times10^n=60\\,800\\,000~.","sfPlace",[6.08,1],7,
  "Identify the place value of the leading 6.","The leading 6 is in the ten-millions column.","A ten-million is ~10^7~, so the exponent is 7.");
ask("Move back to ordinary form","Write ~9.01\\times10^8~ in ordinary notation.","sfPlace",[9.01,8],901000000,
  "The zero protects a place between 9 and 1.","The 9 gives nine hundred million and the 1 gives one million.","Combining them gives 901 000 000.");
form("Beyond millions","A counter records 1 250 000 000 events. Give the count in standard form.","sfPlace",[1.25,6],[1.25,9],
  "One billion is one thousand million.","Moving the decimal point nine places gives 1.25.","The count is ~1.25\\times10^9~ events.");

section("Keep the value, change the form",large,5,[8,12],"Trade a factor of ten between coefficient and power. Rank numbers using their exponents first.",
  ["One step too large","~53\\times10^4~ and ~5.3\\times10^5~ have the same value. Decreasing the coefficient by a factor of ten requires an exponent one larger."]);
form("Coefficient too large","Rewrite ~74\\times10^5~ in standard form.","sfBalance",[7.4,6,1],[7.4,6],
  "Move a single factor of ten from 74 to the power.","Use ~74=7.4\\times10~.","Then ~7.4\\times10\\times10^5=7.4\\times10^6~.");
form("Coefficient too small","Rewrite ~0.036\\times10^8~ in standard form.","sfBalance",[3.6,6,-2],[3.6,6],
  "Make 0.036 one hundred times larger.","A coefficient of 3.6 needs the power divided by 100 to compensate.","The result is ~3.6\\times10^6~.");
form("The endpoint ten","Write ~10\\times10^7~ in standard form.","sfBalance",[1,8,1],[1,8],
  "The coefficient cannot equal ten.","The leading 10 is an extra factor of ten.","The result is ~1\\times10^8~.");
ask("A zero exponent","When the exponent slider reaches zero, what is the ordinary value of ~8.06\\times10^0~?","sfPlace",[8.06,0],8.06,
  "The power of ten is one.","No place-value movement is needed.","The product is ~8.06\\times1=8.06~.");
ask("An apparently smaller coefficient","Which is larger, ~9.98\\times10^6~ or ~1.01\\times10^7~?","sfCompare",[9.98,6,1.01,7],"~1.01\\times10^7~",
  "Compare each number with ten million.","The first is below ten million. The second is above it.","The larger value is ~1.01\\times10^7~.",["~9.98\\times10^6~","~1.01\\times10^7~","They are equal"]);
ask("Find the middle value","Three quantities are ~6.9\\times10^5~, ~6.09\\times10^5~ and ~6.1\\times10^6~. Which is the middle value?","sfCompare",[6.9,5,6.09,5],"~6.9\\times10^5~",
  "The number with exponent 6 is the largest.","For the other two, compare 6.09 and 6.90.","The middle value has coefficient 6.9 and exponent 5.",["~6.09\\times10^5~","~6.9\\times10^5~","~6.1\\times10^6~"]);
ask("Several equivalent forms","Which two expressions have value ~3.25\\times10^6~ even though they are outside the standard coefficient range?","sfBalance",[3.25,6,1],"~32.5\\times10^5~|~0.325\\times10^7~",
  "Compensate for changing the coefficient.","A tenfold increase of the coefficient goes with an exponent one smaller. A tenfold decrease goes with an exponent one larger.","The valid alternatives use 32.5 with power 5, and 0.325 with power 7.",["~32.5\\times10^5~","~0.325\\times10^5~","~0.325\\times10^7~","~32.5\\times10^7~"]);

section("Multiply large numbers",product,5,[15,18],"Multiply coefficients, add exponents and then adjust the coefficient. Core calculations belong to Paper 3.",
  ["Normalise at the end","~(4\\times10^5)(6\\times10^3)=24\\times10^8=2.4\\times10^9~. The extra shift comes from 24, after adding the original exponents."]);
form("Two separate products","Calculate ~(2.4\\times10^3)(3\\times10^5)~.","sfProduct",[2.4,3,3,5,0],[7.2,8],
  "Work on the coefficients separately.","The coefficients give 7.2, and ~10^3\\times10^5=10^8~.","The product is ~7.2\\times10^8~.");
form("A second shift","Find ~(6\\times10^4)(7\\times10^3)~.","sfProduct",[6,4,7,3,0],[4.2,8],
  "Calculate the raw product before checking its form.","The result before adjustment is ~42\\times10^7~.","Rewrite 42 as ~4.2\\times10~ to get ~4.2\\times10^8~.");
form("A product of ten","Find ~(2.5\\times10^6)(4\\times10^2)~.","sfProduct",[2.5,6,4,2,0],[1,9],
  "Watch the upper boundary of the coefficient interval.","The coefficient product is 10. The original powers multiply to ~10^8~.","The result is ~1\\times10^9~.");
form("How many printed labels?","A printer makes ~3.2\\times10^4~ labels per hour for ~1.5\\times10^2~ hours. Find the total number of labels.","sfProduct",[3.2,4,1.5,2,0],[4.8,6],
  "Multiply the hourly rate by the number of hours.","The coefficients give 4.8. Add the exponents to get 6.","The printer makes ~4.8\\times10^6~ labels.");
form("A square field","A square has side length ~4\\times10^3~ metres. Calculate its area in square metres.","sfProduct",[4,3,4,3,0],[1.6,7],
  "Square both parts of the expression.","The square of 4 is 16 and the square of ~10^3~ is ~10^6~.","The area is ~16\\times10^6=1.6\\times10^7~ square metres.");
ask("A concealed power","Given ~(3\\times10^k)(8\\times10^4)=2.4\\times10^{10}~, find ~k~.","sfProduct",[3,1,8,4,0],5,
  "The 24 from the coefficients produces an extra factor of ten.","After adjustment, the exponent is ~k+4+1~.","Solve ~k+5=10~ to obtain ~k=5~.");
form("Convert the ordinary factor","Calculate ~250\\times(8.4\\times10^5)~.","sfProduct",[2.5,2,8.4,5,0],[2.1,8],
  "Write 250 as ~2.5\\times10^2~.","The raw product is ~21\\times10^7~.","Normalising gives ~2.1\\times10^8~.");

section("Divide and compare",product,5,[22,26],"Subtract the exponent of the divisor and check the direction of the estimate.",
  ["A small coefficient","~(3\\times10^8)\\div(6\\times10^4)=0.5\\times10^4~. Increase the coefficient tenfold and reduce the exponent by one to get ~5\\times10^3~."]);
form("Divide coefficients","Find ~(8.4\\times10^9)\\div(2.1\\times10^5)~.","sfProduct",[8.4,9,2.1,5,1],[4,4],
  "Use the exponent of the dividend first.","The coefficient ratio is four, and the power is ~10^{9-5}~.","The result is ~4\\times10^4~.");
form("Bring the coefficient into range","Find ~(1.8\\times10^7)\\div(6\\times10^2)~.","sfProduct",[1.8,7,6,2,1],[3,4],
  "Check whether the first quotient is less than one.","Division gives ~0.3\\times10^5~.","This is ~3\\times10^4~.");
form("Copies per school","An organisation shares ~5.4\\times10^6~ leaflets equally among ~1.2\\times10^3~ schools. How many copies does each get?","sfProduct",[5.4,6,1.2,3,1],[4.5,3],
  "Divide the total by the number of schools.","The number of copies per school is ~(5.4/1.2)\\times10^{6-3}~.","Each school receives ~4.5\\times10^3~ copies.");
ask("How many times greater?","How many times as large as ~3.2\\times10^4~ is ~6.4\\times10^6~? Give an ordinary number.","sfProduct",[6.4,6,3.2,4,1],200,
  "Find the ratio of the larger value to the smaller.","Divide the coefficients to obtain two. The exponent difference is two.","The ratio is ~2\\times10^2=200~.");
ask("Cancel the same scale","Find the ordinary value of ~(7.5\\times10^7)\\div(1.5\\times10^7)~.","sfProduct",[7.5,7,1.5,7,1],5,
  "The two powers of ten are identical.","The ratio of the powers is ~10^0=1~.","The coefficient ratio is ~7.5/1.5=5~.");
form("Find the rate","A processor completes ~9\\times10^8~ operations in ~3.6\\times10^3~ seconds. Give its mean rate in operations per second.","sfProduct",[9,8,3.6,3,1],[2.5,5],
  "Mean rate is total divided by time.","The quotient of the coefficients is 2.5, and ~8-3=5~.","The mean rate is ~2.5\\times10^5~ operations per second.");
form("Recover the other factor","Two numbers have product ~4\\times10^9~. One factor is ~8\\times10^3~. Find the other.","sfProduct",[4,9,8,3,1],[5,5],
  "Divide the product by the known factor.","The quotient is ~0.5\\times10^6~.","Rewriting it gives ~5\\times10^5~. Multiplication recovers the product.");

section("Add only like units",sum,5,[29,32,35],"Match the powers before adding or subtracting. Renormalise when the leading digit changes position.",
  ["Rename the smaller unit","~3.4\\times10^6+8\\times10^5=(3.4+0.8)\\times10^6=4.2\\times10^6~. Adding the exponents would describe a multiplication rule."]);
form("Equal powers","Add ~4.3\\times10^5~ and ~2.6\\times10^5~.","sfSum",[4.3,5,2.6,5,0],[6.9,5],
  "Both amounts count hundred-thousands.","Add 4.3 and 2.6 while keeping the power of ten.","The sum is ~6.9\\times10^5~.");
form("Carry into the next column","Calculate ~7.8\\times10^6+5.6\\times10^6~.","sfSum",[7.8,6,5.6,6,0],[1.34,7],
  "Add first. Check the coefficient afterwards.","The total is ~13.4\\times10^6~.","Move the decimal point one place and obtain ~1.34\\times10^7~.");
form("Neighbouring powers","Calculate ~5.7\\times10^7+8\\times10^6~.","sfSum",[5.7,7,8,6,0],[6.5,7],
  "Use ten-millions for both terms.","The smaller quantity is ~0.8\\times10^7~.","Add ~5.7+0.8~ to obtain ~6.5\\times10^7~.");
form("A difference of two powers","Subtract ~3\\times10^3~ from ~7.5\\times10^5~.","sfSum",[7.5,5,3,3,1],[7.47,5],
  "Convert the second coefficient to hundred-thousands.","The subtraction is ~(7.5-0.03)\\times10^5~.","The difference is ~7.47\\times10^5~.");
form("Close totals","Find ~6.03\\times10^8-5.97\\times10^8~.","sfSum",[6.03,8,5.97,8,1],[6,6],
  "The two totals are close, so expect a smaller power.","The difference is ~0.06\\times10^8~.","A coefficient of 6 requires exponent 6, giving ~6\\times10^6~.");
ask("What went wrong?","A pupil calculates ~2\\times10^4+3\\times10^4=5\\times10^8~. Which power belongs in the correct answer? Enter only its exponent.","sfSum",[2,4,3,4,0],4,
  "Both coefficients count the same unit.","Two lots of ten thousand and three lots of ten thousand give five lots.","The answer is ~5\\times10^4~. The exponent remains 4.");
form("A difference across a boundary","A store records ~1.04\\times10^6~ items before dispatch and ~9.9\\times10^5~ afterwards. Find the number sent out.","sfSum",[1.04,6,9.9,5,1],[5,4],
  "Express both counts in millions.","The decrease is ~(1.04-0.99)\\times10^6=0.05\\times10^6~.","This is ~5\\times10^4~ items.");

section("Predict the size",product,3,[36],"Compare the effects of operations before calculating. Use an order-of-magnitude estimate as a check.",
  ["Check the scale","The product of about two thousand and about three million is about six billion. A calculator display near six million would be three powers of ten too small."]);
ask("Which is largest?","Let ~a=4\\times10^4~ and ~b=2\\times10^3~. Which expression is largest?","sfProduct",[4,4,2,3,0],"~a\\times b~",
  "Compare the product and the sum, then consider both quotients.","The product is 80 000 000, the sum is 42 000 and the quotients are 20 and 0.05.","Multiplication gives the largest value.",["~a+b~","~a\\times b~","~a\\div b~","~b\\div a~"]);
ask("Which is smallest?","For ~a=4\\times10^4~ and ~b=2\\times10^3~, give the smallest value among ~ab~, ~a+b~, ~a/b~ and ~b/a~ as a decimal.","sfProduct",[2,3,4,4,1],.05,
  "Only one of these four expressions is below one.","The smaller positive number divided by the larger gives ~2000/40\\,000~.","The minimum is ~1/20=0.05~.");
form("A shipment in two stages","Each of ~2\\times10^3~ crates contains ~3\\times10^4~ units. Another ~4\\times10^6~ units arrive separately. Find the combined total.","sfSum",[6,7,4,6,0],[6.4,7],
  "Multiply to count the contents of the crates before adding.","The crates hold ~6\\times10^7~ units. The extra delivery is ~0.4\\times10^7~.","The combined total is ~6.4\\times10^7~ units.");

// 39–69 · Negative powers and scale
section("Read a negative power",small,5,[39,43],"Locate the first non-zero digit of a small number and explain why a negative power still gives a positive value.",
  ["Find the first digit","~0.00082=8.2\\times10^{-4}~ because the 8 is in the fourth decimal place. The three zeros after the point come before that fourth place."]);
form("A tiny reading","Write 0.000056 in standard form.","sfPlace",[5.6,0],[5.6,-5],
  "Count the decimal places up to and including the 5.","The 5 is in the fifth place after the decimal point.","The value is ~5.6\\times10^{-5}~.");
ask("Into a decimal","Write ~7.04\\times10^{-4}~ as an ordinary decimal.","sfPlace",[7.04,-4],.000704,
  "The 7 needs to be in the fourth decimal place.","Place three zeros before 7 and keep the zero inside 7.04.","The result is 0.000704.");
form("A single tenth","Write 0.35 in standard form.","sfPlace",[3.5,0],[3.5,-1],
  "The leading digit is in the tenths column.","The coefficient is 3.5. Divide by 10 to get 0.35.","The result is ~3.5\\times10^{-1}~.");
ask("Count the zeros carefully","How many zeros occur between the decimal point and the first non-zero digit of ~2.8\\times10^{-7}~?","sfPlace",[2.8,-7],6,
  "The first significant digit itself uses one place.","The digit 2 occupies the seventh decimal place.","Six zeros occupy the preceding positions. The number is 0.00000028.");
ask("Sign or size?","Which statement about ~6\\times10^{-3}~ is true?","sfPlace",[6,-3],"It is positive and less than one",
  "Use the reciprocal definition of the negative power.","The power is ~1/1000~, so the number is ~6/1000~.","The value 0.006 is positive. The exponent describes a scale.",["It is negative","It is positive and less than one","It is greater than 1"]);
form("Small with a large coefficient","Rewrite ~48\\times10^{-6}~ in standard form.","sfBalance",[4.8,-5,1],[4.8,-5],
  "Divide 48 by ten, then increase the exponent by one.","Increasing −6 by one gives −5.","The value is ~4.8\\times10^{-5}~.");
form("Small with a small coefficient","Rewrite ~0.072\\times10^{-3}~ in standard form.","sfBalance",[7.2,-5,-2],[7.2,-5],
  "The coefficient must grow by a factor of 100.","To compensate, reduce the exponent by two.","The answer is ~7.2\\times10^{-5}~.");

section("Combine signed exponents",product,6,[46,48,51],"Keep the exponent sign when multiplying. Subtract the whole signed exponent when dividing.",
  ["Divide by a small quantity","~(6\\times10^{-3})\\div(2\\times10^{-7})=3\\times10^{-3-(-7)}=3\\times10^4~. The divisor is much smaller than the dividend."]);
form("Two small factors","Find ~(3\\times10^{-4})(2.5\\times10^{-3})~.","sfProduct",[3,-4,2.5,-3,0],[7.5,-7],
  "The sum of two negative exponents is negative.","The coefficient is 7.5 and the exponent is ~-4+(-3)=-7~.","The product is ~7.5\\times10^{-7}~.");
form("An extra factor of ten","Evaluate ~(8\\times10^{-5})(7\\times10^{-2})~.","sfProduct",[8,-5,7,-2,0],[5.6,-6],
  "Recheck the power after normalising 56.","The first product is ~56\\times10^{-7}~.","Writing 56 as ~5.6\\times10~ gives ~5.6\\times10^{-6}~.");
form("Subtract a negative","Find ~(8.4\\times10^{-3})\\div(2.1\\times10^{-8})~.","sfProduct",[8.4,-3,2.1,-8,1],[4,5],
  "A positive answer much larger than one is expected.","The coefficient is 4 and the exponent is ~-3-(-8)=5~.","The quotient is ~4\\times10^5~.");
form("A smaller dividend","Evaluate ~(4.5\\times10^{-9})\\div(9\\times10^{-4})~.","sfProduct",[4.5,-9,9,-4,1],[5,-6],
  "Compare the exponents and divide the coefficients.","The first result is ~0.5\\times10^{-5}~.","For the coefficient to become 5, use ~5\\times10^{-6}~.");
ask("Powers that cancel","Give the ordinary value of ~(1.6\\times10^7)(5\\times10^{-7})~.","sfProduct",[1.6,7,5,-7,0],8,
  "The powers have opposite exponents.","Their product is ~10^0=1~.","The coefficients give ~1.6\\times5=8~.");
form("A squared scale","Calculate ~(6\\times10^{-4})^2~.","sfProduct",[6,-4,6,-4,0],[3.6,-7],
  "Square the coefficient and double the signed exponent.","The square is ~36\\times10^{-8}~.","This becomes ~3.6\\times10^{-7}~.");
form("How many pulses?","A pulse lasts ~2.5\\times10^{-6}~ seconds. How many consecutive pulses fit exactly into ~1.5\\times10^{-2}~ seconds?","sfProduct",[1.5,-2,2.5,-6,1],[6,3],
  "Divide the total time by the duration of one pulse.","The coefficient ratio is 0.6. The exponent is ~-2-(-6)=4~.","The count is ~0.6\\times10^4=6\\times10^3~ pulses.");

section("Compare fine measurements",sum,5,[53,56],"Put small quantities on one scale before comparing or calculating a difference.",
  ["One more decimal place","~2.7\\times10^{-3}-4\\times10^{-4}=(2.7-0.4)\\times10^{-3}=2.3\\times10^{-3}~. The negative exponent closer to zero gives the larger power."]);
ask("Which is closer to zero?","Which value is smaller, ~9.9\\times10^{-6}~ or ~1.1\\times10^{-5}~?","sfCompare",[9.9,-6,1.1,-5],"~9.9\\times10^{-6}~",
  "Both coefficients are in the standard interval.","The second value can be written ~11\\times10^{-6}~.","The first is smaller because 9.9 is less than 11.",["~9.9\\times10^{-6}~","~1.1\\times10^{-5}~","They are equal"]);
form("Small terms, same power","Find ~4.08\\times10^{-5}+2.7\\times10^{-5}~.","sfSum",[4.08,-5,2.7,-5,0],[6.78,-5],
  "Align the decimal points before adding.","The coefficients add to ~4.08+2.70=6.78~.","The common power stays in place, giving ~6.78\\times10^{-5}~.");
form("A small carry","Evaluate ~9.8\\times10^{-4}+6\\times10^{-5}~.","sfSum",[9.8,-4,6,-5,0],[1.04,-3],
  "Express the second term in ten-thousandths.","The sum is ~(9.8+0.6)\\times10^{-4}=10.4\\times10^{-4}~.","The coefficient shift gives ~1.04\\times10^{-3}~.");
form("A narrow gap","Find ~2.03\\times10^{-3}-1.98\\times10^{-3}~.","sfSum",[2.03,-3,1.98,-3,1],[5,-5],
  "Keep both coefficients to two decimal places in the subtraction.","Subtract to get ~0.05\\times10^{-3}~.","Moving the decimal point two places gives ~5\\times10^{-5}~.");
form("Compare two scales","Evaluate ~8.4\\times10^{-4}-5\\times10^{-6}~.","sfSum",[8.4,-4,5,-6,1],[8.35,-4],
  "The powers differ by two.","Rewrite the smaller term as ~0.05\\times10^{-4}~.","The difference is ~(8.4-0.05)\\times10^{-4}=8.35\\times10^{-4}~.");
ask("An exact cancellation","Write the ordinary result of ~4.2\\times10^{-6}-42\\times10^{-7}~.","sfSum",[4.2,-6,4.2,-6,1],0,
  "Rearrange the second value into standard form.","Both terms equal ~4.2\\times10^{-6}~.","The result is zero. It cannot have a positive standard-form coefficient.");

section("Convert between lengths",small,5,[59,62],"Change the unit by multiplying by a power of ten. Check that the physical length is unchanged.",
  ["A length in two units","One millimetre is ~10^{-3}~ m. A width of ~6.1\\times10^{-2}~ mm is therefore ~6.1\\times10^{-5}~ m. The numerical value becomes smaller in the larger unit."]);
form("Millimetres to metres","A fibre is ~2.4\\times10^{-1}~ mm wide. Convert its width to metres.","sfMetric",[2.4,-1,4,2],[2.4,-4],
  "Multiply the measurement in millimetres by ~10^{-3}~.","The exponent is ~-1+(-3)=-4~.","The width is ~2.4\\times10^{-4}~ m.");
form("Metres to centimetres","A wire is ~3.2\\times10^{-5}~ m thick. Express the thickness in centimetres.","sfMetric",[3.2,-5,2,3],[3.2,-3],
  "One metre is 100 centimetres.","Multiply by ~10^2~ to give power ~-5+2=-3~.","The thickness is ~3.2\\times10^{-3}~ cm.");
form("Micrometres to metres","A mark is ~7.5\\times10^1~ micrometres long. One micrometre is ~10^{-6}~ m. Express the length in metres.","sfMetric",[7.5,1,5,2],[7.5,-5],
  "Multiply the length by the size of one micrometre in metres.","Add exponents ~1+(-6)=-5~.","The length is ~7.5\\times10^{-5}~ m.");
form("Nanometres to millimetres","A thin layer is ~8.2\\times10^2~ nanometres thick. Use ~1~ nm ~=10^{-9}~ m and ~1~ mm ~=10^{-3}~ m. Find its thickness in millimetres.","sfMetric",[8.2,2,6,4],[8.2,-4],
  "Convert first to metres, then divide by the size of one millimetre.","The thickness is ~8.2\\times10^{-7}~ m. In millimetres, the exponent is ~-7-(-3)=-4~.","The result is ~8.2\\times10^{-4}~ mm.");
form("An unusually long cable","A cable measures ~1.25\\times10^7~ mm. Give its length in kilometres.","sfMetric",[1.25,7,4,1],[1.25,1],
  "A kilometre contains a million millimetres.","Divide by ~10^6~ to convert millimetres to kilometres.","The cable measures ~1.25\\times10^1~ km, which is 12.5 km.");
ask("A scale factor between units","One centimetre is ~10^{-2}~ m. One micrometre is ~10^{-6}~ m. How many micrometres make one centimetre? Enter an ordinary number.","sfMetric",[1,0,3,5],10000,
  "Divide the size of the first unit by the size of the second.","The ratio is ~10^{-2-(-6)}=10^4~.","One centimetre equals 10 000 micrometres.");

section("Round at the end",small,5,[65,68],"Inspect the next digit, round to the requested accuracy and check the coefficient once more.",
  ["A change of power","To two significant figures, ~9.97\\times10^{-5}~ first gives ~10\\times10^{-5}~. The final writing is ~1.0\\times10^{-4}~. The zero shows the requested accuracy."]);
form("Three significant digits to two","Round ~6.87\\times10^{-7}~ to two significant figures.","sfRound",[6.87,-7,2],[6.9,-7],
  "The first two significant digits are 6 and 8.","The next digit is 7, so the coefficient increases to 6.9.","The rounded value is ~6.9\\times10^{-7}~.");
ask("Preserve a trailing zero","Which option correctly shows ~9.95\\times10^5~ rounded to two significant figures using the usual round-half-up rule?","sfRound",[9.95,5,2],"~1.0\\times10^6~",
  "The next digit is 5. Check both the power and the written precision.","Rounding the coefficient gives 10. To restore the standard interval, increase the exponent by one.","Write ~1.0\\times10^6~. The final zero records two significant figures.",["~1\\times10^6~","~1.0\\times10^6~","~9.9\\times10^5~","~10\\times10^5~"]);
form("Round to one significant figure","Round ~9.61\\times10^{-8}~ to one significant figure.","sfRound",[9.61,-8,1],[1,-7],
  "Rounding 9.61 to one significant figure gives 10.","The power increases by one to compensate.","The result is ~1\\times10^{-7}~.");
form("An accurate quotient","Find ~(7\\times10^{-4})\\div(3\\times10^2)~ to three significant figures.","sfProduct",[7,-4,3,2,1],[2.33,-6],
  "Keep the coefficient ratio exact until the end.","Calculate ~\\frac73\\times10^{-6}~. The coefficient begins 2.333…","To three significant figures the result is ~2.33\\times10^{-6}~.");
form("An area to two figures","A rectangle is ~3.47\\times10^{-3}~ m by ~2.16\\times10^{-2}~ m. Give the area in square metres to two significant figures.","sfProduct",[3.47,-3,2.16,-2,0],[7.5,-5],
  "Keep both dimensions at full accuracy until after multiplication.","The exact product is ~7.4952\\times10^{-5}~ square metres.","Rounding at the end gives ~7.5\\times10^{-5}~ square metres.");

section("Exit check",product,5,[70,71,72],"Check a large conversion, a small conversion and a calculation with signed exponents.");
form("Exit · A large count","Write 70 200 000 in standard form.","sfPlace",[7.02,0],[7.02,7],
  "Keep the zero between 7 and 2.","The leading digit has place value ~10^7~.","The result is ~7.02\\times10^7~.");
form("Exit · A small quantity","Write 0.0000094 in standard form.","sfPlace",[9.4,0],[9.4,-6],
  "Count decimal places up to the 9.","The first non-zero digit lies in the sixth decimal place.","This gives ~9.4\\times10^{-6}~.");
form("Exit · One final quotient","Calculate ~(2.8\\times10^4)\\div(7\\times10^{-3})~.","sfProduct",[2.8,4,7,-3,1],[4,6],
  "The coefficient ratio is below one.","The raw answer is ~0.4\\times10^{4-(-3)}=0.4\\times10^7~.","The coefficient must increase by a factor of ten. The answer is ~4\\times10^6~.");

export const standardDeck=assemble(course[28],groups,cards,{model:"sfBalance",seed:[6.3,4,1]},{
  hook:"The same crowd can be described by 63 groups of a thousand or 6.3 groups of ten thousand. Which description is in standard form? Why do they agree?",
  objective:"Use positive and negative powers of ten to write, compare and calculate with large and small quantities. Check units and final accuracy.",
  success:"I can keep the coefficient in range, explain a change in exponent, choose a rule for each operation and check the order of magnitude.",
  codes:"C1.8 / E1.8 · C1.7 / E1.7 · C1.9 / E1.9",
  homework:"Invent two lengths in metres, one above a thousand metres and one below one millimetre. Convert them both to centimetres. Find their ratio using each unit and explain why the ratio stays fixed. Include a check by estimation.",
  examples,
  notes:[
    ["Standard form","For large and small positive numbers, write ~A\\times10^n~ with ~1\\le A<10~ and a positive or negative integer exponent. The identity ~10^0=1~ explains the no-shift case."],
    ["Place value","Find the place of the first non-zero digit. Keep internal zeros. A negative exponent represents a reciprocal power."],
    ["Equivalent forms","If the coefficient is multiplied by 10, the exponent decreases by 1. Dividing the coefficient by 10 increases the exponent by 1."],
    ["Compare","Check the range of both coefficients first. Then compare exponents. When exponents match, compare coefficients."],
    ["Multiply and divide","Combine the coefficients separately. Add exponents for a product and subtract the divisor’s exponent for a quotient. Adjust the coefficient afterwards."],
    ["Add and subtract","Rewrite both quantities with the same power before combining coefficients. Check the coefficient again after any carry or cancellation."],
    ["Units and rounding","Convert both quantities to compatible units, retain full values in calculations and round once at the end. Recheck the exponent if rounding gives 10."]
  ]
});
