import {additionalLessons} from "./public-additional-lessons";
import type {AmLogIntegralsModel} from "./public-am-log-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLogIntegralsModel>();
const branch="amLogBranch",factor="amLogFactor",interval="amLogInterval",fit="amLogFit",mix="amLogMixIntegral";
const start=(...v:number[])=>[...v,0];

section("Explain the missing exponent",undefined,10,[1,2,4],
  "The ordinary power rule would divide by zero at exponent −1. Instead use ~\\int\\frac1x\\,\\mathrm dx=\\ln\\lvert x\\rvert+C~ on an interval excluding zero. For positive x this is ~\\ln x+C~. For negative x it is ~\\ln(-x)+C~. Each side has its own constant. A branch here means the part of the graph on one such interval.",
  ["The negative side","At negative inputs the argument of ~\\ln(-x)~ is positive. Its derivative is ~(-1)/(-x)=1/x~. Therefore the gradient at −5 is ~-1/5~, although the logarithm is evaluated at positive 5."]);
ask("Choose an antiderivative on the left","For ~x<0~, which expression gives the full family of antiderivatives of ~1/x~?",branch,start(-2,0,0),"~\\ln(-x)+C~",
  "The logarithm needs a positive argument.","For negative x, the input ~-x~ is positive. Its derivative is −1.",
  "Differentiating ~\\ln(-x)+C~ gives ~(-1)/(-x)=1/x~. The family is real throughout the required interval.",
  ["~\\ln x+C~","~\\ln(-x)+C~","~-\\ln(-x)+C~"]);
ask("Check two opposite inputs","A function has derivative ~1/x~ wherever ~x\\ne0~. Give the gradients at −2 and 2 in order.",branch,start(-4,1,-1),["-1/2","1/2"],
  "The absolute value is inside the antiderivative. Use the signed input for the gradient.","At −2 the reciprocal is ~-1/2~.",
  "At 2 it is ~1/2~. Shifting either branch vertically leaves both gradients unchanged.","ordered");
ask("Use a right-hand point","On ~x>0~, a function has derivative ~1/x~ and passes through ~(1,3)~. Find C in ~F(x)=\\ln x+C~.",branch,start(2,0,0),3,
  "The natural logarithm of 1 is zero.","Substituting the point gives ~3=\\ln1+C~.",
  "Since ~\\ln1=0~, the constant is 3. Only the right branch is specified.");
ask("Allow different constants","Suppose ~F'(x)=1/x~ for every non-zero x and ~F(1)=2~. Which listed values could ~F(-1)~ have? Select all that are possible.",branch,start(-2,-3,2),"−3|0|2",
  "Keep the right constant fixed while changing the left.","The point at 1 determines only the constant on the positive interval. On the left, ~F(-1)=\\ln1+C_{L}=C_{L}~.",
  "Any real left constant works. All three listed numbers are possible.",
  ["−3","0","2","No real value is possible."]);
ask("Separate a height from a slope","Let ~F(x)=\\ln\\lvert x\\rvert-4~ for negative x. At −1 give the height and gradient, in order.",branch,start(-2,-4,0),[-4,-1],
  "Use a positive argument for the logarithm and a signed input for the reciprocal.","The height is ~\\ln1-4=-4~.",
  "The derivative is ~1/x~, so the slope at −1 is −1.","ordered");

section("Undo the inner multiplier",undefined,12,[6,7,8,11],
  "For ~a\\ne0~, differentiating ~\\ln\\lvert ax+b\\rvert~ gives ~a/(ax+b)~. Hence the integral of ~k/(ax+b)~ is ~\\frac{k}{a}\\ln\\lvert ax+b\\rvert+C~ on either side of ~x=-b/a~. Divide by the signed coefficient a. Verify your answer by multiplying back.",
  ["A falling denominator","Integrate ~10/(7-5x)~. The derivative of the denominator is −5. Therefore the coefficient is ~10/(-5)=-2~. The family ~-2\\ln\\lvert7-5x\\rvert+C~ differentiates to the requested fraction wherever ~x\\ne7/5~."]);
