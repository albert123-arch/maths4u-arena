import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const plot="graphs-functions-quadratic-plots",lines="coordinate-drawing-lines",sketch="sketch-parabolas",
  turns="sketch-turning-points",domain="functions-domain-range";

section("From a line to an arc",lines,5,[1,3],"Compare equal horizontal steps. A straight line has a constant gradient. A curved path can rise and then fall.",
  ["Test the steps","For ~y=2x+1~, the values at 0, 1, 2 are 1, 3, 5. The changes are both 2. For ~y=x^2~, the values are 0, 1, 4. The changes are 1 and 3."]);
ask("A garden fountain","A jet rises from ground level at x = 0 and lands at x = 6 metres. Its path is symmetric and has just one highest point. How far in metres from the start is the highest point?",
  "paArch",[3,4.5,25,2,0],3,"Compare points at equal distances from the two ends.",
  "The top is halfway between the two ground points.","Its distance from the start is (0 + 6) ÷ 2 = 3 m.");
ask("A straight-line reminder","Plot the three points of ~y=2x-3~ at x = −1, 0 and 2. Enter the three y-coordinates in that order.",
  "lnTable",[2,-3,-1],[-5,-3,1],"Double each input before subtracting 3.",
  "At −1 the height is −2 − 3 = −5. At zero it is −3.","At 2 the height is 4 − 3 = 1. Join these points with a straight line.","ordered");
ask("Read a gradient","A line passes through (0, 4) and (6, 1). Calculate its gradient.",
  "lnStep",[6,-3,4],-0.5,"Moving to the right, does the line rise or fall?",
  "The vertical change is 1 − 4 = −3 and the horizontal change is 6.","The gradient is −3 ÷ 6 = −0.5.");
ask("Crossing lines","Find the meeting point of ~y=2x-1~ and ~y=5-x~. Give x then y.",
  "lnCompare",[2,-1,-1,5],[2,3],"At the crossing the two heights agree.",
  "Set 2x − 1 = 5 − x. This gives 3x = 6.","At x = 2 both heights are 3. The crossing is (2, 3).","ordered");

section("Reflect and find an axis",plot,5,[5,7],"Plot opposite inputs and reflect points across the correct vertical line.",
  ["Equal heights","For ~y=(x-2)^2+1~, inputs −1 and 5 are both three units from 2. They give 10. The vertical line halfway between them, x = 2, is the axis of symmetry."]);
ask("Opposite inputs","Trace ~y=x^2~ at x = −3 and x = 3. Enter both heights, in order.",
  "paMirror",[0,0,1,-3,0],[9,9],"Use brackets when squaring a negative number.",
  "~(-3)^2=(-3)(-3)=9~.","~3^2=9~ too. The points are reflections in the y-axis.","ordered");
ask("Opposite heights","Reflect the point (−2, 4) on ~y=x^2~ in the x-axis. Give the coordinates of the reflected point in order.",
  "paShape",[0,0,-1,-2,1],[-2,-4],"Keep the horizontal coordinate unchanged.",
  "The reflection changes the sign of y only.","On ~y=-x^2~ the point is (−2, −4).","ordered");
ask("Locate the mirror","The points (−4, 7) and (2, 7) lie on one vertical parabola. On paper draw its axis. Enter the number in its equation x = …",
  "paMirror",[-1,-2,1,2,0],-1,"Halve the sum of the two horizontal coordinates.",
  "The two points are six units apart, at the same height.","Their midpoint has x = (−4 + 2) ÷ 2 = −1. Draw the vertical line x = −1.");

section("Change the square graph",plot,4,[9],"Compare each graph with the dashed graph of the square function.",
  ["Slide the whole graph","The graph ~y=x^2-5~ is five units lower than ~y=x^2~ everywhere. The graph ~y=(x-5)^2~ has its minimum when x = 5, so its shift is horizontal."]);
ask("Lift the curve","For ~y=x^2+6~, how far above the graph of ~y=x^2~ is the point at x = −2?",
  "paShape",[0,6,1,-2,1],6,"Compare the heights for the same x.",
  "At −2 the heights are 10 and 4.","Their difference is 6, just as at any other x.");
