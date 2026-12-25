import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-pythagoras";

const leg="pyLeg",test="pyTest",twin="pyTwin",design="s9TileDesign",ratio="s9RatioTile",shared="pyCable";
section("Subtract squares",reader,13,[1,2,3,4],
  "Identify the side opposite the right angle. If its length c and one leg a are known, start from ~a^2+b^2=c^2~. Subtract the known square area. Then take the positive square root.",
  ["A temporary support","A brace is 20 cm long and spans 12 cm horizontally. The squared height is ~20^2-12^2=256~ cm². The vertical height is 16 cm."]);
ask("Missing width","A rectangular tray has length 24 cm and diagonal 25 cm. How wide is it in cm?",leg,[25,24],7,
  "The diagonal is the hypotenuse.","Subtract the two square areas, ~625-576=49~.","The width is ~\\sqrt{49}=7~ cm.");
ask("Select the equation","A right triangle has hypotenuse 26 cm and one leg 10 cm. Which expression gives the other leg in cm?",leg,[26,10],"~\\sqrt{26^2-10^2}~",
  "Work with areas before taking a root.","The missing square area is ~26^2-10^2~.","The length is its positive square root, 24 cm.",["~\\sqrt{26^2+10^2}~","~26-10~","~\\sqrt{26^2-10^2}~","~26^2-10^2~"]);
ask("Is subtraction enough?","A learner says a right triangle of hypotenuse 17 m and leg 8 m has a second leg of 9 m, because 17 − 8 = 9. Give the correct leg length in m.",test,[8,9,17],15,
  "Check whether lengths 8 and 9 even reach around a triangle of longest side 17.","The proposed lengths would form a straight line. Instead calculate ~17^2-8^2=225~.","The other length is 15 m.");
ask("To two decimal places","A right triangle has hypotenuse 14 cm and a leg of 9 cm. Find the other leg in cm to two decimal places.",leg,[14,9],"10.72",
  "Keep all digits while finding the square root.","The squared length is ~196-81=115~ cm².","~\\sqrt{115}=10.7238\\ldots~ cm, so give 10.72 cm.","precision");
section("Check units and possibilities",reader,8,[5,6],
  "Convert lengths into the same unit before squaring. The hypotenuse must be longer than each leg. A proposed leg as long as the hypotenuse leaves zero area for the other square.",
  ["Inspect first","With a proposed hypotenuse of 1.2 m and a leg of 130 cm, compare 120 cm with 130 cm. The proposed triangle is impossible."]);
ask("One unit first","A rectangular cloth has diagonal 1.3 m and width 50 cm. Find its length in cm.",leg,[13,5],120,
  "Use decimetres in the model or centimetres in the calculation.","In cm the difference of squares is ~130^2-50^2=14400~.","The positive root is 120 cm.");
ask("Feasible lengths","A right triangle has a fixed leg of 11 cm. Select every possible hypotenuse length in cm.",leg,[11,11],"12|15|20",
  "The other leg must have a positive square.","If the proposed length is 10 or 11, the remaining area is negative or zero.","Every candidate greater than 11 gives a positive remaining area, so 12, 15 and 20 all work.",["10","11","12","15","20"]);
section("Look for a height",reader,12,[7,8,9],
  "An altitude meets a base at right angles. In an isosceles triangle the altitude from the top vertex also bisects the base, so each smaller triangle uses half the base.",
  ["A symmetrical sail","A triangular sail has two equal edges of 10 m and a base of 12 m. The height divides the base into two lengths of 6 m. The height is ~\\sqrt{100-36}=8~ m."]);
ask("Reach up a wall","A straight strip of length 13 m joins a point on level ground to a vertical wall. Its foot is 5 m from the wall. How high in metres is its upper end?",leg,[13,5],12,
  "The strip forms the longest side.","The height squared is ~13^2-5^2=144~.","The strip reaches a height of 12 m.");
ask("How far from the wall?","A taut cable 37 m long joins the top of a 35 m vertical pole to a point on level ground. How far in metres is that point from the base?",leg,[37,35],12,
  "Here the missing shorter side is horizontal.","The squared horizontal distance is ~1369-1225=144~.","The point is 12 m from the base.");
ask("Fold the pennant","A symmetric triangular pennant has base 30 cm and two equal sides of 17 cm. Find its height in cm.",twin,[15,8,15],8,
  "Folding along the vertical line of symmetry halves the base.","One right triangle has hypotenuse 17 and leg 15, so the height squared is ~289-225=64~.","The height is 8 cm.");
