import {advancedLessons} from "./public-advanced-lessons";
import type {M1ResultantAccelerationModel} from "./public-m1-resultant-acceleration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1ResultantAccelerationModel>();
const mass="m1LoadMass",drive="m1DriveResistance",drag="m1RequiredDrag",cruise="m1CruiseBalance",clock="m1DriveClock";
const start=(...v:number[])=>[...v,0];

section("Separate mass, weight and resultant force",undefined,10,[1,2,4],
  "For a particle of constant mass, Newton’s second law along a chosen axis is ~\\sum F=ma~. Use the signed resultant force in newtons and mass in kilograms. Weight ~W=mg~ acts vertically downwards. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~ throughout this lesson. On a level track a vertical support may balance the weight while a horizontal pull accelerates the cart.",
  ["One cart, two axes","A 5 kg cart on a smooth level track has weight 50 N and a 50 N upward support. Horizontally a 15 N pull gives ~15=5a~, so ~a=3\\,\\mathrm{m\\,s^{-2}}~. The vertical forces cancel without changing the horizontal equation."]);
ask("Weigh a loaded cart","A cart and its load have a combined mass of 8 kg. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the magnitude of their weight in newtons.",
  mass,start(7,0,0),80,"Use the gravitational force on the entire mass.",
  "The weight is ~W=mg~.",
  "Substitution gives ~W=8(10)=80\\,\\mathrm N~ downwards.");
ask("Use the horizontal force","A 3 kg cart on a smooth level track is pulled horizontally by a force of 6 N. Find its acceleration in the direction of the pull in metres per second squared.",
  mass,start(2,0,0),2,"There is no horizontal resistance on this smooth track.",
  "Along the track the resultant is 6 N.",
  "Use ~6=3a~, so ~a=2\\,\\mathrm{m\\,s^{-2}}~.");
ask("Convert grams before dividing","A constant resultant force of 1.8 N acts on a 450 g trolley. Find its acceleration magnitude in metres per second squared.",
  mass,start(1,0,0),4,"Use kilograms in Newton’s second law.",
  "The mass is ~450/1000=0.45~ kg.",
  "The acceleration is ~1.8/0.45=4\\,\\mathrm{m\\,s^{-2}}~.");
ask("A weight is supplied","A crate of weight 120 N is pulled horizontally by 12 N on a smooth level floor. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, give its mass in kg and then its acceleration magnitude in metres per second squared.",
  mass,start(11,0,1),[12,1],"Convert weight to mass before using the horizontal force.",
  "From ~W=mg~, the mass is ~120/10=12~ kg.",
  "Horizontally ~12=12a~, giving ~a=1\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Double the load","A smooth trolley has mass 4 kg and is pulled by 12 N. A second trial uses a total mass of 8 kg and the same pull. Give the two acceleration magnitudes in metres per second squared, in trial order.",
  mass,start(7,0,1),[3,"3/2"],"Hold the force fixed and vary the mass.",
  "The first acceleration is ~12/4=3\\,\\mathrm{m\\,s^{-2}}~.",
  "The second is ~12/8=1.5\\,\\mathrm{m\\,s^{-2}}~. Doubling the mass halves the acceleration here.","ordered");

section("Choose the positive direction",undefined,10,[6,7,9,10],
  "Choose one axis for every force, velocity and acceleration. If right is positive and a cart is moving right, a drive ~P~ to the right and resistance ~R~ give ~P-R=ma~. A negative answer means acceleration to the left. To decide whether speed increases or decreases, also check the direction of motion.",
  ["Accelerating against the motion","A 6 kg cart moves right with a drive of 10 N and resistance of 16 N. With right positive ~a=(10-16)/6=-1\\,\\mathrm{m\\,s^{-2}}~. With left positive the answer is ~+1\\,\\mathrm{m\\,s^{-2}}~. The cart slows in either description."]);
ask("Combine opposing forces","A 4 kg cart moves right with 20 N of drive and 8 N of resistance. Taking right as positive, give the resultant in N and then the acceleration in metres per second squared.",
  drive,start(10,0,0),[12,3],"Opposing forces contribute with different signs.",
  "The signed resultant is ~20-8=12~ N.",
  "Hence ~a=12/4=3\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Keep the negative sign","A right-moving 4 kg cart has drive 6 N and resistance 16 N. Take right as positive and find the signed acceleration in metres per second squared.",
  drive,start(3,1,0),"-5/2","Resistance is larger than drive.",
  "The force sum is ~6-16=-10~ N.",
  "Divide by 4 kg to get ~-2.5\\,\\mathrm{m\\,s^{-2}}~. The cart slows.");
