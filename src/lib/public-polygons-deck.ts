import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {PolygonsModel} from "./public-polygons-tools";

const {groups,cards,examples,section,ask}=lessonCards<PolygonsModel>();
const reader="geometry-polygon-angles",point="geometry-angle-facts";
const types=["Regular and convex","Irregular and convex","Concave"];

// 1–4
section("Name the boundary","geometry-plane-figures",6,[1,4],"Count straight sides, test regularity and distinguish a concave vertex from an irregular outline.",
  ["A rectangle with unequal sides","Four right angles are equal. If the adjacent sides measure 3 cm and 5 cm, however, the sides are not all equal. This quadrilateral is convex and irregular."]);
ask("A corner moves","Start with a regular hexagon. In the model, choose Pull in so that A is still above the line joining its neighbours. How should the new hexagon be classified?","polyShape",[6,1],"Irregular and convex",
  "Check the equal lengths and look for a reflex corner separately.","The two sides touching A become shorter than the remaining sides. The hexagon is now irregular.","A has not crossed the dashed chord. Every interior angle is still below 180°, so the shape is convex.",types);
ask("Count the edges","An outline with eight straight sides has one inward dent. All eight sides still meet end to end in one simple closed boundary. What is its name?","polyShape",[8,3],"Concave octagon",
  "A dent changes an angle but need not change the number of sides.","Eight sides make an octagon.","The dent gives one reflex interior angle, so the polygon is a concave octagon.",["Convex octagon","Concave octagon","Concave nonagon","Regular heptagon"]);
ask("One piece of evidence","All five sides of a pentagon measure 12 mm. Which additional fact would prove that it is regular?","polyShape",[5,1],"All five interior angles are equal",
  "A regular polygon has two sets of equal measurements.","Equal sides are known, but the angles could differ.","If all five interior angles are equal as well, both conditions for regularity hold.",["It has no curved edges","All five interior angles are equal","It is convex","It has a line of symmetry"]);
ask("Find a reflex angle","Move A on the heptagon using Make a dent. Which statement now proves that the polygon is concave?","polyShape",[7,2],"An interior angle exceeds 180°",
  "A concave corner points into the shape.","At A the interior occupies the larger angle between the two edges.","This interior angle is reflex, so the polygon is concave.",["It has seven vertices","An interior angle exceeds 180°","Some sides are unequal","Two edges meet at A"]);

// 5–9
section("Build a triangle fan",reader,7,[5,8],"Explain why a convex polygon with n sides can be split into n − 2 triangles.",
  ["From a single corner","In a convex pentagon, skip the starting vertex and its two neighbours. Draw the two remaining diagonals from that vertex. The three triangles exactly cover the pentagon, giving ~3\\times180^\\circ=540^\\circ~."]);
ask("Predict the fan","From one vertex of a convex octagon, draw every possible diagonal to another vertex. How many triangles are made?","polyFan",[8,1,0],6,
  "Only the two sides at the starting vertex cannot be opposite bases of the fan triangles.","The remaining six sides each belong to a different triangle in the fan.","The triangle count is ~8-2=6~.");
ask("Cuts or pieces?","How many diagonals must you draw from a single vertex to split a convex nonagon into triangles?","polyFan",[9,2,0],6,
  "Exclude the starting vertex itself and its two neighbours.","Of the nine vertices, three cannot be diagonal endpoints from the chosen corner.","Draw ~9-3=6~ diagonals. These create seven triangles.");
ask("A decagon changes shape","A regular decagon is pulled into an irregular convex decagon. Find the total of its new interior angles in degrees.","polyFan",[10,2,1],1440,
  "You can change the angles without changing the number of fan triangles.","A decagon still gives ~10-2=8~ triangles.","They total ~8\\times180=1440~ degrees.");
ask("Explain the subtraction","A convex polygon has n sides. Why does its interior angle sum equal ~180(n-2)^\\circ~?","polyFan",[7,2,1],"The fan has n − 2 triangles",
  "In the fan, each triangle has a side opposite the chosen vertex.","There is one such base for each side except the two incident to the chosen vertex. This gives n − 2 triangles without overlap.","Their angles together make up exactly the polygon corners, so multiply the triangle count by 180°.",["Two angles are always right angles","The fan has n − 2 triangles","Two corners are left out","Every interior angle equals 180°"]);
ask("Reconstruct the outline","A student draws every diagonal from one vertex of a convex polygon. The fan has eleven triangles. How many sides does the polygon have?","polyFan",[13,2,1],13,
  "Reverse the rule for the number of triangles.","The equation is ~n-2=11~.","Add two to find ~n=13~ sides.");

