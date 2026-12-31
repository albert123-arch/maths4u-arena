import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ParametricPolarArcLengthModel} from "./public-fp2-parametric-and-polar-arc-length-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ParametricPolarArcLengthModel>();
const a="fp2ParametricPolarArcLengthTime",b="fp2ParametricPolarArcLengthWheel",c="fp2ParametricPolarArcLengthCusps",d="fp2ParametricPolarArcLengthSpiral",e="fp2ParametricPolarArcLengthHeart";
const start=(...v:number[])=>[...v,0];

section("Measure distance with a parameter",undefined,10,[1,2,4],
  "A short chord has length ~\\sqrt{(\\Delta x)^2+(\\Delta y)^2}~. Divide by ~\\Delta t>0~ and let the interval shrink. For a smooth motion the speed is ~v=\\sqrt{(dx/dt)^2+(dy/dt)^2}~. Integrate speed from the earlier time to the later time. If the point repeats part of its path, distance travelled includes the repeat.",
  ["Two clocks for a quarter turn","Write ~x=4\\cos u,\\ y=4\\sin u~. The speed is ~4\\lvert du/dt\\rvert~. For ~0\\le t\\le1~, the clocks ~u=\\pi t/2~ and ~u=\\pi t^2/2~ give speeds ~2\\pi~ and ~4\\pi t~. Both integrals equal ~2\\pi~. In the model, compare the dots at equal time steps."]);
ask("Read two velocity components","At an instant a plotter has ~dx/dt=-8~ and ~dy/dt=15~ in millimetres per second. Find its speed in the same units.",
  a,start(4,0),17,"Square both rates before adding.",
  "The horizontal sign describes direction. The squared speed is ~64+225=289~.",
  "Take the positive root to get ~17~ millimetres per second.");
ask("Change the clock","A pen moves as ~x=3\\cos(t^2),\\ y=3\\sin(t^2)~ for ~0\\le t\\le1~. Find its distance travelled.",
  a,start(4,1),3,"Each derivative contains the factor ~2t~.",
  "The velocity is ~(-6t\\sin(t^2),6t\\cos(t^2))~, so ~v=6t~ on this interval.",
  "Integrate to get ~[3t^2]_0^1=3~.");
ask("Measure a straight run","For ~x=5-3t,\\ y=1+4t~ find the distance as t increases from ~-1/2~ to ~2~.",
  a,start(5,0),"25/2","Work out the elapsed time.",
  "The line has constant speed ~\\sqrt{9+16}=5~.",
  "The elapsed time is ~5/2~, giving ~5(5/2)=25/2~.");
ask("Find the first arrival","For ~x=5\\cos(3t),\\ y=5\\sin(3t)~, start at ~t=0~. At the first arrival at ~(-5,0)~, write ~t=A\\pi~ and distance ~B\\pi~. Enter A and B.",
  a,start(3,1),["1/3",5],"The angle first reaches ~\\pi~.",
  "Solve ~3t=\\pi~ for ~t=\\pi/3~. The speed is ~15~.",
  "The distance is ~15\\pi/3=5\\pi~, giving ~A=1/3~ and ~B=5~.","ordered");
ask("Detect a second visit","A point follows ~x=t^2,\\ y=0~ from ~t=-2~ to ~t=2~. Find the distance travelled and the length of the segment covered, in that order.",
  a,start(6,1),[8,4],"Locate the turning time before integrating.",
  "The point runs from 4 to 0 and back. Integrating ~2\\lvert t\\rvert~ gives ~4+4=8~.",
  "The distinct points fill ~0\\le x\\le4~, a segment of length 4.","ordered");

section("Follow a rolling point",undefined,10,[6,7,9,10],
  "The rim of a rolling wheel traces a cycloid. For ~x=a(t-\\sin t),\\ y=a(1-\\cos t)~, with ~a>0~, square the derivatives to get ~v^2=2a^2(1-\\cos t)~. Thus ~v=2a\\lvert\\sin(t/2)\\rvert~. Determine the sign from the actual interval.",
  ["Climb to the top","A unit wheel leaves the ground at ~t=0~. The first maximum of ~y=1-\\cos t~ occurs at ~t=\\pi~. Here ~0\\le t/2\\le\\pi/2~, so the distance up the arch is ~\\int_0^\\pi 2\\sin(t/2)\\,dt=[-4\\cos(t/2)]_0^\\pi=4~."]);