ask("Move down","Sketch ~y=x^2-4~. Give both x-coordinates where it meets the x-axis.",
  "paShape",[0,-4,1,0,1],[-2,2],"The height is zero on the x-axis.",
  "At the crossings the square must equal 4.","Both −2 and 2 have square 4.");
ask("A roof shape","What is the maximum y-value of ~y=7-x^2~?",
  "paShape",[0,7,-1,2,0],7,"How small can the amount subtracted be?",
  "A real square cannot be negative.","At x = 0 the square vanishes. The maximum is 7.");
ask("A shift to the right","The graph ~y=(x-3)^2~ touches the x-axis. Enter the x-coordinate of contact.",
  "paShape",[3,0,1,0,1],3,"When does the expression inside the brackets vanish?",
  "Only x − 3 = 0 gives a square of zero.","The point of contact is (3, 0).");
ask("A shift to the left","Enter the coordinates of the minimum of ~y=(x+4)^2+2~ in x, y order.",
  "paShape",[-4,2,1,-2,0],[-4,2],"The square is smallest when x + 4 = 0.",
  "At x = −4 the square is zero.","The minimum is (−4, 2).","ordered");
ask("Two moves","Move ~y=x^2~ two units right and three down. What is the height of the new curve at x = 5?",
  "paShape",[2,-3,1,5,1],6,"The turn moves to (2, −3).",
  "The new rule is ~y=(x-2)^2-3~.","At 5 it gives 9 − 3 = 6.");

section("Match A to E with their rules",sketch,4,[18],"Each graph has the same width as the square graph. Trace a point to check your choice before revealing the rule.",
  ["One step from the turn","An upward curve has its minimum at (3, −2) and rises one unit when moving one unit from that point. The rule is ~y=(x-3)^2-2~. A downward opening would give a negative square term."]);
const rules=["y = x² + 3","y = 2 − x²","y = (x − 2)²","y = (x + 2)² − 1","y = 4 − (x − 1)²"];
ask("Graph A","Graph A opens upwards with its lowest point at (0, 3). Select its rule.",
  "paMatch",[1,-1,0],rules[0],"A vertical shift of three keeps the y-axis as the mirror.",
  "The curve has minimum 3 when x is zero.","Adding 3 to the square gives ~y=x^2+3~.",rules);
ask("Graph B","Graph B has its highest point at (0, 2). Choose the matching equation.",
  "paMatch",[2,1,0],rules[1],"A highest point needs a negative square term.",
  "The square is subtracted from 2.","The rule is ~y=2-x^2~. At x = 1 the height is 1.",rules);
ask("Graph C","Graph C rises on either side of the point (2, 0). Which rule gives this curve?",
  "paMatch",[3,3,0],rules[2],"Set the bracket equal to zero at x = 2.",
  "The curve touches the horizontal axis at x = 2.","The square of x − 2 has exactly this minimum.",rules);
ask("Graph D","Graph D opens upwards with a turn at (−2, −1). Select its equation.",
  "paMatch",[4,-3,0],rules[3],"What must be added to −2 to give zero?",
  "The bracket is x + 2 and the lowest height is −1.","The rule is ~y=(x+2)^2-1~. At x = −3 it gives zero.",rules);
ask("Graph E","Graph E has maximum height 4 at x = 1 and passes through (0, 3). Which equation fits?",
  "paMatch",[5,0,0],rules[4],"Use both the opening and the horizontal shift.",
  "Subtract a square from 4. The square must vanish at x = 1.","~y=4-(x-1)^2~ also gives y = 3 at x = 0.",rules);
ask("Predict the peak","Before tracing, predict the coordinates of the highest point on ~y=9-(x+1)^2~. Give x then y.",
  "paShape",[-1,9,-1,1,0],[-1,9],"The maximum occurs when the subtracted square vanishes.",
  "Solve x + 1 = 0 to get −1.","The maximum height is 9, at (−1, 9).","ordered");

