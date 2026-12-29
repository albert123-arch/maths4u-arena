import {advancedLessons} from "./public-advanced-lessons";
import type {M1ConstantAccelerationModel} from "./public-m1-constant-acceleration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1ConstantAccelerationModel>();
const velocity="m1UniformV",displace="m1UniformS",brake="m1Braking",flight="m1Vertical",times="m1HeightTimes";
const start=(...v:number[])=>[...v,0];

section("Keep the direction in the equation",undefined,10,[1,3,4],
  "For motion on a straight line choose a positive direction and an interval of length ~t~. Let ~u~ and ~v~ be the signed velocities at its start and end. If acceleration ~a~ is constant, ~v=u+at~. A change of sign of velocity means a reversal. Speed is ~|v|~.",
  ["From left to right","Take right as positive. A cart starts at ~-7\\,\\mathrm{m\\,s^{-1}}~ with constant acceleration ~3\\,\\mathrm{m\\,s^{-2}}~. After 4 s, ~v=-7+3(4)=5\\,\\mathrm{m\\,s^{-1}}~. It passed through rest at ~t=\\frac73\\,\\mathrm s~."]);
ask("Read the final velocity","Starting at 4 m/s a trolley accelerates uniformly at ~2\\,\\mathrm{m\\,s^{-2}}~ for 3 s. Find its final velocity in m/s.",
  velocity,start(6,0,0),10,"Add the change in velocity to the initial reading.",
  "In 3 s the change is ~at=2(3)=6\\,\\mathrm{m\\,s^{-1}}~.",
  "The final velocity is ~4+6=10\\,\\mathrm{m\\,s^{-1}}~.");
ask("Recover a starting value","A cart has velocity 5 m/s after 4 s of constant acceleration ~-3\\,\\mathrm{m\\,s^{-2}}~. Find its initial velocity in m/s.",
  velocity,start(4,0,1),17,"Rearrange for the initial velocity.",
  "The negative change is ~-3(4)=-12\\,\\mathrm{m\\,s^{-1}}~.",
  "From ~5=u-12~, the initial velocity is ~17\\,\\mathrm{m\\,s^{-1}}~.");
ask("Stop before turning","Take right as positive. A bead starts at ~-4~ m/s with uniform acceleration ~2\\,\\mathrm{m\\,s^{-2}}~. Give the time in seconds when it stops momentarily, then its velocity in m/s at 5 s.",
  velocity,start(4,1,0),[2,6],"Write velocity as a function of time.",
  "Set ~-4+2t=0~ to find ~t=2\\,\\mathrm s~.",
  "At 5 s the velocity is ~-4+2(5)=6\\,\\mathrm{m\\,s^{-1}}~ to the right.","ordered");
ask("Recognise an increase in speed","A particle has negative velocity and constant negative acceleration. Which description fits while both signs persist?",
  velocity,start(7,1,1),"Speed rises as velocity falls","Read the distance of the velocity graph from zero.",
  "A negative gradient makes the negative velocity more negative.",
  "Its magnitude increases. For example, going from ~-4~ to ~-6~ m/s increases speed by 2 m/s.",
  ["Speed falls as velocity falls","Speed stays constant","Speed rises as velocity falls","Speed and velocity both rise"]);
ask("Use the elapsed time","At clock times 2 s and 8 s a particle has velocities 7 m/s and ~-5~ m/s respectively. Find its constant signed acceleration in metres per second squared.",
  velocity,start(12,0,1),-2,"The interval begins at 2 s.",
  "Subtract velocities in the same order as clock readings. The change is ~-5-7=-12~ m/s.",
  "Divide by ~8-2=6~ seconds to get ~a=-2\\,\\mathrm{m\\,s^{-2}}~.");

section("Measure displacement in the chosen direction",undefined,10,[6,7,9,10],
  "The signed area under a straight velocity graph gives displacement ~s=\\frac{u+v}{2}t~. Replace one endpoint using ~v=u+at~ to obtain ~s=ut+\\frac12at^2~ or ~s=vt-\\frac12at^2~. These formulae require constant acceleration. To find distance, split at any reversal.",
  ["Finish with a known velocity","A runner accelerates uniformly at ~1.5\\,\\mathrm{m\\,s^{-2}}~ for 4 s, finishing at 9 m/s. The displacement is ~9(4)-\\frac12(1.5)(4^2)=24\\,\\mathrm m~. Check with the initial speed of 3 m/s and mean speed of 6 m/s."]);
