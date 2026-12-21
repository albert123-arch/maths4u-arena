import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {TrianglesModel} from "./public-triangles-tools";

const {groups,cards,examples,section,ask}=lessonCards<TrianglesModel>();
const figures="geometry-plane-figures",facts="geometry-angle-facts";
const sideNames=["Equilateral","Isosceles","Scalene"],angleNames=["Acute-angled","Right-angled","Obtuse-angled"];

// 1–4
section("Read the side marks",figures,6,[1,3],"Name a triangle from its side lengths. Use the most specific name.",
  ["A folded pennant","The three edges are 11 cm, 8 cm and 11 cm. The two 11 cm edges form an isosceles triangle with an 8 cm base. This base can point in any direction."]);
ask("A tilted frame","A frame has AB = 8 cm, BC = 11 cm and CA = 8 cm. Give its most specific side classification.","triSides",[8,11,8],"Isosceles",
  "Find the matching measurements.","AB and CA both measure 8 cm. BC measures 11 cm.","Exactly two sides match, so the triangle is isosceles with base BC.",sideNames);
ask("Turn the sign","A sign has three edges of length 14 cm. It is turned so that a vertex points down. Give its most specific side classification.","triSides",[14,14,14],"Equilateral",
  "What changed when the sign turned?","A turn preserves all three lengths.","All three edges match, so equilateral is the most specific name.",sideNames);
ask("Three measurements","A triangular insert has sides 65 mm, 7 cm and 0.075 m. Classify it by side lengths.","triSides",[13,14,15],"Scalene",
  "Use millimetres throughout.","The lengths are 65 mm, 70 mm and 75 mm.","The lengths are all different. The triangle is scalene.",sideNames);
ask("Identify the base","In triangle ABC, matching ticks on AB and BC show equal lengths. CA is shorter. Which side is the base of this isosceles triangle?","triSides",[10,10,6],"AC",
  "The equal sides meet at the vertex opposite the base.","AB and BC meet at B.","The opposite side joins A to C, so the base is AC.",["AB","BC","AC"]);

// 5–8
section("Which rods will meet?","geometry-geometrical-constructions",6,[5,7],"Test whether three rods can make a triangle with positive area.",
  ["The straight limit","Two rods of lengths 3 and 7 can reach 10 when straight. A third rod of length 10 would force all three points onto one line. A length of 9 lets the rods meet off the line."]);
ask("The folding hinge","A hinge holds rods of lengths 6 cm and 9 cm. A 15 cm bar joins the free ends. What shape can they make?","triSides",[15,6,9],"A straight segment",
  "Compare the two shorter rods together with the longest.","The greatest distance between the free ends is ~6+9=15~ cm.","The bar fits only at full stretch, so all three vertices are collinear.",["A triangle","A straight segment","The ends cannot join"]);
ask("Choose a brace","Two sides are 5 cm and 12 cm. Select every possible third side from the list, in cm.","triSides",[12,5,9],"8|16",
  "The third length must exceed the difference and be less than the sum.","If the length is x, the two shorter lengths must add to more than the longest. This gives ~12-5<x<12+5~.","Only 8 and 16 lie strictly between 7 and 17.",["6","7","8","16","17","18"]);
ask("The longest whole rod","A model uses rods of lengths 8 cm and 11 cm. Find the greatest possible whole number of centimetres for the third rod.","triSides",[11,8,14],18,
  "Try the sum, then shorten the third rod.","The third length must be less than ~8+11=19~ cm.","The next integer down is 18, which also exceeds the difference of 3.");
ask("The shortest whole rod","A flag has two sides measuring 17 cm and 9 cm. Find the least possible integer length of the third side in cm.","triSides",[17,9,10],9,
  "Could the shorter sides together span 17 cm?","With a third length x we need ~x+9>17~, so ~x>8~.","A length of 9 cm works because ~9+9>17~.");

// 9–13
section("Sort by the largest angle",figures,9,[9,11,13],"Give both an angle name and a side name when the information permits.",
  ["Two descriptions","Angles of 35°, 110° and 35° give an obtuse-angled triangle. Two equal angles also tell us that the opposite sides are equal, so the triangle is isosceles."]);