section("Build a table and plot points",plot,5,[20,22],"Make an equally spaced table. Plot each ordered pair, then draw a smooth curve.",
  ["Use the sign of x","For ~y=x^2+2x-2~, substitution at x = −3 gives 9 − 6 − 2 = 1. The heights at x = −2, −1 and 0 are −2, −3 and −2. This puts the minimum between two points of equal height."]);
ask("From a rule to a point","For ~y=x^2-2x-3~, find y when x = −2.",
  "paTable",[1,-4,1,-2,0],5,"The linear term is positive for this input.",
  "Substitute ~(-2)^2-2(-2)-3~.","This gives 4 + 4 − 3 = 5. Plot (−2, 5).");
ask("Fill three cells","For ~y=x^2-2x-3~, give the heights at x = 0, 1 and 2 in order.",
  "paTable",[1,-4,1,0,0],[-3,-4,-3],"Use the same rule in each column.",
  "The first value is −3 and the middle is 1 − 2 − 3 = −4.","At x = 2 the value is 4 − 4 − 3 = −3.","ordered");
ask("Seven points","Plot ~y=x^2-2x-3~ from x = −2 to x = 4 at integer steps. Draw a smooth curve. Enter both x-intercepts as x-values.",
  "paTable",[1,-4,1,2,0],[-1,3],"Look for zero in the y row.",
  "The seven heights are 5, 0, −3, −4, −3, 0, 5.","Read the zero heights at x = −1 and x = 3.");
ask("Read the graph both ways","For ~y=x^2-2x-3~, find y at x = 4. Then find the other x giving that same height. Give the two answers in this order.",
  "paMirror",[1,-4,1,4,0],[5,-2],"Use the mirror line x = 1.",
  "At x = 4 the height is 16 − 8 − 3 = 5.","The point is three units right of the axis. Three units left gives x = −2.","ordered");

section("Check the shape between plotted points",plot,4,[27],"Look for misplaced points and test whether a straight segment fits a quadratic rule.",
  ["Midway is lower","On ~y=x^2~, (1, 1) and (3, 9) have midpoint (2, 5). The actual curve has height 4 at x = 2. A straight join misses the curve."]);
ask("A wrong sign","A pupil plots ~y=4-x^2~ for x = −2, −1, 0, 1, 2 with heights 0, 5, 4, 3, 0. Give the x-coordinate of the error, then the correct height.",
  "paTable",[0,4,-1,-1,0],[-1,3],"Compare the pair at x = ±1.",
  "At x = −1 the square is positive 1.","4 − 1 = 3, so replace (−1, 5) by (−1, 3).","ordered");
ask("An axis between columns","Trace ~y=x^2-3x~ at the integers from 0 to 3. What x-value is halfway between the two points of lowest plotted height?",
  "paTable",[1.5,-2.25,1,1,1],1.5,"The table contains 0, −2, −2 and 0 for these inputs.",
  "The entries −2 correspond to x = 1 and x = 2.","Halfway between them is x = 1.5.");
ask("Refine the table","What is the height of ~y=x^2-3x~ at x = 1.5?",
  "paTable",[1.5,-2.25,1,1.5,1],-2.25,"Add a half-step to the table.",
  "The square is 2.25 and 3 × 1.5 is 4.5.","The height is 2.25 − 4.5 = −2.25.");
ask("Why join smoothly?","For ~y=6-x^2~, draw the chord joining the points at x = 0 and x = 2. How far above the chord is the curve at x = 1?",
  "paTable",[0,6,-1,1,1],1,"Compare the mean of the endpoint heights with the calculated height.",
  "The heights are 6 and 2, so the chord has height 4 at the midpoint.","The curve gives 6 − 1 = 5. The vertical gap is 1 unit.");

const jet="A water jet has height ~h=4x-x^2~ metres for horizontal distance ~0\\leq x\\leq4~ metres. ";
section("Read a water jet in metres",plot,4,[29,31],"Label the axes with units. Only interpret the part of the curve between the two ground points.",
  ["Read a level","On ~h=6x-x^2~ for distances from 0 to 6 metres, a horizontal line at h = 5 meets the graph at x = 1 and x = 5. The gap between the crossings is 4 m."]);
