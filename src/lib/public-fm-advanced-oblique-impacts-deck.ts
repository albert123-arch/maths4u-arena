import {advancedLessons} from "./public-advanced-lessons";
import type {FMAdvancedObliqueModel} from "./public-fm-advanced-oblique-impacts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMAdvancedObliqueModel>();
const a="fmAdvancedObliqueTurn",b="fmAdvancedObliqueRatio",c="fmAdvancedObliqueOrthogonal",d="fmAdvancedObliquePartition",e="fmAdvancedObliqueBoundary";
const start=(...v:number[])=>[...v,0];

section("Convert a deflection into an equation",undefined,10,[1,2,4],
  "Use coordinates (tangent, normal) in m/s. A smooth fixed wall has outward normal pointing towards the arriving ball. For ~u>0,w>0~ the velocity changes from ~(u,-w)~ to ~(u,ew)~. The turn from the incoming direction to the outgoing direction is the sum of their angles to the wall. A right-angle turn requires their scalar product ~u^2-ew^2~ to vanish.",
  ["Choose the surface for a right-angle turn","A ball arrives at ~(3,-6)~. Perpendicular velocities require ~9-36e=0~, so ~e=1/4~. The outgoing velocity is ~(3,3/2)~. The incident angle to the wall is ~\\tan^{-1}2~ and the outgoing angle is ~\\tan^{-1}(1/2)~. These positive angles add to ~90^\\circ~. Both velocities are nonzero and the coefficient lies in the permitted range."]);
ask("Form the right-angle condition","A smooth wall changes velocity ~(4,-10)~ to ~(4,10e)~ in tangent and outward normal axes. Which equation forces a turn through ~90^\\circ~?",
  a,start(0,0,0),"~16-100e=0~","Multiply matching components with their signs.",
  "A right angle requires a zero scalar product. The tangent product is 16 and the normal product is ~-100e~.",
  "Their sum must vanish, giving ~16-100e=0~.",["~16+100e=0~","~16-100e=0~","~4-10e=0~"]);
ask("Specify a rebound","The incident velocity at a smooth wall has tangent component 5 and outward normal component ~-8~ m/s. What restitution coefficient would turn the velocity through a right angle?",
  a,start(3,0,1),"25/64","Write the outgoing normal component in terms of e.",
  "The new velocity is ~(5,8e)~. Perpendicularity gives ~25-64e=0~.",
  "We obtain ~e=25/64~, within the unit interval.");
ask("Test the maximum turn","A ball reaches a smooth wall with tangent and outward normal components 7 and ~-4~ m/s. Can any ~0\\le e\\le1~ turn its velocity through a right angle?",
  a,start(5,1,0),"No, the turn is always acute","Bound the scalar product for the allowed coefficients.",
  "The scalar product is ~49-16e\\ge33>0~. Therefore every possible turn is acute.",
  "A right angle would require ~e=49/16~, outside the model.",["Yes, at unit restitution","Yes, with e below one","No, the turn is always acute"]);
ask("Use two measured angles","The incoming angle to a smooth wall has tangent ~3/2~. The outgoing angle to the same wall has tangent ~3/8~. Find e.",
  a,start(7,0,0),"1/4","Each tangent is a normal speed divided by the same tangential speed.",
  "Calling the angles ~\\alpha,\\beta~, we have ~\\tan\\beta=e\\tan\\alpha~.",
  "Thus ~e=(3/8)/(3/2)=1/4~.");
ask("Find the incident component","A ball has positive tangential speed u and normal approach speed 9 m/s at a smooth wall. When ~e=4/9~, it turns through a right angle. Find u in m/s.",
  a,start(9,1,1),6,"Use the positive root for a speed.",
  "The outgoing normal speed is 4 m/s. The scalar product condition gives ~u^2=9(4)=36~.",
  "Hence ~u=6~ m/s. The negative root contradicts the specified sign.");

section("Recover restitution from an energy fraction",undefined,10,[6,7,9,10],
  "For a smooth fixed wall the retained fraction of kinetic energy is ~R=(u^2+e^2w^2)/(u^2+w^2)~. Compare energies of the whole velocity. The unchanged tangent gives the lower bound ~R\\ge u^2/(u^2+w^2)~. An observed fraction below this bound contradicts the model.",
  ["Recover a material coefficient","A 2 kg ball arrives at ~(4,-6)~ m/s. A measurement gives 25 J after impact. The incident energy was 52 J. The tangent alone contributes 16 J. The outgoing normal energy is therefore 9 J, giving normal speed 3 m/s. Since the normal velocity must point away, the new velocity is ~(4,3)~ and ~e=3/6=1/2~. The loss is 27 J."]);
