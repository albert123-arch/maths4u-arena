import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-equations-limits";

const clear="s9ClearDenominator",rim="s9SpokeRing",side="s8MatchSides",area="s9FormulaOutline",power="s9UndoFormula";
const balance=(a:number,b:number,c:number,d:number,k:number,x=1)=>[x,a,b,c,d,k,0,0];
const solve=" Find x. Check that the original denominator is non-zero.";
section("Keep both sides equal",reader,14,[1,2,4,6,8,9],
  "An equation says two expressions have the same value. Apply the same reversible operation to both sides. Before multiplying by an expression containing x, rule out any value that makes a denominator zero. Check every proposed answer in the original equation.",
  ["Reverse or multiply?","For ~18/(x+4)=3~, exclude ~x=-4~. Multiply both sides by ~x+4~ to get ~18=3(x+4)~. Divide by 3, then subtract 4. At x = 2 the original fraction is 18/6 = 3."]);
ask("Preserve equality","A balance shows ~4x-7=13~. Which operation removes the constant on the left in one step?",clear,balance(4,-7,0,1,13),"Add 7 to both sides",
  "Undo the subtraction.","Add 7 to each expression to obtain 4x = 20.","The new equation is equivalent to the first and gives x = 5.",["Subtract 7 from both sides","Add 7 to both sides","Add 7 only to the left"]);
ask("Two possible inputs","A square number machine outputs 81 when it receives x. Give both real solutions of ~x^2=81~.",power,[3,1,0,2,1,0],[-9,9],
  "Which two opposite numbers have the same square?","The positive square root is 9.","Both 9 × 9 and (−9) × (−9) give 81.");
ask("A shift before division","Solve ~\\frac{3x+8}{4}=11~ by undoing the final operation first.",clear,balance(3,8,0,4,11),12,
  "Restore the whole numerator.","Multiply through by 4 to obtain 3x + 8 = 44.","3x = 36, so x = 12. Check 44/4 = 11.");
ask("Exchange the roles","~\\frac{48}{x}=6~."+solve,clear,balance(0,48,1,0,6),8,
  "The unknown is the divisor.","For x ≠ 0, multiplication by x gives 48 = 6x.","Divide by 6. The answer 8 gives 48/8 = 6.");
ask("Group a difference","~\\frac{54}{x-2}=9~."+solve,clear,balance(0,54,1,-2,9),8,
  "Find the whole divisor first.","The divisor must equal 54/9 = 6.","x − 2 = 6 gives x = 8. This differs from the forbidden value 2.");
ask("Find the exception","Which x must be excluded before solving ~\\frac{5x+1}{3x+12}=2~?",clear,balance(5,1,3,12,2),-4,
  "Focus on the bottom expression.","Set 3x + 12 equal to zero.","3x = −12 gives x = −4. An undefined expression cannot equal 2.");
ask("Two changing expressions","~\\frac{5x+2}{x+4}=3~."+solve,clear,balance(5,2,1,4,3),5,
  "Multiply 3 by the entire denominator.","5x + 2 = 3x + 12, so 2x = 10.","x = 5 gives 27/9 = 3 and the denominator is non-zero.");
ask("A negative divisor","~\\frac{24}{2x+4}=-3~."+solve,clear,balance(0,24,2,4,-3),-6,
  "A positive numerator needs a negative divisor here.","2x + 4 = 24 ÷ (−3) = −8.","Thus x = −6 and the divisor is −8.");
ask("A radial sculpture","A circular light has n evenly spaced spokes. The equation ~864/n=24~ divides the total wire length in cm by the number of identical spokes. Explain what 24 means. Give n and the angle between neighbouring spokes in degrees, in that order.",rim,[12,24,0,0],[36,10],
  "The quotient measures one spoke.","Each spoke uses 24 cm, so 24n = 864 and n = 36.","A full turn has 360°. The angle between neighbours is 360° ÷ 36 = 10°.","ordered");

section("Clear the denominator",reader,18,[10,13,15,16,17,19,21],
  "Keep brackets around a complete divisor. Check the restriction, clear the fraction, collect terms and verify your answer. A zero denominator can cause a false solution even when the expanded equation looks correct.",
  ["Test a tempting answer","Solving ~(2x-6)/(x-3)=5~ by multiplication gives ~2x-6=5x-15~ and x = 3. But the original denominator is then zero. For every other x the left side is 2, so there is no solution."]);
ask("One division","~\\frac{77}{x}=7~."+solve,clear,balance(0,77,1,0,7),11,
  "Clear x before dividing.","77 = 7x for non-zero x.","x = 11 makes the fraction equal to 7.");
ask("A sum beneath the bar","~\\frac{63}{x+5}=7~."+solve,clear,balance(0,63,1,5,7),4,
  "Find what divides 63 to give 7.","The divisor is 9.","x + 5 = 9 gives x = 4 and 63/9 = 7.");
