import {additionalLessons} from "./public-additional-lessons";
import type {AmMixedIntegralsModel} from "./public-am-mixed-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMixedIntegralsModel>();
const split="amIntegralSplit",domain="amMixedDomain",repair="amIntegralRepair",constants="amCombineConstants",fit="amMixedCondition";
const start=(...v:number[])=>[...v,0];

section("Give each term its own rule",undefined,10,[1,3,4],
  "When two functions are added, integrate the terms separately and add their antiderivatives. Keep every sign. For a power raise the exponent by one, except for the reciprocal. For an exponential keep the exponent. For a trigonometric term use radians. Reverse the inner factor in each term individually. The bars show how the two contributions to a gradient add at one input.",
  ["Two different inner rates","Integrate ~8e^{4x}-9\\sin(3x)~. The exponential term gives ~2e^{4x}~. For sine the minus from the cosine derivative cancels the original minus, giving ~3\\cos(3x)~. The family is ~2e^{4x}+3\\cos(3x)+C~."]);
ask("Start with a power and an exponential","Write ~\\int(6x^2+4e^{2x})\\,\\mathrm dx~ as ~Ax^3+Be^{2x}+C~. Give A then B.",split,start(0,1,0),[2,2],
  "The first term needs a new exponent. The second keeps its exponent.","Divide 6 by 3 to integrate the square. Divide 4 by the inner rate 2 for the exponential.",
  "We get ~2x^3+2e^{2x}+C~. Differentiation restores both terms.","ordered");
ask("Retain the sign of a cube","Which full family has derivative ~3\\cos(3x)-8x^3~?",split,start(2,2,0),"~\\sin(3x)-2x^4+C~",
  "The rate of the inner angle is 3.","The cosine term gives ~\\sin(3x)~. The cubic term gives ~-8x^4/4=-2x^4~.",
  "The combined result is ~\\sin(3x)-2x^4+C~. The factor 3 reappears when differentiating sine.",
  ["~3\\sin(3x)-2x^4+C~","~\\sin(3x)-2x^4+C~","~\\sin(3x)+2x^4+C~"]);
ask("Change a bracket and a sine","For ~\\int(6(2x-1)^2+5\\sin x)\\,\\mathrm dx~, give the coefficients of ~(2x-1)^3~ and ~\\cos x~ in order.",split,start(2,3,0),[1,-5],
  "Identify the two factors produced by the cube. Then check the sign of the cosine derivative.","The coefficient of the cube is ~6/(3\\times2)=1~. For the sine term use ~-5\\cos x~.",
  "Thus the family is ~(2x-1)^3-5\\cos x+C~. Both signs are confirmed by differentiation.","ordered");
ask("Predict the sign of the total","Let ~F'(x)=-6e^{-2x}+4\\cos(2x)~. Integrate using C = 0 in exponential and sine form. Give ~F(0)~ followed by ~F'(0)~.",split,start(0,4,0),[3,-2],
  "Switch off one contribution at a time at zero.","The antiderivative is ~3e^{-2x}+2\\sin(2x)~. Its value at zero is ~3+0=3~.",
  "In the gradient, ~-6e^0+4\\cos0=-6+4=-2~. The curve is above zero and falling.","ordered");
ask("Include the tangent term","For ~-\\pi/2<x<\\pi/2~, integrate ~4x-2\\sec^2 x~. Give the coefficients of ~x^2~ and ~\\tan x~ in that order.",split,start(-2,5,0),[2,-2],
  "Recognise the squared reciprocal of cosine.","We have ~\\int4x\\,\\mathrm dx=2x^2+C~ and the derivative of tangent is secant squared.",
  "The family is ~2x^2-2\\tan x+C~ on the stated interval. Only one constant is needed.","ordered");

section("Find the common domain",undefined,11,[6,7,8,10],
  "Every term must be defined at the input. A denominator must be non-zero and a real square root needs a non-negative input. A root in a denominator needs a strictly positive input. Use ~\\ln\\lvert u\\rvert~ for a reciprocal with signed linear denominator u. Work on one continuous interval. Constants on separate intervals may differ.",
  ["A hidden break in a sum","For ~2x+4/(2x-3)~, the polynomial is defined everywhere. The fraction excludes ~3/2~. An integral on either side is ~x^2+2\\ln\\lvert2x-3\\rvert+C~. A height given at 1 does not determine the height at 2."]);
