import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-formulae";

const undo="s9UndoFormula",sheet="s9SheetScore",outline="s9FormulaOutline",blocks="s9BuildCubes";
const solid="s9AlgebraSolid",prism="s9LayerPrism",tube="s9BoredCylinder",right="s9SquareAreas";
const score="A workshop assigns a sample the score ~S=m/t^2~, using its mass m in grams and positive thickness t in millimetres. ";
const only=" Enter only the expression on the right. Use / for division and brackets around a sum or difference.";
section("Reverse a formula",reader,8,[1,3,7,8],
  "The subject is the variable written alone on one side of the equals sign. To change it, undo the operations in reverse order, applying each step to both sides. A positive length requires the positive square root. A real cube root has just one real value.",
  ["Reverse two steps","If ~y=4x^2+3~ and x is positive, subtract 3, divide by 4 and take the positive square root. Thus ~x=\\sqrt{(y-3)/4}~. With y = 39 the value is x = 3, and 4 × 9 + 3 = 39."]);
ask("Name the subject","In the cube volume formula ~V=s^3~, which symbol is the subject?",solid,[1,5,30,22,0],"V",
  "Look for the variable that is alone.","V is isolated on the left.","V is the subject. The length s is cubed.",["V","s","3"]);
ask("Recover an edge","A cube has volume 125 cm³. Find its edge length in centimetres.",solid,[1,5,40,25,0],5,
  "The three equal factors are the edges.","Undo the cube with a cube root.","5 × 5 × 5 = 125, so the edge is 5 cm.");
ask("Choose the positive root","A cube of edge s has surface area ~A=6s^2~. Which rule recovers the edge?",solid,[1,4,30,24,0],"Square root of (A/6)",
  "Divide first to get the area of one face.","~s^2=A/6~. The quantity s is a positive length.","Take the positive square root to get ~s=\\sqrt{A/6}~.",["Square root of A, then divide by 6","Square root of (A/6)","Cube root of A"]);
ask("Check a surface measurement","A closed cube has surface area 486 cm². Find its edge in centimetres.",solid,[1,9,20,20,0],9,
  "Find the area of one of the six faces.","486 ÷ 6 = 81 cm² per face.","The positive square root is 9 cm. Check 6 × 9² = 486.");
ask("Which inverse comes first?","To make x the subject of ~y=7x^3-9~, which operation should be applied to both sides first?",undo,[2,7,-9,3,0,0],"Add 9",
  "Look at the last step in the forward calculation.","The last operation subtracts 9, so adding 9 reverses it.","This gives ~y+9=7x^3~. Next divide by 7 and take the cube root.",["Take the cube root","Divide by 7","Add 9"]);
ask("Read a rule backwards","Use ~y=7x^3-9~ to find y when x = −2.",undo,[-2,7,-9,3,0,0],-65,
  "Cube the signed input first.","(−2)³ = −8. Multiplication by 7 gives −56.","Subtracting 9 gives −65.");
ask("Return to the input","In ~y=7x^3-9~, find x when y = −65.",undo,[-2,7,-9,3,1,0],-2,
  "Add 9 to the output, then divide by 7.","~x^3=(-65+9)/7=-8~.","The cube root is −2. Cubing −2 returns −8.");
ask("A thickness score",score+"Find S for a sample with m = 12 and t = 0.4.",sheet,[12,4,1,0],75,
  "Square the thickness before dividing.","0.4² = 0.16.","12 ÷ 0.16 = 75. Check that 75 × 0.16 = 12.");

section("Change the subject and check a solid",reader,11,[11,13,15,17,20],
  "Keep a grouped quantity together until its outside operation has been reversed. For convex polyhedra, the numbers of vertices V, edges E and faces F satisfy ~V-E+F=2~. Rearranging this relationship lets you predict a missing count before turning the model.",
  ["Find the edges","From V − E + F = 2 add E to both sides and subtract 2 to get E = V + F − 2. A tetrahedron has four vertices and four faces, giving 4 + 4 − 2 = 6 edges."]);
ask("Remove an addition","Make x the subject of ~y=x+11~."+only,undo,[4,1,11,1,1,0],"y-11",
  "Use subtraction on each side.","Subtract 11 from y and from x + 11.","The result is ~x=y-11~.","collected");
