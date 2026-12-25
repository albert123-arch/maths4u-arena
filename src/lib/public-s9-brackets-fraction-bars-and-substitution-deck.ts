import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const bar="s9FractionScope",multi="s9PowerBranches",equal="equalRank",priority="priority",power="signPower",sub="s8Substitute";
section("Brackets and fraction bars",reader,9,[1,2],
  "To check a solution, compare each new line with the line before it. Identify the first change that alters the value. Keep both parts of a fraction grouped when writing it on one line.",
  ["Check the first change","A line reads ~6+2\\times5=8\\times5=40~. The first equality is already false. The product is 10 and the value is 16. Adding brackets around the sum would create a different question."]);
ask("Find the first error","A learner writes ~20-4\\times3=16\\times3=48~. Which correction repairs the first step?",priority,[20,4,3,1],"Replace the product by 12 before subtracting.",
  "The multiplication is inside the term being subtracted.","The first line should become ~20-12~.","The correct result is 8. The final multiplication was a consequence of the earlier error.",["Replace the product by 12 before subtracting.","Change only the 48 to 12.","Divide 20 by 4 first."]);
ask("A calculator mistake","The fraction ~\\frac{8+24}{6-2}~ was entered as ~8+24\\div6-2~. Give the intended value and the value entered, in order.",bar,[8,24,6,2,1,0],[8,10],
  "Compare Group both with No brackets in the model.","The fraction gives ~32/4=8~. In the entry the only division is ~24/6=4~.","The entry gives ~8+4-2=10~.","ordered");
section("Move one boundary",reader,12,[3,4,5,6],
  "A visual fraction bar tells you exactly which terms are divided. For each version, predict the answer before switching the grouping in the model. Use the four numbers 12, 18, 6 and 3 in that order.",
  ["Only the denominator","~4+\\frac{12}{8-2}=4+12\\div6=6~. The 4 is outside the fraction."]);
ask("Two groups","Evaluate ~\\frac{12+18}{6-3}~.",bar,[12,18,6,3,1,0],10,
  "Compute both grouped parts.","The numerator is 30. The denominator is 3.","The result is ~30/3=10~.");
ask("Only the bottom","Evaluate ~12+\\frac{18}{6-3}~.",bar,[12,18,6,3,2,0],18,
  "The 12 stays outside.","The fraction is ~18/3=6~.","Add 12 to get 18.");
ask("Only the top","Evaluate ~\\frac{12+18}{6}-3~.",bar,[12,18,6,3,3,0],2,
  "Here the final subtraction lies outside the fraction.","Divide ~12+18=30~ by 6 to get 5.","Now subtract 3 to get 2.");
ask("Neither group","Evaluate ~12+\\frac{18}{6}-3~.",bar,[12,18,6,3,4,0],12,
  "The bar covers one number above and one below.","The fraction is 3.","The expression becomes ~12+3-3=12~.");
section("A power changes its base",reader,12,[7,8,9,10,11],
  "Substitute using brackets, then identify the base of each power. A coefficient next to a letter multiplies the value of the power unless the coefficient is inside its base.",
  ["Compare two products","At ~x=4~, ~3x^2=3\\times16=48~ while ~(3x)^2=12^2=144~. In the second expression 3 is squared too."]);
ask("Multiply after squaring","Calculate ~3x^2+2~ at ~x=3~.",multi,[3,3,2,2,0],29,
  "Only x is squared.","~3\\times9+2=27+2~.","The result is 29.");
ask("Square the product","Calculate ~(3x)^2+2~ at ~x=3~.",multi,[3,3,2,2,0],83,
  "The base includes the coefficient.","First compute ~3x=9~. Square to get 81.","Adding 2 gives 83.");
ask("Square the sum","Calculate ~3(x+2)^2~ at ~x=3~.",multi,[3,3,2,2,0],75,
  "Add before you square.","The grouped sum is 5. Its square is 25.","The result is ~3\\times25=75~.");
ask("Cube the variable","Calculate ~3x^3+2~ at ~x=3~.",multi,[3,3,2,3,0],83,
  "This time x is cubed.","~3^3=27~ and ~3\\times27=81~.","Adding 2 gives 83. One shared output need not mean two expressions agree for all x.");
ask("When division fails","Which input makes ~\\frac{12+x}{6-x}~ undefined?",bar,[12,4,6,4,1,0],6,
  "Check when the grouped denominator becomes zero.","Solve ~6-x=0~.","At ~x=6~ the numerator is 18 and division by zero is undefined.");
