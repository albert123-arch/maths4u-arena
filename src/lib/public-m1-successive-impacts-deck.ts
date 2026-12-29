import {advancedLessons} from "./public-advanced-lessons";
import type {M1SuccessiveImpactsModel} from "./public-m1-successive-impacts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1SuccessiveImpactsModel>();
const transfer="m1PassVelocity",time="m1NextTime",couple="m1JoinSecond",again="m1CatchAgain",total="m1ThreeTotal";
const start=(...v:number[])=>[...v,0];

section("Write a separate equation for each impact",undefined,11,[1,2,4,5],
  "Let A, B and C lie in that order from left to right along a smooth horizontal line. Take right as positive. Assume short, direct impacts and constant velocity between them. For A hitting B, conserve momentum of A and B. For B then hitting C, use B’s updated velocity. The spectator at each impact keeps its current velocity.",
  ["Pass the middle velocity on","Three 1 kg carts are in line. A at 9 m/s strikes stationary B and leaves at 3 m/s, so B leaves at ~9-3=6~ m/s. B then strikes stationary C and slows to 1 m/s. The second balance gives ~6=1+v_C~, so C leaves at 5 m/s. These readings apply before any later meeting."]);
ask("Find the intermediate velocity","Three 1 kg carts are in line. A at 8 m/s strikes B at rest and continues at 2 m/s. C is further ahead. Find B’s velocity in m/s immediately before meeting C.",
  transfer,start(4,0,0),6,"Only A and B exchange momentum at this first contact.",
  "The first momentum equation is ~8+0=2+v_B~.",
  "Thus B leaves at 6 m/s and keeps that velocity until contact with C.");
ask("Use the updated reading","Three equal carts A, B and C are in line. A at 8 m/s strikes stationary B and continues at 2 m/s. B then hits stationary C and leaves at 2 m/s. Find C’s velocity in m/s after that impact.",
  transfer,start(10,0,0),4,"Cancel the common mass in each equation.",
  "The first impact gives B a velocity of ~8-2=6~ m/s.",
  "The second gives ~6=2+v_C~, so ~v_C=4~ m/s.");
ask("Keep the spectator unchanged","A hits B and continues at 2 m/s along a smooth track. B then collides with C while A is still behind and out of contact. Find A’s velocity in m/s immediately after B hits C.",
  transfer,start(11,1,0),2,"Which pair is in contact at the second impact?",
  "A continues at 2 m/s between impacts because there is no horizontal force on it.",
  "B and C alone interact at the second impact. A still has velocity 2 m/s.");
ask("Carry unequal masses","A of mass 2 kg at 7 m/s strikes stationary B of mass 3 kg and leaves at 1 m/s. B then hits stationary C of mass 2 kg and leaves at 2 m/s. Find B’s velocity between impacts and C’s final velocity in m/s.",
  transfer,start(8,0,0),[4,3],"Keep B’s mass of 3 kg in both equations.",
  "The first balance gives ~14=2+3v_B~, hence ~v_B=4~ m/s.",
  "At the second contact ~3(4)=3(2)+2v_C~, so ~v_C=3~ m/s.","ordered");
ask("Recover the original velocity","Three equal carts move on a line. B and C start at rest. A hits B and leaves at 1 m/s. B later strikes C, leaving B at 2 m/s and C at 5 m/s. Find A’s original speed in m/s.",
  transfer,start(15,1,0),8,"Work backwards from the second collision.",
  "The B–C balance gives B’s incoming velocity at that collision as ~2+5=7~ m/s.",
  "The A–B balance then gives ~u_A=1+7=8~ m/s.");

section("Measure the gap at the right instant",undefined,10,[6,7,9],
  "Reset the clock to zero at the first impact. If the B–C gap then is ~d~, B moves at ~b~ and C at ~c~, they meet in ~T=\\frac d{b-c}~ only if ~b>c~. With ~a~ the velocity of A after the first impact, the A–B gap at the second impact is ~(b-a)T~.",
  ["A target moves away","At the first contact the gap ahead is 20 m. Afterwards A, B and C have velocities 1, 7 and 3 m/s respectively. B catches C after ~20/(7-3)=5~ s. At that instant A is ~(7-1)5=30~ m behind B."]);
