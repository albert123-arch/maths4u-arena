import {advancedLessons} from "./public-advanced-lessons";
import type {FP1MixedVectorsModel} from "./public-fp1-mixed-vector-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1MixedVectorsModel>();
const panel="fp1SurveyPanel",three="fp1ThreeSheets",beam="fp1InspectionBeam",brace="fp1BridgeStrut",rails="fp1RailFamily";
const start=(...v:number[])=>[...v,0];

section("Survey a panel and a sensor",undefined,10,[1,2,4],
  "Read each request before choosing a formula. A triangle gives two sides from a common vertex. Their vector product gives both an oriented normal and twice the area in magnitude. Keep the original scale for area. For the plane equation you may simplify the normal, provided you compute the constant with that same normal.",
  ["Use a normal twice","For ~A(0,1,0), B(2,1,0), C(0,3,2)~, the product of AB and AC is ~-4\\mathbf j+4\\mathbf k~. The triangle area is ~2\\sqrt2~. Use the simpler normal ~-\\mathbf j+\\mathbf k~ with A to obtain ~-y+z=-1~. Substitution of B and C confirms the plane."]);
ask("Panel · find the full product","A triangular panel has ~A(1,0,0), B(1,2,0), C(3,0,2)~. Give the ordered components of ~\\overrightarrow{AB}\\times\\overrightarrow{AC}~ before simplifying.",
  panel,start(3,0,0),[4,0,-4],"Subtract A from both other vertices.",
  "The sides are ~2\\mathbf j~ and ~2\\mathbf i+2\\mathbf k~.",
  "Their vector product is ~4\\mathbf i-4\\mathbf k~, which is perpendicular to both.","ordered");
ask("Panel · keep the scale for area","A triangular panel has adjacent sides ~2\\mathbf j~ and ~2\\mathbf i+2\\mathbf k~. Give the square of its area.",
  panel,start(4,1,0),8,"The vector product gives twice the triangle area in magnitude.",
  "The product has components 4, 0, −4, so its squared magnitude is 32.",
  "Halving the magnitude divides its square by 4. The requested answer is ~32/4=8~.");
ask("Panel · write its plane","The plane through ~A(1,0,0)~ has a normal ~4\\mathbf i-4\\mathbf k~. It is written ~x-z=d~. Find d.",
  panel,start(2,2,0),1,"The coefficients use one quarter of the supplied normal.",
  "Use normal ~\\mathbf i-\\mathbf k~ in the stated equation.",
  "At A the left side is ~1-0=1~, so the plane is ~x-z=1~.");
ask("Panel · find a sensor foot","A sensor at ~P(3,1,1)~ is projected perpendicularly onto the plane ~x-z=1~. Give the exact coordinates of the foot H.",
  panel,start(4,3,0),["5/2",1,"3/2"],"Move from P along the normal, leaving y fixed.",
  "A point on the normal has coordinates ~(3+t,1,1-t)~. Substitution gives ~2+2t=1~, so ~t=-1/2~.",
  "This gives ~H(5/2,1,3/2)~. The projection is onto the infinite plane and may fall outside the panel.","ordered");
ask("Panel · decide whether the foot lies inside","Let ~A(1,0,0), B(1,2,0), C(3,0,2)~. Express ~\\overrightarrow{AH}=s\\overrightarrow{AB}+t\\overrightarrow{AC}~ for ~H(5/2,1,3/2)~. Enter ~s+t~. A point with non-negative s and t is inside or on this triangle only if their sum is at most 1.",
  panel,start(1,3,0),"5/4","The y-component determines s, and the z-component determines t.",
  "The displacement AH has components ~3/2,1,3/2~. Thus ~2s=1~ and ~2t=3/2~.",
  "The sum is ~1/2+3/4=5/4>1~. The foot belongs to the plane but lies outside the triangular panel.");

section("Cut a shared line with a third plane",undefined,10,[6,7,9,10],
  "Two planes with independent normals meet along a line. Choose a free coordinate and express the others in terms of it. Substitute the entire line into the third equation. A unique parameter, an identity or a contradiction gives three different geometric conclusions.",
  ["One more equation","For ~x-y=1~ and ~z+y=2~, take ~y=s~. Then ~x=1+s~ and ~z=2-s~. A third plane ~x+z=3~ contains this whole line. Replacing it by ~x+z=4~ leaves no common point."]);
