import {advancedLessons} from "./public-advanced-lessons";
import type {M1CollisionDataModel} from "./public-m1-collision-data-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1CollisionDataModel>();
const close="m1ClosingGap",open="m1OpeningGap",audit="m1ReportTest",solve="m1GivenSeparation",limit="m1VelocityBound";
const start=(...v:number[])=>[...v,0];

section("Check for a future impact",undefined,9,[1,2,4],
  "Throughout this lesson A starts to the left of B on one line. Right is positive. With initial gap ~d>0~ and constant velocities ~u_A,u_B~, the gap after ~t~ seconds is ~d+(u_B-u_A)t~ until contact. A future impact requires ~u_A-u_B>0~. Then the contact time is ~\\frac{d}{u_A-u_B}~.",
  ["Catch from the right","A and B move left at 2 and 7 m/s respectively. B is initially 15 m to the right of A. The closing rate is ~-2-(-7)=5~ m/s because B moves left faster. They meet after ~15/5=3~ seconds."]);
ask("Use a positive closing rate","A is 12 m left of B. Their constant velocities are 6 and 2 m/s respectively. Give the closing rate in m/s and then the time to contact in seconds.",
  close,start(12,0,0),[4,3],"Which body gains ground on the other?",
  "A gains ~6-2=4~ m every second.",
  "The gap of 12 m closes in ~12/4=3~ seconds.","ordered");
ask("Approach head on","A starts 24 m to the left of B. They move towards each other at constant speeds 5 and 3 m/s respectively. Find the time to contact in seconds.",
  close,start(11,1,1),3,"B has negative velocity on this axis.",
  "The signed velocities give a closing rate ~5-(-3)=8~ m/s.",
  "Contact occurs after ~24/8=3~ seconds.");
ask("Follow two leftward arrows","A is 12 m left of B. They move with constant velocities ~-1~ and ~-3~ m/s respectively. How many seconds pass before contact?",
  close,start(5,1,0),6,"B begins further right and moves left faster.",
  "The closing rate is ~-1-(-3)=2~ m/s.",
  "At this rate the gap of 12 m closes in 6 s.");
ask("Reject a negative time","A is 12 m left of B. A moves at 1 m/s and B at 2 m/s, both steadily right. What happens to the gap?",
  close,start(7,0,0),"It increases by 1 m each second","Calculate B’s velocity minus A’s velocity.",
  "The gap is ~12+(2-1)t=12+t~ metres.",
  "It grows with time. A root at ~t=-12~ would be before the observation began.",
  ["It closes in 12 s","It remains 12 m","It increases by 1 m each second","It closes in 6 s"]);
ask("Recover a gap","Two carts approach with velocities 4 m/s and ~-2~ m/s and make contact after 2.5 s at constant velocities. How many metres apart were their facing edges initially?",
  close,start(10,1,0),15,"Multiply the closing rate by the time.",
  "The closing rate is ~4-(-2)=6~ m/s.",
  "The initial gap was ~6(2.5)=15~ m.");

section("Read the outgoing order",undefined,9,[6,7,9],
  "The bodies cannot pass through one another. If they separate after impact with signed velocities ~v_A,v_B~, the gap must open at rate ~v_B-v_A>0~. Equal outgoing velocities give zero opening rate. They may be coupled, but the equality alone does not establish a physical attachment.",
  ["Both bodies travel left","Suppose A leaves at ~-6~ m/s and B at ~-2~ m/s. A moves left faster. The opening rate is ~-2-(-6)=4~ m/s, so after 0.5 s of steady motion the gap is 2 m."]);
ask("Measure the rate of separation","Just after contact A moves left at 3 m/s and B moves right at 2 m/s. Find the opening rate in m/s.",
  open,start(3,0,0),5,"Use B’s signed velocity minus A’s.",
  "The velocities are ~v_A=-3~ and ~v_B=2~ m/s.",
  "The opening rate is ~2-(-3)=5~ m/s.");
