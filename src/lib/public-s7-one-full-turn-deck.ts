import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-angle-reasoning",draw="lower-0862-s7-shapes-lines";

section("Getting started · beams and turns",reader,7,[1,3,5,8,10],"Estimate first. Use right angles to describe turns and recall the three angles of a triangle.",
  ["Follow the moving end","A light sweeps through two quarter turns and another 33°. The total is ~2\\times90°+33°=213°~. The shorter way back to its original direction measures 147°."]);
ask("Open a gate","A closed gate points east. It swings anticlockwise until it points north. How many degrees has it turned?","s7Sweep",[0,0,1],90,
  "Picture north at the top of a map.","East points right and north points up. The gate makes one quarter of a revolution.","~360°\\div4=90°~. This is a right angle.");
ask("Past the first post","A beam sweeps clockwise through a right angle and continues a further 37°. Enter the total turn in degrees.","s7Sweep",[90,1,1],127,
  "The extra sweep follows the right angle.","The first part is 90°. Add the next 37°.","The beam has moved 127°, an obtuse angle.");
ask("The longer path","A dial moves 68° anticlockwise. How far in degrees could it have moved clockwise to reach the same position in less than one turn?","s7Sweep",[68,0,0],292,
  "The two possible paths make a whole circle.","The short path takes 68° of the 360° available.","The other path measures ~360°-68°=292°~, a reflex angle.");
ask("Three stops","A camera turns through three quarters of a revolution clockwise. It then turns back 25°. Enter its final clockwise angle from the start.","s7Sweep",[270,1,1],245,
  "Turning back reduces the sweep.","Three quarters give ~3\\times90°=270°~.","Subtract 25° to get 245°.");
ask("Name the sweep","Select all reflex turns. Explain what happens exactly at 180° and 360°.","s7Sweep",[181,0,1],"181°|305°",
  "A reflex turn is larger than half a turn but smaller than a full turn.","Only 181° and 305° are strictly between 180° and 360°.","180° is straight and 360° is a full revolution.",["89°","180°","181°","305°","360°"]);
ask("Find the unlit sector","Two adjoining beams cover 104° and 139° around a lamp. The rest is dark. Find the dark angle in degrees.","s7Sectors",[0,104,139,0,1,0],117,
  "Combine the two lit parts before subtracting.","The lit angle is ~104°+139°=243°~.","The dark sector is ~360°-243°=117°~.");
ask("A triangular sail","Two corners of a triangular sail measure 74° and 39°. Find the angle in degrees at its third corner.","triCheck",[74,39],67,
  "Use the sum inside a triangle.","The two corners make 113°.","~180°-113°=67°~. All three angles are acute.");
ask("A faulty sketch","A triangle is labelled 95°, 86° and an unknown positive angle. Which statement explains the error?","triCheck",[95,86],"Two angles already exceed 180°",
  "Check the given angles before drawing.","95° and 86° total 181°. That is more than a triangle can contain.","There is no positive third angle. A triangle may have one obtuse angle.",["An obtuse angle is impossible","Two angles already exceed 180°","Angles must be equal"]);
ask("Rotor blades","A rotor has eight equally spaced blades. Find the angle in degrees between neighbouring blades.","s7Sectors",[0,0,0,0,8,1],45,
  "Include the gap from the last blade to the first.","There are eight equal gaps in one turn.","Each gap is ~360°\\div8=45°~.");
ask("A triangle with a right angle","A triangle has two angles of 34° and 56°. What kind of angle must its last corner have?","triCheck",[34,56],"Right",
  "Subtract both angles from the triangle total.","The known angles add to 90°.","The remaining ~180°-90°=90°~ is a right angle.",["Acute","Right","Obtuse","Reflex"]);

section("Two routes to 360°",reader,12,[11,13,14,15,17],"Make a conjecture from a drawing, then convince someone using triangles.",
  ["Four corners at a point","A quadrilateral has three angles of 92°, 73° and 81°. Gather the corners to form a complete turn. The fourth is ~360°-(92°+73°+81°)=114°~. An internal diagonal explains why the sum is always 360°."]);
