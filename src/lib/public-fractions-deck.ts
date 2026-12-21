import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {FractionsModel} from "./public-fractions-tools";

const {groups,cards,examples,section,ask}=lessonCards<FractionsModel|"eqMixed">();
const product="operations-fraction-multiply-divide",common="operations-fraction-add-subtract";

// 1–21
section("A fraction of a quantity",product,5,[1,4],"Identify the whole and show a product as an overlap of two selections.",
  ["Rows inside columns","Select three of five columns. Inside those columns select two of four rows. Six of twenty cells belong to both selections, so ~\\frac24\\times\\frac35=\\frac6{20}=\\frac3{10}~."]);
ask("A strip of tickets","An unused roll has 84 tickets. Three sevenths are reserved. How many are reserved?","frScale",[3,7,84],36,
  "Find the number of tickets in one seventh.","One seventh contains ~84/7=12~ tickets.","Three sevenths contain ~3\\times12=36~ tickets.");
ask("Measure the paint","One full tin holds 18 litres. A painter uses five twelfths of the tin. Find the volume used in litres.","frScale",[5,12,18],7.5,
  "A twelfth of 18 is allowed to be fractional.","One twelfth contains ~18/12=1.5~ litres.","Five such parts contain ~5\\times1.5=7.5~ litres.");
ask("More than one order","An order normally contains 32 notebooks. A school requests nine eighths of that quantity. How many notebooks should arrive?","frScale",[9,8,32],36,
  "The multiplier is greater than one.","One eighth contains four notebooks, so one whole plus another eighth contains ~32+4~.","There should be 36 notebooks.");
ask("Count the overlap","Select five of eight columns and three of seven rows. Write the fraction of cells belonging to both selections in lowest terms.","frArea",[5,3,3,4],"15/56",
  "Count intersections of selected rows and columns.","Fifteen cells lie in the overlap. The grid contains ~8\\times7=56~ cells.","The fraction is ~15/56~. Neither 3 nor 5 divides 56.","simplest");
ask("Planting the school garden","Three quarters of a plot are planted. Two thirds of the planted area are herbs. What fraction of the whole plot grows herbs? Give the answer in lowest terms.","frArea",[3,1,2,1],"1/2",
  "The second fraction refers to the planted area.","The share is ~\\frac34\\times\\frac23=\\frac6{12}~.","Six cells out of twelve give ~1/2~ of the plot.","simplest");
ask("Swap the directions","If a grid shows ~\\frac27~ of ~\\frac59~, what happens to the fraction of the whole in the overlap if you interchange the two fractions?","frArea",[5,4,2,5],"It stays the same",
  "Try exchanging the rows and columns.","The area is ~10/63~. Exchanging the factors gives ~5\\times2~ cells out of ~9\\times7~.","The product stays the same because multiplication is commutative.",["It doubles","It is inverted","It stays the same"]);
ask("Estimate before multiplying","A positive amount is multiplied by ~11/12~. Which statement is always true?","frScale",[11,12,48],"The result is smaller",
  "Compare the multiplier with one.","Twelve twelfths would restore the original amount.","Taking eleven of twelve equal parts gives a smaller positive amount.",["The result is larger","The result is smaller","The result is zero"]);
ask("Find the missing rows","Four of nine columns are selected in a grid with six rows. The overlap must contain 20 cells. How many rows should be selected?","frArea",[4,5,3,3],5,
  "Each selected row contributes four cells.","If ~r~ rows are selected, then ~4r=20~.","Select five rows. The overlap is ~20/54~ of the grid.");

section("Cancel across a product",product,5,[9,13],"Reduce numerator and denominator factors before multiplying. Keep the signs attached to the terms.",
  ["See the single fraction","In ~\\frac7{12}\\times\\frac8{21}~, divide 7 and 21 by 7, then 8 and 12 by 4. This leaves ~\\frac13\\times\\frac23=\\frac29~."]);
ask("Two cancellations","Calculate ~\\frac9{14}\\times\\frac7{15}~ in lowest terms.","frProduct",[9,14,7,15],"3/10",
  "Look for 3 on one diagonal and 7 on the other.","Divide 9 and 15 by 3, and 7 and 14 by 7.","This gives ~\\frac32\\times\\frac15=\\frac3{10}~.","simplest");
ask("One shared factor","Give ~\\frac8{11}\\times\\frac{15}{16}~ in lowest terms.","frProduct",[8,11,15,16],"15/22",
  "One denominator is twice the opposite numerator.","Cancel 8 against 16 to leave 1 above and 2 below.","The product is ~15/(11\\times2)=15/22~.","simplest");
ask("Cancel and finish","Simplify ~\\frac{12}{18}\\times\\frac9{20}~ fully.","frProduct",[12,18,9,20],"3/10",
  "The factors need not start in lowest terms.","Cancel 12 and 20 by 4. Cancel 9 and 18 by 9.","The remaining product is ~\\frac32\\times\\frac15=3/10~.","simplest");
