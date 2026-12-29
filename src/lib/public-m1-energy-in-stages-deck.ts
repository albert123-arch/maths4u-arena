import {advancedLessons} from "./public-advanced-lessons";
import type {M1EnergyStagesModel} from "./public-m1-energy-in-stages-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1EnergyStagesModel>();
const join="m1ChuteRun",patch="m1TwoPatches",back="m1ReturnLoss",pair="m1PairBalance",floor="m1LandingLoss";
const start=(...v:number[])=>[...v,0];

section("Pass energy through a boundary",undefined,10,[1,2,4],
  "Take ~g=10\\,\\mathrm{m\\,s^{-2}}~ throughout. When a smooth descent joins a horizontal track tangentially, with no impact or sudden loss, speed is continuous. Use the kinetic energy at the end of the descent as the starting energy for the level section. Forces and accelerations can change at the join.",
  ["Coast on the level","A 2 kg cart drops 3 m from rest on a smooth track. It reaches the level with ~2(10)(3)=60~ J. After travelling 4 m against 6 N resistance, its energy is ~60-24=36~ J, so its speed is 6 m/s."]);
ask("Find energy at the join","A 4 kg cart starts from rest and drops vertically by 2 m on a smooth track before a rough horizontal section. Find the kinetic energy in joules at the join.",
  join,start(0,0,0),80,"Consider only the smooth descent.",
  "The cart loses ~4(10)(2)=80~ J in gravitational potential energy.",
  "No energy is dissipated on this part. The initial kinetic energy is zero, so the join energy is 80 J.");
ask("Calculate the remaining speed","A 4 kg cart drops 2 m from rest on a smooth chute, then travels 4 m on the level against 12 N. Find the speed in metres per second at the end of this level section.",
  join,start(4,0,0),4,"Subtract work against resistance from the energy at the join.",
  "On the level the kinetic energy decreases from 80 J to ~80-12(4)=32~ J.",
  "The speed is ~\\sqrt{2(32)/4}=4~ m/s.");
ask("Check the boundary condition","A particle crosses from a smooth surface to a rough surface with no impact or sudden change of direction. What must be true immediately on the two sides of the join?",
  join,start(0,1,1),"Speed is continuous but acceleration can change","A finite force acts over vanishingly small distance at the join itself.",
  "There is no sudden loss of energy at the boundary. The limiting speeds on the two sides agree.",
  "The new friction changes the resultant force, so acceleration can change.",
  ["Acceleration must be continuous","Kinetic energy becomes zero","Speed is continuous but acceleration can change","The rough surface gives a sudden gain in energy"]);
ask("Find the horizontal range","A 4 kg cart travels from rest down a smooth 5 m vertical drop and onto a horizontal surface with constant resistance 20 N. How far in metres does it travel horizontally before stopping?",
  join,start(10,1,1),10,"All the available kinetic energy is dissipated by the stopping point.",
  "At the join ~K=4(10)(5)=200~ J.",
  "Equating ~20s=200~ gives ~s=10~ m.");
ask("Include a starting speed","A 3 kg parcel enters a smooth descent at 4 m/s. It drops 1.2 m and then travels along a level surface with constant resistance 8 N. Find the level distance to rest in metres.",
  join,start(8,0,0),"15/2","The first stage begins with kinetic energy.",
  "The join energy is ~3(16)/2+30(1.2)=60~ J.",
  "The stopping distance is ~60/8=7.5~ m.");

section("Locate the stopping point",undefined,10,[6,7,9,10],
  "For a level rough section, compare the available entry energy with the work needed to cross the whole section. If the energy runs out before the end, stop there. Otherwise transfer the remainder to the next section. Always state where your distance begins.",
  ["Stop on the second mat","A slider enters a 3 m mat with 90 J and loses 10 J per metre. The second mat has resistance 15 N. It enters that mat with 60 J and travels ~60/15=4~ m along it. Its total travel is 7 m."]);
ask("Cross a join at four metres","A 2 kg slider enters a level strip at 10 m/s. The first 4 m have resistance 5 N. The next strip has resistance 10 N. Give the energy at the join and then after 6 m of total travel, in joules.",
  patch,start(6,0,0),[80,60],"Only two of the six metres are on the second strip.",
  "Initially ~K=100~ J. The first strip removes 20 J, leaving 80 J.",
  "The second removes another ~10(2)=20~ J, leaving 60 J.","ordered");
ask("Distinguish the two distances","A 2 kg slider enters a 4 m strip at 10 m/s. Resistance is 10 N on this strip and 20 N on the following level strip. Find the distance travelled on the second strip and then the total distance to rest in metres.",
  patch,start(7,1,1),[3,7],"Use the energy at the join to calculate the extra distance.",
  "At the join ~K=100-10(4)=60~ J. This allows ~60/20=3~ m on the second strip.",
  "The total travel from the start is ~4+3=7~ m.","ordered");
