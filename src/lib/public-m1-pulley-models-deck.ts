import {advancedLessons} from "./public-advanced-lessons";
import type {M1PulleyModelsModel} from "./public-m1-pulley-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1PulleyModelsModel>();
const pair="m1HangingPair",table="m1PulleyTable",ramp="m1PulleyRamp",drop="m1PulleyDrop",floor="m1PulleyFloor";
const start=(...v:number[])=>[...v,0];

section("Choose positive directions along the string",undefined,10,[1,2,4],
  "Throughout this lesson take ~g=10\\,\\mathrm{m\\,s^{-2}}~. A light inextensible string passes over a smooth fixed pulley. While the string is taut, the two ends have matching speed and acceleration magnitudes. Tension ~T~ is the same on both sides. With B down and A up positive, write ~m_Bg-T=m_Ba~ and ~T-m_Ag=m_Aa~. Add the equations to eliminate tension.",
  ["Combine two hanging masses","For hanging masses A of 4 kg and B of 6 kg, ~60-T=6a~ and ~T-40=4a~. Hence ~a=20/10=2~ in SI units. Substitution gives ~T=48~ N on both sides."]);
ask("Release unequal masses","A of mass 2 kg and B of mass 3 kg hang on opposite ends of the string. They are released from rest. Give the downward acceleration of B in metres per second squared and then the tension in newtons.",
  pair,start(1,0,0),[2,24],"Subtract the weights but add the masses.",
  "Adding ~30-T=3a~ and ~T-20=2a~ gives ~5a=10~. Hence ~a=2~ in SI units.",
  "Use ~T=20+2(2)=24~ N. On B, ~30-24=3(2)~.","ordered");
ask("Recover tension from the rising mass","A 3 kg hanging particle accelerates upwards at ~2.5\\,\\mathrm{m\\,s^{-2}}~. Its only forces are tension and weight. Find the tension in newtons.",
  pair,start(2,0,0),"75/2","Tension must exceed this particle’s weight.",
  "Taking upwards as positive gives ~T-30=3(2.5)~.",
  "Therefore ~T=37.5~ N.");
ask("Keep the named positive direction","A of mass 5 kg hangs opposite B of mass 3 kg. They are released from rest. Find B’s signed acceleration in metres per second squared, with downwards positive.",
  pair,start(1,1,0),"-5/2","The heavier body is on the A side.",
  "In the chosen directions ~8a=30-50=-20~.",
  "Thus ~a=-2.5~ in SI units. B accelerates upwards.");
ask("Explain equal accelerations","Two hanging masses on opposite sides of one smooth fixed pulley have equal acceleration magnitudes before contact. Which feature gives this constraint?",
  pair,start(4,0,0),"The string is taut and inextensible","Think about the lengths of the two vertical segments.",
  "The total string length is fixed. Each increase in one straight length equals the decrease in the other.",
  "The speeds and acceleration magnitudes therefore match. Smoothness and negligible string mass justify equal tensions.",
  ["The masses are different","The string is taut and inextensible","The pulley is smooth by itself","Both weights have the same magnitude"]);
ask("Determine a missing mass","A of mass 4 kg rises at an acceleration of ~2\\,\\mathrm{m\\,s^{-2}}~ while B descends. Find B’s mass in kilograms.",
  pair,start(2,0,1),6,"Calculate the tension from A first.",
  "On A, ~T=4(10+2)=48~ N.",
  "For B, ~10m-48=2m~ gives ~8m=48~, so ~m=6~ kg.");

section("Add a rough horizontal table",undefined,10,[6,7,8,10],
  "A lies on a table with the string horizontal. B hangs freely. Choose A towards the pulley and B down as positive. If A moves towards the pulley against friction ~F~, then ~T-F=m_Aa~. At rest first compare the hanging weight with the limiting friction ~\\mu m_Ag~.",
  ["Start or stay still","A 6 kg box has coefficient of friction 0.2. Its limiting friction is 12 N. A 1 kg hanging load can be held by 10 N of friction. A 3 kg load starts to descend with ~a=(30-12)/9=2~ and ~T=30-3(2)=24~ N."]);
