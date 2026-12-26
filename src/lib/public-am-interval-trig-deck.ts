import {additionalLessons} from "./public-additional-lessons";
import type {AmIntervalTrigModel} from "./public-am-interval-trig-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmIntervalTrigModel>();
const sine="amSinePartner",cosine="amCosineWindow",tan="amTangentTurns",rec="amInverseCut",input="amAngleWindow";
const start=(...v:number[])=>[...v,0];

section("Find the other angle",undefined,9,[1,3,5],
  "Read the interval first. The calculator gives one angle. On the unit circle, sine measures height. Reflect the point in the vertical axis, then move each angle by whole turns into the interval.",
  ["One negative calculator reading","Solve ~\\sin x=-1/2~ for ~0^\\circ\\le x<360^\\circ~. The calculator gives −30°. Its reflection has angle ~180^\\circ-(-30^\\circ)=210^\\circ~. Add 360° to −30° to get 330°. Both angles lie below the horizontal axis."]);
ask("Two positions of a marker","A marker turns once from the positive horizontal axis. When is its height half the unit radius above the centre? Solve ~2\\sin x=1~ for ~0^\\circ\\le x<360^\\circ~. Give degrees.",sine,start(5,0),[30,150],
  "Find one angle, then reflect in the vertical axis.","The height is ~1/2~, so the first angle is 30°.",
  "The second point has the same height at ~180^\\circ-30^\\circ=150^\\circ~.");
ask("A height below the centre","Solve ~\\sin x=-\\sqrt3/2~ for ~0^\\circ\\le x<360^\\circ~ in degrees.",sine,start(1,0),[240,300],
  "The reference angle is acute. Which two quadrants have negative sine?","The reference angle is 60°. Below the horizontal axis we need quadrants III and IV.",
  "The angles are ~180^\\circ+60^\\circ=240^\\circ~ and ~360^\\circ-60^\\circ=300^\\circ~.");
ask("Parts of a half-turn","Solve ~\\sqrt2\\sin x=1~ for ~0\\le x<2\\pi~. Write each solution as ~x=k\\pi~ and enter the two fractions k.",sine,start(7,1),["1/4","3/4"],
  "A half-turn is π radians.","Divide by ~\\sqrt2~. The resulting height ~\\sqrt2/2~ occurs first at ~\\pi/4~.",
  "The second angle is ~\\pi-\\pi/4=3\\pi/4~. Enter ~1/4~ and ~3/4~.");
ask("When the points meet","For ~0^\\circ\\le x<360^\\circ~, how many distinct solutions does ~\\sin x=-1~ have? Then give the angle in degrees.",sine,start(0,0),[1,270],
  "Slide the line to the very bottom.","The only point of height −1 on a unit circle is directly below its centre.",
  "Both reflections give this same point. Count one solution at 270°.","ordered");
ask("A sensor reads 0.6","A sensor reads ~5\\sin x~ during one turn, ~0^\\circ\\le x<360^\\circ~. It shows 3. Enter both angles in increasing order in degrees to two decimal places.",sine,start(6,0),"36.87,143.13",
  "Use degree mode and keep the calculator value until the end.","We need ~\\sin x=0.6~, giving ~a=\\sin^{-1}(0.6)\\approx36.869898^\\circ~.",
  "The other angle is ~180^\\circ-a~. Rounding gives 36.87° and 143.13°.","precision");

section("Test the endpoints",undefined,9,[6,7,8],
  "Cosine measures the horizontal coordinate. If ~\\cos a=c~, the angles a and −a work, as do their whole-turn repeats. Count a repeated angle once. Different numbers at opposite ends can both be solutions.",
  ["Same point, different inputs","Solve ~\\cos x=-1~ on ~-\\pi\\le x\\le\\pi~. The leftmost point occurs at both ~-\\pi~ and ~\\pi~. Keep both numbers because the two endpoints are included."]);
ask("Where the arm points right","A rotating arm has horizontal position ~4\\cos x~. Find every x in degrees with position 4 on ~0^\\circ\\le x\\le360^\\circ~.",cosine,start(9,0,0,0),[0,360],
  "Check the last input as well as the first.","Divide by 4 to obtain ~\\cos x=1~. This is the rightmost point.",
  "The arm starts and finishes there. The inputs 0° and 360° are distinct and allowed.");
ask("One strict inequality","Solve ~1+\\cos x=0~ on ~-180^\\circ\\le x<180^\\circ~. Give the single permitted angle in degrees.",cosine,start(0,1,2,0),-180,
  "Look for the extreme left of the circle.","Cosine must equal −1, so the candidates are −180° and 180°.",
  "The strict upper bound removes 180°. The lower bound includes −180°.");
