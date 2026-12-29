import {advancedLessons} from "./public-advanced-lessons";
import type {M1KineticPotentialModel} from "./public-m1-kinetic-and-potential-energy-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1KineticPotentialModel>();
const speed="m1SpeedSquare",change="m1KineticChange",inverse="m1EnergySpeed",datum="m1HeightOrigin",total="m1MechanicalTotal";
const start=(...v:number[])=>[...v,0];

section("Read kinetic energy from speed",undefined,10,[1,2,4],
  "The kinetic energy of a particle of mass ~m~ and speed ~v~ is ~K=\\tfrac12mv^2~. Use kilograms and metres per second for energy in joules. A velocity may be negative, but its square is non-negative. Doubling speed at fixed mass multiplies kinetic energy by four.",
  ["Compare two speeds","A 3 kg parcel travels first at 2 m/s and then at 6 m/s. The kinetic energies are ~3(2^2)/2=6~ J and ~3(6^2)/2=54~ J. Tripling speed multiplies kinetic energy by nine."]);
ask("Start with a rolling trolley","A trolley of mass 2 kg travels horizontally at 8 m/s. Find its kinetic energy in joules.",
  speed,start(8,0,0),64,"Square the speed before multiplying by half the mass.",
  "With ~m=2~ and ~v=8~, the speed squared is 64.",
  "The kinetic energy is ~\\tfrac12(2)(64)=64~ J.");
ask("Reverse the velocity","A 4 kg particle has velocity ~-5\\,\\mathrm{m\\,s^{-1}}~ along an axis. Give its speed in metres per second and then its kinetic energy in joules.",
  speed,start(5,1,1),[5,50],"Speed is the magnitude of velocity.",
  "The speed is ~|-5|=5~ m/s.",
  "Its kinetic energy is ~4(-5)^2/2=50~ J.","ordered");
ask("Use a small mass","A 250 g practice ball leaves a launcher at 16 m/s. Find its kinetic energy in joules.",
  speed,start(4,0,0),32,"Express the mass in kilograms.",
  "The mass is ~250/1000=0.25~ kg.",
  "Hence ~K=0.25(16^2)/2=32~ J.");
ask("Change both quantities","A second cart has twice the mass and three times the speed of a first moving cart. How many times as large is its kinetic energy?",
  speed,start(12,1,0),18,"Apply the mass factor once and the speed factor twice.",
  "The energy ratio is ~\\frac{(2m)(3v)^2}{mv^2}~.",
  "Cancel the common factors to obtain ~2(3^2)=18~.");
ask("Convert a road speed","A small electric vehicle of mass 900 kg moves at 72 km/h. Find its kinetic energy in kilojoules.",
  speed,start(10,0,0),180,"First change kilometres per hour into metres per second.",
  "The speed is ~72(1000)/3600=20~ m/s.",
  "Then ~K=900(20^2)/2=180000~ J, which is 180 kJ.");

section("Calculate a signed change",undefined,10,[6,7,9,10],
  "Subtract the starting energy from the final energy. For constant mass, ~\\Delta K=\\tfrac12m(v^2-u^2)~. Square the two speeds separately. A negative change means a decrease. The amount lost is the positive magnitude of that decrease.",
  ["Slow down without stopping","A 5 kg cart slows from 8 to 4 m/s. Its energy change is ~5(16-64)/2=-120~ J. The amount lost is 120 J. Squaring the change of speed would give a positive answer and miss this decrease."]);
ask("Read the shorter bar","A 2 kg particle slows from 6 m/s to 2 m/s. Find the signed change in its kinetic energy in joules.",
  change,start(2,0,0),-32,"Take final kinetic energy minus initial kinetic energy.",
  "The initial energy is 36 J. At 2 m/s the final energy is 4 J.",
  "Hence ~\\Delta K=4-36=-32~ J.");
ask("Separate change and loss","A 4 kg particle slows from 6 m/s to rest. Give the signed change in kinetic energy and then the amount of kinetic energy lost, both in joules.",
  change,start(0,1,0),[-72,72],"The two answers have opposite signs.",
  "The initial energy is ~4(6^2)/2=72~ J and the final energy is zero.",
  "The change is ~-72~ J and the amount lost is 72 J.","ordered");