ask("Time the second hit","Just after A hits B, B moves at 6 m/s towards C, which is 12 m ahead and travelling at 2 m/s. Find the time in seconds from the first to the second impact.",
  time,start(4,0,0),3,"Use the velocity difference for a catch.",
  "The B–C gap closes at ~6-2=4~ m/s.",
  "The interval is ~12/4=3~ seconds.");
ask("Reverse the target","At the first collision B leaves at 6 m/s. C is 12 m ahead moving towards B at 2 m/s. Find the time in seconds until B meets C.",
  time,start(6,0,1),"3/2","C now has negative velocity.",
  "The closing rate is ~6-(-2)=8~ m/s.",
  "The meeting occurs after ~12/8=1.5~ s.");
ask("Update an earlier gap","At clock time zero B is stationary and C is 10 m ahead moving right at 2 m/s. At 3 s A hits B, sending it right at 6 m/s. At what clock time in seconds does B meet C?",
  time,start(5,1,0),7,"Calculate the gap at the first impact before using a relative speed.",
  "At 3 s the gap is ~10+2(3)=16~ m. The new closing rate is 4 m/s.",
  "Allow 4 more seconds, giving a clock time of ~3+4=7~ s.");
ask("Measure two gaps","At the first impact A and B leave at 2 and 6 m/s respectively. C is 24 m ahead of B and travelling at 2 m/s. Give the time in seconds to the second impact and then the A–B gap in metres at that instant.",
  time,start(10,1,0),[6,24],"Use one velocity difference for each gap.",
  "B catches C after ~24/(6-2)=6~ s.",
  "Meanwhile B draws ahead of A by ~(6-2)6=24~ m.","ordered");
ask("Test whether another impact occurs","After the first collision B travels right at 4 m/s. C starts 8 m ahead of B and travels right at 5 m/s. Both keep these velocities. What happens?",
  time,start(4,0,0),"The gap grows by 1 m each second","Test the sign of the closing rate before dividing.",
  "The closing rate is ~4-5=-1~ m/s.",
  "The gap is ~8+t~ metres at time ~t~ seconds after the impact. B cannot catch C.",
  ["B hits C after 8 s","The gap stays at 8 m","The gap grows by 1 m each second","C reverses direction"]);

section("Join the second pair",undefined,10,[11,12,14,15],
  "If B and C coalesce, write ~m_Bb+m_Cc=(m_B+m_C)w~. Only B and C share ~w~. A keeps its velocity from the first collision. To decide whether A later reaches the pair, compare that unchanged velocity with ~w~.",
  ["A joined pair slows down","A moves at 3 m/s. B of mass 2 kg at 6 m/s then couples to a stationary 4 kg C. Their common velocity is ~12/6=2~ m/s. A is now faster by 1 m/s. If the gap to the pair is 5 m, A catches them in 5 s."]);
ask("Join equal carts","After the first impact B of mass 1 kg moves at 6 m/s and C of mass 1 kg is at rest. B hits C and they lock. Find their signed common velocity in m/s.",
  couple,start(10,0,0),3,"The mass of the joined pair is 2 kg.",
  "Conservation gives ~1(6)+1(0)=2w~.",
  "Thus ~w=3~ m/s.");
ask("Increase the target mass","After the first impact A and B move at 2 and 6 m/s respectively. The 1 kg cart B then couples to stationary C of mass 3 kg. Find the common velocity in m/s, then the rate in m/s at which A closes on the pair.",
  couple,start(12,1,0),["3/2","1/2"],"Keep A’s velocity out of the momentum equation for B and C.",
  "The combined velocity is ~6/(1+3)=1.5~ m/s.",
  "A still moves at 2 m/s, so the new closing rate is ~2-1.5=0.5~ m/s.","ordered");
