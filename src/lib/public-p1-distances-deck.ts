import {advancedLessons} from "./public-advanced-lessons";
import type {P1DistancesModel} from "./public-p1-distances-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1DistancesModel>();
const len="p1LengthSquare",mid="p1BisectPoint",back="p1RecoverEnd",fixed="p1FixedLength",sites="p1EqualPath",diam="p1DiameterCheck";
const start=(...v:number[])=>[...v,0];


section("Read a length from a displacement",undefined,10,[1,2,4,5],
  "For ~A(x_1,y_1)~ and ~B(x_2,y_2)~, the signed changes are ~x_2-x_1~ and ~y_2-y_1~. Use these as the run and rise. Pythagoras gives ~AB^2=(x_2-x_1)^2+(y_2-y_1)^2~. Take the non-negative square root only when a length is needed.",
  ["A segment going left","From ~(4,1)~ to ~(-2,4)~ the changes are −6 and 3. The gradient is ~3/(-6)=-1/2~, while the length is ~\\sqrt{36+9}=3\\sqrt5~. Swapping endpoints reverses both changes but preserves the ratio and the length."]);
ask("Measure two changes","From ~A(-3,1)~ to ~B(1,4)~, enter the signed horizontal and vertical changes in that order.",
  len,start(1,1,4),[4,3],"Subtract the coordinates of A from those of B.",
  "The run is ~1-(-3)=4~. The rise is ~4-1=3~.",
  "The move is four units right and three up. These are the two perpendicular sides of the distance triangle.","ordered");
ask("Find the direct distance","A cable joins ~(-3,1)~ and ~(1,4)~. What is the straight distance between the endpoints in coordinate units?",
  len,start(1,1,4),5,"The two coordinate changes form the legs of a right triangle.",
  "The horizontal gap is 4 and the vertical gap is 3. The squared length is ~4^2+3^2=25~.",
  "Take the positive root to obtain 5. Adding the gaps would describe a path around the two sides.");
ask("Do we need a root?","For ~A(1,-2)~ and ~B(-4,2)~, calculate ~AB^2~.",
  len,start(-4,2,2),41,"The question asks for a squared length.",
  "Compute the two changes as ~-4-1=-5~ and ~2-(-2)=4~.",
  "Hence ~AB^2=(-5)^2+4^2=25+16=41~. There is no need to approximate a square root.");
ask("Keep the distance exact","Which is the simplified exact distance between ~(-3,1)~ and ~(3,-3)~?",
  len,start(3,1,-3),"~2\\sqrt{13}~","Look for a square factor after adding the squares.",
  "The changes are 6 and −4, giving ~AB^2=36+16=52~.",
  "Factor ~52=4\\times13~ and take the square root. The distance is ~2\\sqrt{13}~.",
  ["~\\sqrt{20}~","~2\\sqrt{13}~","~4\\sqrt{13}~","~52~"]);
ask("Length and gradient together","For ~A(1,-2)~ and ~B(-3,1)~, give the length followed by the gradient of AB.",
  len,start(-3,2,1),[5,"-3/4"],"Use the same run and rise for both calculations.",
  "The changes are −4 and 3. The length is ~\\sqrt{(-4)^2+3^2}=5~.",
  "The gradient is ~3/(-4)=-3/4~. The negative sign describes the direction of the line.","ordered");

section("Bisect and reconstruct",undefined,11,[6,8,9,11],
  "To reach the midpoint M, travel halfway along each component of the move from A to B. This gives ~M=((x_1+x_2)/2,(y_1+y_2)/2)~. To recover B, the sums of the original coordinates must equal twice the corresponding coordinates of M.",
  ["An endpoint hidden behind the midpoint","Take ~A(-4,3)~ and ~M(1,-1)~. The move from A to M is 5 right and 4 down. Repeat from M to reach ~B(6,-5)~. Averaging −4 and 6 gives 1, and averaging 3 and −5 gives −1."]);
