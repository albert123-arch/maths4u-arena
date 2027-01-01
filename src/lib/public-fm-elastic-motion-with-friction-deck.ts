import {advancedLessons} from "./public-advanced-lessons";
import type {FMElasticFrictionModel} from "./public-fm-elastic-motion-with-friction-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMElasticFrictionModel>();
const a="fmElasticFrictionHold",b="fmElasticFrictionStop",c="fmElasticFrictionCoast",d="fmElasticFrictionDown",e="fmElasticFrictionUp";
const start=(...v:number[])=>[...v,0];

section("Test rest before sliding",undefined,10,[1,2,4],
  "Take ~g=10~ metres per second squared. Use coefficient ~\\mu~ for both the limiting static force and sliding friction. At rest calculate the friction needed for zero resultant and compare its magnitude with ~\\mu R~, where R is the normal reaction. While sliding, friction has magnitude ~\\mu R~ and opposes motion. At every new stop make the static test again.",
  ["A bead that stays put","A 2 kg bead on a horizontal rail is pulled left by a stretched string of stiffness 20 N/m at extension 0.3 m. With ~\\mu=0.4~ the limit is ~0.4(20)=8~ N. The string pulls with 6 N, so actual friction is 6 N right. A pull of 8 N would put the bead just at limiting equilibrium."]);
ask("An unloaded contact","A bead rests on a horizontal surface. Its cord is at natural length and no other horizontal forces act. Find the actual friction in N.",
  a,start(0,0,0),0,"Ask what force must be balanced.",
  "The tension is zero. There is no horizontal tendency to move.",
  "Zero friction maintains rest, even if the coefficient is positive.");
ask("Actual and limiting values","A 2 kg bead is pulled horizontally by a 20 N/m cord stretched 0.3 m. The coefficient is 0.4. Give the actual friction magnitude at rest and the limiting value in N.",
  a,start(6,1,1),[6,8],"Compare the pull with the available friction.",
  "Tension is ~20(0.3)=6~ N and the limiting friction is ~0.4(20)=8~ N.",
  "Six newtons suffice. Friction has 2 N of unused capacity.","ordered");
ask("At the threshold","A horizontal 20 N/m cord pulls a 2 kg block with coefficient 0.2. Find the greatest extension in m for which rest is possible.",
  a,start(4,1,0),"1/5","Use limiting friction only at the threshold.",
  "The maximum available friction is 4 N.",
  "Hence ~20x\\le4~ and the greatest extension is 0.2 m.");
ask("A release that moves","A 2 kg mass rests on a horizontal surface with coefficient 0.4. A 20 N/m string stretched 0.5 m pulls towards its anchor. Find the initial acceleration towards the anchor in metres per second squared when released.",
  a,start(10,1,1),1,"Verify that the starting tension exceeds the limit.",
  "The pull is 10 N and friction can supply only 8 N.",
  "The excess 2 N accelerates 2 kg at ~2/2=1~.");
ask("Required grip","A 1 kg mass is held at rest by friction against a horizontal 20 N/m cord stretched 0.6 m. Find the minimum possible coefficient.",
  a,start(12,0,1),"6/5","Divide the required horizontal force by the normal reaction.",
  "The pull is ~20(0.6)=12~ N and the reaction is 10 N.",
  "Hence ~\\mu\\ge12/10=1.2~. A coefficient above 1 is possible.");

section("Stop before the cord loosens",undefined,10,[6,7,9,10],
  "A horizontal cord starts at extension a and draws a mass towards its anchor. After travelling s while taut the extension is ~a-s~. With constant friction F and release from rest, kinetic energy is ~\\tfrac12k[a^2-(a-s)^2]-Fs~. A nonzero stopping distance from this equation is valid only if ~0<s\\le a~.",
  ["The first stop on a rough bench","A 2 kg block starts at extension 0.6 m on a 20 N/m string. Take ~\\mu=0.4~. Tension 12 N exceeds friction 8 N. Kinetic energy is ~10[0.36-(0.6-s)^2]-8s=4s-10s^2~. The first positive zero is 0.4 m, leaving extension 0.2 m. Tension there is 4 N, within the friction limit."]);
ask("Select the work term","A horizontal string pulls a sliding bead through distance s against constant friction F. Which term represents the signed work of friction?",
  b,start(0,0,0),"~-Fs~","The frictional force points against travel.",
  "Force and displacement form an angle of 180 degrees.",
  "The work is ~Fs\\cos180^\\circ=-Fs~.",["~Fs~","~Fs/2~","~-Fs~"]);
