import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-scales-coordinates",tiles="lower-0862-s7-shapes-lines";

section("Find the shared coordinate",reader,8,[1,2,4,6],"Spot the fixed coordinate. Name the values that determine the distance before doing any subtraction.",
  ["Along a shelf","The labels ~(2,7)~ and ~(9,7)~ have the same vertical coordinate. Travel horizontally from 2 to 9. The distance is ~9-2=7~ units. Moving both labels to a higher shelf leaves that distance unchanged."]);
ask("Along a rail","A is ~(3,5)~ and B is ~(11,5)~. Give the shared coordinate value, then the distance AB in units.","s7Aligned",[3,11,5,0,0,0],[5,8],
  "Look for the number that appears in the same position twice.","Both second coordinates are 5. The segment is horizontal.","The changing values are 3 and 11. Their difference is 8.","ordered");
ask("A vertical rope","The endpoints of a rope are ~(6,2)~ and ~(6,13)~. Give the shared coordinate value and the rope length in units.","s7Aligned",[2,13,6,1,0,0],[6,11],
  "The first coordinate is fixed.","Both points lie on the line ~x=6~.","Compare 2 and 13 to get a vertical length of 11.","ordered");
ask("On the horizontal axis","P is ~(4,0)~ and Q is ~(17,0)~. Give the shorter distance from the origin to either point, then the distance PQ.","s7Aligned",[4,17,0,0,0,0],[4,13],
  "The origin has both coordinates zero.","P is four units from the origin. Q is seventeen units away.","The gap between the points is ~17-4=13~ units.","ordered");
ask("Read downwards","A lift travels from ~(2,15)~ to ~(2,6)~. Give the signed change in height and the distance travelled, in order.","s7Aligned",[15,6,2,1,0,0],[-9,9],
  "A fall has negative change but positive length.","The change in height is ~6-15=-9~.","The lift travels nine units down, a distance of 9.","ordered");
ask("From right to left","A parcel moves from ~(18,4)~ to ~(7,4)~. Give the horizontal change and the distance.","s7Aligned",[18,7,4,0,0,0],[-11,11],
  "Calculate finish minus start first.","The horizontal change is ~7-18=-11~.","The direction is left, and the distance is 11 units.","ordered");
ask("Number of gaps","A row of posts begins at ~(1,3)~ and ends at ~(8,3)~ with one post at every integer horizontal coordinate. Give the distance and the number of posts including both ends.","s7Aligned",[1,8,3,0,0,0],[7,8],
  "Count spaces separately from posts.","The distance is ~8-1=7~ units, so there are seven gaps.","There is a post before the first gap and one after each gap. That gives eight posts.","ordered");

section("Reconstruct endpoints",reader,9,[7,9,10,12,14,16],"Use direction as well as distance to recover a point. Check by moving back.",
  ["Two possible ends","A is ~(6,2)~. A point 4 units away on the same horizontal line could be ~(2,2)~ or ~(10,2)~. Without a direction there are two possible points."]);
ask("A gate on the right","A path starts at ~(4,7)~. The gate is 9 units to the right. Give the gate coordinates and the distance back to the start.","s7Aligned",[4,13,7,0,0,0],[13,7,9],
  "Keep the height at seven.","Adding nine gives a horizontal value of 13. The point is ~(13,7)~.","The return direction is opposite and the distance stays nine.","ordered");
ask("Below the lamp","A lamp is marked at ~(8,16)~. A seat is 12 units directly below. Give the seat coordinates and its vertical distance from the horizontal axis.","s7Aligned",[16,4,8,1,0,0],[8,4,4],
  "Reduce the second coordinate.","The new height is ~16-12=4~. The first coordinate remains 8.","The seat at ~(8,4)~ lies four units above the horizontal axis.","ordered");
ask("Left or right","From ~(10,6)~, two points lie 7 units away on the same horizontal line. Give their horizontal coordinates in increasing order, then the distance between them.","s7Aligned",[3,17,6,0,0,0],[3,17,14],
  "Try subtracting and adding seven.","The endpoints have horizontal coordinates ~10-7=3~ and ~10+7=17~.","Two gaps of seven give a total separation of fourteen.","ordered");