ask("Separate the two contributions","A slider starts at 4 m/s with constant acceleration ~2\\,\\mathrm{m\\,s^{-2}}~. Find its displacement after 5 s in metres.",
  displace,start(10,0,0),45,"Compare the solid curve with the dashed line.",
  "At its initial velocity alone it would move ~4(5)=20\\,\\mathrm m~.",
  "Acceleration adds ~\\frac12(2)(5^2)=25\\,\\mathrm m~, giving ~45\\,\\mathrm m~.");
ask("Scale the time from rest","An object starts from rest under constant acceleration and travels 6 m in the first 2 s. How many metres does it travel in the next 2 s?",
  displace,start(8,1,0),18,"Find the total at 4 s before subtracting.",
  "From rest, displacement is proportional to ~t^2~. Doubling time gives ~4(6)=24\\,\\mathrm m~ in total.",
  "The second interval contributes ~24-6=18\\,\\mathrm m~.");
ask("Use two negative velocities","A carriage changes velocity uniformly from ~-12~ to ~-3~ m/s over 8 s. Find its signed displacement in metres.",
  displace,start(6,1,1),-60,"Use the mean of the signed endpoint velocities.",
  "The mean velocity is ~\\frac{-12-3}{2}=-7.5\\,\\mathrm{m\\,s^{-1}}~.",
  "The displacement is ~-7.5(8)=-60\\,\\mathrm m~.");
ask("Work backwards from the finish","At the end of 6 s of constant acceleration ~-2\\,\\mathrm{m\\,s^{-2}}~ a cart has velocity 3 m/s. Find its displacement in metres during these 6 s.",
  displace,start(12,0,1),54,"Use the form containing final velocity and time.",
  "Substitute into ~s=vt-\\frac12at^2~. The acceleration term is subtracted.",
  "This gives ~s=3(6)-\\frac12(-2)(6^2)=54\\,\\mathrm m~.");
ask("Return to the start","A bead has initial velocity 4 m/s and constant acceleration ~-2\\,\\mathrm{m\\,s^{-2}}~. Give its displacement and then its distance travelled in metres over the first 4 s.",
  displace,start(8,0,1),[0,8],"Find where the velocity reaches zero.",
  "The velocity vanishes at 2 s. With ~s=4t-t^2~, the bead reaches ~s=4\\,\\mathrm m~ and then ~s=0~ at 4 s.",
  "The displacement is zero. The distance includes both legs, ~4+4=8\\,\\mathrm m~.","ordered");

section("Eliminate time and check the sign",undefined,11,[11,12,14,15],
  "For constant acceleration, multiplying ~2s=(u+v)t~ by ~a~ gives ~2as=(u+v)(v-u)~. Thus ~v^2=u^2+2as~. It determines the speed when time is unknown. Use the direction of motion to decide the sign of velocity. A braking model normally ends at rest.",
  ["Plan a safe stopping point","A cart rolls at 10 m/s and brakes uniformly at ~4\\,\\mathrm{m\\,s^{-2}}~. Take forward as positive. At rest ~0=100-8s~, so the cart needs ~12.5\\,\\mathrm m~ after the brakes engage."]);
ask("Find a stopping distance","A trolley travelling at 12 m/s slows uniformly at ~3\\,\\mathrm{m\\,s^{-2}}~ until it stops. How many metres does it travel while braking?",
  brake,start(12,0,0),24,"The final velocity is zero.",
  "Take forward as positive. Then ~0=12^2+2(-3)s~.",
  "Solving ~6s=144~ gives ~s=24\\,\\mathrm m~.");
ask("Read a speed before stopping","A vehicle slows uniformly at ~6\\,\\mathrm{m\\,s^{-2}}~ from 18 m/s. Find its speed in m/s after travelling 15 m, before stopping.",
  brake,start(4,1,1),12,"The braking acceleration is negative in the forward direction.",
  "The squared speed is ~18^2-2(6)(15)=144~.",
  "Speed is non-negative, giving ~12\\,\\mathrm{m\\,s^{-1}}~.");