ask("Supply a missing half","Write an antiderivative of ~1/(2x+1)~ as ~A\\ln\\lvert2x+1\\rvert+C~. Find A.",factor,start(2,1),"1/2",
  "Differentiate the proposed expression.","The derivative is ~2A/(2x+1)~ because the inner derivative is 2.",
  "Match numerators. We need ~2A=1~, so ~A=1/2~.");
ask("Give the multiplier and the excluded value","For ~9/(3x-6)~, give the coefficient of ~\\ln\\lvert3x-6\\rvert~ in the integral, then the excluded input.",factor,start(3,2),[3,2],
  "One calculation uses the derivative of the denominator. The other solves for its zero.","Divide 9 by the inner derivative 3 to obtain the coefficient 3.",
  "The denominator vanishes at ~x=2~. The family is ~3\\ln\\lvert3x-6\\rvert+C~ on each permitted interval.","ordered");
ask("Reverse the sign of the multiplier","Find A if ~A\\ln\\lvert5-2x\\rvert+C~ has derivative ~8/(5-2x)~.",factor,start(8,3),-4,
  "The derivative of the denominator is negative.","The numerator after differentiation is ~-2A~.",
  "Solve ~-2A=8~. This gives ~A=-4~, valid on intervals excluding ~5/2~.");
ask("Check a negative numerator","For ~\\int\\frac{-15}{5x+3}\\,\\mathrm dx~, find the coefficient of the logarithm.",factor,start(-5,4),-3,
  "The denominator has a positive inner derivative.","The required coefficient is ~-15/5=-3~.",
  "Differentiating ~-3\\ln\\lvert5x+3\\rvert+C~ gives numerator ~(-3)(5)=-15~.");
ask("Use two negative signs","Integrate ~-6/(7-3x)~ on an interval where it is defined. Give the multiplier of ~\\ln\\lvert7-3x\\rvert~.",factor,start(-6,5),2,
  "Match the product of the multiplier and the inner derivative to −6.","The derivative of ~7-3x~ is −3.",
  "The factor is ~-6/(-3)=2~. The family is ~2\\ln\\lvert7-3x\\rvert+C~.");
ask("Avoid differentiating the numerator","Which expression gives the full family for ~\\int 3/(6x-1)\\,\\mathrm dx~ on ~x>1/6~?",factor,start(6,6),"~\\tfrac12\\ln(6x-1)+C~",
  "The domain makes the argument positive, so the absolute value can be omitted here.","If the coefficient is A, differentiating produces numerator ~6A~.",
  "Set ~6A=3~ to obtain ~1/2~. Include the constant for the full family.",
  ["~3\\ln(6x-1)+C~","~\\tfrac12\\ln(6x-1)+C~","~\\tfrac12\\ln(6x-1)~"]);

section("Stay on one continuous interval",undefined,10,[12,13,15],
  "Before comparing two heights, locate the input that makes the denominator zero. A single constant cancels only within one branch. When both inputs are on the same side, use ~\\ln u-\\ln v=\\ln(u/v)~ for positive u and v. Take absolute values of the two denominator readings before forming their ratio.",
  ["Two negative readings","Let ~F'(x)=1/(x-4)~ on ~x<4~. From 1 to 3 the denominator changes from −3 to −1. Thus ~F(3)-F(1)=\\ln1-\\ln3=-\\ln3~. The negative gradient agrees with the decrease."]);
ask("Compare heights on the left","If ~F'(x)=1/x~ on ~x<0~, find the coefficient of ~\\ln2~ in ~F(-1)-F(-4)~.",interval,start(-2,1,-8),-2,
  "Use absolute values before taking the two logarithms.","The change is ~\\ln1-\\ln4=-\\ln4~.",
  "Since ~\\ln4=2\\ln2~, the requested coefficient is −2. Both inputs are negative.");
