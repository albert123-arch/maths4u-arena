import {advancedLessons} from "./public-advanced-lessons";
import type {FP1ProjectionFeetModel} from "./public-fp1-distances-and-projections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1ProjectionFeetModel>();
const line="fp1LineFoot",area="fp1HeightByArea",foot="fp1PlaneFoot",gap="fp1PlaneGap",mirror="fp1MirrorPlane";
const start=(...v:number[])=>[...v,0];

section("Find the foot on a line",undefined,10,[1,2,4],
  "The foot H of the perpendicular from P is the closest point on the line. Write a variable point Q using ~\\mathbf r=\\mathbf a+s\\mathbf u~, where ~\\mathbf a=\\overrightarrow{OA}~ and u is the non-zero direction. Set ~\\overrightarrow{PQ}\\cdot\\mathbf u=0~. The resulting parameter is ~s=(\\overrightarrow{AP}\\cdot\\mathbf u)/(\\mathbf u\\cdot\\mathbf u)~. Substitute it to locate H.",
  ["Drop a perpendicular","For ~P(4,1,2)~ and the line ~\\mathbf r=\\mathbf i+s(\\mathbf i+\\mathbf j)~, let ~Q(1+s,s,0)~. Perpendicularity gives ~(s-3)+(s-1)=0~, so ~s=2~. Thus ~H(3,2,0)~ and ~PH=\\sqrt{1+1+4}=\\sqrt6~."]);
ask("Locate the correct parameter","Take ~P(4,1,1)~ and ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~, where ~A(1,0,-1)~ and ~\\mathbf u=\\mathbf i+2\\mathbf j+2\\mathbf k~. Find s at the point of L nearest P.",
  line,start(11,0,0),1,"Project the displacement AP onto the direction. Use the squared length in the denominator.",
  "The components of AP are 3, 1, 2, so ~\\overrightarrow{AP}\\cdot\\mathbf u=3+2+4=9~.",
  "Since ~\\mathbf u\\cdot\\mathbf u=1+4+4=9~, the parameter is ~s=9/9=1~.");
ask("Give the point itself","Find the ordered coordinates of the foot H from ~P(4,1,1)~ to ~\\mathbf r=\\mathbf i-\\mathbf k+s(\\mathbf i+2\\mathbf j+2\\mathbf k)~.",
  line,start(0,1,0),[2,2,1],"The foot is a point on the line, so use all three coordinate expressions.",
  "Write ~Q(1+s,2s,-1+2s)~. The dot product of PQ with the direction is ~9s-9~.",
  "It vanishes at ~s=1~, giving ~H(2,2,1)~. The vector PH has components −2, 1, 0, perpendicular to the line.","ordered");
ask("Use a squared distance","A point ~P(4,1,1)~ has perpendicular foot ~H(2,2,1)~ on a rail. Calculate ~PH^2~.",
  line,start(1,1,0),5,"Use the displacement from P to H.",
  "Subtract to get ~\\overrightarrow{PH}=-2\\mathbf i+\\mathbf j~.",
  "The squared distance is ~(-2)^2+1^2=5~.");
ask("Let the foot fall behind the start","For ~P(2,-3,-3)~ find s at the nearest point on ~\\mathbf r=\\mathbf i-\\mathbf k+s(\\mathbf i+2\\mathbf j+2\\mathbf k)~.",
  line,start(2,0,1),-1,"The parameter on a full line may be negative.",
  "From the starting point ~(1,0,-1)~, the displacement to P has components 1, −3, −2.",
  "Its scalar product with the direction is ~1-6-4=-9~. Division by the squared length 9 gives ~s=-1~.");
ask("Restrict the route","On the segment ~\\mathbf r=\\mathbf i-\\mathbf k+s(\\mathbf i+2\\mathbf j+2\\mathbf k)~, where ~0\\le s\\le2~, find s giving the nearest point to ~P(2,-3,-3)~.",
  line,start(11,-1,1),0,"Find the unrestricted minimum before applying the endpoint condition.",
  "The squared distance is ~(s-1)^2+(2s+3)^2+(2s+2)^2=9(s+1)^2+5~.",
  "The minimum on the full line is at ~s=-1~. In the allowed interval the smallest value occurs at ~s=0~.");

