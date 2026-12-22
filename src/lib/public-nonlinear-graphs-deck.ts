import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const cubes="graphs-functions-cubic-plots",sketch="sketch-cubics",solve="graphs-functions-graphical-equations",
  powers="graphs-functions-fractional-power-plots",growth="graphs-functions-exponential-plots",
  shift="sketch-exponentials",model="exponential-growth-decay-growth";

section("Choose a scale and plot a cubic",cubes,7,[1,4,6],"Compare rules at the same input. Plot extra points where a single large step hides the shape.",
  ["A useful half-step","For ~y=x^3~, the plotted heights at 1 and 2 are 1 and 8. The straight chord has height 4.5 at x = 1.5, whereas the curve has height 3.375. Add this point before drawing a smooth curve."]);
ask("Which graph rises fastest here?","Compare ~y=x~, ~y=x^2~ and ~y=x^3~ at x = 2. Enter their heights in that order.",
  "nlFamily",[3,2,0],[2,4,8],"Test A, B and C at the same input.",
  "The line gives 2 and the square gives 2 × 2 = 4.","The cube gives 2 × 2 × 2 = 8.","ordered");
ask("Read the left side","For ~y=x^3+2~, give the heights at x = −2 and x = 0 in order.",
  "nlCubic",[0,2,-2,0,0,0],[-6,2],"A negative number cubed remains negative.",
  "At −2 the height is −8 + 2 = −6.","At zero the height is 0 + 2 = 2.","ordered");
ask("Read a point","The curve ~y=x^3-1~ meets the line y = 7. Give the coordinates of the meeting, x first.",
  "nlCubic",[0,-1,1,7,0,0],[2,7],"Read the input where the cube equals 8.",
  "At x = 2 the height is 8 − 1 = 7.","The point is (2, 7).","ordered");
ask("Plot opposite inputs","Draw ~y=x^3~ for −2 ≤ x ≤ 2. Give the heights at −2, −1, 1 and 2 in order.",
  "nlCubic",[0,0,-2,0,0,0],[-8,-1,1,8],"Include the origin on your drawing.",
  "Cubing −2 and −1 gives −8 and −1. The graph passes through (0, 0).","At 1 and 2 the heights are 1 and 8. Use a smooth curve.","ordered");
ask("A reflected cubic","Reflect ~y=x^3~ in the x-axis. What is the height of the new curve at x = −1.5?",
  "nlCubic",[0,0,-1.5,0,0,0],3.375,"The model gives the original height. Change its sign.",
  "The original value is ~(-1.5)^3=-3.375~.","Reflection in the x-axis gives +3.375.");
ask("A coarse table","On ~y=x^3-2x~, both x = 0 and x = 1 give heights at most zero. Find the height halfway between these inputs.",
  "nlCubic",[-2,0,0.5,0,1,0],-0.875,"Trace x = 0.5 on the zoomed graph.",
  "The cube is 0.125. Twice the input is 1.","The curve has height 0.125 − 1 = −0.875.");
ask("Two other powers","At x = 4, give ~\\sqrt{x}~ and ~1/\\sqrt{x}~ in order.",
  "nlPowers",[8,4,0],[2,0.5],"Take the positive square root before taking the reciprocal.",
  "The square root of 4 is 2.","Its reciprocal is 1/2 = 0.5.","ordered");

const hill="Use ~y=x^3-3x~. ";
section("Sweep a level across a cubic",solve,5,[9,10],"Count distinct meeting points. A touch and a crossing count as two different points.",
  ["Avoid double-counting","On ~y=x^3-3x+1~, the level y = 3 touches at (−1, 3) and crosses at (2, 3). There are two distinct x-values, even though one gives a repeated root."]);
ask("Two turns",hill+"Plot from −2 to 2 at integer steps. Give the heights at −1 and 1 in order.",
  "nlCubic",[-3,0,-1,0,1,0],[2,-2],"The linear and cubic terms have opposite signs at these two inputs.",
  "At −1 the height is −1 + 3 = 2.","At 1 it is 1 − 3 = −2. The five heights are −2, 2, 0, −2, 2.","ordered");
