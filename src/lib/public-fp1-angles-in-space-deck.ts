import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SpaceAnglesModel} from "./public-fp1-angles-in-space-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SpaceAnglesModel>();
const lines="fp1LineAngle",slope="fp1LineIncline",planes="fp1Dihedral",limits="fp1AngleLimits",solve="fp1AngleSolve";
const start=(...v:number[])=>[...v,0];

section("Distinguish lines from directed arrows",undefined,10,[1,2,4],
  "A line can be followed in either direction. Let u and v be non-zero direction vectors. For the smaller angle ~\\theta~ between lines use ~\\cos\\theta=|\\mathbf u\\cdot\\mathbf v|/(|\\mathbf u||\\mathbf v|)~. The absolute value gives an angle from 0° to 90°. For the angle between the two directed vectors themselves retain the sign. Use degree mode throughout.",
  ["Reverse one arrow","Take ~\\mathbf u=\\mathbf i+\\mathbf j~ and ~\\mathbf v=-\\mathbf i+\\mathbf k~. Their scalar product is −1 and the two lengths multiply to 2. The directed vectors have angle ~\\cos^{-1}(-1/2)=120^\\circ~. The smaller angle between the lines is ~60^\\circ~."]);
ask("Find the smaller angle","Two lines have directions ~\\mathbf i~ and ~-\\mathbf i+\\mathbf j~. Find their smaller angle in degrees.",
  lines,start(0,-1,0),45,"Take the magnitude of the scalar product.",
  "The scalar product is −1. The lengths are 1 and ~\\sqrt2~.",
  "The smaller angle satisfies ~\\cos\\theta=1/\\sqrt2~, giving ~45^\\circ~.");
ask("Retain the sign for arrows","Find the angle in degrees between the directed vectors ~\\mathbf i~ and ~-\\mathbf i+\\mathbf j~.",
  lines,start(6,-1,0),135,"The two arrows now have specified senses.",
  "Keep the negative value in ~\\cos\\theta=-1/\\sqrt2~.",
  "The angle is ~135^\\circ~. The supplement would be the smaller angle between the lines.");
ask("Use all three components","Lines have directions ~\\mathbf i+2\\mathbf j+2\\mathbf k~ and ~-2\\mathbf i-2\\mathbf j-\\mathbf k~. Give the exact cosine of their smaller angle.",
  lines,start(5,2,1),"8/9","Work with the ratio before taking any inverse cosine.",
  "The dot product is ~-2-4-2=-8~. Both directions have length 3.",
  "The cosine is ~|-8|/(3\\times3)=8/9~.");
ask("Translate a direction","Lines ~L:\\mathbf r=2\\mathbf k+s(\\mathbf i+\\mathbf k)~ and ~M:\\mathbf r=3\\mathbf j+t(\\mathbf j+\\mathbf k)~ have independent real parameters s and t. Find the smaller angle in degrees.",
  lines,start(10,1,0),60,"Only the vectors multiplying the parameters control the angle.",
  "The two direction vectors have scalar product 1 and each length is ~\\sqrt2~.",
  "Therefore ~\\cos\\theta=1/2~ and ~\\theta=60^\\circ~. The starting positions play no part.");
ask("Avoid an extra claim","Two lines in space have non-zero directions whose scalar product is zero. Which conclusion always follows?",
  lines,start(7,0,0),"Their directions are perpendicular","Separate an angle test from a position test.",
  "A zero scalar product makes the angle between directions ~90^\\circ~.",
  "The lines might be skew. A common point has to be checked separately.",
  ["They share a point","Their directions are perpendicular","They lie in one plane","They have the same direction"]);

