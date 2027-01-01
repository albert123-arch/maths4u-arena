import {advancedLessons} from "./public-advanced-lessons";
import type {FMPowerLimitsModel} from "./public-fm-terminal-speed-limiting-distance-and-power-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMPowerLimitsModel>();
const a="fmPowerLimitsSteady",b="fmPowerLimitsCoast",c="fmPowerLimitsFree",d="fmPowerLimitsLinear",e="fmPowerLimitsLoad";
const start=(...v:number[])=>[...v,0];

section("Can the velocity reach its balance value?",undefined,10,[1,2,4],
  "Use SI units. A 2 kg cart has drive 12 N and drag ~kv~ N for forward velocity v. From ~2\\,dv/dt=12-kv~, the balance speed is ~V=12/k~. Separate the equation for the signed gap to obtain ~v-V=(u-V)e^{-kt/2}~, where u is the starting speed. The exponential is always positive. Test ~u=V~ separately.",
  ["Watch the approach from above","Take ~k=2~ and ~u=9~. Initially ~a=-3~. The velocity is ~6+3e^{-t}~, so the speed gap halves at ~t=\\ln2~ s. At that instant the speed is 7.5 m/s. The speed decreases for every finite time, always remaining above 6 m/s."]);
ask("A steady tow","A 2 kg cart starts from rest. The drive is 12 N and resistance is ~2v~ N. Give the initial acceleration in metres per second squared and the limiting speed in m/s, in that order.",
  a,start(0,0,0),[6,6],"Evaluate the resultant at rest and then at balance.",
  "Initially ~a=(12-0)/2=6~.",
  "Balance requires ~12-2V=0~, giving ~V=6~ m/s.","ordered");
ask("Close half the gap","A cart starts from rest under ~2\\,dv/dt=12-2v~. Find its speed in m/s at ~t=\\ln2~ s.",
  a,start(4,0,0),3,"Look at the remaining fraction of the speed gap.",
  "The solution from rest is ~v=6(1-e^{-t})~.",
  "Here ~e^{-t}=1/2~, so the speed is 3 m/s.");
ask("Switch the resistance","A 2 kg cart starts at 9 m/s with drive 12 N and drag ~4v~ N. Find its speed in m/s after ~(\\ln2)/2~ s.",
  a,start(4,1,1),6,"Both the balance value and the time scale change.",
  "The solution is ~v=3+6e^{-2t}~.",
  "The exponential is one half. Thus ~v=3+3=6~ m/s.");
ask("Predict a crossing","For ~2\\,dv/dt=12-2v~ and ~v(0)=9~, which prediction follows from the equation?",
  a,start(8,1,0),"The speed stays above 6 m/s at every finite time","Solve for the signed gap.",
  "Here ~v-6=3e^{-t}>0~ for all finite t.",
  "The force tends to zero as the velocity approaches 6 m/s from above.",["The cart crosses 6 m/s after one second","The speed stays above 6 m/s at every finite time","The cart stops as the force tends to zero"]);
ask("Start in balance","A 2 kg cart starts at 3 m/s and obeys ~2\\,dv/dt=12-4v~. How far does it travel in 7 s, in metres?",
  a,start(16,0,1),21,"Check a constant solution before separating.",
  "At ~v=3~ the force is zero. Velocity stays at 3 m/s.",
  "The distance is ~3(7)=21~ m.");

section("Test time and distance separately",undefined,10,[6,7,9,10],
  "With resistance magnitude ~R(v)>0~ and no drive, integrate from starting speed u down to positive speed w. The time is ~m\\int_w^u 1/R(v)\\,dv~. The distance is ~m\\int_w^u v/R(v)\\,dv~. Let w decrease to zero. The time integral may diverge even if the distance integral has a finite limit.",
  ["Two carts with different brakes","With ~m=2~, ~u=4~ and ~R(v)=v~, the time to w is ~2\\ln(4/w)~ and the distance is ~2(4-w)~. So 8 m is approached forever. With ~R(v)=2\\sqrt v~, the time to rest is ~\\int_0^4 v^{-1/2}\\,dv=4~ s and the distance is ~\\int_0^4 \\sqrt v\\,dv=16/3~ m. End the second model at rest."]);
ask("A distance never reached","A 2 kg trolley at 4 m/s coasts against resistance ~v~ N. Determine the limiting distance in m.",
  b,start(0,0,0),8,"Integrate the distance element down to zero speed.",
  "Since ~mv/R(v)=2~, distance to speed w is ~2(4-w)~.",
  "As w tends to zero this approaches 8 m.");
