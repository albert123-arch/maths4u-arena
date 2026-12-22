import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const linear="equations-linear-simultaneous",bounds="inequalities-solving-linear",square="manipulation-complete-square",
  roots="equations-quadratic",cancel="af-factorise-and-restrict",graph="inequalities-graph-regions",
  factors="manipulation-quadratic-cubic-factors",combine="af-algebraic-denominators";

section("Two clues, one pair",linear,7,[1,3],"Define both unknowns, eliminate one and use the original totals to check both.",
  ["Two batches","Three small bags and one large bag weigh 17 kg. One small and one large weigh 9 kg. Subtract the second equation from the first. Two small bags weigh 8 kg, so each weighs 4 kg. A large bag weighs 5 kg. Check 3 × 4 + 5 = 17."]);
ask("Trail badges","A walker collects 17 badges. Each is worth either 2 or 5 points. The total is 61 points. How many two-point badges and how many five-point badges did she earn, in that order?",
  "slCount",[17,6,0],[8,9],"Start by valuing every badge at two points.","The extra 61 − 34 = 27 points come from upgrades worth three points each.","There are 27 ÷ 3 = 9 five-point badges and 17 − 9 = 8 two-point badges. Check 16 + 45 = 61.","ordered");
ask("A missing coordinate","A point on ~2x+3y=16~ also lies on ~x-2y=-6~. A plotter records only its y-coordinate. What number does it record?",
  "slTest",[30,5,3,1,0],4,"Write x in terms of y using the second line.","Replace x by 2y − 6. Then 4y − 12 + 3y = 16.","So 7y = 28 gives y = 4. With x = 2 both equations hold.");
ask("A fractional setting","Two calibration readings satisfy ~3x-2y=7~ and ~6x+5y=32~. Find the exact settings x and y in that order.",
  "slScale",[35,1,1,1,0],["11/3","2"],"Double the first reading, including its right side.","Subtract 6x − 4y = 14 from the second equation to get 9y = 18.","Then y = 2, so 3x = 11 and x = 11/3. Check 22 + 10 = 32.","ordered");

section("Read the endpoints",bounds,4,[4,5],"Interpret a ray and a bounded interval before using any algebra.",
  ["A closed limit","A sensor accepts readings above −4 and up to 1 inclusive. Its interval is ~-4<t\\leq1~. The dot at −4 is open, while the dot at 1 is filled. The smallest integer reading is −3."]);
ask("One dot and a ray","A number line has a hollow dot at 3 and shading to its left. Select every reading in the shaded set.",
  "iqRay",[3,0,0,6],"−7|2.9","Find the direction, then test the endpoint.","Left of 3 means x < 3. The hollow dot excludes 3 itself.","Both −7 and 2.9 lie to the left. Neither 3 nor 3.1 qualifies.",["−7","2.9","3","3.1"]);
ask("The whole steps","A stepping motor accepts integer displacements d with ~-2.5\\leq d<3~. List every possible displacement, including zero.",
  "iqBetween",[-5,6,1,0,0],[-2,-1,0,1,2],"Begin at the first integer to the right of −2.5.","The lower limit allows −2 but excludes −3.","The upper endpoint 3 is open. Count through −2, −1, 0, 1, 2.");

section("Extended · choose the form",square,6,[6,8],"Choose a square, a pair of roots or a quotient to make the requested information visible.",
  ["A height in disguise","Complete the square in ~x^2+6x+14~. Adding and subtracting 9 gives ~(x+3)^2+5~. Its minimum is 5 at x = −3. In particular, there is no real x for which the expression vanishes."]);
ask("Lowest running cost","A cost index is ~2x^2-12x+23~ for real x. Write it as ~2(x-h)^2+k~. Enter h followed by k.",
  "csMatch",[2,-12,23,0],[3,5],"Factor 2 out of the quadratic and linear terms first.","Inside the brackets, x² − 6x = (x − 3)² − 9.","Restoring the factor gives 2(x − 3)² − 18 + 23 = 2(x − 3)² + 5.","ordered");
