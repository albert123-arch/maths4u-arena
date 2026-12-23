import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const quad="graphs-functions-quadratic-plots",hyper="graphs-functions-reciprocal-plots",
  solving="graphs-functions-graphical-equations",cubic="graphs-functions-cubic-plots",
  growth="graphs-functions-exponential-plots",slope="diff-tangent-estimates",power="diff-power-rule",
  sketch="sketch-parabolas",rates="practical-graphs-tangents";

section("Core · recognise the graph",quad,4,[2,4],"A table gives coordinates. Use symmetry and domain restrictions to check a sketch before reading solutions.",
  ["Inspect a pair","On ~y=(x+1)^2-3~, inputs −3 and 1 both give 1. The midpoint of those inputs is −1, so the mirror line is x = −1."]);
ask("Two table entries","For ~y=x^2-4x+1~, find y at x = −1 and at x = 3, in that order.",
  "paTable",[2,-3,1,-1,0],[6,-2],"Use brackets around the negative input.",
  "At −1 the height is 1 + 4 + 1 = 6.","At 3 the height is 9 − 12 + 1 = −2.","ordered");
ask("A reflected point","On ~y=5-(x-1)^2~, reflect (−2, −4) across the axis of symmetry. Give the new x then y.",
  "paMirror",[1,5,-1,-2,0],[4,-4],"Measure the distance to x = 1.",
  "The input −2 is three units left of 1. Its partner is three units right at 4.","Reflection preserves the height, so the new point is (4, −4).","ordered");
ask("Opposite inputs","For ~y=-15/x~, give the heights at −5 and 5, respectively.",
  "hyTrace",[-15,-5,0,0],[3,-3],"The numerator is negative in both calculations.",
  "Dividing −15 by −5 gives 3.","Dividing −15 by 5 gives −3. The points lie on separate branches.","ordered");
ask("A missing column","For ~y=9/x~, a table skips zero. Give the heights at −0.5 and 0.5, respectively.",
  "hyTable",[9,0.5,0,0],[-18,18],"Dividing by a half doubles the magnitude.",
  "At −0.5 and 0.5 the quotients are −18 and 18.","Do not connect them across zero, where division is undefined.","ordered");
ask("Two zeros","Give the two roots of ~y=x^2-x-12~ in either order.",
  "paRoots",[-3,4,1,0,0],[-3,4],"Look for two integers with product −12 and sum −1 in the factors.",
  "Factorise to get ~(x-4)(x+3)~.","The graph meets the x-axis at −3 and 4.");

section("Extended · match inputs and rates",cubic,5,[7,9,11],"Use the rule to distinguish graphs that look alike. A tangent gives the rate at one point.",
  ["Check a guide","For ~y=3^x+4~ the graph crosses the vertical axis at 5 but approaches 4 on the left. The gap from that guide triples at every step of one."]);
ask("Cubic and sign","For ~y=x^3-5x+1~, find the heights at −2 and 2 in order.",
  "nlCubic",[-5,1,-2,0,0,0],[3,-1],"A negative input has a negative cube.",
  "At −2 the value is −8 + 10 + 1 = 3.","At 2 the value is 8 − 10 + 1 = −1.","ordered");
ask("A mixed power","For ~y=x+4/x~, give the coordinates of the point at x = −4, in x, y order.",
  "nlPowers",[3,-4,0],[-4,-5],"Evaluate the fraction before adding.",
  "The quotient is −1. Adding −4 gives −5.","The point is (−4, −5).","ordered");
ask("Square root scale","For ~y=x-\\sqrt{x}~, give y at 0.25 and at 4, respectively.",
  "nlPowers",[1,0.25,1],[-0.25,2],"The square root of a positive number below 1 is larger than the number.",
  "At 0.25 the difference is 0.25 − 0.5 = −0.25.","At 4 it is 4 − 2 = 2.","ordered");
ask("A lower guide","For ~y=2\\times3^x-4~, give the horizontal asymptote height, then y at x = 1.",
  "nlExp",[2,3,-4,0,1,0],[-4,2],"Find the vertical shift before substituting.",
  "As x becomes very negative, the exponential term approaches zero. The guide is y = −4.",
  "At x = 1 the value is 6 − 4 = 2.","ordered");
