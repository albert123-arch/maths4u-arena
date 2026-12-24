import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-polygons-circles",solids="lower-0862-s8-solids";

section("Getting started · fold and turn",reader,6,[1,3,6,8],"Imagine folding along a straight line or turning about the centre. Count a match only when the entire outline coincides.",
  ["Two different tests","A rectangular card measuring 5 cm by 3 cm has two mirror lines through its centre. A half-turn makes the outline match. Its rotational order is two, counting 180° and 360°."]);
ask("Triangular flag","A plain equilateral triangle is folded along each line from a vertex to the midpoint of the opposite side. Give the number of successful folds and the number of vertices on each fold line.","s8FoldTurn",[3,0,0,1,0],[3,1],
  "Try one vertex and the edge directly opposite it.","Each of the three vertices gives one matching fold.","There are three folds. Each line passes through one vertex and one side midpoint.","ordered");
ask("Corner to corner","For a square, give the number of mirror lines through opposite vertices and then the number through opposite side midpoints.","s8FoldTurn",[4,0,0,1,0],[2,2],
  "One diagonal uses two opposite vertices.","Four vertices give two diagonals.","The four side midpoints also give two lines. All four are mirrors.","ordered");
ask("Odd number of corners","A regular pentagon has a corner at the top. How many mirror lines pass through a vertex? How many pass through two vertices?","s8FoldTurn",[5,1,0,1,0],[5,0],
  "Follow each line out of the other side of the polygon.","Each of the five vertices gives a mirror line.","The other end meets a side midpoint, so none joins two vertices.","ordered");
ask("A hexagonal frame","Give the total number of mirror lines of a regular hexagon and the number of these that avoid every vertex.","s8FoldTurn",[6,2,0,1,0],[6,3],
  "Separate corner mirrors from midpoint mirrors.","Three join opposite corners and three join opposite side midpoints.","There are six altogether, including three that miss every corner.","ordered");
ask("Turn a triangle","For an equilateral triangle give the smallest positive matching turn in degrees, then the rotational order.","s8FoldTurn",[3,0,1,0,0],[120,3],
  "Start with one vertex at the top and turn to the next.","Three equally spaced corners divide a full turn into three equal angles.","~360/3=120~ degrees. Three matches complete the turn.","ordered");
ask("Two different turns","A square turns through 45° and then another 45°. Give the number of corners that land on original corner positions after the first move and after both moves.","s8FoldTurn",[4,0,1,0,0],[0,4],
  "Compare a half-step and two half-steps.","At 45° each corner lies in a new direction, so there are zero matches.","At 90° every corner reaches its neighbour. All four match.","ordered");
ask("Four mid-turns","For a regular octagon give the angle of the first match in degrees, then the number of positive matching turns up to and including 180°.","s8FoldTurn",[8,0,2,0,0],[45,4],
  "Divide 360° into eight equal turns.","The first turn is ~360/8=45~ degrees.","The turns are 45°, 90°, 135° and 180°. There are four.","ordered");
ask("Turn back to the start","A regular pentagon rotates one vertex at a time. Give the angle in degrees after two steps and the number of steps needed for a full turn.","s8FoldTurn",[5,0,4,0,0],[144,5],
  "Each step uses one fifth of a full turn.","One step is 72°, so two steps give 144°.","It takes five steps to return the marked corner to its start.","ordered");

section("Getting started · look from another side",solids,5,[9,11,12],"Turn a model to expose hidden features. A vertex is a corner. Two flat faces meet at an edge.",
  ["Count by layers","A prism with triangular ends has two triangles and three side faces. It has six vertices and nine edges, three on each triangle and three joining them."]);
ask("Faces of a prism","For a pentagonal prism, give the number of rectangular side faces and the total number of faces.","s8SolidCount",[5,0,27,24,0],[5,7],
  "Every base edge supports a rectangle in this right prism.","The pentagon has five sides, so there are five rectangles.","Add both pentagonal ends to get seven faces.","ordered");
ask("Edges of a pyramid","A pyramid stands on a hexagon. Give the number of edges meeting the apex, then the total edge count.","s8SolidCount",[6,1,37,24,0],[6,12],
  "Each base corner joins the same point.","Six edges run to the apex.","The six edges of the base bring the total to twelve.","ordered");
