import {advancedLessons} from "./public-advanced-lessons";
import type {FMBeamsModel} from "./public-fm-beams-hinges-and-reactions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMBeamsModel>();
const a="fmBeamsBalance",b="fmBeamsReading",c="fmBeamsCable",d="fmBeamsIncline",e="fmBeamsLift";
const start=(...v:number[])=>[...v,0];

section("Share a load between supports",undefined,10,[1,2,4],
  "Draw the beam alone. An ordinary smooth horizontal support pushes upwards, a light taut cable pulls along its own line and a smooth hinge may have both horizontal and vertical reaction components. Replace a uniform beam’s weight by a single force at its midpoint. Use one moment equation and resolve the forces. A second choice of pivot provides a check.",
  ["A trolley on a bridge","An 8 m horizontal bridge of weight 80 N has simple supports at its ends A and B. A trolley of weight 120 N stands 2 m from A. About A, ~8R_B=80(4)+120(2)=560~, giving ~R_B=70~ N. Vertical balance gives ~R_A=200-70=130~ N. About B the check is ~8(130)=80(4)+120(6)=1040~ N m. The nearer support carries the larger share of the trolley load."]);
ask("Identify an admissible reaction","An unclamped beam rests on a smooth horizontal ledge below it. What force can the ledge exert?",
  a,start(0,0,0),"An upward normal force or zero","Think about the direction normal to the surface and whether contact can pull.",
  "A smooth horizontal ledge exerts a vertical contact force. It cannot pull a beam down.",
  "Its reaction is nonnegative upwards, including zero at loss of contact.",["An upward normal force or zero","A pull downwards or a push upwards","A horizontal friction force only"]);
ask("Locate the beam weight","A uniform 10 m beam rests at its ends. Its own weight is 54 N. Find the magnitude in N m of the moment of this weight about the left support.",
  a,start(3,0,1),270,"Use the centre of the uniform beam.",
  "The line of action is at the midpoint, 5 m from the left end.",
  "The weight moment has magnitude ~54(5)=270~ N m.");
ask("Find both end pressures","A uniform horizontal 6 m beam weighs 30 N and carries a 45 N load 2 m from its left end A. Find the end reactions at A and B in N, in that order.",
  a,start(5,1,0),[45,30],"Take moments about A.",
  "We have ~6R_B=30(3)+45(2)=180~. Thus ~R_B=30~ N.",
  "Vertical balance gives ~R_A=30+45-30=45~ N. Both are nonnegative.","ordered");
ask("Shift one load","A point load of 60 N moves 3 m to the right along a beam supported at its ends 12 m apart. Other loads are unchanged. Find the increase in the right support force in N.",
  a,start(8,0,0),15,"Compare the two moment equations about the left end.",
  "The additional clockwise moment is ~60(3)=180~ N m. The right reaction change has arm 12 m.",
  "Hence ~12\\Delta R=180~, giving an increase of 15 N. The left reaction falls by the same amount.");
ask("Balance a midpoint load","A uniform 8 m horizontal beam of weight 36 N is supported at both ends. A 64 N load is placed at the midpoint. Find the reaction at each support in N.",
  a,start(12,1,1),50,"The combined load acts at the midpoint.",
  "The total downward force is 100 N and the loading is symmetric.",
  "The two reactions are equal. Each is ~100/2=50~ N.");

section("Infer the load from the reactions",undefined,10,[6,7,9,10],
  "On an end-supported uniform beam of length L and weight W, a downward point load P at distance s from the left support gives ~LR_B=WL/2+Ps~. If both reactions are known, use vertical balance to recover P before solving for s. The position must be on the beam. Reaction limits may restrict the possible interval further.",
  ["Two readings determine the load","A uniform 8 m beam weighs 16 N. Its end supports read 13 N at A and 19 N at B. One additional load has weight ~13+19-16=16~ N. Moments about A give ~8(19)=16(4)+16s~, so ~s=88/16=11/2~ m. About B we check ~8(13)=16(4)+16(8-11/2)=104~ N m. The recovered position is inside the beam."]);