ask("Locate the break before fitting","Suppose ~F'(x)=2x+3/(x-1)~ wherever defined and ~F(0)=2~. Which statement is justified?",domain,start(-4,1,2),"The value at 2 is not determined.",
  "Test the input between 0 and 2.","We have ~F(x)=x^2+3\\ln\\lvert x-1\\rvert+C~ on either side of 1. The condition fixes the left constant at 2.",
  "The derivative is undefined at 1, so the right constant is free. The height at 2 is not fixed.",
  ["The value at 2 must be 6.","The value at 2 is not determined.","The curve is undefined at 2."]);
ask("Keep a logarithm and an exponential","When integrating ~2e^x-4/(2x+1)~, give the multiplier of ~\\ln\\lvert2x+1\\rvert~ and the excluded input, in order.",domain,start(2,2,0),[-2,"-1/2"],
  "The denominator determines both answers.","Its derivative is 2. Divide −4 by 2 to obtain ~-2~. The family is ~2e^x-2\\ln\\lvert2x+1\\rvert+C~.",
  "Solving ~2x+1=0~ excludes ~x=-1/2~. The exponential introduces no further restriction.","ordered");
ask("Distinguish two denominator powers","On ~x>-1~, integrate ~2/(x+1)^2+1/(x+1)~. Give the coefficients of ~1/(x+1)~ and ~\\ln(x+1)~ respectively.",domain,start(4,3,0),[-2,1],
  "Only one exponent is −1.","Raising −2 to −1 changes the first term to ~-2/(x+1)~. The reciprocal gives ~\\ln(x+1)~.",
  "Together these give ~-2/(x+1)+\\ln(x+1)+C~. Differentiate to see the positive square-denominator term.","ordered");
ask("Test an endpoint of a root","For the integrand ~3\\sqrt{2x-1}+\\cos x~, select every true statement.",domain,start(0,4,0),"The integrand is real at 1/2.|On ~x>1/2~ a family is ~(2x-1)^{3/2}+\\sin x+C~.",
  "Here the square root is in the numerator.","The expression under the root must be at least zero, giving ~x\\ge1/2~. At the endpoint the root equals zero.",
  "Inside the domain, differentiating ~(2x-1)^{3/2}~ yields ~3\\sqrt{2x-1}~. The derivative of sine supplies cosine.",
  ["The integrand is real at 1/2.","The integrand is real at zero.","On ~x>1/2~ a family is ~(2x-1)^{3/2}+\\sin x+C~."]);
ask("Combine a root denominator with a reciprocal","Integrate ~2/\\sqrt{4x+1}+3/(4x+1)~ on its real domain. Give the coefficient of ~\\sqrt{4x+1}~ and then of ~\\ln(4x+1)~.",domain,start(1,5,0),[1,"3/4"],
  "Both terms require ~4x+1>0~ once the denominator root is considered.","The power −1/2 becomes 1/2. The multiplier is ~2/[4(1/2)]=1~. The reciprocal gives coefficient ~3/4~.",
  "The result is ~\\sqrt{4x+1}+\\tfrac34\\ln(4x+1)+C~ on ~x>-1/4~.","ordered");

section("Repair an antiderivative",undefined,11,[11,12,14,15],
  "A trial must recover the whole integrand after differentiation. Compare the two traces at several inputs to find an error. A visual match is evidence to investigate. Prove the identity by differentiating the complete expression and matching each term.",
  ["A point can conceal a sign error","For gradient ~2x+2\\sin(2x)~, the trial ~x^2+\\cos(2x)~ gives ~2x-2\\sin(2x)~. Both gradients vanish at zero but disagree at ~\\pi/4~. Changing the plus to a minus gives the full family ~x^2-\\cos(2x)+C~."]);
ask("Repair the sine multiplier","For ~F'(x)=4x+6\\cos(3x)~, try ~F(x)=2x^2+K\\sin(3x)+C~. Give K.",repair,start(0,1),2,
  "Check the polynomial before adjusting K.","Its derivative is already ~4x~. The sine contributes ~3K\\cos(3x)~.",
  "Set ~3K=6~ to obtain ~K=2~. Differentiating the sum now gives the target.");
