import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-straight-line-graphs";

section("One coordinate stays fixed",reader,9,[1,2,4,5,6],"Read the fixed coordinate and trace which way the other one can move.",
  ["Moving along a line","The points ~(2,-3)~, ~(2,0)~ and ~(2,5)~ have the same x-coordinate. They lie on ~x=2~, a vertical line parallel to the y-axis."]);
ask("Follow the fixed value","A point travels along ~x=-3~. At heights −2, 0 and 4 give the three x-coordinates in order.","lnAxis",[1,-3,-2],[-3,-3,-3],
  "Move only the free coordinate.","The height is the y-coordinate.","The x-coordinate stays at −3 throughout.","ordered");
ask("Name the horizontal line","A line passes through ~(2,-4)~ and ~(-5,-4)~. Choose its equation.","lnAxis",[0,-4,2],"y = −4",
  "Find what stays the same.","The second coordinate is −4 in both pairs.","This fixes y at −4 and allows x to vary.",["x = −4","y = −4","x = 2","y = −5"]);
ask("A vertical fence","Which points are on ~x=5~?","lnAxis",[1,5,0],"(5, −1)|(5, 0)|(5, 4)",
  "Check the first coordinate.","Any height is possible when x is 5.","A point with 5 only in second place may be elsewhere.",["(5, −1)","(−1, 5)","(5, 0)","(5, 4)"]);
ask("Axis or parallel?","Choose every description of ~y=3~.","lnAxis",[0,3,-2],"Horizontal|Three units above the x-axis|Parallel to the x-axis",
  "Try points (0, 3) and (2, 3).","The height never changes, so the line is horizontal.","It runs three units above the x-axis.",["Horizontal","Parallel to the y-axis","Three units above the x-axis","Parallel to the x-axis"]);
ask("Where do they meet?","A vertical line has equation ~x=-5~ and a horizontal line has equation ~y=2~. Give the coordinates of their intersection.","lnAxis",[1,-5,2],[-5,2],
  "Use both restrictions.","The first coordinate must be −5.","The second must be 2. The point is ~(-5,2)~.","ordered");
ask("Cross the vertical axis","The line ~y=-6~ crosses the y-axis. Give the coordinates of this crossing and its distance from the origin.","lnAxis",[0,-6,0],[0,-6,6],
  "On the y-axis, x is zero.","The crossing is ~(0,-6)~.","The distance is six units down from zero.","ordered");

section("From a centre to four sides",reader,8,[7,9,10,11],"Use half a side to find each boundary of an axis-aligned square.",
  ["Half a side","A square centred at (1, 0) with sides parallel to the axes and side 4 extends two units in each direction. Its vertical sides lie on ~x=-1~ and ~x=3~."]);
ask("Find the left edge","A square with sides parallel to the axes has centre (2, 1) and side 6. Which line contains its left edge?","s7SquareCentre",[2,1,3,0],"x = −1",
  "Move left by half the side.","The half side is 3.","Subtract 3 from 2 to get ~x=-1~.",["x = −4","x = −1","y = −2","x = 5"]);
ask("Find the upper edge","An axis-aligned square has centre (−1, −2) and side 4. Name its upper boundary.","s7SquareCentre",[-1,-2,2,0],"y = 0",
  "Move up from the centre.","The upper height is ~-2+2=0~.","That boundary lies on the x-axis, whose equation is ~y=0~.",["x = 0","y = 0","y = −4","x = 1"]);
ask("Both vertical sides","Select the vertical boundaries of an axis-aligned square with centre (−2, 3) and side 4.","s7SquareCentre",[-2,3,2,0],"x = −4|x = 0",
  "Change the first coordinate by two either way.","The two x-values are ~-2-2=-4~ and ~-2+2=0~.","Each fixed x gives a vertical side.",["x = −4","y = 1","x = 0","y = 5"]);
ask("Centre between two lines","The vertical sides of an axis-aligned square are on ~x=-5~ and ~x=1~. Which statements follow?","s7SquareCentre",[-2,0,3,0],"The side is 6|The centre has x = −2",
  "Find the gap and its midpoint.","Subtract −5 from 1 to get six units.","Halfway from −5 to 1 is −2. The height of the centre is still unknown.",["The side is 6","The centre has x = −2","The centre must be (−2, 0)","The side is 3"]);
ask("Translate the square","An axis-aligned square of side 2 has centre (0, 1). It moves two units right. Choose all boundary equations after the move.","s7SquareCentre",[0,1,1,0],"x = 1|x = 3|y = 0|y = 2",
  "Move the centre first.","The centre becomes (2, 1). The half side remains one.","The vertical boundaries use 1 and 3. The horizontal boundaries use 0 and 2.",["x = 1","x = −1","x = 3","y = 0","y = 2"]);

