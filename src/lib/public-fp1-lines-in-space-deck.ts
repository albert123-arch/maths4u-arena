import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SpaceLinesModel} from "./public-fp1-lines-in-space-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SpaceLinesModel>();
const travel="fp1LineWalk",match="fp1LineTest",overlap="fp1LineOverlap",meet="fp1LineMeeting",skew="fp1LineSkew";
const start=(...v:number[])=>[...v,0];

section("Make a line from a point and a direction",undefined,10,[1,2,4],
  "Let ~\\mathbf r=\\overrightarrow{OP}~ be the position vector of a variable point P, with O the origin. Start at a fixed point A with position vector ~\\mathbf a~ and move along a non-zero direction ~\\mathbf u~. The full line is ~\\mathbf r=\\mathbf a+s\\mathbf u~, with s any real number. In this lesson ~\\mathbf i,\\mathbf j,\\mathbf k~ are the positive coordinate unit vectors. A parameter counts directed steps. A step need not have length one.",
  ["Through two fixed points","For ~A(2,1,-1)~ and ~B(4,0,2)~, subtract A from B to get ~\\overrightarrow{AB}=2\\mathbf i-\\mathbf j+3\\mathbf k~. A line equation is ~\\mathbf r=2\\mathbf i+\\mathbf j-\\mathbf k~ ~{}+s(2\\mathbf i-\\mathbf j+3\\mathbf k)~. Values 0 and 1 give A and B respectively."]);
ask("Take one step","A line is ~\\mathbf r=\\mathbf a+s\\mathbf u~, with ~\\mathbf a=\\mathbf i-\\mathbf j+2\\mathbf k~ and ~\\mathbf u=2\\mathbf i+\\mathbf j-\\mathbf k~. Give the coordinates of P at ~s=1~ in order.",
  travel,start(5,4,0),[3,0,1],"Add one copy of u to the starting position.",
  "The x and y coordinates are ~1+2=3~ and ~-1+1=0~.",
  "The final coordinate is ~2-1=1~, giving ~P(3,0,1)~.","ordered");
ask("Construct the direction","The equation ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ must take ~A(4,-1,0)~ to ~B(1,5,2)~ in one step. Give the components of u in order.",
  travel,start(10,4,1),[-3,6,2],"One step means B occurs at s equal to 1.",
  "Subtract the position of A from the position of B.",
  "This gives ~\\mathbf u=(1-4)\\mathbf i+(5+1)\\mathbf j+2\\mathbf k~, with components −3, 6, 2.","ordered");
ask("Use a negative parameter","Point P is on ~\\mathbf r=\\mathbf a+s\\mathbf u~, with ~\\mathbf a=\\mathbf i-\\mathbf j+2\\mathbf k~ and ~\\mathbf u=2\\mathbf i+\\mathbf j-\\mathbf k~. Find its z-coordinate when ~s=-3~.",
  travel,start(7,0,0),5,"Read the coefficient of the unit vector along z.",
  "The z-coordinate satisfies ~z=2-s~.",
  "At ~s=-3~, this gives ~z=2-(-3)=5~.");
ask("Keep only the segment","Take distinct A and B. In ~\\mathbf r=\\overrightarrow{OA}+s\\overrightarrow{AB}~, which range traces the segment AB including both ends exactly once?",
  travel,start(3,3,0),"0 ≤ s ≤ 1","Locate the two endpoints before restricting the parameter.",
  "At ~s=0~ the point is A. At ~s=1~ it is B.",
  "The interval between these values gives the segment. Negative values extend beyond A.",
  ["s ≥ 0","0 ≤ s ≤ 1","−1 ≤ s ≤ 1","All real s"]);
ask("Count the distance travelled","Point P follows ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf d~, where ~\\mathbf d=2\\mathbf i-\\mathbf j+2\\mathbf k~. Find the distance from its position at ~s=-2~ to its position at ~s=3~.",
  travel,start(5,6,0),15,"The displacement depends on the change in parameter.",
  "The change is ~3-(-2)=5~, and one step has length ~\\sqrt{4+1+4}=3~.",
  "The straight-line distance is ~5(3)=15~ units.");

section("Test whether a point belongs",undefined,10,[6,7,9,10],
  "Read the vector equation as three equations for x, y and z. The same value of s must work in all three. A zero component of the direction fixes that coordinate for the entire line. Keep the fixed equation explicitly when eliminating s.",
  ["Handle a fixed coordinate","The line ~\\mathbf r=3\\mathbf i+2\\mathbf k+s(\\mathbf j-2\\mathbf k)~ has ~x=3~, ~y=s~, ~z=2-2s~. For ~P(3,2,-2)~ the value ~s=2~ works. The point ~(4,2,-2)~ fails the fixed x condition."]);