ask("An unknown multiple","~\\frac{72}{3x}=4~."+solve,clear,balance(0,72,3,0,4),6,
  "Multiply through by 3x.","72 = 12x.","x = 6 and 72/18 = 4.");
ask("A negative numerator","~\\frac{-40}{x-7}=8~."+solve,clear,balance(0,-40,1,-7,8),2,
  "A positive quotient requires matching signs.","The denominator equals −5.","x − 7 = −5, so x = 2. Dividing −40 by −5 gives 8.");
ask("Variable subtracted","~\\frac{81}{15-x}=9~."+solve,clear,balance(0,81,-1,15,9),6,
  "Solve for 15 − x first.","The divisor must equal 9.","15 − x = 9 gives x = 6, with denominator 9.");
ask("A fraction for x","~\\frac{45}{2x+2}=5~."+solve,clear,balance(0,45,2,2,5),3.5,
  "Recover the entire bottom expression.","2x + 2 = 9 gives 2x = 7.","x = 3.5 and the original quotient is 45/9 = 5.");
ask("Spot the missing factor","A student writes ~36/(x+3)=4~ then ~36=4x+3~. Which expression should replace the right side of the second line?",clear,balance(0,36,1,3,4),"4x+12",
  "Multiply both terms in the bracket by 4.","The right side becomes 4(x + 3).","Expand to 4x + 12. Every term must be multiplied.","collected");
ask("Check the cancellation","A classmate cancels x in ~(x+14)/x=3~ and obtains 15 = 3. Solve the original equation to challenge this working.",clear,balance(1,14,1,0,3),7,
  "A term in a sum is not a common factor.","With x ≠ 0 the equation gives x + 14 = 3x.","14 = 2x gives x = 7. Check (7 + 14)/7 = 3.");
ask("Test an apparent solution","Does ~\\frac{4x-8}{x-2}=6~ have a real solution?",clear,balance(4,-8,1,-2,6),"No solution",
  "Factor the entire numerator.","For every x except 2 the fraction equals 4.","At x = 2 it is undefined. It can never be 6.",["Only x = 2","Every x except 2","No solution"]);
ask("Linear expressions above and below","~\\frac{4x+15}{x+2}=5~."+solve,clear,balance(4,15,1,2,5),5,
  "Write the product as 5(x + 2).","4x + 15 = 5x + 10 gives x = 5.","The check is 35/7 = 5.");
ask("A negative target","~\\frac{3x-9}{x+3}=-1~."+solve,clear,balance(3,-9,1,3,-1),1.5,
  "Negate the whole divisor.","3x − 9 = −x − 3 gives 4x = 6.","x = 1.5 gives −4.5/4.5 = −1.");
ask("Reverse the subtraction","~\\frac{2x+6}{9-x}=4~."+solve,clear,balance(2,6,-1,9,4),5,
  "Multiply by 9 − x.","2x + 6 = 36 − 4x gives 6x = 30.","x = 5 gives 16/4 = 4.");

section("Turn a diagram into an equation",reader,22,[22,24,25,26,27,29,30,31],
  "Read the units and identify the repeated or equal lengths. Express the same measurement in two ways. After finding the unknown, calculate the length or area the question asks for. Reject lengths that cannot form the shape.",
  ["Solve for a length","A regular pentagon has perimeter 75 cm and side (2x + 1) cm. Then 5(2x + 1) = 75. A side is 15 cm, giving 2x = 14 and x = 7. Check that five lengths of 15 cm give 75 cm."]);
ask("Opposite signs","~\\frac{5-3x}{x+2}=2~."+solve,clear,balance(-3,5,1,2,2),0.2,
  "Collect all multiples of x on the same side.","5 − 3x = 2x + 4, so 1 = 5x.","x = 0.2 gives 4.4/2.2 = 2.");
ask("A changing coefficient","~\\frac{7x+8}{2x-3}=5~."+solve,clear,balance(7,8,2,-3,5),"23/3",
  "Retain the fraction in the final answer.","7x + 8 = 10x − 15 gives 3x = 23.","At x = 23/3 the denominator is 37/3 and the numerator is 185/3. Their ratio is 5.");
ask("Choose the story","Which situation leads directly to ~96/(n+2)=8~?",clear,balance(0,96,1,2,8),"Share 96 labels among n pupils and two helpers, eight each",
  "Read the divisor as the number of equal groups.","n + 2 counts people. Each group receives 8 labels.","This describes n pupils and two additional helpers. There are 12 people, so n = 10.",["Give n pupils 96 labels each, then add two","Share 96 labels among n pupils and two helpers, eight each","Keep two labels and share the rest among n pupils"]);
