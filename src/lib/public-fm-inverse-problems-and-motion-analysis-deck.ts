import {advancedLessons} from "./public-advanced-lessons";
import type {FMInverseMotionModel} from "./public-fm-inverse-problems-and-motion-analysis-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMInverseMotionModel>();
const a="fmInverseMotionFit",b="fmInverseMotionGate",c="fmInverseMotionPeak",d="fmInverseMotionImpulse",e="fmInverseMotionGap";
const start=(...v:number[])=>[...v,0];

section("Two measurements for two coefficients",undefined,10,[1,2,4],
  "Use SI units. For a 2 kg cart, let ~F=A-Bt~ and ~v(0)=u~, with ~x(0)=0~. Integrating gives ~v=u+At/2-Bt^2/4~ and ~x=ut+At^2/4-Bt^3/12~. At 2 s the velocity change is ~A-B~ and the extra displacement beyond ~2u~ is ~A-2B/3~. These independent equations determine A and B.",
  ["Fit the law and test an unused reading","Let ~u=1~. At 2 s the measured velocity is 1 m/s and the displacement is 4 m. Thus ~A-B=0~ and ~A-2B/3=2~, giving ~B=6~ and ~A=6~. The model predicts ~v(1)=1+3-1.5=2.5~ m/s. An independent reading at 1 s can now test the fit."]);
ask("A signed impulse reading","A 2 kg cart has force ~A-Bt~ and equal velocities at 0 and 2 s. Find the numerical value of ~A-B~ in SI units.",
  a,start(0,0,0),0,"Integrate the force from 0 to 2.",
  "The impulse is ~2A-2B~ and the momentum change is zero.",
  "Thus ~A-B=0~ even if the instantaneous force is large.");
ask("Use the position sensor","A 2 kg cart has ~F=A-Bt~, starts at the origin at 1 m/s and reaches 4 m at 2 s with velocity 1 m/s. Find A and B in that order.",
  a,start(8,0,0),[6,6],"Subtract the velocity relation from the displacement relation.",
  "At 2 s the relations are ~A-B=0~ and ~A-2B/3=4-2=2~.",
  "Their difference gives ~B/3=2~, hence ~B=6~ and ~A=6~.","ordered");
ask("Allow for a backward start","A 2 kg cart begins at the origin with velocity −1 m/s. Under ~F=A-Bt~ its position and velocity at 2 s are 2 m and 2 m/s. Give A and B.",
  a,start(8,1,1),[6,3],"Subtract the signed starting contribution.",
  "The velocity change gives ~A-B=3~. The position gives ~A-2B/3=2-2(-1)=4~.",
  "Subtraction gives ~B=3~, then ~A=6~.","ordered");
ask("Test a third measurement","A fitted law for a 2 kg cart is ~F=6-3t~ with initial velocity 1 m/s. Find the predicted velocity at 1 s in m/s.",
  a,start(4,0,1),"13/4","Compute the impulse over the first second.",
  "The impulse is ~6-3/2=9/2~ N s.",
  "The velocity is ~1+(9/2)/2=13/4~ m/s.");
ask("Identify a redundant reading","To fit ~F=A-Bt~, a cart of known mass has known starting velocity and measured velocity at 2 s. Which further reading duplicates the information already available?",
  a,start(16,0,0),"Total impulse from 0 to 2 s","Look for a quantity fixed by the two velocities.",
  "Total impulse equals mass times the change of velocity.",
  "Measuring that same impulse repeats the existing equation for A and B.",["Velocity at 1 s","Total impulse from 0 to 2 s","Displacement from 0 to 2 s"]);

section("Calibrate drag without a clock",undefined,10,[6,7,9,10],
  "During positive motion with ~F=-kv~, the position form is ~mv\\,dv/dx=-kv~. For ~v>0~ this gives ~v=u-kx/m~ from the origin. If a gate at X records speed w, then ~k=m(u-w)/X~. A positive resistance and a finite forward crossing require ~0<w<u~. Check the crossing time separately.",
  ["An independent time check","A 2 kg cart starts at 10 m/s and reaches a gate 4 m away at 2 m/s. The inferred coefficient is ~2(10-2)/4=4~ kg/s. In time, ~v=10e^{-2t}~, so the gate is reached at ~(\\ln5)/2~ s. The limiting position is 5 m. At 5 m the extrapolated spatial velocity is zero, but the time formula has no finite zero."]);
ask("A gate before the limit","A 2 kg cart under ~F=-kv~ enters at 10 m/s. Its speed after 4 m is 2 m/s. Find k in kg/s.",
  b,start(0,0,0),4,"Use the slope of velocity against distance.",
  "The velocity drops by 8 m/s over 4 m, so ~k/m=2~.",
  "Thus ~k=2(2)=4~ kg/s.");
