import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarFamiliesModel} from "./public-fp1-polar-circles-cardioids-petals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarFamiliesModel>();
const a="fp1PolarDiameter",b="fp1PolarCardioid",c="fp1PolarThreshold",d="fp1PolarPetals",e="fp1PolarAbsolute";
const start=(...v:number[])=>[...v,0];

section("Look for a diameter",undefined,10,[1,2,4],
  "Separate a circle centred at the pole from one passing through it. Use ~r\\ge0~ and angles in radians.",
  ["Locate a rotated circle","In ~r=6\\cos(\\theta-\\pi/3)~, the longest radius is 6 along ~\\theta=\\pi/3~. The curve reaches O at the directions perpendicular to this ray. Expanding the cosine gives ~x^2+y^2=3x+3\\sqrt3 y~. The centre is ~(3/2,3\\sqrt3/2)~, half way along the diameter, and the geometric radius is 3."]);
ask("A moving diameter","For ~r=4\\cos(\\theta-\\pi/6)~, what is the distance from the pole to the centre of the circle?",
  a,start(1,0),2,"Find the greatest polar radius first.",
  "It is 4 at ~\\theta=\\pi/6~. The pole is the other end of this diameter.",
  "The centre is halfway along it, at distance 2.");
ask("Two different circles","The curves ~r=3~ and ~r=6\\cos\\theta~ have equal geometric radii. What is the distance between their centres?",
  a,start(6,1),3,"One centre is at O.",
  "The equation ~x^2+y^2=6x~ has centre ~(3,0)~.",
  "Its distance from O is three.");
ask("A circle below the pole","Give the Cartesian centre of ~r=-12\\sin\\theta~ as ~x,y~.",
  a,start(9,0),[0,-6],"The longest ray points down.",
  "Multiplication by r gives ~x^2+y^2=-12y~.",
  "This is ~x^2+(y+6)^2=36~, giving centre ~(0,-6)~.","ordered");
ask("Read the diameter direction","For ~r=8\\cos(\\theta-5\\pi/6)~, write the direction of the farthest point as ~k\\pi~ with ~0\\le k<2~. Find k.",
  a,start(5,0),"5/6","Make the cosine as large as possible.",
  "Its maximum occurs when the argument is zero modulo ~2\\pi~.",
  "The requested representative is ~5\\pi/6~.");
ask("Choose the entire circle","Which closed interval traces ~r=4\\sin\\theta~ once, from O back to O, with no negative radius?",
  a,start(3,0),"~[0,\\pi]~","Find consecutive zeros with positive sine between them.",
  "The sine vanishes at zero and π and is positive between them.",
  "This half turn gives both sides of the circle. Beyond π the radius would be negative.",["~[-\\pi,0]~","~[0,\\pi/2]~","~[0,\\pi]~","~[0,2\\pi]~"]);

section("Identify a cardioid",undefined,10,[6,7,9,10],
  "Locate a cusp, find the symmetry line and use the axes to check the orientation.",
  ["Face the negative x-axis","On ~r=3(1-\\cos\\theta)~, the minimum zero occurs at angle zero, giving a cusp at O. At both vertical directions the radius is 3. At π it is 6, so the farthest point is ~(-6,0)~. Replacing θ by ~-\\theta~ preserves r and proves symmetry in the x-axis."]);
ask("Reach the cusp","For ~r=2(1+\\cos\\theta)~, ~0\\le\\theta<2\\pi~, give the coefficient of π in the cusp direction.",
  b,start(6,0),1,"At the cusp the radius vanishes.",
  "Solve ~1+\\cos\\theta=0~.",
  "The only solution in this interval is π.");
ask("Turn the cardioid","Give the farthest Cartesian point on ~r=2(1+\\sin\\theta)~ in the order ~x,y~.",
  b,start(3,1),[0,4],"Maximise the sine.",
  "At ~\\theta=\\pi/2~, the radius is ~2(1+1)=4~.",
  "The ray points up, giving ~(0,4)~.","ordered");