ask("Separate while both move left","Immediately after impact the reported velocities of A and B are ~-5~ and ~-2~ m/s respectively. Give the opening rate in m/s and the gap in metres after 3 s if both velocities stay constant.",
  open,start(1,1,0),[3,9],"The cart on the left must move away to the left faster.",
  "The opening rate is ~-2-(-5)=3~ m/s.",
  "Starting at contact, the gap grows to ~3(3)=9~ m.","ordered");
ask("Diagnose an impossible exit","A is on the left at contact. It is reported to leave at 5 m/s and B at 3 m/s, both to the right. Which description fits the reported velocities?",
  open,start(11,0,1),"They would still be closing","Check the signed gap rate.",
  "The calculation gives ~v_B-v_A=3-5=-2~ m/s.",
  "A would still gain on B from contact, which cannot describe an immediate separation.",
  ["They would separate at 2 m/s","They would still be closing","They would travel together","They would separate at 8 m/s"]);
ask("Know what equality implies","Both bodies are reported to have velocity 2 m/s immediately after contact. What can be concluded from the velocities alone?",
  open,start(8,0,0),"The immediate opening rate is zero","Compare the velocities, then consider whether there is evidence of a physical link.",
  "The opening rate is ~2-2=0~ m/s.",
  "This determines the instantaneous gap rate. It cannot establish that the bodies are attached.",
  ["They must be permanently joined","The immediate opening rate is zero","They separate at 4 m/s","Their total momentum is zero"]);
ask("Recover B’s velocity","After contact A moves at ~-4~ m/s. The gap opens by 15 m over the next 3 s at constant velocities. Find B’s signed velocity in m/s.",
  open,start(2,0,0),1,"Convert the gap change into an opening rate.",
  "Use ~v_B-v_A=15/3=5~ m/s.",
  "Thus ~v_B=5+(-4)=1~ m/s.");

section("Audit a reported collision",undefined,11,[11,12,13,15],
  "For a short direct impact with negligible external effect, first check the signed total momentum. Then check the required separation. A momentum equation can balance for a pair of outgoing velocities in the wrong order. A positive opening rate alone also cannot establish conservation.",
  ["A balanced report that fails","A 1 kg cart at 8 m/s strikes a stationary 2 kg cart. A report gives exits 4 and 2 m/s. The final total ~4+2(2)=8~ kg m/s is correct, but ~2-4=-2~ m/s. The report fails the separation check."]);
ask("Check two readings","A 2 kg cart at 9 m/s meets a 3 kg cart at ~-4~ m/s. A report claims final velocities 3 and 0 m/s respectively. Give the reported total momentum after impact in kg m/s and the signed opening rate in m/s.",
  audit,start(9,0,0),[6,-3],"Compute the two quantities separately, retaining their signs.",
  "The reported total is ~2(3)+3(0)=6~ kg m/s, equal to ~18-12=6~ before.",
  "The reported opening rate is ~0-3=-3~ m/s, so these exits would still close.","ordered");
ask("Check a second report","For a short isolated impact A has mass 2 kg and initial velocity 9 m/s, B has mass 3 kg and initial velocity ~-4~ m/s. Test the proposed exits ~v_A=0~, ~v_B=2~ in m/s.",
  audit,start(6,0,1),"Both checks pass","Compare momentum totals and check the velocity order.",
  "The initial total is ~18-12=6~ kg m/s. The proposed final total is ~0+3(2)=6~ kg m/s.",
  "The opening rate is ~2-0=2~ m/s, so both checks pass.",
  ["Only conservation passes","Only separation passes","Both checks pass","Neither check passes"]);
ask("Compute the mismatch","A 2 kg cart at 9 m/s meets a 3 kg cart at ~-4~ m/s. The reported final velocities are 0 and 4 m/s. Find the reported final total minus the initial total in kg m/s.",
  audit,start(6,1,0),6,"A positive opening rate does not guarantee equal totals.",
  "The initial total is ~2(9)+3(-4)=6~ kg m/s. The final report gives ~3(4)=12~ kg m/s.",
  "The mismatch is ~12-6=6~ kg m/s. This would violate momentum conservation.");
