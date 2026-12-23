import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-algebra-basics",rules="lower-0862-s7-formulas";

function expand(title:string,task:string,v:number[],answer:string,hint:string,step:string,check:string,arrows=false){
  ask(title,task,arrows?"distribute":"s7Boxes",[...v,arrows?1:0],answer,hint,step,check,"collected");
}

section("One factor, two products",reader,6,[1,2,5,8],"Expanding means writing an equivalent expression without the brackets. The outside factor multiplies every term inside. Use a multiplication box to check that both products are present.",
  ["Counters in bags","Four bags each contain x green counters and 3 blue counters. Four copies of the group give ~4(x+3)=4x+12~. Counting by colour gives the same total."]);
ask("Complete a multiplication box","The row label is 3 and the two column labels are x and 5. Which pair of products fills the row for ~3(x+5)~?",
  "s7Boxes",[3,1,5,0],"3x and 15","Follow the row label across both columns.",
  "The first product is ~3\\times x=3x~.","The second is ~3\\times5=15~. Adding gives ~3x+15~.",["3x and 5","3x and 15","x and 15"]);
expand("Two packs","Each pack has x pencils and four spares. Write ~2(x+4)~ without brackets.",
  [2,1,4],"2x+8","The four spares come with each pack.",
  "Two lots of x make ~2x~. Two lots of 4 make 8.","The total is ~2x+8~. At x = 6 the two packs contain 20 pencils.");
expand("Five equal rows","Expand ~5(x+2)~ by filling both product cells.",
  [5,1,2],"5x+10","The extra two places occur in every row.",
  "The products are ~5x~ and ~5\\times2=10~.","Add them to obtain ~5x+10~.");
expand("A longer row","Write ~7(x+6)~ as an expanded sum.",
  [7,1,6],"7x+42","Count seven copies of each part.",
  "Multiplication gives ~7x~ and 42.","The sum is ~7x+42~. For x = 0 both forms give 42.");
expand("Put the number first","Write ~4(3+x)~ as an expression without brackets.",
  [4,1,3],"4x+12","The order of terms in a sum can change.",
  "Multiply 3 by 4 to get 12 and x by 4 to get ~4x~.","Both ~12+4x~ and ~4x+12~ describe these two products.");
expand("Trace two arrows","Expand ~6(x+1)~. Include the product involving 1.",
  [6,1,1],"6x+6","One extra item repeated six times gives six extra items.",
  "One arrow gives ~6x~. The other gives ~6\\times1=6~.","The result is ~6x+6~.",true);
expand("Three copies of a double","Expand ~3(2x+5)~ and give the collected result.",
  [3,2,5],"6x+15","Multiply the coefficient 2 as well as the 5.",
  "Three copies of ~2x~ give ~6x~. Three fives give 15.","Write ~6x+15~. For x = 2 the value is 27.",true);
expand("Choose your method","Write ~4(3x+2)~ without brackets. Explain whether you preferred the box or arrows.",
  [4,3,2],"12x+8","Use four copies of three x pieces.",
  "The first product is ~12x~. The second product is 8.","Both methods give ~12x+8~. In the box, the two columns remind you of the two products.");

section("Inspect another method",rules,5,[9,10,12],"A numerical test can expose a missed multiplication. Use zero to isolate a constant. A substitution that happens to agree is evidence for that input only.",
  ["A quick rejection","A claim says ~3(x+8)=3x+8~. At zero, the left side is 24 and the right is 8. The constant must also be multiplied by 3."]);
ask("An unscaled constant","Which expression is the correct expansion of ~6(x+4)~?",
  "s7Audit",[6,1,4,6,4,0],"6x + 24","Try x = 0 to see the contribution of all the fours.",
  "Six copies of 4 contribute 24. The x term contributes six copies of x.","The complete expansion is ~6x+24~.",["6x + 4","6x + 24","10x"]);