ask("Cancel at the second impact","B of mass 1 kg at 6 m/s couples to C of mass 3 kg moving towards it at 2 m/s. Find their common velocity in m/s.",
  couple,start(10,1,1),0,"Take C’s incoming velocity as negative.",
  "The incoming total is ~1(6)+3(-2)=0~.",
  "The combined mass is positive, so the pair stops.");
ask("Find a target mass","A 2 kg cart B reaches C at 5 m/s. C was stationary. They couple and move at 2 m/s. Find the mass of C in kilograms.",
  couple,start(11,1,0),3,"Let the unknown mass contribute to the combined mass.",
  "From ~2(5)=(2+m_C)2~ we obtain ~2+m_C=5~.",
  "Thus ~m_C=3~ kg.");
ask("Reconstruct both events","A, B and C each have mass 1 kg. Initially B and C are stationary. A hits B and leaves at 1 m/s. B later couples with C and the pair travels at 3 m/s. Find the velocity of B between impacts and then the original velocity of A in m/s.",
  couple,start(15,0,0),[6,7],"Unpack the combined momentum first.",
  "The coupled pair carries ~2(3)=6~ kg m/s, so B approached C at 6 m/s.",
  "At the first impact ~u_A=1+6=7~ m/s.","ordered");

section("Look for a further encounter",undefined,10,[16,17,19],
  "Let the gap between A and B at the second impact be ~h>0~. Let B leave that impact with velocity ~v~. If A still travels at ~a~ and ~a>v~, the time from the second impact to their next contact is ~h/(a-v)~, provided neither velocity changes in the meantime.",
  ["B comes back","A moves right at 2 m/s. At the second impact B is 9 m ahead and rebounds with velocity ~-1~ m/s. The closing rate is ~2-(-1)=3~ m/s. The next contact occurs 3 s later. A covers 6 m and B travels back 3 m."]);
ask("Catch a stationary B","At the second impact A is 8 m behind B. A travels right at 2 m/s while B stops. How many seconds after the second impact does A reach B?",
  again,start(10,0,0),4,"Use the gap that exists when B stops.",
  "A closes the 8 m gap at ~2-0=2~ m/s.",
  "It catches B after ~8/2=4~ s.");
ask("A constant gap","At the second impact A is 8 m behind B. Both then travel right at 2 m/s on the smooth track. What is the A–B gap in metres 5 s later?",
  again,start(16,0,1),8,"Equal velocities give zero change of gap.",
  "A and B both move 10 m in the next 5 s.",
  "The gap stays at ~8+10-10=8~ m. There is no catch.");
ask("Close on a returning body","A travels right at 3 m/s. B is 12 m ahead when it rebounds from C at 1 m/s towards A. Give the time in seconds for A to meet B and the distance in metres A travels after the rebound.",
  again,start(13,1,0),[3,9],"The leftward velocity of B is negative.",
  "The closing rate is ~3-(-1)=4~ m/s, so contact occurs after 3 s.",
  "A covers ~3(3)=9~ m in that time.","ordered");
ask("Distinguish two time intervals","A and B leave their first impact at 3 and 5 m/s respectively. Two seconds later B hits C and slows to 2 m/s. Find the time from the second impact to A catching B, then the time from the first impact to that catch, both in seconds.",
  again,start(10,1,1),[4,6],"First calculate the gap opened during the two seconds.",
  "The gap at the second contact is ~(5-3)2=4~ m. The new closing rate is ~3-2=1~ m/s.",
  "It takes 4 s more to meet. The full time from the first contact is ~2+4=6~ s.","ordered");
ask("Recover the second exit","At the second impact A moves at 4 m/s and is 15 m behind B. A next reaches B after 5 s. What constant signed velocity in m/s must B have after meeting C?",
  again,start(15,1,1),1,"Use the closing rate, then solve for B’s velocity.",
  "The gap closes by ~15/5=3~ m/s.",
  "Solving ~4-v_B=3~ gives ~v_B=1~ m/s.");

