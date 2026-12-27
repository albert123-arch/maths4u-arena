import {additionalLessons} from "./public-additional-lessons";
import type {AmReverseDifferentiationModel} from "./public-am-reverse-differentiation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmReverseDifferentiationModel>();
const undo="amUndoFactor",family="amCurveFamily",fit="amFitCurve",delta="amTwoHeights",twice="amTwice";
const start=(...v:number[])=>[...v,0];

section("Work backwards from a derivative",undefined,10,[1,2,5],
  "If ~F'(x)=f(x)~, we call F an antiderivative of f. The notation ~\\int f(x)\\,\\mathrm dx=F(x)+C~ describes all antiderivatives on an interval. C is an arbitrary constant. To reverse a power, choose the new exponent, then undo the multiplier that differentiation creates. Differentiate your answer to check it.",
  ["A coefficient that cancels","To recover a function with gradient ~8x^3~, try ~Ax^4+C~. Its derivative is ~4Ax^3~. Solving ~4A=8~ gives 2, so ~\\int 8x^3\\,\\mathrm dx=2x^4+C~."]);
ask("Reverse a linear gradient","Find A if the family ~F(x)=Ax^2+C~ has gradient ~10x~ for all x.",undo,start(4,1),5,
  "Slide the coefficient until the derivative bars match.","Differentiating gives ~F'(x)=2Ax~ since the derivative of C is zero.",
  "Match coefficients to get ~2A=10~, so ~A=5~. The full family is ~5x^2+C~.");
ask("Keep a negative multiplier","Find A in ~\\int -6x^2\\,\\mathrm dx=Ax^3+C~.",undo,start(4,2),-2,
  "Check the sign as well as the size of the bar.","Differentiating the proposed result gives ~3Ax^2~.",
  "Solve ~3A=-6~. The coefficient is −2, so the family is ~-2x^3+C~.");
ask("Restore a constant gradient","Every tangent to a curve has gradient −4. Which expression describes the complete family?",undo,start(0,3),"~-4x+C~",
  "A constant function has gradient zero.","The derivative of ~-4x~ is −4. A vertical shift keeps that derivative.",
  "All these curves are parallel lines with equation ~F(x)=-4x+C~.",
  ["~-4+C~","~-4x+C~","~-2x^2+C~"]);
ask("Reconstruct a fourth power","Find the coefficient of ~x^4~ in an antiderivative of ~12x^3~.",undo,start(4,4),3,
  "The new power multiplies its coefficient on differentiation.","If ~F(x)=Ax^4+C~, then ~F'(x)=4Ax^3~.",
  "Thus ~4A=12~ and the coefficient is 3. The arbitrary constant does not affect this coefficient.");
ask("Recover the missing half","For ~F'(x)=x~, find A in the family ~F(x)=Ax^2+C~.",undo,start(2,5),"1/2",
  "The coefficient of the given x is 1.","The derivative of ~Ax^2~ is ~2Ax~, so ~2A=1~.",
  "Therefore ~A=1/2~. Differentiating ~x^2/2+C~ returns x.");

section("Move through a family of curves",undefined,10,[6,7,9,10],
  "Two functions on an interval with the same derivative differ by a constant. Their difference has zero gradient throughout the interval. On the model, compare the upper graph with its gradient below while raising the curve. A vertical shift changes the height at every input by the same amount.",
  ["A gradient with two terms","Given ~F'(x)=4x-1~, try ~F(x)=2x^2-x+C~. Differentiating returns ~4x-1~. With ~C=3~ and ~C=-2~, the two heights at 1 are 4 and −1, but both gradients are 3."]);
ask("Recognise an entire family","Select all the listed functions whose derivative is ~2x-3~ for every x.",family,start(2,1,2),"~x^2-3x+2~|~x^2-3x-5~",
  "Check each power of x. A constant alone cannot change the derivative.","Both ~x^2-3x+2~ and ~x^2-3x-5~ differentiate to ~2x-3~.",
  "The other suggestions give ~2x+3~ or ~2x~. The complete family is ~x^2-3x+C~.",
  ["~x^2-3x+2~","~x^2+3x-5~","~x^2-3x-5~","~x^2-3~"]);
ask("Raise the curve without changing the slope","For ~F(x)=2x^3+C~, increase C from −2 to 3. At ~x=1~, give the change in height and the change in gradient, in order.",family,start(2,2,-2),[5,0],
  "Compare the upper dot with the dot on the gradient graph.","The height rises from ~2-2=0~ to ~2+3=5~.",
  "The gradient ~6x^2~ is 6 at 1 for both curves. Its change is 0.","ordered");
