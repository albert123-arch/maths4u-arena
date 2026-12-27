import {additionalLessons} from "./public-additional-lessons";
import type {AmExponentialIntegralsModel} from "./public-am-exponential-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmExponentialIntegralsModel>();
const scale="amExponentialScale",rate="amExponentialRate",point="amExponentialPoint",steps="amExponentialIntervals",sum="amExponentialSum";
const start=(...v:number[])=>[...v,0];

section("Keep the exponent intact",undefined,9,[1,2,4],
  "The natural exponential ~e^x~ is its own derivative. When ~u=ax+b~, differentiating ~Ae^u~ gives ~aAe^u~. To reverse this step for ~a\\ne0~, use ~\\int we^{ax+b}\\,\\mathrm dx=\\frac wa e^{ax+b}+C~. Only the multiplier changes. The graph compares two derivatives against u. Test the match at ~u=0~, where ~e^0=1~.",
  ["Check by multiplying back","Integrate ~15e^{5x-2}~. The inner rate is 5, so use ~3e^{5x-2}+C~. Differentiating multiplies 3 by 5 and restores ~15e^{5x-2}~."]);
ask("Choose a full family","Which full family of curves has derivative ~e^x~?",scale,start(2,1),"~e^x+C~",
  "Differentiate each suggestion. A family needs an arbitrary constant.","The derivative of ~e^x~ is ~e^x~ and any constant has derivative zero.",
  "The general answer is ~e^x+C~. A single choice of C gives just one member.",
  ["~e^{x+1}+C~","~e^x+C~","~e^x~"]);
ask("Undo a triple rate","A trial antiderivative of ~12e^{3x}~ is ~2e^{3x}+C~. Give the multiplier of ~e^{3x}~ in the trial derivative and the corrected multiplier in the antiderivative.",scale,start(6,2),[6,4],
  "Differentiate the proposed expression before correcting it.","The trial gives ~2\\times3e^{3x}=6e^{3x}~. This is half of the requested gradient.",
  "The required multiplier solves ~3A=12~, so use ~4e^{3x}+C~.","ordered");
ask("Preserve a negative coefficient","Write ~\\int-7e^{2x}\\,\\mathrm dx~ as ~Ae^{2x}+C~. Find A.",scale,start(7,3),"-7/2",
  "A positive inner rate keeps the sign of the multiplier.","Differentiate ~Ae^{2x}+C~ to obtain ~2Ae^{2x}~.",
  "Match ~2A=-7~. Thus ~A=-7/2~.");
ask("Separate the shift and rate","For ~\\int5e^{4x+3}\\,\\mathrm dx~, give the coefficient of the exponential and then the input where its exponent vanishes.",scale,start(4,4),["5/4","-3/4"],
  "One calculation differentiates the exponent. The other sets it to zero.","The derivative of ~4x+3~ is 4, giving ~\\tfrac54 e^{4x+3}+C~.",
  "Solving ~4x+3=0~ gives ~x=-3/4~. At this input the exponential equals 1.","ordered");
ask("Compare two forms of a shift","Select every family of antiderivatives of ~-6e^{3x-2}~.",scale,start(-3,5),"~-2e^{3x-2}+C~|~-2e^{-2}e^{3x}+C~",
  "Use the multiplication law for exponents.","The correct multiplier is ~-6/3=-2~. Differentiating ~-2e^{3x-2}+C~ gives the required gradient.",
  "Since ~e^{3x-2}=e^{-2}e^{3x}~, both forms with this factor are valid. Moving −2 outside the exponential as a subtraction changes the gradient.",
  ["~-2e^{3x-2}+C~","~-2(e^{3x}-2)+C~","~-2e^{-2}e^{3x}+C~"]);

section("Read a negative inner rate",undefined,10,[6,7,8,9],
  "An exponential is always positive. A negative exponent changes its size. A negative derivative of the exponent changes the sign of the multiplier when integrating. Check the sign of the gradient from the original expression. A curve can lie below the horizontal axis and still be rising.",
  ["A positive but shrinking rate","If ~F'(x)=10e^{-5x}~, then ~F(x)=-2e^{-5x}+C~. With C = 0 the height at zero is −2 and the gradient is 10. The curve rises towards zero from below."]);
