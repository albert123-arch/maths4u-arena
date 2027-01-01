import {advancedLessons} from "./public-advanced-lessons";
import type {FMMotionModelModel} from "./public-fm-modelling-variable-acceleration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMMotionModelModel>();
const a="fmMotionModelPath",b="fmMotionModelSigned",c="fmMotionModelNet",d="fmMotionModelSpace",e="fmMotionModelDrag";
const start=(...v:number[])=>[...v,0];

section("Read a motion law",undefined,10,[1,2,4],
  "Use SI units and take right as positive. Position x locates a particle relative to the origin. Its velocity ~v=dx/dt~ is signed and its speed is ~\\lvert v\\rvert~. Differentiate once more to obtain ~a=dv/dt~. At a possible reversal, test the velocity sign on both sides. A zero of acceleration is a different event.",
  ["Two stops on one journey","For ~x=t^3-6t^2+9t+2~ on ~0\\le t\\le4~, ~v=3(t-1)(t-3)~ and ~a=6t-12~. Velocity changes from positive to negative at 1 s and back to positive at 3 s. At 2 s the acceleration vanishes but ~v=-3~ m/s. The particle is then moving left."]);
ask("Identify the slope","On a graph of signed position against time, what does the slope of the tangent represent?",
  a,start(0,0,0),"Signed velocity","Consider the units of the gradient.",
  "The gradient measures change in position per second and may be negative.",
  "This is ~dx/dt~, the signed velocity.",["Distance travelled","Signed velocity","Resultant force"]);
ask("A derivative at release","A trolley has position ~x=t^3-6t^2+9t+2~. Give its initial position in m and velocity in m/s.",
  a,start(2,0,0),[2,9],"Evaluate the function and then its derivative.",
  "At zero the position is 2 m. The velocity is ~3t^2-12t+9~.",
  "Setting ~t=0~ in the derivative gives 9 m/s.","ordered");
ask("A shifted origin","The position is ~x=t^3-6t^2+9t-3~. Find the first positive time in s at which the motion reverses.",
  a,start(4,1,0),1,"A constant shift leaves the derivative unchanged.",
  "The velocity factors as ~3(t-1)(t-3)~. The earlier root is 1.",
  "The sign changes from positive to negative there, confirming reversal.");
ask("Speed when acceleration vanishes","A trolley moves with ~x=t^3-6t^2+9t+2~. Give velocity and speed, both in m/s, at the instant of zero acceleration.",
  a,start(8,0,0),[-3,3],"Solve for the time from the second derivative.",
  "Acceleration is ~6t-12~, zero at 2 s. Velocity there is ~12-24+9=-3~.",
  "Speed is the magnitude 3 m/s.","ordered");
ask("Force at a stop","A 3 kg trolley follows ~x=t^3-6t^2+9t+2~. Find the signed resultant in N at ~t=3~ s.",
  a,start(12,0,1),18,"Rest at one instant need not mean equilibrium.",
  "The acceleration is ~6(3)-12=6~ metres per second squared.",
  "Newton’s law gives ~F=3(6)=18~ N.");

section("Distinguish displacement from distance",undefined,10,[6,7,9,10],
  "The signed area under a velocity graph gives displacement ~\\int_a^b v\\,dt~. Distance is ~\\int_a^b\\lvert v\\rvert\\,dt~. Find every sign change inside the interval. Calculate the displacement on each part and add its magnitude when finding distance. A return to the starting position does not imply zero distance.",
  ["A reversal halfway through","Take ~v=t^2-4~ from 0 to 4 s. A displacement function is ~t^3/3-4t~. Its values at 0, 2 and 4 s are ~0,-16/3,16/3~. The net displacement is ~16/3~ m. The return leg covers ~32/3~ m, giving total distance ~16/3+32/3=16~ m."]);
ask("Which area measures travel?","A velocity graph crosses from negative to positive inside the time interval. How should you calculate distance?",
  b,start(0,0,0),"Add the magnitudes of the areas on the two sides","Distance counts motion in both directions.",
  "The negative region measures travel in one direction, and the positive region measures travel in the other.",
  "Each contributes a positive length. Add their magnitudes.",["Add the magnitudes of the areas on the two sides","Use the signed area without splitting","Subtract the initial speed from the final speed"]);
