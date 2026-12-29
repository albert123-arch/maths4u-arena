import {advancedLessons} from "./public-advanced-lessons";
import type {M1DirectCollisionsModel} from "./public-m1-direct-collisions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1DirectCollisionsModel>();
const hit="m1HitRest",head="m1Oncoming",back="m1CatchUp",mass="m1MassFromImpact",ratio="m1SpeedRatio";
const start=(...v:number[])=>[...v,0];

section("Isolate the pair for the short impact",undefined,10,[1,2,4,5],
  "A direct collision takes place along one line. Use right as positive. In this lesson the external forces have negligible effect on the total momentum of the pair during the short impact. With ~u_A,u_B~ just before and ~v_A,v_B~ just after, ~m_Au_A+m_Bu_B=m_Av_A+m_Bv_B~. The individual momenta may change.",
  ["Strike a stationary target","A 3 kg cart at 4 m/s strikes a stationary 2 kg cart. The first continues at 2 m/s. Initial momentum is ~3(4)=12~ in SI units. After impact ~6+2v_B=12~, so the second cart moves right at 3 m/s. The carts separate because B is now faster."]);
ask("Pass on all the momentum","In a direct impact a 2 kg cart A at 6 m/s hits a stationary 2 kg cart B. A stops. Find B’s outgoing velocity in m/s.",
  hit,start(2,0,0),6,"The stationary body makes a zero contribution before impact.",
  "The initial total is ~2(6)+2(0)=12\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "After impact ~2v_B=12~, giving ~v_B=6\\,\\mathrm{m\\,s^{-1}}~.");
ask("Leave some momentum with A","A of mass 2 kg moves at 6 m/s and hits B of mass 3 kg at rest. A continues at 1 m/s. Find the exact outgoing velocity of B in m/s.",
  hit,start(5,1,1),"10/3","Subtract A’s final momentum from the initial total.",
  "The momentum equation is ~12=2(1)+3v_B~.",
  "The remainder is 10 kg m/s, so ~v_B=\\frac{10}{3}\\,\\mathrm{m\\,s^{-1}}~.");
ask("Use gram readings","A 400 g glider at 5 m/s strikes a stationary 600 g glider. The first continues at 0.5 m/s. Find the velocity in m/s of the second just after impact.",
  hit,start(7,1,1),3,"Convert both masses to kilograms.",
  "The initial total is ~0.4(5)=2~. Afterwards the first contribution is ~0.4(0.5)=0.2~ in SI units.",
  "Hence ~v_B=\\frac{2-0.2}{0.6}=3\\,\\mathrm{m\\,s^{-1}}~.");
ask("Solve for the striking cart","A 3 kg cart moving right at 6 m/s hits a stationary 2 kg cart. The second leaves at 6 m/s to the right. Find the first cart’s signed velocity in m/s after impact with right positive.",
  hit,start(12,0,1),2,"The unknown is attached to the 3 kg mass.",
  "Conservation gives ~3(6)=3v_A+2(6)~.",
  "Thus ~v_A=(18-12)/3=2\\,\\mathrm{m\\,s^{-1}}~.");
ask("Identify the conserved quantity","For a direct collision of two carts with negligible external effect during impact, what is guaranteed to have the same value just before and just after?",
  hit,start(8,1,0),"The signed total momentum of the pair","Choose the system containing both carts.",
  "The contact forces between the two carts are internal to the pair. The momentum lost by one is gained by the other.",
  "The signed total stays fixed. The individual momenta and the sum of their speeds can change.",
  ["The speed of A","The sum of the speeds","The signed total momentum of the pair","The momentum of B"]);

section("Read approach and rebound signs",undefined,11,[6,7,8,10],
  "With right positive, a particle travelling left has negative velocity. An object that rebounds changes the sign of its velocity. Draw separate arrows before and after the impact. For speed use the magnitude of the signed answer.",
  ["A reversal from the right","A 2 kg cart at 5 m/s meets a 1 kg cart at ~-4~ m/s. The 2 kg cart leaves at 1 m/s. Solve ~10-4=2+v_B~ to obtain ~v_B=4~ m/s. The lighter cart reverses direction although its speed stays at 4 m/s."]);
ask("Account for a rebound","A of mass 2 kg travels right at 6 m/s and B of mass 3 kg travels left at 2 m/s. After a direct impact A rebounds at 2 m/s. With right positive, find B’s final velocity in m/s.",
  head,start(4,0,0),"10/3","B is initially negative and A is finally negative.",
  "The total before is ~12-6=6\\,\\mathrm{kg\\,m\\,s^{-1}}~. After impact ~6=-4+3v_B~.",
  "Adding 4 gives ~3v_B=10~, so ~v_B=\\frac{10}{3}\\,\\mathrm{m\\,s^{-1}}~.");
ask("Zero incoming total","Two carts of masses 2 kg and 3 kg have velocities 6 and ~-4~ m/s respectively. The 2 kg cart leaves at ~-2~ m/s. Give the total momentum before in kg m/s and then the other cart’s outgoing velocity in m/s.",
  head,start(8,0,1),[0,"4/3"],"A zero total allows both bodies to move.",
  "The incoming total is ~2(6)+3(-4)=0~.",
  "After the collision ~0=-4+3v_B~, giving ~v_B=\\frac43\\,\\mathrm{m\\,s^{-1}}~.","ordered");
ask("Interpret a negative answer","A 1 kg ball travelling right at 10 m/s meets a 4 kg ball moving left at 2 m/s. The 4 kg ball leaves to the right at 2 m/s. With right positive give the 1 kg ball’s final velocity and then its speed, both in m/s.",
  head,start(10,1,0),[-6,6],"Calculate the signed value before taking a magnitude.",
  "The incoming total is ~10-8=2~. Hence ~v_A+4(2)=2~ and ~v_A=-6~ m/s.",
  "The negative sign denotes left. Its speed is ~|-6|=6~ m/s.","ordered");
ask("Stop one body","A and B have masses 2 kg and 5 kg and initial velocities 5 m/s and ~-4~ m/s respectively. After impact B stops. Find A’s outgoing velocity in m/s.",
  head,start(13,0,1),-5,"A carries the entire final momentum.",
  "Before impact ~P=2(5)-5(4)=-10\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "After impact ~2v_A=-10~, giving ~v_A=-5\\,\\mathrm{m\\,s^{-1}}~.");
ask("Switch to a left-positive axis","A 3 kg cart moves right at 2 m/s and a 2 kg cart moves left at 4 m/s. The 3 kg cart leaves moving left at 2 m/s. Take left as positive. Find the 2 kg cart’s outgoing velocity in m/s.",
  head,start(11,1,1),-2,"Reverse all signs consistently for the stated convention.",
  "The incoming total on this axis is ~3(-2)+2(4)=2~. The first outgoing momentum is ~3(2)=6~.",
  "From ~6+2v_B=2~, obtain ~v_B=-2~ m/s, directed right.");

section("Reconstruct the incoming motion",undefined,9,[11,12,14],
  "If both outgoing velocities are known, calculate the outgoing total first. It also gives the incoming total. Subtract the known incoming contribution and divide by the remaining mass. For a catch from behind, check that the rear cart was initially faster.",
  ["Work from a later frame","Two 2 kg carts leave a direct impact at 3 m/s and 6 m/s. Before the collision B moved ahead at 1 m/s. The final total is ~2(3)+2(6)=18~ in SI units. Solving ~2u_A+2=18~ gives ~u_A=8~ m/s, enough to catch B."]);
ask("Recover a faster approach","A of mass 1 kg catches B of mass 2 kg, initially moving ahead at 2 m/s. A and B leave at 1 m/s and 5.5 m/s respectively. Find A’s initial velocity in m/s.",
  back,start(16,0,0),8,"Start with the two outgoing readings.",
  "The outgoing total is ~1(1)+2(5.5)=12\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "The incoming equation ~u_A+4=12~ gives ~u_A=8~ m/s.");
ask("Recover the leading speed","A 2 kg trolley at 7 m/s catches a 3 kg trolley moving in the same direction. Afterwards their velocities are 1 m/s and 5 m/s respectively. Find the leading trolley’s initial speed in m/s.",
  back,start(14,1,0),1,"Subtract the 2 kg trolley’s initial momentum from the final total.",
  "Afterwards ~P=2(1)+3(5)=17\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "So ~14+3u_B=17~ and ~u_B=1~ m/s. This is less than 7 m/s.");
ask("Find the incoming sign","A 2 kg glider moves right at 4 m/s. It hits a 1 kg glider and stops. The lighter glider leaves at 5 m/s to the right. With right positive, find its signed incoming velocity in m/s.",
  back,start(12,0,1),-3,"The entire final momentum comes from the lighter glider.",
  "The equation is ~2(4)+u_B=1(5)~.",
  "Therefore ~u_B=5-8=-3~ m/s. The gliders approached head on.");
ask("Use a rebound reading backwards","A 1 kg ball A meets a 3 kg ball B approaching from the right at 2 m/s. A leaves to the left at 3 m/s and B to the right at 1 m/s. With right positive find A’s incoming velocity in m/s.",
  back,start(10,1,1),6,"Keep the incoming velocity of B negative.",
  "The two final momenta add to ~-3+3(1)=0~.",
  "Before impact ~u_A-6=0~, giving ~u_A=6~ m/s.");
ask("Cancel equal masses","Two carts of the same mass leave a direct collision at 4 m/s and 6 m/s. The leading cart had speed 3 m/s before impact. All velocities point right. Find the original speed of the cart behind in m/s.",
  back,start(16,0,1),7,"Divide the momentum equation by the common positive mass.",
  "This leaves ~u_A+3=4+6~.",
  "Hence ~u_A=7~ m/s, greater than the leading speed.");

section("Find an unknown mass",undefined,10,[16,17,19],
  "Group the terms belonging to each body. The momentum equation becomes ~m_A(u_A-v_A)=m_B(v_B-u_B)~. This equates the loss by A to the gain by B along the chosen axis. Divide by the appropriate non-zero velocity change and check that the mass is positive.",
  ["A moving target","A 4 kg cart changes velocity from 7 to 4 m/s when it catches B. B changes from 1 to 5 m/s. Thus ~4(7-4)=m_B(5-1)~, giving ~m_B=3~ kg. Both totals are 31 kg m/s."]);
ask("Weigh the second cart","A 2 kg cart changes velocity from 7 to 1 m/s during a collision. B changes from ~-1~ to 5 m/s. Find B’s mass in kg.",
  mass,start(7,0,0),2,"Subtract the negative incoming velocity of B.",
  "A loses ~2(7-1)=12~ kg m/s. B’s velocity increases by ~5-(-1)=6~ m/s.",
  "Thus ~6m_B=12~ and ~m_B=2~ kg.");
ask("A smaller change of velocity","A of mass 3 kg slows from 7 to 1 m/s in an impact. B changes velocity from ~-1~ to 3.5 m/s. Find the mass of B in kilograms.",
  mass,start(11,1,1),4,"The total gain by B equals the total loss by A.",
  "A loses ~3(7-1)=18\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "Since ~3.5-(-1)=4.5~, the mass is ~18/4.5=4~ kg.");
ask("Find the striking mass","A moving ball hits a stationary 0.4 kg ball. The first ball slows from 8 to 2 m/s without reversing. The other reaches 5 m/s in the same direction. Find the first ball’s mass in kilograms.",
  mass,start(13,0,1),"1/3","The first mass multiplies its own decrease in velocity.",
  "The target gains ~0.4(5)=2~ kg m/s. The first ball loses ~m_A(8-2)=6m_A~ in SI units.",
  "Solving ~6m_A=2~ gives ~m_A=\\frac13~ kg.");
ask("Use a rebound to find a ratio","In a direct collision A’s velocity changes from 9 to ~-1~ m/s and B’s velocity changes from 0 to 4 m/s. Find the mass ratio ~m_A/m_B~.",
  mass,start(8,0,1),"2/5","A’s decrease in signed velocity exceeds its initial speed.",
  "The momentum transfers give ~m_A(9-(-1))=m_B(4-0)~.",
  "From ~10m_A=4m_B~ we get ~m_A/m_B=2/5~.");
ask("Recover grams from a transfer","A 600 g glider slows from 5 to 2 m/s while a stationary glider gains a velocity of 3 m/s. Find the mass of the second glider in grams.",
  mass,start(10,1,0),600,"Work in kilograms before converting the answer.",
  "The transfer is ~0.6(5-2)=1.8\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "The mass is ~1.8/3=0.6~ kg, which is 600 g.");

section("Turn an extra condition into an equation",undefined,13,[21,22,24,27],
  "Conservation supplies one scalar equation. For two unknown outgoing velocities use another stated relation. If A rebounds with speed ~x~ and B leaves to the right at twice that speed, set ~v_A=-x~ and ~v_B=2x~. If both move right and B is faster by ~k~, write ~v_B=v_A+k~.",
  ["A known difference","A of mass 2 kg hits a stationary 3 kg cart at 8 m/s. Both move right afterwards and B is 2 m/s faster. Write ~v_A=x~ and ~v_B=x+2~. From ~16=2x+3(x+2)~, obtain ~x=2~ m/s, so B moves at 4 m/s."]);
ask("Twice the rebound speed","A 1 kg ball moving right at 6 m/s hits a stationary 2 kg ball B. A rebounds and B travels right at twice A’s rebound speed. Taking right as positive, give the signed final velocities of A then B in m/s.",
  ratio,start(4,0,0),[-2,4],"Let x be the positive speed of A after the impact.",
  "With velocities ~-x~ and ~2x~, conservation gives ~6=-x+2(2x)=3x~.",
  "Thus ~x=2~, so the signed velocities are ~-2~ and 4 m/s.","ordered");
ask("Triple the speed","A 1 kg ball at 9 m/s hits a stationary 2 kg ball. The lighter ball rebounds. The heavier ball moves forwards at three times the lighter ball’s final speed. Give their final speeds in m/s, lighter first.",
  ratio,start(5,1,1),["9/5","27/5"],"The two speeds are positive even though one velocity is negative.",
  "Write ~v_A=-x~ and ~v_B=3x~. Then ~9=-x+6x=5x~.",
  "The required speeds are ~9/5~ and ~27/5~ m/s.","ordered");
ask("Both move forward","A 2 kg cart at 7 m/s catches a 1 kg cart at 1 m/s. After impact both move forward and the lighter cart is 3 m/s faster than the heavier. Find the two final speeds in m/s, heavier first.",
  ratio,start(13,0,1),[4,7],"The initial total is 15 kg m/s.",
  "If the heavier leaves at ~x~, the lighter leaves at ~x+3~. Thus ~15=2x+(x+3)~.",
  "Solving gives ~x=4~ m/s, so the lighter speed is 7 m/s.","ordered");
ask("Separate in opposite directions","A 2 kg cart at 4 m/s meets a 3 kg cart at ~-2~ m/s. After impact A travels left and B travels right. Their separation increases at 4 m/s. With right positive, find the final velocities of A and B in m/s, in order.",
  ratio,start(8,1,0),[-2,2],"For opposite directions the two positive speeds sum to 4.",
  "Write ~v_A=-x~ and ~v_B=4-x~. Momentum gives ~8-6=-2x+3(4-x)~.",
  "Hence ~5x=10~, giving velocities ~-2~ and 2 m/s.","ordered");
ask("Identify missing data","Both masses and both initial velocities are known. No further relation between the final velocities is supplied. What does conservation of momentum alone determine?",
  ratio,start(8,0,0),"The total final momentum","Count unknown quantities and independent equations.",
  "The two initial contributions fix the total momentum.",
  "One scalar equation links two unknown velocities. Their individual values generally require another condition.",
  ["Both final velocities uniquely","The total final momentum","Both final speeds uniquely","Which cart must stop"]);
ask("Equal speeds after rebound","A 1 kg cart at 6 m/s meets a 3 kg cart at ~-1~ m/s. After impact A travels left and B travels right with equal speeds. Find the common speed in m/s.",
  ratio,start(12,0,0),"3/2","Set the two outgoing velocities to minus x and plus x.",
  "The initial total is ~6-3=3~ kg m/s. The final total is ~-x+3x=2x~.",
  "Therefore ~x=3/2~ m/s.");
ask("Recover the speed before impact","A cart of mass 2 kg hits a stationary 1 kg cart. Both then move right. The first leaves at half its original speed and the second leaves at 4 m/s. Find the first cart’s initial speed in m/s.",
  back,start(12,0,1),4,"Use the same unknown in the initial and final terms for A.",
  "Let the initial speed be ~u~. Then ~2u=2(u/2)+1(4)~.",
  "Subtracting ~u~ from both sides gives ~u=4~ m/s. The final speeds are 2 and 4 m/s, so the carts separate.");

section("Exit check · audit both sides",undefined,7,[28,29,30],
  "Read back the two signed totals in the same units. Check that the rear body could catch the other before contact and that the pair can move apart afterwards. State clearly whether the answer gives a velocity, speed or mass.",
  ["Reject a sign mistake","A 2 kg cart at 6 m/s hits a stationary 4 kg cart and rebounds at 2 m/s. Writing ~12=4+4v_B~ would show A still moving right. Instead ~12=-4+4v_B~, giving ~v_B=4~ m/s. The final total is again 12 kg m/s."]);
ask("Exit · find an outgoing velocity","A 5 kg cart at 4 m/s catches a 3 kg cart at 2 m/s. The 5 kg cart leaves at 3 m/s. Find the final velocity in m/s of the 3 kg cart.",
  hit,start(8,1,1),"11/3","Include the forward momentum of the second cart before impact.",
  "The incoming total is ~5(4)+3(2)=26~ kg m/s.",
  "Use ~26=5(3)+3v_B~, giving ~v_B=11/3~ m/s.");
ask("Exit · recover mass","A cart changes velocity from 8 to ~-2~ m/s in a collision. A second cart of mass 5 kg changes from rest to 4 m/s. Find the first mass in kilograms.",
  mass,start(11,1,1),2,"Compare the loss of signed momentum with the gain.",
  "The second cart gains ~5(4)=20~ kg m/s.",
  "From ~m(8-(-2))=20~, the first mass is 2 kg.");
ask("Exit · solve a stated ratio","A 1 kg cart moving at 10 m/s hits a stationary 2 kg cart. Both then move right and B’s speed is twice A’s. Find the two final velocities in m/s, A then B, taking right as positive.",
  ratio,start(6,1,0),[2,4],"Here both outgoing velocities are positive.",
  "With ~v_A=x~ and ~v_B=2x~, the equation is ~10=x+2(2x)=5x~.",
  "Therefore A moves at 2 m/s and B at 4 m/s.","ordered");

export const m1DirectCollisionsDeck=assemble(advancedLessons.find(l=>l.id==="m1DirectCollisions")!,groups,cards,{model:head,seed:start(4,0,0)},{
  hook:"A cart hits a stationary target and rebounds. Can the target leave with more rightward momentum than the original total?",
  objective:"Apply conservation of signed momentum to direct impacts and combine it with a stated speed relation.",
  success:"I can recover a missing incoming or outgoing velocity, find an unknown mass and verify both sides of a collision.",
  codes:"9709 Mechanics · 4.3 Momentum · Direct impacts",
  homework:"Use direct impacts with negligible external effect. A 4 kg cart at 6 m/s hits a stationary 3 kg cart and slows to 3 m/s. Find the target velocity. A 2 kg cart changes from 5 to minus 1 m/s while another changes from rest to 4 m/s. Find the second mass. A 1 kg cart at 8 m/s strikes a stationary 3 kg cart. The first rebounds and the second moves forwards at the same speed as the first now has. Find that speed.",
  examples,notes:[
    ["System","Include both bodies during the short impact."],
    ["Signs","Draw arrows before and after."],
    ["Conservation","Equate the signed total momenta."],
    ["Transfer","Use ~m_A(u_A-v_A)=m_B(v_B-u_B)~."],
    ["Extra data","Translate speeds into signed velocities."]
  ]
});
