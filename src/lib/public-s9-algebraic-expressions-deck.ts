import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const route="s9WordRoute",mount="s9DisplayMount",solid="s9AlgebraSolid",diag="s9SquareAreas";
const print="A print is x cm high and twice as wide as it is high. A card extends 3 cm on each side and 2 cm above and below the print. ";
section("Build and evaluate an expression",reader,15,[1,2,3,5,7,9,10],
  "Let a letter represent a number or a length. Track the unit and read the operations in order. Brackets group everything affected by a later operation. Draw a diagram to see whether a margin occurs once, twice or all around.",
  ["A square badge","A square design of side x cm has a 1.5 cm margin all round. Each outer side is x + 3 cm. The complete square has area ~(x+3)^2~ cm². Its exposed margin has area ~(x+3)^2-x^2=6x+9~ cm²."]);
ask("A verbal rule","Triple x, add 4, then square the result. Which expression records the instructions?",route,[2,3,4,1,0,0],"(3x + 4)²",
  "What is in the machine immediately before the last step?","After the first two operations the expression is 3x + 4.","The whole expression is squared. This gives ~(3x+4)^2~.",["3x² + 4","3x + 4²","(3x + 4)²"]);
ask("Measure across",print+"Write an expression in x for the width of the card in centimetres, in collected form.",mount,[6,2,3,2,0,0],"2x+6",
  "Include both side margins.","The width of the print is 2x cm. Add 3 cm on each side.","The card width is ~2x+6~ cm.","collected");
ask("Measure vertically",print+"Write an expression for the card height in centimetres.",mount,[6,2,3,2,0,0],"x+4",
  "Use the top and bottom margins.","Add 2 cm at each end of the height.","The card height is ~x+4~ cm.","collected");
ask("Check a print",print+"Find the total card area in square centimetres when x = 6.",mount,[6,2,3,2,0,0],180,
  "Find both outside lengths before multiplying.","The print is 12 cm by 6 cm. The card measures 18 cm by 10 cm.","The card area is 18 × 10 = 180 cm².");
ask("Read an expression","Which set of instructions describes ~5x^2-7~?",route,[3,5,-7,1,1,0],"Square x, multiply by 5, then subtract 7",
  "Check the base of the power.","Only x is squared. Then 5 multiplies the square.","Subtract 7 last. Squaring 5x would instead produce ~25x^2~.",["Square x, multiply by 5, then subtract 7","Multiply x by 5, subtract 7, then square","Square 5x and subtract 7"]);
ask("Use a negative input","Square the input, multiply by 5 and subtract 7. Find the output when the input is −3.",route,[-3,5,-7,1,1,0],38,
  "Put the full negative input inside brackets.","~(-3)^2=9~. Multiplying by 5 gives 45.","The output is 45 − 7 = 38.");
ask("Area of the whole card",print+"Give the card area in square centimetres as an expanded and simplified expression.",mount,[8,2,3,2,0,0],"2x^2+14x+24",
  "Multiply the two outside lengths.","Expand ~(2x+6)(x+4)=2x^2+8x+6x+24~.","Collect terms to give ~2x^2+14x+24~.","collected");
ask("Area on view",print+"Express only the visible border area in square centimetres, in collected form.",mount,[8,2,3,2,0,0],"14x+24",
  "Subtract the area covered by the print.","The outside product is ~2x^2+14x+24~. The print area is ~2x^2~.","The square terms cancel, leaving ~14x+24~.","collected");
ask("Visible card for a taller print",print+"How many square centimetres of card remain visible for x = 8?",mount,[8,2,3,2,0,0],136,
  "Use the difference of two areas or the border expression.","The card is 22 by 12 and the print is 16 by 8.","264 − 128 = 136 cm². The formula 14 × 8 + 24 gives the same value.");
