import {additionalLessons} from "./public-additional-lessons";
import type {AmMotionDerivativesModel} from "./public-am-motion-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMotionDerivativesModel>();
const track="amTravelDirection",slope="amTravelSlope",accel="amTravelAcceleration",rest="amTravelRest",speed="amTravelSpeed";
const start=(...v:number[])=>[...v,0];


// The model clock advances in half seconds.
const clock=(t:number,i:number,chart=0)=>start(2*t,i,chart);

section("Locate the particle and choose a direction",undefined,9,[1,2,4],
  "Take a fixed point O on a straight track. Measure time t in seconds and signed displacement s from O in metres, with right positive. The sign of s tells you where the particle is. The sign of its velocity v tells you which way it moves. Average velocity is change of displacement divided by elapsed time. Instantaneous velocity is the gradient ~v=\\mathrm ds/\\mathrm dt~.",
  ["A cart on a sensor track","For ~s=2t^2-3~, the positions at 1 and 2 seconds are −1 and 5 m. The average velocity over that second is ~[5-(-1)]/1=6~ m/s. The derivative is ~v=4t~, so the velocity at the start of that second is 4 m/s. The cart is then left of O and moving right."]);
ask("Read a signed position and velocity","A trolley moves on a straight rail with ~s=7-3t~. At ~t=4~ s give its displacement from O in metres, then its velocity in m/s.",track,clock(4,1),[-5,-3],
  "Substitute for t to locate the trolley. Differentiate to find its velocity.","The position is ~7-3(4)=-5~ m. The trolley is 5 m left of the origin.",
  "The gradient of the straight line is −3, so the velocity is −3 m/s. The trolley is moving farther left.","ordered");
ask("Separate position from direction","A robot follows ~s=2t-9~. At ~t=3~ s, which statements are true? Take right as positive.",track,clock(3,2),"It is left of O.|It is moving towards O.",
  "Compare the signs of s and its derivative.","At 3 s, ~s=6-9=-3~ m. The robot is to the left of O. Its velocity is 2 m/s.",
  "Positive velocity carries it to the right and towards O. Its speed is 2 m/s.",
  ["It is left of O.","Its velocity is negative.","It is moving towards O.","Its speed is 3 m/s."]);
ask("Calculate a change over three seconds","A slider has ~s=12-5t~. From 1 to 4 s, give its change of displacement in metres and then its average velocity in m/s.",track,clock(4,3),[-15,-5],
  "Take final position minus initial position before dividing by the time interval.","The two positions are 7 m and −8 m. The change is ~-8-7=-15~ m.",
  "The duration is ~4-1=3~ s. The average velocity is ~-15/3=-5~ m/s, equal to the constant gradient.","ordered");
ask("Compare a tangent with a chord","For ~s=t^2-4t+1~, give the instantaneous velocity at 1 s, then the average velocity from 1 to 2 s. Use m/s.",track,clock(1,4),[-2,-1],
  "Use Explain to compare the two gradients on the position graph.","Differentiating gives ~v=2t-4~, so ~v(1)=-2~ m/s. The positions at 1 and 2 are −2 and −3 m.",
  "The average is ~[-3-(-2)]/(2-1)=-1~ m/s. The particle slows during this second.","ordered");
ask("Pass the origin without stopping","A marker has ~s=4-t^2~ for ~t\\ge0~. Give the first time in seconds that it reaches O and its velocity there in m/s.",track,clock(2,5),[2,-4],
  "Reaching O means zero displacement.","Solve ~4-t^2=0~. The non-negative time is 2 s.",
  "Differentiate to get ~v=-2t~. At O the velocity is −4 m/s, so the marker passes through O moving left.","ordered");

section("Differentiate displacement twice",undefined,10,[6,7,8],
  "For straight-line motion, velocity is the rate of change of displacement and acceleration is the rate of change of velocity. Thus ~a=\\mathrm dv/\\mathrm dt=\\mathrm d^2s/\\mathrm dt^2~. Write both functions before substituting a time. A constant position term disappears on differentiation. Velocity has units m/s and acceleration has units m/s².",
  ["From a position sensor to acceleration","A sensor reports ~s=3t^3-2t^2+6~. Differentiate once to get ~v=9t^2-4t~ and again to get ~a=18t-4~. At 2 s, the velocity is 28 m/s and the acceleration is 32 m/s²."]);