ask("Design the braking rate","A vehicle slows uniformly from 22 to 12 m/s over 68 m on a straight road. Find its signed acceleration in metres per second squared, taking forward as positive.",
  brake,start(7,1,0),"-5/2","Subtract the squares of the speeds.",
  "Use ~12^2-22^2=2a(68)~.",
  "Then ~a=\\frac{-340}{136}=-\\frac52\\,\\mathrm{m\\,s^{-2}}~.");
ask("Compare stopping distances","Two carts brake at the same constant rate from 12 m/s and 18 m/s. Find the stopping distance of the faster cart divided by that of the slower cart.",
  brake,start(12,1,0),"9/4","Let the common positive braking rate be b.",
  "At rest, ~s=\\frac{u^2}{2b}~. The common denominator cancels in the ratio.",
  "The ratio is ~\\left(\\frac{18}{12}\\right)^2=\\frac94~.");
ask("Choose the returning branch","A bead starts at the origin at 10 m/s with constant acceleration ~-2\\,\\mathrm{m\\,s^{-2}}~. Find its signed velocity in m/s when it passes the 16 m mark on its return.",
  brake,start(10,0,1),-6,"The equation for the square cannot distinguish the two crossings.",
  "At displacement 16 m, ~v^2=100-4(16)=36~. The turn occurs at 25 m.",
  "On the way back, velocity is negative, so ~v=-6\\,\\mathrm{m\\,s^{-1}}~.");

section("Turn the axis upright",undefined,10,[16,18,19],
  "In free vertical motion neglect air resistance and take ~g=10\\,\\mathrm{m\\,s^{-2}}~ throughout this lesson. With upward positive, acceleration is ~-g~ on the way up, at the top and on the way down. If the launch height is ~h_0~, height is ~h=h_0+ut-5t^2~.",
  ["Choose the positive direction","A ball is thrown upwards at 16 m/s. Taking down as positive gives ~u=-16~ and ~a=10~ in SI units. At the top, ~0=-16+10t~, so ~t=1.6\\,\\mathrm s~. The displacement is ~-16(1.6)+5(1.6)^2=-12.8\\,\\mathrm m~, a rise of 12.8 m."]);
ask("Find the highest point","A ball rises from ground level with initial speed 20 m/s under gravity alone. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Give time to the peak in seconds and maximum height in metres.",
  flight,start(6,0,0),[2,20],"Set upward velocity equal to zero.",
  "At the peak, ~20-10t=0~, so ~t=2\\,\\mathrm s~.",
  "The height is ~20(2)-5(2^2)=20\\,\\mathrm m~.","ordered");
ask("Look at the peak","A ball thrown vertically upwards moves under gravity alone. With upward positive and ~g=10\\,\\mathrm{m\\,s^{-2}}~, give its velocity in m/s and acceleration in metres per second squared at the highest point.",
  flight,start(6,1,0),[0,-10],"Which quantity is zero at an instant of rest?",
  "Velocity changes from positive to negative, passing through zero.",
  "Gravity continues to act downwards. The acceleration remains ~-10\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Reverse the axis","A ball is thrown up from the ground at 30 m/s. Take downward as positive and ~g=10\\,\\mathrm{m\\,s^{-2}}~. Under gravity alone, give displacement in metres and velocity in m/s at 4 s.",
  flight,start(8,1,1),[-40,10],"The upward launch has negative velocity on this axis.",
  "With ~u=-30~ and ~a=10~, displacement is ~-30(4)+5(4^2)=-40\\,\\mathrm m~.",
  "Velocity is ~-30+10(4)=10\\,\\mathrm{m\\,s^{-1}}~. The ball is above its start and falling.","ordered");
ask("Travel beyond the turn","A ball is thrown upwards from ground level at 20 m/s under gravity alone. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, find its total distance in metres in 3 s.",
  flight,start(9,0,0),25,"Add the rise and the subsequent fall.",
  "At 2 s the ball is at its peak of 20 m. At 3 s its height is ~20(3)-5(3^2)=15\\,\\mathrm m~.",
  "The ball travels ~20+(20-15)=25\\,\\mathrm m~.");
