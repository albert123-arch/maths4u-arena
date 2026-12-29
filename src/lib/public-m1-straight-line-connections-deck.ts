import {advancedLessons} from "./public-advanced-lessons";
import type {M1StraightConnectionsModel} from "./public-m1-straight-line-connections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1StraightConnectionsModel>();
const pair="m1CombinedDrive",trailer="m1TrailerForce",bar="m1RigidBrake",zero="m1NoLoadBar",rope="m1SlackTest";
const start=(...v:number[])=>[...v,0];

section("Start with the whole system",undefined,10,[1,2,4],
  "A leads B to the right on a horizontal line. Take right as positive. A light rigid bar maintains the distance between them. A light inextensible rope does so while taut. If both bodies share acceleration ~a~, the external force components ~F_A,F_B~ give ~F_A+F_B=(m_A+m_B)a~. The two forces in the connection cancel within the whole system.",
  ["Pull two carts","A 4 kg leading cart pulls a 3 kg cart by a taut rope. Drive is 26 N and the two resistances are 3 N and 2 N. The external resultant is ~26-3-2=21~ N, so the common acceleration is ~21/7=3\\,\\mathrm{m\\,s^{-2}}~."]);
ask("Find the common acceleration","A 3 kg cart pulls a 2 kg cart on a smooth level track using a light taut rope. The drive on A is 20 N to the right. Find their acceleration in metres per second squared.",
  pair,start(10,0,0),4,"Include both masses but only external forces.",
  "The whole system has mass ~3+2=5~ kg and resultant 20 N.",
  "Hence ~5a=20~ and ~a=4\\,\\mathrm{m\\,s^{-2}}~.");
ask("Subtract both resistances","A of mass 3 kg leads B of mass 2 kg on a taut rope. A drives right with 20 N. The carts face resistances of 3 N and 2 N respectively. Give the external resultant in newtons and then the common acceleration in metres per second squared.",
  pair,start(10,0,1),[15,3],"The rope forces cancel when adding the two equations.",
  "The external force sum is ~20-3-2=15~ N.",
  "The common acceleration is ~15/5=3\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Change the trailer mass","A 3 kg cart pulls a 4 kg trailer on a smooth track. A taut light rope links them. Find the required drive in newtons for a common acceleration of ~2\\,\\mathrm{m\\,s^{-2}}~.",
  pair,start(7,1,0),14,"Use 7 kg as the accelerating mass.",
  "Adding the two particle equations leaves the applied drive as the only horizontal external force.",
  "Thus ~P=(3+4)2=14~ N.");
ask("Identify the internal forces","A lorry and trailer are connected by a light tow-bar. Which two horizontal forces cancel when their equations of motion are added?",
  pair,start(6,0,1),"The two tow-bar forces on the vehicles","Identify the interaction internal to the chosen system.",
  "The light bar exerts forces of the same magnitude in opposite directions on the two vehicles.",
  "They cancel in the sum. External drive and resistance must still be included.",
  ["The two tow-bar forces on the vehicles","The two road resistances","The drive and the trailer resistance","The two weights"]);
ask("A decelerating system","Two connected vehicles of masses 700 and 300 kg move right. Drive is 400 N right and the total resistance is 900 N left. Their bar is rigid. Find the signed common acceleration in metres per second squared.",
  pair,start(1,0,1),"-1/2","A negative resultant is possible while travelling right.",
  "The net force is ~400-900=-500~ N on a total mass of 1000 kg.",
  "The signed acceleration is ~-500/1000=-0.5\\,\\mathrm{m\\,s^{-2}}~.");

section("Isolate the trailer to recover tension",undefined,10,[6,7,9,10],
  "When a taut rope pulls the rear body B forwards with tension ~T~, its equation is ~T-R_B=m_Ba~ for resistance ~R_B~. The rope pulls the front body A backwards, so ~P-R_A-T=m_Aa~. Both equations must give the same tension.",
  ["Recover the same tension twice","A 6 kg cart tows a 4 kg trailer. The drive is 30 N and resistances are 6 and 4 N. Then ~a=(30-6-4)/10=2~ in SI units. B requires ~T=4(2)+4=12~ N. A gives ~30-6-12=6(2)~, confirming the result."]);