ask("Weigh the extra package","The end supports of a uniform beam read 52 N and 68 N. The beam itself weighs 75 N. What is the weight of the only additional package in N?",
  b,start(0,0,0),45,"Use vertical equilibrium before moments.",
  "The supports together exert 120 N upwards. This balances the beam and package.",
  "The package weighs ~120-75=45~ N.");
ask("Infer the coordinate","A 10 m uniform beam of weight 40 N rests at both ends. A 60 N point load gives a right reaction of 56 N. Find its distance from the left end in metres.",
  b,start(3,1,0),6,"Subtract the weight moment before dividing by the load.",
  "About the left end, ~10(56)=40(5)+60s~. This gives ~60s=360~.",
  "Thus ~s=6~ m, on the beam.");
ask("Test a sensor","A uniform beam weighs 20 N. A movable 40 N load may be placed anywhere between its end supports, including at an end. Which right support reading is impossible?",
  b,start(5,0,1),"55 N","Find the extreme contributions from the moving load.",
  "The beam alone supplies 10 N to each support. The additional right share can range from 0 to 40 N.",
  "Therefore the right support can read from 10 to 50 N inclusive. A reading of 55 N is impossible.",["10 N","36 N","55 N"]);
ask("Set an upper position limit","A light beam 8 m long is supported at both ends. A single 100 N load moves along it. If the right support must carry at most 65 N, find the greatest permissible distance from the left end in metres.",
  b,start(9,1,1),"26/5","The right reaction increases with distance from the left end.",
  "About the left end, ~8R_B=100s~. The condition is ~100s\\le8(65)~.",
  "This gives ~s\\le26/5~ m. The limiting position lies on the beam.");
ask("Apply both sensor limits","A light 10 m beam carries a 100 N point load. Neither end support may carry more than 70 N. Give the minimum and maximum allowable distances of the load from the left end in metres.",
  b,start(13,1,0),[3,7],"The right share must also be at least 30 N.",
  "At distance s the right reaction is ~10s~ N and the left is ~100-10s~ N.",
  "Combining ~10s\\le70~ and ~100-10s\\le70~ gives ~3\\le s\\le7~ m.","ordered");

section("Resolve a cable and a hinge",undefined,11,[11,12,14,15],
  "A smooth pin hinge supplies an unknown force but no resisting couple. A cable running up and left at angle ~\\alpha~ above the horizontal has components ~(-T\\cos\\alpha,T\\sin\\alpha)~. For a horizontal rod hinged at the left end, take moments about the hinge to isolate the vertical cable component. Then resolve to find the hinge force, including its direction.",
  ["A cable with a 3–4–5 direction","A horizontal 8 m uniform beam weighs 12 N. A load of 24 N acts 4 m from the left hinge. The free end is pulled in direction ~(-3/5,4/5)~. About the hinge, ~8(4T/5)=12(4)+24(4)=144~. Thus ~T=45/2~ N and the cable force is ~(-27/2,18)~ N. The hinge components are ~(27/2,18)~ N, with magnitude ~45/2~ N at ~\\tan^{-1}(4/3)~ above the rightward horizontal. The horizontal components cancel and the vertical ones add to 36 N."]);
ask("Identify the turning component","A horizontal rod extends from a hinge at A to B on its right. A cable at B pulls upwards and left. Which part of the tension contributes to the moment about A?",
  c,start(0,0,0),"The vertical component only","Extend the horizontal component towards A.",
  "Its line passes through A, so the horizontal component has zero moment.",
  "The vertical component has the full rod length as its arm and supplies the turning effect.",["The horizontal component only","The vertical component only","Both components have equal moments"]);
ask("Calculate cable tension","A light horizontal 5 m rod is hinged at its left end. A downward 30 N load acts 4 m from the hinge. The cable at the right end has vertical component ~3T/5~. Find T in N.",
  c,start(2,1,0),40,"Use the hinge as pivot.",
  "The clockwise moment is ~30(4)=120~ N m. The cable contributes ~5(3T/5)=3T~ N m anticlockwise.",
  "Thus ~3T=120~ and ~T=40~ N.");
