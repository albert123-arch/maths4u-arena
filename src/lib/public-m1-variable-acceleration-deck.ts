import {advancedLessons} from "./public-advanced-lessons";
import type {M1VariableAccelerationModel} from "./public-m1-variable-acceleration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1VariableAccelerationModel>();
const path="m1CubicPath",slope="m1VelocitySlope",integrate="m1RecoverVelocity",two="m1RecoverPosition",distance="m1TurningAreas";
const start=(...v:number[])=>[...v,0];

section("Differentiate the position first",undefined,10,[1,3,4,5],
  "On a fixed straight axis let ~s~ be position in metres and ~t~ time in seconds. Velocity ~v=\\frac{\\mathrm ds}{\\mathrm dt}~ is the gradient of the position graph. Acceleration ~a=\\frac{\\mathrm dv}{\\mathrm dt}=\\frac{\\mathrm d^2s}{\\mathrm dt^2}~ measures how that gradient changes. Differentiate before inserting a time. All motion here uses SI units.",
  ["Read the tangent twice","For ~s=t^3-3t^2+2t+7~, the velocity is ~3t^2-6t+2~ and the acceleration is ~6t-6~. At 2 s the particle moves at ~2\\,\\mathrm{m\\,s^{-1}}~ with acceleration ~6\\,\\mathrm{m\\,s^{-2}}~. The constant 7 sets the starting position."]);
ask("Use a cubic position","A carriage has position ~s=2t^3-5t+4~ metres. Find its velocity in m/s when ~t=2~ s.",
  path,start(4,0,0),19,"Differentiate each term with respect to time.",
  "The velocity is ~v=6t^2-5~. The constant term differentiates to zero.",
  "Substitute ~t=2~ to get ~v=24-5=19\\,\\mathrm{m\\,s^{-1}}~.");
ask("Find the second derivative","A particle has position ~s=9t^2-t^3~ metres for ~0\\le t\\le5~ seconds. Find its acceleration at 4 s in metres per second squared.",
  path,start(16,0,1),-6,"The first derivative gives velocity.",
  "Differentiate to get ~v=18t-3t^2~ and then ~a=18-6t~.",
  "At 4 s the acceleration is ~18-24=-6\\,\\mathrm{m\\,s^{-2}}~.");
ask("Find both instants of rest","Position is ~s=t^3-6t^2+9t-2~ metres on ~0\\le t\\le4~ seconds. Find both times in seconds when the particle is at rest.",
  path,start(12,0,0),[1,3],"The tangent is horizontal at rest.",
  "The derivative is ~v=3t^2-12t+9=3(t-1)(t-3)~.",
  "Set ~v=0~. Both 1 s and 3 s lie in the interval.");
ask("A flat tangent without a turn","A bead has position ~s=(t-2)^3~ metres for ~0\\le t\\le4~ seconds. What happens at 2 s?",
  path,start(8,1,0),"Rest with no reversal","Check the signs of the velocity on both sides.",
  "The velocity ~3(t-2)^2~ is zero at 2 s.",
  "It is positive both before and after 2 s, so motion continues in the same direction.",
  ["A turn from positive to negative","Rest with no reversal","A turn from negative to positive","A non-zero velocity"]);
ask("Fit the missing coefficient","A sensor records ~s=t^3+kt^2-4t~ in SI units. At 2 s the velocity is zero. Find ~k~ and then the acceleration in metres per second squared at that instant.",
  path,start(8,0,0),[-2,8],"Use the velocity condition before evaluating acceleration.",
  "Since ~v=3t^2+2kt-4~, the condition gives ~8+4k=0~ and ~k=-2~.",
  "Then ~a=6t+2k~ gives ~a=12-4=8\\,\\mathrm{m\\,s^{-2}}~.","ordered");