section("Axes and intercepts",reader,8,[12,13,15,17],"Distinguish the axes from nearby parallel lines.",
  ["An axis is also a line","Moving along the x-axis changes x while y stays zero. Its equation is ~y=0~. The other axis has equation ~x=0~."]);
ask("Zero first coordinate","All points on a line have first coordinate zero. Select both correct names for it.","lnAxis",[1,0,4],"The y-axis|x = 0",
  "Trace points (0, 1) and (0, −2).","Both are vertically above or below the origin.","The vertical axis is the y-axis, with equation ~x=0~.",["The y-axis","y = 0","x = 0","The x-axis"]);
ask("Between two posts","Two vertical lines are ~x=-4~ and ~x=3~. Give their horizontal separation and the x-coordinate halfway between them.","lnAxis",[1,-4,1],[7,-.5],
  "Measure across zero.","The separation is ~3-(-4)=7~.","Halfway is 3.5 units right of −4, giving −0.5.","ordered");
ask("A negative height","Which equation describes a line parallel to the x-axis and two units below it?","lnAxis",[0,-2,3],"y = −2",
  "Below means a negative height.","The height must stay at −2.","The equation is ~y=-2~.",["x = −2","y = 2","y = −2","x = 2"]);
ask("Shift a vertical line","The line ~x=2~ moves seven units left. Give the new fixed coordinate and the distance of the new line from the y-axis.","lnAxis",[1,2,3],[-5,5],
  "Subtract the movement from x.","The new coordinate is ~2-7=-5~.","Its distance from x equal to zero is 5.","ordered");
ask("A new crossing","The line ~y=-3~ moves up eight units. Give the new height, then the x and y of the point where it meets ~x=-1~.","lnAxis",[0,-3,-1],[5,-1,5],
  "Add eight to the height.","The new line is ~y=5~.","The other line fixes x at −1, giving ~(-1,5)~.","ordered");
ask("Spot the false description","Select the one incorrect statement about ~x=-2~.","lnAxis",[1,-2,1],"It is horizontal",
  "Slide the free coordinate.","The point moves up or down at a fixed x of −2.","The line is vertical, so calling it horizontal is false.",["It is vertical","It is horizontal","It meets the x-axis at (−2, 0)","It is parallel to the y-axis"]);

section("Corners and perpendiculars",reader,12,[18,19,20,22,24,26],"Find vertices by pairing one vertical boundary with one horizontal boundary.",
  ["A right angle","A vertical and a horizontal line meet at a right angle. The perpendicular distance from (2, 3) to ~y=-1~ is the vertical gap of four units."]);
ask("Four corners","A rectangle is bounded by ~x=-3~, ~x=4~, ~y=-2~ and ~y=5~. Select all its corners.","s7GridBox",[-3,4,-2,5,0],"(−3, −2)|(4, 5)|(−3, 5)|(4, −2)",
  "Combine each fixed x with each fixed y.","There are two choices of x and two choices of y.","This gives four corners. The pair (5, 4) reverses the top right coordinates.",["(−3, −2)","(4, 5)","(5, 4)","(−3, 5)","(4, −2)"]);
ask("Opposite corners","An axis-aligned rectangle has opposite corners (−5, 4) and (2, −1). Give the lower left coordinates, then the upper right coordinates.","s7GridBox",[-5,2,-1,4,0],[-5,-1,2,4],
  "Pair the smaller coordinates together.","Left means −5 and bottom means −1.","Right means 2 and top means 4.","ordered");
ask("Four possible squares","An axis-aligned square has a corner at (0, 0) and side 4. Which points could be its centre?","s7SquareCentre",[2,2,2,0],"(2, 2)|(−2, 2)|(2, −2)|(−2, −2)",
  "Move half a side in both directions.","The horizontal and vertical moves each have size two.","Either sign is allowed independently, giving four centres.",["(2, 2)","(−2, 2)","(4, 4)","(2, −2)","(−2, −2)"]);
ask("Choose the line through P","Which horizontal line passes through (−4, 1)?","lnAxis",[0,1,-4],"y = 1",
  "Fix the height of P.","The second coordinate is 1.","Every point on the line has ~y=1~.",["x = −4","y = −4","x = 1","y = 1"]);
ask("A parallel through Q","Through (3, −5) draw a line parallel to ~x=-1~. What is its equation?","lnAxis",[1,3,-5],"x = 3",
  "The original line is vertical.","A parallel line is also vertical.","Through Q it must keep x at 3.",["x = 3","y = −5","x = −1","y = 3"]);
ask("Two possible parallels","Which lines are exactly three units from and parallel to ~y=1~?","s7GridBox",[-2,2,-2,4,0],"y = −2|y = 4",
  "Move up or down.","The heights are ~1-3=-2~ and ~1+3=4~.","Both equations must fix y.",["x = −2","y = −2","y = 4","y = 3"]);