ask("Find the minimum retained fraction","A ball strikes a smooth fixed wall with tangent speed 3 and normal speed 4 m/s. What is the smallest fraction of its total kinetic energy that can remain?",
  b,start(0,0,0),"9/25","Set the outgoing normal component to zero.",
  "The initial squared speed is ~3^2+4^2=25~. The tangent term 9 must remain.",
  "At ~e=0~ the retained fraction reaches its minimum ~9/25~.");
ask("Convert energy into a coefficient","A ball reaches a smooth wall with tangent speed 6 and normal speed 8 m/s. It retains 52% of its kinetic energy. Find e.",
  b,start(4,1,0),"1/2","Find the final squared speed before subtracting the tangent term.",
  "The incoming squared speed is 100. The outgoing squared speed is 52, so the normal term is ~52-36=16~.",
  "The outgoing normal speed is 4 m/s. Hence ~e=4/8=1/2~.");
ask("Distinguish two ratios","A ball arrives at a smooth wall at ~(8,-6)~ m/s in tangent and normal axes. When ~e=1/3~, give the fraction of its total kinetic energy lost.",
  b,start(6,0,1),"8/25","Only the normal contribution changes.",
  "The outgoing components are ~(8,2)~, so the squared speed falls from 100 to 68.",
  "The lost fraction is ~(100-68)/100=8/25~. Applying ~1-e^2~ to the whole energy would overestimate the loss.");
ask("Check an energy measurement","A smooth wall receives a ball with component speeds 12 along the wall and 5 towards it in m/s. Which retained fraction is impossible?",
  b,start(8,1,1),"~4/5~","Determine the lower bound from the unchanged component.",
  "At least ~144/169~ of the energy remains. This exceeds ~4/5~ because ~720>676~.",
  "Both ~9/10~ and 1 lie between the minimum and 1 and are attainable as e varies continuously.",["~4/5~","~9/10~","~1~"]);
ask("Reconstruct an unknown mass","A ball hits a smooth fixed wall with normal approach speed 10 m/s and ~e=3/5~. The energy loss is 48 J. Find the mass in kg.",
  b,start(12,0,1),"3/2","Subtract the normal kinetic energies.",
  "The outgoing normal speed is 6 m/s. The loss is ~\\frac12m(100-36)=32m~ J.",
  "Solving ~32m=48~ gives ~m=3/2~ kg. The tangent speed is unnecessary.");

section("Impose a condition on two exit paths",undefined,11,[11,12,14,15],
  "For two smooth spheres use the normal from B to A. Let their outgoing normal components be p and q. First solve momentum and restitution in terms of e. If the tangent components are h and k, perpendicular exit velocities require ~hk+pq=0~ with both velocities nonzero. Parallel directions instead require ~hq-kp=0~. Compare signs to distinguish opposite directions.",
  ["Find perpendicular exit velocities","Identical spheres arrive at ~(2,-6)~ and ~(2,6)~ m/s. The equations ~p+q=0~ and ~p-q=12e~ give ~p=6e,q=-6e~. For perpendicular exit paths ~4-36e^2=0~. The negative root is inadmissible, so ~e=1/3~. The exit vectors ~(2,2)~ and ~(2,-2)~ are nonzero and have zero scalar product. Their normal separation speed is 4 m/s."]);
ask("Keep the normal components symbolic","Equal smooth spheres have normal velocities ~-8,8~ m/s along the direction from B to A. Which pair gives the outgoing normal components of A and B?",
  c,start(0,0,0),"~(8e,-8e)~","Their normal momentum is zero.",
  "We require ~p+q=0~ and ~p-q=16e~.",
  "Hence ~p=8e,q=-8e~, which gives separation for positive e.",["~(-8e,8e)~","~(16e,0)~","~(8e,-8e)~"]);
