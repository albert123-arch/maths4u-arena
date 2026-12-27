import {additionalLessons} from "./public-additional-lessons";
import type {AmTrigDerivativesModel} from "./public-am-trig-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTrigDerivativesModel>();
const sin="amSineChord",cos="amCosineGradient",tan="amTangentGaps",chain="amWaveChain",sum="amMixedWaves";
const start=(...v:number[])=>[...v,0];

section("Measure the slope of sine",undefined,10,[1,2,4,5],
  "All angles in this lesson are in radians. In the upper graph, compare the solid chord with the dashed tangent. The lower dot records the local gradient. The rule is ~\\frac{\\mathrm d}{\\mathrm dx}(\\sin x)=\\cos x~. The rule uses a horizontal step measured in radians.",
  ["What happens at zero?","For a step h from zero the ratio is ~\\frac{\\sin h}{h}~. A step of 0.1 gives about 0.99833. A step of 0.01 gives about 0.99998. The tangent gradient is exactly ~\\cos0=1~."]);
ask("Separate height and slope","On ~y=\\sin x~, give the height followed by the gradient at ~x=0~.",sin,start(0,2,0),[0,1],
  "Use sine for the height and cosine for the slope.","The graph passes through the origin, so ~\\sin0=0~.",
  "Its gradient there is ~\\cos0=1~.","ordered");
ask("Read a crest","At ~x=\\frac{\\pi}{2}~ on ~y=\\sin x~, find the tangent gradient.",sin,start(6,1,0),0,
  "The height is one, but the tangent is horizontal.","The gradient function is cosine.",
  "Hence the gradient is ~\\cos\\frac{\\pi}{2}=0~.");
ask("Compare short chords","At the crest of ~y=\\sin x~ a short chord runs from the crest to a nearby point. Which statement is true about the signs of its gradient?",sin,start(6,2,1),"Positive to the left and negative to the right",
  "Both second points are lower than the crest. Consider the sign of the step.","The change in height is negative in both cases. On the left it is divided by a negative step.",
  "On the right the step is positive. The chord gradients have opposite signs and both approach zero.",
  ["Both are negative","Positive to the left and negative to the right","Negative to the left and positive to the right"]);
ask("Use an exact angle","Find the gradient of ~y=\\sin x~ at ~x=\\frac{2\\pi}{3}~.",sin,start(8,3,0),"-1/2",
  "Cosine is negative in the second quadrant.","Use ~\\cos(\\pi-\\theta)=-\\cos\\theta~ with ~\\theta=\\frac{\\pi}{3}~.",
  "The gradient is ~-\\cos\\frac{\\pi}{3}=-\\frac12~.");
ask("Correct a calculator setting","For a step of 0.01 radians from zero, a learner gets about 0.01745 for the chord gradient of sine. Which change should they make first?",sin,start(0,4,0),"Switch from degrees to radians.",
  "For a tiny radian angle, sine is close to the angle itself.","In degree mode the calculator treats the input as ~0.01^\\circ~. That angle is much smaller than 0.01 radians.",
  "With a radian input the ratio is near 1, consistent with the tangent gradient.",
  ["Switch from degrees to radians.","Replace the step by zero.","Take the reciprocal of the ratio."]);

section("Find the sign for cosine",undefined,9,[6,8,10],
  "At ~x=\\frac{\\pi}{2}~ the cosine curve crosses the axis downwards. Its gradient there is −1. The rule ~\\frac{\\mathrm d}{\\mathrm dx}(\\cos x)=-\\sin x~ includes this minus sign. A constant multiplier scales every gradient.",
  ["Two negatives","For ~y=-3\\cos x~, the derivative is ~-3(-\\sin x)=3\\sin x~. At ~x=-\\frac{\\pi}{2}~ the gradient is −3."]);
ask("Follow the downward crossing","For ~y=\\cos x~, give the height and gradient in order at ~x=\\frac{\\pi}{2}~.",cos,start(6,1),[0,-1],
  "Use the sign of the tangent to check the sign of the formula.","The height is ~\\cos\\frac{\\pi}{2}=0~.",
  "The gradient is ~-\\sin\\frac{\\pi}{2}=-1~.","ordered");
