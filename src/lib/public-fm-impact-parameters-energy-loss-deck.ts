import {advancedLessons} from "./public-advanced-lessons";
import type {FMImpactParametersModel} from "./public-fm-impact-parameters-energy-loss-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMImpactParametersModel>();
const a="fmImpactParametersMass",b="fmImpactParametersInverse",c="fmImpactParametersBoundary",d="fmImpactParametersLoss",e="fmImpactParametersRange";
const start=(...v:number[])=>[...v,0];

section("Read a collision record backwards",undefined,10,[1,2,4],
  "A is initially left of B and right is positive. Assume a direct impact with negligible external impulse. Use signed velocities ~u_A,u_B~ before and ~v_A,v_B~ after. Momentum gives ~m_A(u_A-v_A)=m_B(v_B-u_B)~. For a nonzero impulse the two velocity changes determine a mass ratio. Restitution follows separately from ~e=(v_B-v_A)/(u_A-u_B)~.",
  ["Find two missing properties","A arrives at 9 m/s and B at ~-1~ m/s. After contact A moves at 3 m/s and B at 8 m/s. A loses 6 m/s and B gains 9 m/s, so ~6m_A=9m_B~, giving ~m_A/m_B=3/2~. Also ~e=(8-3)/(9+1)=1/2~. With representative masses 3 and 2 kg the momenta total ~27-2=25~ before and ~9+16=25~ kg m/s after."]);
ask("Recover a ratio from two changes","In an isolated direct collision A changes from 10 to 6 m/s and B from 1 to 7 m/s. Calculate ~m_A/m_B~.",
  a,start(0,0,0),"3/2","Match the magnitudes of the momentum changes.",
  "A loses 4 m/s and B gains 6 m/s, giving ~4m_A=6m_B~.",
  "Dividing by ~4m_B~ gives the ratio ~3/2~.");
ask("Determine an unknown target mass","A 3 kg cart at 8 m/s hits a stationary cart directly. Afterwards their velocities are 2 and 6 m/s respectively. Determine the target mass in kg.",
  a,start(4,0,1),3,"The target receives the momentum lost by the striker.",
  "The loss of momentum of A is ~3(8-2)=18~ kg m/s.",
  "Since B gains 6 m/s, its mass is ~18/6=3~ kg.");
ask("Identify an inconsistent record","Two bodies have positive masses and negligible external impulse. Which pair of signed velocity changes ~\\Delta v_A,\\Delta v_B~ in m/s cannot result from a nonzero direct impact with A initially on the left?",
  a,start(6,1,0),"~-4,-2~","Determine whether the two momentum changes can sum to zero.",
  "For the second pair both momentum changes would be negative for any positive masses.",
  "The total cannot then be zero. The first and third pairs have opposite signs and can balance with suitable masses.",["~-3,6~","~-4,-2~","~-5,2~"]);
ask("Find two unknowns","Incoming velocities are ~+7,-3~ m/s and outgoing velocities are ~-1,+5~ m/s for A and B. Find ~m_A/m_B~ and e, in order.",
  a,start(8,1,1),[1,"3/5"],"Use velocity changes for the mass ratio and relative speeds for e.",
  "The changes are ~-8,+8~ m/s, so the masses are equal.",
  "The speed of separation is 6 m/s and that of approach is 10 m/s. Hence ~e=3/5~.","ordered");
ask("Respect direction in a mass calculation","A of unknown mass moves at 6 m/s and rebounds at 2 m/s. B of mass 4 kg changes from ~-1~ to 3 m/s. Find the mass of A in kg.",
  a,start(12,0,0),2,"The final velocity of A is negative.",
  "A loses ~6-(-2)=8~ m/s and B gains 4 m/s, so ~8m_A=4(4)~.",
  "Thus ~m_A=2~ kg. The separation speed is 5 m/s, less than the approach speed of 7 m/s.");