ask("Put the marker halfway","A vertical line joins ~(5,3)~ and ~(5,17)~. Give its length and the coordinates of the point halfway along it.","s7Aligned",[3,17,5,1,0,0],[14,5,10],
  "Use half the difference, then add it to the starting height.","The vertical length is 14 units. Half is 7.","Moving up seven from 3 reaches 10. The point is ~(5,10)~.","ordered");
ask("Change the level","Segments join ~(2,5)~ to ~(9,5)~ and ~(2,12)~ to ~(9,12)~. Give both lengths and the vertical distance between the two left endpoints.","s7Aligned",[2,9,5,0,0,0],[7,7,7],
  "Compare the two horizontal changes and one vertical change.","Each horizontal segment has length ~9-2=7~.","The left endpoints differ in height by ~12-5=7~.","ordered");
ask("One and a half steps","Two markers stand at ~(2.5,4)~ and ~(8,4)~. Give the distance between them and the horizontal coordinate of a new point 1.5 units to the left of the first.","s7Aligned",[2.5,8,4,0,0,0],[5.5,1],
  "The positions can be between integer marks.","The horizontal distance is ~8-2.5=5.5~.","The new position is ~2.5-1.5=1~.","ordered");
ask("Along the wall","A point at ~(9,2.5)~ moves straight up to ~(9,11)~ and then back down by 2 units. Give the first distance, the final height and the total distance travelled.","s7Aligned",[2.5,11,9,1,0,0],[8.5,9,10.5],
  "Include the return leg in the total.","The first distance is ~11-2.5=8.5~. The final height is 9.","Add both distances to get 10.5 units.","ordered");
ask("Three stops","The points ~(3,6)~, ~(8,6)~ and ~(17,6)~ lie in order along a route. Give both successive distances and the direct distance from the first to the last.","s7Aligned",[3,17,6,0,0,0],[5,9,14],
  "Subtract adjacent horizontal positions.","The two distances are ~8-3=5~ and ~17-8=9~.","Their sum is 14, also given by ~17-3~.","ordered");
ask("A zero trip","A token starts at ~(7,3)~, stays still, then moves to ~(7,9)~. Give the first distance, second distance and total distance.","s7Aligned",[3,3,7,1,0,0],[0,6,6],
  "The first pair of positions coincide.","The first distance is zero. The later movement is six units up.","The total is ~0+6=6~ units.","ordered");
ask("Scale on the grid","A map grid shows ~(2,9)~ and ~(12,9)~. One grid unit represents 35 m. Give the distance in grid units, then in metres and kilometres.","s7Aligned",[2,12,9,0,0,0],[10,350,.35],
  "Count the coordinate gaps before applying the key.","Ten grid units represent ~10\\times35=350~ m.","Divide by 1000 to obtain 0.35 km.","ordered");

section("Across zero without a grid",reader,11,[17,18,19,21,24,26],"Calculate mentally before showing a ruler. Decide whether to split the journey at zero.",
  ["A negative start","The points ~(-8,-3)~ and ~(5,-3)~ are on the same horizontal line. Travel 8 units to the vertical axis and 5 more. The distance is 13. For two negative positions such as −8 and −5 the gap is only 3."]);
ask("Cross the vertical axis","Find the distance from ~(-6,4)~ to ~(9,4)~. Give the distances to and from the vertical axis in travel order, then their sum.","s7Aligned",[-6,9,4,0,0,0],[6,9,15],
  "Break the path where the horizontal coordinate is zero.","From −6 to 0 is six units and from 0 to 9 is nine.","The total distance is fifteen units.","ordered");
ask("Two negative heights","Markers A and B are at ~(-3,-14)~ and ~(-3,-5)~. Give the signed vertical change from A to B and the distance.","s7Aligned",[-14,-5,-3,1,0,0],[9,9],
  "Both markers lie below the horizontal axis.","Moving from −14 up to −5 gives a change of ~-5-(-14)=9~.","The distance is nine. Adding the distances to zero would count a detour.","ordered");
ask("Choose the valid routes","A segment joins ~(-8,2)~ and ~(3,2)~. Select all correct descriptions.","s7Aligned",[-8,3,2,0,0,0],"The height stays at 2|The length is 8 plus 3|The distance is the same in reverse",
  "Check whether zero lies between the two values.","Both heights are 2. The segment goes eight units to zero and three more.","The distance is eleven in either direction. A negative number could describe a change, never this length.",
  ["The height stays at 2","The length is 8 plus 3","The distance is −11 in reverse","The distance is the same in reverse"]);