ask("Find a constant acceleration","For ~s=9+5t-2t^2~, find the velocity in m/s and acceleration in m/s² at 2 s, in that order.",slope,clock(2,1),[-3,-4],
  "Differentiate the linear and quadratic terms separately.","The velocity is ~v=5-4t~. At 2 s it is ~5-8=-3~ m/s.",
  "The second derivative is ~a=-4~ m/s². It stays constant even as the velocity changes.","ordered");
ask("Read two changing rates","The displacement in metres is ~s=t^3-6t^2+4t+11~. Give velocity and acceleration, in SI units, at ~t=3~ s.",slope,clock(3,2),[-5,6],
  "The derivative of the final constant is zero.","Differentiate to obtain ~v=3t^2-12t+4~ and ~a=6t-12~.",
  "At 3 s, ~v=27-36+4=-5~ m/s and ~a=18-12=6~ m/s². The particle is moving left and slowing down.","ordered");
ask("Check a zero acceleration","For ~s=2t^3-9t^2+8~, give the time in seconds when acceleration is zero and then the velocity in m/s at that time.",slope,clock(1.5,3,1),["3/2","-27/2"],
  "Set the second derivative equal to zero.","Here ~v=6t^2-18t~ and ~a=12t-18~. Solve ~12t=18~ to get ~t=3/2~ s.",
  "The velocity is ~6(9/4)-18(3/2)=-27/2~ m/s. A zero acceleration can occur while a particle is moving.","ordered");
ask("Locate the furthest point to the right","A carriage has ~s=-2t^2+16t-7~ for ~0\\le t\\le6~. Give the time in seconds when s is greatest, then the maximum s in metres.",slope,clock(4,4),[4,25],
  "Check how the sign of the gradient changes.","The derivative ~v=16-4t~ is positive before 4 s and negative afterwards. The maximum is at 4 s.",
  "At that instant ~s=-2(16)+16(4)-7=25~ m. The constant acceleration is −4 m/s².","ordered");
ask("Match each quantity with its unit","A particle follows ~s=t^3-3t^2-2t+5~. Which statement holds at 1 s?",slope,clock(1,5,1),"The velocity is −5 m/s and the acceleration is 0 m/s².",
  "Find the first and second derivatives at 1.","The velocity ~3t^2-6t-2~ gives −5 m/s. The acceleration ~6t-6~ gives zero.",
  "Velocity is signed and measured in metres per second. Acceleration records the change in that velocity per second.",
  ["The velocity is 1 m/s and the acceleration is −5 m/s².","The velocity is −5 m/s and the acceleration is 0 m/s².","The speed is −5 m/s."]);

section("Start from a velocity rule",undefined,10,[11,12,13,15],
  "When the given formula is already a velocity, differentiate just once to obtain acceleration. A horizontal tangent on the velocity graph gives zero acceleration. A horizontal line on that graph represents constant velocity. Read speed as ~\\lvert v\\rvert~. A particle can move in either direction at the same speed.",
  ["A varying motor speed","Suppose ~v=2t^2-5t+7~ m/s. The acceleration is ~a=4t-5~. At 1 s the velocity is 4 m/s and acceleration is −1 m/s². At ~t=5/4~ s the acceleration reaches zero and changes from negative to positive."]);
ask("Read a straight velocity graph","A cart has ~v=4t-7~ m/s. At 3 s give its speed in m/s and acceleration in m/s².",accel,clock(3,1,1),[5,4],
  "Read the height and gradient of the velocity graph.","At 3 s the velocity is ~12-7=5~ m/s. Its magnitude is 5 m/s.",
  "The velocity increases by 4 m/s each second, so the acceleration is 4 m/s².","ordered");