ask("Calculate the trailer pull","A 4 kg cart pulls a 2 kg trailer by a light taut rope. Drive is 18 N and resistances on A and B are 4 N and 2 N. Find the common acceleration in metres per second squared, then tension in newtons.",
  trailer,start(6,0,0),[2,6],"First find the acceleration of the 6 kg system.",
  "The resultant is ~18-4-2=12~ N, giving ~a=2~ in SI units.",
  "On the trailer ~T-2=2(2)~, so ~T=6~ N.","ordered");
ask("Check from the leading cart","A 4 kg leading cart has drive 18 N, resistance 4 N and acceleration ~1.5\\,\\mathrm{m\\,s^{-2}}~ forwards. Find the backwards pull of the tow rope in newtons.",
  trailer,start(6,1,0),8,"Resolve forces on A alone.",
  "The equation for A is ~18-4-T=4(1.5)~.",
  "Hence ~T=14-6=8~ N.");
ask("Tow at constant velocity","A trailer travels behind a car at constant velocity. A light taut horizontal rope and resistance of 350 N are the only horizontal forces on the trailer. Find the tension in newtons.",
  trailer,start(1,1,1),350,"The trailer’s acceleration is zero.",
  "For the trailer ~T-350=m_B(0)~.",
  "The tension is 350 N, balancing its resistance.");
ask("Recover trailer resistance","A 250 kg trailer is pulled forwards by a rope with tension 900 N. Its forward acceleration is ~2.4\\,\\mathrm{m\\,s^{-2}}~. Find the resistance on the trailer in newtons.",
  trailer,start(10,1,0),300,"The resultant is smaller than the tension.",
  "The trailer needs a net force ~250(2.4)=600~ N.",
  "Thus ~900-R_B=600~ and ~R_B=300~ N.");
ask("Find the leading drive","A 5 kg cart leads a 3 kg trailer. They accelerate right at ~2\\,\\mathrm{m\\,s^{-2}}~ against resistances of 7 N and 4 N respectively. Give the rope tension and then the driving force on the front cart in newtons.",
  trailer,start(12,0,1),[10,27],"Use the trailer first, then the front cart.",
  "The trailer gives ~T=3(2)+4=10~ N.",
  "On A, ~P-7-10=5(2)~, so ~P=27~ N. The external resultant is 16 N.","ordered");

section("Ask whether the bar pulls or pushes",undefined,11,[11,12,14,15],
  "Let ~C~ denote the signed force of the light rigid bar on the rear vehicle B. Its equation is ~F_B+C=m_Ba~. For ~C>0~ the bar pulls B forwards in tension. For ~C<0~ the bar pushes B backwards in compression. The magnitude of the thrust is ~|C|~. A negative acceleration alone does not identify compression.",
  ["Brake the front vehicle","A 6 kg cart brakes with 18 N and a 4 kg trailer faces 2 N resistance. The common acceleration is ~-20/10=-2~ in SI units. From ~C-2=4(-2)~ obtain ~C=-6~ N, so the bar is compressed with thrust 6 N."]);
ask("Find a thrust","A 4 kg leading cart and a 2 kg trailer move right with a light rigid bar. The only external horizontal forces are braking forces of 16 N on A and 2 N on B. Find the thrust magnitude in newtons.",
  bar,start(8,0,0),4,"Calculate the force needed to slow B at the common rate.",
  "The acceleration is ~(-16-2)/6=-3~ in SI units.",
  "The bar force on B satisfies ~C-2=2(-3)~, giving ~C=-4~ N. The thrust magnitude is 4 N.");
ask("Still in tension while slowing","The external forces on a 4 kg front cart and 2 kg rear cart are 6 N left on each. Both move right and are linked by a light rigid bar. Find the signed acceleration in metres per second squared and then the signed force on B from the bar in newtons.",
  bar,start(3,1,0),[-2,2],"Use right as positive on both carts.",
  "The total force is ~-12~ N, so ~a=-12/6=-2~ in SI units.",
  "On B, ~C-6=2(-2)~ gives ~C=2~ N. The bar pulls even though the system slows.","ordered");
