import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-shapes-lines",angles="lower-0862-s7-angle-reasoning";

section("Position your tools",reader,10,[1,2,3,5],"Use the right angle on a set square and keep one edge against a fixed ruler.",
  ["Slide without turning","Draw a baseline 100 mm long. Put a point 36 mm above the 24 mm mark. Slide the set square until its upright edge goes through the point. The foot is 24 mm from the start and the perpendicular distance is 36 mm."]);
ask("Slide to a point","P is 28 mm directly above the 63 mm mark on AB. The right angle of your set square is at 35 mm. Slide it along AB towards B until its upright edge passes through P. Enter the slide distance in mm and then the angle with AB in degrees.","s7SetSquare",[63,28,35,0,0],[28,90],
  "Track the foot of the set square, not its sloping edge.","Move from 35 mm to 63 mm, a slide of 28 mm.","The two short edges still meet at 90°. Try turning the whole drawing.","ordered");
ask("Check your grip","You need a line perpendicular to AB through P. Which actions help keep the construction accurate?","s7SetSquare",[54,35,29,-12,0],"Keep one short edge against AB|Slide until the other short edge passes through P",
  "Identify the corner marked with a small square.","Keep one perpendicular edge on AB and slide the other through P.","The long sloping edge is not a right-angle guide. Turning the set square away from AB would lose the alignment.",["Keep one short edge against AB","Draw along the sloping edge","Slide until the other short edge passes through P","Rotate the set square away from AB"]);
ask("Choose the gap","P is 24 mm perpendicularly above the 58 mm mark. F is at the 40 mm mark. Draw PF and a perpendicular from P. Enter the distance from P to AB in mm and the mark where the perpendicular meets AB in mm.","s7SetSquare",[58,24,40,0,0],[24,58],
  "Which segment goes straight to the baseline at right angles?","The perpendicular runs to the 58 mm mark. It is 24 mm long.","The sloping segment to 40 mm measures 30 mm. It is longer than the gap.","ordered");
ask("Choose the next move","Draw AB = 70 mm. At A draw AD = 35 mm at right angles to AB. You want rectangle ABCD. What should you do before joining D to C?","s7FourSteps",[70,35,35,2,0],"Draw BC of 35 mm perpendicular to AB on the same side as D",
  "Opposite sides of a rectangle have the same length and direction.","BC must be parallel and equal to AD. Take a second perpendicular to AB at B.","Measure 35 mm on the side containing D. Then draw DC.",["Make BC 70 mm long","Draw BC of 35 mm perpendicular to AB on the same side as D","Join B to D and mark C halfway"]);
ask("Complete a frame","Draw AB = 65 mm. Raise perpendiculars AD and BC of 40 mm each on the same side of AB. Join D to C. Find DC in mm and the number of right angles in the frame.","s7FourSteps",[65,40,40,1,0],[65,4],
  "Compare the heights of C and D.","Equal perpendicular heights put CD parallel to AB. The frame is a rectangle.","DC equals AB, or 65 mm, and all four angles measure 90°.","ordered");

section("Construct two perpendiculars",reader,8,[6,8,9],"Explain why two lines perpendicular to one baseline are parallel.",
  ["Check both ends","Draw perpendiculars at the 10 mm and 75 mm marks on one ruler line. They stay 65 mm apart however far you extend them. Measure the gap at two different heights."]);
ask("Across a strip","Mark A and B 52 mm apart on a line. Draw a perpendicular through each. Enter their separation in mm and the angle in degrees each makes with the baseline.","s7FourSteps",[52,32,48,3,0],[52,90],
  "The baseline is itself a perpendicular across the gap.","A and B are the feet of the two parallel lines.","Their distance is 52 mm and each meets the baseline at 90°.","ordered");
ask("A step in height","Construct perpendiculars AD = 57 mm and BC = 35 mm on the same side of a 48 mm baseline AB. Draw a parallel to AB through C, meeting AD at E. Find AE and ED in mm.","s7FourSteps",[48,57,35,3,0],[35,22],
  "ABCE is a rectangle.","The common height to the horizontal through C is 35 mm, so AE is 35 mm.","The extra part is ~57-35=22~ mm.","ordered");
