import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const solving="graphs-functions-graphical-equations",plot="graphs-functions-quadratic-plots",sketch="sketch-parabolas";
const first="Use the graph of ~y=x^2-4x+3~. ";

section("Which coordinate solves the equation?",solving,9,[1,2,3,4],"Draw a horizontal line at the required height. Read the x-coordinate of each intersection.",
  ["One curve, two equations","On ~y=x^2-1~, the horizontal axis cuts at x = −1 and 1. To solve ~x^2-1=8~, draw y = 8. The intersections are (−3, 8) and (3, 8). The requested solutions are −3 and 3."]);
ask("Choose the reading",first+"To solve ~x^2-4x+3=3~, select all correct instructions.",
  "lvRead",[-4,3,1,3,0],"Draw y = 3|Read the x-values of both intersections","The right-hand side specifies the height.",
  "The horizontal line y = 3 meets the graph at (0, 3) and (4, 3).","The answers are x = 0 and x = 4. The common height is given already.",
  ["Draw x = 3","Draw y = 3","Read the x-values of both intersections","Give 3 as the only solution"]);
ask("Where the height is zero",first+"Find both solutions of ~x^2-4x+3=0~.",
  "lvRead",[-4,3,1,0,0],[1,3],"Look where the curve crosses the horizontal axis.",
  "The crossings appear at (1, 0) and (3, 0).","Substitution gives 1 − 4 + 3 = 0 and 9 − 12 + 3 = 0.");
ask("Raise the level",first+"Move the line to y = 8. Give both x-coordinates of intersection.",
  "lvRead",[-4,3,1,8,0],[-1,5],"Read from each crossing down to the horizontal scale.",
  "At −1 the height is 1 + 4 + 3 = 8.","At 5 the height is 25 − 20 + 3 = 8. The solutions are −1 and 5.");
ask("Lower the level",first+"How many distinct solutions are there to ~x^2-4x+3=-1~?",
  "lvRead",[-4,3,1,-1,0],1,"Count contacts, including a touch.",
  "The lowest point is (2, −1).","The line touches the curve there. Only x = 2 works, so there is one solution.");

section("Count crossings before calculating",sketch,7,[5,6,7],"Compare a line with the highest point of a downward-opening graph.",
  ["Above the curve","For ~y=4-x^2~, the greatest height is 4. A line at y = 5 never meets the curve. A line at y = 4 touches it, while y = 3 cuts it twice."]);
ask("Above the roof","How many real solutions does ~6+2x-x^2=8~ have?",
  "lvRead",[2,6,0,8,0],0,"Find the highest point on the graph.",
  "The peak is (1, 7) since ~6+2x-x^2=7-(x-1)^2~.","The line y = 8 is above every point, so there are zero real solutions.");
ask("One touch","A line y = k meets ~y=6+2x-x^2~ at just one point. Give k, then the x-coordinate of that point.",
  "lvRead",[2,6,0,6,0],[7,1],"Move the line up to the peak.",
  "The heights at 0 and 2 are both 6. Halfway is x = 1.","There the curve reaches 7. In the requested order give 7, 1.","ordered");
ask("Through two points","Use a horizontal line to solve ~6+2x-x^2=3~. Give both solutions.",
  "lvRead",[2,6,0,3,0],[-1,3],"Each crossing is equally far from x = 1.",
  "Reading from the graph gives x = −1 and x = 3.","The checks are 6 − 2 − 1 = 3 and 6 + 6 − 9 = 3.");

const second="Use ~y=x^2+2x-3~. ";
section("Draw a graph accurately",plot,8,[8,9,10],"Plot at integer steps. Use symmetry to check the table and mark a level on the completed graph.",
  ["Check a pair","On ~y=x^2+4x~, inputs −5 and 1 both give 5. Their midpoint is −2. Check that x = −2 gives the bottom at y = −4 before sketching the smooth curve."]);
ask("Seven ordered pairs",second+"Draw the graph from x = −4 to x = 2 at integer steps. Give the heights at −4, −1 and 2 in that order.",
  "paTable",[-1,-4,1,-4,0],[5,-4,5],"Square a negative input in brackets.",
  "The row is 5, 0, −3, −4, −3, 0, 5.","Plot the seven points and draw a smooth curve. The requested heights are 5, −4, 5.","ordered");