ask("Coasting reserve","A 2 kg trolley started at 9 m/s under resistance ~v~ N. When its speed is 3 m/s, how much further can it travel in the limit, in metres?",
  b,start(4,1,0),6,"Start a fresh calculation at the current speed.",
  "The remaining distance to speed w is ~2(3-w)~.",
  "Its limiting value is 6 m, reached only as time tends to infinity.");
ask("Diagnose an asymptote","A cart moves with ~x=8(1-e^{-t/2})~ m for ~t\\geq0~. Which statement is correct?",
  b,start(8,0,0),"Its speed stays positive and its position stays below 8 m","Check both the derivative and the position gap.",
  "The speed is ~4e^{-t/2}~ and the gap is ~8e^{-t/2}~.",
  "Both are positive at every finite time.",["It reaches 8 m at time 8 s","It reaches zero speed after 2 s","Its speed stays positive and its position stays below 8 m"]);
ask("A brake that finishes","A 2 kg trolley starts at 9 m/s under resistance ~2\\sqrt v~ N. Find the first time of rest in s.",
  b,start(12,1,1),6,"Separate the equation until v reaches zero.",
  "From ~dv/dt=-\\sqrt v~ the stopping time is ~\\int_0^9 v^{-1/2}\\,dv~.",
  "The value is ~2\\sqrt9=6~ s.");
ask("Integrate to a finite stop","A trolley obeys ~dv/dt=-\\sqrt v~ from speed 9 m/s. Find its distance in m up to the first stop.",
  b,start(16,1,1),18,"Multiply the separated time element by v.",
  "The distance is ~\\int_0^9 v^{1/2}\\,dv~.",
  "The result is ~2(9^{3/2})/3=18~ m.");

section("Supply power instead of a fixed force",undefined,11,[11,12,14,15],
  "A motor delivers constant useful power P in the direction of positive motion. The driving force is ~P/v~. Start with ~u>0~ since the ideal force law is undefined at rest. With no resistance ~mv\\,dv/dt=P~, so ~v^2=u^2+2Pt/m~. Work done equals the increase in kinetic energy.",
  ["A distance without a time integral","Take ~m=2~, ~P=12~ and ~u=2~. After 1 s, ~v^2=4+12=16~, so ~v=4~ m/s. For distance, use ~dt=(mv/P)\\,dv~. Then ~x=m(v^3-u^3)/(3P)~, giving ~2(64-8)/36=28/9~ m. The driving force has fallen from 6 N to 3 N."]);
ask("Force from power","A motor delivers 12 W at speed 2 m/s. Find the driving force in N.",
  c,start(0,0,0),6,"Use useful power at the current speed.",
  "From ~P=Fv~, the force is ~P/v~.",
  "This gives ~12/2=6~ N.");
ask("One second of work","A 2 kg cart starts at 2 m/s. With no resistance it receives 12 W for 1 s. Give the energy gained in J and its final speed in m/s.",
  c,start(8,0,0),[12,4],"Add the work to the starting kinetic energy.",
  "Work is ~12(1)=12~ J. Initially kinetic energy is ~2(2^2)/2=4~ J.",
  "Thus ~v^2=4+12=16~ and the speed is 4 m/s.","ordered");
ask("Gain a prescribed speed","A 2 kg cart moving at 4 m/s receives 24 W without resistance. How many seconds are needed to reach 6 m/s?",
  c,start(8,1,1),"5/6","Divide the change of kinetic energy by power.",
  "Required work is ~2(36-16)/2=20~ J.",
  "Time is ~20/24=5/6~ s.");
ask("Distance under steady power","A 2 kg cart increases speed from 4 to 8 m/s under constant power 24 W alone. Find the distance travelled in m.",
  c,start(16,1,1),"112/9","Write the distance element in terms of velocity.",
  "Here ~dx=(2v^2/24)\\,dv~.",
  "Integrating gives ~(8^3-4^3)/36=112/9~ m.");
ask("At the starting line","Why is a separate launch rule needed to accelerate from rest with the ideal force ~P/v~ for fixed ~P>0~?",
  c,start(4,0,1),"The drive formula is undefined at zero speed","Check the denominator in the force law.",
  "Division by zero cannot give a finite starting force.",
  "A bounded drive model can supply the initial positive speed.",["The drive formula is undefined at zero speed","The motor has zero power at every speed","The acceleration is constant at every speed"]);