ask("Two intersections","The graph ~y=3x^2-7x~ meets the line ~y=6~. Give both x-coordinates exactly.",
  "qfBranches",[3,-7,-6,0],["-2/3","3"],"Put both intersections into one zero equation.","~3x^2-7x-6=(3x+2)(x-3)~.","Setting either factor to zero gives −2/3 or 3. Each gives y = 6.");
ask("A hole in a rule","Reduce ~\\frac{x^2+3x-28}{x-4}~ to a linear expression. Record the excluded input in your working.",
  "arSingle",[-4,7,4,0],"x+7","The root 4 gives a common bracket.","The numerator factors as (x − 4)(x + 7). Divide top and bottom by x − 4 for x ≠ 4.","The result is x + 7. Although this line gives 11 at x = 4, the original rule is undefined there.","reduced");

section("Switch representations",linear,5,[9,11],"Connect a graph with its equations and turn a written tolerance into a number line.",
  ["Meeting a fixed level","At the meeting of y = 6 and 2x + y = 8, substitute 6 for y. The equation becomes 2x = 2. The point (1, 6) lies on both lines."]);
ask("The vertical rail","A rail runs along x = −2. A cable follows y − x = 3. At what height y does the cable cross the rail?",
  "slGraph",[6,0,0,0,0],1,"Use the coordinate fixed by the rail.","Substitution gives y − (−2) = 3.","So y + 2 = 3, which puts the crossing at (−2, 1).");
ask("Two balance trays","Two blue weights and three gold weights total 19 g. Four blue and one gold total 23 g. Give the mass in grams of one blue weight, then one gold weight.",
  "slScale",[62,1,1,0,0],[5,3],"Double the first total to match the blue weights.","Four blue and six gold weigh 38 g. Remove four blue and one gold to leave five gold weighing 15 g.","A gold weight is 3 g. Four blue weigh 20 g, so one blue is 5 g.","ordered");
ask("Tolerances on a dial","The permitted error e is greater than −4 mm and at most 1.5 mm. Choose the two correct endpoint descriptions.",
  "iqBetween",[-8,3,0,1,0],"Open at −4|Closed at 1.5","Ask if equality is allowed at each end.","Greater than −4 rules out equality. At most 1.5 allows it.","The interval is ~-4<e\\leq1.5~, with an open left end and a closed right end.",["Closed at −4","Open at −4","Closed at 1.5","Open at 1.5"]);

section("Extended · overlapping limits",graph,5,[12,13],"Test each boundary and retain only the shared region. Optimisation is optional enrichment.",
  ["A strict boundary","With x ≥ 1 and x + y < 6, both (1, 4) and (2, 4) meet the first rule. Only (1, 4) satisfies the second. The line x = 1 is solid, but x + y = 6 is dashed."]);
ask("On the right side","A dashed boundary is given by ~2x+y=4~. The allowed side contains (3, 0). Select all allowed points.",
  "rgSlant",[6,3,0,0,0],"(2, 1)|(1, 3)","Use the known point to decide which inequality sign is correct.","At (3, 0) the total is 6, so the rule is 2x + y > 4.","The four totals in order are 4, 5, 5 and 2. Equality is excluded.",["(2, 0)","(2, 1)","(1, 3)","(0, 2)"]);
ask("A column of pins","A pinboard accepts integer points with x ≥ 1, y ≥ 1 and 2x + y ≤ 7. How many pins can be placed in the column x = 2, with one pin per point?",
  "rgDots",[3,2,2,0,0],3,"Hold x fixed while y changes.","At x = 2, the final inequality gives y ≤ 3.","The possible heights are 1, 2 and 3, so three pins fit.");
ask("Optional enrichment · signal strength","For non-negative real x and y, ~x+2y\\leq8~ and ~2x+y\\leq10~. Find the largest possible signal strength ~4x+5y~.",
  "lpLevel",[10,4,5,12,0],26,"Compare the four corners of the feasible region.","The axes give (0, 0), (5, 0) and (0, 4). Solve the two boundary equations to find (4, 2).","The linear score at these points is 0, 20, 20 and 26 respectively. The maximum is 26 at (4, 2).");