ask("Inspect the widest corner","A triangular sail has angles 44°, 47° and 89°. Classify it by its angles.","triCheck",[44,47],"Acute-angled",
  "Use the largest angle as your test.","The largest angle is 89°.","All three angles are less than 90°, so the sail is acute-angled.",angleNames);
ask("Two names for a tile","A triangular tile has two angles of 45° and a right angle. Select both descriptions that apply.","triVertex",[260,96],"Right-angled|Isosceles",
  "Use the square corner first, then compare the other two angles.","A 90° angle gives the right-angled classification.","The equal 45° angles face equal sides, so the tile is also isosceles.",[...angleNames,...sideNames]);
ask("The vertex crosses A","In the model, drag C until it is directly above A. AB is horizontal. Which angle is now a right angle?","triVertex",[217,94],"BAC",
  "Read the middle letter in each angle name.","When C is directly above A, AC is vertical and AB is horizontal.","The arms AB and AC meet at A, so angle BAC is 90°.",["ABC","ACB","BAC"]);
ask("A shallow roof","A roof cross-section has a 122° angle between two equal rafters. Classify the triangle by its angles.","triEqual",[122],"Obtuse-angled",
  "Use the opening between the rafters.","The angle 122° is greater than 90° but less than 180°.","One obtuse angle makes the triangle obtuse-angled.",angleNames);
ask("Which labels can coexist?","Select every possible description of a single triangle.","triVertex",[260,162],"Obtuse and isosceles|Right-angled and scalene",
  "Find one example for each possible pair.","A 100°, 40°, 40° triangle is obtuse and isosceles. A 90°, 55°, 35° triangle is right-angled and scalene.","Equilateral triangles have three 60° angles. An acute triangle cannot contain a right angle.",["Obtuse and isosceles","Right-angled and equilateral","Right-angled and scalene","Acute and right-angled"]);

// 14–17
section("Prove the angle sum","geometry-parallel-line-angles",8,[14,16],"Use alternate angles to fit all three interior angles onto a straight line.",
  ["Construct a parallel","Draw a line through C parallel to AB. The transversals AC and BC produce copies of A and B next to the angle ACB. These three adjacent angles fill a straight angle, so ~A+B+C=180^\\circ~."]);
ask("Create a straight line","To prove the triangle angle sum, draw a line through C. Which direction lets you make a copy of each base angle at C?","triProof",[48,64,1],"Parallel to AB",
  "AC and BC must each cross the same two parallel lines.","Choose a line through C parallel to AB.","AC and BC then act as transversals, so alternate angles give the two copies.",["Parallel to AB","Perpendicular to AB","Along BC"]);
ask("Match the left wedge","The parallel through C runs from X on the left to Y on the right. A is left of B. Angle CAB is 57°. Find angle XCA in degrees.","triProof",[57,68,2],57,
  "Trace the transversal AC between the parallel lines.","XCA and CAB are alternate interior angles.","Alternate angles on parallel lines are equal, so XCA is 57°.");
ask("Finish the proof","In the model, match A and B at C. Why do the two copies and angle ACB add to 180°?","triProof",[52,71,1],"They fill a straight angle",
  "Look at the outer arms of the three adjacent angles.","The copies are equal to A and B by alternate angles. They lie on either side of angle ACB.","Their outer arms are opposite rays on one line. Together the three angles make 180°.",["They are all equal","They fill a straight angle","They go all the way round C"]);
ask("A misleading experiment","A pupil drags C to five positions and reads a total of about 180° every time. Which argument establishes the sum for every triangle?","triVertex",[291,103],"Use a parallel and alternate angles",
  "Which argument works for a triangle you have never drawn?","Measuring examples can suggest a rule. Measurements have limited precision and cover only the examples tested.","A parallel through a vertex gives a straight angle split into the three interior angles for any triangle.",["Measure ten more positions","Round every angle first","Use a parallel and alternate angles"]);

// 18–22
section("Find the missing interior angle",facts,10,[18,20,22],"Check a proposed triangle and solve an angle equation.",
  ["Test the answer","If A = 73° and B = 68°, their sum is 141°. This leaves ~C=180^\\circ-141^\\circ=39^\\circ~. All angles are positive and the total is 180°."]);
