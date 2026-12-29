import {advancedLessons} from "./public-advanced-lessons";
import type {FP1IntersectionsModel} from "./public-fp1-line-plane-intersections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1IntersectionsModel>();
const hit="fp1PlanePierce",parallel="fp1PlaneContain",sheets="fp1CompareSheets",edge="fp1JointDirection",vary="fp1PlanePencil";
const start=(...v:number[])=>[...v,0];

section("Substitute the whole line",undefined,10,[1,2,4],
  "Write a line through A as ~\\mathbf r=\\mathbf a+s\\mathbf u~, where ~\\mathbf a=\\overrightarrow{OA}~, ~\\mathbf u~ is a non-zero direction and s is real. A plane has equation ~\\mathbf r\\cdot\\mathbf n=d~ with normal n. Substitution gives ~s(\\mathbf u\\cdot\\mathbf n)=d-\\mathbf a\\cdot\\mathbf n~. A non-zero coefficient of s gives one meeting point. Put the value back into the line and check the plane.",
  ["Find the crossing","Take the line ~\\mathbf r=2\\mathbf i+\\mathbf j+s(\\mathbf i+2\\mathbf k)~ and the plane ~x+z=8~. Then ~2+s+2s=8~, so ~s=2~. The point is ~(4,1,4)~. Its x and z coordinates add to 8."]);
ask("Choose the right step","For ~\\mathbf r=\\mathbf i+\\mathbf k+s(\\mathbf i-\\mathbf j+\\mathbf k)~, find s where the line meets ~x+y+z=4~.",
  hit,start(7,1,0),2,"Write the coordinates in terms of s.",
  "Here ~x=1+s, y=-s, z=1+s~, so the sum is ~2+s~.",
  "The equation ~2+s=4~ has the single solution ~s=2~.");
ask("Give the position of the crossing","A line runs from ~A(1,0,1)~ in direction ~\\mathbf i-\\mathbf j+\\mathbf k~. Give the coordinates, in order, where it meets ~x+y+z=4~.",
  hit,start(8,2,0),[3,-2,3],"Substitute a variable point A plus s copies of the direction.",
  "The coordinate sum is ~1+s-s+1+s=2+s~, giving ~s=2~.",
  "The point is ~(3,-2,3)~. Check that ~3-2+3=4~.","ordered");
ask("Reverse the direction","The line ~\\mathbf r=\\mathbf i+\\mathbf k+s(-\\mathbf i+\\mathbf j-\\mathbf k)~ meets ~x+y+z=4~. Find s.",
  hit,start(6,-1,1),-2,"The direction now reduces the coordinate sum by one per step.",
  "Substituting gives ~1-s+s+1-s=4~.",
  "Hence ~2-s=4~ and ~s=-2~. A negative parameter is valid on a full line.");
ask("Cross at a fractional parameter","Find s where ~\\mathbf r=\\mathbf j+s(2\\mathbf i+\\mathbf j+3\\mathbf k)~ meets ~x+y+z=4~.",
  hit,start(1,0,0),"1/2","Check the starting value before adding steps.",
  "Along this line the left side of the plane equation is ~2s+1+s+3s=1+6s~.",
  "Solving ~1+6s=4~ gives ~s=1/2~.");
ask("Check the endpoints of a segment","The line segment from ~A(1,0,1)~ to ~B(2,-1,2)~ is ~\\mathbf r=\\overrightarrow{OA}+s\\overrightarrow{AB}~ with ~0\\le s\\le1~. How many points of the segment lie on ~x+y+z=4~?",
  hit,start(6,1,0),0,"A valid parameter for the infinite line may be outside the segment.",
  "The direction is ~\\mathbf i-\\mathbf j+\\mathbf k~, so the plane requires ~2+s=4~.",
  "The only candidate is ~s=2~, beyond B. The segment has no point on the plane.");