ask("How many right angles?","Draw two parallel lines. Add a third line crossing the first at 90°. Enter the angle it makes with the second line in degrees, then the total number of right angles at both crossings.","parallelTest",[90,0,1,1],[90,8],
  "Transfer a corresponding angle.","The third line is perpendicular to both parallel lines.","It makes 90° with the second line and there are four right angles at each crossing, eight in total.","ordered");
ask("Find the drawing error","A learner draws AD and BC perpendicular to AB on the same side. AD is longer. Which statement follows?","s7FourSteps",[55,48,26,4,0],"AD and BC are parallel but DC slopes relative to AB",
  "The lengths can change without changing the directions.","Both AD and BC are perpendicular to AB, so they are parallel.","D and C have unequal perpendicular distances from AB. The top segment DC cannot be parallel to AB.",["The drawing must be a rectangle","Different lengths mean AD and BC meet","AD and BC are parallel but DC slopes relative to AB"]);

section("Measure the shortest path",reader,8,[10,12,13,14],"Measure a point-to-line distance and distinguish a perpendicular from a rounded reading.",
  ["Two equal readings?","The gap is 30 mm. Move the foot sideways by just 1 mm. The segment is longer but still reads 30 mm to the nearest millimetre. Use the set square to check the angle."]);
ask("The shortest crossing","A canal has straight parallel banks. From P on one bank you could cross in several directions. Which segment measures the width?","s7SetSquare",[50,30,74,10,1],"The perpendicular to the opposite bank",
  "Slide the foot towards the point directly across.","The shortest crossing is at right angles to the opposite bank.","A line along a bank measures no crossing at all. A diagonal gives a longer route.",["Any segment joining the banks","A segment along the bank","The perpendicular to the opposite bank"]);
ask("Turn the page","Rotate the entire model by 12°. Which feature of a correct perpendicular construction stays true?","s7SetSquare",[36,40,36,12,1],"PF still meets AB at 90°",
  "Rotate both lines through the same angle.","The angle between them has not changed.","PF can look slanted on screen and still be perpendicular to AB.",["PF must stay vertical on the screen","PF still meets AB at 90°","The distance must grow"]);
ask("Move back to the foot","P lies 32 mm above the 26 mm mark on AB. A pencil is at mark 50 mm. How many mm towards A should it move to reach the perpendicular foot? Then enter the true gap in mm.","s7SetSquare",[26,32,50,0,0],[24,32],
  "The foot must line up with P.","The slide is ~50-26=24~ mm towards A.","The gap is the perpendicular height, 32 mm.","ordered");
ask("Read two routes","On paper put P 40 mm above the 55 mm mark. Join it to F at 25 mm. Measure PF to the nearest mm. Enter the model reading and how much longer this is than the perpendicular, both in mm.","s7SetSquare",[55,40,25,0,0],[50,10],
  "Measure from the point, then move F to align with P.","The 30 mm sideways move and 40 mm height give a 50 mm sloping segment on the model.","The perpendicular reads 40 mm. The excess is ~50-40=10~ mm.","ordered");
ask("A small measurement trap","P is 40 mm above mark 55 mm. The foot of a trial line is at mark 56 mm. The line reads 40 mm to the nearest mm. Is this proof that the line is perpendicular?","s7SetSquare",[55,40,56,0,0],"No, rounding can hide a small difference",
  "Compare the two marks, then slide F by 1 mm.","The true foot is at mark 55 mm. A segment to mark 56 mm is a little longer.","Both round to 40 mm. Use the right-angle edge to check the alignment.",["Yes, the ruler is enough","No, rounding can hide a small difference","No, a perpendicular must read 41 mm"]);

section("Copy a direction",angles,9,[15,16,18],"Use a protractor to draw a matching angle, then trace equal angles across parallel lines.",
  ["Make a parallel through P","Draw a transversal through P meeting the given line. Measure a 63° angle at the crossing. At P mark 63° in the corresponding position using the same zero direction. The new line through the mark and P is parallel to the first."]);
