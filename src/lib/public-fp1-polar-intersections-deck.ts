import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarIntersectionsModel} from "./public-fp1-polar-intersections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarIntersectionsModel>();
const a="fp1PolarMatch",b="fp1PolarSharedOrigin",c="fp1PolarSecant",d="fp1PolarTouch",e="fp1PolarOrder";
const start=(...v:number[])=>[...v,0];

section("Match positive radii",undefined,10,[1,2,4],
  "Place both curves on the same angular interval. At a common point away from O the directions agree modulo ~2\\pi~ and the two radii are equal and positive.",
  ["Two overlapping circles","For ~r=6\\cos\\theta~ and ~r=3~, solve ~\\cos\\theta=1/2~. On ~-\\pi/2\\le\\theta\\le\\pi/2~ the angles are ~\\pm\\pi/3~. The common Cartesian points are ~(3/2,\\pm3\\sqrt3/2)~. The fixed radius never vanishes, so O is absent."]);
ask("Find a crossing direction","The curves ~r=4\\cos\\theta~ and ~r=2~ meet above the x-axis at ~\\theta=k\\pi~. Find k.",
  a,start(4,0),"1/3","Equate radii before converting to coordinates.",
  "The common direction satisfies ~4\\cos\\theta=2~.",
  "The upper solution is ~\\pi/3~, so ~k=1/3~.");
ask("Recover the shared projection","For the two intersections of ~r=4\\cos\\theta~ and ~r=2~, what is their common x-coordinate?",
  a,start(-4,0),1,"Use both the shared radius and the cosine.",
  "The cosine equals ~2/4=1/2~ at either crossing.",
  "Therefore ~x=2(1/2)=1~.");
ask("A non-standard angle","Find the positive intersection angle of ~r=4\\cos\\theta~ and ~r=3~ in ~[0,\\pi/2]~ to three decimal places in radians.",
  a,start(3,1),"0.723","Solve for the cosine to get an inverse function.",
  "The angle is ~\\cos^{-1}(3/4)~.",
  "Its value is ~0.722734\\ldots~, which rounds to 0.723.","precision");
ask("Count the common points","Over a whole turn, how many distinct points are shared by ~r=4\\cos\\theta~ and ~r=3~?",
  a,start(0,1),2,"Reflect the upper crossing across the x-axis.",
  "The cosine value ~3/4~ gives two directions in one turn.",
  "Both have positive radius 3. The pole is excluded by the fixed radius.");
ask("A radial gap","For ~r=4\\cos\\theta~ and ~r=2~, find the distance between the two points on the ray ~\\theta=\\pi/6~. Enter the coefficient a in ~a\\sqrt3-2~.",
  a,start(1,0),2,"The points lie on the same ray.",
  "The first radius is ~4\\cos(\\pi/6)=2\\sqrt3~, which exceeds 2.",
  "Subtracting gives ~2\\sqrt3-2~, so ~a=2~.");

section("Account for the pole",undefined,10,[6,7,9,10],
  "Solve each zero-radius equation independently. A shared pole counts as one geometric point even when the visits occur at different angles.",
  ["A point missed by equating radii","On ~[0,\\pi/2]~, the curves ~r=6\\cos\\theta~ and ~r=6\\sin\\theta~ have equal positive radii at ~\\pi/4~. This gives ~(3,3)~. The first curve reaches O at ~\\pi/2~ and the second at zero. There are two common points, although the equality of radii produced only one."]);
ask("A positive crossing","Give the common non-zero Cartesian point of ~r=4\\cos\\theta~ and ~r=4\\sin\\theta~ on ~[0,\\pi/2]~. Enter ~x,y~.",
  b,start(3,0),[2,2],"Find the ray where the sine and cosine are equal.",
  "At ~\\pi/4~ both radii are ~2\\sqrt2~.",
  "Resolving the radius gives ~(2,2)~.","ordered");
