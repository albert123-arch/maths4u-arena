import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sequences";

section("Start with the position",reader,7,[1,2,4,6,9],"The nth term is an expression for the value at position n. Start at position one. Substitute the position into the expression each time.",
  ["Move straight to term 20","The rule ~4n-3~ gives 1 at position 1 and ~4\\times20-3=77~ at position 20. The constant difference is four."]);
ask("Translate the instruction","Take the position number, multiply by six and add four. Write the term as an expression in n.","s8NthTable",[6,4,1,1,0],"6n+4",
  "The input is n.","Multiplying by six gives ~6n~.","Adding four gives ~6n+4~.","expression");
ask("Use the instruction","For ~6n+4~ give terms 1 and 8.","s8NthTable",[6,4,1,1,0],[10,52],
  "Use 1 first and then 8 for n.","~6\\times1+4=10~.","~6\\times8+4=52~.","ordered");
ask("Subtract after scaling","Multiply the position by five, then subtract eleven. Write the nth term.","s8NthTable",[5,-11,1,1,0],"5n-11",
  "Apply the two instructions in order.","The product is ~5n~.","Subtract once to get ~5n-11~.","expression");
ask("A fixed addition","For the rule ~n+12~, give the values at positions 3 and 9.","s8NthTable",[1,12,1,3,0],[15,21],
  "Add twelve to each position.","~3+12=15~.","~9+12=21~.","ordered");
ask("Before and after zero","The rule is ~n-8~. Find terms 5 and 12.","s8NthTable",[1,-8,1,5,0],[-3,4],
  "Subtract eight even if the position is smaller.","~5-8=-3~.","~12-8=4~.","ordered");
ask("An exact multiple","Use ~9n~ to give the seventh and thirteenth terms.","s8NthTable",[9,0,1,7,0],[63,117],
  "Multiply both positions by nine.","~9\\times7=63~.","~9\\times13=117~.","ordered");
ask("Positive adjustment","The rule is ~3n+8~. Give the first and fifth terms.","s8NthTable",[3,8,1,1,0],[11,23],
  "The adjustment is added once to each product.","The first value is ~3+8=11~.","The fifth is ~3\\times5+8=23~.","ordered");
ask("Negative adjustment","The rule is ~8n-7~. Give terms 2 and 10.","s8NthTable",[8,-7,1,2,0],[9,73],
  "Multiply before subtracting.","At position two the value is ~16-7=9~.","At position ten the value is ~80-7=73~.","ordered");
ask("A negative first term","Use ~5n-11~. Give the first term and the first positive term, in that order.","s8NthTable",[5,-11,1,1,0],[-6,4],
  "Keep checking positions until the sign changes.","Positions 1 and 2 give ~-6~ and ~-1~.","Position 3 gives 4, the first positive value.","ordered");

section("Fractional rules",reader,8,[10,12,14,16,18,20],"Use brackets to show which parts of the expression are divided. An integer position can produce a fractional value.",
  ["Read a fraction bar","For ~\\frac{3n-1}4~ at position 6, evaluate the numerator first. It is 17. The value is ~17/4~. For ~3n-\\frac14~ the same position gives ~71/4~."]);
ask("Halve the position","For ~n/2~ find the terms at positions 5 and 14.","s8NthTable",[1,0,2,5,0],["5/2",7],
  "Divide each position by two.","Five halves give ~5/2~.","Fourteen halves give 7.","ordered");
ask("An extra third","Find terms 2 and 9 for ~n+\\frac13~.","s8NthTable",[3,1,3,2,0],["7/3","28/3"],
  "Express the position number in thirds.","~2+1/3=7/3~.","~9+1/3=28/3~.","ordered");
ask("Three halves per step","Use ~\\frac32n-2~. Give terms 1 and 8.","s8NthTable",[3,-4,2,1,0],["-1/2",10],
  "Two wholes are four halves.","At position one ~3/2-2=-1/2~.","At position eight ~24/2-2=10~.","ordered");
ask("Divide the whole sum","Find terms 4 and 7 for ~\\frac{2n+1}3~.","s8NthTable",[2,1,3,4,0],[3,5],
  "Form each numerator before dividing.","~(2\\times4+1)/3=9/3=3~.","~(2\\times7+1)/3=15/3=5~.","ordered");
