import {advancedLessons} from "./public-advanced-lessons";
import type {FMTimeForcesModel} from "./public-fm-time-dependent-forces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMTimeForcesModel>();
const a="fmTimeForcesPolynomial",b="fmTimeForcesFade",c="fmTimeForcesCycle",d="fmTimeForcesTail",e="fmTimeForcesProduct";
const start=(...v:number[])=>[...v,0];

section("Integrate twice with two initial values",undefined,10,[1,2,4],
  "Take right as positive and use SI units. The signed resultant F varies with time. For mass m, ~v(t)=u+\\tfrac1m\\int_0^t F(s)\\,ds~. A second integration gives ~x(t)=x_0+\\int_0^t v(s)\\,ds~. The constants come from different readings. At a possible event use the appropriate function and check its sign on either side.",
  ["A trolley returns to its original speed","A 2 kg trolley at ~x=3~ m starts at 1 m/s with ~F=12t-6t^2~ N. Then ~a=6t-3t^2~, ~v=1+3t^2-t^3~ and ~x=3+t+t^3-t^4/4~. At 3 s velocity is again 1 m/s. The position is ~3+3+27-81/4=12.75~ m. Equal velocities have not implied equal positions."]);
ask("Pick the missing constant","A 2 kg trolley starts at 1 m/s and has resultant ~12t-6t^2~. Which velocity satisfies both the force law and the initial condition?",
  a,start(0,0,0),"~1+3t^2-t^3~","Divide by the mass before integrating.",
  "Acceleration is ~6t-3t^2~, whose integral is ~3t^2-t^3+C~.",
  "Initial velocity requires ~C=1~.",["~1+3t^2-t^3~","~1+6t^2-2t^3~","~3t^2-t^3~"]);
ask("Force and velocity","A 2 kg cart starts at 1 m/s and experiences ~F=12t-6t^2~. Give the force in N and velocity in m/s at 1 s.",
  a,start(4,0,0),[6,3],"Evaluate F but integrate acceleration.",
  "Substitution gives ~F(1)=12-6=6~ N.",
  "The change in velocity is ~[3t^2-t^3]_0^1=2~, giving 3 m/s.","ordered");
ask("Maximum signed velocity","A 2 kg trolley starts at 1 m/s with signed force ~12t-6t^2~. Give the time in s and value in m/s of its greatest velocity over the first 4 s.",
  a,start(8,0,0),[2,5],"The force changes sign at a positive root.",
  "The force is positive before 2 s and negative after it.",
  "The maximum is ~v(2)=1+12-8=5~ m/s at 2 s.","ordered");
ask("A first reversal","A 2 kg trolley starts at −2 m/s and has resultant ~12t-6t^2~. Find the first positive time in s when it reverses.",
  a,start(12,1,0),1,"Find a zero of velocity during its first increasing interval.",
  "Integration gives ~v=-2+3t^2-t^3~. At 1 s this is zero.",
  "Acceleration is positive throughout ~0<t<2~, so this is the first sign change.");
ask("A second integration","A 2 kg cart starts at position 3 m with velocity 1 m/s and resultant ~12t-6t^2~. Give its position in m and velocity in m/s at 4 s.",
  a,start(16,0,0),[7,-15],"Keep the initial position in the second integral.",
  "Integration gives ~v=1+3t^2-t^3~, so ~v(4)=1+48-64=-15~.",
  "Position is ~3+t+t^3-t^4/4~, giving ~x(4)=7~ m.","ordered");

section("Find a first event under a fading force",undefined,10,[6,7,9,10],
  "For ~F=Ae^{-bt}~ with positive constants, the impulse from zero is ~A(1-e^{-bt})/b~. The total available impulse tends to ~A/b~. A particle initially moving left reverses in finite time only if this limiting impulse exceeds the magnitude of its initial momentum. Keep the sign of velocity when computing position.",
  ["A reversal before one second","A 2 kg particle starts at −2 m/s with ~F=12e^{-t}~. Integration gives ~v=-2+6(1-e^{-t})=4-6e^{-t}~. It reaches zero at ~t=\\ln(3/2)~. Acceleration is always positive, so this is the unique reversal. Starting at zero gives ~x=4t+6(e^{-t}-1)~, hence the leftmost coordinate is ~4\\ln(3/2)-2~ m."]);
ask("Initial rate of change","A 2 kg mass is pushed by ~12e^{-t}~ N. Find its initial acceleration in metres per second squared.",
  b,start(0,0,0),6,"Evaluate the exponential at zero.",
  "The initial force is ~12e^0=12~ N.",
  "Acceleration is ~12/2=6~.");
