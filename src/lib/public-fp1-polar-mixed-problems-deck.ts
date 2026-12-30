import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarMixedModel} from "./public-fp1-polar-mixed-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarMixedModel>();
const a="fp1PolarOblique",b="fp1PolarPeaks",c="fp1PolarTwin",d="fp1PolarConic",e="fp1PolarExcess";
const start=(...v:number[])=>[...v,0];

section("From an arc to a tangent",undefined,10,[1,2,4],
  "Use the Cartesian circle to check the polar sketch. Keep the angle restriction when selecting points, then choose a radius from the correct centre to find a tangent.",
  ["A circle tilted towards the vertical","For ~r=2\\cos\\theta+4\\sin\\theta~, multiply by r to obtain ~x^2+y^2=2x+4y~. Thus ~(x-1)^2+(y-2)^2=5~. At ~\\theta=\\pi/4~, the point is ~(3,3)~. The radius from ~(1,2)~ has gradient ~1/2~, so the tangent gradient is ~-2~."]);
ask("Part A · locate the centre","The arc ~r=4\\cos\\theta+2\\sin\\theta~ uses ~0\\le\\theta\\le\\pi/2~. Give the centre of its circle as ~x,y~.",
  a,start(2,0),[2,1],"Multiply by r before changing coordinates.",
  "Obtain ~x^2+y^2=4x+2y~.",
  "Completing squares gives ~(x-2)^2+(y-1)^2=5~, so the centre is ~(2,1)~.","ordered");
ask("Part B · a point on the diagonal","Give the Cartesian coordinates of ~r=4\\cos\\theta+2\\sin\\theta~ at ~\\theta=\\pi/4~ in the order ~x,y~.",
  a,start(3,0),[3,3],"Use equal sine and cosine values.",
  "The radius is ~6/\\sqrt2=3\\sqrt2~.",
  "Both projections are ~3\\sqrt2/\\sqrt2=3~.","ordered");
ask("Part C · the tangent","Find the tangent gradient on ~r=4\\cos\\theta+2\\sin\\theta~ at ~(3,3)~.",
  a,start(3,0),"-1/2","The normal passes through the circle centre.",
  "The circle has centre ~(2,1)~. The normal gradient is ~(3-1)/(3-2)=2~.",
  "The tangent has the negative reciprocal gradient ~-1/2~.");
ask("Part D · reflect the arc","Reflect the arc ~r=4\\cos\\theta+2\\sin\\theta~, ~0\\le\\theta\\le\\pi/2~, in the x-axis. Find the y-coordinate of the reflected endpoint on the vertical axis.",
  a,start(6,1),-2,"Identify the endpoint before reflecting.",
  "The original endpoint at ~\\pi/2~ is ~(0,2)~.",
  "The image is ~(0,-2)~. It lies on ~r=4\\cos\\theta-2\\sin\\theta~ at ~-\\pi/2~.");
ask("Part E · integrate the restricted arc","The area swept by ~r=4\\cos\\theta+2\\sin\\theta~ from zero to ~\\pi/2~ is ~a\\pi+b~ with rational a and b. Enter ~a,b~.",
  a,start(4,0),["5/2",4],"The cross term is important on a quarter turn.",
  "Integrate ~8\\cos^2\\theta+2\\sin^2\\theta+8\\sin\\theta\\cos\\theta~.",
  "The squared terms give ~10\\pi/4~. The last integral is ~[4\\sin^2\\theta]_0^{\\pi/2}=4~.","ordered");

section("Compare the radius and a projection",undefined,10,[6,7,9,10],
  "A distance from O uses the radius. A height uses the vertical projection. Write it as a function of sine, then check stationary values and endpoints.",
  ["A height hidden in the sketch","For ~r=2+\\cos2\\theta~, put ~u=\\sin\\theta~ on the upper half. Then ~y=3u-2u^3~. Its derivative in u vanishes at ~u=1/\\sqrt2~ in ~[0,1]~. The height there is ~\\sqrt2~, exceeding the endpoint values zero and one. The greatest radius is 3 on the horizontal axis."]);
ask("Part A · radial range","For ~r=3+\\cos2\\theta~ over one full turn, give the minimum and maximum radii in that order.",
  b,start(0,0),[2,4],"Use the complete range of a cosine.",
  "The cosine takes values from ~-1~ to 1.",
  "Adding three gives ~2\\le r\\le4~.","ordered");