section("Extended · structure before expansion",factors,5,[15,16],"Find the cross-products, use the zero-product rule and preserve restrictions when cancelling.",
  ["Two different destinations","For ~2x^2-9x+4~, split −9x into −8x and −x. Grouping gives 2x(x − 4) − (x − 4) = (2x − 1)(x − 4). This is the factorisation. Only when the product equals zero do we get x = 1/2 or x = 4."]);
ask("Split a positive middle term","Factorise fully ~6x^2+13x-5~.",
  "faPair",[6,13,-5,1,1],"(3x-1)(2x+5)","Seek integers with product −30 and sum 13.","Use 15 and −2 to write 6x² + 15x − 2x − 5.","Group to obtain 3x(2x + 5) − (2x + 5) = (3x − 1)(2x + 5).","factorised");
ask("One allowed length","A rectangular sail measures ~x+1~ m by ~2x-1~ m. The area is 14 m². Find the positive value of x.",
  "qfWindow",[2,1,-15,0],"5/2","Both sides must be positive. Set their product equal to 14.","Expanding gives 2x² + x − 15 = 0, which is (2x − 5)(x + 3) = 0.","Reject x = −3. At x = 5/2 the lengths are 3.5 m and 4 m, giving 14 m².");
ask("A surviving denominator","Simplify ~\\frac{x^2-x-12}{x^2-9}~. Keep both forbidden inputs in your working.",
  "arCancel",[3,-4,-3,-3],"(x-4)/(x-3)","Factor both quadratics first.","The top is (x + 3)(x − 4). The bottom is (x + 3)(x − 3).","Cancel x + 3 to obtain ~\\frac{x-4}{x-3}~. Both −3 and 3 remain excluded.","reduced");

section("Extended · carry exact values",roots,5,[18,19],"Keep the radical exact until the final division. Then distinguish a continuous boundary from an integer limit.",
  ["Both terms are divided","If a formula gives ~x=\\frac{6\\pm\\sqrt{20}}{4}~, use ~\\sqrt{20}=2\\sqrt5~. Cancel the common factor 2 across the whole numerator and denominator to get ~x=\\frac{3\\pm\\sqrt5}{2}~."]);
ask("Gate width · simplify the radical","A design equation has discriminant 72. Write ~\\sqrt{72}=a\\sqrt{b}~ with positive integers a and b and b as small as possible. Enter a, then b.",
  "rnRoot",[72,1,1],[6,2],"Find the largest square factor of 72.","72 = 36 × 2, so ~\\sqrt{72}=\\sqrt{36}\\sqrt2~.","The result is ~6\\sqrt2~. No square factor greater than 1 remains under the root.","ordered");
ask("Gate width · take the positive solution","A gate width x in metres satisfies ~x^2-8x-2=0~. Give its positive solution in the form ~p+q\\sqrt2~ by entering p and then q.",
  "qfSigns",[1,-8,-2,0],[4,3],"Use 64 − 4(1)(−2) under the square root.","~x=\\frac{8\\pm\\sqrt{72}}2=4\\pm3\\sqrt2~.","Since 18 > 16, ~3\\sqrt2>4~. The minus sign gives a negative length. Use ~4+3\\sqrt2~.","ordered");
ask("Packing · a fixed order","Counts x and y of two types of parcel obey ~x+2y\\leq8~ and ~2x+y\\leq9~. If x = 3, find the largest permitted whole number y.",
  "lpPlan",[9,3,3],2,"Work out both upper limits.","The first gives y ≤ 2.5. The second gives y ≤ 3.","Both must hold. The largest permitted integer is 2, with totals 7 and 8.");