ask("Check a hidden break","A function has derivative ~2/(x-2)~ wherever defined. Is ~F(4)-F(0)~ fixed by that derivative alone?",interval,start(8,2,0),"No. The inputs are on different branches.",
  "Test the values between the two endpoints.","The input 2 makes the denominator zero. It separates 0 and 4 into different intervals.",
  "The logarithmic terms have equal heights at the two inputs, but the constants need not agree. The change cannot be inferred.",
  ["Yes. The change must be zero.","No. The inputs are on different branches.","Yes. The change must be 4."]);
ask("Exclude an endpoint","For a logarithmic antiderivative of ~3/(2x+1)~, which input must be excluded? Give its exact value.",interval,start(-1,3,2),"-1/2",
  "An interval cannot include a zero denominator even at its end.","The equation ~2x+1=0~ gives ~x=-1/2~.",
  "The logarithm would have argument zero there, so this endpoint is excluded.");
ask("Compare two points before a break","On ~x<3~, let ~F'(x)=4/(6-2x)~. Find the coefficient of ~\\ln2~ in ~F(2)-F(1)~.",interval,start(4,4,2),2,
  "Keep the negative multiplier outside the log difference.","Use ~F(x)=-2\\ln(6-2x)+C~. At 2 the argument is 2 and at 1 it is 4.",
  "The difference is ~-2(\\ln2-\\ln4)=2\\ln2~. The coefficient is 2.");
ask("Reverse the journey","For ~F'(x)=-2/(x+1)~ on ~x>-1~, give the coefficient of ~\\ln2~ in ~F(0)-F(3)~.",interval,start(0,5,6),4,
  "The end input is smaller than the start.","Here ~F(x)=-2\\ln(x+1)+C~. Use the end value before the start value.",
  "The change is ~-2(\\ln1-\\ln4)=4\\ln2~. The negative derivative gives an increase when moving left.");

section("Fit a logarithmic curve",undefined,11,[17,18,19,20],
  "Use the given point to find the constant on its interval. A point where the denominator has magnitude 1 is helpful because ~\\ln1=0~. Keep logarithms exact until the end. Use rational numbers for the constant part and the multiplier in each answer. The two bars show heights on the same branch as C changes.",
  ["Fix the starting height","If ~F'(x)=5/(x+3)~ and ~F(-2)=7~, use ~F(x)=5\\ln(x+3)+C~ for ~x>-3~. The given argument is 1, so ~C=7~. At −1 the height is ~7+5\\ln2~."]);
ask("Read off a constant","On ~x>0~, suppose ~F'(x)=3/x~ and ~F(1)=4~. Write ~F(2)=a+b\\ln2~. Give the constant part then the logarithm multiplier.",fit,start(0,1),[4,3],
  "Fit the first point before evaluating at 2.","The family is ~3\\ln x+C~. At 1 the log vanishes, so ~C=4~.",
  "Hence ~F(2)=4+3\\ln2~. The two numbers are 4 and 3.","ordered");
ask("Fit a left branch","Given ~F'(x)=2/x~ and ~F(-1)=-3~ on ~x<0~, express ~F(-4)~ as a constant plus a multiple of ~\\ln2~. Give both numbers in that order.",fit,start(1,2),[-3,4],
  "Use a positive log argument on the negative interval.","The family is ~2\\ln(-x)+C~. At −1 the condition gives ~C=-3~.",
  "At −4 the log term is ~2\\ln4=4\\ln2~. The height is ~-3+4\\ln2~.","ordered");