section("Match the velocity and acceleration signs",undefined,9,[6,7,9],
  "For a curved velocity graph, acceleration is the local tangent gradient. When velocity and acceleration have the same non-zero sign, speed increases. Opposite signs mean decreasing speed. At a stationary value of velocity, inspect either side and any endpoints before claiming a maximum or minimum.",
  ["Moving left and slowing","For ~v=t^2-6t+5~, at 4 s the velocity is ~-3~ m/s and ~a=2t-6=2\\,\\mathrm{m\\,s^{-2}}~. Velocity is increasing towards zero, so speed is decreasing."]);
ask("Compare two readings","A velocity curve is ~v=(t-2)^2-1~ in SI units. At 2 s give the velocity in m/s and then the acceleration in metres per second squared.",
  slope,start(8,0,0),[-1,0],"Read the height and gradient separately.",
  "At ~t=2~ the velocity is ~0^2-1=-1\\,\\mathrm{m\\,s^{-1}}~.",
  "The derivative is ~2(t-2)~, giving zero acceleration.","ordered");
ask("Determine the speed trend","For ~v=t^2-4t-1~ in SI units, which description holds at 1 s?",
  slope,start(6,0,0),"Moving in the negative direction and speeding up","Compute both signs at 1 s.",
  "At 1 s, ~v=1-4-1=-4~ and ~a=2t-4=-2~ in SI units.",
  "The velocity becomes more negative locally, so its magnitude increases.",
  ["Moving in the positive direction and slowing down","Moving in the negative direction and slowing down","Moving in the negative direction and speeding up","At rest"]);
ask("Find an acceleration threshold","For ~v=2t^3-3t^2+1~ in SI units, find the positive time in seconds when acceleration is ~12\\,\\mathrm{m\\,s^{-2}}~.",
  slope,start(12,0,0),2,"Differentiate the velocity and solve a quadratic.",
  "From ~6t^2-6t=12~, division by 6 gives ~t^2-t-2=0~.",
  "The roots are 2 and ~-1~. Only 2 s is positive.");
ask("Locate the fastest motion","A cart has velocity ~v=5+6t-t^2~ m/s on ~0\\le t\\le5~ seconds. Give the time of maximum speed in seconds and then that speed in m/s.",
  slope,start(8,1,1),[3,14],"Check that velocity stays positive and include the endpoints.",
  "Completing the square gives ~v=14-(t-3)^2~. The endpoint velocities are 5 and 10 m/s.",
  "The curve stays positive, so its maximum speed is 14 m/s at 3 s.","ordered");
ask("Average or instantaneous","A bead moves with velocity ~v=t^3-2t~ in SI units. Between 0 s and 2 s find the average acceleration, then the instantaneous acceleration at 2 s, both in metres per second squared.",
  slope,start(8,1,0),[2,10],"Use a chord for the interval and a tangent at the endpoint.",
  "The velocity changes from 0 to 4 m/s in 2 s. The mean acceleration is ~4/2=2~.",
  "The derivative ~3t^2-2~ gives ~12-2=10~ at the endpoint.","ordered");

section("Integrate from a known velocity",undefined,10,[11,12,14,15],
  "The signed area under an acceleration graph gives the change in velocity. Thus ~v(t)=v(0)+\\int_0^t a(x)\\,\\mathrm dx~. Alternatively integrate to get a family of functions, then determine the constant from a velocity at any known time.",
  ["Use a reading away from zero","Given ~a=6t-4~ and ~v(2)=7~, integrate to get ~v=3t^2-4t+C~. The reading gives ~7=12-8+C~, so ~C=3~ and ~v(3)=27-12+3=18~ m/s."]);
ask("Use an initial reading","In SI units ~a=2t-4~ and ~v(0)=3~. Find the velocity in m/s at 2 s.",
  integrate,start(8,1,0),-1,"The area shows the change in velocity.",
  "Integrate to obtain ~v=t^2-4t+C~ with ~C=3~.",
  "Then ~v(2)=4-8+3=-1\\,\\mathrm{m\\,s^{-1}}~.");