section("Use squared speed with linear drag",undefined,10,[16,17,19],
  "At positive speed solve ~m\\,dv/dt=P/v-kv~. Multiplication by v gives ~m\\,dw/dt=2(P-kw)~ for ~w=v^2~. The steady value is ~V^2=P/k~. Separating gives ~w=V^2+(u^2-V^2)e^{-2kt/m}~. Use the positive square root. Track the gap in squared speed, which differs from the gap in speed.",
  ["The midpoint trap","With ~P=16~, ~k=1~, ~m=2~ and ~u=2~, the squared speed is ~16-12e^{-t}~. At ~t=\\ln2~ s it equals 10, so ~v=\\sqrt{10}~ m/s. The arithmetic mean of 2 and 4 is 3 m/s and gives a different answer. At the event the net rate of energy gain is ~16-10=6~ W."]);
ask("Balance two powers","A machine supplies 16 W against resistance ~v~ N. Find its steady positive speed in m/s.",
  d,start(0,0,0),4,"Power lost to resistance equals resistance times speed.",
  "At balance ~16=V^2~.",
  "Taking the positive root gives 4 m/s.");
ask("Read the midpoint correctly","A 2 kg cart moves initially at 2 m/s. It receives 16 W against drag ~v~ N. Find the squared speed at ~t=\\ln2~ s.",
  d,start(4,0,0),10,"Halve the gap in squared speed.",
  "The gap starts at ~16-4=12~ and decays by ~e^{-t}~.",
  "The new gap is 6, so the squared speed is 10.");
ask("Approach from the fast side","A 2 kg kart at 8 m/s receives 36 W against resistance ~v~ N. Find its squared speed after ~\\ln2~ s.",
  d,start(4,1,1),50,"Set the initial squared speed to 64.",
  "The squared speed is ~36+(64-36)e^{-t}~.",
  "At the given time it equals ~36+14=50~.");
ask("Return excess energy","A 2 kg cart has squared speed 50 while its motor delivers 36 W against drag ~v~ N. Find the signed rate of change of kinetic energy in W.",
  d,start(8,1,1),-14,"Subtract the dissipated power.",
  "Drag dissipates ~v^2=50~ W.",
  "The net rate is ~36-50=-14~ W.");
ask("Time to a chosen level","A 2 kg cart at 8 m/s receives 16 W against resistance ~v~ N. Its squared speed falls to 28 at ~t=q\\ln2~ s. Find q.",
  d,start(8,1,0),2,"Solve for the fraction of the initial excess.",
  "The equation is ~28-16=(64-16)e^{-t}~.",
  "So ~e^{-t}=1/4~, giving ~t=2\\ln2~ s and ~q=2~.");

section("Work against a constant load",undefined,12,[21,22,24,26],
  "A motor supplies P watts against a fixed resistance R newtons. For ~v>0~, ~m\\,dv/dt=P/v-R~. Put ~V=P/R~. For ~u\\ne V~ integrate ~dt=(m/R)[V/(V-v)-1]\\,dv~. Thus ~t=(m/R)[u-v+V\\ln\\lvert (V-u)/(V-v)\\rvert]~ on the starting side of V. Distance follows from ~Pt-Rx=m(v^2-u^2)/2~.",
  ["Time and distance from the same event","Let ~m=2~, ~R=6~, ~P=24~ and ~u=2~. At 3 m/s the speed gap has halved. The elapsed time is ~(-1+4\\ln2)/3~ s. Work gives ~x=4t-(9-4)/6~, or ~(16/3)\\ln2-13/6~ m. The time grows without bound as the speed tends to 4 m/s."]);
ask("Load and motor","A 24 W motor acts against a fixed 6 N resistance on a 2 kg cart. Find its steady speed in m/s and the initial acceleration from 2 m/s in metres per second squared.",
  e,start(0,0,0),[4,3],"Compute the drive separately at balance and at launch.",
  "Balance gives ~V=24/6=4~ m/s.",
  "Initially ~a=(24/2-6)/2=3~.","ordered");
ask("Coefficient of the event time","A 2 kg cart moves from 2 to 3 m/s under 24 W against 6 N. Its travel time is ~q\\ln2-1/3~ s. Find q.",
  e,start(4,0,0),"4/3","Compare the gaps to 4 m/s.",
  "The gap ratio is ~2/1=2~. In the time formula ~m/R=1/3~.",
  "The logarithmic coefficient is ~4/3~.");
ask("Above balance with a load","A 2 kg cart falls from 10 to 9 m/s while receiving 48 W against 6 N. Write its time as ~1/3+q\\ln2~ s. Find q.",
  e,start(4,1,1),"8/3","Use the absolute ratio of the negative gaps.",
  "The steady speed is 8 m/s, so the ratio is ~(-2)/(-1)=2~.",
  "Time is ~[10-9+8\\ln2]/3~, giving ~q=8/3~.");
