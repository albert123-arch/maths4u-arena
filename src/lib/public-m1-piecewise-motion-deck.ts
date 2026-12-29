import {advancedLessons} from "./public-advanced-lessons";
import type {M1PiecewiseMotionModel} from "./public-m1-piecewise-motion-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1PiecewiseMotionModel>();
const join="m1CarryState",cruise="m1CruiseStop",gap="m1CloseGap",delay="m1LateStart",meet="m1RepeatedMeet";
const start=(...v:number[])=>[...v,0];

section("Pass the final state to the next stage",undefined,10,[1,2,4,5],
  "Choose a fixed origin, positive direction and main clock. At a change of acceleration with no sudden impact, carry the position and velocity into the next stage. If the change is at ~t=T~, the elapsed time for the new stage is ~t-T~. Use constant acceleration formulae separately on each uniform stage.",
  ["A cart enters a level track","From rest a cart accelerates at ~3\\,\\mathrm{m\\,s^{-2}}~ for 2 s then moves at constant velocity. At the join it has travelled ~\\frac12(3)(2^2)=6~ m and reached 6 m/s. When the clock reads 5 s the position is ~6+6(5-2)=24~ m from the start."]);
ask("Record the boundary data","A particle starts at rest at the origin and accelerates at ~2\\,\\mathrm{m\\,s^{-2}}~ for 4 s before cruising. At the join, give its position in metres and then its velocity in m/s.",
  join,start(8,1,0),[16,8],"Use only the first stage.",
  "From rest, ~s=\\frac12(2)(4^2)=16\\,\\mathrm m~.",
  "The velocity carried forward is ~v=2(4)=8\\,\\mathrm{m\\,s^{-1}}~.","ordered");
ask("Read the main clock","A slider starts from rest at the origin with acceleration ~2\\,\\mathrm{m\\,s^{-2}}~ for 2 s and then cruises at constant velocity. Find its position in metres when the main clock reads 7 s.",
  join,start(14,0,0),24,"The second stage lasts less than 7 s.",
  "At 2 s the position is 4 m and the velocity is 4 m/s. The cruise lasts ~7-2=5~ s.",
  "Hence the position is ~4+4(5)=24\\,\\mathrm m~.");
ask("Start with a non-zero speed","A van moves at 5 m/s for 3 s then accelerates uniformly at ~2\\,\\mathrm{m\\,s^{-2}}~ for 4 s in the same direction. Find the total distance in metres.",
  join,start(12,1,0),51,"Keep the 5 m/s as the initial velocity of the second stage.",
  "The cruise contributes 15 m. Acceleration then gives ~5(4)+\\frac12(2)(4^2)=36~ m.",
  "The distances add to ~15+36=51\\,\\mathrm m~.");
ask("Change the acceleration","A trolley starts at rest with acceleration ~2\\,\\mathrm{m\\,s^{-2}}~ for 4 s. It then has acceleration ~-1\\,\\mathrm{m\\,s^{-2}}~ for 3 s. Give final velocity in m/s and total displacement in metres.",
  join,start(14,1,1),[5,"71/2"],"Use the velocity at 4 s to start the second calculation.",
  "At the join ~v=8~ m/s and ~s=16~ m. The final velocity is ~8-3=5~ m/s.",
  "The total displacement is ~16+8(3)-\\frac12(3^2)=35.5\\,\\mathrm m~.","ordered");
ask("Turn during the second stage","A bead starts from rest at the origin with acceleration ~2\\,\\mathrm{m\\,s^{-2}}~ for 2 s followed by ~-1\\,\\mathrm{m\\,s^{-2}}~ for 6 s. At the end give displacement and total distance in metres.",
  join,start(16,0,1),[10,14],"Find how long the second acceleration takes to bring the bead to rest.",
  "The join is at 4 m with velocity 4 m/s. In 4 s more it reaches rest another ~4(4)-\\frac12(4^2)=8~ m ahead.",
  "It then travels 2 m back in 2 s. Displacement is ~12-2=10~ m and distance is ~12+2=14~ m.","ordered");