ask("A prism from below","For an octagonal prism give the number of vertices on one base and the number on the whole solid.","s8SolidCount",[8,0,20,-31,0],[8,16],
  "The opposite bases have exactly matching corners.","Each base has eight vertices.","Two sets give ~2\\times8=16~ vertices.","ordered");
ask("A new outline","A right triangular prism has one triangular end facing you. Which outline do you see when you look straight down from above?","s7ViewStudio",[2,6,8,3,31,0],"Rectangle",
  "Switch between Front and Top. Look at the outer boundary only.","From the front the prism is triangular. From above you see its width and its full length.","The top outline is a rectangle measuring 6 by 8 units.",["Triangle","Rectangle","Pentagon"]);

section("Getting started · parts of a circle",reader,3,[13,16],"Identify the centre, radius, diameter and circumference. Pass between radius and diameter.",
  ["Across the centre","A diameter consists of two radii in a straight line. If a wheel is 32 cm across its centre, its radius is 16 cm."]);
ask("Window frame","A circular window has radius 27 cm. Find its diameter in centimetres.","circleLines",[1,64],54,
  "Imagine two radii meeting at the centre.","The diameter is twice the radius.","~2\\times27=54~ cm.");
ask("Circular mirror","A mirror measures 85 cm across through its centre. How many centimetres from the centre to the rim?","circleLines",[3,80],42.5,
  "The given length is a diameter.","One radius covers half the diameter.","~85/2=42.5~ cm.");
ask("Two discs","A disc of radius 9 mm sits beside one of diameter 26 mm. Find the difference between their diameters in mm.","circleLines",[3,110],8,
  "Use the same kind of measurement on each disc.","The smaller diameter is ~2\\times9=18~ mm.","The difference is ~26-18=8~ mm.");
ask("Trace the rim","A pen follows the entire boundary of a circular lid once. What is the name for the distance travelled?","circleLines",[5,92],"Circumference",
  "Decide whether this is a straight length or a curved path.","A radius and a diameter are straight lengths.","The length around the whole circle is its circumference.",["Diameter","Radius","Circumference","Chord"]);

section("Inspect and draw to scale",solids,6,[17,20,24,26],"Rotate each solid before counting. For a scale drawing convert lengths into the same unit before scaling.",
  ["A drawing of a wall","A wall is 6 m wide and 4 m high. At scale ~1:200~, its width is ~600/200=3~ cm and its height is ~400/200=2~ cm."]);
const ve="Give the number of vertices, then the number of edges.";
ask("Solid A · triangular prism","Two triangular ends are joined by three rectangles. "+ve,"s8SolidCount",[3,0,26,24,0],[6,9],
  "Follow the edges around each end.","The two ends have three vertices each, making six.","The six end edges and three joining edges give nine.","ordered");
ask("Solid B · square pyramid","A square supports four triangles with a shared apex. "+ve,"s8SolidCount",[4,1,30,18,0],[5,8],
  "Include the apex only once.","Four base vertices and one apex give five.","Four base edges and four sloping edges give eight.","ordered");
ask("Solid C · pentagonal pyramid","One pentagon forms the base and five triangles meet at the top. "+ve,"s8SolidCount",[5,1,16,30,0],[6,10],
  "Count the bottom first.","The five vertices and the apex give six vertices.","There are five edges on the base and five more to the apex. This makes ten.","ordered");
ask("Solid D · square prism","A right prism has two square ends. "+ve,"s8SolidCount",[4,0,42,27,0],[8,12],
  "Locate both squares on the model.","Four corners at each end give eight vertices.","There are eight square edges and four joining edges, making twelve.","ordered");
ask("Solid E · triangular pyramid","A pyramid has four triangular faces. "+ve,"s8SolidCount",[3,1,12,14,0],[4,6],
  "Rest one triangle on the table.","Three base corners and the apex give four vertices.","Three base edges and three edges up to the apex give six.","ordered");
ask("Solid F · hexagonal prism","A prism has six rectangular faces and two hexagonal ends. "+ve,"s8SolidCount",[6,0,15,-28,0],[12,18],
  "Count the two hexagons before their joins.","Two sets of six vertices give twelve.","The twelve edges around the ends and six joins give eighteen.","ordered");
ask("Solid G · seven-sided base","A pyramid has a heptagonal base. "+ve,"s8SolidCount",[7,1,22,18,0],[8,14],
  "Mark every base vertex and trace its path to the apex.","There are seven corners on the base and one apex, or eight vertices.","The seven base edges and seven sloping edges give fourteen.","ordered");
