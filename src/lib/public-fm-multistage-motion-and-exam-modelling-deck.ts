import {advancedLessons} from "./public-advanced-lessons";
import type {FMMotionStagesModel} from "./public-fm-multistage-motion-and-exam-modelling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMMotionStagesModel>();
const a="fmMotionStagesTrigger",b="fmMotionStagesFlight",c="fmMotionStagesMotor",d="fmMotionStagesFluid",e="fmMotionStagesBrake";
const start=(...v:number[])=>[...v,0];

section("Locate the first event",undefined,10,[1,2,4],
  "Use SI units and measure position from the starting point. Write the force and initial data for each stage. Solve for every possible switch time using the first law, then take the earliest admissible event. With no impulse at the switch, carry position X and velocity W into the next law. Use elapsed time ~s=t-T~ from the actual switch at time T.",
  ["A speed trigger competes with a timer","A 2 kg cart starts from rest under ~F=12-6t~. It coasts when its speed first reaches 4.5 m/s or when the 2 s timer rings. Integration gives ~v=6t-1.5t^2~ and ~x=3t^2-t^3/2~. The target equation gives times 1 and 3 s. The first event is at 1 s, with ~X=2.5~ and ~W=4.5~. From then on ~x=2.5+4.5(t-1)~. The predicted root at 3 s lies outside the driven stage."]);
ask("Select the switch","A 2 kg cart starts at rest under ~F=12-6t~. A speed of 4.5 m/s or a 2 s timer cuts the drive, whichever comes first. At what time in s does it switch?",
  a,start(0,0,0),1,"Solve the velocity equation on the powered leg.",
  "Integration gives ~6t-1.5t^2=4.5~, so ~(t-1)(t-3)=0~.",
  "The earliest target time is 1 s, before the timer.");
ask("Transfer two readings","A cart has ~v=6t-1.5t^2~ from the origin until cutoff at 1 s. Give its position in m and velocity in m/s at cutoff.",
  a,start(8,0,0),["5/2","9/2"],"Obtain position by integration from zero.",
  "The position is ~x=3t^2-t^3/2~, giving ~X=5/2~ m.",
  "At cutoff ~W=6-1.5=9/2~ m/s.","ordered");
ask("The timer wins","A cart has ~v=2+6t-1.5t^2~ until its speed increases by 4.5 m/s or a 0.5 s timer expires. Give the switch time in s and speed in m/s.",
  a,start(8,1,1),["1/2","37/8"],"Compare the first root for the speed increase with 0.5 s.",
  "A gain of 4.5 first occurs at 1 s on the extended law. The earlier event is the timer.",
  "At ~t=1/2~, speed is ~2+3-3/8=37/8~ m/s.","ordered");
ask("Avoid a second use of global time","A cart switches at 1 s at position 2.5 m, moving at 4.5 m/s. It then coasts freely. Find its position at global time 2 s, in m.",
  a,start(16,0,0),7,"Only one second of coasting has elapsed.",
  "Use ~x=X+W(t-T)~ with ~T=1~.",
  "This gives ~2.5+4.5(2-1)=7~ m.");
ask("A force jump","A 2 kg cart changes instantly from resultant 6 N to zero with no impulse. Which pair of quantities must be continuous?",
  a,start(8,0,0),"Position and velocity","Integrate the bounded force over a vanishing time interval.",
  "Its impulse tends to zero, so velocity has no jump. Finite velocity also gives continuous position.",
  "The acceleration can change immediately from 3 to zero.",["Velocity and acceleration","Position and velocity","Acceleration and resultant"]);

section("Join powered lift to free flight",undefined,10,[6,7,9,10],
  "Take upward positive and ~g=10~ metres per second squared. In the powered stage subtract weight from thrust to find the resultant. At engine cutoff retain both height and upward velocity. In free flight ~v=W-gs~ and ~x=X+Ws-gs^2/2~. If ~W>0~, the apex occurs at ~s=W/g~, with additional height ~W^2/(2g)~.",
  ["Thrust is given before subtracting weight","A 2 kg payload starts from rest under thrust ~40-10t~ N for 2 s. Weight is 20 N, so ~a=10-5t~. Integrating gives ~v=10t-5t^2/2~ and ~x=5t^2-5t^3/6~. At cutoff ~W=10~ m/s and ~X=40/3~ m. After another 1 s the payload reaches ~40/3+5=55/3~ m. Its acceleration just after cutoff is −10."]);
ask("Initial net lift","A 2 kg payload has upward thrust ~40-10t~ N for 2 s. Use ~g=10~. Give its initial resultant in N and acceleration in metres per second squared, up positive.",
  b,start(0,0,0),[20,10],"Count weight once.",
  "At time zero the thrust is 40 N and the weight is 20 N.",
  "The upward resultant is 20 N, giving acceleration ~20/2=10~.","ordered");
