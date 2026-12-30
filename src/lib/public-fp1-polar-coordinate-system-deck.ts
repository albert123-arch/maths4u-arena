import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarCoordinatesModel} from "./public-fp1-polar-coordinate-system-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarCoordinatesModel>();
const a="fp1PolarTurn",b="fp1PolarProject",c="fp1PolarRecover",d="fp1PolarWindow",e="fp1PolarOpposite";
const start=(...v:number[])=>[...v,0];

section("Start at the pole",undefined,10,[1,2,4],
  "Read a polar pair as a distance and a directed angle in radians. Use ~r\\ge0~ throughout.",
  ["Locate a beacon","To plot ~(4,-\\pi/3)~, start at the pole O, the origin. Turn clockwise by ~\\pi/3~ from the initial line, the positive x-axis. Travel 4 units along the resulting ray. The beacon is below the axis and to the right of O. A positive turn of ~5\\pi/3~ reaches the same ray."]);
ask("Distance from the centre","A scanner records a target at polar coordinates ~(7,-2\\pi/3)~. How far is it from the pole?",
  a,start(-2,0),7,"Read the first entry as a length.",
  "The angle sets the direction of travel.",
  "The radius gives the distance, so the target is 7 units away.");
ask("Choose the correct ray","Which quadrant contains the polar point ~(4,-\\pi/6)~?",
  a,start(-1,0),"IV","Measure a negative turn clockwise.",
  "A sixth of π clockwise from the positive x-axis places the ray below that axis.",
  "Its x-coordinate is positive and its y-coordinate is negative, giving quadrant IV.",["I","II","III","IV"]);
ask("Read a quarter-turn","Give the Cartesian coordinates of the polar point ~(6,\\pi/2)~ as ~x,y~.",
  a,start(3,0),[0,6],"Turn anticlockwise through a right angle.",
  "The ray is the positive y-axis, so there is no horizontal displacement.",
  "Travelling six units gives ~(0,6)~.","ordered");
ask("Change direction at the pole","What radius makes the two polar pairs ~(r,0)~ and ~(r,2\\pi/3)~ represent the same point?",
  a,start(4,1),0,"The two rays are different.",
  "The only common point of these rays is the pole.",
  "Its radius is zero and its angle is not unique.");
ask("Two ends of a line","A point lies five units from the pole on the negative x-axis. For ~0\\le\\theta<2\\pi~, give ~\\theta/\\pi~.",
  a,start(6,0),1,"Begin on the positive horizontal ray.",
  "The opposite ray requires half a revolution.",
  "The angle is ~\\pi~, so its coefficient of π is 1.");

section("Project the radius",undefined,10,[6,7,9,10],
  "Resolve the directed radius into signed horizontal and vertical displacements.",
  ["Recover both components","For ~(8,5\\pi/6)~, the reference angle is ~\\pi/6~ and the point lies in quadrant II. Thus ~x=8\\cos(5\\pi/6)=-4\\sqrt3~ and ~y=8\\sin(5\\pi/6)=4~. The check ~x^2+y^2=48+16=64~ recovers the radius."]);
ask("Horizontal displacement","For the polar point ~(4,2\\pi/3)~, find x.",
  b,start(8,0),-2,"Use the projection next to the angle.",
  "The horizontal component is ~4\\cos(2\\pi/3)~.",
  "The cosine is ~-1/2~, hence ~x=-2~.");
ask("Vertical displacement","Find y for the polar point ~(10,7\\pi/6)~.",
  b,start(14,0),-5,"Decide the sign in quadrant III.",
  "The sine is negative and the reference angle is ~\\pi/6~.",
  "Thus ~y=10(-1/2)=-5~.");
ask("Equal components","For ~(6,\\pi/4)~, the Cartesian coordinates are ~(a\\sqrt2,a\\sqrt2)~. Find a.",
  b,start(3,1),3,"Sine and cosine are equal on this ray.",
  "Each component is ~6/\\sqrt2~.",
  "Rationalising gives ~3\\sqrt2~, so ~a=3~.");