ask("Evaluate a quadratic velocity","For ~v=3t^2-14t+5~ m/s, find the signed velocity in m/s followed by acceleration in m/s² at ~t=2~ s.",accel,clock(2,2,1),[-11,-2],
  "Substitute into the given expression and its derivative.","The velocity is ~3(4)-14(2)+5=-11~ m/s.",
  "Differentiating gives ~a=6t-14~. At 2 s this gives −2 m/s², so the leftward speed is increasing.","ordered");
ask("Use a decreasing velocity","The velocity of a moving platform is ~v=18-t^2~ m/s. Find the first time in seconds when its acceleration is −6 m/s², then its speed in m/s.",accel,clock(3,3,2),[3,9],
  "Solve an equation involving the derivative.","The acceleration is ~-2t~ m/s². Setting this equal to −6 gives ~t=3~ s.",
  "The velocity is ~18-3^2=9~ m/s, so the speed is 9 m/s.","ordered");
ask("Interpret a constant negative slope","A trolley has velocity ~v=9-6t~ m/s. Select every true statement at 2 s.",accel,clock(2,4,1),"It is moving left.|Its acceleration is −6 m/s².",
  "A negative gradient gives a negative acceleration.","The velocity is ~9-12=-3~ m/s, so the trolley is moving left. The gradient is −6 m/s².",
  "The velocity is becoming more negative. Its magnitude is increasing at this instant.",
  ["It is moving left.","Its acceleration is −6 m/s².","Its speed is decreasing.","It is stationary."]);
ask("Find the least velocity","For ~v=2t^2-10t+1~ m/s over the first 6 s, give the time of minimum velocity in seconds and that minimum velocity in m/s.",accel,clock(2.5,5,1),["5/2","-23/2"],
  "Look for a change in the sign of acceleration.","Here ~a=4t-10~ is negative before ~t=5/2~ and positive after it. This gives the minimum.",
  "Substitute to obtain ~v=2(25/4)-10(5/2)+1=-23/2~ m/s. The speed there is ~23/2~ m/s.","ordered");

section("Decide whether the particle turns",undefined,11,[16,17,18,20],
  "A particle is at rest when ~v=0~. Solve that equation within the stated time window. To decide whether it reverses direction, compare the sign of v just before and just after each interior zero. Watch the direction arrow in the model. A pause with the same sign on both sides does not produce a reversal.",
  ["A switch of direction","For ~s=t^2-6t+10~, the velocity ~2t-6~ vanishes at 3 s. At 2 s the velocity is −2 m/s and at 4 s it is 2 m/s. The particle reverses from left to right at ~s(3)=1~ m."]);
ask("Find two stationary instants","The velocity is ~v=t^2-6t+5~ m/s. Give both times when the particle is at rest in the first 6 seconds, earlier first.",rest,clock(1,1,1),[1,5],
  "Factor the velocity expression.","Solve ~(t-1)(t-5)=0~. This gives ~t=1~ s and ~t=5~ s.",
  "The signs of v are positive, negative, positive across the three intervals. Both instants are reversals.","ordered");
ask("Locate two reversals","A shuttle has ~s=t^3-9t^2+24t-5~. Find its positions in metres at the first and second reversals, in time order.",rest,clock(2,2),[15,11],
  "Solve for times using v, then return to s.","The velocity ~3t^2-18t+24=3(t-2)(t-4)~ changes sign at 2 and 4 s.",
  "At 2 s, ~s=8-36+48-5=15~ m. At 4 s, ~s=64-144+96-5=11~ m.","ordered");
ask("Test a repeated zero","For ~v=(t-3)^2~ m/s, what happens at 3 s?",rest,clock(3,3,1),"It is momentarily at rest and continues to the right.",
  "Check the signs at 2.5 s and 3.5 s.","At 3 s the velocity is zero. Half a second before and after, the velocity is ~1/4~ m/s.",
  "The velocity is positive on both sides, so the particle pauses without reversing.",
  ["It reverses from right to left.","It is momentarily at rest and continues to the right.","It moves left throughout."]);