ask("A descending cable","A cable runs from ~(5,7)~ to ~(5,-11)~. Give the change in vertical coordinate, the length and the height halfway down.","s7Aligned",[7,-11,5,1,0,0],[-18,18,-2],
  "The endpoints lie on different sides of zero.","The change is −18. The vertical length is 18 units.","Halfway is 9 down from 7 at a height of −2.","ordered");
ask("One coordinate must match","Which segments have a horizontal or vertical direction? Select all that can be measured by subtracting just one pair of coordinates.","s7Aligned",[-4,6,3,0,0,0],"From (−4, 3) to (6, 3)|From (2, −1) to (2, 8)|From (−5, 0) to (−5, −6)",
  "Look for two identical first coordinates or two identical second coordinates.","The pair with height 3 is horizontal. The pairs with fixed horizontal coordinates 2 and −5 are vertical.","When both coordinates change, a single subtraction cannot give the whole straight length.",
  ["From (−4, 3) to (6, 3)","From (3, 2) to (2, 3)","From (2, −1) to (2, 8)","From (−5, 0) to (−5, −6)"]);
ask("Left of the origin","A is ~(-4,-1)~ and B is ~(-16,-1)~. Give the horizontal change from A to B and the distance AB.","s7Aligned",[-4,-16,-1,0,0,0],[-12,12],
  "Both points are to the left of zero.","The signed change is ~-16-(-4)=-12~.","The distance is twelve units to the left.","ordered");
ask("Half units on both sides","The points ~(-3.5,-2)~ and ~(5,-2)~ lie on a horizontal line. Give their separation and the horizontal coordinate of the point two units to the right of the first.","s7Aligned",[-3.5,5,-2,0,0,0],[8.5,-1.5],
  "First compare each position with zero.","The gap is ~3.5+5=8.5~.","Moving right from −3.5 by two gives −1.5.","ordered");
ask("Two vertical possibilities","P is ~(-5,-2)~. Two points on the same vertical line are 9 units from P. Give their heights in increasing order, then their separation.","s7Aligned",[-11,7,-5,1,0,0],[-11,7,18],
  "Travel up and down from the same height.","The heights are ~-2-9=-11~ and ~-2+9=7~.","The total distance is 18 units, twice the specified distance.","ordered");
ask("Back to the first point","On a straight road a runner goes from horizontal coordinate −9 to 4, then back to −3. Give the lengths of the two legs and the total distance run.","s7Aligned",[-9,4,0,0,0,0],[13,7,20],
  "For each leg count to zero and beyond.","The outward distance is 13 and the return leg is 7.","The runner travels 20 units. The final position is only six units from the start.","ordered");
ask("Explain the error","Rafi says that the distance between ~(-11,7)~ and ~(-4,7)~ is 15 because 11 plus 4 is 15. Choose every true response.","s7Aligned",[-11,-4,7,0,0,0],"Both points are left of zero|The route via zero is a detour|The distance is 7 units",
  "Would the direct segment pass through the vertical axis?","Both positions are negative, so going to zero passes the nearer point.","The direct length is ~-4-(-11)=7~ units.",
  ["Both points are left of zero","The route via zero is a detour","The distance is 7 units","The distance must be 15 because the height is positive"]);

section("Build a shape from lengths",reader,8,[27,29,30],"Combine horizontal and vertical distances, choosing the correct endpoints for each edge.",
  ["Missing corner","Three consecutive corners are ~(-3,2)~, ~(4,2)~ and ~(4,-2)~. The fourth is ~(-3,-2)~ because it must line up with the first and third. The side lengths are seven and four units."]);
ask("Two equal moves","A point on the vertical line ~x=-2~ begins at height −8 and rises to 4 in two equal steps. Give the length of a step and the coordinates after one step.","s7Aligned",[-8,4,-2,1,0,0],[6,-2,-2],
  "Find the full vertical distance before halving it.","The total rise is twelve units, so each step is six.","After one rise the height is −2. The point is ~(-2,-2)~.","ordered");