ask("Turn through a right angle","Choose the line through (−2, 4) perpendicular to ~y=-3~.","lnAxis",[1,-2,4],"x = −2",
  "Start from a horizontal line.","A perpendicular must be vertical.","Through the given point it has equation ~x=-2~.",["x = −2","y = 4","y = −2","x = 4"]);
ask("Draw both lines","Through (5, −3) draw a parallel and a perpendicular to ~x=1~. Enter the fixed x for the parallel, then the fixed y for the perpendicular.","lnAxis",[1,5,-3],[5,-3],
  "The parallel is vertical.","It keeps x at 5.","The horizontal perpendicular keeps y at −3.","ordered");
ask("Shortest path","From (−4, 5) drop a perpendicular to ~y=-2~. Enter the foot’s coordinates and the length of the perpendicular.","lnAxis",[0,-2,-4],[-4,-2,7],
  "The shortest path is vertical.","Keep x at −4 and change y to −2.","The distance is ~5-(-2)=7~ units.","ordered");

section("Lengths and areas",reader,10,[27,29,31,33,35],"Use differences of coordinates to measure sides and calculate area.",
  ["Crossing zero","From −3 to 5 there are eight units. A rectangle of this width and height 4 has area 32 square units."]);
ask("Which side is left?","A rectangle has vertical boundaries ~x=1~ and ~x=-6~. Name its left boundary.","s7GridBox",[-6,1,0,4,0],"x = −6",
  "Compare the x-values.","The smaller value is −6.","The left edge lies on ~x=-6~.",["x = 1","x = −6","y = −6"]);
ask("Which side is lower?","Between ~y=-1~ and ~y=-5~, which line is lower?","lnAxis",[0,-5,1],"y = −5",
  "Compare negative heights.","Negative five is less than negative one.","The lower line has height −5.",["y = −1","y = −5","x = −5"]);
ask("A side on an axis","The top of a rectangle lies on the x-axis. Which equation describes its top?","s7GridBox",[-3,1,-4,0,0],"y = 0",
  "Name the height.","On the x-axis the height is zero.","The equation is ~y=0~.",["x = 0","y = 0","x = 1"]);
ask("Two vertical boundaries","Which pair of lines bounds a vertical strip of width 6?","s7GridBox",[-2,4,0,3,0],"x = −2 and x = 4",
  "Select two fixed x-values.","The difference must be six.","From −2 to 4 is six units.",["x = −2 and x = 4","y = −2 and y = 4","x = 2 and x = 4"]);
ask("Area across both axes","A rectangle has sides on ~x=-4~, ~x=5~, ~y=-2~ and ~y=3~. Give width, height and area.","s7GridBox",[-4,5,-2,3,0],[9,5,45],
  "Measure each gap.","Width is 9 and height is 5.","The product is 45 square units.","ordered");
ask("A square test","Which boundaries enclose a square?","s7GridBox",[-3,2,0,5,0],"x = −3, 2 and y = 0, 5",
  "Compare the two spans.","The first pair of x-values gives width 5.","Only heights 0 and 5 give the same gap among the options.",["x = −3, 2 and y = 0, 5","x = −3, 2 and y = 1, 5","x = 0, 2 and y = 0, 5"]);
ask("Double the width","A rectangle extends from ~x=-2~ to ~x=1~. Keep its left edge and height fixed. Where should the right edge go to double the area?","s7GridBox",[-2,1,-1,3,0],"x = 4",
  "Double the original width.","Three units become six.","Start at −2 and add six to reach 4.",["x = 2","x = 4","x = 6"]);
ask("A flat rectangle?","The proposed sides are ~x=2~, ~x=2~, ~y=-4~ and ~y=5~. What goes wrong?","s7GridBox",[2,2,-4,5,0],"The width is zero",
  "Count distinct vertical lines.","The two vertical sides coincide.","There is no width and no enclosed area.",["The width is zero","The height is zero","The area is 18"]);
ask("Choose a top edge","A rectangle of area 28 has vertical edges at −2 and 5 and bottom edge ~y=-3~. Name the top edge.","s7GridBox",[-2,5,-3,1,0],"y = 1",
  "Divide area by width.","The width is seven so the height is four.","Add four to −3 to get 1.",["y = 4","y = 1","y = −7"]);

section("Check a position",reader,8,[36,38,40,42],"Test both coordinates and use the midpoint to recover a centre.",
  ["Inside a box","For a point strictly inside, its x lies between the two vertical boundaries and its y between the two horizontal ones. A point on an edge satisfies an equality."]);