ask("Resolve three forces","A 7 kg trolley is acted on horizontally by 18 N to the right, 9 N to the right and 13 N to the left. Find its signed acceleration in metres per second squared, right positive.",
  drive,start(11,0,0),2,"Combine all three forces before dividing by mass.",
  "The resultant is ~18+9-13=14~ N.",
  "From ~14=7a~, the acceleration is ~2\\,\\mathrm{m\\,s^{-2}}~.");
ask("Use left as positive","A 4 kg cart travels right. Its drive acts right with 20 N and resistance acts left with 8 N. With left positive give the signed resultant in N and then the acceleration in metres per second squared.",
  drive,start(10,0,1),[-12,-3],"The drive now contributes a negative component.",
  "On the left-positive axis the resultant is ~8-20=-12~ N.",
  "Thus ~a=-12/4=-3\\,\\mathrm{m\\,s^{-2}}~. The cart speeds up to the right.","ordered");
ask("Interpret the two signs","With right positive, a particle has velocity ~-5~ m/s and constant resultant force ~-8~ N. What happens to its speed while these signs persist?",
  drive,start(11,0,1),"It increases","Use the direction of acceleration and the direction of travel.",
  "Positive mass makes the acceleration negative, just like the velocity.",
  "Both point left. Velocity becomes more negative and speed increases.",
  ["It decreases","It increases","It stays unchanged","It is zero"]);

section("Recover an unknown force",undefined,10,[11,12,14,15],
  "Draw the forces on one body. For a drive in the positive direction and a resistance opposing positive motion, ~P=ma+R~ and ~R=P-ma~. The quantities ~P~ and ~R~ here are magnitudes. A negative value of a proposed resistance would mean that the stated forces cannot produce the requested acceleration.",
  ["Diagnose incomplete data","A 5 kg cart moving right has a 12 N drive. A claimed rightward acceleration of ~3\\,\\mathrm{m\\,s^{-2}}~ would require 15 N net. The calculation ~R=12-15=-3~ N shows that even with zero resistance a further 3 N forwards is needed."]);
ask("Recover a resistance","A 4 kg cart moving forwards has a 12 N drive and accelerates forwards at ~1\\,\\mathrm{m\\,s^{-2}}~. Find the resistance in newtons.",
  drag,start(8,0,1),8,"The drive supplies both the resultant and the opposing resistance.",
  "The required resultant is ~4(1)=4~ N.",
  "From ~12-R=4~, obtain ~R=8~ N.");
ask("Find the drive","A 9 kg crate accelerates forwards at ~2\\,\\mathrm{m\\,s^{-2}}~ against a constant resistance of 7 N. Find the horizontal driving force in newtons.",
  drag,start(10,0,1),25,"The drive must exceed the resultant.",
  "The required forward resultant is ~9(2)=18~ N.",
  "Thus ~P-7=18~, so ~P=25~ N.");
ask("Allow for slowing down","A 6 kg cart travels forwards with a 6 N drive. Its acceleration is ~-2\\,\\mathrm{m\\,s^{-2}}~ with forward positive. Find the resistance magnitude in newtons.",
  drag,start(2,1,0),18,"A negative acceleration requires resistance greater than the drive.",
  "Substitute the signed acceleration into ~6-R=6(-2)~.",
  "Then ~6-R=-12~, so ~R=18~ N.");
ask("Test a requested acceleration","A 4 kg cart moving right is driven by 6 N to the right against a passive resistance. What is its greatest possible rightward acceleration in metres per second squared if resistance can be zero?",
  drag,start(9,0,0),"3/2","Use the smallest possible resistance.",
  "With ~R\\ge0~, the resultant ~6-R~ is at most 6 N.",
  "Hence ~a\\le6/4=1.5\\,\\mathrm{m\\,s^{-2}}~. The bound is reached at zero resistance.");
ask("Supply a shortfall","A 6 kg cart needs a forward acceleration of ~3\\,\\mathrm{m\\,s^{-2}}~. Its motor supplies 12 N. Find the minimum extra forward force in newtons assuming zero resistance.",
  drag,start(12,1,1),6,"Calculate the required resultant before subtracting the motor force.",
  "The required force is ~6(3)=18~ N.",
  "With no resistance the extra force must be ~18-12=6~ N.");

section("Test the constant-velocity case",undefined,9,[16,18,19],
  "Newton’s first law describes motion when the resultant force is zero. A particle at rest remains at rest, and a moving particle continues with constant velocity. In a straight-line model with constant speed and no reversal, ~a=0~. Opposing forces may still be present.",
  ["Cruise at two different speeds","A level track provides a constant resistance of 14 N. A 14 N drive maintains a steady 5 m/s. Under this same resistance model it also maintains a steady 8 m/s. In both runs ~14-14=0~, so acceleration is zero."]);
