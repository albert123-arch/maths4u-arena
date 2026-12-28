import {advancedLessons} from "./public-advanced-lessons";
import type {P3VectorLinesModel} from "./public-p3-vector-lines-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3VectorLinesModel>();
const travel="p3TravelLine",join="p3JoinPoints",test="p3Membership",rename="p3RenameLine",segment="p3LimitSegment";
const start=(...v:number[])=>[...v,0];

section("Read the two fixed vectors",undefined,10,[1,3,5],
  "A straight line has vector equation ~\\mathbf r=\\mathbf a+t\\mathbf d~. Here ~\\mathbf r=\\overrightarrow{OP}~ is the position vector of a moving point P, ~\\mathbf a~ is the position vector of a known point A and ~\\mathbf d~ is a non-zero direction vector. Each real number t gives one point. Start at A and move t times the directed step.",
  ["Read the coordinates","For ~\\mathbf r=(2\\mathbf i-\\mathbf j)+t(3\\mathbf i+2\\mathbf j)~, the coordinates are ~x=2+3t~ and ~y=-1+2t~. At ~t=-2~ they give ~x=-4~ and ~y=-5~. The point is ~(-4,-5)~."]);
ask("Locate the start","For ~\\mathbf r=\\begin{pmatrix}1\\\\-2\\\\3\\end{pmatrix}+t\\begin{pmatrix}2\\\\1\\\\2\\end{pmatrix}~, give the coordinates of the point at ~t=0~ in x, y, z order.",
  travel,start(3,0,2),[1,-2,3],"At zero the entire direction term vanishes.",
  "Putting ~t=0~ gives ~\\mathbf r=\\mathbf i-2\\mathbf j+3\\mathbf k~.",
  "This is the position vector of ~A(1,-2,3)~. The direction is a separate vector.","ordered");
ask("Read the directed step","A line is given by ~x=1+2t~, ~y=-2+t~, ~z=3-2t~. As t increases by 1, give the changes in x, y and z in order.",
  travel,start(4,1,4),[2,1,-2],"Subtract each coordinate at t from its value at ~t+1~.",
  "The x-coordinate increases by 2 and the y-coordinate increases by 1.",
  "The last coordinate decreases by 2. The step is ~2\\mathbf i+\\mathbf j-2\\mathbf k~.","ordered");
ask("Travel backwards","A line passes through ~A(1,-2,3)~ with step ~2\\mathbf i+\\mathbf j+2\\mathbf k~. For ~\\mathbf r=\\overrightarrow{OA}+t\\mathbf d~ with this step ~\\mathbf d~, give the point at ~t=-1~.",
  travel,start(3,0,0),[-1,-3,1],"Use one full step in the opposite direction.",
  "At ~t=-1~ the displacement from A has components ~-2,-1,-2~.",
  "Adding to A gives ~P(1-2,-2-1,3-2)=(-1,-3,1)~.","ordered");
ask("A fractional parameter","For ~x=1+2t~, ~y=-2+t~, ~z=3+2t~, enter the coordinates when ~t=\\tfrac12~.",
  travel,start(1,0,3),[2,"-3/2",4],"Use the same half-step in all three coordinates.",
  "The values of x and z are ~1+1=2~ and ~3+1=4~.",
  "The middle entry is ~-2+\\tfrac12=-\\tfrac32~. Thus the point is ~\\left(2,-\\tfrac32,4\\right)~.","ordered");
ask("A step has its own length","If ~\\mathbf r=\\mathbf a+t(2\\mathbf i+\\mathbf j-2\\mathbf k)~, find the distance travelled from ~t=0~ to ~t=1.5~ along the line.",
  travel,start(6,1,5),"9/2","The parameter counts steps. Work out the length of one step.",
  "The direction vector has length ~\\sqrt{4+1+4}=3~.",
  "The displacement has magnitude ~1.5\\times3=4.5~ units.");

section("Build an equation from two points",undefined,11,[6,7,9,10],
  "For distinct points A and B take ~\\mathbf a=\\overrightarrow{OA}~ and ~\\mathbf d=\\overrightarrow{AB}=\\overrightarrow{OB}-\\overrightarrow{OA}~. Then ~\\mathbf r=\\mathbf a+t\\mathbf d~ gives A at zero and B at one. You can also start at B, using the step from B to A.",
  ["Build and check","For ~A(2,1,-1)~ and ~B(5,-1,3)~, subtract A from B to get ~\\overrightarrow{AB}=3\\mathbf i-2\\mathbf j+4\\mathbf k~. The equation is ~\\mathbf r=\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}+t\\begin{pmatrix}3\\\\-2\\\\4\\end{pmatrix}~. At ~t=1~ this returns B."]);