ask("Check a sign at the origin","Given ~F'(x)=6e^{-2x}~, let ~F(x)=Ae^{-2x}+C~. Give A then the gradient at x = 0.",rate,start(0,1,0),[-3,6],
  "Use the signed inner rate for A and the original expression for the gradient.","Differentiation multiplies A by −2. Solving ~-2A=6~ gives ~A=-3~.",
  "At zero, ~F'(0)=6e^0=6~. A negative exponential coefficient in F gives a positive gradient here.","ordered");
ask("Cancel the two negative signs","If ~F'(x)=-8e^{1-4x}~ and ~F(x)=Ae^{1-4x}+1~, find A and then ~F(1/4)~.",rate,start(0,2,1),[2,3],
  "The exponent is zero at ~x=1/4~.","The coefficient is ~-8/(-4)=2~. The constant 1 leaves the gradient unchanged.",
  "Substitute to obtain ~F(1/4)=2e^0+1=3~.","ordered");
ask("Distinguish division from multiplication","Which family gives the integral of ~e^{2-3x}~?",rate,start(0,3,0),"~-\\tfrac13e^{2-3x}+C~",
  "Check the derivative of the exponent.","The inner rate is −3, so division gives the coefficient ~-1/3~.",
  "Multiplying back gives ~(-1/3)(-3)=1~. The exponent remains ~2-3x~.",
  ["~-3e^{2-3x}+C~","~\\tfrac13e^{2-3x}+C~","~-\\tfrac13e^{2-3x}+C~"]);
ask("Explain a rising curve below zero","Suppose ~F'(x)=5e^{1-x}~. Choose C = 0 in its exponential integral. Select all true statements.",rate,start(0,4,0),"The curve is always below zero.|The gradient is positive and decreasing.",
  "Separate the signs of F and its derivative.","The integral with C = 0 is ~F(x)=-5e^{1-x}~, always negative. Its derivative ~5e^{1-x}~ is positive.",
  "As x increases, ~1-x~ decreases. The positive gradient therefore shrinks. The curve rises and never reaches zero.",
  ["The curve is always below zero.","The gradient is positive and decreasing.","The curve crosses zero at x = 1.","The gradient is negative."]);
ask("Infer the inner rate","Suppose ~F'(x)=9e^{ax-1}~ and ~F(x)=-3e^{ax-1}+C~ for all real x. Find a and then the input where the exponent equals zero.",rate,start(0,5,0),[-3,"-1/3"],
  "Compare the constant multipliers of the same exponential.","The derivative of the given F is ~-3ae^{ax-1}~. Matching gives ~-3a=9~, so ~a=-3~.",
  "The exponent is now ~-3x-1~. It vanishes at ~x=-1/3~.","ordered");

section("Fit a curve with exact values",undefined,11,[11,12,13,14],
  "Use the point at which the exponent is zero to determine C. For a new point, simplify the whole exponent before calculating the height. For ~m>0~, ~e^{\\ln m}=m~ and ~e^{-\\ln m}=1/m~. Translate the graph to meet the given point. The shape and the change between endpoints stay fixed.",
  ["From 1 to a quarter","If ~F'(x)=8e^{-2x}~ and ~F(0)=3~, integration gives ~F(x)=-4e^{-2x}+7~. At ~x=\\ln2~, ~e^{-2\\ln2}=1/4~, so the height is ~-4/4+7=6~."]);
ask("Double the exponential part","Suppose ~F'(x)=4e^{2x}~ and ~F(0)=5~. In the form ~Ae^{2x}+C~, give C then ~F(\\tfrac12\\ln2)~.",point,start(0,1),[3,7],
  "Only the exponential part doubles.","The integral is ~2e^{2x}+C~. From ~2+C=5~ we get ~C=3~.",
  "The second exponent is ~\\ln2~. The height is ~2\\times2+3=7~.","ordered");
ask("Reach the horizontal axis","For ~F'(x)=6e^{-3x}~ and ~F(0)=-1~, find the height at ~x=\\tfrac13\\ln2~.",point,start(0,2),0,
  "The second exponent is negative.","Since ~F(x)=-2e^{-3x}+C~, the point gives ~-2+C=-1~, so ~C=1~.",
  "We have ~e^{-\\ln2}=1/2~. Hence the height is ~-2(1/2)+1=0~.");
