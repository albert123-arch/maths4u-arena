import {advancedLessons} from "./public-advanced-lessons";
import type {P3LineRelationshipsModel} from "./public-p3-line-relationships-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3LineRelationshipsModel>();
const parallel="p3SharedDirection",meet="p3CommonPoint",skew="p3FalseCross",axes="p3CoordinatePair",box="p3CuboidLines";
const start=(...v:number[])=>[...v,0];

const kinds=["Parallel and distinct","Coincident","Intersecting at one point","Skew"];

section("One line or two?",undefined,10,[1,3,5],
  "A line has a point and a non-zero direction. If one direction is a non-zero multiple of the other, the two lines have the same direction up to orientation. Test a point from the second line on the first. A match means the lines coincide. Otherwise they are distinct parallel lines. In the lab, move B and reverse the step separately.",
  ["A different starting point","Take the line ~x=2+s~, ~y=4-2s~, ~z=3+s~. A second line through ~B(5,-2,6)~ has direction ~-3\\mathbf i+6\\mathbf j-3\\mathbf k~. Its direction is −3 times the first. Putting ~s=3~ gives B in all three coordinates, so these equations describe the same line."]);
ask("Reverse and stretch","Let ~\\mathbf d=\\mathbf i+2\\mathbf j-\\mathbf k~. Find the scalar ~k~ such that ~k\\mathbf d=-2\\mathbf i-4\\mathbf j+2\\mathbf k~.",
  parallel,start(2,0,1),-2,"Keep the sign of the first component.",
  "The first entries require ~k(1)=-2~.",
  "With ~k=-2~, the other entries are ~-4~ and ~2~ as required. Reversing the direction does not turn the line.");
ask("Test the starting point","For what value of ~s~ does the line ~x=1+s~, ~y=-1+2s~, ~z=-s~ pass through ~B(2,1,-1)~?",
  parallel,start(4,1,0),1,"Start with the x equation, then test your answer twice.",
  "From ~1+s=2~ we get ~s=1~.",
  "This gives ~y=-1+2=1~ and ~z=-1~. All three coordinates match B.");
ask("Same direction, different height","One line is ~x=1+s~, ~y=-1+2s~, ~z=-s~. Another passes through ~B(2,1,2)~ in direction ~2\\mathbf i+4\\mathbf j-2\\mathbf k~. Classify the lines.",
  parallel,start(2,0,0),"Parallel and distinct","Compare direction vectors before testing B.",
  "The second direction is twice the first. To reach ~x=2~ on the first line we need ~s=1~.",
  "That gives ~y=1~ but ~z=-1\\ne2~. B is off the first line, so the lines are parallel and distinct.",kinds);
ask("A fixed coordinate","A line through ~A(3,5,1)~ has direction ~2\\mathbf i-\\mathbf k~. A second goes through ~B(-1,5,3)~ in direction ~-6\\mathbf i+3\\mathbf k~. Classify them.",
  parallel,start(4,1,1),"Coincident","Treat the missing middle component as zero. Do not divide by it.",
  "The second direction is −3 times the first. Both lines keep ~y=5~.",
  "Also ~\\overrightarrow{AB}=-4\\mathbf i+2\\mathbf k=-2(2\\mathbf i-\\mathbf k)~. The first line contains B, so they coincide.",kinds);
ask("Recover a missing coordinate","Line L has ~x=4-3s~, ~y=1+2s~, ~z=5+s~. A line through ~(-2,h,7)~ has direction ~6\\mathbf i-4\\mathbf j-2\\mathbf k~. Find ~h~ so it coincides with L.",
  parallel,start(3,0,1),5,"A multiple of the direction is already guaranteed. Put the given point on L.",
  "The directions differ by a factor of −2. Both ~4-3s=-2~ and ~5+s=7~ give ~s=2~.",
  "The missing coordinate is ~h=1+2(2)=5~. For any other y coordinate the lines are distinct.");

section("Find a common point",undefined,10,[6,7,9,10],
  "Write one line with parameter ~s~ and the other with ~t~. At an intersection, positions agree even when the parameters differ. Solve two independent coordinate equations, test the third, then substitute into either line for the coordinates. In the lab, double the second step and see which of the two parameters changes.",
  ["Meet at different parameters","For ~x=s~, ~y=2+s~, ~z=5-s~ and ~x=4+t~, ~y=1-t~, ~z=t+6~, the first two matches give ~s-t=4~ and ~s+t=-1~. Thus ~s=\\frac32~, ~t=-\\frac52~. Both z values are ~\\frac72~, so the point is ~\\left(\\frac32,\\frac72,\\frac72\\right)~."]);
