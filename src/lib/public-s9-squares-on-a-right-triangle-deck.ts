import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-pythagoras";

const cut="s9SquareCut",areas="s9SquareAreas",turn="pyTurn",tiles="pyTiles";
section("Two squares, five pieces",reader,17,[1,2,3],
  "Build a square on each shorter side of a right-angled triangle. Cut the larger of these two squares into four matching pieces. Move them to the four corners of the tilted frame without stretching them.",
  ["Before moving any pieces","With legs 4 cm and 6 cm the two starting areas are 16 cm² and 36 cm². A cut through a square’s centre followed by a second cut at right angles divides it into four equal areas by quarter-turn symmetry."]);
ask("Inventory of areas","A right triangle has legs of 6 cm and 8 cm. Build a square on each leg. Enter the two areas in cm², smaller first.",cut,[6,8,0,1],[36,64],
  "A square has four equal sides. Find its area by multiplying a side by itself.","The smaller square covers ~6\\times6=36~ cm².","The larger covers ~8\\times8=64~ cm².","ordered");
ask("One of four pieces","Two perpendicular cuts through the centre divide an 8 cm square into four matching pieces. How many cm² does one piece cover?",cut,[6,8,1,1],16,
  "A quarter turn about the centre takes each piece to the next.","The whole area is 64 cm².","A quarter has area ~64/4=16~ cm².");
ask("Midway through the move","Three of the four equal pieces from an 8 cm square have been moved. The 6 cm square is still outside. What area in cm² remains outside the tilted frame?",cut,[6,8,3,1],52,
  "Count one quarter of the larger square and the entire smaller square.","One piece covers ~8^2/4=16~ cm². The smaller square covers 36 cm².","The total still outside is 52 cm².");
section("What does the frame prove?",reader,13,[4,5],
  "Finish moving the four pieces. Each outer edge is a sloping side of a right triangle with the original leg lengths. The middle gap takes the smaller square exactly. The five pieces cover the frame once with no overlap.",
  ["From area to side","If the five pieces fill a square of area 225 cm², its side is the positive square root of 225, or 15 cm. The units change from square centimetres to centimetres."]);
ask("The last hole","The tilted frame has area 100 cm². Four pieces from the 8 cm square now lie inside it. How long in cm is one edge of the remaining square hole?",cut,[6,8,4,1],6,
  "Find the missing area before finding the length.","The hole covers ~100-64=36~ cm².","Its side is ~\\sqrt{36}=6~ cm.");
ask("Transfer to a new frame","Try legs 5 cm and 12 cm. Transfer all five pieces from the two squares. Give the frame area in cm² and then its side length in cm.",cut,[5,12,0,1],[169,13],
  "The total area remains unchanged during the move.","The frame covers ~5^2+12^2=25+144=169~ cm².","Its side is 13 cm because ~13^2=169~.","ordered");
section("Spot a rule",reader,12,[6,7],
  "The hypotenuse is the side opposite the right angle. Call its length c. Pythagoras’ theorem says that for a right triangle with legs a and b, ~a^2+b^2=c^2~. Test several examples and explain the general rule using equal areas.",
  ["Read a rotated triangle","If the right angle is at P in triangle PQR, the side QR is the hypotenuse. Turning the triangle changes neither the right angle nor the three lengths."]);
ask("Turn the diagram","Triangle ABC has a right angle at A. AB is 7 cm and AC is 9 cm. Turn the triangle. Which side carries the square of greatest area?",turn,[7,9,53],"BC",
  "Follow the side that misses the right-angle corner.","BC is opposite angle A. Its square has the combined area of the other two squares.","The greatest square lies on BC.",["AB","BC","AC"]);
ask("Keep a record","Test the leg pairs (2, 3), (4, 6) and (6, 9). Which statements hold for all three right triangles? Select every correct statement.",areas,[2,3,0,1],"The two leg squares have total area c².|Doubling both legs multiplies the area on c by four.",
  "Record the three totals, then use a and b to check a doubling.","The areas on c are 13, 52 and 117. Each is the sum of the two leg-square areas.",
  "Doubling gives ~(2a)^2+(2b)^2=4(a^2+b^2)~. Adding lengths would describe a bent route.",["The two leg squares have total area c².","The lengths satisfy a + b = c.","Doubling both legs multiplies the area on c by four.","The three areas are always equal."]);
section("Use the square before the root",reader,12,[8,9],
  "Write a statement about areas before evaluating a missing length. A second proof packs four identical triangles into a fixed outer square. Rearranging them leaves the total uncovered area unchanged.",
  ["A second dissection","Four right triangles with legs 2 and 5 each have area 5. A square of side 7 has area 49, leaving ~49-4\\times5=29~. This equals ~2^2+5^2~."]);
ask("Four triangles in a frame","A square of side 17 cm contains four matching right triangles of legs 7 cm and 10 cm. Rearrange the triangles. What is the uncovered area in cm² in either arrangement?",tiles,[7,10,0],149,
  "Each triangle takes up half of a 7 by 10 rectangle.","The four triangles cover ~4\\times35=140~ cm².","The uncovered area is ~17^2-140=149~ cm², equal to ~7^2+10^2~.");
ask("A length from two areas","Squares built on the legs of a right triangle have areas 81 m² and 144 m². Find the length of the hypotenuse in metres.",areas,[9,12,1,0],15,
  "The two given numbers are already areas.","Add them to obtain ~c^2=81+144=225~.","Take the positive square root to get 15 m.");
section("Exit check",reader,6,[10,11,12],"Check the right angle, choose the opposite side and distinguish lengths from areas.");
ask("Exit · Opposite the marker","Triangle KLM has a right angle at L. Which equation is correct?",areas,[6,8,0,1],"~KM^2=KL^2+LM^2~",
  "In triangle KLM the side opposite L is KM.","The two sides meeting at L are the legs.","So ~KM^2=KL^2+LM^2~.",["~KM^2=KL^2+LM^2~","~KL^2=LM^2+KM^2~","~KM=KL+LM~"]);
ask("Exit · A prediction","A right triangle has legs 4 cm and 7 cm. What area in cm² does the square on its hypotenuse have?",areas,[4,7,0,1],65,
  "The question asks for an area.","The two smaller areas are 16 and 49 cm².","The predicted area is 65 cm².");
ask("Exit · Find the length","The legs of a right triangle measure 8 m and 15 m. How long is its hypotenuse in metres?",cut,[8,15,5,0],17,
  "Use the combined area of the two smaller squares.","The sum is ~64+225=289~ m².","The positive square root gives 17 m.");
export const squaresOnRight9Deck=assemble(lowerLessons[174],groups,cards,{model:cut,seed:[9,12,0,1]},{
  hook:"Can two different squares be cut into just five pieces that fit together perfectly to make a single square?",
  objective:"Use dissection to explain Pythagoras’ theorem and relate the three square areas on a right triangle.",
  success:"I can recognise the hypotenuse in any orientation, test a pattern, explain why it holds and find a length from an area.",
  codes:"9Gg.10 · TWM.01 · TWM.02",
  homework:"Draw or model right triangles with legs (3, 7), (6, 14) and (9, 21). Record all three square areas in a table. Predict the result for (12, 28) and explain why scaling both legs by four multiplies every area by sixteen.",
  examples,notes:[
    ["Hypotenuse","Side opposite the right angle, always the longest side."],
    ["Area conservation","Moving pieces without changing their sizes preserves their combined area."],
    ["Theorem","Only for a right triangle with hypotenuse c, ~a^2+b^2=c^2~."],
    ["Units","Use square units for an area and ordinary length units after taking the positive root."]
  ]
});