ask("Cut through the upper turn",hill+"Give the distinct x-values where y = 2.",
  "nlCubic",[-3,0,0,2,1,0],[-1,2],"Inspect the touch on the left as well as the crossing on the right.",
  "The curve touches y = 2 at x = −1.","At x = 2 it crosses since 8 − 6 = 2. List −1 only once.");
ask("Through the origin",hill+"Read the three x-intercepts in increasing order. Give each to one decimal place.",
  "nlCubic",[-3,0,0,0,1,0],["-1.7","0.0","1.7"],"Use the line y = 0 and mark all three meetings.",
  "The graph cuts near −1.732, 0 and 1.732. The check is ~x(x^2-3)=0~.","To one decimal place the readings are −1.7, 0.0 and 1.7.","precision");
ask("Above both turns",hill+"How many real solutions are there to ~x^3-3x=4~?",
  "nlCubic",[-3,0,2,4,0,0],1,"Leave the zoomed view to see beyond x = 2.",
  "The local high point reaches only 2. The level 4 misses the two left sections.","The rising section on the right crosses once, between 2 and 3.");

section("Check a cubic sketch",sketch,5,[13,17],"Use signs, intercepts and a verified point to choose between candidate graphs.",
  ["A shifted cube","The curve ~y=x^3+8~ meets the x-axis at −2 and the y-axis at 8. It rises through the flat point (0, 8) rather than turning back."]);
ask("Cube plus a constant","Find the x-coordinate where ~y=x^3-8~ meets the horizontal axis.",
  "nlCubic",[0,-8,2,0,0,0],2,"Which number has cube 8?",
  "On the axis x³ − 8 = 0.","The only real solution is x = 2.");
ask("Three crossings","Sketch ~y=x^3-4x~. Enter all distinct real roots.",
  "nlCubic",[-4,0,0,0,0,0],[-2,0,2],"Factor out x and use a difference of squares.",
  "The factors are x, x − 2 and x + 2.","The graph crosses the axis at −2, 0 and 2.");
ask("Verify a point","On ~y=x^3+2x-1~, calculate y when x = −1.",
  "nlCubic",[2,-1,-1,0,0,0],-4,"Both terms containing x are negative.",
  "Substitution gives −1 − 2 − 1.","The point is (−1, −4).");
ask("Check an estimated root","A student proposes x = 1.5 as a root of ~x^3-2x-1=0~. What signed height does the graph actually have at that input?",
  "nlCubic",[-2,-1,1.5,0,1,0],-0.625,"Subtract both 2x and 1 from the cube.",
  "1.5³ = 3.375 and 2 × 1.5 = 3.","The height is 3.375 − 3 − 1 = −0.625, so the proposed root fails.");
ask("Which sketch is possible?","Select all properties of ~y=x^3+x~.",
  "nlCubic",[1,0,0,0,1,0],"It passes through the origin|There is only one real root|It rises as x increases","Compare the signs of the two terms on each side of zero.",
  "Both terms increase as x increases. Their sum is negative for negative x and positive for positive x.","The graph passes through the origin and has no other real root.",
  ["It passes through the origin","There is only one real root","It rises as x increases","It is symmetric about the y-axis"]);
ask("A vertical translation","The point (2, 8) lies on ~y=x^3~. Move the whole graph down five units. Give the new point, x then y.",
  "nlCubic",[0,-5,2,0,0,0],[2,3],"Keep the input fixed.",
  "Subtract 5 from the height 8.","The new point is (2, 3).","ordered");
ask("A missing coefficient","The graph ~y=x^3+bx+2~ passes through (−2, 4). Find b.",
  "nlCubic",[-5,2,-2,4,0,0],-5,"Substitute both coordinates.",
  "4 = −8 − 2b + 2 gives −2b = 10.","Therefore b = −5. Check that −8 + 10 + 2 = 4.");