ask("Recognise the speed square","For a wheel with ~x=3(t-\\sin t),\\ y=3(1-\\cos t)~, express ~v^2~ as ~C(1-\\cos t)~. Find C.",
  b,start(4,0),18,"Expand the squared bracket.",
  "The sum is ~9(1-2\\cos t+\\cos^2t+\\sin^2t)~.",
  "Collect terms to obtain ~18(1-\\cos t)~.");
ask("Track a complete arch","Find the length for ~x=2(t-\\sin t),\\ y=2(1-\\cos t)~ between consecutive ground contacts at ~0~ and ~2\\pi~.",
  b,start(5,1),16,"The half-angle sine stays non-negative throughout.",
  "Use ~v=4\\sin(t/2)~. Its integral is ~-8\\cos(t/2)~.",
  "The endpoint difference is ~8-(-8)=16~.");
ask("Inspect a stationary contact","At ~t=2\\pi~ both derivatives of a cycloid vanish. What does this tell us?",
  b,start(4,1),"Speed is zero at that instant","Think about the contribution from one instant.",
  "Substituting the two derivatives into the speed formula gives zero at contact.",
  "The speed remains continuous and positive inside the arch. Its integral over the arch is positive.",["The whole arch has zero length","Speed is zero at that instant","The distance integral must diverge"]);
ask("Stop at a given height","A cycloid ~x=2(t-\\sin t),\\ y=2(1-\\cos t)~ begins at the origin. How far has the point moved along the curve when y first reaches 3?",
  b,start(3,0),4,"Solve for the first angle on the rising branch.",
  "From ~2(1-\\cos t)=3~ obtain ~t=2\\pi/3~.",
  "The distance is ~[-8\\cos(t/2)]_0^{2\\pi/3}=8(1-1/2)=4~.");
ask("Cross a contact","For ~x=t-\\sin t,\\ y=1-\\cos t~, find the distance from ~t=\\pi~ to ~t=3\\pi~.",
  b,start(6,1),8,"Split where ~\\sin(t/2)~ changes sign.",
  "From ~\\pi~ to ~2\\pi~ use ~2\\sin(t/2)~, giving 4. Beyond contact use ~-2\\sin(t/2)~.",
  "The second piece gives ~[4\\cos(t/2)]_{2\\pi}^{3\\pi}=4~, for a total of 8.");

section("Split at the axes",undefined,11,[11,12,14,15],
  "For the astroid ~x=a\\cos^3t,\\ y=a\\sin^3t~, the velocity components share ~3a\\sin t\\cos t~. The remaining pair is ~(-\\cos t,\\sin t)~, a unit vector. With ~a>0~, speed is ~3a\\lvert\\sin t\\cos t\\rvert~. Split at the axes or use reflection symmetry.",
  ["Trace the first quadrant","Set ~a=4~. From ~0~ to ~\\pi/2~, speed is ~12\\sin t\\cos t~. The integral is ~[6\\sin^2 t]_0^{\\pi/2}=6~. Each quadrant is traced once during a complete turn. The perimeter is ~4(6)=24~."]);
ask("Extract a common factor","Suppose ~x=7\\cos^3t,\\ y=7\\sin^3t~. Find C in ~v=C\\lvert\\sin t\\cos t\\rvert~.",
  c,start(4,0),21,"Differentiate each cube.",
  "The derivatives are ~-21\\cos^2 t\\sin t~ and ~21\\sin^2 t\\cos t~.",
  "Their squared sum is ~21^2\\sin^2 t\\cos^2 t~, so ~C=21~.");
ask("Cut off a short branch","Find the arc length of ~x=6\\cos^3t,\\ y=6\\sin^3t~ for ~0\\le t\\le\\pi/6~.",
  c,start(5,0),"9/4","Substitute ~u=\\sin t~.",
  "The length is ~18\\int_0^{1/2}u\\,du~.",
  "Evaluate ~[9u^2]_0^{1/2}=9/4~.");