ask("Solid H · the long count","A right prism has two regular decagons as ends. "+ve,"s8SolidCount",[10,0,19,35,1],[20,30],
  "How many groups of ten edges can you see?","The decagons have twenty vertices in total.","Ten edges on each end and ten joining them give thirty.","ordered");
ask("From plan to building","An architect draws a rectangular workshop 7 cm wide by 4 cm deep at ~1:200~. Give the actual width and depth in metres.","s7ViewStudio",[1,7,4,3,26,3],[14,8],
  "One centimetre represents two metres.","Seven centimetres represent ~7\\times2=14~ m.","Four centimetres represent ~4\\times2=8~ m.","ordered");
ask("From building to elevation","A shed is 8 m wide, 6 m deep and 3 m high. At scale ~1:50~, give the width and height of the front view in cm.","s7ViewStudio",[1,8,6,3,24,1],[16,6],
  "Depth disappears in the front view.","The drawing width is ~800/50=16~ cm.","The drawing height is ~300/50=6~ cm.","ordered");
ask("Fit a tower on paper","A 9 m tower has to fit a vertical space of 12 cm. Which scale gives the largest drawing that fits?","s7ViewStudio",[1,3,2,9,23,1],"1 to 75",
  "Test each scale using 900 cm for the tower height.","The scales give heights of 18 cm, 12 cm and 9 cm respectively.","A scale of 1 to 75 fills the space exactly.",["1 to 50","1 to 75","1 to 100"]);

section("From examples to a rule",reader,8,[28,30,33,36,38,42],"A regular polygon has equal sides and equal angles. Test odd and even cases before making a general claim.",
  ["Find every mirror","For a regular octagon, four mirrors join opposite vertices and four join opposite midpoints. There are eight mirrors and eight rotational matches in a full turn. The smallest turn is ~360°/8=45°~."]);
ask("Regular and four-sided","Which quadrilateral is regular?","s8FamilyTree",[1,0,0],"A square",
  "Regular requires equality of sides and equality of angles.","A rectangle may have unequal adjacent sides. A rhombus may have unequal angles.","A square meets both tests.",["Any rhombus","Any rectangle","A square","Any parallelogram"]);
ask("Locate the centre","Distinct mirror lines of a regular nonagon all meet at how many points in total?","s8FoldTurn",[9,0,0,1,1],1,
  "Compare the centre of a turn with each fold.","Every mirror swaps opposite parts and passes through the centre.","All nine lines share one intersection point.");
ask("Equal sides alone","A quadrilateral has four equal sides and an angle of 72°. Why is it not regular?","quadShear",[72,10,0],"Its angles are unequal",
  "The angle sum is 360°.","Four equal angles would each measure 90°.","One angle measures 72°, so equality of angles fails.",["It has too few sides","Its angles are unequal","A regular shape must have an odd number of sides"]);
const symmetry="Give the number of mirror lines and the order of rotation.";
ask("Three sides","For an equilateral triangle, "+symmetry.toLowerCase(),"s8FoldTurn",[3,0,2,0,0],[3,3],
  "Check the three folds and three corner positions.","One line runs through each vertex and the opposite midpoint.","Three mirrors and turns of 120°, 240°, 360° give 3 and 3.","ordered");
ask("A regular quadrilateral","For a square, "+symmetry.toLowerCase(),"s8FoldTurn",[4,0,2,0,0],[4,4],
  "Include the mirrors through edge midpoints.","Two diagonal and two midpoint folds give four.","Four quarter-turns give four matches.","ordered");
ask("Five sides","A badge has the outline of a regular pentagon. "+symmetry,"s8FoldTurn",[5,0,2,0,0],[5,5],
  "Move the top vertex into every corner position.","The five vertex-to-midpoint mirrors are distinct.","Five steps of 72° give five matches, so both entries are five.","ordered");
ask("Six sides","A plain regular hexagonal tile has no markings. "+symmetry,"s8FoldTurn",[6,1,0,1,0],[6,6],
  "Include both kinds of mirrors.","There are three corner pairs and three midpoint pairs.","Six mirrors and six turns in steps of 60° give 6 and 6.","ordered");
