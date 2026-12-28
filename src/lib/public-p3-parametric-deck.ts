import {advancedLessons} from "./public-advanced-lessons";
import type {P3ParametricModel} from "./public-p3-parametric-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ParametricModel>();
const time="p3TimeCrossing",ratio="p3VelocityRatio",exponential="p3ParamExp",ellipse="p3ParamEllipse",repeat="p3TwoVisits";
const start=(...v:number[])=>[...v,0];


section("Match a position to a time",undefined,10,[1,3,4],
  "A parameter t gives both coordinates at once. If t represents time, a meeting requires equal positions at the same time. To find the parameter of a point, substitute in one coordinate and test every candidate in the other.",
  ["Paths crossing at different times","Let ~P=(2t-6,0)~ and ~Q=(0,4-t)~. Both paths contain the origin. P arrives at ~t=3~ when Q is still at ~(0,1)~. Q arrives at ~t=4~ when P is at ~(2,0)~. They never meet."]);
ask("Find a common arrival","Two points follow ~P=(t-2,0)~ and ~Q=(0,2t-4)~ for ~t\\ge0~. At what time do they meet?",
  time,start(4,0,1),2,"Both variable coordinates must be zero simultaneously.",
  "The first point reaches the vertical axis when ~t-2=0~, giving ~t=2~.",
  "At the same time ~2t-4=0~, so both points are at the origin at time 2.");
ask("Compare arrival times","For ~P=(t-2,0)~ and ~Q=(0,t-3)~, how much later does Q pass the crossing than P?",
  time,start(4,1,0),1,"Find the parameter separately on each path.",
  "The crossing is the origin. P is there at time 2 and Q at time 3.",
  "The delay is ~3-2=1~ time unit.");
ask("Locate a point at a fixed parameter","For ~x=3t-1,\\ y=t^2-4~, give the coordinates at ~t=-2~ in the order x, y.",
  time,start(0,0,0),[-7,0],"Use the same signed input in both coordinates.",
  "The horizontal coordinate is ~3(-2)-1=-7~.",
  "The vertical coordinate is ~(-2)^2-4=0~, giving ~(-7,0)~.","ordered");
ask("Filter two candidates","For ~x=t^2-1,\\ y=2t~, find the value of t at the point ~(3,-4)~.",
  time,start(6,1,1),-2,"Test the y-coordinate after solving for x.",
  "The x equation gives ~t^2=4~, so ~t=2~ or ~t=-2~.",
  "The required ordinate is ~-4~. Only ~2(-2)=-4~ works, so ~t=-2~.");
ask("Eliminate a parameter","For ~x=t+1,\\ y=2t^2~ with ~t\\ge0~, the Cartesian curve has equation ~y=2(x-1)^2~. Find the smallest allowed x.",
  time,start(0,1,0),1,"Carry the parameter restriction into the new variable.",
  "Solving the first equation gives ~t=x-1~.",
  "Since ~x-1\\ge0~, the domain starts at ~x=1~. The point there is ~(1,0)~.");

section("Take a ratio of rates",undefined,11,[6,7,8,10],
  "Differentiate each coordinate with respect to t. The chain rule gives ~dy/dt=(dy/dx)(dx/dt)~. If ~dx/dt\\ne0~, then ~dy/dx=(dy/dt)/(dx/dt)~. A direction arrow follows increasing t.",
  ["Reverse horizontal motion","For ~x=1-t^2,\\ y=3t~, the rates are ~-2t~ and 3. At ~t=2~ the point is ~(-3,6)~ and the gradient is ~3/(-4)=-3/4~. The point is moving left and up."]);
ask("First pair of rates","For ~x=t^2-1,\\ y=2t~, find ~dy/dx~ at ~t=2~.",
  ratio,start(8,0,0),"1/2","Divide the vertical rate by the horizontal rate.",
  "The rates are ~dx/dt=2t~ and ~dy/dt=2~.",
  "At 2 their ratio is ~2/4=1/2~.");
ask("Same input coordinate, opposite branches","For ~x=t^2-1,\\ y=2t~, find the gradients at ~t=-1~ and ~t=1~ in that order.",
  ratio,start(-4,0,0),[-1,1],"Both parameters give x equal to zero. Keep their signs.",
  "The gradient is ~2/(2t)=1/t~ for ~t\\ne0~.",
  "At the point ~(0,-2)~ the gradient is ~-1~. At ~(0,2)~ it is 1.","ordered");