section("Reconstruct the incoming motion",undefined,10,[6,7,9,10],
  "For ~e>0~, the speed of approach is the separation speed divided by e. Combine that difference with the known total momentum to recover the original velocities. At ~e=0~ the outgoing velocities coincide and this inversion no longer works. Another independent measurement is then needed.",
  ["Recover two signed velocities","A of mass 2 kg and B of mass 1 kg leave at 3 and 7 m/s. Given ~e=1/2~, the approach speed was ~4/(1/2)=8~ m/s. Momentum gives ~2u_A+u_B=13~. Substitute ~u_B=u_A-8~ to get ~3u_A=21~. Hence ~u_A=7,u_B=-1~ m/s. The negative sign shows B was moving towards A."]);
ask("Find the original closing speed","After a collision with ~e=3/5~, A moves at ~-2~ m/s and B at 4 m/s. Find the incoming speed of approach in m/s.",
  b,start(0,0,0),10,"First find the speed of separation.",
  "The separation speed is ~4-(-2)=6~ m/s.",
  "Dividing by ~3/5~ gives ~6(5/3)=10~ m/s.");
ask("Recover equal-mass inputs","Two equal masses leave a direct impact with velocities 1 and 5 m/s. For ~e=1/2~, find ~u_A,u_B~ in m/s.",
  b,start(3,1,0),[7,-1],"Equal masses give a sum as well as a difference.",
  "Momentum gives ~u_A+u_B=6~ and restitution gives ~u_A-u_B=8~.",
  "Adding gives ~u_A=7~. Then ~u_B=-1~ m/s.","ordered");
ask("Recover an unequal-mass approach","Masses 1 kg and 3 kg have outgoing velocities ~-2~ and 2 m/s respectively. Given ~e=1/2~, find the incoming velocities in the same order in m/s.",
  b,start(8,0,1),[7,-1],"Use the mass-weighted sum.",
  "The momentum is ~-2+3(2)=4~ kg m/s. We have ~u_A+3u_B=4~ and ~u_A-u_B=8~.",
  "Put ~u_A=8+u_B~, giving ~4u_B=-4~ and ~u_B=-1,u_A=7~ m/s.","ordered");
ask("Explain a loss of information","Two equal masses leave with a common velocity of 2 m/s after a direct impact with ~e=0~. Which statement follows from these data alone?",
  b,start(12,1,1),"Only the incoming sum is fixed","Look for two different approaches with the same total.",
  "Momentum requires ~u_A+u_B=4~ m/s. The pairs ~5,-1~ and ~3,1~ both meet this condition and are approaching.",
  "The separation law gives zero for either pair. It cannot determine the original difference.",["Only the incoming sum is fixed","Both incoming velocities equal 2 m/s","The incoming sum is zero"]);
ask("An extra measurement","Equal masses have common velocity 2 m/s after impact. A separate measurement gives ~u_A-u_B=10~ m/s. Find ~u_A,u_B~ in m/s.",
  b,start(15,0,0),[7,-3],"Use the common final velocity to find the incoming sum.",
  "We have ~u_A+u_B=4~ and ~u_A-u_B=10~.",
  "Addition yields ~2u_A=14~, so ~u_A=7,u_B=-3~ m/s.","ordered");

section("Locate a reversal threshold",undefined,11,[11,12,14,15],
  "Let mass m strike a stationary mass M directly with speed ~u>0~. From ~mv_A+Mv_B=mu~ and ~v_B-v_A=eu~, eliminate ~v_B~. Then ~v_A=u(m-eM)/(m+M)~ and ~v_B=mu(1+e)/(m+M)~. The striker reverses for ~e>m/M~ and stops at equality. Intersect the result with ~0\\le e\\le1~.",
  ["Distinguish stopping from reversal","A 2 kg striker at 9 m/s hits a stationary 4 kg cart. We obtain ~v_A=3-6e~ and ~v_B=3+3e~. At ~e=1/2~ the striker stops. For ~1/2<e\\le1~ it rebounds. Both move right for ~0\\le e<1/2~. At zero restitution they share the same positive velocity."]);