ask("Move from a shifted origin","Let ~F'(x)=-3e^{x-1}~ with ~F(1)=1~. Give the constant in its exponential form, then the value at ~x=1+\\ln3~.",point,start(1,3),[4,-5],
  "Subtract 1 before evaluating the exponent.","The family is ~-3e^{x-1}+C~. At 1 this gives ~-3+C=1~, so ~C=4~.",
  "At the second input the exponent is ~\\ln3~. The new height is ~-3\\times3+4=-5~.","ordered");
ask("Evaluate a point further left","If ~F'(x)=2e^{1-2x}~ and ~F(1/2)=3~, what is ~F((1-\\ln2)/2)~?",point,start(-1,4),2,
  "Check the double negative when substituting.","We have ~F(x)=-e^{1-2x}+C~. At ~1/2~, ~-1+C=3~, giving ~C=4~.",
  "The exponent becomes ~1-(1-\\ln2)=\\ln2~. The height is ~-2+4=2~. This is smaller than 3, consistent with moving left on a rising curve.");
ask("Check a shifted condition","Which formula gives ~F'(x)=4e^{2x+2}~ and ~F(-1)=-2~?",point,start(0,5),"~2e^{2x+2}-4~",
  "Find the correct multiplier before testing the point.","Division by the inner rate gives ~F(x)=2e^{2x+2}+C~.",
  "At −1 the exponent is zero. Solve ~2+C=-2~ to get ~C=-4~. The correct curve is ~2e^{2x+2}-4~.",
  ["~4e^{2x+2}-6~","~2e^{2x+2}-2~","~2e^{2x+2}-4~"]);

section("Compare equal intervals",undefined,12,[16,17,18,19],
  "For ~F'(x)=we^{ax}~ with non-zero w and a, the change from x to ~x+h~ is ~\\frac wa e^{ax}(e^{ah}-1)~. Move one more step of width ~h>0~. Only the starting exponential changes, so the second change is the first multiplied by ~e^{ah}~. The ratio stays the same as the start moves. Test it with the two bars.",
  ["Two changes that halve","For ~F'(x)=6e^{-x}~, use ~F(x)=-6e^{-x}+C~. From 0 to ~\\ln2~ the change is ~-6(1/2-1)=3~. From ~\\ln2~ to ~2\\ln2~ it is ~-6(1/4-1/2)=3/2~. Both changes are positive."]);
ask("Double successive gains","Let ~F'(x)=3e^x~ and ~h=\\ln2~. Give the changes ~F(h)-F(0)~ and ~F(2h)-F(h)~ in order.",steps,start(0,1),[3,6],
  "Find the three exponential values first.","The integral is ~3e^x+C~. At ~0,h,2h~ the exponential takes values 1, 2 and 4.",
  "The consecutive changes are ~3(2-1)=3~ and ~3(4-2)=6~. The arbitrary constant cancels.","ordered");
ask("Halve successive gains","Suppose ~F'(x)=8e^{-2x}~. Starting at zero take two steps of width ~h=\\tfrac12\\ln2~. Give the two signed changes in order.",steps,start(0,2),[2,1],
  "The exponential is halved at each step.","We have ~F(x)=-4e^{-2x}+C~. Ignore the common constant when subtracting. The three remaining heights are −4, −2 and −1.",
  "The changes are ~-2-(-4)=2~ and ~-1-(-2)=1~. The falling positive rate gives smaller gains.","ordered");
ask("Keep the sign of a loss","For ~F'(x)=-6e^{3x}~, use ~h=\\tfrac13\\ln3~. Give the signed change from 0 to h, then from h to ~2h~.",steps,start(0,3),[-4,-12],
  "Expect both bars below zero. The factor between the changes is positive.","Use ~F(x)=-2e^{3x}+C~. At the three inputs the exponential values are 1, 3 and 9.",
  "The first change is ~-2(3-1)=-4~ and the second is ~-2(9-3)=-12~.","ordered");