ask("Hit a fixed target","For the line ~\\mathbf r=-2\\mathbf i+2\\mathbf j+\\mathbf k+s(\\mathbf i+2\\mathbf k)~, find the value of s at ~B(0,2,5)~.",
  match,start(2,5,0),2,"Find s from x first, then check y and z.",
  "Use ~-2+s=0~ to obtain ~s=2~.",
  "The y-coordinate is 2 and ~z=1+2(2)=5~, so B is reached.");
ask("Spot the obstruction","The line is ~\\mathbf r=-2\\mathbf i+2\\mathbf j+\\mathbf k+s(\\mathbf i+2\\mathbf k)~. Which coordinate alone rules out the point ~(0,3,5)~?",
  match,start(3,5,1),"y","Read the coefficient of j.",
  "At ~s=2~, x and z are 0 and 5 as required.",
  "Every point on the line has y equal to 2. The proposed value 3 is impossible.",
  ["x","z","y","None of them"]);
ask("Supply the missing height","For ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~, take ~A(5,2,-3)~ and ~\\mathbf u=-2\\mathbf i+3\\mathbf j+4\\mathbf k~. The point ~(3,5,h)~ lies on the line. Find h.",
  match,start(1,4,0),1,"Use either of the first two coordinates to find s.",
  "The equation ~5-2s=3~ gives ~s=1~, and ~2+3s=5~ agrees.",
  "The height is ~h=-3+4(1)=1~.");
ask("Eliminate the parameter","A point follows ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~, where ~A(-2,2,1)~ and ~\\mathbf u=\\mathbf i+2\\mathbf k~. Write the line as ~y=2~ and ~z=2x+c~. Find c.",
  match,start(2,3,0),5,"Write s in terms of x.",
  "Since ~x=-2+s~, use ~s=x+2~.",
  "Then ~z=1+2(x+2)=2x+5~, so ~c=5~.");
ask("Recover a fractional step","A line through ~A(1,2,3)~ has equation ~\\mathbf r=\\overrightarrow{OA}+s(4\\mathbf i-6\\mathbf j+2\\mathbf k)~. Which parameter gives ~P(-1,5,2)~?",
  match,start(5,2,0),"-1/2","A point may be reached in a fraction of a step.",
  "The x equation ~1+4s=-1~ gives ~s=-1/2~.",
  "Then ~y=2-6(-1/2)=5~ and ~z=3+2(-1/2)=2~ confirm the value.");

section("Tell equal lines from parallel lines",undefined,11,[11,12,14,15],
  "Write the lines as ~L:\\mathbf r=\\mathbf a+s\\mathbf u~ and ~M:\\mathbf r=\\mathbf b+t\\mathbf v~. Each parameter varies independently over all real numbers. If ~\\mathbf u\\times\\mathbf v=\\mathbf0~, the directions are parallel. Test one point of M on L. One shared point now gives coincident lines. If the test fails, the lines are parallel and distinct.",
  ["Change the starting point","A line goes from ~A(1,2,0)~ along ~\\mathbf u=\\mathbf i+\\mathbf j-\\mathbf k~. Another goes from ~B(4,5,-3)~ along ~-2\\mathbf u~. The directions are proportional and ~\\overrightarrow{AB}=3\\mathbf u~, so they describe the same line."]);
ask("Test the two starting points","Let ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ and ~M:\\mathbf r=\\overrightarrow{OB}+2t\\mathbf u~, where ~A(1,0,-1)~, ~B(-1,-4,-2)~ and ~\\mathbf u=\\mathbf i+2\\mathbf j+\\mathbf k~. Classify L and M.",
  overlap,start(3,4,0),"Parallel and distinct","Use the first two coordinates to locate the candidate point on L.",
  "The directions are parallel. The x-coordinate of B requires ~s=-2~, which gives the required y-coordinate −4.",
  "But the corresponding z-coordinate is ~-1-2=-3~, so B is off L. The lines are parallel and distinct.",
  ["Coincident","Intersecting once","Parallel and distinct","Skew"]);
ask("Remove the offset","Lines run from ~A(1,0,-1)~ and ~B(-1,-4,h)~ with directions ~\\mathbf u=\\mathbf i+2\\mathbf j+\\mathbf k~ and ~-2\\mathbf u~ respectively. Find h for coincident lines.",
  overlap,start(9,5,1),-3,"Express the displacement from A to B as a multiple of u.",
  "The first two components −2 and −4 fix the multiple as −2.",
  "The final component must also be −2, so ~h-(-1)=-2~ and ~h=-3~.");