ask("Return at the same speed","A 3 kg ball hits a wall at 7 m/s and rebounds at 7 m/s. Which statement describes the motion immediately before and after impact?",
  change,start(6,0,1),"Velocity changes and kinetic energy is unchanged","Compare the signed velocities and their squares.",
  "The velocity reverses, so the signed velocity changes.",
  "The speeds are equal. Each kinetic energy is ~3(7^2)/2~ J.",
  ["Velocity and kinetic energy both reverse sign","Velocity changes and kinetic energy is unchanged","Velocity is unchanged and kinetic energy doubles","Both velocity and kinetic energy are unchanged"]);
ask("Compare unequal opposite velocities","A 2 kg slider changes velocity from ~+6~ to ~-9~ m/s. Find its signed kinetic energy change in joules.",
  change,start(9,0,1),45,"Square the negative velocity inside brackets.",
  "The initial energy is 36 J and the final energy is ~(-9)^2=81~ J.",
  "The signed change is ~81-36=45~ J.");
ask("Find a mass from an energy increase","A particle speeds up from 3 m/s to 7 m/s. Its kinetic energy increases by 90 J. Find its mass in kilograms.",
  change,start(10,1,0),"9/2","Factor the mass out of the energy difference.",
  "The equation is ~90=m(49-9)/2~.",
  "Thus ~20m=90~ and ~m=4.5~ kg.");

section("Recover speed from energy",undefined,11,[11,12,14,15],
  "For positive mass, rearrange the formula to obtain ~v=\\sqrt{2K/m}~ for speed. Energy alone cannot tell you the direction of velocity. If given a change in energy, first calculate the final energy and check that it is non-negative.",
  ["Use a positive speed","An 8 kg trolley has kinetic energy 100 J. Then ~v^2=200/8=25~ and the speed is 5 m/s. On a straight track either signed velocity, ~+5~ or ~-5~ m/s, fits the energy."]);
ask("Find the speed from a reading","The kinetic energy of an 8 kg cart is 144 J. Find its speed in metres per second.",
  inverse,start(12,1,0),6,"Find speed squared first.",
  "Rearrange to give ~v^2=2(144)/8=36~.",
  "Speed is non-negative, so ~v=6~ m/s.");
ask("Share one energy value","Two carts of masses 2 kg and 8 kg each have kinetic energy 36 J. Give their speeds in metres per second, lighter cart first.",
  inverse,start(3,0,0),[6,3],"At fixed energy the larger mass must travel more slowly.",
  "For 2 kg, ~v=\\sqrt{72/2}=6~ m/s.",
  "For 8 kg, ~v=\\sqrt{72/8}=3~ m/s.","ordered");
ask("Choose the signed velocity","A 2 kg cart moves to the left with kinetic energy 81 J. The positive direction is right. Find the signed velocity in metres per second.",
  inverse,start(7,0,1),-9,"Use the direction after recovering the speed.",
  "From the energy the speed is ~\\sqrt{2(81)/2}=9~ m/s.",
  "The motion is leftwards, so the signed velocity is ~-9~ m/s.");
ask("Allow an energy decrease","A 6 kg cart starts at 10 m/s and loses 192 J of kinetic energy. Find its new speed in metres per second.",
  inverse,start(9,1,0),6,"Find the kinetic energy that remains.",
  "The initial energy is ~6(100)/2=300~ J, leaving ~300-192=108~ J.",
  "Then ~v=\\sqrt{216/6}=6~ m/s.");
ask("Check the reported loss","A 5 kg object starts at 4 m/s. A report says that its final kinetic energy is 45 J less than its initial value. Which conclusion is justified?",
  inverse,start(0,0,0),"The reported loss is impossible","Compare the largest possible loss with the initial value.",
  "The available kinetic energy is ~5(16)/2=40~ J.",
  "A loss of 45 J would give a final kinetic energy of ~-5~ J, which is impossible.",
  ["Its final speed is 1 m/s","It must move backwards","The reported loss is impossible","It has 5 J of kinetic energy left"]);

section("Choose a reference height",undefined,10,[16,17,19],
  "Choose a zero level, called the datum. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. A particle at signed height ~h~ above the datum has gravitational potential energy ~U=mgh~. Below the datum this value is negative. For a change in height use the same datum at both endpoints, giving ~\\Delta U=mg(h_2-h_1)~.",
  ["Move the datum","A 3 kg crate rises from 1 m to 5 m above the ground. With a datum 2 m above ground the energies are ~30(-1)=-30~ J and ~30(3)=90~ J. The change is 120 J. With the ground as datum it is still ~150-30=120~ J."]);
