import {additionalLessons} from "./public-additional-lessons";
import type {AmIntegratingPowersModel} from "./public-am-integrating-powers-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmIntegratingPowersModel>();
const index="amRaiseIndex",split="amSplitIntegral",inverse="amNegativeIntegral",roots="amRadicalIntegral",simplify="amSimplifyIntegral";
const start=(...v:number[])=>[...v,0];

section("Divide by the new power",undefined,9,[1,4,5],
  "On an interval where the powers are defined, ~\\int ax^n\\,\\mathrm dx=\\frac{a}{n+1}x^{n+1}+C~ for ~n\\ne-1~. Increase the exponent before dividing. Differentiation brings the new power down and cancels the division. C is an arbitrary constant.",
  ["Check a fifth power","To integrate ~15x^4~, raise 4 to 5 and divide 15 by 5. This gives ~3x^5+C~. Differentiation gives ~3(5)x^4=15x^4~, as required."]);
ask("Track both changes","Write ~\\int 6x^2\\,\\mathrm dx=Ax^p+C~. Give A and then p.",index,start(2,6),[2,3],
  "Find p before you divide.","The power rises by one, so ~p=2+1=3~.",
  "The new coefficient is ~6/3=2~. The family is ~2x^3+C~.","ordered");
ask("Leave a fraction exact","Find the coefficient of ~x^4~ in an antiderivative of ~7x^3~.",index,start(3,7),"7/4",
  "The divisor comes from the power in the answer.","The new exponent is 4, so the integral is ~\\tfrac74 x^4+C~.",
  "The coefficient is ~7/4~. Multiplying it by 4 in differentiation recovers 7.");
ask("Integrate a signed constant","Which family has derivative −8 for every real input?",index,start(0,-8),"~-8x+C~",
  "A non-zero constant can be viewed as a multiple of the zeroth power.","The new exponent is 1, so division by the new power leaves the coefficient −8.",
  "The family is ~-8x+C~. Its derivative is the constant −8.",
  ["~-8+C~","~-8x+C~","~-4x^2+C~"]);
ask("Diagnose a coefficient error","A student gives ~-6x^5+C~ for ~\\int -6x^4\\,\\mathrm dx~. Give the coefficient of ~x^4~ in the derivative of the proposal, then the corrected coefficient of ~x^5~.",index,start(4,-6),[-30,"-6/5"],
  "Differentiate the proposed fifth power before correcting it.","The proposed derivative is ~-30x^4~ because the coefficient is multiplied by 5.",
  "To obtain −6 instead, the integral needs coefficient ~-6/5~. The corrected result is ~-\\tfrac65x^5+C~.","ordered");
ask("Find the exceptional exponent","For which value of n does the power rule for ~\\int 3x^n\\,\\mathrm dx~ demand division by zero?",index,start(-1,3),-1,
  "Use the denominator in the integration rule.","The denominator is ~n+1~. It vanishes at ~n=-1~.",
  "An antiderivative still exists away from zero. For this case ~3\\ln\\lvert x\\rvert+C~ differentiates to ~3/x~.");

section("Combine terms into one family",undefined,10,[6,7,9],
  "Integrate a sum or difference term by term. Keep each sign attached to its coefficient. Write one arbitrary constant for the whole result, since adding several arbitrary constants produces a single constant. In the model, set C to zero first and predict the signed bars.",
  ["Three different powers","For ~\\int(10x^4-9x^2+6)\\,\\mathrm dx~, the separate contributions are ~2x^5~, ~-3x^3~ and ~6x~. The answer is ~2x^5-3x^3+6x+C~. Every term returns under differentiation."]);
ask("Match three coefficients","For ~\\int(8x^3-6x+5)\\,\\mathrm dx~, give the coefficients of ~x^4~, ~x^2~ and x in that order.",split,start(2,1,0),[2,-3,5],
  "The constant 5 in the integrand produces a linear term.","Divide 8 by 4 and −6 by 2. The last coefficient is ~5/1~.",
  "This gives ~2x^4-3x^2+5x+C~. The coefficients are 2, −3 and 5.","ordered");
ask("Identify the whole family","Which option represents all antiderivatives of ~3x^2+2x-4~ on the real line?",split,start(2,2,3),"~x^3+x^2-4x+C~",
  "Check both the derivative and whether the vertical shift is free.","Term by term the result is ~x^3+x^2-4x+C~.",
  "Differentiation gives the original three terms. A single fixed constant selects only one member.",
  ["~x^3+x^2-4x+3~","~x^3+2x^2-4x+C~","~x^3+x^2-4x+C~"]);
