import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {CalculatorModel} from "./public-calculator-tools";

const {groups,cards,examples,section,ask}=lessonCards<CalculatorModel>();
const entry="calc-enter-expressions",read="calc-read-display",accuracy="calc-precision-and-checking";
function form(title:string,prompt:string,model:CalculatorModel,seed:number[],key:[number,number],hint:string,first:string,last:string){
  ask(title,prompt+" In standard form ~A\\times10^n~, enter ~A~ then ~n~.",model,seed,key,hint,first,last,"ordered");
}

section("Read the whole screen",read,7,[1,3,6],"Translate the small signed digits into a power of ten.",
  ["Two ways to show a small value","A screen showing 3.2 E−03 means ~3.2\\times10^{-3}~. Divide 3.2 by 1000 to get 0.0032. The minus belongs to the exponent."]);
ask("Six places","An instrument reads 1.48 E+06. Write the reading as an ordinary integer.","calcScreen",[1.48,6,0],1480000,
  "What does E+06 multiply by?","Expand as ~1.48\\times10^6~.","The 1 is in the millions column. The reading is 1 480 000.");
ask("Through zero","A calculator displays 5.07 E−04. Give the ordinary decimal.","calcScreen",[5.07,-4,0],0.000507,
  "The first non-zero digit is four places to the right of the point.","Multiply by a ten-thousandth.","Keep the zero between 5 and 7 to get 0.000507.");
ask("One measurement","Which readings show exactly 0.000082?","calcScreen",[8.2,-4,1],"8.2 E−05|~8.2\\times10^{-5}~",
  "Locate the first 8.","The 8 is in the hundred-thousandths column.","Both 8.2 E−05 and ~8.2\\times10^{-5}~ use that column.",["8.2 E−05","8.2 E+05","~8.2\\times10^{-5}~","8.2 E−06"]);
form("An unfamiliar display","A meter shows 6.03 E+07. Decode the measurement.","calcScreen",[6.03,7,1],[6.03,7],
  "The digits before E form a single number.","Keep the zero inside the coefficient.","E+07 gives a factor of ten million, so the result is ~6.03\\times10^7~.");
ask("An exponent of zero","Change 7.19 E+00 to an ordinary number.","calcScreen",[7.19,0,0],7.19,
  "What is ten to the power zero?","Use ~10^0=1~.","Multiplication by one leaves the value at 7.19.");
ask("Fastest response","Three switches take 1.2 E−03, 8.9 E−04 and 2.1 E−03 seconds respectively to respond. Which responds first?","calcScreen",[8.9,-4,0],"Switch 2",
  "Write the times in units of a ten-thousandth of a second.","The times in those units are 12, 8.9 and 21.","8.9 is least, so switch 2 responds first.",["Switch 1","Switch 2","Switch 3"]);
ask("Compare the screens","How many times as large is 4.12 E+03 as 4.12 E−02?","calcScreen",[4.12,3,0],100000,
  "The coefficients cancel.","Divide the powers by subtracting exponents. This gives ~3-(-2)=5~.","The ratio is ~10^5=100\\,000~.");

section("Enter one power",entry,8,[8,10,13],"Use the exponent key and the sign key once in the right places.",
  ["A compact entry","On this keypad, enter 2.8 EXP (−) 6 for ~2.8\\times10^{-6}~. The (−) key sets a sign. A calculator with a ×10ˣ key may use that label for EXP. Check the display on your own model."]);
ask("Choose a key sequence","On the model keypad, how would you enter ~4.6\\times10^{-7}~?","calcEntry",[4.6,7,0,0],"4.6 EXP (−) 7",
  "EXP supplies the base ten.","Start with the coefficient, then press EXP.","The (−) sign goes with 7. Check for 4.6 E−07.",["4.6 EXP (−) 7","4.6 × 10 EXP (−) 7","(−) 4.6 EXP 7","4.6 EXP 7"]);
ask("Choose the sign","What signed exponent must follow EXP after 3.05 to enter 0.00000305?","calcEntry",[3.05,0,0,0],-6,
  "The display must represent a small positive value.","Move six places from 3.05 to the smaller decimal.","Use (−) 6 to multiply by ~10^{-6}~.");
ask("A hidden ten","A student enters 7.1 × 10 EXP 4 instead of 7.1 EXP 4. How many times the intended value appears?","calcEntry",[7.1,4,0,1],10,
  "Interpret 10 EXP 4 as a complete number.","The faulty entry means ~7.1\\times(10\\times10^4)~.","Dividing this by ~7.1\\times10^4~ leaves a factor of 10.");