ask("Fit a scaled denominator","For ~x>1/2~, let ~F'(x)=6/(2x-1)~ and ~F(1)=2~. Select the exact height at 2.",fit,start(0,3),"~2+3\\ln3~",
  "The coefficient 6 needs dividing by the inner derivative.","Integration gives ~3\\ln(2x-1)+C~. At 1 the argument is 1, giving ~C=2~.",
  "At 2 the argument is 3. The height is ~2+3\\ln3~.",
  ["~2+6\\ln3~","~2+3\\ln3~","~3+2\\ln2~"]);
ask("Move away from a decreasing denominator","Let ~F'(x)=4/(5-2x)~ and ~F(2)=5~ on ~x<5/2~. Write ~F(1)~ as a constant plus a multiple of ~\\ln3~. Give the two numbers in order.",fit,start(-2,4),[5,-2],
  "Evaluate both denominator readings first.","The family is ~-2\\ln(5-2x)+C~. The argument at 2 is 1, so ~C=5~.",
  "At 1 the argument is 3, giving ~F(1)=5-2\\ln3~.","ordered");
ask("Keep the log argument positive","For ~x<-2~, ~F'(x)=-3/(x+2)~ and ~F(-3)=1~. Give the coefficient of ~\\ln2~ in ~F(-4)~.",fit,start(3,5),-3,
  "Use the magnitude of a negative denominator.","The family is ~-3\\ln\\lvert x+2\\rvert+C~. The given point gives ~C=1~.",
  "At −4 the magnitude of the denominator is 2. Therefore ~F(-4)=1-3\\ln2~.");

section("Separate power and logarithm terms",undefined,11,[22,24,25,26],
  "Expand or divide first when appropriate. Use the logarithm only for the reciprocal of a linear expression. Other powers can still need the ordinary power rule. Check the sum by differentiating on an allowed interval.",
  ["Split the numerator","For ~x>0~, ~\\frac{4x^2-3}{x}=4x-3/x~. Integrating gives ~2x^2-3\\ln x+C~. Differentiation restores both terms."]);
ask("Combine a linear and a reciprocal term","For positive x integrate ~2x+3/x~. Give the coefficients of ~x^2~ and ~\\ln x~ in order.",mix,start(2,1,0),[1,3],
  "Identify the term with exponent −1.","The term ~2x~ gives ~x^2~. The term ~3/x~ gives ~3\\ln x~.",
  "The result is ~x^2+3\\ln x+C~. The coefficients are 1 and 3.","ordered");
ask("Divide by the single denominator","For ~x>0~, find the coefficients of x and ~\\ln x~ in the integral of ~(6x+5)/x~. Give them in order.",mix,start(4,2,0),[6,5],
  "Split the numerator into two terms.","We have ~(6x+5)/x=6+5/x~.",
  "Integrating gives ~6x+5\\ln x+C~. Both coefficients are positive.","ordered");
ask("Isolate a constant remainder","For ~x>-3/2~, integrate ~(4x+7)/(2x+3)~. Give the coefficient of x and then the coefficient of ~\\ln(2x+3)~.",mix,start(2,3,0),[2,"1/2"],
  "Subtract twice the denominator from the numerator.","Write ~4x+7=2(2x+3)+1~. The expression becomes ~2+1/(2x+3)~.",
  "The integral is ~2x+\\tfrac12\\ln(2x+3)+C~ since the inner derivative is 2.","ordered");
ask("Choose two different rules","On ~x>0~, ~F'(x)=1/x-2/x^3~ and ~F(1)=4~. Find the constant C in ~F(x)=\\ln x+x^{-2}+C~.",mix,start(2,4,0),3,
  "Verify each term and then substitute 1.","The derivatives of ~\\ln x~ and ~x^{-2}~ are ~1/x~ and ~-2/x^3~ respectively.",
  "The point condition gives ~0+1+C=4~, so ~C=3~.");
