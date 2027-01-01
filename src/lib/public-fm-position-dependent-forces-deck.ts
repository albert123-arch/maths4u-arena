import {advancedLessons} from "./public-advanced-lessons";
import type {FMPositionForcesModel} from "./public-fm-position-dependent-forces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMPositionForcesModel>();
const a="fmPositionForcesDrive",b="fmPositionForcesInverse",c="fmPositionForcesDecay",d="fmPositionForcesSpring",e="fmPositionForcesBarrier";
const start=(...v:number[])=>[...v,0];

section("Replace time by position",undefined,10,[1,2,4],
  "Take right as positive and use SI units. If the resultant F depends on position, the chain rule gives ~m v\\,dv/dx=F(x)~ on a moving branch. Integrate from the launch point b to a trial coordinate x. Then ~\\tfrac12m(v^2-u^2)=\\int_b^x F(s)\\,ds~. This signed area is the work done by the resultant.",
  ["A drive that changes sign","A 2 kg particle starts at zero moving right at 2 m/s under ~F=8-2x~ N. Integrating gives ~v^2=4+8x-x^2=20-(x-4)^2~. The fastest point is at 4 m, where force changes sign. The first turn to the right is at ~4+\\sqrt{20}~ m. The negative root is behind the launch point."]);
ask("Choose the signed area","A sensor plots resultant force in N against coordinate in m. Which quantity is represented by the signed area between two positions along a motion?",
  a,start(0,0,0),"Change of kinetic energy","Multiply the axis units.",
  "A newton metre is a joule. The integral of the resultant along the displacement is net work.",
  "By the work–energy relation this equals the change in kinetic energy.",["Impulse","Change of momentum","Change of kinetic energy"]);
ask("Integrate the drive","A particle moves from 0 to 3 m under ~F=8-2x~ N. Find the work done in J.",
  a,start(4,0,0),15,"Integrate in x.",
  "The work is ~[8x-x^2]_0^3~.",
  "This gives ~24-9=15~ J.");
ask("Add the initial energy","A 2 kg particle starts at zero at 2 m/s under ~F=8-2x~ N. Find its squared speed in SI units at 3 m.",
  a,start(6,0,0),19,"Include the initial kinetic energy.",
  "Initially K is 4 J. Work to 3 m is ~8(3)-3^2=15~ J.",
  "The final energy is 19 J. Since ~m=2~, the squared speed is 19.");
ask("Locate the fastest point","A 2 kg cart starts at zero moving right at 4 m/s, subject to ~F=8-4x~ N. Give the position in m and squared speed at its first speed maximum.",
  a,start(8,1,1),[2,24],"Check where force changes from driving to opposing.",
  "The resultant vanishes at 2 m. Work to that point is ~8(2)-2(2)^2=8~ J.",
  "Squared speed rises from 16 to 24. Beyond 2 m the negative force reduces it.","ordered");
ask("Infer a starting speed","A 2 kg cart moves right from zero under ~F=8-4x~ N. Its squared speed at 3 m is 10. Find its initial speed in m/s.",
  a,start(12,0,1),2,"Subtract the work to recover initial kinetic energy.",
  "The work is ~24-18=6~ J. Initial kinetic energy is ~10-6=4~ J.",
  "Taking the positive speed gives 2 m/s.");

section("An inverse-square attraction",undefined,10,[6,7,9,10],
  "Restrict the coordinate to ~x>0~. Under ~F=-A/x^2~ with ~A>0~, work from b to x is ~A(1/x-1/b)~. The energy needed to move out arbitrarily far is finite, ~A/b~. Compare the starting kinetic energy with this amount before accepting a finite turning point.",
  ["Escape or turn?","A 2 kg body starts at 2 m with outward speed 2 m/s under ~F=-16/x^2~. Its kinetic energy becomes ~4+16(1/x-1/2)=16/x-4~. The first zero is at 4 m. With starting speed 3 m/s the corresponding expression is ~1+16/x~, which stays positive and tends to 1 J."]);
ask("Check the antiderivative sign","Which function has derivative ~-16/x^2~ on the positive axis?",
  b,start(0,0,0),"~16/x~","Differentiate a negative power.",
  "Since ~d(x^{-1})/dx=-x^{-2}~, a positive coefficient gives a negative derivative.",
  "An antiderivative is ~16/x~.",["~-16/x~","~16/x~","~16\\ln x~"]);