ask("Impulse at a logarithmic time","Find the impulse in N s of ~12e^{-t}~ N between zero and ~\\ln2~ s.",
  b,start(4,0,0),6,"Use the antiderivative with a negative sign.",
  "The impulse is ~[-12e^{-t}]_0^{\\ln2}=12(1-e^{-\\ln2})~.",
  "Since ~e^{-\\ln2}=1/2~, the result is 6 N s.");
ask("Velocity from an impulse","A 3 kg particle begins at −1 m/s and has resultant ~12e^{-t}~ N. Find its velocity at ~t=\\ln2~ in m/s.",
  b,start(8,1,1),1,"Add impulse to the original momentum.",
  "Initial momentum is −3 kg m/s and impulse to this time is 6 N s.",
  "Final velocity is ~(-3+6)/3=1~ m/s.");
ask("Solve for the first zero","A 3 kg cart starts at −2 m/s with force ~12e^{-t}~. Write its first stopping time as ~\\ln q~ seconds. Find q.",
  b,start(10,0,1),2,"Set the integrated velocity to zero.",
  "Velocity is ~-2+4(1-e^{-t})=2-4e^{-t}~.",
  "This vanishes at ~e^{-t}=1/2~, so ~t=\\ln2~ and ~q=2~. Positive acceleration confirms a reversal.");
ask("Infer the initial velocity","A 2 kg body subjected to ~12e^{-t}~ N first stops at ~t=\\ln3~ s. Find the signed initial velocity in m/s.",
  b,start(16,0,0),-4,"Work backwards from zero final momentum.",
  "The impulse is ~12(1-1/3)=8~ N s.",
  "Initial momentum was −8 kg m/s, giving ~u=-4~ m/s.");

section("A periodic drive",undefined,11,[11,12,14,15],
  "Work in radians. For ~F=A\\cos(bt)~, velocity changes by ~A\\sin(bt)/(mb)~ from time zero. Displacement includes the term ~A(1-\\cos(bt))/(mb^2)~. Initial velocity also contributes ~ut~. Over one force cycle the impulse is zero, while a nonzero initial velocity can carry the particle away from its starting point.",
  ["Follow the motion through half a cycle","A 2 kg puck starts at rest at zero under ~6\\cos t~ N. Then ~v=3\\sin t~ and ~x=3(1-\\cos t)~. At ~t=\\pi/2~ the velocity is 3 m/s and the force is zero. At ~t=\\pi~ its position is 6 m and the velocity changes from positive to negative. The first reversal is there."]);
ask("Integrate the oscillating force","A 2 kg puck starts from rest under ~F=6\\cos t~ N. What is its velocity in m/s at ~t=\\pi/2~?",
  c,start(0,0,0),3,"Integrate cosine in radians.",
  "The acceleration is ~3\\cos t~, so ~v=3\\sin t~.",
  "Substitution gives ~v=3~ m/s.");
ask("A faster cycle","A 2 kg body starts at rest with resultant ~6\\cos(2t)~ N. Find the maximum speed in m/s.",
  c,start(4,1,0),"3/2","Account for the inner derivative.",
  "Integration gives ~v=(3/2)\\sin(2t)~.",
  "The largest magnitude of sine is 1, so maximum speed is 1.5 m/s.");
ask("First return to rest","A 3 kg body at rest at the origin has resultant ~6\\cos(2t)~. Give its position in m when it first returns to rest.",
  c,start(8,1,1),1,"Find the first positive zero of the integrated velocity.",
  "We have ~v=\\sin(2t)~, so the first stop is at ~t=\\pi/2~.",
  "Position is ~(1-\\cos(2t))/2~, giving 1 m.");
ask("Travel through a full period","A 3 kg particle starts from rest at zero under ~6\\cos t~ N. Give displacement and total distance in m by ~t=2\\pi~.",
  c,start(12,0,1),[0,8],"The velocity changes sign after half a period.",
  "Position is ~2(1-\\cos t)~, so the coordinates at 0, ~\\pi~ and ~2\\pi~ are 0, 4 and 0.",
  "The displacement is zero but distance is ~4+4=8~ m.","ordered");
ask("Add a starting velocity","A particle of mass 2 kg starts with velocity 2 m/s under ~6\\cos t~ N. Write its signed displacement after one full cycle as ~q\\pi~ m. Find q.",
  c,start(16,0,0),4,"The initial velocity contributes a linear term.",
  "The displacement is ~2t+3(1-\\cos t)~.",
  "At ~t=2\\pi~ the cosine term vanishes, leaving ~4\\pi~ m. Thus ~q=4~.");