section("Plan an acceleration, cruise and stop",undefined,10,[6,8,9],
  "For motion in one direction with uniform acceleration from rest, steady speed ~V~ and uniform braking to rest, the velocity graph has two triangles and a rectangle. If their durations are ~p,q,r~, the distance is ~D=V\\left(\\frac p2+q+\\frac r2\\right)~. The clock reads ~p+q+r~ at the stop.",
  ["Recover the cruise duration","A cart takes 4 s to reach 8 m/s uniformly and 2 s to brake uniformly to rest. The two triangles cover ~16+8=24~ m. If the total distance is 72 m, the cruise covers 48 m in 6 s. Total time is 12 s."]);
ask("Sum three areas","A trolley accelerates uniformly from rest to 6 m/s in 2 s, cruises for 2 s and brakes uniformly to rest over 4 s. How many metres does it travel?",
  cruise,start(16,0,0),30,"Sketch the velocity graph with joins at 2 and 4 seconds.",
  "The three areas are ~\\frac12(2)(6)=6~, ~2(6)=12~ and ~\\frac12(4)(6)=12~ metres.",
  "Total distance is ~6+12+12=30\\,\\mathrm m~.");
ask("Move the brake point","A cart reaches 10 m/s uniformly from rest at 2 s and stops at 8 s. It cruises until braking uniformly. How many extra metres does it travel if braking starts at 6 s instead of 4 s?",
  cruise,start(12,1,1),10,"Compare the gain in cruise area with the loss of braking area.",
  "The extra 2 s of cruising adds 20 m. The braking triangle loses ~\\frac12(2)(10)=10~ m.",
  "Net gain is ~20-10=10\\,\\mathrm m~.");
ask("Recover maximum speed","A lift starts from rest, accelerates uniformly for 3 s, travels at constant speed for 5 s and slows uniformly to rest in 1 s. It rises 35 m. Find its maximum speed in m/s.",
  cruise,start(8,0,1),5,"Let the height of the velocity graph be V.",
  "The distance gives ~35=V\\left(\\frac32+5+\\frac12\\right)=7V~.",
  "Its maximum speed is ~V=5\\,\\mathrm{m\\,s^{-1}}~.");
ask("Infer the start of braking","A train accelerates uniformly from rest to 12 m/s in 4 s, cruises for a time and brakes uniformly to rest in 6 s. It covers 144 m. At what main clock time in seconds does braking begin?",
  cruise,start(8,1,0),11,"Find the two triangular distances first.",
  "The triangles cover ~\\frac12(4+6)(12)=60~ m. The cruise lasts ~\\frac{144-60}{12}=7~ s.",
  "Braking begins ~4+7=11~ seconds after departure.");
ask("Find the braking acceleration","A scooter accelerates uniformly from rest to 9 m/s over 4 s and then cruises for 6 s before braking uniformly to rest. The full trip is 99 m. Find its signed braking acceleration in metres per second squared with forward positive.",
  cruise,start(14,1,0),"-3/2","Recover the duration of the final triangle.",
  "The first stages cover ~18+54=72~ m. Braking covers 27 m, so its duration is ~2(27)/9=6~ s.",
  "The acceleration is ~\\frac{0-9}{6}=-\\frac32\\,\\mathrm{m\\,s^{-2}}~.");

section("Measure both positions from one origin",undefined,10,[11,12,13,15],
  "Let ~s_A~ and ~s_B~ be positions measured along the same axis at the same time. The signed gap is ~s_B-s_A~. Separation is its magnitude. They are level when the gap is zero. For constant velocities, the gap changes at rate ~v_B-v_A~.",
  ["Approach from opposite directions","Markers are 45 m apart. A starts at the left marker at 4 m/s and B at the right marker at 5 m/s towards A. With right positive, ~4t=45-5t~. They pass after 5 s, 20 m from the left marker."]);
ask("Close a gap from both ends","A and B start 16 m apart and move towards one another at constant speeds of 4 m/s each. How many seconds pass before they meet?",
  gap,start(4,0,0),2,"Each second both particles reduce the gap.",
  "Taking A’s start as the origin, the positions are ~4t~ and ~16-4t~.",
  "Solving ~8t=16~ gives ~t=2~ s.");