ask("Seven sides","For a regular heptagon, "+symmetry.toLowerCase(),"s8FoldTurn",[7,0,2,0,0],[7,7],
  "You do not need to round the angle.","The seven corners each give one line of symmetry.","The angle ~360°/7~ repeated seven times gives seven matches.","ordered");
ask("Twelve sides","A regular dodecagon has twelve edges. "+symmetry,"s8FoldTurn",[12,2,0,1,0],[12,12],
  "Use the midpoint and vertex pairs separately.","There are six vertex mirrors and six midpoint mirrors.","Twelve mirrors and twelve turns of 30° give 12 and 12.","ordered");
ask("A turn of 24°","A regular polygon first matches itself after turning through 24°. How many sides has it?","s8FoldTurn",[15,0,2,0,0],15,
  "Count the equal turns in a full revolution.","~360/24=15~ turns match.","Each takes a vertex to the next one, so there are fifteen sides.");
ask("An odd family","A regular polygon has 11 sides. Give the number of mirrors through two vertices and through exactly one vertex, in that order.","s8FoldTurn",[11,0,0,1,0],[0,11],
  "A vertex has an edge directly across the centre.","With odd side count, opposite pairs of vertices do not exist.","Zero mirrors join two vertices. All eleven contain exactly one vertex.","ordered");
ask("Eighteen corners","A regular 18-gon has two kinds of mirror line. Give the number joining opposite vertices and the number joining opposite midpoints.","s8FoldTurn",[18,0,0,1,0],[9,9],
  "Each pair gives a single line.","Eighteen vertices form nine opposite pairs.","Eighteen midpoints form nine more pairs. This gives 9 and 9.","ordered");
ask("Use a turn to count lines","The smallest matching turn for a regular polygon is 20°. Give its rotational order and the number of mirrors missing all its vertices.","s8FoldTurn",[18,0,2,0,0],[18,9],
  "Determine whether the side count is odd or even.","~360/20=18~ gives the order and side count.","The nine lines through opposite side midpoints avoid the vertices.","ordered");
ask("Two polygons at once","A regular octagon and a regular dodecagon turn about their own centres by the same angle. Give the smallest positive angle in degrees that matches both and the number of such matches in 360°.","s8FoldTurn",[8,0,4,0,0],[90,4],
  "Compare multiples of 45° with multiples of 30°.","The first common positive multiple of 45 and 30 is 90.","There are four matches, at 90°, 180°, 270° and 360°.","ordered");
ask("Scope of the rule","Which example disproves the claim that every four-sided polygon has rotational order four?","s8FamilyTree",[2,1,0],"A 9 by 5 rectangle",
  "A counterexample must have four sides and fail the claim.","The square has order four and the regular pentagon has five sides.","The unequal side lengths of the rectangle swap on a quarter-turn. Its order is two.",["A square","A 9 by 5 rectangle","A regular pentagon"]);

section("Read the marks",reader,7,[43,45,47,49,50],"Parallel sides stay the same distance apart. Tick marks show equality. Count distinct lengths, rather than the number of sides with a mark.",
  ["Two types of pair","In a parallelogram with adjacent sides 7 and 4, opposite sides are equal and parallel. There are two distinct lengths and two pairs of parallel sides."]);
const properties="Give the number of distinct side lengths, then the number of pairs of parallel sides.";
ask("Square tile","A square tile has side length 8. "+properties,"quadFamily",[1,1],[1,2],
  "Switch from side marks to parallel marks.","All sides have the same length, giving one length.","Both pairs of opposite sides are parallel, giving two pairs.","ordered");
ask("Photo frame","A rectangular frame measures 10 by 6. "+properties,"quadFamily",[2,1],[2,2],
  "Compare adjacent edges.","The lengths are 10 and 6, giving two distinct values.","Opposite edges form two parallel pairs.","ordered");
ask("Sloping diamond","A rhombus has an acute angle. "+properties,"quadFamily",[3,1],[1,2],
  "Does the tilt remove either pair of parallels?","Every side is equal in a rhombus.","It is a parallelogram with one side length and two parallel pairs.","ordered");
ask("A sliding frame","A parallelogram has unequal adjacent sides and an acute angle. "+properties,"quadFamily",[4,2],[2,2],
  "An oblique angle need not change a parallel pair.","The different lengths are 9 and 6.","Opposite sides remain parallel, so the counts are two and two.","ordered");
