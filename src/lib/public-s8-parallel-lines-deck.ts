import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-angles-bearings",second="lower-0862-s8-constructions-midpoints";

section("Rebuild the angle sums",reader,6,[1,3,5],"Give a reason for every missing angle. Enter angle sizes in degrees throughout this lesson.",
  ["A check on a sketch","Two angles in a triangle measure 37° and 82°. The third is ~180°-37°-82°=61°~. At a straight extension its neighbour is ~180°-61°=119°~."]);
ask("A folded pennant","A triangular pennant has angles 46° and 57°. Find the third interior angle, then the exterior angle beside it.","triOutside",[46,77,0],[77,103],
  "The two requested angles share a straight line.","Subtract 46° and 57° from 180° to get 77°.","The adjacent exterior angle is ~180°-77°=103°~. It also equals ~46°+57°~.","ordered");
ask("Roof supports","An isosceles roof section has an apex angle of 38°. Find a base angle and then the exterior angle at that base vertex.","triEqual",[38],[71,109],
  "Remove the top angle before dividing by two.","Each base angle is ~(180°-38°)/2=71°~.","Extend the base and subtract 71° from a straight angle to obtain 109°.","ordered");
ask("A diagonal seam","Diagonal AC divides a panel ABCD. In ABC, A is 41° and C is 52°. In ACD, A is 37° and C is 63°. Find B and D in that order.","quadSum",[41,52,37,63,1],[87,80],
  "Use a separate 180° budget on each side of the seam.","In ABC, ~B=180°-41°-52°=87°~.","In ACD, ~D=180°-37°-63°=80°~. Together with A and C these make 360°.","ordered");
ask("A fan round a pivot","Four sectors meet at a pivot. Two measure 79° and 113°. The other two are equal. Give the combined gap and the size of one equal sector.","fullPoint",[79,113,84],[168,84],
  "A full revolution is 360°.","The gap measures ~360°-79°-113°=168°~.","The two parts match, so each measures 84°.","ordered");
ask("Two independent joins","At one crossing a marked angle is 68°. At another a marked angle is 116°. Give the angle opposite the first and the angle adjacent on a straight line to the second.","crossingPair",[68,20],[68,64],
  "Treat each crossing separately. Set A to 116° for the second test.","Opposite sectors at the first crossing are equal, giving 68°.","The straight line at the second crossing gives ~180°-116°=64°~.","ordered");

section("Construct a frame",second,5,[6,7],"Draw the shape, then check a length and a pair of angles.",
  ["A parallel through each end","Draw two adjacent sides of a parallelogram, 7 cm and 4 cm, with a 65° angle between them. Through each free end draw a parallel to the other side. The new corner is opposite the 65° corner, so it too measures 65°."]);
ask("Mark out PQRS","Draw PQ = 10 cm, then PS = 6 cm making angle QPS = 72°. Draw the parallels through Q and S to complete parallelogram PQRS. Measure QR in centimetres. What exact value should you get?","quadShear",[72,6,0],6,
  "Read A, B, C, D on the model as P, Q, R, S.","Draw the line through Q parallel to PS and the line through S parallel to PQ. Mark their intersection R.","Opposite sides QR and PS have equal length, so QR is 6 cm.");
ask("Check two corners","In parallelogram PQRS, angle QPS is 72°. Predict angles PQR and QRS in order. Check both on your drawing with a protractor.","quadShear",[72,6,1],[108,72],
  "The corner at Q is next to P. The corner at R is opposite P.","Adjacent angles along PQ total 180°, so PQR is 108°.","The opposite corners P and R agree, giving QRS = 72°.","ordered");
ask("A triangular bracket","Draw an 8 cm base. Construct base angles of 54° and 68° on the same side for a triangular bracket. What angle should you measure where the two rays meet?","triCheck",[54,68],58,
  "Check that the sum of the given angles is below 180°.","The two known angles take up ~54°+68°=122°~.","The cut at the top needs ~180°-122°=58°~.");

