import {advancedLessons} from "./public-advanced-lessons";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {p3TrigLogIntegralsDeck as source} from "./public-p3-trig-log-integrals-deck";
import type {P2TrigonometricIntegralsModel} from "./public-p2-trigonometric-integrals-tools";

const {groups,cards,examples,section,ask}=lessonCards<P2TrigonometricIntegralsModel>();
const balance="p2BalanceSquares",tan="p2TanSquare",area="p2ProductArea";
const start=(probe:number,i=0,j=0)=>[probe,i,j,0];
groups.push(...source.groups.slice(0,2));
examples.push(...source.examples.slice(0,2));
cards.push(...source.fullLesson.slice(0,9),{...source.fullLesson[9],model:tan,seed:start(4)});

section("Collect the two squares",undefined,11,[11,12,13,15],
  "When two squares have the same angle, collect the constant terms and the doubled cosine separately. In ~a\\sin^2u+b\\cos^2u~ the constant is ~(a+b)/2~ and the coefficient of ~\\cos(2u)~ is ~(b-a)/2~.",
  ["A check at zero","For ~3\\sin^2 x+7\\cos^2 x~, the rewrite is ~5+2\\cos(2x)~. Its value at zero is 7, as required. Integrate to obtain ~5x+\\sin(2x)+C~. Differentiating gives the same constant and wave."]);
ask("Subtract the shared part","For all x, ~6\\sin^2 x+2\\cos^2 x=A+B\\cos(2x)~. Give A then B.",
  balance,start(4,1),[4,-2],"Evaluate the identity at zero and at a right angle.",
  "The constant terms add to ~6/2+2/2=4~. The doubled cosine has coefficient ~-6/2+2/2=-2~.",
  "Thus ~A=4~ and ~B=-2~. At zero the expression is ~4-2=2~, agreeing with the original.","ordered");
ask("A weighted pair","Write a primitive of ~2\\sin^2(3x)+10\\cos^2(3x)~ as ~Ax+B\\sin(6x)+C~. Find A then B.",
  balance,start(6,0,1),[6,"2/3"],"The angle triples before it doubles.",
  "Half the sum of the weights is 6 and half their difference is 4. The integrand is ~6+4\\cos(6x)~.",
  "Integrate the wave with its rate 6. The primitive is ~6x+(2/3)\\sin(6x)+C~.","ordered");
ask("Average height over an interval","Find ~\\int_0^1 [3\\sin^2(\\pi x/2)+\\cos^2(\\pi x/2)]\\,dx~.",
  balance,start(8,1),2,"Compare the positive and negative halves of the doubled cosine.",
  "The integrand becomes ~2-\\cos(\\pi x)~. A primitive is ~2x-\\sin(\\pi x)/\\pi~.",
  "At 0 and 1 the sine term vanishes. Subtracting the endpoint values leaves 2.");
ask("Which wave survives?","Simplify before integrating. Find k if ~\\int [\\cos^2(5x)-\\sin^2(5x)]\\,dx=k\\sin(10x)+C~.",
  balance,start(2),"1/10","The equal constant terms cancel in a difference of squares.",
  "The cosine double-angle identity gives ~\\cos^2(5x)-\\sin^2(5x)=\\cos(10x)~.",
  "The derivative of ~\\sin(10x)~ is ~10\\cos(10x)~, so the multiplier is ~1/10~.");
ask("Fix the height of the curve","A curve satisfies ~y'=5\\cos^2 x+\\sin^2 x~ and ~y(0)=-2~. Write ~y(\\pi/4)=3\\pi/4+k~. Find k.",
  balance,start(4,1,1),-1,"Retain the starting height after integrating.",
  "The gradient is ~3+2\\cos(2x)~, so ~y=3x+\\sin(2x)+C~. At zero, ~C=-2~.",
  "At ~x=\\pi/4~ the sine is one. Thus ~y=3\\pi/4+1-2=3\\pi/4-1~.");

section("Integrate a squared tangent",undefined,10,[16,18,19],
  "Use ~\\tan^2u=\\sec^2u-1~. For a linear argument, integrate the squared secant by reversing the derivative of tangent. Integrate the constant separately. Exclude every zero of the cosine.",
  ["A negative inner rate","To integrate ~6\\tan^2(1-3x)~, write ~6\\sec^2(1-3x)-6~. The primitive is ~-2\\tan(1-3x)-6x+C~ wherever the cosine stays non-zero. Differentiate both terms to check the two signs."]);