ask("A mixed-up coefficient","Which claim is true for every x?",
  "s7Audit",[2,4,3,8,6,1],"2(4x + 3) = 8x + 6","Double both 4x and 3.",
  "Two times ~4x~ gives ~8x~. Two times 3 gives 6.","The other claims either add the multipliers or forget the second product.",["2(4x + 3) = 6x + 6","2(4x + 3) = 8x + 3","2(4x + 3) = 8x + 6"]);
ask("How many arrows?","For ~5(x+7)~, which terms receive an arrow from the factor 5?",
  "distribute",[5,1,7,1],"Both x and 7","A bracket is one complete group.",
  "Five groups contain five copies of x and five copies of 7.","Both terms must be multiplied. The result is ~5x+35~.",["Only x","Only 7","Both x and 7"]);
ask("Compare the writing","Which version of ~2(x+6)~ clearly shows a completed expansion with the like terms collected?",
  "s7Boxes",[2,1,6,0],"2x + 12","One option repeats all the items but still contains an uncollected sum.",
  "Repeating a group gives ~x+6+x+6~. It is equivalent, but still needs collecting.","Combining the x pieces and the units gives ~2x+12~.",["2x + 12","x + 6 + x + 6","2x + 6"]);

section("Keep subtraction visible",reader,5,[13,16,18],"Subtracting a term inside the bracket subtracts that many copies in every group. Keep the negative sign with that term when drawing the second arrow.",
  ["A discount per seat","Each of five tickets costs x dollars less a 2 dollar discount. The total is ~5(x-2)=5x-10~ dollars."]);
expand("Three discounts","Expand ~3(x-4)~ for three identical reductions.",
  [3,1,-4],"3x-12","The reduction of 4 occurs three times.",
  "There are three x parts and three reductions of 4.","The result is ~3x-12~. With x = 10 the total is 18.");
expand("Eight removals","Write ~8(x-1)~ without brackets.",
  [8,1,-1],"8x-8","The second term is −1.",
  "Eight copies of x give ~8x~. Eight copies of −1 give −8.","Write ~8x-8~.",true);
expand("Subtract a larger number","Use arrows to expand ~2(x-9)~.",
  [2,1,-9],"2x-18","Both terms are being doubled.",
  "The products are ~2x~ and −18.","The result is ~2x-18~. For x = 9 both forms are zero.",true);
expand("A negative x term","Expand ~5(7-x)~. Preserve the direction of the subtraction.",
  [5,-1,7],"35-5x","Read the contents as 7 plus a negative x.",
  "Five sevens make 35. Five copies of −x give ~-5x~.","This gives ~35-5x~. For x = 1 the result is 30.");
expand("The number comes first","Write ~3(10-2x)~ without brackets.",
  [3,-2,10],"30-6x","The minus sign belongs to the 2x.",
  "Multiply 10 by 3 and −2x by 3.","The result is ~30-6x~. At x = 5 it vanishes.");
expand("A small inner difference","Expand ~4(2x-3)~ using the distributive law.",
  [4,2,-3],"8x-12","Each group has two copies of x and a subtraction of 3.",
  "There are eight copies of x in total. The total subtracted is 12.","The expanded expression is ~8x-12~.",true);

section("Vary both factors",reader,5,[19,22,24],"For a product such as k times ax, the numerical factors multiply. Treat the constant as another complete term. Check using an input that makes the bracket easy.",
  ["Read both multipliers","In ~3(5x-2)~, the coefficient of x becomes ~3\\times5=15~ and the constant is ~3\\times(-2)=-6~."]);
expand("Four bundles of six","Expand ~4(6x+1)~.",
  [4,6,1],"24x+4","Count the x parts before the units.",
  "Four lots of ~6x~ give ~24x~.","The constant 1 is repeated four times. Write ~24x+4~.");
expand("Scale a difference","Expand ~5(3x-4)~.",
  [5,3,-4],"15x-20","Multiply each part by five.",
  "The x coefficient is 15 and the constant is −20.","This gives ~15x-20~. At x = 2 the value is 10.");