ask("Read the force on A","A rigid light bar pushes the rear cart left with a force of 7 N. Find the signed force of the bar on the leading cart in newtons, right positive.",
  bar,start(10,0,0),7,"The two bar forces have opposite directions.",
  "The signed force on the rear cart is ~-7~ N.",
  "The light bar therefore pushes the leading cart right with ~+7~ N.");
ask("Distinguish thrust and tension","A rear cart B of mass 3 kg has an external resistance of 3 N left. Its rigid connection to the front cart makes it accelerate left at ~2\\,\\mathrm{m\\,s^{-2}}~. What is the state of the bar?",
  bar,start(7,0,0),"Compression with thrust 3 N","Find the signed force on B before naming the state.",
  "With right positive, ~C-3=3(-2)~, so ~C=-3~ N.",
  "The force on B points left. The bar is pushing B in compression.",
  ["Tension of 3 N","Compression with thrust 3 N","No force","Compression with thrust 9 N"]);
ask("Use the compression limit","A trailer of mass 200 kg moves right against 100 N resistance. A rigid tow-bar can exert at most 500 N of thrust on it. Find the greatest possible magnitude of the trailer’s deceleration in metres per second squared while moving right.",
  bar,start(12,0,0),3,"At maximum braking both resistance and thrust point left.",
  "The greatest leftward resultant has magnitude ~500+100=600~ N.",
  "Its magnitude divided by 200 kg gives ~3\\,\\mathrm{m\\,s^{-2}}~.");


section("Find when the connection is unloaded",undefined,10,[16,17,19],
  "For each cart, divide its own signed external force by its own mass. These are the accelerations the carts would have if unconnected. When the values agree and the initial velocities match, no connecting force is needed to keep the separation constant.",
  ["Match two drives","A 5 kg front cart has a net external drive of 15 N. A 2 kg rear cart would need ~2(15/5)=6~ N of net external drive to give zero bar force. Both then accelerate at ~3\\,\\mathrm{m\\,s^{-2}}~."]);
ask("Remove the bar load","Two carts of masses 3 kg in front and 2 kg behind have separate motors and a light connecting bar. On a smooth level track the rear motor supplies 6 N. What front drive, in newtons, gives zero force in the bar?",
  zero,start(3,0,0),9,"Find the acceleration of B under its own drive alone.",
  "If the bar exerts no force, the rear cart accelerates at ~6/2=3~ in SI units.",
  "The front motor must supply ~3(3)=9~ N.");
ask("Add drag per kilogram","The front cart of mass 3 kg and the rear cart of mass 2 kg have drives of 18 N and 12 N respectively. Resistances are 3 N and 2 N. Give the common acceleration in metres per second squared and then the magnitude of the bar force in newtons.",
  zero,start(6,1,1),[5,0],"Compare the net driving forces per kilogram.",
  "The separate accelerations would be ~15/3=5~ and ~10/2=5~ in SI units.",
  "The carts already match. The bar force is zero.","ordered");
ask("Change only the rear motor","A light rigid bar links two carts moving right. With the bar removed their accelerations would be 2 metres per second squared for the front cart and 5 for the rear. What does the bar do?",
  zero,start(2,1,0),"It pushes the front cart forwards","Which cart would catch the other?",
  "Without the bar, the rear cart would gain speed more rapidly and the separation would decrease.",
  "The bar pushes the front cart forwards and the rear cart backwards, so it is compressed.",
  ["It pulls the front cart backwards","It pushes the front cart forwards","It carries zero force","It pulls both carts forwards"]);
ask("Balance unequal brakes","An 800 kg car and its 300 kg trailer are moving right. The car brakes with 1200 N and has no other external horizontal force. What total external braking force on the trailer, in newtons, leaves the bar unloaded?",
  zero,start(3,0,1),450,"Use the same deceleration for the two bodies considered separately.",
  "The car would decelerate at ~1200/800=1.5~ in SI units.",
  "The trailer needs a braking force of ~300(1.5)=450~ N.");