ask("Undo a subtraction","Make x the subject of ~y=x-8~."+only,undo,[2,1,-8,1,1,0],"y+8",
  "What reverses subtracting 8?","Add 8 to both sides.","This leaves ~x=y+8~.","collected");
ask("Reverse a multiplier","Make x the subject of ~y=9x~."+only,undo,[3,9,0,1,1,0],"y/9",
  "Use the same division on each side.","Dividing by 9 gives y/9 = x.","Hence ~x=y/9~.","reduced");
ask("Reverse a quotient","Make y the subject of ~x=y/6~."+only,undo,[3,6,0,1,0,0],"6x",
  "Undo division by 6.","Multiply both sides by 6.","The result is ~y=6x~.","collected");
ask("Two operations","Make x the subject of ~y=4x+7~."+only,undo,[3,4,7,1,1,0],"(y-7)/4",
  "Remove the added 7 before dividing.","~y-7=4x~.","Dividing the entire difference by 4 gives ~x=(y-7)/4~.","reduced");
ask("A negative offset","Make x the subject of ~y=5x-12~."+only,undo,[3,5,-12,1,1,0],"(y+12)/5",
  "Undo the last operation first.","Add 12 to give ~y+12=5x~.","Divide by 5 to obtain ~x=(y+12)/5~.","reduced");
ask("Start with brackets","Make x the subject of ~y=3(x+4)~. Use one simplified fraction."+only,undo,[3,3,12,1,1,0],"(y-12)/3",
  "Expand the product before isolating x, or divide first.","~y=3x+12~ gives ~3x=y-12~.","In a single fraction, ~x=(y-12)/3~. Dividing first gives the equivalent y/3 − 4.","reduced");
ask("A bar over a difference","Make x the subject of ~y=(x-3)/7~. Give a collected expression."+only,undo,[2,7,3,1,0,0],"7y+3",
  "Remove the denominator first.","Multiply by 7 to obtain ~7y=x-3~.","Add 3 to get ~x=7y+3~.","collected");
const euler="For a convex polyhedron, V − E + F = 2. ";
ask("Make V the subject",euler+"Give the expression for V using lower-case e for edges and f for faces.",solid,[3,4,30,22,0],"2+e-f",
  "Move both the edge and face terms.","Add E and subtract F on both sides.","The formula is V = 2 + E − F.","collected");
ask("Count octahedron edges",euler+"A regular octahedron has 6 vertices and 8 faces. How many edges are there?",solid,[3,4,30,22,0],12,
  "Isolate E or count the edges of all faces and halve.","E = V + F − 2.","6 + 8 − 2 = 12 edges, also 8 × 3 ÷ 2.");
ask("Count a prism’s faces",euler+"A prism with a pentagonal end has 10 vertices and 15 edges. Find F.",solid,[2,3,25,26,0],7,
  "Use F = 2 − V + E.","2 − 10 + 15 = 7.","There are two pentagonal ends and five rectangular sides, confirming seven faces.");
ask("Audit a model",euler+"A proposed convex solid has 8 vertices, 11 edges and 6 faces. What number of edges would be consistent with the stated numbers of vertices and faces?",solid,[1,4,30,25,0],12,
  "Check whether the proposed counts give 2.","8 − 11 + 6 = 3. One more edge would reduce this by 1.","E = 8 + 6 − 2 = 12. A cube is one example with these counts.");

section("Recover dimensions from volume",reader,10,[21,23,27],
  "For a prism, multiply the cross-sectional area by the length. For a cylinder the section is a disc of area ~\\pi r^2~. Isolate the quantity containing the required letter before undoing a power. Keep π exact where possible.",
  ["Recover a cylinder height","If the volume is ~72\\pi~ cm³ and the radius is 3 cm, the base area is ~9\\pi~ cm². The height is ~72\\pi/(9\\pi)=8~ cm. The units confirm that volume divided by area gives length."]);
ask("Write a prism length","A prism of volume v and constant section area a has length l. Make l the subject of ~v=al~ for a positive."+only,prism,[6,4,5,2,100,30,0],"v/a",
  "The area multiplies the length.","Divide both sides by a, which is non-zero.","The length is ~l=v/a~.","reduced");
