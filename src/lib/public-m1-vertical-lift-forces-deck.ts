import {advancedLessons} from "./public-advanced-lessons";
import type {M1VerticalLiftModel} from "./public-m1-vertical-lift-forces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1VerticalLiftModel>();
const support="m1LiftScale",signs="m1LiftSigns",reading="m1ScaleRead",contact="m1FloorContact",trip="m1LiftStages";
const start=(...v:number[])=>[...v,0];

section("Isolate the passenger",undefined,10,[1,2,4],
  "Take upwards as positive and use ~g=10\\,\\mathrm{m\\,s^{-2}}~ throughout. A load of mass ~m~ on a lift floor has weight ~mg~ down and normal reaction ~R~ up. While the load and floor accelerate together, ~R-mg=ma~. A scale calibrated in newtons reads the contact force. The cable acts on the lift structure.",
  ["Accelerating up","A 30 kg box rises with acceleration ~1.5\\,\\mathrm{m\\,s^{-2}}~. Its weight is 300 N. The resultant must be 45 N up, so ~R=300+45=345~ N. The force of the box on the floor is 345 N down."]);
ask("Read the scale at rest","A 40 kg crate rests in a stationary lift. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the force in newtons exerted on the crate by the floor.",
  support,start(6,0,0),400,"The acceleration is zero.",
  "The crate weighs ~40(10)=400~ N.",
  "Balance gives ~R-400=0~, so the reaction is 400 N.");
ask("Start upwards","A 60 kg passenger accelerates upwards with the lift at ~2\\,\\mathrm{m\\,s^{-2}}~. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the normal reaction in newtons.",
  support,start(8,1,0),720,"The upward force must exceed the weight.",
  "The passenger’s weight is 600 N. The required resultant is ~60(2)=120~ N upwards.",
  "From ~R-600=120~, the reaction is 720 N.");
ask("Separate the two forces","A 40 kg case accelerates downwards at ~3\\,\\mathrm{m\\,s^{-2}}~ with a lift. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Give the magnitudes of the weight and then the floor reaction in newtons.",
  support,start(3,0,1),[400,280],"Weight stays fixed for this mass.",
  "The weight is ~40(10)=400~ N. The acceleration is ~-3~ in upward coordinates.",
  "The equation ~R-400=40(-3)~ gives ~R=280~ N.","ordered");
ask("Select the forces on a box","A box stands on the floor of a lift and touches nothing else. Air forces are negligible. Which forces act directly on the box?",
  support,start(9,0,0),"Its weight and the normal reaction","Draw only the box and identify each interaction with it.",
  "The Earth attracts the box downwards and the floor pushes upwards.",
  "The cable pulls on the lift structure. The force exerted by the box on the floor belongs to the floor’s diagram.",
  ["Its weight and the cable tension","Its weight and the normal reaction","Its weight, the normal reaction and the cable tension","The normal reaction alone"]);
ask("Find the cable tension","An empty lift has mass 350 kg and carries a 50 kg passenger. It accelerates upwards at ~1\\,\\mathrm{m\\,s^{-2}}~. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Neglect resistance. Find the upward cable force on the whole system in newtons.",
  support,start(7,0,0),4400,"Include both masses in the system.",
  "The combined mass is 400 kg. The passenger’s contact with the lift is internal to this system.",
  "The cable equation is ~T-4000=400(1)~, so ~T=4400~ N.");

section("Distinguish travelling down from accelerating down",undefined,10,[6,7,9,10],
  "Use the change of signed velocity to choose the direction of acceleration. Slowing on a descent means that velocity becomes less negative, so acceleration is upwards. A lift travelling upwards and slowing has downward acceleration. In each case the acceleration determines how the reaction compares with the weight.",
  ["Brake on a descent","A lift changes velocity uniformly from ~-7~ to ~-1~ m/s in 3 s. With upwards positive, ~a=(-1+7)/3=2\\,\\mathrm{m\\,s^{-2}}~. A 45 kg load then has reaction ~45(10+2)=540~ N despite travelling down."]);