ask("A sign to keep","Calculate ~-\\frac5{12}\\times\\frac9{10}~ in lowest terms.","frProduct",[-5,12,9,10],"-3/8",
  "Exactly one factor is negative.","Cancel 5 with 10, then divide 9 and 12 by 3.","The magnitude is ~3/8~. Restore the negative sign for ~-3/8~.","simplest");
ask("Two negative signs","Evaluate ~\\left(-\\frac{14}{15}\\right)\\left(-\\frac{25}{28}\\right)~ in lowest terms.","frProduct",[-14,15,-25,28],"5/6",
  "Find the sign before cancelling.","The product is positive. The ratios ~14/28~ and ~25/15~ reduce to ~1/2~ and ~5/3~.","The result is ~5/6~.","simplest");
ask("Justify a cancellation","In ~\\frac6{11}\\times\\frac9{10}~, a learner halves both 6 and 10. Which explanation justifies this step?","frProduct",[6,11,9,10],"The top and bottom are both halved",
  "Write the product as a single fraction.","The numerator is ~6\\times9~ and the denominator is ~11\\times10~.","Halving 6 and 10 divides both the combined numerator and denominator by 2, preserving the value.",["Both numbers are numerators","The top and bottom are both halved","Any two numbers may be halved"]);
ask("A product that returns one","Find the positive integer ~n~ if ~\\frac{13}{18}\\times\\frac{n}{13}=1~.","frProduct",[13,18,1,13],18,
  "Cancel the two factors of 13.","After cancellation the expression is ~n/18~.","For this to be one, ~n=18~. The two fractions are reciprocals.");

section("Products with mixed numbers",product,4,[17,20],"Convert every mixed number to a single fraction before operating.",
  ["Convert each factor","To multiply ~1\\frac34~ by ~2\\frac27~, convert to ~7/4~ and ~16/7~. Cancelling gives 4. The answer is reasonable because the two factors are each near 2."]);
ask("How many fifths?","Convert ~3\\frac45~ to an improper fraction. Enter its numerator.","eqMixed",[15,5],19,
  "Three wholes contain fifteen fifths.","Add four more fifths to the fifteen.","The result is ~19/5~, with numerator 19.");
ask("A mixed product","Calculate ~2\\frac14\\times1\\frac13~.","frProduct",[9,4,4,3],3,
  "Convert both factors, including their whole parts.","The fractions are ~9/4~ and ~4/3~. The fours cancel.","The result is ~9/3=3~.");
ask("A short plank","A plank is ~3\\frac12~ metres long. Two fifths are used. Give the length used as an improper fraction of a metre in lowest terms.","frProduct",[7,2,2,5],"7/5",
  "Write the whole length in halves.","Calculate ~\\frac72\\times\\frac25~ and cancel the twos.","The result is ~7/5~ metres, or 1.4 metres.","simplest");
ask("A rectangular mat","A mat measures ~1\\frac35~ m by ~2\\frac14~ m. Find its area in square metres. Use a fraction in lowest terms.","frProduct",[8,5,9,4],"18/5",
  "Area is the product of the two lengths.","Use ~\\frac85\\times\\frac94~. Divide 8 and 4 by 4.","The area is ~18/5~ square metres.","simplest");
ask("Between which integers?","Between which consecutive whole numbers is ~1\\frac23\\times2\\frac35~? Enter the smaller then the larger.","frProduct",[5,3,13,5],[4,5],
  "Simplify before calculating a decimal.","The product is ~\\frac53\\times\\frac{13}5=\\frac{13}3~.","This is ~4\\frac13~, strictly between 4 and 5.","ordered");
ask("A zero factor","A pupil claims ~\\frac7{13}\\times0~ is undefined because it contains zero. What is its value?","frProduct",[7,13,0,1],0,
  "Distinguish multiplying by zero from dividing by zero.","Write the second factor as ~0/1~ to obtain ~0/13~.","The result is zero. Its denominator is non-zero.");

// 22–44
section("Add using common units",common,5,[22,26],"Choose a shared denominator, rename both terms and add the numbers of those units.",
  ["A common piece","For ~5/6+3/8~, twenty-fourths work. There are 20 twenty-fourths in the first share and 9 in the second, making ~29/24~."]);
ask("Like units","Simplify ~5/14+3/14~ to lowest terms.","frCommon",[5,14,3,14,0],"4/7",
  "The pieces have the same size already.","Eight fourteenths result from adding five and three fourteenths.","Divide both terms of ~8/14~ by 2 for ~4/7~.","simplest");
ask("Choose a small unit","Which is the least positive common denominator for ~7/12~ and ~5/18~?","frCommon",[7,12,5,18,0],36,
  "Look for a multiple of both denominators.","Multiples of 12 start 12, 24, 36. Multiples of 18 start 18, 36.","The first common value is 36.");
