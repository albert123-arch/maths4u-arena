import {additionalLessons} from "./public-additional-lessons";
import type {AmGeneralTermModel} from "./public-am-general-term-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmGeneralTermModel>();
const trace="amPowerBalance",constant="amConstantSearch",signed="amLaurentWeight",missing="amMissingFactor",degree="amMissingPower";
const start=(...v:number[])=>[...v,0];

section("Track powers above and below the line",undefined,9,[1,3,5],
  "Assume ~x\\ne0~ throughout. Choosing ~x^p~ from one bracket adds p to the exponent. Choosing ~1/x^q=x^{-q}~ subtracts q. If r of the n choices are reciprocals, the net exponent is ~p(n-r)-qr~. Replacing a first choice by a second reduces the exponent by ~p+q~.",
  ["Count the two kinds of choice","In ~(x^2+1/x)^5~, choose the reciprocal twice. The other three brackets supply ~x^6~. The two reciprocals supply ~x^{-2}~, leaving ~x^4~. There are ~{}^5C_2=10~ possible pairs, so this term is ~10x^4~."]);
ask("Cancel common powers","Simplify ~x^6(1/x^2)^2~ to one power of x. Enter its exponent.",trace,start(5,2,2,2),2,
  "How many factors of x are in the denominator?","Squaring the reciprocal gives ~x^{-4}~. The numerator is ~x^6~.",
  "Add the signed exponents to get ~6-4=2~. The product is ~x^2~.");
ask("Identify a negative power","In ~(x+1/x^2)^5~, choose the second term three times. Enter the exponent supplied by the first choices, the signed exponent from the second choices, then their sum.",trace,start(5,1,2,3),[2,-6,-4],
  "Count the two unused brackets.","The first choices give ~x^2~. The second choices give ~(x^{-2})^3=x^{-6}~.",
  "The exponent is ~2-6=-4~. The variable part can also be written as ~1/x^4~.","ordered");
ask("Deduce the rule","For ~(x^3+1/x)^6~, which expression gives the power of x if r brackets supply the reciprocal?",trace,start(6,3,1,2),"~18-4r~",
  "Count the first choices as ~6-r~. Each gives three positive powers.","The first choices give exponent ~3(6-r)~. The reciprocal choices add ~-r~.",
  "Thus the net exponent is ~3(6-r)-r=18-4r~. Replacing one first choice costs four powers.",
  ["~18-r~","~18-3r~","~18-4r~","~18+4r~"]);
ask("Follow a pattern","Write the first four exponents of x in ~(x^2+1/x^3)^4~, in order as r increases from zero.",trace,start(4,2,3,3),[8,3,-2,-7],
  "Switching one factor loses two positive powers and adds three negative powers.","The exponent rule is ~2(4-r)-3r=8-5r~.",
  "Starting at 8 and subtracting 5 each time gives 8, 3, ~-2~, ~-7~. The last column after these is ~-12~.","ordered");
ask("Recover a column","In ~(x^2+1/x)^7~, the term involving ~x^{-1}~ uses how many reciprocal choices? Give that number and the coefficient.",trace,start(7,2,1,5),[5,21],
  "Set the exponent equal to negative one.","Solve ~2(7-r)-r=-1~, giving ~3r=15~ and ~r=5~.",
  "The coefficient is ~{}^7C_5=21~. Two copies of ~x^2~ and five of ~1/x~ leave ~1/x~.","ordered");

section("Find a term independent of x",undefined,11,[6,7,9,10],
  "A non-zero constant has power zero because ~x^0=1~. To find the term independent of x, set the net exponent equal to zero. Check that the solution for r is an integer from 0 to n inclusive. A fractional column cannot supply a term.",
  ["Look for an exact balance","For ~(x^2+1/x)^6~, solve ~12-3r=0~. Four reciprocal choices balance two first choices. The constant term is ~{}^6C_4=15~. For a fifth power the same rule gives ~r=10/3~, so no constant term occurs."]);
ask("Balance equal steps","Find the constant term in ~(x+1/x)^6~.",constant,start(6,1,1),20,
  "The two kinds of choice must occur equally often.","The exponent is ~6-2r~. Setting this equal to zero gives ~r=3~.",
  "Three first choices cancel three reciprocal choices. The constant term is ~{}^6C_3=20~.");
ask("Balance unequal steps","In ~(x+1/x^2)^9~, give the number of reciprocal choices producing a constant and then the constant term.",constant,start(9,1,2),[3,84],
  "One reciprocal choice cancels two first choices.","Solve ~9-r-2r=0~ to get ~r=3~. The six remaining brackets give ~x^6~.",
  "The reciprocal factors supply ~x^{-6}~. There are ~{}^9C_3=84~ selections, so the term is 84.","ordered");
