import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-angle-reasoning",draw="lower-0862-s7-shapes-lines";

section("Opposite or next door?",reader,10,[1,2,3,4],"Explain why vertically opposite angles are equal. Distinguish a crossing from a right-angled crossing.",
  ["Name the four spaces","At a crossing label the four angles A, B, C, D in order. If A is 69°, then B is ~180°-69°=111°~. C also adds to 180° with B, so C is 69°. This argument does not depend on the tilt of the lines."]);
ask("Read a crossing","Two straight lines meet. Their angles are labelled A, B, C and D in order around the point. Which angle is vertically opposite A?","crossingPair",[58,0],"C",
  "Look for the sector with neither arm in common with A.","The neighbours B and D each share an arm with A.","C is directly across from A. Their arms are opposite rays of the same two lines.",["B","C","D"]);
ask("What survives a rotation?","Two lines cross to form angles A, B, C, D in order. Tilt the entire drawing. Select every statement that must stay true.","crossingPair",[78,20],"A equals C|A and D total 180°",
  "Use the lines through the vertex, regardless of which way they point.","A and C are opposite. A and D are neighbours whose outer arms form a straight line.","A and B need not be equal. The four angles together make 360°.",["A equals C","A always equals B","A and D total 180°","All four total 180°"]);
ask("Follow a narrow angle","Two lines cross to make angles A, B, C, D in order. A measures 47°. Enter B, C and D in degrees in that order.","crossingPair",[47,-15],[133,47,133],
  "Find a neighbour first, then match opposite pairs.","~B=180°-47°=133°~. The angle opposite A is C, also 47°.","D is opposite B, so D is 133°. The sum is 360°.","ordered");
ask("Equal neighbours","Neighbouring angles A and B at a crossing of two lines are equal. Find A then C, the angle opposite A, in degrees. Name the relationship between the lines.","crossingPair",[64,0],[90,90],
  "Equal neighbours share a straight angle.","~A=B=180°\\div2=90°~ and C is opposite A.","All four angles are right angles. The lines are perpendicular.","ordered");

section("Compare crossings",reader,10,[5,6,8,10,11],"Read evidence about line direction and match pairs at one or more crossings.",
  ["Two different reasons","A transversal is a line that crosses other lines. Two opposite angles at one crossing are always equal. To carry an angle to the same position at another crossing, check that the crossed lines are parallel."]);
ask("Choose a definition","A straight path crosses two straight fences. Which facts are enough to guarantee that the fences in this flat plan are parallel? Select all that work.","parallelTest",[90,0,1,1],"Both are perpendicular to the path|Corresponding angles are equal",
  "Imagine sliding the first crossing down the path without turning it.","Two different lines at right angles to the same line have the same direction. Equal corresponding angles also give the same direction.","Two lines can look close to parallel yet meet further on. Each crossing has opposite pairs regardless of parallelism.",["Both are perpendicular to the path","They look parallel","Corresponding angles are equal","Each crossing has equal opposite angles"]);
ask("Read the two rows","A transversal cuts two parallel lines. Label each crossing anticlockwise from the right-hand ray, A to D above and E to H below. A = 62°. Find E, then F, in degrees.","parallelTest",[62,0,1,1],[62,118],
  "Match the first sector at each crossing.","A and E correspond, so E is 62°.","F is next to E on a line. It measures ~180°-62°=118°~.","ordered");
ask("Turn one fence","The model labels corresponding positions A and E. A is 76°. Turn the lower fence so E becomes 9° smaller than A. Find E and its neighbour F in degrees. Are the fences still parallel?","parallelTest",[76,9,1,1],[67,113],
  "Adjust E before using the straight line.","~E=76°-9°=67°~. Its neighbour is ~180°-67°=113°~.","A and E are different, so these fences cannot be parallel.","ordered");
ask("Work backwards","Angles A, B, C, D go round one crossing. C is 128°. Find A and B in degrees.","crossingPair",[128,25],[128,52],
  "A is opposite C. B lies between them.","The opposite angle A is 128°.","Subtract 128° from 180° to get B = 52°.","ordered");
ask("A sum across the vertex","At a crossing two vertically opposite angles together measure 146°. Enter one of these angles, then an adjacent angle, in degrees.","crossingPair",[73,-20],[73,107],
  "Share 146° equally before using a line sum.","One angle is ~146°\\div2=73°~.","A neighbour measures ~180°-73°=107°~.","ordered");