ask("Measure two walks","Two walks are ~7/12~ km and ~5/18~ km. Give the combined distance in kilometres as a fraction in lowest terms.","frCommon",[7,12,5,18,0],"31/36",
  "Use thirty-sixths of a kilometre.","The distances become ~21/36~ km and ~10/36~ km.","The sum is ~31/36~ km, already in lowest terms.","simplest");
ask("One denominator divides the other","Find ~5/6+7/24~ as a fraction in lowest terms.","frCommon",[5,6,7,24,0],"9/8",
  "You can keep twenty-fourths.","Five sixths is ~20/24~. The sum becomes ~27/24~.","Divide both terms by three to obtain ~9/8~.","simplest");
ask("Check a proposed sum","A pupil writes ~\\frac23+\\frac14=\\frac37~. Is the correct total above or below one half?","frCommon",[2,3,1,4,0],"Above",
  "Compare just the first term with a half.","Two thirds already exceeds one half. A positive quarter can only increase that value.","The sum is ~8/12+3/12=11/12~, above a half. The proposed ~3/7~ is too small.",["Above","Below","Exactly one half"]);
ask("Complete the sum","Find the missing numerator ~n~ if ~\\frac3{10}+\\frac{n}{15}=\\frac56~.","frCommon",[3,10,1,15,0],8,
  "Write every fraction in thirtieths.","There are 25 thirtieths in the total and nine in the first fraction. The second fraction must supply 16.","Since ~16/30=8/15~, the numerator is 8.");
ask("How much of a day?","A workshop takes one sixth of a day and travel takes one eighth. Give the total share of a day in lowest terms.","frCommon",[1,6,1,8,0],"7/24",
  "Use the 24 hours as a common unit.","The workshop takes four hours and travel takes three.","The combined time is seven hours, or ~7/24~ of a day.","simplest");
ask("Three terms","Calculate ~\\frac38+\\frac5{12}+\\frac16~ in lowest terms. Model the last two terms first.","frCommon",[5,12,1,6,0],"23/24",
  "Combine the last two terms into twelfths.","The last two give ~5/12+2/12=7/12~. Convert this to ~14/24~.","Add ~3/8=9/24~ to give ~23/24~.","simplest");

section("Subtract and check the sign",common,4,[31,35],"Use the order of the subtraction and estimate the sign. Regroup mixed amounts when necessary.",
  ["Borrow one whole","For ~4\\frac18-1\\frac58~, write ~4\\frac18~ as ~3\\frac98~. Subtract to obtain ~2\\frac48=2\\frac12~."]);
ask("A positive gap","Evaluate ~11/15-2/5~ in lowest terms.","frCommon",[11,15,2,5,1],"1/3",
  "Rename the fifths as fifteenths.","Two fifths is ~6/15~. Subtract to get ~5/15~.","Reduce by five to give ~1/3~.","simplest");
ask("The first one is smaller","Calculate ~3/8-5/6~ as a signed fraction in lowest terms.","frCommon",[3,8,5,6,1],"-11/24",
  "Predict the sign by comparing each fraction with one half.","In twenty-fourths the subtraction is ~9/24-20/24~.","The answer is ~-11/24~. Keep the negative sign on the numerator.","simplest");
ask("A drop below zero","A temperature of ~2/3~ °C drops by ~7/4~ °C. Give the new temperature in °C as a fraction in lowest terms.","frCommon",[2,3,7,4,1],"-13/12",
  "Subtract the size of the drop from the initial reading.","In twelfths, evaluate ~8/12-21/12~.","The new temperature is ~-13/12~ °C, just below −1 °C.","simplest");
ask("Subtract a negative","Find ~\\frac7{12}-\\left(-\\frac38\\right)~ in lowest terms.","frCommon",[7,12,-3,8,1],"23/24",
  "Watch which way the second arrow moves.","Subtracting a negative adds the magnitude. The sum is ~14/24+9/24~.","The answer is ~23/24~.","simplest");
ask("Refill a jug","An empty jug is first filled to ~5/6~ of capacity. A serving uses ~3/8~ of the full capacity. What fraction of the full jug remains? Give lowest terms.","frCommon",[5,6,3,8,1],"11/24",
  "Both shares refer to the full capacity.","The starting share is ~20/24~ and the serving is ~9/24~.","The jug contains ~11/24~ of its capacity.","simplest");
ask("Regroup a length","How much greater is ~4\\frac16~ m than ~2\\frac34~ m? Give the difference in metres as an improper fraction in lowest terms.","frCommon",[25,6,11,4,1],"17/12",
  "Convert both lengths to twelfths.","The lengths become ~50/12~ and ~33/12~ metres.","Their difference is ~17/12~ metres, or ~1\\frac5{12}~ metres.","simplest");
