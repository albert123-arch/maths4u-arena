import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ProgrammingModel} from "./public-programming-tools";

const {groups,cards,examples,section,ask}=lessonCards<ProgrammingModel>();
const topic="inequalities-graph-regions";
const rules="Use x ≥ 0, y ≥ 0, x + 2y ≤ 8 and 2x + y ≤ 10. ";
const tight="Use x ≥ 0, y ≥ 0, x + 2y ≤ 8 and 2x + y ≤ 9. ";
section("Optional · build a feasible region",topic,12,[1,2,3],"Turn two resource limits into a diagram and test proposed plans.",
  ["Two materials","A kit needs two panels and one clip. A stand needs one panel and three clips. For x kits and y stands, a stock of 12 panels and 15 clips gives 2x + y ≤ 12 and x + 3y ≤ 15. Both counts are non-negative."]);
ask("Studio resources","A poster uses 1 unit of ink and 2 of card. A banner uses 2 units of ink and 1 of card. There are 8 ink units and 10 card units. Let x count posters and y count banners. Select both resource limits.",
  "lpPlan",[10,2,3],"x + 2y ≤ 8|2x + y ≤ 10","Count one resource at a time.","Ink consumption is x + 2y. Card consumption is 2x + y.","The limits are x + 2y ≤ 8 and 2x + y ≤ 10. The counts must also be non-negative.",["x + 2y ≤ 8","x + 2y ≤ 10","2x + y ≤ 8","2x + y ≤ 10"]);
ask("Test a proposal",rules+"Select all feasible plans. Shade the unwanted sides on your own sketch.",
  "lpPlan",[10,4,2],"(4, 2)|(2, 3)","Check both totals for each point.","The totals for (4, 2) and (2, 3) are (8, 10) and (8, 7).","(5, 1) needs 11 card units. (3, 3) needs 9 ink units. Both fail.",["(4, 2)","(5, 1)","(2, 3)","(3, 3)"]);
ask("Both limits tight",rules+"Give x then y at the intersection of the two resource lines.",
  "lpPlan",[10,3,2],[4,2],"At this corner both inequalities become equalities.","Double 2x + y = 10 and subtract x + 2y = 8. Then 3x = 12.","Hence x = 4 and y = 2. Both resources are fully used.","ordered");

section("Optional · move a profit line",topic,15,[4,5,6],"Evaluate an objective and find its greatest attainable value.",
  ["Equal returns","If P = 2x + y, then (2, 2) and (1, 4) both earn 6. The line 2x + y = 8 is parallel to the line for 6. Raising the target moves the line without changing its gradient."]);
ask("Profit per plan",rules+"Profit in dollars is P = 3x + 2y. Find P at (2, 3).",
  "lpLevel",[10,3,2,12,0],12,"Multiply each quantity by its own return.","P = 3 × 2 + 2 × 3.","The total is $12. Other points on 3x + 2y = 12 have the same value.");
ask("Slide without turning",rules+"For the target line 3x + 2y = k, what is its gradient as k changes?",
  "lpLevel",[10,3,2,10,0],"-3/2","Make y the subject.","The equation becomes y = k/2 − 3x/2.","The gradient is −3/2 for every k. Try raising the target.");
ask("Last contact",rules+"Compare P = 3x + 2y at the vertices (0, 0), (5, 0), (4, 2) and (0, 4). Give the maximum P.",
  "lpLevel",[10,3,2,15,1],16,"Evaluate the objective at each vertex.","The values in order are 0, 15, 16 and 8.","The maximum is 16 at (4, 2). Indeed, one third of the first limit plus four thirds of the second gives 3x + 2y ≤ 16.");
ask("A shared maximum",rules+"For real x and y, where does 2x + y attain its greatest value?",
  "lpLevel",[10,2,1,10,1],"Along the edge from (4, 2) to (5, 0)","Compare the objective directly with a constraint.","2x + y cannot exceed 10. Both (4, 2) and (5, 0) give 10.","Every point on the segment between them satisfies all constraints and gives 10.",["Only at (5, 0)","Only at (4, 2)","Along the edge from (4, 2) to (5, 0)","Along the entire x-axis"]);

section("Optional · a tighter limit",topic,12,[8,9,10],"Compare a continuous optimum with a plan involving indivisible items.",
  ["Why rounding may fail","For x ≥ 0 and 2x ≤ 7, the greatest real x is 3.5. If x counts complete items, rounding to 4 would require 8 units. Only 3 items fit. In two dimensions check both restrictions again."]);