ask("A point and its slope","Given ~x=2t+3,\\ y=t^2-t~, give the x-coordinate, y-coordinate and gradient at ~t=2~ in that order.",
  ratio,start(4,0,1),[7,2,"3/2"],"Calculate coordinates and rates as separate pairs.",
  "The position is ~(2(2)+3,2^2-2)=(7,2)~.",
  "The rates are 2 and ~2t-1=3~, so the slope is ~3/2~.","ordered");
ask("A rational parameter","For ~x=t+1/t,\\ y=t-1/t~ with ~t\\ne0~, find the slope at ~t=2~.",
  ratio,start(6,0,0),"5/3","The derivative of the reciprocal of t is negative.",
  "We get ~dx/dt=1-1/t^2~ and ~dy/dt=1+1/t^2~.",
  "At 2 the rates are ~3/4~ and ~5/4~, so ~dy/dx=(5/4)/(3/4)=5/3~.");
ask("Recover a parameter from the slope","For ~x=t^2-1,\\ y=-2t~, find the parameter at which the tangent has gradient 4.",
  ratio,start(-1,1,0),"-1/4","Choose the sign from the rates before solving.",
  "The gradient is ~-2/(2t)=-1/t~ for non-zero t.",
  "Setting ~-1/t=4~ gives ~t=-1/4~, where the horizontal rate is non-zero.");

section("Differentiate two composite coordinates",undefined,10,[11,12,13,15],
  "The two coordinates can involve different functions. Retain the inner rate in each derivative. Check the original parameter domain and all factors cancelled in the gradient.",
  ["Compare two exponential rates","For ~x=e^{2t},\\ y=e^{3t}~, divide ~3e^{3t}~ by ~2e^{2t}~ to get ~dy/dx=3e^t/2~. At ~t=\\ln2~ the point is ~(4,8)~ and the gradient is 3."]);
ask("Two exponentials at zero","Find the slope at ~t=0~ for ~x=e^t,\\ y=e^{2t}~.",
  exponential,start(0,0,0),2,"Only one coordinate contains an inner multiplier of two.",
  "The rates are ~e^t~ and ~2e^{2t}~. The first is always positive.",
  "At zero their ratio is ~2/1=2~.");
ask("Opposite exponential signs","For ~x=e^t,\\ y=e^{-2t}~, calculate the gradient at ~t=\\ln2~.",
  exponential,start(3,1,1),"-1/4","Check the negative sign from the exponent.",
  "The rates are ~e^t~ and ~-2e^{-2t}~, giving ~dy/dx=-2e^{-3t}~.",
  "At ~\\ln2~ the gradient is ~-2/2^3=-1/4~.");
ask("A logarithmic horizontal rate","For ~x=\\ln t,\\ y=t^2+1~ with ~t>0~, find the gradient at ~t=3~.",
  exponential,start(2,0,1),18,"Dividing by the derivative of the logarithm multiplies by t.",
  "Here ~dx/dt=1/t~ and ~dy/dt=2t~.",
  "Thus the gradient is ~2t^2~. At ~t=3~ it is 18.");
ask("A tangent involving a product","Let ~x=e^t,\\ y=te^t~. Find the gradient at ~t=-1~.",
  exponential,start(-3,0,0),0,"Differentiate the vertical coordinate as a product.",
  "The vertical rate is ~e^t+te^t~ and the horizontal rate is ~e^t~.",
  "Their ratio is ~1+t~, since ~e^t>0~. At ~-1~ it is zero.");
ask("Two increasing functions","At ~t=1~, find ~dy/dx~ for ~x=\\arctan t,\\ y=\\ln(1+t^2)~.",
  exponential,start(1,0,1),2,"Compare the two positive denominators.",
  "The rates are ~1/(1+t^2)~ and ~2t/(1+t^2)~.",
  "Their ratio is ~2t~ because the horizontal rate never vanishes. At 1 it is 2.");

section("Read tangent directions",undefined,10,[16,17,20],
  "For a regular parameter, a horizontal tangent requires ~dy/dt=0~ with ~dx/dt\\ne0~. A vertical one requires ~dx/dt=0~ with ~dy/dt\\ne0~. When both rates vanish, the ratio is inconclusive and we need more information about the curve.",
  ["Trace an ellipse","For ~x=4\\cos t,\\ y=2\\sin t~, the rates are ~-4\\sin t,2\\cos t~ in radians. At zero the rates are 0 and 2, so the tangent is vertical through ~(4,0)~. At ~t=\\pi/2~ it is horizontal through ~(0,2)~."]);
