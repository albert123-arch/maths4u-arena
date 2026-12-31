import {advancedLessons} from "./public-advanced-lessons";
import type {FMDirectImpactsModel} from "./public-fm-restitution-and-direct-impacts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMDirectImpactsModel>();
const a="fmDirectImpactsApproach",b="fmDirectImpactsOvertake",c="fmDirectImpactsHeadOn",d="fmDirectImpactsImpulse",e="fmDirectImpactsEnergy";
const start=(...v:number[])=>[...v,0];

section("Choose one signed axis",undefined,10,[1,2,4],
  "Treat the short impact as instantaneous. Both centres move along one straight line. Take right as positive. Let A be to the left of B, with masses ~m_A,m_B~. Use ~u_A,u_B~ just before contact and ~v_A,v_B~ just after. Each velocity carries a sign. If the net external impulse on the pair along the line is negligible, total momentum is conserved. Its SI unit is ~\\mathrm{kg\\,m\\,s^{-1}}~.",
  ["A head-on approach","Two 2 kg carts have velocities ~5~ and ~-1~ m/s. The total momentum is ~2(5)+2(-1)=8~ kg m/s, directed right. In one second A would move 5 m right and B 1 m left, so the gap closes at ~5-(-1)=6~ m/s. Reversing B to ~+1~ m/s raises the momentum to 12 kg m/s but reduces the closing speed to 4 m/s."]);
ask("Assign the sign first","Right is positive. A 1.5 kg trolley rolls left at 4 m/s. Give its signed momentum in kg m/s.",
  a,start(0,0,0),-6,"Convert speed into a signed velocity.",
  "The velocity is ~-4~ m/s, so ~p=1.5(-4)~.",
  "Thus the momentum is ~-6~ kg m/s. Its direction is left.");
ask("Combine opposing momenta","Two carts move along a line. The 4 kg cart has velocity ~+3~ m/s and the 2 kg cart has velocity ~-5~ m/s. Find the total signed momentum in kg m/s.",
  a,start(3,0,0),2,"Add the two signed products.",
  "The momenta are ~4(3)=12~ and ~2(-5)=-10~ kg m/s.",
  "The total is ~12-10=2~ kg m/s in the positive direction.");
ask("Decide whether contact is possible","A is left of B on a horizontal track. Which pair of constant velocities ~u_A,u_B~ in m/s closes the gap, with right positive?",
  a,start(5,1,0),"~-1,-4~","Contact requires the left cart to have greater signed velocity.",
  "Evaluate ~u_A-u_B~ for each pair. The differences are ~-3,-3,3~ m/s.",
  "Only the third pair closes the gap. Both carts move left, but B moves left faster.",["~2,5~","~-4,-1~","~-1,-4~"]);
ask("Establish the conservation condition","Which assumption allows conservation of total linear momentum along the impact line for two colliding bodies?",
  a,start(6,0,0),"Negligible net external impulse on the pair","Apply the impulse relation to the whole pair.",
  "The two internal impulses cancel. The change of total momentum equals the net external impulse.",
  "If this is negligible the total momentum is unchanged to the accuracy of the model. Equal masses or speeds are unnecessary.",["Negligible net external impulse on the pair","Equal masses","Equal speeds after impact"]);
ask("Work back from a total","A 3 kg body has velocity ~+6~ m/s. Together with a 5 kg body its total momentum is ~-2~ kg m/s. Find the signed velocity of the 5 kg body in m/s.",
  a,start(7,1,1),-4,"Subtract the known contribution before dividing.",
  "Write ~18+5u=-2~, giving ~5u=-20~.",
  "Thus ~u=-4~ m/s, opposite to the first body's motion.");

