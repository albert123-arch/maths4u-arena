import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-algebra-basics",rules="lower-0862-s7-formulas";

function collect(title:string,task:string,model:Model,seed:number[],answer:string,hint:string,step:string,check:string){
  ask(title,task,model,seed,answer,hint,step,check,"collected");
}

section("Which pieces belong together?",reader,6,[1,2,4,6],"A term carries the sign in front of it. Like terms have the same letter part, including any powers. Their numerical multipliers are called coefficients. Collect by combining these numbers.",
  ["One kind of strip","A strip of length x joined to two more equal strips has length ~x+x+x=3x~. This is addition. Multiplying three copies of x would give ~x^3~."]);
collect("Join two beams","One beam is made of 3 pieces each of length x cm. Another has 5 of the same pieces. Join the beams. Write their total length in cm as one term.",
  "s7Lengths",[4,3,0,5,0],"8x","Count the equal pieces.",
  "The expression ~3x+5x~ contains eight copies of x.","The total is ~8x~. For 4 cm pieces this gives 32 cm.");
ask("Spot a false match","Someone writes ~3x+2=5x~. Which trial value proves this is not always true?",
  "s7Lengths",[1,3,2,5,0],"x = 2","Find an input that makes the two sides different.",
  "At 1 the two values are both 5. This agreement does not prove the rule.","At 2, the values are 8 and 10. A constant 2 cannot be counted as two x pieces.",["x = 1","x = 2","No such input"]);
collect("Read a missing coefficient","Collect ~x+6x~.",
  "zeroPairs",[1,6,0],"7x","A single x is one copy of x.",
  "The coefficients are 1 and 6.","Their sum is 7, so the result is ~7x~.");
collect("One matching pair","Collect ~4x+3y+2x~.",
  "termLanes",[4,3,2,0],"6x+3y","Only two terms have exactly the letter part x.",
  "There are ~4+2=6~ copies of x and three copies of y.","The result is ~6x+3y~. The two letters may stand for different values.");
collect("A fixed amount stays","Collect ~5x+7+3x~.",
  "s7Lengths",[3,5,7,3,0],"8x+7","The 7 counts single units, not x pieces.",
  "Five x pieces and three x pieces give ~8x~.","The seven fixed units stay separate. This gives ~8x+7~.");
collect("Count each kind","Collect ~x+4y+2x+y~.",
  "termLanes",[1,4,2,1],"3x+5y","Count both unnumbered letters as single copies.",
  "The x count is ~1+2=3~. The y count is ~4+1=5~.","Write ~3x+5y~. Adding these as eight copies of x would lose the distinction.");

section("Build a length",reader,5,[7,10,12],"Draw one bar for each part. Short fixed extensions count in ordinary units. Group all equal sections and then combine the extensions.",
  ["Join and collect","Lengths ~2x+3~ and ~x+4~ have combined length ~3x+7~. The three x pieces scale with x, while the seven extra units remain fixed."]);
collect("Two tracks","Track A is ~2x+5~ m long and track B is ~4x+3~ m long. Write their total length in collected form.",
  "s7Lengths",[5,2,5,4,3],"6x+8","Count the repeated pieces and the extra metres separately.",
  "The tracks have six x pieces and ~5+3=8~ extra metres.","Their total is ~6x+8~ m.");
collect("Three blocks","A row of blocks has lengths ~x+2~, ~x+2~ and ~3x~ in metres. Collect their total length.",
  "s7Lengths",[4,2,4,3,0],"5x+4","First join the two equal blocks.",
  "The first two blocks give ~2x+4~.","Adding ~3x~ gives ~5x+4~ m.");
collect("A frame without joins","A rectangular frame has length ~3x~ cm and width ~2x~ cm. Find its perimeter as one term.",
  "edgeSum",[3,2,0,3],"10x","Include both lengths and both widths.",
  "The lengths contribute ~6x~ and the widths ~4x~.","The frame uses ~10x~ cm.");