ask("Only a change is required","A cart has acceleration ~a=3t^2-2~ in SI units. Find the change in velocity in m/s from 1 s to 3 s.",
  integrate,start(12,0,1),22,"Use the given limits. No starting velocity is required.",
  "An antiderivative of acceleration is ~t^3-2t~.",
  "The change is ~[t^3-2t]_1^3=(27-6)-(1-2)=22\\,\\mathrm{m\\,s^{-1}}~.");
ask("Reconstruct an initial velocity","For ~a=4-2t~ in SI units, the velocity is 8 m/s when ~t=3~ s. Find the velocity in m/s at time zero.",
  integrate,start(12,1,1),5,"Substitute the known reading after integrating.",
  "The velocity is ~4t-t^2+C~. At 3 s, ~8=12-9+C~.",
  "This gives ~C=5~ and hence ~v(0)=5\\,\\mathrm{m\\,s^{-1}}~.");
ask("Integrate a square root","A particle starts from rest with acceleration ~a=3\\sqrt{t}~ in SI units for ~t\\ge0~. What is its speed in m/s after 4 s?",
  integrate,start(16,0,1),16,"Write the square root as a fractional power.",
  "An antiderivative of ~3t^{1/2}~ is ~2t^{3/2}~. Initial rest fixes the constant at zero.",
  "At 4 s the speed is ~2(\\sqrt4)^3=16\\,\\mathrm{m\\,s^{-1}}~.");
ask("Restore the starting velocity","Acceleration is ~a=2t-4~ in SI units. At what positive time in seconds is the velocity first equal to its initial value?",
  integrate,start(16,1,0),4,"Look for zero signed area from time zero.",
  "The velocity change is ~\\int_0^t(2x-4)\\,\\mathrm dx=t^2-4t~.",
  "Solving ~t(t-4)=0~ gives the start and 4 s. Only the latter is positive.");

section("Keep the two constants separate",undefined,10,[16,17,19],
  "To obtain position from acceleration, integrate twice. Fix the first constant with a velocity and the second with a position. For displacement between two times compute the difference of the positions. A shift of origin changes both position readings by the same amount.",
  ["Start away from the origin","Take ~a=6t~, ~v(0)=-3~ and ~s(0)=5~. The integrations give ~v=3t^2-3~ and ~s=t^3-3t+5~. At 2 s, position is 7 m and displacement is ~7-5=2~ m."]);
ask("Carry both initial values","In SI units ~a=2t~, ~v(0)=1~ and ~s(0)=3~. Find position in metres at 3 s.",
  two,start(12,0,0),15,"Integrate once to find velocity, then again for position.",
  "The initial velocity gives ~v=t^2+1~.",
  "The initial position gives ~s=\\frac13t^3+t+3~, so ~s(3)=9+3+3=15\\,\\mathrm m~.");
ask("A negative initial velocity","In SI units ~a=2t~, ~v(0)=-2~ and ~s(0)=-4~. At 3 s give the position and then the displacement from the start, both in metres.",
  two,start(12,1,1),[-1,3],"The signed area under velocity gives displacement.",
  "Integrating ~v=t^2-2~ gives ~s=\\frac13t^3-2t-4~.",
  "The position is ~9-6-4=-1\\,\\mathrm m~ and displacement is ~-1-(-4)=3\\,\\mathrm m~.","ordered");
ask("Use a later position","A particle has ~a=12t~ and ~v(0)=2~ in SI units. When ~t=2~ s it is at position 25 m. Find its initial position in metres.",
  two,start(8,0,0),5,"The constant in the position equation is still unknown.",
  "The velocity is ~6t^2+2~, so position is ~s=2t^3+2t+C~.",
  "The reading gives ~25=16+4+C~. Thus ~s(0)=C=5\\,\\mathrm m~.");
