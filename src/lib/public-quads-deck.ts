import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {QuadsModel} from "./public-quads-tools";

const {groups,cards,examples,section,ask}=lessonCards<QuadsModel>();
const plane="geometry-plane-figures",sym="geometry-plane-symmetry",angles="geometry-angle-facts",parallel="geometry-parallel-line-angles";
const names=["Square","Rectangle","Rhombus","Parallelogram","Kite","Trapezium"];
const verdict=["Must be true","Could be true","Impossible"];

// 1–4
section("Read the evidence",plane,8,[1,4],"Distinguish adjacent and opposite sides. Choose the most specific name you can justify.",
  ["Start with two pairs","If AB is parallel to CD and AD is parallel to BC, ABCD is a parallelogram. A right angle makes this a rectangle. If all sides also match, the rectangle is a square."]);
ask("A sloping tile","All four sides of a tile are equal. One angle is acute. Choose the most specific name for this tile.","quadFamily",[3,1],"Rhombus",
  "A square would need a right angle.","The four equal sides give a rhombus.","The acute angle rules out a square. A rhombus need not have a right angle.",names);
ask("Adjacent pairs","A frame has AB = AD and BC = CD, with AB longer than BC. Give the most specific name from the list.","quadFamily",[5,1],"Kite",
  "Which sides meet at the same vertex?","AB and AD meet at A. BC and CD meet at C.","There are two pairs of equal adjacent sides with different pair lengths. This is a kite.",names);
ask("Parallel rails","AB and DC are parallel, BC and AD are not parallel, and the two non-parallel sides have different lengths. Name ABCD.","quadFamily",[6,2],"Trapezium",
  "Count the pairs of opposite parallel sides.","Exactly one pair of opposite sides is parallel.","This is a trapezium. The unequal legs rule out an isosceles trapezium.",names);
ask("Several names can fit","A square has side length 6 cm. Which of these other names must also apply to it? Select every correct name.","quadFamily",[1,2],"Rectangle|Rhombus|Parallelogram",
  "Test each definition, even if a different name is usually preferred.","Four right angles make it a rectangle. Four equal sides make it a rhombus.","Both opposite pairs are parallel, so it is a parallelogram too. A square has four sides and cannot be a pentagon.",["Rectangle","Rhombus","Parallelogram","Pentagon"]);

// 5–8
section("Test a claim",sym,8,[5,8],"Use a counterexample to decide whether a property is guaranteed.",
  ["A useful counterexample","A rectangle measuring 3 cm by 8 cm has equal diagonals but unequal adjacent sides. This single example disproves the claim that equal diagonals always mean a square."]);
ask("A fold through opposite vertices","A rectangle is 10 cm long and 6 cm wide. How many of its diagonals are lines of symmetry?","quadFamily",[2,3],0,
  "Fold one side at a corner onto its neighbour.","A diagonal fold would have to match a 10 cm edge with a 6 cm edge.","Neither diagonal works. Its two lines of symmetry go through midpoints of opposite sides.");
ask("Two folds in a diamond","How many diagonals of a non-square rhombus are lines of symmetry?","quadFamily",[3,3],2,
  "Compare the triangles on the two sides of each diagonal.","Each diagonal divides the rhombus into matching triangles with equal sides on opposite sides of the fold.","Both diagonal folds superimpose the halves, so the count is 2.");
ask("A turn around the centre","What is the smallest positive rotation in degrees that maps a non-rectangular parallelogram onto itself?","quadShear",[65,7,1],180,
  "Follow each vertex to the one across the centre.","A half-turn about the common midpoint of the diagonals swaps A with C and B with D.","A quarter-turn would require four right angles. The smallest turn is 180°.");
ask("Can equal diagonals decide?","A quadrilateral has equal diagonals. Consider the claim that it is a rectangle. Choose the strongest valid verdict.","quadFamily",[7,3],"Could be true",
  "Compare shapes 2 and 7 in the Diagonals view.","A rectangle has equal diagonals, so it is possible.","An isosceles trapezium with exactly one parallel pair also has equal diagonals. A rectangle is possible but is not forced.",verdict);

// 9–12
section("Follow each diagonal",plane,11,[9,10,12],"Tell equal lengths, perpendicularity and bisection apart. The diagonals meet at O.",
  ["Read the two halves","OA = OC = 5 cm, OB = 3 cm and OD = 7 cm. Both complete diagonals measure 10 cm. BD bisects AC, but AC does not bisect BD because ~3\\ne7~."]);
ask("Find the midpoint","AC and BD meet at O. OA = 6, OC = 6, OB = 4 and OD = 8. Which diagonal is bisected at O?","quadCross",[6,6,4,8,75],"AC only",
  "Compare the arms on each straight line.","OA equals OC, so O is the midpoint of AC. OB and OD are different.","Only AC is bisected. Both totals happen to be 12, which is a separate property.",["AC only","BD only","Both","Neither"]);