ask("Measure the end","A triangular prism has volume 270 cm³ and length 15 cm. Find its end area in square centimetres.",prism,[6,6,15,2,100,20,0],18,
  "Use the volume of every equal layer.","Divide the total volume by the prism length.","270 ÷ 15 = 18 cm². A right triangle with legs 6 cm and 6 cm has this area.");
ask("Recover a perpendicular height","A triangular prism has length 15 cm and volume 270 cm³. Its triangular end has base 9 cm. Find the perpendicular height of this triangle in centimetres.",prism,[9,4,15,2,100,25,0],4,
  "Find the end area before using the triangle formula.","The area is 270 ÷ 15 = 18 cm². It equals half of 9 times the height.","Double 18 and divide by 9 to obtain 4 cm.");
const cylinder="A solid cylinder has volume ~V=\\pi r^2h~, radius r and height h. ";
ask("Circular base",cylinder+"For r = 5 cm and h = 8 cm, find the number multiplying π in the volume in cubic centimetres.",tube,[5,8,0,100,30,0],200,
  "The radius is squared. The height is used once.","Substitution gives ~\\pi\\times25\\times8~.","The volume is ~200\\pi~ cm³, so the coefficient is 200.");
ask("Isolate the height",cylinder+"Which formula gives h?",tube,[4,6,0,100,40,0],"V divided by (πr²)",
  "Treat the complete base area as one multiplier.","Divide V by the area ~\\pi r^2~.","The height is ~h=V/(\\pi r^2)~.",["V divided by (πr²)","V divided by (2πr)","Square root of (V/πr)"]);
ask("Depth of a container",cylinder+"For volume ~432\\pi~ cm³ and radius 6 cm, find h in centimetres.",tube,[6,12,0,100,30,0],12,
  "Cancel π after dividing by the area.","~h=432\\pi/(36\\pi)~.","The result is 432 ÷ 36 = 12 cm.");
ask("Isolate the radius",cylinder+"Which procedure finds r from positive V and h?",tube,[3,10,0,100,20,0],"Divide by πh and take the positive square root",
  "Find the square of the radius first.","Dividing by ~\\pi h~ leaves ~r^2~.","The radius is ~\\sqrt{V/(\\pi h)}~ because a length is positive.",["Divide by πh and take the positive square root","Divide by π and then multiply by h","Take the cube root of V"]);
ask("Radius or diameter?",cylinder+"For volume ~405\\pi~ cm³ and height 5 cm, find the diameter in centimetres.",tube,[9,5,0,100,35,0],18,
  "Calculate the radius and then read the question again.","The radius squared is 405 ÷ 5 = 81 cm², so the radius is 9 cm.","The diameter is twice the radius, giving 18 cm.");
ask("Recover mass",score+"For S = 80 and t = 0.5, find the mass in grams.",sheet,[20,5,2,0],20,
  "Multiply both sides by the square of the thickness.","~m=St^2=80\\times0.25~.","The mass is 20 g. Dividing 20 by 0.25 restores 80.");

section("Undo powers and choose valid roots",reader,10,[30,34,36,39],
  "When an unrestricted real number is squared, two different inputs can give the same positive output. Include both signs if both are allowed. A cube keeps the sign of its input. In geometry check all length restrictions after reversing the operations.",
  ["Two inputs or one?","The equation ~3x^2-2=46~ gives ~x^2=16~, so the real inputs are 4 and −4. If x measures a length in centimetres, only 4 cm is possible."]);
ask("Two real inputs","Find both real values of x when ~5x^2+4=84~. Give them in either order.",undo,[4,5,4,2,1,0],[-4,4],
  "Subtract 4, then divide by 5.","The equation gives ~x^2=16~.","Both −4 and 4 have square 16 and satisfy the equation.");
ask("A zero output after division","How many distinct real values of x solve ~7x^2-6=-6~?",undo,[0,7,-6,2,1,0],1,
  "Undo the subtraction before taking roots.","Adding 6 and dividing by 7 gives ~x^2=0~.","Only x = 0 works. Positive and negative zero represent the same number.");
ask("A shifted square","A positive length x satisfies ~4x^2-5=191~. Find x.",undo,[7,4,-5,2,1,0],7,
  "Add 5 and divide by 4.","This gives ~x^2=49~.","Only the positive solution 7 can be a length.");