section("Measure height using the vector product",undefined,10,[6,7,9,10],
  "For a point A on a line with direction u, form a parallelogram using ~\\overrightarrow{AP}~ and u. Its area is ~|\\overrightarrow{AP}\\times\\mathbf u|~. Divide by base length ~|\\mathbf u|~ to get the perpendicular distance from P to the line. This gives a length directly. To locate the foot as well, use the line parameter.",
  ["Choose a convenient base","The line through ~A(1,0,0)~ has direction ~3\\mathbf j~. Let ~P(5,2,3)~. The product ~\\overrightarrow{AP}\\times3\\mathbf j=-9\\mathbf i+12\\mathbf k~ has length 15. Dividing by 3 gives distance 5, agreeing with the length of the displacement from ~(1,2,0)~ to P."]);
ask("Read the area first","The base of a parallelogram is ~\\mathbf u=2\\mathbf i~. Its other side is ~\\mathbf i+2\\mathbf k~. Find its area in square units.",
  area,start(0,0,0),4,"Only the component perpendicular to the base contributes.",
  "The vector product ~2\\mathbf i\\times(\\mathbf i+2\\mathbf k)=-4\\mathbf j~.",
  "Its magnitude is 4, the area of the full parallelogram.");
ask("Change the base length","The point ~P(1,0,2)~ is measured from the line ~\\mathbf r=s(4\\mathbf i)~. Find the perpendicular distance.",
  area,start(5,0,1),2,"Use the full area and the new base together.",
  "The product of ~\\overrightarrow{OP}~ with ~4\\mathbf i~ has length 8.",
  "Divide by the base length 4. The distance is 2, irrespective of how the line is scaled.");
ask("Keep the exact square","Take ~P(1,3,2)~ and the x-axis. Find the square of the shortest distance from P to that axis.",
  area,start(11,3,0),13,"The foot has the same x-coordinate as P.",
  "The nearest point is ~H(1,0,0)~. The vector HP has components 0, 3, 2.",
  "Its squared length is ~3^2+2^2=13~.");
ask("Compare an area with a distance","Let ~L:\\mathbf r=\\overrightarrow{OA}+s\\mathbf u~ with ~|\\mathbf u|=6~. Triangle APB has area 21, where ~\\overrightarrow{AB}=\\mathbf u~. Find the distance from P to L.",
  area,start(5,-2,0),7,"The triangle is half the parallelogram.",
  "The full parallelogram area is ~2(21)=42~.",
  "Divide by the base length to obtain ~42/6=7~.");
ask("Work with a sloping line","For ~P(4,3,2)~ and the line ~\\mathbf r=\\mathbf i+s(\\mathbf i+\\mathbf j)~, find the distance from P to the line.",
  area,start(0,1,1),2,"Use the starting point A at s equal to zero.",
  "Here ~\\overrightarrow{AP}=3\\mathbf i+3\\mathbf j+2\\mathbf k~. Its vector product with ~\\mathbf i+\\mathbf j~ is ~-2\\mathbf i+2\\mathbf j~.",
  "Divide ~\\sqrt8~ by ~\\sqrt2~ to get 2. The point ~(4,3,0)~ is directly below P on the line.");

section("Intersect the normal with a plane",undefined,11,[11,12,14,15],
  "For the plane ~\\mathbf r\\cdot\\mathbf n=d~ and point P with position vector p, the perpendicular through P is ~\\mathbf r=\\mathbf p+t\\mathbf n~. The plane condition gives ~t=(d-\\mathbf p\\cdot\\mathbf n)/(\\mathbf n\\cdot\\mathbf n)~. Use t to find H. Check that H lies in the plane and that PH is along the normal.",
  ["A negative step is valid","From ~P(4,3,1)~ to ~x+y=3~ follow the normal ~\\mathbf i+\\mathbf j~. Solve ~(4+t)+(3+t)=3~ for ~t=-2~. The foot is ~H(2,1,1)~ and ~\\overrightarrow{PH}=-2(\\mathbf i+\\mathbf j)~."]);