expand("A repeated five","Expand ~6(5x+5)~.",
  [6,5,5],"30x+30","Equal coefficients can still belong to different kinds of term.",
  "Six copies of each part give ~30x~ and 30.","Keep the variable term and the constant separate as ~30x+30~.",true);
expand("A bracket on the left","Write ~(2x-7)\\times5~ without brackets.",
  [5,2,-7],"10x-35","Move the factor to the front first.",
  "The same product is ~5(2x-7)~.","Five copies of each term give ~10x-35~.");
expand("A zero test","Expand ~7(4x-8)~. Check the result at x = 2.",
  [7,4,-8],"28x-56","What makes the original bracket zero?",
  "Multiplication gives ~28x-56~.","At 2 this gives ~56-56=0~, the same as the original bracket.");
expand("Match the two signs","Expand ~9(2-3x)~.",
  [9,-3,2],"18-27x","Nine copies of the negative term stay negative.",
  "The first product is 18 and the second is ~-27x~.","The expansion is ~18-27x~. At x = 1 both forms give −9.");

section("Subtract a whole group",reader,6,[25,26,29],"The sign in front of a bracket applies to the entire group. If a group is removed, a deduction inside the group is removed too. Use the number line to explain the change of sign.",
  ["Undo the discount","Subtract twice a discounted price ~x-3~ from 40. First find ~2(x-3)=2x-6~. Removing this whole amount gives ~40-2x+6~."]);
expand("Take away both terms","Write ~-(x+6)~ without brackets.",
  [-1,1,6],"-x-6","There is an unwritten factor of −1.",
  "Subtracting the entire group removes both x and 6.","This gives ~-x-6~. At x = 2 the result is −8.");
expand("Remove a difference","Write ~-(x-8)~ without brackets.",
  [-1,1,-8],"8-x","Removing a subtraction has the opposite effect.",
  "Take away x and undo the subtraction of 8.","The result is ~-x+8~ or ~8-x~. At x = 10 it gives −2.");
expand("Three groups removed","Expand ~-3(x+4)~.",
  [-3,1,4],"-3x-12","Find the positive triple first. Then take its opposite.",
  "Three groups make ~3x+12~.","The opposite is ~-3x-12~. At x = 1 its value is −15.",true);
expand("Two groups removed","Expand ~-2(3x+5)~.",
  [-2,3,5],"-6x-10","The outside number is −2.",
  "A double group gives ~6x+10~.","Subtract both parts to get ~-6x-10~.");
expand("A reduction inside","Write ~-4(x-2)~ in expanded form.",
  [-4,1,-2],"8-4x","Take the opposite of four complete differences.",
  "First ~4(x-2)=4x-8~.","The opposite is ~-4x+8~. At x = 1 it is 4.",true);
expand("Reverse a subtraction","Remove the brackets from ~-2(7-3x)~.",
  [-2,-3,7],"6x-14","Find twice the bracket. Reverse both signs.",
  "Twice the bracket gives ~14-6x~.","Its opposite is ~-14+6x~. At x = 3 the result is 4.");

function three(title:string,rule:string,v:number[],answer:string,why:string,check:string){
  ask(title,"Expand ~"+rule+"~ and collect the result.","threeTerms",[...v,1],answer,
    "Follow one arrow to each term. Record the signs of the x, y and constant parts.",why,check,"collected");
}
section("Include a second letter",reader,5,[31,33,36],"Draw one product for each term. Multiplying x and y terms by the same factor does not turn them into like terms. Name the destination of each arrow.",
  ["Three products","~2(x+3y-4)=2x+6y-8~. With x = 1 and y = 2, the bracket gives 3 and the expansion gives 6 after doubling."]);
three("Two letter parts","4(x+y)",[4,1,1,0],"4x+4y",
  "Four groups contain four copies of each letter.","The two products are different kinds of term, giving ~4x+4y~.");
three("Take away a second letter","3(2x-y)",[3,2,-1,0],"6x-3y",
  "The coefficient of x becomes 6. The coefficient of y becomes −3.","The expansion is ~6x-3y~. At x = y = 1, the result is 3.");