ask("Distinguish valid families","On ~x>1/2~, select all families of antiderivatives of ~3x^2-4/(2x-1)~. Each C is arbitrary.",mix,start(3,5,1),"~x^3-2\\ln(2x-1)+C~|~x^3-2\\ln(4x-2)+C~",
  "Check whether multiplying the positive log argument by a constant affects the derivative.","The first log term differentiates to ~-4/(2x-1)~. Also ~\\ln(4x-2)=\\ln2+\\ln(2x-1)~.",
  "The extra constant is absorbed into C. Both families with multiplier −2 work. The multiplier −4 would double the reciprocal contribution.",
  ["~x^3-2\\ln(2x-1)+C~","~x^3-4\\ln(2x-1)+C~","~x^3-2\\ln(4x-2)+C~"]);
ask("Divide with a negative leading term","For ~x>1~, integrate ~(5-3x)/(x-1)~. Give the coefficients of x and ~\\ln(x-1)~ in order.",mix,start(4,6,0),[-3,2],
  "Write the numerator as a multiple of the denominator plus a remainder.","Use ~5-3x=-3(x-1)+2~. Dividing gives ~-3+2/(x-1)~.",
  "The result is ~-3x+2\\ln(x-1)+C~, so the two numbers are −3 and 2.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Check the signed inner derivative, the zero of the denominator and the branch containing the given input. State an arbitrary constant when giving the whole family.",
  ["Two checks","For ~2/(3x+6)~, divide by 3 and exclude −2. The result ~\\tfrac23\\ln\\lvert3x+6\\rvert+C~ gives numerator 2 on differentiation."]);
ask("Keep an exact multiplier","For ~7/(4x-3)~, find the multiplier of the logarithm in its integral and the excluded input, in order.",factor,start(4,7),["7/4","3/4"],
  "Use the same linear expression for the two checks.","The coefficient of ~\\ln\\lvert4x-3\\rvert~ is ~7/4~ because the inner derivative is 4.",
  "Solve ~4x-3=0~ to exclude ~3/4~. Use a separate constant on each interval.","ordered");
ask("Check a logarithmic difference","For ~F'(x)=6/(3x-3)~ on ~x>1~, find the coefficient of ~\\ln2~ in ~F(5)-F(2)~.",interval,start(10,6,4),4,
  "Both denominator readings are positive.","The family is ~2\\ln(3x-3)+C~. The two arguments are 12 and 3.",
  "The difference is ~2\\ln(12/3)=2\\ln4=4\\ln2~.");
ask("Fit the final point","For ~x>2~, ~F'(x)=5/(x-2)~ and ~F(3)=-2~. Express ~F(4)~ as an integer plus an integer multiple of ~\\ln2~. Give those numbers in order.",fit,start(0,6),[-2,5],
  "The given input makes the denominator equal to 1.","The family is ~5\\ln(x-2)+C~. At 3 we have ~C=-2~.",
  "At 4 the logarithm has argument 2, giving ~-2+5\\ln2~.","ordered");

export const amLogIntegralsDeck=assemble(additionalLessons[105],groups,cards,{model:branch,seed:start(-4,0,0)},{
  hook:"The gradient is 1/x on both sides of zero. Does knowing one height fix the curve on both sides?",
  objective:"Integrate reciprocals of linear expressions, preserve valid intervals and use exact logarithms to recover heights.",
  success:"I can check the multiplier by differentiation, justify the absolute value and recognise when two constants are independent.",
  codes:"0606 · 14.11 and 14.12 · Logarithmic integrals",
  homework:"Integrate ~-5/(2x+4)~ on each permitted interval. Find the member with ~F'(x)=4/(x-3)~ and ~F(4)=2~ on ~x>3~. For ~x>0~, integrate ~(3x^2+7)/x~.",
  examples,notes:[
    ["Exception","The exponent −1 leads to a logarithm."],
    ["Multiplier","Divide by the signed derivative of the linear denominator."],
    ["Domain","The logarithm takes the magnitude of a non-zero denominator."],
    ["Intervals","Different branches can carry different constants."],
    ["Check","Differentiate the proposed result on its own interval."]
  ]
});