ask("Use the horizontal axis","List the x-coordinates of the non-pole intersections of ~r=5(1-\\sin\\theta)~ with the horizontal axis in increasing order.",
  b,start(0,1),[-5,5],"Consider both horizontal rays.",
  "At zero and π the sine is zero, so both radii equal 5.",
  "The x-coordinates are ~-5~ and 5.","ordered");
ask("Use a sign test","Which symmetry line follows from the substitution ~\\theta\\mapsto\\pi-\\theta~ for ~r=2(1+\\sin\\theta)~?",
  b,start(9,1),"The y-axis","Check the sine and cosine separately.",
  "The radius is unchanged. The cosine changes sign, while the sine does not.",
  "This sends ~(x,y)~ to ~(-x,y)~, a reflection in the y-axis.",["The x-axis","The y-axis","The line ~y=x~","The line ~y=-x~"]);
ask("Recover the scale","A cardioid ~r=a(1+\\cos\\theta)~, ~a>0~, passes through the polar point ~(3,2\\pi/3)~. Find its greatest radius.",
  b,start(4,0),12,"Use the point to find a first.",
  "The given point implies ~3=a(1-1/2)~, giving ~a=6~.",
  "The greatest possible radius is ~2a=12~.");

section("Decide what happens at the pole",undefined,11,[11,12,14,15],
  "Vary the constant term and decide whether the curve misses the pole, forms a cusp or reaches it along two different rays.",
  ["Compare three neighbours","For ~r=c+3\\cos\\theta~ with ~c>0~, the smallest value of the expression is ~c-3~. At ~c=5~ the curve stays at least 2 from O. At ~c=3~ it is a cardioid with a cusp at π. At ~c=3/2~ the boundary directions are ~2\\pi/3~ and ~4\\pi/3~. The intervening negative radii are discarded."]);
ask("Locate the threshold","For which positive c does ~r=c+2\\cos\\theta~ have a cardioid cusp?",
  c,start(2,0),2,"The least value of the expression must equal zero.",
  "Its least value is ~c-2~.",
  "Setting this equal to zero gives ~c=2~.");
ask("Distance from the pole","What is the least distance from O on ~r=4+2\\sin\\theta~?",
  c,start(4,1),2,"Choose the smallest possible sine.",
  "At ~3\\pi/2~ the sine is ~-1~.",
  "The minimum radius is ~4-2=2~, so the curve misses the pole.");
ask("Two limiting rays","For ~r=1+2\\cos\\theta~ on ~0\\le\\theta<2\\pi~, write the two zero directions as ~a\\pi/3,b\\pi/3~. Give ~a,b~ in increasing order.",
  c,start(1,0),[2,4],"Solve for the cosine when r is zero.",
  "The cosine must equal ~-1/2~.",
  "The directions are ~2\\pi/3~ and ~4\\pi/3~, giving 2 and 4.","ordered");
ask("Forbidden sector width","For ~r=1+2\\sin\\theta~, give the angular width of the excluded sector as a multiple of π. Enter just the coefficient.",
  c,start(1,1),"2/3","Find where the sine falls below ~-1/2~.",
  "The open excluded interval runs from ~7\\pi/6~ to ~11\\pi/6~.",
  "Subtracting gives ~4\\pi/6=2\\pi/3~.");
ask("Classify using the endpoints","A full curve ~r=c+b\\cos\\theta~ has greatest radius 9 and least radius 3, with ~c>b>0~. Find ~c,b~ in order.",
  c,start(3,0),[6,3],"Both extremes are attained on the horizontal axis.",
  "The simultaneous equations are ~c+b=9~ and ~c-b=3~.",
  "Adding gives ~c=6~ and subtracting gives ~b=3~.","ordered");

section("Count complete petals",undefined,10,[16,17,19],
  "For a positive integer n, identify the positive half-cycles of ~\\cos(n\\theta)~ or ~\\sin(n\\theta)~ over one turn.",
  ["A petal around the initial line","For ~r=5\\cos(3\\theta)~, the petal centred on zero runs from ~-\\pi/6~ to ~\\pi/6~. The radius rises from zero to 5 and returns to zero. Rotation by ~2\\pi/3~ repeats the pattern, giving three tips. In ~[0,2\\pi)~ the parts at the beginning and end belong to one petal."]);