ask("Impose orthogonality","Two smooth spheres leave with velocities ~(3,6e)~ and ~(3,-6e)~ m/s in the same axes. Find e for perpendicular motion.",
  c,start(4,1,0),"1/2","The scalar product must vanish.",
  "It equals ~9-36e^2~, giving ~e^2=1/4~.",
  "Only ~e=1/2~ is nonnegative. The resulting vectors ~(3,3)~ and ~(3,-3)~ are nonzero.");
ask("Use unequal tangents","Two identical smooth spheres have velocities ~(2,-8)~ and ~(8,8)~ in tangent and normal axes, positive normal from B to A. Find e if the outgoing velocities are perpendicular.",
  c,start(5,0,1),"1/2","The normal velocities are symmetric even though the tangents differ.",
  "Momentum and restitution give ~p=8e,q=-8e~. Taking the scalar product gives ~16-64e^2=0~.",
  "The positive solution is ~e=1/2~. Indeed ~(2,4)~ and ~(8,-4)~ have zero scalar product.");
ask("Predict the angle class","A pair of nonzero exit velocities is ~(3,5e)~ and ~(-2,-5e)~ m/s for ~0\\le e\\le1~. What can be said about their angle?",
  c,start(9,1,0),"Always greater than 90 degrees","Bound the scalar product and check for opposite vectors.",
  "The scalar product ~-6-25e^2~ is strictly negative. When ~e=0~ the vectors are opposite.",
  "For positive e they are not parallel and make an obtuse angle. At zero they form a straight angle.",["Always acute","Always greater than 90 degrees","Always a right angle"]);
ask("Detect opposite motion","Two spheres leave at ~(3,2)~ and ~(-6,-4)~ m/s. What is the angle between their velocities in degrees?",
  c,start(12,1,1),180,"Check whether one vector is a scalar multiple of the other.",
  "The second velocity is ~-2~ times the first. The two directions lie on the same line.",
  "The negative multiplier gives opposite directions, so the angle is ~180^\\circ~.");

section("Partition the kinetic energy",undefined,10,[16,17,19],
  "Equal final energies mean ~m_A(h^2+p^2)=m_B(k^2+q^2)~. For equal masses the normal difference of squares factors as ~(p-q)(p+q)~. Restitution gives the difference and momentum gives the sum. This avoids expanding a pair of squares.",
  ["Make the final energies equal","Two 2 kg spheres enter at ~(4,-6)~ and ~(2,0)~ m/s. Use normal from B to A. We have ~p+q=-6~ and ~p-q=6e~. Equal exit energies require ~16-4+p^2-q^2=0~, so ~12-36e=0~ and ~e=1/3~. Solving gives ~p=-2,q=-4~. Each sphere then has kinetic energy 20 J. The initial total of 56 J has fallen to 40 J."]);
ask("Find a difference of squares","For two equal smooth spheres the outgoing normal components satisfy ~p+q=-10~ and ~p-q=10e~. Find the coefficient of e in ~p^2-q^2~.",
  d,start(0,0,0),-100,"Multiply the sum by the difference.",
  "The difference of squares is ~(-10)(10e)=-100e~.",
  "Its signed coefficient is ~-100~.");
ask("Balance unequal tangent contributions","Two equal smooth spheres arrive at ~(5,-8)~ and ~(3,0)~ m/s in tangent and normal coordinates with positive normal from B to A. What e gives equal exit energies?",
  d,start(3,1,0),"1/4","Compare squared speeds using the normal sum and difference.",
  "The normal components have sum ~-8~ and difference ~8e~, so ~p^2-q^2=-64e~.",
  "Equal speeds give ~25-9-64e=0~, hence ~e=1/4~.");
ask("Verify the common energy","Each of two smooth spheres has mass 4 kg. Their final velocities are ~(5,-3)~ and ~(3,-5)~ m/s in the same axes. What is the kinetic energy of each sphere in J?",
  d,start(6,0,1),68,"Compare squared speeds, then include the mass.",
  "Both squared speeds equal ~25+9=34~.",
  "Each kinetic energy is ~\\frac12(4)(34)=68~ J.");
ask("Respect the masses","A and B have masses 1 kg and 4 kg and have equal nonzero kinetic energies after an impact. Find the ratio of the speed of A to the speed of B as a number.",
  d,start(8,1,1),2,"Kinetic energy involves speed squared.",
  "Equal energies give ~v_A^2=4v_B^2~.",
  "Taking the positive square root yields ~v_A/v_B=2~.");
