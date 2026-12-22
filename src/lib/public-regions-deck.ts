import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {RegionsModel} from "./public-regions-tools";

const {groups,cards,examples,section,ask}=lessonCards<RegionsModel>();
const one="inequalities-graph-one-boundary",many="inequalities-graph-regions";
section("Extended · parallel to the axes",one,9,[1,3,6,8],"Leave the wanted side clear and use the correct line style.",
  ["Read a boundary","For y ≥ 2 draw a solid horizontal line through 2 on the y-axis. The point (0, 0) fails. Shade below the line, leaving the points on and above it available."]);
ask("Left or right?","Draw x ≥ 2 on squared paper or with Pen. Which description is correct when the unwanted region is shaded?",
  "rgAxis",[1,0,0,1,0],"Solid vertical line, shade left","Check whether x = 2 is allowed.","The equality x = 2 fixes the horizontal coordinate. All points on this vertical line qualify.","At the origin x = 0 fails, so shade left and leave the right side clear.",["Dashed vertical line, shade right","Solid vertical line, shade left","Solid horizontal line, shade below"]);
ask("Same column","Select every point on the boundary of x ≥ 2.",
  "rgAxis",[1,2,-2,1,0],"(2, −2)|(2, 3)","Compare first coordinates.","The boundary is the entire line x = 2.","The y-coordinate may vary. Both (2, −2) and (2, 3) lie on the boundary.",["(2, −2)","(−2, 2)","(2, 3)","(3, 2)"]);
ask("A strict height","For y < −1, what line and shading should be used? Shade unwanted points.",
  "rgAxis",[2,0,0,0,0],"Dashed horizontal line, shade above","Check y = 0 and y = −1.","The boundary is horizontal and strict, so draw it dashed.","The origin fails. Shade its side above y = −1.",["Solid horizontal line, shade below","Dashed horizontal line, shade above","Dashed vertical line, shade left"]);
ask("Stay below","Which points satisfy y < −1? Select all.",
  "rgAxis",[2,3,-2,0,0],"(3, −2)|(−4, −5)","Look only at y.","The values −2 and −5 are less than −1.","A second coordinate of −1 is excluded, even if x is very negative.",["(3, −2)","(−5, −1)","(−4, −5)","(0, 0)"]);
ask("Far to the left","What is the greatest integer x-coordinate permitted by x < −3?",
  "rgAxis",[3,-3,0,0,0],-4,"The boundary itself is excluded.","The vertical line x = −3 is dashed.","The next integer to the left is −4.");
ask("A shaded right side","A dashed vertical line goes through (−3, 4). All points to its right are shaded as unwanted. Choose the wanted region.",
  "rgRead",[3,-4,1,0,0],"x < −3","Find the fixed coordinate.","The boundary is x = −3. Its left side is clear.","The dashed line excludes equality, leaving x < −3.",["x ≤ −3","x < −3","x > −3","y < 4"]);
ask("Move vertically","Starting from (−2, −1), move straight up to the nearest point satisfying y ≥ 3. How many units do you travel?",
  "rgAxis",[4,-2,-1,1,0],4,"Keep the first coordinate fixed.","The first allowed height is 3 because the line is solid.","Moving from −1 to 3 takes 3 − (−1) = 4 units.");
ask("Recover a horizontal rule","A solid line through (−5, 3) and (2, 3) has its lower side shaded as unwanted. What rule describes the clear region including its edge?",
  "rgRead",[4,1,4,1,0],"y ≥ 3","Both points have the same second coordinate.","The line is y = 3. Above it the y-values are larger than 3.","The solid line also belongs, giving y ≥ 3.",["x ≥ 3","y > 3","y ≥ 3","y ≤ 3"]);

section("Plot a sloping boundary",one,10,[9,11,14,16],"Find two points, join them correctly and test a point away from the line.",
  ["Intercepts and shading","For 3x + 2y < 12 use (4, 0) and (0, 6). Draw a dashed line. At (0, 0) the left side is 0, so the origin stays clear and the opposite side is shaded."]);
ask("Two intercepts","For x + y ≤ 4, give the x-intercept and then the y-intercept as numbers.",
  "rgSlant",[5,0,0,1,0],[4,4],"Set one coordinate to zero at a time.","With y = 0 the equation gives x = 4.","With x = 0 it gives y = 4. Join (4, 0) to (0, 4) with a solid line.","ordered");
ask("Keep the origin?","When drawing x + y ≤ 4, which side is unwanted?",
  "rgSlant",[5,0,0,1,0],"The side opposite the origin","The origin is off the boundary.","0 + 0 ≤ 4 is true. The origin belongs.","Shade the half-plane x + y > 4, across the line from the origin.",["The side containing the origin","The side opposite the origin","Both sides"]);