ask("Choose the matching sector","Label each crossing anticlockwise from the right. Use A to D at the upper crossing and E to H at the lower one. Which lower angle corresponds to B and should be copied to draw a parallel?","parallelTest",[67,10,2,2],"F",
  "Count from the same ray in the same direction each time.","B is second in the upper list. F is second below.","Set F equal to B. Matching corresponding angles give parallel lines.",["E","F","G","H"]);
ask("Use the correct zero","A line meets a transversal at 64°. Copy that angle in the corresponding position at P. Enter the angle to mark, then its adjacent angle in degrees. Explain how to catch a wrong scale.","parallelTest",[64,0,1,1],[64,116],
  "Start reading from the zero on the ray you are using.","Mark 64° in the matching position. The neighbouring angle is ~180°-64°=116°~.","A 116° mark would be obtuse. You expected an acute angle, so recheck the zero.","ordered");
ask("Three rails","Draw three parallel lines cut by two sloping transversals. The acute angles are 50° on the left and 65° on the right. Enter the number of angles at the six crossings, then the two obtuse sizes from left to right in degrees.","s7Rails",[50,65,0,0],[24,130,115],
  "Each crossing gives four spaces around a point.","Six crossings give ~6\\times4=24~ angles.","On the left the obtuse partner is 130°. On the right it is 115°. Each repeats six times.","ordered");
ask("Extend your drawing","Draw three horizontal parallels and two sloping lines rising towards each other. The acute angles are 58° left and 67° right. Label all 24 crossing angles. Extend the slopes above the parallels. Enter the triangle's top angle, then its adjacent exterior angle, in degrees.","s7Rails",[58,67,0,0],[55,125],
  "Find the base angles of the triangle between the slopes.","Each crossing on the left has 58° and 122° twice. Each on the right has 67° and 113° twice.","The top angle is ~180°-58°-67°=55°~. Its neighbour is ~180°-55°=125°~.","ordered");

section("Construct and measure",reader,10,[19,20,22,23,25],"Build a quadrilateral in stages. Compare ruler readings with the mathematical model.",
  ["Read the difference","A segment starts at 14 mm and ends at 76 mm. It measures 62 mm, or 6.2 cm. On paper, mark both endpoints with a fine pencil and read to the nearest millimetre."]);
ask("Choose a construction plan","You know AB, AD and BC. AD and BC are both perpendicular to AB and lie on the same side. Which step finishes the outline after you mark C and D?","s7FourSteps",[48,36,20,3,0],"Join D to C",
  "Walk around A, B, C and D in order.","You have already drawn AB, BC and AD.","Join D to C. AC and BD would be diagonals inside the shape.",["Join D to C","Join A to C","Join B to D"]);
ask("Ruler with a chipped end","A segment begins at the 17 mm mark and ends at the 84 mm mark. Enter its length first in mm and then in cm.","rulerMark",[17,84],[67,6.7],
  "Take away the unused part of the ruler.","The difference is ~84-17=67~ mm.","Ten millimetres make one centimetre, so the length is 6.7 cm.","ordered");
ask("Check a partner's reading","A diagonal lies between ruler marks 21 mm and 73 mm. A partner writes 73 mm. Which adjustment is needed?","rulerMark",[21,73],"Subtract 21 mm",
  "A length is the gap between readings.","The ruler did not start at zero. Subtract 21 mm.","The diagonal is 52 mm long.",["None","Add 21 mm","Subtract 21 mm","Subtract 1 mm"]);
ask("Compare two diagonals","Draw AB = 48 mm. On the same side construct AD = 36 mm and BC = 20 mm, both perpendicular to AB. Join DC and draw both diagonals. Which diagonal is longer?","s7FourSteps",[48,36,20,4,0],"BD",
  "Compare the heights reached across the same horizontal width.","BD crosses the 48 mm width and the greater height of 36 mm. AC crosses that width but only 20 mm up.","The model gives BD = 60 mm and AC = 52 mm. BD is longer.",["AC","BD","Equal lengths"]);
ask("Check a narrow frame","Construct perpendiculars AD = 24 mm and BC = 45 mm on the same side of AB = 60 mm. Join DC. Measure AC and BD. Enter the model lengths in that order to the nearest mm.","s7FourSteps",[60,24,45,4,1],[75,65],
  "Read each diagonal from the correct corner. Use the model to check a hand drawing.","AC reaches the taller end. It measures 75 mm.","BD measures about 64.6 mm, which rounds to 65 mm. Compare with your paper readings.","ordered");