ask("The first second","A bead starts at the origin with velocity ~t^2-4~. Find its position in m at 1 s.",
  b,start(4,0,0),"-11/3","Integrate signed velocity from zero.",
  "The integral is ~t^3/3-4t~ with starting constant zero.",
  "At 1 s this is ~1/3-4=-11/3~ m.");
ask("The leftmost position","A bead starts at zero and has velocity ~v=t^2-4~ for ~0\\le t\\le4~. Find its least coordinate in m.",
  b,start(8,0,0),"-16/3","Check the change from leftward to rightward motion.",
  "The velocity changes sign at 2 s, where position reaches its minimum.",
  "Integrating from 0 to 2 gives ~8/3-8=-16/3~ m.");
ask("A later reversal","A particle starts at the origin with velocity ~v=t^2-9~. Give the first reversal time in s and its position there in m.",
  b,start(12,1,0),[3,-18],"Find the positive zero and integrate up to it.",
  "The velocity is negative until 3 s and positive afterwards.",
  "At 3 s the coordinate is ~27/3-27=-18~ m.","ordered");
ask("Compare signed and unsigned readings","For ~v=t^2-9~ over ~0\\le t\\le4~, give the total displacement and distance in m.",
  b,start(16,1,0),["-44/3","64/3"],"Split at 3 s.",
  "From ~t^3/3-9t~, the displacements from the start at 3 and 4 s are ~-18~ and ~-44/3~ m.",
  "The last leg covers ~-44/3+18=10/3~ m. Distance is ~18+10/3=64/3~ m.","ordered");

section("Model the resultant",undefined,11,[11,12,14,15],
  "Fix the positive direction first. Add signed forces, then write ~m\\,dv/dt=F~ for a constant mass. When F is given in terms of t, integrate the acceleration with respect to time. Include the starting velocity. The signed force area is impulse and equals the change in momentum.",
  ["A changing horizontal drive","A 2 kg cart starts at 1 m/s and has signed resultant ~12-6t~ N. Then ~dv/dt=6-3t~. Integrating from 0 gives ~v=1+6t-1.5t^2~. At 2 s the force changes sign, giving maximum velocity 7 m/s. The force area to this instant is 12 N s, matching ~2(7-1)~."]);
ask("Subtract the opposing force","A 2 kg cart has a rightward drive ~16-6t~ N and a constant leftward force 4 N for the first 2 s. Find the initial rightward acceleration in metres per second squared.",
  c,start(0,0,0),6,"Use the resultant.",
  "Initially ~F=16-4=12~ N right.",
  "The acceleration is ~12/2=6~.");
ask("Divide by mass","A 3 kg particle has resultant ~12-6t~ N. At 1 s find the force in N and acceleration in metres per second squared, both signed.",
  c,start(4,0,1),[6,2],"Evaluate the force before dividing.",
  "Substitution gives ~F=12-6=6~ N.",
  "Thus ~a=6/3=2~.","ordered");
ask("A nonzero initial velocity","A 2 kg cart starts at 1 m/s with resultant ~12-6t~ N. Find its velocity at 2 s in m/s.",
  c,start(8,0,0),7,"The integral of acceleration is the change in velocity.",
  "Integrating ~6-3t~ from 0 to 2 gives ~12-6=6~ m/s.",
  "Add the initial 1 m/s to get 7 m/s.");
ask("Locate a maximum","A 3 kg cart has force ~18-6t~ N and starts at 1 m/s. Give the time in s and velocity in m/s at its maximum velocity over the first 4 s.",
  c,start(12,1,1),[3,10],"Check the sign change of the force.",
  "The force changes from positive to negative at 3 s. Integration gives ~v=1+6t-t^2~.",
  "Hence maximum velocity is ~1+18-9=10~ m/s.","ordered");
ask("A momentum check","A force ~18-6t~ N acts as the resultant on a 3 kg cart over the first 4 s. Find the signed impulse in N s and change in velocity in m/s.",
  c,start(16,1,1),[24,8],"Integrate force, including the part below the axis.",
  "The impulse is ~[18t-3t^2]_0^4=72-48=24~ N s.",
  "Divide by 3 kg to obtain the velocity change 8 m/s.","ordered");