ask("The difference is 32°","At a crossing the larger angle exceeds its neighbour by 32°. Find both distinct angles in degrees, in either order.","crossingPair",[74,15],[74,106],
  "Remove the extra 32° to make equal parts.","The smaller angle is ~ (180°-32°)\\div2=74°~.","The larger is 106°. Check that the sum is 180° and the difference is 32°.");
ask("Match three pairs","Three straight lines meet at one point. Their six angles in order are A, B, C, D, E, F. A is 44° and B is 73°. Find D, E and F in degrees in that order.","s7ThreeLines",[44,73,0],[44,73,63],
  "Find C using one half turn, then repeat the pattern.","A, B and C make 180°, so C is 63°.","D is opposite A, E is opposite B and F is opposite C. They are 44°, 73° and 63°.","ordered");

section("Use a transversal",reader,10,[12,13,14,16,17],"Identify corresponding, alternate and same-side interior angles. Test a claim by changing one direction.",
  ["Keep the lettering fixed","At each crossing start with the ray pointing right and label anticlockwise. Use A, B, C, D at the upper crossing and E, F, G, H below. With parallel lines, C and E are equal alternate interior angles. C and F are on the same side inside and add to 180°."]);
ask("Corresponding corners","A transversal crosses parallel lines. The angles are A to D at the upper crossing and E to H below, both anticlockwise from the right. B is 119°. Find F and then H in degrees.","parallelTest",[61,0,2,2],[119,119],
  "B and F occupy the same position.","Corresponding angles give F = 119°.","H is vertically opposite F, so H is also 119°.","ordered");
ask("Alternate interior angles","Two horizontal parallel lines meet a sloping line. Starting from the right label angles anticlockwise A to D above, E to H below. C measures 72°. Enter E then G in degrees.","parallelTest",[72,0,3,1],[72,72],
  "Look between the parallel lines on opposite sides of the transversal.","C and E are alternate interior angles. Both are 72°.","G is opposite E and also measures 72°.","ordered");
ask("On the same side","Label the crossings on two parallel lines A to D and E to H anticlockwise from the right. D is 116°. Find the interior angle E on the same side of the transversal, then its neighbour F, in degrees.","parallelTest",[64,0,4,1],[64,116],
  "Same-side interior angles add to a straight angle.","~E=180°-116°=64°~.","F is adjacent to E, so F is 116°. It also matches D as an alternate angle.","ordered");
ask("A perpendicular path","Two parallel paths are cut by a walkway perpendicular to the first. Enter the angle in degrees it makes with the second, then the number of right angles at the two crossings combined.","parallelTest",[90,0,1,1],[90,8],
  "Sketch the right angle and transfer it to the other crossing.","Corresponding angles are equal, so the second crossing also has a 90° angle.","Each crossing has four right angles, giving eight in all.","ordered");
ask("Repair a corner","Two corresponding angles on a survey plan are 82° and 74°. Keep the first fixed. By how many degrees must the second increase for the two lines to be parallel? Then enter its new neighbouring angle in degrees.","parallelTest",[82,8,1,1],[8,98],
  "Make corresponding angles equal before finding the neighbour.","The change needed is ~82°-74°=8°~.","Once the lines are parallel the second angle is 82° and its neighbour is 98°.","ordered");
ask("Which survey proves parallel lines?","A transversal cuts two lines. Choose every record that proves the two lines are parallel.","parallelTest",[69,0,3,2],"Alternate interior angles 69° and 69°|Same-side interior angles 69° and 111°",
  "Check the positions of each pair, then its numbers.","Equal alternate interior angles prove parallelism. Same-side interior angles totalling ~69°+111°=180°~ do too.","Two opposite angles come from just one crossing. Corresponding angles need equal sizes.",["Opposite angles 69° and 69°","Alternate interior angles 69° and 69°","Corresponding angles 69° and 111°","Same-side interior angles 69° and 111°"]);

section("Trace a shape and draw a network",draw,10,[18,19,20],"Mark parallel sides and use just two measurements to reconstruct a network of angles.",
  ["One side as a transversal","On trapezium ABCD with AB parallel to DC, follow AD. A and D lie between the parallel lines on the same side of AD. If A is 82° then D is 98°."]);
