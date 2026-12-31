import {advancedLessons} from "./public-advanced-lessons";
import type {FMSuspensionModel} from "./public-fm-suspension-of-rigid-bodies-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMSuspensionModel>();
const a="fmSuspensionTurn",b="fmSuspensionPlate",c="fmSuspensionL",d="fmSuspensionCylinder",e="fmSuspensionInverse";
const start=(...v:number[])=>[...v,0];

section("Why the centre hangs below the pin",undefined,10,[1,2,4],
  "A freely suspended rigid body is supported at a smooth pin P and acted on by gravity alone apart from the pin reaction. The weight W acts vertically down at G. Its anticlockwise-positive moment about P is ~-W(x_G-x_P)~ in fixed horizontal and vertical axes. At equilibrium this moment vanishes. If G is below P, a small turn raises G and gravity tends to restore the position. Directly above P the equilibrium is unstable. If G coincides with P all orientations have the same potential energy.",
  ["Same zero moment, different stability","A body of weight 20 N has G exactly 0.6 m from its pin. In the lowest position the weight has zero moment. Turn it until G lies 0.3 m to the right of the pin. Gravity then gives ~-20(0.3)=-6~ N m, a clockwise moment towards the lowest position. Directly above the pin the moment is again zero, but the gravitational potential energy exceeds that of the lowest position by ~20(1.2)=24~ J. A small disturbance allows it to fall."]);
ask("Choose a stable orientation","A rigid body hangs from P under its own weight and a pin reaction, with ~G\\ne P~. Where is G in stable equilibrium?",
  a,start(0,0,0),"Directly below P","First make the weight moment zero and then consider a small rotation.",
  "The line of action of the weight must pass through P. This permits a position above or below.",
  "The position below P gives the lowest gravitational potential energy. A small displacement raises G.",["Directly above P","Directly below P","Horizontally level with P"]);
ask("Determine a restoring moment","A body weighs 35 N. At a trial orientation G lies 0.4 m to the right of its pin. Find the signed weight moment in N m with anticlockwise positive.",
  a,start(3,0,1),-14,"Use the horizontal offset from the pin.",
  "The weight acts downward to the right. Its tendency is clockwise.",
  "Thus the signed moment is ~-35(0.4)=-14~ N m.");
ask("Interpret a central pin","A plate is pinned through its centre of mass and subject only to gravity and the pin force. What does gravity select?",
  a,start(5,1,0),"No preferred orientation","Track the height of G while turning the plate.",
  "G is fixed at the pin. Its height and the potential energy are constant.",
  "The moment of the weight vanishes for every orientation. This is neutral equilibrium.",["No preferred orientation","The longest edge must be vertical","The shortest edge must be horizontal"]);
ask("Compare the highest and lowest positions","A freely pivoted body weighs 18 N and ~PG=0.75~ m. Find the gravitational potential energy difference in joules between G directly above and directly below P.",
  a,start(8,0,0),27,"Find the vertical separation of the two extreme positions.",
  "The change of height is ~2(0.75)=1.5~ m.",
  "The magnitude of the potential energy change is ~18(1.5)=27~ J.");
ask("Find the support force","A 3.2 kg rigid body hangs in equilibrium from a single smooth pin. The only other force is gravity. Taking ~g=10~ m/s², find the horizontal and upward components of the pin reaction in N.",
  a,start(11,1,1),[0,32],"Force balance is still required even when the moment vanishes.",
  "The weight is 32 N vertically down. There is no other horizontal force.",
  "The reaction must be ~(0,32)~ N to give zero resultant.","ordered");

section("Keep the geometry attached to the body",undefined,10,[6,7,9,10],
  "Draw P and G before the body turns. In the final stable position PG points vertically down. The angle between PG and an edge stays fixed because the body is rigid. If the original edge was upright, its acute angle to the final vertical has tangent ~\\lvert x_G-x_P\\rvert/\\lvert y_G-y_P\\rvert~ when the denominator is nonzero. For the angle to a perpendicular edge exchange the two lengths.",
  ["Suspend a rectangle from its corner","A uniform rectangular lamina is 6 m wide and 4 m high. It is suspended from its top left corner P. Originally ~G-P=(3,-2)~ m. Hence ~PG=\\sqrt{13}~ m. In the hanging position the original left edge makes an acute angle ~\\theta~ to the vertical with ~\\tan\\theta=3/2~. The top edge makes the complementary angle to the vertical, with tangent ~2/3~. Its angle to the horizontal has tangent ~3/2~ again."]);
