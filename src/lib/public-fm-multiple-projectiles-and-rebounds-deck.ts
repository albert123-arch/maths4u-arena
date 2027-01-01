import {advancedLessons} from "./public-advanced-lessons";
import type {FMFlightStagesModel} from "./public-fm-multiple-projectiles-and-rebounds-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMFlightStagesModel>();
const a="fmFlightStagesTogether",b="fmFlightStagesLater",c="fmFlightStagesFloor",d="fmFlightStagesWall",e="fmFlightStagesRamp";
const start=(...v:number[])=>[...v,0];

section("Same place at the same time",undefined,10,[1,2,4],
  "Use one origin, right and up positive, and a common clock t. Neglect air resistance and use ~g=10~ metres per second squared. A meeting requires both horizontal and vertical coordinates to agree at the same time while the particles are in flight. If both are launched together, gravity contributes the same ~-5t^2~ to both heights and cancels in the relative vertical motion.",
  ["A crossing seen from above","A and B start simultaneously at ground positions 0 and 36 m. Their components are ~(12,18)~ and ~(-6,16)~ m/s. Equal x requires ~12t=36-6t~, so ~t=2~ s and ~x=24~ m. The heights are ~36-20=16~ and ~32-20=12~ m. The balls pass 4 m apart vertically, with no collision."]);
ask("A collision test","Two projectile paths intersect on a drawing. What additional check is essential to establish a collision at that crossing?",
  a,start(0,0,0),"Both particles must be there at the same global time","A path records positions but omits the clock.",
  "Each particle has its own time of arrival at the crossing.",
  "They collide there only if the two arrivals coincide and both flights are still valid.",["Both particles must be there at the same global time","Both launch speeds must be equal","Both particles must be descending"]);
ask("A common horizontal coordinate","A starts at ~x=0~ and moves right at 10 m/s. B starts simultaneously at ~x=30~ m and moves left at 10 m/s. Both remain in flight. When in seconds do their horizontal coordinates agree?",
  a,start(4,0,0),"3/2","Express both positions with the same positive direction.",
  "~x_A=10t~ and ~x_B=30-10t~.",
  "Solving ~20t=30~ gives ~t=3/2~ s.");
ask("Locate the meeting","Two ground launches start 30 m apart, each with upward component 20 m/s and horizontal speed 10 m/s towards the other. With ~g=10~, give the meeting coordinates in metres from the left launch point.",
  a,start(8,0,0),[15,"75/4"],"The two heights agree throughout because the vertical data agree.",
  "They meet horizontally at ~t=30/20=1.5~ s and ~x=15~ m.",
  "The height is ~20(1.5)-5(1.5)^2=75/4~ m, above ground.","ordered");
ask("A vertical miss","Two particles start simultaneously at ground level 40 m apart with horizontal speeds of 10 m/s towards each other. Their upward components are 20 and 17 m/s. What is the vertical separation in metres at equal x?",
  a,start(12,1,1),6,"The common gravitational term cancels in the difference of heights.",
  "The time to equal x is ~40/20=2~ s.",
  "The gap is ~(20-17)(2)=6~ m. Both heights are positive then.");
ask("When do their heights agree?","A starts 6 m above B. Their upward components at simultaneous release are 12 and 15 m/s respectively. When in seconds are their heights equal if both remain airborne?",
  a,start(16,1,0),2,"Work with the difference of heights.",
  "~y_A-y_B=6+(12-15)t=6-3t~.",
  "The difference is zero at ~t=2~ s. Horizontal equality still needs a separate check for collision.");

section("Synchronise delayed launches",undefined,10,[6,7,9,10],
  "If B starts ~\\delta~ seconds after A, its elapsed flight time is ~s=t-\\delta~. Do not apply B’s flight equation for ~t<\\delta~. Include the launch coordinates of each particle. For B, the gravitational displacement is ~-5(t-\\delta)^2~, including the cross term. Check that the proposed time is before either landing.",
  ["One second later","A leaves the ground at ~(10,20)~ m/s. B leaves the ground 30 m to the right one second later at ~(-10,25)~ m/s. At equal x, ~10t=30-10(t-1)~, so ~t=2~ s. A has flown for 2 s and B for 1 s. Both have height 20 m. They meet at ~(20,20)~ m."]);