ask("Pull a box towards the pulley","A 4 kg box slides towards a pulley on a horizontal table with coefficient of friction 0.25. The hanging load B is 2 kg. Give the acceleration of B downwards in metres per second squared and then the tension in newtons.",
  table,start(2,0,1),["5/3","50/3"],"The box resists with 10 N.",
  "Adding the equations gives ~6a=20-10=10~, so ~a=5/3~ in SI units.",
  "From B, ~T=20-2(5/3)=50/3~ N.","ordered");
ask("Use only the friction required","An 8 kg box rests on a horizontal table with coefficient of friction 0.25. A hanging mass of 1.5 kg is attached over a pulley. The system is released from rest. Find the actual friction magnitude in newtons.",
  table,start(1,1,0),15,"Check whether the limiting friction is needed.",
  "The load pulls with 15 N if stationary. The box can supply up to ~0.25(80)=20~ N of static friction.",
  "The box stays still with friction 15 N.");
ask("Start with B moving down","An 8 kg box moves towards the pulley with a hanging 1 kg mass descending. The horizontal table has coefficient of friction 0.25. Find B’s signed acceleration in metres per second squared, down positive, while B still descends.",
  table,start(0,1,1),"-10/9","Use sliding friction even if the result is a deceleration.",
  "Friction is ~0.25(80)=20~ N opposing the motion. The driving weight is only 10 N.",
  "Then ~a=(10-20)/9=-10/9~ in SI units. B is slowing down.");
ask("Find the largest stationary load","A 7 kg box on a horizontal surface is attached to a hanging load by the string. The coefficient of friction is 0.3. Find the greatest hanging mass, in kilograms, that can remain at rest.",
  table,start(2,1,0),"21/10","The limiting friction balances the largest possible hanging weight.",
  "The maximum static friction is ~0.3(70)=21~ N.",
  "At the boundary ~10m=21~, giving ~m=2.1~ kg.");
ask("Measure the coefficient","A 5 kg box slides horizontally towards the pulley. A 3 kg hanging load descends at acceleration ~2.5\\,\\mathrm{m\\,s^{-2}}~. Find the coefficient of friction between the box and table.",
  table,start(4,0,1),"1/5","Find the resisting force from the combined equation.",
  "The resultant is ~8(2.5)=20~ N, so the friction is ~30-20=10~ N.",
  "The reaction is 50 N. Hence ~\\mu=10/50=1/5~.");

section("Connect a body on an incline",undefined,11,[11,12,14,15],
  "With the string parallel to the slope, A’s weight has a downslope component ~m_Ag\\sin\\theta~. The normal reaction is ~m_Ag\\cos\\theta~. Choose uphill as positive for A. For release from rest compare the difference between the hanging weight and the downslope component with the friction limit, in either direction.",
  ["Find the lower balancing load","A 10 kg block on a slope with sine 0.6 and cosine 0.8 has downslope weight 60 N. For coefficient 0.25 the friction limit is ~0.25(80)=20~ N. At the smallest balancing load, friction acts uphill. The load weighs ~60-20=40~ N and has mass 4 kg."]);
ask("Use a smooth slope","A 5 kg particle A lies on a smooth slope with sine 0.6. The string runs uphill from A to a pulley and down to a 5 kg load B. Find the acceleration of B downwards in metres per second squared.",
  ramp,start(8,0,0),2,"Subtract the component of A’s weight along the slope.",
  "The opposing component is ~50(0.6)=30~ N.",
  "The total mass is 10 kg and the acceleration is ~(50-30)/10=2~ in SI units.");
ask("Allow for uphill motion","A of mass 5 kg slides uphill on a slope with sine 0.6, cosine 0.8 and coefficient of friction 0.25. B has mass 5 kg and descends. Give B’s downward acceleration in metres per second squared and then the tension in newtons.",
  ramp,start(8,1,1),[1,45],"Both friction and the downslope component oppose A’s motion.",
  "The reaction is 40 N, so friction is 10 N. Then ~10a=50-30-10=10~.",
  "The acceleration is 1 in SI units and ~T=50-5(1)=45~ N.","ordered");
