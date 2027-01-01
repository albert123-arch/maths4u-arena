import {advancedLessons} from "./public-advanced-lessons";
import type {FMEquilibriumReviewModel} from "./public-fm-advanced-equilibrium-and-exam-modelling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMEquilibriumReviewModel>();
const a="fmEquilibriumReviewHang",b="fmEquilibriumReviewRatio",c="fmEquilibriumReviewCable",d="fmEquilibriumReviewRange",e="fmEquilibriumReviewSign";
const start=(...v:number[])=>[...v,0];

section("Cut a plate and hang it",undefined,10,[1,2,4],
  "Set an origin and axes before taking moments of mass. Replace a uniform cut-out by a negative mass at its own centre. With constant surface density, signed areas give the same weighted mean. To hang the plate from P, first find G in the original axes. In stable suspension the line PG turns to the downward vertical. Refer the angle to a named edge.",
  ["A sign with a missing corner","From a uniform 10 m by 6 m rectangle remove the top right 4 m by 3 m corner. Use the bottom left as origin. The remaining area is 48 square metres. ~G=((60(5)-12(8))/48,(60(3)-12(4.5))/48)=(17/4,21/8)~. Pin at ~(2,6)~. The horizontal displacement is ~9/4~ m and the initial drop is ~27/8~ m. The originally vertical side turns clockwise through an angle whose tangent is ~2/3~."]);
ask("Select the removed centre","An 8 m wide, 6 m high rectangular sheet loses a 2 m square from the top right. With origin at bottom left and axes right and up, give the coordinates of the removed centre in metres.",
  a,start(0,0,0),[7,5],"Find the midpoints of the removed coordinate intervals.",
  "The square occupies ~6\\le x\\le8~ and ~4\\le y\\le6~.",
  "Its centre is ~(7,5)~. Use this point with negative area in the composite calculation.","ordered");
ask("Find the remaining centre","A uniform 8 m by 6 m sign loses the top right 2 m square. Find the remaining centre from bottom left, giving x and y in metres.",
  a,start(4,0,0),["41/11","31/11"],"Subtract the removed first moments and divide by the remaining area.",
  "The area is ~48-4=44~. The moments are ~48(4)-4(7)=164~ and ~48(3)-4(5)=124~.",
  "Dividing by 44 gives ~(41/11,31/11)~ m. Both coordinates move away from the cut.","ordered");
ask("Suspend the cut sign","A plate has centre ~(41/11,31/11)~ m and hangs from ~(2,6)~ m. Find the tangent of the acute angle an originally vertical edge makes with the vertical in stable suspension.",
  a,start(8,0,0),"19/35","Use the right triangle with hypotenuse PG before the turn.",
  "The displacement right is ~19/11~ m and the drop is ~35/11~ m.",
  "PG must turn to the vertical. The tangent of the turn is ~19/35~.");
ask("Make the base level","From a uniform 8 m by 6 m rectangle remove a 4 m square at the top right. A pin on the remaining top edge must let the base hang level in its original orientation. How far from the left edge in metres should it be?",
  a,start(12,1,1),3,"Locate the horizontal coordinate of the centre.",
  "The remaining area is 32 and its first moment about the left edge is ~48(4)-16(6)=96~.",
  "~x_G=3~ m lies on the interval from 0 to 4. A pin above G there keeps the base level.");
ask("Detect the turn","A plate has centre ~(3,2.5)~ and pin ~(4,6)~ in axes right and up. In which direction does it start to turn when released from rest under gravity?",
  a,start(16,1,1),"Anticlockwise","Take the moment of the weight about the pin.",
  "The weight line lies one unit left of the pin. A downward force there gives an anticlockwise moment.",
  "The moment is non-zero, so the original orientation is not equilibrium.",["Anticlockwise","Clockwise","It stays still"]);