section("Measure a line against a plane",undefined,10,[6,7,9,10],
  "For a line of direction u and a plane with normal n, first imagine the smaller angle ~\\alpha~ between u and the normal line. The angle ~\\theta~ from the plane is its complement. Thus ~\\theta=90^\\circ-\\alpha~ and ~\\sin\\theta=|\\mathbf u\\cdot\\mathbf n|/(|\\mathbf u||\\mathbf n|)~. The projection onto the plane gives the base of a right triangle.",
  ["Use the vertical component","A ramp follows ~4\\mathbf i+3\\mathbf k~ above the horizontal plane ~z=0~. The direction has length 5 and vertical component 3. Its inclination is ~\\sin^{-1}(3/5)\\approx36.9^\\circ~. The angle to the vertical is about ~53.1^\\circ~."]);
ask("Climb two units","A line with direction ~\\mathbf i+2\\mathbf k~ meets the plane ~z=0~. Find the inclination to the plane in degrees to one decimal place.",
  slope,start(5,2,0),"63.4","Use the normal k and take an inverse sine.",
  "The scalar product with the unit normal is 2. The direction length is ~\\sqrt5~.",
  "Hence ~\\theta=\\sin^{-1}(2/\\sqrt5)\\approx63.4^\\circ~.","precision");
ask("Take the complement","A support makes a smaller angle of 28° with a normal line to a roof. Find the angle between the support and the roof in degrees.",
  slope,start(0,2,1),62,"The normal line is at right angles to the roof.",
  "The angle to the roof and the smaller angle to its normal add to 90°.",
  "The required value is ~90-28=62~ degrees.");
ask("Find an exact sine","A line has direction ~2\\mathbf i-\\mathbf j-2\\mathbf k~. If its angle with the plane ~z=7~ is ~\\theta~, give ~\\sin\\theta~ exactly.",
  slope,start(6,-2,0),"2/3","The height of the plane does not affect the angle.",
  "Choose normal ~\\mathbf k~. Its dot product with the direction is −2, and the direction length is ~\\sqrt{4+1+4}=3~.",
  "Use the positive ratio ~\\sin\\theta=|-2|/3=2/3~.");
ask("Choose the correct ratio","A line with direction u makes an angle θ with a plane of normal n. Let ~q=|\\mathbf u\\cdot\\mathbf n|/(|\\mathbf u||\\mathbf n|)~. Which expression equals q for every inclination?",
  slope,start(7,-3,1),"sin θ","Test a horizontal line in a horizontal plane.",
  "The smaller angle to the normal is ~90^\\circ-\\theta~.",
  "Thus ~q=\\cos(90^\\circ-\\theta)=\\sin\\theta~. In particular q is zero for a line parallel to the plane.",
  ["cos θ","tan θ","sin θ","1 − sin θ"]);
ask("Handle a tilted plane","A line of direction ~\\mathbf i+2\\mathbf j+2\\mathbf k~ meets ~2x-y+2z=5~. Give its angle to the plane in degrees to one decimal place.",
  slope,start(1,1,0),"26.4","Use the three coefficients of the plane as a normal.",
  "The dot product is ~2-2+4=4~ and the lengths are 3 and 3.",
  "Hence ~\\sin\\theta=4/9~ and ~\\theta=\\sin^{-1}(4/9)\\approx26.4^\\circ~.","precision");

section("Use two normals for two planes",undefined,11,[11,12,14,15],
  "The smaller angle between planes equals the smaller angle between their normal lines. For non-zero normals n and m use ~\\cos\\theta=|\\mathbf n\\cdot\\mathbf m|/(|\\mathbf n||\\mathbf m|)~. A pair of intersecting planes can also enclose the supplementary angle. Read the requested angle carefully.",
  ["Read coefficients before constants","Compare ~x+y=4~ and ~x+z=-2~. Their normals are ~\\mathbf i+\\mathbf j~ and ~\\mathbf i+\\mathbf k~. Each has length ~\\sqrt2~, with scalar product 1. The smaller angle is 60°, and the obtuse angle is 120°."]);
ask("Use a vertical pair","Find the smaller angle in degrees between ~x=0~ and ~-x+y=0~.",
  planes,start(9,-1,0),45,"Read both normals, including the negative sign.",
  "Use ~\\mathbf i~ and ~-\\mathbf i+\\mathbf j~. Their scalar product is −1.",
  "Thus ~\\cos\\theta=1/\\sqrt2~, giving ~45^\\circ~.");
