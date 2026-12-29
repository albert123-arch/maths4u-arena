import {advancedLessons} from "./public-advanced-lessons";
import type {FP1CommonPerpendicularModel} from "./public-fp1-common-perpendicular-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1CommonPerpendicularModel>();
const axes="fp1AxisFeet",coupled="fp1CoupledFeet",thirds="fp1FractionFeet",whole="fp1CompleteNormal",slide="fp1SlidingFeet";
const start=(...v:number[])=>[...v,0];

section("Put a point on each line",undefined,10,[1,2,4],
  "A common perpendicular is a line that meets each of two lines at right angles. For skew lines it passes through their two nearest points, called the feet. Write ~L:\\mathbf r=\\mathbf a+s\\mathbf u~ and ~M:\\mathbf r=\\mathbf b+t\\mathbf v~. Here r is the position vector from O, a and b specify starting points, and u and v are direction vectors. The real parameters s and t are independent. Let P move on L and Q on M.",
  ["Name the feet clearly","For ~L:\\mathbf r=\\mathbf i+s\\mathbf j~ and ~M:\\mathbf r=2\\mathbf j+3\\mathbf k+t\\mathbf i~, write ~P(1,s,0)~ and ~Q(t,2,3)~. A join perpendicular to both coordinate directions has no x or y change. This gives ~s=2,t=1~. The two feet are ~(1,2,0)~ and ~(1,2,3)~."]);
ask("Read a point from the first line","Point P moves on ~L:\\mathbf r=\\mathbf i+\\mathbf j+\\mathbf k+s\\mathbf i~. Give its coordinates in order for ~s=1~.",
  axes,start(1,1,0),[2,1,1],"Only the coefficient of i varies.",
  "The coordinate form is ~P(1+s,1,1)~.",
  "Substituting ~s=1~ gives ~P(2,1,1)~.","ordered");
ask("Read the second parameter","Point Q moves on ~M:\\mathbf r=3\\mathbf i+4\\mathbf k+t\\mathbf j~. Give its coordinates for ~t=-2~ in order.",
  axes,start(5,1,-2),[3,-2,4],"The parameter t controls the y-coordinate on this line.",
  "The position vector has components ~3,t,4~.",
  "At ~t=-2~, the point is ~Q(3,-2,4)~.","ordered");
ask("Construct the directed join","For ~P(1+s,1,1)~ on a line parallel to the x-axis and ~Q(3,t,4)~ on a line parallel to the y-axis, which vector is ~\\overrightarrow{PQ}~?",
  axes,start(10,-1,2),"(2 − s)i + (t − 1)j + 3k","The destination is Q.",
  "Subtract P from Q. The changes are ~3-(1+s)~, ~t-1~ and ~4-1~.",
  "Hence ~\\overrightarrow{PQ}=(2-s)\\mathbf i+(t-1)\\mathbf j+3\\mathbf k~.",
  ["(s − 2)i + (1 − t)j − 3k","(2 − s)i + (t − 1)j + 3k","(4 + s)i + (1 + t)j + 5k","(2 + s)i + (t − 1)j + 3k"]);
ask("Find the closest pair of parameters","Take ~L:\\mathbf r=\\mathbf i+\\mathbf j+\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=3\\mathbf i+4\\mathbf k+t\\mathbf j~. Give s then t at the feet of the common perpendicular.",
  axes,start(4,0,0),[2,1],"The join must be perpendicular to i and j.",
  "For ~P(1+s,1,1)~ and ~Q(3,t,4)~, zero x and y changes give ~2-s=0~ and ~t-1=0~.",
  "Thus ~s=2,t=1~. The feet ~P(3,1,1)~ and ~Q(3,1,4)~ are joined vertically.","ordered");
