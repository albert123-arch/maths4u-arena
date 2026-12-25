import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-draw-and-read-lines";

const plot="s9PlotTable",machine="s9FunctionMap";
const line=(a:number,b:number,c:number,x=0)=>[1,a,b,c,x,0,0],curve=(c:number,x=0)=>[2,1,1,c,x,0,0];
const three=(x:number)=>[3,1,1,0,x,1,0],four=(x:number)=>[4,1,1,0,x,2,0];
section("Plot from a table",reader,16,[1,2,3,4,5,6,7],
  "Each table entry gives a point (x, y). Label the axes and use an even scale on each. Plot at least three points for a straight line so that a third point can check the others. A quadratic needs more points, particularly on both sides of its turning point.",
  ["Make y the subject first","For ~2x+y=5~, calculate y = 5 − 2x. Inputs −1, 0, 1 produce 7, 5, 3. The equal changes of −2 fit one straight line."]);
ask("Match a table entry","A row gives input −2 and output 7. Which point belongs on the graph?",plot,line(2,1,3,-2),"(-2, 7)",
  "Read horizontal position first.","The input is the x coordinate, −2.","The output is the y coordinate, 7. Move left two and up seven.",["(7, -2)","(-2, 7)","(2, -7)"]);
ask("Three checkpoints","For ~y=3-2x~, calculate the outputs at x = −2, 0 and 2 in order. Plot all three points and draw the line.",plot,line(2,1,3),[7,3,-1],
  "Substitute each x, including its sign.","At −2 the output is 3 + 4. At 0 it is 3.","At 2 it is 3 − 4. The points are (−2, 7), (0, 3) and (2, −1).","ordered");
ask("Same graph in a different form","Which equation describes the graph of ~y=3-2x~ without isolating y?",plot,line(2,1,3,1),"2x + y = 3",
  "Move the x term by adding 2x.","Both sides increase by the same quantity.","2x + y = 3 gives exactly the same points.",["2x − y = 3","2x + y = 3","x + 2y = 3"]);
ask("An implicit line","Plot ~3x+2y=8~ using x = −2, 0 and 2. Give the corresponding y values in order.",plot,line(3,2,8),[7,4,1],
  "Subtract 3x before dividing.","2y = 8 − 3x. The right sides are 14, 8 and 2.","Halving gives 7, 4 and 1. The equal decreases check the line.","ordered");
ask("Check the plotted line","For ~3x+2y=8~, which point must be moved because it is off the line?",plot,line(3,2,8,3),"(2, 2)",
  "Test both coordinates in the original equation.","(−2, 7) gives 8 and (0, 4) gives 8.","At (2, 2) the total is 10. Keep x = 2 and move down to y = 1.",["(-2, 7)","(0, 4)","(2, 2)"]);
ask("A smooth curve","Complete and plot ~y=x^2-5~ for x = −2, −1, 0, 1, 2. Give the five outputs in order.",plot,curve(-5),[-1,-4,-5,-4,-1],
  "Square negative inputs inside brackets.","The squares are 4, 1, 0, 1, 4.","Subtract 5 to obtain −1, −4, −5, −4, −1. Draw one smooth curve through the points.","ordered");
ask("Compare three curves","Plot A, B and C using ~y=x^2~, ~y=x^2+4~ and ~y=x^2-3~. Which feature is common to all three?",plot,three(0),"The vertical axis is a line of symmetry",
  "Compare opposite inputs.","Squaring gives the same value at x and −x. A constant shift keeps this property.","All three graphs are symmetric about x = 0 even though their minimum values differ.",["They all pass through the origin","The vertical axis is a line of symmetry","They all have the same minimum"]);

section("Fill missing entries",reader,20,[8,9,10,11,12,13,14,15,16],
  "Read a table in either direction. To recover inputs from an output, draw the horizontal line at that height or solve the equation. A curve may give more than one answer. Compare the graph with the table to test your scale.",
  ["Two points at one height","On ~y=x^2+2~, an output of 11 requires ~x^2=9~. The points (−3, 11) and (3, 11) are mirror images across the vertical axis."]);
ask("A constant vertical gap","At x = −3 compare B, ~y=x^2+4~, with C, ~y=x^2-3~. How far vertically above C is B? Test another input.",plot,three(-3),7,
  "Subtract the output of C from the output of B.","At −3 the outputs are 13 and 6.","The difference is 7. The square terms cancel for every input.");
ask("Line A · Complete","For ~y=2x-5~, give y when x is −1, 1 and 3, in that order.",plot,line(-2,1,-5),[-7,-3,1],
  "Use twice the input then subtract 5.","The doubled inputs are −2, 2 and 6.","Subtract 5 to get −7, −3 and 1.","ordered");
ask("Line A · Read back","Draw the line ~y=2x-5~. Where does it cross the x-axis? Give the x coordinate.",plot,line(-2,1,-5,2),2.5,
  "On the x-axis y = 0.","Solve 2x − 5 = 0.","The intercept is (2.5, 0), halfway between the grid marks 2 and 3.");
ask("Line B · Complete","For ~4x+3y=6~, find the y values when x = −3, 0 and 3 in order.",plot,line(4,3,6),[6,2,-2],
  "Use y = (6 − 4x)/3.","The numerators are 18, 6 and −6.","Divide each by 3 to obtain 6, 2, −2.","ordered");
ask("Line B · Read back","Plot ~4x+3y=6~. A point on it has y = 4. Find x.",plot,line(4,3,6,-1),-1.5,
  "Substitute the known output.","4x + 12 = 6 gives 4x = −6.","x = −1.5. The point lies halfway between (−3, 6) and (0, 2).");
