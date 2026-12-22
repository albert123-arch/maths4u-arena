import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();

section("Read, plot and compare","coordinate-drawing-lines",6,[1,3,4],"Choose a scale for each axis. Plot a third point to check your line. At an intersection both rules must give the same y.",
  ["Catch a reversed pair","For y = 4 − x, x = −1 gives y = 5. Mark (−1, 5) by moving left one and up five. The point (5, −1) happens to fit the line too, but it belongs to a different table column."]);
ask("A path to the shelter","Start at (−1, −4). The shelter is five grid units to the west and seven to the north. North is up. Give its coordinates in x, y order.","lnPoint",[-1,-4],[-6,3],
  "Moving west decreases x.","The first coordinate becomes −1 − 5 = −6.","The second becomes −4 + 7 = 3. The point lies in the upper left quadrant.","ordered");
ask("Plot a missing point","Plot the line ~y=5-3x~. Give y for x = −1, 1 and 4, in order.","lnTable",[-3,5,1],[8,2,-7],
  "Multiply each x by 3 first.","The three products are −3, 3 and 12.","Subtract each from 5 to get 8, 2 and −7. Plot the three points and check they lie on a line.","ordered");
ask("A height that never changes","Select every point on the horizontal line through (−3, 2).","lnAxis",[0,2,-3],"(-1, 2)|(0, 2)|(5, 2)",
  "A horizontal line fixes its second coordinate.","The equation is y = 2.","Any x is allowed, but y must be 2.",["(-1, 2)","(2, 0)","(0, 2)","(5, 2)"]);
ask("Two moving markers","On the same grid draw ~y=2x-5~ and ~y=4-x~. Where do they meet? Enter x, then y.","lnCompare",[2,-5,-1,4],[3,1],
  "Find an input for which the heights agree.","At the meeting point 2x − 5 = 4 − x, giving 3x = 9.","The input is 3 and the height is 1. Check that 4 − 3 also gives 1.","ordered");
ask("Point or line?","Which statement describes all the points satisfying x = −4?","lnAxis",[1,-4,2],"A vertical line four units left of the y-axis",
  "The y-coordinate is unrestricted.","Every point has first coordinate −4.","This fixes a vertical line with no finite gradient.",["One point on the x-axis","A horizontal line four units below the x-axis","A vertical line four units left of the y-axis"]);

section("Build a rule and test it","coordinate-equations",6,[6,8],"Use a signed rise when reading the gradient. Work back to x = 0 to get the intercept. For a parallel line keep the same direction.",
  ["Find c from a point","A gradient of 4 through (−1, 3) gives 3 = −4 + c. Hence c = 7. The rule y = 4x + 7 recovers the given height."]);
ask("Read a descent","On a unit grid a line drops 5 squares for every 8 squares to the right. It passes through (0, 6). Enter its gradient and y-intercept.","lnStep",[8,-5,6],"-5/8,6",
  "A fall gives a negative change in height.","The gradient is −5 divided by 8.","A point with x = 0 is on the vertical axis, so the intercept is 6.","ordered");
ask("Reverse a common error","A learner says the y-intercept of y = 8 − 3x is −3. Give the correct y-intercept and then x where the line crosses the x-axis.","lnGeneral",[3,1,8],"8,8/3",
  "Use x = 0 for the first crossing and y = 0 for the second.","At x = 0, y = 8. The number −3 is the gradient.","Set 8 − 3x = 0 to obtain x = 8/3.","ordered");
ask("Lay a second track","Find the line through (−3, −2) parallel to y = 3x + 2. Enter the expression after y =.","lnParallel",[1,3,-3,-2],"3x+7",
  "Keep the coefficient of x.","Use −2 = 3(−3) + c to find c = 7.","The required rule is y = 3x + 7. The gap between the two heights is always 5.","expression");
ask("A constant monthly rate","A service costs 46 dollars for 4 months and 70 dollars for 7 months. The charge is a fixed fee plus a constant monthly rate. Find the monthly rate, then the fixed fee in dollars.","lnPair",[1,1,4,7],[8,14],
  "Compare the increases before using either total.","Three extra months cost 24 dollars. The rate is 24 ÷ 3 = 8.","Subtract 4 × 8 from 46 to get 14. Check 14 + 7 × 8 = 70.","ordered");