ask("Overtake in the same direction","A starts at the origin at 6 m/s. At the same time B is 16 m ahead moving at 2 m/s in the same direction. Both speeds stay constant. Find the time in seconds and then the position in metres at which A draws level.",
  gap,start(8,1,1),[4,24],"Use the difference of the speeds as the closing rate.",
  "The gap is ~16+2t-6t=16-4t~. It vanishes at 4 s.",
  "The common position is ~6(4)=24\\,\\mathrm m~.","ordered");
ask("After they pass","On parallel tracks A has position ~4t~ and B has position ~16-4t~ in metres for time ~t~ seconds. Find the separation in metres at 5 s.",
  gap,start(10,0,0),24,"A signed gap can become negative.",
  "The two positions are 20 m and ~-4~ m.",
  "The separation is ~|-4-20|=24\\,\\mathrm m~.");
ask("Find a second velocity","At time zero a runner passes a marker at 7 m/s. A second runner starts simultaneously 18 m ahead in the same direction. They draw level at 6 s. Find the second runner’s constant speed in m/s if the first maintains 7 m/s.",
  gap,start(12,1,1),4,"The second runner travels 18 m less to reach the same point.",
  "The first runner covers 42 m, so the second covers ~42-18=24~ m.",
  "The second speed is ~24/6=4\\,\\mathrm{m\\,s^{-1}}~.");
ask("Find two times at a set separation","Particles moving on parallel tracks have positions ~s_A=5t~ and ~s_B=24-t~ in metres for ~0\\le t\\le8~ seconds. Find both times in seconds when the separation is 6 m.",
  gap,start(6,0,0),[3,5],"An absolute difference of six allows either sign.",
  "Use ~|24-6t|=6~. The positive gap gives ~t=3~ s.",
  "The negative gap gives ~24-6t=-6~, so ~t=5~ s. Both times are in the interval.");

section("Start the second clock later",undefined,10,[16,18,19],
  "If B waits at its start until time ~d~, its moving time is ~t-d~ for ~t\\ge d~. Before departure its position is constant. For a uniform acceleration from rest use ~s_B=s_B(0)+\\frac12a_B(t-d)^2~ only after the delay. Test any proposed meeting against both time intervals.",
  ["A head start","A travels steadily from a gate at 5 m/s. B leaves the same gate 3 s later at 8 m/s. At a later meeting ~5t=8(t-3)~, giving ~t=8~ s after A starts. B travels for 5 s and both cover 40 m."]);
ask("Distinguish the clocks","A runs from a line at 3 m/s. B starts from that line 2 s later and runs at 6 m/s. Both run steadily in the same direction. At the catch, give the time since A started and then the time since B started, in seconds.",
  delay,start(8,0,0),[4,2],"B has been moving for two seconds less.",
  "Solve ~3t=6(t-2)~ to get ~3t=12~ and ~t=4~ s.",
  "B has run for ~4-2=2~ s. Both runners are 12 m from the line.","ordered");
ask("Read before departure","A starts from a gate at 3 m/s and B waits at the gate for 2 s before starting at 6 m/s. What is their separation in metres 1.5 s after A starts?",
  delay,start(3,0,0),"9/2","Which position rule applies to B before 2 s?",
  "B is still at the gate. A is ~3(1.5)=4.5~ m from it.",
  "The separation is ~4.5\\,\\mathrm m~. Extending B’s later formula backwards would give an impossible position here.");
ask("Test a quadratic catch","A moves from the origin at 3 m/s. B starts from rest there 2 s later and accelerates uniformly in the same direction at ~6\\,\\mathrm{m\\,s^{-2}}~. Find the time in seconds from A’s start until B catches A.",
  delay,start(8,0,1),4,"Write B’s displacement in terms of the time since B started.",
  "For ~t\\ge2~, solve ~3t=3(t-2)^2~, giving ~(t-1)(t-4)=0~.",
  "At 1 s B is still waiting. The valid meeting is at 4 s, with both at 12 m.");