ask("Test the resulting length","Two skew lines have nearest points ~P(3,1,1)~ and ~Q(3,1,4)~. What is their shortest distance?",
  axes,start(8,2,1),3,"Compute the magnitude of PQ.",
  "The displacement is ~\\overrightarrow{PQ}=3\\mathbf k~.",
  "The length is ~|3|=3~ units. The full perpendicular continues beyond both points.");

section("Solve the two dot product equations",undefined,10,[6,7,9,10],
  "At the two feet, ~\\overrightarrow{PQ}\\cdot\\mathbf u=0~ and ~\\overrightarrow{PQ}\\cdot\\mathbf v=0~. Substitute ~\\overrightarrow{PQ}=\\mathbf b-\\mathbf a+t\\mathbf v-s\\mathbf u~. Solve both linear equations simultaneously. Check the parameters in their own lines before writing the answer.",
  ["Solve a coupled pair","Let ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=2\\mathbf i-\\mathbf j+t(\\mathbf j+\\mathbf k)~. The join has components ~2-s,-1+t-s,t~. The two equations give ~1+t-2s=0~ and ~-1+2t-s=0~. Thus ~s=t=1~, giving ~P(1,1,0)~ and ~Q(2,0,1)~. The equality of s and t is a result here, never an assumption."]);
ask("Calculate the first test","Let ~L:\\mathbf r=-\\mathbf j+s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=3\\mathbf i+\\mathbf j+2\\mathbf k+t(\\mathbf j+\\mathbf k)~. At ~s=1,t=0~, calculate ~\\overrightarrow{PQ}\\cdot(\\mathbf i+\\mathbf j)~, taking P on L and Q on M.",
  coupled,start(11,1,0),3,"Find both positions, then add the x and y changes.",
  "The positions are ~P(1,0,0)~ and ~Q(3,1,2)~. The join has components 2, 1, 2.",
  "The scalar product is ~2+1=3~, so the join is not yet perpendicular to L.");
ask("Build the second condition","Let P on L have coordinates ~(s,s-1,0)~ and Q on M have coordinates ~(3,1+t,2+t)~. The direction of M is ~\\mathbf j+\\mathbf k~. Which equation makes PQ perpendicular to M?",
  coupled,start(10,0,-2),"4 + 2t − s = 0","Use the y and z changes to compute the dot product.",
  "They are ~1+t-(s-1)=2+t-s~ and ~2+t~.",
  "Their sum is ~4+2t-s~. Setting it equal to zero gives the required relation.",
  ["5 + t − 2s = 0","4 + t − 2s = 0","4 + 2t − s = 0","4 − 2t + s = 0"]);
ask("Show why one condition is insufficient","The two tests for a common perpendicular give scalar products ~5+t-2s~ and ~4+2t-s~. At ~s=3,t=1~, give the two values in order.",
  coupled,start(3,3,1),[0,3],"Substitute into each expression separately.",
  "The first is ~5+1-6=0~.",
  "The second is ~4+2-3=3~. This join is perpendicular only to the first line.","ordered");
ask("Solve simultaneously","Points ~P(s,s-1,0)~ and ~Q(3,1+t,2+t)~ move along directions ~\\mathbf i+\\mathbf j~ and ~\\mathbf j+\\mathbf k~ respectively. Give s then t for a join perpendicular to both.",
  coupled,start(11,1,0),[2,-1],"Set both scalar products equal to zero, even if only one appears perpendicular on screen.",
  "The equations are ~5+t-2s=0~ and ~4+2t-s=0~. From the first, ~t=2s-5~.",
  "Insert this into the second to get ~4+4s-10-s=0~. Thus ~s=2~ and ~t=-1~.","ordered");
ask("Substitute into the correct line","The closest pair on ~L:\\mathbf r=-\\mathbf j+s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=3\\mathbf i+\\mathbf j+2\\mathbf k+t(\\mathbf j+\\mathbf k)~ occurs at ~s=2,t=-1~. Give the coordinates of Q on M.",
  coupled,start(2,2,-1),[3,0,1],"Use t for the second line.",
  "The components of Q are ~3,1+t,2+t~.",
  "At ~t=-1~ they give ~Q(3,0,1)~. The first line gives ~P(2,1,0)~, so PQ is perpendicular to both directions.","ordered");