ask("Brake while rising","A lift travels upwards and slows at ~2\\,\\mathrm{m\\,s^{-2}}~. A 40 kg load stays on the floor. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the reaction in newtons.",
  signs,start(2,0,0),320,"The acceleration opposes the upward velocity.",
  "With upward positive ~a=-2\\,\\mathrm{m\\,s^{-2}}~.",
  "The reaction is ~40(10-2)=320~ N.");
ask("Brake while descending","A lift descends at 8 m/s and is slowing uniformly at ~2\\,\\mathrm{m\\,s^{-2}}~. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Give its signed vertical velocity after 1 s in m/s, upward positive, then the reaction on a 60 kg passenger in newtons.",
  signs,start(10,1,1),[-6,720],"Velocity is negative and acceleration is positive.",
  "After 1 s ~v=-8+2(1)=-6~ m/s.",
  "The reaction is ~60(10+2)=720~ N.","ordered");
ask("Increase downward speed","A 50 kg crate moves with a descending lift. Its speed increases from 2 to 8 m/s in 4 s at constant acceleration. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the floor reaction in newtons.",
  signs,start(3,1,1),425,"Both velocity readings have negative signs.",
  "Acceleration is ~(-8+2)/4=-1.5\\,\\mathrm{m\\,s^{-2}}~.",
  "The reaction is ~50(10-1.5)=425~ N.");
ask("Compare two steady journeys","The same box moves with a lift travelling steadily up at 3 m/s in one trial and steadily down at 5 m/s in another. Find the first floor reaction divided by the second.",
  signs,start(6,0,1),1,"The velocities differ but their rates of change do not.",
  "Both journeys have zero acceleration. The reaction equals ~mg~ each time.",
  "The ratio is ~mg/(mg)=1~.");
ask("Interpret the instant of rest","A lift has just reached the top of its upward motion and has downward acceleration of magnitude ~1\\,\\mathrm{m\\,s^{-2}}~. At this instant, how does the reaction on a supported load compare with its weight?",
  signs,start(4,0,0),"It is smaller than the weight","A zero instantaneous velocity does not force zero acceleration.",
  "With positive mass and downward acceleration, ~R-mg=ma<0~.",
  "Thus ~R<mg~, even at this instant of rest.",
  ["It equals the weight","It is larger than the weight","It is smaller than the weight","It must be zero"]);

section("Infer acceleration from a reading",undefined,10,[11,12,14,15],
  "For a supported load with no other vertical forces, ~a=\\frac{R}{m}-g~. The sign of this answer identifies the acceleration direction. A reading alone cannot distinguish upward travel from downward travel. If acceleration is known, ~m=\\frac{R}{g+a}~ when the denominator is positive.",
  ["Work back from the scale","A scale shows 330 N under a 30 kg load. Then ~a=330/30-10=1\\,\\mathrm{m\\,s^{-2}}~ upwards. The lift could be starting upwards or slowing while moving downwards."]);
ask("Use a high reading","A scale supports a 40 kg load and reads 500 N. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the signed acceleration in metres per second squared, upwards positive.",
  reading,start(10,0,0),"5/2","Subtract weight to find the upward resultant.",
  "The force sum is ~500-400=100~ N.",
  "The acceleration is ~100/40=2.5\\,\\mathrm{m\\,s^{-2}}~.");
ask("Use a low reading","A 60 kg passenger stands on a scale reading 450 N. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the signed acceleration in metres per second squared, upward positive.",
  reading,start(9,1,0),"-5/2","The reading is less than 600 N.",
  "The upward resultant is ~450-600=-150~ N.",
  "Hence ~a=-150/60=-2.5\\,\\mathrm{m\\,s^{-2}}~.");
