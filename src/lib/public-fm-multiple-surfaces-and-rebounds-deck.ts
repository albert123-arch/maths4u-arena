import {advancedLessons} from "./public-advanced-lessons";
import type {FMReboundsModel} from "./public-fm-multiple-surfaces-and-rebounds-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMReboundsModel>();
const a="fmReboundsCorner",b="fmReboundsChannel",c="fmReboundsTurn",d="fmReboundsHeights",e="fmReboundsTime";
const start=(...v:number[])=>[...v,0];

section("Change the normal at the corner",undefined,10,[1,2,4],
  "On a smooth horizontal table with fixed smooth walls, use plan coordinates (x,y) in metres. In each collision the component parallel to that wall survives and the normal component reverses with magnitude multiplied by its own restitution coefficient. For the walls ~x=0~ and ~y=0~ these roles swap between contacts. Check the order by calculating the time to each wall.",
  ["Two perpendicular walls","Start a particle at ~(4,9)~ m with velocity ~(-4,-3)~ m/s. It reaches ~x=0~ after 1 s at ~(0,6)~. With ~e_1=1/2~ it leaves at ~(2,-3)~ m/s. In another 2 s it reaches ~y=0~ at ~(4,0)~. With ~e_2=1/4~ it then travels at ~(2,3/4)~ m/s. Its kinetic energy per kg falls from ~25/2~ to ~73/32~ J/kg."]);
ask("Select the first wall","At ~(6,8)~ m a particle has velocity ~(-3,-2)~ m/s. It travels freely towards walls ~x=0~ and ~y=0~. Which does it reach first?",
  a,start(0,0,0),"The wall x = 0","Compute the time for each coordinate to vanish.",
  "The x coordinate reaches zero in ~6/3=2~ s and the y coordinate would need ~8/2=4~ s.",
  "The wall ~x=0~ is reached first, at ~(0,4)~ m.",["The wall y = 0","The wall x = 0","Both at the same instant"]);
ask("Pass through the first rebound","A particle arrives at the smooth wall ~x=0~ with velocity ~(-8,-5)~ m/s. Its restitution coefficient there is ~3/4~. Find its outgoing velocity components in x then y order.",
  a,start(3,0,1),[6,-5],"Identify the tangent component.",
  "The x component reverses to ~-(3/4)(-8)=6~ m/s.",
  "The y component is parallel to the wall, so the exit velocity is ~(6,-5)~ m/s.","ordered");
ask("Locate the next contact","A particle leaves the wall ~x=0~ at ~(0,10)~ m with velocity ~(6,-5)~ m/s. Give the delay in seconds and the x coordinate in metres when it meets ~y=0~.",
  a,start(6,1,0),[2,12],"Use the y motion for the time.",
  "Solving ~10-5t=0~ gives ~t=2~ s.",
  "The horizontal displacement is ~6(2)=12~ m.","ordered");
ask("Swap the normal","A smooth wall ~y=0~ receives a particle at ~(6,-5)~ m/s. The coefficient there is ~2/5~. Give the final velocity components in x then y order, in m/s.",
  a,start(9,0,0),[6,2],"The normal is now parallel to the y axis.",
  "The tangential component stays 6 m/s. The normal component becomes ~-(2/5)(-5)=2~ m/s.",
  "The final velocity is ~(6,2)~ m/s, directed away from the wall.","ordered");
ask("Combine two losses","A 2 kg particle enters a pair of smooth perpendicular walls with velocity ~(-6,-8)~ m/s. Its restitution coefficients at ~x=0~ and ~y=0~ are ~1/2~ and ~1/4~ respectively. It hits each once, travelling freely between them. Find the total kinetic energy loss in J.",
  a,start(12,1,1),87,"Determine the signed components after both rebounds.",
  "The exit velocity is ~(3,2)~ m/s. Initial and final squared speeds are 100 and 13.",
  "The loss is ~\\frac12(2)(100-13)=87~ J.");

