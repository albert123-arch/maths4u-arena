import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-polygons-angles";

const fan="polyFan",turn="s9TraceTurns",chart="polyChart",tile="polyTile",honey="s9Honey",mix="polyMix",ring="s9Inscribe";
section("Derive the interior angle sum",reader,12,[1,2,3,4,6],
  "A polygon is simple here, so its boundary does not cross itself. For a convex polygon, draw all diagonals from one vertex. These divide the interior into triangles without gaps or overlaps. For a concave polygon you may need to use more than one starting vertex to keep the cuts inside.",
  ["Start at one vertex","A convex hexagon has three vertices that are neither the chosen vertex nor its neighbours. Draw those three diagonals to make four triangles. The total of the six interior angles is 4 × 180° = 720°."]);
ask("A single diagonal","Draw a convex quadrilateral and one diagonal. How many triangles cover the shape?",fan,[4,2,0],2,
  "The diagonal joins opposite vertices.","There is one triangle on each side of the diagonal.","Two triangles give all the interior angles, for a sum of 360°.");
ask("Count the fan","From one vertex of a convex pentagon draw every possible diagonal. How many triangles have you made?",fan,[5,1,0],3,
  "Two other vertices are neighbours of the starting point.","You can draw two diagonals inside the pentagon.","They split the pentagon into three triangles.");
ask("A heptagon changes shape","Find the sum of the interior angles in degrees of an irregular convex heptagon.",fan,[7,2,0],900,
  "Count triangles rather than equal angles.","Four diagonals from one vertex give five triangles.","The total is 5 × 180° = 900°. Moving a vertex while keeping the shape convex leaves the count unchanged.");
ask("Generalise the fan","In a convex polygon with n sides, how many diagonals can be drawn from one chosen vertex? Give an expression in n.",fan,[9,1,0],"n-3",
  "Exclude the chosen vertex and its two neighbours.","There are n vertices. Three do not provide a diagonal from the chosen one.","This leaves n − 3 diagonals and therefore n − 2 triangles.","collected");
ask("Convince a partner","Which argument proves that the sum of the interior angles of a convex n-sided polygon is ~(n-2)180°~?",fan,[10,2,0],"The n − 2 triangles account for every interior angle exactly once",
  "Explain what happens to an angle split by a diagonal.","The triangle angles at each vertex join to make the original angle there. The triangle interiors neither overlap nor leave gaps.","There are n − 2 triangles, each contributing 180°. Equal sides are unnecessary.",["Every polygon has equal angles","The n − 2 triangles account for every interior angle exactly once","There is one triangle for every edge"]);
ask("Work backwards","A simple polygon has interior angle sum 2340°. Find its number of sides.",fan,[11,1,0],15,
  "First find the number of triangles.","2340 ÷ 180 = 13, so n − 2 = 13.","Add 2 to obtain 15 sides.");

section("Connect interior angles with turns",reader,15,[7,8,9,10,12,13],
  "Walk clockwise along a simple polygon, turning to follow each successive side. The signed turns total 360°. A turn in the opposite direction is negative. At each vertex the interior angle plus the signed turn is 180°. For a regular polygon all the turns are equal.",
  ["The pencil test","Place a pencil along the first edge of a rectangle. Rotate it to match each new edge in order. Four quarter-turns make 360°. On a different convex quadrilateral the four turns may differ but the total stays 360°."]);
ask("A complete walk","Walk around a convex irregular octagon clockwise. What is the total exterior turn in degrees?",turn,[8,2,0,0],360,
  "Return to the original heading after one circuit.","The direction makes one complete clockwise revolution.","The sum is 360° even though the turns need not be equal.");
ask("An individual turn","One interior angle of a convex polygon is 127°. Find the adjacent exterior angle in degrees.",turn,[7,2,1,1],53,
  "Continue the incoming side in a straight line.","The interior angle and the turn form a straight angle.","180° − 127° = 53°. The model shows the same rule for other angles.");
ask("A turn back","A simple polygon has a reflex interior angle of 215°. What signed turn in degrees occurs there during a clockwise walk? Use a minus sign for a turn back.",turn,[6,3,1,0],-35,
  "The interior angle plus the signed turn still equals 180°.","Calculate 180° − 215° = −35°.","This vertex uses a 35° anticlockwise turn. Adding unsigned magnitudes would overcount.");