ask("Find the zero of a velocity","A 3 kg sphere strikes a stationary 8 kg sphere directly. Find the coefficient of restitution for which the first sphere stops.",
  c,start(0,0,0),"3/8","Set the striker’s outgoing velocity equal to zero.",
  "The numerator is proportional to ~3-8e~.",
  "Thus ~3-8e=0~ and ~e=3/8~, within the permitted range.");
ask("Select the rebound interval","A 2 kg body strikes a stationary 5 kg body directly. For which e does the lighter body reverse?",
  c,start(4,1,0),"~2/5<e\\le1~","Reversal needs strictly negative velocity.",
  "We require ~2-5e<0~, giving ~e>2/5~.",
  "The model also requires ~e\\le1~. At ~e=2/5~ the striker stops, so the lower bound is strict.",["~0\\le e<2/5~","~2/5\\le e\\le1~","~2/5<e\\le1~"]);
ask("Decide whether a heavy striker can reverse","A 5 kg sphere travelling at 7 m/s hits a stationary 2 kg sphere directly. What is the smallest possible signed final velocity of the striker in m/s?",
  c,start(8,0,1),3,"The final velocity falls as e increases.",
  "We obtain ~v_A=7(5-2e)/7=5-2e~.",
  "Its minimum over the allowed interval is at ~e=1~, giving 3 m/s. It cannot reverse.");
ask("Include motion of the target","Equal masses have incoming velocities 9 and 3 m/s to the right. Find e if A leaves at 4 m/s.",
  c,start(11,1,1),"2/3","The stationary-target formula is inapplicable.",
  "The sum of the final velocities is 12 m/s, so ~v_B=8~ m/s.",
  "The ratio of separation to approach is ~(8-4)/(9-3)=2/3~.");
ask("Find a parameter from a rebound","A 1 kg ball at 10 m/s hits a stationary 4 kg ball and leaves at ~-2~ m/s. Find e.",
  c,start(16,0,0),"1/2","Use momentum to determine the second outgoing velocity.",
  "From ~10=-2+4v_B~ we obtain ~v_B=3~ m/s.",
  "Thus ~e=(3-(-2))/10=1/2~. This exceeds the reversal threshold ~1/4~.");

section("Derive the energy loss",undefined,10,[16,17,19],
  "Write ~P=mu_A+Mu_B~ for the total momentum and ~\\mu=mM/(m+M)~ for the reduced mass. Expanding the squares gives ~2K=P^2/(m+M)+\\mu(u_A-u_B)^2~. The same identity holds after impact. Momentum is unchanged and the relative speed is multiplied by e. Subtraction gives the kinetic energy loss ~L=\\frac12\\mu(1-e^2)(u_A-u_B)^2~.",
  ["Check a square law","Masses of 2 kg move at 6 and ~-2~ m/s. With ~e=1/2~, ~\\mu=1~ kg and the relative speed is 8 m/s. The loss is ~\\frac12(1)(1-1/4)8^2=24~ J. Momentum and restitution give final velocities 0 and 4 m/s. The energies are 40 J before and 16 J after. Doubling both incoming velocities makes the loss four times as large."]);
ask("Calculate the reduced mass","For a pair of masses 3 kg and 6 kg, find the reduced mass in kg.",
  d,start(0,0,0),2,"Divide the product by the sum.",
  "We have ~\\mu=3(6)/(3+6)~.",
  "Thus ~\\mu=18/9=2~ kg.");
ask("Apply the loss formula","A 3 kg cart and a 6 kg cart approach each other with speeds 4 and 2 m/s. For ~e=1/3~, find the energy lost in joules.",
  d,start(1,1,0),32,"The approach speed is the sum of these two positive speeds.",
  "The reduced mass is 2 kg and the relative speed is 6 m/s.",
  "Thus ~L=\\frac12(2)(1-1/9)6^2=32~ J.");