ask("Which operation reverses it?","A calculation gives ~a-b=5/18~ with ~b=7/12~. Find ~a~ as a fraction in lowest terms.","frCommon",[5,18,7,12,0],"31/36",
  "Undo subtraction by adding back the subtracted value.","The required amount is ~5/18+7/12~.","In thirty-sixths this is ~10/36+21/36=31/36~.","simplest");

section("Respect the brackets",common,4,[37,40],"Choose the first operation and use a second route to check the value.",
  ["Read the whole expression","In ~\\frac12(\\frac13+\\frac16)~, the sum is one half, so the result is one quarter. Without brackets, ~\\frac12\\times\\frac13+\\frac16~ is one third."]);
ask("Multiply the sum","Find ~\\frac38(\\frac28+\\frac48)~ in lowest terms.","frBrackets",[3,2,4,8,1],"9/32",
  "Add the two fractions in brackets first.","The bracket is ~6/8=3/4~.","Multiply ~3/8~ by ~3/4~ to obtain ~9/32~.","simplest");
ask("Multiply just the first pair","Calculate ~\\frac38\\times\\frac28+\\frac48~ in lowest terms.","frBrackets",[3,2,4,8,2],"19/32",
  "The last addend is outside the product.","The product is ~6/64=3/32~. The remaining term is ~1/2=16/32~.","The total is ~19/32~.","simplest");
ask("Quantify the change","The expressions ~\\frac38(\\frac28+\\frac48)~ and ~\\frac38\\times\\frac28+\\frac48~ have different values. Give their positive difference in lowest terms.","frBrackets",[3,2,4,8,1],"5/16",
  "The first product occurs in both expressions.","The second value is ~19/32~, while the first is ~9/32~.","Subtracting gives ~10/32=5/16~.","simplest");
ask("Test a special case","B and C are positive. Which value of A guarantees ~A(B+C)=AB+C~?","frBrackets",[5,2,3,5,1],1,
  "Compare the two coefficients of C.","Expansion gives ~AB+AC=AB+C~, so ~AC=C~.","Since C is positive, division by C gives ~A=1~.");
ask("Brackets with different units","Evaluate ~\\frac45(\\frac34-\\frac16)~ in lowest terms. Use the arrow model for the bracket.","frCommon",[3,4,1,6,1],"7/15",
  "Find the difference in twelfths.","Inside the bracket, ~9/12-2/12=7/12~.","Now ~\\frac45\\times\\frac7{12}=7/15~.","simplest");
ask("Subtract a product","Calculate ~\\frac78-\\frac34\\times\\frac23~ in lowest terms.","frProduct",[3,4,2,3],"3/8",
  "Carry out the multiplication before the subtraction.","The product simplifies to ~1/2=4/8~.","The difference is ~7/8-4/8=3/8~.","simplest");
ask("Two brackets","Find ~\\left(\\frac13+\\frac16\\right)\\left(\\frac56-\\frac12\\right)~ in lowest terms.","frCommon",[5,6,1,2,1],"1/6",
  "Evaluate each bracket separately.","The first gives ~3/6=1/2~. The second gives ~2/6=1/3~.","Their product is ~1/6~.","simplest");
ask("Read a fraction bar","The numerator of a fraction is ~\\frac12+\\frac13~. Its denominator is 2. Write the value of the complete fraction in lowest terms.","frCommon",[1,2,1,3,0],"5/12",
  "The fraction bar groups the entire numerator.","The numerator is ~3/6+2/6=5/6~.","Halving this gives ~5/12~. Both terms in the numerator are divided by 2.","simplest");

// 45–65
section("What does division count?",product,5,[45,49],"Compare two quantities by measuring them in the same units, then count complete and partial groups.",
  ["Measure the remainder","A length of ~5/6~ m contains two full lengths of ~1/3~ m and ~1/6~ m more. The extra length is half of a group, so the quotient is ~2\\frac12~."]);
ask("Count the groups","How many portions of ~1/8~ litre fit into ~3/4~ litre of soup?","frDivide",[3,4,1,8],6,
  "Measure both amounts in eighths of a litre.","The soup fills six eighths. A portion is one eighth.","There are six portions. Multiplying six by ~1/8~ recovers ~3/4~.");
ask("A larger unit","How many ~2/9~ metre pieces can be cut from ~8/9~ metre with no waste?","frDivide",[8,9,2,9],4,
  "The available length contains eight ninths.","Each piece takes two of these units.","There are ~8/2=4~ complete pieces.");
ask("Smaller than a group","A recipe needs ~3/4~ kg of flour. Only ~1/2~ kg is available. What fraction of one recipe can be made? Give lowest terms.","frDivide",[1,2,3,4],"2/3",
  "Compare the amounts in quarters of a kilogram.","You have two quarters out of the three needed.","The quotient is ~2/3~ of a recipe.","simplest");
