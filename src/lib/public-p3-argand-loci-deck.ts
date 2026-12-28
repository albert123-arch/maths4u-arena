import {advancedLessons} from "./public-advanced-lessons";
import type {P3ArgandLociModel} from "./public-p3-argand-loci-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ArgandLociModel>();
const circle="p3CXLocus",disc="p3CXDisc",bisect="p3CXBisection",ray="p3CXRay",region="p3CXRegion";
const start=(...v:number[])=>[...v,0];

section("Trace a fixed distance",undefined,10,[1,3,5],
  "A locus is the set of all points satisfying a condition. Write ~z=x+y\\mathrm i~ and ~a=h+k\\mathrm i~. The modulus ~|z-a|~ is the distance from a to z. For ~r>0~, the equation ~|z-a|=r~ gives the circumference ~(x-h)^2+(y-k)^2=r^2~. Plot the centre first, then mark the four points a radius away along the axes through it.",
  ["Read a shifted circle","Rewrite ~|z+3-2\\mathrm i|=4~ as ~|z-(-3+2\\mathrm i)|=4~. Its centre is ~(-3,2)~ and radius 4. Its highest point is ~(-3,6)~ and its rightmost point is ~(1,2)~. The centre itself is not on the circle."]);
ask("Locate the centre","Sketch ~|z+1-\\mathrm i|=2~. Give the real and imaginary parts of its centre.",
  circle,start(5,0,0),[-1,1],"Make the whole expression inside the modulus zero.",
  "Write ~z+1-\\mathrm i=z-(-1+\\mathrm i)~.",
  "The fixed number is ~-1+\\mathrm i~, with coordinates ~(-1,1)~.","ordered");
ask("Read a squared distance","A point satisfies ~|z-(4-3\\mathrm i)|^2=49~. What radius should be used for the sketch?",
  circle,start(8,1,1),7,"The modulus is a length.",
  "The equation gives the square of the radius.",
  "The non-negative square root of 49 is 7.");
ask("Mark the lowest point","A circle has equation ~|z-2+5\\mathrm i|=6~. Give the real and imaginary parts of its lowest point.",
  circle,start(2,1,1),[2,-11],"The real part stays equal to that of the centre.",
  "Its centre is ~2-5\\mathrm i~ and its radius is 6.",
  "Move down six units to ~2-11\\mathrm i~. The coordinates are ~2,-11~.","ordered");
ask("Check a horizontal chord","On the circle ~|z-(1+2\\mathrm i)|=5~, a point has imaginary part 5. Find both possible real parts.",
  circle,start(7,1,0),[-3,5],"The vertical distance from the centre is 3.",
  "Putting ~y=5~ in the circle equation gives ~(x-1)^2+9=25~.",
  "Then ~x-1=\\pm4~, so ~x=-3~ or ~x=5~.");
ask("Meet the real axis","For ~|z+2+4\\mathrm i|=5~, find the two real numbers lying on the locus.",
  circle,start(0,0,1),[-5,1],"On the real axis the imaginary part is zero.",
  "The centre is ~(-2,-4)~, so the equation reduces to ~(x+2)^2+16=25~.",
  "Thus ~x+2=\\pm3~, giving ~x=-5~ or ~x=1~.");

section("Decide which side to shade",undefined,9,[6,7,9,10],
  "Compare a distance with the radius. Shade inside for ~|z-a|<r~ and outside for ~|z-a|>r~. A strict inequality excludes the boundary, drawn dashed. Allowing equality includes the boundary, drawn solid. Test a simple point such as the centre to check the side.",
  ["A point exactly on the edge","The condition ~|z-(1-2\\mathrm i)|\\ge5~ gives the exterior including the circle. At ~4+2\\mathrm i~ the displacement is ~3+4\\mathrm i~, so the distance is 5 and the point belongs. Changing to ~>5~ excludes that point."]);