section("Follow the normal across a channel",undefined,10,[6,7,9,10],
  "For parallel walls the same velocity component is normal at each collision. After two impacts the normal velocity has its original sign and magnitude multiplied by ~e_1e_2~. The tangential velocity has no such factor. Divide the channel width by the normal speed during that crossing to find its duration.",
  ["A longer second crossing","A particle at ~(4,0)~ moves at ~(-4,1)~ m/s between ~x=0~ and ~x=12~. It first hits the left wall at time 1 s. Both coefficients are ~1/2~. It crosses with velocity ~(2,1)~ in 6 s, reaching ~(12,7)~. It rebounds at ~(-1,1)~ m/s. The next crossing takes 12 s, ending at ~(0,19)~. The smaller normal speed means a longer transit even though the vertical speed is unchanged."]);
ask("Scale the same component twice","A particle arrives at ~x=0~ at ~(-10,3)~ m/s, rebounds with coefficient ~4/5~ and later strikes the parallel right wall with coefficient ~1/4~. Find the velocity components in m/s after both smooth impacts.",
  b,start(0,0,0),[-2,3],"Reverse the x component twice.",
  "After wall 1 the x velocity is 8 m/s. Wall 2 changes it to ~-(1/4)8=-2~ m/s.",
  "The y velocity stays 3 m/s. The final vector is ~(-2,3)~ m/s.","ordered");
ask("Use the channel width","Two vertical walls are 15 m apart. A particle leaves the left wall at ~(3,4)~ m/s in x and y coordinates. Find the time in seconds to reach the right wall.",
  b,start(3,1,0),5,"Which velocity component takes the particle across the gap?",
  "The x velocity is 3 m/s. The vertical displacement does not reduce the gap.",
  "The time is ~15/3=5~ s. Dividing by the speed 5 would give the wrong crossing time.");
ask("Infer restitution from two timings","On a smooth horizontal table a particle takes 4 s to cross between fixed parallel walls. After rebounding it takes 10 s to cross back. Find the restitution coefficient at the turning wall.",
  b,start(5,0,1),"2/5","The same width is traversed in both directions.",
  "For width d the incident and outgoing normal speeds are ~d/4~ and ~d/10~.",
  "Their ratio is ~e=(d/10)/(d/4)=2/5~.");
ask("Predict the third arrival","Parallel walls are 8 m apart. A particle leaves one wall with normal speed 4 m/s. Each subsequent rebound halves that speed. Find the elapsed time in seconds to reach the third wall contact after departure.",
  b,start(8,1,1),14,"Include three complete crossings.",
  "The crossing speeds are 4, 2 and 1 m/s, so the durations are 2, 4 and 8 s.",
  "The third contact occurs after ~2+4+8=14~ s.");
ask("Compare two infinite processes","A particle moves freely between fixed parallel walls separated by a positive width. Every rebound has coefficient ~3/4~. How do successive crossing times change?",
  b,start(13,1,0),"They grow by a factor of 4/3","The distance is fixed while the normal speed decreases.",
  "Each new normal speed is ~3/4~ of the old one. The crossing time varies inversely with this speed.",
  "The times grow by a factor ~4/3~. Their sum cannot converge to a finite value.",["They shrink by a factor of 3/4","They stay equal","They grow by a factor of 4/3"]);

section("Rotate to a sloping wall",undefined,11,[11,12,14,15],
  "Let ~\\mathbf n~ be a unit normal into the region containing the particle. At approach ~\\mathbf u\\cdot\\mathbf n<0~. Change just the normal projection using ~\\mathbf v=\\mathbf u-(1+e)(\\mathbf u\\cdot\\mathbf n)\\mathbf n~. Choose a fresh normal at every wall. Confirm that the tangent projection survives.",
  ["From a vertical wall to an inclined one","A particle at ~(4,8)~ moves at ~(-4,-2)~ m/s. At ~x=0~ it rebounds elastically from ~(0,6)~ at ~(4,-2)~. Solve ~6-2t=3(4t)/4~ to reach ~y=3x/4~ after ~6/5~ more seconds. Here ~\\mathbf n=(-3/5,4/5)~ and the incoming normal component is ~-4~ m/s. For ~e=1/2~ add ~6\\mathbf n~ to the velocity. This gives ~(2/5,14/5)~ m/s. The new normal component is 2 m/s and the tangent component along ~(4/5,3/5)~ stays 2 m/s."]);
