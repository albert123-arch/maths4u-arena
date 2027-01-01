import {advancedLessons} from "./public-advanced-lessons";
import type {FMLinearDragModel} from "./public-fm-linear-resistance-and-stopping-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMLinearDragModel>();
const a="fmLinearDragCoast",b="fmLinearDragDrive",c="fmLinearDragRise",d="fmLinearDragBrake",e="fmLinearDragCut";
const start=(...v:number[])=>[...v,0];

section("Coast under linear resistance",undefined,10,[1,2,4],
  "A body of mass m moves along a line under the signed force ~-kv~, with ~k>0~. For initial velocity ~u>0~, separate ~m\\,dv/dt=-kv~ to obtain ~\\ln(v/u)=-kt/m~. Thus ~v=ue^{-kt/m}~ and the displacement from launch is ~s=(mu/k)(1-e^{-kt/m})~. Speed approaches zero and travel approaches a finite limit.",
  ["Half the speed, half the distance left","A 2 kg trolley starts at 8 m/s with ~k=1~ kg/s. Its velocity is ~8e^{-t/2}~. At ~t=2\\ln2~ s it has slowed to 4 m/s and travelled ~16(1-1/2)=8~ m. The remaining limiting travel is also 8 m. No finite time gives exactly zero velocity."]);
ask("Interpret a coefficient","A particle experiences resistance of magnitude k times speed. Which units are appropriate for k when force is in N and speed in m/s?",
  a,start(0,0,0),"kg/s","Divide force units by speed units.",
  "A newton is a kilogram metre per second squared.",
  "Dividing by metres per second leaves kilograms per second.",["kg m/s","kg/s","kg/s²"]);
ask("Find a time constant","A 2 kg trolley experiences resistance ~-v~ N. Find its time constant ~m/k~ in s.",
  a,start(4,0,0),2,"Compare the equation with ~dv/dt=-v/\\tau~.",
  "From ~2\\,dv/dt=-v~ we have ~dv/dt=-v/2~.",
  "Thus ~\\tau=2~ s.");
ask("First half-life","A 2 kg particle starts at 12 m/s with resistance ~-2v~ N. Give its speed in m/s and displacement in m by time ~\\ln2~ s.",
  a,start(8,1,1),[6,6],"The decay factor is one half at this time.",
  "Velocity is ~12e^{-t}~, giving 6 m/s.",
  "Displacement is ~12(1-e^{-t})=6~ m.","ordered");
ask("Recover speed from travel","A 2 kg slider starts at 8 m/s under resistance ~-v~ N. What is its speed in m/s after travelling 12 m?",
  a,start(12,0,0),2,"Eliminate the exponential or use a spatial equation.",
  "Since ~s=2(8-v)~, the measured distance gives ~12=16-2v~.",
  "The positive velocity is 2 m/s, consistent with the 16 m limiting distance.");
ask("Infer the resistance","A 2 kg mass begins at 12 m/s and coasts with force ~-kv~. Its limiting travel is 24 m. Find k in kg/s.",
  a,start(16,1,0),1,"Take the infinite-time limit of displacement.",
  "The limit is ~mu/k=24/k~.",
  "Equating to 24 gives ~k=1~ kg/s.");

section("Approach steady velocity from either side",undefined,10,[6,7,9,10],
  "With a constant drive D and resistance ~-kv~, the equation is ~m\\,dv/dt=D-kv~. The steady solution is ~V=D/k~. Subtract V before separating to get ~v=V+(u-V)e^{-kt/m}~. This retains the sign of the initial difference. If ~u=V~, velocity stays constant from the start.",
  ["Two vehicles, one drive","With ~m=2~, ~D=12~ and ~k=2~, both vehicles tend to 6 m/s. Starting at 2 gives ~v=6-4e^{-t}~. Starting at 10 gives ~v=6+4e^{-t}~. At ~t=\\ln2~ the velocities are 4 and 8 m/s. Neither trajectory crosses the steady value."]);
ask("Identify balance","A cart has a steady drive of 12 N and resistance ~2v~ N while travelling right. Find its terminal speed in m/s.",
  b,start(0,0,0),6,"Set the signed resultant to zero.",
  "The balance equation is ~12-2V=0~.",
  "This gives ~V=6~ m/s.");
ask("Above the limiting speed","A 2 kg cart starts at 10 m/s with force ~12-2v~ N. Find its initial acceleration in metres per second squared, right positive.",
  b,start(3,1,0),-4,"A positive drive can coexist with negative acceleration.",
  "The initial force is ~12-20=-8~ N.",
  "Dividing by 2 kg gives ~-4~.");