ask("Missing end of a side","The bottom left corner of a rectangle is ~(-6,-4)~. The bottom side has length 11 and the vertical side length 9. Give the bottom right coordinates, then the top right coordinates.","s7GridBox",[-6,5,-4,5,0],[5,-4,5,5],
  "Move eleven steps right before moving up.","The right side has horizontal coordinate ~-6+11=5~. The bottom right is ~(5,-4)~.","The top height is ~-4+9=5~, so the top right is ~(5,5)~.","ordered");
ask("Perimeter from opposite corners","A rectangle with sides parallel to the axes has opposite corners ~(-6,-3)~ and ~(4,5)~. Give the horizontal length, vertical length and perimeter.","s7GridBox",[-6,4,-3,5,0],[10,8,36],
  "Treat the two coordinate changes as side lengths.","The width is ~4-(-6)=10~. The height is ~5-(-3)=8~.","The perimeter is ~2(10+8)=36~ units.","ordered");
ask("Close a square","The lower corners of a square are ~(-5,-4)~ and ~(3,-4)~. Give the side length, then the upper left and upper right coordinates.","s7GridBox",[-5,3,-4,4,0],[8,-5,4,3,4],
  "All four sides of a square have the same length.","The lower edge measures eight units. Add eight to −4 to get height 4.","The upper vertices are ~(-5,4)~ and ~(3,4)~.","ordered");

section("Place the players",reader,9,[31,32,34,36],"Use a direction or a boundary to choose between possible positions. Check that every condition holds.",
  ["Stay inside the court","A marker at ~(3,1)~ must move 5 units horizontally and stay between the vertical lines at 0 and 10. The possible horizontal coordinates are −2 and 8. Only ~(8,1)~ stays inside."]);
ask("Players on a line","In a game, A is at ~(-7,3)~ and B is at ~(8,3)~. C is between them, 6 units from A. Give C’s coordinates and its distance from B.","s7Aligned",[-7,8,3,0,0,0],[-1,3,9],
  "Between the players means to the right of A.","Move six from −7 to reach −1. The height stays 3.","From −1 to 8 is nine units.","ordered");
ask("One position in bounds","A player at ~(4,-2)~ must move vertically by 8 units. The court runs from height −6 to height 8. Give both candidate heights in increasing order and the coordinate pair that stays in bounds.","s7Aligned",[-10,6,4,1,0,0],[-10,6,4,6],
  "Add and subtract 8 from the starting height.","The possible heights are −10 and 6. The first lies below −6.","Only ~(4,6)~ is inside the court.","ordered");
ask("Reach the halfway line","Two players are at ~(2,-9)~ and ~(2,7)~. They move equal distances towards each other until they meet. Give the distance each travels and the meeting coordinates.","s7Aligned",[-9,7,2,1,0,0],[8,2,-1],
  "The meeting point splits their separation into equal parts.","The separation is sixteen, so each travels eight units.","Moving up eight from −9 gives −1. Moving down eight from 7 gives the same height.","ordered");
ask("Two gates","A player at ~(-2,1)~ can run to either ~(-10,1)~ or ~(5,1)~. Give the two distances in order, then the number of units saved by choosing the nearer gate.","s7Aligned",[-2,5,1,0,0,0],[8,7,1],
  "The left gate stays on the same side of zero. The right gate lies across zero.","The left distance is 8 units. The right distance is 7 units.","The right gate saves one unit.","ordered");
ask("A relay change","The first and last stations of a straight relay are at ~(-12,-1)~ and ~(12,-1)~. Four runners cover equal parts. Give the length per runner and the three horizontal coordinates of the changeovers in travel order.","s7Aligned",[-12,12,-1,0,0,0],[6,-6,0,6],
  "Four runs need only three changes.","The total distance of 24 splits into four runs of six.","Add six repeatedly starting at −12. The changes occur at −6, 0 and 6.","ordered");
ask("Who can make the pass?","A ball at ~(1,-3)~ can travel exactly 5 units horizontally or vertically in a single pass. Select every possible receiving point.","s7Aligned",[-4,6,-3,0,0,0],"(-4, -3)|(6, -3)|(1, 2)|(1, -8)",
  "Leave one coordinate fixed and add or subtract five from the other.","Moving horizontally gives −4 or 6 for the first coordinate. Moving vertically gives 2 or −8 for the second.","A diagonal move changes both coordinates, so it is outside the rule.",
  ["(-4, -3)","(6, -3)","(4, 1)","(1, 2)","(1, -8)"]);