ask("Does it reach the second mat?","A 3 kg slider enters a 5 m horizontal mat at 4 m/s. Resistance on this mat is 8 N. How far short of the far end does it stop, in metres?",
  patch,start(3,1,0),2,"Check the first mat before using any later stages.",
  "The initial kinetic energy is ~3(16)/2=24~ J. Against 8 N that allows 3 m.",
  "It stops ~5-3=2~ m before the end.");
ask("Recover the second resistance","A slider enters the first level strip with 150 J. It crosses 5 m against 12 N resistance and stops 6 m into a second strip. Find the constant resistance in the second strip in newtons.",
  patch,start(11,0,0),15,"First calculate the energy that crosses the join.",
  "The remaining energy is ~150-12(5)=90~ J.",
  "The second resistance is ~90/6=15~ N.");
ask("Design a two-strip stop","A 2 kg cart must just stop at the end of two level strips. The first is 4 m long with resistance 5 N. The second is 4 m long with resistance 20 N. Find the required entry speed in metres per second.",
  patch,start(8,0,1),10,"Work backwards from zero final energy.",
  "The total energy required is ~5(4)+20(4)=100~ J.",
  "Solve ~2u^2/2=100~ to get ~u=10~ m/s.");

section("Account for the return journey",undefined,11,[11,12,14,15],
  "On a rough incline, gravity removes kinetic energy uphill and returns it downhill. Friction dissipates energy on both legs. For a slide back to the starting point over distance ~s~ each way against constant resistance ~R~, the total loss is ~2Rs~. Check that the particle can start back from rest.",
  ["Reverse on an incline","The downslope weight component is 18 N and resistance is 6 N. A particle starts uphill with 96 J. It travels ~96/(18+6)=4~ m before stopping. If it slides back, it returns with ~(18-6)4=48~ J. The total loss is 48 J."]);
ask("Find the uphill travel","A 5 kg slider starts up a slope at 8 m/s. The sine of the slope angle is 0.6 and constant sliding friction is 10 N. Find the distance to the turning point in metres.",
  back,start(6,1,0),4,"Both forces oppose the uphill journey.",
  "The initial energy is ~5(64)/2=160~ J. The downslope weight component is 30 N.",
  "The energy cost per metre is ~30+10=40~ J, so the distance is 4 m.");
ask("Return to the starting point","A 5 kg slider travels 4 m uphill to rest and then slides back to its starting point. The downslope weight component is 30 N and sliding friction is 5 N. Give the energy dissipated over the whole trip and then the kinetic energy on return, in joules.",
  back,start(12,0,0),[40,100],"Use the full route for loss and only the descent to recover the return speed.",
  "The full route is 8 m, so friction removes ~5(8)=40~ J.",
  "During descent the net downhill force is 25 N. From rest this gives ~25(4)=100~ J.","ordered");
ask("Compare forces at rest","At a turning point the weight component down the slope is 18 N and the maximum static friction is 20 N. The particle has just stopped. What happens in the absence of any other force along the slope?",
  back,start(6,0,0),"It stays at rest with 18 N friction uphill","Static friction can take values below its limit.",
  "To balance the downslope component, 18 N of friction uphill is required.",
  "This is below 20 N, so rest is possible and there is no spontaneous descent.",
  ["It slides down with resultant 2 N","It stays at rest with 18 N friction uphill","It accelerates uphill","Friction must vanish at rest"]);
ask("Recover the friction","A 4 kg slider travels 5 m uphill then slides 5 m back. Its starting speed is 9 m/s and its return speed is 6 m/s. Find the constant friction magnitude in newtons.",
  back,start(12,0,1),9,"The net height change over the whole journey is zero.",
  "The kinetic energy loss is ~4(81-36)/2=90~ J.",
  "The total distance is 10 m. Hence ~R=90/10=9~ N.");
ask("Take a reading halfway down","A 5 kg slider is moving downhill from its turning point. The downslope weight component is 30 N and friction is 10 N. Find its kinetic energy in joules after it has descended 2 m along the slope from rest.",
  back,start(9,1,0),40,"Use only the forces and travel since the turn.",
  "After reversal the net downhill force is ~30-10=20~ N.",
  "Work from the turn is ~20(2)=40~ J and the starting energy there is zero.");

section("Combine two moving masses",undefined,10,[16,17,19],
  "A light inextensible string over a smooth fixed pulley gives equal travel and equal speeds while taut. Tension does equal and opposite work on the pair. If B descends by ~h~ and A rises by ~h~, the net gravitational energy released is ~(m_B-m_A)gh~. Both masses gain kinetic energy.",
  ["Combine the gains","A 2 kg mass rises and a 4 kg mass descends 2.4 m from rest. The released energy is ~(4-2)10(2.4)=48~ J. Then ~6v^2/2=48~, giving a common speed of 4 m/s."]);
