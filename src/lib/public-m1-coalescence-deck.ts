import {advancedLessons} from "./public-advanced-lessons";
import type {M1CoalescenceModel} from "./public-m1-coalescence-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1CoalescenceModel>();
const load="m1JoinLoad",head="m1JoinAgainst",stop="m1JoinStop",entry="m1JoinEntry",ratio="m1JoinRatio";
const start=(...v:number[])=>[...v,0];

section("Replace two outgoing speeds by one velocity",undefined,10,[1,2,4,5],
  "When two bodies coalesce they stick together on impact. Immediately afterwards they share a velocity ~v~. For a direct impact with negligible external effect on the pair, ~m_Au_A+m_Bu_B=(m_A+m_B)v~. Use right as positive unless stated otherwise. A stationary target contributes to the combined mass.",
  ["Couple a moving cart to a load","A 3 kg cart travels at 8 m/s towards a stationary 5 kg load. They lock together. Their common velocity is ~\\frac{3(8)+5(0)}{3+5}=3~ m/s. Check the momentum of the moving pair, ~8(3)=24~ kg m/s."]);
ask("Pick up an equal mass","A 2 kg cart travelling right at 9 m/s locks onto an identical stationary cart. Find the speed of the pair in m/s.",
  load,start(3,0,0),"9/2","The initial total momentum belongs to a single cart.",
  "The initial momentum is ~2(9)=18~ kg m/s. The combined mass is 4 kg.",
  "The common speed is ~18/4=4.5~ m/s.");
ask("Add a heavier load","A 2 kg cart moving right at 9 m/s hits and sticks to a stationary 4 kg cart. Find the velocity of the combined carts in m/s, taking right as positive.",
  load,start(6,0,1),3,"Use the total mass in the final momentum.",
  "Conservation gives ~2(9)+4(0)=(2+4)v~.",
  "Hence ~v=18/6=3~ m/s.");
ask("Assign the outgoing momentum","A 4 kg carriage at 9 m/s couples to a 2 kg carriage at rest. Give the common speed in m/s and then the momentum magnitude of the 2 kg carriage alone after contact in kg m/s.",
  load,start(14,1,0),[6,12],"Find the velocity shared by both before isolating the lighter carriage.",
  "Total momentum is 36 kg m/s and combined mass is 6 kg. Their shared speed is 6 m/s.",
  "The lighter carriage alone carries ~2(6)=12~ kg m/s.","ordered");
ask("Mix grams and kilograms","A 200 g blob travels at 12 m/s and sticks to a stationary 1.4 kg block on a smooth track. Find their common speed in m/s.",
  load,start(8,0,1),"3/2","Convert the smaller mass before forming the total.",
  "The incoming momentum magnitude is ~0.2(12)=2.4~ kg m/s. The joined mass is 1.6 kg.",
  "Their speed is ~2.4/1.6=1.5~ m/s.");
ask("Keep the moving target","A 3 kg cart at 8 m/s catches a 1 kg cart travelling at 4 m/s in the same direction. They couple. What is their common speed in m/s?",
  load,start(12,1,0),7,"Include the target’s initial momentum.",
  "The incoming total is ~3(8)+1(4)=28~ kg m/s.",
  "The mass is 4 kg, so the pair travels at 7 m/s. This is between the two incoming speeds.");

section("Predict which way the pair leaves",undefined,10,[6,7,9],
  "For a head-on impact, one incoming velocity is negative. The sign of the total momentum gives the direction of the joined bodies. Compare momentum magnitudes before calculating. A larger speed alone does not guarantee the final direction.",
  ["The heavier cart sets the direction","A 1 kg cart travels right at 10 m/s and sticks to a 4 kg cart travelling left at 4 m/s. The signed total is ~10-16=-6~ kg m/s. Dividing by 5 kg gives ~v=-1.2~ m/s, directed left."]);
ask("Keep the initial signs","A 3 kg cart moves right at 4 m/s and a 2 kg cart moves left at 3 m/s. They stick together. With right positive find their signed velocity in m/s.",
  head,start(4,0,0),"6/5","Subtract the magnitude of the leftward momentum.",
  "The initial total is ~3(4)+2(-3)=6~ kg m/s.",
  "The joined pair has velocity ~6/5=1.2~ m/s.");
ask("A change of direction","A 3 kg cart travelling right at 4 m/s locks to a 5 kg cart travelling left at 6 m/s. Give their signed velocity with right positive and then their speed, both in m/s.",
  head,start(12,1,1),["-9/4","9/4"],"Check the sign of the total before dividing.",
  "The initial total is ~12-30=-18~ kg m/s, so ~v=-18/8=-9/4~ m/s.",
  "The carts move left. Their speed is ~9/4~ m/s.","ordered");