ask("Spot the wrong key","After 2.3 EXP the next key should make the exponent negative. Which key on this model does that?","calcEntry",[2.3,5,0,0],"(−) Sign",
  "A sign acts on one number.","Subtraction would need a second operand.","Choose (−) Sign to mark the exponent as negative.",["Subtract","(−) Sign","EXP again","Divide"]);
form("Rebuild the coefficient","A counter needs an entry equal to 80600000. Choose the coefficient and exponent for one EXP key.","calcEntry",[8.06,1,0,0],[8.06,7],
  "Keep one non-zero digit before the decimal point.","Divide 80600000 by ten million to get 8.06.","Enter 8.06 EXP 7 for ~8.06\\times10^7~.");
ask("Omitted sign","The display reads 5.9 E+03 instead of 5.9 E−03. By what factor must you divide the displayed value to correct it?","calcEntry",[5.9,3,0,0],1000000,
  "Compare the two signed exponents.","The exponent gap is ~3-(-3)=6~.","Divide by ~10^6=1\\,000\\,000~.");
ask("Repair the typed value","Someone enters 1.2 × 10 EXP (−) 5. What ordinary decimal actually appears?","calcEntry",[1.2,5,1,1],0.00012,
  "Account for the extra factor before the exponent.","The product is ~1.2\\times10^1\\times10^{-5}=1.2\\times10^{-4}~.","Moving the decimal point four places left gives 0.00012.");

section("Protect the divisor",entry,8,[15,17,20],"Follow the fraction bar when entering a calculation.",
  ["Why brackets matter","For ~\\frac{6\\times10^7}{3\\times10^2}~, divide by the whole of ~3\\times10^2~. Enter (6 EXP 7) ÷ (3 EXP 2) for 2 E+05. The chain ~6\\times10^7\\div3\\times10^2~ gives 2 E+09."]);
ask("The whole denominator","Which entries calculate ~\\frac{8\\times10^6}{4\\times10^3}~? Treat each EXP entry as one number.","calcGroup",[8,6,4,3,0],"(8 EXP 6) ÷ (4 EXP 3)|~8\\times10^6\\div(4\\times10^3)~",
  "The division must include both factors below the line.","The required result is ~2\\times10^3~.","Use two complete EXP entries or group the full divisor.",["(8 EXP 6) ÷ (4 EXP 3)","~8\\times10^6\\div4\\times10^3~","~8\\times10^6\\div(4\\times10^3)~","(8 EXP 6) ÷ (4 EXP (−) 3)"]);
form("Test the chain","Evaluate ~8\\times10^6\\div4\\times10^3~ from left to right after the powers.","calcGroup",[8,6,4,3,1],[2,9],
  "Which operation immediately follows division by 4?","Dividing by 4 gives ~2\\times10^6~.","Multiplying by 1000 gives ~2\\times10^9~.");
form("A small divisor","Find ~\\frac{9.6\\times10^{-2}}{3.2\\times10^{-6}}~.","calcGroup",[9.6,-2,3.2,-6,0],[3,4],
  "The divisor is much smaller than the numerator.","Divide the coefficients to get 3. The power is ~-2-(-6)=4~.","The display 3 E+04 means ~3\\times10^4~.");
ask("Error factor","For ~\\frac{5\\times10^5}{2\\times10^2}~, the last factor ~10^2~ is multiplied instead of divided. How many times too large is the result?","calcGroup",[5,5,2,2,1],10000,
  "Compare the powers in the chain and in the fraction.","The chain uses ~5+2=7~. The fraction uses ~5-2=3~.","The coefficient cancels. The factor is ~10^{7-3}=10\\,000~.");
ask("When both agree","For what integer ~n~ does ~6\\times10^4\\div3\\times10^n~ equal ~6\\times10^4\\div(3\\times10^n)~?","calcGroup",[6,4,3,1,0],0,
  "Set the exponents from both methods equal.","We need ~4+n=4-n~, so ~2n=0~.","Only ~n=0~ works because the final factor then equals one.");
ask("A fraction with a sum","Which entry gives ~\\frac{4\\times10^4+2\\times10^4}{3\\times10^2}~?","calcGroup",[6,4,3,2,0],"(4 EXP 4 + 2 EXP 4) ÷ (3 EXP 2)",
  "Locate the full numerator first.","The sum above the line is ~6\\times10^4~.","Group the sum before dividing by 300. The answer is 200.",["4 EXP 4 + (2 EXP 4 ÷ 3 EXP 2)","(4 EXP 4 + 2 EXP 4) ÷ (3 EXP 2)","(4 EXP 4 + 2 EXP 4) ÷ 3 × 100"]);