section("Recover a density from a balance point",undefined,10,[6,7,9,10],
  "For two joined panels at centres ~x_1<x_2~, a measured centre c requires ~m_1(c-x_1)=m_2(x_2-c)~. Convert each area to mass using its own surface density. Check that c lies strictly between the two centres for finite positive masses. A measured centre can determine a mass ratio even when the absolute masses are unknown.",
  ["A frame with two materials","Two 3 m high panels are joined side by side. From left to right their widths are 2 m and 4 m. Their centres are at 1 m and 4 m. If the combined centre is at 3 m, then ~6\\rho_1(2)=12\\rho_2(1)~. The densities are equal, consistent with a uniform 6 m rectangle."]);
ask("Weigh the second panel","A 4 m high right panel has width 2 m and surface density ~1/4~ kg per square metre. Find its mass in kg.",
  b,start(0,0,0),2,"Multiply the area by the surface density.",
  "The panel area is ~4(2)=8~ square metres.",
  "Its mass is ~8/4=2~ kg.");
ask("Equal masses with different widths","Adjacent 4 m high panels have widths 4 m and 2 m, left to right. The respective densities are 1 and 2 kg per square metre. Find the combined centre in metres from the left edge.",
  b,start(7,0,0),"7/2","Locate each centre from the same origin.",
  "The masses are 16 kg and 16 kg. The centres are at 2 m and 5 m.",
  "The equal masses give ~\\bar x=(2+5)/2=7/2~ m.");
ask("Centre on the seam","A square panel of side 4 m and density 1 kg per square metre has a 2 m wide, 4 m high panel fixed on its right. What right density in kg per square metre puts G on the seam?",
  b,start(15,0,0),4,"Balance mass moments about the seam itself.",
  "The left mass is 16 kg at distance 2 m. The right mass is ~8\\rho~ kg at distance 1 m.",
  "~16(2)=8\\rho~ gives ~\\rho=4~ kg per square metre.");
ask("Infer a mass ratio","Positive masses at ~x=2~ and ~x=6~ form one body with centre at ~x=10/3~. Find the ratio of right mass to left mass.",
  b,start(3,1,1),"1/2","Invert the ratio of the distances to the balance point.",
  "The left and right arms are ~4/3~ and ~8/3~.",
  "~m_L(4/3)=m_R(8/3)~ gives ~m_R/m_L=1/2~.");
ask("Reject a measurement","Two panels have centres at 2 m and 5 m. With both masses finite and positive, which proposed combined coordinate is impossible?",
  b,start(16,0,1),"5 m","Look at moments about the right centre.",
  "The left mass has a non-zero moment about 5 m. The right mass has none.",
  "The centre cannot be exactly at 5 m. Each interior value is possible for a suitable mass ratio.",["2.1 m","4.9 m","5 m"]);

section("Choose a pivot and recover the pin force",undefined,11,[11,12,14,15],
  "A horizontal beam is pinned at A and tied from its right end B to a point above A. Resolve the cable into a leftward component and an upward component. Take moments about A to eliminate the pin force and the horizontal component. Recover the full tension using the cable geometry. Resolve both directions to find the force of the pin on the beam.",
  ["A support cable","A uniform 4 m beam weighs 90 N. A 60 N load acts 3 m from A. The cable anchor is 3 m above A. Moments give ~4T_y=90(2)+60(3)~ so ~T_y=90~ N. The cable triangle gives ~T_x=120~ N left and tension 150 N. The pin acts 120 N right and ~150-90=60~ N up."]);
ask("Put a load at the pin","A uniform horizontal 6 m beam weighs 60 N. A 120 N load acts at its left pin. The cable at the right end runs to an anchor above the pin. Find its upward component in N.",
  c,start(0,0,0),30,"The load at the pin has no moment about it.",
  "Only the weight at 3 m and the upward cable component at 6 m contribute.",
  "~6T_y=60(3)~ gives ~T_y=30~ N.");
ask("Use the cable triangle","A horizontal 6 m beam has its right end tied to a point 8 m above the left pin. The vertical cable component is 90 N. Find the tension in N.",
  c,start(8,0,0),"225/2","The hypotenuse is 10 m.",
  "The upward component is ~8T/10~.",
  "Thus ~T=90(10)/8=225/2~ N.");