ask("Translate to the pin","A plate has centre ~G=(6,4)~ m and pin ~P=(2,9)~ m in body coordinates. Find the components of the displacement from P to G, x then y.",
  b,start(0,0,0),[4,-5],"Subtract the starting point from the endpoint.",
  "The horizontal component is ~6-2=4~ m.",
  "The vertical component is ~4-9=-5~ m. Thus ~G-P=(4,-5)~ m.","ordered");
ask("Calculate the stable drop","The original displacement from pin to centre is ~(-5,-12)~ cm. How many centimetres below the pin is the centre when the rigid body hangs stably?",
  b,start(3,1,0),13,"Rotation leaves the distance PG unchanged.",
  "The distance is ~\\sqrt{(-5)^2+(-12)^2}=\\sqrt{169}=13~ cm.",
  "PG is vertical in the stable position, so the entire 13 cm is a vertical drop.");
ask("Find the angle of a short side","A uniform rectangular plate is 10 cm wide and 6 cm high. It hangs from the top right corner. Find the tangent of the acute angle between an originally vertical side and the vertical after suspension.",
  b,start(6,0,1),"5/3","Use the offsets from the pin to the midpoint.",
  "The original offsets are ~-5,-3~ cm. The adjacent length for the angle to an originally vertical side is 3 cm.",
  "Thus the required tangent is ~5/3~. The sign of the horizontal offset affects the direction of rotation only.");
ask("Change the reference edge","A rectangular plate 12 cm wide and 8 cm high is suspended by its top left corner. What is the tangent of the acute angle between its original top edge and the final vertical?",
  b,start(8,1,1),"2/3","The reference edge is along the original horizontal.",
  "PG originally has a horizontal component of 6 cm and a downward component of 4 cm.",
  "The angle to the top edge has tangent ~4/6=2/3~. This angle is unchanged when PG becomes vertical.");
ask("Measure the vertical descent","A body initially has G 8 cm right and 6 cm below its pin. Find how far G descends in centimetres when moved to stable equilibrium.",
  b,start(12,0,1),4,"Subtract the original vertical drop from the final drop.",
  "We have ~PG=\\sqrt{8^2+6^2}=10~ cm. The final position puts G 10 cm below P.",
  "G was already 6 cm below P, so it descends a further 4 cm.");

section("Find G before turning a composite body",undefined,11,[11,12,14,15],
  "A composite plate can be analysed while it is still easy to measure. Choose one origin for all pieces and calculate the centre by signed first moments. Translate this centre to a displacement from the suspension point. Only then find the requested angle. A centre in a cut-out is still the point through which the resultant weight acts.",
  ["Suspend an L at its top left corner","In metres a uniform L consists of an 8 by 2 foot with lower left corner O and a 2 by 4 upright above the left end. The weights are proportional to 16 and 8, at ~(4,1)~ and ~(1,4)~. Hence ~G=(3,2)~. The pin is ~P=(0,6)~, so ~G-P=(3,-4)~. The stable drop is 5 m. The original upright makes an angle to the vertical with tangent ~3/4~. The weight line passes through the pin in the final position."]);
ask("Weight two rectangle centres","A uniform plate consists of two non-overlapping rectangles of areas 12 and 6 cm² with centres ~(3,1)~ and ~(1,4)~ cm. Find the centre coordinates in cm.",
  c,start(0,0,0),["7/3",2],"Use the area ratio ~2:1~.",
  "The first moments using areas are ~12(3)+6(1)=42~ and ~12(1)+6(4)=36~.",
  "Dividing by the area 18 gives ~G=(7/3,2)~ cm.","ordered");