ask("A hidden intercept","Extended. Write ~5x+4y=-6~ in the form ~y=mx+c~. Give m and then c.","lnGeneral",[5,4,-6],"-5/4,-3/2",
  "Move the x term before dividing.","Use 4y = −5x − 6, so y = −5x/4 − 6/4.","Thus m = −5/4 and c = −3/2.","ordered");

section("Extended · measure and construct","coordinate-midpoint-length",7,[11,14],"Use differences for gradient and length, means for midpoint. A perpendicular bisector needs both a direction and the midpoint.",
  ["Is a point equidistant?","The points (−4, 2) and (6, 2) share a horizontal line. Their midpoint is (1, 2). The perpendicular bisector x = 1 consists of all points equally far from the two ends."]);
ask("A diagonal trail","For A(−6, 4) and B(6, −1), enter the gradient of AB and then its length.","lnPair",[-6,4,6,-1],"-5/12,13",
  "Use the same two changes in two different calculations.","The run is 12 and the rise is −5. Their ratio gives −5/12.","The squared length is 144 + 25 = 169. Its square root is 13.","ordered");
ask("The other bank","A bridge has midpoint (2, −1) and one end at (−3, 4). Find the other end as x, y.","lnChord",[-3,4,2,-1],[7,-6],
  "Repeat the step from the first end to the midpoint.","That step is (5, −5).","Apply it to (2, −1) to reach (7, −6). Check the averages.","ordered");
ask("Normal at a point","A line has equation y = −3x + 7. Find the perpendicular through (3, 2). Enter the expression after y =.","lnNormal",[1,-3,3,2],"x/3+1",
  "The new gradient must multiply by −3 to give −1.","Use gradient 1/3. At x = 3 the contribution from x is 1, so c = 1.","The equation is y = x/3 + 1. It passes through (3, 2).","expression");
ask("Equal distance from two taps","Two water taps are at (−4, −1) and (4, 3). Find the equation of their perpendicular bisector. Enter the expression after y =.","lnBisect",[-4,-1,4,3],"-2x+1",
  "Find the midpoint before choosing the intercept.","The midpoint is (0, 1). The gradient of the segment is 4/8 = 1/2.","The bisector has gradient −2 and intercept 1. Its rule is y = −2x + 1.","expression");
ask("Choose the evidence","Which two facts together prove that a line is the perpendicular bisector of a non-zero segment?","lnBisect",[-1,3,5,-3],"It contains the midpoint|It makes a right angle with the segment",
  "Use both words in the name.","Bisecting requires passing through the midpoint.","Perpendicular requires a right angle. Passing through an endpoint is not a substitute.",["It contains the midpoint","It contains an endpoint","It makes a right angle with the segment","It is parallel to the segment"]);

section("Multiply and explain","manipulation-double-brackets",6,[16,18],"Write a product as a sum of terms. Trace the two contributions to the middle coefficient and look for a sign error.",
  ["One wrong sign","In (2x − 1)(x − 5) the two mixed products are −10x and −x. Their sum is −11x. The product of the two negative constants is +5."]);
ask("Three coefficients","Multiply ~(4x+3)(x-5)~. Enter the coefficients of x² and x, then the constant.","expandGrid",[4,3,1,-5,3],[4,-17,-15],
  "Collect the two linear products before entering the middle number.","The four terms are 4x², −20x, 3x and −15.","The expansion is 4x² − 17x − 15. Read off 4, −17 and −15.","ordered");
ask("Find a missing shift","The constant term of ~(3x-8)(x+k)~ is 56. Find k and then the coefficient of x.","expandGrid",[3,-8,1,1,4],[-7,-29],
  "Compare constants first.","Solve −8k = 56, giving k = −7.","The linear coefficient is 3(−7) − 8 = −29.","ordered");
ask("One test can mislead","A pupil claims ~(x-3)(x+6)=x^2+9x-18~. Which inputs disprove the claim? Select all that apply.","testIdentity",[-3,6,9,0],"−2|1|3",
  "Determine how much the expressions differ.","The correct expression is x² + 3x − 18. Subtract this from the claim to obtain 6x.","Every non-zero input exposes the mistake. At zero the constants match.",["−2","0","1","3"]);