ask("Measure energy below the datum","A 2 kg mass is 3 m above ground. The chosen zero of potential energy is 7 m above ground. Find its gravitational potential energy in joules.",
  datum,start(7,0,0),-80,"First express the height relative to the chosen zero.",
  "The signed height is ~3-7=-4~ m.",
  "Thus ~U=2(10)(-4)=-80~ J.");
ask("Move through the zero","A 4 kg load rises from 3 m to 9 m above the ground. The datum is 6 m above the ground. Find its initial and final gravitational potential energies in joules, in that order.",
  datum,start(6,1,0),[-120,120],"Subtract 6 m from both heights.",
  "The initial height is ~-3~ m, so ~U_1=40(-3)=-120~ J.",
  "The final height is ~+3~ m, so ~U_2=40(3)=120~ J.","ordered");
ask("Lower the load","A 2 kg load descends from 9 m to 3 m above ground. Choose a datum 12 m above ground. Find the signed change in gravitational potential energy in joules.",
  datum,start(12,0,1),-120,"The datum cancels when the endpoint heights are subtracted.",
  "The vertical change is ~3-9=-6~ m.",
  "Hence ~\\Delta U=20(-6)=-120~ J. The two energies are ~-60~ and ~-180~ J.");
ask("Translate the zero","The chosen zero level for a 4 kg object is raised by 5 m. The object itself stays still. By how many joules does its assigned gravitational potential energy change, new value minus old?",
  datum,start(5,1,0),-200,"Raising the reference lowers the height measured from it.",
  "The new signed height is 5 m less than the old one.",
  "The assigned value changes by ~4(10)(-5)=-200~ J. No physical motion took place.");
ask("Recover a vertical lift","A 60 kg platform gains 2.7 kJ of gravitational potential energy. Find its vertical rise in metres.",
  datum,start(3,0,0),"9/2","Use the change in potential energy with joules.",
  "The gain is 2700 J and the weight is 600 N.",
  "The vertical rise is ~2700/600=4.5~ m.");

section("Combine the two energy stores",undefined,12,[21,22,24,26],
  "The mechanical energy at one instant is ~E=K+U~. State the reference when giving an absolute value. To compare two instants calculate ~\\Delta E=\\Delta K+\\Delta U~. Only use equal totals when the model justifies conservation of mechanical energy.",
  ["Compare endpoints","A 2 kg trolley moves at 3 m/s at a height of 5 m, then at 7 m/s at a height of 2 m. Relative to the ground its energies are ~9+100=109~ J and ~49+40=89~ J. The mechanical energy has decreased by 20 J."]);
ask("Add kinetic and potential energy","A 2 kg parcel moves at 4 m/s at a height of 7 m above the datum. Find its total mechanical energy in joules.",
  total,start(7,0,0),156,"Calculate the kinetic part and the gravitational part separately.",
  "The kinetic energy is ~2(4^2)/2=16~ J. The potential energy is ~20(7)=140~ J.",
  "The total is ~16+140=156~ J.");
ask("Interpret a negative total","A 4 kg particle at 3 m above the ground moves at 4 m/s. The datum is 6 m above the ground. Give its kinetic energy and then its total mechanical energy in joules.",
  total,start(3,1,1),[32,-88],"Use the signed height from the datum.",
  "The kinetic energy is ~4(16)/2=32~ J. The potential energy is ~40(3-6)=-120~ J.",
  "The assigned total is ~32-120=-88~ J. Its sign depends on the chosen datum.","ordered");
ask("Recover the kinetic part","Relative to a level floor a 3 kg ball has mechanical energy 174 J when 4 m above the floor. Find its kinetic energy in joules.",
  total,start(4,0,0),54,"Subtract the gravitational contribution from the total.",
  "The gravitational potential energy is ~3(10)(4)=120~ J.",
  "Therefore ~K=174-120=54~ J.");
ask("Recover a height","A 2 kg trolley has mechanical energy 196 J and speed 4 m/s. Find its height above the chosen datum in metres.",
  total,start(9,0,0),9,"Use the energy remaining after the kinetic term.",
  "The kinetic energy is 16 J, so ~U=196-16=180~ J.",
  "Its height is ~180/(2\\times10)=9~ m.");