ask("Select the obtuse angle","Two planes are ~x+y=1~ and ~y-z=3~. Give the obtuse angle they form in degrees.",
  planes,start(3,2,1),120,"Calculate the smaller angle first.",
  "The normals have dot product 1 and lengths ~\\sqrt2~ and ~\\sqrt2~. The smaller angle is ~\\cos^{-1}(1/2)=60^\\circ~.",
  "The obtuse angle is ~180^\\circ-60^\\circ=120^\\circ~.");
ask("Test perpendicular sheets","For what real value of m are ~2x-y+3z=8~ and ~x+my-z=1~ perpendicular?",
  planes,start(4,0,0),-1,"The dot product of the two normals must vanish.",
  "The condition is ~2(1)-m+3(-1)=0~.",
  "Solving ~-1-m=0~ gives ~m=-1~.");
ask("Ignore a negative scale","Find the smaller angle in degrees between ~x-2y+z=4~ and ~-3x+6y-3z=7~.",
  planes,start(9,3,1),0,"Compare normal directions before calculating a ratio.",
  "The second normal is −3 times the first. The two normal lines have the same direction up to sign.",
  "The parallel planes have angle 0°. Coincidence would require the second constant to be −12.");
ask("Use an exact ratio before rounding","Find the smaller angle between ~2x-y+2z=5~ and ~x+2y-2z=1~ in degrees to one decimal place.",
  planes,start(2,-2,0),"63.6","Use inverse cosine for two plane normals.",
  "The normal lengths are both 3 and their dot product is ~2-2-4=-4~.",
  "Hence ~\\theta=\\cos^{-1}(4/9)\\approx63.6^\\circ~.","precision");

section("Check extreme cases",undefined,10,[16,17,19],
  "A line parallel to a plane or contained in it has angle 0° to the plane. A line parallel to its normal has angle 90°. Use these two checks whenever you are unsure whether you have calculated an angle or its complement. The direction vector and the normal must both be non-zero.",
  ["Test both endpoints","For the plane ~y=2~ take normal ~\\mathbf j~. A direction ~\\mathbf i+\\mathbf k~ has zero dot product with the normal, so its angle to the plane is 0°. A direction ~-4\\mathbf j~ is parallel to the normal, giving 90°."]);
ask("Aim straight through a plane","A line has direction ~p\\mathbf i+\\mathbf k~, where ~\\mathbf k~ is the vertical unit vector. Find the real parameter p for the line to be perpendicular to ~z=0~.",
  limits,start(1,1,0),0,"A perpendicular direction must be a multiple of the vertical unit vector.",
  "The horizontal component must vanish. It has value p.",
  "Hence ~p=0~. The vertical component remains 1, giving a valid direction.");
ask("Move within a level plane","Take the line ~\\mathbf r=3\\mathbf k+s(\\mathbf i-2\\mathbf j)~ and the plane ~z=3~. Give the angle between them in degrees.",
  limits,start(4,0,1),0,"The entire displacement is horizontal.",
  "The direction has scalar product zero with the normal ~\\mathbf k~.",
  "Its angle to the plane is 0°. The starting point also lies on the plane.");
ask("Separate a normal from the plane","The direction of a line is ~-4\\mathbf i+2\\mathbf j-6\\mathbf k~. Find its angle to the plane ~2x-y+3z=7~ in degrees.",
  limits,start(7,0,0),90,"Compare component ratios.",
  "The direction is −2 times the normal ~2\\mathbf i-\\mathbf j+3\\mathbf k~.",
  "Its angle to the normal line is zero. Its angle to the plane is therefore 90°.");
