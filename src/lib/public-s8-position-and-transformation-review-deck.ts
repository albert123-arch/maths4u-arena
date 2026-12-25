import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-angles-bearings";

const mid="lower-0862-s8-constructions-midpoints",slides="lower-0862-s8-translations-reflections",turns="lower-0862-s8-rotations-enlargements";
const half="s8HalfStep",trace="s8VectorTrace",fold="s8MirrorGap",sweep="s8RotationSweep",rays="s8RaySteps";

section("Choose the north line",reader,9,[1,2,3,4],
  "Mark the starting point of each leg. Use a clockwise angle from its own north line. A turn describes a change of direction. A bearing describes the direction itself.",
  ["A return route","A path is 22° west of south. Its bearing is 202°. The reverse bearing is 022°. In both cases the acute angle with the north–south line is 22°."]);
ask("Start at the tower","From a tower the gate is 9° east of north. Enter the bearing of the gate from the tower.","brTurn",[0,9,1,1],"009",
  "Read clockwise from north at the tower.","The clockwise turn is 9°.","A three-digit bearing needs two zeros at the start, giving 009°.","bearing");
ask("Change the origin","A light is on bearing 284° from a boat. Find the bearing of the boat from the light.","brReturn",[284,0,1],"104",
  "The second journey goes back along the same line.","Subtract a half-turn from 284°.","The reverse bearing is 104°.","bearing");
ask("Turn towards the jetty","A boat arrives on bearing 028° and turns 65° left. Give the new three-figure bearing.","s8WaypointTurn",[28,65,0,0],"323",
  "A left turn decreases the bearing.","Subtract to obtain ~28°-65°=-37°~.","Add 360° to get the bearing 323°.","bearing");
ask("Two crossing routes","Two routes from a lighthouse have bearings 319° and 053°. What is the smaller angle between the routes in degrees?","s8WaypointTurn",[319,94,1,0],94,
  "Use the angle that crosses north.","The first ray is 41° west of north. The second is 53° east of north.","Add 41° and 53° to get 94°.");

section("Verify halfway positions",mid,7,[5,6],
  "For a midpoint, average x with x and y with y. To reverse the calculation, double the midpoint coordinates before subtracting the known endpoint.",
  ["A quick check","The points (2, −3) and (6, 9) have midpoint (4, 3). Each half of the journey changes the coordinates by (2, 6)."]);
ask("A bridge across zero","The endpoints of a bridge are (−7, 9) and (4, −3). Enter the midpoint, x then y.",half,[-7,9,4,-3,0],[-1.5,3],
  "An odd coordinate sum gives a half-unit.","The sums are −3 and 6.","Halving gives (−1.5, 3).","ordered");
ask("A missing station","A station S is at (6, −5). The midpoint of ST is (1, 2). Find T, x then y.","s8RecoverEnd",[6,-5,1,2,0],[-4,9],
  "Move from S to the midpoint, then repeat.","The first move is (−5, 7).","Adding that to (1, 2) gives (−4, 9).","ordered");

section("Track corresponding vertices",slides,13,[7,8,9,10,11,12],
  "A translation has the same displacement at every corner. A reflection uses the same perpendicular bisector for all moving pairs. Look at two or more labelled vertices before identifying the transformation.",
  ["Two joins","A to A′ is four right and B to B′ is two right. This rules out a translation. A vertical mirror may still work if both joins have the same halfway x coordinate."]);
ask("The vector from A","A triangle has A(−2, 1) and A′(4, −4). Give the translation vector, horizontal entry first.",trace,[-2,1,6,-5,1,100,1],[6,-5],
  "Subtract the original from the image.","The horizontal change is ~4-(-2)=6~.","The vertical change is ~-4-1=-5~.","ordered");
ask("Apply the vector","Move B(2, 1) by ~\\begin{pmatrix}6\\\\-5\\end{pmatrix}~. Give its image, x then y.",trace,[2,1,6,-5,0,50,1],[8,-4],
  "The upper entry moves the point across.","Add 6 to 2 and subtract 5 from 1.","The result is (8, −4).","ordered");