collect("A frame with extensions","A rectangle has length ~4x~ cm and width ~x+3~ cm. Give its perimeter in collected form.",
  "edgeSum",[4,1,3,4],"10x+6","The extra 3 cm occurs on both widths.",
  "The long sides give ~8x~. The two widths give ~2x+6~.","The total is ~10x+6~ cm.");
collect("Part of a rail removed","A rail measures ~7x+8~ cm. A section of length ~3x~ cm is removed. Collect the remaining length.",
  "s7Lengths",[6,7,8,3,0],"4x+8","The part removed has no fixed end.",
  "Subtract the three x pieces from seven to get four.","The eight extra centimetres remain. The answer is ~4x+8~ cm.");
collect("A shared end cancels","Two planks have lengths ~6x+9~ cm and ~2x+9~ cm. Give the excess of the first length over the second as one term.",
  "s7Lengths",[3,6,9,2,9],"4x","Remove the matching extensions.",
  "The fixed parts cancel because ~9-9=0~.","The difference is ~6x-2x=4x~ cm.");

section("Read off coefficients",reader,5,[13,16,18],"A coefficient may be positive, negative or zero. Keep a subtraction sign with its term when you move terms. If the collected coefficient is zero, that term disappears.",
  ["The sign travels","In ~5x-2y-7x+y~, the x numbers are 5 and −7, while the y numbers are −2 and 1. The result is ~-2x-y~."]);
const counts="After collecting, give the coefficient of x and then the coefficient of y. ";
ask("Start with a single x",counts+"Use ~x+3y+4x+2y~.",
  "termLanes",[1,3,4,2],[5,5],"Use 1 for the first coefficient.",
  "The x numbers sum to 5 and the y numbers also sum to 5.","The result is ~5x+5y~. The coefficients match but the letters differ.","ordered");
ask("Keep the minus sign",counts+"Use ~6x+2y-4x+5y~.",
  "termLanes",[6,2,-4,5],[2,7],"Move the term −4x together.",
  "Combine ~6-4=2~ and ~2+5=7~.","The expression is ~2x+7y~.","ordered");
ask("A larger subtraction",counts+"Use ~3x+8y-7x-2y~.",
  "termLanes",[3,8,-7,-2],[-4,6],"Subtracting seven copies from three leaves a negative count.",
  "The x coefficient is ~3-7=-4~. The y coefficient is ~8-2=6~.","The result is ~-4x+6y~.","ordered");
ask("A lane empties",counts+"Use ~4x+5y-4x+2y~.",
  "termLanes",[4,5,-4,2],[0,7],"Write zero if a letter disappears.",
  "Four positive x terms cancel four negative ones.","The x coefficient is 0 and the y coefficient is 7. Only ~7y~ remains.","ordered");
ask("Start with a negative",counts+"Use ~-x+3y+6x-8y~.",
  "termLanes",[-1,3,6,-8],[5,-5],"The coefficient of −x is −1.",
  "The x total is ~-1+6=5~. The y total is ~3-8=-5~.","Write ~5x-5y~.","ordered");
ask("Both lanes change sign",counts+"Use ~-3x-6y+2x+4y~.",
  "termLanes",[-3,-6,2,4],[-1,-2],"Check each total against zero.",
  "For x, ~-3+2=-1~. For y, ~-6+4=-2~.","The expression is ~-x-2y~. The coefficient −1 is still present even though the 1 is not written.","ordered");

section("Combine signed groups",reader,5,[19,22,24],"A positive and a negative copy make a zero pair. When adding several signed coefficients, collect convenient pairs first and check the sign of what remains.",
  ["Take away more than you have","For ~4x-6x+x~, pair four positive copies with four negative copies. That leaves ~-2x+x=-x~. At x = 3 the value is −3."]);
collect("Two deductions","Write ~9x-2x-4x~ as one term.",
  "zeroPairs",[9,-2,-4],"3x","There are six negative copies altogether.",
  "Combine the coefficients as ~9-2-4=3~.","Three positive copies survive, giving ~3x~.");