ask("An offset of one quarter","The rule is ~\\frac{5n}4+\\frac14~. Give the values at n = 3 and n = 6.","s8NthTable",[5,1,4,3,0],[4,"31/4"],
  "Use a single numerator of ~5n+1~.","~16/4=4~.","~31/4~ is the next requested value.","ordered");
ask("Subtract a half","Calculate terms 11 and 20 for ~2n-\\frac12~.","s8NthTable",[4,-1,2,11,0],["43/2","79/2"],
  "Multiply the position by two, then remove half a unit.","At n = 11, ~22-1/2=43/2~.","At n = 20, ~40-1/2=79/2~.","ordered");
ask("Compare the brackets","At n = 8, find ~\\frac{n+6}2~ and ~n+\\frac62~ in that order.","s8NthTable",[1,6,2,8,0],[7,11],
  "Decide whether n is also halved.","The first value is ~(8+6)/2=7~.","The second is ~8+3=11~.","ordered");
ask("A fifth of a product","For ~\\frac{3n-7}5~ find the values at positions 4 and 12.","s8NthTable",[3,-7,5,4,0],[1,"29/5"],
  "Keep the subtraction inside the numerator.","~(12-7)/5=1~.","~(36-7)/5=29/5~.","ordered");
ask("Consecutive positions","The nth term is ~\\frac{7n+2}6~. Give term 5 and the difference between term 6 and term 5.","s8NthTable",[7,2,6,5,0],["37/6","7/6"],
  "The constant part cancels in the difference.","Term 5 is ~37/6~. Term 6 is ~44/6~.","The difference is ~44/6-37/6=7/6~.","ordered");
ask("A distant pair","For ~\\frac{n-5}4~ find terms 101 and 105.","s8NthTable",[1,-5,4,101,0],[24,25],
  "Subtract five, then divide.","Term 101 is ~96/4=24~.","Term 105 is ~100/4=25~.","ordered");
ask("A gap of ten positions","The rule is ~\\frac35n+7~. Give the value at position 15 and the increase from position 15 to 25.","s8NthTable",[3,35,5,15,0],[16,6],
  "There are ten equal steps.","Term 15 is ~45/5+7=16~.","The increase is ~10\\times3/5=6~.","ordered");

section("Read the signed change",reader,6,[21,22,24,27,29],"A negative multiplier makes the terms decrease. A negative first term alone tells you little about direction.",
  ["Look at the coefficient","For ~12-3n~, term one is 9 and every step subtracts 3. For ~3n-12~, term one is ~-9~ and every step adds 3."]);
ask("Predict the direction","Which expression gives a decreasing sequence?","s8NthTable",[-4,27,1,1,0],"27 − 4n",
  "Find the signed coefficient of n.","The coefficients for the three options are 4, negative 4 and zero.","Only the rule with a negative coefficient falls at every step.",["4n − 27","27 − 4n","27"]);
ask("Count down","For ~31-4n~ give the first and eighth terms.","s8NthTable",[-4,31,1,1,0],[27,-1],
  "Subtract the product from 31.","The first term is ~31-4=27~.","The eighth is ~31-32=-1~.","ordered");
ask("Negative throughout","For ~-3n-2~ give term 2 and term 10.","s8NthTable",[-3,-2,1,2,0],[-8,-32],
  "Both contributions are negative.","~(-3)\\times2-2=-8~.","~(-3)\\times10-2=-32~.","ordered");
ask("Fractional decrease","Use ~9-\\frac32n~. Give term 6 and term 7.","s8NthTable",[-3,18,2,6,0],[0,"-3/2"],
  "At which position do the two parts cancel?","At 6 subtract ~18/2=9~ to obtain zero.","The next term is lower by three halves. It is ~-3/2~.","ordered");
ask("A small change","The rule is ~\\frac{13-n}5~. Give the first term and the signed change from one term to the next.","s8NthTable",[-1,13,5,1,0],["12/5","-1/5"],
  "The denominator applies to the entire numerator.","The first term is ~12/5~.","Increasing n by one removes one fifth. The change is ~-1/5~.","ordered");
ask("Zero and its neighbour","For ~42-6n~ give the position of zero and the value one position earlier.","s8NthTable",[-6,42,1,5,0],[7,6],
  "Solve for a position first.","~42-6n=0~ gives ~n=7~.","Term 6 is ~42-36=6~.","ordered");