ask("Work away from the centre","A particle moves from 2 to 4 m under ~F=-16/x^2~ N. Find the work in J.",
  b,start(4,0,0),-4,"Both integration limits are positive.",
  "The work is ~[16/x]_2^4=4-8~.",
  "The result is −4 J. The force opposes the outward displacement.");
ask("Find the finite turn","A 2 kg mass at 2 m has outward speed 3 m/s and resultant ~-24/x^2~. Find its first turning coordinate in m.",
  b,start(8,1,1),8,"At a turn all initial kinetic energy has been removed.",
  "The kinetic energy is ~9+24(1/x-1/2)=24/x-3~.",
  "It decreases to zero at 8 m. The negative force there causes reversal.");
ask("Residual speed far away","A 2 kg body is projected outwards at 3 m/s from 2 m under ~F=-16/x^2~. Find its limiting speed in m/s as x grows.",
  b,start(12,1,0),1,"Find the limiting kinetic energy.",
  "From ~v^2=9+16(1/x-1/2)~, the squared speed tends to 1.",
  "The body travels outwards throughout, so the limiting speed is 1 m/s.");
ask("Critical launch condition","A 2 kg body moves away from the centre from position 2 m under ~F=-24/x^2~. Give the least initial squared speed allowing it to move arbitrarily far.",
  b,start(16,0,1),12,"At the threshold the limiting kinetic energy is zero.",
  "The greatest possible energy removal is ~24/2=12~ J.",
  "Thus the initial squared speed must be at least 12. At equality the remaining energy is ~24/x~ J at every finite positive x.");

section("Exponential force fields",undefined,11,[11,12,14,15],
  "A force ~F=Ae^{-bx}~ gives work ~A(1-e^{-bx})/b~ from 0 to x when ~b>0~. For a driving force this approaches a finite energy gain. For an opposing force the finite work budget can produce three outcomes, a finite turn, approach to zero speed or a positive residual speed.",
  ["A finite barrier","A 2 kg particle at the origin starts at 2 m/s under ~F=-8e^{-x}~. Its kinetic energy is ~4-8(1-e^{-x})=8e^{-x}-4~. Solving for zero gives ~x=\\ln2~. The force there is −4 N and acceleration is −2 metres per second squared. The particle cannot reach 1 m on this outward journey."]);
ask("Fading positive work","Find the work in J from 0 to ~\\ln2~ m by a force ~8e^{-x}~ N.",
  c,start(0,0,0),4,"Include the lower limit.",
  "Work is ~[-8e^{-x}]_0^{\\ln2}~.",
  "This equals ~8(1-1/2)=4~ J.");
ask("Compare decay scales","For a force ~8e^{-2x}~ N, find the limiting work in J as a body travels from zero to arbitrarily large positive x.",
  c,start(4,0,1),4,"Retain the factor from the exponent.",
  "The work to x is ~4(1-e^{-2x})~.",
  "The exponential tends to zero, leaving 4 J.");
ask("A logarithmic turning point","A 2 kg mass starts at 2 m/s at zero under ~F=-8e^{-x}~. Its first turn has coordinate ~\\ln q~. Find q.",
  c,start(8,1,0),2,"Set the kinetic energy to zero.",
  "Integrating gives ~K=4-8(1-e^{-x})~.",
  "The first zero requires ~e^{-x}=1/2~, so ~q=2~.");
ask("A limiting stop","A 2 kg body launches at 2 m/s from zero against ~8e^{-2x}~ N. How many finite outward positions have zero speed?",
  c,start(12,1,1),0,"Simplify the expression for remaining energy.",
  "The kinetic energy is ~4-4(1-e^{-2x})=4e^{-2x}~.",
  "This is positive for every finite x. Speed approaches zero without a finite turn.");
ask("A disappearing speed","A 2 kg mass starts at zero with speed 2 m/s under ~F=-8e^{-2x}~. Find its outward speed in m/s at ~x=\\ln4~ m.",
  c,start(16,1,1),"1/2","The squared speed is ~4e^{-2x}~.",
  "Taking the positive root gives ~v=2e^{-x}~.",
  "Thus at ~\\ln4~ the speed is ~2/4=0.5~ m/s.");

