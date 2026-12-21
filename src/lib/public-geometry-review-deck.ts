import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const facts="geometry-angle-facts",parallels="geometry-parallel-line-angles",plane="geometry-plane-figures",polygons="geometry-polygon-angles";

// 1–5
section("Choose a reference turn",facts,6,[1,4],"Estimate first. Choose the correct zero or the correct total before calculating.",
  ["The other way round","A hatch rotates through 108° by the short route. Between the same two positions the long route measures ~360^\\circ-108^\\circ=252^\\circ~."]);
ask("A scale with two answers","Read diagram 13 from the zero on OA. A pupil reports the acute reading instead. Give the correct reading and the pupil’s reading in degrees, in that order.","angleScale",[13,0,1,1],[132,48],
  "Decide which opening is indicated before you follow a scale.","The marked opening is obtuse. Starting at the left-hand zero gives 132°.","The other scale reads ~180-132=48~ degrees, inconsistent with an obtuse opening.","ordered");
ask("A rotating camera","A camera sweeps 247° clockwise from its initial direction. Through how many degrees could it reach the same final direction in one anticlockwise turn smaller than 360°?","turnArms",[33,247,1],113,
  "Join the two possible turns to make one revolution.","The two routes complete 360°.","The shorter turn is ~360-247=113~ degrees.");
ask("A folding stand","The angle between a sloping support and one direction of a straight base is 128°. Find the angle with the opposite direction in degrees.","lineSectors",[128,15],52,
  "The two rays on the base are opposite.","The two adjacent angles form a straight angle.","The other opening is ~180-128=52~ degrees.");
ask("A fourth sector","Three consecutive angles around a point are 103°, 84° and 126°. Find the gap in degrees.","fullPoint",[103,84,126],47,
  "Decide whether the sectors fill a line or surround a point.","The three angles total 313°. All angles around a point sum to 360°.","The missing turn measures ~360-313=47~ degrees.");
ask("Crossing paths","Two paths cross. Angles A, B, C and D occur in that order around the crossing. A = 116°. Give C and then D in degrees.","crossingPair",[116,-15],[116,64],
  "Use the opposite pair first.","C equals A because the angles are vertically opposite. Hence C is 116°.","D and C form a straight angle, so D is 64°. The four angles repeat 116°, 64°.","ordered");

// 6–10
section("Check the parallel marks",parallels,6,[6,10],"Use the labelled crossings to identify which transfer of angle size is justified.",
  ["A test before transfer","If corresponding angles on two lines cut by the same transversal are both 71°, the lines are parallel. If one is 71° and the other is 73°, the corresponding-angle test fails."]);
ask("Two beams and a brace","The beams are parallel. C and F are interior angles on the same side of the brace. C = 106°. Find F in degrees and name your reason aloud.","parallelTest",[106,0,3,2],74,
  "Follow the same side of the transversal between the two beams.","Co-interior angles on parallel lines sum to 180°.","Thus ~F=180^\\circ-106^\\circ=74^\\circ~.");
ask("A shifted copy","A transversal crosses parallel rails. B and F occupy corresponding positions. B = 73°. Give F in degrees.","parallelTest",[107,0,2,2],73,
  "Check for a matching corner at the other crossing.","The two rails are marked parallel.","Corresponding angles are equal, so F = 73°.");
ask("A diagonal route","C and E are alternate interior angles where a transversal crosses parallel lines. E = 84°. Find C and its neighbour D, in that order, in degrees.","parallelTest",[84,0,3,1],[84,96],
  "Transfer the angle before subtracting.","C equals E by alternate angles, so C is 84°.","C and D form a straight angle. Thus D is ~180-84=96~ degrees.","ordered");
ask("What can a diagram prove?","Two lines look parallel, but the corresponding angles A and E measure 92° and 89°. What follows?","parallelTest",[92,3,1,1],"The lines are not parallel",
  "Use the given exact values, not the drawing’s appearance.","Parallel lines would make corresponding angles equal.","Since 92° differs from 89°, the lines cannot be parallel.",["The lines are parallel","The lines are not parallel","The two angles are supplementary"]);