ask("One pivot","Three sectors meet at a pivot. Two measure 90° and 66°. Find the third angle in degrees, even if it is larger than a straight angle.","s7Sectors",[0,90,66,0,1,0],204,
  "Account for the full turn at the pivot.","The two given sectors take 156°.","The remaining ~360°-156°=204°~ is reflex.");
ask("Four trail signs","Four successive gaps between trail signs around a post are 52°, 90°, 134° and x°. Find x.","s7Sectors",[0,52,90,134,1,0],84,
  "A complete circuit comes back to the first sign.","Known gaps take ~52°+90°+134°=276°~.","The last gap is ~360°-276°=84°~.");
ask("Can you tell both?","Four sectors at one point are 90°, 78°, x° and y°. Find x + y. Give a partner two different possible pairs and explain why neither is forced.","s7MoveRay",[90,78,62,0],192,
  "Move the ray between x and y while the other sectors stay fixed.","The two missing angles total ~360°-168°=192°~.","For example, 62° and 130° work, as do 72° and 120°. The sum alone cannot fix either angle.");
ask("Cut and gather","Draw AB 5 cm long. On the same side draw AD and BC perpendicular to AB, of lengths 6 cm and 3 cm. Join C to D. Colour and cut off the four corners. Fit them at a point. Which claims hold? Try a kite next.","s7Corners",[1,0,0],"AD and BC are parallel|The four corners fill a turn",
  "Use a set square. Place the tips together without overlaps.","The two perpendiculars have the same direction and unequal lengths. ABCD is a trapezium with two adjacent right angles.","The four pieces fill 360°. Test the same prediction with drawing 3. The model shows the angle pattern, not the specified lengths.",["AD and BC are parallel","All sides are equal","The four corners fill a turn","All four angles are right angles"]);
ask("Convince a sceptic","In drawing 2 mark AC. A friend claims the angle total only works for shapes with a pair of parallel sides. Which argument proves the total for any simple quadrilateral?","s7Corners",[2,0,0],"An internal diagonal makes two triangles",
  "Trace which pieces of the original corners belong to each triangle.","An internal diagonal splits two corners. The six triangle angles together count all four original angles exactly once.","Each triangle contributes 180°. The total is 360° even for a dart if you choose the diagonal inside it.",["All four corners are equal","An internal diagonal makes two triangles","Two measured examples prove every case"]);
ask("Three matching corners","One angle of a quadrilateral is 144°. Its other three angles are equal. Find one of the equal angles in degrees.","s7Corners",[8,0,0],72,
  "Take out the angle that has no partner.","The three matching corners share ~360°-144°=216°~.","Each is ~216°\\div3=72°~.");
ask("Kite frame","In kite ABCD, B and D are equal. A is 110° and C is 140°. Find B and D in degrees in that order.","s7Corners",[6,1,0],[55,55],
  "The two unequal corners use most of the turn.","Together B and D measure ~360°-250°=110°~.","Halving gives 55° at each corner.","ordered");
ask("Draw a diamond", "Draw a rhombus with an angle of 72° at A. The opposite angle C is also 72°. B and D match. Find B and D in degrees and check with a protractor.","s7Corners",[4,0,0],[108,108],
  "Draw two equal sides with a 72° gap. Complete the opposite sides parallel to them.","The two acute angles total 144°. The other pair share 216°.","Each is 108°. Adjacent angles give a useful check as they add to 180°.","ordered");

section("Straight line or whole turn?",reader,9,[19,21,24,26,28],"Decide which rays bound the angles before choosing a total.",
  ["Where is the last ray?","A path meets a straight road. The smaller angle with one direction of the road is 64°. On the same side of the road, the other angle is ~180°-64°=116°~. Include the empty half on the other side and the total is 360°."]);
ask("A straight rail","A support divides the angle above a straight rail into 58° and x°. Find x.","s7Sectors",[1,58,0,0,1,0],122,
  "The outer rays point in opposite directions.","The two angles lie on one side of a straight line.","~180°-58°=122°~.");
ask("Two gaps round a pin","A ribbon at a pin covers 58°. How large in degrees is the single remaining gap all the way round the pin?","s7Sectors",[0,58,0,0,1,0],302,
  "Go back to the starting ray rather than stopping halfway.","Both parts make 360°.","The gap measures ~360°-58°=302°~.");