section("Choose the returning branch",undefined,10,[16,17,19],
  "A restoring force points towards the origin. For ~F=-kx~, integrating once gives ~v^2=u^2-(k/m)x^2~ when starting at zero. This predicts the speed on both legs. Velocity on the return from a positive turning point must be negative. Evaluate acceleration from the force at a stop without dividing by zero.",
  ["Same position, opposite velocities","A 2 kg slider starts at 4 m/s under ~F=-8x~. Thus ~v^2=16-4x^2~ and it turns at 2 m. At 1 m the outward velocity is ~2\\sqrt3~ m/s and the return velocity is ~-2\\sqrt3~ m/s. At both crossings the acceleration is −4 metres per second squared."]);
ask("Recognise restoring work","The force is ~-8x~ N. Find the work in J as a slider moves from 0 to 1.5 m.",
  d,start(0,0,0),-9,"Use the area below the axis.",
  "The integral is ~[-4x^2]_0^{1.5}~.",
  "Its value is ~-4(1.5)^2=-9~ J.");
ask("Locate the outer turn","A 2 kg slider leaves zero at 4 m/s under ~F=-8x~. Find its first positive turning coordinate in m.",
  d,start(4,0,0),2,"Integrate the force and find where kinetic energy vanishes.",
  "The kinetic energy is ~16-4x^2~ J.",
  "The first positive root is 2 m. The negative root is not on the outward path.");
ask("A more energetic launch","A 2 kg slider is sent from zero at 6 m/s under ~F=-8x~. Give the squared speed in SI units and signed acceleration in metres per second squared at 2 m.",
  d,start(8,1,0),[20,-8],"Use energy for speed and force for acceleration.",
  "At 2 m the squared speed is ~36-4(2)^2=20~.",
  "The force is −16 N, so acceleration is ~-16/2=-8~.","ordered");
ask("Return through the origin","A 2 kg particle starts at zero with velocity 6 m/s and is acted on only by ~F=-8x~. Find the signed velocity in m/s when it first returns to zero.",
  d,start(12,1,1),-6,"The coordinate is again zero but the direction has changed.",
  "From ~v^2=36-4x^2~, speed at zero is 6 m/s.",
  "On the return from 3 m it is moving left, hence ~v=-6~ m/s.");
ask("The derivative at rest","A 2 kg mass has reached a turning point at 2 m under ~F=-8x~. Find its signed acceleration in metres per second squared at this instant.",
  d,start(16,0,1),-8,"Use Newton’s law directly.",
  "The force is ~-8(2)=-16~ N even when velocity vanishes.",
  "Thus ~a=-16/2=-8~, directed left.");

section("Select a reachable root",undefined,12,[21,22,24,26],
  "A formula for squared speed can have several zeros. Trace the connected region containing the starting position. A negative value between two roots blocks access to the far region. When a double root occurs, check whether the particle can reach it in finite time using the signed velocity.",
  ["A second root beyond a barrier","A 2 kg particle starts at 3 m/s at zero under ~F=6(x-2)~. Its kinetic energy is ~9+3x^2-12x=3(x-1)(x-3)~. The first turn is at 1 m. The interval from 1 to 3 m has negative formal kinetic energy. Thus the second root at 3 m is inaccessible from this start."]);
ask("Construct the quadratic","A 2 kg particle starts at zero at 3 m/s under ~F=6(x-2)~. Write ~v^2=Ax^2+Bx+C~. Give A, B and C in order.",
  e,start(0,0,0),[3,-12,9],"The coefficient of the constant term is the initial squared speed.",
  "The work is ~\\int_0^x(6s-12)\\,ds=3x^2-12x~.",
  "Adding the initial 9 J gives coefficients 3, −12 and 9.","ordered");
ask("Which zero is accessible?","A body leaving zero to the right satisfies ~v^2=3(x-1)(x-3)~. Give the first turning coordinate in m.",
  e,start(4,0,0),1,"Test the sign immediately after the smaller positive root.",
  "Squared speed is positive up to 1 m and negative between 1 and 3 m.",
  "The body must turn at 1 m before reaching the forbidden interval.");
ask("Reject a false extension","A calculation predicts ~v^2=3(x-1)(x-3)~ on a journey starting at zero towards larger x. At 4 m this expression is positive. Why is the point still inaccessible?",
  e,start(8,0,0),"An interval of negative squared speed blocks the route","Examine all intermediate positions.",
  "Every continuous route from 0 to 4 m must pass through 2 m.",
  "There ~v^2=-3~, impossible for real motion. The later positive value cannot restore access.",["The force at 4 m is zero","An interval of negative squared speed blocks the route","Positive velocity is impossible anywhere"]);