ask("Start the interval later","In SI units ~a=6t-2~ and ~v(0)=4~. Find displacement in metres between 1 s and 3 s.",
  two,start(12,0,1),26,"Use limits 1 and 3 on the integral of velocity.",
  "Integrating gives ~v=3t^2-2t+4~. An antiderivative is ~t^3-t^2+4t~.",
  "The difference is ~(27-9+12)-(1-1+4)=26\\,\\mathrm m~.");
ask("Determine the driving coefficient","A particle starts at the origin from rest with ~a=kt~ in SI units. After 3 s its position is 18 m. Find ~k~.",
  two,start(12,0,0),4,"Both integration constants are zero.",
  "Integrate twice to get ~v=\\frac12kt^2~ and ~s=\\frac16kt^3~.",
  "Then ~18=\\frac{27k}{6}~, so ~k=4~.");

section("Split the journey at reversals",undefined,14,[21,22,24,26],
  "To find distance travelled from ~t=p~ to ~t=q~, locate all zeroes of velocity inside the interval. Check where the sign changes. Subtract positions at consecutive turning times and endpoints, then add the magnitudes. For displacement, subtract the initial position directly from the final position.",
  ["A single return leg","For ~v=3t^2-12~ from 0 to 3 s, the reversal is at 2 s. Using ~s=t^3-12t~ from the origin gives positions 0, ~-16~ and ~-9~ metres. Displacement is ~-9~ m and distance is ~16+7=23~ m."]);
ask("Locate the turning times","A particle has velocity ~v=t^2-4t+3~ m/s for ~0\\le t\\le4~ seconds. At which two times in seconds does it reverse?",
  distance,start(4,0,0),[1,3],"Factor the quadratic and chart its signs.",
  "The velocity is ~(t-1)(t-3)~. It is positive before 1 s, negative between 1 and 3 s and positive after 3 s.",
  "It changes direction at both 1 s and 3 s.");
ask("Count three legs","In SI units ~v=3(t-1)(t-3)~ from 0 to 4 s. Give displacement and then total distance in metres.",
  distance,start(16,0,0),[4,12],"Integrate and evaluate at 0, 1, 3 and 4 seconds.",
  "An antiderivative is ~t^3-6t^2+9t~. Its successive readings are 0, 4, 0 and 4 metres.",
  "The final change is ~4\\,\\mathrm m~. The three legs total ~4+4+4=12\\,\\mathrm m~.","ordered");
ask("Reflect a journey","A particle has ~v=-(t-2)^2+1~ in SI units. Find the displacement in metres over the first 4 seconds. Give an exact answer.",
  distance,start(16,1,0),"-4/3","Collect the positive and negative areas with their signs.",
  "Expand to get ~v=-t^2+4t-3~. Integrate to ~-\\frac13t^3+2t^2-3t~.",
  "The change from 0 to 4 s is ~-\\frac{64}{3}+32-12=-\\frac43\\,\\mathrm m~.");
ask("A pause with no return","A bead moves with ~v=3(t-2)^2~ m/s. What distance in metres does it travel from 0 s to 4 s?",
  distance,start(8,0,1),16,"Does the velocity ever become negative?",
  "The square gives ~v\\ge0~, including a zero at 2 s without a change of sign.",
  "The distance equals the displacement ~[(t-2)^3]_0^4=8-(-8)=16\\,\\mathrm m~.");
ask("Exclude an earlier turn","A particle has position ~s=t^3-6t^2+9t~ metres. How many metres does it travel between 2 s and 4 s?",
  distance,start(12,0,0),6,"Keep only the reversals that lie inside the given interval.",
  "The velocity ~3(t-1)(t-3)~ changes sign at 1 s and 3 s. Only 3 s lies between the limits.",
  "The positions at 2, 3 and 4 s are 2, 0 and 4 m. The distance is ~2+4=6\\,\\mathrm m~.");