ask("Recover the missing mark","A transversal makes co-interior angles D and E measuring 126° and 54°. Which argument proves the two lines parallel?","parallelTest",[54,0,4,1],"The co-interior angles sum to 180°",
  "Calculate the sum and identify the positions.","Both angles lie inside the lines on the same side of the transversal. Their sum is 180°.","The converse of the co-interior angle rule proves parallelism.",["The two angles are equal","The co-interior angles sum to 180°","Both angles are acute"]);

// 11–15
section("Select a triangle fact",facts,6,[12,15],"Use only the given information. Test side lengths before assuming a triangle is possible.",
  ["Test the base","Lengths 4, 9 and 14 cannot enclose a triangle since ~4+9<14~. A third length of 12 would work, giving three unequal sides."]);
ask("Choose a replacement rod","Rods of lengths 6 cm and 13 cm are available. Choose every third length that would complete a triangle.","triSides",[13,6,11],"9 cm|18 cm",
  "Use both the difference and the sum of the fixed lengths.","The third length must be strictly between 7 cm and 19 cm.","Only 9 cm and 18 cm work. At either boundary the rods would lie on a line.",["6 cm","7 cm","9 cm","18 cm","19 cm"]);
ask("An exterior clue","AB is extended through B to D. Angle CBD is 124° and angle ACB is 71°. Find angle BAC in degrees.","triOutside",[53,56,1],53,
  "Use the two interior angles away from B.","Angle CBD equals the sum of BAC and ACB.","Subtract to find ~124-71=53~ degrees. Alternatively angle ABC is 56°, leaving 53° at A.");
ask("The apex is different","AC and BC are equal. The angle between them is 39°. Give the angle at B in degrees.","triEqual",[39],70.5,
  "Mark the equal angles opposite the equal sides.","The remaining angle total is ~180-39=141~ degrees.","Equal base angles give ~141\\div2=70.5~ degrees at B.");
ask("Explain without measuring","A parallel to AB is drawn through C. The two angles next to ACB on that straight line are 62° and 46°. What is angle ACB in degrees?","triProof",[62,46,3],72,
  "The three adjacent angles make a straight angle.","The two known angles add to 108°. They match the angles at A and B by alternate angles.","Angle ACB is ~180-108=72~ degrees.");
ask("Solve before naming","The angles of a triangle are ~x^\\circ~, ~(x+16)^\\circ~ and ~2x^\\circ~. Find the largest angle in degrees. Is the triangle acute, right-angled or obtuse? Give the number only.","triCheck",[41,57],82,
  "Add all three expressions and solve for x, then compare the sizes.","The triangle sum gives ~4x+16=180~, so ~x=41~.","The angles are 41°, 57° and 82°. The largest is 82° and the triangle is acute-angled.");

// 16–20
section("Which quadrilateral?",plane,6,[16,20],"Combine side markings, a parallel pair and the total interior angle sum.",
  ["A line across a shape","In a convex quadrilateral, a diagonal creates two triangles. Their angles account for all four corners. The total is ~2\\times180^\\circ=360^\\circ~, regardless of side lengths."]);
ask("A tilted panel","Panel ABCD has AB parallel to DC and AD parallel to BC. Angle A is 67°. Find B and C in degrees, in that order.","quadShear",[67,8,0],[113,67],
  "Use the fact that the panel is a parallelogram.","A and B are co-interior angles between parallel lines. This gives ~B=180^\\circ-67^\\circ=113^\\circ~.","The opposite angles A and C are equal, so C measures 67°.","ordered");
ask("Just one parallel pair","Only AB and CD are parallel. Angle ADC = 101°. Find angle DAB in degrees.","quadTrap",[79,55],79,
  "Trace the leg joining D to A.","DAB and ADC are co-interior angles.","Their sum is 180°, so DAB measures ~180-101=79~ degrees.");