ask("A root and a touch","Sketch ~y=x^3-3x+2~. Give the x-value of the crossing followed by the x-value of the touch on the horizontal axis.",
  "nlCubic",[-3,2,1,0,0,0],[-2,1],"Check whether the sign changes on either side of each zero.",
  "The expression factorises as ~(x+2)(x-1)^2~.","The factor x + 2 changes sign at −2. The squared factor gives contact at 1.","ordered");

section("Find every meeting",solve,7,[22,23,25],"Use extra points near each turn. Check solutions on both the curve and the second graph.",
  ["Two graphs, one test","The cubic ~y=x^3~ meets ~y=x^2~ at (0, 0) and (1, 1). Their difference is ~x^2(x-1)~. The factor ~x^2~ makes the origin a touch, which could be missed by looking only for changes of sign."]);
ask("Plot before solving","Make an integer table for ~y=x^3-4x+1~ from −2 to 2. Enter the heights at −1, 0 and 1 in order.",
  "nlCubic",[-4,1,-1,0,0,0],[4,1,-2],"The constant adds one to each height on the graph of x³ − 4x.",
  "At −1, 0 and 1 the heights are −1 + 4 + 1, 1 and 1 − 4 + 1.","The complete row is 1, 4, 1, −2, 1.","ordered");
ask("A high reading","Use ~y=x^3-4x+1~ to find y at x = 2.5.",
  "nlCubic",[-4,1,2.5,0,0,0],6.625,"Use a half-step beyond the last integer in the previous table.",
  "2.5³ = 15.625 and 4 × 2.5 = 10.","The height is 15.625 − 10 + 1 = 6.625.");
ask("Three readings at one height","On ~y=x^3-4x+1~, read the three x-values at height 2. Check with the model and give them in increasing order to one decimal place.",
  "nlCubic",[-4,1,0,2,0,0],["-1.9","-0.3","2.1"],"Use the dashed line y = 2 and include the crossing close to zero.",
  "The equation becomes ~x^3-4x-1=0~. The intersections are near −1.8608, −0.2541 and 2.1149.","Rounding each independently gives −1.9, −0.3 and 2.1.","precision");
ask("Zoom near the turns",hill+"Zoom in. How many distinct solutions of ~x^3-3x=1.5~ are between −2 and 0?",
  "nlCubic",[-3,0,-1,1.5,1,0],2,"Look on both sides of the local high point.",
  "At −2 the height is −2. At −1 it is 2 and at 0 it is 0.","The line cuts once on each side of −1 in the stated interval. The positive solution lies outside it.");
ask("A cubic meets a parabola","Draw ~y=x^3-2x~ and ~y=x^2~ together. Give all the x-coordinates of their common points.",
  "nlPair",[0,0],[-1,0,2],"Subtract the square from the cubic and factor out x.",
  "~x^3-x^2-2x=x(x-2)(x+1)~.","The factors vanish at −1, 0 and 2.");
ask("Check the vertical coordinates","Where ~y=x^3-2x~ meets ~y=x^2~, give the three y-coordinates in order from the left intersection to the right.",
  "nlPair",[2,0],[1,0,4],"For each meeting use the easier rule to find the height.",
  "The inputs are −1, 0 and 2.","Their squares are 1, 0 and 4, which also satisfy the cubic.","ordered");
ask("Read a missing constant","For what k does ~y=x^3-4x+k~ pass through (1, 0)?",
  "nlCubic",[-4,3,1,0,0,0],3,"The signed height at x = 1 must be zero.",
  "Substitution gives 1 − 4 + k = 0.","The required upward shift is k = 3.");

section("Combine powers carefully",powers,8,[28,30,33],"Check the domain before plotting. Add extra inputs to reveal a shallow dip or two separated branches.",
  ["Check the input first","For ~y=\\sqrt{x}+2/x~, real square roots require x ≥ 0 and the denominator excludes zero. At x = 4 the height is 2 + 0.5 = 2.5. Only positive x-values belong in the table."]);