ask("Reject a rounded answer","A learner uses the nearest integer to ~10/3~ as the column for a constant in ~(x^2+1/x)^5~. Enter the exponents at columns 3 and 4, then the constant coefficient.",constant,start(5,2,1),[1,-2,0],
  "Check both sides of the proposed balance.","The net exponent is ~10-3r~. It is 1 at ~r=3~ and ~-2~ at ~r=4~.",
  "The sequence skips zero. No constant term occurs, so its coefficient is 0.","ordered");
ask("Choose all possible powers","For which listed n does ~(x^3+1/x)^n~ have a non-zero constant term?",constant,start(8,3,1),"4|8",
  "Solve ~3(n-r)-r=0~ before testing the list.","The equation gives ~r=3n/4~. The reciprocal count is a whole number precisely when n is divisible by four.",
  "For 4 and 8 the counts are 3 and 6. None of 3, 6 or 9 yields an integer count.",["3","4","6","8","9"]);
ask("Use the general term","Find the term independent of x in ~(x^2+1/x^3)^{10}~.",constant,start(10,2,3),210,
  "Find r so the positive and negative exponents have equal size.","Solve ~2(10-r)=3r~, so ~r=4~. The first choices give ~x^{12}~ and the others give ~x^{-12}~.",
  "The variable factors cancel. The constant is ~{}^{10}C_4=210~.");

section("Keep the signed multipliers",undefined,11,[11,12,14,16],
  "In ~(ax^p+b/x^q)^n~ the term with r reciprocal choices has numerical factor ~{}^nC_r a^{n-r}b^r~ and variable factor ~x^{p(n-r)-qr}~. First solve for r using the exponent. Then raise both numerical factors, including their signs.",
  ["A negative constant","In ~(2x-3/x)^6~, the exponent ~6-2r~ is zero at ~r=3~. The constant is ~{}^6C_3\\times2^3\\times(-3)^3=20\\times8\\times(-27)=-4320~. The minus sign survives because there are three negative factors."]);
ask("Count the negative choices","Find the term independent of x in ~(x-2/x)^4~.",signed,start(4,1,1,1,-2,2),24,
  "Start by setting ~4-2r~ equal to zero.","Two choices must be reciprocal. The sign factor is positive since ~(-2)^2=4~.",
  "Multiply by ~{}^4C_2=6~. The constant term is ~6\\times4=24~.");
ask("Retain the first coefficient","In ~(3x^2-1/x)^6~, enter the reciprocal count for a constant, the powered first multiplier and the constant term.",signed,start(6,2,1,3,-1,4),[4,9,135],
  "The number of first choices is ~6-r~.","Solve ~12-3r=0~ to obtain ~r=4~. Two first choices give the numerical factor ~3^2=9~.",
  "The constant is ~{}^6C_4\\times9\\times(-1)^4=15\\times9=135~.","ordered");
ask("Check a sign prediction","Which term is independent of x in ~(2x-1/x^2)^3~?",signed,start(3,1,2,2,-1,1),"~-12~",
  "Find the number of reciprocal choices before assigning the sign.","The exponent is ~3-3r~, so exactly one negative reciprocal is needed.",
  "The two first choices give ~2^2~. In three positions the negative reciprocal gives a total of ~3\\times4\\times(-1)=-12~.",
  ["~12~","~-12~","~-6~","~0~"]);
ask("Target a reciprocal","For ~(x-2/x)^5~, find the coefficient of ~1/x^3~.",signed,start(5,1,1,1,-2,4),80,
  "Use exponent negative three instead of zero.","Solve ~5-2r=-3~ to get ~r=4~. One factor x cancels one of the four denominator factors.",
  "The coefficient is ~{}^5C_4(-2)^4=5\\times16=80~.");
ask("Recover a positive power","Find the coefficient of ~x^3~ in ~(2x^2-1/x)^6~.",signed,start(6,2,1,2,-1,3),-160,
  "Choose the column satisfying ~12-3r=3~.","The solution is ~r=3~. Three first choices give ~8x^6~ and three second choices give ~-1/x^3~.",
  "Each choice pattern gives ~-8x^3~. There are 20 patterns, so the coefficient is ~-160~.");
ask("Contrast the two signs","Give the constant terms of ~(2x+2/x)^6~ and ~(2x-2/x)^6~ in order.",signed,start(6,1,1,2,2,3),[1280,-1280],
  "Both have the same exponent rule. Compare the sign raised to the third power.","Both require ~r=3~. The first constant is ~20\\times2^3\\times2^3=1280~.",
  "For the second use ~(-2)^3=-8~. The magnitude stays the same and the constant is ~-1280~.","ordered");