ask("Choose an inward unit normal","A particle moves in the region ~y>3x/4~. Which vector is the inward unit normal to the boundary ~y=3x/4~?",
  c,start(0,0,0),"~(-3/5,4/5)~","A tangent direction is ~(4,3)~.",
  "A perpendicular with positive y component is ~(-3,4)~, pointing into ~4y-3x>0~.",
  "Its length is 5. Dividing gives ~(-3/5,4/5)~.",["~(-3/5,4/5)~","~(3/5,-4/5)~","~(4/5,3/5)~"]);
ask("Project the latest velocity","Before its second collision a particle has velocity ~(2,-6)~ m/s. The new unit normal is ~(-3/5,4/5)~. Find the signed incoming normal component in m/s.",
  c,start(3,1,0),-6,"Take a scalar product in the original coordinates.",
  "The projection is ~2(-3/5)-6(4/5)~.",
  "This equals ~-30/5=-6~ m/s, so the particle is approaching the wall.");
ask("Apply the normal correction","At a smooth wall a particle has velocity ~(2,-6)~ m/s and inward unit normal ~(-3/5,4/5)~. For ~e=2/3~ find the outgoing x and y components in m/s.",
  c,start(6,0,1),[-4,2],"Find the change from normal component ~-6~ to ~+4~.",
  "The change is 10 times the unit normal, giving ~(-6,8)~ m/s.",
  "Add to ~(2,-6)~ to obtain ~(-4,2)~ m/s. Its normal component is 4 m/s.","ordered");
ask("Verify the unchanged part","After impact with a sloping wall the velocity is ~(-4,2)~ m/s. The unit tangent is ~(4/5,3/5)~. Find the signed tangential component in m/s.",
  c,start(9,1,0),-2,"Use the unit tangent, regardless of the signs of the coordinates.",
  "The projection is ~-4(4/5)+2(3/5)~.",
  "It equals ~-10/5=-2~ m/s, the same as the incident projection if the impact is smooth.");
ask("Find the contact without guessing","A particle leaves ~(0,9)~ m with velocity ~(4,-3)~ m/s. After how many seconds does it meet the wall ~y=3x/4~?",
  c,start(12,1,1),"3/2","Substitute both coordinates into the wall equation.",
  "At time t the point is ~(4t,9-3t)~. Thus ~9-3t=3t~.",
  "Hence ~t=9/6=3/2~ s. The contact point is ~(6,9/2)~ m.");

section("Connect rebound heights to energy",undefined,10,[16,17,19],
  "A ball falls from rest through height ~h_0~ under constant gravity, with no air resistance. Each impact with a fixed horizontal surface multiplies the incident speed by e. Since ~v^2=2gh~, the maximum height after bounce n is ~h_n=h_0 e^{2n}~. The kinetic energy just after impact is ~e^2~ times its value just before. Mechanical energy is constant between impacts.",
  ["Trace an energy sequence","A 1 kg ball drops from 20 m, with ~g=10~ m/s² and ~e=1/2~. It hits at 20 m/s, rebounds at 10 m/s and rises 5 m. The second peak is ~5/4~ m and the third ~5/16~ m. The energy just after the third impact is ~10(5/16)=25/8~ J. The loss in the three impacts is ~200-25/8=1575/8~ J."]);
ask("Read e from two heights","A ball dropped from 18 m rebounds to 8 m. Find the coefficient at the horizontal floor, neglecting air resistance.",
  d,start(0,0,0),"2/3","The height ratio is a squared speed ratio.",
  "We have ~e^2=8/18=4/9~.",
  "The coefficient is nonnegative, so ~e=2/3~.");
ask("Track two bounces","A ball is released from 16 m and each smooth floor impact has coefficient ~1/2~. Neglect air resistance. What height in metres does the ball reach after the second bounce?",
  d,start(2,1,0),1,"Apply the height factor twice.",
  "Each rise is to one quarter of the preceding height. The first peak is 4 m.",
  "The second peak is ~4/4=1~ m.");