section("Keep fractional parameters exact",undefined,11,[11,12,14,15],
  "A foot can occur between integer steps. Retain fractions while solving and checking. In the model each click changes the numerator of a fraction with denominator 3. A rounded display helps locate the foot, and the exact equations establish both zero scalar products.",
  ["Use half a step","For ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+t\\mathbf k~, write ~P(s,s,0)~ and ~Q(1,0,t)~. The two products vanish when ~1-2s=0~ and ~t=0~. Hence ~P(1/2,1/2,0)~ and ~Q(1,0,0)~ are the nearest points."]);
ask("Solve in thirds","Take ~L:\\mathbf r=\\mathbf i+s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=3\\mathbf i+2\\mathbf k+t(\\mathbf j+\\mathbf k)~. Give s then t at the nearest points.",
  thirds,start(3,1,-1),["2/3","-2/3"],"Use ~P(1+s,s,0)~ and ~Q(3,t,2+t)~.",
  "The equations are ~2+t-2s=0~ and ~2+2t-s=0~. The first gives ~t=2s-2~.",
  "Substitution gives ~3s=2~, hence ~s=2/3~ and ~t=-2/3~.","ordered");
ask("Find the first fractional foot","On ~L:\\mathbf r=\\mathbf i+s(\\mathbf i+\\mathbf j)~ the nearest point P to another line occurs at ~s=2/3~. Give P in coordinate order.",
  thirds,start(0,2,-2),["5/3","2/3",0],"Separate the starting position from the fractional displacement.",
  "Here ~x=1+s~, ~y=s~ and ~z=0~.",
  "Hence ~P(5/3,2/3,0)~.","ordered");
ask("Find the other fractional foot","On ~M:\\mathbf r=3\\mathbf i+2\\mathbf k+t(\\mathbf j+\\mathbf k)~ the nearest point Q to another line occurs at ~t=-2/3~. Give Q in coordinate order.",
  thirds,start(2,2,-2),[3,"-2/3","4/3"],"Use the sign of t in both changing coordinates.",
  "The x-coordinate stays 3. The y-coordinate equals t.",
  "The height is ~2+t=4/3~, so ~Q(3,-2/3,4/3)~.","ordered");
ask("Compute the squared gap","The feet on skew lines are ~P(5/3,2/3,0)~ and ~Q(3,-2/3,4/3)~. Find the exact squared distance between the lines.",
  thirds,start(3,2,-2),"16/3","Subtract first, then square the three components.",
  "The components of PQ are ~4/3,-4/3,4/3~.",
  "Hence ~PQ^2=3(4/3)^2=16/3~.");
ask("Verify the normal direction","For the join ~\\overrightarrow{PQ}=\\tfrac43(\\mathbf i-\\mathbf j+\\mathbf k)~, calculate its dot products with ~\\mathbf i+\\mathbf j~ and ~\\mathbf j+\\mathbf k~ in that order.",
  thirds,start(3,2,-2),[0,0],"The middle entry cancels a different neighbour in each product.",
  "The first product equals ~4/3-4/3=0~.",
  "The second is ~-4/3+4/3=0~. Both direction tests pass.","ordered");

section("Write the complete perpendicular",undefined,10,[16,17,19],
  "Once the distinct feet P and Q are known, write ~\\mathbf r=\\overrightarrow{OP}+\\lambda\\overrightarrow{PQ}~. The new symbol ~\\lambda~ is a real parameter for this third line. At 0 the point is P and at 1 it is Q. A non-zero multiple of PQ also works as a direction, but the value reaching Q may change.",
  ["Change the scale","For ~P(1,0,2)~ and ~Q(3,-2,4)~, the displacement is ~2\\mathbf i-2\\mathbf j+2\\mathbf k~. The line ~\\mathbf r=\\mathbf i+2\\mathbf k+\\lambda(\\mathbf i-\\mathbf j+\\mathbf k)~ uses half that direction. It reaches P at 0 and Q at 2."]);