ask("Use a pin away from the origin","A composite plate with centre ~(7/3,2)~ cm is pinned at ~(1,6)~ cm. Find the tangent of the acute angle of its originally vertical edge to the final vertical.",
  c,start(3,1,0),"1/3","Form the offsets from the pin first.",
  "We have ~\\Delta x=7/3-1=4/3~ cm and ~\\Delta y=2-6=-4~ cm.",
  "The tangent is ~(4/3)/4=1/3~.");
ask("Remove a corner before hanging","A uniform 8 cm by 6 cm rectangle has lower left corner O. Remove the rectangle ~4\\le x\\le8,3\\le y\\le6~. Find the remaining centre coordinates in cm.",
  c,start(5,0,1),["10/3","5/2"],"Use negative area at the actual centre of the removed corner.",
  "The remaining area is 36 cm². The area moments are ~48(4)-12(6)=120~ and ~48(3)-12(9/2)=90~.",
  "Dividing by 36 yields ~G=(10/3,5/2)~ cm.","ordered");
ask("Suspend the cut plate","A plate has centre ~(10/3,5/2)~ cm and hangs stably from the corner ~(1,6)~ cm. Find the tangent of the angle between its original horizontal base and the final horizontal.",
  c,start(8,1,1),"2/3","Use the equivalent angle of the original upright to the final vertical.",
  "The horizontal offset is ~7/3~ and the downward offset is ~7/2~ cm.",
  "Their ratio is ~(7/3)/(7/2)=2/3~. Rotating both reference directions through a right angle preserves the required angle.");
ask("Include a point load","A plate of mass 3 kg has centre ~(2,2)~ m. A fixed 1 kg clip is at ~(6,2)~ m. The assembly hangs from ~(0,6)~ m. Find the vertical distance PG in metres at stable equilibrium.",
  c,start(13,1,0),5,"Find the new G before calculating its distance from P.",
  "The new centre is ~((3(2)+6)/4,2)=(3,2)~ m.",
  "The original displacement from P is ~(3,-4)~ m. Its length and the final vertical drop are 5 m.");

section("Distinguish an axis from a plane",undefined,10,[16,17,19],
  "For a uniform cylinder hanging from a point P on the upper circular rim, take the axial section through P and G. The radius r and half-height ~h/2~ are perpendicular. In stable equilibrium the angle of the cylinder axis to the vertical has tangent ~2r/h~. The angle between the base plane and the vertical line is the complement of the angle between its normal and that line. Its tangent is ~h/(2r)~. Use a true side view to measure angles.",
  ["A cylinder suspended at its rim","A cylinder has radius 3 cm and height 8 cm. Its centre is 4 cm from the top plane and 3 cm horizontally from P in the axial section. Therefore ~PG=5~ cm. The acute angle of the axis to the vertical has tangent ~3/4~. The angle of the base plane to the vertical has tangent ~4/3~. The base plane makes an angle with the horizontal plane whose tangent is ~3/4~ since their normals form that angle."]);
ask("Choose a useful section","A uniform cylinder is suspended from a point on its rim. Which section shows the true right triangle for the suspension angles?",
  d,start(0,0,0),"The plane containing the axis and the pin","The line PG and the cylinder axis must both be visible without foreshortening.",
  "The centre G is on the cylinder axis. The plane through this axis and the pin contains PG.",
  "Use this axial plane. A circular section would omit the vertical offset along the cylinder.",["The plane containing the axis and the pin","Any circular cross-section","A plane tangent at the pin"]);
ask("Find an axis angle","A solid uniform cylinder of radius 2 cm and height 10 cm hangs from its top rim. Find the tangent of the acute angle between its axis and the vertical.",
  d,start(3,1,0),"2/5","The axial distance to G is half the height.",
  "The original offsets from the pin have magnitudes 2 and 5 cm.",
  "The tangent to the axis angle is ~2/5~.");
ask("Find a plane angle","A uniform cylinder of radius 2 cm and height 10 cm hangs stably from the top rim. Find the tangent of the angle between its circular base plane and the vertical line.",
  d,start(5,0,1),"5/2","The plane is perpendicular to the cylinder axis.",
  "The tangent of the axis angle is ~2/5~ using radius and half-height.",
  "The required angle is complementary. Its tangent is ~5/2~.");