ask("Read the signed multiplier","Two direction vectors are ~\\mathbf u=2\\mathbf i-3\\mathbf j+\\mathbf k~ and ~\\mathbf v=-6\\mathbf i+9\\mathbf j-3\\mathbf k~. Find the number m such that ~\\mathbf v=m\\mathbf u~.",
  overlap,start(10,3,1),-3,"Use one non-zero entry and verify the other two.",
  "Dividing the first components gives ~m=-6/2=-3~.",
  "The second and third components are ~(-3)(-3)=9~ and ~(-3)1=-3~, confirming the same multiplier.");
ask("Match two descriptions","The same line is written ~\\mathbf r=\\mathbf a+s\\mathbf u~ and ~\\mathbf r=(\\mathbf a-2\\mathbf u)-2t\\mathbf u~, where u is non-zero. When ~s=4~, find t at the same point.",
  overlap,start(3,3,1),-3,"Compare coefficients of the common direction.",
  "After cancelling a, the condition is ~s=-2-2t~.",
  "Putting ~s=4~ gives ~-2t=6~, so ~t=-3~.");
ask("Decide what a cross product proves","Two lines have non-zero directions u and v. Given only ~\\mathbf u\\times\\mathbf v=\\mathbf0~, what can you conclude?",
  overlap,start(10,0,0),"The lines are parallel or coincident","Separate information about direction from information about position.",
  "The zero vector product means that one direction is a non-zero multiple of the other.",
  "A test of a starting point is still needed to distinguish one line from two parallel lines.",
  ["The lines meet once","The lines are parallel or coincident","The lines are skew","The lines coincide"]);

section("Solve for a meeting point",undefined,10,[16,17,19],
  "For non-parallel lines set ~\\mathbf a+s\\mathbf u=\\mathbf b+t\\mathbf v~. The parameters need not be equal. Use two independent coordinate equations to solve for s and t. Check the unused equation, then give the position of the point. A pair of parameters alone does not specify the answer if coordinates are requested.",
  ["Two clocks on two lines","Let ~L:\\mathbf r=\\mathbf i+s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=4\\mathbf i+t(3\\mathbf j)~. Matching x gives ~1+s=4~, so ~s=3~. Then ~s=3t~ gives ~t=1~. Both z-coordinates are zero, so the lines meet at ~(4,3,0)~."]);
ask("Set two independent controls","Use ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ and ~M:\\mathbf r=\\overrightarrow{OB}+t\\mathbf v~ with ~A(1,-1,0)~, ~B(3,3,1)~, ~\\mathbf u=\\mathbf i+\\mathbf j+\\mathbf k~ and ~\\mathbf v=2\\mathbf j-\\mathbf k~. Find s and t in that order at the intersection.",
  meet,start(4,4,0),[2,-1],"The x-coordinate on M is fixed.",
  "Equating x gives ~1+s=3~, so ~s=2~. Equating y gives ~-1+2=3+2t~, so ~t=-1~.",
  "The z-coordinates are ~s=2~ and ~1-t=2~. All three equations hold.","ordered");
ask("Report the point in space","For ~L:\\mathbf r=\\mathbf i-\\mathbf j+s(\\mathbf i+\\mathbf j+\\mathbf k)~ and ~M:\\mathbf r=3\\mathbf i+3\\mathbf j+\\mathbf k+t(2\\mathbf j-\\mathbf k)~, enter the intersection coordinates in order.",
  meet,start(3,5,0),[3,1,2],"Find the position on L where x equals 3.",
  "We need ~s=2~, giving ~x=3, y=1, z=2~.",
  "Putting ~t=-1~ into M gives the same point ~(3,1,2)~.","ordered");
ask("Use a fraction on each line","Take ~L:\\mathbf r=2\\mathbf k+s(2\\mathbf i+4\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+2\\mathbf j+6t\\mathbf k~. Enter s then t at the crossing.",
  meet,start(4,3,0),["1/2","1/3"],"The first line has fixed z. The second has fixed x and y.",
  "The equality ~2s=1~ gives ~s=1/2~, and ~4s=2~ then holds.",
  "The z equation ~2=6t~ gives ~t=1/3~. Both points are ~(1,2,2)~.","ordered");