section("Six congruent tiles",tiles,9,[37,38],"Use corresponding sides to locate missing corners. Explain the reasoning to a partner without relying on a drawn grid.",
  ["Work from the outside","Six matching rectangles in three columns and two rows make an outline 18 units wide and 8 high. Each tile measures 6 by 4. Starting at ~(-2,1)~, one width right and one height up ends at ~(4,5)~."]);
ask("The joint in the middle row","Six congruent rectangles fill three equal columns and two equal rows. The outside lower left and upper right corners are ~(-8,-5)~ and ~(7,3)~. Give one tile’s width and height, then the coordinates of P one column right and one row up from the lower left.","s7SixTiles",[-8,-5,5,4,0],[5,4,-3,-1],
  "Divide the outer width by three and the outer height by two.","The full dimensions are 15 by 8. Each tile measures 5 by 4.","Add 5 and 4 to the starting coordinates separately. P is ~(-3,-1)~.","ordered");
ask("Two marked vertices","Three columns and two rows of identical tiles have outside corners ~(-6,-7)~ and ~(6,3)~ at lower left and upper right. P is one tile right and one up from the lower left. Q is two right and two up. Give P then Q, and the perimeter of one tile.","s7SixTiles",[-6,-7,4,5,0],[-2,-2,2,3,18],
  "The top edge is ten units above the bottom edge.","The 12 by 10 outline gives tiles of width 4 and height 5. P is ~(-6+4,-7+5)=(-2,-2)~.","Q is ~(2,3)~. The tile perimeter is twice the sum of 4 and 5, or 18.","ordered");

section("Exit check",reader,6,[39,40,41],"Calculate without a ruler and explain which coordinate stays fixed.");
ask("Exit · a vertical journey","A moves from ~(-4,8)~ to ~(-4,-7)~. Give the shared coordinate value, the change in height and the distance.","s7Aligned",[8,-7,-4,1,0,0],[-4,-15,15],
  "Keep the horizontal coordinate unchanged.","The shared value is −4. The change is ~-7-8=-15~.","A downward movement of fifteen has length 15.","ordered");
ask("Exit · two choices","Give the horizontal coordinates of both points 6 units from ~(-3,5)~ on the same horizontal line in increasing order and their shared vertical coordinate.","s7Aligned",[-9,3,5,0,0,0],[-9,3,5],
  "Consider moving left and moving right.","The positions are ~-3-6=-9~ and ~-3+6=3~.","The second coordinate remains 5 for both points.","ordered");
ask("Exit · recover the tile","A rectangle has opposite corners ~(-5,-2)~ and ~(4,6)~ with edges parallel to the axes. Three columns and two rows of identical tiles fill it. Give one tile’s width, height and perimeter.","s7SixTiles",[-5,-2,3,4,0],[3,4,14],
  "Use the outside lengths of nine and eight.","Divide by three and two respectively to get a tile 3 by 4.","The perimeter is ~2(3+4)=14~ units.","ordered");

export const pointDistancesDeck=assemble(lowerLessons[68],groups,cards,{model:"s7Aligned",seed:[-4,6,3,0,0,0]},{
  hook:"Two players run in opposite directions along the same path. Their changes in position have opposite signs. Can the path have two different lengths?",
  objective:"Find distances between points with a shared coordinate without using a grid, reconstruct endpoints and justify the dimensions of congruent tiles.",
  success:"I can distinguish a signed change from a distance, explain when a path crosses zero and locate a missing vertex using equal widths and heights.",
  codes:"7Gp.02 · 7Gg.02 · TWM.04",
  homework:"Design six congruent rectangles arranged in two rows of three, with the outline crossing both axes. Give only the lower left and upper right coordinates to a partner. Ask for two internal vertices. Check their explanation by adding the widths and heights back together.",
  examples,notes:[
    ["Horizontal","The second coordinate stays fixed. Compare the first coordinates."],
    ["Vertical","The first coordinate stays fixed. Compare the second coordinates."],
    ["Direction","Change is finish minus start. Distance is the larger changing value minus the smaller one."],
    ["Zero","If zero lies between the endpoints, add the two distances to zero. Otherwise take their difference."],
    ["Matching tiles","Corresponding sides have the same length. Divide the total span by the number of equal widths or heights."]
  ]
});
