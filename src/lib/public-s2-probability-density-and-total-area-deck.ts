import {advancedLessons} from "./public-advanced-lessons";
import type {S2DensityAreaModel} from "./public-s2-probability-density-and-total-area-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2DensityAreaModel>();
const a="s2DensityAreaHeight",b="s2DensityAreaRectangle",c="s2DensityAreaMultiplier",d="s2DensityAreaSign",e="s2DensityAreaEndpoint";
const start=(...v:number[])=>[...v,0];

section("Height measures concentration",undefined,10,[1,2,4],
  "A continuous random variable models a measurement that can take any value in an interval. Its probability density f gives probability through area. The height ~f(x)~ is a rate per unit of x. For a single value, ~P(X=x)=0~ because a point has no width. A high, narrow density can have a height greater than one.",
  ["A narrow tolerance","A measurement is uniform from 1 to 1.25 cm. The width is 0.25 cm. To enclose area one the rectangle must have height ~1/0.25=4~ per cm. The first half has area ~4(0.125)=0.5~. The probability of measuring exactly 1.1 cm on the continuous model is zero."]);
ask("Measurement or count?","Which quantity is most naturally modelled by a continuous random variable before rounding?",
  a,start(0,0,0),"The time until a bus arrives","Imagine measuring with increasingly fine precision.",
  "A count changes by whole numbers.",
  "Time can vary by arbitrarily small amounts and is naturally modelled on an interval.",["The number of buses arriving","The time until a bus arrives","The number of tickets sold"]);
ask("An exact instant","A continuous waiting time has density 0.4 per minute at 2 minutes. Find ~P(X=2)~.",
  a,start(6,0,0),0,"The width of a single point is zero.",
  "A density height is a probability rate.",
  "The area at the single time 2 is zero, so the probability is 0.");
ask("Above one","A uniform density is supported on ~1\\le x\\le1.5~. Find its height.",
  a,start(2,1,0),2,"Compute the width by subtraction.",
  "The rectangle has width ~1.5-1=0.5~.",
  "Its height must be ~1/0.5=2~ to enclose area one.");
ask("Half the width","A variable is uniform on ~1\\le x\\le1.75~. Find the probability that it lies in the left half of the interval.",
  a,start(4,1,1),"1/2","Compare the shaded and total widths.",
  "The density is constant, so the two equal widths give equal areas.",
  "Their sum is one. Each area is ~1/2~.");
ask("Units of density","X measures mass in kilograms. Which unit belongs to the height of its probability density graph?",
  a,start(10,0,1),"Per kilogram","Probability is dimensionless.",
  "A small area is approximately height multiplied by a width measured in kilograms.",
  "The height must have reciprocal units, per kilogram, so the units cancel.",["Kilograms","Square kilograms","Per kilogram"]);

section("Impose total area one",undefined,10,[6,7,9,10],
  "A density must be non-negative throughout the interval and have total integral one. In this lesson every proposed function is zero outside the stated interval. For constant height h on ~a\\le x\\le b~, require ~h(b-a)=1~. Draw the interval first to avoid using the upper endpoint as the width.",
  ["A shifted rectangle","A constant density has height k on ~-2\\le x\\le3~. The interval has length ~3-(-2)=5~. Thus ~5k=1~ and ~k=1/5~. It is positive and the area check gives ~5(1/5)=1~."]);
ask("Set the scale","A constant density on ~2\\le x\\le6~ has height h. Find h.",
  b,start(0,0,0),"1/4","A valid rectangle has unit area.",
  "Its width is ~6-2=4~.",
  "Solving ~4h=1~ gives ~h=1/4~.");
ask("Diagnose excess area","A proposed density has height 3 on ~0\\le x\\le0.5~. By how much does its integral exceed one?",
  b,start(6,1,0),"1/2","First compute its actual area.",
  "The rectangle has area ~3(0.5)=1.5~.",
  "The excess is ~1.5-1=0.5~. This candidate cannot be a density.");
ask("Recover a width","A constant probability density has height 2.5. Give the length of its support.",
  b,start(8,1,1),"2/5","The support is the interval carrying the probability.",
  "Let its length be w. Then ~2.5w=1~.",
  "Hence ~w=1/2.5=2/5~.");
ask("Correct a multiplier","A non-negative rectangular function has integral 0.8. Find the positive factor by which all heights should be multiplied to obtain a density.",
  b,start(4,0,1),"5/4","Scaling the height scales the whole area.",
  "If the factor is c, the new area is ~0.8c~.",
  "Set it equal to one to get ~c=1/0.8=5/4~.");
ask("Same shape in different units","A time is uniform between 0 and 2 minutes. Express its density height per second.",
  b,start(12,1,1),"1/120","Use the new width in seconds.",
  "Two minutes span 120 seconds.",
  "A rectangle with area one therefore has height ~1/120~ per second.");