ask("Follow a known normal","For ~P(2,1,4)~ and ~x+2y+2z=3~, use ~\\mathbf r=\\overrightarrow{OP}+t(\\mathbf i+2\\mathbf j+2\\mathbf k)~. Find t at the foot.",
  foot,start(6,0,0),-1,"Substitute the normal line into the plane.",
  "The left side becomes ~2+t+2(1+2t)+2(4+2t)=12+9t~.",
  "Setting ~12+9t=3~ yields ~t=-1~.");
ask("Locate the plane foot","Give the coordinates of the perpendicular foot from ~P(2,1,4)~ to ~x+2y+2z=3~ in order.",
  foot,start(5,-1,0),[1,-1,2],"The displacement from P must be parallel to the plane normal.",
  "For the normal ~\\mathbf i+2\\mathbf j+2\\mathbf k~, the required step is ~(3-12)/9=-1~.",
  "Subtract the normal from the position of P. The result is ~H(1,-1,2)~, satisfying ~1-2+4=3~.","ordered");
ask("Reverse the normal path","Take ~P(2,1,4)~ and follow ~\\mathbf r=\\overrightarrow{OP}+t(-\\mathbf i-2\\mathbf j-2\\mathbf k)~ to the plane ~x+2y+2z=3~. Find t.",
  foot,start(5,0,1),1,"The same foot can be reached using the opposite direction.",
  "Along this path the left side decreases by 9 per step from 12.",
  "Thus ~12-9t=3~ and ~t=1~. The point is unchanged by the reversal.");
ask("Keep a fractional foot","Find the foot of the perpendicular from ~P(3,2,5)~ to ~x+y=2~. Give exact coordinates in order.",
  foot,start(7,-2,0),["3/2","1/2",5],"The z-coordinate stays fixed along the normal.",
  "Use ~Q(3+t,2+t,5)~. Then ~5+2t=2~, so ~t=-3/2~.",
  "Substitute to obtain ~H(3/2,1/2,5)~. The first two coordinates sum to 2.","ordered");
ask("Check two conditions","A point H on a plane is claimed to be the perpendicular foot from a point P outside the plane. What extra fact is sufficient to verify this?",
  foot,start(8,1,1),"PH is parallel to the plane normal","Membership alone allows many choices of H.",
  "The foot must be on the normal line through P. That line meets the plane in one point.",
  "A non-zero displacement PH parallel to the normal, together with membership, identifies that point uniquely.",
  ["PH is parallel to the plane","PH is parallel to the plane normal","H has the same x-coordinate as P","PH is a unit vector"]);

section("Turn the plane equation into a distance",undefined,10,[16,17,19],
  "With ~\\mathbf r\\cdot\\mathbf n=d~, the signed component from the plane to P along the chosen normal is ~c=(\\mathbf p\\cdot\\mathbf n-d)/|\\mathbf n|~. The distance is ~|c|~. Multiplying the entire equation by a negative number reverses the signed component and preserves the distance. Use the squared length of n only when finding a parameter on the normal line.",
  ["Separate parameter and distance","For ~P(1,2,3)~ and ~2x+y-2z=4~, the left side at P is −2. The normal has length 3, so the signed component is ~(-2-4)/3=-2~. The distance is 2. The parameter needed to reach the foot along this normal is ~6/9=2/3~."]);
ask("Measure a gap","Find the distance from ~P(3,1,-1)~ to ~2x+y-2z=3~.",
  gap,start(0,3,0),2,"Evaluate the left side and subtract the constant before dividing.",
  "The difference is ~2(3)+1-2(-1)-3=6~.",
  "The normal has length ~\\sqrt{4+1+4}=3~, so the distance is ~6/3=2~.");
ask("Keep the signed component","For ~P(-2,1,-1)~ and ~2x+y-2z=3~, give the signed component from the plane to P along ~2\\mathbf i+\\mathbf j-2\\mathbf k~.",
  gap,start(3,-2,0),"-4/3","Do not take the absolute value in this question.",
  "The difference from the constant is ~2(-2)+1-2(-1)-3=-4~.",
  "Divide by the normal length 3 to obtain ~-4/3~.");
