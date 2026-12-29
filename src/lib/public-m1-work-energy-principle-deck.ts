import {advancedLessons} from "./public-advanced-lessons";
import type {M1WorkEnergyModel} from "./public-m1-work-energy-principle-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1WorkEnergyModel>();
const result="m1NetWork",curve="m1SmoothChute",rise="m1EnergyClimb",loss="m1RoughEnergy",drive="m1DriveBudget";
const start=(...v:number[])=>[...v,0];

section("Turn net work into a change in speed",undefined,10,[1,2,4],
  "Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Net work is the change in kinetic energy, ~W_{\\rm net}=K_f-K_i~. Include every force doing work. Equivalently, put the change in gravitational potential energy on the left and write ~K_f+\\Delta U=K_i+W-L~, where ~W~ is driving work and ~L~ is positive energy loss. Count gravity only once.",
  ["Drive on a horizontal track","A 4 kg cart starts at 3 m/s and travels 5 m with drive 16 N and resistance 6 N. Net work is ~50~ J. Its final kinetic energy is ~18+50=68~ J, so its speed is ~\\sqrt{34}~ m/s."]);
ask("Calculate net work first","A 2 kg cart starts at 6 m/s. Over 4 m on a horizontal track the drive is 16 N and resistance is 6 N. Give the net work and then the final kinetic energy in joules.",
  result,start(8,0,0),[40,76],"Find the resultant component along the track.",
  "The net work is ~(16-6)4=40~ J.",
  "The starting kinetic energy is ~2(6^2)/2=36~ J. Add 40 J to get 76 J.","ordered");
ask("Find the final speed","A 2 kg trolley starts at 6 m/s. A drive of 22 N and resistance of 6 N act horizontally over the next 4 m. Find the final speed in metres per second.",
  result,start(11,0,0),10,"Add net work to the kinetic energy before taking a square root.",
  "The work done is ~(22-6)4=64~ J and the final energy is ~36+64=100~ J.",
  "The speed is ~\\sqrt{2(100)/2}=10~ m/s.");
ask("Find the signed net work","A 6 kg parcel slows from 9 m/s to 5 m/s on a conveyor. Calculate the signed net work on it in joules.",
  result,start(2,1,1),-168,"Calculate the change in kinetic energy directly.",
  "The starting energy is ~3(81)=243~ J and the final energy is ~3(25)=75~ J.",
  "The net work is ~75-243=-168~ J.");
ask("Avoid counting gravity twice","A cart climbs a ramp. Its gravitational potential energy increases by ~G~, the motor does work ~W~ and the dissipated energy is ~L~. Which expression gives the change in kinetic energy?",
  result,start(6,0,1),"W − G − L","Which energy transfers reduce the amount available for kinetic energy?",
  "The energy balance gives ~\\Delta K+G=W-L~.",
  "Thus ~\\Delta K=W-G-L~. The term in ~G~ already represents the work against weight.",
  ["W + G − L","W − G − L","W − 2G − L","W − G + L"]);
ask("Find a stopping distance","A 2 kg trolley initially moving at 6 m/s has no drive and experiences constant resistance of 12 N on a horizontal track. Find the distance to rest in metres.",
  result,start(0,1,0),3,"Use zero final kinetic energy.",
  "Its initial energy is 36 J. The resistance does work ~-12s~.",
  "From ~0-36=-12s~, the trolley stops after 3 m.");

section("Compare smooth tracks with the same endpoints",undefined,10,[6,7,9,10],
  "On a fixed smooth track the normal reaction is perpendicular to the motion and does no work. If only gravity does work, ~K_i+U_i=K_f+U_f~. For a vertical drop ~h~ the speed satisfies ~v^2=u^2+2gh~. A curved path can have changing acceleration even when this energy equation applies.",
  ["A smooth curved chute","A bead starts at 2 m/s and drops 3 m along a smooth curved wire. Its speed squared becomes ~4+2(10)(3)=64~, giving 8 m/s. The length of the wire is unnecessary."]);
ask("Slide from rest","A particle starts from rest on a smooth curved chute and descends 5 m vertically. Only gravity does work. Find its speed at the bottom in metres per second.",
  curve,start(12,0,0),10,"The gravitational energy lost becomes kinetic energy.",
  "Equating ~5mg=mv^2/2~ cancels the mass.",
  "Then ~v^2=2(10)(5)=100~ and the speed is 10 m/s.");
ask("Compare two routes","Two identical beads start with the same speed at the same height. They move along two different fixed smooth wires and both reach the same lower level. Which conclusion follows from energy conservation alone?",
  curve,start(6,1,1),"Their speeds at the lower level are equal","Compare their changes in gravitational potential energy.",
  "Both beads have the same initial kinetic energy and the same vertical drop. Neither normal reaction does work.",
  "Their final speeds agree. Travel times and acceleration histories can differ.",
  ["Their times of travel are equal","Their accelerations are constant","Their speeds at the lower level are equal","The shorter route gives greater final speed"]);