three("One extra unit per group","5(x+2y+1)",[5,1,2,1],"5x+10y+5",
  "The three products are ~5x~, ~10y~ and 5.","The total is ~5x+10y+5~. At x = y = 0, the five extra units remain.");
three("Two reductions","2(4x-3y-6)",[2,4,-3,-6],"8x-6y-12",
  "Double each part. The two reductions stay negative.","The result is ~8x-6y-12~. At x = 3 and y = 2 both forms give zero.");
three("Reorder the group","6(2+y-3x)",[6,-3,1,2],"-18x+6y+12",
  "The products in the original order are 12, ~6y~ and ~-18x~.","Putting x first gives ~-18x+6y+12~. The signs move with the terms.");
three("Opposite of a group","-(2x-y+4)",[-1,2,-1,4],"-2x+y-4",
  "Take the opposite of every term, including the subtracted y.","This gives ~-2x+y-4~. Substituting x = 1, y = 1 gives −5.");

section("Expand before collecting",reader,5,[37,39,41],"Write the products from the bracket on a separate line. Then collect matching letter parts with any terms already outside. A term outside the bracket is not multiplied again.",
  ["Keep an outside term","~3(x+2)+4x~ gives ~3x+6+4x=7x+6~. The 4x was already outside."]);
collectExtra("Add another x group","2(x+7)+3x",[2,7,3,0],"5x+14","First obtain ~2x+14+3x~.","The x groups total ~5x~, giving ~5x+14~.");
collectExtra("A difference followed by a sum","5(x-3)+2(x+1)",[5,-3,2,1],"7x-13","The expansions give ~5x-15+2x+2~.","Add the x terms and the constants separately to obtain ~7x-13~.");
collectExtra("Subtract the second group","6(x+2)-3(x+5)",[6,2,-3,5],"3x-3","Subtract both parts of ~3x+15~ to obtain ~6x+12-3x-15~.","This simplifies to ~3x-3~. At x = 1 both groups have value 18.");
collectExtra("The fixed parts disappear","4(x+3)+6(x-2)",[4,3,6,-2],"10x","Opening the brackets gives ~4x+12+6x-12~.","The constants cancel. Ten copies of x remain, giving ~10x~.");
ask("Two totals at one input","At ~x=4~, evaluate ~3(x+2)+2x~ and ~5x+6~ in that order. Then explain why the two rules always match.",
  "s7Audit",[3,1,2,3,6,4],[26,26],"Compare the bracket with ~3x+6~ in the model. Add the same ~2x~ afterwards.",
  "The first total is ~3\\times6+8=26~. The second is ~20+6=26~.","The identity follows by expanding ~3x+6+2x=5x+6~. The single numerical match alone would not prove it.","ordered");

function collectExtra(title:string,task:string,v:number[],answer:string,step:string,check:string){
  ask(title,"Expand and collect ~"+task+"~.","joinRows",v,answer,
    "Read each outside multiplier together with its sign. Add the resulting x terms and the constants.",step,check,"collected");
}

function audit(title:string,task:string,seed:number[],answer:string,why:string,check:string){
  ask(title,task+" Give the corrected expansion in collected form.","s7Audit",seed,answer,
    "Compare the two products. Try zero to check the constant, then one to check the coefficient.",why,check,"collected");
}
section("Audit both products",rules,5,[42,44],"An audit asks which step failed. Use x = 0 to isolate a constant term, then x = 1 to test the coefficient. Explain the error as well as correcting it.",
  ["Two different slips","For ~2(5x-1)~, a constant of −1 suggests a missing second arrow. A coefficient of 7 suggests 2 and 5 were added instead of multiplied. The correct expression is ~10x-2~."]);
audit("A missed arrow","A learner writes ~4(x+9)=4x+9~.",[4,1,9,4,9,0],"4x+36",
  "At zero the two sides give 36 and 9. The second product was omitted.","Each of four groups has 9 units. The correct expansion is ~4x+36~.");
