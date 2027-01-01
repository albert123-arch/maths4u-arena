import {advancedLessons} from "./public-advanced-lessons";
import type {FMElasticTurnsModel} from "./public-fm-motion-maximum-speed-and-turning-points-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMElasticTurnsModel>();
const a="fmElasticTurnsDrop",b="fmElasticTurnsOffset",c="fmElasticTurnsLaunch",d="fmElasticTurnsIncline",e="fmElasticTurnsCompression";
const start=(...v:number[])=>[...v,0];

section("From force to speed",undefined,10,[1,2,4],
  "Use ~g=10~ metres per second squared and neglect resistance throughout. For a hanging mass on a taut light string measure extension x downwards. The instantaneous acceleration satisfies ~ma=mg-kx~. Since tension changes with x, use energy for speed. From rest at natural length ~mgx=\\tfrac12mv^2+\\tfrac12kx^2~. Thus ~v^2=2gx-(k/m)x^2~.",
  ["Two measurements on one descent","A 1 kg particle descends from natural length on a cord of stiffness 20 N/m. At ~x=0.2~ m its acceleration is ~10-20(0.2)=6~ downwards. Its squared speed is ~20(0.2)-20(0.2)^2=3.2~. At 0.8 m the squared speed is again 3.2, but acceleration is now 6 upwards."]);
ask("Start from natural length","A 1 kg bead is released on a vertical cord at zero extension. Taking down as positive, find its acceleration at release in metres per second squared.",
  a,start(0,0,0),10,"First evaluate the tension.",
  "At the natural length the cord exerts zero force.",
  "Its weight is the only force, giving ~a=g=10~.");
ask("A changing resultant","A mass of 1 kg is moving down on a cord of stiffness 20 N/m. At extension 0.3 m, find its acceleration in metres per second squared, positive down.",
  a,start(4,0,0),4,"Calculate tension at the stated instant.",
  "The tension is ~20(0.3)=6~ N and the weight is 10 N.",
  "Thus ~a=(10-6)/1=4~.");
ask("Recover speed squared","A 1 kg mass starts from rest with a vertical cord just straight. Stiffness is 20 N/m. Find the squared speed in SI units after a descent of 0.4 m.",
  a,start(6,0,0),"24/5","Subtract stored energy from gravitational energy released.",
  "Gravity supplies 4 J and the string stores ~10(0.4)^2=1.6~ J.",
  "Hence ~v^2=2(4-1.6)/1=4.8~.");
ask("Scale the mass","A 2 kg load is released at natural length on a vertical 20 N/m cord. Write ~v^2=Ax-Bx^2~ in SI units during descent. Give A and B in order.",
  a,start(10,1,0),[20,10],"Divide the energy equation by half the mass.",
  "The equation is ~20x=v^2+10x^2~.",
  "Rearranging gives ~v^2=20x-10x^2~, so ~A=20~ and ~B=10~.","ordered");
ask("The first lower stop","A 1 kg mass falls from rest at the natural length of a vertical 40 N/m cord. Find the first positive extension in m at which it comes to rest.",
  a,start(16,0,1),"1/2","At the lower end all gravitational energy lost is stored.",
  "Solve ~10x=20x^2~ for x, obtaining 0 and 0.5.",
  "The zero root is the start. The first positive turning extension is 0.5 m.");

section("Move away from equilibrium",undefined,10,[6,7,9,10],
  "The equilibrium extension is ~e=mg/k~. Completing the square in the energy gives ~V=\\tfrac12k(x-e)^2-\\tfrac12ke^2~. If released from rest at a distance d from equilibrium while remaining taut, the opposite turning position is the same distance on the other side. Speed is greatest at the intervening minimum of V.",
  ["Start below balance","A 1 kg particle on a 20 N/m cord is released at extension 0.75 m. Here ~e=0.5~ m, so it accelerates upwards. The first other turning extension is ~0.5-0.25=0.25~ m, still positive. At balance the squared speed reaches ~20(0.25)^2=1.25~. The velocity there is upwards."]);
ask("Compare three events","A load is released from rest at a positive extension smaller than the equilibrium extension. It remains taut. Where is its speed greatest on the first descent?",
  b,start(0,0,0),"At the equilibrium extension","Track the change from downward to upward acceleration.",
  "Before balance weight dominates and speed increases. Beyond balance the upward resultant reduces speed.",
  "Consequently maximum speed occurs at the equilibrium extension.",["At the release point","At the equilibrium extension","At the lower turning point"]);
