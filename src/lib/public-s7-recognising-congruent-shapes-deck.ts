import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-shapes-lines";

section("Trace, move and compare",reader,11,[1,2,3],"Write your own definition of congruent. Trace a shape and test which changes leave an exact fit possible.",
  ["Two cut-outs","A 3 cm by 7 cm rectangle fits exactly on a 7 cm by 3 cm rectangle after a quarter-turn and a slide. A 3 cm by 8 cm rectangle leaves a strip uncovered."]);
ask("An exact match","Two paper labels can be made to coincide edge for edge by turning one over and sliding it. Which single word describes them?","cgMove",[0,1,100,0],"Congruent",
  "Can you cover the first label exactly without stretching either piece?","A flip and a slide preserve all lengths and angles.","The labels have the same shape and size. They are congruent.",["Parallel","Regular","Congruent","Perpendicular"]);
ask("Which changes are safe?","A designer copies an uneven arrow. Select every action that always leaves a shape congruent to the original. Try each idea with a tracing.","cgMove",[90,1,100,0],"Slide it 8 cm|Turn it through 90°|Flip the tracing over",
  "Follow a particular edge and its two corners.","Slides, turns and reflections keep the edge length and both angles at its ends. This works for every edge.","Making all lengths 125% of the original changes the size, so the enlarged arrow fails the fit test.",["Slide it 8 cm","Turn it through 90°","Make all lengths 125%","Flip the tracing over"]);
ask("Pairs of cards","A pack has four rectangular cards in cm. Card 1 is 3 by 8, card 2 is 4 by 6, card 3 is 8 by 3 and card 4 is 6 by 4. Enter the partner of card 1, the partner of card 2 and the number of different sizes after allowing turns.","cgMeasure",[3,8,4,6],[3,4,2],
  "List the shorter dimension of each card first.","Cards 1 and 3 are both 3 by 8 after turning. Cards 2 and 4 are both 4 by 6.","There are two different sizes. Equal areas of 24 square centimetres do not make all four congruent.","ordered");

section("Three tests for a square",reader,10,[4,5,6],"Draw a square of side 5 cm. Compare it with three alternatives. Explain each result using a measured side or angle.",
  ["A decisive difference","A corner of 70° cannot be fitted on any corner of a square. A turn changes the direction of a side but leaves the size of a corner unchanged."]);
ask("All four lengths agree","Compare your square with a rhombus of side 5 cm with a 60° corner. Choose the reason why no slide, turn or flip will make them coincide.","s7SquarePair",[5,5,60,0,0],"The corner angles differ",
  "Trace the two sides beside the 60° corner.","The rhombus has the correct side lengths, but a 60° corner misses the 90° corner by 30°.","This angle difference remains even when one whole side is aligned.",["The side lengths differ","The corner angles differ","The number of sides differs","A flip would make them fit"]);
ask("Four right angles agree","Now compare your square with a second square of side 7 cm. Overlay them. Give the difference in one side length in cm and the difference in perimeters in cm. Can they be congruent?","s7SquarePair",[5,7,90,0,0],[2,8],
  "Every side has the same mismatch.","The side difference is ~7-5=2~ cm, even though the angles all agree.","Four sides give ~4\\times2=8~ cm difference in perimeter. No rigid move can change either length.","ordered");
ask("A square on a point","A square of side 5 cm is turned 45° clockwise from your original about their common centre. Turn it farther clockwise. Enter the smallest further turn in degrees for an exact fit, then the number of matching sides at that position.","s7SquarePair",[5,5,90,45,1],[45,4],
  "How far apart are successive matches of a square?","A square maps onto itself every 90°. Another 45° completes the quarter-turn.","Now all four sides match. The changed orientation never affected congruence.","ordered");

section("Match corners before sides",reader,18,[7,8,9,10,11,12],"Write matching names one above the other. Follow both endpoints of a side. For an angle, follow its middle letter.",
  ["Letter partners","Suppose A matches P, B matches M and C matches N. The edge AB goes from P to M on the copy. The angle ABC is at B, so it matches PMN at M. Reversing the edge name MP leaves its length unchanged."]);