section("Track the angles as the page turns",reader,11,[9,10,12,15,17],"A transversal cuts two lines. Identify pairs by their positions before measuring.",
  ["Trace both crossings","Let XY and LM be parallel. PQ cuts them at U and V in the order P, U, V, Q. At U, a, b, c, d run anticlockwise from UY. At V, e, f, g, h start at VM. If a is 51°, its corresponding partner e and its vertically opposite partner c are both 51°. Its neighbour b is 129°."]);
ask("Opposite sectors","Two straight paths cross. Four angles A, B, C, D follow each other around the centre. If B is 121°, what is D?","crossingPair",[59,-30],121,
  "Skip one sector.","B and D lie opposite each other at the same crossing.","Each supplements A, so D is also 121°.");
const pairNames=["Corresponding","Alternate interior","Vertically opposite","Same-side interior"];
ask("One corner repeated","A transversal cuts two parallel lines. Angles a and e occupy the same corner at the two crossings. Name this pair, then turn the diagram once to check.","s8Rails",[64,64,0,0],"Corresponding",
  "Trace from one crossing to the next without turning your finger.","The relative position agrees at the two different vertices.","The angles are corresponding. Rotating the whole diagram keeps that relationship.",pairNames);
ask("The inside zigzag","Angles c and e lie between parallel lines on opposite sides of the transversal. What name describes their positions?","s8Rails",[113,113,1,1],"Alternate interior",
  "Look for two vertices with the transversal between them.","Both angles are inside the strip, on different sides of the crossing line.","They are alternate interior angles.",pairNames);
ask("Look along the strip","Inside a parallel strip, d and e touch the same side of the transversal. If e is 73°, find d.","s8Rails",[73,73,2,2],107,
  "Find the angle corresponding to e, then use a straight line.","Angle a corresponds to e and has size 73°.","Angles a and d form a straight angle, so ~d=180°-73°=107°~.");
ask("Keep the label","Two parallel rails and a diagonal bar turn together through 270°. Before the turn, angle a was 119°. Find its corresponding angle e after the turn.","s8Rails",[119,119,3,0],119,
  "A rigid turn does not open or close the angle.","Before the turn, corresponding angles give e = 119°.","All rays turn together, so e stays at 119°.");
ask("Lose one arrow","Only the second line tilts. At the unchanged crossing the angles run a, b, c, d around the point and a = 81°. Which angle must still be 81°?","s8Rails",[81,63,0,3],"c",
  "Use only the unchanged crossing.","Angle c is opposite a across the same vertex.","No parallel condition is needed. Angle e can change when its line tilts.",["b","c","d","e"]);
ask("Name the two partners","Parallel lines are cut by one straight line. Angle a is 58°. Its opposite angle is c and its corresponding angle is e. Give c and e in order.","s8Rails",[58,58,1,0],[58,58],
  "Give a different reason for each match.","At the first crossing, vertically opposite angles give c = 58°.","At the second crossing, corresponding angles give e = 58°.","ordered");
ask("Neighbours at different crossings","For parallel lines, b is next to a on a straight line and e corresponds to a. If b = 124°, find a and e in order.","s8Rails",[56,56,2,0],[56,56],
  "Start with the straight angle at the first vertex.","~a=180°-124°=56°~.","The corresponding angle at the other vertex is e = 56°.","ordered");
ask("Turn the zigzag","Angles c and e are alternate interior angles on parallel lines. At the lower crossing f forms a straight angle with e. Given c = 127°, find e and f.","s8Rails",[127,127,3,1],[127,53],
  "Try turning the model back to its first position.","The alternate angles agree, so e = 127°.","At its own crossing ~f=180°-127°=53°~.","ordered");
ask("A one-minute search","A straight path crosses two parallel boundaries. One of the eight angles is 67°. How many of the eight, including that one, measure 67°?","s8Rails",[67,67,1,3],4,
  "Count the matches at each crossing. Try a different orientation.","The original angle and its vertically opposite angle give two at the first boundary.","The corresponding angle and its opposite give two more. The other four are 113°.");

