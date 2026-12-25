import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-sequencing";

const steps="s9TermRoute",back="s9Previous",feed="s8FeedBack",cube="s9BuildCubes";
section("Which input changes?",reader,15,[1,2,4,5,6,7],
  "A term is a value in an ordered list. A position rule uses the term number, beginning at 1. A term-to-term rule starts with a known value and tells us how to obtain the next one. Write the input above each calculation to keep the rules separate.",
  ["Same operation, different inputs","Start at 2 and square each term. The next values are 4, 16 and 256. Squaring each position instead gives 1, 4, 9, 16. The matching second terms do not mean the rules agree."]);
ask("A power of the position","The value at position n is ~n^3+1~. Find the value at position 4.",steps,[1,3,1,3,1,0],65,
  "Use 4 as the input.","Cube 4 to obtain 64.","64 + 1 = 65.");
ask("Name the rule","A sequence begins at 11. Every new value is obtained by subtracting 4 from the previous value. Which kind of rule is this?",steps,[11,1,-4,3,2,0],"Term-to-term",
  "What number goes into the subtraction?","We subtract 4 from a value already found.","This is a term-to-term rule. The starting term is also required.",["Position-to-term","Term-to-term","A constant value"]);
ask("Find the position","A sequence starts at 11 and repeatedly subtracts 4. At what position does −5 occur?",steps,[11,1,-4,3,2,0],5,
  "Count jumps, then count terms.","It takes four jumps to move from 11 to −5.","The first term needs no jump, so the required position is 5.");
ask("Compare written rules","A sequence starts at 6 and increases by 5 each time. Which instruction gives its nth term directly?",steps,[6,1,5,4,2,0],"Multiply n by 5 and add 1",
  "Test the candidate at n = 1 and compare its step.","The required values start 6, 11, 16.","5n + 1 starts at 6 and increases by 5 whenever n increases by 1.",["Multiply n by 5 and add 6","Multiply n by 5 and add 1","Multiply the previous term by 5"]);
ask("Changing steps","A pattern begins 3, 8, 15, 24. Each step is two greater than the last. Find the next two terms in order.",steps,[3,1,5,4,3,1],[35,48],
  "Calculate the three visible differences.","The steps 5, 7 and 9 are followed by 11 and 13.","24 + 11 = 35, then 35 + 13 = 48.","ordered");
ask("Feed a value back","Start at 3. Double the previous term and subtract 1 each time. What is the fifth term?",feed,[3,2,1,-1,2],33,
  "Use each output as the next input.","The second, third and fourth terms are 5, 9 and 17.","The fifth is 2 × 17 − 1 = 33.");
ask("Build another layer","A cube at stage n has n unit blocks along every edge. Turn the model and separate the blocks. How many extra blocks are needed to grow from stage 3 to stage 4?",cube,[3,1,0,30,0],37,
  "Compare two complete cubes including their hidden blocks.","The smaller cube contains 3³ = 27 blocks. The larger needs 4³ = 64.","The extra 64 − 27 = 37 blocks form the new layer.");

section("Forward and backward",reader,22,[8,10,11,13,14,15,16,17,18],
  "Apply the operations in order to go forwards. To move back one place, undo the final operation first. A square can hide the sign of its input, so test all possible predecessors unless an additional condition selects one.",
  ["Choose a predecessor","The rule is square and add 2. An output of 18 means the previous square was 16. Either 4 or −4 works. If the original term had to be negative, only −4 remains."]);
ask("Step below zero","The first term is 9. Subtract 6 repeatedly. Give terms 3 and 4 in order.",steps,[9,1,-6,2,2,0],[-3,-9],
  "Do not stop when the values become negative.","Term 2 is 3 and term 3 is 3 − 6 = −3.","Subtract another 6 to give −9.","ordered");
ask("A fractional step","Start at ~5/2~ and add ~3/4~ each time. Give term 5 as a decimal.","s8StepStrip",[10,3,4,5,1,0],5.5,
  "Five terms need four changes.","The total added is 4 × 3/4 = 3.","The result is 2.5 + 3 = 5.5.");
ask("A repeating pair","Start at 7. Subtract the previous value from 10 each time. Find the tenth term.",feed,[7,-1,1,10,3],3,
  "Check what happens after two applications.","10 − 7 = 3 and 10 − 3 = 7.","Odd positions give 7 and even positions give 3.");
ask("Square then subtract","The first term is −2. Square each term and subtract 1 to get the next. Find the fourth term.",steps,[-2,2,-1,1,0,0],63,
  "Include the minus sign when squaring.","The second term is 4 − 1 = 3. The third is 9 − 1 = 8.","The fourth is 8² − 1 = 63.");
ask("Check an assumption","Using the rule square and subtract 1, a pupil claims every sequence eventually exceeds 10. Which start immediately gives a counterexample that cycles?",steps,[3,2,-1,1,0,0],"0",
  "Try inputs close to zero.","Starting at 0 gives −1 and then 0 again.","The pair repeats forever without exceeding 10. Starts 2 and 3 both pass 10.",["2","3","0"]);
ask("A cubing rule","Start at −1. Cube the previous value then add 3. Find the third term.",steps,[-1,3,3,1,0,0],11,
  "An odd power preserves a negative sign.","Term 2 is −1 + 3 = 2.","Term 3 is 2³ + 3 = 11.");
ask("Recover a starting term","A sequence triples the previous term and adds 4. Its second term is 25. Find the first.",feed,[1,3,1,4,2],7,
  "Subtract before dividing.","Remove 4 from 25 to recover 21.","21 ÷ 3 = 7. Check 3 × 7 + 4 = 25.");