ask("Cut · collect the direction","For the common line of ~x+y=2~ and ~y+z=3~, take ~x=s~. Give the components of the direction multiplying s in order.",
  three,start(8,1,0),[1,-1,1],"Obtain y from the first equation and then find z.",
  "Use ~y=2-s~ and ~z=3-(2-s)=1+s~.",
  "The line is ~\\mathbf r=2\\mathbf j+\\mathbf k+s(\\mathbf i-\\mathbf j+\\mathbf k)~. Its direction is 1, −1, 1.","ordered");
ask("Cut · find one common point","Find the ordered coordinates satisfying ~x+y=2~, ~y+z=3~ and ~x+z=2~.",
  three,start(7,2,0),["1/2","3/2","3/2"],"Use x as the free coordinate of the first two planes.",
  "They give ~y=2-x~ and ~z=1+x~. The third equation becomes ~2x+1=2~.",
  "Thus ~x=1/2~, giving ~y=3/2~ and ~z=3/2~. All three sums check.","ordered");
ask("Cut · keep the whole line","Find the constant c for which the plane ~x-z=c~ contains the full intersection of ~x+y=2~ and ~y+z=3~.",
  three,start(2,0,1),-1,"Subtract the two plane equations.",
  "Subtracting the second left side from the first gives ~x-z~.",
  "The matching right side is ~2-3=-1~. Thus ~c=-1~ gives an identity on the common line.");
ask("Cut · recognise a contradiction","What is common to all three planes ~x+y=2~, ~y+z=3~ and ~x-z=1~?",
  three,start(1,1,1),"No point","Compare the third equation with the difference of the first two.",
  "The first two force ~x-z=-1~ throughout their intersection.",
  "The equation ~x-z=1~ can never hold there. The three planes have no common point.",
  ["Exactly one point","An entire line","An entire plane","No point"]);
ask("Cut · check orientation","The line common to ~x+y=2~ and ~y+z=3~ has direction ~\\mathbf i-\\mathbf j+\\mathbf k~. Give the square of the sine of its angle with ~x+z=2~.",
  three,start(9,2,0),"2/3","Compare the line direction with the plane normal by the sine formula.",
  "The normal is ~\\mathbf i+\\mathbf k~. Its scalar product with the direction is 2, and their squared lengths are 2 and 3.",
  "The required value is ~2^2/(2\\times3)=2/3~.");

section("Check the exceptional direction first",undefined,11,[11,12,14,15],
  "In a family of lines, separate the parameter that selects the line from the parameter that moves along it. Calculate the dot product of the direction with the plane normal. If it is zero, check the starting point before drawing conclusions. A non-zero result allows division.",
  ["Do not cancel a possible zero","A line ~\\mathbf r=2\\mathbf i+s(\\mathbf j+p\\mathbf k)~ meets the condition ~z=0~ when ~ps=0~. For a fixed non-zero p only the starting point lies in the plane. At ~p=0~ the entire line belongs to it. The scalar p sets the slope and s locates a point."]);
ask("Beam · test the direction","The line ~\\mathbf r=3\\mathbf k+s(2\\mathbf i-\\mathbf j+p\\mathbf k)~ is compared with ~x+2y+2z=6~. Find the value of p for which its direction is perpendicular to the plane normal.",
  beam,start(6,2,0),0,"Test the direction alone before using the starting point.",
  "The normal is ~\\mathbf i+2\\mathbf j+2\\mathbf k~. The required scalar product is ~2-2+2p=2p~.",
  "This is zero only at ~p=0~.");
ask("Beam · distinguish two starts","How does ~\\mathbf r=4\\mathbf k+s(2\\mathbf i-\\mathbf j)~ relate to ~x+2y+2z=6~?",
  beam,start(6,0,1),"Parallel and disjoint","The parameter terms cancel. Check the remaining constant.",
  "Substitution gives ~2s-2s+8=8~ for the left side.",
  "This never equals 6. The line direction is parallel to the plane and the starting point is outside it.",
  ["Contained","Parallel and disjoint","One point in common","Perpendicular to the plane"]);
ask("Beam · find the crossing","For ~\\mathbf r=4\\mathbf k+s(2\\mathbf i-\\mathbf j+2\\mathbf k)~ and ~x+2y+2z=6~, give the intersection coordinates in order.",
  beam,start(5,2,1),[-1,"1/2",3],"Use the signed height of the starting point.",
  "The equation along the line is ~8+4s=6~, giving ~s=-1/2~.",
  "Substitute into ~x=2s, y=-s, z=4+2s~ to obtain ~(-1,1/2,3)~.","ordered");