section("Read the middle letter",reader,10,[19,21,23,25],"Trace both rays from the vertex. Use three letters to describe the angle without relying on the orientation of the page.",
  ["The angle at V","P, U, V and Q are in order on the transversal. X, U, Y and L, V, M are in order on two parallel lines, with Y and M on the same side of PQ. The angle PUY corresponds to UVM. If the first is 83°, the second is 83° and MVQ is 97°."]);
ask("Two inside corners","Inside a parallel strip the angle c is 88°. Angle d makes a straight line with c and e alternates with c. Find d and e in that order.","s8Rails",[88,88,1,1],[92,88],
  "Label the shared vertex first.","At that vertex ~d=180°-88°=92°~.","Across the strip the alternate angle e measures 88°.","ordered");
ask("From the far side","On parallel rails e and g are opposite at the second crossing, and d and e are same-side interior angles. Given g = 114°, find e and then d.","s8Rails",[114,114,2,2],[114,66],
  "Use the second crossing twice.","Opposite angles give e = g = 114°.","The same-side interior angles make 180°, so d = 66°.","ordered");
const lines="On parallel lines X–U–Y and L–V–M, the transversal runs P–U–V–Q. Y and M are on the same side. ";
ask("Follow UY",lines+"Angle PUY is 76°. Find angles XUP and UVM, in order.","s8Rails",[76,76,0,0],[104,76],
  "X and Y are in opposite directions from U.","~\\angle XUP=180°-76°=104°~.","UVM corresponds to PUY, so ~\\angle UVM=76°~.","ordered");
ask("Opposite rays at V",lines+"Angle UVM is 108°. Give angles LVQ and MVQ in order.","s8Rails",[108,108,1,0],[108,72],
  "The middle letter stays V. Which arms are reversed?","LVQ reverses both arms of UVM, so the angles are vertically opposite and equal to 108°.","MVQ reverses only VU. Its size is ~180°-108°=72°~.","ordered");
ask("Across the middle",lines+"Angle XUV measures 61°. Find angles UVM and UVL in order.","s8Rails",[61,61,2,1],[61,119],
  "Trace X to U to V to M.","Alternate angles give ~\\angle UVM=61°~.","VM and VL are opposite rays, so ~\\angle UVL=119°~.","ordered");
ask("A ray with two names",lines+"Angle YUV is 69°. Find angles YUQ and LVU in order.","s8Rails",[111,111,3,2],[69,69],
  "From U, the rays UV and UQ coincide.","Changing V to Q does not change the angle. YUQ is 69°.","LVU and YUV are alternate interior angles. LVU is 69° too.","ordered");
ask("Two routes to P",lines+"Angle QVM measures 123°. Find angles PVL and PUY in order.","s8Rails",[57,57,1,0],[123,57],
  "From V, the rays VP and VU coincide.","PVL is vertically opposite QVM and measures 123°.","The adjacent angle PVM measures 57°. PUY corresponds to PVM and also measures 57°.","ordered");

section("Decide whether lines are parallel",reader,8,[26,28,30],"Start with the position of the angles. Test equality or a sum of 180°, then state your conclusion.",
  ["A surveyor’s check","Two corresponding angles measure 68° and 71°. They differ by 3°, so the lines cannot be parallel if the readings are exact. Vertically opposite angles at just one crossing cannot settle this question."]);
ask("An exact mismatch","Corresponding angles measure 56° and 63°. Give the difference in degrees and the new size of the second angle if it alone is adjusted to make the lines parallel.","s8Rails",[56,63,0,0],[7,56],
  "Compare the same corner at both vertices.","The mismatch is ~63°-56°=7°~.","The corresponding angles must agree. Reduce the second angle to 56°.","ordered");
ask("An interior gap","Same-side interior angles are 104° and 70°. Give their sum and the number of degrees to add to the second for parallel lines.","s8Rails",[76,70,1,2],[174,6],
  "Check the target for this particular pair.","The angles total 174°.","The second angle needs 6° more. At 76° it gives the required sum of 180°.","ordered");
ask("Set the second hinge","An alternate interior pair reads 116° and 109°. To make the lines parallel, keep the first fixed. Give the increase needed in the second and the new angle adjacent to it on a straight line.","s8Rails",[116,109,2,1],[7,64],
  "First make the two interior angles equal.","Increase 109° by 7° to reach 116°.","The neighbouring angle will be ~180°-116°=64°~.","ordered");