ask("Use an exact radius","Convert ~(5\\sqrt2,7\\pi/4)~ to Cartesian coordinates. Enter ~x,y~.",
  b,start(21,0),[5,-5],"Find the signs before multiplying.",
  "The unit direction is ~(1/\\sqrt2,-1/\\sqrt2)~.",
  "Multiplying each component by ~5\\sqrt2~ gives ~(5,-5)~.","ordered");
ask("Compare two heights","Points P and Q have polar coordinates ~(6,\\pi/6)~ and ~(8,7\\pi/6)~. Find the vertical separation of P and Q.",
  b,start(16,0),7,"Use the difference between the signed heights.",
  "Their heights are ~6/2=3~ and ~-8/2=-4~.",
  "The distance between these levels is ~3-(-4)=7~.");

section("Recover radius and angle",undefined,11,[11,12,14,15],
  "Start with Cartesian coordinates and use both signs to choose the correct quadrant.",
  ["Correct a calculator answer","For ~(-3,-4)~, the radius is ~\\sqrt{9+16}=5~. The calculator gives ~\\tan^{-1}(4/3)\\approx0.9273~. This is the reference angle. Both coordinates are negative, so for ~-\\pi<\\theta\\le\\pi~ use ~\\theta=\\tan^{-1}(4/3)-\\pi\\approx-2.2143~."]);
ask("A right triangle on the left","Find the polar radius of the Cartesian point ~(-3,4)~.",
  c,start(4,0),5,"Sum the squares of the signed coordinates.",
  "The square of the distance is ~(-3)^2+4^2=25~.",
  "Take the non-negative root to get ~r=5~.");
ask("Choose the quadrant first","For ~(-3,3)~, write ~\\theta=k\\pi~ with ~0\\le\\theta<2\\pi~. Find k.",
  c,start(3,0),"3/4","Compare the magnitudes of x and y.",
  "The reference angle is ~\\pi/4~ and the point is in quadrant II.",
  "Thus ~\\theta=\\pi-\\pi/4=3\\pi/4~, giving ~k=3/4~.");
ask("Equal negative components","The Cartesian point ~(-8,-8)~ has angle ~k\\pi~ with ~-\\pi<\\theta\\le\\pi~. Find k.",
  c,start(-3,0),"-3/4","Both signs are negative.",
  "The anticlockwise angle is ~5\\pi/4~.",
  "Subtract ~2\\pi~ to enter the requested interval, giving ~-3\\pi/4~.");
ask("Use radians","Give the signed angle of ~(3,-4)~ in ~(-\\pi,\\pi]~, to three decimal places in radians.",
  c,start(-4,1),"-0.927","The point is below the positive horizontal ray.",
  "The magnitude of the angle is ~\\tan^{-1}(4/3)=0.927295\\ldots~.",
  "Use the negative sign and round to ~-0.927~ radians.","precision");
ask("When x is zero","For the Cartesian point ~(0,-9)~, find ~\\theta/\\pi~ in the interval ~0\\le\\theta<2\\pi~.",
  c,start(0,0),"3/2","Do not divide by x on the vertical axis.",
  "The point is on the negative y-axis.",
  "Three anticlockwise quarter-turns give ~3\\pi/2~.");

section("Choose the interval",undefined,10,[16,17,19],
  "Use whole turns to change the angle without moving a point.",
  ["One direction, two labels","For a positive radius, ~17\\pi/6~ and ~17\\pi/6-2\\pi=5\\pi/6~ describe the same ray. The second angle belongs to both standard intervals. For ~11\\pi/6~, the signed representative is instead ~11\\pi/6-2\\pi=-\\pi/6~."]);