ask("Infer the delay","A passes a marker at 4 m/s. B passes it later at 7 m/s and catches A 56 m beyond it. Both velocities are constant. How many seconds after A did B pass the marker?",
  delay,start(6,1,0),6,"Each journey covers the same length in a different time.",
  "A takes ~56/4=14~ s. B takes ~56/7=8~ s.",
  "The difference is ~14-8=6~ s.");
ask("Choose an acceleration to meet a deadline","A cart travels at 5 m/s from the origin. A second cart starts from rest at the origin 2 s later. It must draw level at 8 s after the first cart left. Find the second cart’s constant acceleration in metres per second squared.",
  delay,start(12,0,1),"20/9","The second cart must cover 40 m in 6 s.",
  "The first cart reaches ~5(8)=40~ m and the second has ~8-2=6~ s of motion.",
  "Set ~\\frac12a(6^2)=40~, giving ~a=\\frac{20}{9}\\,\\mathrm{m\\,s^{-2}}~.");

section("Distinguish a meeting from matching velocities",undefined,13,[21,22,24,27],
  "Intersections of position graphs give meetings. Matching gradients give equal velocities, which can occur at different positions. If the signed gap is a quadratic, inspect its vertex, its zeroes and the time interval. For the smallest separation, minimise the magnitude of the gap.",
  ["Which event comes first?","On parallel tracks ~s_A=t^2~ and ~s_B=8t-12~ in SI units. Meetings satisfy ~(t-2)(t-6)=0~. At ~t=4~ s both velocities are 8 m/s, but the positions are 16 and 20 m. B has its greatest lead between the meetings then."]);
ask("Find the two encounters","Two particles in parallel lanes have positions ~s_A=t^2~ and ~s_B=4t-3~ metres for ~0\\le t\\le8~ seconds. Find both times in seconds when they are level.",
  meet,start(2,0,0),[1,3],"Equate positions and solve the quadratic.",
  "The gap vanishes when ~t^2-4t+3=(t-1)(t-3)=0~.",
  "The particles are level at 1 s and again at 3 s.");
ask("Compare the gradients","In SI units ~s_A=t^2~ and ~s_B=6t-5~. Give the time in seconds at which velocities agree, then the separation in metres at that time.",
  meet,start(6,1,0),[3,4],"Differentiate both expressions, then return to the positions.",
  "The velocities are ~2t~ and 6. They agree at 3 s.",
  "At 3 s the positions are 9 m and 13 m, so the separation is ~13-9=4\\,\\mathrm m~.","ordered");
ask("Reject a meeting in the past","On ~0\\le t\\le8~ seconds A and B have positions ~t^2~ and ~6t+7~ in metres. Find the time in seconds when they are level.",
  meet,start(14,1,1),7,"A root outside the motion interval is inadmissible.",
  "Equate the positions and factor ~t^2-6t-7=(t-7)(t+1)~.",
  "The root ~-1~ lies outside the interval. At 7 s both positions are 49 m.");
ask("Find B’s greatest lead","Positions in metres are ~s_A=t^2~ and ~s_B=6t-5~. Find the greatest lead in metres that B has over A between the two meetings at 1 s and 5 s.",
  meet,start(6,1,0),4,"Complete the square in the signed gap.",
  "The lead of B is ~6t-5-t^2=4-(t-3)^2~.",
  "This reaches 4 m at 3 s, which is inside the specified interval.");
ask("A single contact","Particles on parallel tracks have positions ~s_A=t^2~ and ~s_B=kt-16~ in SI units. They are level exactly once for ~t\\ge0~ and ~k>0~. Find ~k~.",
  meet,start(8,1,0),8,"The meeting equation has product of roots 16 and positive sum.",
  "If two distinct real roots existed, both would be positive. One contact requires a repeated root of ~t^2-kt+16=0~.",
  "Set ~k^2-64=0~. With ~k>0~ this gives ~k=8~, and contact occurs at 4 s.");
ask("A reversal of the lead","A has position ~t^2~ and B has position ~4t-3~ in SI units for ~0\\le t\\le4~. Which particle is ahead at 2 s and which is ahead at 4 s?",
  meet,start(4,0,0),"B then A","Compare positions at each specified time.",
  "At 2 s, A is at 4 m and B is at 5 m. B is ahead.",
  "At 4 s, A is at 16 m and B is at 13 m. A has passed B.",
  ["A then A","A then B","B then A","B then B"]);