ask("Reflect across zero","For ~-\\pi\\le x\\le\\pi~, solve ~2\\cos x=\\sqrt2~. Give the coefficients k in ~x=k\\pi~.",cosine,start(7,1,0,1),["-1/4","1/4"],
  "Take a positive solution and change its sign.","The positive solution in this interval is ~\\pi/4~. Cosine is even.",
  "The other solution is ~-\\pi/4~. Neither endpoint gives the required value.");
ask("Shift the viewing window","Solve ~\\cos x=-1/2~ in degrees for ~-90^\\circ\\le x\\le270^\\circ~.",cosine,start(3,2,0,0),[120,240],
  "Use ~\\cos(-x)=\\cos x~ and test the lower end.","The candidates nearest zero are 120° and −120°. The negative one is too small.",
  "Add 360° to −120° to get 240°. Only 120° and 240° fit.");
ask("A symmetric pair","Solve ~5\\cos x=3~ in degrees on ~-180^\\circ\\le x\\le180^\\circ~. Enter the smaller solution first, to two decimal places.",cosine,start(6,1,0,0),"-53.13,53.13",
  "One answer is negative.","The positive angle is ~a=\\cos^{-1}(3/5)\\approx53.130102^\\circ~.",
  "The two angles are −a and a. To two decimal places these are −53.13° and 53.13°.","precision");

section("Repeat a tangent value",undefined,11,[11,12,15,16],
  "Think of tangent as a slope. Turning a line through 180° gives the same slope. Start from the inverse tangent and add or subtract half-turns. At a vertical direction tangent is undefined.",
  ["Use both directions","Solve ~\\tan x=1/\\sqrt3~ on ~-180^\\circ\\le x\\le360^\\circ~. The first calculator angle is 30°. Step backwards to −150° and forwards to 210°. Another step on either side leaves the interval."]);
ask("A downward slope","Find every angle x in degrees with ~\\tan x=-1~ for ~-180^\\circ\\le x\\le180^\\circ~.",tan,start(1,1,1,0),[-45,135],
  "Begin with the negative calculator angle.","A slope of −1 gives −45°. Subtracting 180° would go below the interval.",
  "Add 180° to obtain 135°. The next value, 315°, is too large.");
ask("A slope in radians","Solve ~\\tan x=\\sqrt3~ for ~-\\pi/2\\le x<3\\pi/2~. Give the coefficients k in ~x=k\\pi~.",tan,start(8,2,0,1),["1/3","4/3"],
  "One period is π radians.","The first positive solution is ~\\pi/3~. Subtracting π gives ~-2\\pi/3~, below the lower bound.",
  "Adding π gives ~4\\pi/3~, inside the interval. The coefficients are ~1/3~ and ~4/3~.");
ask("Two complete turns","Count the distinct solutions of ~\\tan x=0~ on ~-360^\\circ\\le x\\le360^\\circ~.",tan,start(4,4,1,0),5,
  "Count multiples of 180°, including zero.","Tangent is zero at every horizontal direction. These are half a turn apart.",
  "The list is −360°, −180°, 0°, 180° and 360°. There are five inputs.");
ask("A ramp direction","Find every x with ~3\\tan x=4~ for ~0^\\circ\\le x<360^\\circ~. Give degrees in increasing order to two decimal places.",tan,start(7,0,0,0),"53.13,233.13",
  "Use inverse tangent, then move half a turn.","The first direction is ~\\tan^{-1}(4/3)\\approx53.130102^\\circ~.",
  "Add 180°. The two directions are 53.13° and 233.13°.","precision");
ask("A negative principal angle","Solve ~4\\tan x+3=0~ for ~-\\pi\\le x<\\pi~. Give radians in increasing order to three significant figures.",tan,start(2,1,0,1),"-0.644,2.50",
  "Select radians. Keep the last zero if the accuracy needs it.","The calculator gives ~a=\\tan^{-1}(-3/4)\\approx-0.643501~.",
  "The second solution is ~a+\\pi\\approx2.498092~. The rounded values are −0.644 and 2.50.","precision");
ask("A line through a break","A learner counts the vertical dashed lines of a tangent graph as extra roots of ~\\tan x=1~. Which angles really solve it on ~0^\\circ\\le x\\le360^\\circ~? Select all that work.",tan,start(6,0,1,0),"45°|225°",
  "A vertical dashed line marks a missing input.","At 90° and 270° the cosine is zero. Tangent has no value there.",
  "The slope is 1 at 45° and 225°. Both are on the curve.",["45°","90°","135°","225°","270°"]);

section("Check the reciprocal",undefined,11,[17,19,20,21],
  "For a non-zero target, turn both sides over and solve for sine, cosine or tangent. Check that each original expression exists. At target zero, inspect the numerator of the original fraction.",
  ["A non-zero cotangent","Solve ~\\cot x=1~ for ~0\\le x\\le2\\pi~. Since the target is non-zero, solve ~\\tan x=1~. The angles are ~\\pi/4~ and ~5\\pi/4~. Neither has zero sine, so the original cotangent is defined."]);