ask("Keep the linear term","If ~\\int \\tan^2 x\\,dx=\\tan x+kx+C~ on one branch, find k.",
  tan,start(6,0,1),-1,"Differentiate the proposed answer and compare the constant term.",
  "We need ~\\sec^2 x+k=\\tan^2 x~. The identity is ~\\sec^2 x=1+\\tan^2 x~.",
  "The extra one must cancel, so ~k=-1~.");
ask("An angle moving at half speed","On ~-1<x<1~, write ~\\int 3\\tan^2(x/2)\\,dx=A\\tan(x/2)+Bx+C~. Give A then B.",
  tan,start(6,1),[6,-3],"Only the squared secant term needs the factor from the inner angle.",
  "First write ~3\\sec^2(x/2)-3~. A derivative of ~\\tan(x/2)~ supplies a factor of one half.",
  "The primitive is ~6\\tan(x/2)-3x+C~. Hence the coefficients are 6 and ~-3~.","ordered");
ask("A small positive integral","Write ~\\int_0^{\\pi/4}4\\tan^2 x\\,dx=A+B\\pi~ for rational A and B. Give A then B.",
  tan,start(6),[4,-1],"Check cosine at both limits and between them, then use the primitive from the previous identity.",
  "Cosine is positive throughout this interval. The primitive is ~4\\tan x-4x~.",
  "The endpoint change is ~4(1)-\\pi-0=4-\\pi~. It is positive, as a square requires.","ordered");
ask("Check the entire interval","On which interval is ~\\tan^2(3x)~ continuous throughout, including both endpoints?",
  tan,start(8),"[0, π/8]","Locate the first positive zero of the cosine of the triple angle.",
  "The first positive pole is at ~3x=\\pi/2~, or ~x=\\pi/6~. A pole cannot be included even at an endpoint.",
  "Only ~[0,\\pi/8]~ stops strictly before that point. The other intervals reach or cross it.",
  ["[0, π/6]","[0, π/3]","[0, π/8]","[π/8, π/4]"]);
ask("Cancel before integrating","Evaluate ~\\int_0^{\\pi/8} [\\sec^2(2x)-\\tan^2(2x)]\\,dx~ as a multiple of ~\\pi~. Enter the coefficient.",
  tan,start(3),"1/8","Both terms exist on this interval. Simplify their difference.",
  "The angle runs from 0 to ~\\pi/4~, so no denominator vanishes. The difference is identically one.",
  "The integral is the interval length ~\\pi/8~. The required coefficient is ~1/8~.");

section("Separate net change from geometric area",undefined,12,[21,22,24,26],
  "Sketch the sign before evaluating. An integral adds signed areas. To find the geometric area between a curve and the axis, split at every change of sign and add the magnitudes of the integrals.",
  ["A curve with two lobes","On ~[0,\\pi]~, the curve ~y=4\\sin x\\cos x=2\\sin(2x)~ changes sign at ~\\pi/2~. A primitive is ~-\\cos(2x)~. Its values at the three bounds are ~-1,1,-1~. The signed changes are 2 and ~-2~. The net integral is zero and the geometric area is 4."]);
ask("Locate the split","At which single input inside ~0<x<1~ does ~\\sin(\\pi x)\\cos(\\pi x)~ change sign?",
  area,start(4),"1/2","The sine is positive throughout the open interval.",
  "Only the cosine can vanish inside the interval. It passes through zero as ~\\pi x~ crosses ~\\pi/2~.",
  "Thus the split is at ~x=1/2~. The product is positive before this input and negative after it.");
ask("The signed total","Evaluate ~\\int_0^1 \\sin(\\pi x)\\cos(\\pi x)\\,dx~.",
  area,start(8),0,"Express the product as a single wave and count complete cycles.",
  "The product is ~\\tfrac12\\sin(2\\pi x)~. A primitive is ~-\\cos(2\\pi x)/(4\\pi)~.",
  "Cosine is one at both transformed endpoints. The difference is zero because the two lobes cancel.");
ask("The area of the same two lobes","The geometric area between ~y=\\sin(\\pi x)\\cos(\\pi x)~ and the axis from 0 to 1 is ~k/\\pi~. Find k.",
  area,start(8,0,1),1,"Use the midpoint split and add the magnitudes.",
  "A primitive is ~-\\cos(2\\pi x)/(4\\pi)~. From 0 to ~1/2~ the change is ~1/(2\\pi)~. From ~1/2~ to 1 it is ~-1/(2\\pi)~.",
  "Both lobes contribute positively to the geometric area. Their sum is ~1/\\pi~, giving ~k=1~.");
