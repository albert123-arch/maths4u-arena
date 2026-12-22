import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const meet="graphs-functions-graphical-equations",plots="graphs-functions-quadratic-plots",
  reciprocal="graphs-functions-reciprocal-plots";

section("Use both coordinates",meet,11,[1,2,3,4],"Compare heights for one input, then move along the grid to find every point that belongs to both graphs.",
  ["Check both rules","Where ~y=x^2~ meets ~y=x+2~, try x = 2. Both heights are 4, so (2, 4) works. At x = −1 both heights are 1. The solutions are the pairs (−1, 1) and (2, 4)."]);
ask("One equation is not enough","For ~y=x^2~ and ~y=2x+3~, select every pair satisfying both equations.",
  "ixQuadratic",[1,2,3,0,0],"(-1, 1)|(3, 9)","At each proposed x, compare both heights with the proposed y.",
  "At x = −1 the heights are both 1. At x = 3 the heights are both 9.","At x = 0 the heights are 0 and 3, so neither proposed pair with x = 0 solves the system.",
  ["(0, 0)","(-1, 1)","(0, 3)","(3, 9)"]);
ask("Check the other branch","Sketch ~y=6/x~ and ~y=x+1~. The right-hand meeting is (2, 3). Find the left-hand meeting. Enter x then y.",
  "ixReciprocal",[1,1,1,2,0],[-3,-2],"Try negative inputs on the reciprocal graph.",
  "At x = −3 the line has height −2.","The curve also gives 6 ÷ (−3) = −2. The point is (−3, −2).","ordered");
ask("Find the two inputs","Draw ~y=x^2-2x-2~ and ~y=x+2~ for −2 ≤ x ≤ 5. Give the two x-values where they meet.",
  "ixQuadratic",[2,1,2,0,0],[-1,4],"Plot the curve at integer steps and use two points for the straight line.",
  "The curve has heights 6, 1, −2, −3, −2, 1, 6 and 13. The line passes through (0, 2) and (2, 4).","The equal heights occur at x = −1 and x = 4.");
ask("Report the coordinate pairs","For ~y=x^2-2x-2~ and ~y=x+2~, give both intersections from left to right. Enter x, y for the first and then x, y for the second.",
  "ixQuadratic",[2,1,2,-1,0],[-1,1,4,6],"Keep each input with its own height.",
  "At −1 the line gives 1. At 4 the line gives 6.","The curve gives the same heights. The points are (−1, 1) and (4, 6).","ordered");

const roof="Use ~y=4-x^2~ and ~y=x+2~. ";
section("Construct a shared grid",plots,11,[5,6,7,8],"Pick a scale that shows both meetings. A table helps you decide where the graph should start and finish.",
  ["Choose a window","For ~y=5-x^2~ and ~y=x+3~, the equal heights occur at (−2, 1) and (1, 4). A grid showing only positive inputs would lose a solution."]);
ask("Prepare the curve",roof+"Draw the parabola at integer steps from −3 to 3. Enter its heights at −2, 0 and 2 in order.",
  "ixQuadratic",[3,1,2,-2,0],[0,4,0],"The curve is symmetric about the vertical axis.",
  "The heights are −5, 0, 3, 4, 3, 0 and −5.","Use a smooth curve through the points. The requested heights are 0, 4 and 0.","ordered");
ask("Add the line",roof+"Select all points on the straight line, whether or not they also lie on the curve.",
  "ixQuadratic",[3,1,2,0,0],"(-2, 0)|(0, 2)|(2, 4)","For the line add two to every input.",
  "At −2, 0 and 2 the line gives 0, 2 and 4 respectively.","At x = 0 the curve gives 4, but (0, 4) is not on the line.",
  ["(-2, 0)","(0, 2)","(0, 4)","(2, 4)"]);
ask("Left of the origin",roof+"Give x then y for the meeting with negative x.",
  "ixQuadratic",[3,1,2,-1.9,0],[-2,0],"Move the probe one tenth left.",
  "At −2 the curve height is 4 − 4 = 0.","The line height is −2 + 2 = 0. The pair is (−2, 0).","ordered");
ask("Right of the origin",roof+"Give the other intersection, where x is positive. Enter x then y.",
  "ixQuadratic",[3,1,2,0.9,0],[1,3],"Trace the right side of the parabola.",
  "At x = 1 the curve gives 4 − 1 = 3.","The line gives 1 + 2 = 3, confirming (1, 3).","ordered");

const approx="Plot ~y=x^2-3~ and ~y=2x+1~ on the same axes. ";
section("Estimate each coordinate separately",plots,10,[9,10,11],"Enlarge the scale near a meeting. Keep extra digits in both readings before giving the final rounded pair.",
  ["Avoid early rounding","Suppose a line ~y=3x~ meets a curve at x ≈ 1.24. This gives y ≈ 3.72. The readings to one decimal place are (1.2, 3.7). Substituting 1.2 too early would give 3.6."]);
ask("Bracket the crossings",approx+"Select the two intervals containing an x-coordinate of intersection.",
  "ixQuadratic",[4,2,1,-1,0],"−2 to −1|3 to 4","Compare curve height minus line height at each end.",
  "At −2 the difference is 4. At −1 it is −1. There is a crossing between them.","At 3 the difference is −1. At 4 it is 4, giving a second crossing.",
  ["−2 to −1","−1 to 0","2 to 3","3 to 4"]);
ask("Estimate the left point",approx+"Read the left intersection. Check with Mark meetings and give x then y, each to one decimal place.",
  "ixQuadratic",[4,2,1,-1.2,0],["-1.2","-1.5"],"Keep the x-reading unrounded while checking y.",
  "The two graphs meet near x = −1.2361. The unrounded intersection has height about −1.4721.","To one decimal place the pair is (−1.2, −1.5).","precision");