ask("Choose a sign after the cusp","For ~x=2\\cos^3t,\\ y=2\\sin^3t~, which expression gives speed on ~\\pi/2<t<\\pi~?",
  c,start(4,1),"~-6\\sin t\\cos t~","Check the signs of both factors in quadrant two.",
  "Here ~\\sin t>0~ and ~\\cos t<0~.",
  "Therefore ~6\\lvert\\sin t\\cos t\\rvert=-6\\sin t\\cos t~.",["~6\\sin t\\cos t~","~6\\cos^2t~","~-6\\sin t\\cos t~"]);
ask("Recover the scale","An astroid ~x=a\\cos^3t,\\ y=a\\sin^3t~ has perimeter 45, with ~a>0~. Find a.",
  c,start(6,1),"15/2","Use four congruent arcs.",
  "The length in the first quadrant is ~[3a\\sin^2 t/2]_0^{\\pi/2}=3a/2~.",
  "The perimeter is ~6a~, so ~a=45/6=15/2~.");
ask("Use a symmetric interval","On ~x=8\\cos^3t,\\ y=8\\sin^3t~, find the length for ~\\pi/3\\le t\\le2\\pi/3~.",
  c,start(5,1),6,"Reflect the two arcs in the vertical axis.",
  "Up to ~\\pi/2~ the length is ~[12\\sin^2t]_{\\pi/3}^{\\pi/2}=12(1-3/4)=3~.",
  "The reflected part has the same length, so the total is 6.");

section("Turn radial motion into length",undefined,10,[16,17,19],
  "Take ~x=r\\cos\\theta,\\ y=r\\sin\\theta~ with angles in radians. With primes denoting differentiation by ~\\theta~, the velocity components are ~r'\\cos\\theta-r\\sin\\theta~ and ~r'\\sin\\theta+r\\cos\\theta~. The cross terms cancel on squaring and adding. For increasing angles, ~ds=\\sqrt{r^2+(r')^2}\\,d\\theta~.",
  ["An outward spiral","For ~r=2e^{\\theta/2}~, the radial rate is ~r/2~, giving ~ds/d\\theta=\\sqrt5\\,e^{\\theta/2}~. A quarter turn from zero has length ~2\\sqrt5(e^{\\pi/4}-1)~. Switch the model to inward motion. The initial rate of travel is the same, but the later radii are smaller."]);
ask("Separate two components","At a point on a polar curve, ~r=12~ and ~dr/d\\theta=-5~. Find ~ds/d\\theta~ for increasing angle.",
  d,start(3,0),13,"Combine perpendicular radial and transverse components.",
  "Each radian contributes a transverse rate of 12 and a radial rate of ~-5~.",
  "The length rate is ~\\sqrt{144+25}=13~.");
ask("Check a constant radius","Find C if the arc of ~r=7~ between ~\\theta=\\pi/6~ and ~\\theta=2\\pi/3~ has length ~C\\pi~.",
  d,start(4,1),"7/2","Subtract the angles in radians.",
  "The radial derivative vanishes, giving ~ds/d\\theta=7~.",
  "Integrate over ~2\\pi/3-\\pi/6=\\pi/2~ to get ~7\\pi/2~.");
ask("Track a shrinking spiral","On ~r=3e^{-\\theta}~, from ~0~ to ~\\ln 3~, express length as ~C\\sqrt2~. Find C.",
  d,start(6,0),2,"Keep the minus sign in the antiderivative.",
  "Since ~r'=-r~, the integrand is ~3\\sqrt2 e^{-\\theta}~.",
  "The length is ~3\\sqrt2(1-1/3)=2\\sqrt2~.");
ask("Use radii as endpoints","The curve ~r=e^{3\\theta/4}~ expands from radius 2 to radius 8. Find the length of this part.",
  d,start(5,1),10,"Express the angular differential in terms of ~dr~.",
  "From ~r'=3r/4~, obtain ~ds/d\\theta=5r/4~ and ~d\\theta=4\\,dr/(3r)~.",
  "Hence ~L=\\int_2^8(5/3)\\,dr=10~.");