ask("Match an open disc","Sketch ~|z-(1-\\mathrm i)|<2~. Which description matches the shading?",
  disc,start(7,0,0),"Interior with a dashed boundary","Test the centre and then a point two units away.",
  "The centre has distance zero, so it satisfies the condition.",
  "A boundary point has distance exactly 2 and fails the strict inequality. Shade inside and use a dashed circle.",
  ["Exterior with a solid boundary","Interior with a dashed boundary","Interior with a solid boundary","Exterior with a dashed boundary"]);
ask("Count boundary points","How many of ~-1-\\mathrm i~, ~1-\\mathrm i~, ~3-\\mathrm i~ and ~4-\\mathrm i~ satisfy ~|z-(1-\\mathrm i)|\\ge2~?",
  disc,start(3,1,1),3,"The points are all on a horizontal line through the centre.",
  "Their distances from ~1-\\mathrm i~ are 2, 0, 2 and 3 respectively.",
  "Both boundary points and the point at distance 3 qualify, making three in all.");
ask("An unattained bound","For ~|z+3|<4~, find the least upper bound of ~\\operatorname{Re}z~. The bound itself need not be reached.",
  disc,start(6,0,0),1,"Look at the rightmost point on the excluded circle.",
  "The centre is ~(-3,0)~ and the boundary extends four units to the right.",
  "The real part approaches ~-3+4=1~ from below. No smaller upper bound works.");
ask("Test the exterior","For the region ~|z+2-\\mathrm i|>5~, select all points that belong.",
  disc,start(0,1,0),"~4+\\mathrm i~|~-6-3\\mathrm i~","Compare squared distances from ~-2+\\mathrm i~ with 25.",
  "In the order listed, the squared distances are ~36,25,0,32~.",
  "Only 36 and 32 exceed 25. The point at squared distance 25 lies on the excluded boundary.",
  ["~4+\\mathrm i~","~1+5\\mathrm i~","~-2+\\mathrm i~","~-6-3\\mathrm i~"]);
ask("Find the nearest allowed point","Find the smallest value of ~|z|~ in the closed disc ~|z-(6+8\\mathrm i)|\\le3~.",
  disc,start(3,0,1),7,"Join the origin to the centre and move one radius towards the origin.",
  "The centre has distance ~\\sqrt{6^2+8^2}=10~ from the origin. Every point in the disc is at most 3 from the centre.",
  "Thus ~|z|\\ge10-3=7~. The point seven tenths of the way from the origin to the centre lies on the included boundary, attaining 7.");

section("Bisect the segment between two points",undefined,11,[11,12,14,15],
  "For distinct complex numbers a and b, ~|z-a|=|z-b|~ means that z is equally far from a and b. Its locus is the perpendicular bisector of their segment. Squaring the non-negative distances cancels ~x^2~ and ~y^2~. For an inequality test the location of a to identify its side of the line.",
  ["From distances to a line","Take ~a=-2-\\mathrm i~ and ~b=2+\\mathrm i~. Equate ~(x+2)^2+(y+1)^2~ and ~(x-2)^2+(y-1)^2~. Cancelling gives ~8x+4y=0~, or ~y=-2x~. This passes through the midpoint at the origin and has slope perpendicular to the segment of slope ~\\frac12~."]);
ask("Bisect a horizontal segment","Sketch ~|z+5|=|z-3|~. What is the constant real part along the locus?",
  bisect,start(3,0,0),-1,"Find the midpoint of the real numbers ~-5~ and 3.",
  "The fixed points lie on the real axis, so the bisector is vertical.",
  "Its real coordinate is ~\\frac{-5+3}{2}=-1~.");
ask("Bisect a vertical segment","The distances of z from ~2-3\\mathrm i~ and ~2+7\\mathrm i~ are equal. Find its imaginary part.",
  bisect,start(5,1,0),2,"The two fixed points share a real part.",
  "A vertical segment has a horizontal perpendicular bisector.",
  "The required height is the mean ~\\frac{-3+7}{2}=2~.");