ask("Choose the full equation","The two feet are ~P(2,1,0)~ and ~Q(3,0,1)~. Select the common perpendicular, using λ as a real parameter.",
  whole,start(3,0,0),"r = 2i + j + λ(i − j + k)","Check for both a starting point and the required direction.",
  "The vector ~\\overrightarrow{PQ}=\\mathbf i-\\mathbf j+\\mathbf k~ joins the feet.",
  "Use ~\\mathbf r=2\\mathbf i+\\mathbf j+\\lambda(\\mathbf i-\\mathbf j+\\mathbf k)~. At ~\\lambda=0~ it gives P and at ~\\lambda=1~ it gives Q.",
  ["r = λ(i − j + k)","r = 2i + j + λ(i + j + k)","r = 2i + j + λ(i − j + k)","r = 3i + k + λ(i + j)"]);
ask("Find a point beyond the feet","On the common perpendicular ~\\mathbf r=2\\mathbf i+\\mathbf j+\\lambda(\\mathbf i-\\mathbf j+\\mathbf k)~, give the coordinates at ~\\lambda=3~ in order.",
  whole,start(2,3,0),[5,-2,3],"The entire line extends past the shortest segment.",
  "The components are ~2+\\lambda,1-\\lambda,\\lambda~.",
  "Substitution gives ~X(5,-2,3)~.","ordered");
ask("Reverse the parameter","Write the same line as ~\\mathbf r=2\\mathbf i+\\mathbf j+\\lambda(-\\mathbf i+\\mathbf j-\\mathbf k)~. Find λ at ~Q(3,0,1)~.",
  whole,start(4,1,1),-1,"The parameter may be negative when a direction is reversed.",
  "The x-coordinate gives ~2-\\lambda=3~, so ~\\lambda=-1~.",
  "The y and z values become 0 and 1, confirming Q.");
ask("Rescale the direction","The common perpendicular through ~P(2,1,0)~ is written ~\\mathbf r=\\overrightarrow{OP}+\\lambda(2\\mathbf i-2\\mathbf j+2\\mathbf k)~. Find λ at ~Q(3,0,1)~.",
  whole,start(3,1,0),"1/2","Compare the chosen direction with PQ.",
  "The direction in the equation is twice ~\\overrightarrow{PQ}=\\mathbf i-\\mathbf j+\\mathbf k~.",
  "To reach Q one needs ~2\\lambda=1~, so ~\\lambda=1/2~.");
ask("Check that the proposed line meets a given line","The line ~N:\\mathbf r=2\\mathbf i+\\mathbf j+\\lambda(\\mathbf i-\\mathbf j+\\mathbf k)~ meets ~M:\\mathbf r=3\\mathbf i+\\mathbf j+2\\mathbf k+t(\\mathbf j+\\mathbf k)~. Give λ then t at their meeting.",
  whole,start(1,1,0),[1,-1],"Match x on N and M, then compare y.",
  "The equation ~2+\\lambda=3~ gives ~\\lambda=1~. Then ~1-\\lambda=1+t~ gives ~t=-1~.",
  "The z-coordinates are ~\\lambda=1~ and ~2+t=1~, so the common point is ~Q(3,0,1)~.","ordered");

section("Test existence and uniqueness",undefined,12,[21,22,24,26],
  "Two skew lines have a unique shortest join. For distinct parallel lines, sliding a perpendicular join along their common direction gives infinitely many shortest joins. If non-parallel lines intersect at R, the shortest length is zero. The normal line through R can still be drawn using the cross product of their directions. The zero displacement between coincident feet cannot serve as its direction.",
  ["Slide parallel feet","Take ~L:\\mathbf r=s\\mathbf k~ and ~M:\\mathbf r=3\\mathbf i+4\\mathbf j+t\\mathbf k~. Any choice ~s=t~ gives a join with components 3, 4, 0. It is perpendicular to both with length 5. The nearest pair is not unique."]);
