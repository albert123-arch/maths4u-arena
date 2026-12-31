import {advancedLessons} from "./public-advanced-lessons";
import type {FMCombinedModel} from "./public-fm-combined-mechanics-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMCombinedModel>();
const a="fmCombinedProjectile",b="fmCombinedSpring",c="fmCombinedLoop",d="fmCombinedDrag",e="fmCombinedEdge";
const start=(...v:number[])=>[...v,0];

section("From an impulse to a flight",undefined,10,[1,2,4],
  "Divide a problem at each impact. Across a short impact use impulse, momentum where appropriate, and restitution. Then use the outgoing velocity as the initial velocity for the next motion. A smooth horizontal floor leaves the horizontal component unchanged. During the following flight, take upward positive and neglect air resistance. Use ~g=10~ m/s² in this lesson.",
  ["Rebound before a second landing","A particle strikes a smooth floor at ~(6,-10)~ m/s in horizontal and vertical axes. For ~e=1/2~ it leaves at ~(6,5)~ m/s. Set the impact point as origin and restart the clock. Then ~x=6t,y=5t-5t^2~. The roots of ~y=0~ are 0 and 1. The next landing is at 1 s, 6 m from impact. The peak at ~t=1/2~ s is ~5/4~ m above the floor. Just before landing the velocity is ~(6,-5)~ m/s."]);
ask("Select the correct law","A small particle hits a smooth horizontal floor obliquely and rebounds. Which quantity is unchanged during the short impact, assuming a negligible gravitational impulse?",
  a,start(0,0,0),"Horizontal momentum of the particle","Locate the impulse from the floor.",
  "The smooth floor supplies a vertical impulse. The horizontal impulse is zero.",
  "Horizontal momentum is unchanged. Vertical momentum changes and kinetic energy may decrease.",["Vertical momentum of the particle","Total kinetic energy for every e","Horizontal momentum of the particle"]);
ask("Set the launch vector","A smooth floor receives a ball with velocity ~(7,-12)~ m/s, upward positive. The coefficient is ~2/3~. Find the two outgoing velocity components in horizontal then vertical order.",
  a,start(3,0,1),[7,8],"Use restitution in the vertical direction only.",
  "The horizontal velocity remains 7 m/s. The vertical velocity becomes ~-(2/3)(-12)=8~ m/s.",
  "The next flight starts at ~(7,8)~ m/s.","ordered");
ask("Exclude the launch root","After a floor impact a ball has vertical velocity 8 m/s upwards. Ignoring resistance with ~g=10~ m/s², find the time in seconds to its next contact with the same floor.",
  a,start(6,1,0),"8/5","Solve for a later zero height.",
  "The height is ~8t-5t^2=t(8-5t)~. One root is the impact instant.",
  "The positive root ~t=8/5~ s gives the next contact.");
ask("Reconstruct a measured rebound","On a smooth horizontal floor a ball arrives with horizontal speed 5 and downward speed 12 m/s. Its next contact is 9 m away. Neglect drag and use ~g=10~ m/s². Determine e.",
  a,start(9,0,0),"3/4","Infer the flight duration from horizontal motion.",
  "Flight time is ~9/5~ s. The launch vertical speed is half the product of g and flight time, giving 9 m/s.",
  "Hence ~e=9/12=3/4~. The required speed is below the approach speed.");
ask("Calculate the impulse before flight","A ball of mass 0.4 kg hits a smooth floor with downward speed 15 m/s and then rises to 5 m. Ignore resistance and weight impulse and use ~g=10~ m/s². Find the upward floor impulse in N s.",
  a,start(13,1,1),10,"Use the height to recover the outgoing speed.",
  "The launch speed upwards is ~\\sqrt{2(10)(5)}=10~ m/s. The signed vertical change is ~10-(-15)=25~ m/s.",
  "The upward impulse is ~0.4(25)=10~ N s.");

section("Transfer energy to a spring",undefined,10,[6,7,9,10],
  "When A strikes B beside a relaxed spring, assume the spring impulse is negligible during the collision. Find B’s launch speed from the pair equations. After separation apply mechanical energy to B and the spring on a smooth horizontal track. A spring with stiffness k stores ~kx^2/2~ at compression x. Check that A cannot strike B again before the stage ends.",
  ["Keep only the energy available to B","Two 2 kg carts collide at ~e=1/2~. A enters at 8 m/s and B is stationary against a relaxed spring. Momentum and restitution give ~v_A+v_B=8,v_B-v_A=4~, hence ~v_A=2,v_B=6~ m/s. B carries 36 J. For ~k=50~ N/m, ~25x^2=36~ gives ~x=6/5~ m. To check separation, B’s motion is ~x_B=1.2\\sin(5t)~ up to ~t=\\pi/10~ s. Its speed falls continuously. Even at maximum compression A travels only ~\\pi/5<1.2~ m. The gap first grows and then decreases, staying positive after separation."]);