ask("Increase the starting energy","A 2 kg body starts at zero at 5 m/s under ~F=6(x-2)~. Give the position in m and value of the minimum squared speed on the outward path.",
  e,start(9,1,0),[2,13],"Complete the square.",
  "The squared speed is ~25+3x^2-12x=13+3(x-2)^2~.",
  "It stays positive and reaches a minimum of 13 at 2 m.","ordered");
ask("Stronger opposing field","A 2 kg mass starts at zero with speed 5 m/s under ~F=8(x-2)~. Find its speed in m/s at 2 m.",
  e,start(10,1,1),3,"Integrate up to the change of force sign.",
  "Work is ~[4x^2-16x]_0^2=-16~ J.",
  "The remaining energy is 9 J, so speed is 3 m/s. Earlier energies were greater.");
ask("Critical squared speed","A 2 kg particle starts at 0 moving right under ~F=8(x-2)~. What initial squared speed makes the formal minimum kinetic energy exactly zero?",
  e,start(12,0,1),16,"The minimum occurs where force changes from negative to positive.",
  "Work to 2 m is ~4(2)^2-16(2)=-16~ J.",
  "Initial energy must be 16 J. Since ~m=2~, the required squared speed is 16.");
ask("A double root","A particle starting at zero moves right with ~v^2=4(2-x)^2~ for ~x<2~. How many finite times does it reach 2 m on this branch?",
  e,start(16,1,1),0,"Use the positive root to find how the gap changes.",
  "With ~v=2(2-x)~, separation gives ~2-x=2e^{-2t}~ from ~x(0)=0~.",
  "The gap stays positive at finite times and only tends to zero.");

section("Exit check",undefined,7,[28,29,30],
  "Write limits of integration explicitly. Differentiate the expression for squared speed to recover the original force, then verify the initial datum. Check the route to a requested position and the direction there. A mechanical prediction is complete only on its physical interval.",
  ["A sign check by differentiation","For a 3 kg body suppose ~v^2=4+6/x~ on ~x>0~. Then ~a=\\tfrac12 d(v^2)/dx=-3/x^2~ and ~F=-9/x^2~. At 2 m, ~v^2=7~. On the inward leg use ~v=-\\sqrt7~ m/s. The acceleration points inward on either leg."]);
ask("Exit · reconstruct force","A 2 kg mass has ~v^2=16+8x-x^2~. Give the signed force in N at 5 m.",
  a,start(8,1,0),-2,"Differentiate the kinetic energy.",
  "Since mass is 2 kg, ~F=d(v^2)/dx=8-2x~.",
  "At 5 m this is −2 N.");
ask("Exit · energy at a larger radius","A 2 kg body leaves position 2 m at 2 m/s under ~F=-16/x^2~. Find the squared speed at 3 m.",
  b,start(4,0,0),"4/3","Check the sign of work away from the centre.",
  "Work is ~16/3-8=-8/3~ J.",
  "Adding the initial 4 J leaves ~4/3~ J and the squared speed is ~4/3~.");
ask("Exit · return velocity","A 2 kg slider launched at 4 m/s from zero under ~F=-8x~ returns through the point ~x=\\sqrt3~ m. Find the signed velocity in m/s there.",
  d,start(4,0,1),-2,"Choose the branch after the turn.",
  "From ~v^2=16-4x^2~, the squared speed there is 4.",
  "The point lies below the 2 m turn. The return velocity is −2 m/s.");

export const fmPositionForcesDeck=assemble(advancedLessons.find(l=>l.id==="fmPositionForces")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A formula predicts positive squared speed at the target. Could a forbidden interval still lie in the way?",
  objective:"Use work and a position-dependent force to determine the reachable part of a motion and the signed velocity.",
  success:"I can identify a first turning point and distinguish it from an inaccessible or limiting root.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 2 kg particle moves right from zero at 4 m/s with force 8(x − 2) N. Derive its squared speed and locate the double root. On the physical branch find position as a function of time and explain the limiting behaviour. Repeat the reachability test for a launch at 5 m/s and find the least speed.",
  examples,notes:[
    ["Chain rule","Use the velocity times its position derivative for acceleration."],
    ["Work","Integrate force from the actual starting coordinate."],
    ["Sign","Choose velocity using the direction on the stated leg."],
    ["Reach","Check the whole path before accepting a target."],
    ["Limit","A double root can represent an infinite approach time."]
  ]
});