ask("Average each coordinate","Find the midpoint of the segment joining ~(-3,1)~ to ~(4,-2)~.",
  mid,start(4,1,-2),[0.5,-0.5],"Use the sums, including their signs.",
  "Average the first coordinates to obtain ~(-3+4)/2=1/2~.",
  "The second coordinate is ~(1-2)/2=-1/2~. The midpoint is ~(1/2,-1/2)~.","ordered");
ask("Half the segment, quarter the square","The segment from ~(0,0)~ to ~(4,2)~ has midpoint M. Find the square of the distance from the origin to M.",
  mid,start(4,3,2),5,"First locate M, or divide the full squared length by four.",
  "The midpoint is ~(2,1)~. Its squared distance from the origin is ~2^2+1^2=5~.",
  "The full squared length is 20. Halving the length divides its square by four, agreeing with 5.");
ask("Move just one endpoint","A stays at ~(-3,1)~. B moves from ~(0,3)~ to ~(4,-3)~. Give the signed change in the midpoint's x-coordinate and then its y-coordinate.",
  mid,start(0,1,3),[2,-3],"Each midpoint coordinate involves half of B's coordinate.",
  "The change in B is ~(4,-6)~. The fixed endpoint contributes no change.",
  "Halve the changes to get ~(2,-3)~. The midpoint moves two units right and three down.","ordered");
ask("Reverse the averages","The endpoints of a segment are ~A(1,-2)~ and B. Its midpoint is ~M(-2,1)~. Find B.",
  back,start(-2,2,1),[-5,4],"Double the coordinates of M before subtracting the coordinates of A.",
  "For the first coordinate, ~1+x_B=2(-2)~, so ~x_B=-5~.",
  "For the second, ~-2+y_B=2(1)~, so ~y_B=4~. Thus B is ~(-5,4)~.","ordered");
ask("Use the midpoint on an axis","The midpoint of ~A(2,3)~ and ~B(4,k)~ lies on the x-axis. Find k.",
  back,start(3,4,0),-3,"The midpoint has height zero.",
  "Its height is ~(3+k)/2~. Set this equal to zero.",
  "We get ~3+k=0~, hence ~k=-3~. The heights of A and B are opposite.");
ask("Complete a parallelogram","In parallelogram ABCD the vertices in order include ~A(-3,1)~, ~B(1,4)~ and ~C(5,3)~. Find D.",
  back,start(1,5,2),[1,0],"The diagonals AC and BD have the same midpoint.",
  "The midpoint of AC is ~((-3+5)/2,(1+3)/2)=(1,2)~.",
  "The two coordinates of D are ~2(1)-1=1~ and ~2(2)-4=0~. Therefore ~D=(1,0)~.","ordered");

section("Fix a distance and one coordinate",undefined,10,[12,14,16],
  "Given the distance r from ~A(a,b)~ to ~B(x,c)~, rearrange to ~(x-a)^2=r^2-(c-b)^2~. A positive right side gives two possible inputs, zero gives one and a negative value gives none. The circle in the lab shows why all three cases occur.",
  ["Two positions at one height","A point ~(x,2)~ is 5 units from ~(-2,-2)~. The vertical gap is 4, so ~(x+2)^2=25-16=9~. Hence ~x=-2\\pm3~, giving −5 and 1. Each is 3 horizontal units from the centre."]);
ask("Both horizontal possibilities","A point ~B(x,2)~ lies 5 units from ~A(1,-1)~. Find both values of x.",
  fixed,start(-3,5,2),[-3,5],"Subtract the square of the vertical gap from the square of the distance.",
  "The vertical gap is 3. This gives ~(x-1)^2=25-9=16~.",
  "Thus ~x-1=\\pm4~. The two possible x-coordinates are −3 and 5.");