// 10–14
section("Irregular polygons",reader,7,[10,13],"Use the total without assuming that each angle is the same.",
  ["Allow unequal shares","A pentagon has three 100° angles and two equal remaining angles. The two unknowns total ~540^\\circ-300^\\circ=240^\\circ~. They are equal by the given information, so each is 120°."]);
ask("A corner of a garden","Four interior angles of a pentagonal garden measure 116°, 94°, 102° and 121°. Find the fifth angle in degrees.","polyFan",[5,2,1],107,
  "Find the pentagon total, then subtract the four known angles.","The total is ~3\\times180=540~ degrees. The four angles add to 433°.","The missing angle is ~540-433=107~ degrees.");
ask("Two equal corners","Four angles of a hexagon are 104°, 117°, 126° and 123°. Its other two angles are equal. Find one of them in degrees.","polyFan",[6,2,0],125,
  "The given four angles account for only part of the 720° total.","Their sum is 470°, leaving ~720-470=250~ degrees.","The two remaining angles are equal, so each is ~250\\div2=125~ degrees.");
ask("The hidden dent","A simple concave pentagon has four angles of 82°, 76°, 91° and 79°. Find the reflex interior angle in degrees.","polyShape",[5,3],212,
  "The total is still 540° for a simple pentagon. Draw two internal diagonals from the dent to check.","The four ordinary angles sum to ~82+76+91+79=328~ degrees.","The reflex angle is ~540-328=212~ degrees. This exceeds 180°, as required.");
ask("Equal sharing under scrutiny","An irregular octagon has angle sum 1080°. A pupil divides by 8 and reports every angle as 135°. Which conclusion is justified by the sum alone?","polyFan",[8,2,1],"The mean interior angle is 135°",
  "What does division by the count find without an equality condition?","The calculation ~1080\\div8=135~ gives the mean.","Equal angles were never specified. The sum alone cannot determine any particular corner.",["Every angle is 135°","One angle must be 135°","The mean interior angle is 135°","Exactly four angles are 135°"]);
ask("An algebraic pair","Five interior angles of a heptagon total 633°. The remaining angles are ~x^\\circ~ and ~(x+19)^\\circ~. Give the larger angle in degrees.","polyFan",[7,2,0],143,
  "A heptagon has five fan triangles.","The whole sum is 900°. Then ~2x+19=900-633=267~, giving ~x=124~.","The larger angle measures ~124+19=143~ degrees.");

// 15–19
section("Walk a full turn",reader,7,[15,18],"Distinguish the turn from the interior angle and explain the exterior sum.",
  ["The direction of travel","Extend the incoming edge straight ahead. The turn from that extension to the outgoing edge is the exterior angle. Walking once around a convex polygon turns you through 360° in one direction."]);
ask("Walk around a hexagon","Use Walk one side six times on a regular hexagon. What is the total clockwise change in direction in degrees after one complete lap?","polyWalk",[6,0],360,
  "Track the heading through the entire lap.","Six equal turns bring you back to the starting point and direction.","You have made one complete turn of 360°. The final heading matches the start, but the accumulated turn is not zero.");
ask("An irregular path","A walker makes four of the five exterior turns round a convex pentagon. They are 61°, 74°, 86° and 59°. Find the remaining turn in degrees.","polyFan",[5,2,0],80,
  "A full circuit gives one whole turn even when steps turn by different amounts.","The four turns total ~61+74+86+59=280~ degrees.","This leaves ~360-280=80~ degrees.");
ask("At one vertex","The interior angle of a convex polygon at R is 137°. Through how many degrees must a walker turn at R to follow the next side?","polyFan",[6,2,0],43,
  "Extend the side just walked along.","The interior and exterior angles form a straight angle.","The turn measures ~180-137=43~ degrees.");
ask("A regular nonagon","A robot follows all nine edges of a regular nonagon. What is the turn in degrees at each vertex?","polyWalk",[9,0],40,
  "All nine changes in direction are equal.","The exterior turns total 360°.","Divide by nine to find ~360\\div9=40~ degrees.");
ask("Five turns in sequence","A regular 12-sided track is marked at each corner. After passing five corners, how many degrees has your direction changed in total?","polyWalk",[12,5],150,
  "Count turns rather than lengths walked.","At each corner the change in direction is ~360\\div12=30~ degrees.","Five changes give ~5\\times30=150~ degrees.");

// 20–23
section("Compare regular polygons",reader,7,[20,23],"Relate an individual interior angle to an exterior angle and to the total.",
  ["Two paths to the same answer","For a regular octagon one turn is ~360^\\circ/8=45^\\circ~. The interior angle is 135°. Dividing its 1080° interior sum by eight confirms the result."]);