ask("Read a ruler","A tangent to ~y=0.5x^2~ at x = −1 passes through (−2, 1.5) and (0, −0.5). Give its signed rise from left to right, then its gradient.",
  "tgAlign",[1,-1,1,1,0,0],[-2,-1],"Fit the tangent. Subtract the readings in the same direction.",
  "The rise is −0.5 − 1.5 = −2 and the run is 2.","The gradient is −2 ÷ 2 = −1.","ordered");
ask("Check a gradient","On ~y=x^3-5x+1~ give the height and then the gradient at x = 1.",
  "dfCurve",[1,0,-5,1,1,0],[-3,-2],"Use a different rule for each answer.",
  "The original height is 1 − 5 + 1 = −3.","The derivative is ~3x^2-5~, which gives −2.","ordered");

section("Core · intercepts and symmetry",hyper,4,[13,16],"An intercept is a point. An axis of symmetry is a line. A reciprocal curve has a missing input.",
  ["Two axes","For ~y=8/x~, the expression is undefined at zero and cannot equal zero. The two axes are asymptotes. The graph goes through (2, 4) and (−2, −4)."]);
ask("Vertical intercept","Give the coordinates of the y-intercept of ~y=7-2x-x^2~, in x, y order.",
  "paShape",[-1,8,-1,0,0],[0,7],"Which coordinate must vanish on the y-axis?",
  "Set x = 0. Both terms containing x vanish.","The y-intercept is (0, 7).","ordered");
ask("Locate the low point","A parabola ~y=x^2+6x+5~ has roots −5 and −1. Find the turning point in x, y order.",
  "paMirror",[-3,-4,1,-5,0],[-3,-4],"Average the two roots.",
  "The axis is halfway between the roots at x = −3.","The height there is 9 − 18 + 5 = −4.","ordered");
ask("An equal height","On ~y=(x-2)^2-1~ give both x-values at height 8, in either order.",
  "paMirror",[2,-1,1,0,0],[-1,5],"Take both square roots.",
  "Solve ~(x-2)^2=9~ to get ~x-2=\\pm3~.","The inputs are −1 and 5.");
ask("Sketch up to reflection","Sketch ~y=6-(x+2)^2~. Give the x-coordinate of the mirror line and then the y-intercept height.",
  "paMirror",[-2,6,-1,0,0],[-2,2],"Find the input where the square vanishes.",
  "The peak is at x = −2, so the mirror line is x = −2.","At x = 0 the height is 6 − 4 = 2.","ordered");
ask("Recover a numerator","A reciprocal graph ~y=k/x~ goes through (−4, 3). Find k, then the input at height −2.",
  "hyTrace",[-12,-4,0,0],[-12,6],"The product xy is constant.",
  "The numerator is −4 × 3 = −12.","At height −2, solve −2x = −12 to get x = 6.","ordered");
ask("Read an intersection","The line ~y=x+1~ and the curve ~y=6/x~ meet at two points. Give the coordinates of the one with positive x.",
  "ixReciprocal",[1,1,1,1,0],[2,3],"Multiply by x and solve the resulting quadratic.",
  "The equation is ~x^2+x-6=0~. Its factors are ~(x+3)(x-2)~.",
  "The positive input is 2. The height is 2 + 1 = 3, giving (2, 3).","ordered");

section("Extended · connect families",power,6,[19,22,24],"Use a key feature to identify a family. A zero derivative can locate a turn, but the sign test tells you its type.",
  ["Classify a level point","For ~y=4x-x^2~, the derivative ~4-2x~ is zero at 2. It changes from positive to negative and the maximum point is (2, 4)."]);
ask("Mixed reciprocal powers","For ~y=x^2+1/x^2~ give the heights at 0.5 and −2 in that order.",
  "nlPowers",[5,0.5,1],[4.25,4.25],"Square before dividing.",
  "At 0.5 the sum is 0.25 + 4 = 4.25.","At −2 the sum is 4 + 0.25 = 4.25.","ordered");
ask("Approach from below","Sketch ~y=5-2^x~. Give its horizontal guide height and the input at height 1.",
  "nlExp",[-1,2,5,0,0,0],[5,2],"Isolate the power of 2 for the second calculation.",
  "The term subtracted approaches zero as x decreases without bound. The guide is 5.","At height 1, ~2^x=4~, giving x = 2.","ordered");
ask("Which family has a break?","Compare ~x^3~, ~1/x~ and ~2^x~. For the one with a missing real input, give the missing input and then its height at x = −4.",
  "nlFamily",[4,-4,0],[0,-0.25],"Look for a denominator that can become zero.",
  "The reciprocal rule excludes x = 0.","At −4 its height is −0.25.","ordered");