ask("Explain a false match at zero","The target is ~3e^{3x}+8\\sin(2x)~. A trial ~e^{3x}+4\\cos(2x)+C~ gives the right derivative at zero. Select every true statement.",repair,start(4,2),"Both derivatives equal 3 at zero.|The corrected cosine coefficient is −4.",
  "Use an input where the sine is non-zero.","The trial gives ~3e^{3x}-8\\sin(2x)~. At zero the sine vanishes and both derivatives equal 3.",
  "At ~\\pi/4~ the sine is 1, so the signs disagree. Solving ~-2K=8~ gives ~K=-4~.",
  ["Both derivatives equal 3 at zero.","The trial is valid for every x.","The corrected cosine coefficient is −4."]);
ask("Check a fifth power and a cube","Find K if ~x^5+K(2x+1)^3+C~ integrates ~5x^4+6(2x+1)^2~.",repair,start(2,3),1,
  "The derivative of the first term already agrees.","Differentiating the bracket term brings down 3 and multiplies by the inner rate 2.",
  "Its multiplier becomes ~6K~. We need ~6K=6~, so ~K=1~.");
ask("Check opposite exponential rates","For the integral of ~2e^{2x}-6e^{-3x}~, a trial is ~e^{2x}+Ke^{-3x}+C~. Give K and then the gradient of the corrected curve at zero.",repair,start(-2,4),[2,-4],
  "The second rate carries a minus sign.","The derivative is ~2e^{2x}-3Ke^{-3x}~. Matching ~-3K=-6~ gives ~K=2~.",
  "At zero the gradient is ~2-6=-4~. Use both terms.","ordered");
ask("Check tangent on its branch","On ~-\\pi/2<x<\\pi/2~, which family has derivative ~-4\\sin(4x)+2\\sec^2x~?",repair,start(1,5),"~\\cos(4x)+2\\tan x+C~",
  "Differentiate the cosine and tangent separately.","The cosine gives ~-4\\sin(4x)~. Each unit of tangent contributes ~\\sec^2 x~.",
  "The coefficient of tangent must be 2. The family ~\\cos(4x)+2\\tan x+C~ works throughout the given interval.",
  ["~-\\cos(4x)+2\\tan x+C~","~\\cos(4x)+2\\tan x+C~","~\\cos(4x)+\\tan x+C~"]);

section("Combine arbitrary constants",undefined,9,[16,18,20],
  "Think of the two integrals as ~G(x)+A~ and ~H(x)+B~. Their sum is ~G(x)+H(x)+C~, where ~C=A+B~ can be any real number. On a single interval only the total matters. Move a unit from one constant to the other in the model and check the graph.",
  ["Two ways to lift the same curve","For ~4x+\\cos x~, the choices ~A=5,B=-2~ and ~A=1,B=2~ each give ~2x^2+\\sin x+3~. Both the heights and the gradients agree at every input."]);
ask("Distinguish the shift from the height","Write an integral of ~2x+e^x~ as ~(x^2+A)+(e^x+B)~ with ~A=3~ and ~B=-2~. Give the total constant C and the height at zero.",constants,start(3,-2,1),[1,2],
  "One term still contributes a non-zero value at x = 0.","The constants combine to ~3-2=1~. The curve is ~x^2+e^x+1~.",
  "At zero this gives ~0+1+1=2~. The shift and starting height differ by 1.","ordered");
ask("Keep exactly the same curve","For ~F(x)=(x^2+A)+(\\cos(3x)+B)~, start with ~A=-2,B=4~. If A changes to 3, what must B become to keep F unchanged?",constants,start(-2,4,2),-1,
  "Preserve the sum of the constants.","Initially ~A+B=-2+4=2~. The new total must still be 2.",
  "Solve ~3+B=2~ to obtain ~B=-1~. The gradient ~2x-3\\sin(3x)~ was already independent of both constants.");
ask("Select equivalent translations","For ~F(x)=(2e^{2x}+A)+(\\sin(3x)+B)~, which pairs ~(A,B)~ give ~F(0)=5~? Select all that apply.",constants,start(1,2,3),"(1, 2)|(4, −1)",
  "Evaluate each non-constant term at zero.","The exponential contributes 2 and the sine contributes zero. Thus ~2+A+B=5~.",
  "We need a total of 3. Both ~1+2~ and ~4-1~ work. The other sum is 5.",
  ["(1, 2)","(2, 3)","(4, −1)"]);
