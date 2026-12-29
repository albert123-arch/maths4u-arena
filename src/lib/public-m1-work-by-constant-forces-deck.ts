import {advancedLessons} from "./public-advanced-lessons";
import type {M1WorkByForcesModel} from "./public-m1-work-by-constant-forces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1WorkByForcesModel>();
const angle="m1WorkProjection",target="m1WorkInverse",path="m1ResistanceRoute",slope="m1WeightWork",net="m1WorkSum";
const start=(...v:number[])=>[...v,0];

section("Project the force along the travel",undefined,10,[1,2,4],
  "A constant force of magnitude ~F~ acts as its point of application moves a distance ~d~ along a straight line. If ~\\theta~ is the angle between the force and displacement, the signed work is ~W=Fd\\cos\\theta~. One newton metre of work is one joule (J). For an obtuse angle the component along the travel is negative.",
  ["Keep the component with a sign","A 30 N force at 120° to the motion acts through 8 m. The forward component is ~30\\cos120^\\circ=-15~ N. Its work is ~-15(8)=-120~ J."]);
ask("Pull a crate","A rope pulls a crate with 20 N at 60° above its horizontal displacement of 6 m. Find the work done by the rope in joules.",
  angle,start(4,0,0),60,"Use the horizontal component of the pull.",
  "The component along the travel is ~20\\cos60^\\circ=10~ N.",
  "The work is ~10(6)=60~ J.");
ask("Oppose the displacement","A constant force of 40 N makes an angle of 120° with a displacement of 6 m. Find the signed work in joules.",
  angle,start(8,1,0),-120,"The angle is obtuse, so check the sign of the cosine.",
  "The component is ~40(-1/2)=-20~ N.",
  "It does ~(-20)(6)=-120~ J of work.");
ask("Carry a level tray","A server supports a tray with a vertical 45 N force while carrying it 12 m horizontally at a constant height. How much work does this vertical force do, in joules?",
  angle,start(6,0,0),0,"Measure the angle between force and displacement.",
  "The force is perpendicular to the motion, so ~\\cos90^\\circ=0~.",
  "Its work is zero even though the tray moves.");
ask("Hold the load still","A winch holds a stationary crate with a tension of 900 N for 45 s. Why is the mechanical work done by the tension zero?",
  angle,start(2,1,1),"Its point of application does not move","Look for displacement in the definition of work.",
  "The point on the crate where the force acts stays still. Hence ~d=0~.",
  "A non-zero force can act for a long time while doing zero mechanical work.",
  ["Tension is always perpendicular to weight","Its point of application does not move","The tension has to be zero","The elapsed time is too short"]);
ask("Read a vertical reference","A cable pulls a trolley at 30° to the upward vertical, with its horizontal component pointing forwards. The trolley moves 5 m horizontally under a tension of 64 N. Find the work by the cable in joules.",
  angle,start(4,1,0),160,"Which angle does the cable make with the travel?",
  "The angle to the horizontal is ~90^\\circ-30^\\circ=60^\\circ~.",
  "Hence ~W=64(5)\\cos60^\\circ=160~ J.");

section("Work backwards from a target",undefined,10,[6,7,9,10],
  "For non-zero travel, divide work by distance to recover the signed parallel component. To find the force magnitude divide again by the cosine, provided it is non-zero. An angle is possible only if ~-1\\leq W/(Fd)\\leq1~. Convert kilojoules to joules before using newtons and metres.",
  ["Find a pull from a work total","A pull at 60° does 0.45 kJ over 15 m. In joules this is 450. The parallel component is ~450/15=30~ N. Hence the pull is ~30/0.5=60~ N."]);
ask("Set the motor pull","A constant horizontal pull does 100 J while a cart travels 4 m in the same direction. Find the force in newtons.",
  target,start(5,0,0),25,"The angle is zero.",
  "Here ~100=4F~ because ~\\cos0^\\circ=1~.",
  "Therefore ~F=25~ N.");
ask("Reach the same target at an angle","A pull at 60° must do 100 J as a crate travels 4 m horizontally. Find the force magnitude in newtons.",
  target,start(10,1,0),50,"Only half of the force acts along the travel.",
  "The required component is ~100/4=25~ N.",
  "Solve ~F\\cos60^\\circ=25~ to obtain ~F=50~ N.");
