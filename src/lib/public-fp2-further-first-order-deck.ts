import {advancedLessons} from "./public-advanced-lessons";
import type {FP2FurtherFirstOrderModel} from "./public-fp2-further-first-order-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2FurtherFirstOrderModel>();
const a="fp2FurtherFirstOrderRational",b="fp2FurtherFirstOrderCircular",c="fp2FurtherFirstOrderHyperbolic",d="fp2FurtherFirstOrderParts",e="fp2FurtherFirstOrderLimit";
const start=(...v:number[])=>[...v,0];

section("Find a logarithmic derivative",undefined,10,[1,2,4],
  "On an interval with ~g(x)\\ne0~, the coefficient ~P=g'/g~ gives the integrating factor g since ~(gy)'=g(y'+Py)~. Integration of P gives ~\\ln\\lvert g\\rvert~ plus a constant. A sign change of the whole factor is harmless on an interval where g has fixed sign. Check the original equation before specifying that interval.",
  ["A denominator that never vanishes","Solve ~y'+2xy/(1+x^2)=1~ with ~y(0)=2~. The denominator has derivative ~2x~, so ~((1+x^2)y)'=1+x^2~. Thus ~(1+x^2)y=x+x^3/3+C~ and ~C=2~. Divide the entire right side by ~1+x^2~. The solution holds for every real x."]);
ask("Reconstruct a power","Choose m so that ~(1+x^2)^m~ is an integrating factor for ~y'+6xy/(1+x^2)=x~.",
  a,start(4,0),3,"Compute the logarithmic derivative of the proposed factor.",
  "The ratio is ~2mx/(1+x^2)~.",
  "Matching the coefficient gives ~2m=6~, hence ~m=3~.");
ask("Integrate after multiplying","Given ~y'+2xy/(1+x^2)=4x/(1+x^2)~ and ~y(0)=3~, find ~y(2)~.",
  a,start(6,0),"11/5","Multiply by the denominator.",
  "The product derivative is ~4x~, hence ~(1+x^2)y=2x^2+3~ using the initial value.",
  "At 2 this yields ~5y=11~, so ~y=11/5~.");
ask("Track the separation","Two solutions of ~y'+2xy/(1+x^2)=1~ differ by 6 at zero. Find their absolute difference at ~x=2~.",
  a,start(5,1),"6/5","Subtract the two differential equations.",
  "Their difference d satisfies ~((1+x^2)d)'=0~, so the product has constant magnitude 6.",
  "At 2 the gap is ~6/(1+4)=6/5~.");
ask("A reciprocal factor","On ~x>1~, ~y'-2xy/(x^2-1)=x^2-1~. Find a and b so that ~y=(x^2-1)^a(bx+C)~ is the general solution.",
  a,start(2,1),[1,1],"Use the negative logarithmic derivative.",
  "The factor is ~1/(x^2-1)~, giving ~(y/(x^2-1))'=1~.",
  "Integrate and rearrange to obtain ~y=(x^2-1)(x+C)~, so both values equal 1.","ordered");
ask("Choose a connected interval","For ~y'+2xy/(x^2-4)=1~ with an initial value at zero, which is the largest interval containing zero where the coefficients are continuous?",
  a,start(7,0),"~-2<x<2~","Factor the denominator.",
  "The two singular points are ~-2~ and 2.",
  "The connected interval containing zero lies strictly between them.",["~x<2~","~-2<x<2~","All real x"]);

section("Use circular functions in radians",undefined,10,[6,7,9,10],
  "The identities ~(\\sin x)'/\\sin x=\\cot x~ and ~(\\sec x)'/\\sec x=\\tan x~ identify two useful factors. In particular, ~\\int\\tan x\\,dx=-\\ln\\lvert\\cos x\\rvert+C~. Check the sign. Use an interval that avoids zeros of any denominator.",
  ["A cotangent coefficient","Solve ~y'+y\\cot x=2\\cos x~ on ~0<x<\\pi~. Multiplication by ~\\sin x~ gives ~(y\\sin x)'=2\\sin x\\cos x~. Integrating gives ~y=\\sin x+C/\\sin x~. If ~y(\\pi/2)=2~, then ~C=1~. The solution becomes unbounded as x approaches either endpoint."]);
ask("Check a trigonometric factor","Which factor works for ~y'+y\\tan x=3~ on ~-\\pi/2<x<\\pi/2~?",
  b,start(4,0),"~\\sec x~","A correct factor has logarithmic derivative ~\\tan x~.",
  "The logarithmic derivative of cosine is ~-\\tan x~.",
  "Taking its reciprocal reverses the sign. The factor is ~\\sec x~.",["~\\cos x~","~\\sin x~","~\\sec x~"]);