ask("Two square-root terms","For ~y=\\sqrt{x}+1/\\sqrt{x}~, find y at x = 4.",
  "nlPowers",[2,4,0],2.5,"The two terms are reciprocals of each other.",
  "The positive square root is 2.","Adding its reciprocal gives 2 + 0.5 = 2.5.");
ask("Find the dip","The graph of ~y=x-\\sqrt{x}~ passes through (0, 0) and (1, 0). Magnify near zero. What is its signed height at x = 0.25?",
  "nlPowers",[1,0.25,0],-0.25,"A straight segment would hide the dip.",
  "The square root of 0.25 is 0.5.","The height is 0.25 − 0.5 = −0.25.");
ask("Check the domain","Which inputs from the list are permitted for ~y=1/\\sqrt{x}~? Select all that apply.",
  "nlPowers",[8,0,0],"0.25|9","The root must be real and the denominator non-zero.",
  "A negative input has no real square root. At zero the denominator vanishes.","All positive inputs work, so choose 0.25 and 9.",["−4","0","0.25","9"]);
ask("Left and right","Trace ~y=x+4/x~ at −2 and 2. Enter the two heights in order.",
  "nlPowers",[3,-2,0],[-4,4],"The sign of both terms changes when x is negated.",
  "At −2 the result is −2 − 2 = −4.","At 2 it is 2 + 2 = 4. Leave a gap at x = 0.","ordered");
ask("An uneven pair","For ~y=x^2+4/x~, give the heights at x = −2 and x = 2, in order.",
  "nlPowers",[4,-2,0],[2,6],"The square term stays positive.",
  "The first value is 4 − 2 = 2.","The second is 4 + 2 = 6. They are neither equal nor opposite.","ordered");
ask("Same height on both sides","For ~y=x^2+1/x^2~, enter the heights at −2 and 2 in order.",
  "nlPowers",[5,2,0],[4.25,4.25],"Both terms depend only on the square.",
  "The square is 4 at each input.","The reciprocal of 4 is 0.25. Both heights are 4.25.","ordered");
ask("Complete a mixed table","Draw ~y=2x+4/x^2~ on each side of x = 0. Enter the heights at −1, 1 and 2 in order.",
  "nlPowers",[6,1,0],[2,6,5],"Evaluate the negative power before adding.",
  "At −1 the value is −2 + 4 = 2. At 1 it is 2 + 4 = 6.","At 2 the value is 4 + 1 = 5. No point exists at x = 0.","ordered");
ask("A point on the right","A point on ~y=x+4/x~ has x = 4. A horizontal line through it meets the same graph at one other point. Give the other point, x then y.",
  "nlPowers",[3,4,0],[1,5],"The first point has height 5. Try another factor of 4.",
  "Set x + 4/x = 5. Multiplying by x gives ~(x-1)(x-4)=0~.","The other point is (1, 5).","ordered");

section("Plot an exponential from a table",growth,6,[36,39],"For a unit step in the input, multiply by the base. Moving one unit back divides by the base.",
  ["Include negative inputs","For ~y=3^x~ the heights at x = −2, −1, 0, 1, 2 are 1/9, 1/3, 1, 3, 9. The negative inputs produce positive fractions. Use a smooth curve above the axis."]);
ask("A point on an exponential","The curve ~y=2^x~ meets the horizontal line y = 8. Give the point of intersection, x then y.",
  "nlExp",[1,2,0,0,3,0],[3,8],"Count the number of doublings from 1.",
  "Starting at x = 0, three unit steps give 2, 4 and 8.","The intersection is (3, 8).","ordered");
ask("Double at each step","Draw ~y=2^x~ from x = −2 to 3 at unit steps. Enter the heights at −2, 0 and 3 in order.",
  "nlExp",[1,2,0,0,-2,0],[0.25,1,8],"Start at 1 when x = 0 and work in both directions.",
  "The six values are 0.25, 0.5, 1, 2, 4 and 8.","The requested heights are 0.25, 1 and 8.","ordered");