ask("Find friction at rest","A 5 kg block rests on a slope with sine 0.6 and cosine 0.8. The coefficient is 0.25 and the hanging mass is 2.5 kg. Find the signed friction on the block in newtons, uphill positive.",
  ramp,start(3,1,0),5,"Compare the weight component with the tension before choosing a sign.",
  "The hanging mass gives 25 N tension, while the downslope weight component is 30 N.",
  "An uphill friction of ~30-25=5~ N is possible since the limit is 10 N.");
ask("Reverse the driving side","A of mass 5 kg is released on a slope with sine 0.6, cosine 0.8 and coefficient of friction 0.25. B has mass 1 kg. Find B’s signed acceleration in metres per second squared, down positive.",
  ramp,start(0,1,0),"-5/3","Test whether the block slides downhill.",
  "A’s downslope component exceeds B’s weight by 20 N, more than the 10 N friction limit. A slides down, so friction acts up.",
  "In the chosen directions ~6a=10-30+10=-10~, so ~a=-5/3~ in SI units.");
ask("Bound the mass interval","A 5 kg block rests on a slope with sine 0.6, cosine 0.8 and coefficient of friction 0.25. Find the smallest and largest hanging masses in kilograms for which the pair can remain at rest, in that order.",
  ramp,start(6,1,0),[2,4],"Friction can act either uphill or downhill.",
  "The downslope component is 30 N and the friction limit is 10 N. Equilibrium needs ~|10m-30|\\leq10~.",
  "This is ~20\\leq10m\\leq40~, so the limiting masses are 2 kg and 4 kg.","ordered");

section("Find the speed just before landing",undefined,10,[16,18,20],
  "Use a common acceleration only while the string remains taut and both bodies move freely. If B starts with downward speed ~u~ and falls distance ~h~ before contact, its speed just before landing satisfies ~v^2=u^2+2ah~. Check that the other body has room to travel the same distance.",
  ["Connect force and distance","Hanging masses A and B are 1 kg and 3 kg. Starting from rest, ~a=(30-10)/4=5~ in SI units. For a fall of 0.9 m, ~v^2=2(5)(0.9)=9~, so B lands at 3 m/s after ~3/5=0.6~ s."]);
ask("Drop from rest","Hanging masses A of 3 kg and B of 5 kg are released from rest. B starts 1.25 m above the floor. Find B’s speed in metres per second just before reaching the floor.",
  drop,start(4,0,0),"5/2","Find the acceleration before using the drop distance.",
  "The downward acceleration is ~a=20/8=2.5~ in SI units.",
  "Then ~v^2=2(2.5)(1.25)=6.25~, giving ~v=2.5~ m/s.");
ask("Time to contact","Hanging masses of 2 kg and 6 kg start from rest. The heavier particle has 2.5 m to fall before reaching the ground. How many seconds does this take?",
  drop,start(9,1,0),1,"Use the displacement before landing only.",
  "The common acceleration magnitude is ~40/8=5~ in SI units.",
  "The fall gives ~2.5=5t^2/2~ and the positive time is ~t=1~ s.");
ask("Include a starting speed","A 2 kg mass rises while a 6 kg mass descends, initially at 2 m/s. The heavier mass descends another 1.2 m to the floor. Find its speed in metres per second just before impact.",
  drop,start(3,1,1),4,"Keep the initial kinetic term in the speed equation.",
  "The acceleration is ~40/8=5~ in SI units.",
  "Therefore ~v^2=2^2+2(5)(1.2)=16~ and ~v=4~ m/s.");
ask("Infer the starting clearance","Hanging masses of 3 kg and 5 kg are released from rest. At contact the heavier mass has speed 5 m/s. Find its initial height above the floor in metres.",
  drop,start(12,0,0),5,"Rearrange the equation linking speed and drop.",
  "The common acceleration magnitude is ~(50-30)/8=2.5~ in SI units.",
  "Hence ~h=5^2/(2\\times2.5)=5~ m.");