ask("Test a radial shortcut","A learner uses ~\\int_\\alpha^\\beta\\lvert r'\\rvert\\,d\\theta~ to measure a spiral with positive radius and ~\\beta>\\alpha~. How does this compare with the arc length?",
  d,start(4,0),"It is strictly smaller","Is the angular motion represented?",
  "At every point ~\\sqrt{(r')^2+r^2}>\\lvert r'\\rvert~ because ~r>0~.",
  "Integrating the strict inequality over a nonzero interval shows the shortcut underestimates length.",["It is strictly smaller","It is equal","It is strictly larger"]);

section("Trace a polar curve exactly once",undefined,12,[21,22,24,26],
  "Sketch the path as the angle increases. Mark zeros of r and any repeated points. On ~r=a(1+\\cos\\theta)~ with ~a>0~, ~r^2+(r')^2=4a^2\\cos^2(\\theta/2)~. The half-angle cosine changes sign at ~\\pi~, where the cardioid meets the pole.",
  ["Return from the pole","For ~r=2(1+\\cos\\theta)~, the lower arc runs from ~\\pi~ to ~2\\pi~. The length rate there is ~-4\\cos(\\theta/2)~. Thus ~L=[-8\\sin(\\theta/2)]_\\pi^{2\\pi}=8~. Reflection gives a full length of 16. Check why the first and last dots coincide."]);
ask("Locate the change of sign","On ~r=5(1+\\cos\\theta)~, find the first positive angle at the pole as a multiple of ~\\pi~. Enter the multiplier.",
  e,start(4,0),1,"Set the radius to zero.",
  "Solve ~1+\\cos\\theta=0~, which requires ~\\cos\\theta=-1~.",
  "The first positive solution is ~\\pi~, so the multiplier is 1.");
ask("End before the cusp","For ~r=3(1+\\cos\\theta)~, find the length from ~0~ to ~\\pi/3~.",
  e,start(6,0),6,"The cosine of the half-angle stays positive.",
  "Take ~ds/d\\theta=6\\cos(\\theta/2)~ and integrate.",
  "The length is ~[12\\sin(\\theta/2)]_0^{\\pi/3}=6~.");
ask("Diagnose a zero total","A calculation gives ~\\int_0^{2\\pi}8\\cos(\\theta/2)\\,d\\theta=0~ as the perimeter of ~r=4(1+\\cos\\theta)~. Which correction is needed?",
  e,start(5,1),"Reverse the sign after the pole","Locate the negative half-angle cosine.",
  "The square root gives ~8\\lvert\\cos(\\theta/2)\\rvert~. The integrand needs a minus sign on ~(\\pi,2\\pi)~.",
  "Both halves then give 16, making the perimeter 32.",["Use twice the signed integral","Reverse the sign after the pole","Add the final radius"]);
ask("Span both sides of the pole","Find the length on ~r=3(1+\\cos\\theta)~ between ~\\pi/3~ and ~5\\pi/3~.",
  e,start(4,1),12,"Reflect the interval about ~\\theta=\\pi~.",
  "Up to the pole the length is ~12(\\sin(\\pi/2)-\\sin(\\pi/6))=6~.",
  "The lower part contributes another 6, so the total is 12.");
ask("Rotate the cardioid","For ~r=2(1-\\cos\\theta)~ find the arc length from ~\\theta=0~ to ~\\theta=2\\pi/3~.",
  e,start(3,1),4,"The minus sign leads to a half-angle sine.",
  "Here ~r^2+(r')^2=8(1-\\cos\\theta)=16\\sin^2(\\theta/2)~.",
  "Integrate the non-negative root to get ~[-8\\cos(\\theta/2)]_0^{2\\pi/3}=4~.");
ask("Count a displaced circle","The curve ~r=6\\cos\\theta~ describes a circle. Starting at its rightmost point, find the first return angle and distance travelled, both as multiples of ~\\pi~. Enter the two multipliers in order.",
  e,start(6,1),[1,6],"Write x and y using double angles, allowing signed radii.",
  "The point is ~(3+3\\cos 2\\theta,3\\sin 2\\theta)~. Its first complete turn ends at ~\\theta=\\pi~.",
  "The rate is ~\\sqrt{36\\cos^2\\theta+36\\sin^2\\theta}=6~, giving distance ~6\\pi~.","ordered");