ask("Different letters, same point","Two lines have ~x=1+2s~, ~y=s~, ~z=1+s~ and ~x=4+t~, ~y=-1-2t~, ~z=3+t~. Find ~s,t~ at the intersection, in that order.",
  meet,start(3,0,0),[1,-1],"Use the y equation to replace s in the x equation.",
  "Set ~s=-1-2t~. Then ~1+2(-1-2t)=4+t~, so ~-5t=5~ and ~t=-1~.",
  "Now ~s=1~ and both z coordinates equal 2. The requested order gives ~1,-1~.","ordered");
ask("Give the coordinates","Find the intersection point of ~x=5-s~, ~y=2s~, ~z=3+s~ and ~x=1+2t~, ~y=5-t~, ~z=7-2t~. Give ~x,y,z~ in order.",
  meet,start(4,1,0),[3,4,5],"From the y coordinates write t in terms of s.",
  "Substitute ~t=5-2s~ into ~5-s=1+2t~. Then ~3s=6~, so ~s=2~ and ~t=1~.",
  "Both lines give ~z=5~. Substitute into the first line to get ~(3,4,5)~.","ordered");
ask("A step twice as long","A line has ~x=4+t~, ~y=-1-2t~, ~z=3+t~. Double its direction vector and keep its starting point. Which new parameter reaches ~(3,1,2)~?",
  meet,start(3,0,1),"-1/2","Write the new x coordinate as 4 plus twice the new parameter.",
  "With new parameter ~u~, solve ~4+2u=3~. This gives ~u=-\\frac12~.",
  "The checks are ~-1-4u=1~ and ~3+2u=2~. Doubling the step halves the parameter.");
ask("Complete the second line","Lines ~x=2+s~, ~y=4-s~, ~z=1+3s~ and ~x=2t~, ~y=t-1~, ~z=h+t~ meet. Find ~h~.",
  meet,start(3,1,1),"20/3","Use x and y to find both parameters before working with h.",
  "Matching x and y gives ~s=2t-2~ and ~s=5-t~. Thus ~3t=7~, ~t=\\frac73~ and ~s=\\frac83~.",
  "The first height is ~1+3\\left(\\frac83\\right)=9~. Hence ~h=9-\\frac73=\\frac{20}3~.");
ask("Intersection outside a segment","The line through ~A(1,2,0)~ and ~B(3,1,2)~ meets the line ~x=5~, ~y=t~, ~z=4+t~. Find ~s~ in ~\\overrightarrow{OP}=\\overrightarrow{OA}+s\\overrightarrow{AB}~ at the intersection P.",
  meet,start(2,0,0),2,"The first line has x coordinate 1 plus twice its parameter.",
  "Since ~\\overrightarrow{AB}=2\\mathbf i-\\mathbf j+2\\mathbf k~, solve ~1+2s=5~ to get ~s=2~.",
  "This gives ~(5,0,4)~, on the other line at ~t=0~. Since ~s>1~, P is beyond B.");

section("Spot a false crossing",undefined,11,[11,12,14,15],
  "Two non-parallel lines in space can miss each other. They are then skew. A crossing in a plan view tells you that x and y match at some pair of points. It says nothing yet about z. Compare the two heights at the only possible pair of parameters. Rotate the lab to see the gap. This vertical gap need not be the shortest distance between the lines.",
  ["A bridge above a path","The path has ~x=s~, ~y=2s~, ~z=0~ and the bridge has ~x=1+t~, ~y=5-t~, ~z=4~. Equating x and y gives ~s=2~, ~t=1~. The candidates are ~(2,4,0)~ and ~(2,4,4)~. Their directions are not proportional. These lines are skew."]);
ask("Two heights above one point","One line has ~x=1+2s~, ~y=s~, ~z=1+s~. The other has ~x=4+t~, ~y=-1-2t~, ~z=4+t~. At their crossing in plan view, give the first and second heights in order.",
  skew,start(2,1,0),[2,3],"Ignore z only while solving the x and y equations.",
  "The system ~2s-t=3~, ~s+2t=-1~ gives ~s=1~, ~t=-1~.",
  "The first height is ~1+1=2~ and the second is ~4-1=3~. The points are different.","ordered");