ask("Reverse a cubic formula","Which expression gives x when ~y=2x^3+5~?",undo,[3,2,5,3,1,0],"Cube root of ((y − 5)/2)",
  "Reverse addition, multiplication and cubing in that order.","Subtract 5 and divide the whole result by 2.","Take the cube root of ~(y-5)/2~.",["Cube root of ((y − 5)/2)","Cube root of (y − 5), then divide by 2","Square root of ((y − 5)/2)"]);
ask("A negative answer","Find x when ~y=2x^3+5~ and y = −49.",undo,[-3,2,5,3,1,0],-3,
  "Do not discard a negative cube root.","~x^3=(-49-5)/2=-27~.","The real cube root is −3. Substitution gives 2 × (−27) + 5 = −49.");
ask("Which values work?","A formula gives ~y=2x^2+11~ for real x. What is the smallest possible value of y?",undo,[0,2,11,2,0,0],11,
  "Can a real square be below zero?","The term ~2x^2~ is always non-negative and equals zero at x = 0.","The minimum y is 11. A smaller y would require a negative square.");
ask("Undo Pythagoras","A right triangle has legs a and b and hypotenuse c. Which rule gives the positive length b?",right,[9,12,1,0],"Square root of (c² − a²)",
  "Start with ~a^2+b^2=c^2~.","Subtract ~a^2~ and take the positive root.","Thus ~b=\\sqrt{c^2-a^2}~. The hypotenuse must exceed a.",["Square root of (c² − a²)","c − a","Square root of (a² + c²)"]);
ask("Repair a diagonal","A right triangle has hypotenuse 17 cm and one leg of 8 cm. Find the other leg in centimetres.",right,[8,15,1,0],15,
  "Subtract the area of the known smaller square from the largest one.","The unknown square has area 17² − 8² = 289 − 64 = 225 cm².","Its positive side is 15 cm.");
ask("Check a proposed triangle","A right triangle is said to have one leg 13 cm and hypotenuse 12 cm. What does the rearranged formula show?",right,[5,12,1,1],"No real length is possible",
  "Use the proposed hypotenuse first when subtracting squares.","The other leg would have square 12² − 13² = −25.","A real length cannot have negative square. The 5, 12, 13 example in the model uses 13 as the hypotenuse.",["The other leg is 5 cm","The other leg is 1 cm","No real length is possible"]);
ask("Recover thickness",score+"Find t in millimetres when S = 144 and m = 36.",sheet,[36,5,3,0],0.5,
  "Multiply by the square of t, then divide by S.","~t^2=m/S=36/144=1/4~.","Taking the positive square root gives 0.5 mm.");

const trap="A trapezium with parallel lengths a and b, perpendicular height h and area A satisfies ~A=\\frac12(a+b)h~. ";
const track="A stadium shape has a rectangular middle of length L and width 2r, with a semicircle of radius r on each short end. ";
section("Find lengths from area",reader,8,[42,44,47],
  "Identify the part containing the unknown. Multiplying an equation by 2 can remove a factor of one half. In a composite shape, subtract any known area before dividing by a known length. Two matching semicircles give one full disc.",
  ["Find a straight section","A stadium has area ~100+25\\pi~ m² and radius 5 m. Its two curved ends occupy ~25\\pi~ m², leaving 100 m² in the rectangle. Divide by its 10 m width to get a straight length of 10 m."]);
ask("Isolate h",trap+"Which rule gives h for positive a and b?",outline,[1,16,8,6,0,0],"2A divided by (a + b)",
  "Start by doubling A.","~2A=(a+b)h~.","Divide by the entire sum a + b to get ~h=2A/(a+b)~.",["2A divided by (a + b)","A divided by 2(a + b)","2A divided by a, then add b"]);
ask("Use the mean width",trap+"When A is 108 cm², a is 16 cm and b is 8 cm, find h in centimetres.",outline,[1,16,8,9,0,0],9,
  "Calculate the mean of the parallel lengths first.","Their mean is 12 cm. The area equals 12 times the height.","108 ÷ 12 = 9 cm.");
ask("Recover a parallel side",trap+"When A is 96 cm², a is 11 cm and h is 8 cm, find b in centimetres.",outline,[1,11,13,8,0,0],13,
  "Undo the half, divide by h and remove a.","The sum of a and b is 2 × 96 ÷ 8 = 24 cm.","Subtracting 11 cm gives b = 13 cm.");
