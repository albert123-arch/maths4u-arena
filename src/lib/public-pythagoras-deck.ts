import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {PythagorasModel} from "./public-pythagoras-tools";

const {groups,cards,examples,section,ask}=lessonCards<PythagorasModel|"lnChord">();
const main="trigonometry-pythagoras",coord="coordinate-midpoint-length";
const turn="pyTurn",tiles="pyTiles",leg="pyLeg",test="pyTest",route="pyRoute",twin="pyTwin",grid="lnChord";

section("Locate the hypotenuse",main,6,[1,3,5],"Find the right angle before choosing a side. The hypotenuse is opposite the right angle and is longer than either leg.",
  ["Rotate the page","If angle PQR is 90°, the right angle is at Q. The two sides meeting there are QP and QR, so PR is the hypotenuse in every orientation."]);
ask("Turn the diagram","In triangle ABC, angle BAC is 90°. Which side is the hypotenuse after the triangle is turned through 90°?",turn,[3,5,90],"BC",
  "The middle letter names the vertex.","The right angle is at A. Both AB and AC touch A.","Only BC lies opposite A. A turn preserves the angle and all lengths.",["AB","AC","BC"]);
ask("Trace the two legs","In the rotated triangle ABC the right angle is at A. Select the two sides whose squares must be added to obtain BC².",turn,[5,7,137],"AB|AC",
  "Find the pair meeting at right angles.","The right angle joins AB to AC.","Use ~AB^2+AC^2=BC^2~. The hypotenuse is already on the other side of the equation.",["AB","BC","AC"]);
ask("Pick a valid equation","In triangle XYZ the angle at Z is 90°. Which equation follows?",turn,[7,4,203],"XY² = XZ² + YZ²",
  "Draw a sketch. The lab uses A as the right-angle vertex, equivalent here to Z.","Side XY is opposite Z and is the longest side.","The squares on XZ and YZ add to the square on XY.",["XZ² = XY² + YZ²","XY² = XZ² + YZ²","XY = XZ + YZ"]);
ask("Where could the right angle be?","In a right-angled triangle KLM, KL = 13 cm, LM = 5 cm and MK = 12 cm. Name the vertex of the right angle.",turn,[5,12,255],"M",
  "The longest side is opposite the right angle.","The longest side is KL.","The opposite vertex is M. The squares confirm 25 + 144 = 169.",["K","L","M"]);
ask("What is missing?","A sketch of a triangle has adjacent sides 6 cm and 8 cm. A pupil declares that the third side is 10 cm. What additional evidence would justify this conclusion?",turn,[6,8,35],"The included angle is 90°",
  "The included angle is the one between the two measured sides.","The calculation 6² + 8² = 10² assumes the two measured sides are perpendicular.","A sketch that looks square is not a measurement. The angle between 6 and 8 must be 90°.",["The sketch looks square","The included angle is 90°","One of the lengths is even"]);

section("Compare square areas",main,6,[6,8,10],"Rearrange four copies of the same right triangle inside a fixed square. Compare what is left in the two arrangements.",
  ["The same remainder","Four right triangles with legs 3 and 4 each have area 6. A 7 by 7 square leaves 49 − 24 = 25. Rearranging gives squares with areas 9 and 16, also totalling 25."]);
ask("The area left over","Four equal right triangles have legs 5 cm and 12 cm. Place them inside a square of side 17 cm as in the model. Give the total area of the four triangles, then the uncovered area in cm².",tiles,[5,12,0],[120,169],
  "Work in areas before taking a square root.","One triangle has area 5 × 12 ÷ 2 = 30 cm². Four cover 120 cm².","The outer area is 289 cm², leaving 289 − 120 = 169 cm².","ordered");
ask("A square on each leg","Squares on the two legs have areas 36 cm² and 64 cm². How long is the hypotenuse in cm?",tiles,[6,8,1],10,
  "The lengths are already squared.","The square on the hypotenuse has area 36 + 64 = 100 cm².","Its side length is 10 cm. Do not square 36 and 64 again.");