ask("Beam · check the angle","A beam runs in direction ~2\\mathbf i-\\mathbf j+2\\mathbf k~. Find the exact sine of its inclination to the plane ~x+2y+2z=6~.",
  beam,start(7,2,0),"4/9","Use sine for a line and a plane.",
  "The normal has components 1, 2, 2. The dot product is ~2-2+4=4~.",
  "Both vectors have length 3. The sine of the inclination is ~4/(3\\times3)=4/9~.");
ask("Beam · restrict the physical path","A beam starts at ~(0,0,4)~ and follows ~\\mathbf r=4\\mathbf k+s(2\\mathbf i-\\mathbf j+p\\mathbf k)~ only for ~s\\ge0~. Which p makes it hit ~x+2y+2z=6~?",
  beam,start(6,-1,1),"Every negative p","Solve for s subject to its stated restriction.",
  "Substituting gives ~8+2ps=6~. If ~p=0~ there is no crossing. Otherwise ~s=-1/p~.",
  "The crossing is in the allowed direction exactly when ~p<0~.",
  ["Every positive p","Only p = 0","Every negative p","Every non-zero p"]);

section("Fit a brace between skew rails",undefined,10,[16,17,19],
  "Let P on the first rail and Q on the second have independent real parameters s and t. The shortest brace must meet both at right angles. Form PQ by subtracting P from Q and solve both dot product equations. A complete answer can require the endpoints, the equation of the extended brace and its length.",
  ["Use a proposed pair","For ~P(1,0,2)~ on a line along ~\\mathbf i+\\mathbf k~ and ~Q(3,2,0)~ on a line along ~\\mathbf j+\\mathbf k~, the join has components 2, 2, −2. Both dot products vanish. Its length is ~2\\sqrt3~. The normal line is ~\\mathbf r=\\mathbf i+2\\mathbf k+\\lambda(\\mathbf i+\\mathbf j-\\mathbf k)~."]);
ask("Brace · find the two parameters","Point P lies on ~L:\\mathbf r=\\mathbf j+s(\\mathbf i+\\mathbf k)~. Point Q lies on ~M:\\mathbf r=2\\mathbf j+4\\mathbf k+t(\\mathbf j+\\mathbf k)~. Give s then t when PQ is perpendicular to both lines.",
  brace,start(1,0,-1),[1,-2],"Write P and Q separately, then compute both scalar products.",
  "The join has components ~-s,1+t,4+t-s~. The dot products give ~4+t-2s=0~ and ~5+2t-s=0~.",
  "From the first ~t=2s-4~. The second gives ~3s-3=0~, so ~s=1,t=-2~.","ordered");
ask("Brace · check both endpoints","A brace joins the nearest points ~P(1,1,1)~ and ~Q(0,0,2)~ on two rails. Give the components of its displacement from P to Q in order.",
  brace,start(3,1,-2),[-1,-1,1],"The orientation from P to Q matters.",
  "The horizontal changes are both ~0-1=-1~.",
  "The height change is ~2-1=1~, giving ~\\overrightarrow{PQ}=-\\mathbf i-\\mathbf j+\\mathbf k~.","ordered");
ask("Brace · test a design","Proposed rail joints are ~P(2,1,2)~ and ~Q(0,0,2)~. The two direction vectors are ~\\mathbf i+\\mathbf k~ and ~\\mathbf j+\\mathbf k~. Enter the dot products of PQ with these directions in order.",
  brace,start(11,2,-2),[-2,-1],"A zero result is needed for each test.",
  "The proposed join has components −2, −1, 0.",
  "Its products are ~-2+0=-2~ and ~-1+0=-1~. The proposed brace is not shortest.","ordered");
ask("Brace · extend the segment","The nearest joints are ~P(1,1,1)~ and ~Q(0,0,2)~. The extended brace has equation ~\\mathbf r=\\overrightarrow{OP}+\\lambda\\overrightarrow{PQ}~. Give the coordinates at ~\\lambda=2~.",
  brace,start(4,1,-2),[-1,-1,3],"The new point is as far beyond Q as P is behind it.",
  "One step is ~-\\mathbf i-\\mathbf j+\\mathbf k~.",
  "Two steps from P give ~(1-2,1-2,1+2)=(-1,-1,3)~.","ordered");