section("Compare closing and separating speeds",undefined,10,[6,7,9,10],
  "For direct impact with A initially left of B and ~u_A>u_B~, the approach speed is ~u_A-u_B~. The separation speed is ~v_B-v_A~. Newton’s experimental law gives ~v_B-v_A=e(u_A-u_B)~. The coefficient of restitution e is dimensionless and lies between 0 and 1 inclusive in this model. Use differences of signed velocities, even when both bodies move in the same direction.",
  ["A catches a slower cart","A of mass 3 kg catches B of mass 1 kg. Their velocities are 6 and 2 m/s to the right, with ~e=1/2~. The approach speed is 4 m/s, so ~v_B-v_A=2~. Momentum gives ~3v_A+v_B=20~. Substitute ~v_B=v_A+2~ to obtain ~4v_A=18~. Thus ~v_A=9/2~ and ~v_B=13/2~ m/s. The check is ~3(9/2)+13/2=20~."]);
ask("Find a closing speed","A is behind B. Both move right with speeds 11 and 4 m/s respectively. What is their speed of approach in m/s?",
  b,start(0,0,0),7,"Track the gap between the bodies.",
  "A gains 11 m per second while B moves 4 m farther right.",
  "The gap closes at ~11-4=7~ m/s.");
ask("Apply the restitution law","A approaches from the left with velocity 7 m/s and B approaches from the right with velocity ~-5~ m/s. Given ~e=3/8~, find the speed of separation in m/s.",
  b,start(4,0,0),"9/2","Find the difference of the signed incoming velocities.",
  "The closing speed is ~7-(-5)=12~ m/s.",
  "The separation speed is ~12(3/8)=9/2~ m/s.");
ask("Resolve a sign dispute","For a direct collision with A initially left of B, ~u_A=9,u_B=3~ m/s and ~e=2/3~. Which relation is correct immediately after impact?",
  b,start(7,1,0),"~v_B-v_A=4~","The distance between centres must grow after a rebound.",
  "The approach speed is ~9-3=6~ m/s. Multiplying by ~2/3~ gives 4 m/s.",
  "B is to the right, so the distance grows at ~v_B-v_A=4~ m/s.",["~v_A-v_B=4~","~v_B-v_A=4~","~v_A+v_B=8~"]);
ask("Measure restitution from a recording","At impact A is left of B. Velocities before are 8 and 2 m/s. Velocities after are 3 and 6 m/s, in the same order. Find e.",
  b,start(8,0,1),"1/2","Use the speed of separation divided by the speed of approach.",
  "Separation is ~6-3=3~ m/s. Approach is ~8-2=6~ m/s.",
  "Thus ~e=3/6=1/2~, with no units.");
ask("Test a proposed result","In a direct impact the speed of approach is 5 m/s. Which proposed speed of separation in m/s is incompatible with ~0\\le e\\le1~?",
  b,start(11,1,1),"~6~","The ratio cannot exceed one.",
  "The values of e would be ~0,1,6/5~ respectively.",
  "Only 6 m/s would require a coefficient greater than one.",["~0~","~5~","~6~"]);

section("Solve for both final velocities",undefined,11,[11,12,14,15],
  "For a direct collision of two smooth spheres, take the signed momentum equation and the relative speed equation together. Substitute one velocity into the other equation. A negative result indicates leftward motion. Check the total momentum and ensure that the bodies are separating or have equal final velocity.",
  ["A rebound on a balanced track","A 1 kg cart on the left has velocity 6 m/s. B of mass 3 kg has velocity ~-2~ m/s. With ~e=1/2~, momentum gives ~v_A+3v_B=0~ and restitution gives ~v_B-v_A=4~. Put ~v_A=v_B-4~ into the first equation. Then ~4v_B=4~, so ~v_B=1~ and ~v_A=-3~ m/s. Both rebound. Their final momenta cancel and the separation speed is half of 8 m/s."]);
ask("Build both equations","A 2 kg cart moving right at 7 m/s approaches a 3 kg cart moving left at 2 m/s. For ~e=2/3~, give the total signed momentum in kg m/s and the separation speed in m/s, in that order.",
  c,start(0,0,0),[8,6],"Use mass only for the momentum calculation.",
  "The total momentum is ~2(7)+3(-2)=8~ kg m/s.",
  "The approach speed is ~7-(-2)=9~ m/s, so separation is ~9(2/3)=6~ m/s.","ordered");