ask("Determine a circular constant","On ~0<x<\\pi~, solve ~y'+y\\cot x=2\\cos x~ with ~y(\\pi/6)=5/2~. Find C in ~y=\\sin x+C/\\sin x~.",
  b,start(3,0),1,"Use the exact sine at the given angle.",
  "The equation becomes ~5/2=1/2+2C~.",
  "Subtracting ~1/2~ gives ~2=2C~, so ~C=1~.");
ask("Cancel the cosine","On ~-\\pi/2<x<\\pi/2~, ~y'+y\\tan x=4\\cos x~ and ~y(0)=-1~. Write ~y=(ax+b)\\cos x~. Give a and b.",
  b,start(2,1),[4,-1],"Multiply by ~\\sec x~.",
  "We have ~(y\\sec x)'=4~, giving ~y=(4x+C)\\cos x~.",
  "The value at zero fixes ~C=-1~, so ~a=4,b=-1~.","ordered");
ask("Include the chain factor","For ~y'+2y\\cot(2x)=1~ on ~0<x<\\pi/2~, choose k so that ~\\sin^k(2x)~ is an integrating factor.",
  b,start(6,1),1,"The argument of sine is twice x.",
  "The logarithmic derivative is ~2k\\cot(2x)~.",
  "It equals the required coefficient for ~k=1~.");
ask("A second circular interval","On ~0<x<\\pi~, ~y'+y\\cot x=3~ and ~y(\\pi/2)=2~. Find a and b in ~y=(a\\cos x+b)/\\sin x~.",
  b,start(7,0),[-3,2],"Integrate ~3\\sin x~ after multiplying.",
  "We obtain ~y\\sin x=-3\\cos x+C~.",
  "At ~\\pi/2~ this gives ~C=2~, so the pair is ~-3,2~.","ordered");

section("Match the hyperbolic coefficient",undefined,11,[11,12,14,15],
  "Since ~(\\cosh x)'=\\sinh x~ and ~(\\sinh x)'=\\cosh x~, the coefficient ~\\tanh x~ gives factor ~\\cosh x~, whereas ~\\coth x~ gives factor ~\\sinh x~. Only the latter factor vanishes at zero. Use ~\\cosh^2 x-\\sinh^2 x=1~ to simplify checks.",
  ["An exact initial value","Solve ~y'+y\\tanh x=1~ with ~y(0)=2~. The product derivative is ~(y\\cosh x)'=\\cosh x~, so ~y\\cosh x=\\sinh x+2~. Thus ~y=\\tanh x+2/\\cosh x~. Its derivative is ~(1-2\\sinh x)/\\cosh^2 x~, which changes sign at ~\\sinh x=1/2~."]);
ask("Choose a factor on the whole line","Which non-zero integrating factor works for ~y'+y\\tanh x=x~ on all real x?",
  c,start(4,0),"~\\cosh x~","Compare derivative divided by function.",
  "For ~\\cosh x~ the ratio is ~\\sinh x/\\cosh x=\\tanh x~.",
  "Also ~\\cosh x\\ge1~ everywhere. The reciprocal gives the wrong sign.",["~\\cosh x~","~\\sinh x~","~1/\\cosh x~"]);
ask("Use a logarithmic input","Given ~y\\cosh x=\\sinh x+C~ and ~y(\\ln2)=3~, find C.",
  c,start(5,0),3,"Express the hyperbolic functions using ~e^x~ and ~e^{-x}~.",
  "At ~\\ln2~, ~\\cosh x=5/4~ and ~\\sinh x=3/4~.",
  "Thus ~C=3(5/4)-3/4=3~.");
ask("Recover the initial slope","If ~y'+y\\tanh x=7~ and ~y(0)=4~, what is ~y'(0)~?",
  c,start(2,1),7,"Evaluate the coefficient of y at zero.",
  "Since ~\\tanh0=0~, the y term vanishes.",
  "This leaves ~y'(0)=7~, regardless of the initial height.");
ask("Product with a constant derivative","Solve ~y'+y\\tanh x=3/\\cosh x~ with ~y(0)=5~. Give a and b in ~y=(ax+b)/\\cosh x~.",
  c,start(6,0),[3,5],"A factor cancels the denominator.",
  "Multiplying through gives ~(y\\cosh x)'=3~, so ~y\\cosh x=3x+C~.",
  "Since ~\\cosh0=1~, ~C=5~. The coefficients are 3 and 5.","ordered");
ask("Determine the turning level","The curve ~y=(\\sinh x+4)/\\cosh x~ has a turning point at ~x=u~. Find ~\\sinh u~.",
  c,start(3,1),"1/4","Differentiate the quotient and simplify its numerator.",
  "The numerator becomes ~\\cosh^2 x-\\sinh^2 x-4\\sinh x=1-4\\sinh x~.",
  "The denominator is positive. The numerator changes sign when ~\\sinh u=1/4~.");