ask("Recover hinge components","A beam has a cable force ~(-32,24)~ N and a 30 N downward load. No other forces act except the hinge. Find its horizontal and vertical components in N, right and up positive.",
  c,start(6,0,1),[32,6],"The hinge cancels the vector sum of the known forces.",
  "The known horizontal sum is ~-32~ N and the known vertical sum is ~24-30=-6~ N.",
  "Therefore the hinge components are ~(32,6)~ N.","ordered");
ask("Describe the reaction direction","A hinge force acts 15 N to the right and 20 N upwards. Give its magnitude in N and the tangent of its angle above the rightward horizontal.",
  c,start(8,1,1),[25,"4/3"],"Treat the components as the legs of a right triangle.",
  "The magnitude is ~\\sqrt{15^2+20^2}=25~ N.",
  "The tangent of the angle above the horizontal is ~20/15=4/3~.","ordered");
ask("Decide whether a cable can hold","A horizontal rod needs a 36 N upward component at its tip. A cable there makes ~30^\\circ~ with the horizontal and has a safe tension limit of 65 N. By how many newtons would the required tension exceed the limit?",
  c,start(12,0,1),7,"The limit applies to tension, not just to its vertical part.",
  "From ~T\\sin30^\\circ=36~ we get ~T=72~ N.",
  "The excess is ~72-65=7~ N. The given cable cannot support this load safely.");

section("Use different arms for an inclined rod",undefined,10,[16,17,19],
  "A rod runs from a hinge at the origin to an upper end ~(x,y)~. A horizontal cable at the upper end has arm y. Every vertical weight has a horizontal arm. A load at distance s along a rod of length L acts at horizontal distance ~xs/L~. Always draw these perpendicular distances before taking moments.",
  ["A horizontal tie at the upper end","A uniform 5 m rod of weight 12 N reaches ~(4,3)~ m from its hinge. A 16 N load acts 2.5 m along the rod. The horizontal tie pulls left. Its moment is ~3T~ while both weights act 2 m right of the hinge. Thus ~3T=(12+16)2=56~, giving ~T=56/3~ N. The hinge force is ~(56/3,28)~ N. Its direction above the horizontal has tangent ~28/(56/3)=3/2~. The angle differs from the angle of the rod."]);
ask("Select the cable arm","A straight rod extends from the origin to ~(5,12)~ m. At the upper end a cable pulls horizontally to the left. What is its moment arm about the origin in metres?",
  d,start(0,0,0),12,"Identify the height of the horizontal line.",
  "The cable acts along ~y=12~. Its perpendicular distance from the origin is 12 m.",
  "The length 13 m measures the rod and cannot be used for the cable arm.");
ask("Locate the point load","A rod of length 10 m joins the origin to ~(8,6)~ m. A load acts at a distance 7.5 m along the rod from the origin. Find the horizontal moment arm for its weight in metres.",
  d,start(3,1,0),6,"Use the fraction of the full rod length.",
  "The load is ~7.5/10=3/4~ of the way up the rod.",
  "Its horizontal coordinate is ~(3/4)8=6~ m.");
ask("Find the pull on a sloping beam","A uniform rod of weight 60 N spans from a hinge at the origin to ~(6,8)~ m. A horizontal string at the free end pulls left. Find the tension in N.",
  d,start(5,0,1),"45/2","The weight acts at the midpoint.",
  "The weight has horizontal arm 3 m, giving 180 N m clockwise. The horizontal string has vertical arm 8 m.",
  "Solving ~8T=180~ gives ~T=45/2~ N.");
ask("Use two vertical loads","A uniform 5 m rod of weight 20 N reaches ~(3,4)~ m from a hinge at the origin. An extra 10 N acts down at its tip. Find the tension in a horizontal string pulling left at the tip, in N.",
  d,start(8,1,1),15,"Use a separate horizontal arm for each load.",
  "The clockwise moment is ~20(3/2)+10(3)=60~ N m.",
  "The tension has arm 4 m. Hence ~4T=60~ and ~T=15~ N.");