ask("Unequal intercepts","Draw 2x + y > 4. Give the x-intercept of the boundary and then its y-intercept.",
  "rgSlant",[6,1,2,0,0],[2,4],"Work with 2x + y = 4.","At y = 0, solve 2x = 4. At x = 0, solve y = 4.","Use (2, 0) and (0, 4) with a dashed line. The origin fails so shade its side.","ordered");
ask("Point on the diagonal","Does (1, 2) satisfy 2x + y > 4?",
  "rgSlant",[6,1,2,0,0],"No, it lies on the excluded boundary","Compare 2 × 1 + 2 with 4.","The expression is exactly 4.","The line is dashed, so equality fails.",["Yes, it lies above the line","Yes, the boundary is included","No, it lies on the excluded boundary"]);
ask("Rearrange first","Rewrite y − x < 1 with y on its own.",
  "rgSlant",[7,0,0,0,0],"y < x + 1","Add x to both sides.","Addition preserves the direction.","The result is y < x + 1. The clear region lies below the dashed line.",["y > x + 1","y < x + 1","y < 1 − x"]);
ask("An increasing boundary","For y ≥ 2x − 2 find the two boundary heights at x = −1 and x = 3, in order.",
  "rgSlant",[8,-1,-4,1,0],[-4,4],"Use equality to plot the boundary.","At −1 the height is −2 − 2 = −4.","At 3 the height is 6 − 2 = 4. Join the points with a solid line.","ordered");
ask("Least allowed height","A point satisfies y ≥ 2x − 2 and has x = 2. What is the smallest possible y?",
  "rgSlant",[8,2,2,1,0],2,"Substitute the fixed x-coordinate.","The inequality becomes y ≥ 4 − 2.","Since equality is included, the minimum is 2.");
ask("Half a gradient","The boundary of x + 2y < 4 passes through (0, 2) and (4, 0). Find its gradient.",
  "rgSlant",[9,2,1,0,0],"-1/2","Use change in y divided by change in x.","The changes from the first point are −2 and 4.","The gradient is −2/4 = −1/2.");

section("Choose a test point",one,8,[17,19,22],"Substitute both coordinates and avoid a test point on the boundary.",
  ["When zero fails as a test","For y < 2x the origin satisfies the equality. Use (1, 0) instead. Its coordinates give 0 < 2, so that side stays clear. The line itself is excluded."]);
ask("Test three candidates","For x + 2y < 4, select every allowed point.",
  "rgSlant",[9,1,1,0,0],"(1, 1)|(−3, 3)","Compare each total with 4.","The totals in order are 3, 4, 3 and 6.","Only the first and third totals are strictly below 4.",["(1, 1)","(2, 1)","(−3, 3)","(0, 3)"]);
ask("Care with a minus","For x − y ≤ 2 and x = 5, find the least possible y.",
  "rgSlant",[10,5,3,1,0],3,"Make y the subject.","5 − y ≤ 2 means −y ≤ −3.","Dividing by −1 gives y ≥ 3. The least value is 3.");
ask("Origin on the line","Why is (0, 0) unsuitable for choosing which side of y = x satisfies y > x?",
  "rgSlant",[11,0,0,0,0],"It lies on the boundary","Compare the coordinates at zero.","The origin gives equality. It is in neither open half-plane.","Try (0, 1), which gives 1 > 0 and identifies the clear side.",["It lies on the boundary","Both axes must be shaded","Negative coordinates are forbidden"]);
ask("Find a useful test","Select all points that are off the boundary and inside y > x.",
  "rgSlant",[11,-2,0,0,0],"(−2, 0)|(1, 4)","The second coordinate must be greater than the first.","0 > −2 and 4 > 1 both hold.","The point (3, 3) gives equality. The point (2, 1) is on the wrong side.",["(−2, 0)","(3, 3)","(2, 1)","(1, 4)"]);
ask("Substitution in a weighted sum","The region is 2x + 3y ≥ 6. What value does the left side take at (−1, 3)?",
  "rgSlant",[12,-1,3,1,0],7,"Use brackets around the negative coordinate.","The left side becomes 2(−1) + 3(3).","−2 + 9 = 7. The point is allowed since 7 ≥ 6.");
ask("Threshold on a column","Find the smallest integer y for which (2, y) satisfies 2x + 3y ≥ 6.",
  "rgSlant",[12,2,0,1,0],1,"First find the exact lower boundary.","4 + 3y ≥ 6 gives y ≥ 2/3.","The first allowed integer is 1. The integer 0 fails.");