section("Compare rational force laws",undefined,10,[16,17,19],
  "For positive t, compare ~A/(1+t)~ and ~A/(1+t)^2~. Both forces tend to zero. The first gives impulse ~A\\ln(1+t)~, which has no finite upper bound. The second gives ~At/(1+t)~, bounded by A. To obtain position from the first velocity use integration by parts on the logarithm.",
  ["Same start, different predictions","A 2 kg cart starts at rest. With ~F=12/(1+t)~ its velocity is ~6\\ln(1+t)~, and displacement is ~6[(1+t)\\ln(1+t)-t]~. With ~F=12/(1+t)^2~ the velocity is ~6t/(1+t)~ and displacement is ~6[t-\\ln(1+t)]~. At 1 s the speeds are ~6\\ln2~ and 3 m/s."]);
ask("Which limit exists?","A particle at rest is subjected to a positive force for all ~t\\ge0~. Which force gives a finite limiting velocity?",
  d,start(0,0,0),"~12/(1+t)^2~","Consider the total impulse, not just the value of force at late times.",
  "The first two integrals grow as a logarithm and a square root respectively.",
  "Only the third has bounded impulse, ~12t/(1+t)~.",["~12/(1+t)~","~12/\\sqrt{1+t}~","~12/(1+t)^2~"]);
ask("A logarithmic reading","A 2 kg cart starts at rest and experiences ~12/(1+t)~ N. Its velocity at 3 s is ~q\\ln2~ m/s. Find q.",
  d,start(4,0,0),12,"Simplify ~\\ln4~.",
  "Integration gives ~v=6\\ln(1+t)~.",
  "At 3 s, ~6\\ln4=12\\ln2~, so ~q=12~.");
ask("A falling reciprocal square","A 3 kg particle starts at rest under ~12/(1+t)^2~ N. Find the velocity after 3 s in m/s.",
  d,start(8,1,1),3,"Integrate the inverse square before substituting.",
  "Velocity is ~4[1-1/(1+t)]~.",
  "At 3 s it is ~4(1-1/4)=3~ m/s.");
ask("Read the integration constant","The displacement from rest under ~12/(1+t)^2~ N for a 2 kg body is written ~At+B\\ln(1+t)~. Give A and B.",
  d,start(12,1,0),[6,-6],"Write velocity as a constant minus a reciprocal.",
  "We have ~v=6-6/(1+t)~. Integrating gives ~6t-6\\ln(1+t)+C~.",
  "Displacement starts at zero, so ~C=0~ and the coefficients are 6 and −6.","ordered");
ask("Identify a parameter","A 3 kg cart starts at rest with force ~A/(1+t)^2~. Its velocity at 4 s is 3.2 m/s. Find A.",
  d,start(16,1,1),12,"Express the measured momentum as impulse.",
  "The impulse is ~A(1-1/5)=4A/5~.",
  "Equating it to ~3(3.2)=9.6~ gives ~A=12~.");

section("A force with a delayed peak",undefined,12,[21,22,24,26],
  "For ~F=At e^{-t}~, integration by parts gives ~\\int_0^t s e^{-s}\\,ds=1-(t+1)e^{-t}~. Differentiate the product to check the result. Separate a maximum of force from a maximum of velocity. A decreasing positive force still increases signed velocity.",
  ["Check two integrations","A 2 kg body starts at 1 m/s from zero under ~12te^{-t}~ N. Then ~v=7-6(t+1)e^{-t}~. Since the derivative of ~-(t+2)e^{-t}~ is ~(t+1)e^{-t}~, the position is ~x=7t+6(t+2)e^{-t}-12~. Both starting conditions hold. Force peaks at 1 s but remains positive afterwards."]);
ask("Find the peak force time","At what time in s does ~F=12te^{-t}~ reach its maximum for ~t\\ge0~?",
  e,start(0,0,0),1,"Differentiate the product.",
  "The derivative is ~12(1-t)e^{-t}~. The exponential is positive.",
  "The derivative changes from positive to negative at 1 s, giving the maximum.");
ask("Check a proposed impulse","Which expression gives the impulse of ~12te^{-t}~ from zero to t?",
  e,start(4,0,0),"~12[1-(t+1)e^{-t}]~","Check both the derivative and the value at zero.",
  "Differentiating ~-(t+1)e^{-t}~ gives ~te^{-t}~. The lower-limit term adds 1.",
  "Multiplication by 12 gives ~12[1-(t+1)e^{-t}]~.",["~12te^{-t}~","~12[1-(t+1)e^{-t}]~","~12[1+(t-1)e^{-t}]~"]);