ask("Find the vertical drop","A bead on a fixed smooth wire speeds up from 4 m/s to 9 m/s. Find the vertical drop in metres.",
  curve,start(7,1,0),"13/4","Solve the energy equation for the loss in height.",
  "The difference of the squared speeds is ~81-16=65~.",
  "Hence ~h=65/(2\\times10)=3.25~ m.");
ask("Read the curved profile","A smooth wire drops 5 m in total. At a point halfway across horizontally, the bead has already completed three quarters of the vertical drop. Starting at rest, find the square of its speed there in square metres per second squared.",
  curve,start(6,0,0),75,"Use the fraction of the vertical drop, not the horizontal fraction.",
  "The vertical drop to the point is ~5(3/4)=3.75~ m.",
  "Hence ~v^2=20(3.75)=75~ in SI units.");
ask("Climb out of a dip","A bead enters a smooth dip at 6 m/s. It drops 4 m then rises 5 m from the bottom. Find the speed where it leaves the dip in metres per second.",
  curve,start(10,1,0),4,"Compare the final height directly with the starting height.",
  "The exit is ~5-4=1~ m higher than the entrance.",
  "Hence ~v^2=6^2-20(1)=16~ and the speed is 4 m/s.");

section("Test if a height is reachable",undefined,11,[11,12,14,15],
  "At a turning point with zero speed all the initial kinetic energy available for climbing has been used. For a smooth climb with only gravity doing work, the greatest vertical rise is ~u^2/(2g)~. A negative calculated kinetic energy at a proposed point means the object cannot get there under this model.",
  ["Reject an impossible destination","A ball is launched vertically at 8 m/s. A rise of 4 m would require ~v^2=64-80=-16~. Its actual maximum rise is ~64/20=3.2~ m."]);
ask("Locate a turning point","A ball is sent vertically upwards at 10 m/s with negligible air resistance. Find its greatest rise in metres.",
  rise,start(10,0,0),5,"The speed is zero at the highest point.",
  "The initial kinetic energy per kilogram is ~10^2/2=50~ J per kilogram.",
  "Thus ~10h=50~ and ~h=5~ m.");
ask("Measure a shortfall","A 4 kg ball is projected vertically upwards at 10 m/s. A marker is 6 m above launch level. By how many metres does the ball fall short, neglecting air resistance?",
  rise,start(12,1,0),1,"First find the highest possible point.",
  "From ~4(10^2)/2=4(10)h~, the rise is 5 m.",
  "The marker is ~6-5=1~ m too high.");
ask("Retain some speed","A small object is launched vertically upwards at 12 m/s. Neglect resistance. Find its speed in metres per second after it has risen 4 m.",
  rise,start(8,0,1),8,"Subtract the energy gained in height.",
  "The squared speed is ~12^2-2(10)(4)=64~.",
  "The upward speed is ~\\sqrt{64}=8~ m/s.");
ask("Design a launch","A smooth track rises 4 m. A bead must reach the upper end with speed 4 m/s. Find the required starting speed in metres per second to three decimal places.",
  rise,start(8,0,0),"9.798","Include kinetic energy at the upper end.",
  "From ~u^2=4^2+2(10)(4)~ obtain ~u^2=96~.",
  "Thus ~u=\\sqrt{96}=9.797958\\ldots~ m/s, or 9.798 m/s to three decimal places.","precision");
ask("Include work against air","A 2 kg ball leaves the ground vertically at 10 m/s and loses 18 J to air resistance before reaching its highest point. Find the rise in metres.",
  rise,start(8,0,0),"41/10","Only part of the initial energy becomes gravitational potential energy.",
  "The initial kinetic energy is ~2(100)/2=100~ J. The increase in potential energy is 82 J.",
  "From ~20h=82~, the rise is 4.1 m.");

section("Allow for dissipation on a rough path",undefined,10,[16,17,19],
  "If a particle descends a vertical distance ~h~ while moving distance ~s~ against constant resistance ~R~, the energy balance is ~K_f=K_i+mgh-Rs~. For sliding on an incline with only weight contributing normally, the friction magnitude is ~\\mu mg\\cos\\alpha~.",
  ["Separate two distances","A 3 kg box starts from rest, slides 10 m, drops 4 m and faces resistance of 6 N. Gravity supplies ~30(4)=120~ J and resistance removes ~6(10)=60~ J. The final kinetic energy is 60 J."]);