ask("Complete a head-on calculation","In a direct impact A of mass 2 kg moves at ~+7~ m/s towards B of mass 3 kg moving at ~-2~ m/s. With ~e=2/3~, determine ~v_A,v_B~ in m/s.",
  c,start(8,0,0),[-2,4],"Eliminate one velocity using restitution.",
  "We have ~2v_A+3v_B=8~ and ~v_B=v_A+6~. Thus ~5v_A+18=8~.",
  "Hence ~v_A=-2~ and ~v_B=4~ m/s. Check ~-4+12=8~ kg m/s.","ordered");
ask("Can both leave to the left?","A of mass 1 kg and B of mass 3 kg have incoming velocities ~+6,-4~ m/s with A on the left. Given ~e=1/4~, find ~v_A,v_B~ in m/s.",
  c,start(9,1,1),["-27/8","-7/8"],"B can be moving left and still separate from A.",
  "The total is ~-6~ kg m/s and ~v_B-v_A=5/2~. Substitution gives ~4v_A+15/2=-6~.",
  "Thus ~v_A=-27/8~ and ~v_B=-7/8~ m/s. Since B moves left more slowly, the gap increases.","ordered");
ask("Strike a stationary target","A smooth sphere of mass 2 kg with velocity 9 m/s hits a stationary 4 kg sphere directly. Given ~e=1/2~, find both final velocities in m/s, striker first.",
  c,start(12,1,0),[0,"9/2"],"Both velocities are measured in the incoming direction.",
  "The equations are ~2v_A+4v_B=18~ and ~v_B=v_A+9/2~.",
  "Substitution gives ~6v_A+18=18~, so ~v_A=0,v_B=9/2~ m/s.","ordered");
ask("Check an alleged rebound","A is on the left of B at contact. Someone proposes outgoing velocities ~v_A=-2~ and ~v_B=-5~ m/s, right positive. Which conclusion follows?",
  c,start(14,0,1),"The pair is still approaching","Find the signed rate of change of the gap.",
  "The difference is ~v_B-v_A=-5-(-2)=-3~ m/s.",
  "The gap would still decrease. These cannot be final velocities just after a completed direct impact.",["The pair is still approaching","Both must have stopped","The separation speed is 3 m/s"]);

section("Account for each impulse",undefined,10,[16,17,19],
  "Impulse equals the change in momentum. For A use ~J_A=m_A(v_A-u_A)~ with signs throughout. The two contact impulses are equal in magnitude and opposite in direction. If the outside impulses during the collision are negligible, each change in momentum equals its contact impulse.",
  ["A cart stops on contact","A of mass 2 kg approaches stationary B of mass 3 kg at 10 m/s. With ~e=2/3~, we have ~2v_A+3v_B=20~ and ~v_B-v_A=20/3~. Substituting gives ~5v_A+20=20~, so ~v_A=0,v_B=20/3~ m/s. A receives ~2(0-10)=-20~ N s. B receives ~3(20/3)=20~ N s. The net impulse on the pair is zero."]);
ask("Keep the rebound sign","A 0.8 kg sphere moves right at 5 m/s and rebounds left at 3 m/s. Give the signed impulse on the sphere in N s, right positive.",
  d,start(0,0,0),"-32/5","Subtract the incoming velocity from the outgoing velocity.",
  "The change of velocity is ~-3-5=-8~ m/s.",
  "The impulse is ~0.8(-8)=-6.4=-32/5~ N s.");
ask("Use the opposite impulse","During an isolated collision A receives an impulse of ~-12~ N s. B has mass 4 kg and initial velocity ~-2~ m/s. What is its final velocity in m/s?",
  d,start(7,1,0),1,"B receives the opposite impulse.",
  "The impulse on B is ~+12~ N s, so ~4(v_B+2)=12~.",
  "Thus ~v_B+2=3~, giving ~v_B=1~ m/s.");
ask("Stop a moving body","A 3 kg trolley moving left at 4 m/s stops on impact. Find its signed impulse in N s with right positive.",
  d,start(8,0,1),12,"Its initial momentum is negative.",
  "The velocity change is ~0-(-4)=4~ m/s.",
  "The impulse is ~3(4)=12~ N s to the right.");