section("Check all three momenta",undefined,12,[21,22,24,26],
  "For the whole system the signed total ~m_Av_A+m_Bv_B+m_Cv_C~ is unchanged through both impacts. A whole-system check can detect an error. It does not tell you whether each stage is possible. Check the spectator and the relative velocities at each impact too.",
  ["Restore a spectator","A, B and C have masses 1, 2 and 2 kg. Initially their velocities are 10, 0 and ~-2~ m/s, giving total 6 kg m/s. After the first impact A moves at 2 m/s and B at 4 m/s. C still contributes ~-4~ kg m/s, keeping the total at ~2+8-4=6~."]);
ask("Read the whole system","A, B and C have masses 1, 2 and 2 kg. Initially A travels at 10 m/s, B is at rest and C travels left at 2 m/s. What is the total signed momentum in kg m/s immediately after the second impact?",
  total,start(11,0,1),6,"The signed total is unchanged through both impacts.",
  "At the beginning ~P=1(10)+2(0)+2(-2)~.",
  "Thus the total after the second impact is 6 kg m/s.");
ask("Isolate the first pair","A, B and C have masses 2 kg each. A at 10 m/s strikes stationary B, leaving A at 2 m/s. C is still ahead, travelling left at 2 m/s. Give B’s velocity in m/s between impacts, then the signed momentum of all three in kg m/s.",
  total,start(5,1,1),[8,16],"Use the A–B equation before adding C’s momentum.",
  "From ~2(10)=2(2)+2v_B~, the intermediate velocity is 8 m/s.",
  "Including C gives ~2(2)+2(8)-2(2)=16~ kg m/s.","ordered");
ask("Catch an incorrect report","Three 1 kg carts have velocities 2, 6 and 0 m/s just before B hits C. The reported velocities immediately afterwards are 3, 1 and 4 m/s. What fails even though the whole-system total is unchanged?",
  total,start(10,0,0),"A changes velocity without contact","Identify the spectator during this impact.",
  "The totals are both 8 kg m/s. But the B–C momentum falls from 6 to 5 kg m/s.",
  "A is out of contact and should stay at 2 m/s. The reported gain by A has no cause in this model.",
  ["The total momentum increases","A changes velocity without contact","B and C leave at equal velocities","C moves to the left"]);
ask("Audit the second transfer","A has mass 1 kg and moves at 2 m/s. B and C each have mass 2 kg. B approaches C at 4 m/s while C moves at ~-2~ m/s. B leaves at ~-2~ m/s. Give C’s exit velocity in m/s and then the signed total of all three in kg m/s.",
  total,start(10,0,1),[4,6],"The first cart is a spectator.",
  "The B–C total is ~2(4)-2(2)=4~ kg m/s. Thus ~-4+2v_C=4~ and ~v_C=4~ m/s.",
  "Add A’s unchanged contribution of 2 kg m/s to get 6 kg m/s.","ordered");
ask("Infer the last reading","A, B and C have masses 2, 1 and 3 kg respectively. Their initial total momentum is 14 kg m/s. Just after the second impact A and B move at 2 and 1 m/s. Find C’s signed velocity in m/s.",
  total,start(12,1,0),3,"Remove the two known final contributions from the whole-system total.",
  "A and B account for ~2(2)+1(1)=5~ kg m/s.",
  "The remainder is ~14-5=9~ kg m/s, so ~v_C=9/3=3~ m/s.");
ask("Work back through a joined pair","Three carts of masses 1, 2 and 2 kg are initially in line with B and C at rest. A hits B, leaving A at 2 m/s. B then joins C and they move at 2 m/s. Find the original velocity of A in m/s and then B’s intermediate velocity in m/s.",
  couple,start(15,1,0),[10,4],"Use the combined momentum of B and C, then restore A.",
  "The joined pair carries ~4(2)=8~ kg m/s. A contributes 2 kg m/s, so A originally travelled at 10 m/s.",
  "B alone carried the 8 kg m/s before hitting C. Its velocity was ~8/2=4~ m/s.","ordered");