section("Recognise a line contained in a plane",undefined,10,[6,7,9,10],
  "If ~\\mathbf u\\cdot\\mathbf n=0~, moving along the line leaves ~\\mathbf r\\cdot\\mathbf n~ unchanged. Compare the starting value with d. Equality means the entire line lies in the plane. Otherwise the line is parallel to the plane and disjoint from it.",
  ["Know when to stop dividing","For ~\\mathbf r=\\mathbf i+2\\mathbf k+s(\\mathbf i+\\mathbf j)~ test ~x-y=1~. Substitution gives ~1+s-s=1~ for every s, so the line is contained. For ~x-y=3~ the same substitution gives the contradiction ~1=3~."]);
ask("Trace a horizontal line","How does the line ~\\mathbf r=\\mathbf i+\\mathbf k+s(\\mathbf i+\\mathbf j)~ meet the plane ~z=1~?",
  parallel,start(4,0,0),"The whole line is in the plane","Read the z-coordinate for any real s.",
  "The direction has zero z-component. The starting point has height 1.",
  "Every point has ~z=1~. There are infinitely many common points.",
  ["There is a single meeting point","The line is disjoint from the plane","The whole line is in the plane","The line is perpendicular to the plane"]);
ask("Translate the starting point","A line is ~\\mathbf r=\\mathbf i+3\\mathbf k+s(\\mathbf i+\\mathbf j)~. How many points does it share with ~z=1~?",
  parallel,start(9,2,0),0,"A change of starting height need not change the direction.",
  "At every value of s the line has height 3.",
  "The equation ~3=1~ is impossible. The line is parallel and disjoint, with zero common points.");
ask("Tilt the horizontal line","The line ~\\mathbf r=\\mathbf i+3\\mathbf k+s(\\mathbf i+\\mathbf j+\\mathbf k)~ meets ~z=1~. Give the crossing coordinates in order.",
  parallel,start(1,2,1),[-1,-2,1],"Solve the height equation first.",
  "The z-coordinate is ~3+s~, so ~s=-2~.",
  "Substitution gives ~x=1-2=-1~, ~y=-2~ and ~z=1~.","ordered");
ask("Find the missing direction entry","The line ~\\mathbf r=\\mathbf i+\\mathbf k+s(\\mathbf i+4\\mathbf j+c\\mathbf k)~ lies entirely in ~2x-y+z=3~. Find c.",
  parallel,start(7,0,0),2,"The constant and the coefficient of s give separate checks.",
  "The point ~(1,0,1)~ gives ~2(1)-0+1=3~, as required.",
  "The coefficient of s must vanish. Hence ~2-4+c=0~ gives ~c=2~.");
ask("Set both conditions","For all real s the line ~\\mathbf r=h\\mathbf i+\\mathbf j+s(\\mathbf i+m\\mathbf j+\\mathbf k)~ is in the plane ~x+2y-z=6~. Give h then m.",
  parallel,start(10,1,0),[4,0],"Match the constant to 6 and the coefficient of s to zero.",
  "Substitution gives ~h+2+(1+2m-1)s=6~.",
  "Thus ~h+2=6~ and ~2m=0~, yielding ~h=4, m=0~.","ordered");

section("Compare planes with parallel normals",undefined,11,[11,12,14,15],
  "Compare the normals in ~\\mathbf r\\cdot\\mathbf n=d~ and ~\\mathbf r\\cdot\\mathbf m=e~. If ~\\mathbf m=c\\mathbf n~, divide the entire second equation by the non-zero multiplier c. Equal constants then mean the planes coincide. Unequal constants mean separate parallel planes.",
  ["Use a negative multiplier","Compare ~x-2y+z=3~ and ~-2x+4y-2z=-8~. Divide the second equation by −2 to obtain ~x-2y+z=4~. The planes are parallel and distinct."]);
ask("Compare two sheets","How are the planes ~x+z=2~ and ~2x+2z=5~ related?",
  sheets,start(10,1,0),"Parallel and distinct","Make the coefficients of x equal.",
  "Divide the second equation by 2 to obtain ~x+z=5/2~.",
  "The normals agree but ~2\\ne5/2~. There is no common point.",
  ["Coincident","One common line","Parallel and distinct","One common point"]);
ask("Restore the same sheet","Choose e so that ~x+z=2~ and ~-2x-2z=e~ describe one plane.",
  sheets,start(8,0,1),-4,"Use the signed multiplier on the right as well.",
  "The normal in the second equation is −2 times the first normal.",
  "For coincidence the constant must be ~(-2)2=-4~.");