audit("An added coefficient","A learner writes ~3(4x+6)=7x+18~.",[3,4,6,7,18,0],"12x+18",
  "The constant agrees at zero. At 1 the original gives 30 but the proposed rule gives 25.","The coefficients must be multiplied. This gives ~12x+18~.");
audit("A lost sign","A learner writes ~5(2x-3)=10x+15~.",[5,2,-3,10,15,0],"10x-15",
  "The product of 5 with the subtracted 3 contributes −15. At zero the proposed rule gives the opposite sign.","The x term is correct, so the expansion is ~10x-15~.");
audit("One more sign","A learner writes ~-2(x-5)=-2x-10~.",[-2,1,-5,-2,-10,0],"-2x+10",
  "First double the contents to get ~2x-10~. The outside minus reverses both terms.","The answer is ~-2x+10~. At zero the original and corrected expressions both give 10.");

section("Explain a counterexample",rules,6,[46,47,49],"Critique a proposed rule by naming the first incorrect product. A numerical counterexample is enough to reject the rule. Use the distributive law to justify your corrected expression.",
  ["A misleading match","At zero, ~5(2x+1)~ and ~7x+5~ both give 5. At 1 the results are 15 and 12. The first expression expands to ~10x+5~."]);
ask("Which test reveals the mistake?","A learner claims ~4(2x+1)=6x+4~. Which trial value from the options reveals a difference?",
  "s7Audit",[4,2,1,6,4,0],"x = 1","The constants already match. Test a value that keeps the x terms.",
  "At zero both sides are 4.","At 1 the bracket gives 12 and the proposed expansion gives 10. The correct coefficient is 8.",["x = 0","x = 1","Neither value"]);
ask("Check both sides","The proposal is ~3(x-4)=3x-4~. Give the left and right values at ~x=6~ in that order.",
  "s7Audit",[3,1,-4,3,-4,6],[6,14],"Evaluate the brackets first on the left. Multiply first on the right.",
  "The left is ~3(6-4)=6~. The right is ~18-4=14~.","The missing product is ~3\\times(-4)=-12~. The correct expansion is ~3x-12~.","ordered");
audit("The coefficient is outside","A pupil writes ~7(3x+2)=10x+14~.",[7,3,2,10,14,1],"21x+14",
  "At 1 the bracket gives 35, while the proposed form gives 24.","The first product must be ~7\\times3x=21x~. The second is 14. Write ~21x+14~.");
audit("A reversed difference","A pupil writes ~4(6-x)=4x-24~.",[4,-1,6,4,-24,0],"24-4x",
  "The original removes x from 6. The proposal reverses that difference.","The products are 24 and ~-4x~. At zero, ~24-4x~ agrees with the original value 24.");

section("Inside, around and between",reader,6,[50,52,55],"Mark the repeated quantity in the diagram. For area, multiply two lengths. For perimeter, add all sides. For a triangle, use the fact that its three interior angles total 180 degrees.",
  ["A garden plot","A rectangle is 3 m wide and ~x+2~ m long. Its area is ~3(x+2)=3x+6~ m². Its perimeter is ~2(x+2)+6=2x+10~ m."]);
expand("Area of a banner","A banner is 5 cm wide and ~x+7~ cm long. Give its area in cm² in expanded form.",
  [5,1,7],"5x+35","Think of one rectangle split into widths x and 7.",
  "The two areas are ~5x~ and 35 square centimetres.","The total is ~5(x+7)=5x+35~ cm².");
ask("Perimeter of a display","A rectangular display is ~2x~ cm long and ~x+4~ cm wide. Give its perimeter in cm in expanded and collected form.",
  "edgeSum",[2,1,4,6],"6x+8","The length and width each occur twice.",
  "One length and one width add to ~3x+4~.","Double the sum to get ~2(3x+4)=6x+8~. At x = 6 this is 44 cm.","collected");
ask("Equal base angles","Each base angle of an isosceles triangle is ~(x+8)~ degrees. Give the top angle in degrees as an expanded and collected expression in x.",
  "s7Angles",[42,8,0],"164-2x","Subtract the two equal angles from 180.",
  "The base angles total ~2(x+8)=2x+16~.","Subtract the entire sum. The top angle is ~180-2x-16=164-2x~. At x = 42 the top is 80°.","collected");