section("Find a multiplier by integration",undefined,11,[11,12,14,15],
  "For a non-negative shape ~g(x)~ on one interval, multiply it by k and solve ~k\\int_a^b g(x)\\,dx=1~. The multiplier is the reciprocal of the original area. Use the power rule with both limits and then check the sign of the proposed density.",
  ["A rising triangle","Suppose ~f(x)=kx~ for ~0\\le x\\le2~. The integral is ~[kx^2/2]_0^2=2k~. Hence ~k=1/2~. The maximum height is 1, so the triangle gives the same area, ~2(1)/2=1~."]);
ask("A unit-width ramp","Find k if ~f(x)=kx~ is a density for ~0\\le x\\le1~.",
  c,start(0,0,0),2,"The right-hand height is k.",
  "The integral is ~[kx^2/2]_0^1=k/2~.",
  "Requiring unit area gives ~k=2~, with non-negative heights.");
ask("A quadratic curve","Find k for the density ~f(x)=kx^2~ on ~0\\le x\\le2~.",
  c,start(3,1,1),"3/8","Increase the exponent when integrating.",
  "The total is ~[kx^3/3]_0^2=8k/3~.",
  "Set ~8k/3=1~ to obtain ~k=3/8~.");
ask("A nonzero lower limit","For ~f(x)=kx~ on ~1\\le x\\le3~, find the normalising constant.",
  c,start(7,0,1),"1/4","Subtract the antiderivative at 1.",
  "The unscaled area is ~[x^2/2]_1^3=(9-1)/2=4~.",
  "The required positive factor is ~1/4~.");
ask("A symmetric arch","A density is ~k(1-x^2)~ for ~-1\\le x\\le1~. Find k.",
  c,start(13,1,0),"3/4","The two halves have the same area.",
  "The unscaled area is ~2[x-x^3/3]_0^1=4/3~.",
  "Its reciprocal is ~3/4~. The shape is non-negative because ~x^2\\le1~.");
ask("A sloping roof","Find k when ~f(x)=k(4-x)~ on ~0\\le x\\le3~ is a density.",
  c,start(11,0,0),"2/15","The shape is a trapezium.",
  "The end heights before scaling are 4 and 1. The unscaled area is ~3(4+1)/2=15/2~.",
  "Multiply by ~2/15~ to obtain area one.");

section("Check the sign independently",undefined,10,[16,17,19],
  "Positive and negative parts of a graph can cancel in an integral. A negative part would give a negative probability to some interval. For a straight line it suffices to check the two endpoints. For a curve also consider any interior minimum.",
  ["Unit integral but invalid","Consider ~f(x)=4x-1~ on ~0\\le x\\le1~. Its integral is ~[2x^2-x]_0^1=1~. Yet ~f(0)=-1~ and the function is negative for ~0<x<1/4~. The integral over this short interval is ~-1/8~, so the candidate fails."]);
ask("Identify the flaw","The integral of ~3x-1/2~ on ~0\\le x\\le1~ is one. Which observation prevents it being a density?",
  d,start(0,0,0),"It is negative near zero","Check the height at the left endpoint and just beyond it.",
  "Solving ~3x-1/2<0~ gives ~x<1/6~.",
  "A whole interval has negative height. An increasing positive density could be valid.",["It is negative near zero","Its maximum exceeds one","It is increasing"]);
ask("A limiting slope","On ~0\\le x\\le1~, let ~f(x)=1+r(2x-1)~. Find the largest possible r for a density.",
  d,start(4,0,0),1,"The integral is one for every r. Test both endpoints.",
  "The heights ~1-r~ and ~1+r~ must both be non-negative.",
  "Thus ~-1\\le r\\le1~. The largest permitted value is 1.");
ask("Both bounds","For ~f(x)=1/2+c(x-1)~ on ~0\\le x\\le2~, give the smallest and largest permitted c in order.",
  d,start(12,1,1),["-1/2","1/2"],"The linear term contributes zero total integral.",
  "The endpoints give ~1/2-c\\ge0~ and ~1/2+c\\ge0~.",
  "The interval of allowed values is ~[-1/2,1/2]~. Each choice has integral one.","ordered");
ask("A hidden dip","A proposed density is ~6x^2-1~ on ~-1\\le x\\le1~. Find the minimum height.",
  d,start(15,0,0),-1,"Inspect the centre as well as the ends.",
  "Since ~6x^2\\ge0~, the smallest value occurs at ~x=0~.",
  "The height is −1. The negative region rules out the candidate even without checking the total.");
ask("Choose a valid line","Which function is a density on ~0\\le x\\le1~, zero elsewhere?",
  d,start(8,1,0),"~2-2x~","Test the sign and integral separately.",
  "The first integrates to ~3/2~. The third integrates to one but is negative near zero.",
  "The second decreases from 2 to 0 and encloses a triangle of area one.",["~3x~","~2-2x~","~6x-2~"]);

section("Solve for a boundary",undefined,12,[21,22,24,26],
  "A density may have a known height rule and an unknown endpoint. Write the integral with the unknown limit and impose unit area. Check each algebraic solution against the order of the endpoints and the sign of the function.",
  ["Unknown length of a ramp","Suppose ~f(x)=x/2~ from 0 to b, with ~b>0~. The total is ~[x^2/4]_0^b=b^2/4~. Unit area gives ~b^2=4~. Only ~b=2~ defines the required positive width."]);