ask("The ten-sided border","Find one interior angle of a regular decagon in degrees.","polyChart",[8],144,
  "Find the exterior angle before the interior angle.","Ten equal exterior angles divide 360° into 36° turns.","Each interior angle is ~180-36=144~ degrees.");
ask("Three readings","For a regular 15-sided polygon, enter the exterior angle, interior angle and interior angle sum in that order, in degrees.","polyChart",[12],[24,156,2340],
  "The first two entries describe one corner. The third accounts for every corner.","The exterior is ~360\\div15=24~ degrees and the interior is ~180-24=156~ degrees.","The sum is ~15\\times156=2340~ degrees, also ~13\\times180~.","ordered");
ask("Keep the seventh exact","Give the exact size in degrees of one interior angle of a regular heptagon. Enter a fraction.","polyChart",[5],"900/7",
  "Find the whole interior sum and delay division.","The heptagon contains five fan triangles, giving ~5\\times180=900~ degrees.","Share equally between seven corners. The exact angle is ~\\frac{900}{7}^\\circ~.");
ask("Double the sides","A designer replaces a regular hexagon with a regular dodecagon. By how many degrees does one interior angle increase?","polyChart",[6],30,
  "Double the sides in the table. Which exterior angle halves?","The exterior angle decreases from 60° to 30°. The interior angles are 120° and 150°.","The increase is ~150-120=30~ degrees.");

// 24–27
section("Work backwards",reader,7,[24,27],"Recover the number of sides and reject answers that are not whole numbers.",
  ["Check a proposal","If each interior angle is 160°, each exterior angle is 20°. The polygon has ~360/20=18~ sides. Check that ~18\\times160=16\\times180~."]);
ask("An interior angle of 165°","Every interior angle of a regular polygon measures 165°. Find its number of sides.","polyChart",[12],24,
  "The exterior turn is the amount missing from a straight angle.","Each vertex gives ~180-165=15~ degrees of turn.","There are ~360\\div15=24~ sides.");
ask("A sum of 1980°","A convex polygon has interior angle sum 1980°. How many sides does it have?","polyFan",[10,2,0],13,
  "The number of 180° contributions counts triangles first.","The number of fan triangles is ~1980\\div180=11~.","A polygon with eleven fan triangles has ~11+2=13~ sides. Regularity is unnecessary.");
ask("A ratio at every corner","In a regular polygon the interior angle is seven times the exterior angle. Find the number of sides.","polyChart",[8],16,
  "Split 180° into eight equal parts.","The exterior angle is ~180\\div8=22.5~ degrees.","One turn contains ~360\\div22.5=16~ such angles.");
ask("Test a specification","A design calls for a regular polygon with interior angles exactly 154°. Is this possible? Choose the correct reason.","polyChart",[14],"No, 26 does not divide 360 exactly",
  "A regular polygon must have a whole number of equal turns.","The exterior angle would be 26°. Thirteen turns make 338° and fourteen make 364°.","No whole number of these turns makes 360°. Rounding the side count would change the angle.",["Yes, round to 14 sides","Yes, round to 13 sides","No, 26 does not divide 360 exactly","No, an interior angle must be acute"]);

// 28–30
section("Test a regular tiling",point,7,[28,30],"Predict a gap or overlap where copies of a single regular polygon meet edge to edge.",
  ["Corner condition","At an interior vertex of an edge-to-edge tiling, all corners together fill 360°. A regular octagon has 135° corners. Two leave 90° but three overlap by 45°."]);
ask("A honeycomb junction","How many regular hexagons of the same size meet edge to edge at one interior vertex of a honeycomb?","polyTile",[6,2],3,
  "Use the interior angle at the shared corner.","Each hexagon contributes ~180-360/6=120~ degrees.","Exactly ~360\\div120=3~ fit at the point. Repeating this arrangement gives the honeycomb.");
ask("A pentagonal gap","Three identical regular pentagons are placed edge to edge around one point. Find the angle of the uncovered gap in degrees.","polyTile",[5,3],36,
  "Compare three interior angles with a full turn.","One corner is ~180-360/5=108~ degrees. Three corners total 324°.","The remaining gap measures ~360-324=36~ degrees. A fourth pentagon would overlap.");
ask("One shape across the plane","Which of these regular polygons can tile the plane edge to edge using only identical copies? Select every correct option.","polyTile",[3,5],"Equilateral triangle|Square|Regular hexagon",
  "Test how many identical corners can fill 360°, then see whether the pattern repeats.","Six 60° corners, four 90° corners and three 120° corners fit. Triangular rows, square grids and hexagonal honeycombs repeat across the plane.","Neither 108° nor 135° divides 360° into equal whole groups. The regular pentagon and octagon fail the corner test.",["Equilateral triangle","Square","Regular pentagon","Regular hexagon","Regular octagon"]);