ask("Move to a negative input","At ~x=-\\frac{\\pi}{6}~, find the gradient of ~y=4\\cos x~.",cos,start(-2,4),2,
  "Sine is odd. Keep the minus sign from differentiation.","The derivative is ~-4\\sin x~ and the sine of the input is ~-\\frac12~.",
  "The product is ~(-4)(-\\frac12)=2~.");
ask("Reflect a cosine","For ~y=-2\\cos x~, find the gradient at ~x=\\frac{5\\pi}{6}~.",cos,start(10,-2),1,
  "Differentiate before substituting the angle.","The derivative is ~2\\sin x~.",
  "The sine is ~\\frac12~, giving gradient 1.");
ask("Locate a sign error","A learner uses ~3\\sin x~ for the gradient of ~y=3\\cos x~. Which inputs expose the mistake? Select all that apply.",cos,start(-6,3),"A quarter turn left of zero|A quarter turn right of zero",
  "At a zero of sine, the two competing formulas agree.","The true gradient is ~-3\\sin x~. Both formulas give zero at 0 and at ~\\pi~.",
  "At ~\\pm\\frac{\\pi}{2}~ sine is non-zero and reversing its sign changes the reading.",
  ["Zero","A quarter turn left of zero","A half turn right of zero","A quarter turn right of zero"]);
ask("Differentiate twice","For ~f(x)=2\\cos x~, find ~f''(0)~.",cos,start(0,2),-2,
  "Use both basic differentiation rules.","The first derivative is ~-2\\sin x~. The second derivative is ~-2\\cos x~.",
  "At zero the second derivative is −2.");

section("Test the branches of tangent",undefined,10,[11,12,13,15],
  "For ~\\cos x\\ne0~, ~\\frac{\\mathrm d}{\\mathrm dx}(\\tan x)=\\sec^2 x=\\frac{1}{\\cos^2 x}~. Here ~\\sec x~ means the reciprocal of ~\\cos x~. Each branch rises. A vertical gap belongs to neither graph.",
  ["A negative height with a positive gradient","At ~x=-\\frac{\\pi}{4}~, the height on ~y=\\tan x~ is −1. Since ~\\cos^2 x=\\frac12~, the gradient is 2. Check with ~\\sec^2 x=1+\\tan^2 x~."]);
ask("Check the origin","Find the gradient of ~y=\\tan x~ at ~x=0~.",tan,start(0),1,
  "Evaluate the reciprocal of the squared cosine.","At zero the cosine is 1.",
  "The gradient is ~\\frac{1}{1^2}=1~.");
ask("Square before inverting","Evaluate the gradient of ~y=\\tan x~ at ~x=\\frac{\\pi}{3}~.",tan,start(4),4,
  "The cosine is one half. Square this number before taking its reciprocal.","Here ~\\cos^2 x=\\frac14~.",
  "The reciprocal is 4.");
ask("Inspect the gap","What happens at ~x=-\\frac{\\pi}{2}~ on ~y=\\tan x~?",tan,start(-6),"There is no point of the curve there.",
  "Check the original function before trying to draw a tangent.","The cosine is zero there, so ~\\tan x=\\frac{\\sin x}{\\cos x}~ is undefined.",
  "There is no point at which to evaluate a gradient. The vertical guide marks an asymptote.",
  ["The gradient is zero.","The gradient is one.","There is no point of the curve there."]);
ask("Use a height instead of an angle","At a point on ~y=\\tan x~ the height is ~-1~. What is the gradient?",tan,start(-3),2,
  "Use the identity involving the square of tangent.","The gradient is ~1+\\tan^2 x~.",
  "At this height it is ~1+(-1)^2=2~.");
ask("Compare slopes on one branch","For ~y=\\tan x~ give the gradients at ~-\\frac{\\pi}{3}~ and ~\\frac{\\pi}{6}~, in order.",tan,start(-4),[4,"4/3"],
  "The squared cosine is positive at both inputs.","At the first input the cosine is ~\\frac12~, giving gradient 4.",
  "At the second, ~\\cos^2 x=\\frac34~, giving gradient ~\\frac43~.","ordered");

