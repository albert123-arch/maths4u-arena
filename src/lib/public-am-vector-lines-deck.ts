import {additionalLessons} from "./public-additional-lessons";
import type {AmVectorLinesModel} from "./public-am-vector-lines-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmVectorLinesModel>();
const pair="amDirectionPair",col="amCollinearCheck",walk="amLineStepper",cross="amTwoParameters",paths="amFinitePaths";
const start=(...v:number[])=>[...v,0];

section("One multiplier for both components",undefined,9,[1,3,5],
  "Two non-zero vectors are parallel when one is a scalar multiple of the other. Check both entries using the same multiplier. A negative multiplier reverses the direction. If one component is zero, work with the other.",
  ["A reversed direction","Compare ~2\\mathbf i-3\\mathbf j~ with ~-6\\mathbf i+9\\mathbf j~. Multiplying the first vector by −3 gives both components of the second. The directions are opposite and the vectors are parallel."]);
ask("Find the common factor","Find k if ~k(2\\mathbf i-\\mathbf j)=-4\\mathbf i+2\\mathbf j~.",pair,start(2,-1,-4,2,0),-2,
  "Use the horizontal entries and check the vertical ones.","From ~2k=-4~ we obtain ~k=-2~.",
  "The vertical entry becomes ~(-2)(-1)=2~, so both components agree.");
ask("Find every parallel arrow","Select all non-zero vectors parallel to ~\\mathbf i+2\\mathbf j~.",pair,start(1,2,2,4,1),"~2\\mathbf i+4\\mathbf j~|~-\\mathbf i-2\\mathbf j~",
  "Look for a vertical entry twice the horizontal entry.","The first valid multiplier is 2. The second is −1.",
  "The vector ~2\\mathbf i+\\mathbf j~ has its entries interchanged, and ~\\mathbf j~ is vertical.",
  ["~2\\mathbf i+4\\mathbf j~","~2\\mathbf i+\\mathbf j~","~-\\mathbf i-2\\mathbf j~","~\\mathbf j~"]);
ask("Avoid dividing by zero","For which value of k is ~k\\mathbf i-3\\mathbf j~ parallel to ~2\\mathbf j~?",pair,start(0,2,1,-3,0),0,
  "Use the non-zero vertical component to find the multiplier.","The vertical entries require multiplier ~-3/2~.",
  "The first component must then be ~(-3/2)\\times0=0~, giving ~k=0~.");
ask("Complete the second vector","The vector ~2\\mathbf i+k\\mathbf j~ is parallel to ~-4\\mathbf i+2\\mathbf j~. Find k.",pair,start(-4,2,2,0,1),-1,
  "Compare the horizontal entries.","The scale factor from the given direction is ~2/(-4)=-1/2~.",
  "Its vertical entry becomes ~(-1/2)2=-1~.");
ask("Test a claim","An arrow has components 2 and 2. Another has components 4 and −4. Are they parallel?",pair,start(2,2,4,-4,1),"No, the two multipliers disagree.",
  "Keep the signs when comparing components.","The horizontal entries need multiplier 2. The vertical entries need multiplier −2.",
  "One scalar cannot do both jobs.",
  ["Yes, the lengths are in ratio 1 to 2.","No, the two multipliers disagree.","Yes, they point in opposite directions."]);

section("Use a common starting point",undefined,10,[6,7,9,10],
  "To show that A, B and C are collinear, prove that ~\\overrightarrow{AC}~ is a multiple of ~\\overrightarrow{AB}~ for distinct A and B. The shared point A matters. Parallel arrows drawn from different starts may lie on different lines.",
  ["Decide the order","Take ~A(-2,-1)~, ~B(0,0)~ and ~C(4,2)~. The changes from A are ~\\begin{pmatrix}2\\\\1\\end{pmatrix}~ and ~\\begin{pmatrix}6\\\\3\\end{pmatrix}~. Therefore ~\\overrightarrow{AC}=3\\overrightarrow{AB}~. The points are collinear with B between A and C."]);
ask("Prove the three points line up","For ~A(-2,-1)~, ~B(1,1)~ and ~C(4,3)~, find k such that ~\\overrightarrow{AC}=k\\overrightarrow{AB}~.",col,start(1,1,4,3,0),2,
  "Build both vectors from A.","The two displacements have components 3, 2 and 6, 4.",
  "Both components double, so ~k=2~. The shared starting point proves collinearity.");