ask("Compute a fractional height","Let ~F'(x)=-9x^2+5x-7~ and ~F(0)=0~. Find ~F(1)~.",split,start(2,3,0),"-15/2",
  "The condition at zero removes the additive constant.","The family is ~-3x^3+\\tfrac52x^2-7x+C~. The condition gives ~C=0~.",
  "At 1 the height is ~-3+5/2-7=-15/2~.");
ask("Keep the middle sign","For ~F'(x)=6x^5-4x^3+x~ with ~F(0)=2~, give the coefficient of ~x^4~ in F, then the height ~F(-1)~.",split,start(-2,4,2),[-1,"5/2"],
  "Each new exponent is even.","Integration gives ~F(x)=x^6-x^4+x^2/2+C~. At zero the condition gives ~C=2~.",
  "The coefficient is −1. At −1 the height is ~1-1+1/2+2=5/2~.","ordered");
ask("Recover a missing constant","Let ~F'(x)=5x^4-2x+3~ and ~F(1)=7~. Find the value of the arbitrary constant in ~F(x)=x^5-x^2+3x+C~.",split,start(2,5,0),4,
  "Use the sum of the first three bars at 1.","The coefficient of each power is correct because differentiating gives ~5x^4-2x+3~.",
  "Substitution gives ~1-1+3+C=7~, so ~C=4~.");

section("Reverse negative powers",undefined,11,[11,12,13,15],
  "Write a denominator as a negative power. For example, the exponent −3 increases to −2. Dividing by a negative new exponent reverses the coefficient sign. Work on an interval that excludes zero and keep the logarithmic exception separate.",
  ["A negative divided by a negative","For ~x>0~, integrate ~-10/x^3~. Use ~n=-3~ so ~n+1=-2~. The result is ~5x^{-2}+C~. Differentiation gives ~-10x^{-3}~."]);
ask("Recover an inverse first power","For ~x>0~, write ~\\int 6/x^2\\,\\mathrm dx=Ax^p+C~. Give A then p.",inverse,start(2,1,0),[-6,-1],
  "Write the given term as ~6x^{-2}~.","The exponent changes from −2 to −1. Divide 6 by −1 to get −6.",
  "Hence the family is ~-6x^{-1}+C~. Its derivative is ~6x^{-2}~.","ordered");
ask("Work on the negative side","On ~x<0~, let ~F'(x)=-8/x^3~ and ~F(-1)=4~. Find ~F(-2)~.",inverse,start(-4,2,0),1,
  "Choose a constant on the interval containing both inputs.","Integration gives ~4x^{-2}+C~. The given condition implies ~4+C=4~, so ~C=0~.",
  "Now ~F(-2)=4/(-2)^2=1~. Both inputs are in the same interval.");
ask("Divide by a negative odd number","Find the coefficient of ~x^{-3}~ in an antiderivative of ~5x^{-4}~ on a positive interval.",inverse,start(3,3,0),"-5/3",
  "The exponent in the answer is the divisor.","Increase −4 to −3, then divide the original coefficient by −3.",
  "The coefficient is ~-5/3~. Differentiating ~-\\tfrac53x^{-3}+C~ recovers ~5x^{-4}~.");
ask("Respect a break in the domain","Suppose ~F'(x)=-3/x^5~ for all ~x\\ne0~ and ~F(1)=2~. Is ~F(-1)~ fixed by this information?",inverse,start(0,4,0),"No. The two intervals can have different constants.",
  "Can you travel from 1 to −1 while staying inside the domain?","On either side the family is ~\\tfrac34x^{-4}+C~. The condition at 1 fixes only the positive-side constant.",
  "Zero separates the two intervals. A different constant on the negative side preserves the same derivative there.",
  ["Yes. The two heights must agree.","No. The two intervals can have different constants.","Yes. The two heights have opposite signs."]);
ask("Separate two denominators","On ~x>0~, integrate ~4/x^2+6/x^3~. Give the coefficients of ~1/x~ and ~1/x^2~ in order.",inverse,start(2,5,0),[-4,-3],
  "The new powers are −1 and −2 respectively.","Integrating ~4x^{-2}~ gives ~-4x^{-1}~. Integrating ~6x^{-3}~ gives ~-3x^{-2}~.",
  "The full result is ~-4/x-3/x^2+C~. Both coefficients are negative.","ordered");

section("Add one to a fractional exponent",undefined,12,[16,17,19,21],
  "Convert radicals to rational powers first. Adding 1 to ~p/q~ gives ~(p+q)/q~. Dividing by a fraction means multiplying by its reciprocal. Use positive inputs for square roots in these calculations. An odd root can also take negative inputs.",
  ["A cube root denominator","For ~x>0~, write ~4/\\sqrt[3]{x}=4x^{-1/3}~. The new exponent is ~2/3~, giving coefficient ~4\\times3/2=6~. Check that differentiating ~6x^{2/3}+C~ returns the given function."]);