ask("Slide two points together","Take ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf j+3\\mathbf k+t\\mathbf i~. Find the squared length of the join when ~s=t=2~.",
  slide,start(0,2,0),8,"Moving both points by the same displacement leaves their difference unchanged.",
  "The two points are ~(2,0,1)~ and ~(2,2,3)~.",
  "Their difference has components 0, 2, 2. Its squared length is ~0+4+4=8~.");
ask("Count the shortest joins","The distinct lines ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf j+3\\mathbf k+t\\mathbf i~ are parallel. How many shortest segments join them?",
  slide,start(11,-1,0),"Infinitely many","Compare points with equal x-coordinates.",
  "The squared length of a join is ~(t-s)^2+8~.",
  "It has its minimum whenever ~s=t~. Every real s gives a distinct shortest segment.",
  ["None","One","Two","Infinitely many"]);
ask("Turn the second line","Keep ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and change the second line to ~M:\\mathbf r=2\\mathbf j+3\\mathbf k+t\\mathbf j~. Find s and t in order at the closest pair.",
  slide,start(10,2,1),[0,-2],"Both horizontal components of the join must be zero.",
  "The components of PQ are ~-s,2+t,2~.",
  "Thus ~s=0~ and ~t=-2~. The unique shortest join has length 2.","ordered");
ask("Reject a line through the wrong point","The two required feet are ~P(2,1,0)~ and ~Q(3,0,1)~. A proposed common perpendicular is ~\\mathbf r=\\lambda(\\mathbf i-\\mathbf j+\\mathbf k)~. What is wrong?",
  whole,start(3,2,0),"It misses both feet","Check the z-coordinate first for each proposed foot.",
  "The direction agrees with PQ. But to have z equal to zero this proposed line must be at the origin, so it misses P.",
  "At z equal to 1 it gives ~(1,-1,1)~, so it also misses Q. A direction alone does not locate a line.",
  ["Its direction is zero","It misses both feet","It passes through P but misses Q","It has the wrong direction"]);
ask("Handle coincident feet","The lines ~L:\\mathbf r=\\mathbf k+s\\mathbf i~ and ~M:\\mathbf r=\\mathbf k+t\\mathbf j~ intersect at ~R(0,0,1)~. Give the components of the unit direction with positive z for a line through R perpendicular to both.",
  axes,start(5,2,1),[0,0,1],"Use the cross product of the directions because the two nearest points coincide.",
  "A vector perpendicular to both ~\\mathbf i~ and ~\\mathbf j~ lies along the z-axis.",
  "Choose ~\\mathbf k~. The full line is ~\\mathbf r=\\mathbf k+\\lambda\\mathbf k~.","ordered");
ask("Find the shortest squared length algebraically","The squared gap of a variable join is ~D^2=3+(s-2)^2+(t+1)^2+(s-t-3)^2~. Enter the minimum value of ~D^2~.",
  coupled,start(4,2,-1),3,"Can the three non-negative squares vanish together?",
  "Taking ~s=2~ and ~t=-1~ makes the first two vanish. It also gives ~s-t-3=0~.",
  "The remaining value 3 is attainable and no smaller value is possible.");
ask("Verify perpendicularity to both directions","A line through the two candidate feet has direction ~\\mathbf d=\\mathbf i-\\mathbf j+c\\mathbf k~. The original line directions are ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=\\mathbf j+\\mathbf k~. Find c so both tests pass.",
  whole,start(4,0,1),1,"Test the direction against u and v separately.",
  "The first scalar product is ~1-1=0~ for every c.",
  "The second is ~-1+c~, so both vanish precisely at ~c=1~.");