ask("A shorter final lobe","Find the geometric area between ~y=8\\sin x\\cos x~ and the axis over ~0\\le x\\le3\\pi/4~.",
  area,start(6,0,1),6,"Split at the interior zero. The second lobe is only partly included.",
  "The curve is ~4\\sin(2x)~ with primitive ~-2\\cos(2x)~. Its values at ~0,\\pi/2,3\\pi/4~ are ~-2,2,0~.",
  "The first integral is 4 and the second is ~-2~. Add magnitudes to get ~4+2=6~.");
ask("Twice the frequency","How many distinct regions are enclosed by ~y=\\sin(2\\pi x)\\cos(2\\pi x)~ and the axis between 0 and 1?",
  area,start(8,1),4,"Count intervals between consecutive zeros, including the two ends.",
  "The product is ~\\tfrac12\\sin(4\\pi x)~. Its zeros on this interval are ~0,1/4,1/2,3/4,1~.",
  "There are four intervals between consecutive zeros. Each gives one region.");
ask("Find the curve from its gradient","A curve has ~y'=12\\sin(2x)\\cos(2x)~ and passes through ~(0,-1)~. Find its greatest height on ~0\\le x\\le\\pi/2~.",
  area,start(4),2,"Look for a change from positive to negative gradient.",
  "The gradient is ~6\\sin(4x)~. It changes from positive to negative at ~x=\\pi/4~. Integration gives ~y=-\\tfrac32\\cos(4x)+C~.",
  "The initial condition gives ~C=1/2~. At the peak, ~y=3/2+1/2=2~. Both endpoints have height ~-1~.");
ask("Check a claim about cancellation","A student says any wave changing sign has zero integral. Find ~\\int_0^{3\\pi/4}8\\sin x\\cos x\\,dx~ to test the claim.",
  area,start(6),2,"The positive and negative contributions need not have equal magnitude.",
  "The primitive ~-2\\cos(2x)~ rises from ~-2~ to 2 and then falls to zero.",
  "The signed change is ~0-(-2)=2~. A sign change alone does not give cancellation.");

section("Choose the first rewrite",undefined,7,[28,29,30],
  "Identify the angle and the power first. Decide whether a double angle, a difference of squares or a reciprocal identity gives standard terms. Check the interval and read whether a signed result or a geometric area is requested.",
  ["A shifted square","For ~2\\cos^2(x+\\pi/4)~, the rewrite is ~1+\\cos(2x+\\pi/2)=1-\\sin(2x)~. A primitive is ~x+\\tfrac12\\cos(2x)+C~. At zero its derivative is 1, as is the given square with its multiplier."]);
cards.push(source.fullLesson[27]);
ask("Exit · preserve the rate","A primitive of ~4\\tan^2(2x)~ is ~A\\tan(2x)-4x+C~ on one branch. Find A.",
  tan,start(5,0,1),2,"Check the coefficient of secant squared after differentiation.",
  "The required integrand is ~4\\sec^2(2x)-4~. The derivative of the proposed primitive is ~2A\\sec^2(2x)-4~.",
  "Match the two coefficients. Since ~2A=4~, we have ~A=2~.");
ask("Exit · two different totals","For ~y=6\\sin(2x)\\cos(2x)~ on ~0\\le x\\le\\pi/2~, give the signed integral, then the total geometric area.",
  area,start(8,0,1),[0,3],"Split the interval at the point where the product changes sign.",
  "The curve is ~3\\sin(4x)~. A primitive is ~-\\tfrac34\\cos(4x)~. Its values at ~0,\\pi/4,\\pi/2~ are ~-3/4,3/4,-3/4~.",
  "The signed contributions are ~3/2~ and ~-3/2~. They sum to zero. The geometric area is ~3/2+3/2=3~.","ordered");

export const p2TrigonometricIntegralsDeck=assemble(advancedLessons.find(l=>l.id==="p2TrigonometricIntegrals")!,
  groups,cards,source.intro,{
    hook:source.hook,success:source.success,examples,
    objective:"Use identities to integrate trigonometric squares and products. Apply the result to a curve with a given gradient and distinguish net change from area.",
    codes:"9709 P2 · 2.5 Integration · Integration using trigonometric identities",
    homework:"Integrate ~6\\cos^2(4x)~. Find the curve through ~(0,3)~ with gradient ~8\\sin x\\cos x~. Find the total area between ~y=12\\sin(3x)\\cos(3x)~ and the axis on ~[0,\\pi/3]~.",
    notes:[...source.notes!.slice(0,2),
      ["Weights","Add the constant halves and subtract the cosine coefficients in the correct order."],
      ["Squared tangent","Rewrite as secant squared minus one. Check for poles."],
      ["Area","Split at sign changes. Sum magnitudes for geometric area."]]
  });
