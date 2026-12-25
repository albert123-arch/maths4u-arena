import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-standard-form";

const place="sfPlace",bal="sfBalance",mul="sfProduct",sum="sfSum",compare="sfCompare",convert="sfMetric",scope="s9Microscope";
const form=" Give the coefficient and exponent in standard form, in that order.";
section("Look to the right of the decimal point",reader,10,[1,2,3,4,5],
  "A negative index gives a reciprocal. In ~3.2\\times10^{-4}~ the 3 is in the fourth place after the decimal point. The number itself is positive.",
  ["A fine wire","A wire is 0.00057 m wide. Five ten-thousandths and seven hundred-thousandths give ~5.7\\times10^{-4}~ m."]);
ask("Keep dividing by ten","Start at 6.3. Divide by ten three times. What decimal do you reach?",place,[6.3,0],0.0063,
  "Follow the 6 through the tenths and hundredths columns.","The first two results are 0.63 and 0.063.","One more division gives 0.0063.");
ask("Recognise a reciprocal","Which number is equal to ~10^{-5}~?",mul,[1,0,1,5,1],"0.00001",
  "Find the reciprocal of one hundred thousand.","~10^{-5}=1/100000~.","The fifth decimal place has value 0.00001.",["−100000","0.0001","0.00001","−0.00001"]);
ask("A gap between marks","An engraving tool leaves gaps of ~8.04\\times10^{-4}~ m. Give one gap in metres as an ordinary decimal.",place,[8.04,-4],0.000804,
  "Keep the zero between 8 and 4.","Divide 8.04 by ten thousand.","This gives 0.000804 m.");
ask("Division by a small number","Evaluate ~7.2\\div10^{-3}~.",mul,[7.2,0,1,-3,1],7200,
  "What is the reciprocal of one thousandth?","Dividing by 0.001 has the same effect as multiplying by 1000.","The result is 7200.");
ask("Decide where the first digit goes","A sample has mass 0.0000306 kg."+form,bal,[3.06,-5,-1],[3.06,-5],
  "Locate the first digit that is not zero.","The 3 is in the fifth place after the point.","The mass is ~3.06\\times10^{-5}~ kg.","ordered");
section("Move between two forms",reader,10,[6,8,9,11],
  "Only one digit comes before the point in the positive coefficient. Changing the coefficient must be balanced by changing the power of ten in the opposite direction.",
  ["Two ways to label a mark","~41\\times10^{-6}=4.1\\times10^{-5}~. Dividing 41 by ten means multiplying its power of ten by ten."]);
ask("Two negative powers","Calculate ~(3\\times10^{-2})(2\\times10^{-3})~."+form,mul,[3,-2,2,-3,0],[6,-5],
  "Add the signed indices.","The coefficient is 6. The powers give ~10^{-2-3}~.","The product is ~6\\times10^{-5}~.","ordered");
ask("Recover a decimal","Write ~6.9\\times10^{-6}~ as a decimal.",place,[6.9,-6],0.0000069,
  "The first non-zero digit belongs in the millionths column.","There are five zeros after the decimal point before the 6.","Write 0.0000069.");
ask("Just below one","Write 0.95 in standard form. Give the coefficient and exponent in order.",bal,[9.5,-1,-1],[9.5,-1],
  "The coefficient must reach at least 1.","Multiplying 0.95 by ten gives 9.5.","Compensate with ~10^{-1}~ to obtain ~9.5\\times10^{-1}~.","ordered");
ask("A single significant digit","Write 0.0000008 in standard form. Enter the coefficient then exponent.",bal,[8,-7,-1],[8,-7],
  "Count decimal places up to and including the 8.","The 8 is in the seventh place.","This gives ~8\\times10^{-7}~.","ordered");
ask("Too large a coefficient","Rewrite ~64\\times10^{-9}~."+form,bal,[6.4,-8,1],[6.4,-8],
  "Reduce the coefficient by a factor of ten.","Raise the index by one, from −9 to −8.","The result is ~6.4\\times10^{-8}~.","ordered");