ask("Repair the second exit","A 2 kg cart at 9 m/s meets a 3 kg cart at ~-4~ m/s. A’s verified final velocity is ~-3~ m/s. Find B’s signed final velocity in m/s if the total momentum is conserved.",
  audit,start(3,1,0),4,"Use the reliable reading to reconstruct the other.",
  "The total is 6 kg m/s, so ~-6+3v_B=6~.",
  "Hence ~v_B=4~ m/s. The opening rate is ~4-(-3)=7~ m/s.");
ask("Check a mixed-unit report","A 500 g cart at 8 m/s hits a stationary 1.5 kg cart. Reported exits are 2 m/s and 2 m/s. Give the total momentum before and then the immediate opening rate, in kg m/s and m/s respectively.",
  audit,start(8,0,1),[4,0],"The first mass is half a kilogram.",
  "The initial total is ~0.5(8)=4~ kg m/s. The reported total is ~2(0.5+1.5)=4~ kg m/s.",
  "The opening rate is ~2-2=0~ m/s. The figures describe a common velocity.","ordered");

section("Use a second relation",undefined,12,[16,17,18,20],
  "If a positive opening rate ~w~ is given, set ~v_B=v_A+w~. Substitute into ~m_Av_A+m_Bv_B=P~. When the second condition compares speeds instead, first use the directions to turn that condition into a relation between signed velocities.",
  ["Translate an opening rate","A 3 kg cart at 6 m/s strikes a stationary 1 kg cart. The gap opens at 2 m/s. Set ~v_B=v_A+2~. From ~3v_A+(v_A+2)=18~ obtain ~v_A=4~ and ~v_B=6~ m/s. Their difference is 2 m/s."]);
ask("Solve for a pair moving right","A and B have masses 2 and 3 kg and approach with velocities 10 and ~-2~ m/s. The gap opens at 3 m/s after impact. Find the outgoing velocities of A then B in m/s.",
  solve,start(3,0,0),[1,4],"Write B’s velocity as A’s velocity plus 3.",
  "The incoming total is 14 kg m/s. Substituting ~v_B=v_A+3~ gives ~5v_A+9=14~.",
  "Hence ~v_A=1~ m/s and ~v_B=4~ m/s.","ordered");
ask("Find a stationary exit","Two 2 kg carts approach with velocities 10 and ~-4~ m/s. The opening rate after impact is 6 m/s. Give both signed final velocities in m/s, A first.",
  solve,start(6,1,1),[0,6],"Equal masses simplify the momentum equation.",
  "The total is 12 kg m/s. Dividing by 2 gives ~v_A+v_B=6~.",
  "Together with ~v_B-v_A=6~, this gives ~v_A=0~ and ~v_B=6~ m/s.","ordered");
ask("Separate to opposite sides","A 2 kg cart at 10 m/s meets a 3 kg cart at ~-4~ m/s. The opening rate afterwards is 6 m/s. Find both signed final velocities in m/s, A first.",
  solve,start(6,0,1),[-2,4],"Use the same difference equation even for opposite directions.",
  "The total is ~20-12=8~ kg m/s, so ~2v_A+3(v_A+6)=8~.",
  "This yields ~v_A=-2~ and ~v_B=4~ m/s. The difference is 6 m/s.","ordered");
ask("Read a gap measurement","A and B have masses 2 kg and 3 kg and total momentum 14 kg m/s. After impact they move at constant velocities and are 3 m apart after 1.5 s. Give both velocities in m/s, A first.",
  solve,start(2,0,0),["8/5","18/5"],"Convert the measured gap to an opening rate.",
  "Here ~w=3/1.5=2~ m/s. The equation becomes ~2v_A+3(v_A+2)=14~.",
  "So ~v_A=8/5~ and ~v_B=18/5~ m/s.","ordered");
