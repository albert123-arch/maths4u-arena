import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarSketchesModel} from "./public-fp1-sketching-polar-curves-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarSketchesModel>();
const a="fp1PolarWind",b="fp1PolarSymmetry",c="fp1PolarAdmissible",d="fp1PolarDoubleTurn",e="fp1PolarTail";
const start=(...v:number[])=>[...v,0];

section("Build a sketch from key rays",undefined,10,[1,2,4],
  "Mark the starting point, then follow the ray in the direction of increasing angle. Use ~r\\ge0~ and angles in radians.",
  ["One turn without closing","For ~r=2+3\\theta/\\pi~ on ~0\\le\\theta<2\\pi~, the quarter-turn radii are ~2,7/2,5,13/2~. Plot ~(2,0),(0,7/2),(-5,0),(0,-13/2)~ in that order in Cartesian coordinates. The distance increases throughout. Approach ~(8,0)~ with an open endpoint because the final angle is excluded."]);
ask("Start a growing trace","For ~r=1+2\\theta/\\pi~, ~0\\le\\theta<2\\pi~, give the starting radius.",
  a,start(3,0),1,"Read the lower endpoint of the angle interval.",
  "The first included angle is zero.",
  "Substituting gives ~r=1+0=1~.");
ask("Follow the negative horizontal ray","The curve ~r=1+2\\theta/\\pi~ is traced for one turn starting at zero. Give the Cartesian coordinates at ~\\theta=\\pi~ as ~x,y~.",
  a,start(6,0),[-3,0],"First find the distance, then its direction.",
  "At π the radius is ~1+2=3~.",
  "The ray points left, so ~x=-3~ and ~y=0~.","ordered");
ask("Mark the lower crossing","For ~r=1+2\\theta/\\pi~, find the Cartesian y-coordinate at ~\\theta=3\\pi/2~.",
  a,start(9,0),-4,"Do not enter the unsigned radius as the height.",
  "The radius is ~1+3=4~.",
  "The sine is ~-1~, so the height is ~-4~.");
ask("Check the endpoint","For ~r=1+2\\theta/\\pi~ on ~[0,2\\pi)~, which statement describes the upper end of the radius range?",
  a,start(11,0),"The radius approaches 5 but never reaches it","Substitute the excluded angle only to calculate the limit.",
  "The function increases and tends to ~1+4=5~.",
  "The angle ~2\\pi~ is excluded, so 5 is a least upper bound and there is no maximum.",["The maximum is 4","The maximum is 5","The radius approaches 5 but never reaches it","The radius is unbounded"]);
ask("Two visits to the same ray","For ~r=2+\\theta/\\pi~ on ~[0,2\\pi]~, give the distance between the first and last points.",
  a,start(0,1),2,"Both endpoints lie on the initial ray.",
  "The radii at the endpoints are 2 and 4.",
  "The two points are distinct and their separation is ~4-2=2~.");

section("Test symmetry",undefined,10,[6,7,9,10],
  "Reflect a ray and compare the new radius with the original. Check that both directions are permitted.",
  ["Use a mirrored pair","For ~r=4-2\\sin\\theta~ over a full turn, ~\\sin(\\pi-\\theta)=\\sin\\theta~ pairs points on opposite sides of the y-axis. At ~\\pi/6~ and ~5\\pi/6~ the radius is 3. At ~\\pi/2~ it is 2 and at ~3\\pi/2~ it is 6. The longer side faces downwards."]);
ask("Read a mirrored radius","Find the common radius at ~\\theta=\\pm\\pi/3~ on ~r=3+2\\cos\\theta~.",
  b,start(2,0),4,"Cosine is an even function.",
  "Both cosine values equal ~1/2~.",
  "The two radii are ~3+2(1/2)=4~.");
ask("Choose the mirror line","For a full turn of ~r=3+2\\sin\\theta~, which reflection always maps this curve to itself?",
  b,start(4,1),"In the y-axis","Try replacing θ by ~\\pi-\\theta~.",
  "The sine stays unchanged and the cosine changes sign.",
  "The radius is preserved while x changes sign. This is reflection in the y-axis.",["In the x-axis","In the y-axis","In the line ~y=x~","In the line ~y=-x~"]);