ask("Separate flight from impact","A ball bounces vertically, with negligible air resistance and ~0<e<1~. When does its mechanical energy decrease in this model?",
  d,start(5,0,1),"Only at each floor impact","Count potential and kinetic energy together.",
  "During free flight gravity transfers energy between kinetic and potential forms. Their sum is constant.",
  "At each impact the speed magnitude falls by the factor e while the height is unchanged, so mechanical energy decreases there.",["Throughout the upward motion","Only at each floor impact","Only at each highest point"]);
ask("Find the second impact loss","A 2 kg ball drops from 10 m and rebounds repeatedly with ~e=1/2~. Use ~g=10~ m/s² and neglect resistance. How many joules are lost at the second impact alone?",
  d,start(8,1,1),"75/2","Find the energy available immediately before the second impact.",
  "Initially the energy is 200 J. The first impact leaves ~200/4=50~ J, which is conserved during the next flight.",
  "The second impact loses ~50(1-1/4)=75/2~ J.");
ask("Sum several losses","A ball has 128 J of kinetic energy just before its first floor impact. For repeated vertical rebounds with ~e=1/2~ and no resistance, find the total loss in J over the first three impacts.",
  d,start(12,0,1),126,"Compare the initial energy with what survives three impacts.",
  "The energy just after the third impact is ~128(1/4)^3=2~ J.",
  "The total loss is ~128-2=126~ J.");

section("Sum the time and distance",undefined,12,[21,22,24,26],
  "The first fall from rest lasts ~t_0=\\sqrt{2h_0/g}~. The upward speed after bounce n is ~e^n g t_0~, so the complete flight back to the floor takes ~2e^n t_0~. For ~0<e<1~ the limiting time from release is ~t_0(1+e)/(1-e)~. The total distance uses the height ratio ~e^2~ instead. Real contacts take time and the constant-e model eventually loses accuracy.",
  ["The limit from release","Drop a ball from 5 m with ~g=10~ m/s² and ~e=3/5~. The initial fall takes 1 s. Later flights take ~6/5,18/25,\\ldots~ s, a progression with ratio ~3/5~. Their sum is ~(6/5)/(1-3/5)=3~ s, giving 4 s from release. The total distance is ~5+2(5)(9/25)/(1-9/25)=85/8~ m."]);
ask("Time the initial drop","A ball starts at rest 45 m above a floor. Take ~g=10~ m/s² with negligible resistance. Find the initial fall time in seconds.",
  e,start(0,0,0),3,"The fall has no upward part.",
  "Use ~45=5t^2~.",
  "The positive solution is ~t=3~ s.");
ask("Time a complete rebound","A ball arrives vertically at 20 m/s and bounces from a level floor with ~e=3/4~. Take ~g=10~ m/s² with no air resistance. How long in seconds until its next impact?",
  e,start(3,1,0),3,"The climb and return have equal durations.",
  "It leaves at 15 m/s and reaches the top in ~15/10=1.5~ s.",
  "It returns in another 1.5 s, so the flight lasts 3 s.");
ask("Choose the time ratio","In a vertical bouncing model with gravity alone during each flight and constant ~e=2/3~, what is the ratio of the duration of the next complete flight to the current complete flight?",
  e,start(4,0,1),"2/3","Flight duration depends linearly on launch speed.",
  "Each complete flight takes twice the outgoing speed divided by g.",
  "As the outgoing speed scales by ~2/3~, the time ratio is also ~2/3~.");
ask("Sum from the release instant","A ball takes 2 s to fall from rest. It then bounces vertically with constant ~e=1/2~ and negligible resistance. Find the limiting time from release in seconds, assuming instantaneous impacts.",
  e,start(7,1,1),6,"Include the initial descent only once.",
  "The first full flight takes ~2(1/2)(2)=2~ s. All full flights sum to ~2/(1-1/2)=4~ s.",
  "Including the initial 2 s gives 6 s.");
ask("Recover the coefficient from total time","A ball released from rest takes 1 s to reach the floor. The ideal vertical bounce model predicts a limiting total time of 7 s from release. Find the constant coefficient.",
  e,start(9,0,0),"3/4","The full flights contribute 6 s.",
  "We need ~2e/(1-e)=6~, so ~2e=6-6e~.",
  "Thus ~8e=6~ and ~e=3/4~.");