ask("An outer rectangle","A postcard is x cm by x + 5 cm. A border 1 cm wide is added all around. Give the expanded expression for the area of the border alone in square centimetres.","exCancel",[2,7,0,5,1,2],"4x+14",
  "Allow for a border on both sides.","The outer dimensions are x + 2 and x + 7. Their product is x² + 9x + 14.","Subtract x² + 5x to get 4x + 14.","collected");

section("Extended · investigate a product","manipulation-extended-products",6,[20,21,24],"Separate algebraic simplification from numerical evaluation. When a product describes a solid, check the domain of its dimensions.",
  ["A useful negative","Expand (x − 4)² as x² − 8x + 16. Subtracting this whole square from x² leaves 8x − 16. Check x = 6 by comparing areas 36 and 4."]);
ask("Double the mixed product","Expand ~(3x-4y)^2~ and collect.","pairVariables",[3,-4,3,-4,3],"9x^2-24xy+16y^2",
  "There are two equal xy terms.","The four terms are 9x², −12xy, −12xy and 16y².","The result is ~9x^2-24xy+16y^2~.","collected");
ask("A difference of areas","For x > 5, a square of side x + 1 has a square of side x − 5 removed. Give the simplified remaining area.","exCancel",[1,1,-5,-5,1,2],"12x-24",
  "Expand the two squares or use their difference.","The two factors of the difference of squares are 6 and 2x − 4.","Multiplying gives 12x − 24 square units.","collected");
ask("Track one power","What is the coefficient of x in ~(x+2)(x-3)(x+7)~?","chainBrackets",[2,-3,7,3],-13,
  "Find the product of the first two brackets.","The quadratic is x² − x − 6.","The linear terms are −7x and −6x, giving a coefficient of −13.");
ask("A number replaces a strip","For positive x, the area of a square of side 2x + 3 is ~4x^2+bx+c~. Enter b, then c.","qaSquare",[2,3,12],[12,9],
  "The two strips have the same area.","Each contributes 6x, so together they give 12x.","The corner has area 9, so b = 12 and c = 9.","ordered");
ask("Three adjustable sides","A carton has sides x − 4, x + 1 and x + 4 cm with x > 4. Give its expanded volume in cubic centimetres.","qaBox",[-4,1,4,14,37],"x^3+x^2-16x-16",
  "Multiply the opposite shifts first.","The first and last lengths give x² − 16.","Multiply by x + 1 to obtain ~x^3+x^2-16x-16~. At x = 14 the volume is 2700 cm³.","collected");

section("Undo a product","manipulation-common-factors",7,[25,28],"Start with a common factor. In Extended problems decide whether the remaining expression splits by a signed pair or a difference of squares.",
  ["Do a final expansion","For ~2x^2+6x-20~, remove 2. The remaining factors need sum 3 and product −10, so use 5 and −2. The result is ~2(x+5)(x-2)~."]);
ask("Greatest common term","Factorise ~14x^2-21x~ fully.","facPower",[14,21,1,1],"7x(2x-3)",
  "Find the greatest common numerical factor and the lowest power of x.","Both terms contain 7x. Divide each term by it.","This leaves 2x and −3. The product is 7x(2x − 3).","factorised");
ask("Check a signed pair","Extended. Factorise ~x^2+x-90~ into two linear factors.","qaSign",[5,-5,1,-90],"(x+10)(x-9)",
  "Opposite signs give a negative product.","The magnitudes 10 and 9 differ by 1. The greater number needs the positive sign.","Multiply (x + 10)(x − 9) to check the linear coefficient +1.","factorised");
ask("Square or two different factors?","Extended. Select every perfect square of a linear expression.","qaSquare",[1,-6,10],"x² − 12x + 36|4x² + 12x + 9",
  "Double the product of the square roots of the first and last terms.","The possible middle coefficients have magnitudes 12, 12, 10 and 12 in order.","Only the first two match, giving (x − 6)² and (2x + 3)².",["x² − 12x + 36","4x² + 12x + 9","x² + 5x + 25","9x² − 6x + 4"]);
ask("A cubic in three pieces","Extended. Factorise ~3x^3-147x~ fully.","facSquares",[3,1,7],"3x(x-7)(x+7)",
  "Extract 3x before splitting the quadratic.","Write the expression as 3x(x² − 49).","The square difference splits to give 3x(x − 7)(x + 7).","factorised");