ask("Compute a non-unit energy ratio","Two smooth spheres of masses 2 kg and 3 kg leave with velocities ~(4,3)~ and ~(2,-2)~ m/s. Find the ratio of A’s final kinetic energy to B’s as a single fraction.",
  d,start(13,1,0),"25/12","Use each mass with its own squared speed.",
  "The energies are ~\\frac12(2)(16+9)=25~ J and ~\\frac12(3)(4+4)=12~ J.",
  "The requested ratio is ~25/12~.");

section("Select a physical solution",undefined,12,[21,22,24,26],
  "Let A of mass m have incoming normal component ~-w~ and B of mass M be at rest. Take positive normal from B to A. Solving ~mp+Mq=-mw~ and ~p-q=ew~ gives ~p=w(Me-m)/(m+M)~. A reverses its normal motion exactly when ~Me>m~. Squaring a speed can hide the sign of p, so test each root against the original direction and the interval ~0\\le e\\le1~.",
  ["Two roots, one observed direction","A of mass 1 kg arrives at ~(3,-8)~ and B of mass 2 kg is stationary. Thus ~p=8(2e-1)/3~. The exit speed of A is ~\\sqrt{13}~ m/s, so ~p^2=4~. The roots ~p=2,-2~ give ~e=7/8,1/8~ respectively. A camera shows A reversing its normal motion, so choose ~p=2,e=7/8~. Momentum gives ~q=-5~ m/s. The separation speed is ~2-(-5)=7~ m/s, as required."]);
ask("Find a tangential exit","A smooth sphere of mass 2 kg strikes a stationary smooth sphere of mass 5 kg obliquely. A leaves along the contact tangent. Find e.",
  e,start(0,0,0),"2/5","Set the outgoing normal component of A to zero.",
  "With normal from B to A and approach speed w, momentum gives ~5q=-2w~.",
  "Hence ~ew=0-q=2w/5~ and ~e=2/5~.");
ask("Demand a reversal","A has mass 3 kg and B has mass 4 kg. B is initially stationary. Which condition is necessary and sufficient for the incoming normal component of A to reverse sign in a smooth impact?",
  e,start(3,1,0),"~e>3/4~","Distinguish reaching zero from reversing.",
  "With positive normal from B to A and approach speed w the outgoing component is ~w(4e-3)/7~.",
  "It must be strictly positive, so ~e>3/4~. At equality there is no outgoing normal motion for A.",["~e\\ge3/4~","~e>3/4~","~e<3/4~"]);
ask("Recover a mass ratio","A strikes stationary B obliquely. With ~e=3/5~ the exit velocity of A is exactly tangential. Find the mass of B divided by the mass of A.",
  e,start(5,0,1),"5/3","Tangential exit fixes the threshold.",
  "The outgoing normal component is zero when ~m_B e=m_A~.",
  "Thus ~m_B/m_A=1/e=5/3~.");
ask("Rule out an observation","A of mass 5 kg strikes a stationary 2 kg sphere smoothly. What can happen to A’s nonzero normal velocity for ~0\\le e\\le1~?",
  e,start(7,1,1),"It keeps its sign","Examine the largest possible value of ~2e-5~.",
  "The final component along the normal from B to A is ~w(2e-5)/7~ for positive approach speed w.",
  "Since ~2e-5\\le-3~, the final component is strictly negative, as was the incoming component.",["It can reverse","It can become zero","It keeps its sign"]);
ask("Retain both possible values","A ball leaves a collision with tangent speed 4 m/s and signed normal component ~6e-3~ m/s. Its exit speed is ~\\sqrt{17}~ m/s. Give both possible coefficients in increasing order.",
  e,start(9,0,0),["1/3","2/3"],"Find the magnitude of the normal component first.",
  "We have ~16+(6e-3)^2=17~, so ~6e-3=\\pm1~.",
  "The solutions are ~e=2/6=1/3~ and ~e=4/6=2/3~. Both are admissible given speed alone.","ordered");