section("Recover the inequality",one,8,[23,25,27],"Use two points and the clear side to reconstruct a missing rule.",
  ["Check a reconstruction","A solid boundary through (0, 1) and (2, 5) has gradient 2. Its equation is y = 2x + 1. If (0, 0) is shaded as unwanted, the condition must be y ≥ 2x + 1."]);
ask("A solid falling line","A solid boundary passes through (4, 0) and (0, 4). The origin is unshaded and wanted. Which rule fits?",
  "rgRead",[5,0,0,1,0],"x + y ≤ 4","Add the coordinates on the line.","The boundary is x + y = 4 and its points are included.","At the origin 0 ≤ 4 holds. The clear region is x + y ≤ 4.",["x + y ≥ 4","x + y < 4","x + y ≤ 4"]);
ask("Broken line and shaded origin","A broken line passes through (2, 0) and (0, 4). The origin is shaded as unwanted. Give the rule for the clear side.",
  "rgRead",[6,0,0,0,0],"2x + y > 4","The vertical intercept is twice the horizontal intercept.","The line is 2x + y = 4. The origin has left side 0 and is excluded.","Use the other side and a strict sign, giving 2x + y > 4.",["x + 2y > 4","2x + y > 4","2x + y ≥ 4","2x + y < 4"]);
ask("Through two non-intercepts","A dashed boundary passes through (1, 2) and (3, 4). The point (2, 0) is clear and wanted. Select the rule.",
  "rgRead",[7,2,0,0,0],"y < x + 1","Find the gradient and intercept.","The gradient is 1. Using (1, 2) gives intercept 1.","At (2, 0), 0 < 3. The strict condition is y < x + 1.",["y < x + 1","y ≤ x + 1","y > x + 1","y < 2x"]);
ask("A solid rising boundary","A solid line passes through (0, −2) and (2, 2). The origin is in the wanted region. Select the inequality.",
  "rgRead",[8,0,0,1,0],"y ≥ 2x − 2","Calculate the rise per unit step.","The slope is 4/2 = 2 and the intercept is −2.","At the origin 0 ≥ −2, so keep the upper side and the solid edge.",["y ≥ x − 2","y > 2x − 2","y ≥ 2x − 2","y ≤ 2x − 2"]);
ask("Two ways to describe one side","A solid line passes through (2, 0) and (0, −2). The origin lies in the clear region. Select all equivalent descriptions of the wanted region.",
  "rgRead",[10,0,0,1,0],"y ≥ x − 2|x − y ≤ 2","Make y the subject in each option.","The line is y = x − 2. The clear side contains (0, 0), so y ≥ x − 2.","Subtract y and add 2 to obtain the equivalent condition x − y ≤ 2.",["y ≥ x − 2","x − y ≤ 2","y > x − 2","x − y ≥ 2"]);

const triangle="Let R be defined by x ≥ 0, y ≥ 0 and x + y ≤ 4. ";
const strict="Let S be defined by x > 0, y ≥ 0 and x + y < 4. ";
section("Combine three half-planes",many,9,[28,29,31],"Leave only the common region clear. Check each possible boundary point against every condition.",
  ["A point needs three passes","If x ≥ 1, y ≥ 2 and x + y < 6, the point (2, 4) passes the first two conditions. Its sum is 6, so it fails the strict third condition."]);
ask("Add the final condition",triangle+"Start with just the first two inequalities in the lab. Add the third. Which point is removed by that last condition?",
  "rgLayer",[1,3,2,2],"(3, 2)","Check the sum of the two coordinates.","The first two conditions keep all four choices. Their sums are 0, 4, 5 and 3.","Only (3, 2) has a sum above 4.",["(0, 0)","(1, 3)","(3, 2)","(3, 0)"]);
ask("Draw the common region",triangle+"Draw its three boundaries and shade unwanted areas. List the three vertices by selecting them below.",
  "rgLayer",[1,1,1,3],"(0, 0)|(4, 0)|(0, 4)","Intersect the two axes, then intersect each with the diagonal.","The axes meet at (0, 0). The boundary x + y = 4 reaches the axes at (4, 0) and (0, 4).","All three vertices are included. The point (2, 2) is on an edge, between two vertices.",["(0, 0)","(4, 0)","(0, 4)","(2, 2)","(4, 4)"]);
ask("Replace two solid edges",strict+"Which points are allowed? Select all.",
  "rgLayer",[2,2,0,3],"(2, 0)|(1, 2)","Check both strict signs and the inclusive y condition.","(0, 1) fails x > 0 and (2, 2) fails the strict sum.","The other two have positive x, non-negative y and sums below 4.",["(0, 1)","(2, 0)","(1, 2)","(2, 2)"]);