ask("Undo the vector","After a translation by ~\\begin{pmatrix}6\\\\-5\\end{pmatrix}~, C′ is (4, −2). Give C, x then y.",trace,[-2,3,6,-5,0,100,1],[-2,3],
  "Reverse both changes.","Move six left and five up from C′.","The original point is (−2, 3).","ordered");
ask("Audit a proposed slide","A moves from (0, 0) to (4, 1) and B from (4, 0) to (4, 5). Which conclusion follows?","s8ImageTest",[0,0,4,1,1,2],"The two moves differ",
  "Compare corresponding changes.","A moves (4, 1). B moves (0, 5).","These are different, so one translation cannot produce both.",["The two moves differ","Both move four right","The translation is (0, 5)"]);
ask("A vertical mirror","Reflect (−2, 7) in ~x=3~. Give the image, x then y.",fold,[-2,7,0,3,0,0],[8,7],
  "Keep the height fixed.","The original is five units left of the mirror.","The image is five units right, at (8, 7).","ordered");
ask("A falling diagonal","A point (−6, 2) reflects in ~y=-x~. Enter the image, x then y.",fold,[-6,2,3,0,0,0],[-2,6],
  "Swap the coordinates, then reverse both signs.","The swapped pair is (2, −6).","Negate both to get (−2, 6).","ordered");

section("Find the centre",turns,12,[13,14,15,16],
  "A rotation keeps the distance to a centre fixed. An enlargement scales that distance. Decide whether the angle at the centre or the ratio along a ray explains the movement.",
  ["A labelled ray","From centre (1, 1) a point at (4, 1) is three units east. A left quarter-turn gives (1, 4). Doubling the distance on the original ray gives (7, 1)."]);
ask("Rotate a corner","Turn (5, −1) through 90° clockwise about (2, 1). Give the image coordinates.",sweep,[5,-1,2,1,90,1,0],[0,-2],
  "Begin with the move (3, −2) from the pin.","A clockwise quarter-turn gives (−2, −3).","Add back (2, 1) to reach (0, −2).","ordered");
ask("Find the pivot","A half-turn takes (−4, 3) to (2, 9). Find the centre, x then y.","s8RotationHunt",[-4,3,2,9,2,0],[-1,6],
  "For a half-turn the pin is halfway along the join.","The coordinate means are ~(-4+2)/2~ and ~(3+9)/2~.","The pin is (−1, 6).","ordered");
ask("Enlarge a vertex","Enlarge (2, 1) by scale factor 3 from (−1, 2). Give the image, x then y.",rays,[2,1,-1,2,3,1,1],[8,-1],
  "Scale the move from the centre.","Triple (3, −1) to obtain (9, −3).","Add the centre (−1, 2) to reach (8, −1).","ordered");
ask("Reverse an enlargement","An enlargement with factor 3 sends A(1, 2) to A′(7, 4). Locate the centre, x then y.","s8CentreRays",[1,2,7,4,3,1,0],[-2,1],
  "There are two equal steps from A to its image.","Halving (6, 2) gives one step of (3, 1).","Go back one step from (1, 2) to (−2, 1).","ordered");

section("Distinguish similar-looking moves",slides,13,[17,18,19,20,21],
  "A single matching pair rarely identifies a transformation. Try another point. A prediction that fails on one labelled corner rules out the whole rule.",
  ["One pair is ambiguous","Moving (1, 0) to (−1, 0) could be a reflection in the y-axis or a half-turn about the origin. A second point at (1, 2) goes to (−1, 2) in the first case and (−1, −2) in the second."]);
ask("Which mirror works?","P(3, −1) maps to P′(−1, 3). Which line is the mirror?","s8GuessMirror",[3,-1,-1,3,0],"y = x",
  "Look at the order of the coordinates.","The coordinates swap. The midpoint (1, 1) lies on the rising diagonal.","The join is perpendicular to that diagonal, so the mirror is y = x.",["x = 1","y = 1","y = x","y = −x"]);