ask("Horizontal step","How many units must x increase on ~y=2^x~ for the height to multiply by 16?",
  "nlExp",[1,2,0,0,4,0],4,"Each unit doubles the height.",
  "Two steps multiply by 4. Another two multiply by 4 again.","Since ~2^4=16~, the step is four units.");
ask("Scale the output","For ~y=3\\times2^x~, give the heights at −1 and 2, in that order.",
  "nlExp",[3,2,0,0,-1,0],[1.5,12],"Apply the power before the multiplier.",
  "At −1 the height is 3 × 0.5 = 1.5.","At 2 the height is 3 × 4 = 12.","ordered");
ask("Compare two bases","At x = 3, how much higher is ~y=3^x~ than ~y=2^x~?",
  "nlExp",[1,3,0,0,3,0],19,"Use the same input when changing the base.",
  "The two heights are 27 and 8.","Their difference is 19.");
ask("Find the multiplier","The graph ~y=a\\times 4^x~ passes through (2, 48). Find a.",
  "nlExp",[3,4,0,0,2,0],3,"At the given point the exponential factor is 16.",
  "48 = 16a.","Dividing by 16 gives a = 3.");

section("Extended · reflect and shift",shift,7,[42,44,47],"Distinguish a reversal of the input from a change of sign of the entire output. Locate horizontal asymptotes.",
  ["Move the guide","For ~y=2^x+3~, the horizontal asymptote is y = 3. At x = 0 the graph is one unit above it. The gaps above the guide double with every unit step. The total heights do not double."]);
ask("Reverse the input","Calculate ~2^{-x}~ at x = −3 and at x = 2, in that order.",
  "nlExp",[1,2,0,1,-3,0],[8,0.25],"The exponent is the opposite of the input.",
  "For x = −3 the exponent is 3, giving 8.","For x = 2 the exponent is −2, giving 1/4 = 0.25.","ordered");
ask("Reflect in the correct axis","The point (2, 4) lies on ~y=2^x~. Reflect it first in the y-axis. Separately reflect the original point in the x-axis. Enter x, y for the first image then x, y for the second.",
  "nlExp",[1,2,0,0,2,0],[-2,4,2,-4],"Reverse x changes the input. Reverse multiplier changes the output here.",
  "Reflection in the y-axis takes (2, 4) to (−2, 4).","Reflection of the original point in the x-axis gives (2, −4).","ordered");
ask("Read both coordinates","Where does ~y=3-2^x~ meet the line y = −1? Give x then y.",
  "nlExp",[-1,2,3,0,2,0],[2,-1],"Rearrange 3 − 2ˣ = −1.",
  "The power must be 4, which occurs at x = 2.","The meeting is (2, −1).","ordered");
ask("Sketch a shifted graph","Draw ~y=2^x-4~ with its horizontal asymptote. Select all features that belong on the sketch.",
  "nlExp",[1,2,-4,0,0,0],"A guide at y = −4|The point (0, −3)|The point (2, 0)","Subtract four from every height of the unshifted graph.",
  "The asymptote moves to y = −4. At zero, 1 − 4 = −3.","At 2 the result is 4 − 4 = 0. Since a power of 2 is positive, the graph never crosses y = −4.",
  ["A guide at y = −4","The point (0, −3)","The point (2, 0)","A crossing of y = −4"]);
ask("Recover an asymptote","For ~y=5-3\\times2^{-x}~, give the y-value of the horizontal asymptote.",
  "nlExp",[-3,2,5,1,3,0],5,"Consider very large positive x.",
  "The term ~3\\times2^{-x}~ gets closer to zero.","The heights approach 5 from below.");
ask("A vertical intercept","The graph ~y=4\\times3^x-6~ meets the y-axis at what height?",
  "nlExp",[4,3,-6,0,0,0],-2,"The vertical axis has x = 0.",
  "At zero the exponential factor is 1.","The height is 4 × 1 − 6 = −2.");