section("Change the independent variable",undefined,10,[16,17,19],
  "When the force is a function of position, the chain rule gives ~dv/dt=(dv/dx)(dx/dt)=v\\,dv/dx~ on a smooth branch. Thus ~mv\\,dv/dx=F(x)~. Integrating determines squared speed. Use the actual direction of travel to choose the sign of velocity. Avoid dividing by v at a stop.",
  ["One position, two velocities","The laws ~x=(1+t)^3~ and ~x=(3-t)^3~ both give position 8 m at 1 s. Their velocities are 12 and −12 m/s, while both accelerations are 12 metres per second squared. On either branch ~v^2=9x^{4/3}~, so ~\\tfrac12 d(v^2)/dx=6x^{1/3}~ confirms the common acceleration."]);
ask("Pick a useful derivative","A cart’s resultant is specified as a function of x and we want speed at a target position. Which expression for acceleration directly connects v and x?",
  d,start(0,0,0),"~v\\,dv/dx~","Apply the chain rule to velocity.",
  "The time derivative of v is its position derivative multiplied by ~dx/dt~.",
  "As ~dx/dt=v~, use ~v\\,dv/dx~.",["~dv/dx~","~x\\,dv/dt~","~v\\,dv/dx~"]);
ask("A cubic coordinate","For ~x=(1+t)^3~, give the initial velocity in m/s and acceleration in metres per second squared.",
  d,start(4,0,0),[3,6],"Differentiate the power twice.",
  "Velocity is ~3(1+t)^2~ and acceleration is ~6(1+t)~.",
  "At zero these are 3 and 6 respectively.","ordered");
ask("Moving towards smaller coordinates","A particle has ~x=(3-t)^3~ for ~0\\le t\\le2~. Find its signed velocity in m/s at ~x=8~ m.",
  d,start(8,1,0),-12,"Find the time, then use the inner derivative.",
  "From ~3-t=2~, the time is 1 s.",
  "The derivative is ~-3(3-t)^2~, so velocity is −12 m/s.");
ask("Force at a fixed position","A 3 kg particle satisfies ~v^2=9x^{4/3}~ on a moving branch. Find the resultant force in N at ~x=8~ m.",
  d,start(8,1,1),36,"Differentiate squared speed with respect to position.",
  "Acceleration is ~\\tfrac12(12x^{1/3})=6x^{1/3}~, giving 12 at 8 m.",
  "The force is ~3(12)=36~ N.");
ask("Choose the physical branch","At a positive coordinate x a leftward moving particle satisfies ~v^2=9x^{4/3}~. Find its velocity in m/s when it reaches 1 m.",
  d,start(16,1,0),-3,"The square alone loses direction.",
  "At 1 m the squared speed is 9.",
  "Leftward travel requires the negative root, so ~v=-3~ m/s.");

section("Let the force depend on velocity",undefined,12,[21,22,24,26],
  "A resistance of magnitude proportional to speed has signed form ~F=-kv~ with ~k>0~. Its sign changes with v. For ~m\\,dv/dt=-kv~, separation gives ~v=u e^{-kt/m}~ for nonzero initial velocity u. A particle released at rest under this force alone stays at rest.",
  ["Drag on a leftward launch","A 2 kg particle starts at −8 m/s with force ~F=-v~ N. Its acceleration is initially ~-(-8)/2=4~ to the right. The solution ~v=-8e^{-t/2}~ remains negative but tends towards zero. Speed decreases even as signed velocity increases. The displacement is ~16(e^{-t/2}-1)~ m."]);
ask("The sign of drag","A particle moves left at 8 m/s. Its signed resistance is ~F=-v~ in SI units. What is the force in N, right positive?",
  e,start(0,0,0),8,"The signed velocity is negative.",
  "Substitute ~v=-8~ into the force law.",
  "This gives ~F=8~ N, opposing leftward motion.");
ask("Initial acceleration with resistance","A 3 kg particle starts at −8 m/s. The resultant is ~-1.5v~ N. Find the initial acceleration in metres per second squared.",
  e,start(3,1,1),4,"Substitute the signed starting velocity.",
  "The force is ~-1.5(-8)=12~ N.",
  "Acceleration is ~12/3=4~ to the right.");
ask("Verify an exponential","A 2 kg particle has velocity ~8e^{-t/2}~ m/s. Its resultant is ~-kv~. Find k in SI units.",
  e,start(6,0,0),1,"Differentiate and compare coefficients.",
  "The derivative is ~-4e^{-t/2}=-v/2~.",
  "Multiplying by 2 gives ~F=-v~, so ~k=1~.");
