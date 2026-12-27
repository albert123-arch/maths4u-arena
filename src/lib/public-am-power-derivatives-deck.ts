import {additionalLessons} from "./public-additional-lessons";
import type {AmPowerDerivativesModel} from "./public-am-power-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmPowerDerivativesModel>();
const term="amBringPower",sum="amCollectSlopes",inv="amInversePowers",root="amRootPowers",match="amMatchSlope";
const start=(...v:number[])=>[...v,0];

section("Change the coefficient and the power",undefined,10,[1,2,4,5],
  "For a fixed number n, the power rule gives ~\\frac{\\mathrm d}{\\mathrm dx}x^n=nx^{n-1}~ wherever the rule applies. For ~ax^n~, multiply a by n and subtract 1 from n. A linear term ~ax~ gives a constant a. A constant on its own differentiates to zero.",
  ["Two changes in one line","For ~y=-3x^4~, multiply ~-3~ by 4 and reduce the exponent to 3. This gives ~\\frac{\\mathrm dy}{\\mathrm dx}=-12x^3~. At ~x=-1~ the gradient is 12."]);
ask("Read the two new numbers","The derivative of ~5x^4~ is ~Ax^B~. Give A and then B.",term,start(1,5,4),[20,3],
  "The original exponent affects both numbers.","The coefficient is ~5\\times4=20~ and the exponent is ~4-1=3~.",
  "The derivative is ~20x^3~.","ordered");
ask("Keep a negative multiplier","For ~y=-2x^5~, find the gradient at ~x=-1~.",term,start(-1,-2,5),-10,
  "Decide whether the new power is odd or even.","The derivative is ~-10x^4~.",
  "The fourth power of ~-1~ is 1. The gradient is ~-10~.");
ask("Test the linear case","If ~f(x)=-6x~, give ~f'(0)~.",term,start(0,-6,1),-6,
  "Consider the slope of this straight line.","The gradient of ~y=-6x~ is the same for every input.",
  "Its gradient at the origin is ~-6~.");
ask("Reject a false rule","A learner gives ~12x^3~ as the derivative of ~4x^3~. What did they miss?",term,start(2,4,3),"The exponent must decrease by one.",
  "Check the two parts separately.","Multiplying 4 by 3 does give 12. The new power should be ~3-1=2~.",
  "The derivative is ~12x^2~.",
  ["The coefficient should be 7.","The exponent must decrease by one.","Every derivative must have a negative sign."]);
ask("Start from the output","A single term ~ax^n~ with positive integer n has derivative ~-24x^5~. Find a and then n.",term,start(1,-4,6),[-4,6],
  "Restore the old exponent before dividing the coefficient.","Since ~n-1=5~, the original power is 6.",
  "Solve ~6a=-24~ to obtain ~a=-4~.","ordered");

section("Add the contributions",undefined,9,[6,8,10],
  "Differentiate each term separately and keep its sign. If a term is a constant, its contribution to the gradient is zero. Keep the derivative as a function until you have combined the terms.",
  ["Where did the 5 go?","For ~f(x)=2x^3-x^2+4x+5~, the three variable terms give ~6x^2~, ~-2x~ and 4. Adding 5 shifts every height by the same amount, so ~f'(x)=6x^2-2x+4~."]);
ask("Add three signed slopes","For ~y=x^3-2x^2+3x-4~, find the gradient at ~x=2~.",sum,start(2,1,-2,3,-4),7,
  "The constant contributes zero.","The derivative is ~3x^2-4x+3~.",
  "At 2 the gradient is ~12-8+3=7~.");
ask("Collect the derivative","Write the derivative of ~-2x^3+3x^2-5x+6~ as ~Ax^2+Bx+C~. Give A, B and C.",sum,start(1,-2,3,-5,6),[-6,6,-5],
  "Keep the coefficient of the linear term as the constant in the derivative.","The derivatives of the cubic and square terms are ~-6x^2~ and ~6x~.",
  "The remaining terms give ~-5~ and 0. This leaves ~-6x^2+6x-5~.","ordered");