ask("Cutoff height","Starting at rest at zero height, a payload has upward acceleration ~10-5t~ until 2 s. Find the height in m at cutoff.",
  b,start(8,0,0),"40/3","Integrate twice, using both zero initial values.",
  "The velocity is ~10t-5t^2/2~ and height is ~5t^2-5t^3/6~.",
  "At 2 s the height is ~20-20/3=40/3~ m.");
ask("Stronger launch","A 2 kg payload starts upwards at 5 m/s and has thrust ~45-10t~ N for 2 s. Take ~g=10~. Find its velocity at cutoff, in m/s.",
  b,start(8,1,1),20,"Integrate the net force, then include the initial velocity.",
  "The net impulse is ~\\int_0^2(25-10t)\\,dt=30~ N s.",
  "Velocity at cutoff is ~5+30/2=20~ m/s.");
ask("Read the global clock","A payload reaches height ~85/3~ m with upward velocity 20 m/s at time 2 s. It then moves under gravity alone with ~g=10~. Give the global time in s and height in m of the apex.",
  b,start(16,1,1),[4,"145/3"],"Add the free-flight changes to the cutoff state.",
  "Further time to zero velocity is ~20/10=2~ s, so global time is 4 s.",
  "Height gain is ~20^2/20=20~ m, giving ~85/3+20=145/3~ m.","ordered");
ask("Choose the descending root","A payload cuts thrust at 2 s with upward speed 10 m/s. With ~g=10~, when does it next pass the cutoff height? Give the global time in s.",
  b,start(12,0,0),4,"Solve for zero change in height using elapsed time.",
  "From ~10s-5s^2=0~, the roots are 0 and 2. The zero root is cutoff itself.",
  "The later global time is ~2+2=4~ s, when velocity is negative.");

section("Cut power and retain the distance",undefined,11,[11,12,14,15],
  "A motor supplies constant power P at positive speed until speed W is reached. With no resistance initially, ~m v\\,dv/dt=P~, so ~T=m(W^2-u^2)/(2P)~ and ~X=m(W^3-u^3)/(3P)~. If the new force is ~-kv~, velocity becomes ~W e^{-ks/m}~ and position is ~X+(mW/k)(1-e^{-ks/m})~.",
  ["A target just beyond the coast","A 2 kg kart starts at 2 m/s under 12 W until 6 m/s. The time is ~32/12=8/3~ s and the distance is ~(216-8)/18=104/9~ m. After cutoff ~F=-2v~, so the further distance tends to 6 m. The limiting position ~158/9~ m is below 18 m. The kart never reaches a gate at 18 m."]);
ask("Time under power","A 2 kg kart accelerates from 2 to 6 m/s under 12 W alone. How many seconds elapse before the motor cuts out?",
  c,start(0,0,0),"8/3","Find the gain in kinetic energy.",
  "The gain is ~2(36-4)/2=32~ J.",
  "At 12 W the time is ~32/12=8/3~ s.");
ask("Distance at the switch","A 2 kg kart starts at the origin at 2 m/s. A 12 W motor acts alone until the speed is 6 m/s. Find the cutoff position in m.",
  c,start(8,0,0),"104/9","Use ~dx=v\\,dt~ and ~dt=2v\\,dv/12~.",
  "The distance is ~\\int_2^6 v^2/6\\,dv~.",
  "This equals ~(216-8)/18=104/9~ m.");
ask("A different starting speed","A 2 kg kart starts at the origin at 4 m/s and runs under 12 W alone until 6 m/s. Give the time in s and position in m at that event.",
  c,start(8,1,1),["5/3","76/9"],"Use the actual initial energy and velocity.",
  "Time is ~(36-16)/12=5/3~ s.",
  "Position is ~(6^3-4^3)/18=76/9~ m.","ordered");
ask("Add the remaining coast","At cutoff a 2 kg kart is at position ~76/9~ m moving at 6 m/s. Its only subsequent force is ~-v~ N. Find the limiting position in m.",
  c,start(12,1,1),"184/9","Retain the position already reached.",
  "The remaining displacement tends to ~mW/k=2(6)/1=12~ m.",
  "The limiting position is ~76/9+12=184/9~ m.");
ask("A reachable gate","After a power cut a cart has ~x=104/9+6(1-e^{-s})~ m, where s is time since cutoff. Which gate does it reach in finite positive time after the cut?",
  c,start(16,0,0),"~17~ m","Test the open interval of positions.",
  "For positive finite s, ~104/9<x<158/9~.",
  "Only 17 m is strictly inside. The upper endpoint would require ~e^{-s}=0~.",["~17~ m","~158/9~ m","~18~ m"]);