ask("Why rearrangement works","Which facts justify equating the uncovered areas? Select both.",tiles,[4,7,0],"The outer square is unchanged|The same four triangles are used",
  "Think about the total area and the part removed.","Both arrangements start with a square of side a + b.","They use the same four non-overlapping triangles. The uncovered shapes can differ while their total areas agree.",["The outer square is unchanged","The same four triangles are used","The two legs must be equal","The gaps have identical outlines"]);
ask("Work back to a leg","A square drawn on the hypotenuse has area 225 cm². One of the other squares has area 81 cm². Give the remaining square area in cm² and its side in cm.",tiles,[9,12,1],[144,12],
  "Subtract areas before converting to length.","The remaining area is 225 − 81 = 144 cm².","The positive square root is 12 cm.","ordered");
ask("Choose the correct unit","The legs are 7 m and 9 m. What does the number 130 represent in ~7^2+9^2=130~?",tiles,[7,9,0],"Area of the square on the hypotenuse in m²",
  "Squaring a length also squares its unit.","The square areas are 49 m² and 81 m².","The total is 130 m². The actual hypotenuse is √130 m.",["Hypotenuse length in m","Perimeter in m","Area of the square on the hypotenuse in m²"]);

section("Add to find the longest side",main,7,[11,14,17],"Square the two perpendicular lengths, add and take the positive square root. Keep full precision until your last step.",
  ["A non-integer diagonal","A right triangle with legs 4 and 6 has ~c^2=16+36=52~. The exact length is ~\\sqrt{52}~ units. To one decimal place this is 7.2 units."]);
function longest(title:string,a:number,b:number){
  const sq=a*a+b*b,c=Math.sqrt(sq);
  ask(title,"A right triangle has perpendicular sides "+a+" cm and "+b+" cm. Calculate the hypotenuse in cm.",route,[a,b,0],c,
    "Both supplied lengths are legs.","The square on the longest side has area "+a*a+" + "+b*b+" = "+sq+" cm².",
    "Use ~\\sqrt{"+sq+"}="+c+"~ cm. This exceeds both "+a+" and "+b+".");
}
longest("Shorter measurements",8,15);
longest("An uneven pair",7,24);
longest("A larger scale",20,21);
ask("Do not add the lengths","A right triangle has legs 6 and 11 units. Find the hypotenuse to one decimal place.",route,[6,11,0],"12.5",
  "The direct distance is shorter than 17.","The squared length is 36 + 121 = 157.","The length is ~\\sqrt{157}=12.529\\ldots~, so enter 12.5.","precision");
ask("A precise diagonal","A rectangle measures 17 mm by 9 mm. Calculate the diagonal in mm to two decimal places.",route,[17,9,1],"19.24",
  "A diagonal and two adjacent edges form a right triangle.","The squared diagonal is 289 + 81 = 370.","The diagonal is ~\\sqrt{370}=19.23538\\ldots~ mm, giving 19.24 mm.","precision");
ask("A decimal scale","The perpendicular sides of a bracket are 2.1 cm and 2.8 cm. Calculate the direct span in cm.",route,[21,28,0],"3.5",
  "The model shows the lengths in millimetres.","Using 21 mm and 28 mm gives 441 + 784 = 1225 mm².","Take the square root to get 35 mm. Divide by 10 for 3.5 cm.");
ask("An exact diagonal","Extended. A square of side 9 cm has diagonal d. Select all exact expressions for d in cm.",route,[9,9,1],"~\\sqrt{162}~|~9\\sqrt{2}~",
  "Both perpendicular sides have length 9.","Use ~d^2=81+81=162~.","Since 162 = 81 × 2, the length is √162 or 9√2. A rounded decimal is not exact.",["~\\sqrt{162}~","~18~","~9\\sqrt{2}~","~12.73~"]);
ask("Check a scale change","The legs of a right triangle are both tripled. By what factor do the squared hypotenuse and the hypotenuse length increase, respectively?",tiles,[4,5,1],[9,3],
  "Each squared length gains a factor of 3².","The new squared hypotenuse is ~9a^2+9b^2=9c^2~.","Taking a positive square root changes the length by a factor of 3.","ordered");