section("Differentiate the angle too",undefined,13,[16,17,19,21],
  "Write the angle as u. For ~y=\\sin u~, the chain rule gives ~y'=u'\\cos u~. For cosine the result is ~-u'\\sin u~ and for tangent it is ~u'\\sec^2 u~ wherever tangent is defined. Keep the original angle inside the trigonometric function.",
  ["A faster wave","For ~y=3\\cos(2x)~, the derivative is ~-6\\sin(2x)~. At ~x=\\frac{\\pi}{4}~ the angle is ~\\frac{\\pi}{2}~, so the gradient is −6. The 3 stretches the heights and the 2 changes the rate of the angle."]);
ask("Double the angle","For ~y=\\sin(2x)~, find the gradient at ~x=\\frac{\\pi}{6}~.",chain,start(2,1),1,
  "Evaluate cosine at twice the input.","The derivative is ~2\\cos(2x)~.",
  "It gives ~2\\cos\\frac{\\pi}{3}=1~.");
ask("Find the full coefficient","If ~\\frac{\\mathrm d}{\\mathrm dx}[3\\cos(2x)]=A\\sin(2x)~, what is A?",chain,start(3,2),-6,
  "There are two numerical factors and a sign.","Differentiating cosine contributes the minus sign. The angle derivative is 2.",
  "So ~A=3(-1)(2)=-6~.");
ask("A decreasing angle","Find the gradient of ~y=\\cos(\\frac{\\pi}{2}-x)~ at ~x=0~.",chain,start(0,3),1,
  "The angle has derivative −1.","Differentiate to obtain ~-\\sin(\\frac{\\pi}{2}-x)(-1)~.",
  "At zero this equals ~\\sin\\frac{\\pi}{2}=1~. The original function equals sine.");
ask("Allow for a phase shift","Find the gradient of ~y=\\sin(3x+\\frac{\\pi}{2})~ at ~x=\\frac{\\pi}{6}~.",chain,start(2,4),-3,
  "The constant inside the angle affects its value, while its derivative is zero.","The new angle is ~3(\\frac{\\pi}{6})+\\frac{\\pi}{2}=\\pi~.",
  "The gradient is ~3\\cos\\pi=-3~.");
ask("Find a new gap","For ~y=\\tan(2x)~, what is the smallest positive x for which the curve is undefined?",chain,start(3,5),"One quarter of π",
  "Find the first positive angle at which cosine vanishes.","The first positive gap occurs at ~2x=\\frac{\\pi}{2}~.",
  "Thus ~x=\\frac{\\pi}{4}~. There is no gradient there.",
  ["One sixth of π","One quarter of π","One half of π"]);
ask("A doubled angle inside tangent","Find the gradient of ~y=\\tan(2x)~ at ~x=\\frac{\\pi}{6}~.",chain,start(2,5),8,
  "At the specified input the angle is one third of π.","The derivative is ~2\\sec^2(2x)~.",
  "Since ~\\sec^2\\frac{\\pi}{3}=4~, the gradient is 8.");
ask("Reverse the direction of change","For ~y=\\tan(\\frac{\\pi}{4}-x)~, find the gradient at zero.",chain,start(0,8),-2,
  "Tangent normally increases with its angle. The angle decreases here.","The derivative is ~-\\sec^2(\\frac{\\pi}{4}-x)~.",
  "At zero this is −2.");

section("Combine terms and check a claim",undefined,12,[23,24,26],
  "For ~y=a\\sin x+b\\cos x~, the gradient is ~a\\cos x-b\\sin x~. At zero the gradient reveals a. At a quarter turn it reveals ~-b~. Use these inputs to check a proposed derivative or to recover coefficients.",
  ["Two useful readings","Suppose ~y=a\\sin x+b\\cos x~ has gradient 3 at zero and −2 at ~\\frac{\\pi}{2}~. Then ~a=3~ and ~-b=-2~, so ~b=2~. The height at zero is 2, giving an independent check."]);
ask("Separate two coefficients","For ~y=2\\sin x-5\\cos x~, give the height and gradient at zero in that order.",sum,start(0,2,-5),[-5,2],
  "Which term survives in the height? Which survives in the gradient?","At 0, the height is ~2(0)-5(1)=-5~.",
  "The gradient function is ~2\\cos x+5\\sin x~, giving 2 at zero.","ordered");