ask("Maintain a steady speed","A 4 kg cart travels right at a steady 12 m/s against 12 N of resistance. Find the required driving force in newtons.",
  cruise,start(6,0,0),12,"A steady velocity means zero acceleration.",
  "With ~a=0~, the equation becomes ~P-12=4(0)~.",
  "So ~P=12~ N. The two forces balance.");
ask("Keep moving under balance","A cart has velocity 6 m/s when its drive and resistance become equal and remain equal. How many metres does it travel in the next 7 s?",
  cruise,start(6,0,1),42,"The initial velocity here is non-zero.",
  "The resultant force is zero, so velocity stays at 6 m/s.",
  "The distance is ~6(7)=42~ m.");
ask("Switch to a lower resistance","A 4 kg cart moves at 12 m/s under a drive of 12 N against 12 N of resistance. The resistance drops to 8 N and the drive is unchanged. Find its speed after 1 s in m/s.",
  cruise,start(6,1,0),13,"Recalculate the resultant for the new interval.",
  "The new resultant is ~12-8=4~ N, giving acceleration ~4/4=1\\,\\mathrm{m\\,s^{-2}}~.",
  "After 1 s the speed is ~12+1(1)=13~ m/s.");
ask("Recognise a balanced body","Which observation guarantees zero resultant force on a constant-mass cart during an interval?",
  cruise,start(4,1,1),"It moves in a straight line at constant velocity","Distinguish an instant from a whole interval.",
  "Zero velocity at one instant does not fix acceleration. Several forces may act together.",
  "Constant velocity throughout the interval gives zero acceleration, hence zero resultant force.",
  ["It passes through zero velocity once","Its driving force is constant","It moves in a straight line at constant velocity","Its mass stays fixed"]);
ask("Recover mass from a change","A trolley cruises under a 20 N drive and constant resistance. The drive increases to 32 N, producing a forward acceleration of ~1.5\\,\\mathrm{m\\,s^{-2}}~. Find the mass in kg if resistance stays unchanged.",
  cruise,start(11,0,0),8,"Use the first stage to find the resistance.",
  "Cruising requires resistance of 20 N. The new resultant is ~32-20=12~ N.",
  "From ~12=1.5m~, the mass is ~8~ kg.");

section("Use the acceleration in a motion equation",undefined,14,[21,22,26,27],
  "With constant mass and a constant force sum, acceleration is constant. Find ~a~ from the forces first. Then use ~v=u+at~ and ~s=ut+\\frac12at^2~ over the interval where the force model holds. If resistance opposes motion, stop and reconsider the model when the velocity reaches zero.",
  ["A finite braking interval","A 3 kg cart moves right at 10 m/s. The drive is switched off and 6 N of resistance acts left until it stops. Then ~a=-6/3=-2\\,\\mathrm{m\\,s^{-2}}~. It stops in 5 s and travels ~10(5)-\\frac12(2)(5^2)=25~ m. The same resistance direction cannot be assumed beyond rest."]);
ask("Predict a slowing cart","A 2 kg cart starts at 12 m/s to the right with 4 N drive and 8 N resistance. The forces remain constant. Find its speed after 4 s in m/s.",
  clock,start(8,0,0),4,"The resultant points against the current motion.",
  "Take right as positive. Then ~a=(4-8)/2=-2\\,\\mathrm{m\\,s^{-2}}~.",
  "At 4 s ~v=12-2(4)=4~ m/s. It is still moving right.");
ask("Read the stopping point","A 2 kg cart moves at 12 m/s with 4 N of drive and 8 N of resistance. Both remain constant until it stops. Find the stopping time in seconds and then the distance in metres.",
  clock,start(12,0,0),[6,36],"Use the zero of the velocity graph.",
  "Acceleration is ~-4/2=-2\\,\\mathrm{m\\,s^{-2}}~. Solve ~0=12-2t~ to obtain 6 s.",
  "The area under the velocity graph is ~\\frac12(6)(12)=36~ m.","ordered");
ask("Raise the drive","A 2 kg cart has initial speed 12 m/s, drive 12 N and resistance 8 N throughout 6 s of forward motion. Give final speed in m/s and distance in metres.",
  clock,start(12,1,0),[24,108],"Find the new gradient of the velocity graph.",
  "The acceleration is ~(12-8)/2=2\\,\\mathrm{m\\,s^{-2}}~, giving ~v=12+2(6)=24~ m/s.",
  "Distance is the mean speed times time, ~\\frac{12+24}{2}(6)=108~ m.","ordered");
ask("Work from a speed change","A 5 kg trolley speeds up uniformly from 4 to 10 m/s in 3 s against a constant resistance of 7 N. Find the driving force in newtons.",
  clock,start(6,1,1),17,"Determine acceleration from the two velocity readings.",
  "The acceleration is ~(10-4)/3=2\\,\\mathrm{m\\,s^{-2}}~.",
  "The force equation ~P-7=5(2)~ gives ~P=17~ N.");