ask("Keep only the western point","A sensor at ~(1,-1)~ reports a target 5 units away at height 3. The target is west of the sensor, meaning its x-coordinate is smaller. Find that coordinate.",
  fixed,start(-2,5,3),-2,"Use the direction condition after finding the horizontal gap.",
  "The vertical change is 4, so the horizontal gap is ~\\sqrt{25-16}=3~.",
  "The western point has x-coordinate ~1-3=-2~. The alternative 4 lies east of the sensor.");
ask("One intersection","How many points on ~y=3~ are exactly 4 units from ~(1,-1)~?",
  fixed,start(1,4,3),1,"Compare the vertical separation with the whole distance.",
  "The vertical separation is already 4. The equation gives ~(x-1)^2=16-16=0~.",
  "Only ~x=1~ works. The horizontal line touches the circle once.");
ask("A line out of reach","How many points on ~y=-5~ have distance 3 from ~(1,-1)~?",
  fixed,start(2,3,-5),0,"Even the closest point must account for the height difference.",
  "The height difference is 4. The squared horizontal gap would have to be ~3^2-4^2=-7~.",
  "A real square cannot be negative, so there are no such points.");
ask("When the answers are irrational","The points ~(x,1)~ have distance 4 from ~(1,-1)~. Select the two possible x-coordinates.",
  fixed,start(4,4,1),"~1-2\\sqrt3~|~1+2\\sqrt3~","The intersections can be between the whole-number positions of the probe.",
  "Subtract the squared vertical gap to get ~(x-1)^2=16-4=12~.",
  "The horizontal gap is ~\\sqrt{12}=2\\sqrt3~. Both ~1-2\\sqrt3~ and ~1+2\\sqrt3~ satisfy the distance condition.",
  ["~1-2\\sqrt3~","~{-1}+2\\sqrt3~","~1+2\\sqrt3~","~1+\\sqrt{20}~"]);

section("Find positions equally far from two sites",undefined,11,[17,20,22],
  "A point P is equidistant from A and B when ~PA=PB~. Both lengths are non-negative, so it is equivalent to compare their squares. The squared variable terms cancel and give a line, the perpendicular bisector of AB, when A and B are distinct.",
  ["A meeting point on a road","Let ~A(-1,1)~, ~B(3,3)~ and ~P(x,0)~. Equate ~(x+1)^2+1=(x-3)^2+9~. After cancelling ~x^2~ we have ~2x+2=-6x+18~, so ~x=2~. The squared distances are both 10."]);
ask("Compare without taking roots","For ~A(-4,2)~, ~B(2,2)~ and ~P(0,-1)~, find ~PA^2-PB^2~.",
  sites,start(0,1,-1),12,"Both vertical contributions are equal.",
  "The two squared distances are ~4^2+(-3)^2=25~ and ~(-2)^2+(-3)^2=13~.",
  "The difference is ~25-13=12~. Its positive sign indicates that B is nearer.");
ask("A vertical bisector","The sites are ~A(-4,2)~ and ~B(2,2)~. Find the x-coordinate of every point equally distant from the sites.",
  sites,start(-1,1,4),-1,"The sites share the same height. Locate the horizontal midpoint.",
  "Equal squared distances require ~(x+4)^2=(x-2)^2~ because the vertical terms cancel.",
  "Expand to get ~8x+16=-4x+4~, so ~x=-1~. Any y-coordinate works.");
ask("An equal-distance point on a path","A point ~P(x,4)~ is equally distant from ~A(-3,1)~ and ~B(1,3)~. Find x.",
  sites,start(-2,2,4),-2,"Square both distances, using the height of the path.",
  "Equate ~(x+3)^2+9=(x-1)^2+1~. The terms in ~x^2~ cancel.",
  "This leaves ~6x+18=-2x+2~, giving ~x=-2~. Both squared distances are 10.");