ask("A turned triangle","Triangle ABC has sides AB = 3 cm, AC = 4 cm and BC = 5 cm. On a congruent copy A matches N, B matches P and C matches M. Enter NP, MN and MP in cm in that order.","s7CornerPartners",[1,4,90,0,1,0],[3,4,5],
  "Start with the pair at the right angle, A and N.","NP joins the partners of A and B, giving 3 cm. MN joins the partners of C and A, giving 4 cm.","MP is opposite N. It matches CB, so it measures 5 cm.","ordered");
ask("Read the copy backwards","A reflected copy has M matched to B, N to C and P to A. The copy has PM = 5 cm, MN = 13 cm and NP = 12 cm. Give AC and BC in cm, then the perimeter of ABC in cm.","s7CornerPartners",[2,5,135,1,3,0],[12,13,30],
  "Write the partners below A, B and C rather than relying on left and right.","The order is P, M, N. AC matches PN, which is 12 cm. BC matches MN, which is 13 cm.","Both outlines have perimeter ~5+12+13=30~ cm.","ordered");
ask("Which angle is it?","A, B and C match M, P and N respectively. Which angle on the second triangle corresponds to angle ACB?","s7CornerPartners",[3,2,80,1,3,0],"Angle MNP",
  "The corner in ACB is C.","A maps to M and B to P. The middle letter C maps to N.","The matching angle is MNP with N as its middle letter.",["Angle MPN","Angle NMP","Angle MNP"]);
ask("Find two angles","Triangles ABC and NMP are congruent with the letters in matching order. Angle A is 90° and angle B is 60°. Enter the angles at P and M respectively in degrees.","s7CornerPartners",[3,3,230,0,2,0],[30,60],
  "Check which angle is still unknown in the first triangle.","The remaining angle at C is ~180-90-60=30~ degrees.","C matches P and B matches M, giving 30° and 60° in order.","ordered");
ask("A pair of equal legs","A right-angled triangle has its right angle at A and equal legs AB and AC. A congruent copy pairs A with P, B with N and C with M. Enter angles P, N and M in degrees.","s7CornerPartners",[4,6,150,1,1,0],[90,45,45],
  "Equal lengths opposite two angles give equal angles.","The angles at B and C share the remaining 90° equally. Each is 45°.","Angle P matches A and is 90°. N and M both have angles of 45°.","ordered");
ask("Find the missing edge","A triangular frame has perimeter 48 cm. On a congruent frame M, N and P correspond to A, B and C in that order. MN is 12 cm, MP is 16 cm. Enter BC in cm and the total length of both frames in cm.","s7CornerPartners",[1,1,325,1,2,0],[20,96],
  "The entire length round each frame must be the same.","NP is the missing edge. It measures ~48-12-16=20~ cm and corresponds to BC.","Both perimeters are 48 cm. Together they use 96 cm.","ordered");

section("Test the evidence",reader,13,[13,14,15,16],"Look for a counterexample when a claim uses too little information. For each pair, say which features agree and which do not.",
  ["Equal perimeter","A 1 by 7 rectangle and a 3 by 5 rectangle both have perimeter 16 units. A side of length 7 has no partner in the second rectangle. Equal perimeter alone cannot guarantee an exact fit."]);
ask("Equal areas","Which pair of rectangles in centimetres disproves the claim that equal areas always give congruent shapes?","cgMeasure",[2,10,4,5],"2 by 10 and 4 by 5",
  "Both areas must be equal and the two rectangles must fail the fit test.","The products ~2\\times10~ and ~4\\times5~ both equal 20.","One rectangle has a 10 cm side while the other has no side above 5 cm. A turn cannot fix that.",["3 by 4 and 4 by 3","2 by 10 and 4 by 5","2 by 5 and 3 by 4"]);
ask("Equal perimeters","A rectangular garden is 3 m by 9 m. Which different garden has the same perimeter but is not congruent?","cgMeasure",[3,9,5,7],"5 m by 7 m",
  "Two neighbouring lengths must add to 12 m.","The original perimeter is 24 m. The 5 m by 7 m rectangle has perimeter 24 m too.","It has neither a 3 m side nor a 9 m side. The 9 m by 3 m option is just a turn of the original.",["9 m by 3 m","5 m by 7 m","6 m by 7 m"]);