collect("Cross zero","Collect ~4x-9x+2x~.",
  "zeroPairs",[4,-9,2],"-3x","Compare the six positive copies with nine negative ones.",
  "Six positive and six negative copies cancel.","Three negative copies remain, giving ~-3x~.");
collect("A single negative term","Reduce ~2x-7x+4x~ to one term.",
  "zeroPairs",[2,-7,4],"-x","Count the six positive copies.",
  "The signed total is ~2-7+4=-1~.","A coefficient of −1 is written with a minus sign alone, giving ~-x~.");
collect("A negative start","Collect ~-8x+11x-x~.",
  "zeroPairs",[-8,11,-1],"2x","Remember the last coefficient is −1.",
  "The two negative groups make −9 copies.","Eleven positive copies cancel those nine and leave ~2x~.");
collect("A pair disappears","Collect ~7x-3x-7x~.",
  "zeroPairs",[7,-3,-7],"-3x","Which two groups are opposites?",
  "The terms ~7x~ and ~-7x~ sum to zero.","The remaining term is ~-3x~.");
collect("Subtract a negative group","Write ~5x-(-2x)+x~ as a single term.",
  "zeroPairs",[5,2,1],"8x","Subtracting a negative group adds its opposite.",
  "The expression becomes ~5x+2x+x~.","The coefficients give ~5+2+1=8~, so write ~8x~.");

section("Separate the letters",reader,5,[25,28,30],"Group each letter with its matches. Check the unsimplified and collected expressions with unequal trial values for x and y. A wrong match can be hidden if x and y happen to be equal.",
  ["Keep the letters separate","~2x+5y-3x+y~ gives ~-x+6y~. At x = 2 and y = 3, both expressions give 16."]);
collect("Interleaved terms","Collect ~7x+4y-3x+2y~.",
  "termLanes",[7,4,-3,2],"4x+6y","Combine the first and third terms.",
  "The x total is ~7-3=4~. The y total is ~4+2=6~.","The expression becomes ~4x+6y~.");
collect("Two negative groups","Collect ~-2x+3y-6x-5y~.",
  "termLanes",[-2,3,-6,-5],"-8x-2y","Both x groups are negative.",
  "The x total is ~-2-6=-8~ and the y total is ~3-5=-2~.","Write ~-8x-2y~.");
collect("Read the y term first","Simplify ~8y-4x-3y+9x~ by collecting like terms.",
  "termLanes",[-4,8,9,-3],"5x+5y","Move the sign along with each term.",
  "The two x terms give ~-4x+9x=5x~.","The two y terms give ~8y-3y=5y~, leaving ~5x+5y~.");
collect("Only y remains","Collect ~2y+5x-9y-5x~.",
  "termLanes",[5,2,-5,-9],"-7y","Look for an opposite pair.",
  "The x terms cancel.","The y terms combine to ~2y-9y=-7y~.");
collect("Restore single copies","Collect ~3x-4y-2x+5y~.",
  "termLanes",[3,-4,-2,5],"x+y","Each coefficient ends up positive.",
  "The coefficients are ~3-2=1~ and ~-4+5=1~.","Write ~x+y~. The coefficient 1 need not be shown.");
collect("A different ending","Write ~-6y+x+2y-4x~ in collected form.",
  "termLanes",[1,-6,-4,2],"-3x-4y","The unnumbered x contributes one positive copy.",
  "Combine x terms as ~x-4x=-3x~ and y terms as ~-6y+2y=-4y~.","This gives ~-3x-4y~.");

const wall="Each upper brick equals the sum of the two touching bricks underneath. ";
section("Build an algebra wall",reader,5,[31,32,36],"Add from the bottom up. Keep the two middle sums on separate lines. The bottom centre is included twice at the top.",
  ["Two routes to the top","With bottom ~x,2y,3x~, the next row is ~x+2y~ and ~2y+3x~. Adding these gives ~4x+4y~."]);
collect("A wall with one letter",wall+"The bottom row is ~3x,2x,-x~. Give the collected top brick.",
  "s7Pyramid",[3,2,-1,0,6],"6x","The middle row has two sums.",
  "The left sum is ~3x+2x=5x~. The right sum is ~2x-x=x~.","The top is ~5x+x=6x~.");