ask("A crossing on paper","Classify ~x=2s~, ~y=1+s~, ~z=4-s~ and ~x=1+t~, ~y=3-t~, ~z=3+t~.",
  skew,start(2,0,0),"Skew","First confirm the two directions are not proportional.",
  "Matching x and y gives ~t=2s-1~ and ~s+t=2~. Thus ~s=t=1~.",
  "The heights are 3 and 4. The directions are not multiples, so these non-intersecting lines are skew.",kinds);
ask("Lower the second track","Two tracks follow ~x=s~, ~y=5-s~, ~z=2s~ and ~x=1+2t~, ~y=2t~, ~z=9+t~. How far vertically down must the second track move for the lines to meet?",
  skew,start(2,1,1),4,"Find the only pair of parameters with matching horizontal coordinates.",
  "Substitute ~s=1+2t~ into ~5-s=2t~ to obtain ~t=1~, ~s=3~.",
  "The heights are 6 and 10. Lower the second track by ~10-6=4~ units.");
ask("A right angle in plan","The lines ~x=1+s~, ~y=4~, ~z=3~ and ~x=5~, ~y=2+t~, ~z=-1~ have perpendicular directions. Classify the lines.",
  skew,start(4,1,1),"Skew","A zero scalar product is a test of directions.",
  "The first direction is ~\\mathbf i~ and the second is ~\\mathbf j~. These are not proportional.",
  "The z coordinates are always 3 and −1. No point belongs to both lines, so they are skew.",kinds);
ask("Make the last equation work","For what ~k~ do ~x=-1+s~, ~y=2+2s~, ~z=5-s~ and ~x=3+t~, ~y=4-t~, ~z=1+kt~ intersect?",
  skew,start(3,0,1),-1,"Obtain t from the x equation and use y.",
  "We have ~t=s-4~ and ~2s+t=2~, giving ~s=2~, ~t=-2~.",
  "Equating the heights gives ~3=1-2k~, so ~k=-1~. Both lines then pass through ~(1,6,3)~.");

section("Choose independent coordinates",undefined,10,[16,18,20],
  "Two coordinate equations may say the same thing. Look for a pair that determines both parameters uniquely. If one pair repeats information, use the third coordinate. If one equation is impossible, there is no common point. You still need the directions to distinguish skew from parallel.",
  ["One condition written twice","For ~x=s~, ~y=3s~, ~z=2+s~ and ~x=t~, ~y=3t~, ~z=8-t~, matching x and y only says ~s=t~. Matching z gives ~2+s=8-s~, hence ~s=t=3~. The point is ~(3,9,5)~."]);
ask("Which pair stalls?","For ~x=s~, ~y=2s~, ~z=s~ and ~x=t~, ~y=2t~, ~z=4-t~, which pair of coordinates gives only one independent condition?",
  axes,start(3,0,0),"x and y","Simplify each match separately.",
  "The x match gives ~s=t~ and the y match gives ~2s=2t~, the same condition.",
  "Matching z gives ~s+t=4~, which is independent of either earlier equation. Only x and y repeat.",["x and z","y and z","x and y"]);
ask("Use the height instead","Find the intersection of ~x=s~, ~y=2s~, ~z=s~ and ~x=t~, ~y=2t~, ~z=6-t~. Give ~x,y,z~ in order.",
  axes,start(3,0,1),[3,6,3],"Use x and z to find both parameters.",
  "From x, ~s=t~. From z, ~s=6-t~, so ~s=t=3~.",
  "Both y values equal 6, confirming ~(3,6,3)~.","ordered");
ask("Check the unused equation","Classify ~x=s~, ~y=2s~, ~z=s~ and ~x=t~, ~y=1+2t~, ~z=4-t~.",
  axes,start(9,1,0),"Skew","Does the y match allow equal parameters?",
  "Matching x and z gives ~s=t=2~. The y values would then be 4 and 5.",
  "The directions ~\\mathbf i+2\\mathbf j+\\mathbf k~ and ~\\mathbf i+2\\mathbf j-\\mathbf k~ are not multiples. With no intersection, the lines are skew.",kinds);