ask("Remainder in metres","A strip is ~7/8~ m long. Cut as many pieces of length ~1/4~ m as possible. Give the remaining length in metres as a fraction in lowest terms.","frDivide",[7,8,1,4],"1/8",
  "Count eighths before and after making complete pieces.","Each piece needs two eighths. Three pieces use six eighths.","The strip has ~1/8~ m remaining.","simplest");
ask("Remainder in groups","After cutting quarter-metre pieces from ~7/8~ m, there is ~1/8~ m left. What fraction of another piece is that? Give lowest terms.","frDivide",[7,8,1,4],"1/2",
  "Compare the remainder with a piece rather than with a metre.","One piece has length ~2/8~ m. The remainder is one of those two eighths.","The remainder is half of a piece. The complete quotient is ~3\\frac12~.","simplest");
ask("A quotient with an extra part","Evaluate ~\\frac{11}{12}\\div\\frac16~ as an improper fraction in lowest terms.","frDivide",[11,12,1,6],"11/2",
  "Compare eleven twelfths with two twelfths.","Each group has size two in the new units. Five complete groups use ten units.","The quotient is ~5\\frac12=11/2~.","simplest");
ask("Compare without computing","A positive length is divided by ~4/5~ to count groups of that size. How does the numerical quotient compare with the numerical starting length in the same units?","frDivide",[3,1,4,5],"It is greater",
  "There is more than one such group in a unit.","Dividing by four fifths multiplies the original number by five quarters.","The multiplier is greater than one, so the quotient is greater.",["It is greater","It is smaller","It is equal"]);

section("Why invert the divisor?",product,5,[52,56],"Make a divisor equal to one. Explain why the same multiplier must also be applied to the dividend.",
  ["Keep the quotient","In ~\\frac35\\div\\frac27~, multiply both quantities by ~7/2~. The divisor becomes 1, so the quotient is ~\\frac35\\times\\frac72=21/10~."]);
ask("Find a reciprocal","Which fraction multiplies ~7/11~ to give one? Type it in lowest terms.","frProduct",[7,11,1,1],"11/7",
  "The two numerators together must match the denominator product.","Interchanging the numerator and denominator gives ~11/7~.","Check ~\\frac7{11}\\times\\frac{11}7=1~.","simplest");
ask("Make the divisor one","To turn ~\\frac56\\div\\frac{10}9~ into a division by 1, which operation should be applied to both quantities?","frDivide",[5,6,10,9],"Multiply by 9/10",
  "Find the reciprocal of ten ninths.","The product ~\\frac{10}9\\times\\frac9{10}=1~.","Multiplying both quantities by ~9/10~ preserves their quotient.",["Multiply by 10/9","Multiply by 9/10","Add 1/9","Subtract 10/9"]);
ask("A proper quotient","Evaluate ~\\frac56\\div\\frac{10}9~ in lowest terms.","frDivide",[5,6,10,9],"3/4",
  "The divisor is greater than one. Predict a result below five sixths.","Multiply ~5/6~ by ~9/10~. Cancel 5 with 10 and 9 with 6.","The quotient is ~3/4~. Multiplying it by ~10/9~ gives ~5/6~.","simplest");
ask("A quotient above one","Calculate ~\\frac{14}{15}\\div\\frac7{12}~ in lowest terms.","frDivide",[14,15,7,12],"8/5",
  "Invert only the divisor.","Compute ~\\frac{14}{15}\\times\\frac{12}7~. The factors reduce to 2 and ~4/5~.","The result is ~8/5~.","simplest");
ask("Divide by an integer","Find ~\\frac9{14}\\div6~ in lowest terms.","frDivide",[9,14,6,1],"3/28",
  "Write the integer with denominator one.","Dividing by ~6/1~ is multiplying by ~1/6~. This gives ~9/84~.","Cancel a common factor of three to obtain ~3/28~.","simplest");
ask("Check the direction","A learner calculates ~\\frac25\\div\\frac37~ by multiplying ~5/2~ by ~3/7~. Which term should have been inverted?","frDivide",[2,5,3,7],"Only 3/7",
  "The operation must turn the divisor into one.","The dividend is ~2/5~ and the divisor is ~3/7~.","Multiply ~2/5~ by ~7/3~ to get ~14/15~. The proposed method gives its reciprocal.",["Only 2/5","Only 3/7","Both fractions","Neither fraction"]);
ask("The missing reciprocal","Why is ~\\frac49\\div0~ undefined?","frProduct",[0,1,9,4],"No number times zero gives 4/9",
  "Imagine checking a proposed quotient by multiplication.","Any quotient would have to give ~4/9~ when multiplied by zero.","Every product with zero is zero. There is no such quotient.",["The answer must be zero","Only proper fractions can be divisors","No number times zero gives 4/9"]);