ask("Energy partway in","A 2 kg particle starts from rest with extension 0.6 m on a horizontal 20 N/m cord. Sliding friction is 8 N. Find kinetic energy in J after it travels 0.1 m inwards.",
  b,start(4,0,0),"3/10","The extension is now 0.5 m.",
  "Elastic energy released is ~10(0.6^2-0.5^2)=1.1~ J. Friction takes 0.8 J.",
  "The remaining kinetic energy is ~1.1-0.8=0.3~ J.");
ask("Where does speed peak?","A mass is drawn horizontally inwards from rest at extension 0.7 m. Stiffness is 20 N/m and sliding resistance 8 N. Give the extension and inward travel at the fastest point in m.",
  b,start(8,1,0),["2/5","3/10"],"Peak speed occurs where the inward resultant changes sign.",
  "Solve ~20x=8~ to obtain extension 0.4 m. The tension then falls below friction.",
  "Travel is ~0.7-0.4=0.3~ m.","ordered");
ask("Locate the stop","A horizontal 20 N/m string starts at 0.7 m extension. A mass released from rest moves against friction of 10 N. Find the first stopping distance in m.",
  b,start(16,1,1),"2/5","Find the nonzero root while the extension remains positive.",
  "Kinetic energy is ~10[0.49-(0.7-s)^2]-10s=4s-10s^2~.",
  "It vanishes again at ~s=0.4~ m, before the cord goes slack.");
ask("Friction after stopping","A 2 kg block on a horizontal bench stops with a 20 N/m string still stretched 0.4 m. The coefficient is 0.5. Find the friction magnitude in N just after it settles.",
  b,start(16,0,1),8,"Retest the static condition.",
  "The remaining tension is 8 N and the limit is ~0.5(20)=10~ N.",
  "The block can stay at rest with exactly 8 N of friction.");

section("Decide whether slackness occurs",undefined,11,[11,12,14,15],
  "To reach natural length with positive speed on a horizontal track, the original energy ~ka^2/2~ must exceed ~Fa~. Beyond that boundary the string stops pulling. Continue with friction alone. An equality means arrival at natural length with zero speed. Before using these tests check the particle can start.",
  ["Change the resistance","Keep stiffness 20 N/m and extension 0.6 m but reduce friction to 4 N. The initial energy is 3.6 J. At natural length friction has removed 2.4 J, leaving 1.2 J. The block then slides another ~1.2/4=0.3~ m on the slack side. The total travel is 0.9 m provided the track clears the anchor."]);
ask("Starting budget","A 20 N/m string is stretched 0.6 m on a rough bench. How many joules are stored before release?",
  c,start(0,0,0),"18/5","Friction has done no work yet.",
  "Stored energy is ~kx^2/2~.",
  "This gives ~10(0.6)^2=3.6~ J.");
ask("Reach the change of law","A block starts from rest with a horizontal 20 N/m cord extended 0.6 m and friction 4 N. Find the kinetic energy in J at natural length.",
  c,start(8,0,0),"6/5","Use path length 0.6 m.",
  "The 3.6 J initially stored is reduced by ~4(0.6)=2.4~ J.",
  "Thus 1.2 J remains. The block reaches the boundary moving.");
ask("Travel after release of tension","A horizontal cord has stiffness 20 N/m and initial extension 0.8 m. The block is released from rest and faces resistance 5 N throughout. Find how far in m it travels after the cord goes slack.",
  c,start(10,1,1),"12/25","Find the kinetic energy at zero extension.",
  "It is ~10(0.8)^2-5(0.8)=2.4~ J.",
  "No further tension acts, so the extra distance is ~2.4/5=0.48~ m.");
ask("Combine both distances","A 2 kg bead is released from extension 0.8 m on a horizontal cord of stiffness 20 N/m. The coefficient is 0.2 and the natural length is 2 m. Find the full stopping distance in m.",
  c,start(16,1,0),"8/5","Test whether the string goes slack.",
  "The initial energy 6.4 J exceeds ~4(0.8)=3.2~ J. The remaining 3.2 J is dissipated on the slack side.",
  "Total travel is ~0.8+3.2/4=1.6~ m. The slack travel is less than 2 m.");
ask("Prevent slackening","A 2 kg mass starts at extension 0.6 m on a horizontal string of stiffness 20 N/m. Find the least coefficient for which it will not pass beyond natural length after release.",
  c,start(12,0,0),"3/10","The threshold is a stop exactly at the boundary.",
  "Equate ~10(0.6)^2=20\\mu(0.6)~. Thus ~\\mu=0.3~.",
  "At that value initial tension 12 N exceeds 6 N friction, so the assumed motion starts.");