ask("Recover the travel","A tow line of tension 500 N does 1.8 kJ of work. Its angle to the displacement has cosine 0.9. Find the travel in metres.",
  target,start(8,0,1),4,"Convert the work before dividing by the component.",
  "The parallel component is ~500(0.9)=450~ N and the work is 1800 J.",
  "Thus ~d=1800/450=4~ m.");
ask("Find an obtuse angle","A constant force of 50 N does work of −150 J during a displacement of 6 m. Find the angle between force and displacement in degrees, from 0° to 180°.",
  target,start(10,1,0),120,"Retain the negative sign when calculating the cosine.",
  "Divide by ~Fd~ to obtain ~\\cos\\theta=-150/300=-1/2~.",
  "In the stated interval this gives ~\\theta=120^\\circ~.");
ask("Test a claim","A force of fixed magnitude 35 N acts through a straight displacement of 10 m. Which proposed work is impossible for this force?",
  target,start(7,0,1),"400 J","Even perfect alignment gives only the product of force and distance.",
  "The range is ~-350\\leq W\\leq350~ in joules.",
  "Doing 400 J would require a cosine greater than 1.",
  ["−350 J","0 J","175 J","400 J"]);

section("Separate work by resistance from energy loss",undefined,11,[11,12,14,15],
  "A resistance of constant magnitude ~R~ acting against motion does work ~-Rd~ over distance ~d~. The energy dissipated is the positive quantity ~Rd~. On a return leg the resistance reverses to oppose the new motion. Calculate the work on each leg and add.",
  ["Return to the starting point","A sled travels 8 m out and 8 m back against 12 N resistance. Its displacement is zero, but the resistance does ~-12(8)-12(8)=-192~ J of work. The energy dissipated is 192 J."]);
ask("Use both legs","A slider moves 6 m to the right and then 3 m to the left against a constant resistance of 5 N. Find the signed work done by resistance in joules.",
  path,start(6,0,0),-45,"On each leg resistance opposes the motion.",
  "The total distance is ~6+3=9~ m, even though the displacement is only 3 m right.",
  "The resistance does ~-5(9)=-45~ J of work.");
ask("Compare displacement and loss","A crate moves out 6 m and returns 6 m on the same level floor. Resistance is 10 N throughout. Give its final displacement in metres and then the energy dissipated in joules.",
  path,start(12,1,0),[0,120],"The two quantities use different measures of travel.",
  "Final displacement is ~6-6=0~ m.",
  "The energy loss is ~10(6+6)=120~ J.","ordered");
ask("Infer the resistance","A test cart loses 0.84 kJ to resistance over 70 m. Find the magnitude of the constant resistance in newtons.",
  path,start(5,1,1),12,"Use the positive loss divided by distance.",
  "The dissipated energy is 840 J.",
  "The resisting force has magnitude ~840/70=12~ N.");
ask("Two surface finishes","A puck travels 4 m against 3 N resistance, then a further 7 m against 5 N resistance. Find the total signed work by the two resistances in joules.",
  path,start(4,0,1),-47,"Each resistance acts over its own distance only.",
  "The two contributions are ~-3(4)=-12~ J and ~-5(7)=-35~ J.",
  "The total work is ~-12-35=-47~ J.");
ask("Find the missing return leg","A cart moves 12 m out and part of the way back against 10 N resistance. The total loss is 190 J. How many metres did it travel on the return leg?",
  path,start(7,1,1),7,"Find the total distance from the energy loss.",
  "The length of the full route is ~190/10=19~ m.",
  "Subtracting the outward leg gives ~19-12=7~ m.");

section("Use the vertical change for weight",undefined,10,[16,17,19],
  "Use ~g=10\\,\\mathrm{m\\,s^{-2}}~ throughout. Weight is vertically downwards. With height positive upwards its work is ~W_g=-mg(h_2-h_1)~. A straight slope of length ~d~ at angle ~\\alpha~ to the horizontal has vertical rise ~d\\sin\\alpha~. A fixed smooth surface exerts a normal force perpendicular to the travel.",
  ["Descend a ramp","A 6 kg load descends a 5 m ramp with sine of slope angle 0.4. The vertical change is ~-5(0.4)=-2~ m. Weight does ~-60(-2)=120~ J of work."]);