ask("A vertical tangent","For ~x=3\\cos t,\\ y=2\\sin t~, which line is tangent at ~t=0~?",
  ellipse,start(0,1,1),"x = 3","A zero denominator in the rate ratio needs a separate direction check.",
  "The rates are ~-3\\sin t~ and ~2\\cos t~. At zero these are 0 and 2.",
  "The tangent is vertical through ~(3,0)~, giving ~x=3~.",
  ["y = 0","x = 3","x = 0","y = 2"]);
ask("Both horizontal points","For ~x=3\\cos t,\\ y=2\\sin t~ over ~0\\le t<2\\pi~, give the two y-coordinates at horizontal tangents.",
  ellipse,start(6,1,0),[-2,2],"Solve for a zero vertical rate and check the other rate.",
  "The vertical rate ~2\\cos t~ vanishes at ~\\pi/2,3\\pi/2~. Here ~-3\\sin t~ is non-zero.",
  "The corresponding ordinates are 2 and ~-2~.");
ask("Use radians in both derivatives","For ~x=3\\cos t,\\ y=2\\sin t~, calculate the gradient at ~t=\\pi/4~.",
  ellipse,start(3,1,0),"-2/3","At this input sine and cosine have equal positive values.",
  "The gradient is ~2\\cos t/(-3\\sin t)~ when sine is non-zero.",
  "At ~\\pi/4~ the equal factors cancel, leaving ~-2/3~.");
ask("A special direction off the axes","For ~x=t^2-4t,\\ y=t^2+t~, give the parameter of the vertical tangent and then its x-coordinate.",
  ellipse,start(12,0,1),[2,-4],"Find where the horizontal rate vanishes.",
  "Solve ~2t-4=0~ to obtain ~t=2~. The other rate ~2t+1=5~ is non-zero.",
  "The x-coordinate is ~2^2-4(2)=-4~, giving the vertical line ~x=-4~.","ordered");
ask("Both rates vanish","The curve ~x=t^3,\\ y=2t^3~ has both rates zero at ~t=0~. What is the actual tangent gradient there?",
  ellipse,start(9,0,0),2,"Eliminate the parameter before making a decision.",
  "The ratio of the two rates is indeterminate at zero. But every point satisfies ~y=2x~.",
  "The parameter traces this entire line, so the tangent gradient at its origin is 2.");

section("Check every visit",undefined,12,[21,22,24,26],
  "A parametric curve may cross itself. Find all parameter values giving the required point. At each visit, check both coordinates and both rates. Two distinct directions at one point give two tangent lines.",
  ["Two rates at the same point","For ~x=t^2-1,\\ y=2t(t^2-1)~, both ~t=\\pm1~ give the origin. The rates are ~2t,6t^2-2~. At ~-1~ the gradient is ~4/(-2)=-2~. At 1 it is ~4/2=2~. Both tangents pass through the origin."]);
ask("List both visits","Find all t giving the origin for ~x=t^2-1,\\ y=t^3-t~.",
  repeat,start(-4,0,0),[-1,1],"Both coordinates must vanish.",
  "The first equation ~t^2-1=0~ gives ~t=-1,1~.",
  "The second coordinate is ~t(t^2-1)~, which is zero at both. At zero the x-coordinate would be ~-1~.");
ask("Compare the two gradients","For ~x=t^2-1,\\ y=t^3-t~, find the gradients at ~t=-1~ then ~t=1~ in order.",
  repeat,start(4,0,0),[-1,1],"The vertical derivative has the same value at the two visits.",
  "Use ~dy/dx=(3t^2-1)/(2t)~ for ~t\\ne0~.",
  "At ~-1~ the ratio is ~2/(-2)=-1~. At 1 it is ~2/2=1~.","ordered");
ask("Angle between the branches","At the origin on ~x=t^2-1,\\ y=t^3-t~, what is the smaller angle between the two tangents, in degrees?",
  repeat,start(-4,0,1),90,"Compare the product of the two gradients with minus one.",
  "At the visits ~t=-1,1~ the rate formula ~(3t^2-1)/(2t)~ gives gradients ~-1,1~.",
  "Their product is ~-1~, so the lines are perpendicular and the angle is 90 degrees.");
ask("One coordinate is insufficient","The curve ~x=t^2-1,\\ y=t^3-t~ passes through ~(-3/4,3/8)~. Find the corresponding t.",
  repeat,start(-2,0,0),"-1/2","Use the sign of the ordinate to choose the parameter.",
  "From x we have ~t^2=1/4~ and ~t=\\pm1/2~.",
  "Since ~y=tx~, the required parameter is ~(3/8)/(-3/4)=-1/2~. The positive choice gives the opposite ordinate.");