ask("Select the energy system","A and B collide inelastically. After separation B alone compresses a relaxed spring on a smooth level track. Which energy determines the maximum compression if A does not return?",
  b,start(0,0,0),"The kinetic energy of B just after impact","Begin the compression stage just after separation.",
  "The collision may dissipate energy and A may leave with some energy. Neither contribution reaches the spring.",
  "The kinetic energy of B just after impact converts into elastic energy.",["The initial kinetic energy of A and B","The kinetic energy of B just after impact","The kinetic energy lost during impact"]);
ask("Launch the spring cart","A of mass 3 kg moving at 8 m/s strikes stationary B of mass 1 kg. Pair restitution is ~1/2~ and external impulse is negligible. Find the exit velocities in m/s, A first.",
  b,start(2,1,0),[5,9],"Use the weighted momentum and the separation speed.",
  "Momentum gives ~3v_A+v_B=24~ and restitution gives ~v_B-v_A=4~.",
  "Substituting ~v_B=v_A+4~ gives ~v_A=5,v_B=9~ m/s.","ordered");
ask("Stop the cart elastically","A 1 kg cart leaves an impact at 9 m/s and compresses a spring of stiffness 100 N/m from natural length. No other work is done. Find the maximum compression in metres.",
  b,start(5,0,1),"9/10","Set the cart speed to zero at the first turning point.",
  "The energy balance is ~\\frac12(1)9^2=\\frac12(100)x^2~.",
  "The positive compression is ~x=9/10~ m.");
ask("Include a constant resistance","A 2 kg cart starts compressing a relaxed spring at 6 m/s. The stiffness is 64 N/m and a constant resistance of 4 N opposes compression. Find the maximum compression in metres.",
  b,start(8,1,1),1,"Account for work against resistance.",
  "The 36 J available satisfies ~36=32x^2+4x~. Divide by 4 to get ~8x^2+x-9=(x-1)(8x+9)=0~.",
  "The negative root is inadmissible, leaving ~x=1~ m. The energy split is 32 J elastic and 4 J dissipated.");
ask("Infer an impact coefficient","Equal carts collide directly. A enters at 10 m/s and B is stationary. B of mass 2 kg then compresses a relaxed spring of stiffness 200 N/m by 0.8 m, without losses or further contact. Determine the pair coefficient.",
  b,start(12,1,0),"3/5","Work back from the compression to B’s speed.",
  "From ~2v_B^2=200(0.8)^2~ we obtain ~v_B=8~ m/s. Momentum gives ~v_A=2~ m/s.",
  "The separating speed is 6 m/s and approach speed is 10 m/s, so ~e=3/5~.");

section("Check circular contact after impact",undefined,11,[11,12,14,15],
  "A particle enters the inside of a smooth vertical circle at the bottom with speed U. At angle ~\\theta~ from the downward radius its rise is ~r(1-\\cos\\theta)~. Energy gives ~v^2=U^2-2gr(1-\\cos\\theta)~. Inward force balance gives ~N=m(v^2/r+g\\cos\\theta)~. A one-sided track can push only, so require ~N\\ge0~. At the top the limiting condition is ~U^2\\ge5gr~.",
  ["A borderline launch","A 1 kg particle A reaches stationary B of equal mass at 12 m/s. With ~e=2/3~ the sum of the exit velocities is 12 and their difference B minus A is 8. B enters the track at 10 m/s. For ~r=2~ m and ~g=10~ m/s² the limiting squared speed is 100. At the top ~v^2=100-80=20~ and ~N=1(20/2-10)=0~ N. The reaction is positive earlier since it decreases with height. B just maintains contact."]);
ask("Determine the launch requirement","A particle enters the base of a smooth vertical loop of radius 2 m on the inside. With ~g=10~ m/s², find the minimum speed in m/s for contact throughout the loop.",
  c,start(0,0,0),10,"At the top the normal reaction first reaches zero in the limiting case.",
  "The top speed squared must be at least ~gr~. The climb requires a further ~4gr~ in the squared entry speed.",
  "Thus ~U_{\\min}=\\sqrt{5gr}=\\sqrt{100}=10~ m/s.");