ask("Compare impulses with velocity changes","A 2 kg cart loses 6 m/s of rightward velocity in a collision with a 5 kg cart. Find the signed velocity change of the 5 kg cart in m/s if outside impulses are negligible.",
  d,start(13,1,1),"12/5","The carts have equal and opposite changes in momentum.",
  "The first cart changes momentum by ~2(-6)=-12~ kg m/s.",
  "The other gains 12 kg m/s. Dividing by 5 kg gives ~12/5~ m/s.");
ask("Find a mean force","During 0.04 s of contact, a 1.2 kg trolley changes velocity from ~+3~ to ~-2~ m/s. Find the mean resultant force on it in newtons.",
  d,start(16,0,0),-150,"Use impulse divided by duration.",
  "The change of momentum is ~1.2(-2-3)=-6~ N s.",
  "The mean force is ~-6/0.04=-150~ N. Its direction is negative.");

section("Compare the limiting cases",undefined,12,[21,22,24,26],
  "At ~e=1~ the impact is perfectly elastic. With negligible external impulse, the total kinetic energy of this pair in direct impact is conserved. At ~e=0~, an inelastic impact has zero separation speed and a common final velocity along the line. This does not require either body to stop. For ~0<e<1~ kinetic energy is lost even though momentum is conserved.",
  ["Identical carts, different outcomes","A 1 kg cart at 8 m/s hits an identical stationary cart. Momentum gives ~v_A+v_B=8~. If ~e=0~, the velocities are both 4 m/s and the kinetic energy falls from ~\\frac12(8^2)=32~ J to ~2(\\frac12)(4^2)=16~ J. If ~e=1~, ~v_B-v_A=8~, giving ~v_A=0,v_B=8~ m/s. The final energy is 32 J. Both outcomes have momentum 8 kg m/s."]);
ask("Find the common velocity","A 3 kg trolley at ~+8~ m/s collides directly with a stationary 1 kg trolley. For ~e=0~, find their common velocity in m/s.",
  e,start(0,0,0),6,"Zero separation means a shared velocity.",
  "Momentum gives ~3(8)+1(0)=(3+1)v~.",
  "Thus ~v=24/4=6~ m/s.");
ask("Exchange velocities","Two equal smooth spheres have incoming velocities ~+5,-3~ m/s with the first on the left. Their direct collision is perfectly elastic. Find both final velocities in m/s in the original order.",
  e,start(8,0,1),[-3,5],"Equal masses allow the common mass to cancel.",
  "We have ~v_A+v_B=2~ and ~v_B-v_A=8~.",
  "Adding gives ~2v_B=10~, so ~v_B=5,v_A=-3~ m/s.","ordered");
ask("Calculate kinetic energy loss","A 3 kg cart moving at 8 m/s and a stationary 1 kg cart collide directly. They move together at 6 m/s afterwards. Find the kinetic energy lost in joules.",
  e,start(12,1,0),24,"Compare the sum of energies before and after.",
  "Initially ~K=\\frac12(3)(8^2)=96~ J. Afterwards ~K=\\frac12(4)(6^2)=72~ J.",
  "The loss is ~96-72=24~ J.");
ask("Verify unequal masses at e equal to one","A 3 kg cart at 8 m/s strikes a stationary 1 kg cart directly in a perfectly elastic collision. Find ~v_A,v_B~ in m/s, heavy cart first.",
  e,start(13,1,1),[4,12],"The light cart can leave faster than the incoming cart.",
  "Conservation and restitution give ~3v_A+v_B=24~ and ~v_B-v_A=8~.",
  "Hence ~4v_A=16~, yielding ~4,12~ m/s. Check ~\\frac12(3)(4^2)+\\frac12(12^2)=96~ J, equal to the initial energy.","ordered");
ask("Reject a claim about energy","In a direct impact of two approaching smooth spheres, external impulses are negligible and ~e=0.6~. Which total is conserved for the pair?",
  e,start(15,0,0),"Linear momentum only","Consider the initial and final relative speeds.",
  "The two contact impulses cancel, conserving total momentum. The separating speed is smaller than the nonzero approach speed.",
  "The relative motion loses kinetic energy. For this pair only total linear momentum is conserved out of the two quantities listed.",["Kinetic energy only","Linear momentum only","Both quantities"]);