ask("Integrate a square root","In ~\\int\\sqrt{x}\\,\\mathrm dx=Ax^p+C~ on ~x>0~, find A and p in order.",roots,start(4,1,0),["2/3","3/2"],
  "Write 1 as two halves.","The exponent ~1/2~ becomes ~3/2~.",
  "The coefficient is ~1\\div(3/2)=2/3~, so the family is ~\\tfrac23x^{3/2}+C~.","ordered");
ask("Handle a reciprocal root","For ~x>0~, ~F'(x)=3/\\sqrt{x}~ and ~F(1)=8~. Find ~F(4)~.",roots,start(4,2,2),14,
  "Start from exponent −1/2.","Integrating ~3x^{-1/2}~ gives ~6\\sqrt{x}+C~. The condition gives ~6+C=8~, so ~C=2~.",
  "At 4 the height is ~6(2)+2=14~.");
ask("Recognise a three-halves power","On ~x>0~, find the coefficient of ~x^{5/2}~ in the integral of ~5x\\sqrt{x}~.",roots,start(2,3,0),2,
  "First combine the powers in the product.","The input is ~5x^{3/2}~. Increasing the power gives ~5/2~.",
  "Divide 5 by ~5/2~ to get 2. The family is ~2x^{5/2}+C~.");
ask("Cross a negative half step","For ~x>0~, integrate ~4/x^{3/2}~. Give the coefficient and exponent of the non-constant term in that order.",roots,start(1,4,0),[-8,"-1/2"],
  "Check whether adding 1 reaches a positive exponent.","Here ~-3/2+1=-1/2~. The new exponent is still negative.",
  "The coefficient is ~4\\div(-1/2)=-8~. The family is ~-8x^{-1/2}+C~.","ordered");
ask("Use a real cube root","Let ~F'(x)=8\\sqrt[3]{x}~ for all real x and ~F(0)=0~. Find ~F(-1)~.",roots,start(-1,5,0),6,
  "Take the real cube root before applying the fourth power.","The antiderivative is ~6x^{4/3}+C~. Since ~F(0)=0~, the constant is zero.",
  "At −1, ~x^{4/3}=(\\sqrt[3]{-1})^4=1~. The required height is 6.");
ask("Check a cube root by differentiation","Which expression is the complete family of antiderivatives of ~-2x^{-2/3}~ on ~x>0~?",roots,start(1,6,0),"~-6x^{1/3}+C~",
  "Add one as three thirds.","The exponent increases to ~1/3~. Division by ~1/3~ gives the coefficient −6.",
  "Differentiation gives ~-6(1/3)x^{-2/3}=-2x^{-2/3}~.",
  ["~-2x^{1/3}+C~","~6x^{-1/3}+C~","~-6x^{1/3}+C~"]);

section("Simplify before integrating",undefined,12,[22,24,25,26],
  "Expand products or divide each numerator term by the denominator when that makes a sum of powers. Keep the original restrictions even after cancellation. Integrate the simplified terms and confirm the result by differentiating on the permitted interval.",
  ["A hidden negative power","For positive x, ~\\frac{8x^5+3}{x^2}=8x^3+3x^{-2}~. Integration gives ~2x^4-3/x+C~. Differentiation returns ~8x^3+3/x^2~, which is the original expression after division."]);
ask("Keep an excluded input","Simplify and integrate ~\\frac{6x^4-4x^2}{x^2}~. Which statement gives the family and respects the original domain?",simplify,start(0,1,0),"~2x^3-4x+C~ on each interval excluding zero",
  "Cancellation can remove a denominator from the written expression.","For non-zero x the integrand is ~6x^2-4~, so a family is ~2x^3-4x+C~.",
  "The original fraction is undefined at zero. Choose a constant separately on each of the two intervals.",
  ["~2x^3-4x+C~ on the entire real line","~2x^3-4x+C~ on each interval excluding zero","~6x^3-4x+C~ for positive x"]);
ask("Expand a product","Given ~F'(x)=x(3x-2)~ and ~F(0)=1~, calculate ~F(2)~.",simplify,start(4,2,1),5,
  "Expand before choosing the new powers.","The gradient is ~3x^2-2x~. Hence ~F(x)=x^3-x^2+C~ with ~C=1~.",
  "At 2 this gives ~8-4+1=5~.");