section("Change the type of resistance",undefined,10,[16,17,19],
  "A 2 kg body coasts under ~F=-2v~ until its speed halves. Then the resistance becomes quadratic, ~F=-kv^2~ for positive v. The first stage gives ~T=\\ln2~, ~W=u/2~ and ~X=u-W~. On the next leg ~1/v=1/W+ks/2~ and ~x=X+(2/k)\\ln(1+kWs/2)~. A finite limiting distance predicted by the first law need no longer apply.",
  ["Halve twice using different methods","With ~u=8~ and ~k=1/2~, the first halving occurs at ~\\ln2~ s and 4 m. On the second leg ~v=4/(1+s)~. A further 1 s halves speed again, with extra distance ~4\\ln2~ m. So the time to 2 m/s is ~1+\\ln2~ s and the position is ~4+4\\ln2~ m."]);
ask("The first half","A 2 kg body starts at 8 m/s from the origin under ~F=-2v~. Give the position in m and speed in m/s at the first halving of speed.",
  d,start(0,0,0),[4,4],"Integrate the exponential up to ~\\ln2~.",
  "The speed is ~8e^{-t}~, so at the event it is 4 m/s.",
  "The position is ~8(1-1/2)=4~ m.","ordered");
ask("Compare one-sided forces","A 2 kg body has speed 6 m/s when its force changes from ~-2v~ to ~-v^2~ N. Give signed accelerations just before and just after the change, in metres per second squared.",
  d,start(8,1,1),[-6,-18],"Use the same speed on both sides.",
  "The two resultants are ~-12~ and ~-36~ N.",
  "Dividing each by 2 kg gives −6 and −18.","ordered");
ask("Another halving","A 2 kg cart enters the quadratic leg at 6 m/s with ~F=-v^2~ N. How many additional seconds are needed to reach 3 m/s?",
  d,start(12,1,1),"1/3","Calculate the change of reciprocal speed.",
  "The separated relation gives ~1/3-1/6=s/2~.",
  "Hence ~s=1/3~ s after the change.");
ask("Distance on the new leg","A 2 kg cart slows from 6 to 3 m/s under ~F=-v^2~ N. The additional distance is ~q\\ln2~ m. Determine q.",
  d,start(16,1,1),2,"Use the position form during this leg only.",
  "The spatial equation is ~2\\,dv/dx=-v~ while positive.",
  "The distance is ~2\\ln(6/3)=2\\ln2~ m, giving ~q=2~.");
ask("Check a long-run claim","A cart travels a finite distance before switching to ~v=4/(1+2s)~ for all subsequent elapsed times s. What happens to its total distance?",
  d,start(16,0,1),"It grows without bound","Integrate the speed on the unbounded time interval.",
  "The extra distance after the switch is ~2\\ln(1+2s)~.",
  "The logarithm grows without bound, so the total also grows without bound.",["It stays below the first-stage limiting distance","It tends to a new finite value","It grows without bound"]);

section("Write a complete braking argument",undefined,12,[21,22,24,26],
  "State the positive direction and both force laws. Integrate with initial conditions and identify the switch. Transfer X and W. For a constant opposing force of magnitude C until first rest, ~v=W-Cs/m~, ~x=X+Ws-Cs^2/(2m)~. Stop this branch at ~s=mW/C~. To stop by position L with ~L>X~, require ~C\\ge mW^2/[2(L-X)]~.",
  ["Size a brake for a safety line","A 2 kg cart starts from rest under ~4t~ N for 2 s. Integrating gives ~v=t^2~, ~x=t^3/3~, so ~X=8/3~ and ~W=4~. A 4 N brake stops it 2 s later, after 4 m, at ~20/3~ m. To stop no later than 8 m, the available distance is ~16/3~ m. From ~C(16/3)\\ge16~ the smallest brake is 3 N."]);
ask("Establish the switch state","A 2 kg trolley starts from rest at the origin under ~4t~ N. Give the position in m and speed in m/s after 2 s.",
  e,start(0,0,0),["8/3",4],"Integrate acceleration, then velocity.",
  "Acceleration is ~2t~, so ~v=t^2~ and ~x=t^3/3~.",
  "At 2 s these are ~x=8/3~ m and ~v=4~ m/s.","ordered");
ask("Same speed, different position","A 2 kg trolley starts at the origin at 2 m/s under ~2t~ N for 2 s. Find the position in m at which its brake engages.",
  e,start(8,1,0),"16/3","Include the distance due to initial speed.",
  "Velocity is ~2+t^2/2~, so position is ~2t+t^3/6~.",
  "At 2 s the position is ~4+8/6=16/3~ m.");
ask("Impulse check","A 2 kg trolley reaches the brake at 4 m/s. Give the signed impulse in N s needed to stop it, forward positive.",
  e,start(8,0,0),-8,"Subtract initial momentum from final momentum.",
  "The initial momentum of this stage is ~2(4)=8~ N s.",
  "The required signed impulse is ~0-8=-8~ N s.");