ask("Drop from a tower","A stone starts from rest 45 m above the ground and falls freely. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Give time to impact in seconds and impact speed in m/s.",
  flight,start(12,1,1),[3,30],"Choose downwards as positive.",
  "The fall satisfies ~45=5t^2~. The positive root gives ~t=3\\,\\mathrm s~.",
  "The speed on arrival is ~10(3)=30\\,\\mathrm{m\\,s^{-1}}~.","ordered");

section("Test each time against the flight",undefined,12,[21,22,24,26],
  "Draw the height curve from release to first contact with the ground. A horizontal line may cut the curve twice, touch it once or miss it. Solve for the times, then test each one against the physical interval and any direction given. Use gravity alone with ~g=10\\,\\mathrm{m\\,s^{-2}}~.",
  ["Two roots, one future event","A ball leaves a ledge 15 m above ground at 10 m/s upwards. At impact ~15+10t-5t^2=0~, so ~(t-3)(t+1)=0~. The root ~-1~ s is before release. The ball hits the ground at 3 s with upward velocity ~10-10(3)=-20\\,\\mathrm{m\\,s^{-1}}~."]);
ask("Find both crossings","A ball is thrown vertically up from ground level at 30 m/s under gravity alone. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. At which two times in seconds is it 25 m above ground?",
  times,start(2,0,0),[1,5],"Set height equal to 25 m.",
  "Rearrange ~30t-5t^2=25~ to get ~t^2-6t+5=0~.",
  "From ~(t-1)(t-5)=0~, the times are 1 s and 5 s. Both lie within the 6 s flight.");
ask("Start on a platform","From 35 m above ground a ball is thrown vertically up at 30 m/s. Use gravity alone with ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the time in seconds from release to the ground.",
  times,start(12,1,1),7,"Ground level means a displacement of minus 35 m.",
  "The ground equation ~35+30t-5t^2=0~ reduces to ~(t-7)(t+1)=0~.",
  "Reject ~t=-1~ s because the ball has not been released then. The flight lasts 7 s.");
ask("Measure time above a line","The height of a ball in metres is ~h=24t-5t^2~ from release at ~t=0~ until landing. For how many seconds is it higher than 16 m?",
  times,start(6,0,0),"16/5","Find the two boundary times and subtract.",
  "At the boundary, ~5t^2-24t+16=(5t-4)(t-4)=0~. The times are ~\\frac45~ s and 4 s.",
  "The parabola opens downwards, so the time above 16 m is ~4-\\frac45=\\frac{16}{5}\\,\\mathrm s~.");
ask("Use the direction as evidence","A ball has height ~h=30t-5t^2~ metres during its flight, with time in seconds. Find when it passes 25 m going down, then its signed velocity in m/s, positive upwards.",
  times,start(10,0,0),[5,-20],"Use the sign of velocity at each possible time.",
  "At 25 m the times satisfy ~(t-1)(t-5)=0~. With ~v=30-10t~, the earlier velocity is positive.",
  "On descent ~t=5\\,\\mathrm s~ and ~v=30-50=-20\\,\\mathrm{m\\,s^{-1}}~.","ordered");
ask("Count distinct times","A ball follows ~h=35+30t-5t^2~ metres from launch to first landing. At how many distinct times during this flight is the height exactly 80 m?",
  times,start(5,1,0),1,"Complete the square to find the highest point.",
  "Rewrite the height as ~h=80-5(t-3)^2~.",
  "At 80 m the squared term must be zero. The repeated root ~t=3~ gives one instant.");
ask("Recover the launch speed","At 2 s and 6 s after vertical launch a ball is at the same height above its starting point. Take gravity alone with ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find its launch speed in m/s.",
  times,start(6,0,0),40,"Compare the two displacements using the unknown initial speed.",
  "The two displacements satisfy ~2u-20=6u-180~.",
  "Hence ~4u=160~ and ~u=40\\,\\mathrm{m\\,s^{-1}}~. The peak is halfway between the crossings at 4 s.");