ask("Recover the load mass","A lift accelerates upwards at ~2\\,\\mathrm{m\\,s^{-2}}~. Its floor exerts 540 N on a parcel. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the parcel mass in kilograms.",
  reading,start(6,1,1),45,"The mass appears in both weight and the resultant.",
  "Rearrange ~540-10m=2m~ to obtain ~540=12m~.",
  "The mass is ~540/12=45~ kg.");
ask("Interpret a percentage","A scale in a lift reads 85% of a parcel’s weight. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, find its signed acceleration in metres per second squared, upward positive.",
  reading,start(7,0,0),"-3/2","Replace the reading by 0.85 times the weight.",
  "Substitution gives ~0.85mg-mg=ma~.",
  "Cancel the mass to find ~a=-0.15g=-1.5\\,\\mathrm{m\\,s^{-2}}~.");
ask("Combine scale and motion data","A 40 kg passenger in a lift has scale reading 500 N for 2 s. The initial velocity is ~-6~ m/s with upward positive. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the final velocity in m/s.",
  reading,start(5,0,1),-1,"Determine acceleration before applying the velocity formula.",
  "The upward acceleration is ~500/40-10=2.5\\,\\mathrm{m\\,s^{-2}}~.",
  "The final velocity is ~-6+2.5(2)=-1~ m/s. The lift is still descending.");

section("Check whether the floor can support the load",undefined,10,[16,17,19],
  "A floor can push upwards but cannot pull a loose load downwards. Thus ~R\\ge0~. At a downward acceleration of magnitude ~g~, a freely falling load and floor can have the same motion with ~R=0~. If a driven platform accelerates down faster than gravity, contact is lost and the loose load accelerates at ~-g~. Ignore air resistance.",
  ["A platform drops away","A platform and loose box start from rest. The platform is driven down at ~11\\,\\mathrm{m\\,s^{-2}}~. The box falls freely at ~10\\,\\mathrm{m\\,s^{-2}}~. After 2 s they have fallen 22 and 20 m respectively. The gap is 2 m and the floor force is zero."]);
ask("Reach the zero reading","A loose 4 kg block and its supporting platform fall freely together. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, give the magnitude of the block’s weight and then the normal reaction in newtons.",
  contact,start(10,0,0),[40,0],"Gravity continues to act in free fall.",
  "The weight is 40 N. The block’s acceleration is ~-10\\,\\mathrm{m\\,s^{-2}}~ with upward positive.",
  "From ~R-40=4(-10)~, the reaction is zero.","ordered");
ask("Move just below the threshold","An 8 kg package is supported on a platform accelerating downward at ~9\\,\\mathrm{m\\,s^{-2}}~. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the reaction in newtons.",
  contact,start(9,1,0),8,"Test the contact equation and check the sign of the answer.",
  "The equation is ~R-80=8(-9)~.",
  "The solution ~R=8~ N is positive, so support is possible.");
ask("Reject a downward pull from the floor","A loose block initially rests on a horizontal platform. The platform is driven down at ~12\\,\\mathrm{m\\,s^{-2}}~. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~ and ignore air resistance. What happens immediately afterwards?",
  contact,start(12,0,0),"The block loses contact and falls freely","Can the platform supply a downward contact force?",
  "Enforcing common motion would give ~R=m(10-12)<0~.",
  "The floor cannot pull the block down. Contact is lost and gravity alone accelerates the block.",
  ["The block accelerates down at 12 m/s²","The reaction acts downwards","The block loses contact and falls freely","The weight becomes zero"]);
ask("Measure the gap","A platform and loose box start from rest together. The platform accelerates down at ~12\\,\\mathrm{m\\,s^{-2}}~ while the box falls freely with ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the gap in metres after 0.5 s.",
  contact,start(12,0,0),"1/4","Use the difference in downward displacements.",
  "The platform falls ~\\frac12(12)(0.5)^2=1.5~ m. The box falls ~\\frac12(10)(0.5)^2=1.25~ m.",
  "Their separation is ~1.5-1.25=0.25~ m.");