ask("Decide whether an angle exists","A proposed line has equation ~\\mathbf r=\\mathbf i+s(0\\mathbf i+0\\mathbf j+0\\mathbf k)~. What is its angle to the plane ~x=0~?",
  limits,start(4,1,1),"Undefined","Test whether changing s produces a displacement.",
  "Every value of s gives the same point. The direction has zero length.",
  "There is no line direction from which to measure an angle, so the angle is undefined.",
  ["0°","45°","90°","Undefined"]);
ask("Test for parallelism with a plane","The direction ~\\mathbf i+t\\mathbf j+2\\mathbf k~ makes angle zero with the plane ~3x+y-z=1~. Find t.",
  limits,start(7,-1,1),-1,"For angle zero the direction is perpendicular to the normal.",
  "The dot product is ~3+t-2~.",
  "Equating this to zero gives ~t=-1~. The angle alone does not determine whether the line lies in the plane.");

section("Work backwards from an angle",undefined,12,[21,22,24,26],
  "When an angle is given, write its exact sine or cosine in the correct formula. Keep the absolute value until you square the equation. Reject any zero direction and check all candidate values in the original angle condition. Opposite signs of one component can give the same inclination.",
  ["Find both unknowns","A direction ~t\\mathbf i+3\\mathbf j~ makes a 45° angle with ~x=0~. The sine equation is ~|t|/\\sqrt{t^2+9}=1/\\sqrt2~. Squaring gives ~2t^2=t^2+9~, so ~t=\\pm3~. Both are non-zero directions giving the required ratio."]);
ask("Find both slopes","A line of direction ~p\\mathbf i+2\\mathbf j~ makes a 45° angle with the plane ~x=0~. Find both possible values of p.",
  solve,start(4,1,0),[-2,2],"Use the x-component in the numerator of the sine formula.",
  "Squaring ~|p|/\\sqrt{p^2+4}=1/\\sqrt2~ gives ~2p^2=p^2+4~.",
  "Hence ~p^2=4~. Both ~p=2~ and ~p=-2~ give the required inclination.");
ask("Preserve the requested sign","A line with direction ~p\\mathbf i+\\mathbf j~ has angle 45° to the plane ~x=0~. Find the negative value of p.",
  solve,start(8,-2,1),-1,"The two component magnitudes must match.",
  "The squared sine condition is ~p^2/(p^2+1)=1/2~, giving ~p^2=1~.",
  "The negative solution is ~p=-1~, which gives the correct sine.");
ask("Recover a positive component","The direction ~h\\mathbf i+4\\mathbf j~ makes angle θ with ~x=2~. Given ~\\sin\\theta=3/5~ and ~h>0~, find h.",
  solve,start(10,2,0),3,"Use the normal i to the plane.",
  "The equation ~h/\\sqrt{h^2+16}=3/5~ yields ~25h^2=9h^2+144~.",
  "Hence ~h^2=9~, giving ~h=3~. Its direction has length 5.");
ask("Find a plane from a plane angle","The planes ~x=0~ and ~qx+2y=3~ meet at a smaller angle of 45°. Find both real values of q.",
  planes,start(8,1,0),[-2,2],"Apply cosine to the two normal vectors.",
  "We need ~|q|/\\sqrt{q^2+4}=1/\\sqrt2~. Squaring gives ~2q^2=q^2+4~.",
  "Both ~q=2~ and ~q=-2~ work. The second normal is non-zero for either choice.");
ask("Use a line angle instead","Two lines have directions ~\\mathbf i~ and ~p\\mathbf i+3\\mathbf j~. The cosine of their smaller angle is ~4/5~. Find p if ~p<0~.",
  lines,start(0,-2,0),-4,"Use the absolute dot product for the smaller angle.",
  "Squaring ~|p|/\\sqrt{p^2+9}=4/5~ gives ~25p^2=16p^2+144~.",
  "So ~p^2=16~. Only ~p=-4~ meets the sign restriction.");