ask("Compare two impact tests","With masses and restitution fixed, the approach speed rises from 4 to 10 m/s. If the first loss is nonzero, find the ratio of the second energy loss to the first.",
  d,start(8,0,1),"25/4","Only the squared relative speed changes.",
  "The common factor ~\\frac12\\mu(1-e^2)~ cancels.",
  "The ratio is ~(10/4)^2=25/4~.");
ask("Recover restitution from a loss","Two 2 kg carts approach at a relative speed of 10 m/s. The kinetic energy loss is 32 J. Find e.",
  d,start(12,1,1),"3/5","Solve for the square and then enforce the permitted range.",
  "The reduced mass is 1 kg, so ~32=50(1-e^2)~. Thus ~e^2=9/25~.",
  "The nonnegative root gives ~e=3/5~. The negative root is inadmissible.");
ask("Measure the loss fraction","Two equal carts have opposite velocities of equal magnitude before impact. For ~e=3/4~, find the fraction of their total initial kinetic energy that is lost.",
  d,start(16,0,1),"7/16","Their total momentum vanishes.",
  "With zero momentum the entire initial kinetic energy is the relative-motion term. Its remaining fraction is ~e^2=9/16~.",
  "The loss fraction is ~1-9/16=7/16~.");

section("Test physical bounds",undefined,12,[21,22,24,26],
  "At fixed masses and incoming velocities the maximum possible loss is ~L_{\\max}=\\frac12\\mu(u_A-u_B)^2~. It occurs at ~e=0~. If a proposed loss exceeds this, the observations do not fit the model. A common change to both incoming velocities preserves the relative speed and hence the loss, provided e is unchanged.",
  ["A loss that cannot occur","A 1 kg trolley travels at 9 m/s and catches a 3 kg trolley at 1 m/s. Here ~\\mu=3/4~ kg and ~L_{\\max}=\\frac12(3/4)8^2=24~ J. A claim of 27 J would give ~e^2=1-27/24<0~. A loss of 18 J gives ~e=1/2~. Adding 3 m/s to both velocities leaves the difference at 8 m/s and the loss at 18 J."]);
ask("Check a maximum budget","Masses of 2 and 3 kg approach with relative speed 5 m/s. What is the greatest possible energy loss in joules?",
  e,start(0,0,0),15,"The greatest loss occurs at zero restitution.",
  "The reduced mass is ~6/5~ kg.",
  "Thus ~L_{\\max}=\\frac12(6/5)25=15~ J.");
ask("Detect impossible data","For fixed input data the maximum energy loss is 15 J. Which reported loss is impossible?",
  e,start(4,1,0),"16 J","Test the endpoints of the physical range.",
  "At ~e=0~ the loss is 15 J and at ~e=1~ it is zero.",
  "A loss of 16 J exceeds the upper bound and requires a negative square for e.",["16 J","15 J","0 J"]);
ask("Shift to a moving frame","A pair of carts at 9 and 1 m/s loses 18 J in a direct impact. With the same masses and e, the incoming velocities become 12 and 4 m/s. What is the new loss in joules?",
  e,start(7,0,1),18,"Compare the differences before using the formula.",
  "The approach speed is 8 m/s in both cases.",
  "Every factor in the loss formula is unchanged. The new loss is 18 J.");
ask("Identify energy that must remain","A pair has total mass 5 kg and momentum 20 kg m/s. For zero restitution, find the total kinetic energy remaining in joules.",
  e,start(9,1,1),40,"At zero restitution the pair has a common velocity.",
  "The common velocity is ~20/5=4~ m/s.",
  "Thus ~K=\\frac12(5)(4^2)=40~ J. Nonzero momentum prevents a complete loss of kinetic energy.");
ask("Solve for the approach speed","A collision with reduced mass 2 kg and ~e=4/5~ loses 9 J. Find the approach speed in m/s.",
  e,start(11,0,0),5,"Use the positive square root for a speed.",
  "We have ~9=(1-16/25)w^2~, so ~w^2=25~.",
  "Since the carts approach each other, ~w=5~ m/s.");