section("Predict the scale",read,8,[21,23,25],"Check the sign and size of the power before trusting a screen.",
  ["Use a mental check","For ~7.98\\times10^{-4}\\div(2.02\\times10^3)~, estimate ~8\\div2=4~ and ~-4-3=-7~. A reading close to 4 E−07 is plausible."]);
form("Two small factors","Calculate ~(3.2\\times10^{-5})(1.5\\times10^{-3})~.","calcResult",[3.2,-5,1.5,-3,0],[4.8,-8],
  "Check that the product shrinks.","Multiply 3.2 by 1.5 to get 4.8.","Add the exponents to obtain ~4.8\\times10^{-8}~.");
form("Overflow of the coefficient","Evaluate ~(6.4\\times10^7)(2.5\\times10^{-2})~.","calcResult",[6.4,7,2.5,-2,0],[1.6,6],
  "16 is too large for a standard-form coefficient.","The unadjusted result is ~16\\times10^5~.","Move a factor of ten into the power to get ~1.6\\times10^6~.");
ask("A misplaced minus","A reading for ~(8.02\\times10^4)\\div(3.99\\times10^{-3})~ is close to which value?","calcResult",[8.02,4,3.99,-3,1],"~2\\times10^7~",
  "Use 8 and 4 to estimate the coefficients.","Dividing by a small positive number increases the result.","The estimate is ~2\\times10^{4-(-3)}=2\\times10^7~.",["~2\\times10~","~2\\times10^{-7}~","~2\\times10^7~","~3.2\\times10^8~"]);
ask("A plain display","A calculator returns an ordinary decimal for ~(4.2\\times10^3)(2\\times10^{-4})~. What is it?","calcResult",[4.2,3,2,-4,0],0.84,
  "The exponents almost cancel.","The product is ~8.4\\times10^{-1}~.","Divide by ten to get 0.84.");
form("A quotient below one","Find ~(1.44\\times10^{-3})\\div(4.8\\times10^2)~.","calcResult",[1.44,-3,4.8,2,1],[3,-6],
  "Look for a coefficient smaller than one.","The result before adjusting is ~0.3\\times10^{-5}~.","Multiplying the coefficient by ten reduces the power by one to give ~3\\times10^{-6}~.");
ask("Recover the key","The calculation ~(2.5\\times10^n)(3.6\\times10^{-4})~ gives 9 E+05. What was ~n~?","calcResult",[2.5,5,3.6,-4,0],9,
  "Check if the coefficient needs a shift.","The coefficient is already 9, so ~n-4=5~.","The missing exponent is 9.");

section("Choose the final accuracy",accuracy,9,[27,29,30,32],"Round the coefficient once. Recheck the exponent and show significant zeros.",
  ["Retain the last zero","A reading 3.09871 E−06 becomes ~3.10\\times10^{-6}~ to three significant figures. The third digit is 9 and the next digit is 8, so the rounded coefficient ends in zero."]);
form("A repeating display","Calculate ~(8\\times10^5)\\div(3\\times10^2)~ to three significant figures.","calcResult",[8,5,3,2,1],[2.67,3],
  "Read one digit beyond the third.","The display begins 2.66666… E+03.","Round the coefficient up to get ~2.67\\times10^3~.");
ask("Preserve the zero","Write only the coefficient of ~(5.25\\times10^{-6})\\div(2.5\\times10^2)~ in standard form to three significant figures.","calcResult",[5.25,-6,2.5,2,1],"2.10",
  "The precision is part of the request.","The exact result is ~2.1\\times10^{-8}~.","Write 2.10 so that three significant digits are visible.","precision");
ask("Across a boundary","A product ~(1.47\\times10^3)(6.8\\times10^2)~ is needed to three significant figures in standard form. Which answer is complete?","calcResult",[1.47,3,6.8,2,0],"~1.00\\times10^6~",
  "What happens if the coefficient rounds to 10?","The exact number is ~9.996\\times10^5~.","Rounding gives ~10.0\\times10^5=1.00\\times10^6~. The new exponent is 6.",["~1\\times10^6~","~1.00\\times10^5~","~1.00\\times10^6~","~9.99\\times10^5~"]);
ask("Places or figures","Round a screen reading 6.73 E−03 to three decimal places as an ordinary decimal.","calcScreen",[6.73,-3,0],"0.007",
  "Begin counting places immediately after the decimal point.","The ordinary value is 0.00673. The third decimal digit is 6.","The next digit is 7, so round up to 0.007.","precision");