ask("Compare two members of one family","For the gradient ~3x^2-2x~, compare ~F(x)=x^3-x^2+3~ and ~G(x)=x^3-x^2-4~. Give ~F(1)-G(1)~ and ~F'(1)-G'(1)~ in order.",constants,start(3,0,4),[7,0],
  "Subtract the two functions before substituting.","Their non-constant terms cancel. For every input, ~F(x)-G(x)=3-(-4)=7~.",
  "The derivative of the constant difference is zero. Hence the height difference is 7 and the gradient difference is 0.","ordered");
ask("Fit the sum of two constants","The curve ~F(x)=(2\\sin(2x)+A)+(2e^{-x}+B)~ has ~F(0)=-1~. Give ~A+B~ followed by the gradient at zero.",constants,start(-2,-1,5),[-3,2],
  "Use sine at zero and the exponential at zero separately.","The point gives ~0+2+A+B=-1~, hence ~A+B=-3~.",
  "Differentiation gives ~4\\cos(2x)-2e^{-x}~. At zero the gradient is ~4-2=2~.","ordered");
ask("Count independent constants","For ~-\\pi/2<x<\\pi/2~, consider ~\\int(\\sec^2x+2e^{2x})\\,\\mathrm dx~. How many independent arbitrary constants are needed in the full family?",constants,start(0,0,6),1,
  "Ask whether two constants can change different features of the sum.","The result is ~\\tan x+e^{2x}+A+B~. Both A and B shift the whole curve vertically.",
  "Their sum can be any real number. One independent constant gives the whole family on this interval.");

section("Use an exact point condition",undefined,13,[22,23,24,27],
  "Integrate all terms before using the given point. Keep exact logarithms, powers and special angles until the end. To check your result, recover the original gradient and verify the given height. The graph can suggest a value but the calculation determines the exact answer.",
  ["Two contributions at zero","For ~F'(x)=2e^{2x}-2\\sin(2x)~ and ~F(0)=5~, use ~F(x)=e^{2x}+\\cos(2x)+C~. Both terms are 1 at zero. Thus ~C=3~ and ~F(\\pi/4)=e^{\\pi/2}+3~."]);
ask("Make the polynomial part cancel","Let ~F'(x)=4x+3e^{3x}~ and ~F(0)=-1~. Which is the exact value of ~F(1)~?",fit,start(0,1),"~e^3~",
  "Use the point after integrating both terms.","The family is ~2x^2+e^{3x}+C~. At zero, ~1+C=-1~, so ~C=-2~.",
  "At 1 the polynomial and the constant cancel, giving ~2+e^3-2=e^3~.",
  ["~e^3+2~","~3e^3~","~e^3~"]);
ask("Recover an exact logarithm","On ~x>-1~, ~F'(x)=2x+2/(x+1)~ and ~F(0)=1~. Write ~F(1)=a+b\\ln2~ with integers a and b. Give a then b.",fit,start(0,2),[2,2],
  "The logarithm contributes zero at the given point.","The integral is ~x^2+2\\ln(x+1)+C~. Substitution gives ~0+2\\ln1+C=1~, so ~C=1~.",
  "At 1 we have ~1+2\\ln2+1=2+2\\ln2~. The two integers are both 2.","ordered");
ask("Retain an exact power of pi","If ~F'(x)=3x^2+2\\cos(2x)~ and ~F(0)=2~, write ~F(\\pi/4)=a\\pi^3+b~ for rational a and b. Give a then b.",fit,start(0,3),["1/64",3],
  "The angle doubles before the sine is evaluated.","The result is ~F(x)=x^3+\\sin(2x)+2~ since both variable terms vanish at zero.",
  "At ~\\pi/4~ the cube is ~\\pi^3/64~ and the sine is 1. Thus the exact height is ~\\pi^3/64+3~.","ordered");
ask("Evaluate a bracket and a decaying term","Given ~F'(x)=6(2x+1)^2-4e^{-2x}~ and ~F(0)=4~, write ~F(1)=a+be^{-2}~ with integers a and b. Find a then b.",fit,start(0,4),[28,2],
  "Both antiderivative terms contribute at the given point.","The family is ~(2x+1)^3+2e^{-2x}+C~. The point gives ~1+2+C=4~, so ~C=1~.",
  "At 1 the bracket cube becomes 27. We obtain ~27+2e^{-2}+1=28+2e^{-2}~.","ordered");