section("Divide mixed amounts",product,4,[59,63],"Rewrite mixed quantities, check the quotient and interpret what a complete group means.",
  ["Full containers","From ~2\\frac14~ litres, each jar needs ~\\frac25~ litre. Division gives ~\\frac94\\times\\frac52=45/8~. Five jars can be completely filled, with ~1/4~ litre left."]);
ask("Enough for the whole team","A flask holds ~3\\frac34~ litres. Each full cup uses ~3/8~ litre. How many full cups can be poured?","frDivide",[15,4,3,8],10,
  "Convert the volume into eighths.","There are 30 eighths in the flask. Each cup needs three.","The flask supplies ten complete cups.");
ask("Mixed by mixed","Calculate ~4\\frac12\\div1\\frac15~ in lowest terms as an improper fraction.","frDivide",[9,2,6,5],"15/4",
  "Both mixed numbers must be converted.","Calculate ~\\frac92\\div\\frac65=\\frac92\\times\\frac56~.","The result is ~45/12=15/4~.","simplest");
ask("Divide a shorter length","A cable measures ~1\\frac34~ m. A complete run requires ~2\\frac13~ m. Find the fraction of a run that the cable covers, in lowest terms.","frDivide",[7,4,7,3],"3/4",
  "The answer must be below one.","Evaluate ~\\frac74\\div\\frac73=\\frac74\\times\\frac37~.","Cancellation leaves ~3/4~ of one run.","simplest");
ask("Sell only complete bags","There are ~5\\frac13~ kg of rice. Each bag must hold ~3/4~ kg. How many full bags can be sold?","frDivide",[16,3,3,4],7,
  "Find the quotient, then interpret the whole part.","The quotient is ~\\frac{16}3\\times\\frac43=64/9=7\\frac19~.","Only seven complete bags can be sold.");
ask("Rice left on the scale","Seven bags of ~3/4~ kg are taken from ~5\\frac13~ kg. Give the remaining mass in kg in lowest terms.","frCommon",[16,3,21,4,1],"1/12",
  "A fractional part of a bag and a mass in kilograms have different units.","The starting mass is ~64/12~ kg. Seven bags contain ~21/4=63/12~ kg.","The mass left is ~1/12~ kg. That is one ninth of a bag.","simplest");
ask("Allow a part-filled box","A box holds ~2/3~ kg. At least how many boxes are needed for ~4\\frac14~ kg if the last box can be partly filled?","frDivide",[17,4,2,3],7,
  "Every bit of the load must fit.","Division gives ~\\frac{17}4\\times\\frac32=51/8=6\\frac38~.","Six boxes are full and a seventh is needed for the remainder.");
ask("Undo a quotient","A positive number divided by ~1\\frac23~ is ~2\\frac25~. Find the number.","frProduct",[5,3,12,5],4,
  "The dividend is the quotient multiplied by the divisor.","Multiply ~5/3~ by ~12/5~ and cancel the fives.","The number is ~12/3=4~.");

// 66–89
section("Reconstruct the original quantity",product,5,[66,70],"Decide whether an amount describes all the parts, the selected parts or the remainder.",
  ["Find one part first","A model has nine equal parts. If four parts are worth 28, then one is worth 7. The whole is ~9\\times7=63~. Check by finding four ninths of 63."]);
ask("A reading target","Nora has read 54 pages, which is three sevenths of her target. How many pages are in her target?","frRecover",[3,4,54],126,
  "The 54 pages belong to three parts of the model.","One part has 18 pages. The whole contains seven parts.","The target is ~18\\times7=126~ pages.");
ask("The rest of the journey","Five eighths of a route measure 35 km. How many kilometres remain?","frRecover",[5,3,35],21,
  "Find the length of one eighth.","One eighth is ~35/5=7~ km. Three eighths remain.","The remaining length is ~3\\times7=21~ km.");
ask("A fractional unit","Four ninths of a ribbon measure 10 metres. Find the full length in metres.","frRecover",[4,5,10],22.5,
  "The length of a single part need not be a whole number.","Each ninth is ~10/4=2.5~ metres long.","Nine parts measure ~9\\times2.5=22.5~ metres.");
ask("Reconstruct from the remainder","Seven twelfths of a tank are empty. The water present is 85 litres. Find the tank’s capacity in litres.","frRecover",[5,7,85],204,
  "Identify the fraction that refers to the water.","There are five twelfths of the capacity left. Each twelfth represents ~85/5=17~ litres.","The capacity is ~12\\times17=204~ litres.");
ask("The second group","Two fifths of the pupils choose art. The other 27 choose music. How many pupils choose art?","frRecover",[3,2,27],18,
  "Which fraction matches the 27 pupils?","Music accounts for three fifths. One fifth therefore represents nine pupils.","Two fifths correspond to 18 art pupils.");