ask("Include every common point","How many geometric intersections do ~r=4\\cos\\theta~ and ~r=4\\sin\\theta~ have on ~[0,\\pi/2]~ including O?",
  b,start(6,0),2,"Check each end of each arc separately.",
  "The positive equality gives one point at ~\\theta=\\pi/4~.",
  "The cosine curve ends at O and the sine curve starts there. Add O only once.");
ask("Shorten one arc","The curve ~r=4\\cos\\theta~ stops at ~5\\pi/12~ after starting at zero. The second curve ~r=4\\sin\\theta~ uses ~[0,\\pi/2]~. How many common points remain?",
  b,start(6,1),1,"Test both the positive crossing and the pole.",
  "The angle ~\\pi/4~ remains in both intervals.",
  "The first arc never reaches radius zero. Only the positive crossing remains.");
ask("Opposite circles","Over their admissible directions, how many points are common to ~r=8\\cos\\theta~ and ~r=-8\\cos\\theta~?",
  b,start(0,0),1,"Check the sign of the two radii for each direction.",
  "A cosine and its negative cannot both be positive.",
  "Each curve reaches O where cosine is zero. The two circles share exactly that one point.");
ask("An unequal pair","At the non-pole intersection of ~r=6\\cos\\theta~ and ~r=8\\sin\\theta~ in the first quadrant, find ~\\tan\\theta~.",
  b,start(2,0),"3/4","Divide by the positive cosine.",
  "The equation becomes ~6=8\\tan\\theta~.",
  "Thus the tangent is ~3/4~. This substitution only handles the positive crossing.");

section("Intersect with a straight line",undefined,11,[11,12,14,15],
  "Translate the line into a projection equation or use the Cartesian circle. Count contacts and test excluded directions.",
  ["A horizontal cut","For ~r=6\\sin\\theta~, the Cartesian circle is ~x^2+(y-3)^2=9~. At ~y=5~ we get ~x^2=5~ and two intersections. Raising the line to 6 gives one contact at ~(0,6)~. A further increase gives no real points."]);
ask("A diameter cut","List the x-coordinates of the intersections of ~r=4\\sin\\theta~ with ~y=2~ in increasing order.",
  c,start(2,0),[-2,2],"Find the centre of the circle.",
  "The equation is ~x^2+(y-2)^2=4~.",
  "At ~y=2~, the two x-coordinates are ~\\pm2~.","ordered");
ask("A horizontal contact","How many distinct points on ~r=4\\sin\\theta~ lie on ~y=4~?",
  c,start(4,0),1,"Compare the line height with the highest point.",
  "Substitution into ~x^2+(y-2)^2=4~ gives ~x^2=0~.",
  "The repeated root names only one point, ~(0,4)~.");
ask("A line through the pole","How many points of ~r=4\\sin\\theta~, ~0\\le\\theta\\le\\pi~, lie on ~x=0~?",
  c,start(0,1),2,"Set the full horizontal projection to zero.",
  "The equation ~4\\sin\\theta\\cos\\theta=0~ gives ~0,\\pi/2,\\pi~.",
  "The endpoints both give O. The middle angle gives ~(0,4)~, so there are two points.");
ask("A vertical chord","The line ~x=1~ cuts the circle ~r=4\\sin\\theta~. Find the square of the chord length.",
  c,start(1,1),12,"Work above and below the centre height.",
  "The two heights satisfy ~(y-2)^2=3~, so they are ~2\\pm\\sqrt3~.",
  "The length is ~2\\sqrt3~ and its square is 12.");
ask("Disjoint below the axis","How many points on ~r=4\\sin\\theta~ satisfy ~y=-2~?",
  c,start(-2,0),0,"Write the height in terms of the sine.",
  "Every point has ~y=4\\sin^2\\theta\\ge0~.",
  "No negative height is possible.");

section("Change the circle radius",undefined,10,[16,17,19],
  "Use the range of a trigonometric function to distinguish two crossings, a single contact and no common point.",
  ["A circle expanding from O","Let ~r=b~ with ~b>0~ meet ~r=3(1+\\cos\\theta)~ over a full turn. Solve ~\\cos\\theta=b/3-1~. For ~0<b<6~ two directions work. At ~b=6~ the only contact is ~(6,0)~. For ~b>6~ the cosine would exceed one. The restriction ~b>0~ excludes a circle collapsed to O."]);