ask("Convert the limit to e","A strikes an equal stationary particle B directly at 16 m/s. B must leave at 10 m/s or faster to complete a loop. Find the minimum coefficient.",
  c,start(3,1,0),"1/4","Express B’s speed using the sum and separating difference.",
  "The equations give ~v_B=8(1+e)~. Hence ~8(1+e)\\ge10~.",
  "This gives ~e\\ge1/4~, so the minimum is ~1/4~.");
ask("Find the reaction at the side","A 2 kg particle enters the inside of a smooth vertical circle of radius 2 m at 12 m/s at the base. Use ~g=10~ m/s². Find the reaction in N at the side, one radius above the base.",
  c,start(5,0,1),104,"Gravity has no radial component at the side.",
  "Energy gives ~v^2=144-2(10)(2)=104~. The required inward force is ~mv^2/r~.",
  "The reaction is ~2(104)/2=104~ N.");
ask("Decide whether energy is sufficient evidence","At the top of an inside loop of radius 2 m a calculation predicts speed squared 12 m²/s². Use ~g=10~ m/s². What follows for a particle on a one-sided smooth track?",
  c,start(8,0,0),"It must lose contact before the top","Calculate the required reaction per kilogram.",
  "At the top ~N/m=v^2/r-g=12/2-10=-4~ N/kg.",
  "The track cannot pull the particle. A path following the track to the top is impossible even though the predicted speed is positive.",["It must lose contact before the top","It maintains contact because the speed is positive","The reaction is zero at the top"]);
ask("Locate loss of contact","A particle enters the base of an inside vertical loop at speed U with ~U^2=70~ m²/s². The radius is 2 m and ~g=10~ m/s². Find ~\\cos\\theta~ when it leaves the smooth track, measuring from the downward radius.",
  c,start(12,1,1),"-1/2","Set the required reaction to zero and eliminate speed.",
  "Energy gives ~v^2=70-40(1-\\cos\\theta)=30+40\\cos\\theta~. Then ~N/m=15+30\\cos\\theta~.",
  "At zero reaction ~\\cos\\theta=-1/2~. Here ~v^2=10>0~, so the particle is still moving.");

section("Start a resistance law after rebound",undefined,10,[16,17,19],
  "Choose outward from a wall as positive. If the incoming velocity is ~-u~, the initial value for the next motion is ~v(0)=eu~. With linear resistance ~-cv~ and positive speed, ~m\\,dv/dt=-cv~ gives ~v=eu\\exp(-ct/m)~. Integrating from the impact gives ~x=(meu/c)(1-\\exp(-ct/m))~. The limiting distance is finite although the speed stays positive for every finite time.",
  ["Seek a distance rather than a time","A 2 kg slider reaches the wall at 12 m/s and rebounds with ~e=1/2~. Its outward speed is 6 m/s. With ~c=1~ kg/s the equation is ~2\\,dv/dt=-v~. Thus ~v=6\\exp(-t/2)~ and ~x=12(1-\\exp(-t/2))~. When the speed is 3 m/s, ~\\exp(-t/2)=1/2~, so ~t=2\\ln2~ s and ~x=6~ m. The limiting distance is 12 m."]);
ask("Initialise the resistance equation","A particle approaches a wall at 15 m/s and rebounds with ~e=2/5~. For the outward-positive resistance model beginning at impact, find ~v(0)~ in m/s.",
  d,start(0,0,0),6,"Distinguish approach speed from rebound speed.",
  "The incoming signed velocity is ~-15~ m/s. Restitution changes it to ~-(2/5)(-15)~ m/s.",
  "Hence ~v(0)=6~ m/s.");
ask("Read an exponential solution","After a rebound a particle satisfies ~3\\,dv/dt=-6v~ with ~v(0)=8~ m/s. Find the positive constant k in ~v=8\\exp(-kt)~ in SI units.",
  d,start(3,1,0),2,"Differentiate the proposed expression.",
  "We have ~dv/dt=-kv~, hence ~-3kv=-6v~.",
  "For positive v divide by ~-3v~ to get ~k=2~ per second.");
ask("Compute the limiting travel","A 3 kg particle leaves a wall at 8 m/s. The only force during its outward motion is a resistance of magnitude ~2v~ N, with speed v in m/s. Find the limiting distance in metres.",
  d,start(6,0,1),12,"Integrate the velocity or use ~dv/dx~.",
  "For ~v>0~, ~3v\\,dv/dx=-2v~ reduces to ~dv/dx=-2/3~. Hence ~v=8-2x/3~.",
  "As the speed tends to zero, x tends to 12 m.");