ask("Interpret a ratio of speeds","A 1 kg ball at 8 m/s meets a 2 kg ball at ~-1~ m/s. A rebounds left, and B travels right at twice A’s rebound speed. Find both signed final velocities in m/s, A first.",
  solve,start(6,0,1),[-2,4],"The stated ratio gives opposite signs.",
  "Let ~v_A=-x~ and ~v_B=2x~ for positive ~x~. The momentum equation is ~-x+4x=8-2~.",
  "It follows that ~x=2~, giving velocities ~-2~ and 4 m/s.","ordered");

section("Locate the boundary of separation",undefined,12,[21,22,24,26],
  "For a fixed total ~P~ and positive masses, separation requires ~v_A<v_B~. Since ~P=m_Av_A+m_Bv_B~, this implies ~(m_A+m_B)v_A<P~ and ~v_A<\\frac{P}{m_A+m_B}<v_B~. Equality corresponds to a shared velocity. These bounds test the direction of separation.",
  ["A negative total","A 2 kg cart and a 4 kg cart have total momentum ~-12~ kg m/s. The shared-velocity boundary is ~-12/6=-2~ m/s. For separation A must leave with velocity below ~-2~ m/s. Choosing ~-4~ m/s for A gives ~v_B=-1~ m/s, so the gap opens."]);
ask("Calculate a strict boundary","A 2 kg cart at 9 m/s and a 3 kg cart at ~-4~ m/s collide. Find the boundary value ~c~ in m/s such that positive separation requires ~v_A<c~.",
  limit,start(7,0,0),"6/5","Compute the velocity they would share at equality.",
  "The total is 6 kg m/s and the combined mass is 5 kg.",
  "The boundary is ~c=6/5~ m/s. At the boundary itself the opening rate is zero.");
ask("Find the largest integer","A and B have masses 2 and 4 kg and incoming velocities 9 and ~-4~ m/s respectively. Given conservation and positive separation, what is the largest possible integer value of ~v_A~ in m/s?",
  limit,start(6,1,0),0,"Locate the strict boundary before rounding to an integer.",
  "The total is ~18-16=2~ kg m/s, so ~v_A<2/6=1/3~ m/s.",
  "The largest integer below this is 0. It gives ~v_B=2/4=0.5~ m/s, which is greater.");
ask("Exclude the endpoint","The total momentum is 15 kg m/s and the combined mass is 5 kg. Which statement is required for positive separation with A on the left?",
  limit,start(9,0,1),"The velocity of A is below 3 m/s","What happens if both bodies take the boundary value?",
  "The mass-weighted mean velocity is ~15/5=3~ m/s.",
  "For the gap to open, A’s signed velocity must be strictly below 3 m/s. Equality gives a common velocity.",
  ["A leaves at exactly 3 m/s","The velocity of A is below 3 m/s","The velocity of A is above 3 m/s","A must travel left"]);
ask("Find the boundary for a negative total","Two carts of masses 3 kg and 2 kg have velocities 1 and ~-9~ m/s before contact. Find the boundary ~c~ in m/s for which separation requires ~v_B>c~.",
  limit,start(2,1,0),-3,"Keep the sign of the incoming total.",
  "The total is ~3(1)+2(-9)=-15~ kg m/s.",
  "The boundary is ~-15/5=-3~ m/s. B must have greater signed velocity than this.");
ask("Find a missing exit and test it","A and B have masses 2 kg and 3 kg, with conserved total momentum 6 kg m/s. A is reported to leave at 3 m/s. Give B’s required velocity in m/s and then the signed opening rate in m/s.",
  limit,start(9,0,0),[0,-3],"Conservation fixes B’s velocity even for a bad report.",
  "The equation ~2(3)+3v_B=6~ gives ~v_B=0~.",
  "Then ~v_B-v_A=0-3=-3~ m/s. The exits fail the separation test.","ordered");
ask("Count suitable integer readings","A of mass 2 kg approaches at 12 m/s and B of mass 3 kg at ~-4~ m/s. How many non-negative integer velocities of A in m/s satisfy conservation and positive separation?",
  limit,start(8,0,1),3,"List the non-negative integers strictly below the common velocity.",
  "The total is ~24-12=12~ kg m/s. The boundary is ~12/5=2.4~ m/s.",
  "Values 0, 1 and 2 all have ~v_B=(12-2v_A)/3>v_A~. There are three readings.");