ask("Find a sloping bisector","Write the perpendicular bisector of the segment from 0 to ~2+4\\mathrm i~ as ~y=mx+c~. Enter m and c.",
  bisect,start(4,0,0),["-1/2","5/2"],"Equate squared distances from ~(x,y)~ to the two endpoints.",
  "Expanding ~x^2+y^2=(x-2)^2+(y-4)^2~ gives ~4x+8y=20~.",
  "Rearrange to ~y=-\\frac12x+\\frac52~, so ~m=-\\frac12~ and ~c=\\frac52~.","ordered");
ask("Choose a half-plane","Which condition describes points closer to ~-2-\\mathrm i~ than to ~2+\\mathrm i~?",
  bisect,start(2,0,1),"~2x+y<0~","Check a point whose nearer endpoint is obvious.",
  "Subtracting the second squared distance from the first gives ~8x+4y~. This must be negative.",
  "Divide by 4 to obtain ~2x+y<0~. At the first endpoint the left side is ~-5~, confirming the side.",
  ["~2x+y>0~","~x+2y<0~","~2x+y<0~","~2x+y\\le0~"]);
ask("Find a crossing on the real axis","A real number z is equally far from ~1+4\\mathrm i~ and ~7+2\\mathrm i~. Find z.",
  bisect,start(6,1,0),3,"Use ~y=0~ and keep both vertical distances.",
  "Equating squared distances gives ~(x-1)^2+16=(x-7)^2+4~.",
  "Cancelling leaves ~12x=36~. Therefore ~z=x=3~. Both squared distances equal 20.");

section("Plot a ray with an open endpoint",undefined,10,[16,17,20],
  "For ~\\arg(z-a)=\\alpha~, start at a and measure the direction from a horizontal line pointing right. Only the forward ray belongs. In ~z=a+t(\\cos\\alpha+\\mathrm i\\sin\\alpha)~, take ~t>0~. Draw an open ring at a because zero has no argument.",
  ["Reject the backwards half","For ~\\arg(z-1-2\\mathrm i)=-\\frac{\\pi}{4}~, the starting point is ~(1,2)~. The line is ~y-2=-(x-1)~ and the direction requires ~x>1~. The point ~(3,0)~ passes. The point ~(0,3)~ lies on the line but points the wrong way."]);
ask("Trace a rising ray","Sketch ~\\arg(z-\\mathrm i)=\\frac{\\pi}{4}~. If the real part of z is 3, find its imaginary part.",
  ray,start(5,0,0),4,"The ray has equal positive horizontal and vertical displacements.",
  "The starting point is ~(0,1)~. A displacement of 3 to the right requires a rise of 3.",
  "The height is ~1+3=4~ and the direction is forward.");
ask("Exclude the starting point","Does the point ~z=\\mathrm i~ belong to the ray ~\\arg(z-\\mathrm i)=-\\frac{\\pi}{4}~?",
  ray,start(3,1,0),"No, the displacement has no argument","Work out the displacement before calculating an angle.",
  "At ~z=\\mathrm i~, the difference ~z-\\mathrm i~ is zero.",
  "No direction is defined for this displacement. Mark the endpoint with an open ring.",
  ["Yes, it starts the ray","No, the displacement has no argument","No, its displacement has angle zero"]);
ask("Choose the leftward direction","For ~\\arg(z+1-2\\mathrm i)=\\frac{3\\pi}{4}~, the imaginary part is 7. Find the real part.",
  ray,start(2,1,0),-6,"The direction is up and to the left.",
  "From ~(-1,2)~ the height increases by 5. A turn of ~\\frac{3\\pi}{4}~ gives equal magnitudes of horizontal and vertical change.",
  "Move left five units, giving ~x=-1-5=-6~.");