ask("A square photograph","A square photograph of side x cm is centred on a mount leaving 4 cm on all four sides. Which expression gives the full area in square centimetres?",mount,[11,1,4,4,0,0],"(x + 8)²",
  "Trace one edge and include both margins.","The total length in either direction is 4 + x + 4 = x + 8.","The full area is ~(x+8)^2~. Subtracting ~x^2~ would leave only the border.",["(x + 4)²","x² + 16","(x + 8)²"]);

section("Choose equivalent expressions and use powers",reader,20,[11,13,14,16,17,19,20,21,22],
  "Compare the order of the operations. Square a complete length to get the area of a square. Cube a length to get the volume of a cube. A diagonal in a rectangle is the hypotenuse of a right triangle, so its square equals the sum of the squares of the two side lengths.",
  ["A sliding panel","For a rectangular panel with sides x and 3x, the square of the diagonal is ~x^2+(3x)^2=10x^2~. At x = 2 the square is 40. Taking the positive square root gives a diagonal of ~\\sqrt{40}~."]);
ask("Expand the instruction","Double x, subtract 3 and square the result. Write the answer as an expanded expression.",route,[5,2,-3,1,0,0],"4x^2-12x+9",
  "Start with two identical brackets.","~(2x-3)(2x-3)=4x^2-6x-6x+9~.","Combining both cross terms gives ~4x^2-12x+9~.","collected");
ask("Change the order","Square x, double the result and subtract 3. Give the simplified expression.",route,[5,2,-3,1,1,0],"2x^2-3",
  "Square only the initial value.","The first output is ~x^2~. Doubling gives ~2x^2~.","After subtracting 3 the output is ~2x^2-3~.","collected");
ask("Disprove equality","A pupil claims that ~(2x-3)^2~ and ~2x^2-3~ agree for every input. Give their two values at x = 5 in that order.",route,[5,2,-3,1,0,0],[49,47],
  "Reverse the order in the model after checking the first rule.","The first result is (10 − 3)² = 49. The second is 2 × 25 − 3 = 47.","Different outputs for one input disprove the claim.","ordered");
ask("Read a cube","Which rule means ‘add two to x and cube the total’?",route,[4,1,2,2,0,0],"(x + 2)³",
  "Decide whether 2 is inside the cube.","The quantity before cubing is x + 2.","Multiply three copies of x + 2 to get ~(x+2)^3~.",["x³ + 2","x + 2³","(x + 2)³"]);
ask("A cube below zero","Evaluate ~(x+2)^3~ at x = −5.",route,[-5,1,2,2,0,0],-27,
  "Add before cubing.","−5 + 2 = −3.","The product (−3)(−3)(−3) equals −27.");
ask("Write a different rule","Write a collected expression for four times the cube of x increased by 9. The increase happens last.",route,[3,4,9,2,1,0],"4x^3+9",
  "Only x is raised to power 3.","Start with ~x^3~ and multiply by 4.","Increase this by 9 to obtain ~4x^3+9~.","collected");
const screen="A rectangular screen has sides 3x cm and 4x cm, where x is positive. ";
ask("Two side squares",screen+"What is the area in square centimetres of the square drawn on the shorter side?",diag,[6,8,0,0],"9x^2",
  "Square the whole length 3x.","The area is ~(3x)(3x)~.","This simplifies to ~9x^2~.","collected");
ask("Square of the screen diagonal",screen+"Express the square of its diagonal in square centimetres, in simplest form.",diag,[6,8,1,0],"25x^2",
  "Use the two perpendicular side lengths.","The two squares contribute ~9x^2~ and ~16x^2~.","Their sum is ~25x^2~.","collected");
ask("Recover the diagonal",screen+"Give the actual diagonal length in centimetres as a simplified expression.",diag,[6,8,1,1],"5x",
  "Take the positive square root of the sum of squares.","The square of the length is ~25x^2~.","Since x is positive, ~\\sqrt{25x^2}=5x~.","collected");