ask("First negative term","For ~50-7n~ give the position and the value of the first negative term.","s8NthTable",[-7,50,1,6,0],[8,-6],
  "Look at consecutive multiples of seven near 50.","At ~n=7~ the term is 1. At ~n=8~ the product is 56.","The first negative term is at position 8 and has value ~-6~.","ordered");
ask("A constant rule","The nth term is 11 for all positions. Give the common difference and the term at position 95.","s8NthTable",[0,11,1,95,0],[0,11],
  "The rule is independent of n.","Neighbouring values differ by zero.","At every position the value stays 11.","ordered");
ask("Reverse the difference","For ~15-2n~ calculate term 4 minus term 9, then term 9 minus term 4.","s8NthTable",[-2,15,1,4,0],[10,-10],
  "The same two terms are used in reverse order.","Term 4 is 7 and term 9 is ~-3~.","~7-(-3)=10~ and ~-3-7=-10~.","ordered");

section("Compare two rules",reader,6,[30,31,33,35],"Distinguish the same position from the same value. Keep the row labels visible when comparing.",
  ["Two ways to meet","~2n+1~ and ~3n-1~ give the same value at n = 2. They also both contain 11, at positions 5 and 4 respectively."]);
ask("Same position","At what position do ~4n+1~ and ~2n+11~ give the same value?","s8CompareRules",[4,1,2,11,3,0],5,
  "Set the two expressions equal using the same n.","~4n+1=2n+11~ reduces to ~2n=10~.","The position is 5. Both values are 21.");
ask("Constant gap","How much larger is ~7n+4~ than ~7n-9~ at every position?","s8CompareRules",[7,4,7,-9,1,0],13,
  "Subtract using brackets.","~(7n+4)-(7n-9)=4+9~.","The gap is 13 at every position.");
ask("Opposite directions","Which rule has the greater value at position 7, ~A=3n+2~ or ~B=38-2n~?","s8CompareRules",[3,2,-2,38,5,0],"Rule B",
  "Calculate both entries in column seven.","A gives ~3\\times7+2=23~. B gives ~38-14=24~.","B is one greater.",["Rule A","Rule B","They are equal"]);
ask("First overtake","At which positive whole position is ~5n-4~ first greater than ~3n+7~?","s8CompareRules",[5,-4,3,7,4,0],6,
  "The gap changes by two each step.","We need ~2n>11~, or ~n>5.5~.","The first whole position is 6, where 26 exceeds 25.");
ask("Read a rule from its behaviour","Which rule starts below zero but increases by two every time?","s8NthTable",[2,-9,1,1,0],"2n − 9",
  "Check both the coefficient and the first term.","~2n-9~ starts at ~-7~ and its coefficient of n is 2.","~9-2n~ decreases and ~2n+9~ starts positive.",["9 − 2n","2n + 9","2n − 9"]);
ask("Shared but shifted","The rules are ~A=3n+1~ and ~B=3n+4~. Do the sequences have common values?","s8CompareRules",[3,1,3,4,1,1],"Yes, at different positions",
  "Look along both rows for the same number.","A starts 4, 7, 10 and B starts 7, 10, 13.","Each B value equals the following A value. Same-position entries always differ by three.",["No","Yes, at the same position","Yes, at different positions"]);

section("Is it really a term?",reader,8,[36,38,39,41,42],"Solve for n, then check that n is a positive whole number. A fractional term value is allowed. A fractional position is not.",
  ["A boundary case","The equation ~5n+8=8~ gives ~n=0~. The sequence begins at n = 1, so 8 is outside it."]);
ask("Two positive targets","For ~4n-3~, find the positions of 29 and 101 in order.","s8TermMatch",[4,-3,1,29,1,0],[8,26],
  "Reverse the subtraction, then divide by four.","~(29+3)/4=8~.","~(101+3)/4=26~. Both are valid positions.","ordered");
ask("Look for negatives","The rule is ~7-5n~. Give the positions of ~-3~ and ~-38~.","s8TermMatch",[-5,7,1,-38,5,0],[2,9],
  "Rearrange to ~5n=7-\\text{target}~.","For ~-3~, ~n=(7+3)/5=2~.","For ~-38~, ~n=(7+38)/5=9~.","ordered");
