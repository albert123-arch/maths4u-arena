import {advancedLessons} from "./public-advanced-lessons";
import type {P1DirectionsModel} from "./public-p1-directions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1DirectionsModel>();
const pair="p1SlopePair",turn="p1QuarterStep",build="p1DirectionThrough",axis="p1AxisLines",bisect="p1SegmentBisector";
const start=(...v:number[])=>[...v,0];


section("Compare directions before solving",undefined,9,[1,3,5],
  "A translation keeps the run and rise of a line unchanged. Two lines with the same finite gradient have the same direction. Compare their intercepts to decide whether they are distinct. Lines with different finite gradients meet exactly once.",
  ["Two plans for the same track","Compare ~3x-2y=8~ with ~6x-4y=12~. The first has ~y=\\frac32x-4~ and the second ~y=\\frac32x-3~. The gradients agree but at every x the second track is one unit higher. They are distinct parallel lines."]);
const kinds=["Parallel and distinct","Coincident","Perpendicular","Intersect at an angle other than 90°"];
ask("Tracks on a map","How are ~y=2x+1~ and ~4x-2y=6~ related?",
  pair,start(-3,1,1),kinds[0],"Rearrange the second equation with y alone on the left.",
  "Divide ~-2y=6-4x~ by −2 to get ~y=2x-3~. Both gradients are 2.",
  "At ~x=0~ the heights are 1 and −3. The lines run in the same direction without touching.",kinds);
ask("One line or two?","Classify ~3y-2x=3~ and ~4x-6y=-6~.",
  pair,start(1,3,3),kinds[1],"Try scaling the whole first equation.",
  "Multiplying every term of ~3y-2x=3~ by −2 gives ~4x-6y=-6~.",
  "Every solution of one equation belongs to the other. The two drawings coincide.",kinds);
ask("Make the lines match","The line ~2y+x=2~ coincides with ~y=-\\frac12x+c~. Find c.",
  pair,start(1,2,2),1,"Read the first line at x equal to zero.",
  "Rearranging gives ~y=-\\frac12x+1~. The given gradient already agrees.",
  "For the entire line to coincide the intercepts must agree too. Hence ~c=1~.");
ask("Same height at one point","The lines ~y=2x+1~ and ~y=\\frac12x+1~ meet. Enter the coordinates of their intersection in x, y order.",
  pair,start(1,1,6),[0,1],"Compare the y-intercepts and the two gradients.",
  "Equating the expressions for y gives ~2x=\\frac12x~, so ~3x=0~.",
  "At ~x=0~ both equations give ~y=1~. The common point is ~(0,1)~.","ordered");
ask("A parameter in the direction","Choose k so that ~kx+2y=6~ is parallel to and distinct from ~3x+2y=2~.",
  pair,start(3,4,4),3,"Compare the coefficients of x after dividing both equations by 2 and isolating y.",
  "The gradients are ~-k/2~ and ~-3/2~. Equating them gives ~k=3~.",
  "The intercepts are 3 and 1. The parallel lines are indeed distinct.");

section("Prove the right-angle test",undefined,10,[6,7,9,10],
  "A step with run u and rise v turns through 90° anticlockwise to a step with run −v and rise u. For non-zero u and v the gradients are ~v/u~ and ~-u/v~. Their product is −1. Conversely a line of gradient ~-u/v~ runs in the turned direction, so the test works both ways.",
  ["Check a turn by Pythagoras","Turn the move from O to ~(3,4)~ into the move to ~(-4,3)~. Each has squared length 25. The squared distance between the tips is ~7^2+1^2=50=25+25~. By the converse of Pythagoras the angle at O is right. The gradients ~4/3~ and ~-3/4~ confirm it."]);
ask("Turn a step left","From the origin walk 3 right and 2 up. Rotate this move 90° anticlockwise about the origin. Enter the new run and rise in that order.",
  turn,start(2,3,0),[-2,3],"Right turns to up. Up turns to left.",
  "The 3 units to the right become 3 units up. The 2 units up become 2 units left.",
  "The turned move has horizontal change −2 and vertical change 3. Both moves have squared length 13.","ordered");