ask("Move up a ramp","A 2 kg parcel travels 10 m uphill. The slope angle has sine 0.6. Find the work done by weight in joules.",
  slope,start(9,0,0),-120,"Weight opposes the vertical rise.",
  "The vertical rise is ~10(0.6)=6~ m.",
  "The signed work is ~-2(10)(6)=-120~ J.");
ask("Reverse the motion","A 5 kg parcel travels 10 m down a slope whose angle has sine 0.4. Give its signed change of height in metres, upwards positive, then the work done by weight in joules.",
  slope,start(6,1,1),[-4,200],"Weight and the vertical part of the displacement now agree.",
  "The change of height is ~-10(0.4)=-4~ m.",
  "Thus ~W_g=-50(-4)=200~ J.","ordered");
ask("Read a curved route","A 4 kg box slides from a shelf 2.6 m high, through a dip, and ends 0.8 m above the same floor. Find the total work done by weight in joules.",
  slope,start(3,1,1),72,"Only the two endpoint heights are needed for gravity.",
  "The change in height is ~0.8-2.6=-1.8~ m.",
  "The work by weight is ~-40(-1.8)=72~ J.");
ask("Distinguish weight and resistance","A 3 kg block travels 5 m up a slope, rising 3 m vertically. Resistance is 4 N along the slope. Give the signed work in joules by weight and then by resistance.",
  slope,start(9,0,0),[-90,-20],"Use the vertical distance for weight and the path length for the resistance.",
  "Weight does ~-3(10)(3)=-90~ J of work.",
  "The resistance does ~-4(5)=-20~ J of work.","ordered");
ask("Identify a force doing no work","A crate moves up a fixed rough straight ramp under a pull parallel to the ramp. Which force does zero work while the crate slides?",
  slope,start(5,0,0),"The normal reaction","Find the force perpendicular to the displacement.",
  "The pull acts uphill, and friction and the component of weight along the ramp act downhill.",
  "The normal reaction makes a right angle with the travel. Its parallel component is zero.",
  ["Sliding friction","The normal reaction","The uphill pull","Weight"]);

section("Add the signed work contributions",undefined,12,[21,22,24,26],
  "The net work is the sum of the individual signed works. For constant forces during a straight displacement it also equals the component of the resultant along that displacement multiplied by the distance. When a force is already resolved, use its parallel component once.",
  ["Two ways to total work","A crate moves 7 m horizontally. A 50 N pull at 60° contributes ~50(7)(0.5)=175~ J. A resistance of 9 N contributes ~-63~ J. Net work is ~112~ J, also given by ~(25-9)7~."]);
ask("Compare the contributions","A 30 N horizontal pull moves a box 8 m along a level surface against 10 N resistance. Give the work by the pull and then the net work in joules.",
  net,start(8,0,0),[240,160],"Account for the resistance only in the net work.",
  "The pulling force does ~30(8)=240~ J of work.",
  "The resistance does ~-10(8)=-80~ J, so the total is 160 J.","ordered");
ask("Reduce the parallel pull","A crate travels 6 m horizontally. The 30 N pull is inclined at 60° above the travel and resistance is 20 N. Find the net work in joules.",
  net,start(6,1,1),-30,"The full pull is greater than resistance. Is its parallel component also greater?",
  "Only ~30\\cos60^\\circ=15~ N acts forwards.",
  "The net work is ~(15-20)6=-30~ J.");
ask("Balance the horizontal forces","A trolley rolls 9 m horizontally at constant speed under a forward pull and resistance only in the horizontal direction. The pull does 270 J. Give the work by resistance and then the net work in joules.",
  net,start(9,0,0),[-270,0],"At constant velocity the net horizontal force is zero.",
  "The forward component is ~270/9=30~ N, balanced by 30 N resistance.",
  "Resistance does ~-30(9)=-270~ J of work. The net work is zero.","ordered");
ask("Find the resistance from net work","A horizontal displacement of 10 m under a 30 N pull at 60° and a resistance gives a net work of 50 J. Find the resistance magnitude in newtons.",
  net,start(10,1,0),10,"Recover the resultant along the travel first.",
  "The forward component is 15 N and the resultant component is ~50/10=5~ N.",
  "Solve ~15-R=5~ to get ~R=10~ N.");