ask("Jet · complete the table",jet+"Enter the heights in metres at x = 0, 1 and 2 in that order.",
  "paArch",[2,4,25,3,0],[0,3,4],"Substitute each distance into the rule.",
  "At x = 0 the height is 0. At x = 1 it is 4 − 1 = 3.","At x = 2 it is 8 − 4 = 4 m.","ordered");
ask("Jet · draw the flight",jet+"Plot at half-metre intervals. Read off the maximum height in metres and the distance in metres at which it occurs, in that order.",
  "paArch",[2,4,37.5,3,0],[4,2],"Check the points equally far from the midpoint.",
  "The heights up to the centre are 0, 1.75, 3, 3.75 and 4. Reflect to complete the curve.","The highest point is (2, 4). Height first gives 4 m then 2 m.","ordered");
ask("Jet · descending",jet+"What is the height in metres at x = 3.5?",
  "paArch",[2,4,87.5,3,0],1.75,"This point mirrors x = 0.5.",
  "4 × 3.5 − 3.5² = 14 − 12.25.","The height is 1.75 m.");
ask("Jet · target level",jet+"A horizontal line at 3 m meets the path twice. Give both horizontal distances in metres.",
  "paArch",[2,4,25,3,0],[1,3],"Use the horizontal guide and inspect both sides.",
  "At x = 1, the height is 3. Its mirror has x = 3.","Check 4 × 3 − 3² = 3. The distances are 1 m and 3 m.");
ask("Jet · width",jet+"Find the horizontal length in metres of the region where the water is at least 1.75 m high.",
  "paArch",[2,4,12.5,1.75,0],3,"Find both endpoints before subtracting.",
  "At 0.5 m and 3.5 m the height is 1.75 m.","Between these crossings the path is higher. The width is 3.5 − 0.5 = 3 m.");
ask("Check a prediction","A pupil extends the jet rule ~h=4x-x^2~ beyond the landing point to x = 5. Select all true statements.",
  "paArch",[2,4,100,1,0],"The algebra gives −5|The physical path ends at x = 4","Separate the algebraic rule from the part modelling the water.",
  "Substitution gives 20 − 25 = −5.","The jet already met the ground at 4 m. There is no modelled water height at 5 m.",
  ["The algebra gives −5","The water runs 5 m below ground","The physical path ends at x = 4"]);

section("Use intercepts and symmetry to sketch",sketch,5,[35,39],"Mark roots, intercepts and the axis before sketching. A sketch should preserve the key features.",
  ["Two roots","For ~y=(x+2)(x-6)~, the roots are −2 and 6. The axis is halfway between at x = 2. Substitution gives the lowest point (2, −16). At x = 0 the curve crosses the y-axis at −12."]);
ask("Sketch from a constant","Sketch ~y=x^2-9~. Enter the y-coordinate of its crossing with the vertical axis.",
  "paShape",[0,-9,1,0,0],-9,"Set x to zero.",
  "The vertical intercept is 0² − 9 = −9.","Mark (0, −9), the minimum, with x-intercepts at −3 and 3.");
ask("From factors to two roots","Find both roots of ~(x+4)(x-2)=0~ and sketch the associated parabola.",
  "paRoots",[-4,2,1,0,0],[-4,2],"Either bracket can vanish.",
  "The first bracket vanishes at −4 and the second at 2.","The graph opens up with axis x = −1 and minimum (−1, −9).");
ask("Extended · stretch the curve","Compare ~y=2x^2-8~ with ~y=x^2~. Enter the height of the first curve at x = 3 and the difference between their heights there, in that order.",
  "paShape",[0,-8,2,3,1],[10,1],"Apply the factor of 2 before subtracting 8.",
  "At x = 3 the first height is 18 − 8 = 10.","The square graph has height 9, so the first is higher by 1.","ordered");
ask("Extended · axis from roots","The curve ~y=-2(x+1)(x-5)~ crosses the x-axis twice. Find the number in the equation x = … of the mirror line.",
  "paRoots",[-1,5,-2,0,0],2,"The sign and scale do not move the two roots.",
  "The roots are −1 and 5.","Their midpoint has x = (−1 + 5) ÷ 2 = 2.");