ask("Curve C · Complete","Find outputs of ~y=x^2+6~ at x = −3, 0 and 3, in order.",plot,curve(6),[15,6,15],
  "Use the equality of opposite squares.","At ±3 add 6 to 9.","The row is 15, 6, 15. The middle value is the minimum.","ordered");
ask("Curve C · Read back","Plot ~y=x^2+6~. Find every x that gives y = 10.",machine,[0,2,1,6,10,0,3,0],[-2,2],
  "Read the points on the line y = 10.","x² = 4.","Both −2 and 2 give 10. Mark both intersections.");
ask("Curve D · Complete","For ~y=x^2-9~, give the outputs at x = −2, 0 and 1, in order.",plot,curve(-9),[-5,-9,-8],
  "Square each input first.","The squared values are 4, 0 and 1.","Subtracting 9 gives −5, −9 and −8.","ordered");
ask("Curve D · Crossings","Draw ~y=x^2-9~. Give both x coordinates at which the graph meets the horizontal axis.",plot,curve(-9),[-3,3],
  "The output on the axis is zero.","Solve x² − 9 = 0.","The intercepts are (−3, 0) and (3, 0).");

section("Match a graph",reader,17,[17,18,19,20,21,22,23],
  "An x-intercept has y = 0. A y-intercept has x = 0. To distinguish lines through one point, choose another input. To prove that a point is common to two graphs, test it in both equations.",
  ["Two lines through a point","The rules y = x + 1 and y = 5 − x both give 3 at x = 2. The point (2, 3) lies on both, although at x = 0 their outputs are 1 and 5."]);
const set="Use A, y = 2x + 2, B, y = 4 − x, C, y = x − 2, and D, y = 2 − 2x. ";
ask("A shared point",set+"At which y value do A and D meet the vertical axis?",plot,four(0),2,
  "Use x = 0.","Both variable terms vanish.","A and D meet at (0, 2).");
ask("Identify a second common point",set+"At x = 3, which pair has the same output?",plot,four(3),"B and C",
  "Compare all four values at x = 3.","The outputs are 8, 1, 1 and −4.","B and C share (3, 1).",["A and D","B and C","C and D"]);
ask("Check both coordinates",set+"Find the common point of A and C by equating the two outputs. Enter x then y.",plot,four(-4),[-4,-6],
  "Set 2x + 2 equal to x − 2.","Subtract x and then 2 to obtain x = −4.","Both rules give −6. The shared point is (−4, −6).","ordered");
ask("A line through two marks",set+"Which line passes through both (0, 2) and (1, 0)?",plot,four(1),"D",
  "Start with the y-intercept.","Only A and D pass through (0, 2).","D falls to zero when x = 1, while A rises to 4.",["A","B","C","D"]);
ask("Read a positive intercept",set+"Extend the plot to x = 4. At what x value does B meet the horizontal axis?",plot,four(4),4,
  "At this intercept y is zero.","Set 4 − x = 0.","The crossing is (4, 0).");
ask("Read a negative intercept",set+"Which line has a negative x-intercept?",plot,four(-1),"A",
  "Solve each equation at y = 0.","The x-intercepts of A, B, C and D are −1, 4, 2 and 1.","Only A crosses to the left of the origin.",["A","B","C","D"]);
ask("Order the lines",set+"At x = −2, find the vertical distance between the highest and lowest lines.",plot,four(-2),10,
  "Calculate all four ordinates at the same x.","The values are −2, 6, −4 and 6.","The largest is 6 and the smallest is −4. Their distance is 10.");

section("Exit check",reader,7,[24,25,26],
  "Read the scale, check a coordinate pair and describe a quadratic using symmetry.");
ask("Exit · Implicit input","The point (x, −2) lies on ~5x+2y=11~. Determine x.",plot,line(5,2,11,2),3,
  "Use the output in the equation.","5x − 4 = 11 gives 5x = 15.","x = 3 gives the point (3, −2).");
ask("Exit · Lowest point","Give the coordinates of the minimum point of ~y=x^2-7~, x first.",plot,curve(-7),[0,-7],
  "A real square is never negative.","The smallest value of x² is 0 when x = 0.","The minimum is (0, −7).","ordered");
ask("Exit · A mirrored point","The graph ~y=x^2+1~ contains (4, 17). Give the other point at height 17, x first.",plot,curve(1,4),[-4,17],
  "Reflect the point in the vertical axis.","Changing the sign of x preserves the square.","The other point is (−4, 17).","ordered");

export const plotLine9Deck=assemble(lowerLessons[232],groups,cards,{model:plot,seed:line(2,1,3)},{
  hook:"Can the same plotted point belong to several functions? How would you choose a second point to tell them apart?",
  objective:"Construct tables of values and plot straight lines, including implicit equations, and quadratic curves with vertical shifts.",
  success:"I can check a table in both directions, draw the right type of graph and use symmetry and intercepts to identify a rule.",
  codes:"9As.05 · TWM.05",
  homework:"Tabulate y = x², y = x² + 5 and y = x² − 4 for integers from −3 to 3. Plot them together. Describe the shared properties and the differences. Then plot 2x + y = 5 and verify its intercepts.",
  examples,notes:[
    ["Coordinates","Write the input first and output second."],
    ["Table","Check that every ordered pair satisfies the equation."],
    ["Linear","Use a ruler and confirm a third point."],
    ["Quadratic","Draw a smooth curve through the points and locate its turning point."],
    ["Intercepts","Set the opposite coordinate equal to zero."]
  ]
});