ask("Set the second clock","A stopwatch starts at A’s release. B is launched 1 s later. When the stopwatch reads 2.4 s, how long has B been flying in seconds?",
  b,start(0,0,0),"7/5","Subtract the delay.",
  "The age of B’s flight is ~s=t-1~.",
  "At ~t=2.4~, the age is ~1.4=7/5~ s.");
ask("Solve for global time","A moves right at 10 m/s from the origin. B starts 1 s later at ~x=40~ m and travels left at 10 m/s. Find the global time in seconds at equal x, assuming both are airborne.",
  b,start(4,1,0),"5/2","Use ~40-10(t-1)~ for B.",
  "~10t=40-10(t-1)=50-10t~.",
  "Hence ~t=5/2~ s, which is after B’s launch.");
ask("Required upward component","A is at height 20 m when B has been in flight for 1 s. B launched from the ground. For ~g=10~, what initial upward velocity in m/s must B have to match A’s height then?",
  b,start(8,0,0),25,"Use B’s own elapsed time for the gravitational drop.",
  "~20=u_B(1)-5(1)^2~.",
  "Thus ~u_B=25~ m/s. This matches height alone.");
ask("Delayed near miss","A starts from ground level with upward speed 20 m/s. B starts from the same level one second later at 16 m/s upwards. Their horizontal coordinates agree 2.5 s after A starts. With ~g=10~, find A’s height minus B’s in metres then.",
  b,start(12,1,1),6,"Evaluate the two heights at ages 2.5 and 1.5 seconds.",
  "A is at ~20(2.5)-5(2.5)^2=18.75~ m. B is at ~16(1.5)-5(1.5)^2=12.75~ m.",
  "The difference is 6 m, so they miss.");
ask("A root before release","A proposed meeting occurs 0.8 s after A starts. B is launched one second after A. Why must this candidate be rejected?",
  b,start(16,0,1),"B has not yet been launched","Check the sign of B’s elapsed time.",
  "Substitution gives ~s=0.8-1=-0.2~ s.",
  "This is outside B’s flight interval, so the flight equations cannot establish a meeting.",["The paths must have the same range","Gravity acts differently on B","B has not yet been launched"]);

section("A smooth floor",undefined,11,[11,12,14,15],
  "For a direct component normal to a fixed smooth surface, the outgoing component is the negative of e times the incoming component, where ~0\\le e\\le1~ is the coefficient of restitution. The tangential component is unchanged. At a horizontal floor the vertical component reverses and the horizontal component stays fixed. Start a fresh clock at contact and add the impact position to later displacements.",
  ["From launch to a second landing","A ball leaves the ground at ~(8,10)~ m/s. After 2 s it hits the floor at ~x=16~ m with velocity ~(8,-10)~ m/s. For ~e=1/2~ the rebound velocity is ~(8,5)~ m/s. The new flight lasts ~2(5)/10=1~ s. The next landing is at ~x=16+8=24~ m, 3 s after release."]);
ask("Resolve the rebound","A smooth floor is struck with velocity ~(8,-10)~ m/s. With ~e=1/2~, give the outgoing velocity components in m/s, horizontal first.",
  c,start(0,0,0),[8,5],"Reverse and scale only the normal component.",
  "The unchanged horizontal component is 8 m/s.",
  "The new upward component is ~-(1/2)(-10)=5~ m/s.","ordered");
ask("Time above the floor","Just after a bounce the vertical component is 5 m/s upwards. With ~g=10~, how many seconds later is the next contact with the level floor?",
  c,start(4,0,0),1,"Restart time with zero height at impact.",
  "~0=5s-5s^2~ gives ~s=0~ or ~s=1~.",
  "The zero is the bounce itself. The next contact occurs after 1 s.");