ask("Choose a height on the line","The points ~A(-2,-1)~, ~B(2,1)~ and ~C(4,h)~ are collinear. Find h.",col,start(2,1,4,-1,1),2,
  "The x-changes from A are 4 and 6.","The common multiplier is ~6/4=3/2~. Thus ~h+1=(3/2)2=3~.",
  "Subtract 1 to get ~h=2~.");
ask("Read a negative multiplier","If A and B are distinct and ~\\overrightarrow{AC}=-2\\overrightarrow{AB}~, which point lies between the other two?",col,start(-1,0,-4,-3,0),"A",
  "Both vectors start at A.","The negative multiplier puts C on the opposite side of A from B.",
  "The order is C, A, B, so A is between the others.",["A","B","C"]);
ask("Identify the missing reason","A pupil proves ~\\overrightarrow{PQ}=2\\overrightarrow{RS}~ for two non-zero arrows. What follows without any further information?",col,start(2,3,3,0,1),"Their directions agree, but all four points need not be collinear.",
  "Try sliding one arrow without changing its vector.","The positive factor proves parallel arrows pointing in the same direction.",
  "There is no shared point in the information given. A translated arrow may lie on another line.",
  ["All four points lie on one line.","Their directions agree, but all four points need not be collinear.","The lines must be distinct."]);
ask("Use a vertical line","Let ~A(-2,-1)~ and ~B(-2,3)~. Find x and k in order if ~C(x,1)~ satisfies ~\\overrightarrow{AC}=k\\overrightarrow{AB}~.",col,start(-2,3,0,1,0),[-2,"1/2"],
  "The x-change must be zero.","The line is vertical, so ~x=-2~.",
  "The vertical changes from A are 2 and 4, giving ~k=2/4=1/2~.","ordered");

section("Walk along a line",undefined,10,[11,13,15],
  "Start at a point A. Use a non-zero step vector d. The position vector ~\\overrightarrow{OP}=\\overrightarrow{OA}+t\\mathbf d~ traces a line as t ranges over all real numbers. The slider samples whole steps. Fractions are possible too.",
  ["Test both coordinates","Start at ~(1,-2)~ with step ~2\\mathbf i+\\mathbf j~. A point has coordinates ~(1+2t,-2+t)~. For ~(7,1)~ the first coordinate gives ~t=3~ and the second confirms it."]);
ask("Take a negative step","Start at ~A(-1,2)~ and use step ~2\\mathbf i-\\mathbf j~. Give the coordinates at ~t=-2~.",walk,start(-1,2,2,-1,-2),[-5,4],
  "Multiply both step components by −2.","The displacement has components −4 and 2.",
  "Adding to A gives ~(-1-4,2+2)=(-5,4)~.","ordered");
ask("Identify the point at zero","A moving marker has position vector ~2\\mathbf i-\\mathbf j+t(\\mathbf i+2\\mathbf j)~. Where is it at ~t=0~?",walk,start(2,-1,1,2,0),[2,-1],
  "The parameter multiplies only the step.","At zero the displacement along the line vanishes.",
  "The starting point remains ~(2,-1)~.","ordered");
ask("Reject a partial fit","Can the point ~(3,1)~ lie on the line with coordinates ~(1+t,-2+2t)~?",walk,start(1,-2,1,2,2),"No, x and y require different values of t.",
  "Test the same parameter in both expressions.","The equation ~1+t=3~ gives ~t=2~.",
  "Then ~-2+2t=2~. The proposed height is 1, so this point is off the line.",
  ["Yes, at ~t=2~.","Yes, at ~t=3/2~.","No, x and y require different values of t."]);
ask("Cross the horizontal axis","The line is given by ~(-2+2t,1-2t)~. Find t and the x-coordinate in order where the line meets the x-axis.",walk,start(-2,1,2,-2,1),["1/2",-1],
  "At the x-axis the height is zero.","Solving ~1-2t=0~ gives ~t=1/2~.",
  "The x-coordinate is ~-2+2(1/2)=-1~. This point lies halfway between two slider stops.","ordered");
ask("When does a point stay fixed?","A rule is ~\\mathbf p=\\mathbf a+t\\mathbf d~ for every real t. What must d be if the position never changes?",walk,start(-1,1,0,0,0),"The zero vector",
  "Compare the positions at 0 and 1.","They are a and ~\\mathbf a+\\mathbf d~. For these to agree, the difference must vanish.",
  "Only ~\\mathbf d=\\mathbf 0~ gives a fixed point. A line requires a non-zero step.",["A unit vector","The zero vector","Any vector parallel to a"]);