ask("Components of a hinge force","A 100 N uniform horizontal beam is 6 m long. A 120 N load acts at its midpoint. Its right end is tied to a point 8 m above the left hinge. Give the rightward and upward hinge components in N.",
  c,start(8,0,1),["165/2",110],"Use the common midpoint of the weights.",
  "Moments give ~6T_y=220(3)~, so ~T_y=110~ N. The cable acts left with ~110(6/8)=82.5~ N.",
  "The hinge balances that component and supplies ~220-110=110~ N up.","ordered");
ask("Limit a moving load","A horizontal uniform 6 m beam weighing 60 N is pinned at its left end. A cable from the right end runs to a point 8 m above the pin. Its tension may not exceed 150 N. How far from the pin in metres can a 120 N load be placed?",
  c,start(12,0,0),"9/2","The largest upward cable component is 120 N.",
  "~60(3)+120s\\le6(120)~ gives ~120s\\le540~.",
  "The greatest distance is ~s=9/2~ m, within the 6 m beam.");
ask("Lower the anchor","A cable runs from the right end of a 6 m horizontal beam to a point 4.5 m above its left hinge. The required upward component is 60 N. Find the horizontal component magnitude and tension in N, in that order.",
  c,start(4,1,0),[80,100],"Reduce the triangle to sides 4, 3 and 5.",
  "The horizontal component is ~60(4/3)=80~ N.",
  "Pythagoras gives ~T=\\sqrt{80^2+60^2}=100~ N.","ordered");

section("Both supports must be possible",undefined,10,[16,17,19],
  "A beam resting on two simple supports can lift off either one. Use vertical force balance and a moment equation to express each reaction in terms of load position. For rest accept zero as a limiting reaction, reject negative values, and restrict the position to the beam. A load on an overhang need not cause immediate loss of contact.",
  ["Locate both boundaries","A 10 m uniform plank of weight 60 N rests on supports at 3 m and 7 m. A 120 N load is at x metres. Taking moments about the first gives ~4B=60(2)+120(x-3)~. Thus ~B=30x-60~ N and ~A=240-30x~ N. Requiring both non-negative gives ~2\\le x\\le8~ m. At 2 m the right reaction vanishes."]);
ask("Interpret a signed reaction","A 120 N load rests at the left end of a uniform 80 N beam of length 8 m. Simple supports are at 2 m and 6 m from the left. Give the calculated signed right reaction in N, upward positive.",
  d,start(0,0,0),-20,"Take moments about the support at 2 m.",
  "~4B=80(2)-120(2)=-80~.",
  "~B=-20~ N would require a downward pull. The assumed support arrangement cannot maintain balance.");
ask("Force on each support","An 8 m uniform beam of weight 80 N rests on supports at 2 m and 6 m. A 120 N load acts at 6 m. Give the left and right upward reactions in N.",
  d,start(12,0,0),[40,160],"Separate the symmetric beam weight from the added load.",
  "The beam weight contributes 40 N to each support. The extra load acts directly at the right support.",
  "Hence ~A=40~ N and ~B=40+120=160~ N.","ordered");
ask("Find the full position range","A uniform 8 m beam weighing 80 N has simple supports at 2 m and 6 m. A 120 N load is placed x metres from the left end. Give both endpoints of the feasible interval in metres, smaller first.",
  d,start(8,0,0),["2/3","22/3"],"Solve for both reactions and keep zero as an endpoint.",
  "~4B=160+120(x-2)~ gives ~B=30x-20~ N. Hence ~A=220-30x~ N.",
  "Both are non-negative when ~2/3\\le x\\le22/3~. These endpoints lie on the beam.","ordered");
ask("Reach the far end","A uniform 8 m beam of weight 80 N rests at 1 m and 7 m. A 240 N load acts at the right end. Find the left reaction in N.",
  d,start(16,1,1),0,"Take moments about the right support.",
  "~6A=80(3)-240(1)=0~.",
  "The left reaction is zero. The right support supplies the full 320 N at the limit.");