ask("Check which obstacle matters first","A rises towards the pulley with 1.6 m of clearance while B has 2 m to fall to the floor. They start together from rest and stay connected. How far above the floor, in metres, is B when A reaches the pulley?",
  drop,start(7,0,0),"2/5","Both particles have the same travel distance before the first contact.",
  "A reaches the pulley after moving 1.6 m. B has then fallen 1.6 m.",
  "Its remaining height is ~2-1.6=0.4~ m. The original model stops at this event.");

section("Change the model at contact",undefined,12,[21,22,24,26],
  "Suppose B comes to rest on the floor without rebounding. A continues upwards and the string goes slack. A starts this new stage with its speed at landing, but its acceleration is now ~-g~ with up positive. Its extra rise is ~v^2/(2g)~. For a box on a table, use the horizontal forces on the box after contact instead.",
  ["Follow the other mass","B stops after falling 1.6 m. A is then rising at 4 m/s. Its extra rise is ~4^2/20=0.8~ m. Its total rise from release is ~1.6+0.8=2.4~ m. This assumes sufficient room below the pulley."]);
ask("Select the new force diagram","B lands on the floor and stays there. Hanging A continues upwards freely. What forces act on A just after landing, ignoring air resistance?",
  floor,start(8,0,0),"Weight alone","As A moves up, does the distance along the two straight string segments increase?",
  "B remains fixed while A moves closer to the pulley. The string slackens and its tension becomes zero.",
  "Only A’s weight acts. Its upward velocity starts to decrease.",
  ["Weight and the old tension","An upward force equal to its weight","Weight alone","No forces"]);
ask("Find the extra rise","A of mass 3 kg and B of mass 5 kg hang from the pulley and are released from rest. B falls 1.25 m and stops on the floor. How many metres further does A rise?",
  floor,start(12,0,0),"5/16","Use the speed at landing as the initial speed of the free rise.",
  "Before landing ~a=20/8=2.5~ and ~v^2=2(2.5)(1.25)=25/4~ in SI units.",
  "After contact ~0=25/4-20s~, so ~s=5/16~ m.");
ask("Find the total rise","Hanging masses of 2 kg and 6 kg start from rest. The 6 kg body falls 2.5 m and remains on the floor. Find the total rise in metres of the other body from release to its highest point.",
  floor,start(12,1,1),"15/4","Include both the linked rise and the free rise.",
  "The linked acceleration is 5 in SI units, giving ~v^2=2(5)(2.5)=25~.",
  "The further rise is ~25/20=1.25~ m, so the total rise is ~2.5+1.25=3.75~ m.");
ask("Reset the time origin","A hanging particle is moving upwards at 6 m/s when its string goes slack. Find the time in seconds from that instant to the highest point and then its extra rise in metres.",
  floor,start(9,1,0),["3/5","9/5"],"Use gravity alone during the upward coast.",
  "From ~0=6-10t~ the time is ~0.6~ s.",
  "Using the average speed, ~s=(6+0)(0.6)/2=1.8~ m.","ordered");
ask("Find the total time","A of mass 3 kg and B of mass 5 kg hang over the pulley, initially at rest. B descends 1.25 m and stays on the floor. Find the time in seconds from release to A’s highest point.",
  floor,start(12,0,0),"5/4","The two stages have different accelerations.",
  "The linked acceleration is 2.5 in SI units. From ~1.25=2.5t^2/2~, landing occurs at 1 s with speed 2.5 m/s.",
  "A rises for another ~2.5/10=0.25~ s, giving a total time of 1.25 s.");
ask("Coast on a rough table","B lands and the string slackens. A is now moving horizontally at 4 m/s towards the pulley on a table with coefficient of friction 0.2. There is ample clearance. Find A’s further travel in metres before stopping.",
  table,start(4,0,1),4,"After landing only sliding friction acts horizontally on A.",
  "The deceleration magnitude is ~\\mu g=0.2(10)=2~ in SI units.",
  "Use ~0=4^2-2(2)s~ to obtain ~s=4~ m.");