ask("Find a height and a gradient","A member of the family ~F(x)=3x^2+2x+C~ has ~C=-4~. At ~x=-1~, give the height then the gradient.",family,start(-2,3,-4),[-3,-4],
  "Use the given constant only in the height calculation.","Substitute into the curve to get ~3-2-4=-3~.",
  "The derivative is ~6x+2~, so the gradient at −1 is ~-6+2=-4~.","ordered");
ask("Reverse zero","Which expression represents every function with derivative zero throughout an interval? Here C may be any real constant.",family,start(1,7,3),"~F(x)=C~",
  "Try several heights of the horizontal line.","A zero gradient throughout the interval means the height stays constant.",
  "Every constant differentiates to zero. Choosing only zero would omit all other horizontal lines.",
  ["~F(x)=0~ only","~F(x)=Cx~","~F(x)=C~"]);
ask("Spot the dropped term","A proposed antiderivative of ~-3x^2+4x+1~ is ~-x^3+2x^2+C~. What coefficient of x must be added to the proposal?",family,start(2,8,0),1,
  "Differentiate the proposal and compare term by term.","Its derivative is ~-3x^2+4x~, which lacks the constant 1.",
  "The missing term is x, with coefficient 1. The corrected family is ~-x^3+2x^2+x+C~.");

section("Use a point to fix the constant",undefined,12,[11,12,14,16],
  "First obtain the family. For a given point ~(a,b)~, insert x equal to a and the function value equal to b. Solve for C, then check both the point and the derivative. The ring in the model marks the required height.",
  ["One curve through a marked point","Let ~F'(x)=6x-4~ with ~F(2)=7~. The family is ~3x^2-4x+C~. At 2 the condition is ~12-8+C=7~, giving ~C=3~. The curve ~3x^2-4x+3~ has the required gradient and height."]);
ask("Shift a quadratic onto its point","Suppose ~F'(x)=2x-3~ and ~F(2)=5~. Find the value of C in ~F(x)=x^2-3x+C~.",fit,start(0,1),7,
  "Read the height at 2 before making the shift.","With zero constant the height is ~4-6=-2~. The required height is 5.",
  "Solve ~-2+C=5~ to get 7. The derivative of the shifted curve remains ~2x-3~.");
ask("Fit a negative input","For ~F'(x)=6x+2~ and ~F(-1)=-2~, find ~F(0)~.",fit,start(0,2),-3,
  "In a polynomial written with a separate constant, the constant equals the value at zero.","The family is ~3x^2+2x+C~. The given point gives ~3-2+C=-2~.",
  "So ~C=-3~ and ~F(0)=-3~.");
ask("Choose the curve through an intercept","A curve has gradient ~4-2x~ and passes through ~(1,0)~. Which is its equation?",fit,start(0,3),"~F(x)=4x-x^2-3~",
  "A valid result must pass both tests.","Reverse the two terms to get ~4x-x^2+C~. Then ~4-1+C=0~, so ~C=-3~.",
  "The curve ~4x-x^2-3~ gives zero at 1 and differentiates to ~4-2x~.",
  ["~F(x)=4x-x^2+3~","~F(x)=4x-x^2-3~","~F(x)=2x^2-2~"]);
ask("Predict a new height","A function satisfies ~F'(x)=3x^2-3~ and ~F(-2)=2~. Give the value of the integration constant in ~x^3-3x+C~, then ~F(1)~.",fit,start(1,4),[4,2],
  "Keep the negative input in brackets when cubing.","At −2 the equation is ~-8+6+C=2~, so ~C=4~.",
  "Now evaluate the particular curve at 1. The height is ~1-3+4=2~.","ordered");
ask("Check three terms at a point","Given ~F'(x)=-3x^2+4x+1~ and ~F(2)=6~, find ~F(-1)~.",fit,start(-2,5),6,
  "Recover the linear term as well as the two higher powers.","For ~F(x)=-x^3+2x^2+x+C~, substitution gives ~-8+8+2+C=6~, so ~C=4~.",
  "Then ~F(-1)=1+2-1+4=6~.");
ask("Distinguish a point from a gradient","A function has ~F'(x)=4~ for every x and ~F(-1)=1~. Find its intercept on the vertical axis, then its value at 2.",fit,start(0,6),[5,13],
  "The given gradient determines the slope of the line.","The family is ~4x+C~. At −1 the equation ~-4+C=1~ gives 5.",
  "The vertical intercept is 5 and ~F(2)=8+5=13~.","ordered");