ask("Locate the vertical intercepts","For ~r=3+2\\cos\\theta~ over one revolution, list the y-coordinates of the vertical-axis crossings in increasing order.",
  b,start(3,0),[-3,3],"The radius is always positive.",
  "At ~\\pi/2~ and ~3\\pi/2~ the cosine vanishes, giving radius 3.",
  "The two points have heights 3 and ~-3~.","ordered");
ask("Separate a radius from a coordinate","For ~r=3+2\\cos\\theta~, what is the Cartesian x-coordinate at the point closest to O?",
  b,start(6,0),-1,"Reduce the cosine as far as possible.",
  "The least radius is ~3-2=1~ at ~\\theta=\\pi~.",
  "That point is one unit to the left of O, giving ~x=-1~.");
ask("Test the interval as well","The formula ~r=3+2\\sin\\theta~ is now used only for ~0\\le\\theta\\le\\pi/2~. How many points on this arc have their reflection in the y-axis on the same arc?",
  b,start(9,1),1,"Which points of this arc have non-positive x-coordinate?",
  "Every point is strictly to the right of the y-axis except the last one.",
  "Only the endpoint at ~\\pi/2~ is its own reflection.");

section("Decide which angles exist",undefined,11,[11,12,14,15],
  "Solve the radius condition first. Use the limiting rays at zero radius to describe the shape near the pole.",
  ["Remove a forbidden sector","For ~r=2\\cos\\theta-1~ on ~[-\\pi,\\pi]~, the condition ~\\cos\\theta\\ge1/2~ retains ~[-\\pi/3,\\pi/3]~. Start at O along the ray ~-\\pi/3~, reach radius 1 on the initial line, then return to O along the ray ~\\pi/3~. Both end angles name one point."]);
ask("Find the positive boundary","For ~r=1+2\\cos\\theta~ on ~[-\\pi,\\pi]~, write the largest allowed angle as ~k\\pi~. Give k.",
  c,start(2,0),"2/3","Set the smallest permitted radius equal to zero.",
  "The cosine must be at least ~-1/2~.",
  "The boundary in the upper half is ~2\\pi/3~, giving ~k=2/3~.");
ask("Count directions at the pole","For ~r=1+2\\cos\\theta~, how many distinct angles in ~[-\\pi,\\pi]~ give O?",
  c,start(-4,0),2,"Count angles, even if the points coincide.",
  "Set ~1+2\\cos\\theta=0~.",
  "The solutions ~-2\\pi/3~ and ~2\\pi/3~ both represent O.");
ask("Identify a limiting line","Approaching O on ~r=1+2\\cos\\theta~ as ~\\theta\\to(2\\pi/3)^-~, which is the limiting line through the pole?",
  c,start(4,0),"~y=-\\sqrt3 x~","Consider the slope of the chord from O to a nearby point.",
  "For positive r the slope is ~y/x=\\tan\\theta~ near this endpoint.",
  "The slope tends to ~\\tan(2\\pi/3)=-\\sqrt3~.",["~y=-\\sqrt3 x~","~y=\\sqrt3 x~","~y=0~","~x=0~"]);
ask("Remove a pole crossing","For ~r=3+2\\cos\\theta~ over a full turn, give the smallest and largest radii in order.",
  c,start(0,1),[1,5],"Use the range of the cosine.",
  "The cosine spans ~[-1,1]~.",
  "The radii span ~[1,5]~, so every ray is allowed and the pole is absent.","ordered");
ask("Reject a negative result","For ~r=1+2\\cos\\theta~, which angle must be removed when ~r\\ge0~?",
  c,start(-1,0),"~\\pi~","A zero radius is permitted.",
  "The first three radii are 1, 2 and 0.",
  "At π the formula gives ~-1~, outside the convention.",["~-\\pi/2~","~\\pi/3~","~2\\pi/3~","~\\pi~"]);