ask("Double the mass","A 4 kg cart starts at 2 m/s under ~12-2v~ N. Find the time constant in s and terminal velocity in m/s.",
  b,start(8,0,1),[2,6],"Use the coefficient of v and the constant drive separately.",
  "The time constant is ~m/k=4/2=2~ s.",
  "The steady velocity is ~D/k=12/2=6~ m/s.","ordered");
ask("A prescribed velocity","A 4 kg cart starts at 10 m/s under force ~12-2v~. It first reaches 7 m/s at time ~q\\ln2~ s. Find q.",
  b,start(10,1,1),4,"The difference from 6 m/s must fall from 4 to 1.",
  "From ~7=6+4e^{-t/2}~, the exponential factor is ~1/4~.",
  "Hence ~t=2\\ln4=4\\ln2~ s and ~q=4~.");
ask("Distance above a reference","A 2 kg particle starts at 2 m/s under force ~12-2v~ N. Write its displacement at ~t=\\ln2~ as ~6\\ln2+C~ metres. Find C.",
  b,start(16,0,0),-2,"Integrate the transient part of velocity.",
  "Velocity is ~6-4e^{-t}~, giving displacement ~6t-4(1-e^{-t})~.",
  "At ~\\ln2~ the correction is ~-4(1-1/2)=-2~ m.");

section("Reverse direction under gravity",undefined,11,[11,12,14,15],
  "Take upward velocity as positive. With linear air resistance the signed equation is ~m\\,dv/dt=-mg-kv~. It applies in both directions because the term ~-kv~ changes sign with v. At the top velocity is zero, drag vanishes and acceleration is ~-g~. Use ~g=10~ metres per second squared in this section.",
  ["A launch with a finite top","For a 2 kg ball launched upwards at 10 m/s with ~k=2~, velocity satisfies ~dv/dt=-10-v~. Hence ~v=20e^{-t}-10~. The top occurs at ~t=\\ln2~ and height gain is ~20(1-e^{-t})-10t=10-10\\ln2~ m there. The same formula predicts negative velocity on descent."]);
ask("Choose a signed equation","A 2 kg body moves vertically with weight 20 N and resistance coefficient 1 kg/s. Up is positive. Which signed resultant applies during both ascent and descent?",
  c,start(0,0,0),"~-20-v~","Substitute a negative velocity and check the resistance direction.",
  "Gravity always contributes −20 N. Linear resistance opposes motion.",
  "Thus ~F=-20-v~, giving upward drag during descent.",["~-20-v~","~-20+v~","~20-v~"]);
ask("Initial downward resultant","A 2 kg ball is launched at 20 m/s upwards with drag coefficient 2 kg/s. Find the initial resultant in N and acceleration in metres per second squared, taking up positive.",
  c,start(4,1,1),[-60,-30],"Weight and drag initially both point down.",
  "The resultant is ~-20-2(20)=-60~ N.",
  "Dividing by 2 kg gives ~-30~.","ordered");
ask("Time to the top","A 2 kg ball is launched vertically upwards at 20 m/s with resistance ~-2v~ N. Write the time to the top as ~\\ln q~ s. Find q.",
  c,start(8,1,1),3,"Solve the signed velocity equation.",
  "The solution of ~dv/dt=-10-v~ is ~v=30e^{-t}-10~.",
  "At the top ~e^{-t}=1/3~, so ~q=3~.");
ask("Maximum height in exact form","A ball has upward velocity ~v=20e^{-t}-10~. Write the height gained before the top as ~A+B\\ln2~ metres. Give A and B.",
  c,start(10,0,1),[10,-10],"Find the first velocity zero before integrating.",
  "The zero occurs at ~\\ln2~ s. The gain is ~[20(1-e^{-t})-10t]_0^{\\ln2}~.",
  "It equals ~10-10\\ln2~ m, giving 10 and −10.","ordered");
ask("A downward reading","A ball has upward velocity ~20e^{-t}-10~. Find its signed velocity in m/s at ~t=\\ln4~ and its limiting signed velocity in m/s.",
  c,start(16,0,1),[-5,-10],"The exponential factor at this time is one quarter.",
  "The reading is ~20/4-10=-5~ m/s.",
  "As the exponential vanishes, the limiting velocity is −10 m/s.","ordered");

section("Stop in finite time",undefined,10,[16,17,19],
  "On a horizontal track with forward speed v, let sliding friction have constant magnitude C and linear resistance have magnitude ~kv~. For the forward leg, ~m\\,dv/dt=-C-kv~. This gives ~v=(u+C/k)e^{-kt/m}-C/k~. The first stop occurs at ~t_s=(m/k)\\ln(1+ku/C)~. At rest reassess friction before continuing.",
  ["A brake test","A 2 kg cart at 6 m/s experiences 6 N sliding friction plus resistance ~v~ N. Then ~v=12e^{-t/2}-6~ and ~t_s=2\\ln2~ s. Integrating gives distance ~24(1-e^{-t_s/2})-6t_s=12-12\\ln2~ m. After stopping with no drive, it stays at rest. The old equation would incorrectly make it reverse."]);