ask("Compare two scales","Find the distance from ~P(-2,1,-1)~ to ~-4x-2y+4z=-6~.",
  gap,start(4,-2,1),"4/3","Scale the constant together with the normal.",
  "At P the left side is ~8-2-4=2~, whose difference from −6 is 8.",
  "The normal length is 6. The distance is ~8/6=4/3~.");
ask("Find the separation of parallel planes","Calculate the perpendicular distance between ~2x+y-2z=3~ and ~4x+2y-4z=24~.",
  gap,start(0,1,0),3,"Match the normals before comparing constants.",
  "Divide the second equation by 2 to obtain ~2x+y-2z=12~.",
  "The common normal has length 3, so the separation is ~|12-3|/3=3~.");
ask("Find both possible positions","Point ~P(h,1,-1)~ has distance 2 from ~2x+y-2z=3~. Give both real values of h.",
  gap,start(2,0,0),[-3,3],"P may lie on either side of the plane.",
  "The distance condition is ~|2h+1+2-3|/3=2~.",
  "Therefore ~|2h|=6~. Both ~h=3~ and ~h=-3~ satisfy the condition.");

section("Use the foot as a midpoint",undefined,12,[21,22,24,26],
  "Reflect P in a plane by continuing the perpendicular through its foot H an equal distance. For the image Q, ~\\overrightarrow{OQ}=2\\overrightarrow{OH}-\\overrightarrow{OP}~. The midpoint must lie in the plane and PQ must be parallel to the normal unless P is fixed. In three dimensions the same midpoint construction with a line foot gives a half-turn about the line.",
  ["Send a point across a wall","For ~P(4,1,-2)~ and the plane ~x=1~, the foot is ~H(1,1,-2)~. Thus ~Q(2-4,2-1,-4+2)=(-2,1,-2)~. The x-coordinate changes by twice the distance to the wall."]);
ask("Reflect in a sloping mirror","Reflect ~P(4,-1,1)~ in ~x-y=1~. Give Q in coordinate order.",
  mirror,start(5,2,0),[0,3,1],"Find H by moving along ~\\mathbf i-\\mathbf j~.",
  "The normal parameter is ~[1-(4+1)]/2=-2~, which gives ~H(2,1,1)~.",
  "Twice the position of H minus the position of P gives ~Q(0,3,1)~.","ordered");
ask("Move the mirror","Reflect the point ~P(4,-1,1)~ in the new plane ~x-y=3~. Give the new image in order.",
  mirror,start(3,2,1),[2,1,1],"The normal direction is unchanged, but the foot moves.",
  "The parameter along ~\\mathbf i-\\mathbf j~ is ~(3-5)/2=-1~, giving ~H(3,0,1)~.",
  "The vector from P to H is ~-\\mathbf i+\\mathbf j~. Take the same step again to reach ~Q(2,1,1)~.","ordered");
ask("Identify a fixed point","A point ~P(3,0,1)~ is reflected in ~x-y=3~. What distance separates it from its image?",
  mirror,start(10,1,1),0,"Check the equation before calculating a normal line.",
  "Substitution gives ~3-0=3~, so P is on the mirror.",
  "Its foot and image both coincide with P. The separation is zero.");
ask("Recover the mirror","The points ~P(5,-2,1)~ and ~Q(-1,4,1)~ are reflections of one another in ~x-y=d~. Determine d.",
  mirror,start(8,3,0),1,"The plane must bisect the segment PQ.",
  "The midpoint is ~H(2,1,1)~, so ~d=2-1=1~.",
  "The vector PQ has components −6, 6, 0, parallel to the normal. This verifies the mirror.");
ask("Use the image separation","A point P is 3.5 units from a plane. Its reflection is Q. Find PQ.",
  mirror,start(4,-2,1),7,"The mirror is a perpendicular bisector.",
  "The foot H lies between P and Q with ~PH=HQ=3.5~.",
  "Therefore ~PQ=3.5+3.5=7~ units.");