ask("Follow the left and right sides","In trapezium ABCD, AB is parallel to DC. A is 71° and B is 84°. Trace each of AD and BC in turn. Enter C then D in degrees.","quadTrap",[71,84],[96,109],
  "C is paired with B. D is paired with A.","On BC the two inside angles sum to 180°, giving ~C=180°-84°=96°~.","On AD, ~D=180°-71°=109°~. The four angles sum to 360°.","ordered");
ask("Match a parallelogram","In parallelogram ABCD the angle at A is 58°. Trace consecutive sides. Find B, C, D in degrees and explain why opposite corners match.","quadShear",[58,7,0],[122,58,122],
  "Each pair of consecutive angles lies on the same side of a transversal.","B and D both complete 180° with A. Each is 122°.","C completes 180° with B. This gives 58° again.","ordered");
ask("Six crossings, two measurements","On squared paper draw three horizontal parallel lines. Cross all three with two sloping lines rising towards one another. The acute angles are 56° on the left and 73° on the right. Label all 24 angles. Enter the left and right obtuse angles and the angle at the top where the slopes meet, in degrees.","s7Rails",[56,73,0,0],[124,107,51],
  "Mark equal pairs at each crossing. Extend the two lines above the rails to make a triangle.",
  "Left crossings have 56° and 124° twice each. Right crossings have 73° and 107° twice each. Each value occurs six times.","The triangle above the rails has base angles 56° and 73°. Its top angle is ~180°-56°-73°=51°~.","ordered");

section("Test the limits",reader,7,[21,23,24,25],"Use positive whole degrees and distinguish a limiting case from a possible angle.",
  ["No zero gaps","Three different lines through a point make six angles. Three consecutive ones total 180°. If two are 102° and 77°, the third is 1°. Increasing either by 1° would make two lines coincide."]);
ask("Leave room for C","At a crossing of three different lines, consecutive angles A, B and C make a half turn. They have positive whole numbers of degrees. B = 67°. Enter the smallest then largest possible value of A in degrees.","s7ThreeLines",[40,67,1],[1,112],
  "A and C share 113°. Each needs at least 1°.","A can be 1° with C = 112°.","The largest A leaves just 1° for C, so A = 112°.","ordered");
ask("Three acute angles","A, B and C form one half turn where three lines cross. All three are acute whole numbers of degrees. B = 53°. Find the smallest possible A in degrees.","s7ThreeLines",[55,53,0],38,
  "Maximise C while keeping it acute.","A and C total ~180°-53°=127°~. The greatest possible C is 89°.","The least A is ~127°-89°=38°~. Both 38° and 89° are acute.");
ask("An obtuse angle is required","Three lines cross. Consecutive angles A, B and C on one side of a straight line are positive whole degrees. B = 36° and C must be obtuse. Find the largest possible A and the matching C, in degrees.","s7ThreeLines",[45,36,0],[53,91],
  "An obtuse angle must be strictly greater than 90°.","The smallest allowed C is 91°. This leaves as much as possible for A.","~A=180°-36°-91°=53°~. A value of 54° would make C a right angle.","ordered");
ask("A limiting position","A and B are two of three consecutive sectors filling one straight angle at a crossing of three different lines. Can A = 112° and B = 68°? Choose the best reason.","s7ThreeLines",[112,67,0],"No, the third sector would be zero",
  "Work out the remaining sector.","~112°+68°=180°~, leaving 0°.","A zero gap would make two lines coincide. The three lines would no longer be different.",["Yes, they are different","No, the third sector would be zero","No, every angle must be acute"]);
ask("Tilt both sides","In trapezium ABCD, AB is parallel to DC. A and B are equal. C is 132°. Find A and D in degrees. Check the sum of all four corners.","quadTrap",[48,48],[48,132],
  "Follow side BC first, then AD.","B is ~180°-132°=48°~. A is also 48°.","D is 132° and ~2\\times(48°+132°)=360°~.","ordered");

section("Fit tiles round a vertex",reader,8,[26,27,29,30],"Test corners of rhombi at a common point and explain which arrangements always fit.",
  ["One rhombus, two angles","A rhombus with a 75° corner has a 105° neighbour. Placing one of each at the same point uses 180°. A second pair completes the turn."]);
ask("Square tiles","Place square tiles edge to edge at one corner without gaps or overlaps. How many tiles fill a full turn?","s7TileRing",[90,3,0],4,
  "Use the angle of a square at the meeting point.","A square corner is 90°.","~360°\\div90°=4~. Four tiles make a complete turn.");
