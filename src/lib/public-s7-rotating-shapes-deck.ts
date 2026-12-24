import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-transformations",shapes="lower-0862-s7-shapes-lines";

section("Pin the centre",reader,11,[1,2,3,5,7,8],"Describe a rotation by giving the centre, angle and direction. Count steps from the centre first.",
  ["A quarter turn","From the origin to ~(2,3)~ go two right and three up. Turn the steps 90° anticlockwise. Right becomes up and up becomes left. Three left and two up reaches ~(-3,2)~. The centre stays fixed."]);
ask("East to north","Rotate ~(5,0)~ through 90° anticlockwise about the origin. Give the new coordinates and the distance of the image from the origin.","pmTurn",[5,0,0,0,1,0,1],[0,5,5],
  "Point right and make a quarter turn towards the top.","A length of five along the positive horizontal axis becomes five up.","The new point is ~(0,5)~ and the distance is unchanged.","ordered");
ask("North to east","Turn ~(0,4)~ through 90° clockwise about the origin. Give the image coordinates, then the coordinates after a second identical turn.","pmTurn",[0,4,0,0,3,0,1],[4,0,0,-4],
  "A clockwise turn takes up to right.","The first image is ~(4,0)~.","Another clockwise turn takes right to down and gives ~(0,-4)~.","ordered");
ask("Different directions","From ~(4,1)~ turn 90° anticlockwise about the origin. Start again from the same point and turn 90° clockwise. Give both images in order.","pmTurn",[4,1,0,0,1,0,0],[-1,4,1,-4],
  "Turn the horizontal and vertical parts of the move separately.","Anticlockwise gives one left and four up, so the image is ~(-1,4)~.","Clockwise gives one right and four down, so the image is ~(1,-4)~.","ordered");
ask("A negative start","Rotate ~(-3,-2)~ by 90° anticlockwise about the origin. Then turn the image by another 90° anticlockwise. Give the two positions in order.","pmTurn",[-3,-2,0,0,1,0,0],[2,-3,3,2],
  "Moving left turns to down, and down turns to right.","The first image is ~(2,-3)~.","A second turn gives ~(3,2)~, directly opposite the starting point.","ordered");
ask("A half turn","Rotate the triangle with corners ~(1,1)~, ~(4,1)~ and ~(1,3)~ by 180° about the origin. Give the image coordinates in that order.","s7TurningRoof",[1,1,0,2,0,0],[-1,-1,-4,-1,-1,-3],
  "Each point finishes directly opposite its original position.","A half turn reverses both directions from the origin.","The images are ~(-1,-1)~, ~(-4,-1)~ and ~(-1,-3)~.","ordered");
ask("Trace the base","Rotate the triangle with corners ~(-2,1)~, ~(1,1)~ and ~(-2,3)~ by 90° anticlockwise about the origin. Give the images of the first two points and the length of the new base joining them.","s7TurningRoof",[-2,1,0,1,0,1],[-1,-2,-1,1,3],
  "The original horizontal base turns vertical.","The points become ~(-1,-2)~ and ~(-1,1)~.","The vertical distance is three units, equal to the original horizontal length.","ordered");
ask("The pin at a corner","A right triangle has vertices ~(0,0)~, ~(3,0)~ and ~(0,2)~. Turn 90° clockwise about its first vertex. Give the two moving images and the number of fixed vertices.","s7TurningRoof",[0,0,0,1,1,0],[0,-3,2,0,1],
  "Right turns down and up turns right.","The second and third vertices become ~(0,-3)~ and ~(2,0)~.","Only the origin is fixed.","ordered");
ask("Which details matter?","Choose all descriptions that specify exactly one rotation of a given triangle.","pmTurn",[2,1,0,0,1,1,0],"90 degrees clockwise about the origin|180 degrees about (2, 1)|90 degrees anticlockwise about (0, 3)",
  "Can you locate the pin and tell how far to turn?","A quarter turn needs a direction and a centre. Giving just an angle leaves more than one choice.","Either direction gives the same half turn about a specified centre.",
  ["90 degrees clockwise about the origin","90 degrees about the origin with no direction given","180 degrees about (2, 1)","90 degrees anticlockwise about (0, 3)","90 degrees clockwise with no centre given"]);

section("Move the centre",reader,14,[9,10,12,13,15,16],"Count offsets from the specified centre, rotate those offsets and then start from the centre again.",
  ["A different pin","To rotate ~(6,4)~ about ~(2,1)~, first count 4 right and 3 up from the pin. A 90° anticlockwise turn gives 3 left and 4 up. Starting at ~(2,1)~ this reaches ~(-1,5)~."]);