ask("Second landing coordinate","From the origin a ball starts at ~(12,10)~ m/s above level ground. Use ~g=10~ and ~e=1/2~ at a smooth floor. Find x in metres at the second floor impact after launch.",
  c,start(8,1,0),36,"The horizontal speed is unchanged across the first bounce.",
  "The first flight lasts 2 s. The next upward speed is 5 m/s, giving a further 1 s.",
  "Thus ~x=12(2+1)=36~ m.");
ask("Compare rebound heights","A projectile leaves and returns to the same horizontal floor. The normal component on rebound is 0.6 times the incident magnitude. What is the second maximum height divided by the first?",
  c,start(10,1,1),"9/25","Maximum rise is proportional to the square of the upward component.",
  "The return vertical speed equals the original upward speed in magnitude. The new upward speed is 0.6 times that speed.",
  "The ratio is ~0.6^2=9/25~.");
ask("Energy is not scaled uniformly","A 2 kg ball hits a smooth floor with components ~(8,-10)~ m/s. For ~e=1/2~, how many joules of kinetic energy are lost at impact?",
  c,start(16,0,1),75,"The horizontal part contributes no change.",
  "The squared vertical speed falls from 100 to 25.",
  "The loss is ~\\tfrac12(2)(100-25)=75~ J. Scaling the entire speed would also change its tangential component.");

section("A smooth upright wall",undefined,10,[16,17,19],
  "At a fixed vertical wall the normal component is horizontal. If the incoming components are ~(v_x,v_y)~, the outgoing ones are ~(-ev_x,v_y)~. The vertical motion is uninterrupted by the impulse, so a ground landing can still be found using the original vertical clock. The horizontal equation must be restarted at the wall.",
  ["An upward bounce at the wall","Launch from level ground at ~(10,15)~ m/s towards a smooth wall at ~x=10~ m. At impact time 1 s the velocity is ~(10,5)~ m/s and height is 10 m. With ~e=1/2~, the outgoing velocity is ~(-5,5)~ m/s. The original flight ends at 3 s, so the landing position is ~10-5(3-1)=0~ m."]);
ask("The unchanged component","A ball strikes a smooth vertical wall while still moving upwards. Which component is unchanged by the short impact?",
  d,start(0,0,0),"The vertical velocity","The impulse is normal to the wall.",
  "The wall supplies a horizontal impulse and gravity has negligible impulse over the short contact.",
  "Vertical velocity is tangential and remains unchanged.",["The horizontal velocity","The vertical velocity","The entire velocity"]);
ask("A downward wall impact","A ball starts at ~(10,15)~ m/s from the ground and hits a smooth wall at ~x=20~ m. Take ~g=10~ and ~e=1/2~. Give the horizontal and vertical components in m/s just after impact.",
  d,start(4,1,0),[-5,-5],"Find the incoming vertical component before applying restitution.",
  "The impact time is 2 s and ~v_y=15-20=-5~ m/s.",
  "The horizontal component becomes ~-10/2=-5~ m/s. The vertical component stays −5 m/s.","ordered");
ask("Follow the new horizontal clock","A ball projected from ground level at ~(10,15)~ m/s hits a wall at ~x=20~ m. Use ~g=10~ and ~e=1/2~ on the smooth wall. Find the x coordinate in metres at landing.",
  d,start(8,1,0),15,"Use global time for the vertical motion.",
  "The original vertical flight lasts 3 s. The wall is hit at 2 s, leaving 1 s of travel at −5 m/s horizontally.",
  "The coordinate is ~20-5(1)=15~ m.");
ask("A signed landing coordinate","A ball projected from ground level at ~(10,15)~ m/s hits a fixed smooth wall at ~x=10~ m. With ~g=10~ and ~e=1~, find its signed x coordinate in metres when it reaches the floor.",
  d,start(12,0,1),-10,"Negative coordinates are possible after passing back over the launch point.",
  "At the wall 1 s has passed and a further 2 s remain. The outgoing horizontal component is −10 m/s.",
  "Thus ~x=10-10(2)=-10~ m.");