ask("Check whether the sequence can begin","A hits B, leaving B at 3 m/s. At that instant C is 6 m ahead moving at 3 m/s. With no other interactions, what can be concluded about a proposed B–C impact?",
  time,start(6,0,0),"It cannot occur while these velocities persist","Check the closing rate before writing the next momentum equation.",
  "The closing rate is ~3-3=0~ m/s.",
  "The gap stays at 6 m, so the proposed second event does not occur.",
  ["It occurs after 2 s","It occurs immediately","It cannot occur while these velocities persist","It occurs after 6 s"]);

section("Exit check · reconstruct the sequence",undefined,7,[28,29,30],
  "At each contact identify the pair, record the outgoing velocities and update the gaps. Carry those values forward. Use one clock throughout or label every interval clearly.",
  ["A two-stage clock","At the first impact A and B leave at 2 and 5 m/s. C is stationary 15 m ahead. B reaches C in 3 s, with A then 9 m behind B. If B stops on hitting C, A needs ~9/2=4.5~ more seconds to reach B. The full time is 7.5 s."]);
ask("Exit · find both exits","Three equal carts start with A at 10 m/s and B and C stationary. A hits B and leaves at 2 m/s. B then hits C and stops. Give B’s velocity between impacts and C’s velocity after the second, in m/s.",
  transfer,start(10,1,1),[8,8],"Cancel the common mass separately at each impact.",
  "The first impact gives B a velocity of ~10-2=8~ m/s.",
  "B then transfers all its momentum to an equal mass, so C leaves at 8 m/s.","ordered");
ask("Exit · time a coupling","A and B leave their first impact at 1 and 7 m/s. C is then 12 m ahead of B and moving at 1 m/s. B and C have equal masses and couple on contact. Give the time to coupling in seconds and then the common velocity in m/s.",
  couple,start(8,0,0),[2,4],"Use the closing rate first, then the mean for equal masses.",
  "The interval is ~12/(7-1)=2~ s.",
  "The common velocity is ~(7+1)/2=4~ m/s. A is slower, so it does not catch the pair.","ordered");
ask("Exit · time the next contact","A and B leave their first impact at 2 and 6 m/s. C is stationary 12 m ahead. B hits C and stops. Find the total time in seconds from the first impact until A next reaches B.",
  again,start(16,0,0),6,"Calculate the lead of B at the second impact.",
  "B reaches C after ~12/6=2~ s. Its lead over A is ~(6-2)2=8~ m.",
  "A then needs 4 s to cover that gap. The total time is 6 s.");

export const m1SuccessiveImpactsDeck=assemble(advancedLessons.find(l=>l.id==="m1SuccessiveImpacts")!,groups,cards,{model:again,seed:start(0,0,0)},{
  hook:"B moves away from A after a collision. What could make A catch B again without any change of velocity for A?",
  objective:"Apply momentum separately to successive impacts, carry the intermediate velocity and test for a later contact.",
  success:"I can state which body is unaffected at each impact and justify a prediction using the updated gap and closing rate.",
  codes:"9709 Mechanics · 4.3 Momentum · Successive impacts",
  homework:"On a smooth line, A at 11 m/s strikes stationary B and leaves at 3 m/s. Equal-mass B then strikes an identical stationary C and slows to 2 m/s. All three masses are equal. Find B’s intermediate and C’s outgoing velocity. If the gap from B to C at the first contact was 24 m, find the interval between impacts. Find how much longer it takes A to reach B again.",
  examples,notes:[
    ["Pair","Use the two bodies in contact."],
    ["Transfer","Carry the updated velocity to the next contact."],
    ["Timing","Measure the gap at the start of each interval."],
    ["Catch","Check that the new closing rate is positive."],
    ["Audit","Verify the total and the spectator’s velocity."]
  ]
});