ask("Initial offset","A 1 kg mass on a 20 N/m vertical cord begins at extension 0.25 m. Find the distance in m from its equilibrium position.",
  b,start(4,0,0),"1/4","First balance tension and weight.",
  "The equilibrium extension is ~10/20=0.5~ m.",
  "The starting distance from equilibrium is ~0.5-0.25=0.25~ m.");
ask("Speed through balance","A mass of 1 kg hangs on a 20 N/m cord and is released from extension 0.75 m. Find the greatest squared speed in SI units.",
  b,start(8,1,0),"5/4","Use the starting displacement from equilibrium.",
  "The initial offset is ~0.75-0.5=0.25~ m. The available energy at balance is ~10(0.25)^2~ J.",
  "Multiplying by ~2/m~ gives ~v^2_{\\max}=1.25~.");
ask("A second rest position","A 2 kg mass is released at extension 0.75 m on a vertical cord of stiffness 20 N/m. Find the next extension in metres at which it is at rest.",
  b,start(16,0,1),"5/4","Reflect the start across the equilibrium position.",
  "Balance occurs at ~20/20=1~ m. Release is 0.25 m above it.",
  "The opposite extension is ~1+0.25=1.25~ m and the whole path is taut.");
ask("Can the cord stay taut?","A 2 kg particle rests momentarily at the lower turn, extension 1.25 m on a 20 N/m cord. Find the minimum tension in N before the next descent begins.",
  b,start(16,1,1),15,"Evaluate the pull at the highest point.",
  "Equilibrium extension is 1 m. The upper turn is at ~1-0.25=0.75~ m.",
  "Minimum tension is ~20(0.75)=15~ N. Positive tension validates the model.");

section("Launch with nonzero speed",undefined,11,[11,12,14,15],
  "A mass starts at natural length with downward speed u. Now ~v^2=u^2+2gx-(k/m)x^2~. Find the vertex and compare with the starting point. For a turning point set the squared speed to zero, then retain the first root reached along the motion with the assumed elastic force valid.",
  ["An exact radical for a turn","A 1 kg particle starts down at 3 m/s on a 20 N/m string. Thus ~v^2=9+20x-20x^2=14-20(x-0.5)^2~. The maximum squared speed is 14. The first turn is at ~x=0.5+\\sqrt{7/10}~ m. The smaller root is negative and lies outside the taut descent."]);
ask("Carry the initial energy","A 1 kg particle starts downwards at 3 m/s when its vertical string is at natural length. Find the initial kinetic energy in J.",
  c,start(0,0,0),"9/2","Keep the initial speed term.",
  "Kinetic energy is ~mu^2/2~.",
  "Here it equals ~1(3)^2/2=4.5~ J.");
ask("Evaluate a launch","A 1 kg particle starts downwards at 4 m/s on a vertical 20 N/m string at its natural length. Find its squared speed in SI units at extension 0.5 m.",
  c,start(3,1,0),21,"Include both the initial speed and the work done since launch.",
  "The equation is ~v^2=16+20x-20x^2~.",
  "At 0.5 m this gives ~16+10-5=21~.");
ask("Change the stiffness","A 1 kg load leaves the natural position at 4 m/s downwards on a 40 N/m cord. Give the extension in m at maximum speed and the maximum squared speed in SI units.",
  c,start(8,1,1),["1/4","37/2"],"Complete the square.",
  "Write ~16+20x-40x^2=18.5-40(x-0.25)^2~.",
  "The peak occurs at 0.25 m with squared speed 18.5. This point lies on the descent.","ordered");
ask("Recover the incoming speed","A 1 kg mass on a 40 N/m vertical string has squared speed 8 at extension 0.6 m. It was projected downwards from natural length. Find the squared projection speed in SI units.",
  c,start(12,0,1),"52/5","Rearrange the energy equation for the constant term.",
  "Substitute ~8=u^2+20(0.6)-40(0.6)^2~.",
  "Hence ~u^2=8-12+14.4=10.4~.");
ask("Design a stopping length","A 1 kg mass is sent downwards at 4 m/s from natural length. Find the cord stiffness in N/m needed for the first turn at extension 1 m.",
  c,start(16,1,0),36,"Equate the initial kinetic energy plus the weight’s work to elastic energy.",
  "At the turn ~8+10=k(1)^2/2~.",
  "Thus ~k=36~ N/m. The other root of ~16+20x-36x^2=0~ is negative.");