ask("A second witness","Both reflection in ~y=x~ and a half-turn about the origin map (3, −3) to (−3, 3). A second point (2, 5) goes to (5, 2). Which rule matches both?",fold,[2,5,2,0,0,1],"Reflection",
  "Test the second pair.","Swapping coordinates gives (5, 2). Changing both signs would give (−2, −5).","Only the reflection works for both pairs.",["Reflection","Half-turn","Both"]);
ask("Test an invariant","A shape has a side of length 5. The corresponding side measures 15. Which listed operation could produce it?","s8ScaleTest",[5,4,15,12],"Enlargement by factor 3",
  "Compare the image length with the original length.","The ratio is ~15/5=3~.","A rigid motion keeps the side length at 5. The enlargement can triple it.",["Translation","Reflection","Enlargement by factor 3","Half-turn"]);
ask("Combine two moves","Translate (1, −2) by (3, 4) and then reflect the result in the y-axis. Give the final coordinates.",fold,[4,2,0,0,0,1],[-4,2],
  "Find the intermediate point first.","The translation gives (4, 2).","Reflecting changes the sign of x, giving (−4, 2).","ordered");
ask("Reverse the order","Reflect (1, −2) in the y-axis first and then translate by (3, 4). Give the final coordinates.",trace,[-1,-2,3,4,0,100,1],[2,2],
  "Reflect the original point.","The first step gives (−1, −2).","Add the displacement to get (2, 2). Reversing the order changes the result.","ordered");

section("Exit · three different checks",turns,6,[22,23,24],"Check a reverse bearing, a rotation and an enlargement with a short justification.");
ask("Exit · a reverse leg","A ferry sails on a bearing of 263°. Give the reverse bearing in three figures.","brReturn",[263,0,1],"083",
  "Use a half-turn.","Subtract 180° to obtain 83°.","Write the answer as 083°.","bearing");
ask("Exit · a fixed pin","Rotate (−3, 2) through 180° about (1, −1). Find the image coordinates.",sweep,[-3,2,1,-1,180,0,0],[5,-4],
  "The pin is the midpoint of the join.","From (−3, 2) to the pin the move is (4, −3).","Repeat it from the pin to reach (5, −4).","ordered");
ask("Exit · compare distances","A corner 7 units from an enlargement centre ends 28 units from it. Give the scale factor and the length of the gap from the original corner to its image.",rays,[7,0,0,0,4,0,1],[4,21],
  "Use a ratio for the factor and a difference for the gap.","Divide 28 by 7 to get factor 4.","The gap on the ray is ~28-7=21~ units.","ordered");

export const positionReview8Deck=assemble(lowerLessons[157],groups,cards,{model:sweep,seed:[2,1,0,0,90,0,1]},{
  hook:"Two different transformations place one corner in the same position. What other evidence could tell them apart?",
  objective:"Review bearings and midpoints, then use corresponding points to perform and identify four transformations.",
  success:"I can state the necessary information for each move and justify why a proposed description works or fails.",
  codes:"8Gp.01 · 8Gp.02 · 8Gp.03 · 8Gp.04 · 8Gp.05 · 8Gp.06 · TWM.05 · TWM.07",
  homework:"Create a labelled map with two stations, a midpoint and a triangular shelter. Give a bearing between the stations and move the shelter using two transformations. Ask someone to reconstruct the map and test whether swapping the moves changes the final position.",
  examples,notes:[
    ["Bearing","Measure clockwise from north and use three digits."],
    ["Midpoint","Average each coordinate separately."],
    ["Translation","Every point moves by the same vector."],
    ["Reflection","The mirror bisects each non-zero join at right angles."],
    ["Rotation","Give the pin, angle and direction unless it is a half-turn."],
    ["Enlargement","Specify the centre and scale factor."]
  ]
});