ask("A window corner","Two corners of a triangular window measure 38° and 76°. Find the third angle in degrees.","triCheck",[38,76],66,
  "Start by adding the two known angles.","The two angles use ~38+76=114~ degrees.","The angle sum of a triangle gives ~180-114=66~ degrees.");
ask("Check a proposed pair","A drawing specifies A = 104° and B = 77°. By how many degrees does their sum already exceed the angle sum of a triangle?","triCheck",[104,77],1,
  "A third angle would have to be positive.","The proposed pair totals ~104+77=181~ degrees.","This exceeds 180° by 1°, so no triangle fits.");
ask("An angle in three parts","The interior angles of a triangle are ~2x^\\circ~, ~3x^\\circ~ and ~4x^\\circ~. Give the largest angle in degrees.","triCheck",[30,45],80,
  "Find one part before multiplying by four.","From the triangle sum, ~2x+3x+4x=180~, so ~x=20~.","The largest angle is ~4\\times20=80~ degrees. The other two are 40° and 60°.");
ask("An offset angle","A triangle has angles ~x^\\circ~, ~(x+14)^\\circ~ and ~72^\\circ~. Find the smaller of the first two in degrees.","triCheck",[41,55],47,
  "The two unknown angles differ by 14°.","The angle sum gives ~2x+14+72=180~, so ~2x=94~.","The smaller angle is 47°. Check that ~47+61+72=180~.");
ask("Two equal sides and a turn","AC = BC. The angle between these equal sides is 47°. Give the size of angle CAB in degrees.","triEqual",[47],66.5,
  "Identify the two equal base angles.","Angles CAB and ABC face equal sides, so they share ~180-47=133~ degrees equally.","Each is ~133\\div2=66.5~ degrees.");

// 23–26
section("Extend a side",facts,9,[23,25],"Prove the exterior angle result and distinguish adjacent and remote angles.",
  ["One angle in two sums","Extend AB to D beyond B. Angle CBD and B make a straight angle. A, B and C also total 180°. Subtract B from both totals to see that angle CBD equals A + C."]);
ask("Subtract the same angle","AB is extended beyond B to D. If the interior angles are A, B and C, select every expression for the exterior angle CBD.","triOutside",[49,72,0],"A + C|180° − B",
  "Compare one straight angle with the triangle sum.","Angle CBD and B are adjacent on a straight line. So angle CBD equals 180° − B.","Since A + B + C = 180°, the same difference equals A + C.",["A + B","A + C","180° − B","B + C"]);
ask("One step outside","AB continues beyond B to D. Angle ABC is 113°. Find the exterior angle CBD in degrees.","triOutside",[36,113,1],67,
  "Look for a straight line at B.","BA and BD point in opposite directions, so ABC and CBD total 180°.","Hence ~180-113=67~ degrees. An exterior angle can be acute.");
ask("A remote corner","AB continues beyond B to D. Angle CBD is 139° and angle BAC is 54°. Find angle ACB in degrees.","triOutside",[54,41,1],85,
  "Which two interior angles are remote from the exterior angle at B?","The exterior angle is the sum of the remote angles at A and C.","Angle ACB is ~139-54=85~ degrees. Check that ~54+41+85=180~.");
ask("Spot the wrong pair","AB extends through B to D. A pupil adds angles ABC and ACB to get angle CBD. Which interior angle should replace ABC?","triOutside",[38,83,1],"BAC",
  "The sum uses both angles away from the extension point.","The extension is at B, so ABC is adjacent and must be left out.","Use BAC at A with ACB at C.",["ACB","BAC","CBA"]);

// 27–29
section("Link equal sides and parallel lines","geometry-parallel-line-angles",7,[28],"Combine two angle facts and name the reason for each step.",
  ["An exterior base angle","If AC = BC and angle CBD is 121° on the extension of AB, then B = 59° by the straight line. A is also 59° by equal sides. This leaves 62° at C."]);