ask("Estimate the right point",approx+"Read the right intersection. Check with Mark meetings and give x then y, each to one decimal place.",
  "ixQuadratic",[4,2,1,3.2,0],["3.2","7.5"],"Read both scales before rounding.",
  "The intersection is close to (3.2361, 7.4721).","Rounding each coordinate separately gives (3.2, 7.5).","precision");

const pair="Consider ~y=12/x~ and ~y=7-x~. ";
section("Inspect both reciprocal branches",reciprocal,10,[12,13,14],"Keep a gap at x = 0. The two intersections need not lie on different sides of this gap.",
  ["A sign check","For ~y=15/x~ and ~y=8-x~, every negative input gives a negative curve height and a positive line height. The only meetings are on the right at (3, 5) and (5, 3)."]);
ask("Eliminate a branch",pair+"How many solutions have x less than zero?",
  "ixReciprocal",[2,-1,7,-2,0],0,"For negative x compare the signs of the heights.",
  "The reciprocal is negative. The line has height greater than 7.","The heights cannot agree, so there are zero negative-input solutions.");
ask("Two points on one side",pair+"Draw the right branch between x = 1 and x = 6. Give the intersections in increasing order of x. Enter x, y then x, y.",
  "ixReciprocal",[2,-1,7,3.5,0],[3,4,4,3],"Compare heights at neighbouring integers near the shallow crossings.",
  "At x = 3 both rules give 4. At x = 4 both give 3.","The points are (3, 4) and (4, 3). Each pair has product 12 and sum 7.","ordered");
ask("Read between the meetings",pair+"At x = 3.5, how far above the curve is the line? Give the vertical difference to two decimal places.",
  "ixReciprocal",[2,-1,7,3.5,0],"0.07","Subtract the unrounded reciprocal height from 3.5.",
  "The line has height 3.5 and the curve has height 12 ÷ 3.5 = 24/7.","The gap is 1/14, about 0.07143. To two decimal places this is 0.07.","precision");

section("Check exceptional cases",meet,9,[15,16],"Distinguish a single contact from a close approach. Check doubtful readings with substitution.",
  ["One point","The line ~y=2x-1~ touches ~y=x^2~ at (1, 1). Their vertical difference is ~(x-1)^2~. It vanishes only at x = 1."]);
ask("A single contact","Use a graph to solve ~y=x^2~ and ~y=4x-4~. Give the coordinates of their only meeting in x, y order.",
  "ixQuadratic",[1,4,-4,2,0],[2,4],"Look for the point where the height difference is zero.",
  "The difference ~x^2-4x+4=(x-2)^2~ vanishes only at x = 2.","Both graphs then give y = 4, so the pair is (2, 4).","ordered");
ask("Miss or meet?","For ~y=6/x~ and ~y=4-x~, how many real pairs solve both equations?",
  "ixReciprocal",[1,-1,4,2,0],0,"Look at both branches. Check by multiplying the equality by x.",
  "The graphs do not meet. Algebraically, ~6=4x-x^2~ would require ~(x-2)^2=-2~.","A real square cannot be negative. There are zero real solutions.");

section("Independent check",meet,9,[17,18,19],"Use both coordinates, test the signs and record every meeting.");
ask("Exit · left branch","For ~y=-6/x~ and ~y=x+5~, find the meeting with the smaller x-value. Give x then y.",
  "ixReciprocal",[3,1,5,-4,0],[-3,2],"Both meetings are on the left. Check −3 and −2.",
  "At x = −3 the heights are both 2. At x = −2 they are both 3.","The smaller input is −3, giving (−3, 2).","ordered");
ask("Exit · a descending line","The line ~y=3-x~ cuts ~y=x^2+2x-3~. How many distinct intersection points are there?",
  "ixQuadratic",[6,-1,3,1,0],2,"Check where the difference changes sign.",
  "The difference ~x^2+3x-6~ is positive at −5, negative at 0 and positive at 2.","There is one crossing on either side of zero. A quadratic has at most two roots, so there are two points.");
ask("Exit · both pairs","Find both intersections of ~y=8/x~ with ~y=6-x~. Enter x, y for the left point and then x, y for the right point.",
  "ixReciprocal",[4,-1,6,3,0],[2,4,4,2],"Each point has product 8 and sum 6.",
  "Two numbers with that sum and product are 2 and 4.","Both orders work. The points are (2, 4) and (4, 2).","ordered");

export const intersectionsDeck=assemble(course[101],groups,cards,{model:"ixQuadratic",seed:[1,2,3,0,0]},{
  hook:"If two rules give the same x-value, what else must agree before you can report a solution?",
  objective:"Use a common grid to solve simultaneous equations graphically when one graph is a straight line and the other is a curve.",
  success:"I can read both coordinates, keep each pair together, check every crossing and explain when no solution exists.",
  codes:"Extended · E2.10 · E2.5",
  homework:"On the same axes draw y = x² − 3 and y = x + 3. Find and check both pairs. Then lower the line by four units. How do the solutions change?",
  examples,notes:[
    ["Plot","Choose ranges that show the important parts of each graph. Use a ruler for the line and a smooth curve through the plotted points. Leave the required gap for a reciprocal."],
    ["Read","A solution of two simultaneous equations is a pair (x, y). Trace from each meeting to both axes. Report pairs from left to right when requested."],
    ["Verify","Substitute both coordinates in each rule. With estimated answers, keep extra digits until the last step and expect a small difference after rounding."],
    ["Completeness","Inspect both sides of a parabola and both branches of a reciprocal. A line may touch once or miss entirely. A narrow viewing window alone cannot establish that a meeting is absent."]
  ]
});