section("Subtract for a shorter side",main,7,[19,22,25],"The square on the hypotenuse is the total. Subtract the known leg’s square to recover the other square. Take its positive square root.",
  ["Work backwards","If the hypotenuse is 17 and one leg is 15 then ~b^2=17^2-15^2=64~. The missing leg is 8. Check 64 + 225 = 289."]);
function shorter(title:string,c:number,a:number){
  const n=c*c-a*a,b=Math.sqrt(n);
  ask(title,"In a right triangle the hypotenuse is "+c+" m and a leg is "+a+" m. Find the missing length in metres.",leg,[c,a],b,
    "Keep the largest squared length positive.","The missing square area is "+c*c+" − "+a*a+" = "+n+" m².",
    "The missing leg is √"+n+" = "+b+" m. Check that "+b+"² + "+a+"² = "+c+"².");
}
shorter("A short support",13,12);
shorter("A longer projection",26,10);
shorter("Take away a large square",41,40);
ask("A non-integer side","The hypotenuse is 16 cm and one leg is 9 cm. Find the other leg in cm to two decimal places.",leg,[16,9],"13.23",
  "Use the difference of the squares, not the square of the difference.","The missing squared length is 256 − 81 = 175.","The length is ~\\sqrt{175}=13.2287\\ldots~ cm, which rounds to 13.23 cm.","precision");
ask("A side very close to the diagonal","A rectangle has diagonal 32 cm and longer side 31 cm. Find the shorter side in cm to one decimal place.",leg,[32,31],"7.9",
  "The diagonal is the hypotenuse.","Subtract 31² from 32² to get 63.","The shorter side is √63 = 7.937… cm. Round to 7.9 cm.","precision");
ask("The calculation went wrong","An answer of √410 is suggested for the unknown leg of a right triangle with hypotenuse 17 and known leg 11. Select every valid objection.",leg,[17,11],"The answer exceeds 17|The squared length should be 168",
  "The hypotenuse is the longest side.","The squared length must be 289 − 121 = 168. The proposed 410 exceeds 289.","The proposed leg is too long. A non-integer answer alone is not a mistake.",["The answer exceeds 17","All sides must be integers","The squared length should be 168"]);
ask("Impossible rod lengths","The proposed hypotenuse is 9 cm and one leg is 11 cm. Which conclusion follows?",leg,[9,11],"No such right triangle exists",
  "Compare the measurements before using a root.","The calculation 81 − 121 gives −40.","A real length cannot have a negative square. The proposed hypotenuse is shorter than a leg.",["The other leg is 2 cm","The other leg is √40 cm","No such right triangle exists"]);
ask("Two lengths in different units","A diagonal is 0.5 m and one side of a rectangular panel is 14 cm. Find the other side in cm.",leg,[50,14],48,
  "Convert both measurements to centimetres.","The diagonal is 50 cm. The missing square is 2500 − 196 = 2304.","The other side is √2304 = 48 cm.");

section("Test three measurements",main,7,[27,30,33],"Put the longest side on its own. Check that the other two lengths can form a triangle before comparing squares. Use exact measurements.",
  ["The converse","For sides 10, 24 and 26, the two shorter sides give 100 + 576 = 676. This equals 26². The angle opposite 26 is therefore 90°."]);
function inspect(title:string,sides:number[]){
  const [a,b,c]=[...sides].sort((x,y)=>x-y),sum=a*a+b*b;
  const choices=["Right-angled triangle","Triangle without a right angle","No triangle"];
  const which=a+b<=c?2:sum===c*c?0:1;
  ask(title,"Three straight pieces have exact lengths "+sides.join(", ")+" cm. Which description applies when trying to form a triangle?",test,sides,choices[which],
    "Check the triangle inequality and compare the square of the longest side with the sum of the other two squares.",
    "The longest piece is "+c+" cm. The other lengths sum to "+(a+b)+" cm.",
    which===2?"The two shorter pieces cannot reach past the longest one to enclose an area.":a+"² + "+b+"² = "+sum+" and "+c+"² = "+c*c+". "+(which===0?"Equality proves a right angle.":"The squares disagree, so no angle is right."),choices);
}
inspect("Longest side first",[30,18,24]);
inspect("Almost a familiar triple",[8,16,17]);
inspect("Too short to meet",[12,4,6]);
inspect("A straight arrangement",[9,4,5]);
ask("Filter the triples","Which lists could be exact side lengths of right-angled triangles? Select all that apply.",test,[12,16,20],"12, 16, 20|9, 40, 41|20, 48, 52",
  "Compare the largest square to the sum of the other squares in each row.","The sums of the first two squares are 400, 149, 1681 and 2704 in order.","The longest squares are 400, 169, 1681 and 2704. Only the second list fails.",["12, 16, 20","7, 10, 13","9, 40, 41","20, 48, 52"]);
