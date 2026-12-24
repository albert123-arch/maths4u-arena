import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-transformations",shapes="lower-0862-s7-shapes-lines";

section("A horizontal mirror",reader,9,[1,2,4,5,6],"Measure at right angles to the x-axis. Identify the coordinate that stays fixed and move the same distance beyond the mirror.",
  ["Fold across the x-axis","A point at ~(2,4)~ lies four units above the x-axis. Go straight down to ~(2,0)~ and then four further units down to ~(2,-4)~. The point and its image are eight units apart."]);
ask("The first point","A point A at ~(3,5)~ is reflected in the x-axis. Give the coordinates of its image and the distance from A to its image.","s7AxisMirror",[3,5,0,0,1,0],[3,-5,10],
  "The x-axis is horizontal.","Keep the horizontal position at 3. Change the height from 5 to −5.","The two points are five units on each side, so the full gap is ten.","ordered");
ask("From below","Reflect ~(-4,-3)~ in the x-axis. Give the coordinates of the image and its distance from the mirror.","s7AxisMirror",[-4,-3,0,0,1,0],[-4,3,3],
  "Only the height changes.","Three units below maps to three units above.","The image is ~(-4,3)~. Its distance from the mirror is three units.","ordered");
ask("On the axis","A marker at ~(-5,0)~ is reflected in the x-axis. Give its image coordinates and how far it moves.","s7AxisMirror",[-5,0,0,0,1,0],[-5,0,0],
  "How far is the marker from the mirror?","Its height is zero, so it is already on the mirror.","The point stays at ~(-5,0)~. Its movement is zero.","ordered");
ask("Two ends of a base","Reflect the segment from ~(-3,2)~ to ~(1,2)~ in the x-axis. Enter both image coordinates in that order, then the image length.","pmReflect",[-3,2,1,0,1,1],[-3,-2,1,-2,4],
  "Both endpoints have the same height.","The new height is −2. The horizontal positions remain −3 and 1.","The base still has length ~1-(-3)=4~ units.","ordered");
ask("A reflected triangle","A triangle has vertices ~A=(-2,1)~, ~B=(2,1)~ and ~C=(-2,3)~. Reflect in the x-axis. Give the three image coordinate pairs in A, B, C order.","s7AxisMirror",[-2,1,0,1,1,0],[-2,-1,2,-1,-2,-3],
  "Keep each first coordinate and reverse the sign of each second coordinate.","The base from A to B moves to height −1 with endpoints ~(-2,-1)~ and ~(2,-1)~.","The vertex C lies three units above the mirror, so its image is ~(-2,-3)~.","ordered");
ask("One fixed corner","A triangle has ~A=(1,-2)~, ~B=(5,-2)~ and ~C=(1,0)~. Reflect in the x-axis. Give the image of A, the image of C and the number of fixed vertices.","s7AxisMirror",[1,-2,0,1,3,0],[1,2,1,0,1],
  "Look for vertices with height zero.","A moves to ~(1,2)~. B also moves above the axis.","C stays at ~(1,0)~. It is the only fixed vertex.","ordered");

section("Compare the two axes",reader,11,[7,8,9,11,13,15],"Repeat the reflection using the y-axis. Compare the two images of the same starting point.",
  ["Which coordinate changes?","From ~(-5,2)~, reflecting in the x-axis gives ~(-5,-2)~. Starting again and reflecting in the y-axis gives ~(5,2)~. Think of the coordinate running along the mirror as the one that stays fixed."]);
ask("A rectangle below the axis","A rectangle has lower left corner ~(-4,-5)~, width 3 and height 2. Reflect it in the x-axis. Give the new bottom and top heights and the height of the image rectangle.","s7AxisMirror",[-4,-5,0,2,1,0],[3,5,2],
  "The lower edge of the object becomes the upper edge of the image.","The original heights −5 and −3 become 5 and 3.","The image extends from height 3 to 5. Its height is two units.","ordered");
ask("Across the shape","A triangle has vertices ~(0,-1)~, ~(4,-1)~ and ~(0,1)~. Reflect it in the x-axis. Give the image of the first vertex, the image of the third and the number of original vertices on the mirror.","s7AxisMirror",[0,-1,0,1,1,0],[0,1,0,-1,0],
  "Some vertices can exchange positions without being fixed.","The first vertex goes to ~(0,1)~. The third goes to ~(0,-1)~.","All heights are either −1 or 1. The axis crosses the triangle but contains no vertex.","ordered");
ask("A vertical mirror","Reflect ~(5,2)~ in the y-axis. Give the image coordinates, the perpendicular distance to the axis and the distance between the point and image.","s7AxisMirror",[5,2,1,0,1,0],[-5,2,5,10],
  "Move horizontally to the vertical axis.","The image is five units left of the y-axis at ~(-5,2)~.","The point is five units from the axis. The full distance is ten.","ordered");