ask("A design tolerance","The intended corresponding angles are each 93°. One is exactly 93° and the other is 95°. Give the current absolute error of the second and its required adjacent angle after correction.","s8Rails",[93,95,0,0],[2,87],
  "The design calls for exact parallelism.","The current error is ~95°-93°=2°~.","Correct the second to 93°. Its adjacent angle must be 87°.","ordered");
ask("Which reading proves it?","One straight line cuts two others at different points. Which single fact proves that the two lines are parallel?","s8Rails",[71,71,1,2],"Same-side interior angles are 71° and 109°",
  "Check whether both crossings are involved and whether the required relation holds.","The same-side interior sum is ~71°+109°=180°~.","This proves parallelism. A pair at one crossing gives no information about the other line.",["Opposite angles at U are both 71°","Corresponding angles are 71° and 109°","Same-side interior angles are 71° and 109°"]);

section("Repair the argument",reader,6,[32,34,39],"Distinguish what the diagram suggests from what is guaranteed. Try to break a claim by moving just one line.",
  ["A counterexample","A student spots two equal angles and declares the lines parallel. If the two angles are opposite at U, move the line through V. The equality at U survives even when the lines are no longer parallel."]);
ask("Two equalities to inspect","Angle a = 74° and angle e = 68° are corresponding. Angle c is opposite a and g is opposite e. Find c and g before deciding whether the lines are parallel.","s8Rails",[74,68,0,3],[74,68],
  "Each opposite pair has its own vertex.","The first pair gives c = 74° and the second gives g = 68°.","Corresponding angles differ, so the two lines are not parallel.","ordered");
ask("Same size, wrong reason",lines+"A student says PUY and UVM are equal because they are vertically opposite. Which reason repairs this?","s8Rails",[101,101,2,0],"They are corresponding angles",
  "Different middle letters mean different vertices.","The angles occupy the same relative position at U and V.","They are corresponding angles on parallel lines. Vertically opposite angles would need one common vertex.",["They are corresponding angles","Both are at U","They form a straight angle"]);
ask("An unsupported assumption","A drawing has two close-to-horizontal lines cut by a diagonal. It has no parallel marks, measurements or other given facts. Must the alternate interior angles be equal?","s8Rails",[70,72,0,1],"Not enough information",
  "Try changing angle e by only 2°.","The lines could be parallel or slightly tilted relative to one another.","The sketch alone cannot establish parallelism, so equality is not guaranteed.",["Always equal","Always different","Not enough information"]);
ask("Equal or supplementary?","Two same-side interior angles on parallel lines are labelled ~x°~ and ~(x+26)°~. Someone sets them equal. Give x and the larger angle instead.","s8Rails",[77,77,2,2],[77,103],
  "Their positions give a fixed sum.","~2x+26=180~ gives ~x=77~.","The larger angle measures ~77°+26°=103°~. Their sum checks.","ordered");
ask("An alternate equation","On parallel lines a pair of alternate interior angles measures ~(3x+1)°~ and ~(2x+22)°~. Find x and the common angle.","s8Rails",[64,64,1,1],[21,64],
  "Equate the expressions because of the positions.","~3x+1=2x+22~ gives ~x=21~.","Both expressions then give 64°. Adding the expressions to 180 would use a different rule.","ordered");
ask("One fixed crossing","At U the angle a is 84°. At V its corresponding angle e changes from 84° to 99°. Give the new opposite angle c at U and the new adjacent angle f at V.","s8Rails",[84,99,3,3],[84,81],
  "Decide which line has actually moved.","The first crossing has not moved. Its opposite angle c is still 84°.","The angle beside e has become ~180°-99°=81°~.","ordered");
ask("Repair an angle list","At the first crossing a = 118°. On parallel lines, b is adjacent to a and f corresponds to b. A list gives b = 62° and f = 118°. Enter the corrected b and f.","s8Rails",[118,118,0,0],[62,62],
  "Keep any entries that are already correct.","~b=180°-118°=62°~ is correct.","The corresponding angle f must also be 62°. The second entry copied a.","ordered");