ask("Change the intercept","Two curves have equations ~y=3x^3-x+5~ and ~y=3x^3-x-2~. What is the difference between their gradients at ~x=-1~?",sum,start(-1,3,0,-1,5),0,
  "Change the constant in the experiment while holding the input fixed.","Both gradient functions are ~9x^2-1~. Each gives 8 at ~x=-1~.",
  "The difference is zero, even though the heights differ by 7.");
ask("Evaluate after simplifying","Find the gradient of ~y=2x^3+x^2-6~ at ~x=-2~.",sum,start(-2,2,1,0,-6),20,
  "Only the linear term of the derivative changes sign between 2 and −2.","The derivative is ~6x^2+2x~.",
  "Substitution gives ~6(4)-4=20~.");
ask("Find the missing term","For ~y=x^3-3x^2+bx+2~, the tangent at ~x=1~ has gradient zero. Find b.",sum,start(1,1,-3,0,2),3,
  "Use the gradient condition, not the height of the curve.","The derivative is ~3x^2-6x+b~.",
  "At 1 this is ~3-6+b=0~, which gives ~b=3~.");

section("Turn denominators into negative powers",undefined,10,[11,12,14,15],
  "Write ~\\frac{a}{x^k}=ax^{-k}~ for ~x\\ne0~. Subtracting one from a negative exponent makes it more negative. After differentiating you can move the power back into a denominator. Zero stays excluded throughout.",
  ["Keep track of the sign","For ~y=\\frac{3}{x^2}=3x^{-2}~, the derivative is ~3(-2)x^{-3}=-\\frac{6}{x^3}~. At ~x=-1~, the gradient is positive 6."]);
ask("Build the denominator","For ~y=\\frac{4}{x^3}~, write the derivative as ~\\frac{A}{x^B}~ with positive B. Give A and B.",inv,start(1,4,3),[-12,4],
  "Start with exponent −3.","Differentiating ~4x^{-3}~ gives ~-12x^{-4}~.",
  "Hence ~A=-12~ and ~B=4~.","ordered");
ask("Look at the other branch","Find the gradient of ~y=\\frac{6}{x}~ at ~x=-2~.",inv,start(-2,6,1),"-3/2",
  "Squaring a negative input produces a positive denominator.","The derivative of ~6x^{-1}~ is ~-6x^{-2}~.",
  "At ~-2~ this gives ~-\\frac{6}{4}=-\\frac{3}{2}~.");
ask("Differentiate a fourth power downstairs","For ~y=\\frac{2}{x^4}~, give the gradient at ~x=2~ as a fraction.",inv,start(2,2,4),"-1/4",
  "The new denominator contains the fifth power.","The gradient function is ~-\\frac{8}{x^5}~.",
  "At 2 its value is ~-\\frac{8}{32}=-\\frac{1}{4}~.");
ask("Check the missing input","Which statements about ~y=\\frac{1}{x^2}~ are true? Select all that apply.",inv,start(0,1,2),"The original function excludes zero.|The gradient at −1 is positive.",
  "Check the domain before using the derivative.","The curve has no value at zero. Its gradient function is ~-\\frac{2}{x^3}~ for ~x\\ne0~.",
  "At ~x=-1~ the gradient is 2. At ~x=1~ it is −2.",
  ["The original function excludes zero.","The gradient at zero is zero.","The gradient at −1 is positive.","Both branches have negative gradients."]);
ask("Compare equal distances from zero","For ~y=\\frac{4}{x^2}~, give the gradients at ~x=-2~ and ~x=2~ in that order.",inv,start(-2,4,2),[1,-1],
  "The derivative has an odd power in its denominator.","The gradient function is ~-\\frac{8}{x^3}~.",
  "It gives ~\\frac{-8}{-8}=1~ on the left and ~\\frac{-8}{8}=-1~ on the right.","ordered");

section("Handle roots and fractional powers",undefined,13,[16,17,19,22],
  "Write ~\\sqrt{x}=x^{1/2}~ and ~\\sqrt[3]{x}=x^{1/3}~. Reduce a rational exponent before interpreting the root. An even root requires a non-negative input, while an odd root can take a negative input. Check zero separately. We use a two-sided derivative at an interior point.",
  ["A square root in the denominator","For ~y=\\frac{4}{\\sqrt{x}}=4x^{-1/2}~, use ~x>0~. The exponent drops from ~-\\frac12~ to ~-\\frac32~, giving ~y'=-2x^{-3/2}~. At 4 this is ~-\\frac{2}{8}=-\\frac14~."]);