ask("Solve an oblique condition","A line of direction ~t\\mathbf i+\\mathbf j+\\mathbf k~ makes angle 45° with the plane ~x+y=2~. Find all real t.",
  solve,start(3,2,1),"1/2","Use normal ~\\mathbf i+\\mathbf j~ and include its length.",
  "The squared sine equation is ~(t+1)^2/[2(t^2+2)]=1/2~. Expanding gives ~2t+1=2~.",
  "Thus ~t=1/2~. The ratio in the original equation is ~(3/2)/[(3/2)\\sqrt2]=1/\\sqrt2~.");
ask("Diagnose a lost solution","A solution to ~|p|/\\sqrt{p^2+4}=1/\\sqrt2~ lists only ~p=2~. With no sign restriction, which value has been missed?",
  solve,start(3,2,0),-2,"Inspect how the equation changes when p is replaced by its negative.",
  "The numerator and denominator have the same values for p and −p.",
  "Substitution of −2 gives ~2/\\sqrt8=1/\\sqrt2~, so −2 must also be listed.");

section("Choose the angle before calculating",undefined,7,[28,29,30],
  "Use directions for lines and normals for planes. When you compare like objects use cosine. When you compare a line with a plane use sine. A named obtuse angle or an angle between directed vectors can require a different final step.",
  ["Decide what the ratio represents","A positive normalised dot product of ~1/2~ gives 60° for the smaller angle between two lines. For a line direction compared with a plane normal, the same ratio gives 30° for the inclination."]);
ask("Exit · use the complementary angle","A line direction makes an angle of 113° with a chosen normal vector to a plane. Find the inclination of the line to the plane in degrees.",
  slope,start(4,-1,0),23,"Convert to the smaller angle with the normal line first.",
  "The smaller angle to the normal is ~180-113=67~ degrees.",
  "The inclination is ~90-67=23~ degrees.");
ask("Exit · identify the angle between planes","Find the smaller angle in degrees between ~x+y=6~ and ~x-y+2z=3~.",
  planes,start(4,0,1),90,"Test the scalar product of the normals first.",
  "The normals ~\\mathbf i+\\mathbf j~ and ~\\mathbf i-\\mathbf j+2\\mathbf k~ have scalar product ~1-1+0=0~.",
  "Both are non-zero, so the planes meet at 90°.");
ask("Exit · find a height component","A rail runs along ~3\\mathbf i+4\\mathbf j+p\\mathbf k~. It makes an angle of 45° with the horizontal plane ~z=0~. Find both possible values of p.",
  solve,start(1,-2,0),[-5,5],"Find the length of the horizontal projection.",
  "The projected length is ~\\sqrt{3^2+4^2}=5~. Thus ~\\tan45^\\circ=|p|/5~.",
  "Both ~p=-5~ and ~p=5~ give the required angle. The sign indicates whether the directed step rises or falls.");

export const fp1SpaceAnglesDeck=assemble(advancedLessons.find(l=>l.id==="fp1SpaceAngles")!,groups,cards,{model:slope,seed:start(0,2,0)},{
  hook:"A support leans 20° away from the vertical. Would you call its slope 20° or 70°? Identify the reference surface first.",
  objective:"Find angles between lines and planes, choose the required complement or supplement and solve for an unknown component.",
  success:"I can explain when to use the absolute value, choose sine or cosine and check all valid directions.",
  codes:"9231 Further Pure Mathematics 1 · 1.6 Vectors · Angles between lines and planes",
  homework:"Use a line of direction 2i + j + 2k and the plane x + 2y + 2z = 5. Find the cosine of the smaller angle to the normal. Give the inclination in degrees to one decimal place. Find the smaller angle between this plane and x − 2y + 2z = 1 to one decimal place.",
  examples,notes:[
    ["Two lines","Use the smaller angle between their direction lines."],
    ["Two planes","Compare normal vectors by cosine."],
    ["One of each","Use sine for the angle between a line and a plane."],
    ["Orientation","Keep the dot product sign for an angle between directed vectors."],
    ["Unknown component","Check both signs and exclude a zero direction."]
  ]
});