form("Two figures for a product","Calculate ~(3.58\\times10^{-4})(1.27\\times10^{-2})~ to two significant figures.","calcResult",[3.58,-4,1.27,-2,0],[4.5,-6],
  "Read the longer display directly. Avoid two rounds.","The exact coefficient is 4.5466 and the power is −6.","The third digit is 4, so the result is ~4.5\\times10^{-6}~.");
form("One final digit","A recorder divides ~5.03\\times10^{-4}~ by ~7.8\\times10^2~. Give the result to three significant figures.","calcResult",[5.03,-4,7.8,2,1],[6.45,-7],
  "After division check the coefficient range.","The screen shows approximately 6.4487179 E−07.","The next digit is 8, so the answer is ~6.45\\times10^{-7}~.");

section("Use Ans to avoid drift",accuracy,8,[33,34,36],"Compare a stored quotient with a rounded value typed back in.",
  ["Use one expression","For ~(2\\times10^4\\div3)\\times9~, use Ans or keep the whole calculation on one line. The result is 60000. Retyping 6700 gives 60300 instead."]);
ask("Keep the quotient","Find ~(1\\times10^5\\div3)\\times6~ exactly. Give an ordinary integer.","calcGuard",[1,3,6,5],200000,
  "What factor could cancel the division?","Keeping the full quotient gives ~10^5\\times(6\\div3)~.","The factor is 2, so the answer is 200 000.");
ask("Retype a rounded quotient","A student evaluates ~(1\\times10^5\\div3)\\times6~ but types the quotient to two significant figures. What integer do they get?","calcGuard",[1,3,6,5],198000,
  "Follow the student's method, even though it loses precision.","The quotient 33333.3… is replaced by 33000.","Multiplying 33000 by 6 gives 198000. The answer is 2000 too low.");
ask("Pick the reliable routes","Which methods keep the full quotient in ~(7\\times10^{-5}\\div11)\\times13~?","calcGuard",[7,11,13,-5],"Use Ans immediately|Use one expression",
  "Look for a route that avoids copying a shortened display.","The quotient has recurring digits.","Use the stored result immediately or enter the complete expression with brackets.",["Retype two figures","Use Ans immediately","Round each step to three figures","Use one expression"]);
form("A small signal","A circuit multiplies ~5\\times10^{-6}~ by ~\\frac{17}{7}~. Find the output to three significant figures.","calcGuard",[5,7,17,-6],[1.21,-5],
  "Retain the result of division by 7.","Compute ~\\frac{85}{7}\\times10^{-6}=1.2142857\\ldots\\times10^{-5}~.","The fourth digit is 4. Record ~1.21\\times10^{-5}~.");
ask("When retyping works","In which calculation does retyping the first quotient to two significant figures leave its value exact?","calcGuard",[3,8,4,4],"(3 E+04 ÷ 4) × 8",
  "Look for a quotient with at most two significant digits.","Dividing 30000 by 4 gives exactly 7500.","This is ~7.5\\times10^3~. The other quotients have more than two significant digits.",["(3 E+04 ÷ 8) × 4","(3 E+04 ÷ 7) × 8","(3 E+04 ÷ 4) × 8"]);
ask("Measure the drift","One route uses ~(4\\times10^4\\div7)\\times7~. Another replaces the quotient by 5700. Find the absolute difference between their final results.","calcGuard",[4,7,7,4],100,
  "The exact division and multiplication cancel.","The shortened route gives ~5700\\times7=39900~.","The absolute difference is ~40000-39900=100~.");

section("Check the units",accuracy,7,[39,41,43],"Select an operation and check the units, scale and precision.",
  ["A sensor count","Each sample takes ~4\\times10^{-5}~ seconds. During 2 seconds, ~2\\div(4\\times10^{-5})=5\\times10^4~ samples fit. Multiply the count by the time per sample to check."]);
ask("A strip of labels","A printer uses ~2.4\\times10^{-2}~ m of tape for each label. How many whole labels fit into ~3.6\\times10^2~ m if there is no waste?","calcGroup",[3.6,2,2.4,-2,0],15000,
  "Divide metres by metres per label.","Use the entire divisor. The coefficient ratio is 1.5 and the exponent is ~2-(-2)=4~.","There are 15000 labels. Multiplying by 0.024 m gives 360 m.");
form("Storage check","A camera sends ~1.8\\times10^4~ frames, each containing ~3.2\\times10^5~ bytes. Find the total number of bytes.","calcResult",[1.8,4,3.2,5,0],[5.76,9],
  "Use bytes per frame multiplied by frames.","The coefficient product is 5.76. The exponents add to 9.","The total is ~5.76\\times10^9~ bytes.");