ask("Optional enrichment · choose the order","Non-negative whole numbers of parcels x and y obey ~x+2y\\leq8~ and ~2x+y\\leq9~. An order earns ~3x+4y~ credits. What is the greatest possible number of credits?",
  "lpWhole",[9,3,4,3,0],18,"For each possible x take the greatest permitted y.","For x = 0, 1, 2, 3, 4 the greatest y values are 4, 3, 3, 2, 1. Larger x would break the second limit.","The scores are 16, 15, 18, 17, 16. Choose (2, 3) for 18 credits.");

section("Mixed problems · signs and limits",bounds,5,[22,23],"Explain any reversal of an inequality and check simultaneous equations by substitution.",
  ["An order reversal","A temperature change satisfies ~-1<5-2t\\leq9~. Subtract 5 to obtain ~-6<-2t\\leq4~. Dividing by −2 reverses both signs, giving ~-2\\leq t<3~."]);
ask("Extended · the largest step","An integer step x must satisfy ~1\\leq7-3x<16~. Give the least and greatest possible integer steps, in that order.",
  "iqChain",[4,0,0],[-2,2],"Subtract 7 everywhere before dividing.","From ~-6\\leq-3x<9~, divide by −3 to get ~2\\geq x>-3~.","The integers run from −2 through 2. In particular −3 would give 16, which is forbidden.","ordered");
ask("Correction to a reading","Two signed corrections satisfy ~4x+3y=5~ and ~-4x+y=7~. Find x, then y.",
  "slScale",[26,1,1,1,0],[-1,3],"The x coefficients have opposite signs.","Add the equations. Then 4y = 12, so y = 3.","Now 4x + 9 = 5, giving x = −1. Check −4(−1) + 3 = 7.","ordered");
ask("Extended · a threshold fee","A studio compares fees in dollars. Plan A costs 9 + 2x and plan B costs 5x − 3 for x hours, where x ≥ 1. What is the greatest number of hours for which A costs at least as much as B?",
  "iqSolve",[10,6,0],4,"At least as much permits equality.","2x + 9 ≥ 5x − 3 gives 12 ≥ 3x, so x ≤ 4.","At four hours each costs $17. For longer bookings A is cheaper.");
ask("Extended · subtract a whole numerator","Simplify ~\\frac{5x-1}{x+2}-\\frac{3x+4}{x+2}~, where x ≠ −2.",
  "arTwin",[5,-1,3,4,2,0],"(2x-5)/(x+2)","Enclose the entire second numerator in brackets.","The combined numerator is 5x − 1 − (3x + 4) = 2x − 5.","The fraction is ~\\frac{2x-5}{x+2}~. Its top is −9 at −2, so x + 2 cannot cancel.","reduced");

section("Extended · the craft workshop",graph,4,[26,27],"Use the same two resource limits for every decision. Only the full route includes optimisation.",
  ["A spare resource","If each mat uses two metres of braid and each bag uses one, a stock of nine metres gives 2m + b ≤ 9. Three mats and two bags leave 9 − 8 = 1 metre. The pair (3, 2) must also pass every other resource check."]);
ask("Workshop · name the limit","Each small kit uses one red strip and two blue strips. Each large kit uses two red and one blue. There are eight red and ten blue strips. Let x count small kits and y count large kits. Select the two stock constraints.",
  "lpPlan",[10,2,2],"x + 2y ≤ 8|2x + y ≤ 10","Count each colour separately. Stock may be left over.","Red use is x + 2y, so x + 2y ≤ 8.","Blue use is 2x + y, so 2x + y ≤ 10. Also x and y are non-negative integers.",["2x + y ≤ 8","x + 2y ≤ 8","2x + y ≤ 10","x + 2y ≥ 8"]);
ask("Workshop · boundary points","The stock limits for small and large kits are ~x+2y\\leq8~ and ~2x+y\\leq10~. Select all orders that meet both limits.",
  "lpPlan",[10,4,1],"(2, 3)|(4, 2)","For each point, compute both colours used.","The four orders use (8, 7), (9, 9), (8, 10) and (7, 11) strips respectively.","Only (2, 3) and (4, 2) stay within both stocks. Equality is allowed.",["(2, 3)","(3, 3)","(4, 2)","(5, 1)"]);
