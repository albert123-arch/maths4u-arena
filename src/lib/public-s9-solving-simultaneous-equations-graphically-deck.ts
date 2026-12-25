import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-linear-systems";

const graph="s9CrossLines",pair=(a:number,b:number,c:number,d:number,e:number,f:number)=>[a,b,c,d,e,f,0,0];
const first=pair(-2,1,-1,1,1,8),second=pair(1,2,2,1,-1,-4),third=pair(-2,1,4,-4,2,-6);
section("Two conditions",reader,14,[1,2,3,4],
  "Each line contains all pairs that satisfy one equation. Plot two points per line on shared axes. A solution must lie on both. Enter coordinates in x, y order.",
  ["Compare two routes","The lines y = x + 2 and y = 8 − 2x run through (0, 2), (4, 6) and (0, 8), (4, 0) respectively. They cross at (2, 4). Both rules give 4 when x = 2."]);
ask("One point on both","For x + y = 7 and x − y = 1, which pair belongs to both graphs?",graph,pair(1,1,7,1,-1,1),"(4, 3)",
  "Find the sum and difference of each pair.","All three pairs sum to 7. Their differences are −1, 1 and 3.","Only (4, 3) also has difference 1.",["(3, 4)","(4, 3)","(5, 2)"]);
ask("A near miss","Kai reports (2, 5) for y = 2x + 1 and x + y = 8. By how much is the proposed sum short?",graph,pair(-2,1,1,1,1,8),1,
  "Check each equation before accepting a visual estimate.","The first rule does give 5, but 2 + 5 = 7.","The sum falls short by 8 − 7 = 1. The point lies on just one line.");
ask("Translate the second line","The lines y = 3x + 1 and y = 3x − 2 have the same gradient. How many common points are there?",graph,pair(-3,1,1,-3,1,-2),0,
  "Compare the two outputs at the same input.","The difference is always 1 − (−2) = 3.","The gap never closes, so there are zero intersections.");
ask("Sketch with a vertical line","Plot x = −3 and y = 2x + 4. Give their common point.",graph,pair(1,0,-3,-2,1,4),[-3,-2],
  "Draw a vertical through −3.","The second graph passes through (0, 4) and (−2, 0). Extend to the left.","At x = −3 the output is −6 + 4 = −2. The solution is (−3, −2).","ordered");
section("Read and verify",reader,20,[5,6,7,8,9,10],
  "Use the solid graph first, then the dashed graph. Read the crossing from the scale before using Check system. Verify any proposed coordinates in the original equations.",
  ["Trace both ways","The graphs of y = 2 − x and y = 3x + 6 meet one unit left of the vertical axis and three units above the horizontal axis. Check 2 − (−1) = 3 and 3(−1) + 6 = 3."]);
ask("Rising and falling","Read the intersection of y = 2x − 1 and x + y = 8.",graph,first,[3,5],
  "Project the crossing down, then left.","The rising line reaches y = 5 when x = 3.","The falling line gives y = 8 − 3 = 5 there too.","ordered");
ask("Check a total","At the crossing of y = 2x − 1 and x + y = 8, find 2x + y.",graph,first,11,
  "Add one more x to the known total.","The crossing is (3, 5), so x + y = 8.","Add x = 3 again to get 11.");
ask("Left of the axis","Plot x + 2y = 2 and x − y = −4. Enter their intersection.",graph,second,[-2,2],
  "Use the axis intercepts for each graph.","Join (0, 1) to (2, 0) and (0, 4) to (−4, 0). Extend the lines.","Read (−2, 2). Check −2 + 4 = 2 and −2 − 2 = −4.","ordered");
ask("Challenge the reading","For x + 2y = 2 and x − y = −4, a student reads (2, −2). Which equations does this satisfy?",graph,second,"Neither",
  "The order of coordinates matters.","The first left side gives 2 − 4 = −2 and the second gives 2 + 2 = 4.","Neither is the required value. The student swapped the coordinates.",["First only","Second only","Neither","Both"]);
ask("Separate or coincident","Inspect y − 2x = 4 and 2y − 4x = −6. How many solutions does this system have?",graph,third,0,
  "Divide the entire second equation by 2.","The second rule is y − 2x = −3.","The same expression cannot equal 4 and −3 together. There are no solutions.");
ask("Change just one total","Keep y − 2x = 4. What right side k in 2y − 4x = k gives infinitely many solutions?",graph,third,8,
  "Make every point on the first line work in the second.","Double both sides of y − 2x = 4.","This gives 2y − 4x = 8. The dashed line then covers the solid line.");