ask("Check a measurement",screen+"When x = 4, how long is the diagonal in centimetres?",diag,[12,16,0,0],20,
  "The sides are 12 cm and 16 cm.","The square of the diagonal is 144 + 256 = 400.","The positive square root of 400 is 20. This agrees with 5x.");
ask("Surface of a cube","A closed cube has edge x cm. Write its total surface area in square centimetres as an expression.",solid,[1,4,30,24,0],"6x^2",
  "Rotate the model to count the matching faces.","Each square face has area ~x^2~. There are six faces.","Their total is ~6x^2~ square centimetres.","collected");
ask("Inside the cube","A solid cube has edge x cm. Write the expression for its volume in cubic centimetres.",solid,[1,6,40,25,0],"x^3",
  "A layer has area x squared. How deep is the cube?","Multiply x times x times x.","This gives ~x^3~ cubic centimetres. Six faces are relevant to the surface area.","collected");

section("Check a root and model a composite shape",reader,19,[23,25,27,29,31,32,33,34],
  "A square root asks for a non-negative number whose square is the given input. A real cube root can be negative. For a composite solid, name the smaller parts, decide which lengths or areas are shared and state the unit of the final expression.",
  ["Reverse a cube","Take the cube root of 8x + 1 at x = −1/4. The input to the root is −1. The output is −1 because (−1)³ = −1. Putting the root around only 8 would give a different rule."]);
ask("The reach of a root","Which instruction gives ~\\sqrt{3x+4}~ for non-negative x?",route,[7,3,4,3,0,0],"Triple x, add 4 and take the square root",
  "The bar of the root covers the complete sum.","The input to the root is 3x + 4.","Multiply by 3 and add 4 before taking the root.",["Triple x, add 4 and take the square root","Take the square root of x, triple it and add 4","Triple x, take the square root and then add 4"]);
ask("Test the root rule","Evaluate ~\\sqrt{3x+4}~ at x = 7.",route,[7,3,4,3,0,0],5,
  "Start with the expression under the root.","3 × 7 + 4 = 25.","The principal square root is 5 because 5² = 25.");
ask("Choose the input","A machine outputs ~\\sqrt{3x+4}~. Which input gives output 8?",route,[15,3,4,3,0,0],20,
  "Undo the square root by squaring the required output.","The input to the root must be 64. Hence 3x = 60.","The required x is 20. Checking gives the square root of 64.");
ask("A boundary case","For x = −2, which statement describes ~\\sqrt{3x+4}~ over the real numbers?",route,[-2,3,4,3,0,0],"There is no real output",
  "Try squaring any real number. Can its square be negative?","The expression inside the root is −6 + 4 = −2.","A real square cannot be negative, so no real value exists.",["The answer is −2","There is no real output","The answer is 2"]);
ask("Cube root of a group","Which expression takes the cube root after adding 5 to twice x?",route,[11,2,5,4,0,0],"Cube root of (2x + 5)",
  "Build the full quantity that is to be rooted.","Doubling and adding 5 gives 2x + 5.","The final result is ~\\sqrt[3]{2x+5}~.",["Twice the cube root of x, plus 5","Cube root of (2x + 5)","Cube of (2x + 5)"]);
ask("A negative cube root","Find ~\\sqrt[3]{2x+5}~ when x = −16.",route,[-16,2,5,4,0,0],-3,
  "Include the sign of the input.","2 × (−16) + 5 = −27.","The real cube root is −3. Check by cubing −3.");
ask("A square window","A square window has side x cm, with x positive. Give the square of its diagonal in square centimetres as a simplified expression.",diag,[7,7,0,0],"2x^2",
  "The diagonal forms a right triangle with two sides of the square.","The sum of squares is ~x^2+x^2~.","This is ~2x^2~. The diagonal itself has length ~\\sqrt{2x^2}~.","collected");
ask("An exact diagonal check","A rectangle measures 8 cm by 15 cm. Find the diagonal in centimetres and verify it by squaring.",diag,[8,15,0,0],17,
  "Sum the two squared sides.","64 + 225 = 289.","The positive square root is 17. Check that 17² = 289.");