ask("A perpendicular crossing","AC and BD cross at 90°. OA = 7, OC = 4 and OB = OD = 5. Select every guaranteed statement.","quadCross",[7,4,5,5,90],"AC bisects BD|AB equals AD",
  "Which diagonal has equal halves? Compare the two right triangles touching A.","OB = OD, so AC bisects BD. The perpendicular bisector of BD passes through A and C.","A is equally distant from B and D, hence AB = AD. OA and OC differ, and the diagonal totals are 11 and 10.",["AC bisects BD","BD bisects AC","AB equals AD","AC equals BD"]);
ask("Half of a diagonal","ABCD is a parallelogram. Its diagonals meet at O. If BD is 16 mm, find OD in cm.","quadCross",[7,7,8,8,65],0.8,
  "Recall what the diagonals of a parallelogram do to each other.","They bisect each other, so OB = OD.","Each arm is ~16\\div2=8~ mm, or 0.8 cm.");
ask("Which shape is forced?","The diagonals bisect each other at right angles. AC is 16 cm and BD is 10 cm. Give the most specific name.","quadCross",[8,8,5,5,90],"Rhombus",
  "First use mutual bisection. Then look at the crossing angle.","Mutual bisection gives a parallelogram. The four right triangles at O have matching legs 8 cm and 5 cm, so all four sides match.","The shape is a rhombus. The unequal diagonals rule out a square.",names);

// 13–16
section("Why 360 degrees?",angles,9,[13,16],"Split a convex quadrilateral along a diagonal. Track both parts of each split angle.",
  ["Two halves of a corner","Drawing AC creates triangles ABC and ACD. Angle A is now the sum of BAC and CAD. Angle C also splits. The two triangle totals account for the four corners exactly once, giving ~2\\times180^\\circ=360^\\circ~."]);
ask("Cut from A to C","Draw AC inside a convex quadrilateral ABCD. Which pair of angles together make the original interior angle at C?","quadSum",[35,43,58,36,0],"BCA and ACD",
  "Show the split and keep C as the vertex of both angles.","The ray CA lies inside angle BCD. The outer rays are CB and CD.","The two parts are BCA and ACD. Adding both triangle sums now accounts for each original angle once.",["BAC and CAD","BCA and ACD","ABC and CDA","BCA and CAD"]);
ask("The corner beneath the cover","Three interior angles of a quadrilateral are 76°, 113° and 87°. Find the remaining angle in degrees.","quadSum",[38,29,38,58,0],84,
  "Use two triangle sums.","The known corners total ~76+113+87=276~ degrees.","The missing angle is ~360-276=84~ degrees.");
ask("Two square corners","A quadrilateral has two right angles and an angle of 112°. Find the fourth angle in degrees.","quadSum",[40,50,50,62,1],68,
  "Account for both right angles.","Two right angles use 180° of the 360° total.","The other two must total 180°, so the fourth angle is ~180-112=68~ degrees.");
ask("Share the turn","The four interior angles of a quadrilateral are in the ratio ~3:4:5:6~. Give the second largest angle in degrees.","quadSum",[40,60,20,40,0],100,
  "Count all the parts. Which term describes the second largest angle?","The total is 18 parts, so one part is ~360\\div18=20~ degrees.","The second largest is five parts or 100°. The full set is 60°, 80°, 100°, 120°.");

// 17–20
section("Use parallel sides",parallel,11,[17,18,20],"Choose between opposite angles and co-interior angles. Explain why the chosen rule applies.",
  ["Same leg or same base?","In a trapezium with AB parallel to DC, the sides AD and BC are transversals. A and D total 180°. B and C also total 180°. The two angles along AB need not be equal."]);
ask("Follow the same leg","AB is parallel to DC. Angle DAB is 73°. Find angle ADC in degrees.","quadTrap",[73,59],107,
  "Trace AD between the parallel bases.","DAB and ADC are co-interior angles on parallel lines.","They sum to 180°, giving ~180-73=107~ degrees.");
ask("Opposite or adjacent?","ABCD is a parallelogram. Angle A is 118°. Give angles B and C in that order, in degrees.","quadShear",[118,7,0],[62,118],
  "B is adjacent to A and C is opposite A.","Co-interior angles on the parallel sides give ~B=180^\\circ-118^\\circ=62^\\circ~.","Opposite angles of a parallelogram are equal, so C = 118°. Enter 62 then 118.","ordered");
ask("The equal legs","ABCD is an isosceles trapezium with AB parallel to DC and equal legs AD and BC. Angle A is 68°. Find angle C in degrees.","quadTrap",[68,68],112,
  "Which angle on AB must also measure 68°?","The base angles of an isosceles trapezium are equal, so B = 68°.","Co-interior angles B and C sum to 180°, giving C = 112°.");
ask("One pair is known","AB is parallel to DC and angle A is 64°. No other information is given. Which angle can you calculate with certainty?","quadTrap",[64,83],"D only",
  "In the model change B alone. Which angle stays fixed as well as A?","AD crosses the parallels, so D is fixed at ~180^\\circ-64^\\circ=116^\\circ~.","B and C can vary provided they sum to 180°. Only D is determined.",["B only","C only","D only","B, C and D"]);