ask("Double the observation time","A platform is driven down at ~11\\,\\mathrm{m\\,s^{-2}}~ and a loose box falls freely at ~10\\,\\mathrm{m\\,s^{-2}}~ from the same initial velocity. Find the gap after 1 s divided by the gap after 0.5 s, starting from contact.",
  contact,start(11,0,1),4,"The initial relative velocity is zero.",
  "The gap is ~\\frac12(11-10)t^2=\\frac12t^2~ metres.",
  "Doubling the time multiplies the gap by ~2^2=4~.");

section("Join the stages of a lift trip",undefined,13,[21,22,24,27],
  "For each stage, identify the sign of acceleration and draw the same two forces on the supported load. During cruising the forces balance. During braking the resultant is opposite to the direction of travel. Check the total displacement using the area under the signed velocity graph.",
  ["An upward trip","A lift accelerates upwards at ~2\\,\\mathrm{m\\,s^{-2}}~ for 2 s, cruises for 5 s and brakes uniformly to rest in 2 s. A 30 kg load gives readings 360, 300 and 240 N. The maximum speed is 4 m/s and the rise is ~4+20+4=28~ m."]);
ask("Compare the two ends","A 50 kg load travels upwards in a lift. The lift starts at acceleration ~1\\,\\mathrm{m\\,s^{-2}}~ upwards and brakes at the same magnitude. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Give the starting and braking reactions in newtons.",
  trip,start(1,0,0),[550,450],"The acceleration changes sign between the two stages.",
  "At the start ~R=50(10+1)=550~ N.",
  "While braking ~R=50(10-1)=450~ N.","ordered");
ask("Compare the middle","A 50 kg load rides in a lift accelerating upwards at ~2\\,\\mathrm{m\\,s^{-2}}~ before cruising steadily upwards. Find the decrease in reaction in newtons when cruising begins.",
  trip,start(3,1,0),100,"The weight cancels when subtracting the readings.",
  "The initial reaction is ~m(g+2)~ and the cruising reaction is ~mg~.",
  "Their difference is ~2m=2(50)=100~ N.");
ask("Start a descending trip","A lift accelerates downwards from rest at ~2\\,\\mathrm{m\\,s^{-2}}~ for 3 s. A load has mass 50 kg. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Give the reaction in newtons during the start and the signed velocity at 3 s in m/s with upward positive.",
  trip,start(2,1,1),[400,-6],"The acceleration is negative throughout the starting stage.",
  "The reaction is ~50(10-2)=400~ N.",
  "From rest ~v=0-2(3)=-6~ m/s.","ordered");
ask("Read the final braking stage","A lift descends at 6 m/s before slowing uniformly to rest in 3 s. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the reaction on a 50 kg load during braking, in newtons.",
  trip,start(10,1,1),600,"The final velocity is greater than the initial signed velocity.",
  "Choose upwards positive. Then ~a=(0-(-6))/3=2\\,\\mathrm{m\\,s^{-2}}~.",
  "The reaction is ~50(10+2)=600~ N.");
ask("Find the height gained","A lift starts from rest, accelerates upwards at ~2\\,\\mathrm{m\\,s^{-2}}~ for 3 s, cruises for 6 s and brakes uniformly to rest in 3 s. How many metres does it rise?",
  trip,start(12,1,0),54,"Use the peak speed and the three areas.",
  "The peak speed is 6 m/s. Acceleration and braking each contribute ~\\frac12(3)(6)=9~ m.",
  "The cruise adds 36 m. The total rise is ~9+36+9=54~ m.");