ask("Which single corners work?","Use only the stated corner of identical rhombi around a point. Select all the sizes that can fill a turn with a whole number of copies and no overlap.","s7TileRing",[72,4,0],"60°|72°|120°",
  "Divide 360° by each candidate.","Six 60° angles, five 72° angles or three 120° angles work.","Four 80° angles leave 40°. A fifth would overlap.",["60°","72°","80°","120°"]);
ask("Measure the gap","Four 70° corners of identical rhombus tiles meet at a point. Find the gap in degrees, then the amount of overlap in degrees if you fill it with a 110° corner.","s7TileRing",[70,4,0],[80,30],
  "Compare the next corner with the gap.","The four tiles use 280°, leaving 80°.","A 110° corner exceeds the gap by 30°.","ordered");
ask("Choose the missing corners","A rhombus has angles of 60° and 120°. Place two 60° corners at a point. Use only 120° corners to finish the ring. Enter the number of extra tiles, then the total number of tiles.","s7TileRing",[60,2,0],[2,4],
  "Use one corner from each tile.","The first two corners take 120°. There are 240° left.","Two more tiles each give 120°. Four tiles meet at the point.","ordered");
ask("A pattern that always works","For any rhombus, call two neighbouring angles A and B. Which arrangement is guaranteed to make a full turn at a point? Explain with the parallel sides.","s7TileRing",[68,2,2],"Two A and two B",
  "The angles at the two ends of one side add to a straight angle.","Opposite sides are parallel, so A and B are same-side interior angles. Together they make 180°.","Two pairs total 360°. Four copies of just one angle would require a square.",["Four A","Two A and two B","Three A and one B","Four B"]);

section("Exit check",reader,5,[31,32,33],"Use one opposite pair, a parallel-line condition and a tiling argument.");
ask("Exit · a crossing","Four angles A to D lie in order at a crossing. B is 137°. Find A, then D, in degrees.","crossingPair",[43,10],[43,137],
  "A is beside B and D is opposite B.","~A=180°-137°=43°~.","D = 137° by vertically opposite angles.","ordered");
ask("Exit · a transversal","A transversal meets parallel lines. One interior angle is 107°. Enter its alternate interior partner, then its same-side interior partner, in degrees.","parallelTest",[73,0,4,2],[107,73],
  "Which pair is equal and which completes a straight angle?","The alternate angle is 107°.","On the same side the angles total 180°. The partner is 73°.","ordered");
ask("Exit · close the ring","Five identical acute angles of rhombi make a full turn. Find one acute angle, then its neighbouring obtuse angle in degrees.","s7TileRing",[72,5,0],[72,108],
  "Divide a full turn equally, then use a straight-line total.","One acute angle is ~360°\\div5=72°~.","The neighbouring angle is ~180°-72°=108°~.","ordered");

export const crossingLinesDeck=assemble(lowerLessons[25],groups,cards,{model:"s7Rails",seed:[56,73,0,0]},{
  hook:"Three railway lines cross two paths. You can measure just two angles. Could you label all 24 without using your protractor again?",
  objective:"Recognise perpendicular and parallel lines, explain opposite angles and calculate unknown angles when a transversal crosses parallel lines.",
  success:"I can name the pair that justifies a calculation, check that the lines are parallel when necessary and defend a prediction about fitting tiles.",
  codes:"7Gg.13 · 7Gg.14 · 7Gg.11 · 7Gg.12 · TWM.03 · TWM.04",
  homework:"Draw three parallel lines on squared paper. Add a perpendicular transversal and one sloping transversal. Mark a single angle on each. Label the 24 angles and explain two of your deductions. Predict what changes if you turn only the middle line and test your idea.",
  examples,notes:[
    ["Crossing","Vertically opposite angles are equal because each completes a straight angle with the same neighbour."],
    ["Perpendicular","Perpendicular lines meet at right angles. When two straight lines cross at 90°, all four angles are 90°."],
    ["Parallel","Different parallel lines in a plane stay the same distance apart. A transversal cuts across two or more lines."],
    ["Equal pairs","For parallel lines, corresponding angles have the same position. Alternate interior angles sit between the lines on opposite sides of the transversal. Both pairs give equality."],
    ["Same side","Two interior angles on the same side of a transversal add to 180° when the lines are parallel."],
    ["At a vertex","A complete fit needs 360° around a point. Any smaller sum leaves a gap. A larger sum means overlap."]
  ]
});