ask("Too small a coefficient","Rewrite ~0.052\\times10^{-4}~."+form,bal,[5.2,-6,-2],[5.2,-6],
  "Increase the coefficient by a factor of one hundred.","Reduce the index by two, from −4 to −6.","This gives ~5.2\\times10^{-6}~.","ordered");
section("Choose the operation first",reader,12,[12,13,14,16,18,19],
  "Use the index laws for products and quotients. For addition or subtraction, express each quantity in the same place-value unit before combining.",
  ["Two amounts of dye","~8\\times10^{-4}+3\\times10^{-5}=(80+3)\\times10^{-5}=8.3\\times10^{-4}~ litres."]);
ask("Product with a carry","Multiply ~4\\times10^{-2}~ by ~7\\times10^{-3}~."+form,mul,[4,-2,7,-3,0],[2.8,-4],
  "Check the coefficient after multiplying.","The first expression is ~28\\times10^{-5}~.","Write ~2.8\\times10^{-4}~.","ordered");
ask("Check the product in decimal form","Calculate ~0.04\\times0.007~ as an ordinary decimal.",place,[2.8,-4],0.00028,
  "Four hundredths times seven thousandths gives twenty-eight hundred-thousandths.","~28/100000~ has five places after the decimal point.","This gives 0.00028.");
ask("Subtract a negative index","Divide ~8.4\\times10^{-6}~ by ~2\\times10^{-3}~."+form,mul,[8.4,-6,2,-3,1],[4.2,-3],
  "Subtract the index of the divisor.","The power is ~-6-(-3)=-3~ and ~8.4/2=4.2~.","The quotient is ~4.2\\times10^{-3}~.","ordered");
ask("Undo the division","An unknown number multiplied by 0.002 gives 0.0000084. Find the unknown decimal.",place,[4.2,-3],0.0042,
  "Multiply both the product and the known factor by 1000.","The new equation has 2 times the unknown equal to 0.0084.","The unknown is 0.0042.");
ask("Add small quantities","Calculate ~5.2\\times10^{-4}+7\\times10^{-5}~."+form,sum,[5.2,-4,7,-5,0],[5.9,-4],
  "Use the power −4 for both values.","The second term becomes ~0.7\\times10^{-4}~.","The total is ~5.9\\times10^{-4}~.","ordered");
ask("Express the total as a decimal","Add 0.00052 and 0.00007. Give the ordinary decimal.",place,[5.9,-4],0.00059,
  "Use hundred-thousandths.","There are 52 and 7 of these units.","The total is 59 hundred-thousandths, or 0.00059.");
ask("A small remainder","Subtract ~9\\times10^{-5}~ from ~1.2\\times10^{-4}~."+form,sum,[1.2,-4,9,-5,1],[3,-5],
  "Express the first value with exponent −5.","The difference has coefficient ~12-9=3~.","The answer is ~3\\times10^{-5}~.","ordered");
ask("Check with a place-value column","Work out 0.00012 minus 0.00009 as a decimal.",place,[3,-5],0.00003,
  "Both amounts can be counted in hundred-thousandths.","Take 9 from 12.","Three such units make 0.00003.");

section("From a calculation to a scale",reader,12,[20,21,23,24,25,26],
  "To compare lengths, express both in one unit. One micrometre (μm) is ~10^{-6}~ m and one nanometre (nm) is ~10^{-9}~ m. Magnification multiplies both actual lengths by the same factor.",
  ["Focus a microscope","A sample of length ~2.5\\times10^{-5}~ m appears 1000 times as long. Its image measures ~2.5\\times10^{-2}~ m, which is 25 mm."]);