ask("The price after a discount","A jacket is sold for four fifths of its original price. The customer pays 52 dollars. How many dollars were saved?","frRecover",[4,1,52],13,
  "The discount is the unmarked part of the price.","Four equal parts make 52 dollars, so one part is worth 13 dollars.","One fifth of the original price was saved, which is 13 dollars.");
ask("Can the team exist?","Exactly three sevenths of a team are goalkeepers and there are 8 goalkeepers. Is this possible with a whole number of players?","frRecover",[3,4,8],"No",
  "Find the implied number of players without rounding.","The total would be ~8\\times7/3=56/3~.","This is not an integer. Rounding would break the exact fraction.",["Yes, 18 players","Yes, 19 players","No"]);
ask("A missing numerator","A whole amount is 144. Some ninths of it are worth 80. Find the numerator of that share when the denominator is 9.","frScale",[1,9,144],5,
  "Calculate the amount represented by one ninth.","One ninth is 16. The 80 consists of five groups of 16.","The share is ~5/9~, so the numerator is five.");

section("A fraction of what remains?",product,5,[74,78],"Track the reference whole at each step. Use the remainder as a new unit and then return to the original.",
  ["Two stages","Spend ~1/4~ of a budget. Of the remaining ~3/4~, spend ~1/3~. The second spend is ~1/3\\times3/4=1/4~ of the original. One half of the original remains."]);
ask("The second allocation","A club spends two fifths of a fund. It then spends one third of what remains. What fraction of the original fund goes on the second purchase? Use lowest terms.","frStages",[2,3,1,2],"1/5",
  "Start the second calculation with three fifths of the fund.","The second purchase is ~\\frac13\\times\\frac35~ of the original.","This gives ~3/15=1/5~ of the original fund.","simplest");
ask("What is still available?","Two fifths of a fund are spent and then one third of the remainder. What fraction of the original fund is left? Use lowest terms.","frStages",[2,3,1,2],"2/5",
  "Find the fraction retained at each stage.","The club retains three fifths, then two thirds of that amount.","The fraction left is ~\\frac35\\times\\frac23=2/5~.","simplest");
ask("Two deliveries","A van delivers one quarter of its parcels at a library and two fifths of the remaining parcels at a clinic. What fraction of the original parcels has been delivered? Give lowest terms.","frStages",[1,3,2,3],"11/20",
  "The second delivery is a fraction of the remaining three quarters.","The clinic receives ~\\frac25\\times\\frac34=6/20~ of the original load.","Adding the first ~5/20~ gives ~11/20~ delivered.","simplest");
ask("A store of paper","A store has 180 sheets. A printer takes one third, then a class takes three eighths of the remainder. How many sheets are left?","frStages",[1,2,3,5],75,
  "Find the amount left after the printer first.","The printer leaves 120 sheets. The class leaves five eighths of those sheets.","Five eighths of 120 is 75 sheets.");
ask("Work back two stages","A reserve loses one sixth of its water and then one quarter of the remaining water. The final amount is 75 litres. What was the initial amount in litres?","frStages",[1,5,1,3],120,
  "Multiply the two retained shares.","The final share is ~\\frac56\\times\\frac34=5/8~ of the original.","Since five eighths equal 75 litres, one eighth is 15 litres. The original amount was 120 litres.");
ask("Does the order matter?","From a fixed budget, spend a third and then a quarter of the remainder. Reverse the order, always taking the second fraction from what remains. What stays the same?","frStages",[1,2,1,3],"Final amount",
  "Compare the two products of retained fractions.","In one order the retained share is ~\\frac23\\times\\frac34~. In the other it is ~\\frac34\\times\\frac23~.","The final amount is one half in either case. The first payment differs.",["First payment","Final amount","Second payment"]);
ask("Read the wording carefully","Two plans start with 120 tokens. Both spend one quarter first. Plan A then spends one third of the original amount. Plan B spends one third of what is left. How many more tokens does B retain than A?","frStages",[1,3,1,2],10,
  "Compare the bases used for the second payment.","Both have 90 after the first payment. A spends 40 more, while B spends 30 more.","B retains 60 tokens and A retains 50. The difference is 10.");

section("Choose the operation",product,4,[83,86],"Translate a situation into one expression, solve it and check its units and scale.",
  ["Check by reversing","A 6 m strip cut into pieces of ~3/5~ m makes ~6\\div\\frac35=10~ pieces. Multiplying the count by the piece length returns 6 m."]);
ask("Fill the bottles","A jug contains ~2\\frac12~ litres of juice. Each small bottle holds ~5/12~ litre. How many full bottles will it fill?","frDivide",[5,2,5,12],6,
  "The question asks how many equal groups fit.","Compute ~\\frac52\\div\\frac5{12}=\\frac52\\times\\frac{12}5~.","Six bottles are filled. Six lots of ~5/12~ litre give 2½ litres.");