ask("Above a diameter","In a semicircular window three panes meet at the centre of the diameter. They subtend 41°, 76° and x° there. Find x.","s7Sectors",[1,41,76,0,1,0],63,
  "The window fills one half of a circle.","Two panes take 117° of the 180° available.","Subtracting leaves 63°.");
ask("Complete a circular window","A round window has sectors of 41°, 76°, 90° and y°. Find y.","s7Sectors",[0,41,76,90,1,0],153,
  "All four sectors surround the centre.","The three known angles total 207°.","~360°-207°=153°~.");
ask("A hinged lid","A lid can open through a straight angle. It opens 106° and then 29° more. How many degrees can it still move?","s7Sectors",[1,106,29,0,1,0],45,
  "What is the limit of the hinge?","The lid has opened 135° of its 180° range.","It can open 45° more.");
ask("A reflex sector is given","Three coloured regions meet at one point. The blue angle is 215° and the pink angle is 67°. Find the green angle in degrees.","s7Sectors",[0,215,67,0,1,0],78,
  "Keep the reflex angle as given.","Blue and pink together cover 282°.","The green angle is ~360°-282°=78°~.");
ask("A row of flags","Four adjacent sectors lie above a straight baseline. Their angles are 23°, 47°, 64° and w°. Find w.","s7Sectors",[1,23,47,64,1,0],46,
  "Count only the angles above the baseline.","The known angles occupy ~23°+47°+64°=134°~.","The missing angle is ~180°-134°=46°~.");
ask("Find two totals","Three rays divide the space above a straight line into four angles. Three measure 37°, 48° and 52°. Enter the fourth angle, then the sum of all angles below the line, in degrees.","s7Sectors",[1,37,48,52,1,0],[43,180],
  "Each side of the line is a separate half turn.","Above the line there are ~180°-137°=43°~ left.","The complete lower half is 180° whatever happens above.","ordered");
ask("Folding fan","Nine equal panels of a fan open to form a semicircle. Find the angle of one panel in degrees.","s7Sectors",[1,0,0,0,9,0],20,
  "Imagine a straight edge joining the first and last spokes through the pivot.","Share 180° equally among nine panels.","Each panel occupies 20°.");
ask("A reserved space","A circular dial uses a 72° sector for its label. Split the rest into six equal sectors. Find each new angle in degrees.","s7Sectors",[0,72,0,0,6,0],48,
  "Only the unlabelled part is divided.","Remove 72° from 360° to leave 288°.","~288°\\div6=48°~.");

section("Follow a moving ray",reader,7,[29,31,32,33],"Track the same angles through a move and decide when an answer is unique.",
  ["Slide without changing the sum","Two moving angles share 154°. If one grows from 35° to 49°, the other falls by 14° from 119° to 105°."]);
ask("Three corners at a centre","Three cut-out angles fit round a point. The first is 113° and the second is 128°. Enter the third angle in degrees, then the sum of the second and third.","s7Sectors",[0,113,128,0,1,0],[119,247],
  "Go round once, then leave out just the first angle.","The first two occupy 241°, leaving 119°.","The second and third total ~360°-113°=247°~.","ordered");
ask("A shared border","Three sectors at O are 90°, 146° and x°. Move the boundary between the last two so the second grows by 8°. Find x before and after the move in degrees.","s7MoveRay",[60,30,146,0],[124,116],
  "The right angle stays fixed. The model shows it as 60° and 30° together.","The final angle starts at ~360°-90°-146°=124°~.","The second takes 8° from the last, leaving 116°.","ordered");
ask("Check a proposed move","Three angles meet at P. The fixed angle is 120°. The next angle changes from 99° to 114°. Enter the last angle before and after in degrees.","s7MoveRay",[60,60,99,0],[141,126],
  "Keep the available 240° constant.","Subtract 99° from 240° to get 141°.","After the move subtract 114° from 240° to get 126°. The change is 15° in the opposite direction.","ordered");
ask("A ray from C","Around C the fixed sectors are 90° and 78°. A ray splits the rest into x° and y°. Set x first to 40 and then to 63. Enter the two y values in order.","s7MoveRay",[90,78,40,0],[152,129],
  "Both experiments leave the same total for x and y.","The fixed sum is 168°, leaving 192°. With x = 40, y = 152.","With x = 63, y = 129. An increase of 23 in x gives a decrease of 23 in y.","ordered");