ask("Turn a falling line","A line has run 2 and rise −3. Find the gradient of any perpendicular line.",
  turn,start(-3,2,0),"2/3","Rotate the step before taking the ratio.",
  "An anticlockwise quarter turn changes ~(2,-3)~ to ~(3,2)~. This gives a gradient of ~2/3~.",
  "As a check, ~(-3/2)(2/3)=-1~. Reversing the direction of the new step gives the same gradient.");
ask("Two ways to turn","Which moves are quarter turns of the move ~(4,1)~ about the origin? Select every valid move.",
  turn,start(1,4,1),"~(-1,4)~|~(1,-4)~","Allow both senses of rotation but keep the length fixed.",
  "An anticlockwise turn sends ~(4,1)~ to ~(-1,4)~ and a clockwise turn sends it to ~(1,-4)~.",
  "The move ~(1,4)~ has the wrong sign. The move ~(-2,8)~ is in a suitable direction but has twice the required length.",
  ["~(-1,4)~","~(1,4)~","~(1,-4)~","~(-2,8)~"]);
ask("Which proof is complete?","For non-zero u and v, which argument proves the line through O and ~(u,v)~ is perpendicular to the line through O and ~(-v,u)~?",
  turn,start(-2,3,0),"The squared gap between the tips is twice the common squared length.",
  "Use the converse of Pythagoras. O denotes the origin.",
  "Both squared lengths from O equal ~u^2+v^2~. The squared gap is ~(u+v)^2+(v-u)^2=2(u^2+v^2)~.",
  "The gap squared is the sum of the other two squared lengths. This proves the right angle. Equal lengths alone do not fix the angle.",
  ["Both moves have equal length.","The gradients have opposite signs.","The squared gap between the tips is twice the common squared length.","Each tip lies away from the axes."]);
ask("Catch a sign error","Which gradients give a line perpendicular to ~y=-2x+1~? Select every correct expression.",
  pair,start(2,5,6),"~1/2~|~(-3)/(-6)~","The product of the two gradients must be −1.",
  "Solve ~-2m=-1~ to get ~m=1/2~. A positive gradient is required.",
  "The ratio ~(-3)/(-6)~ also equals ~1/2~. Using ~-1/2~ would give a product of 1, and 2 gives −4.",
  ["~-1/2~","~1/2~","~2~","~(-3)/(-6)~"]);

section("Construct a new line through a point",undefined,12,[11,12,14,16],
  "Find the required direction first. For a finite target gradient m, use ~y-y_P=m(x-x_P)~. Check the point and the direction separately. A point alone lies on infinitely many lines.",
  ["A support through a bolt","Find the line through ~(4,-1)~ perpendicular to ~x+3y=7~. The original gradient is ~-1/3~, so the target gradient is 3. From ~y+1=3(x-4)~ get ~y=3x-13~. At ~x=4~ this gives −1, and ~3(-1/3)=-1~."]);
ask("A translated route","Find the intercept c if ~y=mx+c~ passes through ~(2,-3)~ and is parallel to ~2x-3y=1~.",
  build,start(2,1,-3,0),"-13/3","The gradient is unchanged. Substitute the given point after finding m.",
  "The reference line is ~y=\\frac23x-\\frac13~, so ~m=2/3~. The point gives ~-3=4/3+c~.",
  "Subtract ~4/3~ to obtain ~c=-13/3~. This differs from the original intercept.");
ask("A right-angle crossing","A line passes through ~(-2,3)~ perpendicular to ~2x+y=4~. Enter its gradient and y-intercept in that order.",
  build,start(-2,2,3,1),["1/2",4],"Read the gradient of the reference line before taking the negative reciprocal.",
  "The original gradient is −2. The new gradient must be ~1/2~. Through the point, ~y-3=\\frac12(x+2)~.",
  "Expand to ~y=\\frac12x+4~. Substituting −2 gives 3 as required.","ordered");