ask("Two equal pairs beside each other","A convex kite has successive side lengths 5, 5, 8, 8. "+properties,"quadFamily",[5,1],[2,0],
  "A mirror through the shared corners of the equal pairs swaps the other vertices.","There are two lengths, 5 and 8. The mirror swaps one pair of opposite sides onto the other pair.","If one pair were parallel, both would be parallel and opposite lengths would agree. They do not, so there are zero parallel pairs.","ordered");
ask("A trapezium with unequal legs","A trapezium has exactly one parallel pair. All four sides have different lengths. "+properties,"quadFamily",[6,2],[4,1],
  "Equal lengths and parallel sides describe different properties.","The four sides give four lengths.","Only the two bases are parallel, forming one pair.","ordered");
ask("An isosceles trapezium","The parallel bases are 12 and 6 units long. The legs are equal to each other and differ from both bases. "+properties,"quadFamily",[7,1],[3,1],
  "Count the common leg length once.","Two different bases and one leg length give three values.","The bases form the single parallel pair.","ordered");
ask("No repeated length","A convex quadrilateral has no parallel sides and four unequal side lengths. "+properties,"quadFamily",[8,1],[4,0],
  "A convex shape need not have a special family name.","All four lengths are distinct.","No pair is parallel, so the counts are 4 and 0.","ordered");

section("Can you reverse the claim?",reader,7,[51,52,55],"For each statement enter 1 if it is always true and 0 if a counterexample exists. One counterexample is enough to reject an always claim.",
  ["Reverse with care","Every square is a rectangle because it has four right angles. The reverse fails for a rectangle with sides 4 and 9. The codes for this pair would be 1 and 0."]);
const code=" Give the two codes in order.";
ask("Parallel pairs","Every rectangle is a parallelogram. Every parallelogram is a rectangle."+code,"s8FamilyTree",[4,0,0],[1,0],
  "Use card 4 to test the second claim.","The opposite sides of a rectangle are parallel in both directions.","A sloping parallelogram with no right angles disproves the reverse. The codes are 1 and 0.","ordered");
ask("Equal sides","Every square is a rhombus. Every rhombus is a square."+code,"s8FamilyTree",[3,1,0],[1,0],
  "Keep the side lengths equal and inspect the angles.","Four equal sides put every square in the rhombus family.","Card 3 is a rhombus with acute angles. It disproves the reverse. Enter 1 and 0.","ordered");
ask("Two branches","Every rectangle is a rhombus. Every rhombus is a rectangle."+code,"s8FamilyTree",[2,2,0],[0,0],
  "Test the first with card 2 and the second with card 3.","A long rectangle has adjacent sides of different lengths.","A sloping rhombus can have no right angles. Both statements fail.","ordered");
ask("Two tests together","Every square has four equal sides and four right angles. Every quadrilateral with both these properties is a square."+code,"s8FamilyTree",[1,3,0],[1,1],
  "Both requirements apply at once.","A square meets both conditions.","A rectangle with all sides equal must be a square. Both directions hold.","ordered");
ask("Stretch the rectangle","Keep all four right angles and change a square from 10 by 10 to 10 by 7. The result is a rectangle. The result is a square."+code,"quadShear",[90,7,0],[1,0],
  "Compare which property survives the stretch.","All angles are still 90°, so the figure remains a rectangle.","The side lengths differ, so the square test fails. Enter 1 and 0.","ordered");

section("Which clues are enough?",reader,7,[56,59,62,64,67],"Ask whether a property is necessary and whether it is sufficient. Use ordinary convex quadrilaterals. The diagonals are the lines joining opposite corners.",
  ["Why a single clue can fail","Equal diagonals are necessary for a rectangle. An isosceles trapezium also has equal diagonals. If the diagonals bisect each other as well, the shape is a parallelogram with equal diagonals and hence a rectangle."]);
const diagonals="Give the number of diagonals bisected by the other, then 1 for equal diagonal lengths or 0 for unequal lengths.";
ask("Two equal halves in each direction","In a square, "+diagonals.toLowerCase(),"quadFamily",[1,3],[2,1],
  "Both diagonals pass through the centre.","The centre halves both diagonals, giving two bisections.","Each diagonal is the hypotenuse of the same size right triangle. Their lengths agree, so enter 1.","ordered");