ask("A special right angle","Two same-side interior angles on parallel lines happen to be equal. Find both sizes in order.","s8Rails",[90,90,1,2],[90,90],
  "Equal numbers share the sum equally.","The angles total 180° because the lines are parallel.","Each is 90°. This special case does not make all same-side interior pairs equal.","ordered");
ask("A convincing-looking proof","A student compares vertically opposite angles at U to prove XY is parallel to LM. Which experiment shows the gap in that proof?","s8Rails",[60,60,0,3],"Tilt only LM and keep U fixed",
  "A counterexample keeps the claimed evidence and breaks the conclusion.","Tilting LM leaves both angles at U unchanged.","They remain equal even though LM and XY are no longer parallel.",["Turn the whole page","Tilt only LM and keep U fixed","Move both lines together without turning them"]);
ask("A shortcut to reject","On parallel lines, angle a = 95° and e corresponds to a. A student gives e = 85° by subtracting from 180°. What is the correct e?","s8Rails",[95,95,3,0],95,
  "Which angle is 85° at the first vertex?","The subtraction finds the adjacent angle b, not the corresponding angle e.","Corresponding angles on parallel lines are equal, so e is 95°.");

section("Build a proof with a parallel",reader,9,[41,43,46,49],"Move a vertex to make a conjecture. Explain why it holds even where a measurement is hard to read.",
  ["Collect the corners","Draw a line through C parallel to AB. Alternate angles copy A and B to opposite sides of the angle at C. The three adjacent angles on this straight line total 180°. With A = 44° and B = 72°, the middle angle at C is 64°."]);
ask("Slide the top corner","Triangle ABC has A = 39° and B = 65°. Move C until A becomes 52° and B stays at 65°. Find the old and new sizes of C.","triProof",[39,65,1],[76,63],
  "Change the first angle after predicting the result.","Initially C is ~180°-39°-65°=76°~.","The change increases A by 13°, so C falls by 13° to 63°.","ordered");
ask("A balancing change","Moving C changes A from 57° to 48° and B from 43° to 52°. Give the angle at C before and after the move.","triProof",[57,43,2],[80,80],
  "Compare the sums of the base angles.","Both base-angle sums are 100°.","In both positions the remaining angle is 80°. The two changes cancel.","ordered");
ask("Evidence and proof","Drag C above different parts of AB. Which statement explains why the three angles always total 180° for a non-flat triangle?","triVertex",[282,85],"A parallel through C puts three matching angles on a straight line",
  "A set of readings can support a conjecture. Look for a general reason.","A parallel through C copies A and B using alternate angles.","These copies and C fill one straight angle for every non-flat triangle.",["The drawing looks balanced","Ten readings gave the same total","A parallel through C puts three matching angles on a straight line"]);
ask("Fit an obtuse triangle","A parallel through C in triangle ABC gives two angles beside the interior angle C, one measuring 29° and the other 43°. Find C.","triProof",[29,43,3],108,
  "The three angles sit side by side.","The outside pieces on the straight line total 72°.","The middle angle C is ~180°-72°=108°~.");
ask("Extend both sides at C","Triangle ABC has A = 53° and B = 62°. Extend AC and BC beyond C. What is the angle between the two new rays?","triProof",[53,62,3],65,
  "A double extension produces an opposite angle.","The interior angle C measures ~180°-53°-62°=65°~.","Reversing both rays gives a vertically opposite angle, also 65°.");
ask("One extension or two?","In triangle ABC, A = 47° and B = 71°. Extend AC past C. Find the angle from this extension to CB. Now extend BC too and give the angle between the two extensions.","triProof",[47,71,2],[118,62],
  "Sketch both extensions. Trace the two different pairs of rays.","The interior angle C measures 62°. The first requested angle shares a straight line with it, giving 118°.","The second requested angle is vertically opposite C and therefore measures 62°.","ordered");