ask("Sign of the energy change","A 2 kg cart is slowing at speed 9 m/s with input power 48 W and a fixed resistance 6 N. Find its instantaneous rate of kinetic energy change in W.",
  e,start(8,1,1),-6,"Compute power lost at this instant.",
  "The resistance dissipates ~6(9)=54~ W.",
  "Hence kinetic energy changes at ~48-54=-6~ W.");
ask("Recover distance from time","A 2 kg cart falls from 10 to 9 m/s under 48 W against 6 N. If the time is T seconds, the distance is ~8T+c~ metres. Find c.",
  e,start(4,1,1),"19/6","Use the energy released as speed decreases.",
  "The change of kinetic energy is ~9^2-10^2=-19~ J. Thus ~48T-6x=-19~.",
  "Rearranging gives ~x=8T+19/6~ m.");
ask("Can a higher target be reached?","A cart at 2 m/s receives 24 W against a constant resistance of 6 N. Which speed can it reach in finite positive time?",
  e,start(12,0,0),"3.5 m/s","Identify the positive equilibrium.",
  "The speed increases towards 4 m/s. The time integral diverges at 4.",
  "A speed strictly between 2 and 4, such as 3.5 m/s, is reached in finite time.",["3.5 m/s","4 m/s","4.5 m/s"]);
ask("Start exactly at steady speed","A 24 W motor balances a 6 N load at the initial speed. Find the distance in m travelled in 9 s with these conditions unchanged.",
  e,start(16,1,0),36,"A constant solution avoids division by a zero gap.",
  "The initial speed is ~24/6=4~ m/s. Net force stays zero.",
  "The distance is ~4(9)=36~ m.");

section("Exit check",undefined,7,[28,29,30],
  "Separate three questions. Does a positive steady speed exist? Is the first zero reached in finite time? Does the integral of speed have a finite limit? Support each answer with a force balance, an integral or an inequality, as appropriate.",
  ["An endless coast with finite travel","A 3 kg glider moving at 5 m/s experiences resistance ~3v~ N alone. Thus ~v=5e^{-t}~ and ~x=5(1-e^{-t})~ m. Every finite time leaves a positive distance ~5e^{-t}~ m to the limiting point. In contrast, a motor maintaining a positive steady speed gives unbounded travel."]);
ask("Exit · identify the boundary","A 3 kg cart moving at 8 m/s coasts against resistance ~2v~ N. Find the limiting travel in m.",
  b,start(8,1,0),12,"Use the ratio of mass to resistance coefficient.",
  "The speed is ~8e^{-2t/3}~.",
  "Integrating over positive time gives ~8(3/2)=12~ m.");
ask("Exit · infer power","A motor drives a cart at steady speed 6 m/s against linear resistance ~2v~ N. Find its useful power in W.",
  d,start(8,0,1),72,"At steady speed the drive equals the drag.",
  "The drag force is ~2(6)=12~ N.",
  "Power is ~12(6)=72~ W.");
ask("Exit · a new gear","A 2 kg cart starts at 2 m/s under 48 W against a 6 N load. Give the steady speed and the speed when the initial speed gap has halved, both in m/s.",
  e,start(4,0,1),[8,5],"Use the speed gap for this constant load.",
  "Balance gives 8 m/s. The initial gap of 6 m/s halves to 3 m/s.",
  "The event speed is ~8-3=5~ m/s.","ordered");

export const fmPowerLimitsDeck=assemble(advancedLessons.find(l=>l.id==="fmPowerLimits")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Does slowing down guarantee a stop, and does moving forever guarantee unlimited travel?",
  objective:"Distinguish steady motion, an asymptotic coast and a finite stop, then model a motor delivering constant power.",
  success:"I can select the correct speed gap, integrate the power law and test whether a target can be reached.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 2 kg cart at 2 m/s receives 36 W against resistance v newtons. Derive the squared speed as a function of time and find the time to reach 5 m/s. The motor then cuts out. Find the limiting additional distance and prove that the cart never reaches its limiting position in finite time.",
  examples,notes:[
    ["Balance","Set the resultant to zero and test which side the solution stays on."],
    ["Coasting","Test the time integral and the distance integral separately."],
    ["Power","At positive speed divide useful power by speed to obtain the drive."],
    ["Linear drag","Track the gap in squared speed under constant power."],
    ["Fixed load","Check distance by equating net work to kinetic energy change."]
  ]
});