ask("A finite-time mechanism","Which feature allows a cart under resistance ~C+kv~ for positive velocity to stop in finite time when ~C>0~?",
  d,start(0,0,0),"A nonzero opposing force remains as speed falls towards zero","Consider the one-sided limit of the resultant while moving.",
  "As speed decreases, the linear contribution vanishes. The constant friction is still present until the stop.",
  "The deceleration magnitude therefore tends to ~C/m>0~ as the cart approaches rest.",["The linear term grows without bound near zero","The cart’s mass tends to zero","A nonzero opposing force remains as speed falls towards zero"]);
ask("Solve for stopping time","A 2 kg cart starts at 6 m/s with forward-leg equation ~2\\,dv/dt=-6-2v~. Its stop time is ~\\ln q~ s. Find q.",
  d,start(4,0,1),3,"Shift velocity by 3.",
  "Solving gives ~v+3=9e^{-t}~. At the stop ~3=9e^{-t}~.",
  "Hence ~t=\\ln3~ and ~q=3~.");
ask("Compare the faster trial","The same forward equation ~2\\,dv/dt=-6-2v~ applies to a 2 kg cart starting at 12 m/s. Give its velocity in m/s at ~t=\\ln3~ and the value of q for stopping time ~\\ln q~.",
  d,start(8,1,1),[2,5],"Begin with the new initial value for ~v+3~.",
  "The velocity is ~15e^{-t}-3~, giving ~15/3-3=2~ m/s.",
  "Zero velocity requires ~e^{-t}=1/5~, so ~q=5~.","ordered");
ask("Stopping distance coefficients","A cart moves with ~v=15e^{-t}-3~ until it stops. Its stopping distance is ~A+B\\ln5~ m. Give A and B.",
  d,start(12,1,1),[12,-3],"Stop at ~t=\\ln5~.",
  "The displacement is ~15(1-e^{-t})-3t~.",
  "At the stop this equals ~15(1-1/5)-3\\ln5=12-3\\ln5~ m.","ordered");
ask("Just before rest","A 2 kg cart experiences constant friction 6 N and linear drag of magnitude v N while sliding right. Find the limiting signed acceleration in metres per second squared just before stopping, right positive.",
  d,start(16,0,0),-3,"Take the limit from positive velocities.",
  "The forward acceleration is ~(-6-v)/2~.",
  "As v tends to zero from above, this tends to −3. Once the cart rests the sliding law ends.");

section("Change the drive at a known instant",undefined,12,[21,22,24,26],
  "A finite change of force leaves position and velocity continuous. For a switch at time T, first find ~x(T)~ and ~v(T)~. When the drive is removed, use elapsed time ~s=t-T~ and initial velocity ~v(T)~ for the coast. Add the limiting distance of the coast to the distance already travelled.",
  ["A timed motor","A 2 kg cart starts from rest under ~12-2v~ N until ~T=\\ln2~ s. Then ~v(T)=6(1-1/2)=3~ m/s and ~x(T)=6\\ln2-3~ m. Afterwards ~v=3e^{-s}~, adding a limiting 3 m. The overall limiting displacement is ~6\\ln2~ m. The cart never attains it in finite time."]);
ask("Data at the switch","A 2 kg cart starts from rest with drive 12 N and resistance coefficient 1 kg/s. The drive is removed at ~2\\ln2~ s. Find the speed in m/s at removal.",
  e,start(0,0,0),6,"The first phase obeys ~dv/dt=6-v/2~.",
  "From rest ~v=12(1-e^{-t/2})~.",
  "At the switch this gives ~12(1-1/2)=6~ m/s.");
ask("A stronger motor","A 2 kg cart starts from rest with force ~16-2v~ until ~t=\\ln2~. Find its speed at that instant and its steady speed if the drive were kept on, both in m/s.",
  e,start(4,1,1),[4,8],"Start from the steady velocity.",
  "The steady speed is 8 m/s. The transient solution is ~v=8(1-e^{-t})~.",
  "At ~\\ln2~ the speed is 4 m/s. With continued drive it would approach 8 m/s.","ordered");
ask("Acceleration across the switch","A 2 kg cart has velocity 4 m/s just as a 16 N drive is removed. Resistance is ~-2v~ N throughout. Give acceleration just before and just after, in metres per second squared.",
  e,start(8,1,1),[4,-4],"Keep velocity fixed for both instantaneous force readings.",
  "Immediately before switch-off ~a=(16-8)/2=4~.",
  "Immediately after, ~a=-8/2=-4~. There is no impulse.","ordered");