ask("Read a left-positive axis","A 2 kg cart at 7 m/s to the right sticks to a 4 kg cart at 2 m/s to the left. Take left as positive. Find their common signed velocity in m/s.",
  head,start(9,0,0),-1,"The rightward cart now has negative velocity.",
  "With the stated signs ~P=2(-7)+4(2)=-6~ kg m/s.",
  "Divide by 6 kg to get ~v=-1~ m/s, so the physical direction is right.");
ask("Predict without dividing","A 5 kg object travels left at 3 m/s and sticks to a 2 kg object travelling right at 7 m/s. In which direction do they move after impact?",
  head,start(6,1,0),"Left","Which incoming momentum has the greater magnitude?",
  "Leftward momentum has magnitude 15 kg m/s. Rightward momentum has magnitude 14 kg m/s.",
  "The signed total is negative with right positive, so the pair moves left.",
  ["Right","Left","Neither, they stop","The direction cannot be determined"]);
ask("Recover a component after coupling","A 4 kg trolley moving right at 5 m/s and a 2 kg trolley moving left at 4 m/s couple. Find the signed momentum of the 4 kg trolley alone after coupling in kg m/s, taking right as positive.",
  head,start(14,0,0),8,"The total after impact is shared in proportion to mass.",
  "The common velocity is ~\\frac{4(5)-2(4)}{4+2}=2~ m/s.",
  "The 4 kg trolley’s momentum is ~4(2)=8~ kg m/s.");

section("Find the condition for rest",undefined,10,[11,12,14,15],
  "The joined mass can remain at rest only when the incoming total momentum is zero. In a head-on approach this gives ~m_A|u_A|=m_B|u_B|~. State the directions when converting positive speeds back into velocities.",
  ["Balance a fast, light object","A 0.5 kg ball at 18 m/s to the right sticks to a 1.5 kg ball. For the pair to stop, ~0.5(18)+1.5u_B=0~, so ~u_B=-6~ m/s. The lighter ball must move three times as fast."]);
ask("Stop the joined carts","A 2 kg cart moves right at 6 m/s. It sticks to a 3 kg cart and the pair stops. Find the signed initial velocity of the 3 kg cart in m/s with right positive.",
  stop,start(8,0,0),-4,"Use zero for the final total momentum.",
  "The equation before impact is ~12+3u_B=0~.",
  "The required velocity is ~u_B=-4~ m/s.");
ask("Choose the mass for rest","A 2 kg glider at 6 m/s to the right meets a glider travelling left at 2 m/s. They stick and stop. Find the mass in kilograms of the leftward glider.",
  stop,start(10,1,1),6,"The incoming momentum magnitudes must be equal.",
  "The rightward momentum is 12 kg m/s. The other magnitude is ~2m~.",
  "Thus ~2m=12~ and ~m=6~ kg.");
ask("Distinguish rest from contact","A 2 kg cart moving right at 6 m/s and a 3 kg cart moving left at 2 m/s couple. Find their common velocity in m/s with right positive.",
  stop,start(11,0,1),"6/5","Sticking together only specifies a shared velocity.",
  "Their incoming momentum is ~12-6=6~ kg m/s, so it is positive.",
  "The velocity is ~v=6/5~ m/s. Both continue to the right.");
ask("Determine a mass ratio","A moves right at 8 m/s and B moves left at 5 m/s. They coalesce and are then at rest. Find ~m_A/m_B~.",
  stop,start(12,0,0),"5/8","Write the cancellation equation before rearranging.",
  "Zero total gives ~8m_A-5m_B=0~.",
  "Divide by ~8m_B~ to obtain ~m_A/m_B=5/8~.");
ask("Use a closing speed","Two carts of masses 3 kg and 5 kg approach each other with a closing speed of 16 m/s. They couple and stop. Find their initial speeds in m/s, lighter first.",
  stop,start(4,1,1),[10,6],"The two positive speeds add to 16.",
  "If the speeds are ~x,y~, then ~3x=5y~ and ~x+y=16~.",
  "Substitution gives ~3(16-y)=5y~, so ~y=6~ and ~x=10~ m/s.","ordered");

section("Work back from the coupled pair",undefined,10,[16,17,19],
  "To recover one incoming velocity, calculate the momentum of the entire combined mass first. Subtract the contribution of the known incoming body. The remaining momentum belongs to the other body. Check that the bodies could have approached in the stated order.",
  ["Reconstruct a catch","A 4 kg cart catches a 2 kg cart moving right at 1 m/s. The coupled carts move right at 5 m/s. The initial total must be ~6(5)=30~ kg m/s. Hence ~4u_A+2=30~, so ~u_A=7~ m/s, faster than the cart ahead."]);