ask("Compare the two lengths","A pen traces ~r=8\\sin\\theta~ from ~0~ to ~2\\pi~, allowing negative radii. What is the ratio of distance travelled to the circumference of the circle?",
  e,start(4,0),2,"Compare the points at angles ~\\theta~ and ~\\theta+\\pi~.",
  "Coordinates ~(4\\sin2\\theta,4-4\\cos2\\theta)~ repeat after ~\\pi~. Each such interval gives one full turn.",
  "The pen covers ~16\\pi~ on a circle of circumference ~8\\pi~, so the ratio is 2.");

section("Check the differential and limits",undefined,7,[28,29,30],
  "Before integrating, identify the variable that moves along the path. Derive the length rate, keep the square root non-negative, then check that the interval covers the requested part once. Compare your answer with the chord length.",
  ["A polynomial speed","Let ~x=t-t^3/3,\\ y=t^2~. The squared speed is ~(1-t^2)^2+4t^2=(1+t^2)^2~. From 0 to 1 the length is ~[t+t^3/3]_0^1=4/3~. The chord from ~(0,0)~ to ~(2/3,1)~ has length ~\\sqrt{13}/3~, slightly shorter."]);
ask("Exit · Integrate a perfect square","Find the length of ~x=3t-t^3,\\ y=3t^2~ from ~t=-1~ to ~t=2~.",
  a,start(5,1),18,"Factor 9 out of the squared speed.",
  "The velocity is ~(3-3t^2,6t)~, giving ~v=3(1+t^2)~.",
  "Hence ~L=[3t+t^3]_{-1}^2=14-(-4)=18~.");
ask("Exit · Stop at a target radius","A spiral ~r=2e^{\\theta/2}~ starts at angle zero. At radius 10 write its angle as ~A\\ln 5~ and its length so far as ~B\\sqrt5~. Enter A and B.",
  d,start(5,1),[2,8],"Replace the exponential by the final radius divided by 2.",
  "Solve ~2e^{\\theta/2}=10~ to get ~\\theta=2\\ln 5~.",
  "The speed per radian is ~\\sqrt5e^{\\theta/2}~, so the length is ~2\\sqrt5(5-1)=8\\sqrt5~.","ordered");
ask("Exit · Recover a missing arc","From the complete cardioid ~r=5(1+\\cos\\theta)~, remove the part for ~0\\le\\theta\\le\\pi/3~. Find the length left.",
  e,start(6,1),30,"Find a full upper half before subtracting.",
  "The upper half has length ~[20\\sin(\\theta/2)]_0^\\pi=20~. Both halves give 40.",
  "The removed arc has length ~20\\sin(\\pi/6)=10~, leaving 30.");

export const fp2ParametricPolarArcLengthDeck=assemble(advancedLessons.find(l=>l.id==="fp2ParametricPolarArcLength")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Can a pen finish exactly where it started after drawing a long curve?",
  objective:"Choose a parametric or polar length element and justify the interval by tracking the moving point.",
  success:"I can simplify speed with the correct sign, detect repeated arcs and evaluate the length exactly.",
  codes:"9231 Further Pure Mathematics 2 · Integration · 2.4",
  homework:"Find the distance for ~x=t^2,y=2t^2~ over ~-1\\le t\\le2~. Find the perimeter of ~x=3\\cos^3t,y=3\\sin^3t~. Find the length on ~r=4e^{-\\theta/2}~ from ~0~ to ~2\\ln2~.",
  examples,notes:[
    ["Parametric","~v=\\sqrt{(dx/dt)^2+(dy/dt)^2}~."],
    ["Polar","~ds/d\\theta=\\sqrt{r^2+(dr/d\\theta)^2}~ for increasing angle in radians."],
    ["Sign","~\\sqrt{u^2}=\\lvert u\\rvert~. Split at a change of sign."],
    ["Limits","Mark the first arrival at each requested endpoint."],
    ["Trace","Integrating speed counts every pass along an arc."]
  ]
});