ask("Part B · change the variable","For ~r=3+\\cos2\\theta~, put ~u=\\sin\\theta~. If ~y=au+bu^3~, give ~a,b~.",
  b,start(3,0),[4,-2],"Use the cosine double-angle identity.",
  "Write ~r=3+1-2u^2~.",
  "The height is ~ru=4u-2u^3~, giving coefficients 4 and ~-2~.","ordered");
ask("Part C · maximise the projection","At a highest point on ~r=3+\\cos2\\theta~, find ~\\sin^2\\theta~.",
  b,start(4,1),"2/3","Differentiate ~4u-2u^3~ for ~0\\le u\\le1~.",
  "The derivative ~4-6u^2~ changes from positive to negative at ~u=\\sqrt{2/3}~.",
  "This gives the maximum on the interval, with ~u^2=2/3~.");
ask("Part D · exact maximum","For ~r=3+\\cos2\\theta~, find the square of the maximum y-coordinate.",
  b,start(5,1),"128/27","At maximum height, ~\\sin^2\\theta=2/3~.",
  "The radius there is ~4-2(2/3)=8/3~.",
  "Thus ~y^2=(8/3)^2(2/3)=128/27~.");
ask("Part E · count the peaks","How many distinct points on ~r=3+\\cos2\\theta~ achieve the largest y-coordinate?",
  b,start(6,1),2,"Consider both upper quadrants.",
  "For the maximum, ~\\sin\\theta=\\sqrt{2/3}~ on the upper half.",
  "This gives one angle in each upper quadrant. The two x-coordinates have opposite signs.");

section("Identify a restricted loop",undefined,11,[11,12,14,15],
  "Check the sign of the squared radius before taking a root. A Cartesian equation can describe extra branches, so translate the angular range too.",
  ["A smaller loop","For ~r^2=8\\cos2\\theta~, the right loop runs between ~-\\pi/4~ and ~\\pi/4~. Multiplying by ~r^2~ gives ~(x^2+y^2)^2=8(x^2-y^2)~. Retain ~x\\ge0~. Its area is ~[2\\sin2\\theta]_{-\\pi/4}^{\\pi/4}=4~."]);
ask("Part A · a return to O","For the right loop of ~r^2=16\\cos2\\theta~, find the angular width between the two visits to O as a multiple of π.",
  c,start(3,0),"1/2","The relevant cosine must be non-negative around angle zero.",
  "The closest zeros satisfy ~2\\theta=\\pm\\pi/2~.",
  "The interval is ~[-\\pi/4,\\pi/4]~ of width ~\\pi/2~.");
ask("Part B · retain the intended branch","Which restriction selects the entire right loop of ~(x^2+y^2)^2=16(x^2-y^2)~ including the pole?",
  c,start(0,0),"~x\\ge0~","Check where O belongs.",
  "The two loops are reflections in the vertical axis.",
  "The right loop has non-negative x. Equality is required to include O.",["~y\\ge0~","~x>0~","~x\\ge0~","~x\\le0~"]);
ask("Part C · a prescribed radius","For the upper part of the right loop ~r^2=16\\cos2\\theta~, at what angle ~k\\pi~ is ~r=2\\sqrt2~? Give k.",
  c,start(2,0),"1/6","Square the given radius.",
  "Then ~8=16\\cos2\\theta~, giving ~2\\theta=\\pi/3~ in the stated range.",
  "The required angle is ~\\pi/6~.");
ask("Part D · maximum height squared","Find the maximum of ~y^2~ on the right loop ~r^2=16\\cos2\\theta~.",
  c,start(2,0),2,"Use ~v=\\sin^2\\theta~ in ~[0,1/2]~.",
  "We have ~y^2=16v(1-2v)=2-32(v-1/4)^2~.",
  "The value ~v=1/4~ is allowed, so the maximum is 2.");
ask("Part E · both loops","Find the total area of the two loops of ~r^2=16\\cos2\\theta~.",
  c,start(3,1),16,"Use only the two intervals on which the squared radius is non-negative.",
  "The right loop gives ~[4\\sin2\\theta]_{-\\pi/4}^{\\pi/4}=8~.",
  "The left loop is a rotation by π and contributes another 8.");