section("Give the feet, line and distance",undefined,7,[28,29,30],
  "Report the two points on the original lines, a complete equation with a new parameter and the exact shortest distance. Check that the perpendicular passes through each foot and is perpendicular to both original directions.",
  ["Check all three outputs","For ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=4\\mathbf i+2\\mathbf k+t\\mathbf j~, the two feet are ~(4,0,0)~ and ~(4,0,2)~. The common perpendicular ~\\mathbf r=4\\mathbf i+\\lambda\\mathbf k~ contains them at 0 and 2. Its direction is perpendicular to both i and j. The distance is 2."]);
ask("Exit · locate the feet","Consider ~L:\\mathbf r=2\\mathbf j+s\\mathbf i~ and ~M:\\mathbf r=5\\mathbf i-\\mathbf k+t\\mathbf j~. P on L and Q on M are the nearest points. Enter the x-coordinate of P and then the y-coordinate of Q.",
  axes,start(1,0,-1),[5,2],"The lines are horizontal at two different heights. Match their x and y coordinates.",
  "Write ~P(s,2,0)~ and ~Q(5,t,-1)~. Perpendicularity requires ~5-s=0~ and ~t-2=0~.",
  "Hence ~P(5,2,0)~ and ~Q(5,2,-1)~. The requested entries are 5 and 2.","ordered");
ask("Exit · write a complete line","The feet are ~P(5,2,0)~ and ~Q(5,2,-1)~ on lines parallel to the x-axis and y-axis respectively. Which equation gives their common perpendicular?",
  whole,start(3,-1,1),"r = 5i + 2j + λk","Keep the shared coordinates fixed and let the height vary.",
  "The joining direction is ~-\\mathbf k~. The opposite direction ~\\mathbf k~ is equally valid.",
  "The line ~\\mathbf r=5\\mathbf i+2\\mathbf j+\\lambda\\mathbf k~ gives P at 0 and Q at −1.",
  ["r = 5i + 2j + λk","r = λk","r = 5i + λj − k","r = 2j + λi"]);
ask("Exit · verify the oblique distance","Lines ~L:\\mathbf r=-\\mathbf j+s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=3\\mathbf i+\\mathbf j+2\\mathbf k+t(\\mathbf j+\\mathbf k)~ have nearest parameters ~s=2,t=-1~. Enter their squared distance.",
  coupled,start(2,2,-1),3,"Use the actual positions on L and M and verify the join.",
  "They give ~P(2,1,0)~ and ~Q(3,0,1)~. The join ~\\mathbf i-\\mathbf j+\\mathbf k~ has zero dot product with both directions.",
  "Its squared length is ~1+1+1=3~. The exact distance is ~\\sqrt3~.");

export const fp1CommonPerpendicularDeck=assemble(advancedLessons.find(l=>l.id==="fp1CommonPerpendicular")!,groups,cards,{model:coupled,seed:start(3,1,0)},{
  hook:"A brace between two skew rails must touch both at right angles. How do you find the two fixing points as well as its direction?",
  objective:"Solve for the two feet, construct the common perpendicular and verify the shortest distance for skew lines.",
  success:"I can use a separate parameter for each line, check both scalar products and distinguish a direction from the complete line through the two feet.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · The common perpendicular",
  homework:"Let L pass through A(1, 0, 1) along i + j and M through B(1, 1, 5) along j + k. Find both nearest points by solving the two scalar equations. Write a complete equation of their common perpendicular. Verify both right angles and the exact distance.",
  examples,notes:[
    ["Points","P belongs to the first line and Q to the second."],
    ["Parameters","Use separate parameters for the two points."],
    ["Conditions","The join has zero scalar product with both directions."],
    ["Equation","Use one foot as the starting point and a non-zero direction."],
    ["Distance","Measure the segment between the feet."]
  ]
});
