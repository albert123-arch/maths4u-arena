import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-scales-coordinates",moves="lower-0862-s7-transformations",shapes="lower-0862-s7-shapes-lines";

section("Check a site plan",reader,10,[1,2],"Write down the units next to every length. Recover a key from a known stretch and check another length by reversing the calculation.",
  ["Calibrate the plan","A 20 m footbridge measures 5 cm on a plan. Each centimetre stands for 4 m or 400 cm. The scale is ~1:400~. A 14 m path should be drawn as ~14\\div4=3.5~ cm."]);
ask("A path to the courts","The 15 cm line along a fence on a plan represents 45 m. Give the metres per cm, the scale denominator and the length in metres of an 8 cm line. Then give the drawing length for a 21 m wall in cm.","s7PlanScale",[15,45,8,0],[3,300,24,7],
  "Start with the fence. Compare the result in metres with the ratio in centimetres.","Each drawing centimetre represents 3 m, so the scale is ~1:300~. Eight centimetres represent 24 m.","Use the key in reverse for the wall. Dividing 21 by 3 gives 7 cm.","ordered");
ask("Two legs of a run","On a map of scale ~1:12500~ the track runs 6.4 cm east and 4.8 cm north. Give the two real lengths in metres, the total one-way distance in km and the map distance in cm for a different 500 m track.","s7RouteKey",[6.4,4.8,125,0],[800,600,1.4,4],
  "The key represents 125 m per centimetre.","Multiply both leg lengths by 125. The distances are 800 m and 600 m. Together they make 1400 m, or 1.4 km.","For 500 m divide by 125 to obtain 4 cm.","ordered");

section("Locate the corners",shapes,10,[3,4],"Work from ordered pairs without a grid. Use equal lengths to recover a point and explain each move.",
  ["Signs and lengths","If two points lie at heights −3 and 9 on a vertical line, the gap is 12 units. The halfway point is six units up from −3, at height 3. The horizontal coordinate does not change."]);
ask("A marked interval","Points ~P=(-6,-4)~ and ~Q=(-6,10)~ are joined. Give the length PQ, the coordinates halfway from P to Q, and the distance of that halfway point from the x-axis.","s7Aligned",[-4,10,-6,1,0,0],[14,-6,3,3],
  "The vertical distance uses the two heights.","The length is ~10-(-4)=14~. Moving up seven from P gives ~(-6,3)~.","The midpoint lies three units above the x-axis.","ordered");
ask("Rebuild the tiling","Six congruent rectangles fill three columns and two rows. The outside lower left and upper right corners are ~(-9,-6)~ and ~(6,6)~. Give one tile’s width and height, then the point two columns right and one row up from the lower left.","s7SixTiles",[-9,-6,5,6,0],[5,6,1,0],
  "Work from the outside spans. The marked point P in the model is one column before the required point.","The width is ~15\\div3=5~ and height ~12\\div2=6~.","Move ten right and six up from ~(-9,-6)~ to reach ~(1,0)~.","ordered");

section("Slide or reflect?",moves,12,[5,6,7],"Check a translation using matching changes. Test a reflection using equal perpendicular distances.",
  ["Two operations on the same point","Starting at ~(2,1)~, sliding three left gives ~(-1,1)~. Reflecting the original point in the y-axis gives ~(-2,1)~. The first uses a fixed displacement. For the second, the distance moved depends on the point’s distance from the mirror."]);
ask("Two moves on a triangle","A triangle starts at ~A=(-2,1)~, ~B=(2,1)~ and ~C=(-2,3)~. It moves 6 right and 4 down, then 3 left and 2 up. Give the total signed changes across and up, then the final coordinates of B and C in order.","s7SlideChain",[-2,1,6,-4,-3,2,2,1],[3,-2,5,-1,1,1],
  "Add the two horizontal steps separately from the two vertical steps.","The net translation is three right and two down. This gives ~B'=(5,-1)~.","The same move gives ~C'=(1,1)~. The difference between C and B stays unchanged.","ordered");
ask("A mirror on the horizontal axis","Reflect a triangle with vertices ~(2,-1)~, ~(6,-1)~ and ~(2,1)~ in the x-axis. Give all three image coordinate pairs in order and the length of the reflected horizontal side.","s7AxisMirror",[2,-1,0,1,1,0],[2,1,6,1,2,-1,4],
  "The mirror may pass through the triangle. Keep the first coordinate unchanged.","The images are ~(2,1)~, ~(6,1)~ and ~(2,-1)~. Two vertices exchange positions.","The horizontal side still measures four units.","ordered");
ask("A hidden coordinate axis","A reflection takes ~(-5,3)~ to ~(5,3)~. Give their midpoint, then the image of ~(-2,-4)~ in the same mirror and the distance from that second point to its image.","s7AxisMirror",[-5,3,1,0,1,1],[0,3,2,-4,4],
  "Find the axis halfway between the known pair.","The midpoint is ~(0,3)~. The joining line is horizontal, so the mirror is the y-axis.","The second point goes to ~(2,-4)~. The full gap is four units.","ordered");

