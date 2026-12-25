import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const priority="priority",rank="equalRank",frac="fractionBar",sign="signPower",flow="s9PowerBranches";
section("Which calculation happens first?",reader,11,[1,2],
  "Brackets and fraction bars group expressions. Within a group evaluate powers first, then multiplication and division from left to right, then addition and subtraction from left to right. These rules apply to numbers and to letters.",
  ["Move one pair of brackets","~15-3\\times4=15-12=3~. With brackets, ~(15-3)\\times4=12\\times4=48~. Check that the last operation has changed."]);
ask("Which part is multiplied?","Evaluate ~11+5\\times3~ and ~(11+5)\\times3~. Give the two results in order.",priority,[11,5,3,0],[26,48],
  "For each expression identify the final operation first.","The first is ~11+15=26~. The second starts with 16 in the brackets.","Multiply 16 by 3 to get 48.","ordered");
ask("Equal priority","Work out ~72\\div6\\times3~. The operations have equal priority.",rank,[72,6,3,0],36,
  "Proceed from left to right.","Divide 72 by 6 to get 12.","Multiply by 3 to get 36. Dividing by 18 instead would need brackets.");
section("Follow separate branches",reader,13,[3,4],
  "A fraction bar groups its whole numerator and its whole denominator. Two independent groups can be simplified in either order. Both must be ready before the final division.",
  ["A denominator first","In ~\\frac{14+16}{8-3}~, simplify the bottom to 5 and the top to 30. The quotient is 6. A zero denominator would make the expression undefined."]);
ask("Two branches of a fraction","Evaluate ~\\frac{18+24}{10-3}~.",frac,[18,24,10,3],6,
  "Write both parts in brackets when using a calculator.","The numerator is 42 and the denominator is 7.","The last step is ~42\\div7=6~.");
ask("Independent steps","In ~\\frac{20+16}{11-5}~, select every calculation that could be completed first without changing the expression.",frac,[20,16,11,5],"20 + 16|11 − 5",
  "Read the full extent of the fraction bar.","Adding the top pair and subtracting the bottom pair do not depend on each other.","Either group may come first. The fraction means ~36/6~.",["20 + 16","11 − 5","16 ÷ 11","20 − 5"]);
section("Sign or base?",reader,10,[5],
  "A minus sign outside a power is applied after the power. Brackets can make the negative sign part of the base. Use brackets when substituting a negative value for a variable.",
  ["Compare odd and even powers","~(-3)^2=9~ but ~-3^2=-9~. For cubes the signs agree because ~(-3)^3=-27~ and ~-3^3=-27~."]);
ask("A sign changes the result","Give the values of ~-6^2+8~ and ~(-6)^2+8~ in order.",sign,[6,2,8],[-28,44],
  "Underline the base of each power.","The first gives ~-36+8=-28~. The second squares a negative number.","The second value is ~36+8=44~.","ordered");
section("Replace each letter carefully",reader,20,[6,7],
  "In ~mx^2~ only x is squared. In ~(mx)^2~ the entire product is squared. In ~m(x+k)^2~ the addition inside the brackets must come before the power. Make a table of results for positive, negative and zero inputs.",
  ["Spot the changed base","At ~x=-2~, ~3x^2+1=3\\times4+1=13~ but ~(3x)^2+1=(-6)^2+1=37~. The brackets determine whether 3 is squared."]);
ask("Three paths","For ~x=-3~, evaluate ~2x^2+5~, ~(2x)^2+5~ and ~2(x+5)^2~ in order. Check the three paths one level at a time.",flow,[-3,2,5,2,0],[23,41,8],
  "Substitute (−3) and identify each base.","The first two paths end at ~2\\times9+5=23~ and ~(-6)^2+5=41~.","The third gives ~2(-3+5)^2=2\\times4=8~.","ordered");
ask("One agreement is not a rule","A learner says ~3x^2+4~ and ~(3x)^2+4~ are identical because both give 4 when ~x=0~. Which input values disprove the claim? Select all that work.",flow,[0,3,4,2,0],"−2|1|3",
  "Compare the two results for each non-zero input.","The expressions are ~3x^2+4~ and ~9x^2+4~. Their difference is ~6x^2~.",
  "The difference is zero only at zero. Every listed non-zero input is a counterexample.",["−2","0","1","3"]);
section("Exit check",reader,6,[8,9,10],"Before calculating, name the last operation and check the grouping of every power.");
ask("Exit · Two divisions","Evaluate ~96\\div8\\div2~.",rank,[96,8,2,4],6,
  "Both divisions have equal priority.","The first quotient is 12.","Then ~12\\div2=6~.");
ask("Exit · A fraction bar","Calculate ~\\frac{13+22}{9-4}~.",frac,[13,22,9,4],7,
  "Simplify the two groups separately.","The numerator is 35 and the denominator is 5.","The result is 7.");
ask("Exit · Substitute a negative value","Evaluate ~4x^3+7~ when ~x=-2~.",flow,[-2,4,7,3,0],-25,
  "The negative input is the whole base of the cube.","~(-2)^3=-8~, so the first term is −32.","Adding 7 gives −25.");
export const order9Deck=assemble(lowerLessons[183],groups,cards,{model:flow,seed:[2,3,1,2,0]},{
  hook:"Three calculations use the same input and the same numbers. How can moving one pair of brackets change both the sign and the size of a result?",
  objective:"Use the order of operations consistently with numbers, signed powers and algebraic substitutions.",
  success:"I can identify the last operation, evaluate independent groups, check a negative base and challenge a false identity.",
  codes:"9Ae.01",
  homework:"Write three expressions using x, a multiplier, a power and a constant. Change the grouping. Compare their values at −2, 0 and 2. Explain one agreement and one difference using the order of operations.",
  examples,notes:[
    ["Grouping","Simplify grouped parts first. A fraction bar groups both sides."],
    ["Priority","Powers precede products and quotients. Sums and differences follow."],
    ["Equal priority","Work from left to right when operations have the same rank."],
    ["Base","Use brackets for negative substitutions. Check which factors are raised to a power."],
    ["Counterexample","A single disagreement proves expressions are not identical."]
  ]
});
