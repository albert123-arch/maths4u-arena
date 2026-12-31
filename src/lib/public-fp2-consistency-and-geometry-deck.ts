import {advancedLessons} from "./public-advanced-lessons";
import type {FP2SystemGeometryModel} from "./public-fp2-consistency-and-geometry-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2SystemGeometryModel>();
const a="fp2SystemGeometryPoint",b="fp2SystemGeometryLine",c="fp2SystemGeometrySheet",d="fp2SystemGeometryParallel",e="fp2SystemGeometryTriangle";
const start=(...v:number[])=>[...v,0];

section("Interpret the three equations",undefined,10,[1,2,4],
  "A linear equation ~ax+by+cz=d~ with at least one non-zero coefficient describes a plane with normal ~(a,b,c)~. A solution of a system lies on every plane. If the determinant of the coefficient matrix is non-zero, the three planes have exactly one common point.",
  ["Cut a line with a third plane","The planes ~x=1~ and ~y=-1~ meet along the vertical line ~(1,-1,t)~. Add ~x-y+z=4~. On the line this reads ~2+t=4~, so the only common point is ~(1,-1,2)~. The coefficient matrix is lower triangular with diagonal ~1,1,1~, confirming uniqueness."]);
ask("Read a normal","Give the coefficients of a normal to ~3x-z=7~ in the order x, y, z using the equation as written.",
  a,start(2,1,0),[3,0,-1],"Use the left side and supply the missing coefficient.",
  "The equation is ~3x+0y-z=7~.",
  "Its coefficient normal is ~(3,0,-1)~.","ordered");
ask("Locate the common point","Find the common point of ~x=1~, ~y=-1~ and ~x-y+z=2~. Enter x, y and z.",
  a,start(4,2,1),[1,-1,0],"The first two equations determine a line.",
  "The third equation becomes ~1-(-1)+z=2~.",
  "It follows that ~z=0~, giving ~(1,-1,0)~.","ordered");
ask("Count by determinant","A system of three real equations in three unknowns has coefficient determinant 12. How many points lie on all three planes?",
  a,start(6,0,0),1,"Is the matrix invertible?",
  "A non-zero determinant means the inverse exists.",
  "The system therefore has exactly one solution for its given right side.");
ask("Use an oblique line","The first two planes meet along ~(x,y,z)=(2+t,1-t,3t)~. A third plane has equation ~x+2y+z=10~. Find t at the intersection.",
  a,start(3,-1,1),3,"Substitute the parametrisation into the third equation.",
  "The left side becomes ~2+t+2-2t+3t=4+2t~.",
  "Solving ~4+2t=10~ gives ~t=3~. The non-zero coefficient of t means there is only one intersection.");
ask("A non-zero last pivot","A reduced system has ~x+y=4~, ~y-z=1~ and ~-2z=6~. Give its common point.",
  a,start(1,0,1),[6,-2,-3],"Work upwards from the last equation.",
  "The last equation gives ~z=-3~. The second gives ~y=-2~.",
  "The first then gives ~x=6~, so the point is ~(6,-2,-3)~.","ordered");

section("Recognise a shared line",undefined,10,[6,7,9,10],
  "When only two independent equations remain and the other row reduces to ~0=0~, there is one free variable. Solve both equations in terms of it. A correct line description needs a point and a non-zero direction, or an equivalent parametrisation.",
  ["Find all common points","Take ~x+y=1~, ~y+z=1~ and ~x+2y+z=2~. The third equation is the sum of the first two. Put ~y=t~. Then ~x=z=1-t~, so the line is ~(1,0,1)+t(-1,1,-1)~ for every real t. The third equation holds along the whole line."]);
ask("Find the dependent total","If ~x+y=4~ and ~y+z=-2~, what right side must the equation ~x+2y+z=d~ have for consistency?",
  b,start(1,1,0),2,"Combine the known equations.",
  "Adding their left sides produces the third left side.",
  "Their right sides give ~4-2=2~, so ~d=2~.");