ask("A regular fifteen-sided sign","Find its total interior angle sum in degrees using a fan.",fan,[15,1,0],2340,
  "Subtract 2 from the number of sides.","The sign splits into 13 triangles.","The angle sum is 13 × 180° = 2340°.");
ask("Equal exterior turns","Each exterior turn of a regular polygon is 24°. How many sides does it have?",chart,[12],15,
  "Divide a full turn by the turn at one corner.","There are 360 ÷ 24 = 15 turns.","A polygon has as many vertices as edges, so there are 15 sides.");
ask("Two checks","Find one interior angle in degrees of a regular 15-sided polygon. Check by two methods.",chart,[15],156,
  "Use either the interior total or a single exterior angle.","(15 − 2) × 180° ÷ 15 = 156°.","Alternatively, the turn is 360° ÷ 15 = 24°, leaving 180° − 24° = 156°.");
ask("Deduce a missing turn","A robot follows a convex pentagon. The first four exterior turns are 68°, 81°, 53° and 74°. Find its fifth turn in degrees.",turn,[5,2,0,0],84,
  "The model shows why the whole turn is fixed. Use the given values for this robot.","The known turns total 276°.","The final turn is 360° − 276° = 84°. An average turn of 72° need not be the last turn.");

section("Complete an angle table",reader,12,[14,15,17,18,19],
  "Build a table with the number of sides, the interior sum, one regular interior angle and one regular exterior angle. Only divide the total by the number of vertices if all the relevant angles are equal. For a tiling, angles meeting at a point must fill exactly 360°.",
  ["One row, two checks","For a regular nonagon the interior total is 7 × 180° = 1260°. Divide by 9 to get 140°. The exterior turn is 360° ÷ 9 = 40°, checking that 140° + 40° = 180°."]);
ask("Complete the sum column","For polygons with 5, 8 and 11 sides, enter the three interior angle sums in degrees in the given order.",fan,[8,1,0],[540,1080,1620],
  "Find n − 2 in each row.","The triangle counts are 3, 6 and 9.","Multiplying each count by 180° gives 540°, 1080° and 1620°.","ordered");
ask("Complete the turn column","A table lists regular polygons with 8, 12 and 20 sides. Give their exterior angles in degrees, in that order.",chart,[8],[45,30,18],
  "Divide 360° by the number of sides, row by row.","360° ÷ 8 = 45° and 360° ÷ 12 = 30°.","The last row gives 360° ÷ 20 = 18°.","ordered");
ask("A many-sided rim","Each interior angle of a regular rim is 171°. How many sides has it?",chart,[30],40,
  "Use the small exterior turn.","The exterior angle is 180° − 171° = 9°.","The rim has 360 ÷ 9 = 40 sides.");
ask("Double the sides","A regular polygon changes from 40 sides to 80 sides. By how many degrees does each interior angle increase?",chart,[40],4.5,
  "Compare the turns first.","The exterior angles are 9° and 4.5°. The corresponding interiors are 171° and 175.5°.","The increase is 175.5° − 171° = 4.5°. The exterior angle halves.");
ask("Test pentagon tiles","Three regular pentagons meet at a vertex without overlap. How many degrees of space remain?",tile,[5,3],36,
  "One pentagon has five equal interior angles.","Each angle is 540° ÷ 5 = 108°. Three use 324°.","The gap is 360° − 324° = 36°. A fourth pentagon would overlap.");
ask("Fill a missing interior angle","A convex hexagon has five angles of 112°, 125°, 98°, 137° and 129°. Find the remaining angle in degrees.",fan,[6,2,0],119,
  "An irregular hexagon still has a fixed total.","The total is 720° and the five angles sum to 601°.","Subtracting gives 119°. Dividing by six would give the mean.");

section("Tessellations and nested polygons",reader,14,[20,21,22,23,24],
  "A zero gap checks one vertex. To justify a tessellation show how edges match and the arrangement can continue across the plane. A regular hexagon has equal sides and interior angles of 120°. Repeating a row and fitting the next row into its gaps produces a honeycomb.",
  ["Build a local pattern","A square and two regular octagons contribute 90° + 135° + 135° = 360°. To extend the pattern, line up equal octagons in rows and fill the square gaps with tiles of the same side length."]);