ask("Third to fourth quadrant","Reflect ~(-3,-4)~ in the y-axis. Give the point where the perpendicular meets the mirror and then the image.","s7AxisMirror",[-3,-4,1,0,1,0],[0,-4,3,-4],
  "The mirror has first coordinate zero.","Move three right to ~(0,-4)~ on the mirror.","Continue three more right to the image ~(3,-4)~.","ordered");
ask("One point, two images","Start with ~(-2,5)~. Reflect it in the x-axis. Start again and reflect it in the y-axis. Give the two image coordinates in that order.","s7AxisMirror",[-2,5,0,0,1,0],[-2,-5,2,5],
  "Reset to the original for the second reflection.","The horizontal mirror changes the height to −5, giving ~(-2,-5)~.","The vertical mirror changes the first coordinate to 2, giving ~(2,5)~.","ordered");
ask("A point on one mirror","A point at ~(0,-6)~ is reflected separately in the x-axis and in the y-axis. Give both image coordinates in that order.","pmReflect",[0,-6,1,0,0,0],[0,6,0,-6],
  "It lies on the y-axis.","Reflection in the x-axis changes the height to 6.","The y-axis fixes the original point, leaving ~(0,-6)~.","ordered");
ask("Complete the table","For the starting points ~(2,-3)~, ~(4,0)~ and ~(-1,2)~, give their images in the y-axis, in the same order.","s7AxisMirror",[2,-3,1,0,1,0],[-2,-3,-4,0,1,2],
  "Read one row at a time. The second coordinate stays fixed.","The first two images are ~(-2,-3)~ and ~(-4,0)~.","The last image is ~(1,2)~.","ordered");
ask("Look along an edge","Reflect a rectangle with corners ~(0,1)~, ~(3,1)~, ~(3,3)~ and ~(0,3)~ in the y-axis. Give the number of fixed vertices and the new left and right horizontal coordinates.","s7AxisMirror",[0,1,1,2,1,0],[2,-3,0],
  "One side is on the mirror.","Both vertices at horizontal coordinate zero remain fixed.","The opposite side at 3 moves to −3, so the image goes from −3 to 0.","ordered");
ask("A missing entry","Reflecting ~(p,-3)~ in the y-axis gives ~(4,q)~. Give ~p~ and ~q~, then the distance between the original and image.","s7AxisMirror",[-4,-3,1,0,1,0],[-4,-3,8],
  "The two horizontal coordinates must be opposites.","The original horizontal coordinate is −4. The height stays −3.","There are four units on each side, making eight altogether.","ordered");
ask("Both rules in sequence","Starting at ~(2,3)~, first reflect in the x-axis. Reflect the resulting point in the y-axis. Give the intermediate and final coordinates.","s7AxisMirror",[2,3,0,0,1,0],[2,-3,-2,-3],
  "This time the second move begins at the first image.","The first reflection produces ~(2,-3)~.","Reflect that point in the vertical axis to get ~(-2,-3)~.","ordered");

section("Find the mirror",reader,12,[17,18,19,20,22,23],"Join a point to its image. Locate the halfway point and explain which axis meets the segment at right angles.",
  ["Find a line from a pair","A moves from ~(-4,3)~ to ~(4,3)~. The joining segment is horizontal and the halfway point is ~(0,3)~. The mirror is the vertical y-axis. Try a second pair to check the same mirror works for the whole shape."]);
ask("Locate the crossing","One reflection sends ~(3,-5)~ to ~(3,5)~. Give the midpoint of the segment joining the two points and the distance of each point from the mirror.","s7AxisMirror",[3,-5,0,0,1,1],[3,0,5],
  "The height changes from −5 to 5.","The midpoint is ~(3,0)~, halfway along a vertical segment.","The mirror is the x-axis and each point is five units from it.","ordered");
ask("Identify the axis","The image of ~P=(-2,4)~ is ~P'=(2,4)~. Select all true statements about this reflection.","s7AxisMirror",[-2,4,1,0,1,1],"The mirror is the y-axis|The halfway point is (0, 4)|P and its image are four units apart",
  "The two heights agree.","The segment between P and its image is horizontal. It crosses the y-axis halfway at ~(0,4)~.","Each gap is two units and the full length is four units.",
  ["The mirror is the y-axis","The halfway point is (0, 4)","The mirror is the x-axis","P and its image are four units apart"]);