ask("Use the actual axial centre","A composite solid has G on its axis 7 cm beneath the top plane. A rim pin in that plane is 4 cm from the axis. Find the tangent of the angle between the axis and the vertical when suspended.",
  d,start(8,1,1),"4/7","Use the given distance to G even if it is not half the solid height.",
  "The axial section gives horizontal and axial lengths of 4 cm and 7 cm.",
  "When PG is vertical, its angle to the axis has tangent ~4/7~.");
ask("Reconstruct a cylinder dimension","A uniform cylinder suspended by a rim point has radius 6 cm. Its centre hangs 10 cm below the pin. Find the full cylinder height in cm.",
  d,start(12,0,1),16,"Use the right triangle in the original axial section.",
  "The distance from the top plane to G is ~\\sqrt{10^2-6^2}=8~ cm.",
  "The centre is halfway up the axis, so the height is 16 cm.");

section("Solve for the suspension point",undefined,12,[21,22,24,26],
  "For a chosen final vertical direction through G, draw the corresponding line in the body’s original coordinates. Its intersection with the permitted edge gives a possible pin. An acute angle alone can allow two directions, so test both and reject points outside the body. A point originally below G can still support the body after a half-turn.",
  ["Two solutions on the upper edge","A uniform 10 cm by 6 cm rectangle occupies the first quadrant with lower left corner O. Its pin is ~(s,6)~ and ~G=(5,3)~. For an originally upright edge to hang at angle ~\\theta~ to the vertical with ~\\tan\\theta=2/3~, require ~\\lvert5-s\\rvert/3=2/3~. Hence ~s=3~ or 7 cm. Both lie on the top edge. The rotations are in opposite senses."]);
ask("Hang a triangle with its base level","A uniform triangular plate has vertices ~(0,0),(8,0),(4,6)~ m. It is suspended by a point on its original base. Find the pin x coordinate in metres for that base to be horizontal in stable equilibrium.",
  e,start(0,0,0),4,"The segment from pin to centre must be perpendicular to the base.",
  "The vertex mean gives ~G=(4,2)~ m. The pin on ~y=0~ must therefore lie at ~x=4~ m.",
  "Initially G is above this pin. A half-turn places G below it and the base is level.");
ask("Move one vertex","A uniform triangle has vertices ~(0,0),(8,0),(7,9)~ m. Where on the original horizontal base should it be pinned to keep that edge level after suspension? Give the x coordinate in metres.",
  e,start(2,1,0),5,"Use the projection of G onto the base.",
  "The centre has x coordinate ~(0+8+7)/3=5~ m.",
  "A pin at ~(5,0)~ puts PG perpendicular to the base, so the edge becomes horizontal after the stable half-turn.");
ask("Allow both turn directions","A plate has ~G=(6,3)~ cm. Its pin ~P=(s,7)~ cm may move over ~0\\le s\\le12~. The tangent of the acute angle between an originally vertical edge and the final vertical must be ~3/4~. Give both values of s in increasing order.",
  e,start(4,0,1),[3,9],"Use an absolute horizontal difference.",
  "The vertical difference is 4 cm. The condition is ~\\lvert6-s\\rvert/4=3/4~, hence ~\\lvert6-s\\rvert=3~.",
  "This gives ~s=3,9~ cm. Both lie on the permitted edge.","ordered");
ask("Restrict an inverse solution","A plate has centre ~(2,1)~ m. The pin must lie at ~(s,5)~ with ~0\\le s\\le6~ m. Find s if the angle between an originally upright edge and the final vertical has tangent ~3/4~.",
  e,start(7,1,1),5,"Calculate both algebraic candidates before checking the edge.",
  "The condition ~\\lvert2-s\\rvert=3~ gives ~s=-1~ or ~s=5~.",
  "Only ~s=5~ m lies in the permitted interval.");
ask("Find an angle from a target drop","A pin has a height coordinate 4 cm greater than G in the original diagram. The target stable drop PG is 5 cm. Find the magnitude of the required horizontal offset in cm.",
  e,start(9,0,0),3,"The stable drop equals the length of PG in the initial diagram.",
  "The horizontal offset x satisfies ~x^2+4^2=5^2~.",
  "Hence ~\\lvert x\\rvert=3~ cm. Either side may be possible, depending on the permitted edge.");