ask("Mark a point on the line","The planes ~x+y=1~, ~y+z=1~ and ~x+2y+z=2~ contain a point with ~y=-2~. Enter its x and z coordinates.",
  b,start(3,-2,0),[3,3],"Express each remaining coordinate in terms of y.",
  "Both coordinates equal ~1-y~.",
  "Substitution gives ~x=z=3~. The third equation gives ~3-4+3=2~.","ordered");
ask("Read a direction","The common line is ~(x,y,z)=(4-2t,t,3+t)~. Give its direction with y component 1.",
  b,start(7,0,0),[-2,1,1],"Compare two parameter values one unit apart.",
  "Increasing t by one decreases x by two, increases y by one and increases z by one.",
  "The required direction is ~(-2,1,1)~.","ordered");
ask("Decide what a zero row means","Elimination gives ~x+2z=3~, ~y-z=5~ and ~0=0~. What is the common set?",
  b,start(9,1,0),"A line","Count the independent restrictions.",
  "There are two pivots and no contradiction. Put ~z=t~.",
  "The set ~(3-2t,5+t,t)~ is a line.",["A point","A line","A plane","The empty set"]);
ask("Verify the direction independently","A line lies on ~x+2y-z=1~ and ~y+z=3~. Its direction is ~(p,1,q)~. Give p and q.",
  b,start(4,2,0),[-3,-1],"A direction on a plane is perpendicular to its normal.",
  "From the second normal, ~1+q=0~ gives ~q=-1~.",
  "The first gives ~p+2-q=0~, so ~p=-3~.","ordered");

section("Identify coincident planes",undefined,11,[11,12,14,15],
  "When equations differ only by a non-zero scale, the right sides must be scaled too. One independent equation with no contradiction leaves two free variables. It describes one plane, even when three equations were originally listed.",
  ["One plane written three ways","The equations ~x+y+z=1~, ~2x+2y+2z=2~ and ~-x-y-z=-1~ describe exactly the same plane. Let ~x=s,y=t~. All solutions have the form ~(s,t,1-s-t)~. Vary s while t stays fixed and then vary t to see two independent directions."]);
ask("Two degrees of freedom","Elimination of a system in x, y and z gives one genuine equation and two copies of ~0=0~. How many variables can be chosen independently?",
  c,start(1,0,0),2,"Subtract the number of pivots from the number of unknowns.",
  "There are three unknowns and one pivot.",
  "The remaining two variables are free, so the common set is a plane.");
ask("Include the constant","To represent the same plane as ~2x-y+3z=5~, what must d be in ~-6x+3y-9z=d~?",
  c,start(2,1,0),-15,"Find a common multiplier on the left.",
  "Every coefficient has been multiplied by ~-3~.",
  "The right side must also be multiplied by ~-3~, giving ~d=-15~.");
ask("Recover the height","On the plane ~x+y+z=1~, choose ~x=-2,y=1~. What is z?",
  c,start(5,-2,1),2,"Isolate z before substituting.",
  "We obtain ~z=1-x-y~.",
  "This gives ~1+2-1=2~.");
ask("Find the two steps","Parametrise ~2x+3y-z=4~ using ~x=s,y=t~. In ~z=as+bt+c~ give a, b and c.",
  c,start(8,1,1),[2,3,-4],"Collect z on the right.",
  "The equation is ~2s+3t-4=z~.",
  "The coefficients and constant are ~2,3,-4~.","ordered");
ask("Count the distinct planes","The equations are ~3x-6y+9z=12~, ~x-2y+3z=4~, ~2x-4y+6z=8~. How many distinct planes are represented?",
  c,start(3,2,0),1,"Scale each equation to make the x coefficient 1.",
  "Divide the first equation by three and the last by two.",
  "Both become the middle equation, including its constant. Only one plane occurs.");

section("Distinguish a contradiction from a repetition",undefined,10,[16,17,19],
  "If two normal vectors are proportional, compare the equations after scaling. Different right sides now mean distinct parallel planes. Elimination reveals this as ~0=c~ with ~c\\ne0~. Adding another equation cannot restore a point already excluded.",
  ["Separate two parallel planes","For ~x-2y+z=3~ and ~2x-4y+2z=8~, subtract twice the first row from the second. The result is ~0=2~. There are no common points whatever the third plane is. If 8 becomes 6, the second plane repeats the first and a third, non-parallel plane cuts it in a line."]);