ask("Measure the available energy","A of mass 3 kg and B of mass 5 kg hang on a light inextensible string over a smooth pulley. From rest, B descends 2 m. Give the gravitational potential energy gained by A and then the kinetic energy gained by the pair in joules.",
  pair,start(8,0,0),[60,40],"B releases energy while A gains potential energy.",
  "A rises 2 m and gains ~30(2)=60~ J.",
  "B loses ~50(2)=100~ J. The pair gains ~100-60=40~ J of kinetic energy.","ordered");
ask("Find the common speed","Two masses of 2 kg and 6 kg hang on a light taut inextensible string over a smooth pulley. They start from rest and the heavier mass descends 2.5 m. Find the common speed in metres per second.",
  pair,start(10,1,0),5,"Include both moving masses in the kinetic energy.",
  "The net gravitational release is ~(6-2)10(2.5)=100~ J.",
  "Hence ~8v^2/2=100~, giving ~v=5~ m/s.");
ask("Start with both bodies moving","A of mass 3 kg rises while B of mass 5 kg descends. They start with a common speed of 2 m/s on a light taut inextensible string over a smooth pulley. After B has fallen 1 m, find the common speed in metres per second.",
  pair,start(4,0,1),3,"Include the original combined kinetic energy.",
  "The pair starts with ~8(4)/2=16~ J and gains ~(5-3)10(1)=20~ J.",
  "The new kinetic energy is 36 J. From ~4v^2=36~ obtain ~v=3~ m/s.");
ask("Explain the missing tension terms","A mass rises and another falls as a light inextensible string moves over a smooth fixed pulley. Why do tension terms cancel in the energy equation for the two masses together?",
  pair,start(5,0,0),"Equal tensions do opposite work over equal distances","Consider the work done on each mass separately.",
  "The rising mass receives work ~+Th~ from tension. The descending one receives work ~-Th~.",
  "The two works sum to zero even though the tension in the string can be large.",
  ["The pulley makes tension zero","Tension is perpendicular to both motions","The weights must be equal","Equal tensions do opposite work over equal distances"]);
ask("Separate the kinetic energies","A light string over a smooth pulley links masses of 3 kg and 5 kg moving at the same speed. Their total kinetic energy is 64 J. Find the kinetic energy of the lighter mass in joules.",
  pair,start(12,0,0),24,"At equal speed the kinetic energies are proportional to mass.",
  "The lighter mass contributes a fraction ~3/(3+5)=3/8~ of the total.",
  "Its energy is ~64(3/8)=24~ J.");

section("Separate the system when a load lands",undefined,12,[21,22,24,26],
  "A box moves along a table and a load descends on a light inextensible string over a smooth pulley. At landing the load stops without rebound and the string slackens. The box keeps its speed at that instant. Continue with the kinetic energy of the box alone. Assume the table is long enough.",
  ["Retain the moving share","A 6 kg box and a 2 kg load have speed 3 m/s just before landing. Combined energy is 36 J. The load loses 9 J at impact. The box retains 27 J, enough to travel ~27/9=3~ m against 9 N resistance."]);
ask("Find energy before contact","A 4 kg box on a table is connected to a 2 kg hanging mass. The system starts at rest with 4 N resistance on the box. Find the combined kinetic energy in joules just before the hanging mass has fallen 1 m to the floor.",
  floor,start(5,0,0),16,"The box moves as far as the hanging load falls.",
  "The falling weight releases ~20(1)=20~ J and resistance dissipates 4 J.",
  "The remaining ~20-4=16~ J is shared between the two masses.");
ask("Track the loss at impact","A 4 kg box on a table and a 2 kg hanging load share 24 J of kinetic energy just before the load stops on the floor. The string slackens. Give the energy lost on impact and then the energy retained by the box in joules.",
  floor,start(6,1,1),[8,16],"Both bodies have the same speed just before impact.",
  "The load loses its share ~24(2/6)=8~ J.",
  "The box retains ~24(4/6)=16~ J.","ordered");
ask("Find the extra distance","A box continues at 4 m/s when its attached mass hits the floor and the string goes slack. The box has mass 3 kg and experiences constant resistance of 6 N. Find its further travel in metres.",
  floor,start(8,0,0),4,"Use the box’s kinetic energy alone.",
  "The box retains ~3(4^2)/2=24~ J.",
  "Against resistance of 6 N the box travels ~24/6=4~ m.");