ask("Infer a mass","Two powered carts on a level line have external resultants of 28 N and 16 N to the right. The first has mass 7 kg. A light bar between them is unloaded. Find the second mass in kilograms.",
  zero,start(6,1,0),4,"Both resultants produce the same acceleration.",
  "The first cart has acceleration ~28/7=4~ in SI units.",
  "For the second cart, ~16=4m~ gives ~m=4~ kg.");

section("Decide if a rope stays taut",undefined,12,[21,22,24,26],
  "Try the common-acceleration equations first. A rope can pull, so a negative trial tension means the rope goes slack and its actual tension is zero. Recalculate each acceleration from that body’s own forces. Zero trial tension alone is a boundary case. With equal velocities and equal free accelerations the rope can remain straight without load.",
  ["Reject a negative trial tension","A 5 kg front cart and a 3 kg rear cart start braking together with forces of 20 N and 4 N. Assuming a taut rope gives ~a=-3~ and ~T=3(-3)+4=-5~ N. Instead ~T=0~, ~a_A=-4~ and ~a_B=-4/3~ in SI units while the rope is slack."]);
ask("Brake A harder than B","A 4 kg front cart and a 2 kg rear cart move right together on a light taut rope. Their brakes now apply 12 N and 2 N respectively. Find their actual signed accelerations in metres per second squared, A then B, immediately after braking starts.",
  rope,start(6,0,0),[-3,-1],"Compare the accelerations obtained by removing the rope.",
  "A would slow at ~12/4=3~ and B at ~2/2=1~. B starts to catch up and the rope goes slack.",
  "Right positive gives ~a_A=-3~ and ~a_B=-1~. There is no tension.","ordered");
ask("Trial versus actual tension","A 4 kg front cart brakes with 12 N. Its 2 kg trailer brakes with 4 N. Both move right together and are linked by a light rope. Give the signed trial tension for a taut rope and then the actual tension in newtons.",
  rope,start(6,1,0),["-4/3",0],"A rope cannot supply the thrust of a rigid bar.",
  "The trial acceleration is ~-16/6=-8/3~ in SI units. For B, ~T=2(-8/3)+4=-4/3~ N.",
  "Reject the negative tension. The actual rope force is zero.","ordered");
ask("Replace the connection","The only horizontal forces apart from a light rigid bar are braking forces of 12 N on a 4 kg front cart and 4 N on a 2 kg rear cart. Find the thrust magnitude in newtons.",
  rope,start(6,1,1),"4/3","A bar can stop the rear cart gaining on the front cart.",
  "The common acceleration is ~-16/6=-8/3~ in SI units.",
  "The bar force on the rear cart is ~2(-8/3)+4=-4/3~ N. The thrust has magnitude ~4/3~ N.");
ask("Choose the limiting brake","A 4 kg cart leads a 2 kg cart by a light rope. Both are travelling right. The rear brake applies 4 N. What greatest front braking force, in newtons, allows the rope to remain straight if there are no other external horizontal forces?",
  rope,start(4,1,0),8,"Find the boundary at which the tension reaches zero.",
  "The rear cart alone would have acceleration ~-4/2=-2~ in SI units.",
  "At the boundary, A needs ~4(2)=8~ N of braking. Any larger brake makes B catch up.");
ask("Brake the trailer harder","A 4 kg leading cart brakes with 2 N and a 2 kg trailing cart brakes with 4 N. The carts start together moving right with their rope taut. Find the tension in newtons.",
  rope,start(1,1,0),2,"Try a common acceleration and check its tension is possible.",
  "The total braking force is 6 N on 6 kg, so ~a=-1~ in SI units.",
  "Then ~T-4=2(-1)~ gives ~T=2~ N. This positive tension keeps the rope taut.");