ask("Reassemble the offcuts","A designer removes a square of side 8 cm from a corner of a square of side 19 cm. Use the strip rearrangement to find the area left in square centimetres.","qaSplit",[19,8,0],297,
  "Use the difference of squares.","One side of the rearranged rectangle is 19 − 8 = 11. The other is 19 + 8 = 27.","The area is 11 × 27 = 297 square centimetres.");

section("Extended · solve and decide","equations-quadratic",6,[30,32],"First make one side zero. Solve each factor separately and distinguish the algebraic roots from admissible physical solutions.",
  ["A repeated root","For x² + 6x = −9, add 9 to get (x + 3)² = 0. Both factors vanish at −3. There is just one distinct solution."]);
ask("The root that disappears","Solve ~4x^2+12x=0~. Enter both solutions.","qaZero",[0,3,2],[0,-3],
  "Factor out 4x. Do not divide by x.","The product 4x(x + 3) equals zero.","The first factor gives zero and the second gives −3. Both satisfy the equation.");
ask("The two answers agree","Find the single distinct solution of ~x^2+16=8x~.","qaZero",[-4,-4,0],4,
  "Move 8x to the left.","The equation is x² − 8x + 16 = 0.","This is (x − 4)² = 0. Both factors give x = 4.");
ask("A pair of non-zero roots","Solve ~(x-3)(x+1)=12~. Enter both solutions.","qaZero",[-5,3,0],[-3,5],
  "The right side must be zero before you can split a product.","Subtract 12 from x² − 2x − 3 to give x² − 2x − 15.","Factorise to get (x − 5)(x + 3) = 0. The roots are 5 and −3.");
ask("A banner with a fixed area","A banner is x metres by x + 5 metres. Its area is 36 m². Give its shorter length in metres.","qaZero",[9,-4,0],4,
  "Write x(x + 5) − 36 = 0.","The factors are x + 9 and x − 4. The roots are −9 and 4.","A length must be positive, so x = 4. The banner is 4 m by 9 m.");

section("Exam-style problems · map evidence","coordinate-grid-gradients",6,[34,36],"Explain how the scale changes the measured distances. Distinguish the printed grid scale from a unit grid in the lab.",
  ["Two scales","Each square represents 2 horizontal units and 5 vertical units. A move four squares right and two up has gradient 10/8 = 5/4, even though the count of squares gives 2/4."]);
ask("Survey a tram route","A line runs three squares right and two squares down. Each horizontal square represents 2 units and each vertical square represents 4 units. It crosses the y-axis at 5. Give the gradient and then y when x = 6.","lnStep",[6,-8,5],"-4/3,-3",
  "Convert the two changes separately. The lab displays unit steps.","The run is 3 × 2 = 6 and the rise is −2 × 4 = −8, so m = −4/3.","Starting at height 5, the line falls 8 units over the run of 6, reaching y = −3.","ordered");
ask("Choose a route by its equation","A path passes through (−2, −3) and is parallel to y = −2x + 4. It meets the x-axis at T. Find the y-intercept of the path and then the x-coordinate of T.","lnParallel",[1,-2,-2,-3],"-7,-7/2",
  "The new gradient is −2. Work from the given point.","Use −3 = 4 + c to get c = −7.","At T solve −2x − 7 = 0, giving x = −7/2.","ordered");
ask("Signal in the middle","Extended. The two ends of a cable are P(−6, 1) and Q(2, 7). A line runs perpendicular to PQ through its midpoint. Enter the gradient of this line and then its y-intercept.","lnBisect",[-6,1,2,7],"-4/3,4/3",
  "Use the midpoint, not P or Q, to find the intercept.","The midpoint is (−2, 4). PQ has gradient 6/8 = 3/4, so the perpendicular has gradient −4/3.","Use 4 = 8/3 + c. The y-intercept is 4/3.","ordered");
ask("Survey correction","Extended. A map shows P(−1, 4), Q(5, −4) and R(8, k) on the same straight route. Find k and then the length PR in grid units.","lnPair",[-1,4,5,-4],[-8,15],
  "Use the ratio of the signed changes from P to Q.","The gradient is −8/6 = −4/3. Moving right 3 more units gives k = −4 − 4 = −8.","From P to R the changes are 9 and −12. The length is ~\\sqrt{81+144}=15~.","ordered");