section("Descend a rough slope",undefined,10,[16,17,19],
  "A plane slopes down away from an upper anchor. The cord is parallel to the plane. While sliding down, the constant drive before tension is ~D=mg\\sin\\theta-\\mu mg\\cos\\theta~. From rest at natural length the kinetic energy is ~Dx-kx^2/2~. At the stop the direction of impending motion may change, so discard the old friction sign and test rest.",
  ["Return or stay?","A 2 kg particle descends a slope with sine 0.6 and cosine 0.8. The 20 N/m cord starts at natural length. With ~\\mu=0.125~ the drive is ~12-2=10~ N. It stops at ~x=2D/k=1~ m. Tension 20 N exceeds the downhill weight component by 8 N. Static friction can supply only 2 N, so it starts uphill."]);
ask("Normal reaction","A 2 kg slider is attached to a string parallel to a rough slope of sine 0.6. Find the normal reaction in N.",
  d,start(0,0,0),16,"Only the weight contributes into the plane.",
  "The plane has cosine 0.8.",
  "The reaction is ~20(0.8)=16~ N.");
ask("Effective driving force","A 2 kg slider goes down a plane of sine 0.6 and coefficient 0.25. Find the downhill weight component minus friction in N, before subtracting any tension.",
  d,start(4,0,1),8,"Resolve weight in two directions.",
  "The downhill component is 12 N. Friction is ~0.25(16)=4~ N uphill.",
  "This leaves ~12-4=8~ N.");
ask("Find a rough-track maximum","A 2 kg slider moves downhill from natural length at rest with constant drive 10 N before tension. Stiffness is 40 N/m. Find the extension in m at greatest speed.",
  d,start(8,1,0),"1/4","Set the downhill resultant to zero.",
  "The resultant ~10-40x~ falls through zero at 0.25 m.",
  "The kinetic energy rises then falls, giving the maximum there.");
ask("Stopping extension on a slope","A 2 kg slider starts from rest at natural length. The slope has sine 0.6, coefficient 0.25 and an uphill cord of stiffness 40 N/m. Find the extension in m at its first stop.",
  d,start(16,1,1),"2/5","Compute the drive after allowing for friction.",
  "The drive is ~12-0.25(16)=8~ N. Thus ~K=8x-20x^2~.",
  "The positive zero gives ~x=8/20=0.4~ m.");
ask("Static friction at the lower stop","At the first lower stop the uphill tension is 16 N and the downhill component of weight is 12 N. Limiting friction is 4 N. Find the signed friction in N, positive downhill, that maintains equilibrium.",
  d,start(16,0,1),4,"At rest the tendency is uphill.",
  "A 4 N downhill friction balances ~16-12=4~ N.",
  "This equals the limit, so equilibrium is possible with signed friction ~+4~ N.");

section("Climb against both gravity and friction",undefined,12,[21,22,24,26],
  "During upward travel both gravity and friction oppose motion. Write ~B=mg\\sin\\theta+\\mu R~. From rest at extension a the kinetic energy after uphill travel s while taut is ~k[a^2-(a-s)^2]/2-Bs~. If the cord slackens with positive speed, use B alone until the next stop. For a possible return downhill, friction now acts uphill.",
  ["A change before reversal","Take a 2 kg load, sine 0.6, coefficient 0.125, stiffness 20 N/m and initial extension 1.6 m. The uphill resistance is ~12+2=14~ N. At natural length the remaining kinetic energy is ~25.6-14(1.6)=3.2~ J. It travels another ~3.2/14=8/35~ m uphill. At rest the downhill weight component 12 N exceeds the friction limit of 2 N, so it slides back."]);
ask("Choose the direction","A taut cord draws a block uphill. During this uphill movement which way does sliding friction act?",
  e,start(0,0,0),"Downhill against travel","Identify the relative motion at the contact.",
  "The block slides up relative to the stationary plane.",
  "Friction opposes that motion and acts downhill.",["Uphill towards the anchor","Downhill against travel","Perpendicular to the plane"]);
ask("Initial uphill acceleration","A 2 kg load on a plane of sine 0.6 is released at extension 1.2 m. Stiffness is 20 N/m and friction magnitude 2 N. Find the initial uphill acceleration in metres per second squared.",
  e,start(3,0,0),5,"Compare tension with the combined resistance.",
  "Tension is 24 N. The resisting forces sum to ~12+2=14~ N.",
  "The uphill acceleration is ~(24-14)/2=5~.");
ask("Peak uphill speed","A 2 kg block moves from rest at extension 1.2 m uphill against constant combined gravity and friction of 16 N. Stiffness is 20 N/m. Give the extension and distance travelled in m at peak speed.",
  e,start(8,0,1),["4/5","2/5"],"The tension decreases as the block climbs.",
  "It equals 16 N at ~x=16/20=0.8~ m, then falls below the resistance.",
  "The block has then travelled ~1.2-0.8=0.4~ m.","ordered");