ask("Equal measurements","In the four-step construction, keep AB fixed at 55 mm and set AD and BC to 39 mm. What must be true? Select all correct claims.","s7FourSteps",[55,39,39,4,1],"DC equals AB|AC equals BD",
  "The two perpendiculars end at the same height.","This produces a rectangle. Its opposite sides match and its diagonals are equal.","Its adjacent sides are 55 mm and 39 mm, so it is not a square.",["DC equals AB","AC equals BD","AB equals AD","All four sides are equal"]);
ask("Check a protractor reading","Draw a quadrilateral with two adjacent right angles. A third corner measures 112°. Find the fourth angle in degrees. Explain what to check if someone reports another 112°.","s7Sectors",[0,90,90,112,1,0],68,
  "Two right angles already take half the total.","The remaining two angles total 180°. Subtracting 112° leaves 68°.","Check the protractor scale and identify the inside of the shape. Two 112° corners would make the total too large.");

section("Same angles, different sides",reader,5,[26,28],"Vary side lengths to test whether angle information fixes a drawing.",
  ["Keep all four corners","Rectangles of 40 mm by 20 mm and 40 mm by 30 mm have the same angles. They have different perimeters, so they cannot be identical in size and shape."]);
ask("Change the width","Draw a 45 mm by 30 mm rectangle, then change only the 45 mm dimension to 75 mm. Enter the two perimeters in mm, in order.","s7FourSteps",[45,30,30,4,0],[150,210],
  "The opposite side changes too.","The first perimeter is ~2(45+30)=150~ mm.","The second is ~2(75+30)=210~ mm. Every corner is still 90°.","ordered");
ask("A second drawing","A 36 mm by 27 mm rectangle is enlarged by doubling both dimensions. Enter the longer and then shorter side in mm. How many degrees is each new angle? Enter that value last.","s7FourSteps",[72,54,54,4,0],[72,54,90],
  "Length changes do not force an angle change.","Double 36 and 27 to get 72 mm and 54 mm.","Each angle remains 90°. Doubling a side does not double an angle.","ordered");
ask("Enough information?","A quadrilateral has four right angles and a base of 60 mm. Is its height fixed? Choose a valid argument.","s7FourSteps",[60,35,35,4,0],"No, heights of 25 mm and 35 mm both work",
  "Change both upright sides together.","A 60 mm by 25 mm rectangle and a 60 mm by 35 mm rectangle meet every condition.","The two drawings have different heights. This pair disproves uniqueness.",["Yes, the height must be 60 mm","Yes, every rectangle has the same height","No, heights of 25 mm and 35 mm both work"]);

section("What fixes the fourth corner?",reader,6,[29,31,33],"Use crossings, a hinged frame and a dart to test what the given measurements decide.",
  ["A movable frame","Make four equal strips with pins at their ends. A square can tilt into a different rhombus without any strip changing length. Four side lengths alone may leave angles free to move."]);
ask("Look for the fourth vertex","Draw AB = 60 mm. Mark C above AB so that AC = BC = 50 mm. Use arcs of radius 50 mm from A and B again to complete rhombus ACBD. Enter the total number of arc crossings, then the number of possible points D different from C.","rhombusBuilder",[60,50,2],[2,1],
  "Look on both sides of AB.","The two equal-radius circles meet twice. One crossing above AB is C.","Only the crossing below AB is available for D. Join it to A and B.","ordered");
ask("Fix a drawing","AB is fixed on the page. Construct AD and BC perpendicular to AB on the same specified side. What extra information will always locate C and D exactly?","s7FourSteps",[72,34,48,2,0],"The lengths of AD and BC",
  "The two rays already tell you which way to draw.","The distance along each ray is still free.","Giving AD and BC fixes one point on each ray. A right angle alone gives no length.",["The lengths of AD and BC","Confirmation that AD and BC are parallel","The angle sum of ABCD"]);