ask("Begin at a negative input","For ~F'(x)=2e^{-x}~ and ~h=\\ln3~, find ~F(0)-F(-h)~ then ~F(h)-F(0)~.",steps,start(-1,4),[4,"4/3"],
  "When x is negative, the exponent here is positive.","Integrating gives ~-2e^{-x}+C~. At ~-h,0,h~ the exponential values are ~3,1,1/3~.",
  "The changes are ~-2(1-3)=4~ and ~-2(1/3-1)=4/3~. The second is one third of the first.","ordered");
ask("Reverse a step","Let ~F'(x)=4e^{2x}~ and ~h=\\tfrac12\\ln2~. The first displayed step goes from h to ~2h~. Give the reverse change ~F(h)-F(2h)~, then the forward change ~F(3h)-F(2h)~.",steps,start(1,5),[-4,8],
  "Reverse the sign of the first displayed change only.","The family is ~2e^{2x}+C~. At ~h,2h,3h~ the heights without C are 4, 8 and 16.",
  "The reverse change is ~4-8=-4~. The next forward change is ~16-8=8~.","ordered");
ask("Read a ratio of two losses","For ~F'(x)=-9e^{-3x}~, take steps of width ~h=\\tfrac13\\ln2~ starting at h. What is the second signed change divided by the first?",steps,start(1,6),"1/2",
  "The two losses have the same sign.","The family is ~3e^{-3x}+C~. Heights apart from C at ~h,2h,3h~ are ~3/2,3/4,3/8~.",
  "The changes are ~-3/4~ and ~-3/8~. Their ratio is ~(-3/8)/(-3/4)=1/2~.");

section("Add a second contribution",undefined,12,[22,24,27],
  "Separate the exponential and polynomial parts. Integrate each with its own rule and add one arbitrary constant for the sum. At x = 0 remember that ~e^0=1~. Compare the derivative of the whole answer with the lower graph.",
  ["One family for a sum","Integrating ~9e^{3x}-6x+4~ gives ~3e^{3x}-3x^2+4x+C~. Differentiating the three terms gives ~9e^{3x}~, ~-6x~ and 4. Any separate constants combine into C."]);
ask("Choose the correct sum","Which full family differentiates to ~6e^{2x}+4x-1~?",sum,start(0,1,0),"~3e^{2x}+2x^2-x+C~",
  "Check the exponential coefficient and the degree of each polynomial term.","Integration divides 6 by 2, replaces ~4x~ with ~2x^2~ and integrates −1 to ~-x~.",
  "The result is ~3e^{2x}+2x^2-x+C~. Differentiation restores all three terms.",
  ["~6e^{2x}+2x^2-x+C~","~3e^{2x}+2x^2-x+C~","~3e^{2x}+4x^2-1+C~"]);
ask("Keep a constant rate","For ~F'(x)=-4e^{-x}+6~, write ~F(x)=Ae^{-x}+Bx+C~. Give A then B.",sum,start(0,2,0),[4,6],
  "The exponential has a negative inner rate. The other term is constant.","Dividing −4 by −1 gives the exponential coefficient 4. Integrating 6 gives ~6x~.",
  "The result ~4e^{-x}+6x+C~ differentiates to ~-4e^{-x}+6~.","ordered");
ask("Use a point on a sum","Let ~F'(x)=e^x-2x~ and ~F(0)=3~. Write ~F(1)=ae+b~ with rational a and b. Give a then b.",sum,start(0,3,2),[1,1],
  "The exponential contributes 1 at zero.","The integral is ~e^x-x^2+C~. The point gives ~1+C=3~, so ~C=2~.",
  "At 1 we get ~e-1+2=e+1~. The two coefficients are both 1.","ordered");
ask("Check two readings on a mixed graph","If ~F'(x)=4e^{-2x}-2x+3~ and ~F(0)=-3~, find C in the integrated exponential and polynomial form, then ~F'(0)~.",sum,start(0,4,-1),[-1,7],
  "Apply the initial condition to F. Evaluate the gradient from the given expression.","Integration gives ~F(x)=-2e^{-2x}-x^2+3x+C~. At zero this means ~-2+C=-3~, so ~C=-1~.",
  "The gradient at zero is ~4e^0-0+3=7~.","ordered");