ask("Infer the largest load","An 8 m uniform beam of weight 80 N rests on simple supports at 2 m and 6 m. A load acts at 1 m. Find the maximum load in N before the right support lifts clear.",
  d,start(2,0,1),160,"Set the right reaction to zero.",
  "The beam weight gives a clockwise moment ~80(2)~ about the left support.",
  "The load has a 1 m arm. Its maximum value is ~80(2)/1=160~ N.");

section("Combine a cut-out and a support limit",undefined,12,[21,22,24,26],
  "For a plate on a short ledge, the critical edge is the end of the ledge even when the plate extends beyond it. Find the remaining centre before replacing the weight by a single force. Under a horizontal push the required normal shifts by ~Ph/W~. Compare the force that takes it to the leading edge with the friction threshold.",
  ["A ledge beneath a sign","A 100 N plate has its centre 3.6 m from the left edge. The ledge supports it from x = 1 to 7 m. A horizontal force acts right at height 6 m. The tipping threshold is ~100(7-3.6)/6=170/3~ N. If ~\\mu=0.5~, sliding begins at 50 N. The normal is then at ~3.6+6(50)/100=6.6~ m, still on the ledge."]);
ask("Rebuild the centre","Remove the top right corner, 4 m wide and 2 m high, from a uniform 8 m by 6 m rectangle. Give the remaining centre coordinates in metres from the bottom left.",
  e,start(0,0,0),["18/5","13/5"],"Widen the cut in the model. Subtract an area of 8 at (6, 5).",
  "The remaining area is 40. Its moments about the left and bottom edges are ~192-48=144~ and ~144-40=104~.",
  "Hence ~G=(18/5,13/5)~ m.","ordered");
ask("Follow the resultant","A 100 N sign stands on a ledge from x = 1 to 7 m. Its centre is at x = 3.6 m. A horizontal push of 40 N acts right at height 6 m. Where is the required normal in metres from the origin?",
  e,start(8,1,0),6,"Take moments about the origin at base height.",
  "~100x=100(3.6)+40(6)=600~.",
  "~x=6~ m lies 1 m inside the right edge of the ledge.");
ask("A rougher ledge","A 100 N plate has its centre at x = 3.6 m on a ledge from 1 to 7 m. With coefficient 0.75 a horizontal push acts right at height 6 m. Find the first limiting push in N.",
  e,start(12,1,1),"170/3","Compute both thresholds.",
  "The sliding limit is 75 N. The right-edge moment gives ~6P=100(7-3.6)~.",
  "The tipping threshold ~170/3~ N is smaller and governs.");
ask("A contact position is not enough","A plate weighs 100 N. A 50 N horizontal push places its required normal at 6.6 m inside a ledge extending from 1 to 7 m. With coefficient 0.45, what prevents rest?",
  e,start(10,1,0),"Insufficient friction","Check the tangential force.",
  "The 100 N normal can act at the required position.",
  "Friction is limited to 45 N. The 50 N push exceeds this by 5 N.",["The normal is zero","Insufficient friction","The ledge is too short"]);
ask("Choose a surface","A 100 N sign has centre at x = 3.6 m and right support edge at x = 7 m. The horizontal push acts at height 6 m. Find the coefficient for simultaneous tipping and sliding.",
  e,start(10,1,1),"17/30","Compare the restoring arm with the height.",
  "At coincidence ~100\\mu(6)=100(7-3.6)~.",
  "Therefore ~\\mu=3.4/6=17/30~.");
ask("Adjust a ledge","A 100 N sign has its centre at ~x=41/11~ m. A horizontal force of 45 N acts right at height 6 m. With coefficient 0.5, find the smallest possible right edge coordinate in metres if the left support edge is at 1 m.",
  e,start(9,0,0),"707/110","Locate the resultant and test the friction separately.",
  "~x=41/11+45(6)/100=41/11+27/10=707/110~ m.",
  "A right edge here is just sufficient. The 50 N friction capacity exceeds 45 N.");