ask("Fractional candidate","Does 58 occur in the sequence ~8n+6~?","s8TermMatch",[8,6,1,58,6,0],"No, the position is not a whole number",
  "Check the value of n between positions 6 and 7.","The equation gives ~8n=52~, so ~n=6.5~.","The sequence jumps from 54 to 62. Position 6.5 is invalid.",["Yes, at position 6","Yes, at position 7","No, the position is not a whole number"]);
ask("A tempting zero","Does ~-4~ occur in ~3n-4~ for positive whole positions?","s8TermMatch",[3,-4,1,-4,1,0],"No, it requires position zero",
  "The constant by itself corresponds to a particular value of n.","~3n-4=-4~ gives ~3n=0~.","Position zero is outside the list. Its first term is ~-1~.",["Yes, at position 1","No, it requires position zero","No, the equation has no solution"]);
ask("A fraction is allowed","At which position does ~15/4~ occur in ~\\frac{2n+1}4~?","s8TermMatch",[2,1,4,15,3,0],7,
  "Multiply the equation by four.","~2n+1=15~ gives ~2n=14~.","Position 7 is allowed even though the term is fractional.");
ask("Test both candidates","For ~\\frac{3n-1}2~, do 10 and 11 occur? Give 1 for yes and 0 for no in order.","s8TermMatch",[3,-1,2,20,5,0],[1,0],
  "Double each target, then add one and divide by three.","For 10 the candidate is ~21/3=7~, so 10 occurs.","For 11 the candidate is ~23/3~, which is not a whole number. Enter 1 and 0.","ordered");
ask("Values below zero","The rule is ~12-4n~. Give the position of the last positive term and the position of the first negative term.","s8TermMatch",[-4,12,1,0,3,0],[2,4],
  "Find where the sequence passes through zero.","The values begin 8, 4, 0 and ~-4~.","The last positive is at 2. The first negative is at 4. Zero belongs to neither group.","ordered");

section("Derive the expression",reader,7,[43,45,47,49],"For a linear sequence with first term u and step a, start at u and take ~n-1~ steps. The expression is ~u+a(n-1)~.",
  ["From a list to a rule","For ~13,19,25,31,\\ldots~, the step is six. Term one already includes one six, leaving seven. The rule is ~6n+7~."]);
const rule="Give the nth term for the constant-step sequence ";
ask("A simple offset",rule+"~8,9,10,11,\\ldots~.","s8NthTable",[1,7,1,1,1],"n+7",
  "The difference is one.","Subtract one from the first value to get the constant seven.","~n+7~ gives the correct start and increase.","expression");
ask("Just a multiple",rule+"~11,22,33,44,\\ldots~.","s8NthTable",[11,0,1,1,1],"11n",
  "Check whether an adjustment is needed.","The step is 11 and the first term is 11.","The rule ~11n~ already gives the correct first term.","expression");
ask("First below zero",rule+"~-4,3,10,17,\\ldots~.","s8NthTable",[7,-11,1,1,1],"7n-11",
  "Compare the first term with the step.","Each change adds seven. The adjustment is ~-4-7=-11~.","The rule is ~7n-11~.","expression");
ask("An even start",rule+"~16,21,26,31,\\ldots~.","s8NthTable",[5,11,1,1,1],"5n+11",
  "First test five times the position.","At n = 1 the product five is eleven short of 16.","Add eleven to obtain ~5n+11~.","expression");
ask("A third at a time",rule+"~\\frac23,1,\\frac43,\\frac53,\\ldots~.","s8NthTable",[1,1,3,1,1],"(n+1)/3",
  "Keep the denominator as three.","The numerators are 2, 3, 4, 5, one more than each position.","The term is ~\\frac{n+1}3~.","expression");
ask("A sequence in halves",rule+"~\\frac12,2,\\frac72,5,\\ldots~.","s8NthTable",[3,-2,2,1,1],"(3n-2)/2",
  "The numerators over two are 1, 4, 7, 10.","The step in the numerator is three. The first numerator needs an adjustment of negative two.","Divide the whole expression by two to get ~\\frac{3n-2}2~.","expression");
ask("A fractional offset",rule+"~\\frac74,\\frac{15}4,\\frac{23}4,\\frac{31}4,\\ldots~.","s8NthTable",[8,-1,4,1,1],"2n-1/4",
  "Find the change in whole units.","The difference is ~8/4=2~. The first term is one quarter less than two.","Subtract a quarter from twice the position to obtain ~2n-1/4~.","expression");