ask("Invert a limiting distance","A 2 kg slider hits a wall at 10 m/s. It rebounds against linear resistance ~3v~ N. Its limiting outward travel is 4 m. Find the coefficient of restitution.",
  d,start(9,1,1),"3/5","Express the outward initial speed as ~10e~.",
  "The limiting distance is ~m v(0)/c=2(10e)/3~.",
  "Equating this to 4 gives ~e=12/20=3/5~.");
ask("Test a stopping claim","A slider leaves a wall at 5 m/s with velocity ~5\\exp(-t/3)~ m/s for ~t\\ge0~. Which statement is correct?",
  d,start(12,1,0),"It never stops at a finite time","Consider the sign of the exponential.",
  "The exponential is strictly positive for finite t. The speed tends to zero as t increases.",
  "No finite stopping time exists in this model, and the motion does not reverse.",["It stops at 3 seconds","It never stops at a finite time","It reverses after 3 seconds"]);

section("Work backwards from a landing point",undefined,12,[21,22,24,26],
  "A strikes B horizontally at the edge of a smooth table. If B leaves horizontally from height h, its flight takes ~T=\\sqrt{2h/g}~. The measured range R gives its speed ~R/T~. Work backwards through momentum and restitution. Reject any result outside ~0\\le e\\le1~. State whether the floor, table or spring supplies an external impulse along your chosen axis.",
  ["Recover a coefficient from a range","Equal particles collide at a table edge. A approaches at 8 m/s and B is still. B travels 12 m horizontally while dropping 20 m. Taking ~g=10~ m/s² gives ~T=2~ s and ~v_B=6~ m/s. Horizontal momentum gives ~v_A=8-6=2~ m/s. Restitution gives ~e=(6-2)/8=1/2~. With each mass 1 kg the initial kinetic energy is 32 J and the immediate final energy is 20 J. The missing 12 J is lost during impact. Gravity adds energy to B’s motion during its subsequent descent."]);
ask("Convert a height to time","A ball leaves a horizontal table at speed 9 m/s from a height of 5 m. Its initial vertical component is zero. Use ~g=10~ m/s² without air resistance. Find the flight time in seconds.",
  e,start(0,0,0),1,"Only vertical motion determines the time.",
  "The drop is ~5=5t^2~.",
  "Taking the positive root gives 1 s.");
ask("Recover a horizontal launch","A particle leaves a 20 m high platform horizontally and lands 15 m from its base. Take ~g=10~ m/s² and neglect air resistance. Find its launch speed in m/s.",
  e,start(2,1,0),"15/2","Determine flight time from the height first.",
  "From ~20=5t^2~ we obtain ~t=2~ s.",
  "The constant horizontal velocity is ~15/2~ m/s.");
ask("Reconstruct the other particle","Equal particles A and B collide at the edge of a table. A enters at 10 m/s, B is stationary and B leaves horizontally at 7.5 m/s. With negligible external horizontal impulse, find A’s outgoing speed in m/s and e.",
  e,start(5,0,1),["5/2","1/2"],"Use the common mass to simplify momentum.",
  "We have ~v_A=10-7.5=2.5~ m/s. The separation speed is ~7.5-2.5=5~ m/s.",
  "The coefficient is ~5/10=1/2~, so the requested pair is ~5/2,1/2~.","ordered");
ask("Rule out a measured range","Equal particles collide directly at a table edge, A moving at 6 m/s and B at rest. B leaves horizontally for a 2 s flight. Which range in metres is impossible for ~0\\le e\\le1~?",
  e,start(7,1,1),"14","Bound the speed of B before multiplying by time.",
  "The outgoing speed is ~3(1+e)~ m/s, lying between 3 and 6 m/s.",
  "The range is between 6 and 12 m inclusive. A 14 m range contradicts the assumptions.",["8","12","14"]);
ask("Check the collision loss","Two 2 kg particles collide directly at a platform edge. A enters at 10 m/s, B is stationary and their immediate exit speeds are 2 and 8 m/s to the right. How much kinetic energy in J is lost during impact alone?",
  e,start(10,0,0),32,"Compare both bodies just before and just after impact.",
  "The incoming kinetic energy is 100 J. The immediate outgoing total is ~2^2+8^2=68~ J.",
  "The loss is 32 J. No fall has yet occurred.");