ask("Find the closest approach","Along parallel lanes ~s_A=t^2+8~ and ~s_B=4t+1~ in SI units on ~0\\le t\\le6~. Give the time of closest approach in seconds and the smallest separation along the lanes in metres.",
  meet,start(4,0,1),[2,3],"Write the position difference as a square plus a constant.",
  "Here ~s_A-s_B=t^2-4t+7=(t-2)^2+3~. It stays positive, so it equals the separation.",
  "The minimum occurs at 2 s, where the separation is 3 m.","ordered");

section("Exit check · validate the interval",undefined,7,[28,29,30],
  "For each candidate time, check which formula applies to each particle. Substitute into both positions and state which clock your answer uses. To test a claim about equal velocities, compare the gradients separately.",
  ["A catch after a join","A starts from rest at ~2\\,\\mathrm{m\\,s^{-2}}~ for 3 s and then cruises. B leaves the same mark at time zero at 4 m/s. In the first stage ~t^2=4t~ gives a later root of 4 s, outside that stage. Instead use ~9+6(t-3)=4t~, giving a valid catch at 4.5 s and 18 m."]);
ask("Exit · carry a position","A sled accelerates uniformly from 2 to 10 m/s over 4 s then travels steadily until the clock reads 9 s. Find its displacement from the start in metres.",
  join,start(14,1,0),74,"Use the mean velocity in the first stage.",
  "The accelerating stage gives ~\\frac12(2+10)(4)=24~ m.",
  "Cruising adds ~10(9-4)=50~ m. Total displacement is 74 m.");
ask("Exit · recover the common position","A runs from the start at 4 m/s. B leaves the same start 3 s later at 10 m/s. Both speeds are constant in the same direction. Give the catch time after A starts in seconds and then the position in metres.",
  delay,start(8,0,0),[5,20],"Use the main clock in both equations.",
  "Set ~4t=10(t-3)~ to get ~6t=30~, so the main clock reads 5 s.",
  "A covers ~4(5)=20~ m. B covers ~10(5-3)=20~ m too.","ordered");
ask("Exit · choose the correct stage","A and B leave the same line together. A accelerates from rest at ~2\\,\\mathrm{m\\,s^{-2}}~ for 4 s then cruises. B travels steadily at 6 m/s. At what positive time in seconds does A draw level with B?",
  join,start(8,1,0),8,"Check whether the first-stage equation gives a valid later meeting.",
  "Initially ~t^2=6t~ has positive root 6, outside the first 4 s. A then cruises at 8 m/s from position 16 m.",
  "Solve ~16+8(t-4)=6t~. This gives ~t=8~ s and both particles are at 48 m.");

export const m1PiecewiseMotionDeck=assemble(advancedLessons.find(l=>l.id==="m1PiecewiseMotion")!,groups,cards,{model:meet,seed:start(6,1,0)},{
  hook:"Two runners are moving equally fast in the same direction. Does that tell you whether one has caught the other?",
  objective:"Join successive stages of motion and compare two particles using one origin and a shared clock.",
  success:"I can justify a stage formula, account for a delay and check every proposed meeting against both positions.",
  codes:"9709 Mechanics · 4.2 Kinematics · Stages and two particles",
  homework:"A cart starts from rest, accelerates uniformly to 8 m/s in 4 s, cruises for 6 s and stops uniformly in 2 s. Find total distance. A cyclist rides at 5 m/s and a second leaves the same point 4 s later at 9 m/s. Find the catch time after the first leaves. For positions ~t^2~ and ~7t-10~ in SI units, find the meeting times and the time of equal velocities.",
  examples,notes:[
    ["Join","Keep the position and velocity unless a sudden change is stated."],
    ["Clock","After time ~T~, use elapsed time ~t-T~."],
    ["Separation","Measure ~|s_B-s_A|~ at one instant."],
    ["Meeting","Solve ~s_A=s_B~ and test the time interval."],
    ["Equal velocities","Compare the gradients of the position graphs."]
  ]
});