ask("Two forms of an equation","Which equations describe the line through ~(1,-2)~ perpendicular to ~2x-3y=1~? Select every correct form.",
  build,start(1,1,-2,1),"~3x+2y=-1~|~y+2=-\\frac32(x-1)~","Compare the gradient and then test the point.",
  "The given gradient ~2/3~ requires ~-3/2~. Through ~(1,-2)~ this gives ~y+2=-\\frac32(x-1)~.",
  "Multiply by 2 and rearrange to obtain ~3x+2y=-1~. Changing the constant loses the point. Keeping the old gradient loses the right angle.",
  ["~3x+2y=-1~","~3x+2y=1~","~y+2=-\\frac32(x-1)~","~y+2=\\frac23(x-1)~"]);
ask("A height on a normal","The normal to a straight line means a perpendicular line. The normal to ~3x+2y=2~ through ~(-3,2)~ meets ~x=6~ at height h. Find h.",
  build,start(-3,5,2,1),8,"Work with the change in x from the starting point.",
  "The original gradient is ~-3/2~, so the normal has gradient ~2/3~. The run is ~6-(-3)=9~.",
  "The rise is ~9(2/3)=6~. Add this to the initial height 2 to obtain ~h=8~.");
ask("Check the proposed line","A student wants a line through ~(1,2)~ parallel to ~2x+y=4~ and different from it. How many such lines exist?",
  build,start(1,2,2,0),0,"Check whether the given point is on the original line.",
  "The point satisfies ~2(1)+2=4~. A line with the same direction through that point must satisfy ~y-2=-2(x-1)~.",
  "This simplifies to ~2x+y=4~ again. There are no distinct parallel lines through the point.");
ask("Find the foot of a perpendicular","Drop a perpendicular from ~P(-3,1)~ to ~y=x~. Find the foot, giving x then y.",
  build,start(-3,6,1,1),[-1,-1],"Find the line through P of gradient −1. Then solve for its intersection with the original line.",
  "The perpendicular satisfies ~y-1=-(x+3)~, so ~y=-x-2~.",
  "With ~y=x~, this gives ~2x=-2~. Hence the foot is ~(-1,-1)~, on both lines.","ordered");

section("Handle horizontal and vertical lines",undefined,9,[17,19,21],
  "A horizontal line fixes y and has gradient zero. A vertical line fixes x and has no finite gradient because its run is zero. Each is perpendicular to the other. A quarter turn still works when the product rule cannot be written.",
  ["A gate on a boundary","The boundary ~x=-5~ is vertical. The shortest path to it from ~(2,3)~ is horizontal, with equation ~y=3~. Its foot is ~(-5,3)~ and its length is ~|2-(-5)|=7~. Dividing by a zero gradient is unnecessary."]);
ask("Cross a vertical fence","Which line through ~(-3,4)~ is perpendicular to ~x=2~?",
  axis,start(4,1,0),"~y=4~","A perpendicular to a vertical line must be horizontal.",
  "Every point of a horizontal line has the same y-coordinate. The point ~(-3,4)~ fixes this coordinate at 4.",
  "The equation is ~y=4~. Its crossing with the fence is ~(2,4)~.",
  ["~x=-3~","~y=-3~","~x=4~","~y=4~"]);
ask("Construct a vertical normal","A line ~x=k~ is perpendicular to ~y=-1~ and passes through ~(5,3)~. Find k.",
  axis,start(5,2,1),5,"Which coordinate is fixed on the normal?",
  "A perpendicular to ~y=-1~ is vertical. It keeps its x-coordinate fixed.",
  "At ~(5,3)~ the x-coordinate is 5, so the line is ~x=5~ and ~k=5~.");
ask("Zero or undefined?","Select every true statement about ~x=-3~ and ~y=0~.",
  axis,start(0,3,0),"They meet at a right angle.|Only the horizontal line has gradient zero.|Their intersection is ~(-3,0)~.",
  "Use the fixed coordinates. Think about the run for each direction.",
  "The first line has zero run, so its gradient is undefined. The second has zero rise and non-zero run, giving gradient 0.",
  "The lines are vertical and horizontal and meet at ~(-3,0)~. A product of two finite gradients cannot be formed here.",
  ["They meet at a right angle.","Only the horizontal line has gradient zero.","Their gradient product equals −1.","Their intersection is ~(-3,0)~."]);