ask("Separate a constant from a fraction","For positive x, integrate ~\\frac{x^2+3}{x^2}~. Give the coefficient of x, then the coefficient of ~1/x~.",simplify,start(2,3,0),[1,-3],
  "Divide both terms by the squared denominator.","The expression becomes ~1+3x^{-2}~. The first term integrates to x.",
  "The second integrates to ~-3x^{-1}~, giving ~x-3/x+C~. The coefficients are 1 and −3.","ordered");
ask("Expand a shifted square","An antiderivative of ~(x+2)^2~ is ~Ax^3+Bx^2+Dx+C~. Give A, B and D in order.",simplify,start(-2,4,0),["1/3",2,4],
  "Include the middle term in the square.","The expansion is ~x^2+4x+4~.",
  "Integration gives ~x^3/3+2x^2+4x+C~. The coefficients are ~1/3~, 2 and 4.","ordered");
ask("Divide through a square root","For ~x>0~, integrate ~\\frac{4x^2-2}{\\sqrt{x}}~. Give the coefficients of ~x^{5/2}~ and ~x^{1/2}~ in order.",simplify,start(2,5,0),["8/5",-4],
  "Subtract one half from the exponent of each numerator term.","After division the terms are ~4x^{3/2}-2x^{-1/2}~.",
  "The new coefficients are ~4/(5/2)=8/5~ and ~-2/(1/2)=-4~. Add one constant C.","ordered");
ask("Check a proposed quotient result","A student integrates ~\\frac{9x^3-6}{x^3}~ as ~9x-3x^{-2}+C~ on ~x>0~. Give the corrected coefficient of ~x^{-2}~.",simplify,start(3,6,0),3,
  "Differentiate the second term in the proposal.","The simplified integrand is ~9-6x^{-3}~. The proposed negative term would give ~+6x^{-3}~.",
  "Divide −6 by −2 to get 3. The correct family is ~9x+3x^{-2}+C~.");

section("Exit check",undefined,6,[28,29,30],
  "Identify the powers, keep track of signs and state one arbitrary constant. Use a known point only after finding the general family.",
  ["A derivative check","For ~x>0~, ~F(x)=x^3+2\\sqrt{x}+C~ gives ~F'(x)=3x^2+1/\\sqrt{x}~. The constant disappears and both coefficients return."]);
ask("Combine three powers at a point","If ~F'(x)=4x^3+6x^2-8x~ and ~F(0)=3~, find ~F(-1)~.",split,start(-2,6,3),-2,
  "Remember that the cubic term changes sign.","The particular curve is ~x^4+2x^3-4x^2+3~ after applying the condition.",
  "At −1 the result is ~1-2-4+3=-2~.");
ask("Use a negative exponent and a point","On ~x>0~, ~F'(x)=2x-6/x^2~ and ~F(1)=5~. Give the constant in ~x^2+6/x+C~ and then ~F(2)~.",inverse,start(4,6,-2),[-2,5],
  "Differentiate the reciprocal term to check the sign.","The derivative of ~6/x~ is ~-6/x^2~. Hence ~1+6+C=5~ gives ~C=-2~.",
  "Substitution gives ~F(2)=4+3-2=5~.","ordered");
ask("Finish with two root terms","On ~x>0~, integrate ~3\\sqrt{x}-1/\\sqrt{x}~ in the form ~Ax^{3/2}+Bx^{1/2}+C~. Give A then B.",roots,start(4,7,0),[2,-2],
  "Rewrite the integrand using exponents one half and negative one half.","The first coefficient is ~3/(3/2)=2~. The second is ~-1/(1/2)=-2~.",
  "Differentiating ~2x^{3/2}-2x^{1/2}+C~ gives the original two terms.","ordered");

export const amIntegratingPowersDeck=assemble(additionalLessons[104],groups,cards,{model:index,seed:start(2,6)},{
  hook:"Why does raising the exponent work for a reciprocal square but fail for a simple reciprocal?",
  objective:"Integrate sums of powers with exact coefficients and check the result on an appropriate interval.",
  success:"I can simplify before integrating, handle negative and fractional exponents and explain why the exponent −1 needs a separate rule.",
  codes:"0606 · 14.11 · Integrating sums of powers",
  homework:"Integrate ~12x^3-10x+7~. For positive x integrate ~\\frac{5x^3+2}{x^2}~. Find the particular curve with ~F'(x)=2\\sqrt{x}+3/\\sqrt{x}~ passing through ~(1,9)~.",
  examples,notes:[
    ["Exponent","Increase by one before dividing."],
    ["Sign","A negative divisor changes the sign of the coefficient."],
    ["Fractions","Add a whole unit using the correct denominator."],
    ["Domain","Keep every restriction from the unsimplified expression."],
    ["Verification","Differentiate the whole family, including the arbitrary constant."]
  ]
});