section("Find a crossing with two parameters",undefined,13,[16,17,18,21],
  "Use an independent parameter on each line. At a crossing both x-coordinates and both y-coordinates agree. Solve the simultaneous equations. Substitute the results back into both paths. The parameters themselves may differ.",
  ["Two different step counts","Set ~(s,1+2s)=(3-t,4+t)~. Then ~s+t=3~ and ~2s-t=3~. Adding gives ~3s=6~, so ~s=2,t=1~. Both formulae give ~(2,5)~."]);
ask("Find the common point","Two lines have coordinates ~(-2+2s,s)~ and ~(1-t,t)~. Give their intersection coordinates.",cross,start(1,0,0,0),[0,1],
  "The second coordinates immediately give a relation.","Since ~s=t~, the first coordinates give ~-2+2s=1-s~. Thus ~3s=3~.",
  "With ~s=t=1~, both points are ~(0,1)~.","ordered");
ask("Separate the step counts","Solve ~(-2+2s,-1+s)=(1+t,3-2t)~. Give s and t in order.",cross,start(2,2,2,0),[2,1],
  "Collect the two component equations.","We have ~2s-t=3~ and ~s+2t=4~. Twice the first plus the second gives ~5s=10~.",
  "Then ~s=2~ and ~t=1~. Both rules give ~(2,1)~.","ordered");
ask("Find a crossing inside both segments","Find the common point of ~(-1+4s,1+2s)~ and ~(3-4t,4t)~.",cross,start(3,0,2,1),[1,2],
  "Simplify the first equation to express one parameter in terms of the other.","The first components give ~s+t=1~. Substitute ~t=1-s~ into ~1+2s=4t~ to obtain ~6s=3~.",
  "Both parameters are ~1/2~. Substitution gives the point ~(1,2)~.","ordered");
ask("Allow a negative parameter","The two lines are ~(s,-2+2s)~ and ~(-3+2t,-3-t)~. Give s and t at the crossing.",cross,start(4,0,0,0),[-1,1],
  "A line can be followed backwards.","Substitute ~s=-3+2t~ into ~-2+2s=-3-t~. Then ~-8+4t=-3-t~.",
  "Hence ~t=1~ and ~s=-1~. Both give ~(-1,-4)~.","ordered");
ask("Solve a vertical and horizontal pair","Find s and t in order when ~(1,-2+2s)=(-1+2t,1)~.",cross,start(5,2,0,1),["3/2",1],
  "Each component now fixes just one parameter.","Horizontally ~-1+2t=1~, so ~t=1~.",
  "Vertically ~-2+2s=1~, giving ~s=3/2~. The point is ~(1,1)~.","ordered");
ask("Explain why no solution exists","Consider ~(-1+s,-2+s)~ and ~(-2+2t,1+2t)~. Which conclusion holds?",cross,start(6,0,0,1),"The lines are parallel and distinct.",
  "Compare y minus x on each line.","On the first line ~y-x=-1~. On the second ~y-x=3~.",
  "Both have direction parallel to ~\\mathbf i+\\mathbf j~. The different constants prevent a common point.",
  ["The lines coincide.","They have one crossing.","The lines are parallel and distinct."]);

section("Lines, rays and finite paths",undefined,10,[22,23,25,27],
  "A line permits any real parameter. A ray from its start in the given direction uses only non-negative values. A segment from a start to the end of one step uses values from 0 to 1 inclusive. Always check both intervals.",
  ["An intersection beyond the endpoint","For a line crossing at ~s=3/2,t=1/4~, both parameters are non-negative. The two rays meet. The first segment ends at ~s=1~, so the two unit-parameter segments do not meet."]);
ask("Check both endpoints","Two straight paths cross at ~s=t=1~. Each path is restricted to the closed interval from 0 to 1. Is the crossing included?",paths,start(1,2),"Yes, it is the end of each segment.",
  "The interval is closed.","A parameter of 1 belongs to each permitted interval.",
  "The common point is the final point on both segments.",
  ["Yes, it is the end of each segment.","No, both parameters must be below 1.","No, equal parameters are excluded."]);
ask("Decide which paths meet","Two non-parallel lines cross at ~s=2,t=1~. Select every description for which the crossing is included. Each segment uses parameters from 0 to 1.",paths,start(2,0),"Both full lines|Both forward rays",
  "Check the first parameter against the upper limit.","Both numbers are non-negative, so both rays and the full lines include the crossing.",
  "The first segment excludes ~s=2~. Restricting the first path to that segment removes the crossing.",
  ["Both full lines","Both forward rays","Both segments","First segment and second full line"]);