ask("Check for an unreachable target","A ball has height ~h=12+20t-5t^2~ metres for time ~t~ seconds from release to landing. How many metres short of 40 m is its maximum height?",
  times,start(6,1,0),8,"Find the vertex of the height curve.",
  "The velocity ~20-10t~ vanishes at 2 s. The height there is ~12+40-20=32\\,\\mathrm m~.",
  "The target is ~40-32=8\\,\\mathrm m~ above the peak, so there is no crossing.");

section("Exit check · justify your model",undefined,7,[28,29,30],
  "Mark the start and end of the interval. List the signed data with units, choose a formula that uses them, then check direction and time. A stop, a bounce or a change of acceleration can end the model.",
  ["Check whether the model still applies","A train brakes from 14 m/s at a constant rate of ~2\\,\\mathrm{m\\,s^{-2}}~ until it stops and remains at rest. It stops after 7 s, having travelled ~\\frac12(14)(7)=49\\,\\mathrm m~. At 9 s it is still there. Extending the braking formula would incorrectly predict a reversal."]);
ask("Exit · infer the acceleration","A sled moves with constant acceleration. In 4 s its displacement is 32 m and its final velocity is 5 m/s. Give its initial velocity in m/s, then its signed acceleration in metres per second squared.",
  displace,start(8,0,1),[11,"-3/2"],"Use the mean velocity to find the missing endpoint.",
  "The average velocity is ~32/4=8~ m/s. Thus ~u+5=16~, giving ~u=11~ m/s.",
  "Now ~a=\\frac{5-11}{4}=-\\frac32\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Exit · stop or cross","A cart moving at 16 m/s brakes uniformly at ~4\\,\\mathrm{m\\,s^{-2}}~ until rest. A line is 30 m ahead when braking begins. Find its speed in m/s at the line and then the remaining braking distance in metres.",
  brake,start(9,1,0),[4,2],"Check that the stopping distance exceeds 30 m.",
  "The stopping distance is ~\\frac{16^2}{8}=32\\,\\mathrm m~. At the line, ~v^2=256-8(30)=16~.",
  "The cart crosses at 4 m/s with ~32-30=2\\,\\mathrm m~ left to travel.","ordered");
ask("Exit · land below the launch","A ball is thrown upwards at 15 m/s from a balcony 20 m above ground. Take gravity alone with ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the flight time in seconds and then the impact speed in m/s.",
  times,start(12,1,1),[4,25],"Use the displacement from the balcony at landing.",
  "Ground level gives ~20+15t-5t^2=0~, hence ~(t-4)(t+1)=0~. Only 4 s is after release.",
  "The upward velocity is ~15-10(4)=-25~ m/s, so the impact speed is 25 m/s.","ordered");

export const m1ConstantAccelerationDeck=assemble(advancedLessons.find(l=>l.id==="m1ConstantAcceleration")!,groups,cards,{model:flight,seed:start(4,1,0)},{
  hook:"A ball passes the same window twice. Can its velocity be different each time even though the acceleration stays the same?",
  objective:"Select a constant acceleration equation, track signs and interpret the roots of a height equation.",
  success:"I can justify a direction, check whether a result belongs to the journey and explain why acceleration continues at the peak.",
  codes:"9709 Mechanics · 4.2 Kinematics · Constant acceleration",
  homework:"A tram slows uniformly from 19 to 7 m/s in 6 s. Find acceleration and displacement. A cart brakes from 15 m/s at a constant rate of 2.5 metres per second squared. Find the stopping distance. A ball is thrown vertically up at 20 m/s from 25 m above ground under gravity alone. Use g of 10 metres per second squared to find flight time and impact speed.",
  examples,notes:[
    ["Velocity","Use ~v=u+at~ for constant acceleration."],
    ["Displacement","Use ~s=ut+\\frac12at^2~ or ~s=\\frac12(u+v)t~."],
    ["Time unknown","Use ~v^2=u^2+2as~ and determine the direction."],
    ["Peak","Velocity is zero while gravity acts downwards."],
    ["Times","Keep only roots within the stated motion."]
  ]
});