ask("Wrap a clockwise angle","Replace ~-\\pi/6~ by ~k\\pi~ with ~0\\le k<2~. Find k.",
  d,start(11,1),"11/6","A full turn adds two to k.",
  "Add ~2\\pi~ to the angle.",
  "This gives ~(-1+12)\\pi/6=11\\pi/6~.");
ask("Express a large angle","A ray has angle ~19\\pi/6~. Find the coefficient of π in its representative in ~(-\\pi,\\pi]~.",
  d,start(7,0),"-5/6","Subtract a full turn and check the upper endpoint.",
  "One subtraction gives ~7\\pi/6~, still larger than π.",
  "Subtract another ~2\\pi~ to obtain ~-5\\pi/6~.");
ask("Respect an open endpoint","A point has polar coordinates ~(5,-\\pi)~. Give the coefficient of π for the same point with ~-\\pi<\\theta\\le\\pi~.",
  d,start(6,1),1,"Which of the two ends is permitted?",
  "Negative π is excluded from this interval.",
  "Add ~2\\pi~ to obtain positive π, so the coefficient is 1.");
ask("How many full turns?","How many complete anticlockwise turns must be added to ~-9\\pi/2~ to reach its representative in ~[0,2\\pi)~?",
  d,start(9,1),3,"One complete turn is ~2\\pi~.",
  "Two turns give ~-\\pi/2~, still outside the interval.",
  "A third gives ~3\\pi/2~, which is inside.");
ask("Identify the same point","Which pair represents ~(3,2\\pi/3)~?",
  d,start(4,0),"~(3,-4\\pi/3)~","Preserve both distance and ray.",
  "Subtracting a full turn gives ~2\\pi/3-2\\pi=-4\\pi/3~.",
  "The radius stays 3. A half-turn would give the opposite ray.",["~(3,-\\pi/3)~","~(3,-4\\pi/3)~","~(6,2\\pi/3)~","~(3,4\\pi/3)~"]);

section("Link position and geometry",undefined,12,[21,22,24,26],
  "Use common and opposite rays, reflections and midpoint arguments to compare positions.",
  ["Two stations on a diameter","Stations A and B are at ~(2,\\pi/5)~ and ~(8,6\\pi/5)~. Their directions differ by π, so O lies between them. The separation is ~2+8=10~. The midpoint is 5 units from A towards B, hence 3 units beyond O on the ray towards B."]);
ask("A common ray","A and B have polar coordinates ~(2,\\pi/4)~ and ~(4,\\pi/4)~. Find AB.",
  e,start(2,0),2,"Both points are on the same side of O.",
  "Their distances from O are 2 and 4.",
  "Subtract the smaller from the larger to obtain 2.");
ask("Opposite rays","Two points have polar coordinates ~(2,\\pi/4)~ and ~(4,5\\pi/4)~. Find their separation.",
  e,start(2,1),6,"Calculate the difference of the angles.",
  "The difference is π, so the segment passes through O.",
  "The lengths add to give ~2+4=6~.");
ask("Midpoint beyond the pole","P and Q have polar coordinates ~(3,-3\\pi/8)~ and ~(11,5\\pi/8)~. Find the radius of their midpoint.",
  e,start(-3,1),4,"Use signed distances along the line from O to Q.",
  "The signed positions of P and Q are ~-3~ and 11.",
  "Their average is ~(-3+11)/2=4~, a distance of 4 towards Q.");
ask("Reflect across the vertical axis","A point has polar coordinates ~(7,3\\pi/8)~. Its reflection in the y-axis has angle ~k\\pi~ in ~[0,2\\pi)~. Find k.",
  e,start(3,1),"5/8","The y-coordinate stays fixed while x changes sign.",
  "The reflected angle is ~\\pi-\\theta~.",
  "Subtracting ~3\\pi/8~ gives ~5\\pi/8~.");
ask("Compare two rays at right angles","A and B are at ~(3,-\\pi/4)~ and ~(4,\\pi/4)~. Find AB.",
  e,start(-2,0),5,"Determine the angle at the pole.",
  "The angle difference is ~\\pi/2~, so triangle AOB is right-angled at O.",
  "The hypotenuse has length ~\\sqrt{3^2+4^2}=5~.");