ask("Reverse the force","A 100 N sign with centre at x = 3.6 m stands on a ledge from x = 1 to 7 m. A horizontal pull acts left at height 6 m. With coefficient 0.5 find the first limiting pull magnitude in N.",
  e,start(6,1,0),"130/3","This time use the left edge for tipping.",
  "~6P=100(3.6-1)=260~ gives ~P=130/3~ N.",
  "This is below the 50 N sliding limit. The left edge governs.");

section("Exit · check the entire model",undefined,7,[28,29,30],
  "Before accepting an inverse result, substitute it into the original force and moment equations. Check the sense of the forces, the permitted length or density range, and whether a competing limit would occur first. State the assumptions that make each inequality necessary.",
  ["A plausible calculation outside the beam","A uniform 6 m beam weighing 60 N rests on supports at 1 m and 5 m. A 30 N load moves along it. ~4B=60(2)+30(x-1)~ gives ~B=22.5+7.5x~ N and ~A=67.5-7.5x~ N. The algebra permits ~-3\\le x\\le9~ m but only ~0\\le x\\le6~ lies on the beam. Neither contact is lost there."]);
ask("Exit · identify an unknown sheet","Two 4 m squares share a vertical edge. The left density is 1 kg per square metre. The combined centre is 5 m from the far left. Find the right density in kg per square metre.",
  b,start(11,1,0),3,"Balance mass moments about x = 5 m.",
  "The two centres are at 2 m and 6 m. Balance requires ~16(3)=16\\rho(1)~.",
  "Hence ~\\rho=3~ kg per square metre, positive as required.");
ask("Exit · check a cable limit","A uniform 100 N beam is horizontal, pinned at the left end and tied at the right end to a point 4.5 m above the pin. The span is 6 m. Find the maximum additional midpoint weight in N for a cable rated at 200 N.",
  c,start(8,1,1),140,"The cable can supply three fifths of its tension vertically.",
  "At the limit ~T_y=120~ N. Moments require ~6(120)=3(100+L)~.",
  "Thus ~L=140~ N. The pin supplies the other 120 N upwards.");
ask("Exit · preserve both supports","A uniform 80 N beam of length 8 m is supported at 2 m and 6 m. A 240 N load moves along it. Give the least and greatest possible distances in metres from the left end for equilibrium.",
  d,start(8,0,1),["4/3","20/3"],"The heavier load reduces the safe overhang.",
  "~4B=160+240(x-2)~ gives ~B=60x-80~ N and ~A=400-60x~ N.",
  "Intersecting ~A\\ge0~ and ~B\\ge0~ with the beam gives ~4/3\\le x\\le20/3~.","ordered");

export const fmEquilibriumReviewDeck=assemble(advancedLessons.find(l=>l.id==="fmEquilibriumReview")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A sign balances when hung from a pin. How can the same centre of mass predict its first failure on a narrow ledge?",
  objective:"Build a single-body model from geometry, solve for unknown loads or dimensions and justify the physically possible range.",
  success:"I can combine signed areas, force balance, moments and contact inequalities and explain why a mathematical solution may fail.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"Remove a 2 m square at the top right of a uniform 8 m by 6 m plate. The remaining sign weighs 110 N. Find G from the bottom left. Find the tangent of the turn for stable suspension from the top left. Stand it instead on a ledge from 1 to 7 m with coefficient 0.6 and find the first limiting horizontal push to the right at height 6 m.",
  examples,notes:[
    ["Geometry","Mark a shared origin and measure all centres from it."],
    ["Mass","Weight each position by the mass, counting removed material negatively."],
    ["Pivot","A force through the pivot contributes no moment there."],
    ["Support","A simple support may push or have zero reaction at the limit."],
    ["Decision","Compare all failures and check that the answer lies in the model domain."]
  ]
});
