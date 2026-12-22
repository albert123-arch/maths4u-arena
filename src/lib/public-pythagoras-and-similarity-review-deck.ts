import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const right="trigonometry-pythagoras",sizes="geometry-similar-lengths",powers="geometry-similar-areas-volumes",fit="geometry-plane-figures";

section("Pick the right triangle",right,9,[1,2,4],
  "Look for a perpendicular pair before using Pythagoras. Circle the side opposite the right angle. Work with squared lengths until you need a length.",
  ["A gate brace","A rectangular gate is 2.4 m wide with a diagonal brace of 2.6 m. If its height is h, then ~h^2=2.6^2-2.4^2=1~. Take the positive square root. The height is 1 m."]);
ask("Across the courtyard","A caretaker walks 16 m along a wall and 30 m along a perpendicular wall. How many metres would be saved by going straight between the same endpoints?", "pyRoute",[16,30,1],12,
  "Compare a sum of lengths with the length of the diagonal.","The walk is 46 m. The straight distance is ~\\sqrt{16^2+30^2}=34~ m.","The saving is 46 − 34 = 12 m.");
ask("Squaring a rail","A triangular frame has sides 20 cm, 21 cm and 29 cm. Which calculation tests whether its largest angle is a right angle?","pyTest",[21,29,20],"20² + 21² = 29²",
  "The largest angle is opposite the longest side.","20² + 21² = 400 + 441 = 841.","29² = 841 as well. The converse of Pythagoras confirms a right angle.",["20² + 29² = 21²","20² + 21² = 29²","20 + 21 = 29"]);
ask("A taut rope","A 41 m rope joins a peg on level ground to the top of a vertical mast. The peg is 9 m from the base. How tall is the mast in metres?","pyLeg",[41,9],40,
  "The rope is the hypotenuse.","Height squared is ~41^2-9^2=1600~.","The height is 40 m.");
ask("Symmetric canopy","An isosceles triangular canopy has two 17 m sloping edges and a base 16 m long. Find its area in m².","pyTwin",[8,15,8],120,
  "Drop a perpendicular from the join of the equal edges.","The base is bisected. The height is ~\\sqrt{17^2-8^2}=15~ m.","The area is ~\\tfrac12\\times16\\times15=120~ m².");

section("Decide what stays fixed",fit,7,[5,7],
  "An exact fit preserves shape and size. A scale copy preserves angles and ratios but may have a different size. Equal area on its own settles neither question.",
  ["Two picture cards","A 4 cm by 7 cm card fits a 7 cm by 4 cm card after turning. A 14 cm by 8 cm card has twice the matching lengths. The first pair is congruent. The larger card is similar to both."]);
ask("A reusable stamp","A stamp is reflected, translated and rotated. Nothing is resized. Which properties agree with those of its original impression? Select all that work.","cgMove",[270,1,100,0],"Corresponding angles|Lengths of matching edges|Area",
  "Consider a tracing on transparent paper.","An exact fit preserves all distances, angles and enclosed area.","Reflection can reverse the order seen clockwise, so orientation need not agree.",["Corresponding angles","Lengths of matching edges","Clockwise orientation","Area"]);
ask("An equal-area surprise","A 3 cm by 8 cm card and a 4 cm by 6 cm card have equal area. Choose the most accurate comparison.","cgMeasure",[3,8,4,6],"Neither similar nor congruent",
  "Compare long edge to short edge.","The ratios are 8/3 and 6/4. These are different.","The cards have different proportions. They cannot be similar or congruent.",["Congruent","Similar with factor 2","Neither similar nor congruent"]);
ask("A join on a tile","A rectangular tile is 10 cm across. A straight cut from the top to the bottom goes through the centre. At the bottom it is 1 cm from the left. How far from the left is it at the top in centimetres?","cgCut",[3,1,0],9,
  "A half turn swaps the endpoints of this cut.","The distance of the top mark from the right is 1 cm.","Measured from the left, its distance is 10 − 1 = 9 cm.");

section("Match the correct pair",sizes,9,[8,10,11],
  "Use equal angles to match vertices. Keep the direction of the scale factor consistent. Distinguish the length of a complete side from the part left after a cut.",
  ["A bar across a frame","D is on AB and E on AC with DE parallel to BC. If AD = 6, DB = 4 and BC = 25, the small triangle has factor ~6/(6+4)~ relative to the large one. Hence DE = 15."]);
ask("A parallel support","D lies on AB and E on AC in triangle ABC. DE is parallel to BC. AD = 5 cm, DB = 7 cm and BC = 30 cm. Find DE in centimetres.","simNest",[5,7,30],12.5,
  "The ratio for the smaller triangle uses AB as the denominator.","AB = 12 cm. Equal corresponding angles give similar triangles ADE and ABC.","~DE=30\\times5/12=12.5~ cm.");