ask("Two units","A particle travels ~7.5\\times10^{-3}~ metres in ~2.5\\times10^{-4}~ seconds. What is its speed in centimetres per second?","calcResult",[7.5,-3,2.5,-4,1],3000,
  "Find metres per second before changing the unit.","Dividing the readings gives ~3\\times10^1=30~ metres per second.","Each metre is 100 cm, giving 3000 cm/s.");
ask("An impossible result","A machine deposits ~2.1\\times10^{-4}~ g per drop. For 500 drops, a display reads 1.05 E+07 g. Which mistake alone would give this result?","calcEntry",[2.1,4,1,0],"Entering +4 instead of −4",
  "Write 500 as ~5\\times10^2~. The intended answer is 0.105 g.","With 2.1 E+04 and 5 E+02 the product is ~10.5\\times10^6~.","This is 1.05 E+07. The exponent error is eight powers of ten.",["Entering +4 instead of −4","Adding an extra factor of ten","Rounding 2.1 to 2"]);
form("A timed scan","A scanner checks ~7.4\\times10^6~ cells at ~2.3\\times10^3~ cells per second. Find the time in seconds to three significant figures.","calcResult",[7.4,6,2.3,3,1],[3.22,3],
  "The units of cells must cancel.","The display starts 3.217391… E+03.","Round once to get ~3.22\\times10^3~ seconds. About 3000 s is plausible.");

section("Exit check",read,5,[44,45,46],"Decode a value, repair a key sequence and check a final answer.");
ask("Exit · Decode","A display reads 9.03 E−05. Write the ordinary decimal.","calcScreen",[9.03,-5,0],0.0000903,
  "Place the 9 in the fifth decimal place.","The exponent gives a factor of one hundred-thousandth.","The reading is 0.0000903.");
ask("Exit · Repair","Replace 3.7 × 10 EXP (−) 6 by a single EXP entry for the value it actually gives. What signed exponent follows 3.7 EXP?","calcEntry",[3.7,6,1,1],-5,
  "Absorb the extra ten into the power.","The exponent becomes ~1+(-6)=-5~.","The single entry is 3.7 EXP (−) 5.");
form("Exit · Full precision","Calculate ~\\frac{5.4\\times10^{-4}}{7.1\\times10^{-8}}~ to three significant figures.","calcResult",[5.4,-4,7.1,-8,1],[7.61,3],
  "Keep the divisor together and round just once.","The coefficient ratio is ~0.760563\\ldots~ and the power before adjusting is ~-4-(-8)=4~.","The standard form begins ~7.60563\\ldots\\times10^3~. Round to ~7.61\\times10^3~.");

export const calculatorDeck=assemble(course[29],groups,cards,{model:"calcEntry",seed:[2.8,6,1,0]},{
  hook:"Two people enter the same measurement. One screen shows 2.8 E−06 and the other 2.8 E−05. Could a single extra key operation explain a tenfold difference?",
  objective:"Enter powers of ten on a calculator, read two display styles, protect a complete divisor and round a final result to the requested accuracy.",
  success:"I can explain each sign on the display, predict a power, use brackets and stored results, and check my answer with units or an inverse operation.",
  codes:"C1.14 / E1.14 · C1.5 / E1.5 · C1.9 / E1.9 · Calculator papers 3 and 4",
  homework:"Design two calculator entries for one small positive quantity. Make one deliberately incorrect. Predict the error factor, test both entries and explain how another student could spot the mistake without a calculator.",
  examples,
  notes:[
    ["Read","The display 4.8 E−03 represents ~4.8\\times10^{-3}~. The small minus marks the exponent. The value is positive."],
    ["Enter","Use the coefficient followed by EXP or the equivalent ×10ˣ key, a negative sign if needed and the exponent digits. Check which key sets a sign on your calculator."],
    ["Group","Use brackets around sums and the full denominator. Multiplication and division share priority. A chain of those operations runs from left to right."],
    ["Estimate","Check the coefficients and the power separately. For a product add powers. For a quotient subtract the divisor’s power. Adjust the coefficient to lie from 1 inclusive to 10 exclusive."],
    ["Keep precision","Use the whole expression or Ans straight after the intermediate calculation. Retyping a short decimal can change the final digits."],
    ["Round and check","Read the requested accuracy. Keep significant zeros and check whether rounding changes the power. Confirm the units and reverse the calculation where possible."]
  ]
});