ask("Complete the direction column","A line joins ~A(-1,1,2)~ to ~B(3,-1,4)~. In ~\\mathbf r=\\overrightarrow{OA}+t\\mathbf d~, choose ~\\mathbf d~ so that ~t=1~ gives B. Enter its components in order.",
  join,start(2,0,4),[4,-2,2],"Use finish minus start.",
  "The component differences are ~3-(-1)=4~, ~-1-1=-2~ and ~4-2=2~.",
  "Thus ~\\mathbf d=4\\mathbf i-2\\mathbf j+2\\mathbf k~. One step takes A to B.","ordered");
ask("Start from B","For ~A(-1,1,2)~ and ~B(3,-1,4)~, write ~\\mathbf r=\\overrightarrow{OB}+t\\mathbf d~ with A at ~t=1~. Give the components of ~\\mathbf d~.",
  join,start(2,1,4),[-4,2,-2],"The required step is from B back to A.",
  "Subtract B from A to obtain ~-1-3=-4~, ~1-(-1)=2~ and ~2-4=-2~.",
  "Hence ~\\mathbf d=-4\\mathbf i+2\\mathbf j-2\\mathbf k~. Both orientations trace the same line.","ordered");
ask("Compare the two starts","For ~\\mathbf r=\\overrightarrow{OA}+t\\overrightarrow{AB}~, what value of t gives the midpoint of distinct points A and B?",
  join,start(2,0,3),"1/2","The midpoint requires half of the full displacement.",
  "The midpoint position is ~\\tfrac12(\\overrightarrow{OA}+\\overrightarrow{OB})~.",
  "Rewriting it as ~\\overrightarrow{OA}+\\tfrac12\\overrightarrow{AB}~ shows that ~t=\\tfrac12~.");
ask("Fill both gaps","The line through ~A(2,-3,1)~ and ~B(5,1,-1)~ is written as ~\\mathbf r=\\begin{pmatrix}2\\\\p\\\\1\\end{pmatrix}+t\\begin{pmatrix}q\\\\4\\\\-2\\end{pmatrix}~ with A at zero and B at one. Give p then q.",
  join,start(0,0,2),[-3,3],"Read the fixed point first, then compute the x displacement.",
  "The y-coordinate of A is ~-3~, so ~p=-3~.",
  "At ~t=1~, the x-coordinate is ~2+q=5~, hence ~q=3~.","ordered");
ask("Two parameter values apart","The point on ~\\mathbf r=\\mathbf a+t\\mathbf d~ is ~P(1,4,-2)~ at ~t=2~ and ~Q(7,-2,1)~ at ~t=5~. Give the components of ~\\mathbf d~.",
  join,start(1,0,5),[2,-2,1],"The displacement covers three equal parameter steps.",
  "Subtract the two vector equations to get ~3\\mathbf d=\\overrightarrow{PQ}=6\\mathbf i-6\\mathbf j+3\\mathbf k~.",
  "Divide all entries by 3 to obtain ~\\mathbf d=2\\mathbf i-2\\mathbf j+\\mathbf k~.","ordered");

section("Test a proposed point",undefined,10,[11,12,14,15],
  "A point belongs to a line only when one value of the parameter gives every coordinate. Use a non-zero direction component to find the parameter. Check each remaining coordinate. A zero component means that coordinate must stay fixed.",
  ["Check all three entries","Test ~P(5,2,1)~ on ~x=1+2t~, ~y=2~, ~z=3-t~. The first equation gives ~t=2~. The constant coordinate matches and ~3-2=1~. Hence P lies on the line."]);
ask("Find one common parameter","The line has ~x=2+2t~, ~y=1~ and ~z=-1-t~. Find the value of t giving ~Q(5,1,-2.5)~.",
  test,start(6,0,5),"3/2","Start with the equation containing x and check the one containing z.",
  "Solving ~2+2t=5~ gives ~t=1.5~.",
  "The y-coordinate is 1 and ~-1-1.5=-2.5~. The same parameter gives Q.");