ask("One missing angle is double","At C the fixed angles are 90° and 78°. This time y is twice x. Find x then y in degrees. Explain why there is only one pair.","s7MoveRay",[90,78,55,0],[64,128],
  "Replace y by two equal copies of x.","The 192° gap contains three equal parts. Each part is ~192°\\div3=64°~.","This fixes x at 64° and y at 128°. Their sum is 192° and their ratio is correct.","ordered");

section("Read the inside of a quadrilateral",reader,8,[34,38,40,43],"Identify equal corners and include the reflex angle of a dart.",
  ["A dart has an inward corner","Three small corners measure 46°, 58° and 46°. They total 150°. The inward corner is ~360°-150°=210°~. The 150° angle outside the dart is the wrong one to count."]);
ask("A four-sided garden","The interior angles at A, B and C of garden ABCD are 65°, 107° and 120°. Find D in degrees.","s7Corners",[9,0,0],68,
  "Find the sum of the known corners.","The known angles total 292°.","The fourth corner is ~360°-292°=68°~.");
ask("A right angle and a pair","A quadrilateral has corners of 108°, 90°, 108° and x°. Find x and check the total.","s7Corners",[10,0,0],54,
  "Double the repeated angle first.","The two 108° angles make 216°. Adding 90° gives 306°.","The missing 54° brings the total to 360°.");
ask("An irregular tile","On a tile ABCD, A is 109°, B is 74° and D is 65°. Find C in degrees. Does it match A?","s7Corners",[11,0,0],112,
  "Do not assume opposite corners are equal.","The three given angles total 248°.","C is 112°, which is 3° greater than A.");
ask("A sloping end","A trapezium has two adjacent right angles and a 120° corner. Find the fourth angle in degrees.","s7Corners",[1,0,0],60,
  "Together the right angles make a straight angle.","There are 180° left for the two sloping-end corners.","~180°-120°=60°~.");
ask("Four equal corners","All four interior angles in a quadrilateral are equal. How many degrees is each? Does this force the four sides to be equal?","s7Sectors",[0,0,0,0,4,0],90,
  "Divide the total angle sum equally.","~360°\\div4=90°~.","A rectangle 3 cm by 5 cm has these angles. Equal angles do not force equal sides.");
ask("A damaged label","The angles on a card read 120°, 75°, 105° and 50°. Only the final label is wrong. Enter how many degrees must be added to it, then its corrected value.","s7Corners",[16,0,0],[10,60],
  "Find the shortfall from 360°.","The four labels total 350°, so the final one needs 10° more.","Replace 50° by 60°. The total is now 360°.","ordered");
ask("Challenge a statement","A pupil claims that every quadrilateral needs an obtuse angle. Choose all counterexamples.","s7Corners",[12,0,0],"A square|A dart with angles 220°, 45°, 50°, 45°",
  "An obtuse angle lies strictly between 90° and 180°.","A square has four right angles. A dart in drawing 14 has one reflex angle and three acute ones.","Both have no obtuse angle. A rhombus with a 60° angle also has a 120° angle, so it cannot disprove the claim.",["A square","A rhombus with a 60° angle","A dart with angles 220°, 45°, 50°, 45°"]);
ask("Three corners in balance","In ABCD, corner A is twice as large as each of three equal corners. Find a small angle first, then A, in degrees.","s7Corners",[8,0,0],[72,144],
  "Draw a strip of five equal parts for the four angles.","One part is ~360°\\div5=72°~.","The large corner uses two parts, or 144°. The other three total 216°.","ordered");
ask("Match the opposite pair","In a kite, A = 64° and C = 84°. Opposite corners B and D are equal. Enter their total and then the value of B, in degrees.","s7Corners",[13,1,0],[212,106],
  "Which two angles do you subtract first?","Remove ~64°+84°=148°~ from 360° to leave 212°.","Divide equally to get ~B=D=106°~.","ordered");