section("Count the picture two ways",reader,6,[50,51,53,56],"Link a visible pattern to the coefficient of n. Build a second rule from a pair of distant positions.",
  ["A growing rectangle","A rectangle has three rows of ~n+2~ tiles each. There are ~3(n+2)=3n+6~ tiles. The extra two columns contain six tiles altogether."]);
ask("Permanent end tiles","A display has three rows of n tiles and a separate group of five tiles. Give the total at stages 3 and 7.","s8PatternRows",[3,5,3,1,1],[14,26],
  "Count three tiles in every column.","The first requested total is ~3\\times3+5=14~.","At stage seven the total is ~3\\times7+5=26~.","ordered");
ask("Write the display rule","A pattern has three rows of n tiles and five fixed marker tiles. Express the total at stage n.","s8PatternRows",[3,5,5,1,0],"3n+5",
  "Identify the columns and the separate markers.","Each new column adds three tiles, giving ~3n~ in the rows.","The five fixed pieces give ~3n+5~.","expression");
ask("Change the picture","A panel has three rows of ~n+1~ squares. Give the number of fixed squares when the rule is expanded and the total for stage 12.","s8PatternRows",[3,3,6,1,1],[3,39],
  "One extra square appears in each row.","~3(n+1)=3n+3~. The constant part is three.","At stage 12 there are three rows of thirteen, giving 39.","ordered");
ask("Meeting displays","Two designs have totals ~3n+5~ and ~5n-3~. Give the position where they match and the common total.","s8CompareRules",[3,5,5,-3,2,0],[4,17],
  "Use the same stage n in both rules.","~3n+5=5n-3~ gives ~2n=8~, so ~n=4~.","Both totals are 17 at that position.","ordered");
ask("Across a gap","Term 4 is 29 and term 10 is 65. Find the nth term assuming a constant difference.","s8NthTable",[6,5,1,4,1],"6n+5",
  "There are six jumps.","The change per jump is ~(65-29)/6=6~.","At position 4 the adjustment is ~29-24=5~. The rule is ~6n+5~.","expression");
ask("A zero term","The value is 0 at position 5. Each step increases by 4. Write the nth term.","s8NthTable",[4,-20,1,3,1],"4n-20",
  "Count signed steps from position 5.","The number of steps from 5 to n is ~n-5~.","~4(n-5)=4n-20~ gives zero at position 5.","expression");
ask("Two even positions","Term 2 is ~7/2~ and term 8 is ~13/2~. Find the linear nth term.","s8NthTable",[1,5,2,2,1],"(n+5)/2",
  "Compare a change of three with the six position gaps.","The step is ~3/6=1/2~. At position 2 the term ~n/2~ alone gives one.","Add ~7/2-1=5/2~. The rule is ~(n+5)/2~.","expression");
ask("From a design brief","A theatre has 18 seats in its first row and four extra seats in each following row. Write the number of seats in row n.","s8NthTable",[4,14,1,1,1],"4n+14",
  "How many changes occur before row n?","There are ~n-1~ increases from 18.","~18+4(n-1)=4n+14~.","expression");

section("Falling rules and shared terms",reader,7,[58,59,62,64,65],"A negative step still fits ~an+b~. When looking for shared terms, allow different positions in the two original lists.",
  ["A repeat in both lists","The rules ~2n+3~ and ~3n+2~ start at five. From five a common value must be a whole number of twos and of threes farther on. The least common multiple is six. The shared list is 5, 11, 17, … with rule ~6n-1~."]);
ask("One grows and one falls","Compare ~A=2n-6~ and ~B=18-4n~. Give the position of their same-column match and the value there.","s8CompareRules",[2,-6,-4,18,2,1],[4,2],
  "Set the rules equal at the same n.","~2n-6=18-4n~ gives ~6n=24~. The position is 4.","At this position A and B both give 2.","ordered");
ask("From a falling list",rule+"~24,17,10,3,\\ldots~.","s8NthTable",[-7,31,1,1,1],"31-7n",
  "Write the step with its sign.","The step is ~-7~. To get the first term, add 31 to ~-7~.","The rule is ~31-7n~.","expression");