ask("A fixed coordinate fails","For ~x=2+2t~, ~y=1~, ~z=-1-t~, the point ~Q(5,3,-2.5)~ fails one coordinate check at ~t=1.5~. Which coordinate fails?",
  test,start(6,1,5),"The y-coordinate","One direction component is zero.",
  "The given parameter gives ~x=5~ and ~z=-2.5~.",
  "Every point of the line has ~y=1~. The proposed value 3 fails this condition.",["The x-coordinate","The y-coordinate","The z-coordinate"]);
ask("Repair the point","Find k so that ~P(0,1,k)~ lies on ~x=2+2t~, ~y=1~, ~z=-1-t~.",
  test,start(0,0,0),0,"The fixed coordinate is already correct. Use x to determine t.",
  "From ~0=2+2t~ we have ~t=-1~.",
  "Then ~k=-1-(-1)=0~.");
ask("Two matches can mislead","A line has ~x=3+t~, ~y=4-2t~, ~z=1+3t~. For ~P(5,0,4)~, give the parameter from x and then the parameter from z.",
  test,start(5,1,3),[2,1],"Solve the x and z equations separately before comparing.",
  "The x equation gives ~t=5-3=2~, which also gives ~y=0~.",
  "The z equation gives ~t=\\tfrac{4-1}{3}=1~. As the parameters disagree, P is off the line.","ordered");
ask("Fix a direction component","For ~\\mathbf r=\\begin{pmatrix}-1\\\\2\\\\4\\end{pmatrix}+t\\begin{pmatrix}3\\\\k\\\\-2\\end{pmatrix}~, find k if the line passes through ~P(5,10,0)~.",
  test,start(6,0,6),4,"Use a coordinate that contains no k to determine the parameter.",
  "The x equation gives ~-1+3t=5~, so ~t=2~. This also gives ~4-2t=0~.",
  "The y equation becomes ~2+2k=10~, giving ~k=4~.");

section("Recognise the same line",undefined,9,[16,18,20],
  "Any point of a line can serve as a starting point. Multiplying a non-zero direction by any non-zero number changes the size or sense of a step. To prove two equations give the same whole line, check both a shared point and proportional directions, with unrestricted real parameters.",
  ["Relate the parameters","Let ~\\mathbf r=\\mathbf a+t\\mathbf d~. A second equation is ~\\mathbf r=(\\mathbf a+3\\mathbf d)+u(2\\mathbf d)~. Collecting the terms in ~\\mathbf d~ gives ~t=3+2u~. Every real t is possible because ~u=\\tfrac{t-3}2~."]);
ask("Find the second start","Write ~\\mathbf r=\\overrightarrow{OA}+t\\mathbf d~ with ~A(1,0,2)~ and ~\\mathbf d=\\mathbf i+2\\mathbf j-2\\mathbf k~. Give the coordinates of ~B~ at ~t=1~.",
  rename,start(4,0,4),[2,2,0],"Add one copy of the direction to A.",
  "The position is ~\\overrightarrow{OB}=\\overrightarrow{OA}+\\mathbf d~.",
  "Add corresponding entries to give ~B(1+1,0+2,2-2)=(2,2,0)~.","ordered");
ask("A reversed double step","A line has direction ~\\mathbf d=\\mathbf i+2\\mathbf j-2\\mathbf k~. Give the components of the new direction ~-2\\mathbf d~.",
  rename,start(3,1,4),[-2,-4,4],"Multiply all entries by the negative scalar.",
  "The i and j coefficients become ~-2~ and ~-4~.",
  "The k coefficient becomes ~(-2)(-2)=4~. This step is twice as long and points the opposite way.","ordered");
ask("Convert the parameter","Let ~\\mathbf r=\\mathbf a+t\\mathbf d=(\\mathbf a+\\mathbf d)-2u\\mathbf d~ with non-zero ~\\mathbf d~. What value of t corresponds to ~u=1.5~?",
  rename,start(3,1,5),-2,"Collect both multiples of the same direction vector.",
  "The second expression is ~\\mathbf a+(1-2u)\\mathbf d~, so ~t=1-2u~.",
  "At ~u=1.5~, ~t=1-3=-2~.");