ask("Extended · use the axis","For ~y=2(x-1)(x-5)~, calculate the coordinates of the minimum. Give x then y.",
  "paRoots",[1,5,2,2,1],[3,-8],"Substitute the midpoint of 1 and 5.",
  "The axis is x = 3. The coefficient is positive.","The height is 2 × 2 × (−2) = −8, so the minimum is (3, −8).","ordered");
ask("Mirror a level","A vertical parabola has axis x = −2 and contains (1, 7). Give both x-values at height 7.",
  "paMirror",[-2,-2,1,1,0],[-5,1],"One point is three units to the right of the axis.",
  "The reflected point is three units to the left of −2.","The two x-values are −5 and 1.");

section("Extended · complete the square",turns,4,[42],"Rewrite a quadratic to expose the turning point. Expand back to check the signs.",
  ["Inside and outside","~x^2+6x+2=(x+3)^2-9+2=(x+3)^2-7~. The square is zero at x = −3, so the minimum is (−3, −7)."]);
ask("A missing correction","Write ~x^2-8x+11=(x-4)^2+k~. Find k.",
  "csMatch",[1,-8,11,0],-5,"The square supplies a constant of 16.",
  "Expand the right side to ~x^2-8x+16+k~.","Match constants. 16 + k = 11 gives k = −5.");
ask("Leading factor","Complete the square in ~2x^2+12x+13~. Give the values of p then q in ~2(x+p)^2+q~.",
  "csMatch",[2,12,13,-1],[3,-5],"Factor 2 out of the first two terms.",
  "The first two terms are ~2(x^2+6x)~. The bracket needs a constant of 9.","This adds 18 overall. The expression is ~2(x+3)^2-5~.","ordered");
ask("Use a negative square","Find the maximum point of ~y=-x^2+6x-5~ by completing the square. Give x then y.",
  "paMirror",[3,4,-1,1,0],[3,4],"Factor out the minus sign before completing the square.",
  "~y=-(x^2-6x+9)+9-5=4-(x-3)^2~.","The maximum is (3, 4) because the subtracted square is then zero.","ordered");
ask("A second height","Find the two inputs giving y = 3 on ~y=-x^2+6x-5~.",
  "paMirror",[3,4,-1,2,0],[2,4],"Use the form ~4-(x-3)^2~.",
  "At height 3 the square is 1.","Move one unit either side of x = 3 to get x = 2 and 4.");

section("Read the turning point",sketch,3,[45],"Read the opening and the two coordinates. Check the bracket sign by substituting the x-value.",
  ["Read before expanding","In ~y=5-(x+2)^2~ the bracket vanishes at −2. The graph opens down, reaching a maximum of 5 there. The axis is x = −2."]);
ask("A positive shift","Read the minimum point of ~y=(x-2)^2+5~. Enter x then y.",
  "paMirror",[2,5,1,0,0],[2,5],"Make x − 2 zero.",
  "The square has minimum 0 at x = 2.","The graph reaches (2, 5).","ordered");
ask("Two negative coordinates","Give the coordinates of the turning point of ~y=(x+3)^2-6~ in x, y order.",
  "paMirror",[-3,-6,1,-1,0],[-3,-6],"Substitute −3 into the bracket.",
  "The expression x + 3 vanishes at x = −3.","The minimum height is −6, giving (−3, −6).","ordered");
ask("A low ceiling","Give the greatest possible y-value of ~y=-(x-1)^2-2~.",
  "paMirror",[1,-2,-1,-1,0],-2,"The contribution from the square is never positive.",
  "The negative square is zero at x = 1.","All other values are below −2. The maximum is −2.");
ask("An axis on the left","Sketch ~y=3-(x+5)^2~. Give the x-value of its axis of symmetry.",
  "paMirror",[-5,3,-1,-3,0],-5,"A mirror line passes through the top.",
  "The graph peaks at (−5, 3).","The axis is the vertical line x = −5.");