ask("Count the positive intervals","How many complete petals does ~r=4\\cos(4\\theta)~ trace over a full turn when only non-negative radii are used?",
  d,start(4,0),4,"Count the cycles of the cosine over one turn.",
  "The argument runs through four complete cycles.",
  "Each positive half-cycle gives one petal, hence four in total.");
ask("First peak of a sine petal","For ~r=4\\sin(3\\theta)~, find the smallest positive angle of a tip as a multiple of π. Enter the coefficient.",
  d,start(3,1),"1/6","The sine is one at a tip.",
  "The first such argument satisfies ~3\\theta=\\pi/2~.",
  "The angle is ~\\pi/6~.");
ask("Opening between two zeros","The petal of ~r=7\\cos(5\\theta)~ about the initial ray has angular width ~k\\pi~. Find k.",
  d,start(5,0),"1/5","Use the first zeros on both sides of zero.",
  "They satisfy ~5\\theta=\\pm\\pi/2~, so ~\\theta=\\pm\\pi/10~.",
  "Their difference is ~\\pi/5~.");
ask("Tip spacing","Give the smallest positive rotation carrying the entire graph ~r=4\\sin(6\\theta)~ onto itself, as a multiple of π.",
  d,start(6,1),"1/3","Find the angular separation of consecutive maxima.",
  "The sine argument must advance by ~2\\pi~ to recover a maximum.",
  "The rotation is ~2\\pi/6=\\pi/3~.");
ask("Count without doubling","The positive part of ~\\cos(3\\theta)~ in ~[0,2\\pi)~ occupies four separate intervals. Why are there only three petals?",
  d,start(3,0),"The first and last pieces join across the initial ray","Think of zero and ~2\\pi~ as the same direction.",
  "The radius approaches the starting value as θ approaches ~2\\pi~ from below.",
  "Both end pieces trace opposite halves of the same petal.",["One petal is hidden by an axis","The radius has only two zeros","Two tips have zero radius","The first and last pieces join across the initial ray"]);

section("Compare two equations",undefined,12,[21,22,24,26],
  "Distinguish discarding negative values from changing them to positive magnitudes.",
  ["A new set of tips","For ~r=3\\sin(2\\theta)~, only quadrants I and III give positive distances. For ~r=3\\lvert\\sin(2\\theta)\\rvert~, the former negative intervals in II and IV supply two extra petals. In both cases all four axis directions reach the pole. The equations describe different sets of points."]);
ask("Test an omitted ray","How many points with positive radius on ~r=4\\sin(2\\theta)~ lie along the ray ~\\theta=3\\pi/4~?",
  e,start(3,0),0,"Check the sign at the proposed direction.",
  "The sine of ~3\\pi/2~ equals ~-1~.",
  "The value ~-4~ is inadmissible, leaving no positive radius.");
ask("Change the equation","For ~r=4\\lvert\\sin(2\\theta)\\rvert~, find the radius on the ray ~\\theta=3\\pi/4~.",
  e,start(3,1),4,"Take the magnitude only after evaluating the sine.",
  "The inner sine equals ~-1~.",
  "Its absolute value is one, giving radius 4.");
ask("Count the axis visits","How many distinct angles in ~[0,2\\pi)~ give the pole on ~r=4\\lvert\\sin(2\\theta)\\rvert~?",
  e,start(6,1),4,"Zeros occur at integer multiples of π in the sine argument.",
  "We have ~2\\theta=m\\pi~.",
  "The permitted angles are ~0,\\pi/2,\\pi,3\\pi/2~. All four name O.");
ask("How many extra petals?","How many petals are added when ~r=2\\cos(5\\theta)~ becomes ~r=2\\lvert\\cos(5\\theta)\\rvert~ over a full turn?",
  e,start(1,0),5,"Count the negative half-cycles.",
  "There are five positive half-cycles and five negative ones.",
  "Each negative half-cycle makes one new petal under the magnitude, increasing the count from five to ten.");