ask("Infer the duration","During an upward start the reaction on a 50 kg load is 600 N. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. How many seconds from rest does the lift take to reach 6 m/s if the reading stays constant?",
  trip,start(2,1,0),3,"Use the reaction to recover acceleration.",
  "The signed resultant is ~600-500=100~ N, so acceleration is ~100/50=2\\,\\mathrm{m\\,s^{-2}}~.",
  "From ~6=2t~, obtain ~t=3~ s.");
ask("Compare maximum and minimum readings","A lift accelerates and brakes with magnitude ~2\\,\\mathrm{m\\,s^{-2}}~ on a downward trip. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the largest reaction on a load divided by the smallest.",
  trip,start(9,1,1),"3/2","The largest reading occurs while braking on the descent.",
  "The maximum is ~m(10+2)~ and the minimum is ~m(10-2)~.",
  "The ratio is ~12m/(8m)=3/2~.");

section("Exit check · identify the body and the sign",undefined,7,[28,29,30],
  "State which body your force equation describes. Use the direction of acceleration and test whether the calculated reaction is non-negative. If contact is lost, give separate accelerations for the floor and load.",
  ["Check a downward start","An 80 kg load and a floor accelerate downwards together at ~0.5\\,\\mathrm{m\\,s^{-2}}~. The reaction is ~80(10-0.5)=760~ N. Subtracting its weight of 800 N recovers the 40 N downward resultant."]);
ask("Exit · brake on the way down","A 45 kg passenger descends in a lift slowing at ~2\\,\\mathrm{m\\,s^{-2}}~. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the floor reaction in newtons.",
  signs,start(10,0,1),540,"Slowing on a descent means upward acceleration.",
  "The resultant must be ~45(2)=90~ N upwards.",
  "The reaction is ~450+90=540~ N.");
ask("Exit · use a scale reading","A 60 kg load presses down on a lift floor with force 510 N. With upward positive and ~g=10\\,\\mathrm{m\\,s^{-2}}~, find the signed acceleration in metres per second squared.",
  reading,start(10,1,0),"-3/2","The upward force on the load has the same magnitude as its force on the floor.",
  "On the load ~510-600=60a~.",
  "This gives ~a=-90/60=-1.5\\,\\mathrm{m\\,s^{-2}}~.");
ask("Exit · check contact","A loose block lies on a platform driven down from rest at ~12\\,\\mathrm{m\\,s^{-2}}~. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~ and ignore air resistance. Give the reaction in N and the downward acceleration magnitude of the block in metres per second squared.",
  contact,start(12,1,1),[0,10],"Do not impose the platform acceleration on the block after separation.",
  "Keeping contact would require ~R=m(10-12)<0~, which is impossible.",
  "The reaction is zero and the free block accelerates downwards at ~10\\,\\mathrm{m\\,s^{-2}}~.","ordered");

export const m1VerticalLiftDeck=assemble(advancedLessons.find(l=>l.id==="m1VerticalLift")!,groups,cards,{model:trip,seed:start(10,1,1)},{
  hook:"A lift is still moving down when its scale reads more than the passenger’s weight. What could the lift be doing?",
  objective:"Use signed vertical acceleration to find the floor reaction and test when a load loses contact.",
  success:"I can distinguish velocity from acceleration, reason from a scale reading and check a complete lift journey.",
  codes:"9709 Mechanics · 4.4 Newton’s laws · Lift forces",
  homework:"Take g as 10 metres per second squared. Find the reaction on a 35 kg case accelerating upwards at 1.2 metres per second squared. Find the signed upward acceleration of a 70 kg passenger with a 560 N reading. A platform drops from rest at 12 metres per second squared under an external drive. Find the gap after 1.5 s between the platform and a loose block initially on it, neglecting air resistance.",
  examples,notes:[
    ["Weight","Use ~mg~ downwards."],
    ["Reaction","Use ~R=m(g+a)~ during contact, upward positive."],
    ["Reading","Measure the support in newtons."],
    ["Motion","Use the signed velocity change."],
    ["Contact","A loose load cannot be pulled down by the floor."]
  ]
});