ask("Describe the unshaded triangle","A triangle is bounded by the solid lines x = 1, y = 1 and 2x + y = 7. The interior contains (2, 2). Select the three inequalities defining the closed triangle.",
  "rgLayer",[3,2,2,3],"x ≥ 1|y ≥ 1|2x + y ≤ 7","Test (2, 2) in each condition.","Its x and y coordinates both exceed 1. The weighted sum is 6, below 7.","Include equality throughout. The three conditions are x ≥ 1, y ≥ 1 and 2x + y ≤ 7.",["x ≥ 1","x ≤ 1","y ≥ 1","y ≤ 1","2x + y ≤ 7","2x + y ≥ 7"]);

section("Count lattice points",many,9,[32,33,34],"Include a point only when both coordinates are integers and every rule holds.",
  ["List in columns","With x ≥ 0, y ≥ 0 and x + y ≤ 2, column x = 0 admits y = 0, 1, 2. The next two columns have two and one points. There are six in total."]);
ask("A closed triangle",triangle+"How many lattice points belong to R, including its edges?",
  "rgDots",[1,0,0,0,0],15,"For each integer x list y from 0 to 4 − x.","For x = 0, 1, 2, 3, 4 the column counts are 5, 4, 3, 2, 1.","Adding gives 15. Counting by columns avoids counting a corner twice.");
ask("Two strict boundaries",strict+"Find the total number of lattice points in S.",
  "rgDots",[2,1,0,0,0],6,"Begin at x = 1. Integer sums must be at most 3.","For x = 1, 2, 3 the allowed y-values extend from 0 to 2, 1, 0 respectively.","The numbers of points are 3, 2 and 1. The total is 6.");
ask("A column left of zero","A region has x ≥ −1, y ≥ 0 and x + 2y ≤ 5. How many lattice points lie in it?",
  "rgDots",[4,-1,0,0,0],16,"Start at x = −1 and end at x = 5.","For each x, count from y = 0 up to the greatest integer at most (5 − x)/2.","The column counts are 4, 3, 3, 2, 2, 1 and 1. Their sum is 16.");

section("Independent check",many,7,[35,36,37],"Reconstruct a strict boundary, intersect edges and count admissible pairs.");
ask("Exit · identify the clear side","A dashed line through (0, 2) and (4, 0) has the side containing (4, 4) shaded as unwanted. Choose the inequality.",
  "rgRead",[9,4,4,0,0],"x + 2y < 4","Use both intercepts.","The equality is x + 2y = 4. At (4, 4) the sum is 12, on the unwanted side.","The other side has smaller values. The line is dashed, giving x + 2y < 4.",["x + 2y ≤ 4","x + 2y < 4","2x + y < 4","x + 2y > 4"]);
ask("Exit · meet the sloping edges","A region has x ≥ 0, y ≥ x and x + y ≤ 4. Give x and then y where its two sloping boundaries meet.",
  "rgLayer",[5,1,1,3],[2,2],"Set both sloping conditions to equality.","Use y = x in x + y = 4 to get 2x = 4.","The intersection is (2, 2). It satisfies x ≥ 0 and both edges are included.","ordered");
ask("Exit · keep the strict sign","How many integer pairs satisfy x ≥ 1, y > 0 and x + y ≤ 5?",
  "rgDots",[6,1,1,0,0],10,"The smallest allowed integer y is 1.","For x = 1, 2, 3, 4 the largest possible y is respectively 4, 3, 2, 1.","Each column starts at 1, so the total is 4 + 3 + 2 + 1 = 10.");

export const regionsDeck=assemble(course[76],groups,cards,{model:"rgLayer",seed:[1,3,2,2]},{
  hook:"A point passes two tests. Will it stay in the clear part of the diagram when you add a third?",
  objective:"Draw and interpret linear inequalities in two variables, identify a common region and list its integer points.",
  success:"I can choose solid or dashed edges, shade unwanted points, recover inequalities and check every lattice point.",
  codes:"E2.6 · E3.2 · E2.5",
  homework:"Draw x ≥ 0, y ≥ 1 and x + 2y ≤ 8. List the lattice points by columns. Replace ≤ with < and explain exactly which points disappear.",
  examples,notes:[
    ["Convention","Shade the unwanted side unless instructed otherwise. A solid boundary includes equality. A dashed boundary excludes equality."],
    ["Test","Use a point away from the line. If the origin lies on the boundary, try a different point. A passing point stays on the clear side."],
    ["Combine","Apply each rule to the same pair. Even a point on a solid segment can fail another condition."],
    ["Count","For every allowed integer x, find the first and last allowed integer y. Count each pair once. Check for negative columns and strict edges."]
  ]
});