ask("Two clues to a rule","The curve ~y=a\\times2^x+b~ has horizontal asymptote y = −2 and passes through (1, 6). Find a then b.",
  "nlExp",[4,2,-2,0,1,0],[4,-2],"Identify b first.",
  "The guide gives b = −2. The point gives 2a − 2 = 6.","The required constants are a = 4, b = −2.","ordered");
ask("Check a claim about decay","For ~y=4^{-x}+2~, select all true statements.",
  "nlExp",[1,4,2,1,1,0],"The heights approach 2 as x increases|The y-intercept is 3","Subtract the guide height before comparing ratios.",
  "At zero the height is 3. Moving one unit right quarters the gap above 2.","The height stays above 2 and approaches it. The entire height does not quarter.",
  ["The heights approach 2 as x increases","Every height is quartered at the next step","The y-intercept is 3","It crosses y = 2"]);

const lights="An art installation starts with 18 lit tiles. The number doubles every two hours for the first six hours. ";
section("Test a model against a context",model,7,[51,53,56],"Interpret a repeated factor per period. Check whether extrapolation or fractional units make sense.",
  ["Which quantity halves?","A drink is at 68°C in a room at 20°C. If the excess above room temperature halves every five minutes, the first two excesses are 24°C and 12°C. The temperatures are 44°C and 32°C."]);
ask("Light display · one step",lights+"How many tiles are lit at the end of hour two?",
  "fiDouble",[18,2,2,0],36,"Two hours count as one doubling.",
  "Use the starting number 18.","After one doubling there are 36 lit tiles.");
ask("Light display · count intervals",lights+"How many doublings take place by the end of hour six?",
  "fiDouble",[18,2,6,0],3,"Divide elapsed time by the doubling interval.",
  "The changes happen at hours 2, 4 and 6.","There are 6 ÷ 2 = 3 doublings.");
ask("Light display · build a table",lights+"Give the numbers lit at hours 0, 4 and 6 in order.",
  "fiDouble",[18,2,4,0],[18,72,144],"Use only complete two-hour intervals.",
  "The successive counts are 18, 36, 72 and 144.","At the requested times the counts are 18, 72 and 144.","ordered");
ask("Light display · test the prediction",lights+"There are only 200 tiles. If the rule continued unchanged to hour eight, by how many tiles would the predicted count exceed capacity?",
  "fiDouble",[18,2,8,0],88,"Test one more doubling beyond the stated period.",
  "At hour eight the unrestricted model predicts 18 × 16 = 288 lit tiles.","This exceeds 200 by 88. The actual installation cannot follow that prediction.");
ask("Cooling towards a limit","A reading starts at 84°C. Every four minutes the excess above a room temperature of 20°C halves. Find the temperatures after 4 and 12 minutes, in order, in °C.",
  "nlCool",[20,64,4,4,0],[52,28],"Start by removing the room temperature.",
  "The initial excess of 64 halves to 32, then 16, then 8.","Add 20 to the excesses at 4 and 12 minutes. The readings are 52°C and 28°C.","ordered");
ask("Monthly population · start","A virtual island has 500 residents initially. A model predicts 20% growth each month. Find the number after two months.",
  "fiCurve",[500,20,2,0],720,"Multiply by 1.2 each month.",
  "After one month the population is 600.","After two it is 600 × 1.2 = 720.");
ask("Monthly population · next increase","For a starting population of 500 growing by 20% each month, find the increase during the third month.",
  "fiCurve",[500,20,3,0],144,"Use the population at the end of month two as the base.",
  "There are 720 residents after two months.","The next increase is 720 × 0.20 = 144.");
ask("Monthly population · first crossing","The model ~P=500(1.2)^n~ predicts a population at month n. Find the first whole month at which the prediction exceeds 1000.",
  "fiCurve",[500,20,3,0],4,"Check the last count below 1000 and the next prediction.",
  "After month 3 the prediction is 864.","After month 4 it is 1036.8. The first month above 1000 is 4. The decimal is a model output.");