ask("Start away from zero","A density is ~f(x)=x/4~ on ~1\\le x\\le b~. Find b.",
  e,start(0,0,0),3,"Evaluate the lower limit at 1.",
  "The area is ~(b^2-1)/8~. Setting it equal to 1 gives ~b^2=9~.",
  "As ~b>1~, take ~b=3~.");
ask("A cubic equation","A density is ~3x^2/8~ for ~0\\le x\\le b~. Find b.",
  e,start(7,1,0),2,"Integrate the square first.",
  "The area is ~b^3/8~.",
  "Thus ~b^3=8~ and the positive endpoint is 2.");
ask("Recover a lower endpoint","A density is ~x/6~ on ~a\\le x\\le4~, with ~a\\ge0~. Find a.",
  e,start(11,1,1),2,"Evaluate at 4 before subtracting the lower value.",
  "The equation is ~(16-a^2)/12=1~.",
  "Hence ~a^2=4~. Only 2 gives a non-negative lower endpoint.");
ask("Shifted start","A density of height ~2/3~ begins at ~x=-1~. Find its right endpoint.",
  e,start(4,0,1),"1/2","Find the width, then account for the start.",
  "Unit area requires width ~3/2~.",
  "The interval ends at ~-1+3/2=1/2~.");
ask("Two algebraic roots","The density is ~f(x)=(3-x)/4~ from zero to b, where ~b>0~. Find the valid b.",
  e,start(8,0,0),2,"One candidate extends into negative heights.",
  "The equation ~3b/4-b^2/8=1~ gives ~(b-2)(b-4)=0~.",
  "At ~b=4~ the curve is negative beyond 3. Only ~b=2~ is valid.");
ask("A moving scale","A triangle on ~0\\le x\\le b~ has density ~kx~, and the height at b is 0.4. Give b followed by k.",
  e,start(14,0,1),[5,"2/25"],"Use the triangle area before its slope.",
  "Its area is ~0.4b/2=1~, so ~b=5~.",
  "Since ~kb=0.4~, the multiplier is ~k=0.08=2/25~.","ordered");
ask("Symmetric support","A density is ~3x^2/16~ on ~-b\\le x\\le b~, with ~b>0~. Find b.",
  e,start(9,1,0),2,"Double the area over the positive half.",
  "Symmetry gives ~2[x^3/16]_0^b=b^3/8~.",
  "Unit area gives ~b=2~.");

section("Exit check",undefined,7,[28,29,30],
  "Describe the interval and use the correct units for the height. A valid density needs both a non-negative shape and total area one. Check any unknown constant or endpoint by substitution.",
  ["A complete check","Let ~f(x)=k(2x+1)~ on ~0\\le x\\le2~. The area is ~k[x^2+x]_0^2=6k~, so ~k=1/6~. The endpoint heights are ~1/6~ and ~5/6~. Both are positive, and the function is linear, so this is a valid density."]);
ask("Exit · width","A rectangular density has height 8 per metre. Find its support length in metres.",
  b,start(8,1,0),"1/8","Unit area fixes the width.",
  "If w is the length then ~8w=1~.",
  "Hence ~w=1/8~ metre.");
ask("Exit · normalise","Find k for ~f(x)=k(1+x^2)~ on ~0\\le x\\le1~.",
  c,start(12,1,0),"3/4","Integrate both terms of the shape.",
  "The unscaled integral is ~[x+x^3/3]_0^1=4/3~.",
  "The positive scale giving unit area is ~3/4~.");
ask("Exit · endpoint","A density is ~f(x)=2x/9~ from zero to a positive endpoint b. Find b.",
  e,start(11,0,1),3,"Integrate with respect to x.",
  "The area is ~[x^2/9]_0^b=b^2/9~.",
  "Thus ~b^2=9~ and the endpoint is 3.");

export const s2DensityAreaDeck=assemble(advancedLessons.find(l=>l.id==="s2DensityArea")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can a density reach a height of four when a probability cannot exceed one?",
  objective:"Check a probability density and determine a missing multiplier or boundary using unit area.",
  success:"I can distinguish height from probability and rule out a candidate that is negative on part of its interval.",
  codes:"9709 Probability & Statistics 2 · 6.3 · Continuous random variables",
  homework:"On the interval from 0 to 2 consider ~f(x)=k(2-x)~ and zero elsewhere. Find k. Verify the sign and area independently using the graph. A second candidate on the same interval is ~g(x)=x-1/2~. Decide whether it is valid, giving both tests.",
  examples,notes:[
    ["Height","A density is probability per unit of the measured quantity."],
    ["Point","~P(X=c)=0~ for a continuous variable."],
    ["Sign","The graph of a density cannot fall below zero."],
    ["Area","Integrate over the whole interval and set the result equal to one."],
    ["Boundary","Reject roots that violate the stated interval or the sign condition."]
  ]
});