ask("Curve meets a parabola","Find the point with positive x where ~y=x^2~ meets ~y=x^3-2x~. Give x then y.",
  "nlPair",[0,0],[2,4],"Factorise the difference.",
  "The equation is ~x(x-2)(x+1)=0~. Only x = 2 is positive.","Both rules give height 4, so the point is (2, 4).","ordered");
ask("Tangent and intercept","A tangent to ~y=4-0.5x^2~ at x = −2 passes through (−3, 0) and (−1, 4). Give the slope, then its y-intercept height.",
  "tgAlign",[2,-2,1,1,0,1],[2,6],"Use the two points on the line. Continue the line one unit beyond x = −1.",
  "The gradient is 4 ÷ 2 = 2.","From (−1, 4), one more step right adds 2, reaching (0, 6).","ordered");
ask("A pair of rates","For ~y=2x^3-5x^2+3~, find the gradients at x = 0 and x = 2, respectively.",
  "dfCurve",[2,-5,0,3,0,0],[0,4],"Multiply each coefficient by its index.",
  "The derivative is ~6x^2-10x~.","At 0 it gives 0. At 2 it gives 24 − 20 = 4.","ordered");
ask("The lower turn","Find the coordinates of the local minimum of ~y=x^3-3x-2~. Give x then y.",
  "dfTurns",[1,0,-3,-2,0,0],[1,-4],"Test the slope either side of each stationary point.",
  "The derivative ~3(x-1)(x+1)~ changes from negative to positive at 1.","At 1 the height is 1 − 3 − 2 = −4.","ordered");
ask("The other turn","Give the coordinates of the local maximum of ~y=x^3-3x-2~.",
  "dfTurns",[1,0,-3,-2,0,0],[-1,0],"A maximum needs a positive slope before it and a negative slope afterwards.",
  "The derivative ~3x^2-3~ changes from positive to negative at −1.","The original height is −1 + 3 − 2 = 0.","ordered");

section("Core · four graphs on one scale",sketch,6,[26,29,31],"Compare A, B, C and D at common inputs. A matching intercept alone does not prove that two equations are the same.",
  ["Read enough points","Two lines both pass through (0, 3). At x = 2 their heights are 5 and 1. Their gradients are 1 and −1. A second point distinguishes them."]);
ask("Sort the four sketches","Graph A is ~y=x^2-4~, B is ~y=4-x^2~, C is ~y=x+2~ and D is ~y=2-x~. Select all graphs with a positive y-intercept.",
  "rvFour",[1,0,0],"B|C|D","Set x = 0 for every graph.",
  "The four intercept heights in order are −4, 4, 2 and 2.","Only B, C and D have a positive intercept.",["A","B","C","D"]);
ask("A and B at one input","For A with ~y=x^2-4~ and B with ~y=4-x^2~, give the two heights at x = 3, A first.",
  "rvFour",[1,3,0],[5,-5],"The two heights are opposites.",
  "A gives 9 − 4 = 5.","B gives 4 − 9 = −5.","ordered");
ask("Read the line pair","For C with ~y=x+2~ and D with ~y=2-x~, give both heights at x = −3, C first.",
  "rvFour",[3,-3,0],[-1,5],"Subtracting a negative adds.",
  "C gives −3 + 2 = −1.","D gives 2 − (−3) = 5.","ordered");
ask("A point on three graphs","Give the common point of A, B and D with equations ~y=x^2-4~, ~y=4-x^2~ and ~y=2-x~. Enter x then y.",
  "rvFour",[4,1,0],[2,0],"First find where the opposing parabolas have equal height.",
  "Equality of the two parabolas gives ~x^2=4~, so both have height zero at x = ±2.","Only x = 2 gives zero on D. The common point is (2, 0).","ordered");
ask("The other crossing","B is ~y=4-x^2~ and C is ~y=x+2~. They meet at (−2, 0). Find their other intersection.",
  "rvFour",[2,-2,0],[1,3],"Move the terms to one side and factorise.",
  "The equation becomes ~x^2+x-2=(x+2)(x-1)=0~.","The other input is 1. C gives 3, so the point is (1, 3).","ordered");