ask("A relocated gate","A 2 kg trolley starts at 10 m/s and is observed at 6 m/s after 8 m under ~F=-kv~. Determine k in kg/s.",
  b,start(8,1,1),1,"Use ~k=m(u-w)/X~.",
  "The measured speed drop is 4 m/s.",
  "This gives ~k=2(4)/8=1~ kg/s.");
ask("Check an elapsed time","A 2 kg cart starts at 10 m/s with ~F=-v~. Its speed reaches 6 m/s at ~q\\ln(5/3)~ s. Give q.",
  b,start(8,1,1),2,"Use the exponential law in time.",
  "The speed equation is ~6=10e^{-t/2}~.",
  "Thus ~t=2\\ln(5/3)~ s and ~q=2~.");
ask("A second gate","A 2 kg cart starts at 10 m/s. Under linear resistance alone it reaches 8 m at 2 m/s. Predict its speed at the earlier 5 m gate, in m/s.",
  b,start(12,0,1),5,"Find the spatial speed gradient.",
  "The gradient is ~(2-10)/8=-1~.",
  "At 5 m the speed is ~10-5=5~ m/s.");
ask("Reject a reading","A cart is launched at 10 m/s under strictly positive linear drag. Which measured speed at a positive distance in finite time could fit this model?",
  b,start(16,0,0),"7 m/s","Check both endpoints of the admissible range.",
  "Speed decreases strictly but remains positive at finite times.",
  "Only 7 m/s lies strictly between 0 and 10 m/s.",["10 m/s","0 m/s","7 m/s"]);

section("Compare speed, velocity and position",undefined,11,[11,12,14,15],
  "On a closed time interval, inspect endpoints and points where acceleration vanishes. Compare absolute velocities for maximum speed. A zero of velocity is a candidate for a turning point of position. Check the signs on both sides, since touching zero alone does not prove reversal. Split travel at every reversal.",
  ["The fastest instant is on the return","For ~v=(t+1)(3-t)~ on ~0\\le t\\le4~, acceleration is ~2-2t~. The velocity at 1 s is 4 m/s, its greatest positive value. At 0 and 4 s the velocities are 3 and −5 m/s. The greatest speed is 5 m/s at the endpoint. Position is largest at 3 s, where velocity changes from positive to negative."]);
ask("Locate three events","For ~v=(t+1)(3-t)~ on ~0\\le t\\le4~, give the time of greatest velocity and the first turning time in seconds, in order.",
  c,start(0,0,0),[1,3],"Solve two different equations.",
  "Acceleration ~2-2t~ changes from positive to negative at 1 s.",
  "Velocity changes from positive to negative at 3 s. These give the two requested times.","ordered");
ask("Maximum speed on the interval","A tracer has ~v=(t+1)(3-t)~ m/s from 0 to 4 s. Give its maximum speed in m/s.",
  c,start(4,0,0),5,"Compare the absolute values at 0, 1 and 4 s.",
  "At those times the velocities are 3, 4 and −5 m/s. The intervening zero gives speed zero.",
  "The largest magnitude is 5 m/s.");
ask("A shorter observation","A cart has ~v=(t+1)(5-t)~ for ~0\\le t\\le6~. Give the time in s and value in m/s of the greatest speed.",
  c,start(8,1,0),[2,9],"Compare the stationary velocity with both endpoint velocities.",
  "Acceleration ~4-2t~ vanishes at 2 s. The velocities at 0, 2 and 6 s are 5, 9 and −7 m/s.",
  "The greatest magnitude is 9 m/s at 2 s.","ordered");
ask("Extend the recording","The law ~v=(t+1)(5-t)~ is now recorded until 7 s, starting at zero time. What is the greatest speed in m/s?",
  c,start(16,1,1),16,"Recheck the new right endpoint.",
  "The interior maximum of velocity remains 9 m/s and the initial speed is 5 m/s.",
  "The final velocity is ~8(-2)=-16~ m/s, so the largest speed is 16 m/s.");
ask("Distance after the turn","Find the total distance in m over 4 s if ~v=(t+1)(3-t)~ m/s from time zero.",
  c,start(16,0,0),"34/3","Split the integral at the positive zero.",
  "From the origin ~x=3t+t^2-t^3/3~, with ~x(3)=9~ and ~x(4)=20/3~.",
  "Travel is ~9+(9-20/3)=34/3~ m.");