section("Substitution and comparison",reader,13,[12,13,14,15],
  "Test the same inputs in both expressions. Keep the sign with each substituted number. Look for conditions that make two formulas agree, and use a counterexample to test a claim of identity.",
  ["A negative input","For ~x=-4~, ~x^2=16~ but ~-x^2=-16~. The leading minus acts on the completed square."]);
ask("Compare at a positive input","Find ~2x^2-3~ and ~(2x)^2-3~ at ~x=4~, in order.",multi,[4,2,-3,2,0],[29,61],
  "Compare path A with path B.","The first is ~2\\times16-3=29~.","The second is ~8^2-3=61~.","ordered");
ask("Repeat at a negative input","Find ~2x^2-3~ and ~(2x)^2-3~ at ~x=-4~, in order.",multi,[-4,2,-3,2,0],[29,61],
  "Squaring either signed base gives a non-negative result.","~2(-4)^2-3=32-3=29~.","~(-8)^2-3=64-3=61~. Both values match the positive-input results.","ordered");
ask("A linear term changes sign","Calculate ~x^2+5x-6~ at ~x=-3~.",sub,[-3,1,2,5,-6,0],-12,
  "Evaluate the squared and linear terms separately.","The three terms are 9, −15 and −6.","Combine to get −12.");
ask("Reverse the input","Calculate ~x^2+5x-6~ at ~x=3~. By how much is it greater than the result at ~x=-3~? Give the value at 3, then the increase.",sub,[3,1,2,5,-6,0],[18,30],
  "The squared and constant terms stay unchanged.","At 3 the value is ~9+15-6=18~. At −3 the value is −12.","The increase is ~18-(-12)=30~.","ordered");
section("Write a challenge",reader,8,[16,17],
  "Write an expression, then design a second one that looks similar but changes the order. Test both with a negative input. In your answer key, show where the two routes separate.",
  ["A challenge in reverse","To reach 17 at ~x=-3~, try ~2x^2-1~. Changing it to ~(2x)^2-1~ gives 35. Explain why the larger base changes the result."]);
ask("A power of a negative","Enter the results of ~-5^2+4~ and ~(-5)^2+4~ in order.",power,[5,2,4],[-21,29],
  "Mark the base in each expression.","The leading minus in the first expression gives ~-25+4~.","The second expression gives ~25+4~. The answers are −21 and 29.","ordered");
ask("Construct a target","Choose every expression giving 20 at ~x=-3~. Then write a different expression of your own for that target.",multi,[-3,2,2,2,0],"~2x^2+2~|~(x-1)^2+4~",
  "Replace each x by (−3).","~2\\times9+2=20~ and ~(-4)^2+4=20~. The other two give 38 and 2.",
  "For another example, ~x^2+11~ also gives 20.",["~2x^2+2~","~(2x)^2+2~","~(x-1)^2+4~","~2(x+2)^2~"]);
section("Exit check",reader,6,[18,19,20],"Identify both grouped quantities, check the denominator and read each power from its base.");
ask("Exit · A fraction","Evaluate ~\\frac{9+15}{8-2}~.",bar,[9,15,8,2,1,0],4,
  "Give the two groups priority.","The top is 24 and the bottom is 6.","The quotient is 4.");
ask("Exit · Same priority","Evaluate ~42-9+4~.",equal,[42,9,4,1],37,
  "Use left to right at this level.","Subtracting gives 33.","Add 4 to obtain 37.");
ask("Exit · Cube and subtract","Evaluate ~2(x-1)^3~ at ~x=-2~.",multi,[-2,2,-1,3,0],-54,
  "Complete the bracket first.","The cube of −3 is −27.","Multiply by 2 to get −54.");
export const bracketsBars9Deck=assemble(lowerLessons[184],groups,cards,{model:bar,seed:[8,24,6,2,1,0]},{
  hook:"With exactly the same four numbers, how many different answers can you make by changing only the reach of the fraction bar?",
  objective:"Diagnose a first error, translate fraction bars into brackets and compare expressions at signed inputs.",
  success:"I can predict the final operation, check a zero denominator and construct two expressions that agree at one input but differ at another.",
  codes:"9Ae.01",
  homework:"Create an expression containing a fraction, a square and x that is defined at −2 but undefined at 3. Evaluate it at −2. Give a second version by moving one pair of brackets and explain the difference.",
  examples,notes:[
    ["Diagnose","Locate the first equality that changes the value."],
    ["Fraction bar","Group the whole numerator and denominator. Exclude any zero denominator."],
    ["Substitute","Put brackets around a signed value before applying powers."],
    ["Compare","Test a second input before generalising from an apparent match."]
  ]
});