// 31–33
section("Meet at one point",point,7,[32],"Fit regular polygons with equal edge lengths together. Separate a local fit from a tiling proof.",
  ["Use the gap","A square and a regular octagon leave ~360^\\circ-90^\\circ-135^\\circ=135^\\circ~. Another regular octagon fits exactly at this vertex."]);
ask("Two octagons and a friend","Two regular octagons and a third regular polygon fill 360° at a point. The edges have equal length. How many sides does the third polygon have?","polyMix",[8,8,5],4,
  "Work out the third interior angle before finding the side count.","Two octagons contribute 270°, leaving a 90° corner.","A regular polygon with a 90° interior angle also has a 90° exterior angle. It has ~360/90=4~ sides.");
ask("Three different tiles","A square, a regular hexagon and one other regular polygon meet edge to edge at a vertex with no gap or overlap. Find the number of sides of the third tile.","polyMix",[4,6,9],12,
  "The remaining corner must be the third tile’s interior angle.","The missing angle is ~360-90-120=150~ degrees. The corresponding exterior angle is 30°.","The tile has ~360\\div30=12~ sides. Use the model to confirm the fit.");
ask("A local test","Two regular pentagons and one regular decagon meet at a vertex. Their angles total ~108^\\circ+108^\\circ+144^\\circ~. What does this calculation prove by itself?","polyMix",[5,5,10],"These corners fit at one point",
  "How much of the pattern have you checked?","The angles add to exactly 360°, so there is no gap or overlap at this point.","A tiling of the whole plane needs compatible edges and corners throughout a repeating or otherwise complete arrangement. This check concerns one point only.",["These corners fit at one point","The entire plane is tiled","Three equal tiles meet","There is a 36° gap"]);

// 34–36
section("Exit check",reader,5,[34,35,36],"Find a sum, recover a side count and diagnose an overlap.");
ask("Exit · Eleven corners","Find the interior angle sum in degrees of a convex polygon with eleven sides.","polyFan",[11,2,0],1620,
  "How many triangles are in a fan from one corner?","There are ~11-2=9~ triangles.","The sum is ~9\\times180=1620~ degrees.");
ask("Exit · The turn is 18°","A regular polygon has exterior angle 18°. Find its number of sides.","polyChart",[18],20,
  "Use the total of the exterior turns.","There is one 18° turn per side.","The number of sides is ~360\\div18=20~.");
ask("Exit · Too much tile","Three regular octagons are placed around a point with one corner of each at that point. By how many degrees do their angles exceed a full turn?","polyTile",[8,3],45,
  "Use three interior angles, then subtract 360°.","A regular octagon contributes ~180-360/8=135~ degrees. Three contribute 405°.","The excess is ~405-360=45~ degrees.");

export const polygonsDeck=assemble(course[17],groups,cards,{model:"polyTile",seed:[5,3]},{
  hook:"Squares fit together neatly. Can you cover a floor with matching regular pentagons without a gap or overlap? What would you measure first?",
  objective:"Justify the polygon angle sums, solve problems involving irregular and regular shapes, and investigate how tiles meet around a vertex.",
  success:"I can explain when equal sharing is justified, work backwards from an angle to a side count, and distinguish an exact fit at a point from a tiling of the plane.",
  codes:"C4.1 / E4.1 · C4.6 / E4.6",
  homework:"Compare a regular pentagon and a regular decagon. Record each angle sum, interior angle and exterior turn. Try two pentagons and a decagon at a point. Sketch the next two vertices and explain what you still need to check.",
  examples,
  notes:[
    ["Identify the shape","A polygon has a closed boundary of straight segments. A regular polygon has equal sides and equal angles. A concave polygon has an interior angle greater than 180°."],
    ["Use a fan","A convex polygon with n sides has n − 2 triangles in a fan from one vertex. The interior sum is ~180(n-2)^\\circ~. This also holds for a simple concave polygon using a suitable triangulation."],
    ["Follow the turn","One exterior turn at each vertex of a convex polygon gives a total of 360°. The interior angle and the adjacent exterior angle sum to 180°."],
    ["Share equally","Each exterior angle of a regular polygon is ~360^\\circ/n~. Subtract it from 180° to find the interior angle. In an irregular polygon, first check what equality is given."],
    ["Reverse the calculation","Divide 360° by one exterior angle of a regular polygon to recover n. The answer must be a whole number at least three."],
    ["Fit tiles","At an interior vertex, the angles must add to 360°. A local match does not by itself prove that the pattern can continue everywhere."]
  ]
});