collect("The centre has a different letter",wall+"The bottom row is ~4x,-3y,2x~. Give the collected top brick.",
  "s7Pyramid",[4,-3,2,1,6],"6x-6y","The two x terms appear once each. The centre appears twice.",
  "The middle bricks are ~4x-3y~ and ~2x-3y~.","Their sum is ~6x-6y~.");
ask("Read a wall by coefficients",wall+"The bottom row is ~-2x,3y,7x~. Give the x and y coefficients at the top in order.",
  "s7Pyramid",[-2,3,7,1,6],[5,6],"Use the bottom row directly, doubling only the centre.",
  "The x coefficient is ~-2+7=5~.","The y coefficient is ~3+3=6~. The top is ~5x+6y~.","ordered");
ask("One unstable brick",wall+"The bottom is ~5x,-2x,4x~. Give the coefficient of x at the top, then its new value if the centre changes to ~-x~.",
  "s7Pyramid",[5,-2,4,0,6],[5,7],"Work out how many times the centre contributes.",
  "The original coefficient is ~5-4+4=5~.","Increasing the centre coefficient by one adds two at the top. The new coefficient is 7.","ordered");
ask("Opposite ends",wall+"With bottom ~-6x,4y,6x~, give the top coefficients of x and y in order.",
  "s7Pyramid",[-6,4,6,1,6],[0,8],"Look for matching opposite x terms.",
  "The ends cancel so the x coefficient is 0.","Twice the centre gives ~8y~, making the y coefficient 8.","ordered");
ask("Collect and test","For ~4x-7y-6x+8y~, give the coefficient of x, the coefficient of y, and the value when x = 3 and y = 5.",
  "termLanes",[4,-7,-6,8],[-2,1,-1],"Collect before substituting.",
  "The terms give ~-2x+y~, with coefficients −2 and 1.","Substitute ~x=3~ and ~y=5~ to get ~-6+5=-1~.","ordered");
ask("Find the missing counts","The expression ~ax+by+3x-5y~ collects to ~7x-2y~. Give a then b.",
  "termLanes",[1,1,3,-5],[4,3],"What added to 3 gives 7? What reduced by 5 gives −2?",
  "The x counts give ~a+3=7~, so ~a=4~.","The y counts give ~b-5=-2~, so ~b=3~.","ordered");

function products(task:string,title:string,v:number[],answer:string,reason:string,check:string){
  collect(title,"Collect the matching products and any other like terms in ~"+task+"~.","s7Products",[...v,0],answer,
    "Read yx as xy before combining coefficients. Keep x alone and y alone separate.",reason,check);
}

section("Compare products in a different order",rules,5,[38,42,47],"Multiplication is commutative. The products xy and yx have exactly the same value for all x and y. The term x on its own has a different letter part.",
  ["An area model","A rectangle of width x and length y has area xy. Turn it through a right angle and read the area as yx. The area is unchanged. So ~2xy+yx=3xy~."]);
products("xy+yx","Rotate one rectangle",[1,1,0,0],"2xy",
  "Write the second product as xy too.","One copy plus one copy gives ~2xy~.");
products("3xy+5yx","Two orders, one product",[3,5,0,0],"8xy",
  "Both products contain one x and one y.","Add the coefficients 3 and 5 to get ~8xy~.");
products("8yx-2xy","Remove a pair of areas",[-2,8,0,0],"6xy",
  "Rewrite the first term as ~8xy~.","Subtracting two copies leaves ~6xy~.");
products("xy-6yx","More negative copies",[1,-6,0,0],"-5xy",
  "The first coefficient is 1.","The product count is ~1-6=-5~, giving ~-5xy~.");
products("7yx+2xy+x","A strip among rectangles",[2,7,1,0],"9xy+x",
  "The rectangles give ~7xy+2xy=9xy~.","The strip has no y. The result is ~9xy+x~.");