section("Locate changes of direction",undefined,10,[16,17,19],
  "Mark extrema of r and compare values at every boundary. A radial maximum is a greatest distance from O.",
  ["A restricted range","For ~r=2+\\sin(2\\theta)~ on ~[0,\\pi/3]~, the derivative is ~2\\cos(2\\theta)~. It vanishes at ~\\pi/4~ and changes from positive to negative. Compare the radii ~2,3,2+\\sqrt3/2~ at the start, critical point and end. The maximum is 3 and the minimum is 2."]);
ask("Reach the initial line","Give the radius of ~r=3+\\cos(2\\theta)~ at the start of a turn from ~\\theta=0~.",
  d,start(0,0),4,"Evaluate the cosine at zero.",
  "Here ~2\\theta=0~ and the cosine equals 1.",
  "The radius is ~3+1=4~.");
ask("A falling radius","Calculate ~\\mathrm dr/\\mathrm d\\theta~ for ~r=3+\\cos(2\\theta)~ at ~\\theta=\\pi/4~.",
  d,start(2,0),-2,"Apply the chain rule.",
  "The derivative is ~-2\\sin(2\\theta)~.",
  "At the given angle it equals ~-2\\sin(\\pi/2)=-2~.");
ask("Plan a quarter turn","What happens to ~r=3+\\cos(2\\theta)~ from ~\\theta=0~ to ~\\theta=\\pi/2~?",
  d,start(3,0),"It decreases throughout","Look at the argument of the cosine.",
  "The double angle runs from zero to π.",
  "Cosine decreases from 1 to ~-1~, so the radius falls from 4 to 2.",["It increases throughout","It decreases throughout","It stays constant","It decreases then increases"]);
ask("Count distinct outer points","How many distinct points have greatest radius on ~r=3+\\cos(2\\theta)~ for ~0\\le\\theta\\le2\\pi~?",
  d,start(6,0),2,"The curve closes after one full turn.",
  "Cosine equals one at ~\\theta=0,\\pi,2\\pi~.",
  "The first and last directions coincide. The distinct points are ~(4,0)~ and ~(-4,0)~.");
ask("Move the maxima","For ~r=3-\\cos(2\\theta)~ over a full turn, list the y-coordinates of the farthest points in increasing order.",
  d,start(9,1),[-4,4],"Minimise the cosine term.",
  "The cosine is ~-1~ at ~\\pi/2~ and ~3\\pi/2~.",
  "Both radii are 4, giving heights ~-4~ and 4.","ordered");

section("Follow an unbounded branch",undefined,12,[21,22,24,26],
  "Examine x and y separately at an excluded angle. Use ~\\sin\\theta/\\theta\\to1~ as ~\\theta\\to0~ in radians.",
  ["A hidden horizontal asymptote","For ~r=3/\\theta~, ~0<\\theta\\le\\pi~, the radius has no upper bound. As ~\\theta\\to0^+~, ~x=3\\cos\\theta/\\theta\\to+\\infty~ and ~y=3\\sin\\theta/\\theta\\to3~. Draw the tail towards the line ~y=3~. The other endpoint is ~(-3/\\pi,0)~."]);
ask("Select a finite sample","For ~r=1/\\theta~, give the value of ~\\pi r~ at ~\\theta=\\pi/4~.",
  e,start(4,0),4,"Use radians in the denominator.",
  "The radius is ~4/\\pi~.",
  "Multiplying by π gives 4.");
ask("Find a limiting height","For ~r=2/\\theta~ as ~\\theta\\to0^+~, find the limiting value of y.",
  e,start(8,1),2,"Resolve the radius vertically.",
  "The height is ~2\\sin\\theta/\\theta~.",
  "The sine ratio tends to one, so the height tends to two.");
ask("Name the direction of escape","As ~\\theta\\to0^+~ on ~r=1/\\theta~, which limit does x have?",
  e,start(12,0),"~+\\infty~","Compare the two factors in ~x=\\cos\\theta/\\theta~.",
  "The numerator tends to one and the denominator tends to zero from above.",
  "The quotient grows without bound in the positive direction.",["Zero","One","~+\\infty~","~-\\infty~"]);