ask("A pin on the road","Rotate ~(7,2)~ by 90° anticlockwise around ~(3,2)~. Give its original distance from the centre and the image coordinates.","pmTurn",[7,2,3,2,1,0,1],[4,3,6],
  "The point is directly to the right of the centre.","It starts four units to the right. Turn that to four units up.","From ~(3,2)~ go to ~(3,6)~.","ordered");
ask("Below the pivot","A point at ~(2,-4)~ turns 90° clockwise about ~(2,1)~. Give the image and the distance from the centre after the turn.","pmTurn",[2,-4,2,1,3,0,1],[-3,1,5],
  "Straight down turns left in a clockwise quarter turn.","Five down becomes five left.","The image is ~(-3,1)~ and the distance stays five.","ordered");
ask("Opposite a negative centre","Rotate ~(4,2)~ through 180° about ~(-1,-2)~. Give the horizontal and vertical offsets of the original from the centre and the final coordinates.","pmTurn",[4,2,-1,-2,2,0,1],[5,4,-6,-6],
  "The centre is the midpoint of the point and image for a half turn.","The original is five right and four up from the centre.","Go five left and four down from ~(-1,-2)~ to reach ~(-6,-6)~.","ordered");
ask("Two signed offsets","Point ~P=(-1,5)~ turns 90° anticlockwise about ~(2,1)~. Give the original signed changes from the centre, then the new coordinates of P.","pmTurn",[-1,5,2,1,1,0,1],[-3,4,-2,-2],
  "Left becomes down, up becomes left.","From the centre the point is three left and four up. After the turn go four left and three down.","From ~(2,1)~ this reaches ~(-2,-2)~.","ordered");
ask("Clockwise with a new centre","Turn ~(6,-1)~ by 90° clockwise around ~(2,-3)~. Give the signed horizontal and vertical steps from the centre after turning and the final point.","pmTurn",[6,-1,2,-3,3,0,1],[2,-4,4,-7],
  "Turn the original four right and two up.","These steps become two right and four down.","Starting from ~(2,-3)~ the image is ~(4,-7)~.","ordered");
ask("Check the centre","A half turn maps ~(-5,2)~ to ~(3,-6)~. Give the centre of rotation, then the image of ~(0,1)~ under the same half turn.","pmTurn",[-5,2,-1,-2,2,0,1],[-1,-2,-2,-5],
  "Find the halfway coordinate in each direction.","The midpoint of the given pair is ~(-1,-2)~.","The new point is one right and three up from this centre, so it goes one left and three down to ~(-2,-5)~.","ordered");
ask("Turn the whole triangle","A triangle has corners ~(1,2)~, ~(5,2)~ and ~(1,4)~. Turn it 90° anticlockwise about ~(0,1)~. Give the three new coordinate pairs in order.","pmTurn",[1,2,0,1,1,1,0],[-1,2,-1,6,-3,2],
  "Work from the same centre for all three vertices.","From ~(0,1)~ the first two points are one up and either one or five right. Their images are ~(-1,2)~ and ~(-1,6)~.","The last point is one right and three up, so it goes to ~(-3,2)~.","ordered");
ask("An edge in a new direction","A horizontal edge runs from ~(-2,3)~ to ~(2,3)~. Turn it 90° clockwise around ~(-3,1)~. Give both image points and the new edge length.","pmTurn",[-2,3,-3,1,3,1,0],[-1,0,-1,-4,4],
  "Both points are two above the centre.","Both images are two right of the centre. Their heights are 1 minus 1 and 1 minus 5.","The edge joins ~(-1,0)~ to ~(-1,-4)~ and still measures four units.","ordered");
ask("Outside the rectangle","The lower left and upper right corners of a rectangle are ~(1,1)~ and ~(4,3)~. Turn 180° about ~(5,0)~. Give the images of the stated corners in order.","pmTurn",[1,1,5,0,2,2,0],[9,-1,6,-3],
  "Reverse each displacement from the pin.","Four left and one up becomes four right and one down, giving ~(9,-1)~.","One left and three up becomes one right and three down, giving ~(6,-3)~.","ordered");
ask("Undo a turn","After a 90° anticlockwise turn about ~(1,-1)~, a point is at ~(-2,3)~. Give its original coordinates and the signed steps from the centre to that original point.","pmTurn",[-2,3,1,-1,3,0,1],[5,2,4,3],
  "Reverse the turn using the same centre.","The given image is three left and four up. Turning clockwise gives four right and three up.","From ~(1,-1)~ this gives the original ~(5,2)~.","ordered");