ask("Two steps back","A rule halves the previous value and adds 3. Term 4 is 8. Find term 2.",feed,[4,1,2,3,2],14,
  "To reverse, subtract 3 and double.","Term 3 is 2(8 − 3) = 10.","Term 2 is 2(10 − 3) = 14. This leads back to 10, then 8.");
ask("The missing sign","A term is squared and then reduced by 5 to produce 44. Give all possible real values of the previous term.",back,[44,-5,2,0],[-7,7],
  "Restore the square by adding 5.","The previous term squared is 49.","Both −7 and 7 have square 49.");
ask("An odd power in reverse","A sequence cubes the previous term and adds 6. A term is −21. Find its real predecessor.",back,[-21,6,3,0],-3,
  "Remove the final addition first.","The cube was −27.","The only real cube root of −27 is −3.");
ask("An impossible predecessor","A rule squares a real term then adds 4. How many real predecessors can produce a next term of 2?",back,[2,4,2,0],0,
  "Subtract 4 to recover the supposed square.","The required square is −2.","A real square is non-negative. No real predecessor is possible.");

section("Design and improve a rule",reader,17,[19,20,21,22,23,24],
  "A short list can have several continuations. State the assumed rule before filling a gap. For a target, test a candidate, explain its success or failure and refine one part of the rule.",
  ["A target in four places","Start at 5 and reach 32 at term 4 with equal steps. The rise 27 is spread over three gaps. Add 9 each time to get 5, 14, 23, 32."]);
ask("Fill the middle","Consecutive terms follow the rule multiply by 2 and add 3. The first is 4 and the third is 25. Find the second term and check from both ends.",feed,[4,2,1,3,1],11,
  "Use one forward calculation and one reverse calculation.","From 4 we get 8 + 3 = 11.","From 25, undoing the rule gives (25 − 3)/2 = 11 as well.");
ask("Find the added constant","A rule doubles each term and adds a fixed number k. Two consecutive terms are 13 and 21. Find k.",feed,[13,2,1,0,2],-5,
  "Substitute the given pair.","2 × 13 + k = 21.","k = 21 − 26 = −5.");
ask("Join two positions","A sequence has a constant difference. Term 3 is 12 and term 8 is −8. Find term 5.","s8StepStrip",[12,-4,1,6,1,0],4,
  "Count the gaps from term 3 to term 8.","Five changes total −20, so each is −4.","Term 5 is two changes after 12, giving 12 − 8 = 4.");
ask("A missing quadratic step","A sequence starts at 4 and its first change is +3. Each successive change increases by 2. Which term follows 19 in this pattern?",steps,[4,1,3,4,3,1],28,
  "Write the changes above the gaps.","The successive terms are 4, 7, 12 and 19.","The next change is +9, giving 28.");
ask("Reach a target exactly","Starting at 2, reach 38 at term 5 by adding a fixed integer each time. Find the integer, then design a second route using a power.",steps,[2,1,1,5,2,0],9,
  "There are four jumps to term 5.","The fixed jump is (38 − 2)/4 = 9.","The route is 2, 11, 20, 29, 38. A different rule, square and add 3, reaches 52 from 7. Test and improve it to hit 38.");
ask("Improve a failed attempt","Start at 2. The rule square then add 3 produces 7, then 52. A partner proposes square and add a constant c each time, with second term 6. Find c, then use the rule to find term 3. Give c and term 3 in order.",steps,[2,2,3,3,0,0],[2,38],
  "First impose the second term.","4 + c = 6 requires c = 2.","The next term is 6² + 2 = 38. The improved rule reaches 38 in just two steps.","ordered");

section("Exit check",reader,6,[25,26,27],
  "Give the input to each calculation, and check any reverse step by going forwards.");
ask("Exit · Count the steps","A sequence has first term −6 and adds 8 each time. At what position does 42 occur?",steps,[-6,1,8,3,2,0],7,
  "Find how many steps make the required increase.","The increase is 48, which needs six steps.","Adding six steps to position 1 gives position 7.");
ask("Exit · Select a branch","The next term is obtained by squaring and adding 8. The output is 72 and the previous term was negative. Find that previous term.",back,[72,8,2,0],-8,
  "Undo the shift of 8.","The previous square was 64.","The possible values are ±8. The negative condition selects −8.");
ask("Exit · Specify a growth rule","The first three terms are 2, 6, 12. Assume the increase goes up by 2 each time. Give terms 4 and 5 in order.",steps,[2,1,4,3,3,0],[20,30],
  "Compare 6 − 2 with 12 − 6.","After changes 4 and 6, add 8 and then 10.","12 + 8 = 20 and 20 + 10 = 30.","ordered");

export const step9Deck=assemble(lowerLessons[223],groups,cards,{model:steps,seed:[2,2,0,3,0,0]},{
  hook:"Can two rules give the same second term but different third terms?",
  objective:"Generate linear and quadratic sequences, follow rules involving powers and recover missing terms when a rule can be reversed.",
  success:"I can distinguish a position from an input value, explain alternative predecessors and improve a rule by testing a target.",
  codes:"9As.01 · TWM.01, TWM.07, TWM.08",
  homework:"Start at 3 and reach 84. Design one rule with equal steps and another that uses a power. Exchange rules with a partner. Find a failed attempt, explain what happened and change one part to improve it.",
  examples,notes:[
    ["First term","A feedback rule also needs a starting value."],
    ["Position","There are n − 1 gaps before term n."],
    ["Quadratic","A fixed non-zero change in the first differences gives quadratic growth."],
    ["Reverse","A square may have two possible inputs. Check signs."],
    ["Improve","Test the rule on several terms, then change one feature at a time."]
  ]
});