section("Match a coefficient to find a multiplier",undefined,11,[17,18,20,21],
  "For ~(1+kx)^n~, the coefficient of ~x^r~ is ~{}^nC_r k^r~. Equate that number to the given coefficient and solve. An even power can leave two possible real values. Use any sign condition or a second coefficient to decide between them.",
  ["Use a second clue","In ~(1+kx)^6~ the coefficient of ~x^2~ is 135. Then ~15k^2=135~ gives ~k=3~ or ~k=-3~. If the coefficient of ~x~ is negative then ~6k<0~, so ~k=-3~. Its linear coefficient is ~-18~."]);
ask("Solve a linear clue","The coefficient of x in ~(1+kx)^8~ is ~-24~. Find k.",missing,start(8,1,1),-3,
  "A single x can come from any one of eight brackets.","Each of the eight choices contributes ~kx~. The coefficient equation is ~8k=-24~.",
  "Divide by eight to get ~k=-3~. Substituting gives ~8(-3)=-24~.");
ask("Keep both square roots","The coefficient of ~x^2~ in ~(1+kx)^5~ is 40. Give all possible real values of k.",missing,start(5,2,1),[-2,2],
  "First divide by the number of ways to choose two brackets.","There are ~{}^5C_2=10~ choices. Solve ~10k^2=40~ to obtain ~k^2=4~.",
  "Both ~k=-2~ and ~k=2~ work. Each gives ~10\\times4=40~.");
ask("Use an odd power","In ~(1+kx)^6~ the coefficient of ~x^3~ is ~-540~. Find the real number k.",missing,start(6,3,1),-3,
  "An odd power retains the sign of the multiplier.","Choose three x positions from six. Then ~20k^3=-540~, giving ~k^3=-27~.",
  "Taking the real cube root gives ~k=-3~. There is only one real solution.");
ask("Eliminate a candidate","In ~(1+kx)^7~ the coefficient of ~x^2~ is 84 and the coefficient of ~x^3~ is positive. Give k, then the cubic coefficient.",missing,start(7,2,-1),[2,280],
  "Use the square to find the magnitude. Use the cube to decide the sign.","Solve ~21k^2=84~ to get ~k=2~ or ~k=-2~. Since ~35k^3>0~, the positive solution is required.",
  "At ~k=2~ the cubic coefficient is ~35\\times8=280~.","ordered");
ask("Return to a reciprocal","The term independent of x in ~(x+k/x)^6~ is ~-160~. Find the real value of k.",signed,start(6,1,1,1,1,3),-2,
  "Find the balancing column first. It tells you the exponent on k.","Set ~6-2r=0~ to get ~r=3~. The constant term is ~20k^3~.",
  "Solving ~20k^3=-160~ gives ~k^3=-8~ and ~k=-2~. Three negative choices explain the sign.");

section("Recover a positive integer exponent",undefined,11,[22,23,25],
  "Treat n as an unknown positive integer. In ~(1+bx)^n~ the first two coefficients after the constant are ~nb~ and ~n(n-1)b^2/2~. The second formula counts unordered pairs of positions. Reject values outside the stated domain and verify the original coefficient.",
  ["A quadratic equation for n","If ~x^2~ has coefficient 60 in ~(1+2x)^n~, then ~2n(n-1)=60~. This gives ~(n-6)(n+5)=0~. The positive integer solution is 6. Check that ~{}^6C_2\\times4=60~."]);
ask("Recover n from the linear term","For a positive integer n the coefficient of x in ~(1-3x)^n~ is ~-21~. Find n.",degree,start(4,-3,1),7,
  "Choose the single bracket supplying ~-3x~.","There are n choices. The coefficient is ~-3n~, so ~-3n=-21~.",
  "Divide by ~-3~ to obtain ~n=7~. Seven copies of ~-3x~ give the required linear term.");
ask("Recover n from pairs","For a positive integer n the coefficient of ~x^2~ in ~(1+x)^n~ is 36. Find n.",degree,start(5,1,2),9,
  "Look for consecutive positive integers whose product is 72.","The equation ~n(n-1)/2=36~ gives ~n^2-n-72=0~.",
  "Factor as ~(n-9)(n+8)=0~. Only ~n=9~ qualifies, and ~9\\times8/2=36~.");
ask("A negative multiplier and a square","The coefficient of ~x^2~ in ~(1-2x)^n~ is 112 for a positive integer n. Find n.",degree,start(4,-2,2),8,
  "Keep the squared numerical multiplier in the equation.","The equation is ~4n(n-1)/2=112~. Divide by two to get ~n(n-1)=56~.",
  "The roots of ~(n-8)(n+7)=0~ are 8 and ~-7~. The exponent is 8, giving ~28\\times4=112~.");