ask("Find the entire locus","Choose the equation of the points ~P(x,y)~ equally distant from ~A(-3,1)~ and ~B(1,3)~.",
  sites,start(-1,2,2),"~2x+y=0~","Keep both coordinates as variables.",
  "Set ~(x+3)^2+(y-1)^2=(x-1)^2+(y-3)^2~. Both quadratic terms cancel, as do the constants.",
  "Collecting gives ~8x+4y=0~, equivalent to ~2x+y=0~. The midpoint ~(-1,2)~ satisfies it.",
  ["~2x-y=0~","~2x+y=0~","~x+2y=3~","~2x+y=4~"]);
ask("Use a fixed input","A point ~(3,y)~ is equidistant from ~(-1,-2)~ and ~(3,2)~. Find y.",
  sites,start(3,3,-2),-2,"The second distance is entirely vertical.",
  "Equate ~16+(y+2)^2=(y-2)^2~. Expand to obtain ~20+4y=4-4y~.",
  "Hence ~8y=-16~, so ~y=-2~. Each actual distance is 4.");
ask("More than one possible point","For sites at ~(2,-3)~ and ~(2,5)~, select every listed point equidistant from the two sites.",
  sites,start(-3,4,1),"~(-3,1)~|~(2,1)~|~(5,1)~","The line joining the sites is vertical.",
  "The heights have midpoint ~(-3+5)/2=1~. The squared horizontal changes are the same for both sites.",
  "Every point on ~y=1~ works, including the three listed points with that height. Sharing only the original x-coordinate is insufficient.",
  ["~(-3,1)~","~(2,0)~","~(2,1)~","~(5,1)~"]);

section("Use the ends of a diameter",undefined,11,[23,24,25,27],
  "If AB is a diameter then the centre M is its midpoint. The radius is ~AB/2~, so ~r^2=AB^2/4~. Compare ~MP^2~ with ~r^2~ to test a point. If P is on the circle and distinct from both ends, the angle APB is a right angle.",
  ["A centre and a test point","A diameter has ends ~(-2,0)~ and ~(4,8)~. The midpoint is ~(1,4)~ and ~AB^2=6^2+8^2=100~, so ~r^2=25~. At ~P(5,1)~, ~MP^2=4^2+(-3)^2=25~. Thus P lies on the circle."]);
ask("Find the centre","A circle has diameter joining ~A(-3,-1)~ to ~B(3,5)~. Give the coordinates of its centre.",
  diam,start(0,1,2),[0,2],"Average the coordinates of the two endpoints.",
  "The first coordinate is ~(-3+3)/2=0~.",
  "The second is ~(-1+5)/2=2~. Hence the centre is ~(0,2)~.","ordered");
ask("A radius without rounding","The diameter endpoints are ~(-3,-1)~ and ~(3,5)~. Find the exact squared radius.",
  diam,start(-3,1,5),18,"Halving a length has a different effect on its square.",
  "The squared diameter is ~6^2+6^2=72~.",
  "Divide by 4 to get ~r^2=18~. The radius itself is ~3\\sqrt2~.");
ask("Check the boundary","The diameter endpoints are ~(-4,1)~ and ~(4,1)~. Select all listed points on the circle.",
  diam,start(0,2,5),"~(0,5)~|~(0,-3)~|~(4,1)~","Test squared distances from the centre, including any endpoint in the list.",
  "The centre is ~(0,1)~ and the radius is 4. A boundary point must satisfy ~x^2+(y-1)^2=16~.",
  "The three selected points each give 16. The remaining point ~(3,3)~ gives ~9+4=13~, inside the circle.",
  ["~(0,5)~","~(3,3)~","~(0,-3)~","~(4,1)~"]);
ask("Fractional centre","A diameter has endpoints ~(0,0)~ and ~(5,3)~. Enter the squared radius exactly.",
  diam,start(5,3,0),"17/2","Using the full squared diameter avoids rounding the midpoint.",
  "The squared diameter is ~5^2+3^2=34~.",
  "Therefore ~r^2=34/4=17/2~. The midpoint ~(5/2,3/2)~ gives the same result from either end.");