ask("A vertical gap","At x = 1.5, give the positive vertical gap between A and B, then between C and D. Use ~A=x^2-4~, ~B=4-x^2~, ~C=x+2~ and ~D=2-x~.",
  "rvFour",[1,1.5,1],[3.5,3],"Find both pairs of heights before taking differences.",
  "A and B have heights −1.75 and 1.75, a difference of 3.5.","C and D have heights 3.5 and 0.5, a difference of 3.","ordered");

section("Core · move a horizontal level",solving,5,[33,35,37],"The number of solutions is the number of distinct intersections with the chosen level.",
  ["One meeting","The level y = 7 touches ~y=7-(x-4)^2~ once, at x = 4. A level above 7 has no meetings with this curve."]);
ask("The middle row","For ~y=x^2+2x-3~, find the entries at x = −2, −1 and 0 in order.",
  "paTable",[-1,-4,1,-1,0],[-3,-4,-3],"Complete the square about x = −1.",
  "The rule is ~y=(x+1)^2-4~.","The three squares are 1, 0 and 1. Subtract 4 to get −3, −4 and −3.","ordered");
ask("Equal gaps","Two points on ~y=(x+1)^2-4~ are each two horizontal units from the axis. Give the smaller x, larger x and common height.",
  "paMirror",[-1,-4,1,1,0],[-3,1,0],"Start at −1 and move two places each way.",
  "The inputs are −3 and 1.","The common height is 2² − 4 = 0.","ordered");
ask("Sketch the turn","For ~y=x^2+2x-3~ give the x-coordinate of its minimum and the distance from this minimum to the x-axis.",
  "paShape",[-1,-4,1,-1,1],[-1,4],"Use the vertex form. A distance is non-negative.",
  "The lowest point of ~y=(x+1)^2-4~ is (−1, −4).","Its distance up to zero is 4 units.","ordered");
ask("Level five","Solve ~x^2+2x-3=5~. Give the two inputs in increasing order.",
  "lvRead",[2,-3,1,5,0],[-4,2],"Move the level to 5.",
  "The equation becomes ~(x+1)^2=9~.","The inputs are −1 − 3 = −4 and −1 + 3 = 2.","ordered");
ask("Count distinct inputs","How many inputs on ~y=x^2+2x-3~ give a height of −5, −4 and −3, respectively?",
  "lvRead",[2,-3,1,-4,0],[0,1,2],"Compare each level to the minimum height.",
  "Below −4 there is no solution. At −4 there is one solution.","Above the minimum there are two. The counts are 0, 1 and 2.","ordered");
ask("A different level graph","Solve ~12/x=-3~ and ~12/x=4~. Give one input for each in the stated order.",
  "hyTrace",[12,-4,0,1],[-4,3],"Multiply through by the non-zero input.",
  "From 12 = −3x we get x = −4.","From 12 = 4x we get x = 3.","ordered");

section("Extended · refine a scale",cubic,4,[39,41],"A long interval may hide two solutions. Add intermediate inputs before concluding that a level misses the graph.",
  ["Check inside the interval","For ~y=x^3-3x~ the heights at 0 and 2 are 0 and 2. At x = 1 the height is −2. A line at −1 therefore meets this section twice."]);
ask("End readings","For ~y=x^3-4x~, find the heights at x = 0, 1 and 2 in that order.",
  "nlCubic",[-4,0,1,-2,0,0],[0,-3,0],"Factor as x times a difference of squares.",
  "At 0 the value is 0. At 1 it is 1 − 4 = −3.","At 2 it is 8 − 8 = 0.","ordered");
ask("Two intervals","For ~y=x^3-4x~ the heights at 0, 1 and 2 are 0, −3 and 0. Which intervals must contain a crossing of y = −2? Select all that apply.",
  "nlCubic",[-4,0,0,-2,1,0],"0 to 1|1 to 2","Look for endpoints on opposite sides of −2.",
  "The continuous curve goes from above to below −2 between 0 and 1. It returns above between 1 and 2.",
  "For 2 ≤ x ≤ 3, ~x(x^2-4)~ is non-negative, and the same is true for −1 ≤ x ≤ 0.",["−1 to 0","0 to 1","1 to 2","2 to 3"]);
ask("Narrow the interval","For ~y=x^3-4x~ give the values at 0.5 and 1.5 to three decimal places, in order.",
  "nlCubic",[-4,0,0.5,-2,1,0],[-1.875,-2.625],"Cube before subtracting four times the input.",
  "At 0.5 the height is 0.125 − 2 = −1.875.","At 1.5 the height is 3.375 − 6 = −2.625.","ordered");
