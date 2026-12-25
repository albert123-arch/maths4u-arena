import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const law="lower-0862-s9-indices",board="s9IndexBoard",bars="s9CompareSides",area="s9ShapeTerms",signed="s9SignedIndices";
section("Separate coefficients and powers",reader,15,[1,2,3,5,6,8],
  "The coefficient is the number multiplying the letters. Multiply or divide it in the usual way. For each common base, add indices in a product and subtract them in a quotient. A non-zero letter to the power zero is 1. Assume letters in denominators are non-zero.",
  ["Work down three rows","~(4x^2y)(-2xy^2)~ gives coefficient 4 × (−2) = −8, x index 2 + 1 = 3 and y index 1 + 2 = 3. The result is ~-8x^3y^3~. Test x = 1 and y = 2 to get −64."]);
ask("Read three parts","For ~-7x^3y~, enter the coefficient, the index of x and the index of y in that order.",board,[-7,3,1,1,0,0,0,0],[-7,3,1],
  "Keep the minus sign with the number. A letter written on its own has power 1.","The number multiplying the letters is −7.","The powers are 3 and 1. The three entries are −7, 3 and 1.","ordered");
ask("Match bases","Simplify ~(3x^2y)(5xy^2)~ using powers.",board,[3,2,1,5,1,2,0,0],"15x^3y^3",
  "Group numbers, x factors and y factors separately.","Multiply 3 by 5. The x index is 2 + 1 and the y index is 1 + 2.","The product is ~15x^3y^3~.","collected");
ask("Negative coefficient","Simplify ~(-4x^3)(6x^2)~.",board,[-4,3,0,6,2,0,0,0],"-24x^5",
  "Use different operations for the coefficients and indices.","The coefficient is −4 × 6 = −24. There are 3 + 2 factors of x.","The result is ~-24x^5~.","collected");
ask("Two negatives","Simplify ~(-3xy)(-2x^2y)~.",board,[-3,1,1,-2,2,1,0,0],"6x^3y^2",
  "Resolve the signs before collecting the powers.","The coefficient is positive 6. The x indices sum to 3 and the y indices to 2.","The product is ~6x^3y^2~.","collected");
ask("Remove equal factors","Simplify ~24x^5y^2\\div(6x^2y)~ for non-zero x and y.",board,[24,5,2,6,2,1,1,0],"4x^3y",
  "Divide the coefficients and subtract the corresponding indices.","24 ÷ 6 = 4. Use x index 5 − 2 = 3 and y index 2 − 1 = 1.","The result is ~4x^3y~.","collected");
ask("One letter disappears","Simplify ~18x^3y^4\\div(-3x^3y^2)~ for non-zero x and y.",board,[18,3,4,-3,3,2,1,0],"-6y^2",
  "A zero index removes a non-zero factor from the final product.","18 ÷ (−3) = −6. The x index is zero and the y index is 2.","Since ~x^0=1~, the result is ~-6y^2~.","collected");
ask("A zero power","Evaluate ~(-5x^2y)^0~ for x and y both non-zero.",signed,[5,2,0,2,0],1,
  "Identify the full base of the power.","The bracket represents one non-zero number.","The zeroth power of that number is 1, including the coefficient.");
ask("Correct the rule","A pupil writes ~2x^3\\times4x^2=8x^6~. What is the correct simplified product?",board,[2,3,0,4,2,0,0,0],"8x^5",
  "Count how many factors of x are actually present.","Multiply the numbers to get 8. Three factors of x followed by two give five.","The product is ~8x^5~. Multiplying the indices would belong to a power of a power.","collected");

section("Compare lengths and combine index laws",law,20,[9,11,12,13,15,16,17,19,21],
  "Compare like quantities by taking a ratio in a stated order. When the same positive factor occurs on both sides it can be divided out. For non-zero x, a negative index gives a reciprocal. When a whole power is raised to a power, multiply its indices.",
  ["Compare first, substitute second","Lengths ~8x^2~ and ~4x^3~ have ratio second to first ~x/2~. They match at x = 2 for positive x. At x = 3 the second is 1.5 times the first. At x = 1 it is half the first."]);
const lengths="Two lengths in centimetres are ~A=12x^2~ and ~B=3x^3~, where x is positive. ";
ask("The first length",lengths+"Find A in centimetres when x = 2.",bars,[12,2,3,3,2,0],48,
  "The index applies only to x.","First square 2 to get 4.","Multiply by 12 to get 48 cm.");