ask("A convenient exact time","A particle has velocity ~-8e^{-t/2}~. Give its signed velocity and speed in m/s at ~t=2\\ln2~ s.",
  e,start(8,1,0),[-4,4],"Simplify the exponential before substituting decimal values.",
  "The exponential factor is ~e^{-\\ln2}=1/2~.",
  "Velocity is −4 m/s and speed is 4 m/s.","ordered");
ask("Integrate a fading velocity","A body starts at zero and moves with velocity ~8e^{-t/2}~. Find its displacement in m by time ~2\\ln2~ s.",
  e,start(10,0,0),8,"Keep the lower limit when integrating.",
  "Displacement is ~[-16e^{-t/2}]_0^{2\\ln2}~.",
  "Evaluating gives ~-8+16=8~ m.");
ask("Compare signs","A particle moving left experiences only linear resistance. Which pair of statements holds before it approaches rest?",
  e,start(14,1,1),"Velocity increases and speed decreases","Track a negative value approaching zero.",
  "Resistance points right, giving positive acceleration and increasing signed velocity.",
  "The magnitude of the negative velocity decreases, so speed decreases.",["Velocity increases and speed decreases","Velocity and speed both increase","Velocity decreases and speed increases"]);
ask("A zero that is never reached","For ~v=8e^{-t/2}~ on ~t\\ge0~, how many finite times satisfy ~v=0~?",
  e,start(16,0,1),0,"Consider the sign of the exponential.",
  "The exponential is positive at every finite t.",
  "Velocity approaches zero but never equals it, so there are no finite roots.");

section("Exit check",undefined,7,[28,29,30],
  "Match the independent variable to the force law. State the starting condition with its sign. Check the solution by differentiation and identify the first physical event. A zero of a derivative is a candidate that needs interpretation, especially when a direction may change.",
  ["A stop without reversal","A particle has ~v=(t-2)^2~ on the first 4 s. It is stationary at 2 s. Velocity is positive on both sides, so the particle continues to the right. Acceleration ~2(t-2)~ changes sign there. The net displacement equals the distance and is ~[(t-2)^3/3]_0^4=16/3~ m."]);
ask("Exit · count reversals","For ~x=t^3-6t^2+9t+2~ over the first 4 s, how many times does the particle reverse direction?",
  a,start(12,0,0),2,"Find all signed velocity changes.",
  "The derivative is ~3(t-1)(t-3)~. Its sign goes from positive to negative to positive.",
  "The two reversals occur at 1 s and 3 s.");
ask("Exit · impulse check","A 2 kg cart starts at 1 m/s with force ~12-6t~ N. Give its signed impulse over 4 s in N s and its final velocity in m/s.",
  c,start(16,0,0),[0,1],"The positive and negative triangular areas have equal size.",
  "The impulse is ~[12t-3t^2]_0^4=0~.",
  "The velocity change is zero, leaving the original 1 m/s.","ordered");
ask("Exit · an equation in position","A 2 kg mass moves where ~v^2=9x^{4/3}~. Find its acceleration in metres per second squared at position 27 m.",
  d,start(8,0,0),18,"Use the derivative of the squared speed.",
  "The acceleration is ~6x^{1/3}~.",
  "Since ~\\sqrt[3]{27}=3~, the result is 18.");

export const fmMotionModelDeck=assemble(advancedLessons.find(l=>l.id==="fmMotionModel")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"At the instant a trolley stops, must the force on it also be zero?",
  objective:"Connect signed position, velocity and acceleration to a force law and select the most useful variable.",
  success:"I can distinguish a reversal from zero acceleration and calculate both signed displacement and distance.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 2 kg trolley moves with position x = t³ − 6t² + 9t − 3 in metres for the first 4 seconds. Find its velocity, acceleration and resultant force as functions of time. Identify both reversals and calculate total distance and displacement. Check the force impulse against the change in momentum and explain how the trolley can travel with zero net impulse.",
  examples,notes:[
    ["Sign","Establish the positive direction before writing the force equation."],
    ["Reversal","Check the velocity either side of a zero."],
    ["Travel","Add magnitudes of displacement on separate legs."],
    ["Impulse","Force area equals the change in momentum."],
    ["Position","Use half the derivative of squared speed for acceleration."]
  ]
});