ask("Compare two negative coefficients","For ~\\int(-6e^{3x}-4x+2)\\,\\mathrm dx~, give the coefficients of ~e^{3x}~ and ~x^2~ respectively.",sum,start(0,5,0),[-2,-2],
  "Divide the first multiplier by the inner rate and the second by the new power.","We obtain ~-2e^{3x}-2x^2+2x+C~.",
  "Differentiating the first two terms gives ~-6e^{3x}~ and ~-4x~. Both requested coefficients are −2.","ordered");
ask("Find a minimum from an exponential gradient","Let ~F'(x)=2e^x-2~ and ~F(0)=5~. For ~F(x)=2e^x-2x+C~, give C and the minimum height in order.",sum,start(0,6,3),[3,5],
  "Use the sign of the gradient on either side of zero.","At zero we have ~2+C=5~, so ~C=3~. The equation ~2e^x-2=0~ gives ~x=0~.",
  "The gradient is negative to the left and positive to the right. Hence the minimum height is ~F(0)=5~.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Check the signed inner rate and keep the exponent unchanged. Include C in the family. For a change of height subtract in the order final minus initial, simplifying logarithms before evaluating.",
  ["A small exact change","For ~F'(x)=2e^{2x}~, use ~F(x)=e^{2x}+C~. From 0 to ~\\tfrac12\\ln5~ the exponential changes from 1 to 5. The change in height is 4."]);
ask("Keep the sign of the rate","Write the integral of ~10e^{1-4x}~ as ~Ae^{1-4x}+C~. Give A.",scale,start(10,6),"-5/2",
  "The derivative of the exponent is −4.","We need ~-4A=10~, hence ~A=-5/2~.",
  "The answer is ~-\\tfrac52e^{1-4x}+C~. Differentiating gives positive multiplier 10.");
ask("Combine two equal steps","If ~F'(x)=6e^{2x}~ and ~h=\\tfrac12\\ln3~, give the total change from 0 to ~2h~ and then the ratio of the second step's change to the first.",steps,start(0,7),[24,3],
  "The exponential triples from one endpoint to the next.","The integral is ~3e^{2x}+C~. At the three inputs the heights apart from C are 3, 9 and 27.",
  "The total change is ~27-3=24~. The two changes are 6 and 18, giving ratio ~18/6=3~.","ordered");
ask("Fit the last declining rate","Let ~F'(x)=9e^{3-3x}~ and ~F(1)=0~. Give C in the exponential form, then ~F(1+\\tfrac13\\ln2)~.",point,start(0,6),[3,"3/2"],
  "The first exponent is zero and the second is ~-\\ln2~.","Integrating gives ~F(x)=-3e^{3-3x}+C~. Thus ~-3+C=0~, so ~C=3~.",
  "At the new input the exponential equals ~1/2~. The height is ~-3/2+3=3/2~.","ordered");

export const amExponentialIntegralsDeck=assemble(additionalLessons[108],groups,cards,{model:scale,seed:start(2,1)},{
  hook:"A rate is positive and halves at each equal step. Can a negative exponential term describe the rising curve?",
  objective:"Integrate exponentials with linear exponents, fit a point and use exact logarithms to compare consecutive changes.",
  success:"I can check the multiplier by differentiation, explain a signed change and predict the ratio of changes over equal intervals.",
  codes:"0606 · 14.12 · Exponential integrals",
  homework:"Integrate ~-12e^{5-3x}+2x~. If ~F'(x)=5e^x~ and ~F(0)=2~, find ~F(\\ln4)~. For ~G'(x)=8e^{-2x}~, compare the changes on the first two intervals of width ~\\ln2~ starting at zero.",
  examples,notes:[
    ["Exponent","Keep the linear expression in the exponent unchanged."],
    ["Rate","Divide the multiplier by the signed coefficient of x."],
    ["Family","An arbitrary constant shifts heights without affecting the gradient."],
    ["Logarithms","An exponent of ln m gives m. Its negative gives the reciprocal."],
    ["Intervals","The ratio of consecutive changes depends on the rate and width, independently of the starting point."]
  ]
});