ask("A vertical tangent inside the loop","At which x-coordinate is the tangent vertical on ~x=t^2-1,\\ y=t^3-t~?",
  repeat,start(0,0,1),-1,"Find where ~dx/dt~ is zero and check the vertical rate.",
  "The horizontal rate ~2t~ is zero at ~t=0~. Then ~3t^2-1=-1~, so the tangent is vertical.",
  "The point is ~(-1,0)~, giving the required x-coordinate ~-1~.");
ask("A normal on one branch","On ~x=t^2-1,\\ y=2t(t^2-1)~, find the normal gradient at the visit ~t=-1~.",
  repeat,start(-4,1,1),"1/2","Evaluate both rates at the specified visit only.",
  "The tangent gradient is ~(6t^2-2)/(2t)=4/(-2)=-2~ at this visit.",
  "The negative reciprocal is ~1/2~, the required normal gradient.");
ask("Stationary parameter squares","For ~x=t^2-1,\\ y=t^3-t~, the two parameters at horizontal tangents have the same square. Find that square.",
  repeat,start(2,0,0),"1/3","Set the vertical rate to zero.",
  "Solve ~3t^2-1=0~ to obtain ~t^2=1/3~.",
  "The horizontal rate ~2t~ is non-zero at both resulting parameters, so both tangents are horizontal.");

section("Return to the point",undefined,7,[28,29,30],
  "List the parameter, position, rates and direction separately. Check which branch is requested and use the original point when forming a line equation.",
  ["Restore the contact coordinates","For ~x=2t,\\ y=t^2+1~ at ~t=1~, the point is ~(2,2)~ and the rate pair is ~(2,2)~. The tangent slope is 1. Its equation ~y-2=x-2~ simplifies to ~y=x~."]);
ask("Exit · find a slope and intercept","For ~x=t+2,\\ y=t^2~ at ~t=1~, write the tangent as ~y=mx+c~. Give m then c.",
  ratio,start(4,0,1),[2,-5],"The parameter is not the x-coordinate.",
  "The point is ~(3,1)~. The horizontal rate is 1 and the vertical rate is 2, giving ~m=2~.",
  "Use ~1=2(3)+c~ to obtain ~c=-5~.","ordered");
ask("Exit · test a rate","At ~t=\\pi~ for ~x=3\\cos t,\\ y=\\sin t~, find the gradient of the normal.",
  ellipse,start(12,0,1),0,"A vertical tangent has a horizontal normal.",
  "The rates ~-3\\sin t,\\cos t~ give 0 and ~-1~ at the specified input.",
  "The tangent is vertical at ~(-3,0)~, so the normal gradient is zero.");
ask("Exit · keep the correct visit","Find the gradient at ~(3,-6)~ on ~x=t^2-1,\\ y=t^3-t~.",
  repeat,start(-6,0,0),"-11/4","Check the ordinate to select one of two parameters.",
  "The x-coordinate gives ~t=\\pm2~. Only ~t=-2~ produces ~y=-6~.",
  "The gradient is ~(3t^2-1)/(2t)=11/(-4)=-11/4~.");

export const p3ParametricDeck=assemble(advancedLessons.find(l=>l.id==="p3Parametric")!,groups,cards,{model:time,seed:start(4,1,0)},{
  hook:"Two moving points follow paths that cross. Are they at the crossing together? Use a shared time before comparing positions and directions.",
  objective:"Differentiate both parametric coordinates, use the ratio of their rates and identify the correct tangent at every visit to a point.",
  success:"I can verify a parameter, classify a tangent from both rates and distinguish different branches at a crossing.",
  codes:"9709 P3 · 3.4 Differentiation · Parametric differentiation",
  homework:"Find the tangent at ~t=2~ for ~x=t+1,y=t^2-3~. Locate both vertical tangents of ~x=5\\cos t,y=2\\sin t~ in one complete turn. Find both gradients at the origin of ~x=t^2-4,y=t(t^2-4)~.",
  examples,notes:[
    ["Time","Use one parameter for both coordinates of a moving point."],
    ["Rate","Divide vertical rate by horizontal rate when the latter is non-zero."],
    ["Direction","Inspect which rate vanishes before assigning a slope."],
    ["Crossing","Find every parameter that satisfies both coordinate equations."],
    ["Line","Use the actual contact coordinates and the slope for that visit."]
  ]
});