ask("Find the incoming cart speed","A 3 kg cart catches and couples to a 2 kg cart travelling at 1 m/s. They then move at 4 m/s in the same direction. Find the first cart’s initial speed in m/s.",
  entry,start(16,0,0),6,"The combined momentum is five times the final velocity.",
  "Use ~3u_A+2(1)=5(4)~.",
  "After subtracting 2, ~3u_A=18~, so ~u_A=6~ m/s.");
ask("Rewind a head-on approach","A 3 kg cart moving right couples to a 2 kg cart travelling left at 4 m/s. The pair moves right at 5 m/s. Find the incoming speed of the 3 kg cart in m/s.",
  entry,start(12,1,1),11,"The contribution of the leftward cart is negative.",
  "The signed equation is ~3u_A-8=5(5)~.",
  "Hence ~3u_A=33~ and ~u_A=11~ m/s.");
ask("The pair moves left","A 2 kg cart at 3 m/s to the right couples to a 4 kg cart. The pair leaves at 1 m/s to the left. With right positive, find the 4 kg cart’s initial velocity in m/s.",
  entry,start(14,0,1),-3,"Make the common velocity negative.",
  "The final momentum is ~6(-1)=-6~ kg m/s.",
  "Solving ~6+4u_B=-6~ gives ~u_B=-3~ m/s.");
ask("Find a leading velocity","A 5 kg cart travelling right at 8 m/s catches a 3 kg cart moving in the same direction. They join and move at 6.5 m/s. What was the initial speed of the leading cart in m/s?",
  entry,start(15,1,0),4,"The leading cart contributes some initial momentum.",
  "The combined momentum is ~8(6.5)=52~ kg m/s. The rear cart contributes 40 kg m/s.",
  "Thus ~3u_B=52-40=12~, giving ~u_B=4~ m/s, less than 8 m/s.");
ask("Use a short distance reading","A 1 kg cart hits and sticks to a stationary 3 kg load. Immediately after coupling the pair covers 9 m in 3 s at constant velocity. Find the incoming speed of the cart in m/s.",
  entry,start(16,0,0),12,"Find the common speed from the distance and time.",
  "The pair travels at ~9/3=3~ m/s with momentum magnitude ~4(3)=12~ kg m/s.",
  "Since the load was stationary, ~1u_A=12~. The original speed was 12 m/s.");

section("Locate the mass-weighted mean",undefined,13,[21,22,24,26],
  "For positive masses and different incoming velocities, ~v=\\frac{m_Au_A+m_Bu_B}{m_A+m_B}~ lies strictly between the two incoming velocities. Rearranging gives ~m_A(u_A-v)=m_B(v-u_B)~. A larger mass places the common velocity closer to its own initial velocity.",
  ["Use gaps on the velocity scale","A and B move at 11 and 2 m/s respectively. They couple and move at 5 m/s. A loses 6 m/s and B gains 3 m/s. Hence ~6m_A=3m_B~ and ~m_A/m_B=1/2~. The pair finishes closer to B’s initial velocity."]);
ask("Start with equal masses","Two equal masses move right at 10 m/s and 2 m/s before coupling. Find their common speed in m/s.",
  ratio,start(8,0,0),6,"Equal masses give equal weights in the mean.",
  "From ~10m+2m=2mv~, divide through by the mass.",
  "The common speed is ~v=12/2=6~ m/s.");
ask("Give the rear cart more mass","A 6 kg cart moving at 10 m/s catches a 2 kg cart moving at 2 m/s. They couple. Find the common speed in m/s.",
  ratio,start(13,1,0),8,"The result should be closer to 10 m/s.",
  "The incoming momentum magnitude is ~6(10)+2(2)=64~ kg m/s.",
  "The common speed is ~64/8=8~ m/s.");
ask("Give the leading cart more mass","A 2 kg cart moving at 10 m/s catches and joins a 6 kg cart travelling at 2 m/s. Find their common speed in m/s.",
  ratio,start(11,0,1),4,"The leading cart contributes three quarters of the total mass.",
  "Conservation gives ~20+12=8v~.",
  "The common speed is ~v=4~ m/s, nearer to 2 m/s than to 10 m/s.");
ask("Find the added mass","A 4 kg cart at 10 m/s collects a stationary load. Together they move at 4 m/s. Find the load mass in kilograms.",
  load,start(13,0,1),6,"The combined mass includes the original cart.",
  "From ~4(10)=(4+m)4~, the total mass is 10 kg.",
  "Subtract 4 kg to obtain a load of 6 kg.");