ask("Line on a cubic","A tangent to ~y=x^3-4x~ at x = 1 runs through (0, −2) and (2, −4). Give the gradient and then the height at contact.",
  "rvTangent",[1,1,1,0],[-1,-3],"Use the line for the slope and the curve for the height.",
  "The slope is (−4 + 2) ÷ 2 = −1.","The height is 1 − 4 = −3.","ordered");

section("Extended · identify a sketch",growth,3,[42,45],"Mark intercepts, turns and any asymptotes. Distinguish the height of a graph from its change per step.",
  ["Find the shift","A graph of the form ~a\\times2^x+c~ has a horizontal guide at −3 and passes through (0, 2). The shift c is −3 and the initial gap a is 5."]);
ask("An exponential sketch","An exponential curve ~y=a\\times2^x+c~ approaches y = 3 to the left and crosses the y-axis at 7. Give a then c.",
  "nlExp",[4,2,3,0,0,0],[4,3],"The exponential term at zero is a.",
  "The guide fixes c = 3.","Solve a + 3 = 7, giving a = 4.","ordered");
ask("A reciprocal sketch","For ~y=-8/x~, give the inputs where y = 2 and y = −4, respectively.",
  "hyTrace",[-8,-4,0,1],[-4,2],"The two points lie in different quadrants.",
  "The first input is −8 ÷ 2 = −4.","The second is −8 ÷ (−4) = 2.","ordered");
ask("Three crossings","Sketch ~y=x^3-4x~. Give its three x-intercepts as x-values from left to right.",
  "nlCubic",[-4,0,1,0,0,0],[-2,0,2],"Factorise the difference of squares after taking out x.",
  "The equation for an intercept is ~x(x-2)(x+2)=0~.","The intercepts occur at −2, 0 and 2.","ordered");
ask("Which way is the approach?","Sketch ~y=3\\times2^{-x}-2~. Give the y-intercept height and the horizontal asymptote height, in that order.",
  "nlExp",[3,2,-2,1,0,0],[1,-2],"For large positive x, the power becomes small.",
  "The intercept height is 3 − 2 = 1.","The graph approaches −2 from above on the right.","ordered");

section("Extended · mass and time",rates,5,[46,48,50],"Read time in hours and mass in grams. Distinguish a negative mass gradient from a positive amount lost.",
  ["Read a rate","A tangent runs through (1 h, 55 g) and (4 h, 31 g). Its gradient is −24 ÷ 3 = −8 g/h. At the point of contact, mass is decreasing at about 8 g per hour."]);
ask("A drying sample","The remaining water mass is ~m=80\\times2^{-t}~ grams after t hours. Give the masses at 1 and 3 hours in order.",
  "rvTangent",[2,1,1,0],[40,10],"Halve the amount once per hour.",
  "At one hour, 80 ÷ 2 = 40 g.","At three hours the mass is 80 ÷ 8 = 10 g.","ordered");
ask("Threshold times","For ~m=80\\times2^{-t}~ grams, when does the mass reach 20 g and then 5 g? Give both times in hours.",
  "rvTangent",[2,2,1,0],[2,4],"Count the halvings starting at time zero.",
  "The sequence is 80, 40, 20, 10, 5.","The times are 2 h and 4 h.","ordered");
ask("A tangent to the mass curve","At 2 h the tangent to the graph of remaining mass passes through approximately (1 h, 33.9 g) and (3 h, 6.1 g). Give the signed gradient in g/h and then the positive rate of loss, using these readings.",
  "rvTangent",[2,2,1,1],[-13.9,13.9],"The time interval on the line is two hours.",
  "The change on the tangent is 6.1 − 33.9 = −27.8 g. The gradient is −27.8 ÷ 2 = −13.9 g/h.",
  "The water is being lost at about 13.9 g/h.","ordered");
ask("An average over two hours","A sample has 40 g of water at 1 h and 10 g at 3 h. Give the positive amount lost in grams and the signed average rate of change in g/h.",
  "rvTangent",[2,2,1,0],[30,-15],"Use the actual masses on the curve.",
  "The sample loses 40 − 10 = 30 g.","The signed average is (10 − 40) ÷ (3 − 1) = −15 g/h.","ordered");