ask("Test whether n exists","Can the coefficient of ~x^2~ in ~(1+x)^n~ be 25 for an integer ~n\\ge2~?",degree,start(7,1,2),"No, it lies between consecutive counts.",
  "Try n equal to seven and eight.","At seven the coefficient is ~7\\times6/2=21~. At eight it is ~8\\times7/2=28~.",
  "The pair count strictly increases, since each new bracket creates another pair with every earlier bracket. No integer n gives 25.",
  ["Yes, use n = 5.","Yes, use n = 7.","No, it lies between consecutive counts.","No, every pair count is even."]);
ask("Make two clues agree","The coefficient of x in ~(1+2x)^n~ is 12. Enter the positive integer n, then the coefficient of ~x^2~.",degree,start(3,2,1),[6,60],
  "Use the linear coefficient before counting pairs.","The equation ~2n=12~ gives ~n=6~.",
  "There are ~{}^6C_2=15~ pairs. Each contributes a multiplier ~2^2~, so the square coefficient is 60.","ordered");
ask("Count triples to recover n","For ~n\\ge3~ the coefficient of ~x^3~ in ~(1-x)^n~ is ~-56~. Find the integer n.",degree,start(5,-1,3),8,
  "One negative sign survives. Look for a triple count of 56.","The number of triples must be 56, so ~n(n-1)(n-2)=336~. The product ~8\\times7\\times6~ is 336.",
  "The product increases with n for ~n\\ge3~. Hence 8 is the only answer. The multiplier ~(-1)^3~ gives the required negative sign.");

section("Exit check",undefined,7,[28,29,30],
  "Identify what is missing. Solve for a column from the variable exponent, for a multiplier from a numerical coefficient, or for the positive integer power from a combination count. Substitute each answer to check its sign and domain.",
  ["Check the column before the multiplier","For ~(x^2+k/x)^3~ the exponent is ~6-3r~. A constant requires ~r=2~. If its value is 12 then ~3k^2=12~. Both 2 and ~-2~ work unless a further condition is given."]);
ask("Exit · find the constant","Find the number of reciprocal choices and the term independent of x in ~(2x-3/x^2)^6~.",signed,start(6,1,2,2,-3,2),[2,2160],
  "Set the exponent ~6-3r~ equal to zero.","Two reciprocal choices cancel four first choices. The two numerical factors are ~2^4=16~ and ~(-3)^2=9~.",
  "There are 15 pairs of positions. The constant term is ~15\\times16\\times9=2160~.","ordered");
ask("Exit · use a sign condition","For ~k<0~, the coefficient of ~x^2~ in ~(1+kx)^8~ is 252. Find k, then the linear coefficient.",missing,start(8,2,1),[-3,-24],
  "First solve the equation for the square of k.","The equation ~28k^2=252~ gives ~k^2=9~. Only ~k=-3~ satisfies the sign condition.",
  "The coefficient of x is ~8k=-24~. The square coefficient checks as ~28\\times9=252~.","ordered");
ask("Exit · find the exponent","The coefficient of ~x^2~ in ~(1+3x)^n~ is 405 for a positive integer n. Give n and the coefficient of x.",degree,start(6,3,2),[10,30],
  "Find the pair count by dividing the coefficient by nine.","The pair count is ~405/9=45~. Thus ~n(n-1)=90~, or ~(n-10)(n+9)=0~.",
  "The positive root is 10. The linear coefficient is ~3n=30~. The square coefficient is ~45\\times9=405~ as required.","ordered");

export const amGeneralTermDeck=assemble(additionalLessons[43],groups,cards,{model:trace,seed:start(5,2,1,2)},{
  hook:"How can a power of x disappear when every term inside the bracket contains x?",
  objective:"Use the general term to select constant and reciprocal powers, then work backwards from a coefficient to an unknown value.",
  success:"I can test whether a balancing column exists, keep the signs of its multipliers and reject impossible values of a parameter.",
  codes:"0606 · 12.2 · General terms and constant terms",
  homework:"For ~x\\ne0~, find the constant in ~(3x^2-2/x)^6~ and explain why ~(x^2+1/x)^7~ has none. Find both real values of k if ~x^2~ has coefficient 150 in ~(1+kx)^4~. Finally recover the positive integer n if ~x^2~ has coefficient 84 in ~(1-2x)^n~.",
  examples,notes:[
    ["Domain","Assume ~x\\ne0~ whenever a reciprocal of x occurs."],
    ["Exponent","For ~(ax^p+b/x^q)^n~ the exponent at column r is ~p(n-r)-qr~."],
    ["Constant","Set the exponent equal to zero. Check r is a whole number from 0 to n."],
    ["Coefficient","For a valid column use ~{}^nC_r a^{n-r}b^r~."],
    ["Unknowns","Check both signs for an even power. A positive integer exponent cannot be negative or fractional."]
  ]
});