ask("Negative cosecant","Find all solutions in degrees of ~\\operatorname{cosec}x=-2~ on ~0^\\circ\\le x\\le360^\\circ~.",rec,start(0,0,0),[210,330],
  "Use ~\\operatorname{cosec}x=1/\\sin x~.","Taking reciprocals gives ~\\sin x=-1/2~. The reference angle is 30°.",
  "In quadrants III and IV the angles are 210° and 330°. Their sines are non-zero.");
ask("Convert a secant equation","Solve ~\\sec x=2~ on ~0\\le x\\le2\\pi~. Give the coefficients k in ~x=k\\pi~.",rec,start(1,6,1),["1/3","5/3"],
  "Which coordinate is the reciprocal of secant?","We need ~\\cos x=1/2~, first at ~\\pi/3~.",
  "The reflected point is at ~2\\pi-\\pi/3=5\\pi/3~. Both have non-zero cosine.");
ask("Can cotangent vanish?","Solve ~\\cot x=0~ on ~0^\\circ\\le x\\le360^\\circ~. Give degrees.",rec,start(2,3,0),[90,270],
  "Write cotangent as cosine divided by sine. Do not divide by the target.","The numerator must be zero while the denominator remains non-zero.",
  "Cosine vanishes at 90° and 270°. The sine values there are 1 and −1.");
ask("Three suggested targets","Which equations have no solutions on ~0\\le x\\le2\\pi~? Select every impossible target.",rec,start(1,4,1),"~\\sec x=1/2~|~\\operatorname{cosec}x=0~",
  "Test each equation as a fraction.","A secant of ~1/2~ requires cosine 2. A fraction with numerator 1 cannot equal zero.",
  "Both are impossible. Cotangent can equal ~1/2~ wherever tangent equals 2.",
  ["~\\cot x=1/2~","~\\sec x=1/2~","~\\operatorname{cosec}x=0~"]);
ask("Reverse a negative fraction","Solve ~2\\cot x=-1~ on ~0^\\circ\\le x\\le360^\\circ~. Enter degrees in increasing order to two decimal places.",rec,start(2,2,0),"116.57,296.57",
  "The reciprocal of ~-1/2~ is −2.","Solve ~\\tan x=-2~. The calculator gives ~-63.434949^\\circ~ approximately.",
  "Add 180° and 360° separately. The angles 116.57° and 296.57° both have non-zero sine.","precision");
ask("A reading of five quarters","Solve ~4\\operatorname{cosec}x=5~ on ~0^\\circ\\le x\\le360^\\circ~. Give degrees in increasing order to two decimal places.",rec,start(0,7,0),"53.13,126.87",
  "Find the required height, then its reflection.","Cosecant is ~5/4~, so sine is ~4/5~. The first angle is about 53.130102°.",
  "Subtract the unrounded angle from 180°. The answers are 53.13° and 126.87°.","precision");

section("Change the angle and its bounds",undefined,13,[23,24,25,27],
  "Name the entire angle u. Apply the same transformation to both bounds, preserving the correct open or closed ends. List all u values before converting back to x. Here the multiplier is positive.",
  ["A longer interval","Solve ~\\sin(3x)=0~ for ~0^\\circ\\le x<180^\\circ~. Let ~u=3x~, so ~0^\\circ\\le u<540^\\circ~. The possible values of u are 0°, 180° and 360°. Divide each by 3 to obtain 0°, 60° and 120°."]);
ask("Double, then subtract","Solve ~\\sin(2x-30^\\circ)=1/2~ on ~0^\\circ\\le x\\le180^\\circ~. Give degrees.",input,start(0,5,2,-1,1,0),[30,90],
  "Begin by finding the new lower and upper limits.","Let ~u=2x-30^\\circ~. On ~-30^\\circ\\le u\\le330^\\circ~, sine equals ~1/2~ at 30° and 150°.",
  "Use ~x=(u+30^\\circ)/2~. The original inputs are 30° and 90°.");
ask("Three zeros in radians","Solve ~\\cos(3x)=0~ for ~0\\le x<\\pi~. Give each k in ~x=k\\pi~.",input,start(1,4,3,0,0,1),["1/6","1/2","5/6"],
  "Look for cosine zeros up to three half-turns.","Write ~u=3x~. On ~0\\le u<3\\pi~ the zeros occur at ~\\pi/2,3\\pi/2,5\\pi/2~.",
  "Divide all three angles by 3. The coefficients are ~1/6,1/2,5/6~.");