ask("Complete the pair",second+"A point at x = −2.5 has height −1.75. What other x gives the same height?",
  "paMirror",[-1,-4,1,-2.5,0],0.5,"The mirror line passes through x = −1.",
  "The given point is 1.5 units left of −1.","Move 1.5 units right to x = 0.5. The height is 0.25 + 1 − 3 = −1.75.");
ask("Reread your curve",second+"Draw the horizontal line y = −3 and give the two solutions of ~x^2+2x-3=-3~.",
  "lvRead",[2,-3,1,-3,0],[-2,0],"One crossing lies on the vertical axis.",
  "The intersections are (−2, −3) and (0, −3).","Substitution gives 4 − 4 − 3 = −3 and 0 + 0 − 3 = −3.");

section("Refine a reading to a tenth",solving,6,[11,12],"Use the graph for an initial estimate. Check a tenth by testing values 0.05 either side of the estimate.",
  ["Check the rounding","For ~x^2=7~ the right-hand crossing is near 2.6. At 2.55 the height is 6.5025 and at 2.65 it is 7.0225. The crossing lies inside this interval, so it rounds to 2.6."]);
ask("Two estimates",second+"Use the x-axis to find where y = 0. Give both x-values in increasing order, each to one decimal place.",
  "lvEstimate",[2,-3,1,0,-3.1,0],["-3.0","1.0"],"Keep a final zero on an exact integer when one decimal place is requested.",
  "The graph crosses at x = −3 and x = 1.","Both give zero exactly. Record −3.0 and 1.0 to one decimal place.","precision");
ask("Between grid lines",second+"Solve ~x^2+2x-3=2~. Give the two x-values in increasing order to one decimal place.",
  "lvEstimate",[2,-3,1,2,1.5,0],["-3.4","1.4"],"Start with the positive crossing. Move the estimate until its half-step limits straddle height 2.",
  "At x = 1.35 and 1.45 the heights are 1.5225 and 2.0025. The positive crossing rounds to 1.4.","The other crossing is its reflection about x = −1. To one decimal place the pair is −3.4 and 1.4.","precision");

const third="Use the curve ~y=5+4x-x^2~. ";
section("Read a downward curve",plot,9,[13,14,15],"Draw a second graph. Decide whether the solutions should lie inside or outside the two roots.",
  ["Where to look","The graph ~y=9-x^2~ crosses the axis at −3 and 3. A line at y = 5 cuts between those roots, at −2 and 2. A negative level would cut outside them."]);
ask("Plot the arch",third+"Draw it at integer steps from x = −1 to 5. Give the heights at −1, 2 and 5 in order.",
  "paTable",[2,9,-1,2,0],[0,9,0],"Look for equal heights on opposite sides of x = 2.",
  "The table gives 0, 5, 8, 9, 8, 5, 0.","The outside heights are zero. The centre is 9.","ordered");
ask("A line through the vertical intercept",third+"Read off both solutions of ~5+4x-x^2=5~.",
  "lvRead",[4,5,0,5,0],[0,4],"The vertical intercept has x = 0.",
  "One solution is 0. Reflect across x = 2 to find 4.","Check that 5 + 16 − 16 = 5.");
ask("Closer to the top",third+"Read both x-coordinates at height 7. Give them in increasing order to one decimal place.",
  "lvEstimate",[4,5,0,7,0.7,0],["0.6","3.4"],"The two crossings move towards x = 2 as the line rises.",
  "At x = 0.55 the height is 6.8975. At x = 0.65 it is 7.1775. The left solution rounds to 0.6.","Reflect the interval across x = 2. The second crossing lies between 3.35 and 3.45, so it rounds to 3.4.","precision");

const fourth="Use a single graph of ~y=x^2-3x-4~. ";
section("Use one graph for several equations",solving,12,[16,17,18,19],"Keep the graph and move just the line. Rearrange a new equation to make its left side match the existing curve.",
  ["Keep the printed rule","Suppose the graph is ~y=x^2+x+2~. To solve ~x^2+x-4=0~, write ~x^2+x+2=6~. The line y = 6 gives the required readings."]);
ask("A turn between rows",fourth+"Make a table from x = −2 to 5 at integer steps. Include x = 1.5 before drawing. Give the heights at 1, 1.5 and 2 in order.",
  "paTable",[1.5,-6.25,1,1.5,0],[-6,-6.25,-6],"Use Trace x for integers and the table for half-steps.",
  "At integer inputs the heights are 6, 0, −4, −6, −6, −4, 0, 6.","At 1.5 the height is 2.25 − 4.5 − 4 = −6.25. The three values are −6, −6.25 and −6.","ordered");