ask("Frame an octagon","Each edge of a regular octagonal mirror is (3x + 1) cm. Write its perimeter as a collected expression in x.",rim,[8,7,1,0],"24x+8",
  "Identify the number of equal edges.","Multiply the complete edge expression by 8.","8(3x + 1) = 24x + 8.","collected");
ask("Cut the eight strips","The regular octagonal mirror has perimeter 152 cm. Every edge is (3x + 1) cm. Give x and the length of a single edge in cm, in that order.",rim,[8,10,1,0],[6,19],
  "Divide the perimeter before undoing the linear rule.","Each edge is 152 ÷ 8 = 19 cm.","3x + 1 = 19 gives x = 6. The eight strips total 152 cm.","ordered");
ask("Equal opposite sides","A rectangle has top and bottom lengths (5x + 2) cm and (2x + 23) cm. Find x.",side,[5,2,2,23,3,0],7,
  "Opposite sides of a rectangle agree.","5x + 2 = 2x + 23 gives 3x = 21.","x = 7 gives 37 cm on both sides.");
ask("Complete the frame","A rectangle has opposite sides (5x + 2) cm and (2x + 23) cm. The other two sides each measure 11 cm. Find its perimeter in cm.",side,[5,2,2,23,4,0],96,
  "Use equality before adding the lengths.","Solving 5x + 2 = 2x + 23 gives x = 7 and the common length 37 cm.","The perimeter is 2(37 + 11) = 96 cm.");
ask("Parallel edges","A trapezium has parallel sides (x + 3) cm and (2x + 1) cm and perpendicular height 8 cm. Express its area in cm² in collected form.",area,[1,7,9,8,0,0],"12x+16",
  "Add the parallel lengths and multiply by half the height.","The sum is 3x + 4 and half the height is 4.","The area is 4(3x + 4) = 12x + 16.","collected");
ask("Use the specified area","The trapezium with parallel lengths (x + 3) cm and (2x + 1) cm and height 8 cm has area 100 cm². Find x.",area,[1,6,7,8,1,0],7,
  "Form the area equation.","4(3x + 4) = 100 gives 3x + 4 = 25.","x = 7. The lengths 10 and 15 give 25 × 4 = 100.");
ask("A missing dimension in a divisor","A trapezium has area 126 cm² and parallel sides 12 cm and (x + 4) cm. Its perpendicular height is ~252/(x+16)~ cm. If this height is 9 cm, find the longer parallel side in cm.",area,[1,12,9,9,0,0],16,
  "First recover the sum of the parallel sides.","x + 16 = 252/9 = 28, so x = 12.","The longer length is x + 4 = 16 cm. Check 28 × 9 ÷ 2 = 126.");

section("Exit check",reader,6,[32,33,34],
  "Identify a restriction, solve a quotient equation and interpret a length in context.");
ask("Exit · Excluded number","Before multiplying both sides of ~\\frac{4x+7}{8-2x}=3~ by the denominator, what input must you exclude?",clear,balance(4,7,-2,8,3),4,
  "Which input would cause division by zero?","Solve 8 − 2x = 0.","x = 4 must be excluded.");
ask("Exit · Check the original","~\\frac{6x+1}{x+4}=3~."+solve,clear,balance(6,1,1,4,3),"11/3",
  "Multiply 3 by the bracket x + 4.","6x + 1 = 3x + 12 gives 3x = 11.","At x = 11/3 the numerator is 23 and the denominator is 23/3. The quotient is 3.");
ask("Exit · A border","A regular polygon uses 156 cm of trim. Each side measures 13 cm. Form a division equation for the number of sides, then give the angle in degrees between rays from the centre to adjacent vertices.",rim,[6,13,1,0],30,
  "Divide the total length by the number of sides.","156/n = 13 gives n = 12.","The central angle is 360° ÷ 12 = 30°.");

export const divide9Deck=assemble(lowerLessons[220],groups,cards,{model:clear,seed:balance(0,48,1,0,6)},{
  hook:"When can multiplying both sides of an equation produce an answer that does not work?",
  objective:"Translate between situations and equations, solve for an unknown in a denominator and justify each transformation.",
  success:"I can state a restriction, use brackets when clearing a denominator and check the result in both the equation and its context.",
  codes:"9Ae.05",
  homework:"Design a wheel with equally spaced spokes and a fixed total spoke length. Write one quotient equation for length and another for the angle. Exchange designs and test whether each answer gives a whole number of spokes. Invent an equation whose apparent solution is forbidden.",
  examples,notes:[
    ["Balance","Do the same reversible operation to each side."],
    ["Restriction","Do not divide by zero. Record excluded values first."],
    ["Multiply","Use brackets around the entire denominator."],
    ["Geometry","Equal lengths and repeated lengths give different equations."],
    ["Check","Substitute in the original and answer in the requested unit."]
  ]
});