ask("Choose the speed at a known point","A 4 kg particle has mechanical energy 192 J relative to the ground at a height of 3 m. Find its speed in metres per second.",
  total,start(3,1,0),6,"The kinetic energy is the total less the potential energy.",
  "At this height ~K=192-40(3)=72~ J.",
  "The speed is ~\\sqrt{2(72)/4}=6~ m/s.");
ask("Compare a rise and a speed increase","A 2 kg drone climbs 3 m while its speed increases from 4 to 8 m/s. Give the increase in kinetic energy and then the increase in total mechanical energy in joules.",
  speed,start(8,0,0),[48,108],"The total includes the gain in height.",
  "The kinetic energy increases by ~2(64-16)/2=48~ J.",
  "Gravitational potential energy increases by ~20(3)=60~ J. The total increase is 108 J.","ordered");
ask("Compare energy at two instants","A 5 kg object drops 2 m and speeds up from 2 to 6 m/s. Find the signed change in its mechanical energy in joules.",
  change,start(6,1,0),-20,"Combine the positive speed contribution and the negative height contribution.",
  "The kinetic energy changes by ~5(36-4)/2=80~ J.",
  "The potential energy changes by ~50(-2)=-100~ J. Thus ~\\Delta E=-20~ J.");

section("Exit check · signs and units",undefined,7,[28,29,30],
  "Keep direction separate from speed. For height, keep the datum fixed during a comparison. Check the units of both terms before adding them.",
  ["Identify the change that survives a datum shift","A 6 kg box rises 1.5 m and its speed falls from 5 to 3 m/s. The energy changes are ~\\Delta U=90~ J and ~\\Delta K=3(9-25)=-48~ J. Their sum is 42 J for any fixed datum."]);
ask("Find a vehicle’s energy change","An 800 kg vehicle slows from 15 to 10 m/s. Find the signed change in kinetic energy in kilojoules.",
  change,start(4,0,0),-50,"The energy is falling. Convert the result after subtraction.",
  "The change is ~400(100-225)=-50000~ J.",
  "Dividing by 1000 gives ~-50~ kJ.");
ask("Locate the zero level","A 2 kg mass 3 m above ground has potential energy −100 J. Give the height of the datum above ground in metres and then the potential energy of this mass at 9 m above ground in joules.",
  datum,start(8,0,0),[8,20],"Use the given negative energy to locate the first point relative to the datum.",
  "The initial signed height is ~-100/20=-5~ m. The datum is therefore ~3+5=8~ m above ground.",
  "At 9 m the height relative to the datum is 1 m, so ~U=20~ J.","ordered");
ask("Recover speed below a reference","A 2 kg object is 3 m below the datum. Its total mechanical energy is 21 J. Find its speed in metres per second.",
  total,start(3,0,1),9,"Subtract a negative potential energy.",
  "The potential energy is ~20(-3)=-60~ J. Hence ~K=21-(-60)=81~ J.",
  "The speed is ~\\sqrt{2(81)/2}=9~ m/s.");

export const m1KineticPotentialDeck=assemble(advancedLessons.find(l=>l.id==="m1KineticPotential")!,groups,cards,{model:datum,seed:start(6,0,0)},{
  hook:"Can the same object have a negative potential energy and a positive kinetic energy at the same instant?",
  objective:"Calculate both energy stores, recover speed and compare changes using one reference height.",
  success:"I can distinguish a signed energy change from a loss and explain what changes when the datum moves.",
  codes:"9709 Mechanics · 4.5 Energy, work and power · Kinetic and gravitational potential energy",
  homework:"A 4 kg package moves at 5 m/s, 2 m above ground. The datum is 5 m above ground and g is 10 metres per second squared. Find its kinetic energy. Calculate its potential energy. If it later reaches 8 m above ground at 3 m/s, find the change in mechanical energy.",
  examples,notes:[
    ["Kinetic","Speed enters through its square."],
    ["Change","Subtract the initial value from the final value."],
    ["Speed","Take the non-negative root."],
    ["Height","Take signed height relative to a stated datum."],
    ["Total","Add kinetic and gravitational potential energy."]
  ]
});