products("4xy+3y-2yx","A y term stays",[4,-2,0,3],"2xy+3y",
  "The two matching product terms give ~4xy-2xy=2xy~.","Add the remaining ~3y~ to get ~2xy+3y~.");
products("5x+2yx+3xy","A repeated coefficient",[3,2,5,0],"5xy+5x",
  "The products give five copies of xy.","Five copies of x still have no y. Write ~5xy+5x~.");
products("6xy-6yx+4y","Products cancel",[6,-6,0,4],"4y",
  "Six positive and six negative copies of xy cancel.","Only ~4y~ remains.");
products("4yx+3x-xy-2y","Two single letters",[-1,4,3,-2],"3xy+3x-2y",
  "Four copies of xy minus one give three.","Keep both single-letter terms. The result is ~3xy+3x-2y~.");
products("-2xy-3yx+x-y","Two negative products",[-2,-3,1,-1],"-5xy+x-y",
  "Both product terms are negative. The sum of their coefficients is −5.","The expression is ~-5xy+x-y~.");

section("Choose the clearest form",rules,6,[48,50,53,56],"Compare the letter parts and the operation between them. Multiply numerical factors within a product. Add coefficients only when the letter parts match.",
  ["Multiplication before collection","~2x\\times3y=6xy~. If another ~xy~ is added, the collected result is ~7xy~. The 2 and 3 were multiplied before the extra copy was counted."]);
ask("Clear notation","Which expression is equivalent to ~3yx+2xy~ and written as one collected term?",
  "s7Products",[2,3,0,0,0],"5xy","Change the order of the letters in the first product.",
  "Three copies of xy and two more give ~5xy~.","The expression ~3xy+2xy~ is equivalent but still has two terms. The coefficients are added, not multiplied.",["6xy","5xy","3xy + 2xy"]);
products("2x\\times3y+yx","A product and one extra copy",[6,1,0,0],"7xy",
  "The multiplication gives ~6xy~. The term yx contributes one more copy.","The total is ~7xy~.");
products("4y\\times2x-3xy","Multiply before subtracting",[-3,8,0,0],"5xy",
  "The first product equals ~8yx=8xy~.","Removing three copies gives ~5xy~.");
products("2xy+3yx+4x-2x","Two families",[2,3,2,0],"5xy+2x",
  "The product count is ~2+3=5~. The x count is ~4-2=2~.","Write ~5xy+2x~.");
products("3yx-5xy-y+4y","The positive y total",[-5,3,0,3],"-2xy+3y",
  "The product count is ~3-5=-2~. The y count is ~-1+4=3~.","The combined form is ~-2xy+3y~.");
collect("Power or product","Collect ~3x^2+2x-x^2+5x~.",
  "squareLane",[2,7,0,3],"2x^2+7x","A square term and a single x are different kinds.",
  "The squares give ~3x^2-x^2=2x^2~. The single copies give ~2x+5x=7x~.","The result is ~2x^2+7x~. At 3 this gives ~18+21=39~.");
collect("Recognise a repeated factor","Collect ~x\\times x+4x^2-2x~.",
  "squareLane",[5,-2,0,2],"5x^2-2x","Write x times x as a square.",
  "The first product gives one square. Four more give five squares.","The term −2x stays separate. The result is ~5x^2-2x~.");
collect("A square cancels","Write ~6x^2+4x-6x^2+5~ in collected form.",
  "squareLane",[0,4,5,2],"4x+5","Find the two terms that sum to zero.",
  "The terms ~6x^2~ and ~-6x^2~ cancel.","A linear term and a constant remain, giving ~4x+5~.");
ask("Challenge a shortcut","A learner claims ~2xy+3x=5xy~. Which substitution disproves this?",
  "s7Products",[2,0,3,0,0],"x = 2 and y = 3","The case y = 1 can hide the mistake.",
  "At x = 2 and y = 3, the left side is ~2\\times2\\times3+3\\times2=18~. The right side is 30.","They differ. When x = 0 both sides vanish, and when y = 1 both sides equal 5x.",["x = 0 and y = 4","x = 2 and y = 1","x = 2 and y = 3"]);