ask("Reject a point on the same line","Which point lies on ~\\arg(z-2+\\mathrm i)=-\\frac{\\pi}{4}~?",
  ray,start(1,1,1),"~5-4\\mathrm i~","Subtract ~2-\\mathrm i~ and look for a positive real part and an equally large negative imaginary part.",
  "The displacements are zero, ~-3+3\\mathrm i~, ~3-3\\mathrm i~ and ~3+3\\mathrm i~ in order.",
  "Only ~3-3\\mathrm i~ has the specified direction. The endpoint is excluded and the opposite ray has angle ~\\frac{3\\pi}{4}~.",
  ["~2-\\mathrm i~","~-1+2\\mathrm i~","~5-4\\mathrm i~","~5+2\\mathrm i~"]);
ask("Intersect a ray with the real axis","The locus ~\\arg(z+2-6\\mathrm i)=-\\frac{\\pi}{4}~ crosses the real axis. Find the real coordinate of the crossing.",
  ray,start(6,1,0),4,"Start at ~(-2,6)~ and use the downward direction.",
  "A drop of 6 requires a movement of 6 to the right on this ray.",
  "The crossing is at ~x=-2+6=4~. Its displacement ~6-6\\mathrm i~ has the required angle.");

section("Keep only points satisfying both tests",undefined,13,[21,23,25,27],
  "Sketch each condition separately, then keep the overlap. On a boundary, test whether equality is allowed there and whether the other condition holds too. To find intersections, substitute the line equation into the circle equation and check all direction restrictions afterwards.",
  ["Where a diameter ends","For ~|z|\\le4~ and ~\\operatorname{Re}z>0~, shade the right half of the disc. The right semicircular arc belongs except at ~4\\mathrm i~ and ~-4\\mathrm i~. The entire vertical diameter fails the strict real-part test. Draw it dashed with open endpoints."]);
ask("Hold a point on the axis","For ~|z|\\le4~ and ~\\operatorname{Re}z>0~, how many of ~0,4,4\\mathrm i,-4\\mathrm i~ belong?",
  region,start(4,0,0),1,"Try both tests on each point.",
  "All four pass the modulus test, including the points of modulus 4.",
  "Only 4 has positive real part. Exactly one point qualifies.");
ask("Include a diameter","For ~|z|<4~ and ~\\operatorname{Re}z\\ge0~, how many points ~z=n\\mathrm i~ with integer n belong?",
  region,start(4,1,1),7,"The real-part test admits the imaginary axis.",
  "The modulus test requires ~|n|<4~, excluding both ends.",
  "Integers from ~-3~ to 3 inclusive give seven points.");
ask("Calculate a chord","The boundaries ~|z|=5~ and ~\\operatorname{Re}z=3~ intersect. Find the length of the chord between the intersections.",
  region,start(7,0,1),8,"Find the two heights on the vertical line.",
  "At ~x=3~, the circle equation gives ~9+y^2=25~, so ~y=\\pm4~.",
  "The endpoints have the same real part. Their separation is ~4-(-4)=8~.");
ask("A line across a shifted disc","Find both imaginary parts where ~|z-2+\\mathrm i|=5~ and ~\\operatorname{Re}z=-2~.",
  region,start(2,0,1),[-4,2],"The centre lies four units horizontally from the line.",
  "Substitution into ~(x-2)^2+(y+1)^2=25~ leaves ~(y+1)^2=9~.",
  "The heights are ~-1-3=-4~ and ~-1+3=2~.");
ask("Keep the forward intersection","The circle ~|z-\\mathrm i|=4\\sqrt2~ meets the ray ~\\arg(z-\\mathrm i)=\\frac{\\pi}{4}~. Give the real and imaginary parts of their common point.",
  ray,start(6,0,0),[4,5],"A complete line would give two points. Check which is in the stated direction.",
  "The ray has ~y-1=x~ with ~x>0~. The circle then gives ~2x^2=32~.",
  "Only ~x=4~ is forward. Hence ~y=1+4=5~.","ordered");