ask("Perform a half-turn about a line","Rotate ~P(4,1,1)~ by 180° about ~\\mathbf r=\\mathbf i-\\mathbf k+s(\\mathbf i+2\\mathbf j+2\\mathbf k)~. Give the image coordinates in order.",
  line,start(1,1,0),[0,3,1],"The foot on the axis is the midpoint of P and its image.",
  "Solving perpendicularity gives ~9s-9=0~. Thus ~H(2,2,1)~ lies on the axis and PH is perpendicular to it.",
  "A half-turn reverses the displacement HP. Subtract the position of P from twice that of H to get ~(0,3,1)~.","ordered");
ask("Reject an image with the right midpoint","A point ~P(1,0,2)~ is to be reflected in ~z=0~. A student suggests ~Q(3,0,-2)~. Why is this wrong?",
  mirror,start(4,0,0),"PQ is not perpendicular to the plane","Test the direction of PQ as well as its midpoint.",
  "The midpoint ~(2,0,0)~ belongs to the plane, and both points are two units from it.",
  "But PQ has components 2, 0, −4, so it is not parallel to the normal ~\\mathbf k~. The true image is ~(1,0,-2)~.",
  ["The midpoint is outside the plane","The two distances from the plane differ","PQ is not perpendicular to the plane","The points are on the same side"]);

section("Verify location and length",undefined,7,[28,29,30],
  "For a foot, verify membership and perpendicularity. For a distance, verify the sign and normalisation. For a reflection, verify the midpoint and the direction of the joining segment. A distance is zero exactly when the original point belongs to the target.",
  ["Choose the output","The point ~(2,5,1)~ is three units from ~y=2~. Its foot is ~(2,2,1)~, its image is ~(2,-1,1)~, and its separation from its image is six units. Each answer describes a different quantity."]);
ask("Exit · foot on a line","From ~P(3,4,5)~ drop a perpendicular to ~\\mathbf r=\\mathbf k+s(\\mathbf i+\\mathbf j)~. Give the exact coordinates of H in order.",
  line,start(0,2,0),["7/2","7/2",1],"The line point is ~(s,s,1)~.",
  "The condition is ~(s-3)+(s-4)=0~, so ~s=7/2~.",
  "This gives ~H(7/2,7/2,1)~. The two horizontal changes sum to zero, so PH is perpendicular to the line.","ordered");
ask("Exit · normalise the distance","Find the distance from ~P(-1,3,2)~ to ~2x-2y+z=6~.",
  gap,start(3,-3,0),4,"Take the absolute difference from the plane constant.",
  "At P the left side is ~-2-6+2=-6~, so the absolute difference is 12.",
  "The normal length is ~\\sqrt{4+4+1}=3~, giving distance ~12/3=4~.");
ask("Exit · reflect a point","Reflect ~P(2,1,4)~ in ~x+2y+2z=3~. Give the image coordinates in order.",
  mirror,start(9,-1,0),[0,-3,0],"Write the foot as a point on the normal through P.",
  "Solve ~12+9t=3~, giving ~t=-1~ and ~H(1,-1,2)~.",
  "The image is ~(2-2,-2-1,4-4)=(0,-3,0)~. Its midpoint with P is H.","ordered");

export const fp1ProjectionFeetDeck=assemble(advancedLessons.find(l=>l.id==="fp1ProjectionFeet")!,groups,cards,{model:mirror,seed:start(3,2,0)},{
  hook:"A surveyor needs the nearest point on a cable and the shortest distance to it. Which calculation gives both?",
  objective:"Locate perpendicular feet on lines and planes, compare two distance methods and reflect a point using its foot.",
  success:"I can verify membership and perpendicularity, distinguish a parameter from a length and check an image by its midpoint.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Distances and projections",
  homework:"Use P(5, 0, 2) and the plane x + 2y + 2z = 0. Locate the foot on the plane. Find the perpendicular distance. Reflect P in the plane and check the midpoint.",
  examples,notes:[
    ["Foot on a line","Set the dot product of the joining vector and the line direction to zero."],
    ["Line distance","Divide the parallelogram area by the length of its base."],
    ["Foot on a plane","Intersect the normal through the point with the plane."],
    ["Plane distance","Divide the absolute difference from the plane constant by the normal length."],
    ["Image","The foot is halfway between the point and its reflection."]
  ]
});