ask("A frame with two equal pairs","AB = AD, BC = CD and AB is longer than BC. Identify ABCD.","quadFamily",[5,1],"Kite",
  "Check whether the matching sides are adjacent or opposite.","The equal pairs meet at A and at C. The two pair lengths differ.","This is a kite with two distinct pairs of equal adjacent sides.",["Rhombus","Rectangle","Kite","Square"]);
ask("Reassemble two triangles","The diagonal AC separates a quadrilateral into two triangles. At A their angles are 32° and 57°. At C their angles are 47° and 63°. Find the sum of the angles at B and D in degrees.","quadSum",[32,47,57,63,1],161,
  "Combine both parts at each split corner.","The full angles at A and C are 89° and 110°, together 199°.","The remaining total is ~360-199=161~ degrees.");
ask("Two linked corners","The four interior angles of a quadrilateral are 82°, 91°, ~x^\\circ~ and ~(x+13)^\\circ~. Find the smaller unknown angle in degrees.","quadSum",[40,49,42,38,1],87,
  "Both unknowns belong to the same quadrilateral.","The angle sum gives ~82+91+2x+13=360~, hence ~2x=174~.","The two angles are 87° and 100°, so the smaller is 87°.");

// 21–25
section("Test the diagonals","geometry-plane-symmetry",5,[21,24],"Decide what follows from a fold, a crossing angle or two measured halves.",
  ["Watch the word bisect","A 12 cm diagonal split into lengths 5 cm and 7 cm is not bisected. The length of the other diagonal makes no difference to this test."]);
ask("A square test","Diagonals AC and BD meet at O. OA = OB = OC = OD = 7 cm and angle COB = 90°. Give the most specific name for ABCD.","quadCross",[7,7,7,7,90],"Square",
  "Identify three properties of the diagonals.","They bisect one another, have equal lengths and meet at right angles.","The figure is both a rectangle and a rhombus. It is a square.",["Kite","Parallelogram","Rhombus","Square"]);
ask("Check the halves","OA = 9, OC = 4, OB = 6 and OD = 7. Which statement about AC and BD is true?","quadCross",[9,4,6,7,64],"Equal lengths, neither bisected",
  "Add along each diagonal, then compare each pair of halves.","AC measures 13 units and BD measures 13 units.","The halves are unequal on each diagonal. Neither is bisected.",["Different lengths, both bisected","Equal lengths, neither bisected","Equal lengths, both bisected"]);
ask("A rectangular card","A rectangular card measures 10 cm by 6 cm. Count all its lines of symmetry, including any that are diagonals.","quadFamily",[2,3],2,
  "Try matching the two halves by folding.","The horizontal and vertical lines through the centre match the opposite edges.","A diagonal fold would have to match adjacent edges of unequal length. Only the two midpoint lines work.");
ask("An unmarked crossing","The diagonals of a parallelogram measure 10 units and 16 units. They meet at right angles. Which name fits most precisely?","quadCross",[5,5,8,8,90],"Rhombus",
  "The given parallelogram already guarantees mutual bisection.","The right angle makes four right triangles with legs 5 and 8. All four outside edges are equal.","This is a rhombus. The different diagonal lengths rule out a square.",["Rectangle","Square","Rhombus","Isosceles trapezium"]);
ask("A half-turn swaps corners","A half-turn about O interchanges A with C and B with D. AC is 18 cm. How far is C from O in cm?","quadCross",[9,9,5,5,80],9,
  "Where must the centre of a half-turn lie?","The centre lies halfway between each point and its image.","O is the midpoint of AC, so ~OC=18\\div2=9~ cm.");

// 26–30
section("Work around a polygon",polygons,5,[27,30],"Select an angle sum, one turn or an equal share. Test a proposed tiling.",
  ["Equal sharing needs evidence","A convex eight-sided figure has eight exterior turns that total 360°. Only when the turns are known to be equal can we conclude that each is 45°."]);
ask("The fan has twelve pieces","A convex polygon has twelve triangles in its fan from one corner. Find its number of sides and its interior angle sum in degrees, in that order.","polyFan",[14,2,1],[14,2160],
  "Each triangle contributes 180° to the total.","A fan contains two fewer triangles than the number of polygon sides, so there are fourteen sides.","The interior sum is ~12\\times180=2160~ degrees.","ordered");