ask("Widen the triangle","A tangent to the drying curve at 2 h meets the vertical grid lines at (0 h, 47.7 g) and (4 h, −7.7 g). Give the signed change in grams along this line and its gradient in g/h, using those readings.",
  "rvTangent",[2,2,2,1],[-55.4,-13.85],"The extension belongs to the straight line. The sample itself cannot have negative mass.",
  "The difference is −7.7 − 47.7 = −55.4 g on the line.",
  "Divide by 4 h to obtain −13.85 g/h. Rounding the readings explains the small difference from the shorter triangle.","ordered");

section("Core · a curved gateway",quad,5,[52,55,58],"Plot the curve, mark the ground and keep only the part of the graph that has a physical meaning.",
  ["Check clearance","An arch is modelled by ~y=9-x^2~. The ground at y = 0 meets it at x = ±3. At y = 5 the usable width has shrunk to 4 units between x = ±2."]);
ask("Gateway table","A gateway has profile ~y=8+2x-x^2~ in metres. Give the heights at x = −1, 0 and 1 in order.",
  "paTable",[1,9,-1,0,0],[5,8,9],"Start with the column at −1.",
  "At −1 the height is 8 − 2 − 1 = 5. At 0 it is 8.","At 1 the height is 8 + 2 − 1 = 9.","ordered");
ask("The smooth arch","Which statements describe the gateway ~y=8+2x-x^2~? Select all that apply.",
  "paShape",[1,9,-1,1,0],"Opens downwards|Maximum height 9 m|Has symmetry line x = 1","Write the rule as a constant minus a square.",
  "Complete the square to get ~9-(x-1)^2~. The turn is (1, 9).",
  "The curve opens downwards with axis x = 1. The height at zero is 8, below the maximum.",
  ["Opens downwards","Maximum height 9 m","Has symmetry line x = 1","Highest at x = 0"]);
ask("Gateway span","For ~y=8+2x-x^2~, find the left and right x-intercepts and then the width of the gateway at ground level, all in metres.",
  "paRoots",[-2,4,-1,1,0],[-2,4,6],"Set y = 0. Width is the difference between the two inputs.",
  "Factorisation gives ~(4-x)(x+2)=0~, so the inputs are −2 and 4.","The width is 4 − (−2) = 6 m.","ordered");
ask("Find the mirror","The gateway meets level ground at x = −2 and x = 4. Which pairs of inputs on the arch have equal heights? Select all that apply.",
  "paMirror",[1,9,-1,0,0],"−1 and 3|0 and 2","Check the midpoint of each pair.",
  "The midpoint of the two feet is 1, so the mirror is x = 1.","Both −1 and 3, and 0 and 2, are equally far from that line.",
  ["−1 and 3","0 and 2","−2 and 2","1 and 4"]);
ask("Room at five metres","Find the two x-values at a height of 5 m under ~y=9-(x-1)^2~, then the available width. Give the smaller input first.",
  "lvRead",[2,8,0,5,0],[-1,3,4],"Solve for both displacements from the centre.",
  "At height 5, ~(x-1)^2=4~, so x = −1 or 3.","The width is 3 − (−1) = 4 m.","ordered");
ask("An inclined support","A support follows ~y=x+2~ under the gateway ~y=8+2x-x^2~ between their meetings. Which points are on both graphs? Select all that apply.",
  "ixQuadratic",[5,1,2,1,0],"(-2, 0)|(3, 5)","Check the same input in both rules.",
  "Equality gives ~x^2-x-6=0~, so x = −2 or 3.","The line gives the matching heights 0 and 5.",
  ["(-2, 0)","(3, 5)","(1, 9)","(4, 0)"]);
ask("Gap above the support","At x = 1, give the height of ~y=8+2x-x^2~, the height of ~y=x+2~ and then the vertical gap, in metres.",
  "ixQuadratic",[5,1,2,1,0],[9,3,6],"Use x = 1 for both rules.",
  "The arch reaches 9 m. The support reaches 3 m.","The gap is 9 − 3 = 6 m.","ordered");
ask("Raise the support","A new line ~y=x+6~ meets the gateway ~y=8+2x-x^2~ twice. Give both points, x then y, starting with the smaller x.",
  "ixQuadratic",[5,1,6,0,0],[-1,5,2,8],"Set the two heights equal. Keep the coordinates paired.",
  "The equation ~x^2-x-2=0~ gives x = −1 and x = 2.","Using the line, the points are (−1, 5) and (2, 8).","ordered");