ask("Which describes the inside?","A rectangle has sides 4 m and ~x+3~ m. Which expression gives the area in square metres?",
  "s7Boxes",[4,1,3,0],"4x + 12","Multiply the sides to measure the inside.",
  "The area is ~4(x+3)=4x+12~ square metres.","The expression ~2x+14~ describes the perimeter in metres, which measures the boundary.",["2x + 14","4x + 3","4x + 12"]);
collectExtra("A pair of banners","3(x+4)+2(x+6)",[3,4,2,6],"5x+24",
  "Three copies of the first width give ~3x+12~. Two copies of the second give ~2x+12~.","Together the widths give ~5x+24~.");
collectExtra("A difference in perimeters","4(x+5)-2(x+7)",[4,5,-2,7],"2x+6",
  "The two expressions expand to ~4x+20~ and ~2x+14~.","Subtract both terms of the second expression. This gives ~2x+6~.");
collectExtra("One remaining variable term","5(x-2)-4(x-3)",[5,-2,-4,-3],"x+2",
  "The two contributions are ~5x-10~ and ~-4x+12~.","The x terms leave x and the constants give 2. The result is ~x+2~.");

section("Exit check",reader,6,[57,58,59],"Expand each bracket, collect like terms and use a numerical check. Explain one sign before revealing the answer.");
expand("Exit · two products","Expand ~6(3x-2)~.",
  [6,3,-2],"18x-12","Trace one product to each term.",
  "The x coefficient is ~6\\times3=18~ and the constant is ~6\\times(-2)=-12~.","Write ~18x-12~. At x = 1 the value is 6.");
audit("Exit · correct the sign","A pupil writes ~-3(x-7)=-3x-21~.",[-3,1,-7,-3,-21,0],"-3x+21",
  "The opposite of ~3x-21~ reverses both signs.","The correct expression is ~-3x+21~. At zero both it and the original bracket give 21.");
ask("Exit · expand then collect","Write ~4(x+2)+3(x-1)~ in expanded and collected form.",
  "joinRows",[4,2,3,-1],"7x+5","Multiply each group separately.",
  "The two groups give ~4x+8+3x-3~.","Collect to get ~7x+5~. At x = 2 the result is 19.","collected");

export const expandingBracketsDeck=assemble(lowerLessons[11],groups,cards,{model:"s7Boxes",seed:[3,1,4,0]},{
  hook:"Three packs each contain x counters and four spares. Someone writes ~3x+4~. How could a quick test with an empty main pack expose a missing product?",
  objective:"Apply the distributive law with a constant, keep the signs of all products and explain when an expansion is equivalent to its bracketed form.",
  success:"I can show each multiplication, collect the result and diagnose a missed factor or sign using a trial input.",
  codes:"7Ae.02 · 7Ae.03 · TWM.07",
  homework:"Make one bracket for the area of a rectangle and another for its perimeter. Expand both, including units. Write one tempting incorrect expansion and choose an input that exposes the mistake. Explain how to repair it.",
  examples,notes:[
    ["Expand","An outside factor multiplies every term. For example ~4(x+5)=4x+20~. The distributive law works for every allowed input."],
    ["Two products","For ~k(ax+b)~ the coefficient of x is ~ka~ and the constant is ~kb~. Use a separate arrow or column for each product."],
    ["Signs","Treat a minus sign in front of a bracket as a factor of −1. Subtract every term inside the bracket, so ~-(x-4)=-x+4~."],
    ["Collect","Expand each complete bracket before combining matching terms. Only the terms inside a bracket are multiplied by its outside factor."],
    ["Check","At x = 0 you see the constant. At x = 1 the coefficient also contributes. If the two results disagree at any input, a proposed expansion is wrong."],
    ["Explain","A box accounts for each product. Repeated groups explain why each term receives the same factor. Choose a clear method and justify it."]
  ]
});