ask("Horizontal clearances","A point at (1, 2) lies between ~x=-5~ and ~x=4~. Give its distances to the left and right edges respectively.","s7GridBox",[-5,4,-1,4,0],[6,3],
  "Compare x-values.","The left gap is ~1-(-5)=6~.","The right gap is ~4-1=3~.","ordered");
ask("Vertical clearances","A point (2, −1) is between heights −4 and 6. Give the distances to the bottom and top.","s7GridBox",[0,5,-4,6,0],[3,7],
  "Use the second coordinate.","From −4 to −1 is three.","From −1 to 6 is seven.","ordered");
ask("Just outside","A box runs from −3 to 3 in x and from −2 to 5 in y. From (5, 1) move horizontally to its nearest edge. Give the new coordinates and distance moved.","s7GridBox",[-3,3,-2,5,0],[3,1,2],
  "The height is already within the range.","The nearest vertical edge fixes x at 3.","Move two left to (3, 1).","ordered");
ask("Find the midpoint","A rectangle has opposite corners (−4, −3) and (2, 5). Give the coordinates of its centre.","s7GridBox",[-4,2,-3,5,0],[-1,1],
  "Average each pair of like coordinates.","The x-coordinate is ~(-4+2)/2=-1~.","The y-coordinate is ~(-3+5)/2=1~.","ordered");
ask("Recover the boundaries","An axis-aligned square has centre (1, −2) and side 6. Give the left and right x-values, then the lower and upper y-values.","s7SquareCentre",[1,-2,3,0],[-2,4,-5,1],
  "Travel three units each way.","The x-values are ~1-3=-2~ and ~1+3=4~.","The y-values are ~-2-3=-5~ and ~-2+3=1~.","ordered");
ask("Opposite a corner","A square has centre (−1, 2) and a corner at (1, 4). Find the opposite corner.","s7SquareCentre",[-1,2,2,0],"(−3, 0)",
  "Move from the corner to the centre twice in the same direction.","The first move is two left and two down.","Repeat from the centre to get (−3, 0).",["(−3, 0)","(−3, 4)","(1, 0)"]);
ask("One boundary known","An axis-aligned square has centre (2, −1) and right edge ~x=5~. Which claims are true?","s7SquareCentre",[2,-1,3,0],"The side is 6|The bottom edge is y = −4|The area is 36",
  "The half side is three.","The side is six and the bottom is three below −1.","Squaring six gives area 36. The left edge is at −1.",["The side is 6","The bottom edge is y = −4","The area is 36","The left edge is x = −3"]);

section("Independent check",reader,5,[43,44,45],"Name a line, read a crossing and use a centre.");
ask("Exit · name the line","Which equation describes the line through (−3, 5) and (−3, −1)?","lnAxis",[1,-3,5],"x = −3",
  "Find the repeated coordinate.","Both points have x equal to −3.","The line is vertical, with equation ~x=-3~.",["x = −3","y = −3","y = 5"]);
ask("Exit · perpendicular path","A perpendicular from (4, −2) meets ~x=-1~. Give the meeting coordinates and the distance travelled.","lnAxis",[1,-1,-2],[-1,-2,5],
  "Travel horizontally.","The height stays at −2 while x becomes −1.","The gap is ~4-(-1)=5~ units.","ordered");
ask("Exit · square area","A square with sides parallel to the axes has centre (−2, 1) and upper boundary ~y=3~. Give its half side, side length and area.","s7SquareCentre",[-2,1,2,0],[2,4,16],
  "Measure from the centre to the top.","The distance is two, so the side is four.","The area is sixteen square units.","ordered");

export const axisParallelsDeck=assemble(lowerLessons[55],groups,cards,{model:"s7SquareCentre",seed:[1,-1,2,0]},{
  hook:"If every point has the same x-coordinate, can you still move along the line? Try changing the other coordinate.",
  objective:"Recognise lines parallel to the axes and use their equations to locate corners, measure gaps and find centres.",
  success:"I can explain which coordinate stays fixed, identify both axes and use four boundary equations to describe a rectangle.",
  codes:"7As.06",
  homework:"Choose an axis-aligned square with its centre away from the origin. Write the four side equations and ask a partner to recover the corners, centre and area. Then translate it two units up and explain which equations change.",
  examples,notes:[
    ["Vertical","The equation ~x=a~ fixes the horizontal position. The height can vary."],
    ["Horizontal","The equation ~y=b~ fixes the height. The horizontal position can vary."],
    ["Axes","The x-axis has equation ~y=0~ and the y-axis has equation ~x=0~."],
    ["Crossing","A vertical line and a horizontal line are perpendicular. Combine their fixed coordinates to locate the intersection."],
    ["Area","Use differences of coordinates to measure the width and height. Multiply the two lengths."],
    ["Centre","Average opposite coordinates separately. For an axis-aligned square, each side lies half a side length from the centre."]
  ]
});