ask("Separate with no net momentum","A and B have masses 2 and 3 kg. Their total momentum is zero and they separate with opening rate 5 m/s. Find their final velocities in m/s, A then B.",
  solve,start(5,0,1),[-3,2],"Use zero on the total side of the momentum equation.",
  "The relation ~2v_A+3(v_A+5)=0~ reduces to ~5v_A=-15~.",
  "Thus ~v_A=-3~ and ~v_B=2~ m/s. The velocities straddle zero.","ordered");

section("Exit check · explain a verdict",undefined,7,[28,29,30],
  "Before impact, use the initial gap and the closing rate. After impact, use the conserved total and the opening rate. State which condition fails when rejecting data. Always compare signed velocities along one axis.",
  ["Reject the wrong sum","A 3 kg body at 6 m/s meets a 1 kg body at ~-2~ m/s. Proposed exits 3 and 5 m/s would open the gap, but ~3(3)+5=14~ kg m/s differs from ~3(6)-2=16~ kg m/s. Reject this report for an isolated impact."]);
ask("Exit · catch while moving left","A is 18 m left of B. They move steadily with velocities ~-2~ and ~-5~ m/s respectively. Find the time to contact in seconds.",
  close,start(4,1,0),6,"Compare the signed velocities.",
  "The closing rate is ~-2-(-5)=3~ m/s.",
  "The time is ~18/3=6~ s.");
ask("Exit · two tests","A 3 kg cart at 5 m/s meets a 2 kg cart at ~-2~ m/s. The proposed exit velocities are 2 and 4 m/s. Which verdict is correct for an isolated impact with separation?",
  audit,start(6,1,0),"Only separation passes","Check the sum and the order independently.",
  "The initial total is ~15-4=11~ kg m/s. The reported final total is ~6+8=14~ kg m/s.",
  "The opening rate is ~4-2=2~ m/s. The gap would open, but the reported total is wrong.",
  ["Both tests pass","Momentum matches but the gap would close","Only separation passes","The pair leaves at equal velocity"]);
ask("Exit · use an extra condition","A 2 kg cart travelling at 7 m/s meets a 3 kg cart travelling at ~-3~ m/s. They separate at 5 m/s. Give their final signed velocities in m/s, A first.",
  solve,start(5,0,0),[-2,3],"Let B’s exit velocity be five greater than A’s.",
  "The conserved total is ~14-9=5~ kg m/s. Hence ~2v_A+3(v_A+5)=5~.",
  "The solution ~v_A=-2~, ~v_B=3~ gives the correct total and difference.","ordered");

export const m1CollisionDataDeck=assemble(advancedLessons.find(l=>l.id==="m1CollisionData")!,groups,cards,{model:audit,seed:start(9,0,0)},{
  hook:"A report has identical momentum totals on both sides of a collision. Could its two exit velocities still be impossible?",
  objective:"Test approach and separation, audit a momentum report and use a second relation to determine both outgoing velocities.",
  success:"I can distinguish the closing and opening rates and justify a strict bound on either exit velocity.",
  codes:"9709 Mechanics · 4.3 Momentum · Collision data",
  homework:"A starts left of B and right is positive. Find the contact time for a 21 m gap and velocities 2 and minus 5 m/s. For masses 2 and 3 kg with incoming velocities 7 and minus 1 m/s, test reported exits 4 and 1 m/s for momentum and separation. For the same incoming data find both exits when the gap opens at 3 m/s.",
  examples,notes:[
    ["Order","Place A on the left of B."],
    ["Closing","Use ~u_A-u_B>0~."],
    ["Opening","Use ~v_B-v_A>0~."],
    ["Balance","Test the signed total for the pair."],
    ["Boundary","For separation, the common-velocity boundary lies strictly between the exits."]
  ]
});