ask("Three equal neighbours","Three identical regular polygons meet edge to edge at each vertex without a gap. How many sides does each polygon have?",tile,[6,3],6,
  "Use the angle at the meeting point to find the exterior angle.","Each interior angle is 360° ÷ 3 = 120°. The exterior angle is 60°.","360° ÷ 60° = 6 sides. Equal hexagons can repeat in offset rows with matching edges.");
ask("A honeycomb boundary","Six regular hexagons surround a central one. Each has side 2 cm. Each outer tile touches the centre and its two outer neighbours. Find the perimeter of the complete patch in centimetres.",honey,[0,2,0,0],36,
  "Count exposed sides, or remove two copies of every join.","Seven tiles have 42 sides counted separately. Six joins meet the centre, and six more join the ring. Remove 2 × 12 = 24 sides.","The 18 exposed edges each measure 2 cm, so the total is 36 cm.");
ask("A possible regular polygon?","A designer wants a regular polygon with each exterior angle exactly 14°. Is this possible?",chart,[25],"No, 360 divided by 14 is not an integer",
  "A polygon needs a whole number of sides.","25 turns give 350° and 26 give 364°.","No whole number of identical 14° turns makes exactly 360°, so the design cannot close as a regular polygon.",["Yes, 25 sides","Yes, 26 sides","No, 360 divided by 14 is not an integer"]);
ask("An octagon inside an octagon","Join consecutive side midpoints of a regular octagon. The new octagon is regular by rotational symmetry. What is the difference in degrees between an original interior angle and a new interior angle?",ring,[4,38,4],0,
  "Compare the number of sides. Both figures are regular.","The new vertices are equally far from the centre and advance in steps of 45°. Each octagon has interior angle 135°.","Their difference is zero. Size and orientation have changed, but the angles agree.");
ask("An unknown third tile","At one point an equilateral triangle, a regular dodecagon and a third regular polygon fit exactly. How many sides must the third polygon have?",mix,[3,12,6],12,
  "Use the interior angle of the dodecagon and the angle sum at a point.","The triangle gives 60° and the dodecagon gives 150°. The remaining angle is 150°.","An interior angle of 150° means an exterior angle of 30°. This requires 12 sides.");

section("Exit check",reader,7,[25,26,27],
  "Decide which quantity is known. A total interior sum, one interior angle and one exterior angle require different calculations.");
ask("Exit · From sum to sides","Find the number of sides of a polygon whose interior angles total 1980°.",fan,[10,1,0],13,
  "Divide the sum by 180° first.","1980 ÷ 180 = 11 triangles.","Since the triangle count is n − 2, there are 13 sides.");
ask("Exit · From an angle to a turn","A regular polygon has interior angle 165°. Find its number of sides.",chart,[18],24,
  "The exterior angle is supplementary to the interior angle.","Each turn is 180° − 165° = 15°.","360° ÷ 15° = 24, so there are 24 sides.");
ask("Exit · A mixed vertex","Two regular octagons meet at a point. What interior angle in degrees must a third tile contribute there to close the gap?",mix,[8,8,3],90,
  "Calculate a single octagon angle first.","Each octagon has interior angle 180° − 360°/8 = 135°.","Two occupy 270°, leaving 90°. A square supplies this angle.");
export const walk9Deck=assemble(lowerLessons[215],groups,cards,{model:turn,seed:[6,2,0,0]},{
  hook:"Walk around a polygon and return to your original direction. What stays fixed as the corners move?",
  objective:"Derive interior angle sums, use the exterior turn total and justify angle calculations in tilings and nested figures.",
  success:"I can explain the triangle count, account for a turn back at a dent and test whether regular tiles fit.",
  codes:"9Gg.07 · 9Gg.08 · TWM.01 · TWM.02 · TWM.04",
  homework:"Use a pencil as a direction marker round a pentagon, a convex hexagon and a polygon with a dent. Record the signed turns and explain their total. Find two different regular tile combinations that fit at a vertex and try to extend one into a repeating patch.",
  examples,notes:[
    ["Interior","A simple n-sided polygon has interior sum ~(n-2)180^\\circ~."],
    ["Turning","A complete clockwise walk gives 360° when clockwise turns are positive."],
    ["Regular","Divide 360° by n for one exterior angle. Subtract it from 180° for one interior angle."],
    ["Tiling","Check the total at a point, then show how edges match as the patch grows."],
    ["Reverse","A proposed regular exterior angle must divide 360° into a whole number of turns."]
  ]
});