section("Recognise a family",cubes,3,[57],"Combine shape, domain and one test point. Different rules can share the same intercept.",
  ["Check a second point","Both the square function and the cube function pass through the origin and (1, 1). At x = −1 their heights are 1 and −1. This distinguishes the two rules."]);
ask("Six graph cards","A to F are the graphs of x, x², x³, 1/x, √x and 2ˣ respectively. Choose all graphs containing (0, 0) and (1, 1).",
  "nlFamily",[1,0,0],"A|B|C|E","Check both inputs. A function missing either input cannot qualify.",
  "The line, square, cube and square-root graphs give 0 at 0 and 1 at 1.","The reciprocal excludes zero. The exponential gives 1 at zero and 2 at one.",
  ["A","B","C","D","E","F"]);
ask("Read a final coordinate pair","A point on ~y=x^3-3x+1~ has x = −2. Enter x then y.",
  "nlCubic",[-3,1,-2,0,0,0],[-2,-1],"Keep the sign of the cube and of the linear term separate.",
  "The height is −8 + 6 + 1 = −1.","The point is (−2, −1).","ordered");

section("Independent check",solve,5,[59,60,61],"Check a cubic crossing, a mixed power and an exponential guide.");
ask("Exit · distinct solutions","How many distinct real solutions does ~x^3-3x=-2~ have?",
  "nlCubic",[-3,0,1,-2,0,0],2,"Count a touch only once.",
  "The curve crosses at x = −2 and touches the level at x = 1.","There are two distinct solutions.");
ask("Exit · a fractional power","For positive x, find ~\\sqrt{x}+1/\\sqrt{x}~ when x = 0.25.",
  "nlPowers",[2,0.25,0],2.5,"Take the square root first.",
  "The square root is 0.5 and its reciprocal is 2.","The sum is 2.5.");
ask("Exit · intercept and guide","For ~y=3\\times2^x-5~, give the y-coordinate of the vertical intercept and then the height of the horizontal asymptote.",
  "nlExp",[3,2,-5,0,0,0],[-2,-5],"Use x = 0 for the intercept, then consider increasingly negative inputs.",
  "At x = 0 the value is 3 − 5 = −2.","As x decreases without bound, the power approaches zero and y approaches −5.","ordered");

export const nonlinearDeck=assemble(course[102],groups,cards,{model:"nlFamily",seed:[3,2,0]},{
  hook:"How could a table with every entry correct still lead you to draw the wrong graph?",
  objective:"Plot cubics and combinations of powers, solve equations graphically and interpret reflected and shifted exponentials.",
  success:"I can refine a scale near a turn, respect a missing input and identify the quantity that changes by a constant factor.",
  codes:"Extended · E2.10 · E2.11 · E1.17 · C2.11 review of lines and quadratics",
  homework:"Plot y = x³ − 3x for −2 ≤ x ≤ 2 using half steps. Count the solutions at levels 0, 1 and 2. Then compare y = 2ˣ and y = 2ˣ + 3 at −1, 0, 1 and 2. Label both horizontal asymptotes.",
  examples,notes:[
    ["Tables","Plot both signs of x when allowed. Test a half-step or quarter-step where a graph changes direction. A coarse table may miss a small turn."],
    ["Meetings","At every intersection the two rules give the same height at the same input. A curve can touch a line without crossing it. Count each distinct x once."],
    ["Domains","Use x ≥ 0 for ~\\sqrt{x}~ and x > 0 for its reciprocal. Leave a gap at zero for terms with x or its square in the denominator."],
    ["Exponential","For ~y=ab^x+c~ with a non-zero, b positive and b ≠ 1, the guide is y = c. The signed gap from this guide multiplies by b at each unit step."],
    ["Models","Check the initial amount, the unit of time and any practical limits. Fractional model outputs need interpretation when the context counts individuals."]
  ]
});