section("Turn or change size?",moves,17,[8,9,10],"Use the centre to find image points. Justify which transformations preserve every length.",
  ["Use the centre twice","A point is 3 right and 1 down from a pin. A clockwise quarter turn makes that 1 left and 3 down. An enlargement by factor 2 from the same pin instead makes it 6 right and 2 down. Begin both moves from the pin."]);
ask("A new pin","A point at ~(4,3)~ is turned 90° anticlockwise about ~(1,-1)~. Give the original signed horizontal and vertical offsets from the centre, the new offsets and the final point.","pmTurn",[4,3,1,-1,1,0,1],[3,4,-4,3,-3,2],
  "The pin is below and to the left of the point.","Three right and four up becomes four left and three up.","Adding the new steps to the pin gives ~(1-4,-1+3)=(-3,2)~.","ordered");
ask("After two quarter turns","A house has one corner at ~(2,-3)~ and a roof peak at ~(4,1)~. Rotate the whole house about the origin twice by 90° clockwise. Give the peak after the first turn, then the corner and the peak after the second.","s7TurningRoof",[2,-3,1,1,1,1],[1,-4,-2,3,-4,-1],
  "Use one clockwise turn on the peak, then a half turn on both original points.","The first turn sends the peak to ~(1,-4)~.","The two turns together reverse both signs. The corner becomes ~(-2,3)~ and the peak becomes ~(-4,-1)~.","ordered");
ask("A similar flag","A triangular flag has corners ~A=(1,1)~, ~B=(4,1)~ and ~C=(1,3)~. Enlarge from A until the image base is 12 units long. Give the factor, the image coordinates of B and C, then the angle at A in degrees.","s7FromCentre",[1,1,1,1,4,1,0],[4,13,1,1,9,90],
  "Use the length of AB to find the multiplier.","The original base measures 3. Factor 4 gives twelve right and eight up from A, producing ~(13,1)~ and ~(1,9)~.","The horizontal and vertical edges are still perpendicular. The angle at A is 90°.","ordered");

section("Exit check",moves,11,[11,12,13],"Solve each problem independently and explain which quantity stays fixed.");
ask("Exit · a path on a grid","A path runs from ~(-5,2)~ to ~(7,2)~. Each grid unit represents 25 m. Give the length in grid units and in metres, then the map length in cm for a scale of ~1:5000~.","s7Aligned",[-5,7,2,0,0,0],[12,300,6],
  "The height is fixed. Convert the map key to metres per centimetre.","The gap of twelve units represents 300 m.","One map centimetre stands for 50 m, so six centimetres are needed.","ordered");
ask("Exit · describe the change","A student compares transformations of a triangle. Select every true statement.","s7AxisMirror",[1,2,1,1,1,1],"A translation preserves every side length|A reflection preserves corresponding angle sizes|A half turn gives a congruent image",
  "Test each claim on a scalene triangle so that the corners are distinguishable.","Translations, reflections and rotations all preserve corresponding lengths and angles.","Enlargement by factor 2 changes lengths while keeping angles fixed. The copy is similar and larger.",
  ["A translation preserves every side length","A reflection preserves corresponding angle sizes","An enlargement by factor 2 doubles the angles","A half turn gives a congruent image"]);
ask("Exit · a larger rectangle","A 5 by 4 rectangle becomes a similar 15 by 12 rectangle. Give the factor and the two perimeters, then the increase in perimeter.","s7FrameCheck",[5,4,3,0,0],[3,18,54,36],
  "Compare each image side with its partner.","The side factors are both three. The perimeters are ~2(5+4)=18~ and ~2(15+12)=54~.","The perimeter has increased by 36 units.","ordered");

export const positionReviewDeck=assemble(lowerLessons[73],groups,cards,{model:"s7RouteKey",seed:[4,2,125,0]},{
  hook:"A map changes distances, a mirror changes the way a shape faces, and a turn moves most points. Which changes can you detect just by measuring a side?",
  objective:"Interpret a map scale, reason from aligned coordinates and distinguish translations, reflections, rotations and enlargements.",
  success:"I can check my units and corresponding vertices and explain which transformations give a congruent image.",
  codes:"7Gp.01 · 7Gp.02 · 7Gp.03 · 7Gp.04 · 7Gp.05 · 7Gp.06 · 7Gg.02 · TWM.02 · TWM.04",
  homework:"Make a small map with a scale and a triangular building. Write four separate instructions, one each for a translation, a reflection, a rotation and an enlargement. Give a partner the starting coordinates. Check a corresponding side and one vertex in every answer.",
  examples,notes:[
    ["Key","Use matching units for a ratio. A key can then be expressed in metres per centimetre."],
    ["Length","Compare the coordinate that changes along a horizontal or vertical segment."],
    ["Translation","All vertices have the same signed steps across and up."],
    ["Reflection","The mirror cuts the join between a point and its moving image in half at right angles."],
    ["Rotation","Turn the steps from a centre, then measure the new steps from that same centre."],
    ["Enlargement","Scale lengths by one factor and preserve corresponding angles."]
  ]
});