ask("A mirror inside a dart","Dart ABCD has mirror line AC. B is 45° and C is 50°. Find D then the reflex interior angle A in degrees. Check using the two triangles.","s7Corners",[14,1,0],[45,220],
  "Reflect B into D. AC halves both A and C.","D is 45°. The three small angles make 140° so A is 220°.","In either triangle, half of A measures ~180°-45°-25°=110°~. Double it to confirm 220°.","ordered");

section("Trace and count",draw,5,[44,47],"Organise possibilities and follow only the boundary you need.",
  ["A limited set of corners","For a convex quadrilateral with angles in multiples of 30°, use twelve pieces altogether. No corner can have six pieces because that would be a straight angle."]);
ask("Thirty-degree pieces","Every interior angle of a convex quadrilateral is a positive multiple of 30° below 180°. The first two are 30° and 90°. Select every possible value of the third angle.","s7Thirty",[1,3,3],"90°|120°|150°",
  "Eight pieces are left. The fourth corner can use at most five.","The third must use at least three and at most five. The possible splits are 3 and 5, 4 and 4, or 5 and 3.","So the third angle can be 90°, 120° or 150°. The smaller options leave a straight or reflex corner.",["30°","60°","90°","120°","150°"]);
ask("Avoid a repeat","The first two angles are now 60° and 90°. The other two are positive multiples of 30° below 180°. Enter every possible smaller angle of this last pair in degrees, in increasing order.","s7Thirty",[2,3,2],[60,90],
  "Seven pieces remain. Put the smaller number first.","The only unordered splits into at most five each are 2 and 5 or 3 and 4.","The smaller angles are 60° and 90°. A 30° angle would leave 180°.","ordered");
ask("Trace the edge, not the join","Draw triangles ABC and ACD on opposite sides of AC. At A the two parts measure 38° and 72°. At C they measure 65° and 42°. Trace ABCD. Enter the whole angles A and C in degrees.","s7Corners",[2,1,0],[110,107],
  "A boundary corner includes the pieces on both sides of AC.","Add 38° and 72° at A to obtain 110°.","At C, add 65° and 42° to obtain 107°. The diagonal is inside the shape.","ordered");
ask("Which edges survive?","Copy the two triangles in drawing 2. Which segments belong to the outside of ABCD? Describe why their four corners total two triangle sums.","s7Corners",[2,1,0],"AB|BC|CD|DA",
  "Imagine erasing the shared edge of the two triangles.","Walk from A through B, C and D back to A. Only AB, BC, CD and DA form the boundary.","AC disappears inside. The angles at its ends combine, so none of the original 360° is lost.",["AB","AC","BC","CD","DA"]);

section("Build with matching triangles",draw,7,[48,49,52],"Use two copies of one triangle to investigate every possible join.",
  ["Match or swap","Cut two copies of a 35°, 55°, 90° triangle. Join the sides between 35° and 55°. Matching the ends gives 70°, 90°, 110°, 90°. Swapping the ends gives four right angles."]);
ask("Join the first side","Draw triangle ABC with AC = 6 cm, A = 40° and C = 60°. Reflect it in AC to put D below the line. Find the angles of ABCD in order in degrees.","s7Glue",[40,60,0,0],[80,80,120,80],
  "Find B first. Matching angles meet at A and C.","B and D are each ~180°-40°-60°=80°~.","A doubles to 80° and C to 120°. Reading round gives 80°, 80°, 120°, 80°.","ordered");
ask("Swap the ends","Two matching 40°, 60°, 80° triangles share the side between 40° and 60°. Put 40° against 60° at each end of AC. Find A, B, C and D in order in degrees.","s7Glue",[40,60,1,0],[100,80,100,80],
  "The two corners away from the join stay the same.","The angles at A and C each combine 40° and 60° to make 100°.","B and D remain 80°. The order is 100°, 80°, 100°, 80°.","ordered");
ask("A different shared side","Use two 40°, 60°, 80° triangles. Join the sides between 40° and 80° with matching ends at A and C respectively. Find the smallest and largest boundary angles in degrees.","s7Glue",[40,80,0,0],[60,160],
  "List all four angles before comparing.","A is 80° and C is 160°. B and D are both 60°.","The least is 60° and the greatest is 160°.","ordered");