section("Design and enclose",reader,18,[11,13,14,15],
  "To build a system with a chosen solution, substitute the target into each rule. Vary the gradients so that only one point is shared. With three lines, solve in pairs to locate vertices.",
  ["Choose a crossing","For a target of (1, 5), choose gradients 4 and −2. Subtract the value of mx from 5 in each rule. The results y = 4x + 1 and y = −2x + 7 have the required unique crossing."]);
ask("Through a given point","One line is x + y = 2. Choose c so that y = 3x + c crosses it at (−1, 3).",graph,pair(1,1,2,-3,1,0),6,
  "Keep x and y fixed. Adjust the dashed total.","The point satisfies −1 + 3 = 2. For the second line 3 = −3 + c.","Add 3 to obtain c = 6. The gradients are different.");
ask("Two new totals","Choose p and q so that 2x + y = p and x − 2y = q meet at (−1, 3). Give p then q.",graph,pair(2,1,0,1,-2,0),[1,-7],
  "Substitute into the two left sides.","For the solid graph 2(−1) + 3 = 1.","For the dashed graph −1 − 2(3) = −7. Use totals 1 and −7.","ordered");
ask("A third design","Combine a vertical through (−1, 3) with y = −2x + k through the same point. Give the fixed x, then k.",graph,pair(1,0,0,2,1,0),[-1,1],
  "The vertical line fixes the first coordinate.","Use x = −1. On the other line 3 = −2(−1) + k.","Thus k = 1. The rules meet just once.","ordered");
ask("Critique a construction","Mia chooses x + y = 2 and 3x + 3y = 6 to isolate (−1, 3). What went wrong?",graph,pair(1,1,2,3,3,6),"The lines coincide",
  "Compare the whole equations, including the totals.","Divide the second equation by 3 to recover the first.","Both include the target but also every other pair on the same line.",["The lines coincide","The lines are distinct and parallel","The point fails both equations"]);
ask("Enclosed garden","Draw y = x + 2, y = 6 − x and y = 0. Each grid unit is 1 m. Find the area of the enclosed triangle in square metres.",graph,pair(-1,1,2,1,1,6),16,
  "Find both points on the horizontal axis and the upper vertex.","Setting y = 0 gives x = −2 and x = 6. The sloping lines meet at (2, 4).","The base is 8 m and the perpendicular height is 4 m. Half their product is 16 square metres.");
section("Exit check",reader,8,[16,17,18],"Read a solution, check a special case and apply the idea to a decision.");
ask("Exit · Locate","Find the point shared by 2x + y = 1 and x − y = 5.",graph,pair(2,1,1,1,-1,5),[2,-3],
  "The intersection is below the horizontal axis.","Both lines give y = −3 at x = 2.","Verify 4 − 3 = 1 and 2 + 3 = 5.","ordered");
ask("Exit · Diagnose","How many solutions satisfy x = 3 and 2x = 10 at the same time?",graph,pair(1,0,3,2,0,10),0,
  "Draw both vertical lines.","The dashed graph is x = 5.","It is parallel to x = 3. No point can lie on both.");
ask("Exit · Hire","A tool costs $4 plus $3 per hour or $10 plus $1 per hour. Give the hours and the common cost in dollars when the plans agree.",graph,pair(-3,1,4,-1,1,10),[3,13],
  "Plot hours horizontally and total cost vertically.","The first plan starts $6 lower but increases $2 faster each hour.","The gap closes after 3 hours. Both costs are $13.","ordered");

export const crossing9Deck=assemble(lowerLessons[234],groups,cards,{model:graph,seed:first},{
  hook:"Can one point meet two different conditions? Slide one line and investigate when the common point disappears.",
  objective:"Solve pairs of linear equations by graphing, check both coordinates and explain exceptions.",
  success:"I can construct two lines through a point and explain why a proposed intersection is valid or impossible.",
  codes:"9Ae.06 · TWM.07",
  homework:"Design three systems with one, no and infinitely many solutions. Include a vertical line. Draw each system, exchange with a partner and critique their graph using substitution.",
  examples,notes:[
    ["Axes","Draw both lines using the same labelled axes."],
    ["Coordinates","Read x first and then y."],
    ["Verification","A solution satisfies both equations."],
    ["Exceptions","Distinct parallel lines share no points. Coincident lines share all their points."],
    ["Three lines","Find vertices using the three pairs of boundary lines."]
  ]
});