ask("Find how far the crate moves","A crate moves horizontally under a forward drive of 45 N and constant resistance of 15 N. Net work is 0.72 kJ. Find the distance in metres.",
  net,start(12,0,0),24,"Convert to joules and divide by the resultant component.",
  "The net forward force is ~45-15=30~ N.",
  "The net work is 720 J, so ~d=720/30=24~ m.");
ask("Include the vertical rise","A 4 kg load travels 8 m up a ramp, rising 3 m. A pull of 25 N acts parallel to the ramp and friction is 6 N. Find the total work of all forces in joules.",
  slope,start(6,1,0),32,"Use a different distance for the weight contribution.",
  "Pull and friction together do ~(25-6)8=152~ J of work. The normal reaction does none.",
  "Weight does ~-40(3)=-120~ J, leaving ~152-120=32~ J.");
ask("Choose the drive for zero total","A 6 kg box travels 10 m uphill and rises 2 m. The resistance is 8 N. Find the pull parallel to the incline, in newtons, that gives zero total work.",
  slope,start(3,1,0),20,"The pull must replace work against resistance and weight.",
  "Resistance does ~-8(10)=-80~ J of work and weight does ~-60(2)=-120~ J.",
  "For a parallel pull ~10F=80+120~, so ~F=20~ N.");

section("Exit check · match each force to a displacement",undefined,7,[28,29,30],
  "Name the force, use the displacement of its point of application and decide the sign before calculating. For a journey with several legs, check which forces reverse.",
  ["One outward and one return leg","A constant 16 N force acts right throughout a 4 m trip to the right and a return of 1 m. It does ~16(4)-16(1)=48~ J of work. A 2 N resistance instead does ~-2(4+1)=-10~ J."]);
ask("Measure a cable’s work","A cable exerts a force of 0.8 kN at 60° to the direction of travel over 12 m. Find the work done by the cable in kilojoules.",
  angle,start(4,1,0),"24/5","A kilonewton times a metre gives a kilojoule.",
  "The cable component is ~0.8(0.5)=0.4~ kN.",
  "The work is ~0.4(12)=4.8~ kJ.");
ask("Compare a fixed force and friction","A slider moves 12 m right and then 5 m left. A constant 10 N force acts right throughout. A separate 4 N resistance always opposes the motion. Give the work in joules by the fixed force and then by resistance.",
  path,start(5,0,1),[70,-68],"Use displacement for the fixed force and distance for the resistance.",
  "The fixed force does ~10(12-5)=70~ J of work.",
  "Resistance does ~-4(12+5)=-68~ J of work.","ordered");
ask("Add a downhill drive","A 5 kg sled moves 10 m downhill, losing 4 m of height. A constant force of 12 N acts down the slope and resistance is 18 N. Find the net work in joules.",
  slope,start(6,1,1),140,"Weight now contributes positive work.",
  "The gravitational contribution is ~50(4)=200~ J.",
  "The other forces contribute ~(12-18)10=-60~ J. Net work is 140 J.");

export const m1WorkByForcesDeck=assemble(advancedLessons.find(l=>l.id==="m1WorkByForces")!,groups,cards,{model:angle,seed:start(2,0,0)},{
  hook:"A cart returns to its starting point. Which forces can still have done work over the journey?",
  objective:"Calculate signed work by a constant force and distinguish the roles of displacement, path length and vertical rise.",
  success:"I can explain zero work, reverse a journey and combine the work of a pull, resistance and weight.",
  codes:"9709 Mechanics · 4.5 Energy, work and power · Constant forces",
  homework:"A 4 kg case moves 12 m uphill, rising 3 m. A cable pulls with 40 N at 60° to the slope. Resistance is 7 N and g is 10 metres per second squared. Find the cable’s work. Calculate the work by weight. Combine all forces to find the net work.",
  examples,notes:[
    ["Angle","Measure from the displacement to the force."],
    ["Component","Use ~W=(F\\cos\\theta)d~."],
    ["Resistance","Energy lost is positive and work by resistance is negative."],
    ["Weight","Use the signed vertical change in ~-mg\\Delta h~."],
    ["Resultant","Add all signed works once."]
  ]
});