ask("One mirror for all","Select all pairs that could be corresponding points under the same reflection in the x-axis.","s7AxisMirror",[2,3,0,0,1,1],"From (2, 3) to (2, −3)|From (−5, −1) to (−5, 1)|From (4, 0) to (4, 0)",
  "Look for an unchanged first coordinate and opposite heights.","A point on the x-axis may be its own image. The other two valid pairs have equal gaps above and below the axis.","Changing only the horizontal coordinate would reflect in the y-axis instead.",
  ["From (2, 3) to (2, −3)","From (−5, −1) to (−5, 1)","From (2, 1) to (−2, 1)","From (4, 0) to (4, 0)"]);
ask("Apply the discovered rule","One corner at ~(-3,1)~ goes to ~(3,1)~ by reflection. For the same mirror give the images of ~(-1,5)~ and ~(2,-4)~.","s7AxisMirror",[-3,1,1,0,1,1],[1,5,-2,-4],
  "Which sign was reversed for the known pair?","The change in the first coordinate identifies the y-axis.","Keep both heights. The images are ~(1,5)~ and ~(-2,-4)~.","ordered");
ask("Look back through a mirror","A point ~(6,-3)~ is the image of A after reflection in the x-axis. Give the original coordinates and the full distance from A to its image.","pmReflect",[6,-3,1,0,0,1],[6,3,6],
  "Reflecting twice in the same axis returns to the original.","Reflect the given image to obtain ~(6,3)~.","The vertical segment from −3 to 3 measures six units.","ordered");
ask("Two points reveal a mirror","A reflection takes ~(1,4)~ to ~(1,-4)~ and ~(5,4)~ to ~(5,-4)~. Give the common height of the two midpoints and the coordinates of the image of ~(1,6)~.","s7AxisMirror",[1,4,0,1,3,0],[0,1,-6],
  "Both joining segments are vertical.","Both midpoints have height zero. The line through them is the x-axis.","The point six units above it goes to ~(1,-6)~.","ordered");
ask("One fixed vertex as a clue","A reflection in a coordinate axis fixes ~(0,3)~ but moves ~(3,3)~. Give the image of ~(3,3)~ and the distance between that image and the fixed vertex.","s7AxisMirror",[0,3,1,2,2,0],[-3,3,3],
  "The fixed vertex lies on the mirror.","The point ~(0,3)~ is on the y-axis, so ~(3,3)~ goes to ~(-3,3)~.","The fixed vertex is three units to its right.","ordered");

section("Test the distances",reader,8,[24,25,26],"Use a mirror to find a missing length or reverse an incorrect move.",
  ["A double gap","A point is 14 units from its reflection in the y-axis. The mirror divides that horizontal segment into two equal parts of 7. The point could be 7 units to either side unless a direction is specified."]);
ask("A point above","A point with horizontal coordinate −3 is above the x-axis and 12 units from its reflection in it. Give the original and image coordinates.","pmReflect",[-3,6,1,0,0,1],[-3,6,-3,-6],
  "Split twelve equally.","The point lies six units above the axis at ~(-3,6)~.","The image is six units below it at ~(-3,-6)~.","ordered");
ask("A point on the left","A point of height −2 is left of the y-axis. Its reflection in that axis is 9 units away. Give the two horizontal coordinates in order, original then image.","pmReflect",[-4.5,-2,0,0,0,1],[-4.5,4.5],
  "A full gap can be odd.","Each half of the gap is 4.5 units.","The original lies at horizontal coordinate −4.5 and the image at 4.5.","ordered");
ask("Correct the wrong mirror","A student reflects ~(-4,3)~ in the x-axis instead of the y-axis. Give the incorrect image and then the intended image.","s7AxisMirror",[-4,3,0,0,1,1],[-4,-3,4,3],
  "Start with the same original for each mirror.","The wrong mirror reverses the second coordinate and gives ~(-4,-3)~.","The intended mirror reverses the first coordinate and gives ~(4,3)~.","ordered");

section("Explain congruence",shapes,14,[27,28,29,30,31],"Compare corresponding lengths and angles. Explain why a reflected triangle may overlap the original or face the opposite way.",
  ["Compare matching sides","A right triangle has a horizontal side of 4 and a vertical side of 2. Reflect it in the y-axis. The base points in the other direction, but it is still 4 units long. The height is still 2 and the included angle remains a right angle. A folded tracing fits exactly."]);
ask("What does a reflection preserve?","Select every statement that holds for a triangle reflected in a coordinate axis.","s7AxisMirror",[-2,1,1,1,1,1],"Corresponding lengths are equal|Corresponding angle sizes are equal|The image is congruent to the triangle",
  "Imagine folding along the mirror line.","After the fold every side and angle fits its match. This is congruence.","The image can face the opposite way and a corner can lie on the mirror.",
  ["Corresponding lengths are equal","Corresponding angle sizes are equal","Every vertex must move","The image is congruent to the triangle","The triangle must double in area"]);