ask("Add the energy of a fall","A 1 kg particle leaves a collision horizontally at 6 m/s from 5 m above the ground. Use ~g=10~ m/s² and neglect air resistance. Find its kinetic energy in J just before landing.",
  e,start(12,1,0),68,"The decrease in gravitational energy increases kinetic energy.",
  "The launch energy is ~\\frac12(1)6^2=18~ J. The fall releases ~1(10)(5)=50~ J.",
  "The landing kinetic energy is ~18+50=68~ J.");
ask("Infer e for unequal masses","A 2 kg particle A moving at 9 m/s strikes stationary B of mass 1 kg at a table edge. B leaves horizontally and covers 10 m in 1 s. Find e.",
  e,start(16,0,1),"2/3","First find B’s velocity, then use weighted momentum.",
  "B leaves at 10 m/s. Conservation gives ~18=2v_A+10~, so ~v_A=4~ m/s.",
  "The separation speed is 6 m/s. Hence ~e=6/9=2/3~.");

section("Present a complete argument",undefined,7,[28,29,30],
  "Draw a clear boundary between every two stages. At each boundary record the state passed on, including velocity direction and height. Explain why the selected equation applies. End by checking units, signs, energy and any contact restriction.",
  ["Decide which proposed outcome is possible","Two 1 kg particles collide at a loop entrance, A moving at 14 m/s and B at rest. Their restitution coefficient is ~2/7~. Momentum and restitution give ~v_A+v_B=14~ and ~v_B-v_A=4~, so B enters at 9 m/s. The loop radius is 2 m. With ~g=10~ m/s², ~9^2<5gr=100~. Although energy alone would predict ~v^2=1~ at the top, contact fails earlier. Solving ~N/m=(81-40)/2+30\\cos\\theta=0~ gives ~\\cos\\theta=-41/60~ with positive speed squared ~41/3~. The track cannot force a full loop."]);
ask("Exit · Connect rebound to range","A particle reaches a smooth floor at ~(4,-15)~ m/s and rebounds with ~e=2/3~. Neglect drag and use ~g=10~ m/s². Find the horizontal distance in metres to the next floor contact.",
  a,start(4,0,0),8,"Find the upward rebound velocity first.",
  "It leaves with vertical velocity 10 m/s. The flight lasts ~2(10)/10=2~ s.",
  "The horizontal speed stays 4 m/s, giving 8 m.");
ask("Exit · Convert a launch to compression","B of mass 2 kg leaves a collision at 5 m/s and compresses a relaxed spring of stiffness 50 N/m. The track is smooth and horizontal. Find the maximum compression in metres without another impact.",
  b,start(8,1,1),1,"Match B’s launch energy to the spring energy.",
  "The energy equation gives ~\\frac12(2)(25)=\\frac12(50)x^2~.",
  "Thus ~x^2=1~ and maximum compression is 1 m.");
ask("Exit · Reconstruct the coefficient","An equal-mass collision launches stationary B horizontally. A enters at 12 m/s. B lands 18 m away in 2 s. Find e, assuming no drag and negligible external horizontal impulse at collision.",
  e,start(14,0,0),"1/2","Use the measured range and flight time to get B’s speed.",
  "B leaves at 9 m/s and momentum gives A speed ~12-9=3~ m/s.",
  "The separating speed is 6 m/s. Dividing by 12 gives ~e=1/2~.");

export const fmCombinedDeck=assemble(advancedLessons.find(l=>l.id==="fmCombined")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a ball have enough energy to reach the top of a loop and still leave the track before it gets there?",
  objective:"Transfer a verified post-impact state into flight, spring motion, circular motion or a resistance model.",
  success:"I can justify the law used at each stage and reject a solution that breaks a contact or energy condition.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A 1 kg particle A moving at 15 m/s hits stationary B of mass 2 kg directly. With ~e=4/5~, find both outgoing velocities and the collision energy loss. B enters an inside vertical loop of radius 1.8 m. With ~g=10~ m/s², test whether B can maintain contact to the top. If contact fails, find the cosine of the angle from the downward radius at separation and verify the speed is still positive.",
  examples,notes:[
    ["Impact","Apply restitution only along the contact normal."],
    ["Flight","Transfer the launch velocity and choose the later time root."],
    ["Spring","Track only the energy available to the compressing body."],
    ["Circular motion","Check for a nonnegative reaction as well as real speed."],
    ["Resistance","Restart the differential equation with the actual outgoing velocity."]
  ]
});