ask("Distinguish common velocity from rest","A 2 kg body at ~+4~ m/s collides directly with a 3 kg body at ~-6~ m/s. For zero restitution find the common velocity in m/s.",
  e,start(7,1,0),-2,"Check the sign of total momentum.",
  "Total momentum is ~2(4)+3(-6)=-10~ kg m/s.",
  "Dividing by the combined mass of 5 kg gives ~-2~ m/s. Both bodies move left.");
ask("Compare energy with momentum","Two 1 kg carts have velocities ~+6,-2~ m/s before a direct impact and ~0,+4~ m/s after it. Find e and the energy lost in joules, in order.",
  e,start(16,1,1),["1/2",12],"Check that both momentum totals are 4 kg m/s first.",
  "Restitution is ~[4-0]/[6-(-2)]=1/2~.",
  "Initial energy is ~\\frac12(36+4)=20~ J. Final energy is ~\\frac12(16)=8~ J. The loss is 12 J.","ordered");

section("Complete the physical checks",undefined,7,[28,29,30],
  "A valid numerical answer needs the correct direction, unit and ordering. Compare initial and final momenta, then check the sign and size of the relative velocity after impact. Explain a negative velocity as motion opposite to the chosen positive direction.",
  ["A heavier target","A 1 kg sphere at 8 m/s strikes a stationary 3 kg sphere directly, with ~e=1/2~. Momentum gives ~v_A+3v_B=8~ and restitution gives ~v_B-v_A=4~. Hence ~4v_A+12=8~, so ~v_A=-1,v_B=3~ m/s. A rebounds, B moves forward and the final momentum is ~-1+9=8~ kg m/s. Kinetic energy falls from 32 J to ~\\frac12(1+27)=14~ J."]);
ask("Exit · Close the gap","A is left of B with velocities ~+4,-5~ m/s. They collide directly with ~e=2/3~. What is their speed of separation in m/s?",
  a,start(4,0,0),6,"Subtract the signed incoming velocities.",
  "The approach speed is ~4-(-5)=9~ m/s.",
  "Separation is ~9(2/3)=6~ m/s.");
ask("Exit · Determine both velocities","A 2 kg cart moving at ~+5~ m/s hits an identical stationary cart directly. For ~e=3/5~, find both final velocities in m/s, striker first.",
  c,start(8,1,1),[1,4],"Cancel the equal masses in the momentum equation.",
  "The equations are ~v_A+v_B=5~ and ~v_B-v_A=3~.",
  "Adding gives ~2v_B=8~, so ~v_B=4,v_A=1~ m/s.","ordered");
ask("Exit · Interpret a rebound","A 1.5 kg sphere changes velocity from 4 m/s to ~-2~ m/s. Give the signed impulse on it in N s.",
  d,start(12,0,1),-9,"The final velocity is negative.",
  "The change is ~-2-4=-6~ m/s.",
  "The impulse is ~1.5(-6)=-9~ N s, acting in the negative direction.");

export const fmDirectImpactsDeck=assemble(advancedLessons.find(l=>l.id==="fmDirectImpacts")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a lighter cart leave faster than the incoming cart without gaining energy for the pair?",
  objective:"Choose a positive axis, apply momentum and restitution together and interpret the velocities, impulses and kinetic energies.",
  success:"I can verify a direct impact with two independent equations and explain the limiting cases of restitution.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A 2 kg cart moving right at 7 m/s meets a 1 kg cart moving left at 2 m/s on a straight track. Take right as positive and ~e=2/3~. Find both final velocities. Calculate each signed impulse. Check total momentum and the kinetic energy lost.",
  examples,notes:[
    ["Signs","Measure every velocity along one positive axis."],
    ["System","Negligible external impulse allows conservation of total momentum."],
    ["Restitution","Divide the speed of separation by the speed of approach."],
    ["Impulse","Subtract initial momentum from final momentum."],
    ["Energy","Compare the two sums of half mass times speed squared."]
  ]
});