ask("Restart the clock","At global time ~\\ln2~ s a cart enters a coast at 3 m/s with ~dv/dt=-v~. Find its speed at global time ~\\ln4~ s in m/s.",
  e,start(10,0,1),"3/2","Use elapsed time since the switch.",
  "The coast has lasted ~\\ln4-\\ln2=\\ln2~ s.",
  "Therefore ~v=3e^{-\\ln2}=1.5~ m/s.");
ask("Additional limiting distance","A 2 kg cart enters a coast at 8 m/s under resistance ~-v~ N. How many more metres does it cover in the infinite-time limit?",
  e,start(12,1,0),16,"The time constant of the coast is 2 s.",
  "In local time s the speed is ~8e^{-s/2}~.",
  "Integrating over the full coast gives ~8(2)=16~ m.");
ask("Total limiting displacement","A 2 kg cart starts from rest under ~16-2v~ for ~\\ln2~ s, then coasts under ~-2v~. Write the full limiting displacement as ~q\\ln2~ m. Find q.",
  e,start(14,1,1),8,"Add the driven and coasting contributions.",
  "By switch-off the cart has travelled ~8\\ln2-4~ m and reached 4 m/s.",
  "The coast contributes a further limiting 4 m. Thus ~q=8~.");
ask("A distant detector","A cart starts at zero and its position increases towards ~8\\ln2~ m without attaining it. How many times does it cross a detector at 6 m?",
  e,start(16,1,1),0,"Compare the detector with the limiting position.",
  "Since ~\\ln2<0.75~, the limiting displacement is strictly less than 6 m.",
  "It never reaches the detector.");

section("Exit check",undefined,7,[28,29,30],
  "Before reporting a stop, identify the force law at zero velocity. Pure linear drag can give a finite limiting displacement without a finite stopping time. A nonzero constant opposing force may end a moving phase at a finite time. A sustained external force such as weight can carry a particle through zero velocity into a reversal.",
  ["Classify the first zero","Compare three 1 kg bodies starting at 4 m/s. Under ~-v~ the velocity is ~4e^{-t}~ and stays positive. With an additional 2 N sliding friction it becomes ~6e^{-t}-2~ until ~t=\\ln3~, then remains zero. If the 2 N instead comes from a fixed leftward drive, the same zero is followed by a reversal towards velocity −2 m/s."]);
ask("Exit · a finite reading","A 2 kg mass begins at 8 m/s and experiences only ~-v~ N. Find its speed and displacement at ~t=2\\ln4~ s, in m/s and m respectively.",
  a,start(8,0,0),[2,12],"Substitute into both exponential expressions.",
  "The velocity is ~8e^{-t/2}=8/4=2~ m/s.",
  "The displacement is ~16(1-1/4)=12~ m.","ordered");
ask("Exit · approach from above","A 4 kg particle starts at 10 m/s under force ~12-2v~ N. Find the signed acceleration in metres per second squared at velocity 7 m/s.",
  b,start(12,1,1),"-1/2","Evaluate the force at that speed.",
  "The resultant is ~12-2(7)=-2~ N.",
  "Divide by 4 kg to get ~-1/2~.");
ask("Exit · when the model ends","A cart on a horizontal track stops under sliding friction plus linear drag. The drive is off and no other horizontal forces act. Find its actual acceleration in metres per second squared after it has settled.",
  d,start(16,0,0),0,"Reassess the forces at rest.",
  "Drag is zero and the contact needs no static friction because there is no horizontal drive.",
  "The actual resultant and acceleration are both zero.");

export const fmLinearDragDeck=assemble(advancedLessons.find(l=>l.id==="fmLinearDrag")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A vehicle’s limiting distance is finite. Does that tell us when it stops?",
  objective:"Solve linear resistance equations and distinguish a finite stop, a reversal and an asymptotic approach.",
  success:"I can restart a velocity equation with the correct switch data and justify what happens at zero speed.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 3 kg trolley starts from rest with a 24 N drive and resistance 3v N. The drive is removed after ln 2 seconds. Find the displacement and velocity at switch-off. Calculate the full limiting distance if only linear resistance acts subsequently. Repeat the second phase with an additional 6 N of sliding friction and find its exact duration and distance.",
  examples,notes:[
    ["Linear drag","Use the signed law so resistance reverses with velocity."],
    ["Steady value","Subtract the constant solution before separating."],
    ["Half-life","A fixed fraction of the remaining gap decays in equal intervals."],
    ["Sliding friction","End the forward equation at its first zero."],
    ["Switch","Transfer position and velocity to a new local clock."]
  ]
});