ask("Build the stadium area",track+"Which expression gives its full area?",outline,[2,15,4,1,0,0],"2rL + πr²",
  "Count the rectangular and circular parts separately.","The rectangle has area 2rL. The curved ends form a disc of area ~\\pi r^2~.","The two areas add to ~2rL+\\pi r^2~.",["2rL + πr²","rL + 2πr²","2L + 2πr"]);
ask("Straight side from area",track+"For positive r, which formula gives L from the area A?",outline,[2,15,4,1,1,0],"(A − πr²) divided by 2r",
  "What remains when the two semicircles are removed?","Subtract the circle area to get ~A-\\pi r^2=2rL~.","Divide this difference by the width 2r.",["(A − πr²) divided by 2r","A divided by 2r, then subtract πr²","(A − 2πr) divided by 2"]);
ask("A park border",track+"The area is ~144+16\\pi~ m² and r = 4 m. Find L in metres.",outline,[2,18,4,1,0,0],18,
  "Remove the area due to the curved ends.","The middle area is 144 m² and the width is 8 m.","L = 144 ÷ 8 = 18 m.");
ask("Perimeter instead",track+"Which formula gives r from perimeter P and straight length L?",outline,[2,12,5,1,1,0],"(P − 2L) divided by 2π",
  "Count the straight lengths twice and include one full circumference.","~P=2L+2\\pi r~. Subtract 2L.","Dividing by ~2\\pi~ gives ~r=(P-2L)/(2\\pi)~.",["(P − 2L) divided by 2π","(P − L) divided by π","P divided by 2L"]);
ask("Use a boundary measurement",track+"The perimeter is ~40+12\\pi~ m and L = 20 m. Find r in metres.",outline,[2,20,6,1,0,0],6,
  "Subtract both straight sections.","The combined arc length is ~12\\pi~ m, so ~2\\pi r=12\\pi~.","Divide by ~2\\pi~ to get r = 6 m.");

const hex="A regular hexagon has side s cm. Join the centre to all six vertices. ";
section("Combine cubes and prove an area rule",reader,8,[50,51,54,55],
  "Use smaller, familiar shapes to build a formula. For a regular hexagon the six central triangles are equilateral. A second dissection into a rectangle and two triangles gives a check on the same rule. Record units and preserve exact roots.",
  ["Scaling a cube","A cube made of four blocks along each edge has 4³ = 64 blocks. If a small edge is 2 cm, the whole edge is 8 cm. Check the volume in two ways, 8³ = 512 and 64 × 2³ = 512 cubic centimetres."]);
ask("Inside a larger cube","A large cube consists of three small cubes along each edge with no gaps. How many small cubes, including hidden ones, are used?",blocks,[3,2,0,30,0],27,
  "Count a single layer and the number of layers.","Each layer contains 3 × 3 = 9 cubes. There are 3 layers.","There are 27 cubes, including one that is hidden in the centre.");
ask("Total volume from one edge","A cube consists of three small cubes along each edge. Every small cube has edge x cm. Give a simplified expression for the total volume in cubic centimetres.",blocks,[3,2,0,30,0],"27x^3",
  "Either cube the overall edge or sum 27 small volumes.","The overall edge is 3x cm, so the volume is ~(3x)^3~.","The volume is ~27x^3~ cubic centimetres.","collected");
ask("Recover the small edge","A cube made of 27 identical cubes in three equal layers has volume 1728 cm³. Find one small edge in centimetres.",blocks,[3,4,0,30,0],4,
  "Find the volume of a single small cube first.","1728 ÷ 27 = 64 cm³. Its cube root is 4.","The small edge is 4 cm. Alternatively, the large edge is 12 cm and 12 ÷ 3 = 4.");
ask("Find the triangular height",hex+"Drop a perpendicular from the centre to one side. What is the square of this perpendicular length?",outline,[3,8,1,1,0,0],"3s²/4",
  "The perpendicular bisects the base of one equilateral triangle.","The hypotenuse is s, and the shorter leg along the side is s/2.","By Pythagoras the square of the height is ~s^2-(s/2)^2=3s^2/4~.",["s²/2","3s²/4","s²/4"]);