ask("Measure the slack","Two carts initially travel right at 10 m/s with 5 m between attachment points and a straight 5 m rope. Their signed accelerations after release of the drive are ~-3~ and ~-1~ metres per second squared for front and rear. How much shorter than the rope is the separation after 1 s, in metres?",
  rope,start(6,0,0),1,"Compare displacements over the first second.",
  "The front moves ~10-3/2=8.5~ m and the rear ~10-1/2=9.5~ m.",
  "The gap decreases by 1 m, leaving 4 m between the attachments.");
ask("Find a speed after slackening","The front cart slows from 14 m/s at 4 metres per second squared. A 3 kg rear cart initially at the same speed faces 6 N of resistance. The rope goes slack. Find the rear speed after 2 s in metres per second, assuming no contact occurs.",
  rope,start(8,0,0),10,"The front cart no longer sets the rear acceleration.",
  "The rear cart accelerates at ~-6/3=-2~ in SI units.",
  "Its speed is ~14-2(2)=10~ m/s.");

section("Exit check · identify the constraint",undefined,7,[28,29,30],
  "State the connection model. Decide if both bodies really share an acceleration. Recover the force from one cart and check its direction on the other.",
  ["Check both bodies","For masses 8 and 2 kg and external forces 28 N forwards and 3 N backwards respectively, ~a=25/10=2.5~. The rope tension from B is ~2(2.5)+3=8~ N and A gives ~28-8=8(2.5)~."]);
ask("Recover the tow force","A 900 kg vehicle pulls a 300 kg trailer with a taut rope. The drive is 2400 N and the resistances are 450 N and 150 N respectively. Give the common acceleration in metres per second squared and then the tension in newtons.",
  trailer,start(3,0,0),["3/2",600],"Remove internal forces, then restore the rope force on the trailer.",
  "The combined acceleration is ~(2400-450-150)/1200=1.5~ in SI units.",
  "For the trailer, ~T-150=300(1.5)~ gives ~T=600~ N.","ordered");
ask("Choose the signed bar force","A 5 kg cart leads a 3 kg cart. They move right and brake with 18 N and 2 N respectively. Find the signed force exerted by their light rigid bar on the rear cart in newtons, right positive.",
  bar,start(9,0,0),"-11/2","Include both brakes in the system equation.",
  "The common acceleration is ~-20/8=-5/2~ in SI units.",
  "For B, ~C=3(-5/2)+2=-11/2~ N. The bar is in compression.");
ask("Swap the bar for a rope","A 5 kg cart and a 3 kg cart behind it are moving right together on a straight rope. Braking forces of 18 N and 2 N act respectively. Find the actual acceleration of the rear cart in metres per second squared, right positive.",
  rope,start(9,0,0),"-2/3","Check whether the front cart would slow faster on its own.",
  "The front would decelerate at ~18/5~, greater than ~2/3~ for the rear. The rope slackens.",
  "The only remaining horizontal force on B is 2 N left, so ~a_B=-2/3~ in SI units.");

export const m1StraightConnectionsDeck=assemble(advancedLessons.find(l=>l.id==="m1StraightConnections")!,groups,cards,{model:rope,seed:start(6,1,0)},{
  hook:"When a car brakes, can a tow rope slow the trailer as effectively as a rigid bar?",
  objective:"Find a common acceleration, calculate the force transmitted by the connection and decide when the rope goes slack.",
  success:"I can distinguish tension, compression and zero force and recalculate each acceleration after slackening.",
  codes:"9709 Mechanics · 4.4 Newton’s laws · Connected particles",
  homework:"A 6 kg front cart leads a 4 kg trailer on a level track. With drive 40 N and resistances of 6 and 4 N, find the rope tension. Replace the drive and resistances by brakes of 24 and 6 N and find the thrust with a rigid bar. With those brakes and a rope instead, find the signed acceleration of each cart, right positive.",
  examples,notes:[
    ["Pair","Add only external forces when finding the resultant."],
    ["Trailer","Isolate one body to find the connection force."],
    ["Sign","A negative force on the rear cart means compression when forward is positive."],
    ["Unloaded","Compare the two free accelerations."],
    ["Rope","Reject negative tension and resolve each body separately."]
  ]
});