section("Count the shared squares",shapes,15,[19,20,21,23,24,25],"Every rectangle in this section starts at the origin as lower left corner, with sides along the axes. Use the shared part only once in the total area covered.",
  ["Count once","A rectangle has area 12 square units. Its turned copy also has area 12. If the two outlines share a block of three unit squares, the total area covered is ~12+12-3=21~ square units. A shared line alone has zero area."]);
ask("A corner pivot","A rectangle extends from ~(0,0)~ to ~(4,2)~ at opposite corners. Turn it 90° anticlockwise about the origin. Give the original area, the shared area and the area covered by both, in square units.","s7TurningTiles",[4,2,0,0,1,0],[8,0,16],
  "The new rectangle lies to the left of the vertical axis.","The rectangle has area eight. The two shapes share only a boundary segment.","No whole square is shared. The area covered is sixteen square units.","ordered");
ask("A centred cross","A rectangle is 4 units wide and 2 high with lower left at the origin. Turn it 90° anticlockwise about ~(2,1)~. Give the width and height of the common rectangle, its area and the total area covered.","s7TurningTiles",[4,2,2,1,1,0],[2,2,4,12],
  "The image extends from 1 to 3 horizontally and from −1 to 3 vertically.","The common region has width two and height two. Its area is four.","Each rectangle covers eight, so the union covers ~8+8-4=12~ square units.","ordered");
ask("Half turn near a corner","A 5 by 3 rectangle starts at the origin, width 5 and height 3. Turn 180° about ~(1,1)~. Give the shared width, shared height and total area covered.","s7TurningTiles",[5,3,1,1,2,0],[2,2,26],
  "The origin moves to (2, 2). Which side of that point holds the image?","The image runs from −3 to 2 across and −1 to 2 vertically. The common region is 2 by 2.","The total area is ~15+15-4=26~ square units.","ordered");
ask("A wide board","A board has lower left at the origin, width 6 and height 4. Turn 90° anticlockwise about ~(2,1)~. Give the shared area, the area occupied by the image only and the combined area.","s7TurningTiles",[6,4,2,1,1,0],[12,12,36],
  "The image covers horizontal coordinates from −1 to 3 and heights from −1 to 5.","Common width is three and height four, giving twelve shared squares.","Twelve of the 24 image squares lie outside the original. The combined area is ~24+12=36~.","ordered");
ask("An off-centre square","A square of side 3 with lower left at the origin turns 180° about ~(1,2)~. Give the area of a single square, the overlap area and the combined area.","s7TurningTiles",[3,3,1,2,2,0],[9,4,14],
  "The opposite corners (0, 0) and (3, 3) go to (2, 4) and (−1, 1).","The overlap runs from 0 to 2 across and 1 to 3 vertically, so its area is four.","The original and copy each have area nine. Subtract the duplicated four for fourteen.","ordered");
ask("A square returns to its outline","A 4 by 4 square starts at the origin. Rotate 90° anticlockwise around ~(2,2)~. Give the image of the lower left corner, the number of fixed vertices and the area shared.","s7TurningTiles",[4,4,2,2,1,0],[4,0,0,16],
  "A vertex may move even if the outline looks unchanged.","The origin moves to ~(4,0)~. Each vertex goes to another corner.","No vertex stays fixed but the whole area of sixteen square units overlaps.","ordered");
ask("Turn at the edge","A rectangle extends from ~(0,0)~ to ~(6,2)~ at opposite corners. Rotate 90° clockwise about ~(3,0)~. Give the shared area and the combined area.","s7TurningTiles",[6,2,3,0,3,0],[4,20],
  "Three anticlockwise quarter turns give the same final position as one clockwise turn.","The image extends from 3 to 5 across and −3 to 3 vertically. The overlap is 2 by 2.","The area covered is ~12+12-4=20~ square units.","ordered");

section("Keep turning",reader,13,[26,27,28,29,30],"Track one marked corner and the roof of a house. Check the result of repeating a quarter turn.",
  ["Three turns","Follow ~(1,4)~ round the origin in anticlockwise quarter turns. The positions are ~(-4,1)~, ~(-1,-4)~ and ~(4,-1)~. The last position can also be reached by one clockwise quarter turn."]);
ask("Follow the roof","The peak of a house is at ~(3,5)~. Rotate the whole house about the origin in successive 90° anticlockwise turns. Give the peak coordinates after one, two and three turns.","s7TurningRoof",[1,1,1,1,0,1],[-5,3,-3,-5,5,-3],
  "Apply the rule to the previous peak each time.","One turn gives ~(-5,3)~. Two turns give the half-turn image ~(-3,-5)~.","A third gives ~(5,-3)~, also the image after one clockwise turn.","ordered");