ask("Mirror coordinate","One point on ~y=(x-4)^2-1~ is (1, 8). Enter the x-coordinate of its reflection in the curve’s axis.",
  "paMirror",[4,-1,1,1,0],7,"The given point is three units left of the axis.",
  "The mirror line is x = 4.","Move three units right from 4 to reach x = 7.");
ask("Can it cross?","Select all true statements about ~y=(x+2)^2+1~.",
  "paMirror",[-2,1,1,0,0],"The minimum is 1|The y-intercept is 5","The square is always at least zero.",
  "The curve has minimum (−2, 1) and cannot meet y = 0.","At x = 0 the height is 4 + 1 = 5.",
  ["The minimum is 1","The graph has two roots","The y-intercept is 5","The axis is x = 2"]);
ask("A shared turn","For which x do ~y=(x-3)^2+1~ and ~y=1-(x-3)^2~ have the same height?",
  "paMirror",[3,1,-1,0,0],3,"The two graphs turn at the same point but open in opposite directions.",
  "A square and its negative coincide only at zero.","The common turn is (3, 1), so x = 3.");

section("Recover a rule from a sketch",sketch,3,[52,55],"Test each intercept and check the opening. Count a repeated root as one point on the axis.",
  ["Fix the factors","A parabola with coefficient 1 on the square term crosses at −3 and 4. Its rule is ~y=(x+3)(x-4)~. Putting x = 0 gives −12, which checks the vertical intercept."]);
ask("Read the constant","A parabola with leading coefficient 1 has roots −2 and 5. Find the constant term in ~y=x^2+bx+c~.",
  "paRoots",[-2,5,1,0,0],-10,"Use the product of the constant parts of the two brackets.",
  "The factors are (x + 2) and (x − 5).","At x = 0 their product is 2 × (−5) = −10.");
ask("Check both coefficients","A parabola has roots 1 and 4 and equation ~y=x^2+bx+c~. Find b then c.",
  "paRoots",[1,4,1,0,0],[-5,4],"Multiply the two brackets.",
  "~(x-1)(x-4)=x^2-4x-x+4~.","Collecting terms gives b = −5 and c = 4.","ordered");
ask("Open downwards","A curve with leading coefficient −1 has roots −3 and 2. Give the y-coordinate of its vertical intercept.",
  "paRoots",[-3,2,-1,0,0],6,"Include the minus sign outside the factors.",
  "The rule is ~y=-(x+3)(x-2)~.","Putting x = 0 gives −3 × (−2) = 6.");
ask("A hidden crossing","A quadratic has axis x = 1 and one root at −3. Find the other root.",
  "paMirror",[1,-16,1,-3,0],5,"The root shown is four units left of the axis.",
  "The second root is the same distance to the right.","Its x-coordinate is 1 + 4 = 5.");
ask("Extended · one contact","Find k so that ~y=x^2-6x+k~ touches the x-axis at exactly one point.",
  "paRoots",[3,3,1,1,0],9,"The minimum must be exactly zero.",
  "The expression is ~(x-3)^2+k-9~.","At x = 3 the height is k − 9. Set this to zero to get k = 9.");

section("Extended · calculate turning points",turns,5,[57,60],"Complete the square or use the midpoint of two roots. Verify each height by substitution.",
  ["A half-unit axis","For ~y=2x^2-6x+1=2(x-1.5)^2-3.5~, the bracket vanishes at 1.5. The curve turns at (1.5, −3.5). Integer steps alone miss this lowest point."]);
ask("A minimum below zero","Find the turning point of ~y=x^2+4x-8~. Give x then y.",
  "paMirror",[-2,-12,1,-1,0],[-2,-12],"Add and subtract the square of 2.",
  "~x^2+4x-8=(x+2)^2-12~.","The minimum is (−2, −12).","ordered");
ask("Between integers","Calculate the minimum point of ~y=x^2-5x+2~. Give x then y.",
  "paMirror",[2.5,-4.25,1,2,1],[2.5,-4.25],"Halve the coefficient −5.",
  "~y=(x-2.5)^2-6.25+2~.","The graph turns at (2.5, −4.25).","ordered");