ask("Compare the two angles","An inclined rod is acted on by a horizontal string pulling 15 N left and vertical weights totalling 30 N. Its hinge completes equilibrium. What is the tangent of the hinge force angle above the rightward horizontal?",
  d,start(14,0,1),2,"Determine the force components independently of the rod direction.",
  "The hinge must push right with 15 N and up with 30 N.",
  "The tangent of the angle is ~30/15=2~. The hinge force need not point along the rod.");

section("Find the contact interval",undefined,12,[21,22,24,26],
  "If supports lie inside the beam, measure every signed distance from the chosen support. A load on an overhang can turn the beam in the opposite sense to the beam’s own weight. For two simple supports impose ~R_A\\ge0~ and ~R_B\\ge0~. A zero reaction is a boundary. A negative calculated value means the assumed contact cannot persist.",
  ["A moving load between two limits","An 8 m uniform beam weighs 8 N. Supports A and B lie at 2 and 6 m. A 16 N load acts at coordinate s from the left end. About A, ~4R_B=8(2)+16(s-2)~, so ~R_B=4s-4~ N. Thus ~R_A=24-R_B=28-4s~ N. Both are nonnegative exactly for ~1\\le s\\le7~ m. At the right endpoint A has zero reaction. Beyond it a downward force at A would be needed."]);
ask("Give the correct sign","A pivot A is at ~x=3~ m. A 25 N downward force acts on the left overhang at ~x=1~ m. Give its signed moment about A in N m, anticlockwise positive.",
  e,start(0,0,0),50,"Subtract the pivot coordinate from the load coordinate.",
  "The signed arm is ~1-3=-2~ m. The vertical component is ~-25~ N.",
  "Their product gives ~+50~ N m, an anticlockwise turn.");
ask("Find two interior reactions","A uniform 10 m beam weighs 40 N. A and B support it at coordinates 2 and 8 m from the left. A 24 N load acts at coordinate 9 m. Find the reactions at A and B in N.",
  e,start(2,1,0),[16,48],"The span between supports is 6 m.",
  "About A, ~6R_B=40(3)+24(7)=288~. Hence ~R_B=48~ N.",
  "The remaining reaction is ~R_A=64-48=16~ N. Both contacts are possible.","ordered");
ask("Locate the right contact limit","An 8 m uniform beam weighs 12 N and rests on supports at 2 and 6 m. A 24 N load moves to the right. Find its coordinate from the left end in metres when the left reaction becomes zero.",
  e,start(4,0,1),7,"At the boundary take moments about the right support.",
  "The beam weight acts 2 m to the left of that support. Let the load coordinate be s. Balance requires ~24(s-6)=12(2)~.",
  "Thus ~s=7~ m. A greater s would require a negative left reaction.");
ask("Relate a zero reaction to rotation","A rightward-moving load on an overhang makes the left reaction fall to zero. If the load moves slightly farther right, which contact is lost in the unclamped model?",
  e,start(6,1,1),"The left contact","A growing clockwise turn acts about the right support.",
  "Keeping both contacts would require a downward pull at the left support. A simple support cannot supply it.",
  "The left contact is lost as the beam begins to turn about the right support.",["The left contact","The right contact","Neither contact"]);
ask("Find the entire position range","A 12 m uniform beam weighs 20 N and rests on supports at 3 and 9 m. A 40 N load may move along it. Give the least and greatest coordinates from the left end in metres that keep both reactions nonnegative.",
  e,start(9,0,0),["3/2","21/2"],"Check zero reaction at each support separately.",
  "About the left support at the left limit, ~40(3-s)=20(3)~, so ~s=3/2~ m.",
  "About the right support at the right limit, ~40(s-9)=20(3)~, so ~s=21/2~ m. Between the limits both reactions are nonnegative.","ordered");