ask("Use distance without time","A 6 kg crate moves at 8 m/s when a constant opposing resultant force of 12 N begins to act. How far in metres does it travel before first stopping?",
  clock,start(10,0,0),16,"Eliminate time using the squared velocities.",
  "Acceleration is ~-12/6=-2\\,\\mathrm{m\\,s^{-2}}~.",
  "At rest ~0=8^2+2(-2)s~, giving ~s=16~ m.");
ask("Do not extend past rest","A 3 kg cart starts at 8 m/s. A 6 N resistance is its only horizontal force until it stops, after which it stays at rest. How far in metres has it travelled after 7 s?",
  clock,start(12,0,0),16,"Check the stopping time before inserting 7 s.",
  "The acceleration is ~-2\\,\\mathrm{m\\,s^{-2}}~, so the cart stops after 4 s.",
  "Its distance is ~\\frac12(8)(4)=16~ m with no additional distance during the last 3 s.");
ask("Find the resistance from a distance","A 4 kg trolley starts at 12 m/s, travels forwards for 6 s and covers 54 m. It has a constant drive of 4 N and constant resistance. Find the resistance in newtons.",
  clock,start(12,0,1),8,"Find acceleration from the displacement formula first.",
  "The equation ~54=12(6)+\\frac12 a(6^2)~ gives ~a=-1\\,\\mathrm{m\\,s^{-2}}~. The final speed is 6 m/s.",
  "From ~4-R=4(-1)~, obtain ~R=8~ N.");

section("Exit check · verify the model",undefined,7,[28,29,30],
  "Use mass in kilograms, resolve just the forces acting on the chosen body and state the positive direction. A quick check is to multiply your acceleration by mass and recover the signed resultant.",
  ["Check a measured force","A 2.5 kg cart moving right accelerates right at ~1.2\\,\\mathrm{m\\,s^{-2}}~. Drive is 8 N and resistance is 5 N. Both ~2.5(1.2)~ and ~8-5~ equal 3 N. The measurement fits."]);
ask("Exit · use a weight","A trolley weighs 60 N and has a horizontal resultant of 15 N to the left. Take ~g=10\\,\\mathrm{m\\,s^{-2}}~ and right positive. Find the signed acceleration in metres per second squared.",
  mass,start(5,0,1),"-5/2","Calculate mass from weight first.",
  "The mass is ~60/10=6~ kg. The signed resultant is ~-15~ N.",
  "So ~a=-15/6=-2.5\\,\\mathrm{m\\,s^{-2}}~.");
ask("Exit · interpret a force change","A 4 kg cart moves right at constant velocity under a 14 N drive. The drive falls to 6 N while resistance remains unchanged. Find the new signed acceleration in metres per second squared, right positive.",
  cruise,start(3,0,0),-2,"Initially the resistance balances the 14 N drive.",
  "The new force sum is ~6-14=-8~ N.",
  "The acceleration is ~-8/4=-2\\,\\mathrm{m\\,s^{-2}}~.");
ask("Exit · combine two equations","A 5 kg cart starts at 3 m/s with a forward drive of 16 N against a constant 6 N resistance. After 4 s find its speed in m/s and its distance in metres.",
  clock,start(8,1,0),[11,28],"Use the resultant to calculate the constant acceleration.",
  "The acceleration is ~(16-6)/5=2\\,\\mathrm{m\\,s^{-2}}~. The speed is ~3+2(4)=11~ m/s.",
  "The distance is ~3(4)+\\frac12(2)(4^2)=28~ m.","ordered");

export const m1ResultantAccelerationDeck=assemble(advancedLessons.find(l=>l.id==="m1ResultantAcceleration")!,groups,cards,{model:drive,seed:start(6,1,0)},{
  hook:"A cart is moving right while its acceleration points left. What do you know about the forces, and what can happen next?",
  objective:"Resolve a signed resultant, distinguish weight from mass and use the resulting acceleration in motion equations.",
  success:"I can test a proposed resistance, identify steady motion and check the time for which a force model applies.",
  codes:"9709 Mechanics · 4.4 Newton’s laws · Resultant force",
  homework:"Use g of 10 metres per second squared. A 75 N load has a net horizontal force of 15 N. Find mass and acceleration. A 6 kg cart has drive 20 N and forward acceleration 2 metres per second squared. Find the resistance. A 4 kg trolley moving at 9 m/s has a constant braking resultant of 12 N until rest. Find stopping time and distance.",
  examples,notes:[
    ["Mass","Use kilograms in the force equation."],
    ["Weight","Use ~W=mg~ vertically."],
    ["Resultant","Add signed forces on the selected body."],
    ["Balance","Zero resultant gives constant velocity."],
    ["Motion","Check for rest before extending the force model."]
  ]
});