ask("Recover two heights","For ~r=2(1+\\cos\\theta)~ and ~r=2~, give the y-coordinates of the common points in increasing order.",
  d,start(2,0),[-2,2],"The equality forces the cosine to vanish.",
  "The directions are ~\\pi/2~ and ~3\\pi/2~.",
  "The shared radius is 2, giving heights ~-2~ and 2.","ordered");
ask("Last contact","What positive radius gives the only circle centred at O that touches ~r=2(1+\\cos\\theta)~ at exactly one point?",
  d,start(4,0),4,"Find the outermost radius of the cardioid.",
  "The equation ~\\cos\\theta=b/2-1~ has one direction per revolution at either extreme of the cosine.",
  "The lower extreme gives zero radius. The positive choice is ~b=4~.");
ask("No solution","How many common points do ~r=5~ and ~r=2(1+\\sin\\theta)~ have?",
  d,start(5,1),0,"Find the largest admissible cardioid radius.",
  "The sine is at most one, so the radius is at most four.",
  "A point at distance five cannot belong to the cardioid.");
ask("Sum of directions","For ~r=3~ and ~r=2(1+\\sin\\theta)~, the intersection directions in ~[0,2\\pi)~ add to ~k\\pi~. Give k.",
  d,start(3,1),1,"Solve for a positive sine value.",
  "The equation gives ~\\sin\\theta=1/2~.",
  "The angles are ~\\pi/6~ and ~5\\pi/6~. Their sum is π.");
ask("A chord between crossings","For ~r=1~ and ~r=2(1+\\cos\\theta)~, what is the square of the distance between their intersections?",
  d,start(1,0),3,"Both crossings have the same horizontal coordinate.",
  "The cosine equals ~-1/2~. The heights are ~\\pm\\sqrt3/2~.",
  "The vertical distance is ~\\sqrt3~, so its square is 3.");

section("Decide which boundary is farther",undefined,12,[21,22,24,26],
  "Subtract the radii in a common direction and use the sign between successive crossings.",
  ["Split an interval at a crossing","On ~[0,\\pi]~, compare ~r_1=3+\\cos\\theta~ and ~r_2=3-\\cos\\theta~. The difference is ~2\\cos\\theta~. The curves meet at ~\\pi/2~ with radius 3. Before that angle the first curve lies farther from O. Afterwards the second one does. Neither curve reaches O."]);
ask("Test the horizontal family","On ~\\theta=\\pi/3~, find the first radius minus the second for ~r_1=2(1+\\cos\\theta)~ and ~r_2=2(1-\\cos\\theta)~.",
  e,start(1,0),2,"Cancel the constants before substituting.",
  "The difference is ~4\\cos\\theta~.",
  "It equals ~4(1/2)=2~.");
ask("A shared positive radius","At the non-zero intersections of ~r=2(1+\\cos\\theta)~ and ~r=2(1-\\cos\\theta)~, what is the common radius?",
  e,start(3,0),2,"The difference must vanish.",
  "This requires ~4\\cos\\theta=0~.",
  "Substituting zero for cosine in either rule gives radius 2.");
ask("Count the cusps only once","How many geometric points are shared by the complete curves ~r=2(1+\\cos\\theta)~ and ~r=2(1-\\cos\\theta)~?",
  e,start(6,0),3,"Check O after solving for a positive radius.",
  "The two vertical directions give two distinct non-zero points.",
  "The plus curve reaches O at π and the minus curve at zero. That adds one point.");
ask("Test the order on the left","In ~\\pi/2<\\theta<3\\pi/2~, which of ~r_1=2(1+\\cos\\theta)~ and ~r_2=2(1-\\cos\\theta)~ is larger?",
  e,start(4,0),"The second","Check the sign of the cosine throughout.",
  "Here ~\\cos\\theta<0~.",
  "The difference ~r_1-r_2=4\\cos\\theta~ is negative throughout.",["The first","The second","They are equal","It changes inside this interval"]);