ask("Check the interval","Two bodies have velocities ~-3~ and 5 m/s. They coalesce in an isolated direct impact. Which common velocity in m/s is possible for strictly positive masses?",
  head,start(7,0,0),"1","The weighted mean must be strictly between the two readings.",
  "A value below ~-3~, above 5 or equal to either endpoint is excluded.",
  "Equal masses give ~(-3+5)/2=1~ m/s, so this value is possible.",
  ["-5","-3","1","5"]);
ask("Infer an unknown moving mass","A 2 kg cart moving at 10 m/s catches a cart of unknown mass travelling at 2 m/s. The coupled carts move at 4 m/s. Find the unknown mass in kilograms.",
  ratio,start(12,0,1),6,"The unknown mass appears both before and after the impact.",
  "Write ~20+2m=4(2+m)~. Rearranging gives ~12=2m~.",
  "Thus ~m=6~ kg. The total momentum on each side is 32 kg m/s.");
ask("Scale both masses","A and B approach each other and coalesce. In another trial each mass is tripled, keeping both incoming velocities unchanged. What happens to the common velocity?",
  ratio,start(15,1,1),"It stays the same","Compare how the numerator and denominator scale.",
  "The total incoming momentum is tripled, and the combined mass is tripled.",
  "The factors of three cancel when calculating the common velocity, including when the total is zero.",
  ["It triples","It stays the same","It is divided by three","It reverses direction"]);

section("Exit check · verify the common motion",undefined,7,[28,29,30],
  "Check the sign against the incoming total. Check that the common velocity lies inside the incoming interval. If solving for an unknown mass, substitute it into both sides to detect a missed contribution.",
  ["Test a proposed answer","A 2 kg cart at 5 m/s sticks to a 3 kg cart moving at ~-5~ m/s. Equal speeds alone do not make the pair stop. The signed total is ~10-15=-5~ kg m/s, giving ~v=-5/5=-1~ m/s."]);
ask("Exit · decide the direction","A 500 g puck travels right at 8 m/s and sticks to a 1.5 kg puck travelling left at 4 m/s. With right positive, find their common velocity in m/s.",
  head,start(9,1,1),-1,"Use a combined mass of 2 kg.",
  "The signed momentum is ~0.5(8)-1.5(4)=-2~ kg m/s.",
  "The common velocity is ~-2/2=-1~ m/s.");
ask("Exit · recover an initial velocity","A 2 kg cart catches a 5 kg cart moving right at 2 m/s. They couple and move right at 4 m/s. Find the original speed of the rear cart in m/s.",
  entry,start(16,1,0),9,"Account for the initial 10 kg m/s of the front cart.",
  "The final total is ~7(4)=28~ kg m/s.",
  "The rear cart had momentum ~28-10=18~ kg m/s and speed ~18/2=9~ m/s.");
ask("Exit · determine the mass ratio","A travels right at 9 m/s and B left at 3 m/s. They stick and move right at 2 m/s. Find the ratio ~m_A/m_B~.",
  ratio,start(8,0,1),"5/7","Compare the two changes of signed velocity.",
  "The balance ~9m_A-3m_B=2(m_A+m_B)~ gives ~7m_A=5m_B~.",
  "The mass ratio is ~m_A/m_B=5/7~.");

export const m1CoalescenceDeck=assemble(advancedLessons.find(l=>l.id==="m1Coalescence")!,groups,cards,{model:head,seed:start(5,1,0)},{
  hook:"Two carts lock together. Can their common velocity lie closer to the slower cart’s velocity than to the faster cart’s?",
  objective:"Calculate and interpret a common velocity, recover unknown data and test when joined bodies stop.",
  success:"I can use the combined mass, predict direction and explain how the velocity interval checks my answer.",
  codes:"9709 Mechanics · 4.3 Momentum · Coalescence",
  homework:"Take right as positive. A 3 kg cart at 10 m/s sticks to a stationary 2 kg load. Find the common velocity. A 4 kg cart at 3 m/s sticks to a 1.5 kg cart and both stop. Find the second initial velocity. A 2 kg cart at 7 m/s catches another at 1 m/s, and they couple at 3 m/s. Find the leading mass.",
  examples,notes:[
    ["Coalescence","The two bodies share one final velocity."],
    ["Combined mass","Use ~m_A+m_B~ after impact."],
    ["Direction","Check the sign of the total momentum."],
    ["Rest","The incoming momenta must cancel."],
    ["Bounds","The shared velocity lies between the incoming velocities."]
  ]
});