ask("Read a separation","Two parallel rails follow ~y=4~ and ~y=-5~. Find their perpendicular separation.",
  axis,start(-5,4,0),9,"Move along any vertical line between the two rails.",
  "A vertical line meets both rails at right angles. Its endpoints have equal x-coordinates.",
  "The change in height has magnitude ~|4-(-5)|=9~. This is the perpendicular distance.");
ask("An exceptional parameter","For which k is ~x+ky=3~ perpendicular to ~y=-1~?",
  axis,start(3,2,1),0,"For a vertical line the equation must fix x independently of y.",
  "The line ~y=-1~ is horizontal. Its perpendicular must be vertical, so the term in y must vanish.",
  "Setting ~k=0~ gives ~x=3~. Rearranging for y by dividing by k at the start would miss this case.");

section("Build a perpendicular bisector",undefined,13,[22,23,25,27],
  "For distinct points A and B, the perpendicular bisector passes through their midpoint and is perpendicular to AB. A point P on it gives two right triangles with a shared side and equal half-bases, so ~PA=PB~. Conversely, equal squared distances give this same line.",
  ["An equal-distance boundary","Take ~A(-2,-1)~ and ~B(4,1)~. Their midpoint is ~(1,0)~ and the gradient of AB is ~1/3~. The bisector is ~y=-3(x-1)~. Check by expanding ~(x+2)^2+(y+1)^2=(x-4)^2+(y-1)^2~. Cancelling the squares gives ~12x+4y=12~, the same line."]);
ask("Place the midpoint","A segment joins ~A(-4,1)~ to ~B(2,-3)~. Enter the x- and y-coordinates of the point where its perpendicular bisector crosses AB.",
  bisect,start(2,1,-3),[-1,-1],"A bisector divides a segment into two equal parts.",
  "Average the x-coordinates to obtain ~(-4+2)/2=-1~. The average height is ~(1-3)/2=-1~.",
  "The point ~(-1,-1)~ is reached by taking half of the move ~(6,-4)~ from A.","ordered");
ask("Impose both conditions","Find the gradient and then the y-intercept of the perpendicular bisector of the segment from ~(-4,1)~ to ~(2,-3)~.",
  bisect,start(2,1,-3),["3/2","1/2"],"Use the midpoint and the negative reciprocal of the segment gradient.",
  "The gradient of AB is ~-4/6=-2/3~. The required line has gradient ~3/2~ through ~(-1,-1)~.",
  "From ~y+1=\\frac32(x+1)~ obtain ~y=\\frac32x+\\frac12~. Its gradient product with AB is −1.","ordered");
ask("Bisect a level segment","The points ~(-1,-2)~ and ~(4,-2)~ are equally far from every point on ~x=h~. Find h.",
  bisect,start(4,2,-2),"3/2","A horizontal segment has a vertical perpendicular bisector.",
  "The midpoint has x-coordinate ~(-1+4)/2=3/2~. The vertical line through it has fixed x-coordinate.",
  "Hence ~h=3/2~. On this line both horizontal gaps are ~5/2~ and the vertical gaps match.");
ask("A meeting point on a road","The road ~y=1~ must contain a meeting point equidistant from ~A(-1,-2)~ and ~B(3,4)~. Find its x-coordinate.",
  bisect,start(3,2,4),1,"Check the midpoint first. Then decide if there could be a second point on the road.",
  "The midpoint is ~(1,1)~. The segment gradient is ~6/4=3/2~, so the bisector satisfies ~y-1=-\\frac23(x-1)~.",
  "Put ~y=1~ to get ~0=-\\frac23(x-1)~. The unique meeting point has ~x=1~.");
ask("Check by expanding squares","For ~A(2,3)~ and ~B(2,-4)~, select every condition on ~P(x,y)~ equivalent to ~PA=PB~.",
  bisect,start(2,3,-4),"~y=-1/2~|~(y-3)^2=(y+4)^2~",
  "The horizontal terms in the squared distances are identical.",
  "Cancel ~(x-2)^2~ from both squared distances. Then ~(y-3)^2=(y+4)^2~ gives ~-6y+9=8y+16~.",
  "Solving ~-14y=7~ gives ~y=-1/2~. The coordinate x is free. The equation ~x=2~ describes the line AB.",
  ["~x=2~","~y=-1/2~","~(y-3)^2=(y+4)^2~","~y=1/2~"]);