ask("Two ropes cross","AC and BD meet at O between the endpoints. AB is parallel to CD. AO = 9 m, OC = 4 m and AB = 27 m. Find CD in metres.","simCross",[9,4,27],12,
  "Use pairs of opposite angles at O and alternate angles at the parallel edges.","The factor from AOB to COD is OC/AO = 4/9.","~CD=27\\times4/9=12~ m.");
ask("A shadow at noon","On level ground a vertical stick 1.8 m tall casts a 2.4 m shadow at the same time that a tower casts a 22 m shadow. Find the vertical height of the tower in metres.","simShadow",[3,4,22],16.5,
  "The sun’s rays give the same angle for both shadows.","The two right triangles are similar. The height to shadow ratio is 1.8/2.4 = 3/4.","The tower is ~22\\times3/4=16.5~ m tall.");
ask("A perimeter equation","Similar pentagons have perimeters in the ratio 3 : 5. A matching pair of sides measures x + 1 cm and 2x − 2 cm respectively. Find the smaller of these two lengths in centimetres.","shapeLength",[3,5,12],12,
  "Perimeters and corresponding sides have the same ratio.","~5(x+1)=3(2x-2)~, so ~5x+5=6x-6~ and x = 11.","The side lengths are 12 cm and 20 cm. The smaller one is 12 cm.");

section("Extended · choose the power",powers,8,[12,14,15],
  "Mark the measurement as a length, area or volume. Return to the length factor before changing to a different kind of measurement.",
  ["Two storage bins","The internal surface areas of similar bins have ratio 9 : 49. Lengths therefore have ratio 3 : 7. The capacity ratio is ~3^3:7^3=27:343~."]);
ask("The material for a sail","Two similar sails have corresponding heights of 6 m and 10 m. The smaller area is 27 m². Find the larger area in m².","shapeTiles",[3,5,1],75,
  "Square the ratio of the heights.","The length factor is 5/3, so the area factor is 25/9.","~27\\times25/9=75~ m².");
ask("A change in capacity","A new tank is a similar copy with each internal length 10% smaller. What percentage of the original capacity is lost?","shapeBoxes",[10,9,24,0],27.1,
  "Work with the proportion left before subtracting.","The remaining capacity fraction is ~0.9^3=0.729~.","72.9% remains. The loss is 27.1%.");
ask("A surface comparison","Two similar solids have surface areas in the ratio 16 : 25. The larger has volume 1500 cm³. Find the smaller volume in cm³.","shapeRecover",[5,4,2,145],768,
  "Recover the factor from large to small.","The length factor is 4/5 and the volume factor is 64/125.","~1500\\times64/125=768~ cm³.");
ask("A conical shade","A parallel cut is made 3 cm down from the vertex of a solid cone of height 12 cm and volume 448 cm³. Find the volume of the remaining frustum in cm³.","shapeTip",[3,9,17,1],441,
  "The small tip is similar to the complete cone.","The tip has height fraction 1/4 and volume fraction 1/64. Its volume is 7 cm³.","Subtract the tip to obtain 448 − 7 = 441 cm³.");

section("Extended · hidden right angles",right,10,[16,17,18],
  "A cuboid contains two useful triangles. Find the floor diagonal squared, then add the height squared. Turn the model to locate the edges and check the true shape below it.",
  ["A cable across a room","For a room 2 m by 3 m and 6 m high, the floor diagonal squared is 13 m². The square of the direct distance between opposite corners is 13 + 36 = 49 m². The cable spans 7 m."]);
ask("From floor to ceiling","A cuboid measures 3 cm by 4 cm by 12 cm, with the longest edge vertical. Find the floor diagonal and the space diagonal in centimetres, in that order.","spaceDiagonal",[3,4,12,33,1],[5,13],
  "The floor diagonal is perpendicular to the vertical edge.","The floor diagonal is ~\\sqrt{3^2+4^2}=5~ cm.","The space diagonal is ~\\sqrt{5^2+12^2}=13~ cm.","ordered");
ask("Rod in a box","An empty rectangular box measures 8 cm by 9 cm by 12 cm inside. What is the maximum length in centimetres of a thin straight rod that fits entirely inside? Ignore its thickness.","spaceDiagonal",[8,9,12,58,2],17,
  "A longest segment joins opposite corners.","Its squared length is ~8^2+9^2+12^2=289~ cm².","The length is 17 cm. This uses the full three-dimensional diagonal.");
ask("Find the missing edge","A cuboid has base 6 m by 8 m and a space diagonal of 26 m. Find its perpendicular height in metres.","spaceDiagonal",[6,8,10,127,2],24,
  "Calculate the square of the floor diagonal first. Adjust the model height to test your answer.","The base diagonal squared is 36 + 64 = 100. The height squared is 676 − 100 = 576.","The positive square root is 24 m.");