section("Extended · a cubic under time limits",cubic,4,[61,64],"A touch can be a solution. Count distinct points even when a root occurs twice.",
  ["Cross or touch?","For ~y=(x-1)^2(x+3)~, the graph crosses at −3 and touches at 1. Test the sign on either side of each zero."]);
ask("Cubic readings","For ~y=x^3-3x+2~ give the heights at −2, −1 and 0 in order.",
  "nlCubic",[-3,2,-1,0,0,0],[0,4,2],"Preserve the minus sign on the linear term.",
  "At −2 the height is −8 + 6 + 2 = 0. At −1 it is −1 + 3 + 2 = 4.",
  "At 0 only the constant remains, giving 2.","ordered");
ask("Pick valid coordinates","Select every point on ~y=x^3-3x+2~.",
  "nlCubic",[-3,2,1,0,1,0],"(-1, 4)|(1, 0)|(2, 4)","Check each ordered pair by substitution.",
  "The inputs −1, 1 and 2 give 4, 0 and 4 respectively.",
  "At 0 the height is 2. The origin does not lie on this graph.",["(-1, 4)","(1, 0)","(2, 4)","(0, 0)"]);
ask("Read level zero","For ~y=x^3-3x+2~, select all distinct inputs where y = 0.",
  "nlCubic",[-3,2,0,0,1,0],"−2|1","Look for a touch as well as a crossing.",
  "The rule factorises to ~(x+2)(x-1)^2~.","The only inputs are −2 and 1. The root at 1 is repeated.",
  ["−2","−1","1","2"]);
ask("Read level four","On ~y=x^3-3x+2~, which statements about y = 4 are true? Select all that apply.",
  "nlCubic",[-3,2,-1,4,1,0],"Touches at x = −1|Crosses at x = 2","Subtract 4 from the polynomial.",
  "The difference from 4 is ~(x+1)^2(x-2)~.",
  "There is a touch at −1 and a crossing at 2. These are two distinct meetings.",
  ["Touches at x = −1","Crosses at x = 2","Three distinct meetings","One meeting only"]);
ask("Meet the middle line","On ~y=x^3-3x+2~, the level y = 2 has three meetings. Give the middle point in x, y order.",
  "nlCubic",[-3,2,0,2,1,0],[0,2],"Take out a common factor x after cancelling 2.",
  "Solving ~x(x^2-3)=0~ gives ~-\\sqrt3,0,\\sqrt3~.","The middle input is 0, so the point is (0, 2).","ordered");
ask("The falling section","A tangent to ~y=x^3-3x+2~ at x = 0.5 runs through (0, 1.75) and (1, −0.5). Use these readings to give the gradient, then the y-intercept of the tangent.",
  "rvTangent",[3,0.5,0.5,0],[-2.25,1.75],"Use the line readings in the question before rounding.",
  "The run is 1, so the gradient is −0.5 − 1.75 = −2.25.",
  "The first point has x = 0, so the intercept is 1.75.","ordered");

section("Extended · keep branches separate",hyper,4,[67,70],"Exclude zero for a reciprocal rule. Pair each input with its own height and use a tangent on the correct branch.",
  ["Multiply with care","For ~6/x=x-1~, exclude zero before multiplying through. Solve ~x^2-x-6=0~ to get −2 and 3. Neither is excluded."]);
ask("A broken table","For ~y=12/x~, give the heights for x = −3, −1 and 2 in order.",
  "hyTable",[12,-1,0,0],[-4,-12,6],"Keep negative and positive inputs separate.",
  "Dividing 12 by −3 and −1 gives −4 and −12.","At 2 the height is 6.","ordered");
ask("Recognise the branches","Which statements hold for ~y=12/x~? Select all that apply.",
  "hyTrace",[12,1,0,0],"No point with x = 0|No point with y = 0|Positive for positive x","Can a fraction with non-zero numerator equal zero?",
  "The denominator cannot vanish. A numerator of 12 prevents the quotient being zero.",
  "Positive inputs give positive values. The branches must remain separate.",
  ["No point with x = 0","No point with y = 0","Positive for positive x","A straight segment joins the branches"]);