ask("Which corner is square?","Triangle DEF has DE = 25, EF = 24 and FD = 7. At which vertex is the right angle?",test,[25,24,7],"F",
  "Identify the longest side and use the converse.","The lengths satisfy 24² + 7² = 625 = 25².","The angle opposite DE is at F.",["D","E","F","No right angle"]);
ask("Rounded readings","Three ruler readings are 3, 4 and 5 cm to the nearest centimetre. Do these rounded readings alone prove an exact right angle?",test,[3,4,5],"No, the exact lengths can differ",
  "An exact proof needs exact data.","Exact lengths 3, 4 and 5 form a right triangle. Lengths 3, 4 and 5.1 give the same rounded readings.","The latter do not satisfy the equality, so the rounded readings alone are insufficient.",["Yes, 9 + 16 equals 25","No, the exact lengths can differ","No, these lengths cannot form a triangle"]);

section("Reuse a common height",main,6,[35,37],"Mark the shared leg. Use one triangle to find it, then transfer it to the other. Carry its square without rounding if possible.",
  ["One subtraction and one addition","With a left run of 5 and left slope 13, the height squared is 169 − 25 = 144. If the right run is 9, its slope squared is 144 + 81 = 225, giving 15."]);
ask("Symmetric roof","An isosceles roof has width 16 m and each sloping beam is 17 m. The apex is above the midpoint. Find the vertical rise in metres.",twin,[8,15,8],15,
  "Halve the width to obtain a right triangle.","The horizontal run is 8 m, so height squared is 289 − 64 = 225.","Take the positive root. The rise is 15 m.");
ask("Different slopes","An apex is above a point splitting a horizontal base into 9 m and 16 m. The left sloping side is 15 m and lies above the 9 m run. Find the height, then the right slope length in metres.",twin,[9,12,16],[12,20],
  "The two right triangles share a vertical side.","Height squared is 225 − 81 = 144, so the height is 12 m.","Right slope squared is 144 + 256 = 400. The right slope is 20 m.","ordered");
ask("No early rounding","A vertical post is held by two taut wires running from its top to level ground on opposite sides. One wire is 11 m long and anchored 5 m from the foot. The other anchor is 7 m from the foot. Calculate the second wire length to two decimal places in metres.","pyCable",[5,96,7],"12.04",
  "Save the exact square of the height. The model lets you set the square of the height directly.","The post height squared is 121 − 25 = 96.","The second wire has squared length 96 + 49 = 145. Its length is 12.0415… m, or 12.04 m.","precision");
ask("The missing base","A triangle has sloping sides 13 cm and 20 cm. The perpendicular height is 12 cm and meets the base between its endpoints. Calculate the whole base in cm.",twin,[5,12,16],21,
  "Subtract 12² from each squared sloping side.","The left run is √(169 − 144) = 5 cm. The right run is √(400 − 144) = 16 cm.","The foot is between the endpoints, so add the lengths to obtain 21 cm.");

section("Model a practical distance",main,7,[38,41,44],"Mark the right angle and the unknown side on a sketch. Convert the measurements to a common unit. Compare the result with what the question asks.",
  ["A ladder and its foot","A ladder 10 m long reaches a point 8 m up a vertical wall. Its foot is on level ground. The horizontal distance is ~\\sqrt{100-64}=6~ m. The ladder is the hypotenuse."]);
ask("Cross a courtyard","A rectangular courtyard measures 24 m by 32 m. Compare a trip between opposite corners using two edges with the direct diagonal. How many metres does the diagonal save?",route,[24,32,1],16,
  "Calculate both distances before subtracting.","Walking around takes 56 m. The diagonal is √(576 + 1024) = 40 m.","The saving is 56 − 40 = 16 m.");