section("Find and repair an error",reader,6,[57,59,61],"Check a claimed simplification. Then reverse a sum to find a missing term. If the unknown is the centre brick, remember that two routes lead from it to the top.",
  ["Work downwards","If an upper sum is ~7x~ and its left input is ~2x~, the missing input is ~7x-2x=5x~. Rebuild the wall to check."]);
collect("Repair a sign","A student simplifies ~8x-5y-3x+2y~ to ~5x-7y~. Give the corrected expression in collected form.",
  "termLanes",[8,-5,-3,2],"5x-3y","The final sign is positive.",
  "The x total is ~8-3=5~. The y total is ~-5+2=-3~.","The correct expression is ~5x-3y~. Putting x = 0 and y = 1 distinguishes −3 from −7.");
collect("Correct a product","A pupil changes ~2xy+4yx-3x~ into ~3xy~. Give the correct collected expression.",
  "s7Products",[2,4,-3,0,0],"6xy-3x","Did the last term contain a factor of y?",
  "The first two groups have six copies of xy. The last term has a different letter part.","The result is ~6xy-3x~. At x = 1 and y = 2 this gives 9. The incorrect expression gives 6.");
collect("Recover a lower corner",wall+"The bottom centre is ~3x~ and the right brick is ~2x~. The top is ~15x~. Find the missing bottom left brick.",
  "s7Pyramid",[7,3,2,0,1],"7x","Find the right middle brick, then subtract it from the top.",
  "The right sum is ~5x~, so the left sum must be ~15x-5x=10x~.","Subtract ~3x~ from the left sum to recover ~7x~.");
ask("The missing centre",wall+"The bottom corners are ~2x~ and ~4x~. The top is ~14x~. Which expression belongs in the bottom centre?",
  "s7Pyramid",[2,4,4,0,2],"4x","After removing the corners, the remainder counts the centre twice.",
  "The two corners total ~6x~. The two centre contributions total ~14x-6x=8x~.","The centre is half of that, ~4x~. The middle row checks as ~6x~ and ~8x~.",["8x","4x","2x"]);
collect("A wall with two letters",wall+"The bottom corners are ~6x~ and ~-2x~. The top is ~4x-8y~. Find the missing centre brick.",
  "s7Pyramid",[6,-4,-2,1,2],"-4y","Remove the combined x terms from the top.",
  "The corners account for ~6x-2x=4x~. The rest, ~-8y~, is twice the centre.","One centre brick must be ~-4y~. Its two contributions add to ~-8y~.");

section("Fractions of the same whole",reader,7,[62,64,67],"Keep x as one whole. To combine fractions of x, work with the fractions as coefficients and keep the letter. Compare the strips, choose a common denominator and reduce the result.",
  ["Two parts of a strip","A third of x and a quarter of x give ~\\frac{4x}{12}+\\frac{3x}{12}=\\frac{7x}{12}~. Type 7x/12."]);
function strip(title:string,task:string,v:number[],answer:string,why:string,check:string){
  ask(title,task+" Write the missing amount as an expression in x.","s7Strips",v,answer,
    "Express both parts using equal-sized sections of the same x strip. Type a result such as 3x/4.",why,check,"expression");
}
strip("Finish the same strip","A strip of length x is cut into fifths. Use one fifth and then two more fifths. What is the total length used?",
  [1,5,2,5,0],"3x/5","One fifth and two fifths make three fifths.","This is ~\\frac{3x}{5}~. For x = 10 the lengths 2 and 4 add to 6.");
strip("What remains?","From seven eighths of x, remove three eighths of x. What length remains?",
  [7,8,3,8,1],"x/2","The difference is ~\\frac{7x}{8}-\\frac{3x}{8}=\\frac{4x}{8}~.","Reduce to ~\\frac{x}{2}~. Four eighths cover half of the whole.");
strip("Half and a third","One part is half of x and the next part is a third of x. What is their combined length?",
  [1,2,1,3,0],"5x/6","Use sixths. The pieces measure ~\\frac{3x}{6}~ and ~\\frac{2x}{6}~.","Together they give ~\\frac{5x}{6}~. If x = 12 the total is 10.");