ask("A prism with a roof","A prism of length 3x cm has an end made from a rectangle 2x cm wide and x cm high with a triangle of base 2x cm and height x cm on top. Give its volume in cubic centimetres as one term.",solid,[2,3,30,20,0],"9x^3",
  "Look along the length and combine two end areas.","The rectangle gives ~2x^2~ and the triangle gives ~\\frac12(2x)x=x^2~. The combined end area is ~3x^2~.","Multiply by 3x to get ~9x^3~ cubic centimetres.","collected");
ask("Edges shared by two faces","A regular octahedron has eight triangular faces and edge length x cm. Give an expression for the total length in centimetres of all its distinct edges.",solid,[3,5,30,20,0],"12x",
  "Count triangle edges, then remove the double counting.","The 8 × 3 = 24 face edges count each solid edge twice.","There are 12 distinct edges, so the total length is 12x cm.","collected");
ask("A wire model","A regular octahedron is built with one piece of wire along each edge. Each piece is 7 cm long. How many centimetres of wire are used with no waste?",solid,[3,7,20,24,0],84,
  "Count the edges in the two halves and around the middle.","There are four edges round the middle, four to the top and four to the bottom.","12 × 7 = 84 cm.");
ask("Change two margins","A photo measures x cm by 3x cm. The mount adds 1 cm on each left and right side and 4 cm above and below. The height of the photo is x cm. Give the visible area of the mount in square centimetres in collected form.",mount,[5,3,1,4,0,0],"26x+16",
  "Use outside area minus photo area.","Expand ~(3x+2)(x+8)=3x^2+26x+16~.","Subtract the photo area ~3x^2~ to leave ~26x+16~.","collected");

section("Exit check",reader,6,[35,36,37],
  "Name the quantity being measured, keep grouped operations together and check the result in the correct units.");
ask("Exit · Read the order","Add 3 to x and square the result. Find the output at x = −7.",route,[-7,1,3,1,0,0],16,
  "The input of the square is x + 3.","−7 + 3 = −4.","Squaring the whole result gives 16.");
ask("Exit · A model house","An end face of a prism has area ~3x^2~ cm² and its length is 3x cm. When x = 4, find its volume in cubic centimetres.",solid,[2,4,30,20,0],576,
  "Calculate both the end area and the length.","The end area is 3 × 16 = 48 cm² and the length is 12 cm.","The volume is 48 × 12 = 576 cm³.");
ask("Exit · Find the outer area","A square photo of side x cm has a 2 cm border on every side. Give the full card area in square centimetres as a collected expression.",mount,[9,1,2,2,0,0],"x^2+8x+16",
  "Count the margin twice in each direction.","The side length becomes x + 4, so the area is ~(x+4)^2~.","Expanding gives ~x^2+8x+16~. The photo is included.","collected");
export const modelWords9Deck=assemble(lowerLessons[217],groups,cards,{model:mount,seed:[6,2,3,2,0,0]},{
  hook:"The same photograph can be described by its height, the area of its card or the exposed border. What changes in the algebra?",
  objective:"Translate between situations, words and expressions involving brackets, squares, cubes and roots.",
  success:"I can explain which quantity an operation acts on and check my expression with numbers, diagrams and units.",
  codes:"9Ae.03",
  homework:"Design a mount for a rectangular print whose width is four times its height. Choose two different margin sizes. Write expressions for the card and the visible area. Check both with a numerical example. Write two machine rules whose answers differ because of the position of a square root.",
  examples,notes:[
    ["Define","Say what the variable measures and give its unit."],
    ["Group","Use brackets to show what is squared, cubed or rooted."],
    ["Margins","Include both margins on each dimension before multiplying."],
    ["Dimensions","Length, area and volume use linear, square and cubic units."],
    ["Check","Substitute one value and compare with a separate calculation on the diagram."]
  ]
});