ask("A rectangular screen","The screen is a rectangle measuring 10 by 6. "+diagonals,"quadFamily",[2,3],[2,1],
  "The diagonals are the two corner-to-corner paths.","As in every parallelogram, both are halved at the crossing.","The two corner triangles have equal legs, so the diagonals have equal lengths. Enter 2 and 1.","ordered");
ask("A non-square rhombus","The diagonals of a rhombus have lengths 14 and 8. "+diagonals,"quadFamily",[3,3],[2,0],
  "Perpendicular and equal are independent clues.","Both diagonals are bisected, giving halves of 7 and 4 respectively.","They are different lengths. Enter 2 and 0.","ordered");
ask("A slanted parallelogram","A parallelogram has one angle of 60°. "+diagonals,"quadFamily",[4,3],[2,0],
  "Does this shape have four right angles?","Both diagonals are bisected in any parallelogram.","A parallelogram with equal diagonals must be a rectangle. The 60° angle rules this out. Enter 2 and 0.","ordered");
ask("The spine of a kite","A kite has diagonals 12 and 10. Its mirror lies along the longer one. "+diagonals,"quadFamily",[5,3],[1,0],
  "Reflect across the longer diagonal.","The mirror halves the shorter diagonal. Halving both would make this a parallelogram, which would require equal opposite sides.","Only one is bisected and their lengths differ. Enter 1 and 0.","ordered");
ask("Symmetric but offset","An isosceles trapezium has different base lengths. "+diagonals,"quadFamily",[7,3],[0,1],
  "The mirror interchanges the two diagonals.","By reflection the diagonals have equal lengths. If one were halved at their crossing, the other would be too.","Both bisected would force equal opposite sides. Neither is halved, so the codes are 0 and 1.","ordered");
ask("Read the four arms","Diagonals AC and BD cross at O. ~AO=6~, ~OC=4~, ~BO=3~, ~OD=5~. "+diagonals,"quadCross",[6,4,3,5,74],[0,0],
  "Compare the two parts of each line and then its full length.","Neither pair of parts agrees, so zero diagonals are bisected.","The full lengths are 10 and 8. They differ, giving code 0.","ordered");
const necessary="Enter 1 for yes or 0 for no. Is this clue necessary? Is it sufficient on its own?";
ask("A clue for a square","The clue is four right angles. The target is a square. "+necessary,"s8FamilyTree",[2,3,0],[1,0],
  "Think of a long rectangle.","Every square has four right angles, so the clue is necessary.","A 10 by 6 rectangle passes but is not square. It is insufficient. Enter 1 and 0.","ordered");
ask("A clue for a parallelogram","The clue is four right angles. The target is a parallelogram. "+necessary,"s8FamilyTree",[4,3,0],[0,1],
  "A parallelogram may have acute angles.","A sloping parallelogram shows that the clue is unnecessary.","Four right angles guarantee a rectangle and hence a parallelogram. Enter 0 and 1.","ordered");
ask("A clue for a rhombus","The clue is four equal sides. The target is a rhombus. "+necessary,"s8FamilyTree",[3,3,0],[1,1],
  "Include the square in this family.","Every rhombus has four equal sides.","This property defines a rhombus. It is both necessary and sufficient.","ordered");
ask("A designer’s two clues","The diagonals bisect each other at right angles. Must this quadrilateral be a rhombus? Must it be a square? Enter 1 for yes and 0 for no.","quadCross",[7,7,4,4,90],[1,0],
  "The four small right triangles have the same two leg lengths.","The four hypotenuses are equal. These are the sides, so the shape is a rhombus.","Half-lengths 7 and 4 give unequal diagonals, ruling out a guaranteed square. Enter 1 and 0.","ordered");
ask("Sort the first four cards","Cards 1 to 4 are a square, a non-square rectangle, a non-square rhombus and a parallelogram with no right angles and unequal adjacent sides. How many belong to both the rectangle and rhombus families?","s8FamilyTree",[1,0,0],1,
  "Follow both paths down the family tree.","Both paths require right angles and four equal sides at the same time.","Only the square qualifies. There is one such card.");

section("Follow a decision path",reader,6,[68,70,73,77,81],"For each shape ask about parallel sides, then test right angles and equal lengths. Use the most specific name and keep all its larger families. The shape cards illustrate the properties. Use the measurements in the question.",
  ["Trace both paths","A parallelogram with four equal sides belongs to the rhombus family. If an angle becomes 90°, it also belongs to the rectangle family. These paths meet at the square."]);