ask("A tangent and an open disc","How many complex numbers satisfy both ~|z-2|<3~ and ~\\operatorname{Re}z=5~?",
  region,start(8,1,0),0,"The line touches the boundary at a single point.",
  "Substitute ~x=5~ to obtain ~9+y^2<9~.",
  "No real y has a negative square. Even the tangent point fails, so there are zero solutions.");
ask("Intersect a bisector with a circle","Suppose ~|z+1|=|z-5|~ and ~|z-2|=6~. Find both possible imaginary parts.",
  bisect,start(5,1,0),[-6,6],"First find the vertical line of equal distances.",
  "The midpoint of ~-1~ and 5 is 2. Equal distances require ~x=2~.",
  "The second condition becomes ~|y|=6~, so ~y=-6~ or ~y=6~.");

section("Read a sketch back into conditions",undefined,7,[28,29,30],
  "Check the centre, radius, side, boundary and direction against the original statement. Try a boundary point and one point on each side. For a ray also try its endpoint.",
  ["Describe an open half-disc","Take the points above the real axis and strictly inside the circle of centre 3 and radius 2. Their conditions are ~\\operatorname{Im}z>0~ and ~|z-3|<2~. The point ~3+\\mathrm i~ belongs, while 3 fails the height test and ~3+2\\mathrm i~ fails the radius test."]);
ask("Exit · recover a boundary","The region ~|z+4-2\\mathrm i|\\le3~ includes its boundary. Give the real and imaginary parts of the rightmost point.",
  disc,start(7,0,1),[-1,2],"Move horizontally from the centre by one radius.",
  "The centre is ~(-4,2)~ and the radius is 3.",
  "Equality is allowed. The point ~(-4+3,2)=(-1,2)~ belongs and is furthest right.","ordered");
ask("Exit · test a bisector","A point ~x+3\\mathrm i~ is equally far from 0 and ~4+2\\mathrm i~. Find x.",
  bisect,start(3,0,0),1,"Use the known height when squaring both distances.",
  "Equating squared lengths gives ~x^2+9=(x-4)^2+1~.",
  "Cancelling leaves ~8x=8~, so ~x=1~. Both squared lengths are 10.");
ask("Exit · restrict the ray","How many points with integer coordinates satisfy ~\\arg(z-\\mathrm i)=-\\frac{\\pi}{4}~ and ~|z-\\mathrm i|\\le3\\sqrt2~?",
  ray,start(3,1,0),3,"Use a positive integer horizontal step along the ray.",
  "The points have ~x=n~ and ~y=1-n~ for a positive integer n. Their distances from ~\\mathrm i~ are ~n\\sqrt2~.",
  "The length test allows ~n\\le3~. The endpoint at zero is excluded, leaving exactly ~n=1,2,3~.");

export const p3ArgandLociDeck=assemble(advancedLessons.find(l=>l.id==="p3ArgandLoci")!,groups,cards,{model:disc,seed:start(7,0,0)},{
  hook:"A point stands exactly on a circle. Which single change in the inequality would let it into the shaded region?",
  objective:"Sketch Argand circles, perpendicular bisectors, rays and combined regions and justify which points and boundaries belong.",
  success:"I can explain a sketch using distances and directions and check every candidate against all the original conditions.",
  codes:"9709 P3 · 3.9 Complex numbers · Loci and regions",
  homework:"Sketch ~|z+1-3\\mathrm i|\\le5~ and find its intersections with the real axis. Derive the line of equal distances from 0 and ~6-2\\mathrm i~. Find where the ray ~\\arg(z+2)=-\\frac{\\pi}{4}~ meets ~|z+2|=5\\sqrt2~.",
  examples,notes:[
    ["Circle","Plot the fixed number before marking the radius."],
    ["Shading","Test a point on each side of the boundary."],
    ["Bisector","Equate squared distances and cancel the quadratic terms."],
    ["Ray","Reject the opposite direction and the starting point."],
    ["Overlap","Apply both tests even at an intersection."]
  ]
});