ask("Start with a square root","For ~y=6\\sqrt{x}~, find the gradient at ~x=9~.",root,start(9,6,1),1,
  "Rewrite the square root with exponent one half.","The derivative is ~3x^{-1/2}=\\frac{3}{\\sqrt{x}}~ for ~x>0~.",
  "The gradient at 9 is ~\\frac{3}{3}=1~.");
ask("Reduce a fractional exponent","The derivative of ~4x^{3/2}~ is ~Ax^B~. Give the coefficient followed by the exponent.",root,start(4,4,2),[6,"1/2"],
  "Express one in halves when reducing the power.","The new coefficient is ~4\\times\\frac32=6~.",
  "The exponent becomes ~\\frac32-1=\\frac12~.","ordered");
ask("Use the negative half power","Find the gradient of ~y=\\frac{2}{\\sqrt{x}}~ at ~x=4~.",root,start(4,2,4),"-1/8",
  "The original exponent is negative.","Differentiating ~2x^{-1/2}~ gives ~-x^{-3/2}~.",
  "Since ~4^{3/2}=2^3=8~, the gradient is ~-\\frac18~.");
ask("Evaluate on a negative input","For real ~x~, let ~y=3\\sqrt[3]{x}~. Find the tangent gradient at ~x=-8~.",root,start(-8,3,5),"1/4",
  "Take the real cube root before squaring.","Differentiating ~3x^{1/3}~ gives ~x^{-2/3}~ at non-zero inputs.",
  "The cube root of −8 is −2. The gradient is ~\\frac{1}{(-2)^2}=\\frac14~.");
ask("A positive height with a negative slope","For ~y=3x^{2/3}~, give the height and gradient at ~x=-8~.",root,start(-8,3,6),[12,-1],
  "Use ~x^{2/3}=(\\sqrt[3]{x})^2~ for this real power.","The height is ~3(-2)^2=12~.",
  "The derivative is ~2x^{-1/3}~. At −8 it equals ~\\frac{2}{-2}=-1~.","ordered");
ask("Check the endpoint first","For ~y=\\sqrt{x}~, which statement correctly describes the point with input zero?",root,start(0,1,1),"The height exists but there is no finite two-sided derivative.",
  "Evaluate the height, then examine which inputs are permitted on either side.","The height is zero. There are no real values immediately to the left.",
  "Even from the right the ratio ~\\frac{\\sqrt{h}}{h}=\\frac{1}{\\sqrt{h}}~ grows without bound as positive h decreases.",
  ["The height does not exist.","The height and gradient are both zero.","The height exists but there is no finite two-sided derivative."]);
ask("Choose the allowed inputs","For ~y=\\frac{1}{\\sqrt{x}}~, what is the real domain on which the gradient formula applies?",root,start(-1,1,4),"Positive inputs only",
  "Combine the restriction for a square root with the restriction for division.","The square root needs ~x\\geq0~. Its presence in the denominator also requires ~x\\ne0~.",
  "Both the function and its derivative are defined for all ~x>0~.",
  ["All real inputs","Non-negative inputs","All non-zero inputs","Positive inputs only"]);

section("Work backwards from a gradient",undefined,12,[23,25,27],
  "For ~y=ax^n~, the target gradient at ~x=t~ must equal ~ant^{n-1}~. Find the multiplier of a before dividing. If the multiplier is zero, check whether the target can be reached. The experiment uses integer slider values, so a fractional solution may lie between ticks.",
  ["A target between ticks","For ~y=ax^3~ at ~x=2~, the gradient is ~12a~. A target of 6 needs ~a=\\frac12~. The slider gives 0 at ~a=0~ and 12 at ~a=1~, bracketing the required gradient."]);
ask("Match the ring","The curve ~y=ax^2~ has gradient 12 at ~x=2~. Find a.",match,start(2,1,2,12),3,
  "Calculate the multiplier of a at the given input.","The derivative is ~2ax~, giving ~4a~ at 2.",
  "Solving ~4a=12~ gives ~a=3~.");