ask("A weak brake","At global time 2 s a 2 kg trolley has speed 4 m/s. A brake of magnitude ~4/3~ N now acts until rest. Give the global stopping time in s and the further distance in m.",
  e,start(16,1,1),[8,12],"The deceleration magnitude is ~2/3~.",
  "Braking takes ~4/(2/3)=6~ s, so global stop time is 8 s.",
  "The further distance is ~[(4+0)/2]6=12~ m.","ordered");
ask("A complete stop position","A trolley is at ~16/3~ m at brake engagement. Its speed then falls uniformly from 4 m/s to rest over 6 s. Give its final position in m.",
  e,start(16,1,1),"52/3","Add the triangular area under the speed graph.",
  "Brake travel is ~4(6)/2=12~ m.",
  "Final position is ~16/3+12=52/3~ m.");
ask("A revised safety boundary","A 2 kg cart begins braking at ~16/3~ m with speed 4 m/s. Find the least constant brake magnitude in N that stops it by the 8 m line.",
  e,start(12,1,0),6,"Available distance is measured from brake engagement.",
  "Kinetic energy is 16 J and the remaining distance is ~8-16/3=8/3~ m.",
  "At the threshold ~C(8/3)=16~, so the minimum is 6 N.");
ask("Limit the model","A cart comes to rest under a forward-motion braking law. It is held at rest by a latch. Which continuation is consistent with those conditions?",
  e,start(16,0,0),"Set velocity to zero and keep position fixed","Check the physical rule at first rest.",
  "Continuing the negative acceleration would start unwanted backward motion.",
  "The latch keeps velocity zero, leaving the stopping position unchanged.",["Keep using the constant negative acceleration","Set velocity to zero and keep position fixed","Reset position to the starting point"]);

section("Exit check",undefined,7,[28,29,30],
  "In a written solution give each stage its own time interval, state the equation and initial data, solve for the earliest valid event and transfer the full state. Check final time and position on the original clock and axis. Test the answer using impulse, energy or a limiting inequality.",
  ["Three linked stages","A cart moves from zero position at 2 m/s for 3 s. It then follows ~v=2e^{-s}~ until 1 m/s. That stage lasts ~\\ln2~ s and adds 1 m. A final acceleration of −1 metre per second squared stops the cart after another 1 s and 0.5 m. The stop occurs at global time ~4+\\ln2~ s and position 7.5 m."]);
ask("Exit · trigger speed","A cart starts at 2 m/s under ~a=6-3t~. It coasts at the first speed gain of 4.5 m/s or at 2 s, whichever is earlier. Give its speed in m/s just after switching.",
  a,start(8,1,0),"13/2","Determine whether the gain occurs in time.",
  "The gain ~6t-1.5t^2~ first equals 4.5 at 1 s.",
  "Velocity remains continuous at the switch, so speed is ~2+4.5=13/2~ m/s.");
ask("Exit · residual height","A payload has height ~40/3~ m and upward speed 10 m/s at cutoff. It then rises freely with ~g=10~ until its apex. What is its maximum height in m?",
  b,start(12,0,0),"55/3","Calculate the remaining height gain at cutoff.",
  "Further gain is ~10^2/20=5~ m.",
  "Thus maximum height is ~40/3+5=55/3~ m.");
ask("Exit · verify a margin","A 2 kg cart at ~8/3~ m travels at 4 m/s when a 4 N brake acts. How many metres before the 8 m line does it stop?",
  e,start(16,0,0),"4/3","Compare brake work with the kinetic energy.",
  "The kinetic energy is 16 J. Stopping takes 4 m, putting the cart at ~20/3~ m.",
  "The margin is ~8-20/3=4/3~ m.");

export const fmMotionStagesDeck=assemble(advancedLessons.find(l=>l.id==="fmMotionStages")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"If the drive changes before a predicted event, which parts of the original prediction still apply?",
  objective:"Solve linked stages of motion using the first admissible event and continuous position and velocity.",
  success:"I can justify a switch, reset the elapsed time, check the final state and state when the model must end.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 2 kg cart starts at the origin from rest under 4t newtons until 2 s. It then coasts against resistance 2v newtons until speed falls to 2 m/s. A 4 N brake replaces the drag and stops the cart. Derive the switch states. Find the global stopping time and position. Find the least constant replacement brake that would stop it by 6 m.",
  examples,notes:[
    ["Events","Choose the earliest admissible trigger."],
    ["Matching","With bounded forces, transfer both position and velocity."],
    ["Timing","Use elapsed time for the next force law."],
    ["Domain","End a forward braking law at its first stop."],
    ["Verification","Check impulse, energy and position against the available distance."]
  ]
});