section("Integrate the right side carefully",undefined,10,[16,17,19],
  "The integrating factor may leave a product requiring integration by parts. In ~\\int u\\,dv=uv-\\int v\\,du~, choose u so its derivative simplifies the remaining integral. A check by differentiation can catch a missing factor before you divide by the integrating factor.",
  ["A logarithm inside the product","On ~x>0~, solve ~y'+y/x=2\\ln x~, ~y(1)=3/2~. Multiply by x to get ~(xy)'=2x\\ln x~. Taking ~u=\\ln x~ and ~dv=2x\\,dx~ gives ~xy=x^2\\ln x-x^2/2+C~. The initial condition gives ~C=2~, so ~y=x\\ln x-x/2+2/x~."]);
ask("Check the antiderivative","Find k so that ~x^2\\ln x+kx^2~ differentiates to ~2x\\ln x~ on ~x>0~.",
  d,start(1,0),"-1/2","Differentiate the first product as well as the correction.",
  "Differentiation gives ~2x\\ln x+x+2kx~.",
  "The last terms vanish when ~1+2k=0~, so ~k=-1/2~.");
ask("Integrate by parts after multiplying","On ~x>0~, solve ~xy'+y=xe^x~. Give a and b in ~xy=(ax+b)e^x+C~.",
  d,start(4,0),[1,-1],"Use ~u=x~ and ~dv=e^x\\,dx~.",
  "The left side is the derivative of ~xy~. The right side integrates to ~xe^x-e^x+C~.",
  "Comparing with the proposed form gives ~1,-1~.","ordered");
ask("Keep the correct constant","For ~y=x\\ln x-x/2+C/x~, suppose ~y(1)=-3~. Find C.",
  d,start(2,1),"-5/2","Use ~\\ln1=0~.",
  "The equation is ~-3=-1/2+C~.",
  "Add ~1/2~ to get ~C=-5/2~.");
ask("Turn the value into a slope","On ~x>0~, ~y'+y/x=2\\ln x~ with ~y(1)=3/2~. Find ~y'(1)~ without integrating.",
  d,start(0,0),"-3/2","Substitute into the differential equation itself.",
  "At 1 the right side is zero and the other left term is ~3/2~.",
  "Hence ~y'(1)=-3/2~.");
ask("Integrate a trigonometric product","Solve ~y'+y\\cot x=x~ on ~0<x<\\pi~. Write ~y\\sin x=ax\\cos x+b\\sin x+C~. Give a and b.",
  d,start(6,0),[-1,1],"The new right side is ~x\\sin x~.",
  "Integrating by parts gives ~-x\\cos x+\\int\\cos x\\,dx~.",
  "This is ~-x\\cos x+\\sin x+C~, yielding ~-1,1~.","ordered");

section("Interpret a condition at a singular point",undefined,12,[21,22,24,26],
  "An ordinary initial value requires the coefficients to be defined there. A one-sided limiting condition instead constrains a solution on the adjacent interval. Solve on that interval first. Work with the numerator and denominator before taking a limit.",
  ["Exclude an unbounded term","On ~x>0~, solve ~y'+y\\coth x=\\cosh x~ if y stays bounded as ~x\\to0^+~. Multiplication by ~\\sinh x~ gives ~(y\\sinh x)'=\\sinh x\\cosh x~. Hence ~y=\\sinh x/2+C/\\sinh x~. Boundedness forces ~C=0~, so y tends to 0. The original coefficient remains undefined at zero."]);
ask("A coefficient with a pole","On ~x>0~, choose m so that ~\\sinh^m x~ is an integrating factor for ~y'+3y\\coth x=1~.",
  e,start(3,0),3,"Use the derivative of the logarithm of the proposed factor.",
  "The ratio of its derivative to itself is ~m\\coth x~.",
  "Compare with ~3\\coth x~ to obtain 3.");
ask("A bounded hyperbolic solution","On ~x>0~, ~y'+y\\coth x=6\\cosh x~. Write the solution bounded near zero as ~y=k\\sinh x~. Find k.",
  e,start(1,1),3,"Look for the derivative of ~\\sinh^2 x~.",
  "After multiplication and integration, ~y\\sinh x=3\\sinh^2 x+C~.",
  "Boundedness forces ~C=0~. Dividing gives ~y=3\\sinh x~.");
ask("Remove the pole before taking a limit","On ~x>0~, ~y=(\\cosh x+C)/\\sinh x~ has a finite limit as ~x\\to0^+~. Find C.",
  e,start(2,0),-1,"The denominator tends to zero.",
  "The numerator must also tend to zero, so ~1+C=0~.",
  "With ~C=-1~, the ratio is ~\\tanh(x/2)~, which tends to zero.");