ask("Use two suspension tests","A plate is hung from two different pins in turn. Two distinct nonparallel vertical lines are traced on the plate in the stable positions. How is G determined in the plate’s own coordinates?",
  e,start(12,1,0),"Intersect the two traced lines","Think about the line through each pin in equilibrium.",
  "Each traced line contains G because the weight has zero moment about its pin.",
  "The lines are not parallel, so their unique intersection gives G.",["Average the pin positions","Intersect the two traced lines","Use the midpoint of the longest edge"]);
ask("Locate an intersection","Two suspension lines on a plate have equations ~y=2x-1~ and ~y=8-x~ in cm. Give the coordinates of G in cm.",
  e,start(16,0,1),[3,5],"Solve the two line equations simultaneously.",
  "Equating heights gives ~2x-1=8-x~, so ~3x=9~ and ~x=3~.",
  "Substitution gives ~y=5~. The centre lies at ~(3,5)~ cm.","ordered");

section("Report a direction without ambiguity",undefined,7,[28,29,30],
  "Give the suspension point, the centre and the unchanged distance between them. State whether the reference is an edge, an axis or a plane, then name the other direction. Check the correct orientation by placing G below the pin. If the question asks only for an angle, the direction of the turn may still be useful to verify your diagram.",
  ["An asymmetric plate with a clip","A 4 kg plate centred at ~(3,2)~ cm has a 2 kg clip at ~(0,5)~ cm. Its combined centre is ~((12+0)/6,(8+10)/6)=(2,3)~ cm. A pin at ~(5,7)~ gives displacement ~(-3,-4)~ cm. In stable equilibrium G is 5 cm below the pin. An original upright makes an angle with tangent ~3/4~ to the vertical. The original horizontal edge makes an angle with tangent ~4/3~ to that same vertical."]);
ask("Exit · Give the moment sign","A 24 N plate is displaced so that G lies 0.5 m left of the pin. Find the weight moment in N m, anticlockwise positive.",
  a,start(4,0,0),12,"A downward force on the left turns anticlockwise.",
  "The signed horizontal arm is ~-0.5~ m and the force is ~-24~ N.",
  "The moment is ~(-0.5)(-24)=12~ N m.");
ask("Exit · Determine a hanging distance","Relative to a pin the original centre has horizontal offset 9 cm and downward offset 12 cm. How many centimetres below the pin is G at stable equilibrium?",
  b,start(8,1,1),15,"Rigid motion preserves distance.",
  "We have ~PG^2=9^2+12^2=225~.",
  "The stable drop is ~PG=15~ cm.");
ask("Exit · Check the reference plane","A cylinder of radius 4 cm and height 12 cm hangs by its rim. Find the tangent of the angle between the base plane and the vertical.",
  d,start(13,0,0),"3/2","Use the complement of the axis angle.",
  "The axis angle has tangent ~4/6=2/3~.",
  "The tangent for the base plane is ~6/4=3/2~.");

export const fmSuspensionDeck=assemble(advancedLessons.find(l=>l.id==="fmSuspension")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why can the same plate be in equilibrium with its centre either above or below the pin, but hang stably in only one of those positions?",
  objective:"Find a centre of mass before suspension and use its position to predict the hanging direction.",
  success:"I can distinguish stable, unstable and neutral positions and give an angle to a specified edge, axis or plane.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A plate consists of two non-overlapping uniform rectangles of equal surface density. The foot measures 6 cm by 2 cm with lower left corner O. An upright 2 cm by 4 cm sits on the left end of the foot. Find G. Hang the plate from (0, 6) cm and find the tangent of the angle between the original upright and the vertical. Locate a pin on the edge from (0, 6) to (2, 6) cm that makes this tangent equal to one sixth.",
  examples,notes:[
    ["Equilibrium","Under gravity alone apart from the pin, the weight line must pass through P."],
    ["Stability","The lowest position of G is stable when G and P differ."],
    ["Geometry","Find the displacement from P to G before turning the diagram."],
    ["Plane","Use the complement of the angle to its normal."],
    ["Inverse","Check both horizontal directions and the permitted pin interval."]
  ]
});