ask("Optional enrichment · workshop revenue","Small kits sell for $5 and large kits for $3. Under ~x+2y\\leq8~, ~2x+y\\leq10~ and non-negative integer counts, what is the greatest revenue in dollars?",
  "lpWhole",[10,5,3,2,0],26,"For each small-kit count x, choose as many large kits as possible.","At x = 0, 1, 2, 3, 4, 5 the largest y values are 4, 3, 3, 2, 2, 0.","The revenues are $12, $14, $19, $21, $26, $25. The greatest is $26.");
ask("Optional enrichment · changed prices","A new price list gives revenue ~5x+2y~ dollars. With ~x+2y\\leq8~, ~2x+y\\leq10~ and non-negative integer counts, enter the best x and y, in that order.",
  "lpWhole",[10,5,2,4,0],[5,0],"See whether five small kits now beat four small and two large.","For x = 0 through 5, use the greatest y values 4, 3, 3, 2, 2, 0.","The corresponding revenues are $8, $11, $16, $19, $24, $25. The best order has five small kits only.","ordered");

section("Extended · protect the domain",cancel,3,[30],"Check denominators and the value of a divisor before cancelling a common factor.",
  ["A hidden exclusion","The expression ~\\frac{x-2}{x+4}\\div(x-2)~ reduces to ~\\frac{1}{x+4}~. Still exclude x = −4 and x = 2. The original divisor would be zero at 2."]);
ask("Another forbidden input","Two denominators in ~\\frac{x+5}{x-3}\\div\\frac{x+5}{x-8}~ exclude 3 and 8. Which further value must be excluded?",
  "arJoin",[5,-3,5,-8,1,0],-5,"Find where the divisor vanishes.","The divisor is zero when x + 5 = 0, since then x − 8 ≠ 0.","Exclude −5 as well as 3 and 8, even though the factor x + 5 cancels.");
ask("The product of two ratios","Simplify ~\\frac{x-6}{x+4}\\times\\frac{x+4}{x-1}~ for x ≠ −4, 1.",
  "arJoin",[-6,4,4,-1,0,0],"(x-6)/(x-1)","Identify factors appearing above and below the bar.","Multiplication gives ~(x-6)(x+4)~ over ~(x+4)(x-1)~.","Remove x + 4 to leave ~\\frac{x-6}{x-1}~. Neither excluded input is restored.","reduced");

section("Extended · one common denominator",combine,3,[32],"Multiply each numerator by its missing factor and keep brackets after a minus sign.",
  ["A subtraction","For x ≠ 0, 1, ~\\frac{1}{x}-\\frac{1}{x-1}=\\frac{(x-1)-x}{x(x-1)}=\\frac{-1}{x(x-1)}~. Testing x = 2 gives −1/2 on both sides."]);
ask("Two pumps · difference in rates","Two pumps deliver ~\\frac3{x-1}~ and ~\\frac2{x+4}~ litres per minute for x > 1. Subtract the second rate from the first. Give one simplified fraction.",
  "arSum",[0,3,-1,0,2,4,0],"(x+14)/((x-1)(x+4))","Multiply both parts of each fraction by the missing bracket.","Use denominator (x − 1)(x + 4). The numerator is 3(x + 4) − 2(x − 1).","Expand to get 3x + 12 − 2x + 2 = x + 14. The difference is ~\\frac{x+14}{(x-1)(x+4)}~ litres per minute.","reduced");
ask("Two pumps · a measured setting","At x = 6 the rates in litres per minute are ~\\frac{3}{6-1}~ and ~\\frac{2}{6+4}~. How many extra litres does the first pump deliver in 15 minutes?",
  "arNumber",[0,3,5,0,2,10,0],6,"Find the difference per minute first.","The difference is 3/5 − 2/10 = 4/10 litre per minute.","In 15 minutes the extra volume is 15 × 4/10 = 6 litres.");