ask("Still taut at the upper stop","A block climbs from rest at extension 1.2 m. Stiffness is 20 N/m and the combined downhill resistance is 14 N. Find the remaining extension in m at the first stop.",
  e,start(16,0,0),"1/5","Find travel before converting back to extension.",
  "The energy equation is ~K=10[1.44-(1.2-s)^2]-14s=10s-10s^2~.",
  "The first positive zero is ~s=1~ m. Remaining extension is ~1.2-1=0.2~ m.");
ask("Set a slackness threshold","A cord of stiffness 20 N/m draws a load uphill against 14 N combined resistance. Find the initial extension in m required to arrive at natural length with exactly zero speed after starting from rest.",
  e,start(12,1,0),"7/5","Equate the full stored energy to the opposing work.",
  "For positive a solve ~10a^2=14a~.",
  "Thus ~a=1.4~ m. The starting tension of 28 N exceeds the resistance.");
ask("A slack interval on a slope","A 2 kg load reaches natural length moving uphill with kinetic energy 3.2 J. It then moves against gravity component 12 N and friction 2 N. Find the extra travel in m.",
  e,start(16,1,0),"8/35","Do not extend the tension equation into the slack interval.",
  "The remaining kinetic energy supplies work against 14 N.",
  "The extra travel is ~3.2/14=8/35~ m.");
ask("Restart with a different friction sign","A 2 kg load stops at zero extension on a slope with downhill weight component 12 N. Friction has limit 4 N. Find the initial downhill acceleration in metres per second squared as motion restarts.",
  e,start(16,1,1),4,"The tendency is now downhill.",
  "The force required to hold the block is 12 N, beyond the limit. Sliding friction acts uphill.",
  "Hence ~a=(12-4)/2=4~ downhill.");

section("Exit check",undefined,7,[28,29,30],
  "Before each moving interval write the direction, active tension and friction magnitude. Terminate the interval at the first accessible zero of kinetic energy or at a change of constraint. Friction always dissipates energy according to distance travelled, including a return journey.",
  ["Out and back","A block slides 0.9 m downhill and 0.4 m uphill on a track with constant friction 3 N. The net displacement is 0.5 m downhill. The distance is 1.3 m, so friction has removed ~3(1.3)=3.9~ J. Its work is negative on both parts."]);
ask("Exit · limiting extension","A 2 kg block on a horizontal bench has coefficient 0.4 and a 20 N/m string. Give the largest extension in m that permits rest.",
  a,start(10,1,1),"2/5","Compare the required tension with the friction limit.",
  "Limiting friction is ~0.4(20)=8~ N.",
  "Solve ~20x=8~ for ~x=0.4~ m.");
ask("Exit · a complete horizontal journey","A block is released at 0.8 m extension of a 20 N/m horizontal cord of natural length 2 m. Friction is 5 N. Give total travel and slack travel in m.",
  c,start(16,1,1),["32/25","12/25"],"Check the boundary before using the full energy.",
  "Initial energy 6.4 J exceeds ~5(0.8)=4~ J. All 6.4 J are eventually lost to friction, so total travel is ~6.4/5=1.28~ m.",
  "Slack travel is ~1.28-0.8=0.48~ m, within the 2 m available.","ordered");
ask("Exit · after a downhill leg","A descending 2 kg block stops with tension 20 N uphill, weight component 12 N downhill and friction limit 2 N. Find the initial acceleration uphill in metres per second squared on reversal.",
  d,start(16,0,0),3,"First test whether rest is possible.",
  "The 8 N imbalance exceeds the limit. Friction acts downhill as the block moves up.",
  "The uphill acceleration is ~(20-12-2)/2=3~.");

export const fmElasticFrictionDeck=assemble(advancedLessons.find(l=>l.id==="fmElasticFriction")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A block pauses on a rough slope. Will it stay there, reverse or pass into a slack interval?",
  objective:"Use force and work to decide which event occurs first and whether a new motion starts.",
  success:"I can test limiting equilibrium and change both friction and tension rules at the correct boundary.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A 2 kg slider is attached to an uphill cord of natural length 2 m and stiffness 20 N/m. The slope has sine 0.6, coefficient 0.125 and g = 10 metres per second squared. Release it from rest at extension 1.8 m. Find the uphill acceleration at release. Calculate the kinetic energy at natural length and further uphill travel. Test the resulting stop and find the initial acceleration if the direction reverses.",
  examples,notes:[
    ["Static","Friction at rest takes only the magnitude required up to its limit."],
    ["Sliding","Oppose travel with the full sliding resistance."],
    ["Energy","Use total path length for work lost against constant friction."],
    ["Boundary","Test zero extension before extending a taut calculation."],
    ["Stop","Recalculate the force needed to stay at rest."]
  ]
});