ask("Brace · check by projection","For skew lines through ~A(0,1,0)~ and ~B(0,2,4)~ with directions ~\\mathbf i+\\mathbf k~ and ~\\mathbf j+\\mathbf k~, find the squared shortest distance.",
  brace,start(11,1,-2),3,"Check the answer independently of the exact feet.",
  "A common normal is ~-\\mathbf i-\\mathbf j+\\mathbf k~. Its scalar product with AB is ~0-1+4=3~.",
  "The squared distance is ~3^2/3=3~, matching the squared length between ~(1,1,1)~ and ~(0,0,2)~.");

section("Change the method when the lines become parallel",undefined,12,[21,22,24,26],
  "When a parameter changes a direction, find where the direction product vanishes. For non-parallel lines project a join onto a common normal. For parallel directions calculate a point-to-line distance. A formula simplified by cancelling the parameter cannot establish the value at a zero of that parameter.",
  ["Inspect a family","Take ~L:\\mathbf r=s\\mathbf i~ and ~M:\\mathbf r=2\\mathbf j+\\mathbf k+t(\\mathbf i+p\\mathbf j)~. For non-zero p the y-coordinates can match at ~t=-2/p~ and the minimum gap is 1. At zero the lines are parallel and the distance is ~\\sqrt5~. The nearest points need not remain nearby as p approaches zero."]);
ask("Family · locate parallel directions","Consider ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+2\\mathbf j+2\\mathbf k+t(\\mathbf i+\\mathbf j+p\\mathbf k)~. Which p makes L and M parallel?",
  rails,start(0,1,1),0,"Compare the multipliers required by x and z.",
  "The x and y entries already agree, so a parallel direction must have multiplier 1.",
  "The z entry must therefore be zero. This requires ~p=0~. The heights then differ, so the lines are distinct.");
ask("Family · form the product","For directions ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=\\mathbf i+\\mathbf j-2\\mathbf k~, give the components of ~\\mathbf u\\times\\mathbf v~ in order.",
  rails,start(6,-2,1),[-2,2,0],"Check the order of the two inputs.",
  "The first component is ~1(-2)-0(1)=-2~. The second is ~0(1)-1(-2)=2~.",
  "The third is ~1(1)-1(1)=0~, so the product is ~-2\\mathbf i+2\\mathbf j~.","ordered");
ask("Family · project in the skew case","Let ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+2\\mathbf j+2\\mathbf k+t(\\mathbf i+\\mathbf j-2\\mathbf k)~. Find their exact squared distance.",
  rails,start(8,-2,1),"1/2","Use a simplified non-zero common normal.",
  "Take ~\\mathbf n=\\mathbf i-\\mathbf j~. A starting join has components 1, 2, 2 and dot product −1 with n.",
  "The squared distance is ~(-1)^2/2=1/2~. The non-zero gap proves skewness.");
ask("Family · handle the exceptional case","Find the squared distance between ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+2\\mathbf j+2\\mathbf k+t(\\mathbf i+\\mathbf j)~.",
  rails,start(10,0,1),"9/2","Use the distance from B(1, 2, 2) to L because the directions are parallel.",
  "For the foot on L solve ~1-s+2-s=0~, so ~s=3/2~.",
  "The join to B has components ~-1/2,1/2,2~. Its squared length is ~1/4+1/4+4=9/2~.");
ask("Family · restore a crossing","For ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+\\mathbf j+2\\mathbf k+t(\\mathbf i+\\mathbf j+2\\mathbf k)~, give the coordinates of the intersection.",
  rails,start(3,2,0),[0,0,0],"First match z, which is fixed on L.",
  "Solving ~2+2t=0~ gives ~t=-1~.",
  "Then x and y on M are zero. The parameter ~s=0~ on L gives the same point, the origin.","ordered");
ask("Family · justify a classification for all values","Let ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ and ~M:\\mathbf r=\\mathbf i+2\\mathbf j+2\\mathbf k+t(\\mathbf i+\\mathbf j+p\\mathbf k)~. What is true for every non-zero real p?",
  rails,start(2,3,1),"The lines are skew","Inspect the difference y minus x on each line.",
  "Every point on L has ~y-x=0~, whereas every point on M has ~y-x=1~. Intersection is impossible.",
  "For ~p\\ne0~ the directions are non-parallel, so the lines are skew.",
  ["The lines coincide","The lines are parallel","They meet at the origin","The lines are skew"]);