ask("From acceleration to distance","A slider has ~a=6t-6~ and ~v(0)=0~ in SI units. Find the total distance it travels in the first 4 seconds, in metres.",
  distance,start(16,0,0),24,"Find the velocity before looking for a change of direction.",
  "Integration gives ~v=3t(t-2)~, so there is a reversal at 2 s. From the origin, ~s=t^3-3t^2~.",
  "The positions at 0, 2 and 4 s are 0, ~-4~ and 16 m. The distance is ~4+20=24\\,\\mathrm m~.");
ask("Return to the departure point","A particle has ~v=3t^2-9~ in SI units and starts at the origin. At what positive time in seconds does it first return to the origin?",
  distance,start(12,0,0),3,"Set the displacement equal to zero. A zero velocity would locate the turn.",
  "Integrate with zero initial position to get ~s=t^3-9t=t(t-3)(t+3)~.",
  "The only positive root of ~s=0~ is 3 s.");

section("Exit check · recover and test the motion",undefined,7,[28,29,30],
  "Decide which quantity the question supplies, then choose differentiation or integration. Check integrated expressions by differentiation, restore the given readings and use velocity signs whenever distance is required.",
  ["Audit a claim","A student proposes ~s=t^3+4~ for ~a=6t~, ~s(0)=4~ and ~v(0)=2~. Its derivative ~3t^2~ is zero initially. Adding ~2t~ gives ~s=t^3+2t+4~, which meets both conditions and keeps the acceleration unchanged."]);
ask("Exit · describe a tangent","Position is ~s=4t-t^3~ metres. At 2 s give velocity in m/s and then acceleration in metres per second squared.",
  path,start(8,0,1),[-8,-12],"Form both derivatives before inserting the time.",
  "The velocity is ~4-3t^2~ and the acceleration is ~-6t~.",
  "At 2 s these are ~4-12=-8~ m/s and ~-12\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Exit · use a measured velocity","In SI units ~a=6t~, ~v(1)=1~ and ~s(0)=6~. Find the position in metres at 2 s.",
  two,start(8,1,0),10,"Use the velocity reading at 1 s to fix the first constant.",
  "From ~v=3t^2+C~ and ~1=3+C~, obtain ~v=3t^2-2~.",
  "Integrate to ~s=t^3-2t+6~. At 2 s the position is ~8-4+6=10\\,\\mathrm m~.");
ask("Exit · compare net and total travel","A particle has velocity ~v=12-3t^2~ in SI units for the first 4 s. Find displacement and then total distance in metres over this interval.",
  distance,start(16,1,0),[-16,48],"Split the integral where the positive velocity becomes negative.",
  "The reversal occurs at 2 s. Using ~12t-t^3~ gives readings 0, 16 and ~-16~ m at 0, 2 and 4 s.",
  "The displacement is ~-16\\,\\mathrm m~ and distance is ~16+32=48\\,\\mathrm m~.","ordered");

export const m1VariableAccelerationDeck=assemble(advancedLessons.find(l=>l.id==="m1VariableAcceleration")!,groups,cards,{model:distance,seed:start(8,0,0)},{
  hook:"Two particles both stop for an instant. How can the shape of each velocity graph tell you whether either one turns back?",
  objective:"Differentiate position and velocity, recover motion from acceleration and calculate distance across reversals.",
  success:"I can fix each integration constant from a reading and justify every split in a distance calculation.",
  codes:"9709 Mechanics · 4.2 Kinematics · Variable acceleration",
  homework:"Use SI units. For ~s=2t^3-9t^2+5~, find velocity and acceleration at 2 s. With ~a=4t~, ~v(0)=-3~ and ~s(0)=2~, find position at 3 s. For ~v=3(t-2)(t-4)~, find displacement and total distance between 0 and 5 s.",
  examples,notes:[
    ["Tangent","Differentiate position for velocity."],
    ["Rate of change","Differentiate velocity for acceleration."],
    ["Change","Integrate acceleration for the change in velocity."],
    ["Initial data","Use a new constant with each integration."],
    ["Distance","Add the magnitudes of the displacements between reversals."]
  ]
});