ask("Find the fraction remaining","Two segments meet at ~s=t=1/2~ on the usual interval from 0 to 1. What fraction of the second segment remains beyond the crossing?",paths,start(3,2),"1/2",
  "Use the parameter on the second segment.","The second journey has completed half a step.",
  "The remaining fraction is ~1-1/2=1/2~.");
ask("Reject a backwards crossing","Two non-parallel lines meet at ~s=-1,t=1~. Both are now forward rays starting at parameter zero. Which ray misses the crossing?",paths,start(4,1),"Only the first ray",
  "Check non-negativity separately.","The first ray excludes ~s=-1~. The second ray includes ~t=1~.",
  "Only the first ray misses the crossing, so the two rays do not meet.",
  ["Only the first ray","Only the second ray","Both rays"]);
ask("A shared line","Consider the full lines ~(-1+s,-2+s)~ and ~(1-2t,-2t)~. How many common points do they have?",paths,start(7,0),"Infinitely many",
  "Compare the direction and the location.","Both obey ~y=x-1~. Each x-coordinate ranges over every real number.",
  "The two descriptions give exactly the same line. Every point on it is common.",
  ["None","Exactly one","Infinitely many"]);
ask("Restore a missed crossing","Two lines cross only at ~s=3/2,t=1~. The second path uses ~0\\leq t\\leq1~. The first uses ~0\\leq s\\leq L~. Find the smallest L that permits a meeting.",paths,start(5,2),"3/2",
  "Test the second path before extending the first.","The second path includes its endpoint ~t=1~.",
  "The first must reach ~s=3/2~. Inclusion of the endpoint means ~L=3/2~ suffices.");

section("Exit check",undefined,8,[28,29,30],
  "Compare both components, identify a common point when proving collinearity and keep track of the allowed part of each line.",
  ["Verify a candidate","For ~(2s,1+s)~ and ~(4-t,t)~, ~s=1,t=2~ gives ~(2,2)~ on both. It is on both forward rays. Restricting t to the interval from 0 to 1 removes this meeting."]);
ask("Exit · a reversed parallel vector","Find k if ~-3\\mathbf i+k\\mathbf j~ is parallel to ~\\mathbf i-\\mathbf j~.",pair,start(1,-1,-3,-1,1),3,
  "Read the multiplier from the first components.","The multiplier is −3.",
  "Multiplying −1 by −3 gives the required second component ~k=3~.");
ask("Exit · a common starting point","For ~A(-2,-1)~, ~B(2,3)~ and ~C(-1,0)~, find the multiplier taking ~\\overrightarrow{AB}~ to ~\\overrightarrow{AC}~.",col,start(2,3,-1,0,1),"1/4",
  "Form both displacement vectors.","The two changes to B are 4 and 4. Those to C are 1 and 1.",
  "One quarter of the first arrow gives the second.");
ask("Exit · meeting position","Paths have coordinates ~(-2+2s,2-s)~ and ~(4-t,-2+t)~. Both parameters must be non-negative. Give the coordinates where the paths meet.",cross,start(8,0,0,1),[2,0],
  "Solve for both parameters, then report coordinates.","We have ~2s+t=6~ and ~s+t=4~. Subtract to get ~s=2~, so ~t=2~. Both are permitted.",
  "Substitute into either rule to get ~(2,0)~.","ordered");

export const amVectorLinesDeck=assemble(additionalLessons[85],groups,cards,{model:cross,seed:start(2,2,4,0)},{
  hook:"Two straight tracks cross on a map. Could both travellers keep moving forwards without ever reaching the crossing?",
  objective:"Use scalar multiples to prove parallelism and collinearity. Find a crossing by matching two components, then test the permitted intervals.",
  success:"I can justify a common direction, find a meeting position and explain whether it lies on both paths.",
  codes:"0606 · 13.3 · Applications of vector arithmetic",
  homework:"For ~A(-1,2)~, ~B(2,4)~ and ~C(8,h)~, find h for collinearity. Find the crossing of ~(1+2s,3-s)~ and ~(4-t,3t)~. Decide whether the two segments given by parameters between 0 and 1 inclusive meet.",
  examples,notes:[
    ["Direction","One non-zero scalar must match both components of two non-zero parallel vectors."],
    ["Collinearity","Compare two arrows from the same point."],
    ["Line","Add a variable multiple of a non-zero direction to a starting position."],
    ["Crossing","Match both coordinates using independent parameters."],
    ["Paths","Check both intervals after finding the line intersection."]
  ]
});