ask("An irregular hexagon","Five interior angles of a convex hexagon are 97°, 121°, 136°, 102° and 118°. Find the last interior angle in degrees.","polyFan",[6,2,0],146,
  "The hexagon need not have equal angles.","The angle total is ~4\\times180=720~ degrees. The given angles total 574°.","The sixth angle is ~720-574=146~ degrees.");
ask("Recover a side count","Each interior angle of a regular polygon is 168°. Find its number of sides.","polyChart",[24],30,
  "Find the turn at one vertex first.","The exterior angle is ~180-168=12~ degrees.","There must be ~360\\div12=30~ equal turns, one at each vertex.");
ask("A turn in the walkway","A robot travels along four successive sides of a regular ten-sided path and turns after each side. Find its total turn in degrees.","polyWalk",[10,0],144,
  "The robot turns through exterior angles.","One turn is ~360\\div10=36~ degrees.","Four turns give ~4\\times36=144~ degrees.");
ask("Close a gap with one tile","A regular hexagon and a regular dodecagon meet at a point. A third regular polygon completes the turn with no overlap. How many sides does this third polygon have?","polyMix",[6,12,5],4,
  "Find the two interior angles and subtract them from one revolution.","The angles are 120° and 150°. The remaining angle is ~360-120-150=90~ degrees.","A regular polygon with a 90° interior angle has four sides. This proves the fit at this point.");

// 31–34
section("Follow the boundary","geometry-solids-circle-terms",5,[31,34],"Identify a circle part by tracing its boundary, then compare the two arcs.",
  ["What encloses the region?","An arc and two radii enclose a sector. A chord and one arc enclose a segment. Trace the straight edges before deciding which name fits."]);
ask("A circular window","A window is cut from a circular disc along a straight chord AB. The cut-out uses the longer arc from A to B as its other edge. Name the cut-out.","circleBoundary",[218,4],"Major segment",
  "Count the straight edges. Does the cut pass through O?","A single chord and one arc make a segment.","The longer arc gives a major segment.",["Minor segment","Major segment","Minor sector","Major sector"]);
ask("Join a pair of radii","The smaller angle between OA and OB is 117°. Draw the major sector AOB. Give its reflex central angle in degrees.","circleBoundary",[117,3],243,
  "Find the other way round the centre.","Both sectors use OA and OB. The smaller one uses 117° of a full turn.","The larger sector has central angle ~360-117=243~ degrees.");
ask("The special chord","Chord AC passes through the centre of a circle of radius 7.35 cm. How long is AC in cm?","circleLines",[3,98],14.7,
  "Which chord is made of two radii?","A chord through the centre is a diameter.","The length is ~2\\times7.35=14.7~ cm.");
ask("Draw the smaller slice","On a circle draw the shorter arc AB, with A and B not diametrically opposite. To enclose the minor sector, which two straight lines must you add?","circleDraw",[3,98],"OA and OB",
  "The straight edges of a sector meet at the centre.","Connect each arc endpoint to O.","OA and OB close the minor sector. The straight chord AB alone would give the minor segment.",["AB and OA","AB and OB","OA and OB"]);

// 35–38
section("Locate the right angle","geometry-circle-core-theorems",5,[36],"Identify whether the radius at contact or the angle in a semicircle is the relevant fact.",
  ["Name the contact point","If a tangent touches at T, draw OT. The right angle is at T. In contrast, a diameter AB subtends a right angle at a third point on the circle."]);
ask("The point on the rim","A and B are endpoints of a diameter. C is another point on the circle and angle ABC = 34°. Find CAB in degrees.","circleSemi",[112,0],56,
  "Which angle stands on the diameter?","Angle ACB is 90° because it is an angle in a semicircle.","CAB measures ~180-90-34=56~ degrees.");