ask("Return to the old start","If the parameters on the same line satisfy ~t=1-2u~, what value of u produces the point with ~t=0~?",
  rename,start(4,1,3),"1/2","Set the old parameter equal to zero.",
  "The required equation is ~1-2u=0~.",
  "Hence ~u=\\tfrac12~, so half the new step returns to the original start.");
ask("Which evidence is enough?","Two straight lines have non-zero proportional directions. Which extra fact proves that they are the same line?",
  rename,start(4,1,2),"They share a point","Picture a parallel line moved sideways.",
  "Proportional directions give the same family of displacements from any common starting point.",
  "A shared point supplies that start. From it, every point reached on either line also belongs to the other.",["The direction vectors have equal lengths","They share a point","Both have points with x-coordinate zero"]);

section("Limit the travel",undefined,13,[21,23,25,27],
  "The parameter interval determines the part of the line that is traced. For distinct points A and B the equation ~\\mathbf r=\\overrightarrow{OA}+t\\overrightarrow{AB}~ with ~0\\le t\\le1~ gives the closed segment AB. With a rescaled direction, find the parameter at each endpoint again.",
  ["Reverse the direction","Suppose ~\\mathbf r=\\overrightarrow{OB}-3s\\overrightarrow{AB}~. B occurs at ~s=0~ and A at ~s=\\tfrac13~ because one negative copy of ~\\overrightarrow{AB}~ reaches A. The segment uses ~0\\le s\\le\\tfrac13~."]);
ask("Find the closed segment","For ~\\mathbf r=\\overrightarrow{OA}+t\\overrightarrow{AB}~ with A and B distinct, enter the lower then upper parameter bound giving exactly the closed segment AB.",
  segment,start(3,0,3),[0,1],"Which parameter starts at A and which completes one step to B?",
  "The displacement from A is zero at ~t=0~. At ~t=1~ the displacement is exactly ~\\overrightarrow{AB}~.",
  "Every intermediate parameter lies between these endpoints. Include both bounds 0 and 1.","ordered");
ask("Beyond the endpoint","For ~A(2,-1,0)~ and ~B(4,3,2)~, use ~\\mathbf r=\\overrightarrow{OA}+t\\overrightarrow{AB}~. Give the point when ~t=1.5~.",
  segment,start(3,0,5),[5,5,3],"Continue half a step past B.",
  "The full step is ~2\\mathbf i+4\\mathbf j+2\\mathbf k~. Scaling by 1.5 gives ~3\\mathbf i+6\\mathbf j+3\\mathbf k~.",
  "Add this to the position of A to get ~(5,5,3)~. The point is on the line beyond B.","ordered");
ask("Halve the step","For ~\\mathbf r=\\overrightarrow{OA}+\\tfrac12t\\overrightarrow{AB}~ with A and B distinct, what value of t reaches B?",
  segment,start(5,1,6),2,"Compare the actual displacement with the whole vector from A to B.",
  "To reach B the coefficient of ~\\overrightarrow{AB}~ must be 1.",
  "Solve ~\\tfrac12t=1~ to get ~t=2~. The segment now needs twice the parameter span.");
ask("Common line or segment?","On ~\\mathbf r=\\overrightarrow{OA}+t\\overrightarrow{AB}~, let A and B be distinct and ~t=-0.5~. Where is the point?",
  segment,start(3,0,1),"Beyond A, away from B","A negative parameter reverses the direction of travel.",
  "The displacement is ~-\\tfrac12\\overrightarrow{AB}~ from A.",
  "The point is on the line outside the segment, on the side of A opposite B.",["Inside the segment","Beyond B, away from A","Beyond A, away from B"]);
ask("Find the parameter interval","On ~x=3+2t~, ~y=5-t~, ~z=1+3t~, the endpoints of a segment are ~P(1,6,-2)~ and ~Q(9,2,10)~. Give the lower and upper bounds of t.",
  segment,start(3,1,4),[-1,3],"Solve for t at each endpoint, then verify the other coordinates.",
  "For P the x-coordinate gives ~t=-1~. This gives ~y=6~ and ~z=-2~.",
  "For Q we obtain ~t=3~, giving ~y=2~ and ~z=10~. The closed interval is ~-1\\le t\\le3~.","ordered");