ask("Spot a contradiction","For ~x=0~, ~x=1~ and ~z=1~, how many common points exist?",
  d,start(1,1,0),0,"Can one point have both x coordinates?",
  "Subtracting the first equation from the second gives ~0=1~.",
  "The system is inconsistent, so no point satisfies all three.");
ask("Restore a common set","What is the common set for ~x=0~, ~2x=0~ and ~z=1~?",
  d,start(2,0,0),"A line","Remove any duplicate condition.",
  "The first two equations impose the same restriction.",
  "The remaining points are ~(0,t,1)~ for real t, a line.",["A plane","A single point","A line","No points"]);
ask("Change one normal","Replace the second equation in ~x=0,x=2,z=1~ by ~y=2~. Give the common point of the new planes.",
  d,start(5,2,1),[0,2,1],"Read the fixed coordinates in order.",
  "The new normal for the second plane is independent of the other two.",
  "The equations specify ~x=0,y=2,z=1~, so the intersection is unique.","ordered");
ask("Keep the sign of the contradiction","Let ~R_1:2x+y-z=4~ and ~R_2:-4x-2y+2z=-9~. Write ~R_2+2R_1~ as ~0=c~. Find c.",
  d,start(8,-1,0),-1,"Combine the constants using the same coefficients.",
  "Every variable cancels on adding twice row one to row two.",
  "The right side is ~-9+2(4)=-1~, so there is no solution.");
ask("Read a singular determinant","A system has determinant zero and three genuine planes. Which conclusion follows without further calculation?",
  d,start(4,0,1),"There cannot be exactly one common point","Think of a line of solutions and a pair of separated parallel planes.",
  "A singular square matrix has a non-trivial null direction. Adding multiples of it to any one solution gives further solutions.",
  "The system can be inconsistent or have infinitely many solutions. A unique point is excluded.",["The system has no solutions","There cannot be exactly one common point","All three planes must coincide"]);

section("Check pairs and the whole system",undefined,12,[21,22,24,26],
  "Three planes can intersect in pairs without sharing a point. If the third normal is a linear combination of the first two, the same combination must work on the constants. Otherwise the three intersection lines are parallel and distinct when no pair of planes is parallel.",
  ["A triangular cross-section","For ~x=0~, ~y=0~, ~x+y=2~, setting ~z=0~ gives the pairwise intersections ~(0,0,0),(0,2,0),(2,0,0)~. Each extends vertically since z is absent. These are three different lines. The first two planes force ~x+y=0~, so none of the lines belongs to all three planes."]);
ask("How many intersection lines?","For ~x=0~, ~y=0~ and ~x+y=2~, how many distinct lines arise from intersecting pairs of planes?",
  e,start(3,2,0),3,"Examine the cross-section at zero height.",
  "Each pair fixes a different pair of horizontal coordinates, namely ~(0,0),(0,2),(2,0)~.",
  "Each pair leaves z free, giving three vertical lines.");
ask("Count the common points","For ~x=0~, ~y=0~, ~x+y=-1~, how many points satisfy every equation?",
  e,start(1,-1,0),0,"Add the first two equations.",
  "They force ~x+y=0~.",
  "The third equation contradicts this, so there are zero common points.");
ask("Describe a surviving line","With ~x=0~, ~y=0~, ~x-y=0~, give the direction of the common line whose z component is 1.",
  e,start(6,0,1),[0,0,1],"The last equation imposes no new condition.",
  "Both horizontal coordinates are fixed at zero.",
  "Increasing z by one gives direction ~(0,0,1)~.","ordered");
ask("Find one vertical line","Intersect ~x=0~ with ~x-y=1~. Give the x and y coordinates shared by all points of the intersection.",
  e,start(7,1,1),[0,-1],"Substitute the fixed value of x.",
  "With ~x=0~, we have ~-y=1~.",
  "Thus ~x=0,y=-1~ while z is free.","ordered");