section("Original exam-style problems",powers,11,[19,20,21],
  "Write a line of working for each decision. Label the quantity you have found and check that the final answer has the requested units. Use the models to test a prediction.",
  ["Combine the methods","A rectangle has width 7 cm and diagonal 25 cm. Its other side is ~\\sqrt{625-49}=24~ cm. A similar rectangle twice as wide has area ~4\\times7\\times24=672~ cm²."]);
ask("A pair of loading ramps","Two straight ramps start at floor level on opposite sides of a platform and meet at the same point on its top edge. Their horizontal runs are 9 m and 16 m. The shorter ramp is 15 m long. Find the length of the longer ramp in metres.","pyCable",[9,144,16],20,
  "Use a common vertical height. The shorter run belongs to the shorter ramp.","The height squared is ~15^2-9^2=144~. For the second ramp the squared length is ~144+16^2=400~.","The second ramp has length 20 m.");
ask("A pair of glass panels","A rectangular panel has diagonal 26 cm and width 10 cm. A similar panel is 15 cm wide. Give the height and area of the larger panel in cm and cm² respectively.","pyLeg",[26,10],[36,540],
  "Recover the missing height of the first panel.","The first height is ~\\sqrt{26^2-10^2}=24~ cm. Multiply by 15/10 to get 36 cm.","The larger panel covers 15 × 36 = 540 cm².","ordered");
ask("Two brass weights","Two similar solid brass weights have masses 81 g and 192 g. Their density is the same. Polishing the smaller one covers 54 cm². Find the surface area of the larger one in cm².","shapeRecover",[3,4,3,249],96,
  "At the same density the volumes are proportional to the masses.","81 : 192 = 27 : 64, so the lengths have ratio 3 : 4. The surface areas have ratio 9 : 16.","~54\\times16/9=96~ cm².");

section("Exit · justify the method",right,6,[22,23,24],
  "Name the rule before calculating. Explain why a side matches, why a triangle is right-angled or why a particular power is needed.");
ask("Exit · a diagonal path","A garden measures 12 m by 35 m and is rectangular. How long in metres is a straight path between diagonally opposite corners?","pyRoute",[12,35,1],37,
  "The sides enclose a right angle.","The squared length is ~12^2+35^2=1369~.","The positive square root is 37 m.");
ask("Exit · reverse the scale","Two similar frames have corresponding widths in the ratio 8 : 11. The larger frame has perimeter 77 cm. Find the smaller perimeter in centimetres.","shapeLength",[11,8,22],56,
  "A perimeter is a length.","The direction from large to small uses the multiplier 8/11.","~77\\times8/11=56~ cm.");
ask("Exit · select a multiplier","Every length of a solid is multiplied by 4. Which list gives the multipliers for a diagonal, a face area and the volume, in that order?","shapeBoxes",[1,4,117,0],"4, 16, 64",
  "Count the dimensions in each measurement.","A diagonal scales by 4. A face area scales by ~4^2=16~.","The volume scales by ~4^3=64~, giving 4, 16, 64.",["4, 8, 12","4, 16, 64","16, 4, 64"]);

export const shapesReviewDeck=assemble(course[58],groups,cards,{model:"spaceDiagonal",seed:[4,6,9,51,1]},{
  hook:"Which is longer, the diagonal across a floor or the straight line from one floor corner to the opposite ceiling corner? Sketch both before turning the room.",
  objective:"Select a right triangle or a matching pair, justify the relevant scale factor and combine the methods in unfamiliar settings.",
  success:"I can find a hidden perpendicular, test a claim of congruence and choose between length, area and volume factors.",
  codes:"C4.1 / E4.1 · C4.4 / E4.4 · C6.1 / E6.1 · C2.5 / E2.5 · E6.6",
  homework:"Draw a rectangle, label two adjacent sides and find its diagonal. Make a scaled copy. Compare perimeter, area and diagonal. Extended: use the first rectangle as a cuboid base and calculate the space diagonal for two different heights.",
  examples,
  notes:[
    ["Right triangles","Opposite the right angle is the hypotenuse. Add the squares of the shorter sides to get its square. Subtract when a shorter side is missing."],
    ["Correspondence","Identify matching vertices through angles. An exact fit means congruence. For similar shapes, every length has the same positive multiplier."],
    ["Extended · area and volume","Use ~k^2~ for surface area and ~k^3~ for volume. A square root or cube root takes you back to a length factor."],
    ["Extended · in space","With perpendicular edges a, b and c, a cuboid’s space diagonal has length ~\\sqrt{a^2+b^2+c^2}~. The first two squares account for the base."],
    ["Final check","Return to the original measurements. Give an ordinary length in linear units and a squared length or an area in square units."]
  ]
});