section("Method check",roots,4,[35],"Decide whether to count roots, recognise a product or combine two linear readings.",
  ["Count before solving","For ~2x^2+4x+5=0~ the discriminant is ~4^2-4(2)(5)=-24~. No real x can solve it, which agrees with ~2(x+1)^2+3>0~."]);
ask("Extended · a tangent","The horizontal line y = k meets ~y=3x^2+12x+8~ in exactly one point. Find k.",
  "csMatch",[3,12,8,0],-4,"Find the height of the turning point.","Complete the square to get ~3(x+2)^2-4~.","At k = −4, only x = −2 works. Below this height there is no meeting and above it there are two.");
ask("Extended · recover the brackets","Factorise ~4x^2-17x+15~ fully.",
  "faGroup",[4,-5,1,-3,0],"(4x-5)(x-3)","Two negative numbers have product 60 and sum −17.","Split the middle term into −12x − 5x. Group 4x(x − 3) − 5(x − 3).","The result is (4x − 5)(x − 3). Its constant term is positive 15.","factorised");
ask("Two lengths of tape","Sixteen pieces of tape measure 53 m altogether. Each piece measures either 2 m or 5 m. How many of the pieces are 5 m long?",
  "slCount",[16,4,0],7,"Replacing one short piece by a long piece adds 3 m.","Sixteen short pieces would measure 32 m. The difference is 53 − 32 = 21 m.","So 21 ÷ 3 = 7 pieces are long. Check 9 × 2 + 7 × 5 = 53.");

section("Independent check",linear,4,[37,38,39],"Check both equations, read an endpoint and choose a valid algebraic simplification.");
ask("Exit · two totals","Given ~x+y=7~ and ~x-y=3~, find x and y in that order.",
  "slTest",[67,4,3,1,0],[5,2],"Add the equations to remove y.","This gives 2x = 10, hence x = 5.","From x + y = 7, y = 2. Check 5 − 2 = 3.","ordered");
ask("Exit · the last allowed step","An integer coordinate t lies on the ray ~t<-1~. What is the greatest permitted t?",
  "iqRay",[-1,0,0,-2],-2,"The endpoint itself does not belong.","The greatest possible integer is one step left of −1.","That step is −2. Every integer greater than −2 is excluded.");
ask("Exit · Extended cancellation","For ~x\\ne-2~, reduce ~\\frac{x^2-5x-14}{x+2}~.",
  "arSingle",[2,-7,-2,0],"x-7","Find a factor of the numerator equal to the denominator.","Expand (x + 2)(x − 7) to check x² − 5x − 14.","Divide by x + 2 to obtain x − 7 while still excluding −2.","reduced");

export const furtherEquationsReviewDeck=assemble(course[82],groups,cards,{model:"slScale",seed:[35,1,1,1,0]},{
  hook:"Can a point pass one test and still fail the problem? Try changing one condition at a time.",
  objective:"Review simultaneous equations and inequalities. Extend to regions, quadratics, exact roots and algebraic fractions.",
  success:"I can explain why a candidate works, justify an endpoint and reject a value forbidden by the original problem.",
  codes:"C2.5 / E2.5 · C2.6 / E2.6 · E2.2 · E2.3 · E1.18",
  homework:"A makerspace sells 23 badges for $79. Each costs $3 or $5. Find both counts and check the totals. For Extended, find the possible counts of $5 badges if the revenue is at least $79 but less than $90.",
  examples,notes:[
    ["Core and Extended","Check a simultaneous solution in both original equations. Open endpoints exclude equality. Closed endpoints include it."],
    ["Extended inequalities","Dividing by a negative number reverses the order. Test points on and off each boundary. For an integer answer, check the next integer too."],
    ["Extended quadratics","Complete a square for a turning point. For roots, use a product equal to zero or the quadratic formula. Substitute into the original problem before rounding."],
    ["Extended fractions","Keep every original restriction. A divisor cannot be zero. Cancel factors only after writing the entire numerator and denominator as products."],
    ["Optional enrichment","Questions 14, 21, 28 and 29 explore optimisation beyond the current syllabus. They appear only in the full route."]
  ]
});