ask("Reversed direction","Calculate the maximum point of ~y=3-8x-x^2~. Give x then y.",
  "csMatch",[-1,-8,3,-4],[-4,19],"Write the terms in descending powers and take out −1.",
  "~3-(x^2+8x)=19-(x+4)^2~.","At x = −4 the square is zero, giving the maximum point (−4, 19).","ordered");
ask("Double the square","Find the least value of ~2x^2-12x+23~.",
  "paMirror",[3,5,2,1,0],5,"First factor 2 out of both terms containing x.",
  "~2(x^2-6x)+23=2(x-3)^2+5~.","The least value is 5 when x = 3.");
ask("A steep arch","Find the turning point of ~y=-3x^2+6x+7~. Give x then y.",
  "paMirror",[1,10,-3,0,0],[1,10],"Complete the square inside a factor of −3.",
  "~y=-3(x^2-2x+1)+3+7=10-3(x-1)^2~.","The maximum is (1, 10).","ordered");
ask("Without expanding","Find the minimum point of ~y=0.5(x+5)(x-3)~. Give x then y.",
  "paRoots",[-5,3,0.5,0,1],[-1,-8],"Average the two roots to find the axis.",
  "The midpoint of −5 and 3 is −1.","At −1 the height is 0.5 × 4 × (−4) = −8. The coefficient is positive.","ordered");
ask("Choose a missing constant","Find c so that ~y=2x^2+8x+c~ has minimum value 3.",
  "csMatch",[2,8,11,-2],11,"Use the value at x = −2.",
  "~2x^2+8x+c=2(x+2)^2+c-8~.","The minimum c − 8 must equal 3, so c = 11.");
ask("Recover the scale","A parabola with turn (2, −3) passes through (4, 5). Find a in ~y=a(x-2)^2-3~.",
  "paMirror",[2,-3,2,4,0],2,"Use both coordinates of the known point.",
  "Substitution gives 5 = 4a − 3.","Hence 4a = 8 and a = 2.");

const arch="The underside of a bridge follows ~h(x)=8-0.5(x-4)^2~ for ~0\\leq x\\leq8~. Both horizontal distance from the left foot and height above water are measured in metres. ";
section("Extended · test a bridge opening",domain,4,[67,70],"Use a restricted domain. Check a rectangular load at its outer edges, where the available height is smaller.",
  ["A centred load","An arch follows ~h(x)=9-(x-3)^2~ between x = 0 and 6. A centred load of width 4 m reaches from x = 1 to 5. At each outer edge there is 5 m of height. A 4.5 m load has 0.5 m to spare."]);
ask("Bridge · domain",arch+"Give the endpoints of the domain in increasing order.",
  "paArch",[4,8,0,0,0],[0,8],"Use the distances where the model begins and ends.",
  "At each foot the square is 16 and h is zero.","The model covers 0 to 8 m inclusive.","ordered");
ask("Bridge · height",arch+"Calculate h(1) and h(7) in that order.",
  "paArch",[4,8,12.5,3.5,0],[3.5,3.5],"Both inputs are three metres from the centre.",
  "The subtracted term is 0.5 × 9 = 4.5.","Each height is 8 − 4.5 = 3.5 m.","ordered");
ask("Bridge · range",arch+"Give the minimum and maximum possible heights, in order.",
  "paArch",[4,8,50,0,0],[0,8],"Check both endpoints and the turn.",
  "The height is zero at x = 0 and x = 8.","It reaches 8 m at x = 4. The range is ~0\\leq h\\leq8~.","ordered");
ask("Bridge · a rectangular load",arch+"A centred rectangular load is 4 m wide and 5.5 m high. Ignoring other restrictions, which statements are true?",
  "paArch",[4,8,25,5.5,0],"Its edges are at x = 2 and x = 6|The minimum clearance is 0.5 m","Measure two metres each way from the centre.",
  "The outer edges are at 2 and 6. At either edge h = 8 − 0.5 × 4 = 6 m.","Everywhere between the edges the arch is at least as high. Minimum clearance is 6 − 5.5 = 0.5 m.",
  ["Its edges are at x = 2 and x = 6","The minimum clearance is 0.5 m","The minimum clearance is 2.5 m","It hits the arch"]);
