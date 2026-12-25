import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const box="s9ProductCells",shape="s9SplitShape";
section("Build a product from four regions",reader,21,[1,2,3,4,5,6,7],
  "A rectangle of sides x + a and x + b splits into a square, two strips and a corner. Its total area is the sum of their areas. In a multiplication grid, each row term multiplies each column term. This rule also handles negative terms, even though they do not represent physical lengths.",
  ["Split one side, then the other","For ~(x+2)(x+9)~, split into ~x(x+9)+2(x+9)~. Distribute to obtain ~x^2+9x+2x+18~. Collect the strips to get ~x^2+11x+18~. Try x = 1 to check that the area is 30 in both forms."]);
ask("Before the second cut","A rectangle has width x + 6 and height x + 4. Cut a vertical strip of width 6 from it. Give the area of the strip as an expanded expression.",box,[1,6,1,4,3,0,0],"6x+24",
  "The strip keeps the entire height.","Its area is 6(x + 4). Split its height into x and 4.","The pieces have areas 6x and 24. The total is ~6x+24~.","collected");
ask("Reassemble the rectangle","Expand and collect ~(x+6)(x+4)~. Show how each part appears in the grid.",box,[1,6,1,4,3,0,0],"x^2+10x+24",
  "Include both rectangular strips.","The four regions give ~x^2~, 6x, 4x and 24.","The two linear terms give 10x, so the total is ~x^2+10x+24~.","collected");
ask("Read the strips","Expand ~(x+3)(x+8)~ and collect like terms.",box,[1,3,1,8,4,0,0],"x^2+11x+24",
  "Make four products even when two terms have the same letter.","Multiply x and 3 by x, then by 8. This gives ~x^2+3x+8x+24~.","The collected expression is ~x^2+11x+24~.","collected");
ask("A wider first part","Expand and simplify ~(2x+3)(x+5)~.",box,[2,3,1,5,3,0,0],"2x^2+13x+15",
  "The first region now has area ~2x\\times x~.","The four products are ~2x^2~, 3x, 10x and 15.","Collect 3x and 10x to obtain ~2x^2+13x+15~.","collected");
ask("Change one sign","Use a signed grid to expand ~(x+8)(x-3)~. Collect the result.",box,[1,8,1,-3,5,0,0],"x^2+5x-24",
  "Keep −3 as a single signed term.","The bottom row contains −3x and −24. The top row gives ~x^2+8x~.","Combining the rows yields ~x^2+5x-24~.","collected");
ask("Two subtractions","Expand and collect ~(x-4)(x-7)~.",box,[1,-4,1,-7,9,0,0],"x^2-11x+28",
  "Both strips are negative in the signed grid.","The linear terms −4x and −7x make −11x. The product of the constants is (−4)(−7) = 28.","The answer is ~x^2-11x+28~. At x = 9 this equals 10, matching 5 × 2.","collected");
ask("Generalise a switch","A student says swapping the two brackets changes the expansion. What happens for all real a, b and x when ~(x+a)(x+b)~ becomes ~(x+b)(x+a)~?",box,[1,-5,1,8,7,2,0],"Every coefficient stays the same",
  "Transpose the four-cell grid.","The two linear terms exchange places. Their sum is unchanged and so is the product of the constants.","Multiplication is commutative. Both expressions equal ~x^2+(a+b)x+ab~.",["Every coefficient stays the same","The middle coefficient changes sign","Only the constant changes"]);

section("Choose a base and a height",reader,30,[8,10,11,12,14,16,17],
  "All lengths are positive and measured in centimetres. Follow a right angle to the perpendicular height. The area of a parallelogram is base times height. A triangle uses half this product. A trapezium uses the average of its two parallel sides times the perpendicular distance between them.",
  ["Look for a removable corner","A sheet measures x + 5 by x + 4. Cut off a 2 by 3 rectangle. The remaining area is ~(x+5)(x+4)-6=x^2+9x+14~ square centimetres. The removed area is subtracted once."]);
function areaPair(name:string,description:string,seed:number[],answer:string,hint:string,derive:string,formula:string,n:number,numeric:string){
  ask(name+" · formula",description+" Write the area in square centimetres as an expanded and simplified expression in x.",shape,seed,answer,
    hint,derive,"After collection the area is ~"+formula+"~ square centimetres.","collected");
  ask(name+" · check",description+" Find the area in square centimetres when x = "+seed[3]+".",shape,seed,n,
    "Substitute the value of x into the lengths first. Check your result with the expanded expression.",numeric,"Substituting "+seed[3]+" into ~"+formula+"~ gives "+n+" as well.");
}
areaPair("Rectangle","A rectangular label measures (x + 7) cm by (x + 3) cm.",[1,7,3,5,0,0],"x^2+10x+21",
  "Multiply the two lengths.","The product is ~x^2+7x+3x+21~.","x^2+10x+21",96,"The lengths are 12 cm and 8 cm, giving 12 × 8 = 96.");