ask("Find two independent equations","Consider ~L:\\mathbf r=s(\\mathbf i+2\\mathbf j+\\mathbf k)~ and ~M:\\mathbf r=3\\mathbf k+t(\\mathbf i+2\\mathbf j)~. The x and y equations reduce to the same condition. Find the x-coordinate of the intersection.",
  meet,start(3,6,1),3,"Use z to obtain the missing equation.",
  "The equations ~s=t~ and ~2s=2t~ provide one condition. Equating z gives ~s=3~.",
  "Hence ~t=3~ and the intersection is ~(3,6,3)~, with x-coordinate 3.");
ask("Separate a meeting from a collision","Two drones pass through the same spatial point along distinct intersecting straight tracks. Each parameter measures seconds since the same start. The first reaches the intersection at 2 and the second at 5. How many seconds separate their visits?",
  meet,start(10,5,1),3,"Coordinates describe the crossing. Times decide whether the visits coincide.",
  "There is only one intersection, and the two visit times differ.",
  "The time difference is ~5-2=3~ seconds. The drones do not collide there.");

section("Check a crossing that only appears real",undefined,12,[21,22,24,26],
  "Skew lines have non-parallel directions and no common point. A view from above suppresses z and can suggest a false crossing. If matching x and y fixes a unique candidate pair, unequal heights reject that pair and prove there is no intersection. A gap measured vertically there may exceed the shortest distance.",
  ["Look above the drawing","For ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf i+4\\mathbf k+t\\mathbf j~, matching x and y requires ~s=2, t=0~. The heights are 0 and 4. Since the directions are perpendicular, these lines are skew."]);
ask("Measure the missed height","The lines are ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ and ~M:\\mathbf r=\\overrightarrow{OB}+t\\mathbf v~ with ~A(1,-1,0)~, ~B(3,3,2)~, ~\\mathbf u=\\mathbf i+\\mathbf j+\\mathbf k~, ~\\mathbf v=2\\mathbf j-\\mathbf k~. Find the absolute difference in z when x and y match.",
  skew,start(9,4,0),1,"Find s from x, then t from y.",
  "We need ~1+s=3~ and ~-1+s=3+2t~, hence ~s=2, t=-1~.",
  "The heights are 2 and ~2-(-1)=3~. The vertical gap is 1.");
ask("Repair a missed intersection","Lines ~L:\\mathbf r=\\mathbf i-\\mathbf j+s(\\mathbf i+\\mathbf j+\\mathbf k)~ and ~M:\\mathbf r=3\\mathbf i+3\\mathbf j+h\\mathbf k+t(2\\mathbf j-\\mathbf k)~ intersect. Find h.",
  skew,start(9,2,0),1,"The unknown starting height does not affect x or y.",
  "From the first two coordinates, ~s=2~ and ~t=-1~.",
  "Match z by ~2=h-t=h+1~, giving ~h=1~.");
ask("Change the slope","Use ~L:\\mathbf r=\\mathbf i-\\mathbf j+s(\\mathbf i+\\mathbf j+\\mathbf k)~ and ~M:\\mathbf r=3\\mathbf i+3\\mathbf j+h\\mathbf k+t(2\\mathbf j+\\mathbf k)~. Find h for a crossing.",
  skew,start(10,3,1),3,"The coefficient of t in the height is now positive.",
  "The x equation gives ~s=2~, and the y equation gives ~1=3+2t~, so ~t=-1~.",
  "The z equation is ~2=h+t=h-1~, hence ~h=3~.");
ask("Prove the classification","For ~L:\\mathbf r=\\mathbf i+s(\\mathbf j+\\mathbf k)~ and ~M:\\mathbf r=2\\mathbf k+t(\\mathbf i+\\mathbf j)~, how are L and M related?",
  skew,start(3,6,1),"Skew","Check proportionality before solving for a common point.",
  "The directions are not multiples. Matching x and y forces ~t=1~ and ~s=t=1~.",
  "The heights are 1 and 2. No common point exists, so the lines are skew.",
  ["Coincident","Skew","Parallel and distinct","Intersecting once"]);
ask("Handle inconsistent coordinates","For ~L:\\mathbf r=s(\\mathbf i+2\\mathbf j)~ and ~M:\\mathbf r=\\mathbf j+t(\\mathbf i+2\\mathbf j+\\mathbf k)~, which relation follows?",
  skew,start(9,3,1),"Skew","The x and y conditions may already contradict each other.",
  "The directions are not proportional. Equality of x gives ~s=t~, but equality of y requires ~2s=1+2t~.",
  "Substitution would give ~0=1~. The lines are skew without needing the third equation.",
  ["They meet at the origin","Parallel and distinct","Coincident","Skew"]);