ask("Separate a turn from a return","A toy car starts at O with ~s=12t-3t^2~. Give the time in seconds when it first stops, then the later time when it returns to O.",rest,clock(2,4),[2,4],
  "Two different equations are needed.","At rest ~v=12-6t=0~, so the first stop is at 2 s. The car is then 12 m to the right of O.",
  "At O, ~s=3t(4-t)=0~. The later solution is 4 s. The car passes O with velocity −12 m/s.","ordered");
ask("Reject a time before the start","A particle is observed from ~t=0~ with ~v=t^2-t-6~ m/s. Give the time in seconds of its reversal and its acceleration in m/s² then.",rest,clock(3,5,1),[3,5],
  "Apply the time restriction to the roots.","The velocity factors as ~(t-3)(t+2)~. Reject −2 s. The velocity changes from negative to positive at 3 s.",
  "The acceleration is ~2t-1~. At 3 s this is 5 m/s².","ordered");
ask("Measure the leftward part of a journey","For ~s=t^3-6t^2+9t+2~ in the first 6 seconds, give the duration of leftward motion in seconds and the signed change in position during that motion in metres.",rest,clock(2,6,1),[2,-4],
  "Find the interval where the derivative is negative.","The velocity is ~3(t-1)(t-3)~, negative between 1 and 3 s. The duration is 2 s.",
  "The positions are ~s(1)=6~ m and ~s(3)=2~ m. The change is ~2-6=-4~ m.","ordered");

section("When is the particle gaining speed?",undefined,12,[22,23,24,25],
  "While ~v\\ne0~, speed increases when velocity and acceleration have the same sign. Opposite signs mean decreasing speed. When v is negative, the speed is ~-v~ and its rate of change is ~-a~. Check both signs before drawing a conclusion. When v is zero, consider what happens on each side.",
  ["A cart travelling left","Suppose ~v=1-4t~ m/s. At 1 s, ~v=-3~ m/s and ~a=-4~ m/s². At 1.5 s, ~v=-5~ m/s. Its speed rises from 3 to 5 m/s in half a second while it moves left."]);
ask("Read a pair of negative signs","A particle has ~v=2-3t~ m/s. At 2 s, which description fits its motion?",speed,clock(2,1,1),"Moving left and gaining speed",
  "Find both velocity and acceleration at 2 s.","The velocity is ~2-6=-4~ m/s. The acceleration is −3 m/s².",
  "The particle moves left. The magnitude of the negative velocity is increasing, so the speed is increasing.",
  ["Moving right and losing speed","Moving left and losing speed","Moving left and gaining speed"]);
ask("Compare speed with acceleration","For ~s=4t^2-20t+7~ at 2 s, give the speed in m/s and then the acceleration in m/s².",speed,clock(2,2,1),[4,8],
  "The speed must be non-negative.","The velocity is ~8t-20~. At 2 s it equals −4 m/s, giving speed 4 m/s.",
  "The derivative of velocity is 8 m/s². The positive acceleration is reducing the speed while the particle travels left.","ordered");
ask("Look for rightward slowing","The velocity is ~v=6t-t^2-5~ m/s. During the first 6 seconds, the particle moves right and slows down for ~p<t<q~. Give the endpoints p and q of the full interval.",speed,clock(4,3,1),[3,5],
  "Combine the inequalities ~v>0~ and ~a<0~.","The velocity is ~(t-1)(5-t)~, positive for ~1<t<5~. The acceleration ~6-2t~ is negative for ~t>3~.",
  "Both conditions hold for ~3<t<5~. At 3 s the acceleration is zero and at 5 s the velocity is zero.","ordered");
ask("Find a minimum non-zero speed","A particle has ~s=-t^3+6t^2-15t-2~ for ~0\\le t\\le6~. Give the time of least speed in seconds and that speed in m/s.",speed,clock(2,4,1),[2,3],
  "Complete the square in v before taking the magnitude.","The velocity is ~-3t^2+12t-15=-3(t-2)^2-3~. It stays negative.",
  "The speed is ~3(t-2)^2+3~. The square is zero at 2 s, giving the minimum speed of 3 m/s.","ordered");