ask("Bridge · a horizontal beam",arch+"At height 6 m, what horizontal distance in metres separates the two sides?",
  "paArch",[4,8,25,6,0],4,"Set the function equal to 6.",
  "~0.5(x-4)^2=2~ gives x = 2 and x = 6.","The separation is 6 − 2 = 4 m.");
ask("Bridge · an off-centre load",arch+"A flat-topped load runs from x = 1 to x = 5. Find the greatest height in metres it could have if contact were allowed.",
  "paArch",[4,8,12.5,3.5,0],3.5,"Which end is farther from the highest point?",
  "At the left edge h(1) = 3.5. At the right edge h(5) = 7.5.","The minimum on this interval is at the left edge, limiting the height to 3.5 m.");
ask("Bridge · new design","A proposed arch is modelled by ~h(x)=-0.5x^2+5x~ metres for ~0\\leq x\\leq10~. Give the x-coordinate of its top, then the width of the opening at height 8 m. Use metres.",
  "paArch",[5,12.5,50,8,0],[5,6],"Complete the square and find two intersections with the chosen level.",
  "~h(x)=12.5-0.5(x-5)^2~. The peak is at x = 5.","At height 8 the square equals 9. The width is 8 − 2 = 6 m.","ordered");

section("Independent check",plot,5,[71,72,73],"Check a signed input, a pair of intercepts and the axis of a downward parabola.");
ask("Exit · substitute with signs","For ~y=x^2+3x-4~, calculate y when x = −3.",
  "paTable",[-1.5,-6.25,1,-3,0],-4,"Square the whole negative input.",
  "The square term gives 9 and the linear term gives −9.","The result is 9 − 9 − 4 = −4.");
ask("Exit · mark both roots","Sketch ~y=(x+1)(x-4)~ and enter the two x-values where the curve meets the x-axis.",
  "paRoots",[-1,4,1,0,0],[-1,4],"At each crossing one factor is zero.",
  "x + 1 = 0 gives x = −1. The second bracket vanishes at x = 4.","The graph opens upwards and crosses the axis at −1 and 4.");
ask("Exit · name the turn","Give the highest point on ~y=6-(x+2)^2~ in x, y order.",
  "paMirror",[-2,6,-1,1,0],[-2,6],"Find the smallest possible square.",
  "When x = −2 the square is zero.","The maximum point is (−2, 6).","ordered");

export const parabolaDeck=assemble(course[98],groups,cards,{model:"paArch",seed:[3,4.5,25,2,0]},{
  hook:"How can two measurements at the same height help you find the top of a jet?",
  objective:"Build and plot a quadratic table, sketch a parabola from its features and use its symmetry to solve practical problems.",
  success:"I can label the axes, check both sides of the turn and use a graph only over the interval that makes sense.",
  codes:"C2.9 / E2.9 · C2.10 / E2.10 · C2.11 / E2.11 · C3.3 / E3.3 · E2.13",
  homework:"A model arch has height y = 6x − x² metres for 0 ≤ x ≤ 6 metres. Plot at integer steps, read off the top and the width at 5 m. Explain how much vertical clearance a centred rectangle 2 m wide and 7 m high has.",
  examples,notes:[
    ["Plot","Choose a scale for each axis and label any units. Substitute positive and negative inputs carefully. Draw one smooth curve through the points. The laboratory scales adapt, so compare the tick labels."],
    ["Sketch","Show the opening, intercepts and turning point. The roots are the x-coordinates at height zero. Put x = 0 to find the vertical intercept."],
    ["Symmetry","Equal heights on opposite sides of the turn have inputs with midpoint on the axis. In ~y=a(x-h)^2+k~ the turn is (h, k) when a is non-zero."],
    ["Interpretation","The horizontal distance between two points is the larger x minus the smaller. Include endpoints when checking the range of a model."],
    ["Extended","Q36–38, Q40–43 and Q55–70 include scaled quadratics, completing the square and interpreting a function with restricted domain. Other groups cover plotting, reading and sketching."]
  ]
});