ask("Infer the coefficient","A ball rebounds from a smooth vertical wall. Its incoming velocity is ~(12,-4)~ m/s and its outgoing velocity is ~(-9,-4)~ m/s. Find e.",
  d,start(16,1,1),"3/4","Use the normal components only.",
  "The incoming horizontal magnitude is 12 and the outgoing magnitude is 9.",
  "Hence ~e=9/12=3/4~.");

section("A smooth inclined surface",undefined,12,[21,22,24,26],
  "For a plane of gradient ~1/2~, use the direction along the plane proportional to ~(2,1)~ and the outward normal proportional to ~(-1,2)~. For incoming components ~(a,b)~ and outgoing components ~(p,q)~, preservation along the plane gives ~2p+q=2a+b~. Restitution gives ~-p+2q=-e(-a+2b)~. The common scale factors cancel. Solve these equations before restarting free flight.",
  ["Reflect a descending ball","A ball hits the plane ~y=x/2~ with velocity ~(10,-5)~ m/s. For ~e=1/2~, the equations are ~2p+q=15~ and ~-p+2q=10~. Solving gives ~(p,q)=(4,7)~ m/s. The vertical gap after s seconds is ~7s-5s^2-4s/2=5s-5s^2~. It returns to the plane after 1 s and covers another 4 m horizontally."]);
ask("Check a tangent direction","A ramp rises 1 m for every 2 m horizontally. Which pair gives a direction perpendicular to the ramp and pointing above it?",
  e,start(0,0,0),"~(-1,2)~","The sum of products with the direction ~(2,1)~ must vanish.",
  "~2(-1)+1(2)=0~ and the second component is positive.",
  "Thus ~(-1,2)~ is the upward normal direction.",["~(-1,2)~","~(2,1)~","~(1,2)~"]);
ask("Preserve the tangential component","A ball hits the smooth plane ~y=x/2~ at ~(10,-5)~ m/s. If its outgoing components are ~(p,q)~, find ~2p+q~.",
  e,start(4,0,0),15,"Compare with the incoming components along the same direction.",
  "The tangential velocity is ~(2p+q)/\\sqrt5~ after impact.",
  "Multiplying by ~\\sqrt5~ gives ~2p+q=2(10)-5=15~.");
ask("Reverse the normal component","For an impact on ~y=x/2~ with incoming velocity ~(10,-5)~ m/s and ~e=1/2~, find ~-p+2q~ for the outgoing velocity.",
  e,start(7,0,0),10,"The same scale factor occurs on both sides of the normal equation.",
  "The incoming expression is ~-10+2(-5)=-20~.",
  "The outgoing expression is ~-(1/2)(-20)=10~.");
ask("A second incoming velocity","A ball strikes the smooth incline ~y=x/2~ with components ~(10,-10)~ m/s. For ~e=1/2~, give the outgoing components in m/s, horizontal first.",
  e,start(10,1,0),[1,8],"Preserve the tangential component and change the normal one.",
  "The two equations are ~2p+q=10~ and ~-p+2q=15~.",
  "Substitution gives ~5p=5~, hence ~p=1~ and ~q=8~ m/s.","ordered");
ask("An elastic reflection","A ball hits the same smooth plane ~y=x/2~ with velocity ~(10,-5)~ m/s and ~e=1~. Find the outgoing components in m/s, horizontal first.",
  e,start(12,0,1),[2,11],"The normal component reverses exactly.",
  "~2p+q=15~ and ~-p+2q=20~.",
  "Thus ~p=2~ and ~q=11~. The squared speed is ~4+121=125~, the same as before impact.","ordered");