ask("Two angles on a tangent drawing","PT touches the circle at T. The centre is O. Angle OPT is twice angle TOP. Find the size of OPT in degrees.","circleTangent",[30,0],60,
  "The two unknown angles together have a fixed total.","OT is perpendicular to PT. The remaining 90° is split in the ratio 2 to 1.","One part is 30° and two parts make 60°. Angle OPT is 60°.");
ask("Find an invalid reason","PT is tangent at T. A pupil claims the line OP is perpendicular to PT simply because O is the centre. Which line actually has the guaranteed right angle with PT?","circleAtP",[37,0],"OT",
  "Trace the radius ending at the contact point.","The right angle occurs where PT touches the circle.","The radius OT is perpendicular to PT at T. OP goes to the external point.",["OP","OT","Every chord through T"]);
ask("Move a rail","The distance from the centre of a circle of radius 10 cm to a line changes from 8 cm to 11 cm. How many points does the line share with the circle at the start and at the end, in that order?","circleContact",[8,35],[2,0],
  "Compare each perpendicular distance with the radius.","At 8 cm the line cuts the circumference in two places.","At 11 cm it misses the circle. Along the way it was tangent once, at a distance of 10 cm.","ordered");

// 39–42
section("Show the construction","geometry-geometrical-constructions",6,[39,41],"Draw on paper and keep the arcs visible. Check each length independently.",
  ["An uncertainty check","With a 78 mm base and two openings of 38 mm, the circles miss because the two radii add to 76 mm. Do the length check before adjusting a drawing."]);
ask("Two different compass widths","Construct AB = 78 mm, AC = 52 mm and BC = 63 mm. Record the openings in order, first with the point at B and then at A, in mm.","sssBuilder",[78,52,63,1],[63,52],
  "An opening controls the distance from the compass point to C.","From B swing an arc of radius 63 mm. From A draw a 52 mm arc crossing the first.","Mark C and join both sides. The requested order is 63, 52. Check that AB remains 78 mm.","ordered");
ask("Check the ruler offset","A pencil line begins at 13 mm and ends at 96 mm. Give the opening in mm needed to copy this line.","rulerMark",[13,96],83,
  "Copy the distance between the two marks.","Subtract the starting reading from the final one.","Use ~96-13=83~ mm and keep the setting fixed.");
ask("A reliable crossing","Draw AB = 74 mm. Select all common compass openings that let you construct its perpendicular bisector with two distinct arc crossings.","bisectorBuilder",[74,37,1],"38 mm|60 mm",
  "The common opening must exceed half the base.","Half of 74 mm is 37 mm, which would yield just one point of contact.","Choose 38 mm or 60 mm. From both A and B draw arcs of the same radius on both sides and join their crossings.",["28 mm","37 mm","38 mm","60 mm"]);
ask("Check the other diagonal","Construct a rhombus with one diagonal 60 mm and side length 50 mm. Measure the other diagonal to the nearest mm and give its length in mm.","rhombusBuilder",[60,50,1],80,
  "The two intersections from equal 50 mm openings are opposite vertices.","The intersection line cuts the base into 30 mm halves at right angles. Each half of the second diagonal measures 40 mm in the 30–40–50 triangle.","The two equal halves give ~2\\times40=80~ mm. Keep both sets of arcs on your paper.");

// 43–45
section("Mixed challenge",polygons,6,[43,44,45],"Use a second route to check each result. Include one reason for each angle step.",
  ["A check that uses the whole shape","The interior angle of a regular 18-sided polygon is 160° by the exterior rule. Check by multiplying ~18\\times160=2880~, the same as ~16\\times180~."]);
ask("Three equal turns","On a regular polygon, the sum of three consecutive exterior turns is 72°. How many sides are there? Adjust Sides in the model to check your prediction.","polyWalk",[10,3],15,
  "Find one turn. Alternatively count how many groups of three turns complete a revolution.","One exterior turn is ~72\\div3=24~ degrees. The polygon has ~360\\div24=15~ sides.","Check with groups. Five groups of three turns make 360°, so there are fifteen vertices.");