ask("Recover a base angle","The two sides reaching C are extended past C. The angle between their extensions is 86° and A = 35°. Give the interior angles C and B in order.","triProof",[35,59,3],[86,59],
  "Which angle lies opposite 86°?","The interior angle C is vertically opposite the given angle, so C = 86°.","The remaining angle B is ~180°-86°-35°=59°~.","ordered");
ask("An opposite corner","Draw diagonal AC of parallelogram ABCD. At A it splits the angle into 31° and 42°. What is the whole angle at C? Explain both matches.","quadShear",[73,8,1],73,
  "Use AC as a transversal twice. The model illustrates the total angle.","Since AB and CD are parallel, BAC equals ACD. Since AD and BC are parallel, CAD equals ACB.","Add the two copied parts to obtain ~31°+42°=73°~ at C.");
ask("Prove it without a diagonal","In parallelogram ABCD, A + B = 180° and B + C = 180°. What follows when the same angle B is subtracted from both sums?","quadShear",[106,9,0],"A and C are equal",
  "Write each of A and C as a subtraction from 180°.","The parallel pairs give two same-side interior sums. They imply ~A=180°-B~ and ~C=180°-B~.","Both expressions have the same value. This proves opposite angles A and C are equal.",["A and C total 180°","A and C are equal","All angles are right angles"]);
ask("Complete the chain",lines+"Suppose angle XUV = 82°. Two students use alternate angles and then a straight line to find angle UVL. What size should they obtain?","s8Rails",[82,82,1,1],98,
  "First find the alternate partner at V.","Alternate angles give ~\\angle UVM=82°~.","VM and VL are opposite rays, so ~\\angle UVL=180°-82°=98°~.");

section("Exit · give the reason",reader,5,[51,52,53],"Identify the relationship, test a pair of lines and justify a missing angle.");
ask("Exit · a rotated pair","At two distinct crossings, both marked angles are inside a parallel strip and on opposite sides of a transversal. Name the pair.","s8Rails",[68,68,3,1],"Alternate interior",
  "Imagine following a zigzag across the strip.","The two angles are between the lines and alternate sides of the transversal.","They are alternate interior angles, regardless of orientation.",pairNames);
ask("Exit · check an alignment","Same-side interior angles read 112° and 66°. Keep the first fixed. What must the second read for exact parallelism?","s8Rails",[68,66,0,2],68,
  "The original readings total 178°.","The required sum is 180°.","The second must read ~180°-112°=68°~, an increase of 2°.");
ask("Exit · a proof in numbers","A line through the top of a triangle is parallel to its base. The base angles are 34° and 79°. Find the top angle and explain the role of the parallel.","triProof",[34,79,1],67,
  "Match each base angle to an alternate angle at the top.","Two alternate angles copy 34° and 79° onto the line at the top.","The three angles make a straight line, leaving ~180°-34°-79°=67°~.");

export const parallelAnglesDeck=assemble(lowerLessons[110],groups,cards,{model:"s8Rails",seed:[63,63,0,1]},{
  hook:"A surveyor turns a map upside down. Can you still tell which two angle readings will confirm that the tracks are parallel?",
  objective:"Identify vertically opposite, corresponding and alternate angles. Test parallel lines and use them to prove angle facts.",
  success:"I can follow a transversal in a rotated diagram, name an angle by its rays and justify each equality or sum.",
  codes:"8Gg.11 · 8Gg.10 · 8Gg.12",
  homework:"Draw a transversal through two parallel lines. Mark one 118° angle and label the seven others. Rotate the page and explain three different matches. Then tilt one line and identify which equalities survive.",
  examples,notes:[
    ["Vertex","The middle letter of an angle name is its vertex. Trace each ray from there."],
    ["One crossing","Vertically opposite angles are equal. Adjacent angles on a straight line total 180°."],
    ["Two crossings","On parallel lines, corresponding angles match and alternate interior angles match. Same-side interior angles total 180°."],
    ["Converse","Any one of these three tests across two crossings can establish parallelism. Opposite angles at one crossing cannot."],
    ["Proof","Copy the base angles onto a parallel through the third vertex to explain the 180° triangle sum."]
  ]
});