ask("Use a direction measurement","The normal from B to A is positive. Sphere A enters with negative normal component and leaves with tangent 4 and normal ~6e-3~ m/s. Its exit speed is ~\\sqrt{17}~ m/s and its normal motion reverses. Find e.",
  e,start(12,1,0),"2/3","Choose the sign of the outgoing normal component before solving.",
  "The normal magnitude is ~\\sqrt{17-16}=1~ m/s. Reversal requires ~6e-3=1~.",
  "Therefore ~e=4/6=2/3~. The other root gives continued negative motion.");
ask("Check the neglected sphere","A 2 kg sphere approaches a stationary 3 kg sphere with normal component ~-10~ m/s in the direction from B to A. A leaves with normal component 2 m/s. Find the final normal component of B in m/s and e, in that order.",
  e,start(16,0,1),[-8,1],"Use the normal momentum before testing restitution.",
  "Momentum gives ~-20=2(2)+3q~, hence ~q=-8~ m/s.",
  "The separation speed is ~2-(-8)=10~ m/s, equal to the approach speed. Thus ~e=1~.","ordered");

section("Verify the reconstructed impact",undefined,7,[28,29,30],
  "Start with the condition in words. Name the directions, set up the signed equations, then check each candidate with the original speeds or angle. An impossible coefficient, an undefined direction or an inconsistent momentum total invalidates a candidate.",
  ["A right-angle turn with two moving spheres","A and B have equal mass and velocities ~(2,-4)~ and ~(-1,2)~ m/s in tangent and normal axes. With normal from B to A, ~p+q=-2~ and ~p-q=6e~, so ~p=3e-1~. A turns through a right angle if ~4-4p=0~, giving ~p=1,e=2/3~. Then ~q=-3~. A leaves at ~(2,1)~, perpendicular to ~(2,-4)~. The normal separation speed is 4 m/s and the vector momentum per unit common mass is still ~(1,-2)~ m/s."]);
ask("Exit · Test a wall angle","A ball approaches a smooth fixed wall with tangential speed 6 and normal speed 10 m/s. Find e for a right-angle turn.",
  a,start(4,0,0),"9/25","Use the scalar product across the impact.",
  "Orthogonality requires ~6^2-10^2e=0~.",
  "Hence ~e=36/100=9/25~, an admissible coefficient.");
ask("Exit · Equalise two energies","Equal smooth spheres arrive at ~(7,-10)~ and ~(3,0)~ m/s in tangent and normal axes with positive normal from B to A. Find e for equal exit energies.",
  d,start(8,1,1),"2/5","Factor the difference of the outgoing squared normal components.",
  "We have ~p+q=-10,p-q=10e~, so ~p^2-q^2=-100e~.",
  "Equal exit energies require ~49-9-100e=0~, hence ~e=2/5~.");
ask("Exit · Choose the admissible root","A sphere leaves at ~(5,8e-4)~ m/s in tangent and normal axes. Its speed is ~\\sqrt{29}~ m/s and the outgoing normal component is negative. Find e.",
  e,start(14,0,0),"1/4","The sign decides which square root is valid.",
  "The normal magnitude is ~\\sqrt{29-25}=2~ m/s. A negative component gives ~8e-4=-2~.",
  "Thus ~e=2/8=1/4~. The other root gives a positive component.");

export const fmAdvancedObliqueDeck=assemble(advancedLessons.find(l=>l.id==="fmAdvancedOblique")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Two cameras agree on a sphere’s exit speed. Why might they still need its direction to measure restitution?",
  objective:"Translate turns, energy ratios and exit directions into equations for unknown impact parameters.",
  success:"I can test every candidate against the velocity signs, the allowed coefficient range and momentum.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A 2 kg sphere A approaches a stationary 6 kg sphere B at ~(4,-8)~ m/s in tangent and normal axes, positive normal from B to A. Express the outgoing normal component of A in terms of e. Find every e consistent with an exit speed of ~\\sqrt{17}~ m/s for A. For the case where A reverses its normal motion, find B’s exit velocity and the total kinetic energy lost.",
  examples,notes:[
    ["Right angles","Check that both vectors are nonzero and their scalar product vanishes."],
    ["Fixed wall","Only normal kinetic energy can be lost at a smooth wall."],
    ["Equal masses","Factor the difference of normal squares using momentum and restitution."],
    ["Reversal","Compare e times the stationary mass with the incident mass."],
    ["Roots","Check the measured direction after using a squared speed."]
  ]
});