ask("A ray with a new origin","A ray begins at the point with ~t=2~ on ~\\mathbf r=\\mathbf a+t\\mathbf d~ and extends in the direction ~-\\mathbf d~. Which parameter values describe the whole ray?",
  segment,start(2,1,6),"All t at most 2","The direction of increasing t is the original non-zero vector ~\\mathbf d~.",
  "Moving in the opposite direction decreases t from 2.",
  "Include the start and all smaller values, so ~t\\le2~.",["All t at least 2","All t at most 2","Only t from 0 to 2"]);
ask("Distance along a segment","Two points on ~\\mathbf r=\\mathbf a+t(\\mathbf i+2\\mathbf j+2\\mathbf k)~ correspond to ~t=-1~ and ~t=2.5~. Find their distance apart.",
  segment,start(2,0,6),"21/2","Multiply the absolute parameter change by the length of the step.",
  "The change in t is ~2.5-(-1)=3.5~. The step length is ~\\sqrt{1+4+4}=3~.",
  "The distance is ~3.5\\times3=10.5~ units.");

section("Exit check",undefined,7,[28,29,30],
  "Choose a known point, choose a non-zero step and state which parameter values are allowed. Verify any proposed point in all three coordinates and check both endpoints of a restricted line.",
  ["Verify a segment","On ~\\mathbf r=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}+t\\begin{pmatrix}2\\\\0\\\\-1\\end{pmatrix}~, the interval ~-1\\le t\\le2~ runs from ~(-1,2,4)~ to ~(5,2,1)~. The y-coordinate stays equal to 2."]);
ask("Exit · choose a direction","A line through ~P(3,4,-2)~ and ~Q(-1,6,4)~ is written as ~\\mathbf r=\\overrightarrow{OP}+t\\mathbf d~. If Q occurs at ~t=2~, give the components of ~\\mathbf d~.",
  join,start(0,1,3),[-2,1,3],"Two equal steps make the displacement from P to Q.",
  "The displacement ~\\overrightarrow{PQ}~ has components ~-4,2,6~.",
  "Divide by 2 to get ~\\mathbf d=-2\\mathbf i+\\mathbf j+3\\mathbf k~.","ordered");
ask("Exit · test every coordinate","For ~x=5-2t~, ~y=1+3t~, ~z=-4~, find k if ~P(-1,k,-4)~ is on the line.",
  test,start(6,0,4),10,"The fixed z-coordinate is correct. Use x before evaluating y.",
  "Solving ~-1=5-2t~ gives ~t=3~.",
  "The middle coordinate is ~k=1+3(3)=10~.");
ask("Exit · reverse the parameter","For distinct A and B, ~\\mathbf r=\\overrightarrow{OA}+(2-4u)\\overrightarrow{AB}~. Give the lower then upper u bound tracing exactly the closed segment AB.",
  rename,start(3,1,3),["1/4","1/2"],"Find the parameter at each endpoint and put the smaller one first.",
  "At B solve ~2-4u=1~ to get ~u=\\tfrac14~. At A solve ~2-4u=0~ to get ~u=\\tfrac12~.",
  "The coefficient decreases from one to zero as u increases. Thus ~\\tfrac14\\le u\\le\\tfrac12~.","ordered");

export const p3VectorLinesDeck=assemble(advancedLessons.find(l=>l.id==="p3VectorLines")!,groups,cards,{model:segment,seed:start(3,0,5)},{
  hook:"A point is beyond the end of a segment. Halve the step while keeping the same parameter. Why is the new point now inside the segment?",
  objective:"Build and interpret a straight-line equation, test whether a point lies on it and restrict the parameter for a segment or ray.",
  success:"I can explain the position and direction columns, check a point with a single parameter and recover endpoint bounds after changing the step.",
  codes:"9709 P3 · 3.7 Vectors · Vector equations of straight lines",
  homework:"Write an equation through ~A(-1,2,4)~ and ~B(3,0,6)~ with A at zero and B at one. Decide whether ~P(5,-1,7)~ lies on the line and on the segment. Use twice the direction vector and find the new bounds for AB.",
  examples,notes:[
    ["Position","At parameter zero you are at the stated starting point."],
    ["Direction","A unit increase in the parameter adds one full step vector."],
    ["Membership","One parameter must give every coordinate."],
    ["Same line","Check proportional directions and a common point."],
    ["Endpoints","Recalculate bounds whenever the step changes."]
  ]
});