ask("Measure the gap in another view","Let ~L:\\mathbf r=2\\mathbf i+s(\\mathbf i+\\mathbf k)~ and ~M:\\mathbf r=5\\mathbf j+t(\\mathbf i-\\mathbf k)~. Match x and z. Give the absolute difference in y.",
  skew,start(11,0,1),5,"A side view hides the y-coordinate.",
  "Solve ~2+s=t~ and ~s=-t~ to obtain ~s=-1, t=1~.",
  "The corresponding points are ~(1,0,-1)~ and ~(1,5,-1)~. Their y-coordinates differ by 5.");
ask("Reject an invalid deduction","Someone sets ~s=t~ in two independently parameterised lines and finds no solution. Which conclusion is justified?",
  meet,start(8,5,1),"The lines could still intersect","One step on each line need not represent the same distance.",
  "The failed condition excludes only pairs with equal parameters.",
  "For example, ~\\mathbf r=s\\mathbf i~ and ~\\mathbf r=2\\mathbf i+t\\mathbf j~ meet at ~s=2, t=0~.",
  ["The lines must be skew","The lines must be parallel","The lines could still intersect","Neither equation defines a line"]);

section("Give a complete geometric argument",undefined,7,[28,29,30],
  "Identify a starting point and a direction on each line. Test proportionality first. For parallel directions compare starting positions. Otherwise solve using independent parameters and confirm every coordinate.",
  ["Use the shorter proof","A line through the origin along ~\\mathbf i+\\mathbf k~ has y fixed at 0. A second line through ~(0,1,0)~ along ~2\\mathbf i+2\\mathbf k~ has y fixed at 1. Their directions are proportional, so the lines are parallel and distinct."]);
ask("Exit · step backwards","On ~\\mathbf r=\\overrightarrow{OA}+s\\overrightarrow{AB}~, take ~A(2,1,4)~, ~B(5,-1,3)~. Give the point at ~s=-1~ in coordinate order.",
  travel,start(10,2,0),[-1,3,5],"Take one displacement in the opposite sense.",
  "The vector from A to B is ~3\\mathbf i-2\\mathbf j-\\mathbf k~.",
  "Subtracting this from the position vector of A gives ~(-1,3,5)~.","ordered");
ask("Exit · decide whether two lines coincide","Let ~L:\\mathbf r=2\\mathbf i+s(\\mathbf i+\\mathbf j-\\mathbf k)~ and ~M:\\mathbf r=5\\mathbf i+3\\mathbf j-3\\mathbf k+t(-2\\mathbf i-2\\mathbf j+2\\mathbf k)~. Classify the lines.",
  overlap,start(2,3,1),"Coincident","Compare both the directions and the displacement between the starting points.",
  "The second direction is −2 times the first. The displacement between the starting points equals 3 times the first direction.",
  "The point on L with ~s=3~ starts M. The lines coincide.",
  ["Parallel and distinct","Skew","Coincident","Intersecting once"]);
ask("Exit · restore the missing height","The lines ~L:\\mathbf r=\\mathbf k+s(2\\mathbf i+\\mathbf j+\\mathbf k)~ and ~M:\\mathbf r=4\\mathbf i+h\\mathbf k+t(\\mathbf j-2\\mathbf k)~ meet. Find h.",
  skew,start(3,1,0),7,"Work through the coordinates in x, y, z order.",
  "Matching x gives ~2s=4~ and y gives ~s=t~, hence ~s=t=2~.",
  "The z-coordinates satisfy ~1+2=h-4~, so ~h=7~.");

export const fp1SpaceLinesDeck=assemble(advancedLessons.find(l=>l.id==="fp1SpaceLines")!,groups,cards,{model:skew,seed:start(4,5,0)},{
  hook:"Two tracks seem to cross on a map. Which coordinate would tell you whether one passes above the other?",
  objective:"Construct a line from points, test a proposed position and classify a pair of lines using independent parameters.",
  success:"I can use a shared point to prove coincidence or intersection and give a coordinate contradiction to prove skewness.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Lines in three dimensions",
  homework:"Take A(1, 2, 1) and B(3, 1, 3). Write the line from A using AB as direction. Test whether C(7, −1, 7) lies on it. Find where this line meets the line through D(5, 0, 1) parallel to the z-axis.",
  examples,notes:[
    ["Position","The vector r runs from the origin to a variable point."],
    ["Direction","Any non-zero multiple gives the same line through a fixed point."],
    ["Membership","One parameter must satisfy every coordinate."],
    ["Comparison","Give each line its own parameter."],
    ["Skew","Prove both non-parallel directions and no intersection."]
  ]
});