ask("A line through the pole","One ray of a line through O has angle ~3\\pi/4~. Find the coefficient of π for its other ray in ~(-\\pi,\\pi]~.",
  e,start(6,1),"-1/4","The two directions differ by half a turn.",
  "Subtract π from ~3\\pi/4~.",
  "The other direction is ~-\\pi/4~, already in the interval.");
ask("Choose a direction for a midpoint","The polar points ~(5,\\pi/2)~ and ~(5,-\\pi/2)~ have midpoint M. Which statement is correct?",
  e,start(4,0),"M is the pole and has no unique angle","Resolve the two positions on the vertical axis.",
  "The Cartesian points are ~(0,5)~ and ~(0,-5)~.",
  "Their midpoint is ~(0,0)~. With radius zero every direction describes M.",["M has radius 5","M has radius 10","M is the pole and has no unique angle","M must have angle π"]);

section("Exit check",undefined,7,[28,29,30],
  "Convert a point, select a signed direction and check a geometric consequence.",
  ["A rotation check","Start with ~(2,-2\\sqrt3)~ in Cartesian form. The radius is 4 and the signed angle is ~-\\pi/3~. Rotate anticlockwise through ~\\pi/2~. The angle becomes ~\\pi/6~ and the Cartesian coordinates become ~(2\\sqrt3,2)~, as expected from the rule ~(x,y)\\mapsto(-y,x)~."]);
ask("Exit · convert exactly","Convert the polar point ~(3\\sqrt2,3\\pi/4)~ into Cartesian coordinates. Enter ~x,y~.",
  b,start(9,0),[-3,3],"The magnitudes match and the point is in quadrant II.",
  "Use cosine ~-1/\\sqrt2~ and sine ~1/\\sqrt2~.",
  "Multiplying by ~3\\sqrt2~ gives ~(-3,3)~.","ordered");
ask("Exit · signed direction","For Cartesian coordinates ~(6,-6)~, give ~\\theta/\\pi~ where ~-\\pi<\\theta\\le\\pi~.",
  c,start(-3,1),"-1/4","The point is on the lower right diagonal.",
  "Its reference angle is ~\\pi/4~.",
  "A clockwise turn gives ~-\\pi/4~, so the coefficient is ~-1/4~.");
ask("Exit · find a missing radius","Two points on opposite rays have separation 13. One has radius 5. What is the other radius?",
  e,start(1,1),8,"The pole lies between the two points.",
  "The radii add to give the separation.",
  "Solve ~5+r=13~ to obtain ~r=8~.");

export const fp1PolarCoordinatesDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarCoordinates")!,groups,cards,{model:a,seed:start(-2,0)},{
  hook:"How can two different angle readings put a beacon at exactly the same point?",
  objective:"Plot polar points, convert coordinates in either direction and select a valid angle in the requested interval.",
  success:"I can check both signs, justify my quadrant and recognise when the angle is not unique.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · The polar coordinate system",
  homework:"Convert ~P=(2\\sqrt3,-2)~ from Cartesian to polar form with ~0\\le\\theta<2\\pi~. Rotate P anticlockwise through ~\\pi/3~ and give the new Cartesian coordinates. Find the distance between these two points.",
  examples,notes:[
    ["Convention","Measure a non-negative distance from the pole and an angle in radians from the positive x-axis."],
    ["Projection","Use ~x=r\\cos\\theta~ and ~y=r\\sin\\theta~."],
    ["Recovery","Use ~r=\\sqrt{x^2+y^2}~. At zero radius there is no unique angle."],
    ["Quadrant","The ratio ~y/x~ alone cannot distinguish two opposite rays."],
    ["Interval","Add or subtract whole turns of ~2\\pi~ until the angle is in the required interval."]
  ]
});