ask("Find the same speed in both directions","For ~v=2t^2-12t+9~ m/s on ~0\\le t\\le6~, give all three times when speed is 9 m/s, in increasing order.",speed,clock(3,5,1),[0,3,6],
  "Solve two velocity equations and include the endpoints.","The equation ~v=9~ reduces to ~2t(t-6)=0~, giving 0 and 6 s. For ~v=-9~, solve ~2(t-3)^2=0~ to get 3 s.",
  "The ordered times are 0, 3 and 6 s. Only at the middle instant is the motion leftward.","ordered");
ask("Find leftward speeding up","The position is ~s=t^3-12t^2+36t~. In the first 6 seconds the particle moves left with increasing speed on ~p<t<q~. Find p and q for the full interval.",speed,clock(3,6,1),[2,4],
  "Both velocity and acceleration must be negative.","The velocity is ~3(t-2)(t-6)~, negative for ~2<t<6~. The acceleration ~6t-24~ is negative for ~t<4~.",
  "The overlap is ~2<t<4~. After 4 s, positive acceleration makes the negative velocity approach zero.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "First identify whether the rule gives s or v. Keep the sign while you differentiate. State the direction, use a magnitude for speed and verify any reversal by comparing the two sides.",
  ["Check a proposed reversal","For ~v=5-2t~, the velocity is zero at ~5/2~ s. The values at 2 s and 3 s are 1 and −1 m/s. The particle reverses and its acceleration is −2 m/s²."]);
ask("Take the two derivatives in order","For ~s=-t^3+3t^2+9t-7~, give velocity in m/s and acceleration in m/s² at 2 s.",slope,clock(2,6),[9,-6],
  "Keep the minus sign on the cubic term.","The velocity is ~-3t^2+6t+9~, giving ~-12+12+9=9~ m/s at 2 s.",
  "The acceleration is ~-6t+6~, giving −6 m/s². The particle is moving right and slowing.","ordered");
ask("Classify the stop","A particle has ~v=4t^2-12t+9~ m/s. Give the instant t in seconds when it is at rest and the number of reversals during ~0<t<6~.",rest,clock(1.5,7,1),["3/2",0],
  "Express the velocity as a perfect square.","The velocity is ~(2t-3)^2~, which vanishes at ~t=3/2~ s.",
  "Both sides of that instant give positive velocities. The particle comes momentarily to rest and makes zero reversals.","ordered");
ask("Analyse the second turn","A vehicle follows ~s=2t^3-15t^2+24t-8~ over the first 6 seconds. At its second reversal, give its displacement from O in metres and then its acceleration in m/s².",rest,clock(4,8),[-24,18],
  "Use the later of the two sign-changing zeros of velocity.","The derivative ~6t^2-30t+24=6(t-1)(t-4)~ changes sign at 1 and 4 s. At 4 s, ~s=128-240+96-8=-24~ m.",
  "The acceleration is ~12t-30~. At 4 s it is 18 m/s². The vehicle turns to the right while still left of O.","ordered");

export const amMotionDerivativesDeck=assemble(additionalLessons[114],groups,cards,{model:track,seed:clock(3,2)},{
  hook:"A robot is three metres to the left of its charger. How could it have positive velocity and still be on the left?",
  objective:"Use displacement and its derivatives to find velocity, speed and acceleration and to explain a change of direction.",
  success:"I can connect the slope at an instant to a physical rate and distinguish reaching the origin, stopping and reversing.",
  codes:"0606 · 14.14 · Displacement, velocity and acceleration",
  homework:"For ~s=8-6t+t^2~, find the position and acceleration at rest. For ~v=t^2-7t+10~, give both reversal times and the direction between them. For ~s=5-2e^{-t}~, find velocity and acceleration at zero and explain what happens to the speed for positive t.",
  examples,notes:[
    ["Position","s is measured from a fixed origin in metres. Right is positive."],
    ["Velocity","The slope of displacement against time gives signed velocity in m/s."],
    ["Acceleration","Differentiate velocity to get acceleration in m/s²."],
    ["Rest","Solve v = 0 and check the time window. Check both sides for a reversal."],
    ["Speed","Use the magnitude of velocity. Compare signs to decide when speed increases."]
  ]
});