ask("Total the box journey","A 4 kg box on a table is pulled from rest by a 2 kg hanging mass. Resistance is 8 N throughout. The load falls 2 m and stops on the floor. How far in total does the box travel before it stops, in metres?",
  floor,start(12,1,1),4,"Separate the linked travel from the travel after landing.",
  "Before contact the pair gains ~(20-8)2=24~ J. The box retains ~24(4/6)=16~ J.",
  "After landing the box travels another ~16/8=2~ m. Total travel is ~2+2=4~ m.");
ask("Determine the drop","A 4 kg box on a rough level table is pulled from rest by a 2 kg hanging load. The box faces 8 N of resistance. Find the fall in metres needed for both bodies to reach 3 m/s before impact.",
  floor,start(4,1,1),"9/4","Each metre of descent supplies 12 J to the pair after friction.",
  "The combined kinetic energy required is ~6(3^2)/2=27~ J.",
  "The drop satisfies ~(20-8)h=27~, giving ~h=9/4~ m.");
ask("Check a coasting calculation","A box and its hanging load have 45 J of combined kinetic energy at landing. The load loses 15 J on impact and stays on the floor. Resistance on the box is 10 N. A student predicts 4.5 m of further travel. By how many metres is this an overestimate?",
  floor,start(9,1,1),"3/2","Subtract the impact loss before calculating the range.",
  "The box retains 30 J and travels ~30/10=3~ m.",
  "The estimate exceeds this by ~4.5-3=1.5~ m.");
ask("Find the remaining kinetic energy","A 4 kg box pulled from rest by a 2 kg hanging mass faces 4 N resistance. The load falls 1.5 m and stays on the floor. Find the kinetic energy of the box in joules after it travels 2 m further.",
  floor,start(9,1,0),8,"First take the share of the combined energy belonging to the box.",
  "At landing the pair has ~16(1.5)=24~ J. The box retains 16 J.",
  "Further resistance work is ~-4(2)=-8~ J, leaving 8 J.");

section("Exit check · choose the moving system",undefined,7,[28,29,30],
  "At each event list the bodies still moving. Decide which speed carries through, which energy is lost and where to measure the next distance.",
  ["Identify a change of mass","A 5 kg box and a 3 kg load have 64 J in total when the load stops. The box keeps ~64(5/8)=40~ J. After 2 m against 7 N resistance it has ~40-14=26~ J."]);
ask("Recover the stopping point","A particle starts with 110 J and crosses a level 5 m strip against 8 N resistance. It then encounters resistance of 14 N. Find the total distance from the start to rest in metres.",
  patch,start(10,1,0),10,"Find the extra travel after the first 5 m.",
  "The first strip leaves ~110-8(5)=70~ J.",
  "The second permits ~70/14=5~ m. The complete distance is 10 m.");
ask("Compare a return speed","A 2 kg block travels 6 m uphill and then 6 m back. Its initial speed is 10 m/s and resistance has constant magnitude 3 N. Find the speed at the starting point on its return in metres per second.",
  back,start(12,0,1),8,"The total gravitational work is zero over the return trip.",
  "Initial energy is 100 J. The loss on the full 12 m journey is ~3(12)=36~ J.",
  "The final kinetic energy is 64 J, so the return speed is 8 m/s.");
ask("Follow the box past landing","A 4 kg box on a table is pulled from rest by a 2 kg load against 4 N resistance. The load drops 3 m and stays on the floor. Give the speed just before impact in metres per second and then the further distance the box travels in metres.",
  floor,start(12,1,0),[4,8],"Use both masses before contact and only the box afterwards.",
  "The combined kinetic energy is ~(20-4)3=48~ J, so ~v^2=16~ and the speed is 4 m/s.",
  "The box retains 32 J and travels another ~32/4=8~ m.","ordered");

export const m1EnergyStagesDeck=assemble(advancedLessons.find(l=>l.id==="m1EnergyStages")!,groups,cards,{model:floor,seed:start(6,1,1)},{
  hook:"A hanging load stops on the floor. How much of the moving system’s kinetic energy can still carry the box forwards?",
  objective:"Transfer energy through changes of surface, a reversal and the loss of a string constraint.",
  success:"I can locate a stopping point, count losses in both directions and identify which mass retains energy at landing.",
  codes:"9709 Mechanics · 4.5 Energy, work and power · Stages and connected particles",
  homework:"A 6 kg box on a table is pulled from rest over a smooth pulley by a 2 kg hanging load. The box faces 4 N resistance and the load falls 2 m. Use g of 10 metres per second squared. Find their combined energy just before landing. Find the energy the box retains when the string slackens. Calculate its further travel.",
  examples,notes:[
    ["Join","Carry the speed through a smooth transition."],
    ["Stop","Compare available energy with the cost of each section."],
    ["Return","Friction removes energy on both legs."],
    ["Pair","Use the combined mass while the string is taut."],
    ["Landing","Retain the continuing body’s kinetic energy."]
  ]
});