ask("Compare vertical cardioids","For ~r_1=2(1+\\sin\\theta)~ and ~r_2=2(1-\\sin\\theta)~, find the signed difference ~r_1-r_2~ at ~3\\pi/2~.",
  e,start(9,1),-4,"Keep the requested order.",
  "The difference is ~4\\sin\\theta~.",
  "At the downward ray this is ~-4~.");
ask("Keep the two axes distinct","For ~r=2(1+\\sin\\theta)~ and ~r=2(1-\\sin\\theta)~, list the non-zero common x-coordinates in increasing order.",
  e,start(0,1),[-2,2],"Equal radii force the sine to vanish.",
  "The shared directions are zero and π, both with radius 2.",
  "The corresponding x-coordinates are 2 and ~-2~.","ordered");
ask("Decide the angular width","Over ~0\\le\\theta<2\\pi~, give the total angular width where ~2(1+\\cos\\theta)>2(1-\\cos\\theta)~ as a multiple of π.",
  e,start(2,0),1,"Add the two positive cosine sectors.",
  "The inequality requires a positive cosine.",
  "The widths are ~\\pi/2~ near zero and ~\\pi/2~ near ~2\\pi~, totalling π.");

section("Exit check",undefined,7,[28,29,30],
  "Align the intervals, keep valid intersections and justify the order of the two distances.",
  ["Reduce a full graph to an arc","For ~r=8\\cos\\theta~ on ~[0,\\pi/2]~ and ~r=4~, the cosine must be one half. Only ~\\pi/3~ is in the arc, giving ~(2,2\\sqrt3)~. The circle excludes O. The arc lies outside the circle for ~0\\le\\theta<\\pi/3~."]);
ask("Exit · a shared radius","Over valid directions of both curves, what is the positive radius of intersection of ~r=5\\cos\\theta~ and ~r=5\\sin\\theta~? Give its square.",
  a,start(4,0),"25/2","Use the first-quadrant diagonal.",
  "For positive equal radii, sine equals cosine and both are positive.",
  "At ~\\pi/4~ the shared radius is ~5/\\sqrt2~, with square ~25/2~.");
ask("Exit · a vertical contact","The vertical line ~x=2~ touches ~r=4\\sin\\theta~. Find the y-coordinate of contact.",
  c,start(2,1),2,"Complete a square in the circle equation.",
  "Substituting ~x=2~ gives ~4+(y-2)^2=4~.",
  "Thus ~y=2~ is the only height.");
ask("Exit · an outer arc","On ~0\\le\\theta\\le\\pi~, the curve ~r=2(1+\\cos\\theta)~ lies outside ~r=3~ up to the intersection angle ~k\\pi~. Find k.",
  d,start(3,0),"1/3","Locate the change from larger to smaller radius.",
  "The radius decreases from four to zero and equals three when ~\\cos\\theta=1/2~.",
  "The unique crossing on this interval is ~\\pi/3~.");

export const fp1PolarIntersectionsDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarIntersections")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"If two polar equations never give zero at the same angle, can their curves still share the pole?",
  objective:"Find every common point and justify which radius gives the outer boundary on each interval.",
  success:"I can match positive radii, test O separately and distinguish a crossing from a single contact.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Intersections of polar curves",
  homework:"For ~r=6\\cos\\theta~ and ~r=2\\sqrt3\\sin\\theta~ on ~[0,\\pi/2]~, find every common point. Determine the larger radius on each side of the positive crossing. Find all intersections of the first arc with ~x=3~.",
  examples,notes:[
    ["Positive points","Use one common direction modulo ~2\\pi~ and a positive shared radius."],
    ["Pole","Test each curve for its own admissible zero."],
    ["Domain","Remove angles outside either stated arc for non-zero points."],
    ["Contact","A repeated algebraic root may represent just one geometric point."],
    ["Boundaries","Compare signed radial differences between crossings."]
  ]
});