ask("Slide down a rough slope","A 5 kg load starts at 2 m/s. It descends a slope 10 m long with a 6 m vertical drop against 6 N resistance. Find the energy dissipated and then the final kinetic energy in joules.",
  loss,start(6,0,0),[60,250],"Use 10 m for resistance and 6 m for gravity.",
  "The loss is ~6(10)=60~ J. Initially ~K_i=5(2^2)/2=10~ J.",
  "The final kinetic energy is ~10+50(6)-60=250~ J.","ordered");
ask("Infer a resistance","A 5 kg load moves 10 m down a slope, falling 6 m. Its speed increases from 2 to 10 m/s. Find the constant resistance in newtons.",
  loss,start(6,0,0),6,"Compare the energy supplied with the kinetic energy gained.",
  "Gravity supplies 300 J. The kinetic energy gain is ~5(100-4)/2=240~ J.",
  "The 60 J loss over 10 m gives ~R=60/10=6~ N.");
ask("Convert a resistance into a coefficient","A 5 kg box slides down a plane with slope angle of cosine 0.8. Weight is the only applied force with a component into the plane. If the friction is 12 N, find the coefficient of friction.",
  loss,start(12,1,0),"3/10","First find the reaction perpendicular to the plane.",
  "The reaction is ~5(10)(0.8)=40~ N.",
  "Then ~\\mu=12/40=0.3~.");
ask("Use a rough curved chute","A 4 kg particle starts at rest and drops vertically by 5 m along a curved chute of length 12 m. A constant resistance of 6 N opposes motion. Find the final speed in metres per second.",
  loss,start(6,0,0),8,"The normal reaction does no work, even as its direction changes.",
  "The final kinetic energy is ~40(5)-6(12)=128~ J.",
  "The speed is ~\\sqrt{2(128)/4}=8~ m/s.");
ask("Find the loss on an ascent","A 2 kg body starts up a path at 10 m/s and reaches a point 3 m higher at 5 m/s. Only weight and resistance do work. How much energy has been dissipated in joules?",
  loss,start(3,0,0),15,"Subtract both final energy stores from the initial energy.",
  "There were 100 J initially. The final kinetic energy is 25 J and the potential energy has increased by 60 J.",
  "The loss is ~100-25-60=15~ J.");

section("Supply driving work on a climb",undefined,12,[21,22,24,26],
  "Use ~W=\\Delta K+mg\\Delta h+L~. A drive parallel to the surface supplies ~Fs~. If its direction is inclined to the motion, use the component along the travel. A car climbing at steady speed can require substantial driving work even when its kinetic energy is unchanged.",
  ["Choose a motor","A 10 kg cart climbs 2 m vertically along a 10 m path against 5 N resistance. It speeds up from 2 to 4 m/s. Required work is ~5(16-4)+100(2)+5(10)=310~ J. The parallel driving force is 31 N."]);
ask("Reach the top with energy left","A 4 kg cart moving at 4 m/s travels 10 m uphill and gains 3 m in height. A 24 N drive is parallel to the slope and resistance is 4 N. Find the final kinetic energy in joules.",
  drive,start(8,0,0),112,"Combine initial energy and driving work, then subtract both costs.",
  "The cart starts with ~4(16)/2=32~ J and gains 240 J from the drive.",
  "It gains 120 J of potential energy and dissipates 40 J, leaving ~32+240-120-40=112~ J.");
ask("Test a weak motor","A 4 kg cart enters a 10 m ramp at 4 m/s. The ramp rises 3 m uniformly. A 12 N drive acts uphill against resistance of 4 N. Find the distance in metres travelled before stopping.",
  drive,start(4,0,0),8,"Find the net kinetic energy decrease per metre along the ramp.",
  "Weight costs ~40(3/10)=12~ J per metre, so each metre removes ~12+4-12=4~ J in total.",
  "From 32 J initially the cart travels ~32/4=8~ m. It cannot reach the top.");
ask("Find the drive at steady speed","A 500 kg vehicle travels at constant speed up a road rising 8 m in 100 m of travel. Resistance is 250 N. Find the driving force parallel to the road in newtons.",
  drive,start(6,0,1),650,"Set the change in kinetic energy equal to zero.",
  "The motor supplies ~500(10)(8)+250(100)=65000~ J.",
  "The parallel force is ~65000/100=650~ N.");
ask("Find the minimum driving force","A 4 kg cart enters a straight ramp at 4 m/s. It must climb 3 m vertically over 10 m of travel against constant resistance of 4 N. Find the smallest constant uphill drive in newtons that just gets it to the top.",
  drive,start(5,0,0),"64/5","At the threshold the final speed is zero.",
  "Initial kinetic energy is 32 J. The climb and resistance require ~120+40=160~ J.",
  "The motor supplies ~160-32=128~ J. The minimum drive is ~128/10=12.8~ N.");