ask("The angle trap","Two triangles both have angles 90°, 45° and 45°. The two shorter sides are each 8 cm on one triangle and each 16 cm on the other. Choose the correct conclusion.","simRatio",[8,16,8],"They have matching angles but different sizes",
  "Find the sides that meet at the right angle.","Both legs of the smaller triangle are 8 cm. They must correspond to legs of the other triangle.","Lengths of 8 cm and 16 cm cannot match. Equal angles do not guarantee congruence.",["Three equal angle pairs guarantee congruence","They have matching angles but different sizes","A reflection can double a length"]);
ask("Every congruent pair","Select every statement that must be true for any two congruent polygons. Then draw one pair that looks different until one shape is flipped.","cgMove",[270,1,100,0],"Their perimeters agree|Their corresponding angles agree|Their corresponding sides agree|They cover equal areas",
  "Which properties survive an exact overlay after a flip?","Corresponding edges and corners coincide. The total length round the edge and the area inside must agree.","The direction a shape faces may change. A tracing of a slanted flag and its mirror image is one example.",["Their perimeters agree","Their corresponding angles agree","They face the same way","Their corresponding sides agree","They cover equal areas"]);

section("Independent check",reader,8,[17,18,19],"Check one match by movement, one by labels and one by finding a decisive difference.");
ask("Exit · a large and a small square","Two squares have perimeters 24 cm and 32 cm. Give their side lengths in order, then the difference between their corresponding angles in degrees. Explain whether the squares are congruent.","s7SquarePair",[6,8,90,0,0],[6,8,0],
  "Every square has four equal sides and four right angles.","The lengths are ~24/4=6~ cm and ~32/4=8~ cm. The angle difference is 0°.","Equal angles do not compensate for the 2 cm mismatch in each side. The squares are not congruent.","ordered");
ask("Exit · follow both endpoints","Triangles ABC and PNM are congruent in matching order. If AB = 10 cm, AC = 24 cm and BC = 26 cm, enter NM, MP and PN in cm.","s7CornerPartners",[2,6,45,0,2,0],[26,24,10],
  "Place P below A, N below B and M below C.","NM matches BC, so NM is 26 cm. MP matches CA, so MP is 24 cm.","PN matches AB. It is 10 cm.","ordered");
ask("Exit · two unequal halves?","A rectangular sheet is 10 cm wide. A straight cut joins a point 3 cm from the left on the top edge to a point 7 cm from the left on the bottom edge. What turn about the centre of the rectangle fits one piece exactly onto the other? Give the smallest positive angle in degrees.","cgCut",[3,7,0],180,
  "A turn that swaps top and bottom should also swap left and right.","After a half-turn the top mark goes to a point 3 cm from the right on the bottom edge. This is the 7 cm mark.","Both ends of the cut swap and the whole boundary fits. The two pieces are congruent under a 180° turn.");

export const recognisingCongruentDeck=assemble(lowerLessons[41],groups,cards,{model:"s7SquarePair",seed:[5,5,90,45,0]},{
  hook:"Does a square become a different shape when it stands on a corner? Try tracing it before deciding what has changed.",
  objective:"Recognise congruent plane shapes, identify corresponding vertices and use equality of matching lengths and angles.",
  success:"I can describe an exact fit, read a reflected pair of shapes and use a single mismatched side or angle to disprove a claim.",
  codes:"7Gg.02 · TWM.05",
  homework:"Choose a scalene triangle. Draw a congruent copy, a larger copy and a different triangle with the same perimeter. Label matching sides and angles where possible. Ask a partner to sort the drawings and defend each decision with a tracing or a measurement.",
  examples,notes:[
    ["Congruent","The same shape and size. Slides, turns and flips can bring the complete outlines together."],
    ["Correspondence","Match the vertices first. A side uses both endpoints. In a three-letter angle name, the middle letter is the vertex."],
    ["Necessary facts","Equal area, equal perimeter or equal angles alone cannot prove that two outlines will coincide."],
    ["Counterexample","One pair that satisfies the condition but fails the claimed conclusion is enough to disprove an always statement."]
  ]
});