ask("Scale a recipe","One loaf uses ~3/5~ kg of flour. How much flour in kg is needed for ~2\\frac12~ times the recipe? Use a fraction in lowest terms.","frProduct",[3,5,5,2],"3/2",
  "The second number is a scale factor.","Multiply ~3/5~ by ~5/2~.","Cancelling the fives gives ~3/2~ kg.","simplest");
ask("Which share is larger?","A team spends ~3/8~ of a grant on travel and ~2/5~ of it on equipment. Give the positive difference as a fraction of the full grant in lowest terms.","frCommon",[2,5,3,8,1],"1/40",
  "Find a common denominator before comparing.","Equipment uses ~16/40~ and travel uses ~15/40~.","Equipment takes ~1/40~ more of the full grant.","simplest");
ask("A missing length","Five sixths of a rope measure 45 m. How many lengths of ~3/4~ m can be cut from the complete rope?","frRecover",[5,1,45],72,
  "First find the whole rope. Then count the pieces.","One sixth measures 9 m, so the rope is 54 m long.","The number of pieces is ~54\\div\\frac34=54\\times\\frac43=72~.");
ask("A division inside brackets","Evaluate ~\\left(\\frac56-\\frac13\\right)\\div\\frac34~ in lowest terms.","frDivide",[1,2,3,4],"2/3",
  "The quantity being divided is the entire bracket.","The bracket equals ~3/6=1/2~.","The result is ~\\frac12\\times\\frac43=2/3~.","simplest");
ask("Compare two ways to divide","A length of ~5/6~ m is shared equally between two people. Each person divides their share into pieces of length ~1/12~ m. How many pieces does each person get?","frDivide",[5,12,1,12],5,
  "Find a single share or convert the total to twelfths first.","One share is ~5/12~ m, giving five pieces. Alternatively, the whole length is ten twelfths of a metre.","Sharing those ten pieces equally gives five pieces each.");

section("Exit check",common,5,[87,88,89],"Decide on the unit, operation and reference whole independently.");
ask("Exit · Common denominator","Calculate ~\\frac7{10}-\\frac16~ in lowest terms.","frCommon",[7,10,1,6,1],"8/15",
  "Use thirtieths.","The difference is ~21/30-5/30=16/30~.","Divide both terms by 2 to get ~8/15~.","simplest");
ask("Exit · Count the portions","A pack holds ~1\\frac78~ kg. A portion is ~3/16~ kg. How many portions does the pack contain?","frDivide",[15,8,3,16],10,
  "Use the same small unit for both masses.","A pack contains thirty sixteenths of a kilogram. A portion contains three.","There are ~30/3=10~ portions.");
ask("Exit · Reconstruct the total","A walker has completed nine elevenths of a route. The remaining distance is 14 km. How long is the full route in km?","frRecover",[2,9,14],77,
  "Match the 14 km to the fraction not yet walked.","Two elevenths are 14 km. One eleventh is 7 km.","The full eleven parts give ~11\\times7=77~ km.");

export const fractionsDeck=assemble(course[26],groups,cards,{model:"frDivide",seed:[7,8,1,4]},{
  hook:"A strip of length seven eighths of a metre gives three quarter-metre pieces and a remainder. Is the remainder one eighth or one half? What would each answer measure?",
  objective:"Calculate with fractions and mixed numbers, explain multiplication and division, and choose the correct reference whole in a multi-step problem.",
  success:"I can estimate a result, work exactly in common units, explain why a reciprocal works, and distinguish a remainder in original units from part of another group.",
  codes:"C1.6 / E1.6 · C1.4 / E1.4 · C1.11 / E1.11",
  homework:"Choose two different positive fractions below 1. Draw their product on a grid, show their sum on a number line and explain their quotient using equal units. Then invent a problem where the quotient gives the number of complete groups and explain how to handle any remainder.",
  examples,
  notes:[
    ["Scale","A fraction of a quantity means multiplication. Divide the whole by the denominator, then multiply by the numerator."],
    ["Multiply","Convert mixed numbers to improper fractions. Cancel common factors between the numerator and denominator of the combined product. Multiply the remaining factors."],
    ["Add or subtract","Use the same denominator to measure both shares. Add or subtract the numerators, keep the common denominator and reduce the result."],
    ["Order","Start with brackets. Then multiply and divide from left to right, followed by addition and subtraction from left to right. A fraction bar groups its entire numerator and denominator."],
    ["Divide","For a non-zero divisor, multiply both quantities by its reciprocal to turn the divisor into 1. Check the answer by multiplying back."],
    ["Interpret","For complete portions take only the whole groups. If every item must fit, provide another container for any remainder."],
    ["Find the whole","Identify which parts are known. Divide their amount by their number to find a single part, then multiply by the total number of parts."],
    ["Two stages","If fractions ~p~ and then ~q~ of the remainder are used, the share left from the original amount is ~(1-p)(1-q)~."]
  ]
});