ask("Recover the limiting value","For ~x>0~, ~xy'+y=4+x~. Find the finite limit of y as ~x\\to0^+~ if it exists.",
  e,start(4,1),4,"Start from the product equation and divide by x only after integrating.",
  "We obtain ~xy=4x+x^2/2+C~, hence ~y=4+x/2+C/x~.",
  "A finite limit requires ~C=0~. The limit is 4.");
ask("A non-zero initial input","On ~x>0~, ~y\\sinh x=\\sinh^2 x/2+C~. Find C if ~y(\\ln2)=2~.",
  e,start(7,0),"39/32","Evaluate ~\\sinh(\\ln2)~ exactly.",
  "We have ~\\sinh(\\ln2)=3/4~, so ~C=2(3/4)-(3/4)^2/2~.",
  "Hence ~C=3/2-9/32=39/32~.");
ask("Decide whether the condition is possible","On ~x>0~, solutions have form ~y=\\sinh x/2+C/\\sinh x~. Can one tend to 5 as ~x\\to0^+~?",
  e,start(5,1),"No, the only finite limit is zero","Distinguish zero and non-zero C.",
  "A non-zero C makes the reciprocal term unbounded.",
  "Setting ~C=0~ leaves half the hyperbolic sine, which tends to zero. The requested limit is impossible.",["Yes, choose C equal to 5","No, the only finite limit is zero","Yes, choose C equal to zero"]);
ask("Negative interval","On ~x<0~, ~y'+y/x=2~ and ~y(-1)=3~. Find ~y(-2)~.",
  e,start(0,0),0,"The negative factor x still gives a valid product derivative.",
  "Integrating ~(xy)'=2x~ gives ~xy=x^2+C~. Substitution gives ~-3=1+C~, hence ~C=-4~.",
  "At ~x=-2~, ~xy=4-4=0~, so ~y=0~.");

section("Verify the full interval",undefined,7,[28,29,30],
  "Check the coefficient, the product derivative, the arbitrary constant and the interval containing the data. If using a limiting condition, show the limit after eliminating the forbidden term. A removable feature of a solution formula need not remove a singularity of the equation.",
  ["An interval around the origin","Solve ~y'-y\\tan x=\\cos x~ with ~y(0)=1~ for ~-\\pi/2<x<\\pi/2~. Use ~\\cos x~ as the factor. Integration gives ~y\\cos x=\\int\\cos^2 x\\,dx=x/2+\\sin(2x)/4+C~. The data give ~C=1~. Differentiating the product recovers ~\\cos^2 x~, and division by cosine is valid throughout this interval."]);
ask("Exit · A quadratic denominator","Given ~y'+2xy/(1+x^2)=6x/(1+x^2)~ and ~y(0)=1~, find ~y(1)~.",
  a,start(3,1),2,"Multiply by ~1+x^2~.",
  "The integrated equation is ~(1+x^2)y=3x^2+1~.",
  "At 1 this gives ~2y=4~, hence ~y=2~.");
ask("Exit · A product with sine","On ~0<x<\\pi~, ~y'+y\\cot x=2\\cos x~ and ~y(\\pi/2)=4~. Find the constant in ~y\\sin x=\\sin^2 x+C~.",
  b,start(5,0),3,"At the given point the sine equals one.",
  "The product equation gives ~4(1)=1+C~.",
  "Subtract 1 to obtain 3.");
ask("Exit · A hyperbolic value","For ~y\\cosh x=\\sinh x+2~, find ~y(\\ln2)~.",
  c,start(4,1),"11/5","Evaluate both hyperbolic functions at the same input.",
  "The numerator is ~3/4+2=11/4~ and the denominator is ~5/4~.",
  "Their ratio is ~11/5~.");

export const fp2FurtherFirstOrderDeck=assemble(advancedLessons.find(l=>l.id==="fp2FurtherFirstOrder")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"When can a solution stay finite even though the coefficient of y becomes unbounded?",
  objective:"Recognise logarithmic derivatives, integrate the product equation and use point or limiting data on a valid interval.",
  success:"I can choose circular and hyperbolic factors, integrate by parts and justify an interval or a one-sided limit.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Solve ~y'+y\\cot x=x~ on ~0<x<\\pi~. Find the solution with a finite limit as ~x\\to0^+~ and verify that limit. Decide whether this same solution stays bounded at the other endpoint.",
  examples,notes:[
    ["Factor","If ~P=g'/g~, use g on an interval where it does not vanish."],
    ["Sign","The factors for ~\\tan x~ and ~-\\tan x~ are reciprocal."],
    ["Hyperbolic","Distinguish ~\\cosh x~ from ~\\sinh x~ at zero."],
    ["Integration","Differentiate a proposed antiderivative before dividing."],
    ["Endpoint","Take a limit from within the specified interval."]
  ]
});