ask("Recover both multipliers","The function ~f(x)=a\\sin x+b\\cos x~ satisfies ~f'(0)=-4~ and ~f'(\\frac{\\pi}{2})=3~. Give a and b in order.",sum,start(0,1,1),[-4,-3],
  "Use a separate angle for each multiplier.","At zero, ~f'(0)=a=-4~.",
  "At a quarter turn, ~-b=3~. Hence ~b=-3~.","ordered");
ask("Test a horizontal tangent","For ~y=3\\sin x+3\\cos x~, what is the gradient at ~x=\\frac{\\pi}{4}~?",sum,start(3,3,3),0,
  "At this angle sine and cosine are equal.","The gradient is ~3\\cos x-3\\sin x~.",
  "The two equal terms cancel, so the tangent is horizontal.");
ask("Find a missed sign","For ~y=2\\sin(\\pi-3x)~, someone proposes ~6\\cos(\\pi-3x)~ as the derivative. Give the correct gradient at zero.",chain,start(0,6),6,
  "The coefficient of x inside the angle is negative.","The derivative is ~-6\\cos(\\pi-3x)~.",
  "At zero the cosine is −1 and the correct gradient is 6.");
ask("Identify when two rules agree","Two proposed gradients are ~4\\cos x-2\\sin x~ and ~4\\cos x+2\\sin x~. Among the given positions, where do they agree? Select all that apply.",sum,start(0,4,2),"Zero|A half turn",
  "Subtract the two expressions.","Their difference is ~-4\\sin x~. They agree wherever sine vanishes.",
  "Among these positions, that happens at zero and at ~\\pi~.",
  ["Zero","A quarter turn","A half turn","A quarter turn left of zero"]);

section("Exit check",undefined,6,[28,29,30],
  "Before evaluating a gradient, check the angle in radians, the inner rate and any excluded inputs. Then compare the sign of your answer with the local direction of the curve.",
  ["A sign check near the origin","For ~y=\\sin x-\\cos x~, the gradient is ~\\cos x+\\sin x~. At zero this is 1. The graph is rising there even though its height is −1."]);
ask("Exit · account for the scale","For ~y=-2\\cos(3x)~, find the gradient at ~x=\\frac{\\pi}{6}~.",chain,start(2,9),6,
  "Multiply the outer coefficient, the minus sign and the inner rate.","The derivative is ~6\\sin(3x)~.",
  "At this input ~3x=\\frac{\\pi}{2}~, giving gradient 6.");
ask("Exit · a tangent branch","The curve has equation ~y=\\tan x~. Give its height and gradient at ~x=\\frac{3\\pi}{4}~ in that order.",tan,start(9),[-1,2],
  "The height is negative in this quadrant. Check whether its slope must also be negative.","The tangent of this angle is −1.",
  "The gradient is ~1+(-1)^2=2~.","ordered");
ask("Exit · combine the rates","For ~y=-3\\sin x+4\\cos x~, find the gradient at ~x=-\\frac{\\pi}{2}~.",sum,start(-6,-3,4),4,
  "Track the sign of the cosine derivative and the sign of the sine reading.","The derivative is ~-3\\cos x-4\\sin x~.",
  "At the given angle it is ~-3(0)-4(-1)=4~.");

export const amTrigDerivativesDeck=assemble(additionalLessons[92],groups,cards,{model:sin,seed:start(0,0,0)},{
  hook:"At one angle, sine and tangent both have height zero and slope one. How can their graphs be so different a quarter turn later?",
  objective:"Differentiate sine, cosine and tangent in radians and apply constant multiples, sums and the chain rule.",
  success:"I can connect a point on a wave with its gradient, recognise an excluded input and justify each sign and factor.",
  codes:"0606 · 14.3 · Trigonometric derivatives in radians",
  homework:"Find the gradient of ~4\\cos x~ at ~\\frac{\\pi}{6}~. Determine the gradient of ~\\sin(3x-\\frac{\\pi}{2})~ at ~\\frac{\\pi}{6}~. List the gaps of ~\\tan(2x)~ between zero and π and calculate its gradient at zero.",
  examples,notes:[
    ["Radians","Measure the angle in radians before applying the rules."],
    ["Sine","The gradient follows cosine."],
    ["Cosine","Carry the minus sign into the derivative."],
    ["Tangent","Use the reciprocal of cosine squared wherever cosine is non-zero."],
    ["Inner angle","Multiply by the rate at which the angle changes."]
  ]
});