// 21–23
section("What is enough to prove it?",plane,8,[21,23],"Separate possible properties from sufficient conditions using an example or counterexample.",
  ["Test one change","If both diagonals are bisected, the shape is a parallelogram. With unequal diagonal lengths a perpendicular crossing makes a non-square rhombus. Make the diagonals equal too and the rhombus becomes a square."]);
ask("Equal and bisected","The diagonals of ABCD bisect each other, are equal and cross at 65°. Choose the most specific shape that must result.","quadCross",[6,6,6,6,65],"Rectangle",
  "First establish that the shape is a parallelogram.","With equal diagonals the parallelogram is a rectangle. The two triangles on the same base with the diagonals as sides are congruent, so adjacent angles are equal and sum to 180°.","Its diagonals do not meet at right angles, so this rectangle cannot be a square.",names);
ask("A carpenter checks a panel","A carpenter checks only that the diagonals of a panel cross at a right angle. Which shape provides a counterexample to the claim that the panel must be a rhombus?","quadCross",[4,8,5,5,90],"A kite with two different side lengths",
  "Try keeping one pair of arms equal while changing the other pair.","The model can have OB = OD but OA and OC unequal. The crossing can still be perpendicular.","This gives a kite with two different side lengths. Its four sides are not all equal, so it disproves the claim.",["A square","A kite with two different side lengths","An equilateral triangle"]);
ask("Complete the square test","The diagonals of a quadrilateral bisect each other at right angles. Which extra fact guarantees a square?","quadCross",[6,6,4,4,90],"The diagonals have equal lengths",
  "The given conditions already guarantee a rhombus.","Opposite angles being equal and opposite sides being parallel are already true for any rhombus.","If its diagonals are also equal, it is a rectangle as well as a rhombus. It must be a square.",["Opposite sides are parallel","The diagonals have equal lengths","Opposite angles are equal"]);

// 24–26
section("Exit check",angles,5,[24,25,26],"Combine a side test, an angle calculation and a diagonal counterexample.");
ask("Exit · Four right angles","A quadrilateral has four right angles and adjacent sides of 10 cm and 6 cm. Choose its most specific name.","quadFamily",[2,1],"Rectangle",
  "Use the right angles before comparing lengths.","Four right angles guarantee a rectangle.","The adjacent lengths differ, so a square is ruled out.",names);
ask("Exit · Parallel edges","In ABCD, AB is parallel to DC and angle ABC is 124°. Find angle BCD in degrees.","quadTrap",[77,124],56,
  "Use transversal BC.","ABC and BCD are co-interior angles on parallel lines.","Therefore BCD measures ~180-124=56~ degrees.");
ask("Exit · Equal totals","OA = 3, OC = 9 and OB = OD = 6 where the diagonals meet at O. Could ABCD be a parallelogram?","quadCross",[3,9,6,6,70],"No, AC is not bisected",
  "Check both midpoint conditions separately.","Both diagonals have length 12. O is the midpoint of BD because OB = OD.","OA and OC differ, so AC is not bisected. The diagonals of every parallelogram bisect each other.",["Yes, both totals are 12","No, AC is not bisected","No, BD is not bisected"]);

export const quadsDeck=assemble(course[16],groups,cards,{model:"quadFamily",seed:[7,3]},{
  hook:"Two strips of equal length cross to form the diagonals of a frame. Must its corners be right angles? Can you disprove the claim with one frame?",
  objective:"Classify quadrilaterals by their marked properties. Prove the angle sum, calculate angles and test whether diagonal information is sufficient.",
  success:"I can distinguish equal, perpendicular and bisected diagonals, justify a missing angle and give a counterexample when a conclusion is uncertain.",
  codes:"C4.1 / E4.1 · C4.5 / E4.5 · C4.6 / E4.6",
  homework:"Draw two 12 cm diagonals. First make them bisect each other at 70°. Then move one midpoint 2 cm away from the crossing without changing the angle. Join the endpoints each time and explain which rectangle test now fails.",
  examples,
  notes:[
    ["Read the diagram","Equal ticks show equal lengths. Matching arrows show parallel lines. A small square indicates perpendicular lines. A drawing alone cannot guarantee an unmarked property."],
    ["Shape families","A parallelogram has both pairs of opposite sides parallel. A rectangle adds four right angles. A rhombus has four equal sides. A square satisfies both sets of conditions."],
    ["Other quadrilaterals","A kite has two pairs of equal adjacent sides. A trapezium with just one parallel pair is isosceles when its legs are equal."],
    ["Calculate angles","A diagonal inside a convex quadrilateral gives two triangles. Hence the four angles sum to 360°. Co-interior angles on parallel sides sum to 180°."],
    ["Check diagonals","Equal compares whole lengths. Perpendicular describes a 90° crossing. Bisect means cut into two equal parts. Test each diagonal separately."],
    ["Test conclusions","A parallelogram has diagonals that bisect each other. Equal diagonals then give a rectangle and perpendicular diagonals give a rhombus. Both extra properties together give a square."]
  ]
});