ask("Crossing the shape","A rectangle has its bottom edge at height −1 and its top at height 1. Reflect it in the x-axis. Choose all true statements.","s7AxisMirror",[1,-1,0,2,1,1],"The top and bottom edges exchange positions|The outline covers exactly the same region|No vertex stays at its own position",
  "Check the images of the four vertex heights.","Each height reverses sign. The top and bottom exchange places, giving the same outline.","The horizontal positions stay fixed but none of the vertices has height zero.",
  ["The top and bottom edges exchange positions","The outline covers exactly the same region","All four vertices are fixed","No vertex stays at its own position"]);
ask("An edge on the mirror","A right triangle has corners ~(0,2)~, ~(4,2)~ and ~(0,4)~. Reflect in the y-axis. Give the number of fixed vertices, the length of the fixed edge and the distance travelled by the remaining vertex.","s7AxisMirror",[0,2,1,1,2,0],[2,2,8],
  "The fixed edge lies along the vertical axis.","The two points at horizontal coordinate zero stay put. The edge length is ~4-2=2~.","The moving vertex travels from 4 to −4 horizontally, a distance of eight.","ordered");
ask("Check corresponding sides","A rectangle with lower left corner ~(-4,-3)~ has width 3 and height 2. It is reflected in the y-axis. Give the horizontal coordinates of its new left and right sides, then its perimeter and area.","s7AxisMirror",[-4,-3,1,2,1,0],[1,4,10,6],
  "The old right side becomes the new left side.","The original horizontal positions −4 and −1 become 4 and 1. The image extends from 1 to 4.","The side lengths remain 3 and 2. Perimeter is 10 units and area is 6 square units.","ordered");
ask("Two matching halves","A triangle has corners ~A=(1,0)~, ~B=(5,0)~ and ~C=(1,2)~. Reflect it in the x-axis. Give the image coordinates of C, the length of the shared edge and the area of the two triangles together.","s7AxisMirror",[1,0,0,1,3,0],[1,-2,4,8],
  "The triangles meet along AB. The interiors lie on opposite sides of it.","The image of C is ~(1,-2)~. The shared edge has length ~5-1=4~.","Each area is half of 4 times 2, giving four square units. The total is eight square units.","ordered");

section("Exit check",reader,6,[32,33,34],"Choose the right axis, measure perpendicular distances and check a fixed point.");
ask("Exit · a negative pair","Reflect ~(-2,-5)~ in the y-axis. Give the image coordinates and the full gap between point and image.","s7AxisMirror",[-2,-5,1,0,1,0],[2,-5,4],
  "The y-axis is a vertical mirror.","Keep the height at −5. Reverse the horizontal position to 2.","The point and image lie two units on either side. The gap is four.","ordered");
ask("Exit · recover a vertex","After reflection in the x-axis a triangle has a corner at ~(4,3)~. Give the original corner coordinates and the distance from the original to the mirror.","s7AxisMirror",[4,3,0,0,1,0],[4,-3,3],
  "Use the same reflection to reverse the move.","The original must be three units below the axis, at ~(4,-3)~.","The distance to the mirror is three units.","ordered");
ask("Exit · a vertical side","Reflect a triangle with vertices ~(0,-3)~, ~(4,-3)~ and ~(0,-1)~ in the y-axis. Give the image of the middle vertex listed, the fixed vertex count and the length of the fixed side.","s7AxisMirror",[0,-3,1,1,2,0],[-4,-3,2,2],
  "Inspect the two points on the mirror.","The middle vertex listed moves to ~(-4,-3)~.","Both vertices at horizontal position zero stay fixed. Their vertical gap is two units.","ordered");

export const axisMirrorDeck=assemble(lowerLessons[70],groups,cards,{model:"s7AxisMirror",seed:[1,2,1,1,1,0]},{
  hook:"Can an entire shape cover its original outline after a reflection even though every corner has moved?",
  objective:"Reflect shapes on a coordinate grid in the x-axis or y-axis, identify the mirror and justify congruence.",
  success:"I can locate corresponding vertices at equal perpendicular distances, find fixed points and explain why lengths and angles are preserved.",
  codes:"7Gp.04 · 7Gg.02 · TWM.04",
  homework:"Choose a triangle that crosses one coordinate axis. Predict both separate reflections. Draw them on squared paper and check with a folded tracing. Write a rule for each coordinate and explain how one known pair reveals a mirror line.",
  examples,notes:[
    ["Horizontal mirror","Reflection in the x-axis sends ~(x,y)~ to ~(x,-y)~."],
    ["Vertical mirror","Reflection in the y-axis sends ~(x,y)~ to ~(-x,y)~."],
    ["Distance","Measure perpendicular to the mirror. It lies halfway between each moving point and its image."],
    ["Fixed points","A point on the mirror stays in place."],
    ["Congruence","A reflected shape has the same lengths and angle sizes. Its orientation reverses."]
  ]
});