ask("Find the required normal ratio","The planes ~2x+hy-z=1~ and ~6x-9y-3z=7~ are parallel. Find h.",
  sheets,start(7,3,0),-3,"Compare a known pair of non-zero normal components.",
  "The second normal must be three times the first, using the x and z coefficients.",
  "Hence ~3h=-9~, so ~h=-3~. The constants have a different ratio, so they do not coincide.");
ask("Recognise an identical equation","How many common points do the planes ~3x-6y=9~ and ~-x+2y=-3~ have?",
  sheets,start(9,0,1),"Every point of either plane","The missing z-coordinate is free in both equations.",
  "Multiplying the second equation by −3 gives the first equation exactly.",
  "The solution sets are identical. Their intersection is the entire plane.",
  ["No points","Exactly one point","Only points on a single line","Every point of either plane"]);
ask("Compare a zero constant","The planes have equations ~\\mathbf r\\cdot\\mathbf n=0~ and ~\\mathbf r\\cdot(5\\mathbf n)=d~, where n is non-zero. Find d so that they have a common point.",
  sheets,start(10,-2,0),0,"Any point of the first plane gives a known value of the second left side.",
  "Every point satisfying the first equation gives ~5(\\mathbf r\\cdot\\mathbf n)=0~.",
  "The only possible value is ~d=0~. In that case the planes coincide.");

section("Construct a shared line",undefined,10,[16,17,19],
  "Two planes with non-parallel normals n and m intersect along a line. A direction for that line is ~\\mathbf u=\\mathbf n\\times\\mathbf m~, perpendicular to both normals. Find one point A satisfying both equations. Write ~\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ for any real s. Reversing the cross product changes the direction but preserves the line.",
  ["Combine point and direction","For ~x+z=2~ and ~y-z=1~, choose ~z=0~ to get ~A(2,1,0)~. The normals have product ~-\\mathbf i+\\mathbf j+\\mathbf k~. The common line is ~\\mathbf r=2\\mathbf i+\\mathbf j+s(-\\mathbf i+\\mathbf j+\\mathbf k)~. Check ~x+z=2-s+s=2~ and ~y-z=1+s-s=1~."]);
ask("Find the direction of a seam","The planes are ~x+y=3~ and ~y+z=4~. Use normals n and m from those coefficients in that order. Give the components of ~\\mathbf n\\times\\mathbf m~ in order.",
  edge,start(6,1,0),[1,-1,1],"Take the cross product of the two normals.",
  "The normals are ~\\mathbf i+\\mathbf j~ and ~\\mathbf j+\\mathbf k~.",
  "The product is ~\\mathbf i-\\mathbf j+\\mathbf k~. Its dot products with both normals are zero.","ordered");
ask("Find a shared point","The planes ~x+y=3~ and ~y+z=4~ meet along a line. Give the point on it with ~y=2~ in coordinate order.",
  edge,start(7,0,0),[1,2,2],"Choose the specified free coordinate in both equations.",
  "Substitution gives ~x=3-2=1~ and ~z=4-2=2~.",
  "The point ~(1,2,2)~ satisfies both plane equations.","ordered");
ask("Identify the full equation","The planes are ~x+y=3~ and ~y+z=4~. Which set of coordinates with s any real number gives their entire intersection?",
  edge,start(5,2,0),"x = 1 + s, y = 2 − s, z = 2 + s","Check for constant sums and a non-zero direction.",
  "A common point is ~(1,2,2)~. Any motion along ~\\mathbf i-\\mathbf j+\\mathbf k~ keeps both sums fixed.",
  "The line ~\\mathbf r=\\mathbf i+2\\mathbf j+2\\mathbf k+s(\\mathbf i-\\mathbf j+\\mathbf k)~ therefore gives every solution.",
  ["x = 1 + s, y = 2 + s, z = 2 − s","x = 1 + s, y = 2 − s, z = 2 + s","x = 1, y = 2, z = 2","x = 1 + s, y = 2 − s, z = 1 + s"]);