ask("Both x coordinates are fixed","At the intersection of ~x=2~, ~y=1+2s~, ~z=3-s~ and ~x=2~, ~y=4+t~, ~z=2-2t~, find ~s,t~ in order.",
  axes,start(9,0,1),["5/3","1/3"],"The x equation puts no restriction on s or t.",
  "From y, ~t=2s-3~. From z, ~s-2t=1~.",
  "So ~s-2(2s-3)=1~, giving ~s=\\frac53~, ~t=\\frac13~. The x coordinates already agree.","ordered");
ask("Check a claim of coincidence","A student matches x and y for ~x=2+s~, ~y=4+2s~, ~z=3s~ and ~x=t~, ~y=2t~, ~z=10-t~ and claims the lines coincide. Find the actual intersection height.",
  axes,start(4,0,0),6,"Both horizontal equations give t in terms of s. Now match z.",
  "We have ~t=2+s~. Thus ~3s=10-(2+s)~, giving ~s=2~, ~t=4~.",
  "The height is ~3(2)=6~. There is just one intersection, at ~(4,8,6)~.");

section("Reason with edges and diagonals",undefined,12,[21,23,25,27],
  "Treat an edge as part of a full line unless the question asks about the segment. Edges sharing a vertex meet there. For disjoint edges compare their directions. On a segment from A to B the parameter in ~\\overrightarrow{OA}+s\\overrightarrow{AB}~ must satisfy ~0\\le s\\le1~. Use coordinates to confirm what you see as you turn the cuboid.",
  ["From a face to the centre","A cuboid has opposite corners ~(0,0,0)~ and ~(8,4,6)~ with edges along the axes. Its body diagonal between those points has midpoint ~(4,2,3)~. The diagonal joining ~(8,0,0)~ to ~(0,4,6)~ has the same midpoint. Their directions are not multiples, so the diagonals intersect once."]);
ask("A shared vertex","The edges AB and BD of a cuboid have endpoints ~A(0,0,0)~, ~B(4,0,0)~, ~D(4,3,0)~. Find the intersection of the lines containing these edges. Give ~x,y,z~.",
  box,start(1,0,0),[4,0,0],"Which vertex appears in both names?",
  "AB has ~y=z=0~, and BD has ~x=4~, ~z=0~.",
  "Their only shared point is ~B(4,0,0)~.","ordered");
ask("Lift the edge","Classify the line through ~(0,0,0)~ and ~(4,0,0)~ and the line through ~(4,0,2)~ and ~(4,3,2)~.",
  box,start(0,0,1),"Skew","Compare the two fixed z coordinates.",
  "The directions are ~4\\mathbf i~ and ~3\\mathbf j~, which are not multiples.",
  "The first line lies at ~z=0~, the second at ~z=2~. The lines are skew.",kinds);
ask("Across the upper face","Line AB passes through ~A(0,0,0)~ and ~B(4,0,0)~. Line CD passes through ~C(0,3,2)~ and ~D(4,3,2)~. Classify them.",
  box,start(0,1,1),"Parallel and distinct","Compare the changes from A to B and from C to D.",
  "Both directions are ~4\\mathbf i~. Neither line changes its y or z coordinate.",
  "C has ~y=3~ while every point on AB has ~y=0~. These are distinct parallel lines.",kinds);
ask("A point on two diagonals","A box has opposite vertices ~(-2,1,0)~ and ~(6,7,10)~. Its edges follow the coordinate axes. Where do two different body diagonals meet? Give ~x,y,z~.",
  box,start(1,1,0),[2,4,5],"Compare the midpoint coordinates for opposite corners.",
  "Each body diagonal joins opposite extremes in x, y and z. Each therefore has the same midpoint.",
  "Taking the three averages gives ~\\left(\\frac{-2+6}{2},\\frac{1+7}{2},\\frac{0+10}{2}\\right)=(2,4,5)~.","ordered");
ask("Across opposite faces","On a cuboid, a base diagonal joins ~(0,0,0)~ to ~(4,3,0)~. A top diagonal joins ~(4,0,2)~ to ~(0,3,2)~. Classify the two lines.",
  box,start(11,0,1),"Skew","Both lines are in horizontal faces. Are the directions multiples?",
  "The directions ~4\\mathbf i+3\\mathbf j~ and ~-4\\mathbf i+3\\mathbf j~ are not proportional.",
  "They remain at different heights 0 and 2. They are skew even though their plan views cross.",kinds);