ask("Family · recover the parameter","A line ~M:\\mathbf r=\\mathbf i+\\mathbf j+2\\mathbf k+t(\\mathbf i+\\mathbf j+p\\mathbf k)~ meets ~L:\\mathbf r=s(\\mathbf i+\\mathbf j)~ at ~s=3~. Find p.",
  rails,start(4,-1,0),-1,"Read the common point from L, then find t on M.",
  "At ~s=3~ the point is ~(3,3,0)~. Comparing x gives ~1+t=3~, so ~t=2~.",
  "The height condition is ~2+2p=0~, hence ~p=-1~.");

section("Audit a spatial solution",undefined,7,[28,29,30],
  "Finish by substituting points into their original equations. Check perpendicularity with both directions, use the full line equation if asked for one and distinguish an angle to a plane from its complement. Reject a zero denominator before using any formula.",
  ["Explain a shortcut","The point ~(2,1,0)~ is on ~x+y=3~. A line from it with direction ~\\mathbf i-\\mathbf j+\\mathbf k~ has zero dot product with the plane normal. Both tests hold, so the line lies entirely in the plane."]);
ask("Exit · project and reflect","A point ~P(3,1,1)~ is reflected in the plane ~x-z=1~. Give the ordered coordinates of its image.",
  panel,start(1,3,1),[2,1,2],"Use the perpendicular foot as the midpoint.",
  "The normal step from P is ~[1-(3-1)]/2=-1/2~, giving foot ~H(5/2,1,3/2)~.",
  "Reflect using twice H minus P in coordinates to obtain ~(2,1,2)~. The midpoint lies in the plane.","ordered");
ask("Exit · choose the full perpendicular","The closest points on two skew rails are ~P(1,1,1)~ and ~Q(0,0,2)~. Which line is the common perpendicular with λ a free real parameter?",
  brace,start(3,1,-2),"r = 2k + λ(i + j − k)","Both feet must be reachable on the chosen line.",
  "The vector from Q to P is ~\\mathbf i+\\mathbf j-\\mathbf k~.",
  "Starting at Q gives ~\\mathbf r=2\\mathbf k+\\lambda(\\mathbf i+\\mathbf j-\\mathbf k)~. At 0 and 1 it passes through Q and P respectively.",
  ["r = λ(i + j − k)","r = 2k + λ(i + j − k)","r = i + j + k + λ(i + j + k)","r = 2k + λ(i − j − k)"]);
ask("Exit · interpret a vanishing coefficient","Consider ~L:\\mathbf r=3\\mathbf k+s(2\\mathbf i-\\mathbf j+p\\mathbf k)~ and ~x+2y+2z=6~. How many values of p make every point of L belong to the plane?",
  beam,start(5,0,0),1,"The question asks for a count of values, not the parameter itself.",
  "Substitution gives ~6+2ps=6~. For this to hold for all real s requires ~p=0~.",
  "Exactly one value works. For any other p only the point at ~s=0~ is shared.");

export const fp1MixedVectorsDeck=assemble(advancedLessons.find(l=>l.id==="fp1MixedVectors")!,groups,cards,{model:brace,seed:start(2,0,-1)},{
  hook:"Can you certify that a sensor projects inside its panel and a brace is as short as possible? Each claim needs a different check.",
  objective:"Combine line equations, normal vectors, areas, inclinations and shortest distances in connected spatial problems.",
  success:"I can choose a method independently, test exceptional cases and verify the final point, equation or length.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Mixed applications",
  homework:"A triangle has corners A(0, 0, 1), B(1, 0, 2) and C(0, 2, 1). Find its plane equation and exact area. Drop a perpendicular from P(2, 1, 1) to this plane. Find the reflected point and verify that the foot is the midpoint.",
  examples,notes:[
    ["Area","Keep the scale of the direction product until the area is measured."],
    ["Plane","A simplified normal and any point on the plane fix its equation."],
    ["Parameter","Test zero coefficients in the original equations."],
    ["Distance","Check for parallel directions before choosing a method."],
    ["Common perpendicular","Verify the position of each foot and both right angles."]
  ]
});