ask("Recover the coefficients","A 2 kg mass starts with velocity 1 m/s under ~12te^{-t}~. Its velocity is ~A+B(t+1)e^{-t}~. Give A and B.",
  e,start(6,0,0),[7,-6],"Add the initial velocity after dividing impulse by mass.",
  "The change in velocity is ~6[1-(t+1)e^{-t}]~.",
  "Adding 1 gives ~v=7-6(t+1)e^{-t}~, so the coefficients are 7 and −6.","ordered");
ask("Predict the limiting velocity","A 3 kg particle starts at −1 m/s under force ~12te^{-t}~. Find the limiting signed velocity in m/s.",
  e,start(8,1,1),3,"The exponential term dominates any fixed power of t as it decays.",
  "Total impulse tends to 12 N s, so the velocity change tends to 4 m/s.",
  "The limiting value is ~-1+4=3~ m/s.");
ask("Fix a position constant","For a 2 kg mass an integration yields ~x=7t+6(t+2)e^{-t}+C~. Its initial coordinate is 5 m. Find C.",
  e,start(10,0,0),-7,"Substitute zero before deciding the constant.",
  "At zero the product term is ~6(2)=12~ m.",
  "Therefore ~5=12+C~, so ~C=-7~.");
ask("Count the reversals","A particle starts at −1 m/s with velocity ~v=3-4(t+1)e^{-t}~. How many reversals occur for ~t>0~?",
  e,start(12,1,1),1,"Compare the endpoint signs and the derivative.",
  "The velocity rises from −1 towards 3 with ~dv/dt=4te^{-t}>0~ for positive time.",
  "Continuity gives one crossing of zero and strict increase rules out a second.");
ask("Recover the pulse scale","A 3 kg mass starts at 1 m/s under ~Ate^{-t}~ and approaches 5 m/s. Find A.",
  e,start(16,0,1),12,"Use the total impulse of the pulse.",
  "Since the integral of ~te^{-t}~ from zero to infinity is 1, total impulse is A.",
  "The momentum gain is ~3(5-1)=12~ N s, so ~A=12~.");

section("Exit check",undefined,7,[28,29,30],
  "Check each integrated expression by comparing dimensions, differentiating and substituting the initial conditions. Ask which event is requested. A zero force, zero velocity and return to a coordinate usually occur at different times.",
  ["Check an event against the time window","A 1 kg mass begins at zero with velocity −3 m/s under ~F=2t~ N. Then ~v=t^2-3~ and ~x=t^3/3-3t~. Its first rest is at ~\\sqrt3~ s and first return to zero at 3 s. On a two-second recording only the rest event is visible."]);
ask("Exit · position at peak velocity","A 2 kg particle starts at 3 m with velocity 1 m/s under ~12t-6t^2~ N. Find its position in m at the first positive time of zero force.",
  a,start(8,0,0),9,"Find the force zero before evaluating the position.",
  "The positive force zero is 2 s and integration gives ~x=3+t+t^3-t^4/4~.",
  "Substitution gives ~3+2+8-4=9~ m.");
ask("Exit · infer a force scale","A 3 kg body starts at −1 m/s under ~Ae^{-t}~ N and reaches 1 m/s at ~t=\\ln2~ s. Determine A.",
  b,start(8,1,1),12,"Use the change in momentum.",
  "The impulse equals ~A(1-1/2)=A/2~.",
  "The momentum change is ~3(1+1)=6~, hence ~A=12~.");
ask("Exit · a full cycle","A 2 kg puck starts from rest at zero under ~6\\cos(2t)~. Give its velocity in m/s and position in m at ~t=\\pi~.",
  c,start(16,1,0),[0,0],"Use both starting conditions.",
  "The velocity is ~1.5\\sin(2t)~ and position is ~0.75(1-\\cos(2t))~.",
  "At ~t=\\pi~ both return to zero.","ordered");

export const fmTimeForcesDeck=assemble(advancedLessons.find(l=>l.id==="fmTimeForces")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a drive get weaker at every instant and still give an unbounded increase in velocity?",
  objective:"Recover motion from a changing force and distinguish the first stop from a maximum of signed velocity.",
  success:"I can integrate twice, fix both constants, and use impulse or differentiation to check my answer.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 2 kg cart starts at x = 5 m with velocity −1 m/s and force 8/(1 + t)² N. Find its velocity and position functions. Find the first reversal time and the exact position there. Show that the total available impulse is finite and decide whether a return to x = 5 m must eventually occur.",
  examples,notes:[
    ["Resultant","Include all signed forces before dividing by mass."],
    ["Velocity","Add impulse divided by mass to the initial velocity."],
    ["Position","A second integration needs the starting coordinate."],
    ["Cycle","Compare the sign of force with the sign of velocity."],
    ["Limit","Check the accumulated impulse over the whole interval."]
  ]
});