const path="Give the number of parallel pairs and then the family code. Use 1 for square, 2 for other rectangle, 3 for other rhombus, 4 for other parallelogram, 5 for kite, 6 for trapezium.";
ask("Decision A","All sides are equal and every angle is a right angle. "+path,"s8FamilyTree",[1,0,0],[2,1],
  "Use the equal-side and right-angle tests together.","There are two opposite parallel pairs.","Both special conditions hold, so use code 1.","ordered");
ask("Decision B","Three angles are right angles. The sides are 5, 8, 5, 8 in order. "+path,"s8FamilyTree",[2,0,0],[2,2],
  "Find the missing angle.","The fourth angle is 90°, giving two parallel pairs.","The rectangle has unequal adjacent sides. Its code is 2.","ordered");
ask("Decision C","Each side measures 7 cm and one angle is 112°. "+path,"s8FamilyTree",[3,0,0],[2,3],
  "The angle prevents one special case.","Equal sides give a rhombus with two parallel pairs.","The 112° angle rules out a square, so use code 3.","ordered");
ask("Decision D","Both opposite side pairs are parallel, one angle is 75° and adjacent sides measure 6 cm and 10 cm. "+path,"s8FamilyTree",[4,0,0],[2,4],
  "Both extra tests for a more specific name fail.","There are two parallel pairs. The unequal lengths exclude a rhombus.","The 75° angle excludes a rectangle. This gives code 4.","ordered");
ask("Decision E","The side lengths in order are 4, 4, 9, 9 and neither opposite pair is parallel. "+path,"s8FamilyTree",[5,0,0],[0,5],
  "Identify the neighbours with matching lengths.","There are no parallel pairs.","Two adjacent pairs of equal sides with two distinct lengths make a kite, code 5.","ordered");
ask("Decision F","Only the top and bottom edges are parallel. The other sides differ in length. "+path,"s8FamilyTree",[6,0,0],[1,6],
  "Which branch has exactly one pair?","There is one pair of parallel sides.","The figure is a trapezium, code 6.","ordered");
ask("Decision G","The diagonals have equal length and bisect each other, but their crossing angle is 68°. "+path,"quadCross",[5,5,5,5,68],[2,2],
  "Bisection gives a parallelogram. Next compare the diagonal lengths.","Equal diagonals make this a rectangle with two parallel pairs.","The diagonals are not perpendicular, so it is a non-square rectangle, code 2.","ordered");
const membership="Enter 1 for each family the shape belongs to and 0 for each family it misses, testing the parallelogram, rectangle and rhombus families in that order.";
ask("Trace a square","Take a square of side 3. "+membership,"s8FamilyTree",[1,2,0],[1,1,1],
  "A single shape can satisfy several definitions.","Both opposite pairs are parallel. All four angles are right angles.","All sides are equal too. The square belongs to all three families.","ordered");
ask("Trace a non-square rhombus","Take a rhombus with angles 70° and 110°. "+membership,"s8FamilyTree",[3,2,0],[1,0,1],
  "Test the angles separately from the sides.","Opposite sides are parallel, but there are no right angles.","It has equal sides, so the entries are 1, 0, 1.","ordered");
ask("Trace a trapezium","A trapezium has one pair of parallel sides and equal diagonals. "+membership,"s8FamilyTree",[7,2,0],[0,0,0],
  "All three target families descend from the same branch.","A parallelogram must have both pairs parallel.","The trapezium misses that branch and all its descendants. Enter three zeros.","ordered");
ask("An inclusive statement","Which statement holds for every square, even when the diagram is turned?","s8FamilyTree",[1,2,0],"It is both a rectangle and a rhombus",
  "Turning preserves sides and angles.","A square still has four right angles and four equal sides.","The first property makes it a rectangle and the second makes it a rhombus.",["It loses two right angles","It is both a rectangle and a rhombus","It has only one parallel pair"]);
ask("Choose the counterexample","Which card disproves the claim that a quadrilateral with equal diagonals is always a rectangle?","quadFamily",[7,3],"An isosceles trapezium with unequal bases",
  "Look for equal diagonals but only one parallel pair.","Reflection swaps the diagonals of an isosceles trapezium, so they are equal.","Unequal parallel bases prevent it from being a rectangle.",["A square","An isosceles trapezium with unequal bases","A non-square rhombus"]);