ask("A cross-section area","In the plane ~z=0~, the traces of ~x=0~, ~y=0~ and ~x+y=2~ bound a triangle. Give its area.",
  e,start(2,2,0),2,"Find the two axis intercepts.",
  "The legs along the axes run from zero to 2, both of length 2.",
  "The area is ~\\tfrac12(2)(2)=2~.");
ask("Construct the necessary total","The planes ~x+z=4~ and ~y-z=-1~ meet in a line. For what d does ~2x-y+3z=d~ contain that line?",
  e,start(4,-2,1),9,"Subtract the second equation from twice the first.",
  "The left side becomes ~2x-y+3z~.",
  "The right side is ~2(4)-(-1)=9~, so every point on the line has this total.");
ask("No parallel pair needed","In ~x+y=2~, ~y+z=3~, ~x-z=0~, how many of the three pairs of planes intersect in a line?",
  e,start(8,2,1),3,"Compare their normals two at a time, then check all three equations.",
  "The normals ~(1,1,0),(0,1,1),(1,0,-1)~ are pairwise non-proportional. Every pair intersects in a line.",
  "There are three such pairs even though subtracting the first two equations gives ~x-z=-1~, in conflict with the third.");

section("Justify the classification",undefined,7,[28,29,30],
  "The determinant separates unique solutions from the singular cases. In a singular case, look for a contradictory row before counting free variables. State the geometry as well as a parametrisation or contradiction.",
  ["Two readings of a reduced system","Suppose elimination gives ~x-2z=1~, ~y+z=4~, ~0=0~. There is one free variable, so the common set is a line. Taking ~z=t~ gives ~(1+2t,4-t,t)~. Changing only the last row to ~0=5~ would remove every solution."]);
ask("Exit · Recover the line","For ~x-2z=1~, ~y+z=4~ and ~x+y-z=5~, find the point with ~z=-1~. Give all three coordinates.",
  b,start(2,-1,0),[-1,5,-1],"Check the third equation against the sum of the first two.",
  "The third equation is redundant. For ~z=-1~ the first gives ~x=-1~ and the second gives ~y=5~.",
  "The point ~(-1,5,-1)~ also satisfies ~-1+5+1=5~.","ordered");
ask("Exit · Count the free parameters","For ~x+y-z=2~, ~-3x-3y+3z=-6~, ~5x+5y-5z=10~, give the number of free parameters in the solution set.",
  c,start(7,1,1),2,"Divide the second and third equations by their leading coefficients.",
  "All three are multiples of one equation, including the constants.",
  "The single plane can be parametrised by x and y, so two parameters are free.");
ask("Exit · State the conflict","For ~R_1:x+z=2~, ~R_2:y-z=4~, ~R_3:x+y=8~, determine the right side of ~R_3-R_1-R_2~.",
  e,start(1,1,0),2,"The left side reduces to zero.",
  "The constants combine as ~8-2-4=2~.",
  "This yields ~0=2~, so the planes have no common point.");

export const fp2SystemGeometryDeck=assemble(advancedLessons.find(l=>l.id==="fp2SystemGeometry")!,groups,cards,{model:a,seed:start(2,1,0)},{
  hook:"Can every pair of planes meet while the three planes have no common point?",
  objective:"Connect determinants, contradictions and free variables to the geometry of three planes.",
  success:"I can classify a system and justify the result using both the equations and a three-dimensional view.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Classify ~x+y=3,y+z=1,x+2y+z=4~. Parametrise its common set. Describe how that set changes if the final total is 5.",
  examples,notes:[
    ["Determinant","A non-zero determinant gives one common point."],
    ["Consistency","Any reduced row ~0=c~ with ~c\\ne0~ excludes all solutions."],
    ["Line","Two independent equations with no contradiction leave one free choice."],
    ["Plane","One independent equation with no contradiction leaves two free choices."],
    ["Pairwise tests","Check all three equations together before claiming a common point."]
  ]
});