ask("Compare two exact angles","For ~-\\pi/2<x<\\pi/2~, let ~F'(x)=-2\\sin(2x)+\\sec^2x~ with ~F(0)=4~. Find ~F(\\pi/4)~.",fit,start(0,5),4,
  "Both inputs lie on the same tangent branch.","We have ~F(x)=\\cos(2x)+\\tan x+C~. At zero, ~1+0+C=4~, giving ~C=3~.",
  "At ~\\pi/4~ the cosine becomes 0 and tangent becomes 1. Hence the new height is also 4.");
ask("Fit a square root and a line","On ~x>-1/2~, let ~F'(x)=3\\sqrt{2x+1}-2x~ and ~F(0)=0~. Find ~F(3/2)~ exactly.",fit,start(0,6),"19/4",
  "Check the new power of the bracket by differentiation.","Integrating gives ~(2x+1)^{3/2}-x^2+C~. At zero this is ~1+C=0~, so ~C=-1~.",
  "At ~3/2~ the bracket is 4, giving ~4^{3/2}-9/4-1=8-9/4-1=19/4~.");

section("Exit check",undefined,6,[28,29,30],
  "Work term by term. Test each signed inner factor, identify the interval and include one arbitrary constant. Verify the entire derivative or particular curve.",
  ["A final sign check","For ~6/(3x+1)-3\\sin(3x)~, integrate to obtain ~2\\ln\\lvert3x+1\\rvert+\\cos(3x)+C~. Differentiation restores both terms on either side of ~-1/3~."]);
ask("Separate a reciprocal from a square","Integrate ~6/(3x-2)+3/(3x-2)^2~ on either side of its break. Give the coefficients of ~\\ln\\lvert3x-2\\rvert~ and ~1/(3x-2)~ respectively.",domain,start(2,6,0),[2,-1],
  "Check the exponent of each denominator.","For the reciprocal use ~6/3=2~. For the square use ~3/[3(-1)]=-1~.",
  "The family is ~2\\ln\\lvert3x-2\\rvert-1/(3x-2)+C~ on each side of ~x=2/3~.","ordered");
ask("Correct a falling bracket","Find K if ~\\sin(2x)+K(1-3x)^3+C~ has derivative ~2\\cos(2x)-9(1-3x)^2~.",repair,start(-1,6),1,
  "The sine term already works.","The derivative of the cube is ~3(-3)(1-3x)^2~. The coefficient becomes ~-9K~.",
  "Match ~-9K=-9~ to get ~K=1~.");
ask("Fit an exponential and a logarithm","On ~x>-1/3~, ~F'(x)=2e^{2x}+3/(3x+1)~ and ~F(0)=5~. Write ~F(1)=e^2+a\\ln2+b~ with integers a and b. Give a then b.",fit,start(0,7),[2,4],
  "Both inner factors cancel when integrating.","We have ~F(x)=e^{2x}+\\ln(3x+1)+C~. The condition ~1+0+C=5~ gives ~C=4~.",
  "Now ~F(1)=e^2+\\ln4+4=e^2+2\\ln2+4~. Thus the requested integers are 2 and 4.","ordered");

export const amMixedIntegralsDeck=assemble(additionalLessons[109],groups,cards,{model:split,seed:start(0,4,0)},{
  hook:"Two proposed gradients agree at zero. Do they come from the same family of curves?",
  objective:"Combine power, reciprocal, trigonometric and exponential integrals on a common interval and check a fitted curve.",
  success:"I can choose a rule for each term, detect a false match at one point and explain why only the sum of the constants matters.",
  codes:"0606 · 14.12 · Mixed integrals",
  homework:"Integrate ~12(3x-2)^3-4\\sin(2x)~. For ~x>1~, integrate ~3/(x-1)+6e^{-2x}~. Find ~F(1)~ given ~F'(x)=3x^2+4/(2x+1)~, ~F(0)=2~ and ~x>-1/2~.",
  examples,notes:[
    ["Split","Keep the sign of every contribution."],
    ["Match","Reverse the appropriate inner rate for each term."],
    ["Domain","Use an interval on which every term is defined."],
    ["Constant","Two constant shifts combine into one on a single interval."],
    ["Verify","Compare the complete derivative and any given height."]
  ]
});