ask("Limit the load magnitude","A uniform beam of weight 60 N has centre at ~x=5~ m. Its supports are at 2 and 8 m. Find the greatest load in N that can act vertically down at ~x=10~ m without lifting the beam from the left support.",
  e,start(12,1,0),90,"Balance about the right support at impending lift.",
  "The weight supplies ~60(8-5)=180~ N m anticlockwise. The extra load has arm 2 m.",
  "The limit satisfies ~2P=180~, so ~P=90~ N.");
ask("Check a proposed contact","A horizontal bar requires an upward reaction of 52 N at B from its moment equation. The total downward load is only 48 N, and the only other support is A below it. Give the signed reaction required at A in N, upwards positive.",
  e,start(16,0,1),-4,"Do not take an absolute value.",
  "Vertical balance requires ~R_A+52=48~.",
  "Thus ~R_A=-4~ N. The support cannot pull down, so that assumed equilibrium is impossible.");

section("Verify the force model",undefined,7,[28,29,30],
  "Give reactions with their directions. Use moments about a second point as a numerical check. Test the actual support model, including nonnegative simple reactions and a tensile cable force within its rating. State what happens at the endpoint of any permitted interval.",
  ["Combine a position limit and a cable limit","A uniform horizontal 6 m rod weighs 24 N. It is hinged at the left end. A cable at the right end makes ~30^\\circ~ with the rod and can sustain at most 48 N. A 16 N load is placed s metres from the hinge. Moments give ~6T\\sin30^\\circ=24(3)+16s~, so ~3T=72+16s~. Since ~T\\le48~, ~s\\le(144-72)/16=9/2~ m. At the limit the cable pulls up with 24 N. The hinge supplies the remaining 16 N vertically and ~24\\sqrt3~ N to the right if the cable pulls left."]);
ask("Exit · Check the left reaction","A uniform 4 m beam weighing 32 N rests at both ends. A load of 20 N is 3 m from the left. What is the left reaction in N?",
  a,start(4,0,0),21,"Take moments about the right support.",
  "About the right end ~4R_A=32(2)+20(1)=84~.",
  "The left reaction is ~84/4=21~ N.");
ask("Exit · Use the cable geometry","A light horizontal rod hinged at its left end carries a 28 N downward load at its right end. The cable at that same end has vertical component ~4T/5~. Find T in N.",
  c,start(8,1,1),35,"The two vertical forces have equal moment arms.",
  "About the hinge the vertical components must balance, so ~4T/5=28~.",
  "Hence ~T=28(5/4)=35~ N.");
ask("Exit · Test a support interval","A moving 30 N load has coordinate s metres on a 10 m beam. Its support equations give ~R_A=40-5s~ and ~R_B=10+5s~ in N. Find the greatest s for which both simple reactions remain nonnegative.",
  e,start(14,0,0),8,"Intersect both inequalities with the physical range of s.",
  "On ~0\\le s\\le10~, B always pushes up. A requires ~40-5s\\ge0~.",
  "Thus ~s\\le8~ m. At 8 m support A is just unloaded.");

export const fmBeamsDeck=assemble(advancedLessons.find(l=>l.id==="fmBeams")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can moving a load make one support lose contact even when the total weight stays the same?",
  objective:"Use moments and force balance to determine reactions, cable tension, direction and permissible loading positions.",
  success:"I can choose the correct arms for a sloping rod and identify a support or cable that cannot supply the required force.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A uniform 5 m rod weighing 30 N extends from a hinge at the origin to (4, 3) m. A horizontal cable at its tip pulls left. A 20 N load hangs 2.5 m along the rod. Find the tension. Give both hinge components and the tangent of the hinge force angle above the horizontal. If the cable is limited to 40 N, find the greatest permissible distance of the load along the rod from the hinge.",
  examples,notes:[
    ["Support","A contact below a beam can push it upwards or be unloaded."],
    ["Hinge","Take moments about the hinge to eliminate both components."],
    ["Cable","Use the component perpendicular to the lever or the distance to its line."],
    ["Inclined rod","A vertical force uses the horizontal offset."],
    ["Load interval","Combine support inequalities with the physical extent of the beam."]
  ]
});