section("Recover the threshold for reversal",undefined,10,[16,17,19],
  "A 2 kg body starts at velocity ~u>0~ under a prescribed leftward force ~-2Ae^{-t}~ with ~A>0~. Its velocity is ~v=u-A(1-e^{-t})~. A finite reversal occurs exactly when ~A>u~. The first zero then satisfies ~t=\\ln[A/(A-u)]~. At equality the velocity approaches zero while staying positive. The force keeps pointing left after reversal.",
  ["A threshold measured in momentum","With ~u=3~ and ~A=4~, the initial momentum is 6 N s and total available leftward impulse has magnitude 8 N s. The first zero occurs at ~t=\\ln4~ s. The displacement is ~x=-t+4(1-e^{-t})~, so the greatest position from the origin is ~3-\\ln4~ m. If u were 4 m/s there would be no finite turn."]);
ask("Impulse capacity","A 2 kg cart moves at 3 m/s under ~F=-8e^{-t}~ N from time zero. Give the limiting velocity in m/s.",
  d,start(0,0,0),-1,"Integrate the signed force over positive time.",
  "The total impulse tends to −8 N s, giving velocity change −4 m/s.",
  "The limiting velocity is ~3-4=-1~ m/s.");
ask("First reversal time","Under ~2\\,dv/dt=-8e^{-t}~ with ~v(0)=3~, the cart first reverses at ~q\\ln2~ s. Find q.",
  d,start(4,0,0),2,"Solve the velocity equation at zero.",
  "Velocity is ~-1+4e^{-t}~, strictly decreasing.",
  "The first zero is ~\\ln4=2\\ln2~ s, hence ~q=2~.");
ask("Exactly enough impulse?","A 2 kg cart begins at 4 m/s and experiences force ~-8e^{-t}~ N. How many times does its velocity equal zero at finite positive times?",
  d,start(8,1,0),0,"Examine the equality case of the impulse bound.",
  "The velocity simplifies to ~4e^{-t}~ m/s.",
  "It stays positive for every finite time. There are zero such times.");
ask("Reconstruct an initial pull","A 2 kg cart starts at 4 m/s under ~F=-Ce^{-t}~ N. Its first reversal is at ~\\ln3~ s. Find C.",
  d,start(12,1,1),12,"Match the impulse to the initial momentum.",
  "The impulse magnitude at reversal is ~C(1-1/3)=8~.",
  "Thus ~C=8(3/2)=12~.");
ask("A strict bound","A 2 kg cart starts at 4 m/s under ~F=-Ce^{-t}~ N with ~C>0~. Which condition is necessary and sufficient for reversal in finite time?",
  d,start(16,1,1),"~C>8~","Compare impulse capacity with momentum, including equality.",
  "The initial momentum is 8 N s. At every finite instant the impulse magnitude is strictly less than C.",
  "The impulse reaches 8 at a finite time precisely when ~C>8~.",["~C\\ge8~","~C>8~","~C>4~"]);

section("Prove a boundary is never reached",undefined,12,[21,22,24,26],
  "A cart starts at the origin with ~v=u/(1+bt)^2~ where ~u,b>0~. Integration gives ~x=ut/(1+bt)~. A position reading X at positive time T determines ~b=u/X-1/T~. For a positive b the measured displacement must satisfy ~0<X<uT~. Let ~L=u/b~. The exact gap ~L-x=L/(1+bt)>0~ proves non-attainment at every finite time.",
  ["Infer both constants from two readings","Suppose ~x(1)=4~ m and ~x(3)=6~ m. The position formula gives ~u=4(1+b)=2(1+3b)~, so ~b=1~ and ~u=8~. The limiting position is 8 m. The distance still to cover at time t is ~8/(1+t)~ m, strictly positive. To get strictly within 1 m requires ~t>7~ s."]);
ask("Recover a decay parameter","A cart starts at the origin at 6 m/s and has ~v=6/(1+bt)^2~. Its position at 1 s is 3 m. Find b.",
  e,start(0,0,0),1,"Integrate and substitute the reading.",
  "The equation is ~3=6/(1+b)~.",
  "Hence ~1+b=2~, giving ~b=1~.");
ask("A later reading","A cart starts at the origin with ~v=6/(1+bt)^2~. It reaches 6 m at 2 s. Give b and the limiting position in m.",
  e,start(8,0,1),["1/2",12],"Use the finite measurement before taking a limit.",
  "The equation ~6=12/(1+2b)~ gives ~b=1/2~.",
  "Thus ~L=6/(1/2)=12~ m.","ordered");