ask("A strip of dots","A printer puts 4000 dots in a row, each occupying ~3\\times10^{-5}~ m with no gaps. Find the row length in metres."+form,mul,[4,3,3,-5,0],[1.2,-1],
  "Rewrite the count as a power of ten times a coefficient.","The length is ~12\\times10^{-2}~ m.","This is ~1.2\\times10^{-1}~ m.","ordered");
ask("Separation by layers","A film is ~6\\times10^{-4}~ m thick. How many equal layers each ~2.5\\times10^{-6}~ m thick does it have?",mul,[6,-4,2.5,-6,1],240,
  "Divide the total thickness by the thickness per layer.","The quotient is ~2.4\\times10^{2}~.","There are 240 layers.");
ask("Combine coatings","Two layers are ~9.2\\times10^{-5}~ m and ~1.6\\times10^{-5}~ m thick. Find their combined thickness in m."+form,sum,[9.2,-5,1.6,-5,0],[1.08,-4],
  "The powers already agree.","The sum is ~10.8\\times10^{-5}~ m.","Normalise it to ~1.08\\times10^{-4}~ m.","ordered");
ask("A polished surface","A coating is reduced from ~7.1\\times10^{-6}~ m to ~8\\times10^{-7}~ m. How much is removed, in m?"+form,sum,[7.1,-6,8,-7,1],[6.3,-6],
  "Express the final thickness in millionths.","Subtract 0.8 from 7.1.","The amount removed is ~6.3\\times10^{-6}~ m.","ordered");
ask("Read the scale","A thread measures ~4.2\\times10^{-5}~ m. How many micrometres is this?",convert,[4.2,-5,2,5],42,
  "One micrometre is a millionth of a metre.","Divide by ~10^{-6}~.","The result is ~4.2\\times10^1=42~ micrometres.");
ask("Fit the image","A fibre is ~6.5\\times10^{-6}~ m long. A microscope magnifies it by ~10^4~. Give the image length in millimetres.",scope,[6.5,-6,2,-6,4,0],65,
  "Find the length in metres first.","The image measures ~6.5\\times10^{-2}~ m.","Multiply by 1000 to obtain 65 mm.");
ask("Two specimens","A is ~8.4\\times10^{-6}~ m long and B is ~2.1\\times10^{-7}~ m long. How many times as long as B is A?",scope,[8.4,-6,2.1,-7,3,0],40,
  "Zoom in until both samples fit the scale. Divide the lengths.","The coefficients give 4 and the power is ~-6-(-7)=1~.","The ratio is ~4\\times10^1=40~.");
section("Match and challenge",reader,10,[27,28,29,31,32],
  "Look for equivalent measurements that use different units or powers. If you doubt a comparison, test both values on a common scale. A single counterexample can disprove a rule.",
  ["Which line is longer?","A length of 800 nm is ~8\\times10^{-7}~ m. A length of 1 μm is ~10^{-6}~ m or 1000 nm, so it is longer."]);
ask("An equivalent product","Select every expression equal to ~6\\times10^{-5}~.",mul,[2,-3,3,-2,0],"~(2\\times10^{-3})(3\\times10^{-2})~|~60\\times10^{-6}~",
  "Multiply the coefficients and add the powers, or rewrite with coefficient 6.","The product has exponent −5. The coefficient 60 needs exponent −6.","The two matching expressions both give 0.00006.",
  ["~(2\\times10^{-3})(3\\times10^{-2})~","~60\\times10^{-6}~","~0.6\\times10^{-6}~","~6\\times10^5~"]);
ask("Match the quotient","Which calculation has value 0.003?",mul,[1.5,-4,5,-2,1],"~(1.5\\times10^{-4})\\div(5\\times10^{-2})~",
  "First rewrite the target as ~3\\times10^{-3}~.","Dividing the coefficients gives 0.3, so the power required before normalising is −2.","The indices −4 and −2 give the required difference.",
  ["~(1.5\\times10^{-4})\\div(5\\times10^{-2})~","~(1.5\\times10^{-4})\\div(5\\times10^{-3})~","~(1.5\\times10^{-4})\\div(5\\times10^2)~"]);