ask("Start at the axis",fourth+"Solve ~x^2-3x-4=0~.",
  "lvRead",[-3,-4,1,0,0],[-1,4],"Look for both changes of sign on the graph.",
  "Read the crossings at x = −1 and 4.","Check 1 + 3 − 4 = 0 and 16 − 12 − 4 = 0.");
ask("Remove the constant",fourth+"Solve ~x^2-3x=0~ by choosing the correct horizontal line. Give the two x-values.",
  "lvRead",[-3,-4,1,0,0],[0,3],"Subtract 4 from both sides to reproduce the plotted rule.",
  "The equivalent equation is ~x^2-3x-4=-4~.","The line y = −4 meets the graph at x = 0 and x = 3.");
ask("A different constant",fourth+"Solve ~x^2-3x-5=0~. Give the two solutions in increasing order to one decimal place.",
  "lvEstimate",[-3,-4,1,1,-1.3,0],["-1.2","4.2"],"Add 1 to each side, so the graph is read at height 1.",
  "At −1.25 and −1.15 the heights are 1.3125 and 0.7725. The first solution rounds to −1.2.","The other crossing lies between 4.15 and 4.25, giving 4.2.","precision");

section("Explain the choice of line",solving,3,[20],"Write an equivalent equation before drawing. Confirm the number of contacts with the graph.",
  ["Sign check","To use ~y=3-x^2~ for ~x^2=7~, replace the square with 7. The required line is y = −4. The answers lie on opposite sides of zero."]);
ask("Select the evidence","You are given ~y=x^2+4x+1~ and need to solve ~x^2+4x+4=0~. Select every correct statement.",
  "lvRead",[4,1,1,0,0],"Use y = −3|The line touches the curve once|The only solution is x = −2","Compare the constants before deciding the sign of the height.",
  "Subtract 3 from the equation to give ~x^2+4x+1=-3~.","At (−2, −3) the line touches the curve. The equation has just one distinct root.",
  ["Use y = 3","Use y = −3","The line touches the curve once","The only solution is x = −2"]);

section("Independent check",solving,6,[21,22,23],"Choose a level, count the crossings and verify two readings.");
ask("Exit · choose the level","You have a graph of ~y=x^2-2x+5~. To solve ~x^2-2x-1=0~, which horizontal line y = k should you draw? Enter k.",
  "lvRead",[-2,5,1,0,0],6,"The plotted constant is 6 more than the constant in the equation.",
  "Add 6 to both sides.","The resulting equation is ~x^2-2x+5=6~, so k = 6.");
ask("Exit · no crossing","How many real solutions does ~x^2+2x+4=2~ have?",
  "lvRead",[2,4,1,2,0],0,"Find the lowest plotted height.",
  "The curve reaches its minimum at (−1, 3).","The line y = 2 is below it. There are no real solutions.");
ask("Exit · find both inputs","Solve ~8-2x-x^2=5~ graphically. Give both x-values.",
  "lvRead",[-2,8,0,5,0],[-3,1],"The curve is symmetric about x = −1.",
  "The line y = 5 meets the curve at x = −3 and 1.","Check 8 + 6 − 9 = 5 and 8 − 2 − 1 = 5.");

export const levelsDeck=assemble(course[100],groups,cards,{model:"lvRead",seed:[-4,3,1,3,0]},{
  hook:"How many equations can you solve without drawing a second parabola?",
  objective:"Draw a quadratic graph and use horizontal lines to find, count and check solutions.",
  success:"I can select the right level, read the x-values and check that a rounded estimate fits the graph.",
  codes:"C2.10 / E2.10",
  homework:"Draw y = x² − 6x + 5 for −1 ≤ x ≤ 7. Find both roots, solve x² − 6x = 0 and give a horizontal line that just touches your graph. Check your readings by substitution.",
  examples,notes:[
    ["Read the question","For a graph of a quadratic expression, choose y = 0 for its roots. To read another equation, rearrange until the exact plotted expression is on one side."],
    ["Count","A horizontal line can meet a parabola in two points, touch it once or miss it completely. Enlarge the graph if the relevant part is outside the current window."],
    ["Estimate","Read perpendicular to the x-axis. When a tenth is requested, check ±0.05 around the estimate. A change of sign in the height difference shows a crossing between the checks."],
    ["Check","When there are two solutions their midpoint lies on the mirror line. Keep negative signs when reading and substitute both answers back into the equation."]
  ]
});