ask("Find the apex","AC = BC and AB continues beyond B to D. Angle CBD is 128°. Find angle ACB in degrees.","triOutside",[52,52,1],76,
  "Find one base angle before using the equal sides.","Angle ABC is ~180-128=52~ degrees. Angle BAC is also 52° as it faces the other equal side.","The vertex angle is ~180-2\\times52=76~ degrees.");
ask("A parallel and a fold","A is left of B. AC = BC and the line XCY through C is parallel to AB, with X on the left. Angle XCA is 63°. Find angle ACB in degrees.","triProof",[63,63,1],54,
  "Use AC as a transversal, then read the equal side marks.","By alternate angles, angle CAB is 63°. Equal sides give angle ABC = 63° too.","The triangle sum gives angle ACB = ~180^\\circ-126^\\circ=54^\\circ~.");
ask("Exterior angle equation","AB extends through B to D. Angles BAC and ACB are ~(2x+7)^\\circ~ and ~(3x-4)^\\circ~. Angle CBD is 118°. Find x.","triOutside",[43,62,1],23,
  "The two given interior angles are remote from B.","The exterior angle result gives ~2x+7+3x-4=118~, so ~5x=115~.","Thus ~x=23~. The remote angles are 53° and 65° and their sum is 118°.");

// 30–32
section("Exit check",facts,5,[30,31,32],"Classify by sides, apply the exterior angle theorem and justify the triangle sum.");
ask("Exit · Side evidence","The edges of a triangular badge measure 6 cm, 8 cm and 10 cm. Name it by its sides.","triSides",[6,8,10],"Scalene",
  "Classify the lengths even if you recognise the angles.","The lengths can form a triangle since ~6+8>10~.","There are no equal lengths, so the triangle is scalene.",sideNames);
ask("Exit · The remote pair","AB is extended through B to D. Angles BAC and ACB measure 27° and 103°. Find the exterior angle CBD in degrees.","triOutside",[27,50,0],130,
  "Mark the two angles that do not touch B.","The exterior angle equals the sum of the two remote interior angles.","Hence angle CBD = ~27^\\circ+103^\\circ=130^\\circ~. This also gives 50° at B.");
ask("Exit · Explain the match","Draw a parallel to AB through C. Which fact carries each base angle into the space beside angle ACB on that line?","triProof",[55,81,1],"Equal alternate angles",
  "Trace one sloping side across the parallels.","AC and BC are transversals of the parallel lines.","Alternate angles are equal. The two matching angles and ACB fill a straight angle.",["Equal alternate angles","Equal vertically opposite angles","Equal sides face equal angles"]);

export const trianglesDeck=assemble(course[15],groups,cards,{model:"triVertex",seed:[198,97]},{
  hook:"Move the top corner of a triangle. Can you make two angles obtuse at the same time? How could you convince someone without measuring?",
  objective:"Classify triangles by sides and angles, prove the interior and exterior angle results, then apply both to equal sides and parallel lines.",
  success:"I can tell which sides face equal angles, explain why a triangle has an angle sum of 180° and choose the two angles that add to an exterior angle.",
  codes:"C4.1 / E4.1 · C4.2 / E4.2 · C4.6 / E4.6",
  homework:"Draw two different isosceles triangles with one angle of 44°. Label all three angles on each. Extend one side in each drawing, then calculate and verify the exterior angle in two ways.",
  examples,
  notes:[
    ["Read the markings","Matching ticks mean equal sides. An isosceles triangle has at least two equal sides. If all three are equal, use the more specific name equilateral. A scalene triangle has no equal sides."],
    ["Build a triangle","The two shorter lengths together must exceed the longest. Equality puts the three points on one line."],
    ["Choose two names","Use the largest angle. Below 90° gives an acute triangle, exactly 90° a right-angled triangle and above 90° an obtuse triangle. Side names describe a separate property."],
    ["Interior proof","Through C draw a line parallel to AB. Alternate angles put copies of A and B next to angle ACB on a straight line. Therefore ~A+B+C=180^\\circ~."],
    ["Equal sides","Equal sides face equal angles, and equal angles face equal sides. When AC = BC, the angles at A and B are equal."],
    ["Exterior proof","Extend AB beyond B. Both the exterior angle and the sum of A and C equal ~180^\\circ-B~. The remote angles are the ones away from B."]
  ]
});