areaPair("Parallelogram","A parallelogram has base (x + 4) cm and perpendicular height (x + 9) cm.",[2,4,9,3,0,0],"x^2+13x+36",
  "Use the perpendicular distance between the two parallel bases.","Cutting off a triangle and moving it to the other side gives a rectangle. Its area is ~(x+4)(x+9)=x^2+4x+9x+36~.","x^2+13x+36",84,"The base is 7 cm and the height is 12 cm. Their product is 84.");
areaPair("Triangle","A triangular sail has base 2(x + 5) cm and perpendicular height (x + 6) cm.",[3,5,6,4,0,0],"x^2+11x+30",
  "Use half the base before expanding.","The factor 2 cancels the half in the triangle area formula. Expand ~(x+5)(x+6)~ by adding ~x^2,5x,6x,30~.","x^2+11x+30",90,"Half of the 18 cm base is 9 cm. Multiplying by the 10 cm height gives 90.");
areaPair("Trapezium","A trapezium has parallel sides (x + 4) cm and (x + 8) cm. Their perpendicular separation is (x + 7) cm.",[4,6,7,2,0,0],"x^2+13x+42",
  "Find the mean of the parallel lengths.","The mean is (2x + 12)/2 = x + 6. The area is ~(x+6)(x+7)=x^2+6x+7x+42~.","x^2+13x+42",72,"The mean of 6 cm and 10 cm is 8 cm. Multiplying by the 9 cm separation gives 72.");
areaPair("Cut sheet","From a rectangle (x + 8) cm by (x + 5) cm, remove a corner measuring (x + 2) cm by (x + 1) cm.",[5,8,5,4,0,0],"10x+38",
  "Subtract the entire smaller product, including its constant.","Subtract ~x^2+3x+2~ from ~x^2+13x+40~. The two square terms cancel.","10x+38",78,"The original area is 12 × 9 = 108. Remove 6 × 5 = 30 to leave 78.");

section("Exit check",reader,9,[18,19,20],
  "Choose an expansion method. Use the dimensions or an independent substitution to catch a missed product.");
ask("Exit · A repeated length","Write ~(x+7)^2~ in expanded and collected form.",box,[1,7,1,7,2,0,0],"x^2+14x+49",
  "A square has two equal sides. Write the length twice as a product.","Both off-diagonal cells contribute 7x.","The result is ~x^2+14x+49~. The middle term accounts for two strips.","collected");
ask("Exit · A negative row","Expand and collect ~(3x+2)(2x-5)~.",box,[3,2,2,-5,4,0,0],"6x^2-11x-10",
  "Multiply both first-bracket terms by −5.","The row products are ~6x^2+4x~ and ~-15x-10~.","The middle term is 4x − 15x = −11x, giving ~6x^2-11x-10~.","collected");
ask("Exit · A different offcut","A panel is (x + 9) cm by (x + 4) cm. Cut away (x + 2) cm by (x + 1) cm from one corner. Give the remaining area in square centimetres in simplified form.",shape,[5,9,4,5,0,0],"10x+34",
  "Use a difference of two rectangular products.","The large area is ~x^2+13x+36~. The offcut has area ~x^2+3x+2~.","Subtract corresponding terms to get ~10x+34~. When x = 5, 126 − 42 = 84 as required.","collected");
export const expandAreas9Deck=assemble(lowerLessons[209],groups,cards,{model:box,seed:[1,6,1,4,4,0,0]},{
  hook:"Two cuts produce four regions. Can you recover the area of the whole rectangle without measuring any of them?",
  objective:"Expand a product of two linear expressions and apply the result to areas, including a missing region.",
  success:"I can identify all four products, combine like terms and justify the dimensions I choose in an area calculation.",
  codes:"9Ae.02 · TWM.02",
  homework:"Choose two positive integers a and b. Draw the four regions for (x + a)(x + b). Compare three expansions after changing one or both signs. Predict which coefficients change. Explain your rule and check a new pair in the signed grid.",
  examples,notes:[
    ["Split","Each term from one bracket multiplies every term in the other."],
    ["Sign","Keep each sign with its term in the grid."],
    ["Collect","Only terms with the same letters and powers can be added directly."],
    ["Height","Measure at right angles to the base, even when a side is sloping."],
    ["Remove","Subtract the entire missing area. Check the answer in square units."]
  ]
});