ask("Choose an extra condition","A quadrilateral is known to be a parallelogram. Which extra condition guarantees a rhombus?","quadShear",[67,10,0],"Two adjacent sides are equal",
  "Opposite sides already have the same length.","Making two neighbouring sides equal forces all four sides to agree.","Equal diagonals or one right angle would allow an oblong rectangle.",["Two adjacent sides are equal","The diagonals are equal","One angle is a right angle"]);
ask("One family outside another","Which claim is true for the definitions used here?","s8FamilyTree",[6,0,0],"No trapezium is a parallelogram",
  "Here a trapezium has exactly one parallel pair.","A parallelogram requires two pairs.","The two conditions cannot hold together. A square still belongs to both the rectangle and rhombus families.",["No square is a rectangle","No trapezium is a parallelogram","No square is a rhombus"]);
ask("Shared family","A non-square rhombus and a non-square rectangle must both be members of which most specific family listed?","s8FamilyTree",[3,0,0],"Parallelogram",
  "Move upwards until the two branches meet.","Both shapes have two pairs of parallel sides.","The closest shared family is the parallelogram.",["Square","Parallelogram","Trapezium","Kite"]);

section("Exit · justify the classification",reader,5,[83,84,85],"Explain a general rule, classify using diagonal evidence and disprove a reversed claim.");
ask("Exit · a first turn","A regular polygon first matches after 15°. Give the number of sides and the number of mirror lines through two vertices.","s8FoldTurn",[24,0,1,0,0],[24,12],
  "Use the rotation first, then pair opposite vertices.","~360/15=24~ sides. The side count is even.","The 24 vertices form 12 opposite pairs, each on a mirror line.","ordered");
ask("Exit · diagonal evidence","Both diagonals of a convex quadrilateral bisect each other at right angles. Their lengths are 10 and 16. What is the most specific name?","quadCross",[5,5,8,8,90],"Rhombus",
  "Use the equal halves on each diagonal.","The four triangles at the crossing all have legs 5 and 8. Their hypotenuses are equal.","The sides are equal but the diagonals differ, so this is a non-square rhombus.",["Square","Rectangle","Rhombus","Trapezium"]);
ask("Exit · explain the exception","Which single example disproves the claim that every parallelogram has at least one line of symmetry?","quadShear",[63,7,0],"A parallelogram with sides 10 and 7 and an angle of 63°",
  "Look for an outline with neither equal adjacent sides nor right angles.","A rectangle has midpoint mirrors. A rhombus has diagonal mirrors.","The slanted unequal-sided parallelogram admits neither kind of mirror. A half-turn still matches.",["A square","A rectangle measuring 10 by 7","A parallelogram with sides 10 and 7 and an angle of 63°"]);

export const polygonFamilies8Deck=assemble(lowerLessons[124],groups,cards,{model:"s8FoldTurn",seed:[5,1,0,1,0]},{
  hook:"How can a single square keep three other family names? Fold a polygon, turn its outline and test which properties survive a change of shape.",
  objective:"Generalise the symmetry rule for regular polygons and classify quadrilaterals using necessary and sufficient properties.",
  success:"I can predict a first matching turn, justify a family path and find a counterexample when a statement cannot be reversed.",
  codes:"8Gg.09 · 8Gg.01 · 8Gg.05 · 8Gg.07 · 8Gg.02",
  homework:"Draw a six-card family tree containing a square, rectangle, rhombus, parallelogram, kite and trapezium. Give each card a set of clues. Swap with a partner and improve any ambiguous clue. Test the symmetry rule for a regular 20-gon.",
  examples,notes:[
    ["Regular polygons","For n equal sides and equal angles there are n mirrors and rotational order n. The first matching turn is ~360°/n~."],
    ["Mirrors","Odd side counts give vertex-to-midpoint mirrors. Even counts give opposite vertex pairs and opposite side midpoints."],
    ["Families","A parallelogram has two parallel pairs. A rectangle has four right angles. A rhombus has four equal sides. A square meets both special tests."],
    ["Conventions","Here a trapezium has exactly one parallel pair. A kite has two pairs of equal adjacent sides with two distinct lengths."],
    ["Logic","A necessary clue must hold. A sufficient clue guarantees the result. To challenge an always claim, find one counterexample."]
  ]
});