ask("Compare tip directions","For ~r=4\\lvert\\sin(2\\theta)\\rvert~, give the angle between consecutive tips as a multiple of π.",
  e,start(2,1),"1/2","The four tips have equal spacing.",
  "Taking the magnitude repeats the pattern whenever the argument increases by π.",
  "The angle increase is therefore ~\\pi/2~.");
ask("Measure between opposite tips","For ~r=4\\sin(2\\theta)~, what is the distance between the two tips?",
  e,start(5,0),8,"Find the directions giving the greatest radius.",
  "The two maxima occur at ~\\pi/4~ and ~5\\pi/4~, separated by π.",
  "Both radii are four, so the distance through O is eight.");
ask("A diagonal coordinate","A tip on ~r=6\\lvert\\sin(2\\theta)\\rvert~ lies in quadrant II. Write its Cartesian coordinates as ~(a\\sqrt2,b\\sqrt2)~. Give ~a,b~.",
  e,start(4,1),[-3,3],"Choose the upper left diagonal.",
  "The tip has radius 6 and angle ~3\\pi/4~.",
  "Multiplying the unit direction by six gives ~(-3\\sqrt2,3\\sqrt2)~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Read a geometric scale and identify the correct directions before naming a polar curve.",
  ["Distinguish by pole behaviour","Both ~r=6\\sin\\theta~ and ~r=3(1+\\sin\\theta)~ reach radius 6 on the upward ray. The circle passes smoothly through O with limiting rays along the horizontal axis. The cardioid reaches O at ~3\\pi/2~, forming a cusp. Checking the initial ray also distinguishes them, since the radii are zero and 3."]);
ask("Exit · circle size","Find the area of the disk enclosed by ~r=10\\cos\\theta~ as a multiple of π. Enter the coefficient.",
  a,start(0,0),25,"Use the geometric radius of the circle.",
  "The diameter is 10, so its radius is 5.",
  "Its area is ~\\pi(5)^2=25\\pi~.");
ask("Exit · locate the cusp","For ~r=5(1-\\sin\\theta)~, give the coefficient of π in the cusp direction in ~[0,2\\pi)~.",
  b,start(9,0),"1/2","Set the radius equal to zero.",
  "The sine must equal one.",
  "The direction is ~\\pi/2~.");
ask("Exit · rotate a family","The first tip of ~r=3\\sin(n\\theta)~ occurs at ~\\pi/10~ with positive integer n. Find the number of petals for non-negative radii over one turn.",
  d,start(5,1),5,"Set the first maximum argument equal to ~\\pi/2~.",
  "Solving ~n\\pi/10=\\pi/2~ gives ~n=5~.",
  "There is one positive half-cycle in each of the five cycles, so there are five petals.");

export const fp1PolarFamiliesDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarFamilies")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Two curves can have the same farthest point. How does their behaviour at the pole reveal their shapes?",
  objective:"Justify the orientation, size and symmetry of polar circles, cardioids and petal curves using exact radii and directions.",
  success:"I can distinguish a cusp from two limiting rays and count complete petals using only permitted radii.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Circles, cardioids and petals",
  homework:"Sketch ~r=6\\cos\\theta~ and ~r=3(1+\\cos\\theta)~ together and identify the common points. Compare the approaches to O. Sketch one petal of ~r=3\\sin(4\\theta)~ and give the directions of all its tips.",
  examples,notes:[
    ["Circle","In ~r=a\\cos\\theta~ with ~a>0~, the diameter is a."],
    ["Cardioid","A zero at the least radius of ~a(1+\\cos\\theta)~ gives the cusp."],
    ["Symmetry","Check a reflected or rotated ray against the original formula."],
    ["Petal","Each interval of positive radius between successive zeros traces one petal for a sine or cosine family."],
    ["Signs","An absolute value creates positive radii on previously forbidden sectors."]
  ]
});