section("Descend a smooth slope",undefined,10,[16,17,19],
  "A particle moves downhill along a smooth plane of inclination ~\\theta~ with a cord parallel to the plane, fixed uphill. Gravity does work ~mgx\\sin\\theta~ over distance x. The normal reaction does no work. Replace g along the track by ~g\\sin\\theta~ in the descent calculation.",
  ["A shorter first descent","A 2 kg particle starts from rest at natural length. Take ~\\sin\\theta=0.6~ and ~k=20~ N/m. The downhill drive is 12 N and ~v^2=12x-10x^2~. It reaches a maximum of 3.6 in squared speed at ~x=0.6~ m. The first positive zero is 1.2 m. The vertical drop to that turn is 0.72 m."]);
ask("Which distance gives the work?","A 2 kg particle moves 0.5 m down a smooth incline of sine 0.6. Find the work done by gravity in J.",
  d,start(0,0,0),6,"Use the vertical drop.",
  "The drop is ~0.5(0.6)=0.3~ m.",
  "The work done is ~20(0.3)=6~ J.");
ask("Acceleration along the cord","A 2 kg particle is descending a slope of sine 0.6 against a parallel 20 N/m cord. At extension 0.4 m find the acceleration in metres per second squared, downhill positive.",
  d,start(4,0,0),2,"Resolve the weight along the plane.",
  "Weight supplies 12 N downhill while tension supplies ~20(0.4)=8~ N uphill.",
  "The acceleration is ~(12-8)/2=2~ downhill.");
ask("Vertex on a steeper track","A 2 kg particle descends from rest at zero extension on a slope of sine 0.8. Its cord is parallel to the slope with stiffness 20 N/m. Find the extension in m at peak speed.",
  d,start(8,1,0),"4/5","Look for the change of sign of the resultant.",
  "Balance requires ~20x=20(0.8)=16~.",
  "Thus ~x=0.8~ m. The resultant changes from downhill to uphill there.");
ask("Peak energy on a slope","A 2 kg particle starts from rest with a just-straight 40 N/m cord along a plane of sine 0.8. Find the maximum squared speed in SI units.",
  d,start(8,1,1),"16/5","Find the balance point along the slope.",
  "The vertex occurs at ~16/40=0.4~ m. The energy equation gives ~v^2=16x-20x^2~.",
  "Substitution gives ~6.4-3.2=3.2~.");
ask("Distinguish drop and travel","A 2 kg mass falls along a smooth slope of sine 0.6 from natural length at rest against a 40 N/m cord. Give its distance along the slope and its vertical drop at the first turn, in m.",
  d,start(16,0,1),["3/5","9/25"],"Use the positive root and then project that distance.",
  "At the turn ~12x=20x^2~, giving ~x=0.6~ m.",
  "The vertical drop is ~0.6(0.6)=0.36~ m.","ordered");

section("A horizontal spring",undefined,12,[21,22,24,26],
  "Measure signed deformation x from natural length, with positive direction away from the fixed support. For mass m released from compression c on a smooth bench, ~v^2=(k/m)(c^2-x^2)~. The spring stays attached. Its shortest physical length must be positive. Speed is greatest at zero deformation, and the other turn is at extension c.",
  ["A symmetric path","A 1 kg slider is held at 0.4 m compression on a spring of stiffness 25 N/m. It starts with 2 J of elastic energy. At zero deformation ~v=2~ m/s. At extension 0.4 m it is momentarily at rest but ~a=-25(0.4)=-10~ metres per second squared, so it begins to return."]);
ask("Force at a turning point","A slider is released from compression against a spring fixed to its left. Which description applies at that instant?",
  e,start(0,0,0),"Zero speed and rightward acceleration","Separate the initial velocity from the spring thrust.",
  "The slider starts from rest. The compressed spring pushes it away from the left support.",
  "Its speed is zero but its acceleration is rightwards.",["Zero speed and rightward acceleration","Zero speed and zero force","Leftward velocity and rightward force"]);
ask("Evaluate a compression state","A 1 kg slider attached to a 25 N/m spring starts from rest at 0.4 m compression. Find the squared speed in SI units when compression is 0.2 m.",
  e,start(3,0,0),3,"Subtract the remaining elastic energy.",
  "The available squared speed is ~25(0.4^2-0.2^2)~.",
  "This equals ~25(0.12)=3~.");
ask("Reach natural length","A 1 kg mass starts from rest at compression 0.8 m on a 25 N/m spring. What is its speed in m/s at zero deformation?",
  e,start(8,1,0),4,"At natural length all the energy is kinetic.",
  "Equate ~v^2/2=25(0.8)^2/2~.",
  "The positive speed is ~\\sqrt{16}=4~ m/s.");