ask("Concert lighting","A cable runs taut from the top of a vertical 12 m mast to the ground 16 m from the base. Allow 1.5 m of additional cable for connections. How many metres are needed in total?",route,[16,12,0],"21.5",
  "Keep the extra allowance out of the right triangle.","The span is √(16² + 12²) = 20 m.","Add 1.5 m for connections, giving 21.5 m.");
ask("Move the foot","A 25 m straight ladder leans against a vertical wall on level ground. Its foot moves from 7 m to 15 m from the wall. How far in metres does the top move down?",leg,[25,7],4,
  "Calculate the two vertical heights using the same ladder length.","The first height is √(625 − 49) = 24 m. The second is √(625 − 225) = 20 m.","The top moves down 24 − 20 = 4 m.");
ask("A diagonal limit","A rigid strip 1.3 m long must lie flat in a rectangular space 120 cm by 48 cm. Ignore its width. Will it fit?",route,[30,12,1],"No, the diagonal is shorter than the strip",
  "Compare the square of 130 cm with the squared diagonal. The model uses a scale of 1 to 4.",
  "The squared diagonal is 120² + 48² = 16704 cm². The strip needs 130² = 16900 cm².",
  "Even the longest possible straight span is shorter than 130 cm, so the strip cannot fit.",["Yes, on the diagonal","No, the diagonal is shorter than the strip","No, a strip must be parallel to an edge"]);
ask("A rhombus cut in four","The diagonals of a rhombus are 10 cm and 24 cm. They bisect each other at right angles. Calculate the perimeter in cm.",twin,[5,12,5],52,
  "Each side is the hypotenuse of a triangle formed by half-diagonals.","The legs are 5 and 12. Hence a side is √169 = 13 cm.","All four sides are equal, so the perimeter is 52 cm.");
ask("Height of a gable","An isosceles triangular gable is 14 m across its base. Both sloping sides are 10 m. Find the area of the triangle in m² to one decimal place.","pyCable",[7,51,7],"50.0",
  "The exact height is the root of a difference of squares.","The height squared is 10² − 7² = 51, giving area ~\\frac12(14)\\sqrt{51}=7\\sqrt{51}~.",
  "The area is 49.9899… m². To one decimal place this is 50.0 m². Keep the final zero.","precision");
ask("Clear a river bend","A surveyor walks 60 m east and 80 m north. On a plan 1 cm represents 20 m. Enter the direct distance on the plan in cm, then the actual direct distance in metres.",route,[3,4,0],[5,100],
  "Scale the perpendicular moves first.","On the plan the moves are 3 cm and 4 cm, giving a 5 cm direct distance.","Multiply 5 by 20 to get 100 m.","ordered");

section("Extended · coordinates and evidence",coord,7,[45,48,50],"Subtract matching coordinates to find the legs of a right triangle. Compare squared distances when an exact root is unnecessary.",
  ["A positive length from negative changes","From (4, 1) to (−1, −3) the coordinate changes are −5 and −4. The squared distance is 25 + 16 = 41. The length is √41 units."]);
ask("Negative starting coordinate","A path goes from (−7, 4) to (5, −1). Find its straight-line length in grid units.",grid,[-7,4,5,-1],13,
  "Check the sign of the initial x-coordinate.","The changes are 5 − (−7) = 12 and −1 − 4 = −5.","The length is √(144 + 25) = 13.");
ask("Keep the root exact","Between (−6, 2) and (2, −5) the exact distance is ~\\sqrt{n}~. Find n.",grid,[-6,2,2,-5],113,
  "The question needs the squared length.","The run is 8 and the vertical change is −7.","Hence n = 8² + (−7)² = 64 + 49 = 113.");
ask("A city grid","Two meeting places are at (3, −5) and (−5, 1). Give the shortest distance along horizontal and vertical grid lines, then the direct distance.",grid,[3,-5,-5,1],[14,10],
  "Find the magnitudes of both coordinate changes.","The lengths across and up are 8 and 6. Following grid lines takes 14 units.","The direct distance is √(64 + 36) = 10 units.","ordered");