ask("Two corners of a house","The lower left corner is ~(-3,-1)~ and the peak is ~(-1,3)~. Give both images in order after a half turn about the origin, then the original peak’s position after four quarter turns.","s7TurningRoof",[-3,-1,1,2,0,1],[3,1,1,-3,-1,3],
  "A half turn reverses both signs.","The corner goes to ~(3,1)~ and the roof peak to ~(1,-3)~.","Four quarter turns make a full turn and the peak returns to ~(-1,3)~.","ordered");
ask("Clockwise triangle","Turn a triangle with vertices ~(2,-1)~, ~(5,-1)~ and ~(2,1)~ through 90° clockwise about the origin. Give all three images in order.","s7TurningRoof",[2,-1,0,1,1,0],[-1,-2,-1,-5,1,-2],
  "Right becomes down and up becomes right.","The horizontal base becomes vertical at horizontal coordinate −1, giving ~(-1,-2)~ and ~(-1,-5)~.","The last point goes to ~(1,-2)~.","ordered");
ask("Congruent after turning","A house outline is turned repeatedly through 90° about a fixed origin. Select all true statements.","s7TurningRoof",[-2,1,1,3,0,1],"Every image is congruent to the original|A half turn gives the same final position in either direction|Four quarter turns in one direction restore every vertex",
  "Think about the distance of each vertex from the centre and the angles between the sides.","All lengths and angles are preserved. Two quarter turns give the same half turn in either direction.","Four restore the starting positions. The roof need not still point upwards after fewer turns.",
  ["Every image is congruent to the original","The roof always points up","A half turn gives the same final position in either direction","Four quarter turns in one direction restore every vertex"]);
ask("A shorter instruction","A corner starts at ~(-4,2)~ and makes three 90° clockwise turns about the origin. Give the total clockwise angle, the equivalent smaller anticlockwise angle in degrees and the final point.","s7TurningRoof",[-4,2,0,3,1,1],[270,90,-2,-4],
  "Use a full turn of 360°.","Three clockwise turns total 270°. One anticlockwise turn of 90° reaches the same place.","The original corner goes two left and four down, reaching ~(-2,-4)~.","ordered");

section("Exit check",reader,7,[31,32,33],"Check the centre, direction and area independently.");
ask("Exit · around the origin","Point ~(-2,6)~ turns 90° clockwise about the origin. Give the image coordinates and the coordinates after a further 90° clockwise.","pmTurn",[-2,6,0,0,3,0,0],[6,2,2,-6],
  "Turn left to up, and up to right.","The first turn gives ~(6,2)~.","A further turn completes 180°, giving ~(2,-6)~.","ordered");
ask("Exit · a different centre","A point ~(5,1)~ turns 180° about ~(2,3)~. Give the horizontal and vertical changes from the centre to the original point, then the image coordinates.","pmTurn",[5,1,2,3,2,0,0],[3,-2,-1,5],
  "A half turn goes equally far beyond the centre.","The original displacement is three right and two down.","Go three left and two up from the centre to reach ~(-1,5)~.","ordered");
ask("Exit · the shared square","A 6 by 2 rectangle with lower left at the origin turns 90° anticlockwise about its centre ~(3,1)~. Give its area, the overlap area and the combined area.","s7TurningTiles",[6,2,3,1,1,0],[12,4,20],
  "The common region is as wide as the shorter side.","Each copy has area twelve. The central square has sides of two and area four.","Count that square only once, giving ~12+12-4=20~ square units.","ordered");

export const turnShapesDeck=assemble(lowerLessons[71],groups,cards,{model:"s7TurningRoof",seed:[1,1,1,0,0,1]},{
  hook:"After a quarter turn, the outline of a square can look unchanged. Can you show that its corners have moved?",
  objective:"Rotate shapes 90° and 180° about a given centre, track corresponding points and explain why a turned image is congruent.",
  success:"I can count offsets from the correct pivot, specify the direction, compare successive images and count a shared region only once.",
  codes:"7Gp.05 · 7Gg.02",
  homework:"Mark three vertices of a scalene triangle on squared paper. Make three successive 90° anticlockwise turns about the origin. Record the coordinates of one vertex after each turn. Check by tracing, then predict a half turn about a different centre and test your prediction.",
  examples,notes:[
    ["Specify","Give the centre, angle and direction. For a half turn either direction gives the same image."],
    ["Quarter turn","About the origin, 90° anticlockwise sends ~(x,y)~ to ~(-y,x)~ and clockwise sends it to ~(y,-x)~."],
    ["Other centres","Use horizontal and vertical steps from the centre, turn these steps, then begin at the same centre."],
    ["Congruence","Rotation keeps all corresponding lengths and angles equal."],
    ["Overlap","When combining the areas of two copies, subtract any shared area once."]
  ]
});