ask("The second plane meeting","A ball rebounds from a plane of gradient ~1/2~ at velocity ~(-2,14)~ m/s. With ~g=10~, find the time in seconds to the next contact with that plane.",
  e,start(14,1,1),3,"Work with displacement from the impact point.",
  "The vertical gap is ~14s-5s^2-(-2s)/2=15s-5s^2~.",
  "Its later zero is at ~s=3~ s. The ball is moving left after impact.");
ask("Coordinates after two arcs","A ball hits the plane ~y=x/2~ at ~(30,15)~ m. It leaves with velocity ~(-2,14)~ m/s. With ~g=10~, give the coordinates in metres of its next plane contact.",
  e,start(16,1,1),[24,12],"First solve for the elapsed time on the second arc.",
  "The gap is ~15s-5s^2~, giving the later contact at ~s=3~ s.",
  "Then ~x=30-6=24~ and ~y=15+42-45=12~ m, matching the plane.","ordered");

section("Exit · carry forward the correct data",undefined,7,[28,29,30],
  "At a delayed launch use the correct starting coordinate and flight age. At an impact keep the contact position, change only the components required by the impact law and restart the flight clock. Check that the next point is on the specified surface.",
  ["A time stamp after a bounce","A ball leaves ground level at ~(6,20)~ m/s. It returns after 4 s at ~x=24~ m. With ~e=1/4~ at a smooth floor the outgoing velocity is ~(6,5)~ m/s. At global time 4.4 s the new age is just 0.4 s, so ~x=24+6(0.4)=26.4~ and ~y=5(0.4)-5(0.4)^2=1.2~ m."]);
ask("Exit · give both flight ages","A moves right from the origin at 10 m/s. B moves left from ~x=40~ m at 10 m/s starting 1 s later. Give A’s and B’s elapsed flight times in seconds when their horizontal coordinates agree.",
  b,start(9,1,0),["5/2","3/2"],"Use ~10t=40-10(t-1)~.",
  "Solving gives ~t=5/2~ s for A.",
  "B’s elapsed flight time is one second less, ~3/2~ s.","ordered");
ask("Exit · loss of height","A ball falls from its peak 8 m above a smooth floor. If ~e=1/2~, find the next peak height in metres above the same floor.",
  c,start(13,0,0),2,"The vertical speed ratio at the floor is e.",
  "Peak heights are proportional to vertical speed squared.",
  "The next height is ~(1/2)^2(8)=2~ m.");
ask("Exit · another wall position","A ground launch at ~(10,15)~ m/s hits a smooth vertical wall at ~x=20~ m. For ~e=1~ and ~g=10~, give its x coordinate and signed horizontal velocity, in m and m/s respectively, when it returns to the ground.",
  d,start(16,1,1),[10,-10],"The wall reverses the horizontal component.",
  "The wall is reached in 2 s, with 1 s of vertical flight remaining.",
  "The final x coordinate is ~20-10(1)=10~ m and the horizontal velocity is −10 m/s.","ordered");

export const fmFlightStagesDeck=assemble(advancedLessons.find(l=>l.id==="fmFlightStages")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Two paths cross on a chart. How can you tell whether the particles are ever at the crossing together?",
  objective:"Use independent flight ages and restart a projectile calculation after a smooth impact.",
  success:"I can test a meeting with two coordinates and distinguish normal and tangential velocity changes on three surfaces.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ball leaves the origin at 10 m/s horizontally and 20 m/s upwards above a smooth plane y = x/2. Take g = 10 metres per second squared and restitution coefficient 0.5. Find the time and position of the first return to the plane. Find the velocity immediately before and after this impact. Locate the next contact and give the total time since launch.",
  examples,notes:[
    ["Meeting","The same time and both coordinates must agree."],
    ["Delay","Subtract the launch delay from the global time."],
    ["Smooth impact","Preserve the tangential component and reverse and scale the normal one."],
    ["Restart","Use the last contact position as the new starting position."],
    ["Validity","Check the next physical boundary on each separate arc."]
  ]
});