ask("Choose a free coordinate carefully","The planes ~x=2~ and ~y+z=5~ intersect. Give the point on their line with ~z=-1~ in coordinate order.",
  edge,start(5,-2,1),[2,6,-1],"The coordinate x is fixed, so setting it to zero would discard the entire line.",
  "The second equation becomes ~y-1=5~, giving ~y=6~.",
  "The first equation fixes x at 2. The point is ~(2,6,-1)~.","ordered");
ask("Follow the reverse direction","A common line is ~\\mathbf r=\\overrightarrow{OA}+s(-\\mathbf i+\\mathbf j-\\mathbf k)~, with ~A(1,2,2)~. Which s reaches ~(4,-1,5)~?",
  edge,start(7,1,1),-3,"Compare the x-coordinates, then check the other two.",
  "Solving ~1-s=4~ gives ~s=-3~.",
  "Then ~y=2-3=-1~ and ~z=2+3=5~, as required.");

section("Investigate a changing pair of planes",undefined,12,[21,22,24,26],
  "When a parameter occurs in the equation of a plane, first find when the normals become parallel. Keep that case separate. For other values choose a free coordinate or use the normal product. Substitute the resulting whole line into both original equations.",
  ["Separate the exceptional case","Compare ~x+y=2~ and ~x+y+kz=6~. Subtract to obtain ~kz=4~. At ~k=0~ the planes are disjoint. Otherwise ~z=4/k~ and ~y=2-x~. The common line is ~\\mathbf r=2\\mathbf j+(4/k)\\mathbf k+s(\\mathbf i-\\mathbf j)~."]);
ask("Find the exceptional coefficient","Compare ~x+y=3~ and ~x+y+kz=4~. For which real value of k is there no common point?",
  vary,start(7,2,1),0,"Subtract before dividing.",
  "The equations imply ~kz=1~.",
  "At ~k=0~ this would require ~0=1~. For any non-zero k one can take ~z=1/k~ and ~x+y=3~.");
ask("Keep the same constant","When ~k=0~, how are ~x+y=3~ and ~x+y+kz=3~ related?",
  vary,start(2,0,0),"Coincident","Substitute the exceptional value in the original equations.",
  "The term ~kz~ vanishes, so both equations reduce to ~x+y=3~.",
  "There is a whole plane of common points. No restriction on z remains.",
  ["Intersect in one line","Parallel and distinct","Coincident","Intersect in one point"]);
ask("Locate a fractional height","For the pair ~x+y=3~ and ~x+y-2z=4~, find z on their intersection.",
  vary,start(1,-2,1),"-1/2","Subtract the first equation from the second.",
  "The x and y terms cancel, leaving ~-2z=1~.",
  "Thus ~z=-1/2~ at every common point.");
ask("Determine a line by elimination","For ~x+y=3~ and ~x+y+2z=4~, choose ~x=s~ on their shared line. Enter the ordered components of the direction vector multiplying s.",
  vary,start(6,2,1),[1,-1,0],"Write y and z in terms of the free x-coordinate.",
  "Subtracting the equations gives ~z=1/2~, and ~y=3-s~.",
  "The line is ~\\mathbf r=3\\mathbf j+\\tfrac12\\mathbf k+s(\\mathbf i-\\mathbf j)~. Its direction has components 1, −1, 0.","ordered");
ask("Intersect a third plane","Find the unique common point of ~x+y=3~, ~x+y+z=4~ and ~x-y=1~. Give the coordinates in order.",
  vary,start(8,1,1),[2,1,1],"Use the first two planes to find a line, then use the third.",
  "Their difference gives ~z=1~. The remaining equations are ~x+y=3~ and ~x-y=1~.",
  "Adding gives ~2x=4~. Hence ~x=2, y=1~, and the point is ~(2,1,1)~.","ordered");
ask("Test a proposed common direction","Planes have equations ~x+2y-z=1~ and ~2x-y+3z=5~. Their line of intersection has a direction ~\\mathbf i+m\\mathbf j+n\\mathbf k~. Find m then n.",
  vary,start(6,3,1),[-1,-1],"A common direction has zero dot product with both normals.",
  "Use ~1+2m-n=0~ and ~2-m+3n=0~. The first gives ~n=1+2m~.",
  "Substitution gives ~5+5m=0~, so ~m=-1~ and ~n=-1~.","ordered");