ask("Sum the distances","A ball drops from 12 m and rebounds vertically with ~e=1/2~, with no resistance. Find the limiting total distance travelled in metres.",
  e,start(12,1,0),20,"Double each rebound height but count the initial fall once.",
  "The first rise is 3 m and the heights have ratio ~1/4~. Their sum is ~3/(1-1/4)=4~ m.",
  "The total travel is ~12+2(4)=20~ m.");
ask("Inspect the elastic limit","A ball dropped from positive height bounces vertically from an ideal floor with ~e=1~ and no resistance. What happens to the sum of the flight times?",
  e,start(16,0,1),"It diverges","Consider the duration of each flight.",
  "Every complete flight reaches the original height and has the same positive duration.",
  "The partial sums grow without bound. The geometric sum for a ratio below one does not apply.",["It converges to the initial fall time","It is zero","It diverges"]);

section("Check the active direction and the ratio",undefined,7,[28,29,30],
  "Before each impact identify the local normal and verify approach. For a sequence distinguish a speed ratio from an energy ratio. Use the correct starting event when summing times or distances.",
  ["Recover a floor coefficient and a flight time","A ball falls 20 m from rest and its second rebound peak is ~5/4~ m. In the ideal constant-e model, ~20e^4=5/4~, giving ~e^4=1/16~ and ~e=1/2~. For ~g=10~ m/s² the first descent takes 2 s. The second complete rebound flight lasts ~2(1/2)^2(2)=1~ s. Its peak from ~v^2/(2g)~ with launch speed 5 m/s is indeed ~5/4~ m."]);
ask("Exit · Apply different coefficients","A particle hits the perpendicular smooth walls ~x=0~ then ~y=0~, moving freely in between. Its initial velocity is ~(-9,-4)~ m/s. The respective coefficients are ~2/3~ and ~1/2~. Find the final x and y velocity components in m/s.",
  a,start(6,0,0),[6,2],"Each component is normal to one wall.",
  "The first wall changes the x component to 6 m/s and keeps y at ~-4~ m/s.",
  "The second changes the y component to 2 m/s, giving ~(6,2)~ m/s.","ordered");
ask("Exit · Select the height factor","After a vertical drop from 25 m the first rebound reaches 9 m. Neglecting resistance, find the floor coefficient.",
  d,start(10,1,1),"3/5","Use the speed ratio.",
  "We have ~e^2=9/25~ from the heights.",
  "The admissible value is ~e=3/5~.");
ask("Exit · Exclude the first fall","A ball dropped from rest spends 2 s falling before its first impact. In the ideal model with constant ~e=1/3~, find the limiting time in seconds after the first impact, excluding the initial drop.",
  e,start(13,0,0),2,"Start with the first complete flight.",
  "Its duration is ~2(1/3)(2)=4/3~ s. Further durations form a geometric progression with ratio ~1/3~.",
  "The sum is ~(4/3)/(1-1/3)=2~ s.");

export const fmReboundsDeck=assemble(advancedLessons.find(l=>l.id==="fmRebounds")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why do the times between impacts increase in a narrow channel but decrease for a bouncing ball?",
  objective:"Resolve each smooth impact in its own coordinates and distinguish the geometric ratios for speed, height and time.",
  success:"I can reconstruct an exit velocity at a new wall and test a limiting bounce calculation against the initial conditions.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A 0.5 kg ball drops from rest through 45 m with ~g=10~ m/s². Its first rebound reaches 20 m. Assume instantaneous vertical bounces without resistance and constant restitution. Determine e and the next peak height. Find the energy lost at the second impact. Compare the limiting time from release with the total distance travelled.",
  examples,notes:[
    ["Direction","Choose a fresh inward unit normal at each wall."],
    ["Channel","Each crossing takes the width divided by the normal speed."],
    ["Height","The ratio of successive peaks is the square of the coefficient."],
    ["Time","Full flight times scale by e. Count the initial descent just once."],
    ["Model","The ideal infinite sum assumes constant restitution and instantaneous contacts."]
  ]
});