section("Compare heights without choosing a curve",undefined,9,[17,18,20],
  "If ~F(x)=G(x)+C~, subtracting two heights gives ~F(b)-F(a)=G(b)-G(a)~. The constants cancel. You can find the change using the gradient alone. To find an individual height, you still need a starting value.",
  ["What cancels?","Suppose ~F'(x)=2x+1~. Then ~F(x)=x^2+x+C~. The change from 1 to 3 is ~(12+C)-(2+C)=10~ for every C. A starting height of −4 would give a final height of 6."]);
ask("Use the end minus the start","Given ~F'(x)=2x-3~, find ~F(2)-F(-1)~ without finding C.",delta,start(4,1,3),-6,
  "Start with the member whose constant is zero.","Use ~G(x)=x^2-3x~. Its heights are ~G(2)=-2~ and ~G(-1)=4~.",
  "The constants cancel, giving ~-2-4=-6~. The height has fallen.");
ask("Travel to a smaller input","If ~F'(x)=6x^2~, find the signed change in F as x moves from −1 to −2.",delta,start(-4,2,4),-14,
  "A positive gradient does not require an increase when moving left.","Reverse the gradient to get ~2x^3+C~. At −2 the height is ~-16+C~ and at −1 it is ~-2+C~.",
  "Subtract in the direction of travel. The result is ~(-16+C)-(-2+C)=-14~.");
ask("Test a second point","A curve has gradient ~6x+2~ and passes through ~(-1,5)~. What height must it have at 2?",delta,start(4,3,4),20,
  "Use the height difference for ~3x^2+2x~.","The change is ~(12+4)-(3-2)=15~.",
  "The starting height is 5, so the required height is ~5+15=20~.");
ask("Explain matching heights","For ~F'(x)=3x^2-3~, find ~F(2)-F(-1)~.",delta,start(4,5,-2),0,
  "Use one member of the family and test both inputs.","The family ~x^3-3x+C~ has heights ~8-6+C~ and ~-1+3+C~.",
  "Both simplify to ~2+C~, so the difference is zero. The curve can still change height between the two inputs.");
ask("Check two proposed measurements","A curve with gradient ~4-2x~ has height −3 at −1. A reading of 6 is proposed at 1. Give the true height at 1, then the signed correction to add to 6.",delta,start(2,4,2),[5,-1],
  "The required correction is the true height minus the proposed reading.","For ~G(x)=4x-x^2~ the change from −1 to 1 is ~3-(-5)=8~.",
  "The true height is ~-3+8=5~. The correction is ~5-6=-1~.","ordered");

section("Recover a curve in two steps",undefined,13,[23,24,25,27],
  "With a second derivative, reverse differentiation twice. Use A for the first constant in the gradient. In the curve this produces a term ~Ax~ and a new constant B. A gradient condition fixes A and a height condition then fixes B. Verify both by substitution.",
  ["Two independent conditions","Let ~F''(x)=6~, ~F'(1)=4~ and ~F(0)=5~. From ~F'(x)=6x+A~ we obtain ~A=-2~. Then ~F(x)=3x^2-2x+B~ gives ~B=5~. The two checks are ~F'(1)=6-2=4~ and ~F(0)=5~."]);
ask("Recover the first constant","For ~F''(x)=6x~ and ~F'(1)=1~, find A in ~F'(x)=3x^2+A~.",twice,start(0,1,0),-2,
  "Use only the gradient condition for A.","Substitution into the first antiderivative gives ~3(1)^2+A=1~.",
  "Therefore ~A=-2~. Differentiating ~3x^2-2~ gives ~6x~.");
ask("Use both rings","A curve has ~F''(x)=6x~, ~F'(1)=1~ and ~F(0)=4~. In ~F(x)=x^3+Ax+B~, give A then B.",twice,start(1,1,0),[-2,4],
  "Meet the lower target first. A change in B leaves that target fixed.","Differentiation gives ~F'(x)=3x^2+A~. At 1 we need ~3+A=1~, so ~A=-2~.",
  "Now ~F(0)=B=4~. This gives the required curve ~x^3-2x+4~.","ordered");