ask("Hinge the frame","In a parallelogram with AB = 10 units and AD = 7 units, change A from 65° to 110°. Enter B before and after in degrees, then the unchanged perimeter in units.","quadShear",[65,7,0],[115,70,34],
  "A and B share 180°. The strips do not stretch.","Initially ~B=180°-65°=115°~. After the move ~B=180°-110°=70°~.","In both positions the perimeter is ~2(10+7)=34~ units.","ordered");
ask("Challenge a claim about sides","Sam says four equal side lengths force a square. Which construction disproves this?","quadShear",[60,10,0],"A rhombus with a 60° interior angle",
  "Look for four equal sides and at least one non-right angle.","Make all four strips length 10. Tilt one pair until A is 60°.","All lengths are unchanged, but the angles are 60° and 120°. The resulting rhombus is not a square.",["A rectangle with sides 10 and 7","A square turned through 60°","A rhombus with a 60° interior angle"]);
ask("Mark the notch","Draw a dart with small interior angles 45°, 50°, 45°. At the notch mark the angle inside the dart. Enter that interior angle, then the smaller angle outside the notch, in degrees.","s7Corners",[14,0,0],[220,140],
  "The inward corner needs a reflex angle.","The three small angles total 140°. The remaining interior angle is ~360°-140°=220°~.","A full turn at the notch leaves 140° outside. Gather the four corners to check.","ordered");

section("Exit check",angles,4,[34,35,36],"Check the result of a slide, a copied angle and a construction.");
ask("Exit · move the tool","A set square rests at mark 32 mm. P is 25 mm perpendicularly above mark 76 mm. Enter the distance to slide the tool towards B, then the perpendicular gap in mm.","s7SetSquare",[76,25,32,0,0],[44,25],
  "Slide first, then measure at right angles.","The foot moves ~76-32=44~ mm towards B.","The perpendicular gap is 25 mm.","ordered");
ask("Exit · copy a direction","To make two lines parallel, a corresponding angle of 103° must replace one of 95°. Enter the required increase and the final adjacent angle in degrees.","parallelTest",[103,8,1,1],[8,77],
  "Corresponding angles must be equal.","The increase is ~103°-95°=8°~.","The adjacent angle then measures ~180°-103°=77°~.","ordered");
ask("Exit · classify your frame","Construct AD = 46 mm and BC = 30 mm perpendicular to the same 54 mm baseline AB, on the same side. Join DC. Enter the number of pairs of parallel sides and the number of right angles in ABCD.","s7FourSteps",[54,46,30,4,0],[1,2],
  "AD and BC point the same way. Compare the heights at their ends.","AD and BC form one parallel pair. DC slopes because the heights differ.","The only right angles are at A and B. This is a trapezium.","ordered");

export const drawingQuadrilateralsDeck=assemble(lowerLessons[26],groups,cards,{model:"s7SetSquare",seed:[63,28,35,0,0]},{
  hook:"A line drawn at a slant on the page can still be perpendicular. How could you check it without turning the paper?",
  objective:"Draw perpendicular and parallel lines with a ruler, set square and protractor. Construct quadrilaterals and check lengths, angles and uniqueness.",
  success:"I can name my construction steps, measure from the correct zero and show whether the clues force one shape.",
  codes:"7Gg.14 · 7Gg.13 · 7Gg.11 · TWM.03 · TWM.04",
  homework:"Draw AB = 64 mm. On one side construct perpendiculars AD = 48 mm and BC = 27 mm. Join DC. Measure both diagonals and two angles. Predict what changes if BC becomes 48 mm. Redraw and use the parallel sides to explain your result.",
  examples,notes:[
    ["Set square","Keep one right-angle edge against a fixed baseline. Slide to the required point and draw along the other edge."],
    ["Distance","Use the perpendicular for the shortest distance. Subtract the starting reading from the ending reading."],
    ["Parallel lines","Two different lines perpendicular to the same straight line are parallel. You can also copy a corresponding angle."],
    ["Protractor","Centre the tool on the vertex. Match the baseline ray to zero and read the scale starting there."],
    ["Construction","Work from a fixed side and mark the required directions and lengths. Follow the specified order of the vertices."],
    ["Check","Look for 360° inside the quadrilateral. Compare rounded measurements carefully. To challenge uniqueness, draw two different shapes that meet every clue."]
  ]
});