ask("Last non-negative","The nth term is ~45-9n~. Give the last position with a non-negative value.","s8NthTable",[-9,45,1,3,1],5,
  "Zero counts as non-negative.","~45-9n\\geq0~ gives ~n\\leq5~.","Term 5 is zero and term 6 is negative. The last position is 5.");
ask("A list below zero",rule+"~-6,-10,-14,-18,\\ldots~.","s8NthTable",[-4,-2,1,1,1],"-4n-2",
  "Compute the second term minus the first.","The step is ~-10-(-6)=-4~.","The adjustment is ~-6-(-4)=-2~, so the rule is ~-4n-2~.","expression");
ask("Descending halves",rule+"~\\frac92,3,\\frac32,0,\\ldots~.","s8NthTable",[-3,12,2,1,1],"6-3n/2",
  "The list falls by three halves.","At position 1 the fixed part must exceed ~9/2~ by ~3/2~.","The fixed part is 6 and the rule is ~6-3n/2~.","expression");
ask("A decreasing fifth",rule+"~\\frac75,\\frac65,1,\\frac45,\\ldots~.","s8NthTable",[-1,8,5,1,1],"(8-n)/5",
  "The numerators over five decrease by one.","The numerator at position one is seven. Its rule is ~8-n~.","The nth term is ~(8-n)/5~.","expression");
ask("Find the next shared value","The rules ~4n+6~ and ~6n+4~ both start at 10. What is the next number that occurs anywhere in both lists?","s8SharedRun",[4,6,1,0],22,
  "A jump from 10 must be divisible by four and six.","The smallest positive common multiple is twelve.","The next value is ~10+12=22~. It occurs at positions 4 and 3 respectively.");
ask("Give a rule for the shared list","Take all terms common to ~4n+7~ and ~7n+4~. Put them in increasing order and start a new count at n = 1. Write the nth term of the shared list.","s8SharedRun",[4,7,1,1],"28n-17",
  "Find the first shared term and the smallest positive increment allowed by both lists.","Both begin at 11. A shared increase is a multiple of both 4 and 7, so the step is 28.","The rule is ~11+28(n-1)=28n-17~. Check 11, 39 and 67.","expression");

section("Exit · check position and value",reader,5,[66,67,68],"Write a signed linear rule, check a candidate and identify a common value.");
ask("Exit · one expression","A sequence begins 7, 4, 1, ~-2~ and continues with a constant step. Write its nth term.","s8NthTable",[-3,10,1,1,1],"10-3n",
  "The difference is negative.","The constant is ~7-(-3)=10~.","The expression is ~10-3n~.","expression");
ask("Exit · a rule with halves","For ~\\frac{5n+1}2~, find the position of ~33~.","s8TermMatch",[5,1,2,66,1,0],13,
  "Multiply both sides by two.","~5n+1=66~ gives ~5n=65~.","Position 13 gives exactly 33.");
ask("Exit · a common jump","The rules ~6n+8~ and ~8n+6~ start at 14. Give the smallest positive common jump and the next common term.","s8SharedRun",[6,8,1,0],[24,38],
  "Find the least common multiple of the two steps.","The smallest common multiple of six and eight is 24.","Add 24 to 14 to get 38. This occurs at positions 5 and 4.","ordered");

export const nthRules8Deck=assemble(lowerLessons[131],groups,cards,{model:"s8SharedRun",seed:[4,6,1,0]},{
  hook:"Two sequences start at ten. One climbs in fours and the other in sixes. Can you find a value that returns in both lists, even at different positions?",
  objective:"Use and derive linear nth terms with signed and fractional coefficients. Check membership and generalise a pattern of shared values.",
  success:"I can distinguish a term from its position, justify a rule and explain why two lists have a particular common step.",
  codes:"8As.02",
  homework:"Choose two different positive digits a and b. List fifteen terms for an + b and bn + a. Find a rule for the shared values, continuing the lists as needed. Try digits with a common factor and explain what changes.",
  examples,notes:[
    ["Positions","n is a positive whole number. Position one gives the first term."],
    ["Linear rule","For ~an+b~, the step is a. The adjustment b is the first term minus a."],
    ["From two entries","Divide the signed change in values by the change in positions. Use one entry to find the adjustment."],
    ["Membership","Solve for n. Reject zero, negative and non-integer positions."],
    ["Shared terms","If two increasing lists start together with positive integer steps, their common values repeat at the least common multiple of those steps."]
  ]
});