ask("A line cuts two branches","Find both points common to ~y=12/x~ and ~y=2x+2~. Enter x and y for each, starting with the smaller x.",
  "ixReciprocal",[2,2,2,-1,0],[-3,-4,2,6],"Multiply through by x and divide the resulting equation by 2.",
  "This gives ~x^2+x-6=(x+3)(x-2)=0~.","Substituting into the line gives (−3, −4) and (2, 6).","ordered");
ask("A new crossing","The line ~y=x-1~ meets ~y=12/x~ at one point with positive x. Give its coordinates in order.",
  "ixReciprocal",[2,1,-1,2,0],[4,3],"Solve the equation for x and select the positive solution.",
  "The equation is ~x^2-x-12=0~, with roots −3 and 4.","When x = 4 the line gives y = 3. The point is (4, 3).","ordered");
ask("Two vertical gaps","At x = 1 and 2, find the positive vertical gaps between ~y=12/x~ and ~y=x-1~, in order.",
  "ixReciprocal",[2,1,-1,1,0],[12,5],"At each input subtract the lower height from the upper one.",
  "At 1 the two heights are 12 and 0, a gap of 12.","At 2 the heights are 6 and 1, a gap of 5.","ordered");
ask("Rate on a positive branch","A tangent to ~y=6/x~ at x = 2 passes through (1, 4.5) and (3, 1.5). Give the height at contact, then the gradient from those readings.",
  "rvTangent",[4,2,1,0],[3,-1.5],"Use the reciprocal for the height and the straight line for the gradient.",
  "At 2 the height is 6 ÷ 2 = 3.","The gradient is (1.5 − 4.5) ÷ 2 = −1.5.","ordered");

section("Independent check",slope,5,[71,72,73],"Finish with a Core sketch and two Extended readings.");
ask("Exit · a repeated root","For ~y=x^2-6x+9~, give the number of distinct x-intercepts, then the x-value at the lowest point.",
  "paRoots",[3,3,1,0,0],[1,3],"Write the quadratic as a single square.",
  "The curve ~y=(x-3)^2~ touches the axis once.","The minimum occurs at x = 3.","ordered");
ask("Exit · an exponential gap","The graph ~y=4\\times2^x+1~ has a horizontal guide. Give the gap above the guide at x = −1, then at x = 2.",
  "nlExp",[4,2,1,0,-1,0],[2,16],"Remove the shift before measuring each gap.",
  "The guide is y = 1. The gap is ~4\\times2^x~.","At −1 the gap is 2 and at 2 it is 16.","ordered");
ask("Exit · gradient at a mark","At x = 2 on ~y=4-0.5x^2~ the tangent passes through (1, 4) and (3, 0). Give the gradient, then the height on the curve at contact.",
  "tgAlign",[2,2,1,1,0,0],[-2,2],"Check the sign by looking at the direction of the line.",
  "The gradient is (0 − 4) ÷ 2 = −2.","The curve height is 4 − 2 = 2.","ordered");

export const curvedReviewDeck=assemble(course[105],groups,cards,{model:"rvFour",seed:[2,0,0]},{
  hook:"How could two graphs pass through the same point yet be moving in opposite directions?",
  objective:"Use sketches, tables and intersections to solve equations and connect tangents to rates of change.",
  success:"I can choose a useful scale, keep coordinates paired and distinguish a height, an average change and a local gradient.",
  codes:"C2.10 / E2.10 · C2.11 / E2.11 · C2.9 / E2.9 · E2.12",
  homework:"For Core, plot y = 4 − x² and y = x + 2 between −3 and 3. Mark both meetings and the axis of symmetry. For Extended, plot y = x³ − 4x in the same interval, find its roots and compare the tangent at 0 with the chord from −1 to 1.",
  examples,notes:[
    ["Core route","Focus on Q1–5, Q12–17, Q26–37, Q51–58 and Q71. Use an even scale and draw smooth curves through plotted points. A sketch should show the defining features."],
    ["Intersections","Set heights equal. Check the x-value in both equations and write the pair (x, y). Count a repeated root once."],
    ["Extended","Try extra inputs near a change of direction. A coarse table may miss a turn. For an exponential, track the gap above or below the horizontal guide."],
    ["Tangent","Read a wide triangle on the straight line. Divide signed rise by run. For rates, attach vertical units per horizontal unit. A tangent can extend beyond the physical curve."],
    ["Derivative","The derivative is a gradient rule. Its zeros are stationary inputs. Use the original rule for heights and check the signs on either side to classify a turn."]
  ]
});