ask("Use an angled motor cable","A cable pulls a 5 kg package at constant speed up a straight 8 m ramp of vertical rise 2 m. Its tension makes 60° with the motion. Resistance is 5 N. Find the tension in newtons.",
  drive,start(7,0,0),35,"Resolve the cable force along the ramp.",
  "The required work is ~50(2)+5(8)=140~ J.",
  "The cable does ~8T\\cos60^\\circ=4T~ joules of work. Hence ~T=35~ N.");
ask("Work out why a cart slowed","A 4 kg cart enters a 10 m climb at 6 m/s and leaves at 4 m/s. The vertical rise is 3 m. A parallel drive of 16 N acts throughout. Find the constant resistance in newtons.",
  drive,start(6,1,1),8,"A negative change in kinetic energy contributes to the energy available for climbing.",
  "The energy balance is ~32=72+160-120-10R~.",
  "Thus ~10R=80~ and ~R=8~ N.");
ask("Find a downhill braking loss","A 600 kg vehicle descends a hill of vertical drop 12 m. Speed falls from 14 m/s to 10 m/s. The engine supplies no work. Find the total energy removed by braking and resistance in kilojoules.",
  drive,start(3,1,1),"504/5","Include energy released by the descent and by slowing down.",
  "The fall releases 72000 J. Kinetic energy decreases by ~300(196-100)=28800~ J.",
  "The loss is ~72000+28800=100800~ J, or 100.8 kJ.");

section("Exit check · verify the energy balance",undefined,7,[28,29,30],
  "Before solving, identify two endpoints, the signed height change and the path length used by resistance. Check the units and whether the final kinetic energy is possible.",
  ["Check by substitution","A 2 kg cart starts with 49 J. Its drive supplies 60 J, the potential energy rises by 40 J and the loss is 20 J. The final kinetic energy is 49 J. Both sides of the balance give 109 J when all costs are placed with the final energy."]);
ask("Two levels on a smooth track","A bead passes the upper point of a smooth wire at 3 m/s and a lower point at 7 m/s. Find the difference in height in metres.",
  curve,start(5,0,0),2,"The height difference follows from the difference of squared speeds.",
  "Gravity alone does work, so ~2gh=49-9=40~.",
  "Hence ~h=40/20=2~ m.");
ask("Determine a loss and a coefficient","A 5 kg crate slides 10 m down a slope, dropping 6 m. Its initial and final speeds are 2 and 8 m/s. Friction is the only resistance. Give the energy lost in joules and then the coefficient of friction.",
  loss,start(8,1,1),[150,"3/8"],"Find the loss before calculating the friction force and normal reaction.",
  "Available energy is ~10+300=310~ J. The final kinetic energy is ~5(64)/2=160~ J, so 150 J is lost.",
  "Friction is 15 N and the reaction is ~50(0.8)=40~ N. Thus ~\\mu=15/40=3/8~.","ordered");
ask("Budget an uphill drive","A 4 kg cart climbs 3 m along a ramp of length 10 m, speeding up from 4 to 6 m/s against resistance of 8 N. Find the required constant driving force parallel to the ramp in newtons.",
  drive,start(8,0,1),24,"Account for the extra kinetic energy as well as the rise and resistance.",
  "The kinetic energy gain is ~2(36-16)=40~ J. The other costs are ~40(3)+8(10)=200~ J.",
  "Total driving work is 240 J. The required force is ~240/10=24~ N.");

export const m1WorkEnergyDeck=assemble(advancedLessons.find(l=>l.id==="m1WorkEnergy")!,groups,cards,{model:curve,seed:start(6,0,0)},{
  hook:"Two smooth tracks have different shapes but the same vertical drop. Which gives the greater final speed?",
  objective:"Balance kinetic energy, gravitational potential energy, driving work and dissipation between two endpoints.",
  success:"I can select the right distances, use energy on a curved path and identify an unreachable endpoint.",
  codes:"9709 Mechanics · 4.5 Energy, work and power · Work and energy",
  homework:"A 2 kg load starts at 4 m/s and drops 1 m along a 6 m track. Take g as 10 metres per second squared. Find its final speed on a smooth track. On a rough version with resistance 2 N, calculate the final kinetic energy. Find the constant parallel drive needed to match the smooth final speed on the rough track.",
  examples,notes:[
    ["Net work","Net work equals the kinetic energy change."],
    ["Smooth","Track shape can change the time taken without changing the final speed."],
    ["Reach","Kinetic energy cannot fall below zero."],
    ["Rough","Apply resistance over the path length."],
    ["Drive","Use ~W=\\Delta K+\\Delta U+L~."]
  ]
});