ask("A brace with variable angles","In the diagram D and E are co-interior angles on parallel lines. They are ~(4x+8)^\\circ~ and ~(2x+16)^\\circ~ respectively. Find the larger angle in degrees.","parallelTest",[68,0,4,1],112,
  "Co-interior angles sum to a straight angle.","Solve ~6x+24=180~ to get ~x=26~. The two values are 112° and 68°.","D is 112°. Check that A equals the corresponding angle E of 68° and that A and D sum to 180°.");
ask("A quadrilateral with two constraints","AB is parallel to CD. Angles DAB and CBA measure 65° and 82°. Find the sum of the angles at C and D in degrees.","quadTrap",[65,82],213,
  "Use both legs as transversals or use the whole interior angle sum.","The two angles are ~180-82=98~ and ~180-65=115~ degrees. Their sum is 213°.","Check using all four angles. The remaining total is ~360-65-82=213~ degrees.");

// 46–48
section("Exit check",facts,4,[46,47,48],"Finish with a missing angle, a polygon turn and a compass decision.");
ask("Exit · Adjacent on a line","A, O and C lie on one straight line with O between A and C. Angle AOB measures 97°. Give BOC in degrees.","lineSectors",[97,25],83,
  "The outer arms point in opposite directions.","AOB and BOC are adjacent on a straight line.","They sum to 180°, so BOC is ~180-97=83~ degrees.");
ask("Exit · Count equal turns","A regular polygon has one exterior angle of 40°. How many sides does it have?","polyChart",[6],9,
  "Follow one complete circuit.","A complete circuit gives a total turn of 360°.","There are ~360\\div40=9~ equal turns, hence nine sides.");
ask("Exit · An opening that fails","You need two arc crossings to bisect a segment of length 92 mm. A pupil sets both openings to 46 mm. How many points do the two construction circles actually share?","bisectorBuilder",[92,46,2],1,
  "Compare the sum of the openings with the length to bisect.","Twice 46 mm equals the entire segment. Both circles just reach the midpoint.","They have one point in common. Make each opening greater than 46 mm to obtain two crossings.");

export const geometryReviewDeck=assemble(course[20],groups,cards,{model:"parallelTest",seed:[60,0,4,1]},{
  hook:"Two angles add to 180°. Is that enough to prove that two lines are parallel? Show where the angles would need to be.",
  objective:"Review lines, angles and shapes. Choose the geometric fact that fits each diagram, justify calculations and leave a construction that can be checked.",
  success:"I can distinguish a marked property from an impression, explain when I can divide equally and check an answer with a second method or a measurement.",
  codes:"C4.1 / E4.1 · C4.2 / E4.2 · C4.5 / E4.5 · C4.6 / E4.6 · C4.7 / E4.7",
  homework:"Draw an original quadrilateral with a single pair of parallel sides. Measure two angles and calculate the other two. Check all four with a protractor. Then construct the perpendicular bisector of the longer parallel side and explain each mark.",
  examples,
  notes:[
    ["Read the marks","Name the vertex, identify the arms and decide whether the required turn is smaller or reflex. Start a protractor at the correct zero."],
    ["Choose the reason","A straight angle is 180°. Angles around a point sum to 360°. Vertically opposite angles are equal. Parallel-line rules require evidence of parallelism."],
    ["Angles and sides","A triangle has angle sum 180°. Equal sides face equal angles. A triangle’s exterior angle equals the sum of its two remote interior angles."],
    ["Test the shape","A quadrilateral has angle sum 360°. Check whether diagonals are equal, perpendicular or bisect each other separately."],
    ["Polygons","The total interior angle sum is ~180(n-2)^\\circ~. Exterior angles of a convex polygon sum to 360°. Share equally only with evidence of equal angles."],
    ["Circles","A chord and an arc enclose a segment. A sector uses two radii. A tangent is perpendicular to the radius at contact. An angle in a semicircle is 90°."],
    ["Construction evidence","Leave arcs visible, label intersections and verify each distance. Equal arcs for a perpendicular bisector need an opening greater than half the base."]
  ]
});