ask("A right angle from coordinates","For diameter ~AB~ with ~A(1,-2)~ and ~B(5,4)~, take ~P(1,4)~. Select every true statement.",
  diam,start(1,4,4),"P is on the circle|~AP^2+BP^2=AB^2~|Angle APB is 90°","Test the distance to the midpoint and the three sides of the triangle.",
  "The centre is ~(3,1)~ and ~r^2=52/4=13~. For P the squared distance is ~(-2)^2+3^2=13~.",
  "Also ~AP^2=36~, ~BP^2=16~ and ~AB^2=52~. Their equality confirms the right angle at P. The two shorter sides have different lengths.",
  ["P is on the circle","~AP=BP~","~AP^2+BP^2=AB^2~","Angle APB is 90°"]);

section("Exit check · choose the right calculation",undefined,7,[28,29,30],
  "Decide which object the question specifies. A segment length uses differences, a centre uses averages and a point test compares squared distances. Check both coordinates and return to the quantity requested.",
  ["Check a proposed endpoint","A segment starts at ~(-5,4)~ and has midpoint ~(0,1)~. The proposed endpoint ~(5,2)~ gives midpoint ~(0,3)~. Correcting the second coordinate gives ~2(1)-4=-2~, so the endpoint is ~(5,-2)~."]);
ask("Exit · an unknown endpoint","One end of a diameter is ~(2,3)~ and the centre is ~(-1,-2)~. Find the other end.",
  back,start(-1,4,-2),[-4,-7],"Use twice the centre minus the known end.",
  "The first coordinate is ~2(-1)-2=-4~.",
  "The second is ~2(-2)-3=-7~. Averaging ~(-4,-7)~ with ~(2,3)~ returns the centre.","ordered");
ask("Exit · two heights","The point ~(4,y)~ is 5 units from ~(1,-1)~. Give both possible values of y.",
  fixed,start(4,5,3),[-5,3],"The known horizontal separation is 3.",
  "Write ~3^2+(y+1)^2=25~, which reduces to ~(y+1)^2=16~.",
  "Hence ~y+1=\\pm4~, giving ~y=-5~ or ~y=3~. Try both heights in the lab.");
ask("Exit · classify a point","A circle has diameter from ~(0,0)~ to ~(5,3)~. Where does the point ~(4,2)~ lie?",
  diam,start(4,3,2),"Inside the circle","Compare the squared radius and the squared distance to the centre.",
  "The centre is ~(5/2,3/2)~ and the squared radius is ~17/2~.",
  "The point gives ~(3/2)^2+(1/2)^2=5/2~. Since ~5/2<17/2~, the point lies strictly inside.",
  ["On the circle","Inside the circle","Outside the circle","At the centre"]);

export const p1DistancesDeck=assemble(advancedLessons.find(l=>l.id==="p1Distances")!,groups,cards,{model:len,seed:start(1,1,4)},{
  hook:"Two routes can be equally long without sharing a midpoint. Where can a meeting point be placed so that neither traveller goes further?",
  objective:"Find exact lengths and midpoints, reconstruct endpoints and solve equidistance and diameter problems.",
  success:"I can explain why squares are enough for a distance comparison and why a squared radius is a quarter of a squared diameter.",
  codes:"9709 P1 · 1.3 Coordinate geometry · Distance and midpoint",
  homework:"Find the exact length and midpoint of the segment from ~(-4,2)~ to ~(2,6)~. Find all points ~(x,1)~ seven units from ~(3,5)~. A circle has diameter endpoints ~(-3,0)~ and ~(5,6)~. Decide whether ~(4,7)~ lies on it and justify your decision.",
  examples,notes:[
    ["Length","Square the horizontal and vertical changes separately before adding."],
    ["Midpoint","Average the corresponding coordinates. Reverse by doubling and subtracting."],
    ["Unknown coordinate","After isolating a square, check whether there are zero, one or two possible values."],
    ["Equidistance","Equality of squared lengths is sufficient because lengths are non-negative."],
    ["Diameter","Bisect the segment for the centre and quarter the squared length for the squared radius."]
  ]
});