ask("Determine a target mass from energy","A 2 kg cart and a stationary target have approach speed 6 m/s. Their maximum possible energy loss is 18 J. Find the mass of the target in kg.",
  e,start(14,1,0),2,"First recover the reduced mass.",
  "The equation ~18=\\frac12\\mu(36)~ gives ~\\mu=1~ kg.",
  "Then ~2M/(2+M)=1~, so ~2M=2+M~, giving ~M=2~ kg.");
ask("Test a common shortcut","When does the fraction of total kinetic energy lost equal ~1-e^2~ for an approaching pair in a direct impact with ~0<e<1~?",
  e,start(16,0,1),"When the total momentum is zero","Separate the common-motion and relative-motion energy.",
  "Only the relative-motion part loses the fraction ~1-e^2~. The common-motion part ~P^2/[2(m+M)]~ is unchanged.",
  "The two fractions agree exactly when this unchanged part is zero, so ~P=0~.",["Whenever the masses are equal","When the total momentum is zero","Whenever B starts at rest"]);

section("Combine and verify",undefined,7,[28,29,30],
  "Finish an inverse problem by reconstructing the complete collision. Check that the masses are positive, ~0\\le e\\le1~, and the exit velocities are ordered correctly. Verify the energy independently if both velocities are available.",
  ["An unknown mass and an observed reversal","A 2 kg cart at 8 m/s hits a stationary cart. The recorded outgoing velocities are ~-1,5~ m/s. Momentum gives ~16=-2+5M~, hence ~M=18/5~ kg. Restitution is ~6/8=3/4~. Initial energy is 64 J. Final energy is ~\\frac12(2)(1)+\\frac12(18/5)(25)=46~ J. The loss is 18 J and the separation speed is positive."]);
ask("Exit · Recover a mass","A 4 kg trolley slows from 7 to 1 m/s. A second trolley changes from ~-2~ to 6 m/s in the same direct impact. Find its mass in kg.",
  a,start(4,0,0),3,"Balance the momentum changes.",
  "The first loses ~4(7-1)=24~ kg m/s.",
  "The second gains 8 m/s, so its mass is ~24/8=3~ kg.");
ask("Exit · Separate reversal from rest","A 4 kg body hits a stationary 7 kg body directly. What is the boundary value of e between forward motion and rebound of the striker?",
  c,start(8,1,0),"4/7","At the boundary the signed outgoing velocity vanishes.",
  "The numerator of the striker’s velocity contains ~4-7e~.",
  "Equating it to zero gives ~e=4/7~.");
ask("Exit · Infer the positive coefficient","The maximum possible loss for a pair is 36 J. A measured loss of 20 J occurs. Find e.",
  d,start(15,1,1),"2/3","Divide the measured loss by its maximum.",
  "From ~20/36=1-e^2~ we obtain ~e^2=4/9~.",
  "Hence ~e=2/3~ since e is nonnegative.");

export const fmImpactParametersDeck=assemble(advancedLessons.find(l=>l.id==="fmImpactParameters")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two collisions with different total kinetic energies lose exactly the same amount?",
  objective:"Reconstruct unknown collision data, derive the condition for reversal and check energy loss against physical limits.",
  success:"I can solve an inverse impact, distinguish rest from rebound and explain which energy is available to be lost.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A 2 kg sphere at 9 m/s hits a stationary 3 kg sphere directly. The kinetic energy loss is 31.104 J. Determine e. Find both outgoing velocities and decide whether the striker rebounds. Verify the loss using the two kinetic energy totals.",
  examples,notes:[
    ["Mass","Balance the opposite changes of momentum."],
    ["Inversion","Recover approach by dividing separation by positive restitution."],
    ["Reversal","A stationary target causes reversal only above the mass ratio threshold."],
    ["Loss","Square the relative speed and include the reduced mass."],
    ["Bounds","Check the possible energy loss before taking a square root."]
  ]
});