ask("Use a closed endpoint","For ~r=2/\\theta~, ~0<\\theta\\le\\pi~, find ~\\pi x~ at the point nearest to O.",
  e,start(1,1),-2,"Radius decreases as the angle increases.",
  "The smallest radius ~2/\\pi~ occurs at π.",
  "At this point ~x=-2/\\pi~, giving ~\\pi x=-2~.");
ask("Numerical check","For ~r=1/\\theta~, find y at ~\\theta=\\pi/2~, to three decimal places.",
  e,start(2,0),"0.637","Use the vertical projection.",
  "Since ~\\sin(\\pi/2)=1~, the height is ~2/\\pi~.",
  "This is ~0.636619\\ldots~, giving 0.637.","precision");
ask("Which side of the line?","For ~r=2/\\theta~, ~0<\\theta\\le\\pi~, use ~\\sin\\theta<\\theta~ to decide how the curve approaches ~y=2~.",
  e,start(6,1),"From below","The denominator is positive.",
  "Dividing the given inequality by θ gives ~\\sin\\theta/\\theta<1~.",
  "Thus every actual height is less than two and the limiting value is approached from below.",["From below","From above","It lies along the line","It crosses the line infinitely often"]);
ask("Recover a scale","The curve ~r=a/\\theta~ with ~a>0~ has horizontal asymptote ~y=7~ as ~\\theta\\to0^+~. Find a.",
  e,start(3,0),7,"Compute the limit of the height before comparing.",
  "The height ~a\\sin\\theta/\\theta~ tends to a.",
  "Matching the specified line gives ~a=7~.");

section("Exit check",undefined,7,[28,29,30],
  "Combine an admissible interval, a symmetry check and an endpoint calculation.",
  ["A final sketch plan","For ~r=1-\\cos\\theta~ on ~[0,\\pi]~, the radius grows from zero to two since ~\\sin\\theta>0~ inside. Begin at O in the initial direction, pass through ~(0,1)~ and finish at ~(-2,0)~. The interval gives only the upper part, even though the formula is even."]);
ask("Exit · boundary ray","For ~r=4\\cos\\theta~ on ~[-\\pi,\\pi]~, give the largest permitted value of ~\\theta/\\pi~.",
  c,start(3,0),"1/2","A negative radius is excluded.",
  "We need ~\\cos\\theta\\ge0~.",
  "The largest allowed angle is ~\\pi/2~, giving one half.");
ask("Exit · reflect a point","For ~r=4+\\sin\\theta~ over a full turn, the point at ~\\pi/6~ is reflected in the y-axis. Give the reflected radius.",
  b,start(3,1),"9/2","Reflection preserves length from O.",
  "The reflected angle is ~5\\pi/6~ and its sine is ~1/2~.",
  "The radius remains ~4+1/2=9/2~.");
ask("Exit · follow a spiral","Give the final Cartesian point of ~r=1+4\\theta/\\pi~ for ~0\\le\\theta\\le3\\pi/2~. Enter ~x,y~.",
  a,start(9,1),[0,-7],"The final angle is included.",
  "The radius there is ~1+4(3/2)=7~.",
  "The ray points down, giving ~(0,-7)~.","ordered");

export const fp1PolarSketchesDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarSketches")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Does a curve return to its starting point after one turn, and how would you know before drawing?",
  objective:"Sketch from allowed angles, key rays, changes in radius, symmetry and limiting positions.",
  success:"I can justify open endpoints, distinct visits to the pole and the direction of an unbounded tail.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Sketching polar curves",
  homework:"For ~r=2+2\\cos\\theta~ on ~[0,\\pi]~, give three axis points and describe how the radius changes. Decide which reflected part completes a whole turn. For ~r=5/\\theta~ on ~(0,\\pi]~, derive the horizontal asymptote.",
  examples,notes:[
    ["Domain","Solve ~r\\ge0~ inside the stated angle interval."],
    ["Trace","Place a point on each key ray using its own radius."],
    ["Symmetry","Check the reflected angle is allowed as well as checking its radius."],
    ["Pole","Distinct zero angles may describe the same point."],
    ["Limit","Look at both Cartesian components when a radius becomes unbounded."]
  ]
});