ask("The third choice","Join two 40°, 60°, 80° triangles along the sides between 60° and 80°. Swap the lower ends. Enter the two different boundary angles in increasing order in degrees.","s7Glue",[60,80,1,0],[40,140],
  "Both shared ends combine two unequal angles.","The shared ends each give ~60°+80°=140°~.","The two remaining angles are 40°. Check ~2\\times(40°+140°)=360°~.","ordered");
ask("Have you found them all?","Two 40°, 60°, 80° triangles meet along a whole matching side, one on each side of the join. How many different lists of four interior angles can you make? Count a list only once after sorting it.","s7Glue",[60,80,0,0],6,
  "Choose which angle lies away from the join. For each choice match or swap the ends.","With 40° away, the other two angles are 120° and 160°, or both 140°. With 60° away, they are 80° and 160°, or both 120°.","With 80° away, they are 80° and 120°, or both 100°. Put the two copies of the angle away from the join back into each list. All six lists differ.");
ask("A corner disappears","Take a 90°, 35°, 55° triangle. Join it to its reflection along the side between 90° and 35°. What is the outline after you ignore straight points?","s7Glue",[90,35,0,0],"Triangle",
  "Look carefully at the two right angles meeting at A.","The angle at A becomes 180°. The two boundary segments there form one straight side.","Only three corners remain, of 55°, 70° and 55°. The outline is a triangle.",["Triangle","Quadrilateral","Pentagon"]);

section("Exit check",reader,5,[54,55,56],"Choose the angle total, justify an unknown pair and diagnose a wrong construction.");
ask("Exit · which total?","A straight road goes through O. On one side of it two paths from O split the half turn into 31°, 87° and p°. Find p.","s7Sectors",[1,31,87,0,1,0],62,
  "The two outer rays point in opposite directions.","The first two angles total 118°.","One side of a line gives ~180°-118°=62°~.");
ask("Exit · solve the pair","Two angles at a point are 85° and 95°. The other two are in the ratio 1 to 2. Enter the smaller then the larger missing angle in degrees.","s7MoveRay",[85,95,46,0],[60,120],
  "Three equal shares cover the remaining space.","The known pair uses 180°, leaving 180°.","One share is 60° and two shares are 120°. Together all angles make 360°.","ordered");
ask("Exit · the wrong corner","A pupil labels the four interior angles of a kite 104°, 90°, 86° and 90°. Only the third is wrong. Enter the correct third angle in degrees. Explain how one diagonal proves your answer.","s7Corners",[5,0,0],76,
  "Join the two corners that are not right angles.","Two triangles make a total of 360°. The other three corners use 284°.","The correct angle is 76°. With 86° the total would be 370°.");

export const oneFullTurnDeck=assemble(lowerLessons[24],groups,cards,{model:"s7Corners",seed:[1,0,0]},{
  hook:"Can the four corners of a wonky card fit exactly round a drawing pin? Try a shape with an inward corner before you decide.",
  objective:"Use the sum around a point, derive the angle sum of a quadrilateral and solve missing-angle problems using symmetry or equal parts.",
  success:"I can distinguish a half turn from a full turn, explain the two-triangle proof and say when there is too little information for one answer.",
  codes:"7Gg.11 · 7Gg.12 · 7Gg.14 · TWM.03 · TWM.04",
  homework:"Use a ruler, a set square and a protractor to draw a trapezium with two adjacent right angles. Predict the other two angles together. Check by measuring, then prove your prediction. Repeat with a kite and label its equal corners.",
  examples,notes:[
    ["Turn","A right angle is 90°. A straight angle is 180°. A reflex angle is greater than 180° but less than 360°."],
    ["At a point","One complete turn is 360°. Include all the gaps exactly once. On one side of a straight line use 180°."],
    ["Missing pair","A total gives the sum of the missing angles. Look for an extra clue such as equality before finding each one."],
    ["Four corners","An internal diagonal of a simple quadrilateral produces two triangles. Their angles make ~2\\times180°=360°~."],
    ["Dart","Measure the angle inside the outline, even where the shape bends inward. Use the internal diagonal."],
    ["Investigation","Use a drawing to make a conjecture. Use a reason that works for every allowed shape to convince someone."]
  ]
});