ask("Observe the gap in the string","When B lands and remains on the floor, A has upward speed 5 m/s. Find the excess string length over the shortest path between the bodies via the pulley 0.2 s later, in metres.",
  floor,start(10,1,1),"4/5","The excess length is the rise of A since landing.",
  "B stays still. A’s displacement is ~5(0.2)-5(0.2)^2=0.8~ m upwards.",
  "The shortest path is now 0.8 m shorter, so the excess length is 0.8 m.");

section("Exit check · state where the equations change",undefined,7,[28,29,30],
  "Write one equation per body. Confirm the direction of friction, the sign of the tension and the first event. Transfer the continuing body’s speed to the next stage.",
  ["Use a table and a floor","A 4 kg box with sliding friction 8 N is pulled by a hanging 2 kg load. Then ~a=(20-8)/6=2~. A fall of 1 m from rest gives a speed of 2 m/s. After landing, friction alone produces deceleration 2 and the box travels another ~4/4=1~ m."]);
ask("Choose signs on a rough table","A 6 kg box moves towards the pulley with a descending 4 kg load. The horizontal table has coefficient of friction 0.25. Give the downward acceleration of the load in metres per second squared and then the tension in newtons.",
  table,start(6,0,1),["5/2",30],"Resolve the external driving and opposing forces along the string.",
  "The friction is 15 N, so ~a=(40-15)/10=2.5~ in SI units.",
  "Then ~T=40-4(2.5)=30~ N.","ordered");
ask("Check for a start on a slope","A 5 kg block lies on a slope of sine 0.6 and cosine 0.8. The coefficient of friction is 0.25 and the hanging mass is 3.5 kg. On release from rest, what is the signed friction on the block in newtons, uphill positive?",
  ramp,start(5,1,0),-5,"Check whether the friction limit is exceeded.",
  "The hanging weight exceeds the downslope component by ~35-30=5~ N. The friction limit is ~0.25(40)=10~ N.",
  "Equilibrium is possible. Friction acts downhill, giving ~-5~ N.");
ask("Measure a maximum height","Two hanging bodies of 2 kg and 6 kg are released from rest. The heavier falls 1.6 m and stays on the floor. The lighter starts 0.7 m above the floor with sufficient clearance. Find its maximum height above the floor in metres.",
  floor,start(12,1,0),"31/10","Add the initial height, linked rise and free rise.",
  "The first acceleration is ~40/8=5~ in SI units. At landing ~v^2=2(5)(1.6)=16~.",
  "The extra rise is ~16/20=0.8~ m. Maximum height is ~0.7+1.6+0.8=3.1~ m.");

export const m1PulleyModelsDeck=assemble(advancedLessons.find(l=>l.id==="m1PulleyModels")!,groups,cards,{model:floor,seed:start(0,0,0)},{
  hook:"One mass has just hit the ground. Does the other mass stop, keep its acceleration or enter free flight?",
  objective:"Link two force equations using a taut string, then calculate the new motion when one body lands.",
  success:"I can test friction at release, find the landing speed and switch to the correct forces for the continuing body.",
  codes:"9709 Mechanics · 4.4 Newton’s laws · Pulleys",
  homework:"Use g of 10 metres per second squared. Hanging masses of 3 kg and 7 kg are released from rest over a smooth pulley on a light inextensible string. Find the tension. If the heavier falls 2 m before stopping on the floor, calculate the landing speed. Find the total rise of the lighter mass, assuming ample clearance.",
  examples,notes:[
    ["String","Equal travel applies while the string remains taut."],
    ["Signs","Choose compatible positive directions for both masses."],
    ["Friction","Check the limit before assuming that motion starts."],
    ["Contact","Transfer the speed of the continuing body."],
    ["Slack","Set tension to zero and write a new equation."]
  ]
});