ask("The second length",lengths+"Find B in centimetres when x = 2.",bars,[12,2,3,3,2,0],24,
  "Use three equal factors of x.","2 cubed is 8.","B is 3 × 8 = 24 cm, half of A.");
ask("Match the ratio",lengths+"Which expression equals B divided by A?",bars,[12,2,3,3,3,0],"x/4",
  "Divide the numerical coefficients, then subtract the indices.","~B/A=3x^3/(12x^2)~. Cancel ~3x^2~.","The ratio is x/4. It gives 1/2 at x = 2.",["x/4","4/x","4x","x²/4"]);
ask("The crossing",lengths+"Find the positive value of x for which the lengths match.",bars,[12,2,3,3,3,0],4,
  "Equal positive lengths have ratio 1.","Dividing both sides of ~3x^3=12x^2~ by ~3x^2~ gives x = 4.","Both lengths are 192 cm at that value.");
ask("A larger test",lengths+"At x = 6, how many centimetres longer is B than A?",bars,[12,2,3,3,6,0],216,
  "Cube 6 for B and square 6 for A.","B = 3 × 216 = 648 cm and A = 12 × 36 = 432 cm.","The gap is 648 − 432 = 216 cm.");
ask("Double the input",lengths+"By what factor does the ratio B/A change when x doubles?",bars,[12,2,3,3,4,0],2,
  "Work with the simplified ratio.","The ratio x/4 becomes 2x/4.","It doubles. B grows by a factor of 8 while A grows by a factor of 4.");
ask("State the range",lengths+"Which condition is exactly the range in which A is longer?",bars,[12,2,3,3,5,0],"0 < x < 4",
  "Decide when B/A is less than 1.","Since x is positive, the ratio x/4 is less than 1 precisely when x < 4.","Only 0 < x < 4 works. Equality at 4 must be excluded.",["0 < x < 4","0 < x ≤ 4","x > 4","All positive x"]);

ask("Negative and positive powers","For non-zero x, express ~x^{-2}x^5~ as one positive power of x.",signed,[3,-2,5,0,0],"x^3",
  "Keep the sign on each index when adding.","−2 + 5 = 3.","The two reciprocal factors cancel two of the five x factors, leaving ~x^3~.","collected");
ask("Divide by a reciprocal","For non-zero x, simplify ~x^2\\div x^{-3}~.",signed,[2,2,-3,1,0],"x^5",
  "Subtract a negative index.","The new index is 2 − (−3) = 5.","Dividing by ~1/x^3~ has the same effect as multiplying by ~x^3~, giving ~x^5~.","collected");
ask("Square a product","Simplify ~(3x^2y)^2~.",board,[3,2,1,3,2,1,0,0],"9x^4y^2",
  "Write two identical copies of the bracket.","The coefficient becomes 9. Double each of the letter indices.","The result is ~9x^4y^2~.","collected");
ask("Cube a signed product","Expand ~(-2xy)^3~ as a single term.",board,[4,2,2,-2,1,1,0,0],"-8x^3y^3",
  "An odd number of negative factors gives a negative result.","Two factors give ~4x^2y^2~. Multiply by −2xy once more.","The coefficient is −8 and the result is ~-8x^3y^3~.","collected");
ask("Cancel after squaring","Simplify ~(4xy^2)^2\\div(8xy)~ for non-zero x and y.",board,[16,2,4,8,1,1,1,0],"2xy^3",
  "Square the four as well as each variable.","The square is ~16x^2y^4~. Divide the coefficient by 8.","Subtract 1 from each index. The result is ~2xy^3~.","collected");
ask("Find the missing index","For every positive x, ~x^n\\div x^{-2}=x^5~. Find n.", "s9SplitPower",[2,5,0,1,0],3,
  "The left-hand index is n minus negative two.","n + 2 = 5, so n = 3.","For example, 8 ÷ (1/4) = 32 when x = 2. The index law proves the equality for all positive x.");

section("Write four area formulae",reader,18,[22,23,24,26,28,29],
  "Read the shape before multiplying. Use base and perpendicular height for a parallelogram, halve the product for a triangle, and average the parallel lengths first for a trapezium. All dimensions below are in centimetres and x and y are positive.",
  ["Keep the factor of one half","A triangle with base ~4xy~ and height ~3y^2~ has area ~\\frac12(4xy)(3y^2)=6xy^3~. At x = 2 and y = 1 this is 12 cm², half of 8 × 3."]);