section("Justify an equation after squaring",undefined,10,[16,17,19],
  "Isolate a non-negative quantity and keep its sign condition. Complete a square or use a derivative to verify the extreme point.",
  ["A corresponding ellipse","For ~r=6/(2+\\cos\\theta)~, rearrange to ~2r=6-x~. Squaring gives ~3x^2+4y^2+12x=36~, hence ~3(x+2)^2+4y^2=48~. The rightmost point has ~x=2~, so ~6-x>0~ everywhere. Squaring introduced no extra part of the ellipse."]);
ask("Part A · horizontal intercepts","For ~r=4/(2+\\cos\\theta)~, give the two x-intercepts in increasing order.",
  d,start(0,0),[-4,"4/3"],"Use angles zero and π and retain the sign of x.",
  "At zero ~r=4/3~, while at π ~r=4~.",
  "The second point is on the negative axis, giving ~-4,4/3~.","ordered");
ask("Part B · form the quadratic","For ~r=4/(2+\\cos\\theta)~, write the Cartesian equation as ~3x^2+4y^2+bx=16~. Find b.",
  d,start(2,0),8,"Rearrange to ~2r=4-x~.",
  "Squaring gives ~4(x^2+y^2)=16-8x+x^2~.",
  "Collecting terms gives ~3x^2+4y^2+8x=16~.");
ask("Part C · find the centre","Find the x-coordinate of the centre of ~3x^2+4y^2+8x=16~.",
  d,start(4,0),"-4/3","Complete the square in x.",
  "The equation becomes ~3(x+4/3)^2+4y^2=64/3~.",
  "Reflection in ~x=-4/3~ preserves it, so the centre has this x-coordinate.");
ask("Part D · a horizontal tangent","At the highest point of ~r=4/(2+\\cos\\theta)~, find ~\\cos\\theta~.",
  d,start(4,0),"-1/2","Differentiate the vertical projection.",
  "For ~y=4\\sin\\theta/(2+\\cos\\theta)~, the derivative is ~4(2\\cos\\theta+1)/(2+\\cos\\theta)^2~.",
  "It changes from positive to negative as cosine falls through ~-1/2~ in the upper half.");
ask("Part E · a reflected top","For ~r=4/(2-\\cos\\theta)~, give the x-coordinate and the square of the y-coordinate at the highest point, in that order.",
  d,start(2,1),["4/3","16/3"],"Reflect the plus-sign ellipse across the vertical axis.",
  "Now ~3(x-4/3)^2+4y^2=64/3~.",
  "The highest point has ~x=4/3~ and ~y^2=16/3~.","ordered");

section("Two regions with matching widths",undefined,12,[21,22,24,26],
  "Compare a curve with a circle above and below the horizontal axis. Use positive areas for both strips. Match the angular intervals before combining their integrals.",
  ["Why equal widths give unequal areas","For ~r=3+\\sin\\theta~ and ~r=3~, compare the rays t and ~-t~ with ~0<t<\\pi~. The upper integrand is ~3\\sin t+\\tfrac12\\sin^2t~. Below the axis it is ~3\\sin t-\\tfrac12\\sin^2t~. Their difference is ~\\sin^2t~, giving an excess of ~\\pi/2~ over the full pair of strips."]);
ask("Part A · locate the crossings","For ~r=2+\\sin\\theta~ and ~r=2~, give the x-coordinates of both intersections in increasing order.",
  e,start(3,0),[-2,2],"Both radii are positive.",
  "Equating requires ~\\sin\\theta=0~, giving zero and π in one turn.",
  "The two points are at the ends of a diameter of the circle.","ordered");
ask("Part B · test O separately","For ~r=2+2\\sin\\theta~ and ~r=2~, how many distinct points belong to both curves including any shared pole?",
  e,start(1,1),2,"Can the fixed-radius circle reach O?",
  "There are two common positive radii, on the horizontal axis.",
  "The cardioid visits O but the circle does not. Only two points are shared.");
ask("Part C · the outer strip","The area inside ~r=2+\\sin\\theta~ but outside ~r=2~ equals ~4+b\\pi~ with b rational. Find b.",
  e,start(6,0),"1/4","Use the upper half.",
  "The integrand is ~2\\sin\\theta+\\tfrac12\\sin^2\\theta~ from zero to π.",
  "The two contributions are 4 and ~\\pi/4~, so ~b=1/4~.");