ask("A triangle with side 8",hex+"When s = 8, the perpendicular height of one triangle is ~k\\sqrt3~ cm. Find k.",outline,[3,8,1,1,1,0],4,
  "Use the right triangle with hypotenuse 8 and shorter leg 4.","The height squared is 64 − 16 = 48.","The positive root is ~4\\sqrt3~, so k = 4.");
ask("One of six areas",hex+"For s = 8, write the area of one central triangle as ~k\\sqrt3~ cm². Enter k.",outline,[3,8,1,1,1,0],16,
  "Use half the base times the altitude.","The triangle has base 8 cm and height ~4\\sqrt3~ cm.","The area is ~\\frac12\\times8\\times4\\sqrt3=16\\sqrt3~ cm², so k = 16.");
ask("Sum the six triangles",hex+"Which expression gives the area of the whole hexagon?",outline,[3,8,1,1,1,0],"3√3 s²/2",
  "Multiply the area of one equilateral triangle by 6.","One area is ~\\frac12 s\\times\\frac{\\sqrt3}{2}s=\\frac{\\sqrt3}{4}s^2~.","Multiplying by six gives ~A=\\frac{3\\sqrt3}{2}s^2~.",["3√3 s²/2","√3 s²/4","3√3 s/2"]);
ask("Invert the hexagon rule",hex+"The area is ~54\\sqrt3~ cm². Find s.",outline,[3,6,1,1,1,0],6,
  "Cancel the common square root of 3 before taking another root.","~3s^2/2=54~, so ~s^2=36~.","The positive side length is 6 cm.");
ask("A second proof",hex+"Set the top and bottom sides horizontal. The middle rectangle has width s and height ~s\\sqrt3~. The two side triangles together have what fraction of the rectangle’s area?",outline,[3,10,1,1,2,0],"1/2",
  "Each side triangle has vertical base equal to the height of the rectangle and horizontal height s/2.","The triangles together have area ~2\\times\\frac12\\times s\\sqrt3\\times(s/2)=s^2\\sqrt3/2~.","This is half the rectangle’s area. Adding the rectangle gives ~3s^2\\sqrt3/2~, verifying the six-triangle rule.","reduced");

section("Exit check",reader,5,[57,58,59],
  "Reverse the operations and check each recovered value in the original formula.");
ask("Exit · One fraction","If ~y=8x-3~, make x the subject. Give the right-hand side as a single fraction.",undo,[2,8,-3,1,1,0],"(y+3)/8",
  "Remove the subtraction before the multiplier.","Add 3 to get ~y+3=8x~.","Divide both sides by 8, giving ~x=(y+3)/8~.","reduced");
ask("Exit · A positive measure",score+"For m = 16 and S = 100 find t in millimetres.",sheet,[16,4,3,0],0.4,
  "Isolate the square of the thickness.","~t^2=16/100=0.16~.","The positive root is 0.4 mm.");
ask("Exit · Undo a cube","Eight identical cubes form one larger cube of volume 1000 cm³, two along each edge. Find the edge of one small cube in centimetres.",blocks,[2,5,0,30,0],5,
  "Find the full side before dividing by two.","The cube root of 1000 is 10.","The small edge is 5 cm. Check 8 × 125 = 1000.");
export const reverse9Deck=assemble(lowerLessons[218],groups,cards,{model:undo,seed:[4,5,4,2,0,0]},{
  hook:"Two different inputs may give the same output. Which information lets you recover the original value?",
  objective:"Write and rearrange formulae using inverse operations, including squares and cubes, and interpret the result.",
  success:"I can isolate a subject, decide which roots are valid and verify formulae by substitution or an independent geometric argument.",
  codes:"9Ae.04",
  homework:"Create a formula with two operations and a power. Tell a partner how to reverse it, including any sign restriction. Then select one solid and one flat shape. Derive a missing length in each, give the exact units and check by substitution.",
  examples,notes:[
    ["Subject","Isolate the required letter on one side of the equals sign."],
    ["Inverse","Undo the final operation first and keep whole expressions together."],
    ["Square","A positive square has two possible real inputs. Check restrictions."],
    ["Cube","A real cube root is unique and retains the sign."],
    ["Test","Substitute into the original relationship and check the unit."]
  ]
});