ask("A stronger spring","A 1 kg mass starts from rest at compression 0.8 m on a horizontal spring of stiffness 100 N/m. Give maximum speed in m/s and acceleration there in metres per second squared.",
  e,start(8,1,1),[8,0],"Look where the elastic energy is smallest.",
  "At natural length ~v_{\\max}=\\sqrt{100(0.8)^2}=8~ m/s.",
  "The spring is unloaded there, so the acceleration is zero.","ordered");
ask("A threshold speed","A 1 kg slider released from 0.4 m compression on a 100 N/m spring must reach a point 0.3 m beyond natural length. Find its squared speed there in SI units.",
  e,start(12,0,1),7,"Check that 0.3 m lies within the range.",
  "Since 0.3 is less than 0.4, the point lies before the turn.",
  "The squared speed is ~100(0.16-0.09)=7~.");
ask("Track the entire journey","A spring of free length 2 m is held at 1.2 m with a slider attached. The slider is released from rest on a smooth bench. Give the final spring length and total distance travelled in m at the next turn.",
  e,start(16,1,1),["14/5","8/5"],"The signed deformations have equal magnitude and opposite signs.",
  "The compression is ~2-1.2=0.8~ m. The next turn is at length ~2+0.8=2.8~ m.",
  "Total travel is ~2.8-1.2=1.6~ m.","ordered");
ask("Detect an inaccessible point","A spring carries a slider from rest at compression 0.4 m on a smooth bench. A proposed target is 0.5 m beyond natural length. What does a negative calculated value of squared speed there imply?",
  e,start(16,0,0),"The slider turns before reaching the target","A real speed squared cannot be negative.",
  "The available energy suffices for at most 0.4 m extension.",
  "The first turn is before the target. No real speed exists there on this journey.",["The slider arrives moving left","The slider arrives with zero acceleration","The slider turns before reaching the target"]);

section("Exit check",undefined,7,[28,29,30],
  "A zero acceleration identifies a possible extreme of speed. A zero speed identifies a possible turn. A zero extension identifies the natural position. Locate each event independently, check the active force law and follow the points in order of travel.",
  ["A test of the model","A descent along a smooth slope of sine 0.6 has ~v^2=12x-15x^2~ from rest at zero extension. The first other zero is 0.8 m. The vertex is halfway at 0.4 m with squared speed 2.4. Hence a reading at 0.9 m cannot belong to this descent. At the turn ~a=6-15(0.8)=-6~, consistent with reversal."]);
ask("Exit · identify both stops","A 1 kg mass falls from rest at the natural length of a 40 N/m vertical cord. Give the extension at maximum speed and that at the lower turn in m.",
  a,start(8,0,1),["1/4","1/2"],"Balance is halfway to the return of zero speed.",
  "Weight balances tension at ~x=10/40=0.25~ m.",
  "Setting ~20x-40x^2=0~ gives the positive turn at 0.5 m.","ordered");
ask("Exit · infer stiffness","A 2 kg load descends from rest at natural length down a plane of sine 0.8. Its first turning extension is 0.8 m. Find the stiffness of the parallel cord in N/m.",
  d,start(16,1,1),40,"Use the endpoint energies.",
  "Gravity supplies ~2(10)(0.8)(0.8)=12.8~ J.",
  "Solve ~k(0.8)^2/2=12.8~ to get ~k=40~ N/m.");
ask("Exit · acceleration at reversal","A 1 kg slider reaches the right turn at extension 0.4 m on a horizontal 25 N/m spring fixed on the left. Give its acceleration in metres per second squared, right positive.",
  e,start(16,0,0),-10,"Use force at the turn.",
  "The pull is ~25(0.4)=10~ N left.",
  "The acceleration is ~-10/1=-10~, even though velocity is zero.");

export const fmElasticTurnsDeck=assemble(advancedLessons.find(l=>l.id==="fmElasticTurns")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can the fastest point, the point of zero tension and the first turning point all be distinguished on one graph?",
  objective:"Derive and interpret a squared-speed expression over a physically possible elastic motion.",
  success:"I can choose the first reachable turning root and verify maximum speed using force direction or a quadratic vertex.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A 2 kg particle is projected down a smooth incline of sine 0.6 at 2 m/s from the natural length of a 40 N/m string fixed uphill. Use g = 10 metres per second squared. Derive squared speed in terms of extension. Find the extension and squared speed at the fastest point. Determine the first turning extension exactly and explain which root must be rejected.",
  examples,notes:[
    ["Force","Use the current extension for acceleration."],
    ["Energy","Include starting speed and deformation."],
    ["Peak","Check that the vertex lies on the journey."],
    ["Turn","Keep the first reachable zero ahead of the particle."],
    ["Validity","A negative squared speed excludes a proposed position."]
  ]
});