strip("Find the extra length","How much longer is three quarters of x than one sixth of x, for a positive length x?",
  [3,4,1,6,1],"7x/12","Convert both to twelfths. The first is nine twelfths and the second is two twelfths.","The extra length is ~\\frac{7x}{12}~. At x = 12 the lengths are 9 and 2.");
strip("Longer than a whole","Add five sixths of x to two thirds of x. What is the new total?",
  [5,6,2,3,0],"3x/2","Convert two thirds to four sixths. The total is nine sixths of x.","Reduce to ~\\frac{3x}{2}~. This is one and a half times x.");
strip("A signed difference","Subtract five sixths of x from one third of x. What signed amount do you obtain?",
  [1,3,5,6,1],"-x/2","Work in sixths. Subtract five sixths from two sixths.","The result is ~-\\frac{3x}{6}=-\\frac{x}{2}~. Try x = 6 to check that ~2-5=-3~.");
strip("Recover a part","Two lengths add to five sixths of x. One is a quarter of x. How long is the other?",
  [5,6,1,4,1],"7x/12","Use the total minus the known part. Five sixths is ten twelfths, and a quarter is three twelfths.","The missing part is ~\\frac{7x}{12}~. Add back three twelfths to check the total.");

section("Exit check",reader,5,[69,70,71],"Group by letter part. Check the sign, the power of each letter and whether a copy has been counted twice.");
collect("Exit · signed groups","Write ~5x-2y-8x+7y~ in collected form.",
  "termLanes",[5,-2,-8,7],"-3x+5y","Count the two x groups, then the two y groups.",
  "The coefficient totals are ~5-8=-3~ and ~-2+7=5~.","The result is ~-3x+5y~.");
collect("Exit · matching products","Collect ~3yx+2x+4xy~.",
  "s7Products",[4,3,2,0,0],"7xy+2x","Rewrite yx in the opposite order.",
  "The products contribute seven copies of xy.","The two copies of x remain separate, giving ~7xy+2x~.");
collect("Exit · read the pyramid",wall+"Bottom row ~5x,-2y,-x~. Give the top in collected form.",
  "s7Pyramid",[5,-2,-1,1,6],"4x-4y","Add the ends and twice the centre.",
  "The two ends give ~5x-x=4x~.","Twice the centre is ~-4y~. The top is ~4x-4y~.");

export const likeTermsDeck=assemble(lowerLessons[10],groups,cards,{model:"termLanes",seed:[4,2,-1,3]},{
  hook:"A builder has four x pieces and two y pieces. Another box adds three y pieces but takes away one x piece. Can you describe the result without knowing the lengths?",
  objective:"Collect like terms by adding signed coefficients. Recognise matching products, recover a missing term and explain why an incorrect simplification fails.",
  success:"I can group terms with matching letters and powers, explain my signs, and check a proposed rule by substitution.",
  codes:"7Ae.02 · 7Ae.03 · TWM.07",
  homework:"Build a wall with three algebra bricks on the bottom and ~6x+4y~ at the top. Make a second wall with the same top. Give a partner one wall with a missing brick and ask them to recover and check it.",
  examples,notes:[
    ["Term and coefficient","In ~7x-3y+2~, the terms are ~7x~, ~-3y~ and 2. The coefficient of y is −3. A bare x has coefficient 1."],
    ["Like terms","The letters and their powers must match. Add or subtract their coefficients. Keep different kinds separate."],
    ["Reorder a product","Multiplication can be reordered. This makes xy and yx the same product. A lone x or y cannot be collected with xy."],
    ["Zero pairs","Equal opposite terms cancel. If every term cancels, write 0. An empty coefficient lane contributes nothing."],
    ["Fractions","Treat x as the same whole each time. Use a common denominator and combine the numerators. Keep the common letter."],
    ["Critique","Try unequal values for different letters. One disagreement rules out an incorrect claim. To justify equivalence explain how every term has been counted."]
  ]
});