ask("A last hit on the boundary","Solve ~2\\sin(3x+30^\\circ)=-1~ for ~0^\\circ\\le x\\le180^\\circ~. Give the angles in degrees.",input,start(0,3,3,1,1,0),[60,100,180],
  "Check one turn beyond the two familiar angles.","The angle ~u=3x+30^\\circ~ runs from 30° to 570°. The height −1/2 occurs at 210°, 330° and 570°.",
  "Use ~x=(u-30^\\circ)/3~. The solutions are 60°, 100° and 180°. The upper endpoint counts.");
ask("One excluded repeat","Solve ~2\\cos(2x+30^\\circ)=\\sqrt3~ for ~0^\\circ\\le x<180^\\circ~. Give degrees.",input,start(1,8,2,1,0,0),[0,150],
  "Mark the right endpoint as open before reading the graph.","The angle u is in ~30^\\circ\\le u<390^\\circ~. Cosine is ~\\sqrt3/2~ at 30° and 330°. Exclude 390°.",
  "Subtract 30° and halve. The permitted inputs are 0° and 150°.");
ask("Leave rounding until last","Solve ~5\\sin(2x+\\pi/6)=3~ for ~0\\le x\\le\\pi~. Enter x in radians, smallest first, to three significant figures.",input,start(0,6,2,1,1,1),"0.0600,0.987",
  "Keep the inverse sine in calculator memory.","For ~\\pi/6\\le u\\le13\\pi/6~, the roots are ~a=\\sin^{-1}(0.6)~ and ~\\pi-a~. The next, ~2\\pi+a~, is too large.",
  "Calculate ~x=(u-\\pi/6)/2~ before rounding. The results ~0.059951\\ldots~ and ~0.987246\\ldots~ become 0.0600 and 0.987.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Read the signs at the ends of the interval, check that each function exists and substitute the original angles.",
  ["Audit a list","A proposed list for ~\\tan x=0~ on ~0\\le x<2\\pi~ is ~0,\\pi,2\\pi~. All three give zero, but the last fails the strict upper bound. Only 0 and π remain."]);
ask("Exit · a half-open turn","Solve ~\\cos x=0~ for ~-90^\\circ\\le x<270^\\circ~. Give degrees.",cosine,start(4,2,2,0),[-90,90],
  "Mark both extreme inputs before filtering.","Cosine vanishes at −90°, 90° and 270° in the closed window.",
  "The right endpoint is excluded. Keep −90° and 90°.");
ask("Exit · a single contact","Solve ~\\operatorname{cosec}x=-1~ for ~0\\le x\\le2\\pi~. Write the answer as ~x=k\\pi~ and enter k.",rec,start(0,1,1),"3/2",
  "Turn over the target.","We need sine −1. The lowest point occurs just once during this turn.",
  "It occurs at ~3\\pi/2~, with sine non-zero, so ~k=3/2~.");
ask("Exit · a shifted triple angle","Solve ~2\\cos(3x-30^\\circ)=1~ on ~0^\\circ\\le x\\le180^\\circ~. Give all solutions in degrees.",input,start(1,5,3,-1,1,0),[30,110,150],
  "Apply the transformation to both ends. Look beyond 360°.","The angle ~u=3x-30^\\circ~ runs from −30° to 510°. The cosine is ~1/2~ at 60°, 300° and 420° there.",
  "Use ~x=(u+30^\\circ)/3~ to get 30°, 110° and 150°. Each angle is inside the stated interval.");

export const amIntervalTrigDeck=assemble(additionalLessons[67],groups,cards,{model:sine,seed:start(3,0)},{
  hook:"A rotating light hits the same height twice, but the calculator shows only one angle. How can you tell whether a third reading belongs in your answer?",
  objective:"Find every solution of a trigonometric equation on a given interval in degrees or radians.",
  success:"I can generate all angles, reject undefined inputs, test the endpoints and undo a change of angle before rounding.",
  codes:"0606 · 10.5a · Trigonometric equations on an interval",
  homework:"Solve ~\\cos x=-\\sqrt3/2~ on ~-180^\\circ<x\\le180^\\circ~. Solve ~\\cot t=-1~ for ~0\\le t<2\\pi~. Find every solution of ~\\sin(3x-30^\\circ)=1~ on ~0^\\circ\\le x\\le180^\\circ~.",
  examples,notes:[
    ["One more angle","For sine try ~180^\\circ-a~. For cosine try ~-a~. Then repeat by whole turns."],
    ["Half-turns","For tangent move by π radians or 180° at a time."],
    ["Boundaries","A strict inequality excludes the endpoint. Test both ends independently."],
    ["Reciprocals","For cotangent zero, set cosine to zero and require non-zero sine."],
    ["Inputs","Transform both ends, solve for the new angle, then undo the transformation. Round last."]
  ]
});