ask("Two possible stops","A bus stop B has coordinates (k, 2) and is 13 grid units from A(−2, −3). Find the two possible k-values in increasing order.",grid,[-2,-3,3,2],[-14,10],
  "The vertical separation is fixed. The horizontal move can go either way.","A vertical change of 5 leaves a horizontal separation √(169 − 25) = 12.","Subtract or add 12 to −2 to obtain −14 and 10.","ordered");
ask("Which is nearer?","A depot D is at (−2, 1). K is at (3, 6) and L is at (5, 1). Which stop is nearer in a straight line?",grid,[-2,1,3,6],"L",
  "Compare squared distances to avoid rounding.","DK² is 5² + 5² = 50. DL² is 7² + 0² = 49.","Since 49 is smaller, L is nearer, even though its horizontal distance is larger.",["K","L","Equal distance"]);
ask("A right angle on a map","P = (0, 0), Q = (4, 3), R = (−3, 4). Give PQ², PR² and QR² in order. Use the result to identify the right angle.",grid,[4,3,-3,4],[25,25,50],
  "Calculate squared lengths using coordinate changes.","PQ² = 16 + 9 = 25 and PR² = 9 + 16 = 25. QR² = (−7)² + 1² = 50.","Since 25 + 25 = 50, the right angle is at P, opposite QR.","ordered");
ask("A scaled map","A straight path connects (−6, −2) to (3, 4). Each grid unit represents 50 m. Find the actual distance to the nearest metre.",grid,[-6,-2,3,4],541,
  "Keep the exact root until after scaling.","The squared distance in grid units is 9² + 6² = 117.","The distance is 50√117 = 540.832… m, which rounds to 541 m.");

section("Exit check",main,7,[52,53,54],"Choose between addition and subtraction. Give the evidence for a right angle without relying on appearance.");
ask("Exit · a direct span","Find the diagonal of a rectangle 10 cm by 24 cm, in cm.",route,[10,24,1],26,
  "The diagonal is the longest side.","The squared diagonal is 100 + 576 = 676.","Its length is √676 = 26 cm.");
ask("Exit · a missing leg","A right triangle has hypotenuse 37 cm and one leg 35 cm. Find the other leg in cm.",leg,[37,35],12,
  "Subtract the known square area.","Use 37² − 35² = 1369 − 1225 = 144.","The missing leg is 12 cm.");
ask("Exit · inspect the frame","Three measured lengths are exactly 11, 60 and 61 cm. Does this triangle contain a right angle?",test,[11,60,61],"Yes, the two smaller squares add to the largest",
  "Compare squares of the exact lengths.","We have 11² + 60² = 121 + 3600 = 3721 and 61² = 3721.","The equality proves a right angle opposite the 61 cm side.",["Yes, the two smaller squares add to the largest","No, all lengths must be even","No, the three lengths are different"]);

export const pythagorasDeck=assemble(course[54],groups,cards,{model:tiles,seed:[3,4,0]},{
  hook:"Can you turn one square into two smaller squares of equal total area by moving four identical triangles?",
  objective:"Use square areas to find missing lengths, test for a right angle and interpret a distance in a real situation.",
  success:"I can locate the hypotenuse in any orientation, explain when to subtract and check an answer using a second calculation.",
  codes:"C6.1 / E6.1 · C4.1 / E4.1 · E3.4",
  homework:"Draw a right triangle in an unusual orientation. Give two lengths and solve for the third. Create a second version with a missing leg. Explain how you would test whether a triangular frame is square at one corner.",
  examples,
  notes:[
    ["Hypotenuse","The side opposite a right angle is the longest. Label it c before using ~a^2+b^2=c^2~."],
    ["Leg","If c and a are known, use ~b=\\sqrt{c^2-a^2}~. The hypotenuse must be longer than a."],
    ["Converse","Sort three exact positive lengths. If the shorter two add to more than the longest, a triangle is possible. Equality of the two smaller squares’ sum and the largest square proves a right angle."],
    ["Precision","Use one unit throughout. Keep a root or a squared length exact until the final answer. Length and area use different units."],
    ["Extended · grid","Use ~d^2=(x_2-x_1)^2+(y_2-y_1)^2~. The signs of the changes disappear when squared."]
  ]
});