section("Exam-style problems · algebraic decisions","manipulation-quadratic-cubic-factors",5,[38,40],"Extended. Choose a factorisation that exposes the information you need. Prove an identity by expanding, or test each proposed root in the equation.",
  ["Choose a useful form","The expression x² − 6x − 16 equals (x − 8)(x + 2). If its value is zero, the roots are 8 and −2. If the product models area, decide which values are allowed for the lengths."]);
ask("Two methods, one result","Factorise ~5x^3-80x~ fully. Begin with the greatest common factor, then identify the remaining pattern.","facSquares",[5,1,4],"5x(x-4)(x+4)",
  "After extracting 5x, inspect both terms left inside.","Write 5x(x² − 16). The inner expression is a difference of squares.","The product is 5x(x − 4)(x + 4). Multiplying back returns both original terms.","factorised");
ask("An equation inside an identity","For all x, ~(x+a)(x+b)=x^2+4x-32~, with a < b. Give a, b and the larger solution of ~x^2+4x-32=0~, in that order.","qaSign",[2,-2,4,-32],[-4,8,4],
  "The shifts sum to 4 and multiply to −32. Their opposites are roots.","Choose −4 and 8. These give (x − 4)(x + 8).","The roots are 4 and −8, of which 4 is larger. Enter −4, 8 and 4.","ordered");
ask("A square pond and its path","A square pond with side x m has a uniform path 2 m wide around it. The combined area is 121 m². Find the side of the pond in metres, then the path area in square metres.","qaSquare",[1,4,11],[7,72],
  "The full square has side x + 4. The side length is positive.","Solve (x + 4)² = 121. The positive side is 11, giving x = 7. The other root −15 is impossible.","Subtract 7² from 121 to obtain 72 square metres of path.","ordered");

section("Exit check","coordinate-equations",5,[41,42,43],"Test a direction, collect an expansion and solve an equation. Explain why a factor and a solution have opposite constant signs.");
ask("Exit · a parallel line","A line parallel to y = 2x − 1 crosses the y-axis at 3. What is its height at x = −5?","lnTable",[2,3,-2],-7,
  "Keep the gradient and use the new intercept.","The rule is y = 2x + 3.","At x = −5 the output is −10 + 3 = −7.");
ask("Exit · middle coefficient","Find the signed coefficient of x in ~(5x-2)(x+3)~.","expandGrid",[5,-2,1,3,2],13,
  "Identify both mixed products.","They are 15x and −2x.","Collect to get 13x, so the required number is 13.");
ask("Exit · two possible inputs","Extended. Find both values of x for which ~x^2+3x=40~.","qaZero",[8,-5,0],[-8,5],
  "Write the equation with zero on one side.","Use x² + 3x − 40 = (x + 8)(x − 5).","The roots are −8 and 5. Check 64 − 24 = 40 and 25 + 15 = 40.");

export const graphsReviewDeck=assemble(course[53],groups,cards,{model:"lnCompare",seed:[1,-3,-2,6]},{
  hook:"A line and a quadratic can both have zeros. How do the graph and the algebra tell you how many distinct solutions to expect?",
  objective:"Select a method for a line, a product or a quadratic equation. Justify the method and compare the answer with the original conditions.",
  success:"I can read two scales, build and test a line, track a signed product and decide which roots are meaningful.",
  codes:"C3.1–3.3 / E3.1–3.3 · C3.5–3.6 / E3.5–3.6 · E3.4 · E3.7 · C2.2 / E2.2 · E2.5",
  homework:"Draw a line through two points and a parallel through a third. Record one independent check on each. Design a product with two opposite shifts and simplify it. Extended challenge: create a different product with one repeated zero and explain how the intercepts change.",
  examples,
  notes:[
    ["Coordinates","Check both scales. Divide signed rise by run. In y = mx + c the intercept is c. Vertical lines have equations x = k."],
    ["Extended · distance","Average each coordinate for a midpoint. Square the differences and add for the squared distance. A perpendicular bisector passes through the midpoint."],
    ["Products","In ~(ax+b)(cx+d)~ the middle coefficient is ~ad+bc~. When subtracting a product, apply the minus sign to every term."],
    ["Extended · patterns","Take out the common factor first. For a difference of squares, ~u^2-v^2=(u-v)(u+v)~. For monic quadratics, check both the sum and product of the shifts."],
    ["Extended · roots","The zero-product rule applies after making one side zero. Solve each factor and check the proposed roots in the original setting."]
  ]
});