ask("Part D · the inner strip","Find the area inside ~r=2~ but outside ~r=2+\\sin\\theta~ to three decimal places.",
  e,start(6,0),"3.215","Use the lower rays and reverse the subtraction.",
  "Changing angle to ~-t~ gives ~\\int_0^\\pi(2\\sin t-\\tfrac12\\sin^2t)\\,dt=4-\\pi/4~.",
  "This is ~3.214601\\ldots~, giving 3.215.","precision");
ask("Part E · exactly one interior","Find the total area inside exactly one of ~r=2+2\\sin\\theta~ and ~r=2~.",
  e,start(6,1),16,"Add the upper and lower strips.",
  "For opposite angles the integrands are ~4\\sin t\\pm2\\sin^2t~.",
  "The squares cancel when added. Integrating ~8\\sin t~ from zero to π gives 16.");
ask("Part F · area imbalance","For ~r=2+2\\sin\\theta~ and ~r=2~, subtract the lower strip area from the upper strip area. Give the difference as a multiple of π.",
  e,start(6,1),2,"Subtract the two positive integrands.",
  "The difference is ~4\\sin^2t~.",
  "Integrating over ~[0,\\pi]~ gives ~4(\\pi/2)=2\\pi~.");
ask("Part G · recover the coefficient","For ~r=2+a\\sin\\theta~ and ~r=2~, where ~0<a\\le2~, the total area in exactly one interior is 12. Find a.",
  e,start(4,0),"3/2","The linear terms add and the squared terms cancel.",
  "The total is ~\\int_0^\\pi4a\\sin t\\,dt=8a~.",
  "Hence ~8a=12~ and ~a=3/2~ is allowed.");

section("Exit check",undefined,7,[28,29,30],
  "Connect the restriction, equation and integral. Verify each result by a second method or a geometric bound where possible.",
  ["A short area check","The curve ~r=8\\cos\\theta~ gives a circle centred at ~(4,0)~ with radius 4. Its upper arc spans zero to ~\\pi/2~. The half-disc area is ~8\\pi~, agreeing with ~32\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta~."]);
ask("Exit · normal to a circle","For ~r=4\\cos\\theta-2\\sin\\theta~, find the gradient of the normal at ~(3,-3)~.",
  a,start(3,1),-2,"The normal passes through the centre.",
  "The circle has centre ~(2,-1)~.",
  "The gradient is ~(-3+1)/(3-2)=-2~.");
ask("Exit · an unknown loop","For ~r^2=k\\cos2\\theta~ with ~k>0~, the right loop has area 11. Find k.",
  c,start(3,0),22,"The angle limits are independent of the scale.",
  "The area is ~[k\\sin2\\theta/4]_{-\\pi/4}^{\\pi/4}=k/2~.",
  "Hence ~k/2=11~, giving 22.");
ask("Exit · exclude a false sign","On ~3x^2+4y^2+8x=16~, find the minimum of ~4-x~ to justify ~2r=4-x~.",
  d,start(6,0),"8/3","Find the largest x on the ellipse.",
  "At ~y=0~, the roots are ~-4~ and ~4/3~. Positive ~y^2~ puts x between these roots.",
  "The minimum is ~4-4/3=8/3>0~, so the sign is valid.");

export const fp1PolarMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarMixed")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"The highest point of a polar curve need not be the farthest from O. Which two quantities should a sketch help you compare?",
  objective:"Select a method for each part of a problem and carry useful geometric information into later parts.",
  success:"I can use a restriction to select a branch, verify a tangent and justify the area bounds independently.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Mixed examination problems",
  homework:"For ~r=2\\cos\\theta+6\\sin\\theta~, find the centre and tangent at the diagonal crossing above O. For ~r^2=18\\cos2\\theta~, find the greatest height of the right loop and its area. For ~r=2+a\\sin\\theta~ and ~r=2~ with ~0<a\\le2~, recover a when the upper strip exceeds the lower by ~9\\pi/8~.",
  examples,notes:[
    ["Sketch","Test signs, endpoints, symmetry and visits to O."],
    ["Convert","Replace ~r\\cos\\theta~, ~r\\sin\\theta~ and ~r^2~ with their Cartesian forms."],
    ["Extrema","Check the projection in the requested direction and test endpoints."],
    ["Branches","Recheck signs after squaring and retain the original angular restriction."],
    ["Area","Compare both radii on each interval before subtracting squared distances."]
  ]
});