ask("Find the hidden free parameter","Planes ~x-2y=4~ and ~2x-4y+3z=2~ meet along a line. Choose ~y=s~. Give the coordinates of the starting point at ~s=0~ in order.",
  vary,start(0,-1,0),[4,0,-2],"Eliminate the x and y terms together.",
  "Subtract twice the first equation from the second to obtain ~3z=2-8=-6~, so ~z=-2~.",
  "At ~y=0~, the first equation gives ~x=4~. The starting point is ~(4,0,-2)~.","ordered");

section("Report the entire intersection",undefined,7,[28,29,30],
  "For a line and a plane, justify no point, one point or the entire line. For two planes, justify no point, a complete line or a complete plane. Verify every coordinate condition when the answer is a point and every parameter value when it is a line.",
  ["Check the answer type","The planes ~x=1~ and ~y=-2~ leave z free. The point ~(1,-2,0)~ works but is just one solution. The full intersection is ~\\mathbf r=\\mathbf i-2\\mathbf j+s\\mathbf k~ for all real s."]);
ask("Exit · inspect a direction","How does the line ~\\mathbf r=2\\mathbf i+\\mathbf k+s(\\mathbf i-\\mathbf j+2\\mathbf k)~ meet the plane ~x+y=2~?",
  parallel,start(6,0,0),"The plane contains the line","Compute the sum of the first two coordinates.",
  "For any real s, ~x+y=(2+s)-s=2~.",
  "Every point on the line meets the condition. The entire line belongs to the plane.",
  ["There is no intersection","Only the starting point is shared","The plane contains the line","The line is normal to the plane"]);
ask("Exit · intersect a tilted plane","Find the intersection of ~\\mathbf r=\\mathbf i+\\mathbf j+s(\\mathbf i+2\\mathbf j-\\mathbf k)~ and ~2x+y-z=13~. Enter the coordinates in order.",
  hit,start(7,2,0),[3,5,-2],"Substitute all three coordinates in the plane equation.",
  "The condition is ~2(1+s)+(1+2s)-(-s)=13~, or ~3+5s=13~, so ~s=2~.",
  "The point ~(3,5,-2)~ gives ~6+5+2=13~, confirming the result.","ordered");
ask("Exit · complete the common line","The planes ~x+z=5~ and ~y-2z=1~ meet in a line. Choose ~z=s~. Enter the x, y and z components of the direction multiplying s.",
  edge,start(5,-1,1),[-1,2,1],"Collect the coefficients of the same free parameter.",
  "The first plane gives ~x=5-s~, and the second gives ~y=1+2s~.",
  "Thus ~\\mathbf r=5\\mathbf i+\\mathbf j+s(-\\mathbf i+2\\mathbf j+\\mathbf k)~. The required direction is −1, 2, 1.","ordered");

export const fp1IntersectionsDeck=assemble(advancedLessons.find(l=>l.id==="fp1Intersections")!,groups,cards,{model:vary,seed:start(1,1,1)},{
  hook:"An opening in a wall can be a point where a cable passes through or a seam running its whole length. How can one substitution tell you which?",
  objective:"Classify intersections of lines and planes, calculate a crossing and construct the full common line of two planes.",
  success:"I can explain a zero coefficient, identify a free coordinate and verify every point on a proposed intersection line.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Intersections of lines and planes",
  homework:"Take the planes x + y = 4 and y + 2z = 6. Find a direction vector common to both. Write the full line using z as the parameter. Find its meeting point with the plane x + z = 7.",
  examples,notes:[
    ["Crossing","Substitute the line and inspect the parameter coefficient."],
    ["Zero coefficient","Check the constant before deciding whether all or none work."],
    ["Plane comparison","Apply the same multiplier to the normal and the constant."],
    ["Common line","Use a point on both planes and a direction parallel to both."],
    ["Exceptional value","Test it in the original equations before dividing."]
  ]
});