ask("New corner",tight+"Give the exact x and y coordinates, in order, where both resource limits are tight.",
  "lpLevel",[9,4,3,18,1],"10/3,7/3","Solve the two equalities before rounding.","Double 2x + y = 9 and subtract x + 2y = 8. Then 3x = 10.","Substitute x = 10/3 to obtain y = 9 − 20/3 = 7/3.","ordered");
ask("A fractional optimum",tight+"Real values are allowed. Give the exact maximum of 4x + 3y over the region with vertices (0, 0), (9/2, 0), (10/3, 7/3) and (0, 4).",
  "lpLevel",[9,4,3,20,1],"61/3","Test the fractional corner without rounding.","The axis vertices give 0, 18 and 12. The remaining point gives 40/3 + 21/3.","The greatest value is 61/3. It occurs at (10/3, 7/3).");
ask("Round and check",tight+"Rounding (10/3, 7/3) to nearest integers gives (3, 2). For 4x + 3y, what is the value at this rounded point?",
  "lpPlan",[9,3,2],18,"Test the point before evaluating it.","The totals 7 and 8 are within the limits. Thus (3, 2) is feasible.","The value is 12 + 6 = 18. Feasibility alone does not settle whether this is best.");

section("Optional · whole batches",topic,12,[11,12],"Enumerate integer plans efficiently and defend the best choice.",
  ["Use columns","For x + y ≤ 5 and non-negative integers, fixing x = 2 permits y = 0, 1, 2, 3. If each extra y is worth a positive amount, only the top point (2, 3) can win in this column."]);
ask("Search one column",tight+"Only integers are allowed. What is the greatest possible y when x = 4?",
  "lpWhole",[9,4,3,4,1],1,"Apply both upper bounds.","4 + 2y ≤ 8 gives y ≤ 2. The second rule gives 8 + y ≤ 9.","The tighter restriction is y ≤ 1. The point (4, 1) works.");
ask("Best integer plan",tight+"Find x then y for the non-negative integer plan maximising 4x + 3y.",
  "lpWhole",[9,4,3,0,0],[4,1],"For each x, compare the greatest feasible y.","For x = 0, 1, 2, 3, 4 the greatest y-values are 4, 3, 3, 2, 1. A larger x is impossible.","The scores are 12, 13, 17, 18 and 19. The best plan is (4, 1), one point better than rounding the continuous answer.","ordered");

section("Independent check",topic,9,[13,14,15],"Check a change in resources, the objective and a tie.");
ask("Exit · changing capacity",tight+"An order for (4, 2) uses exactly 8 units of the first resource. By how much must the second limit be increased to allow this order?",
  "lpPlan",[9,4,2],1,"Compute 2x + y.","The second total is 2 × 4 + 2 = 10.","The limit must rise by 10 − 9 = 1 unit.");
ask("Exit · a new return",rules+"The vertices are (0, 0), (5, 0), (4, 2) and (0, 4). Find the maximum of x + 4y.",
  "lpLevel",[10,1,4,12,1],16,"The feasible region stays fixed when the returns change.","The four values are 0, 5, 12 and 16.","The maximum is 16, now achieved at (0, 4).");
ask("Exit · count the winners",rules+"For non-negative integers x and y, how many different plans achieve 2x + y = 10?",
  "lpWhole",[10,2,1,4,0],2,"Use y = 10 − 2x in the other inequality.","x + 2(10 − 2x) ≤ 8 gives x ≥ 4. Since y ≥ 0, x ≤ 5.","The two possibilities are (4, 2) and (5, 0).");

export const programmingDeck=assemble(course[77],groups,cards,{model:"lpPlan",seed:[10,4,2]},{
  hook:"The best point on a diagram may describe a fraction of a product. Which complete order should a studio make?",
  objective:"Optional enrichment beyond the 2025–2027 assessment. Use a feasible region to compare linear objectives.",
  success:"I can justify a continuous optimum, recognise a tie along an edge and check the best whole-number plan.",
  codes:"Optional enrichment · E2.6 prerequisite · Linear programming is outside the 2025–2027 syllabus",
  homework:"Keep the two resource limits at 8 and 9. Choose two positive integer returns of your own. Compare the continuous optimum and the best whole-number order. Include a checked table.",
  examples,notes:[
    ["Scope","This optional investigation builds on E2.6 regions. Linear programming is excluded from the assessed 0580 syllabus for 2025–2027."],
    ["Feasible","A plan must meet every condition. Shade rejected sides. Use the clear region including solid edges."],
    ["Continuous values","On a closed bounded polygon, a linear objective reaches its maximum at a vertex. Along each segment its value changes linearly. A whole edge can tie for the best value."],
    ["Whole items","If each unit has positive value, compare the highest allowed lattice point in each column. Verify any rounded point against all constraints."]
  ]
});