ask("Read the gap at half a second","Starting at the origin, a marker moves with ~v=12/(1+2t)^2~. How many metres remain to its limiting position at ~t=1/2~ s?",
  e,start(8,1,0),3,"First identify the limiting position.",
  "The limiting position is ~12/2=6~ m.",
  "The gap is ~6/(1+2t)=6/2=3~ m.");
ask("Reach a tolerance","A marker has position ~12t/(1+t)~ m. Give the first time in s when its distance from its limiting position is at most 1 m.",
  e,start(12,1,1),11,"Include equality in the gap test.",
  "The gap is ~12/(1+t)~. For ~t\\ge0~, the inequality is ~12\\le1+t~.",
  "Hence the first qualifying time is 11 s.");
ask("Choose a proof","For ~x=6t/(1+t)~ and ~t\\ge0~, which fact proves the position never reaches 6 m at finite time?",
  e,start(16,0,0),"~6-x=6/(1+t)>0~","A limit alone does not exclude equality earlier.",
  "Direct subtraction gives ~6-x=6/(1+t)~.",
  "The denominator is finite and positive at each finite time, so the gap is strictly positive.",["~6-x=6/(1+t)>0~","A plotted curve looks almost flat","The limiting velocity is zero"]);
ask("Determine both parameters","A cart follows ~x=ut/(1+bt)~ with positive constants. Positions at 1 and 3 s are 6 and 9 m respectively. Find u and b in order.",
  e,start(4,1,1),[12,1],"Express u from both measurements.",
  "The two relations are ~u=6(1+b)~ and ~u=3(1+3b)~.",
  "Equating gives ~3=3b~, so ~b=1~ and ~u=12~.","ordered");
ask("A physically possible reading","With ~u=6~, ~b>0~ and ~x=ut/(1+bt)~, which position in metres at 2 s is possible?",
  e,start(8,0,1),"9","The average speed must be below the starting speed.",
  "At 2 s the position must lie strictly between 0 and 12 m.",
  "The reading 9 gives ~b=6/9-1/2=1/6>0~. The other readings fail.",["12","9","14"]);

section("Exit check",undefined,7,[28,29,30],
  "Count independent measurements, check signs and dimensions and substitute back into the motion law. State the observation interval before comparing speeds. Use strict inequalities whenever a boundary can only be approached.",
  ["A parameter with no physical fit","A cart moves initially at 6 m/s under ~v=6/(1+bt)^2~ with ~b>0~. A reading of 13 m at 2 s would imply ~b=6/13-1/2=-1/26~. This contradicts the assumed positive parameter. Check the data or change the model before predicting a limit."]);
ask("Exit · recover a mass","Linear resistance has coefficient 4 kg/s. A cart slows from 10 to 2 m/s over 4 m. Find its mass in kg.",
  b,start(8,0,0),2,"Rearrange the spatial speed gradient.",
  "The speed drop is ~kX/m~, so ~8=4(4)/m~.",
  "Thus ~m=16/8=2~ kg.");
ask("Exit · distinguish the extrema","For ~v=(t+1)(5-t)~ from 0 to 6 s, give the time of maximum position and the time of maximum velocity in s, in order.",
  c,start(16,1,0),[5,2],"Check where velocity and acceleration change sign.",
  "Position rises until the velocity changes from positive to negative at 5 s.",
  "Acceleration is ~4-2t~, so velocity is largest at 2 s.","ordered");
ask("Exit · approach a point","A marker starts at zero and has ~v=6/(1+t/2)^2~ m/s. Find its limiting position and the remaining gap after 6 s, in m.",
  e,start(16,0,1),[12,3],"Express the gap as a fraction of the limit.",
  "The position tends to ~6/(1/2)=12~ m.",
  "The remaining gap at 6 s is ~12/(1+3)=3~ m.","ordered");

export const fmInverseMotionDeck=assemble(advancedLessons.find(l=>l.id==="fmInverseMotion")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two accurate sensors still leave a force law undetermined?",
  objective:"Recover a motion law from independent measurements and test its predictions on a physical interval.",
  success:"I can fit parameters, separate maximum speed from a turn and prove that a limiting position stays out of reach.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 2 kg cart starts from the origin at 2 m/s under force A − Bt newtons. At 2 s its position is 8 m and velocity is 4 m/s. Determine A and B. Find the first turn and the greatest speed over the first 5 s. Find the total distance over that interval, showing the split at the turn.",
  examples,notes:[
    ["Data","Check that the measurements supply independent equations."],
    ["Gate","On a positive linear-drag coast, velocity falls linearly with position."],
    ["Speed","Compare magnitudes at both endpoints and stationary velocities."],
    ["Turning","Verify a change in the sign of velocity."],
    ["Limit","Prove the remaining gap is positive for every finite time."]
  ]
});