ask("Repair the decimal point","A label reads ~5.6\\times10^{-7}~ m. Which decimal in metres belongs beside it?",place,[5.6,-7],"0.00000056",
  "Count places after the decimal point.","The 5 must be in place seven.","That leaves six zeros before the 5.",["0.0000056","0.00000056","0.000000056"]);
ask("An unknown power","Find n if ~(2\\times10^n)(4\\times10^{-3})=8\\times10^{-9}~.",mul,[2,-4,4,-3,0],-6,
  "Compare the exponents after multiplication.","The equation is ~n-3=-9~.","Add three to obtain ~n=-6~.");
ask("A view that is too close","Samples A and B measure ~4\\times10^{-5}~ m and ~5\\times10^{-6}~ m. At magnification 10 000 the scale ends at 100 mm. Which images extend past the scale?",scope,[4,-5,5,-6,4,0],"A only",
  "Calculate each image length in millimetres.","A measures 400 mm on the enlarged scale. B measures 50 mm.","Only A extends beyond 100 mm.",["A only","B only","Both","Neither"]);
ask("Test a rule","A friend claims a larger coefficient always means a larger number in standard form. Which comparison disproves this?",compare,[9,-6,2,-5],"~9\\times10^{-6}<2\\times10^{-5}~",
  "Choose an example with a larger coefficient but a smaller value.","Nine millionths is less than twenty millionths.","The 9 is greater than 2 but its number is smaller.",["~9\\times10^{-6}<2\\times10^{-5}~","~7\\times10^{-4}>3\\times10^{-4}~","~4\\times10^{-2}>3\\times10^{-3}~"]);
section("Exit check",reader,6,[33,34,35],"Check each sign and power independently. Decide whether an answer should be bigger or smaller than the starting value.");
ask("Exit · An ordinary decimal","Write 0.0000712 in standard form. Enter the coefficient and exponent in order.",bal,[7.12,-5,1],[7.12,-5],
  "Locate the 7.","The leading digit is in the fifth decimal place.","The answer is ~7.12\\times10^{-5}~.","ordered");
ask("Exit · A divisor below one","Evaluate ~0.056\\div10^{-4}~.",mul,[5.6,-2,1,-4,1],560,
  "Dividing by a ten-thousandth makes the number larger.","Multiply 0.056 by 10 000.","This gives 560.");
ask("Exit · A measurement","A sample appears 18 mm long at magnification 1000. Find its actual length in metres."+form,scope,[1.8,-5,3,-6,3,0],[1.8,-5],
  "Express the image length in metres and undo the magnification.","The image length is ~1.8\\times10^{-2}~ m.","Dividing by ~10^3~ gives ~1.8\\times10^{-5}~ m.","ordered");
export const smallNumbers9Deck=assemble(lowerLessons[173],groups,cards,{model:scope,seed:[4.5,-6,9,-7,3,0]},{
  hook:"Two threads look equally long because their images both run off the scale. How could you compare their actual lengths?",
  objective:"Represent small numbers in standard form, calculate with negative powers and use a magnified scale.",
  success:"I can convert both ways, explain division by a negative power of ten and compare small measurements in a common unit.",
  codes:"9Ni.03 · 9Np.01",
  homework:"Choose two actual lengths between 1 and 80 micrometres. Show them in metres in standard form. Find the largest power of ten that will magnify both to fit a 100 mm scale. Justify why the next power fails.",
  examples,notes:[
    ["Negative index","~10^{-n}=1/10^n~ for positive integers n."],
    ["Leading digit","For a small positive value, the first non-zero digit in decimal place k gives exponent −k."],
    ["Divide","Dividing by ~10^{-n}~ is multiplying by ~10^n~."],
    ["Equal units","Align powers to add or subtract. Use index laws to multiply or divide."],
    ["Magnify","Image length equals actual length times magnification. Compare lengths in the same unit."]
  ]
});