function shapePair(k:number,name:string,dims:string,x:number,y:number,method:string,work:string,formula:string,sub:string,n:number){
  ask(name+" · form","A "+name.toLowerCase()+" has "+dims+". Give its area in square centimetres as a single simplified term.",area,[k,x,y,0,0],formula,
    method,work,"Collecting the powers gives ~"+formula+"~ square centimetres.","collected");
  ask(name+" · measure","A "+name.toLowerCase()+" has "+dims+". Find the area in square centimetres when x = "+x+" and y = "+y+".",area,[k,x,y,1,0],n,
    "Evaluate each length first, then check by substituting in the simplified term.",sub,"Substitution in ~"+formula+"~ gives the same area of "+n+" cm².");
}
shapePair(1,"Rectangle","sides ~3x^2~ cm and ~2xy~ cm",2,3,"Multiply the adjacent lengths.","The product has coefficient 3 × 2 = 6 and x index 2 + 1.","6x^3y","The sides measure 12 cm and 12 cm. Their product is 144.",144);
shapePair(2,"Parallelogram","base ~4xy~ cm and perpendicular height ~3y^2~ cm",3,2,"Multiply the base by the perpendicular height.","Multiply 4 by 3 and add the y indices 1 and 2.","12xy^3","The base is 24 cm and the perpendicular height is 12 cm. Their product is 288.",288);
shapePair(3,"Triangle","base ~6x^2y~ cm and perpendicular height ~5xy~ cm",2,1,"Use half of the rectangular product.","Half of 6 times 5 is 15. The x indices give 3 and the y indices give 2.","15x^3y^2","Half of 24 cm times 10 cm gives 120 square centimetres.",120);
shapePair(4,"Trapezium","parallel sides ~3x^2~ cm and ~7x^2~ cm and perpendicular height ~2xy~ cm",2,2,"Average the two parallel sides, then multiply by the height.","The mean length is ~5x^2~. Multiply it by 2xy.","10x^3y","The mean of 12 and 28 is 20. Multiply by 8 to get 160.",160);

section("Exit check",law,7,[30,31,32],
  "Choose the index operation, explain one cancellation and predict the effect of changing just one variable.");
ask("Exit · A product in a quotient","For non-zero x and y, simplify ~\\frac{(2x^3y)(6xy^2)}{3x^2y}~.",board,[12,4,3,3,2,1,1,0],"4x^2y^2",
  "Combine the two factors above the line first.","The numerator is ~12x^4y^3~. Divide the coefficient by 3 and subtract 2 and 1 from the indices.","The result is ~4x^2y^2~.","collected");
ask("Exit · A signed index","For every positive x, ~x^3\\div x^7=x^p~. Enter the integer p.",signed,[2,3,7,1,0],-4,
  "The larger power is in the denominator.","The index is 3 − 7 = −4.","This represents ~1/x^4~, so p = −4.");
ask("Exit · A change in scale","A parallelogram has base 4xy cm and perpendicular height ~3y^2~ cm. Keep x positive and fixed. By what factor does the area change when positive y doubles?",area,[2,1,2,0,0],8,
  "Track y in both lengths.","The area is ~12xy^3~. A doubled base and a quadrupled height give a product 2 × 4 times as large.","The area is multiplied by 8, since ~2^3=8~.");
export const monomials9Deck=assemble(lowerLessons[211],groups,cards,{model:board,seed:[3,2,1,5,1,2,0,0]},{
  hook:"Does a larger coefficient always make the longer side? Try two lengths with different powers and watch the lead change.",
  objective:"Apply the index laws to products, quotients, comparisons of lengths and area formulae.",
  success:"I can treat numbers and powers separately, justify an index rule and use substitution to test a prediction.",
  codes:"9Ae.02 · 9Ni.02 · TWM.01 · TWM.02",
  homework:"Write four expressions that simplify to 6x²y. Include a quotient and a product with negative indices. Exchange expressions and justify each match for non-zero inputs. For each of the four shapes predict what happens when x doubles, then test it.",
  examples,notes:[
    ["Multiply","Multiply the coefficients and add indices of each common base."],
    ["Divide","Divide the coefficients and subtract indices of matching bases. Keep original restrictions."],
    ["Raise a power","Raise the coefficient too and multiply the indices."],
    ["Zero","Any non-zero base raised to the power zero is 1."],
    ["Test","Substitution can expose a mistake. Derive the general rule with letters."]
  ]
});