section("Compare two designs",reader,10,[10,11],
  "A rectangle with a fixed diagonal can have different areas. Find each missing side individually. Compare products of lengths to decide which rectangle covers more space.",
  ["An equal diagonal","A rectangle with diagonal 10 and width 6 has height 8. Its area is 48 square units. Swapping the width and height preserves that area."]);
ask("Two tiles in a sample tray","Tiles A and B are rectangles with the same diagonal of 25 cm. Their widths are 7 cm and 15 cm respectively. Give the heights of A and B in cm, in order.",design,[25,7,15,0,0],[24,20],
  "Use the diagonal twice, subtracting a different square each time.","For A the remaining area is ~625-49=576~. For B it is ~625-225=400~.","The heights are 24 cm and 20 cm.","ordered");
ask("Compare the material","Two rectangular tiles have diagonal 25 cm each and widths 7 cm and 15 cm. How many more square centimetres does the wider tile cover?",design,[25,7,15,1,0],132,
  "Find the two heights from the shared diagonal.","Their areas are ~7\\times24=168~ cm² and ~15\\times20=300~ cm².","The wider one covers ~300-168=132~ cm² more.");
section("Find a scale or share a side",reader,11,[12,13],
  "When a ratio fixes the shape, let one part be x. When two right triangles share a leg, carry its squared length into the second equation without rounding.",
  ["One part","If the legs are 3x and 4x, the hypotenuse is 5x because ~9x^2+16x^2=25x^2~ and x is positive. A hypotenuse of 30 makes one part 6."]);
ask("A display in proportion","A rectangular display has width and height in the ratio 5 to 12. The diagonal is 39 cm. Find the shorter side in cm.",ratio,[5,12,39,0],15,
  "Find the diagonal in ratio parts.","The diagonal uses ~\\sqrt{25+144}=13~ parts. One part is ~39/13=3~ cm.","The shorter side is ~5\\times3=15~ cm.");
ask("Share the upright","Two cables of lengths 13 m and 15 m join the same top of a vertical mast to opposite sides of its foot on level ground. The 13 m cable is anchored 5 m from the mast. How far is the other anchor from the mast, in m?",shared,[5,144,9],9,
  "The height of the mast is the shared leg.","The squared height is ~13^2-5^2=144~. The other run squared is ~15^2-144=81~.","The other anchor lies 9 m from the mast.");
section("Exit check",reader,6,[14,15,16],"Check that the answer is a length and substitute it back into the sum of squares.");
ask("Exit · A cut panel","A rectangular panel has a 41 cm diagonal and one edge of 40 cm. Give the other edge in cm.",leg,[41,40],9,
  "Subtract one square from the other.","~41^2-40^2=81~.","The other edge is 9 cm.");
ask("Exit · A symmetric arch","An isosceles triangle has two equal sides of 25 m and a base of 14 m. What is the altitude to that base in metres?",twin,[7,24,7],24,
  "Use a half-base of 7 m.","The squared height is ~625-49=576~.","The height is 24 m.");
ask("Exit · Same proportions","The side lengths of a rectangle are in the ratio 3 to 4. Its diagonal measures 35 m. Find the longer edge in metres.",ratio,[3,4,35,0],28,
  "Work out the diagonal in parts.","Five parts represent 35 m, so each part measures 7 m.","The longer side has four parts, giving 28 m.");
export const shorterSide9Deck=assemble(lowerLessons[176],groups,cards,{model:design,seed:[25,7,15,0,0]},{
  hook:"Two tiles have the same diagonal. Could one cover almost twice the area of the other?",
  objective:"Find an unknown leg, compare rectangles and use a shared height or a ratio to solve a practical problem.",
  success:"I can identify the hypotenuse, subtract squared lengths in the correct order and check whether the result is possible.",
  codes:"9Gg.10 · TWM.01 · TWM.02",
  homework:"Find two different rectangles with diagonal 65 cm and integer side lengths. Compare their perimeters and areas. Explain why a side of 65 cm is impossible.",
  examples,notes:[
    ["Choose the operation","Finding a leg requires subtraction, ~b^2=c^2-a^2~ for hypotenuse c."],
    ["Check feasibility","The remaining square area must be positive."],
    ["Isosceles triangle","The altitude between equal sides bisects the base."],
    ["Ratio","Write the lengths as multiples of the same positive scale factor."],
    ["Shared side","A squared height can be used directly in another square equation."]
  ]
});