ask("Use conditions at different inputs","Let ~F''(x)=4~, ~F'(-1)=-1~ and ~F(1)=-1~. Find A and B in ~F(x)=2x^2+Ax+B~, in order.",twice,start(0,2,0),[3,-6],
  "Keep the two inputs attached to the correct equations.","The gradient is ~4x+A~. The condition ~-4+A=-1~ gives 3.",
  "The height condition gives ~2+3+B=-1~, so ~B=-6~.","ordered");
ask("Reconstruct a cubic from a linear second derivative","Suppose ~F''(x)=-6x+4~, ~F'(2)=-3~ and ~F(-1)=6~. Find ~F(0)~.",twice,start(0,3,-1),4,
  "Recover the gradient first. The final constant will give the intercept.","The gradient is ~-3x^2+4x+A~. At 2, ~-12+8+A=-3~, so ~A=1~.",
  "Thus ~F(x)=-x^3+2x^2+x+B~. At −1, ~1+2-1+B=6~, giving ~F(0)=B=4~.");
ask("Use a horizontal tangent","Let ~F''(x)=-2~, ~F'(0)=4~ and ~F(2)=1~. Find the input where the tangent is horizontal, then the height there.",twice,start(1,4,2),[2,1],
  "Use the gradient condition to locate the horizontal tangent.","From ~F'(x)=-2x+A~ and ~F'(0)=4~ we get ~-2x+4~. This vanishes at 2.",
  "The given height at that input is 1. The particular curve is ~-x^2+4x-3~.","ordered");
ask("Reverse zero twice","If ~F''(x)=0~, ~F'(1)=-2~ and ~F(-2)=3~, find the slope and vertical intercept in order.",twice,start(0,5,0),[-2,-1],
  "A zero second derivative allows a non-zero constant gradient.","The gradient is a constant A and ~F'(1)=-2~, so ~F(x)=-2x+B~.",
  "At −2 we need ~4+B=3~, giving ~B=-1~. This is a sloping line.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Check the proposed curve by differentiating. Report a complete family when there is no point condition and use the given information to determine each constant when there is one.",
  ["A quick consistency check","The curve ~F(x)=4x^3-2x+5~ has gradient ~12x^2-2~ and height 7 at 1. Without a height condition, replace 5 by C to describe the whole family."]);
ask("Recover a fractional coefficient","Find A if ~\\int -6x^3\\,\\mathrm dx=Ax^4+C~.",undo,start(-2,7),"-3/2",
  "Differentiate the proposed fourth power.","The derivative is ~4Ax^3~, so the coefficients satisfy ~4A=-6~.",
  "Divide by 4 to get ~A=-3/2~. The arbitrary constant remains in the family.");
ask("Find a particular cubic","If ~F'(x)=6x^2~ and ~F(-1)=5~, give the constant in ~F(x)=2x^3+C~, then ~F(1)~.",fit,start(2,7),[7,9],
  "Insert the negative input first.","The point condition gives ~-2+C=5~, hence ~C=7~.",
  "At 1 the height is ~2+7=9~.","ordered");
ask("Check a final prediction","For ~F''(x)=-2~, ~F'(0)=4~ and ~F(2)=1~, find ~F(0)~ and ~F(1)~ in order.",twice,start(4,4,0),[-3,0],
  "Keep a separate constant for each integration.","The gradient is ~-2x+4~. Integrating again gives ~F(x)=-x^2+4x+B~.",
  "Use ~-4+8+B=1~ to get ~B=-3~. The two heights are −3 and ~-1+4-3=0~.","ordered");

export const amReverseDifferentiationDeck=assemble(additionalLessons[103],groups,cards,{model:undo,seed:start(2,4)},{
  hook:"Several curves have exactly the same gradient at every input. Which extra measurement would identify one of them?",
  objective:"Reverse differentiation, explain the arbitrary constant and use gradient and height conditions to recover particular curves.",
  success:"I can verify a family by differentiation, cancel a common constant and check a recovered curve against its conditions.",
  codes:"0606 · 14.10 · Integration as reverse differentiation",
  homework:"Find the family with gradient ~15x^2-4~. Find the member through ~(1,6)~ and evaluate its height at −1. Recover a curve if ~F''(x)=12x~, ~F'(0)=3~ and ~F(1)=1~.",
  examples,notes:[
    ["Undo","Choose a function whose derivative is the required expression."],
    ["Family","Include an arbitrary constant when integrating indefinitely."],
    ["Point","Substitute the input and the height into the recovered curve."],
    ["Difference","Subtract in the direction of the change."],
    ["Twice","One constant enters the gradient and another enters the height."]
  ]
});