ask("Locate the centre on an axis","A circle passes through ~O(0,0)~ and ~B(4,2)~. Its centre lies on the y-axis. Find its y-coordinate.",
  bisect,start(4,4,2),5,"The centre is equidistant from O and B, so locate it on the perpendicular bisector.",
  "The midpoint of OB is ~(2,1)~ and its gradient is ~1/2~. The perpendicular bisector is ~y-1=-2(x-2)~.",
  "At ~x=0~ the equation gives ~y=5~. The squared distances are ~5^2=25~ and ~4^2+3^2=25~.");

section("Exit check",undefined,7,[28,29,30],
  "Check the direction, the position and any exceptional case. For a bisector you can verify the result independently by comparing squared distances.",
  ["Test a proposed bisector","Is ~y=-x+4~ the perpendicular bisector of the segment from ~(0,0)~ to ~(2,2)~? The gradients multiply to −1. But the midpoint ~(1,1)~ gives ~1+1=2~, not 4. The correct line is ~y=-x+2~."]);
ask("Rebuild a line","Through ~(3,-1)~ draw the perpendicular to ~3x+2y=2~. Give its gradient and then its y-intercept.",
  build,start(3,5,-1,1),["2/3",-3],"Use the negative reciprocal, then substitute the point.",
  "The given gradient is ~-3/2~. The perpendicular has gradient ~2/3~ and equation ~y+1=\\frac23(x-3)~.",
  "Expand to get ~y=\\frac23x-3~. The intercept is −3 and ~x=3~ returns −1.","ordered");
ask("A line through a given point","Select the equation of the perpendicular bisector of the segment with endpoints ~(-4,1)~ and ~(-4,-3)~.",
  bisect,start(-4,1,-3),"~y=-1~","A vertical segment requires a horizontal bisector through its midpoint.",
  "The midpoint is ~(-4,(1-3)/2)=(-4,-1)~. The original line is vertical.",
  "The horizontal line through that midpoint fixes the height at −1. Hence ~y=-1~.",
  ["~x=-4~","~x=-1~","~y=-1~","~y=1~"]);
ask("A second constraint","The point ~(x,3)~ is equidistant from ~(-1,-2)~ and ~(3,0)~. Find x.",
  bisect,start(3,2,0),-1,"Use the perpendicular bisector and impose the height 3.",
  "The midpoint is ~(1,-1)~ and the segment gradient is ~1/2~. The bisector is ~y+1=-2(x-1)~.",
  "Substitute ~y=3~ to obtain ~4=-2(x-1)~, so ~x=-1~. The squared distances are 25 and ~4^2+3^2=25~.");

export const p1DirectionsDeck=assemble(advancedLessons.find(l=>l.id==="p1Directions")!,groups,cards,{model:pair,seed:start(-3,1,1)},{
  hook:"Two surveyors mark a crossing. How can you certify a right angle from coordinates, even if one track runs due north?",
  objective:"Prove the gradient test, construct parallel and perpendicular lines and locate points using perpendicular bisectors.",
  success:"I can test a direction and a point separately, handle a vertical line and verify a bisector using equal distances.",
  codes:"9709 P1 · 1.3 Coordinate geometry · Parallel and perpendicular lines",
  homework:"Find a line through ~(3,2)~ parallel to ~5x+2y=4~. Give the perpendicular to ~x=7~ through ~(-1,6)~. A point on the x-axis is equidistant from ~(1,3)~ and ~(5,1)~. Find it and check both distances.",
  examples,notes:[
    ["Parallel","Equal finite gradients give the same direction. Compare intercepts to rule out coincidence."],
    ["Perpendicular","A quarter turn changes (run, rise) to (−rise, run). For non-zero finite gradients the product is −1."],
    ["Through a point","Choose the direction before using the point to find the constant."],
    ["Exceptional lines","A vertical and a horizontal line are perpendicular. Read their fixed coordinates."],
    ["Bisector","Use the midpoint and perpendicular direction. Check by equating squared distances."]
  ]
});