ask("Only the extension meets","A segment runs from ~A(0,0,0)~ to ~B(4,0,0)~. A second runs from ~C(6,-1,0)~ to ~D(6,2,0)~. Find the parameter ~s~ from A towards B at the intersection of the extended lines.",
  box,start(4,0,0),"3/2","Set the x coordinate of the first line equal to 6.",
  "Write the first point as ~(4s,0,0)~. The second line reaches ~y=0~ at ~(6,0,0)~.",
  "Thus ~4s=6~, giving ~s=\\frac32~. This exceeds 1, so the two segments do not meet.");
ask("Opposite edges of a tetrahedron","A tetrahedron has ~A(0,0,0)~, ~B(5,0,0)~, ~C(0,4,0)~ and ~D(0,0,3)~. Classify the lines AB and CD.",
  box,start(1,0,1),"Skew","A point on AB has both y and z equal to zero.",
  "AB follows the x axis. Along CD the coordinates are ~x=0~, ~y=4-4t~, ~z=3t~, so the directions are not parallel.",
  "Matching ~y=0~ requires ~t=1~, but matching ~z=0~ requires ~t=0~. No common point exists, so the lines are skew.",kinds);

section("Exit check",undefined,7,[28,29,30],
  "Start with the directions. If they are proportional, test one point. Otherwise find a possible pair of parameters and check all coordinates. Give the point itself whenever the question asks where the lines meet.",
  ["No solution to one match","For ~x=2~, ~y=s~, ~z=1+s~ and ~x=5~, ~y=t~, ~z=2-t~, the x values cannot match. Their directions ~\\mathbf j+\\mathbf k~ and ~\\mathbf j-\\mathbf k~ are not proportional, so they are skew."]);
ask("Exit · compare the starts","Classify ~x=1+2s~, ~y=3-s~, ~z=4~ and ~x=7-4t~, ~y=2t~, ~z=4~.",
  parallel,start(4,1,1),"Coincident","Test the point corresponding to t equal to zero.",
  "The second direction is −2 times the first.",
  "At ~s=3~ the first line reaches ~(7,0,4)~, the start of the second. These are coincident lines.",kinds);
ask("Exit · intersect in space","Where do ~x=3+s~, ~y=1-2s~, ~z=4+s~ and ~x=6+2t~, ~y=5+t~, ~z=t+5~ meet? Give ~x,y,z~ in order.",
  meet,start(3,1,0),[2,3,3],"Solve the x and y equations together and verify the heights.",
  "The first two matches give ~s=3+2t~ and ~-2s=4+t~, hence ~t=-2~, ~s=-1~.",
  "Both heights equal 3. The common point is ~(2,3,3)~.","ordered");
ask("Exit · test all coordinates","Classify ~x=1+s~, ~y=2s~, ~z=4-s~ and ~x=2-t~, ~y=2+t~, ~z=4+2t~.",
  skew,start(2,1,1),"Skew","After checking directions, find the only possible pair from x and y.",
  "The directions are not multiples. We need ~s+t=1~ and ~2s-t=2~, hence ~s=1~, ~t=0~.",
  "The z values are 3 and 4. The lines are skew.",kinds);

export const p3LineRelationshipsDeck=assemble(advancedLessons.find(l=>l.id==="p3LineRelationships")!,groups,cards,{model:skew,seed:start(2,1,0)},{
  hook:"Two tracks cross on a map. Does someone on one track have to pass through a point on the other? Turn the model and change the height of the second track.",
  objective:"Classify two lines in space and find their point of intersection when there is exactly one.",
  success:"I can distinguish coincident and distinct parallel lines, solve for two parameters and explain why a projected crossing can hide skew lines.",
  codes:"9709 P3 · 3.7 Vectors · Relative positions of lines",
  homework:"Classify the line through ~(2,3,0)~ in direction ~\\mathbf i-2\\mathbf j~ and the line through ~(4,-1,1)~ in direction ~-2\\mathbf i+4\\mathbf j~. Find the intersection of ~x=2s~, ~y=1+s~, ~z=5-s~ and ~x=5+t~, ~y=2-t~, ~z=4+t~. Classify the same pair after increasing the second z coordinate by 3.",
  examples,notes:[
    ["Directions","Test for a non-zero scalar multiple, including the zero entries."],
    ["Coincidence","For proportional directions, test one point from the other line."],
    ["Parameters","Use a different parameter for each line."],
    ["Skew lines","Rule out parallel directions and rule out every possible intersection."],
    ["Segments","Check the parameter bounds when endpoints limit the line."]
  ]
});