ask("Use an odd power in the gradient","At ~x=-1~ the gradient of ~y=ax^4~ is 20. Find a.",match,start(-1,1,4,20),-5,
  "Keep the sign of the cube in the derivative.","The gradient at −1 is ~4a(-1)^3=-4a~.",
  "The equation ~-4a=20~ gives ~a=-5~.");
ask("Find the hidden fraction","For ~y=ax^3~ at ~x=-2~, the target gradient is ~-9~. Give the exact value of a.",match,start(-2,-1,3,-9),"-3/4",
  "A missing match on an integer slider does not rule out a real solution.","At the given input the gradient is ~3a(-2)^2=12a~.",
  "So ~a=\\frac{-9}{12}=-\\frac34~.");
ask("When every value works","For ~y=ax^3~, how many real values of a give gradient zero at the origin?",match,start(0,2,3,0),"Every real value",
  "Test the multiplier of a without dividing by it.","The gradient is ~3ax^2~. At zero this gives ~0a=0~.",
  "Every real coefficient satisfies that equation.",
  ["Only zero","Exactly two values","Every real value"]);
ask("Test an impossible target","Can a curve of the form ~y=ax^2~ have gradient 5 at ~x=0~?",match,start(0,3,2,5),"No real value of a works.",
  "Test the target directly at the origin.","The derivative is ~2ax~ and hence is zero there for every a.",
  "The equation ~0a=5~ has no solution.",
  ["Yes, take a equal to 5.","Yes, take a equal to 2.5.","No real value of a works."]);

section("Exit check",undefined,6,[28,29,30],
  "Choose a useful form for each term, check that your input is allowed, differentiate and only then put the number in. Use a second calculation to check the sign of your answer.",
  ["A check at one","For ~y=x^3+\\frac{2}{x}~, the derivative is ~3x^2-2x^{-2}~. At 1 the contributions are 3 and −2, giving 1. At zero the original curve has no point."]);
ask("Exit · combine unlike terms","For ~y=-x^3+2x^2-5x+1~, find the gradient at ~x=-1~.",sum,start(-1,-1,2,-5,1),-12,
  "Differentiate each term with its sign.","The gradient function is ~-3x^2+4x-5~.",
  "At ~-1~ this gives ~-3-4-5=-12~.");
ask("Exit · check the exponent","For ~y=\\frac{5}{x^3}~, find the gradient at ~x=-1~.",inv,start(-1,5,3),-15,
  "Check whether the new exponent is odd or even.","The derivative is ~-15x^{-4}=-\\frac{15}{x^4}~.",
  "Since ~(-1)^4=1~, the gradient is ~-15~.");
ask("Exit · use an odd root","For ~y=3x^{4/3}~, find the gradient at ~x=-8~.",root,start(-8,3,7),-8,
  "Subtract three thirds from four thirds.","The derivative is ~4x^{1/3}~.",
  "At −8 the real cube root is −2, giving ~4(-2)=-8~.");

export const amPowerDerivativesDeck=assemble(additionalLessons[90],groups,cards,{model:term,seed:start(2,3,4)},{
  hook:"The curves with equations ~y=\\sqrt{x}~ and ~y=\\frac{1}{\\sqrt{x}}~ meet at ~(1,1)~. How can you predict which tangent slopes downwards?",
  objective:"Differentiate sums of rational powers, decide where the result applies and recover unknown coefficients from gradients.",
  success:"I can rewrite roots and reciprocals as powers, check signs and domains, and recognise a gradient condition with no unique solution.",
  codes:"0606 · 14.3 · Rational powers, constant multiples and sums",
  homework:"Find the gradient of ~2x^3-3x+7~ at −2. Write ~\\frac{6}{\\sqrt{x}}~ as a power, state the real domain and find its gradient at 9. Find a if the gradient of ~ax^4~ is −12 at −1.",
  examples,notes:[
    ["Power","Multiply by the original exponent and reduce that exponent by one."],
    ["Sum","Add the signed derivatives of the individual terms."],
    ["Constant","A constant contribution has zero derivative."],
    ["Domain","Check roots, denominators and endpoints before evaluating."],
    ["Target","Test the multiplier for zero before dividing."]
  ]
});
