import {additionalLessons} from "./public-additional-lessons";
import type {AmMotionIntegralsModel} from "./public-am-motion-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMotionIntegralsModel>();
const place="amInitialPlace",later="amLaterPlace",rate="amInitialRate",double="amDoubleMotion",change="amSignedTravel";
const start=(...v:number[])=>[...v,0];

const at=(t:number,i:number,stage=1)=>start(2*t,i,stage,0);

section("Use velocity to recover position",undefined,9,[1,2,4],
  "On a straight track, take right as positive. Write s for displacement from a fixed origin in metres and t for time in seconds. Velocity is ~v=\\mathrm ds/\\mathrm dt~, so integrate velocity to recover ~s=\\int v\\,\\mathrm dt~. Include a constant. The starting position fixes its value. Check the result by differentiating and by substituting the given time.",
  ["A scanner starts left of zero","The scanner starts at ~s=-4~ m with ~v=3t+2~ m/s. Integrating gives ~s=3t^2/2+2t+C~. The initial position gives ~C=-4~. At 2 s the change is ~6+4=10~ m and the position is ~10-4=6~ m."]);
ask("Find a change and a position","A cart has ~v=4+2t~ m/s and ~s(0)=-3~ m. Give its change of position in the first 3 seconds and its position at 3 s, in metres.",place,at(3,1),[21,18],
  "Find the integral from zero before using the starting position.","Integrate to get ~4t+t^2+C~. The change from 0 to 3 s is ~4(3)+3^2=21~ m.",
  "The cart started 3 m to the left of the origin. The final position is ~-3+21=18~ m.","ordered");
ask("Use a positive starting coordinate","A slider starts at ~s=7~ m and has ~v=5-t~ m/s. Find its position in metres at 4 s.",place,at(4,2),19,
  "The position at zero sets the constant.","Integrating gives ~s=5t-t^2/2+C~. Substituting ~t=0~ gives ~C=7~.",
  "At 4 s, ~s=20-8+7=19~ m. The derivative of the rule is ~5-t~ as required.");
ask("Integrate a quadratic velocity","A shuttle moves with ~v=3t^2-4t~ m/s. Its starting position is −2 m. Find its signed position at 3 s in metres.",place,at(3,3),7,
  "Increase each power by one and divide by the new power.","The position is ~s=t^3-2t^2+C~. The initial value fixes ~C=-2~.",
  "Evaluate at 3 s to obtain ~27-18-2=7~ m. Any leftward motion is already included in the signed change.");
ask("Explain a negative change","A robot starts at 9 m and travels at constant velocity −4 m/s for 3 seconds. Select all true statements.",place,at(3,4),"Its position changes by −12 m.|It ends 3 m left of the origin.",
  "Use a constant height on the velocity graph.","The integral is ~[-4t]_0^3=-12~ m. The final position is ~9-12=-3~ m.",
  "The magnitude of the velocity is 4 m/s. The robot passes through the origin and finishes on its left.",
  ["Its position changes by −12 m.","Its final position is −12 m.","It ends 3 m left of the origin.","Its speed is −4 m/s."]);
ask("Use a half-second reading","With ~v=6t^2-2~ m/s and ~s(0)=5~ m, write ~s=2t^3-2t+C~. Give C and then the position in metres at ~t=3/2~ s.",place,at(1.5,5),[5,"35/4"],
  "Cube the entire fraction when substituting.","The constant is ~C=5~. Differentiating the cubic gives ~6t^2-2~.",
  "At ~3/2~ s, ~s=2(27/8)-3+5=35/4~ m.","ordered");

section("Use an observation made later",undefined,10,[6,7,9],
  "A position measured at time r supplies ~s(r)~, even if the clock did not start there. For any primitive F of velocity, ~s(t)=F(t)+C~ and ~C=s(r)-F(r)~. Equivalently, add the signed change ~\\int_r^t v(u)\\,\\mathrm du~ to the known position. Moving the clock backwards reverses the limits.",
  ["A late reading on a moving belt","For ~v=4t-1~ and ~s(2)=3~, use ~s=2t^2-t+C~. At 2 s, ~3=8-2+C~, so ~C=-3~. At 1 s, ~s=2-1-3=-2~ m. The change from 1 to 2 s is 5 m."]);
ask("Find the missing start","The velocity is ~v=2t+3~ m/s. A detector records ~s(2)=9~ m. Find ~s(0)~ and ~s(4)~ in metres, in order.",later,at(4,1),[-1,27],
  "Substitute the reading at 2 s into the full position rule.","Integration gives ~s=t^2+3t+C~. Thus ~9=4+6+C~ and ~C=-1~.",
  "The start is −1 m. At 4 s the position is ~16+12-1=27~ m.","ordered");
ask("Use a reading on the left","A marker has ~v=10-4t~ m/s and ~s(1)=-1~ m. Give its initial position and its position at 3 s, both in metres.",later,at(3,2),[-9,3],
  "Keep the sign of the observed coordinate.","Write ~s=10t-2t^2+C~. At 1 s, ~-1=10-2+C~, so ~C=-9~.",
  "Thus ~s(0)=-9~ m and ~s(3)=30-18-9=3~ m.","ordered");
ask("Check two different times","For ~v=3t^2-12t+8~ m/s and ~s(3)=-6~ m, determine the initial position in metres and the signed change from 0 to 4 seconds in metres.",later,at(4,3),[-3,0],
  "Evaluate the primitive at 3 and 4 s separately.","Use ~F=t^3-6t^2+8t~. Since ~F(3)=27-54+24=-3~, the constant is ~-6-(-3)=-3~.",
  "The start is −3 m. As ~F(4)=64-96+32=0=F(0)~, the net change is zero. The particle has returned to its starting position.","ordered");
ask("Reverse the limits","A trolley has ~v=6t-5~ m/s and ~s(3)=10~ m. Which expression gives its position at 1 s?",later,at(1,4),"~10-\\int_1^3(6t-5)\\,\\mathrm dt~",
  "A forward integral gives the later coordinate minus the earlier coordinate.","The change from 1 to 3 s is ~[3t^2-5t]_1^3=12-(-2)=14~ m.",
  "Subtract this change from the later coordinate to find ~s(1)=10-14=-4~ m.",
  ["~10+\\int_1^3(6t-5)\\,\\mathrm dt~","~10-\\int_1^3(6t-5)\\,\\mathrm dt~","~\\int_3^1(6t-5)\\,\\mathrm dt~"]);
ask("Recover an early reading exactly","A carriage has ~v=3t^2+2~ m/s. Given ~s(2)=7~ m, calculate ~s(1/2)~ in metres.",later,at(.5,5),"-31/8",
  "Determine the constant at 2 s before evaluating at a half second.","The position is ~s=t^3+2t+C~. The reading gives ~7=8+4+C~, so ~C=-5~.",
  "The earlier position is ~1/8+1-5=-31/8~ m.");

section("Go from acceleration to velocity",undefined,10,[11,12,13,15],
  "Acceleration a is measured in m/s². Its integral over time is a change in velocity in m/s. With ~v(r)=w~, use ~v(t)=w+\\int_r^t a(u)\\,\\mathrm du~. Set the starting velocity to zero only if the particle starts from rest. In the model, the position can start at zero when its value is irrelevant.",
  ["Acceleration from a motor","Let ~a=4t-2~ and ~v(1)=5~. Integration gives ~v=2t^2-2t+C~. At 1 s the first two terms cancel, so ~C=5~ m/s. At 3 s the velocity is ~18-6+5=17~ m/s."]);
ask("Brake through zero velocity","A particle starts with velocity 11 m/s and has constant acceleration −3 m/s². At 5 s give its velocity and speed, in m/s.",rate,at(5,1,0),[-4,4],
  "Add the signed change of velocity to 11.","The change is ~-3(5)=-15~ m/s. The velocity is ~11-15=-4~ m/s.",
  "Speed is the magnitude, 4 m/s. The model continues with the same acceleration after the particle stops momentarily.","ordered");
ask("Use a changing acceleration","A particle has ~a=6t-4~ m/s² and ~v(0)=-1~ m/s. Give the change in velocity over the first 2 s and its final velocity, both in m/s.",rate,at(2,2,0),[4,3],
  "Evaluate the definite integral to find the change.","The change is ~[3t^2-4t]_0^2=12-8=4~ m/s.",
  "The initial velocity is negative. The new velocity is ~-1+4=3~ m/s.","ordered");
ask("Use a measured velocity","Given ~a=4-2t~ m/s² and ~v(1)=9~ m/s, calculate the initial velocity and then the velocity at 5 s, in m/s.",rate,at(5,3,0),[6,1],
  "An acceleration rule needs a velocity condition.","Write ~v=4t-t^2+C~. At 1 s this becomes ~9=4-1+C~, giving ~C=6~.",
  "The initial velocity is 6 m/s. At 5 s it is ~20-25+6=1~ m/s.","ordered");
ask("Work back before the sensor reading","Acceleration is ~a=2t+1~ m/s². The velocity at 3 s is 8 m/s. Give the velocities at zero and at 1 s, in m/s.",rate,at(1,4,0),[-4,-2],
  "The constant need not have the same sign as the reading.","Integrate to get ~v=t^2+t+C~. The known velocity gives ~8=9+3+C~, so ~C=-4~.",
  "At zero the velocity is −4 m/s. At 1 s it is ~1+1-4=-2~ m/s.","ordered");
ask("Predict a stopping time","A carriage has constant acceleration −4 m/s² and velocity 6 m/s at 2 s. Give its initial velocity in m/s and the time in seconds when it stops.",rate,at(3.5,5,0),[14,"7/2"],
  "Write a velocity rule before solving for rest.","Use ~v=-4t+C~ with ~6=-8+C~ to find ~C=14~ m/s.",
  "At rest ~14-4t=0~, so ~t=7/2~ s.","ordered");

section("Determine two constants",undefined,12,[16,17,19,21],
  "Use a velocity condition after the first integration. After the second integration, use a position condition. For example, if acceleration is a constant a, then ~v=at+u~ and ~s=at^2/2+ut+c~. Here u is the starting velocity and c the starting position. A change in u contributes a term proportional to time in s.",
  ["Two readings at different instants","Suppose ~a=6t~, ~v(1)=2~ and ~s(2)=9~ in SI units. Then ~v=3t^2+C~ and ~2=3+C~, so ~v=3t^2-1~. Now ~s=t^3-t+D~ and ~9=8-2+D~, so ~s=t^3-t+3~."]);
ask("Recover both readings after two seconds","A particle starts at position 2 m with velocity −3 m/s. Its acceleration is 4 m/s². At 2 s, give its velocity in m/s and position in metres.",double,at(2,1),[5,4],
  "The velocity constant becomes the coefficient of t in the position rule.","First ~v=4t-3~. Integrating again gives ~s=2t^2-3t+2~.",
  "At 2 s, ~v=8-3=5~ m/s and ~s=8-6+2=4~ m.","ordered");
ask("Integrate a varying rate twice","A runner on a line has ~a=6t-6~ m/s², ~v(0)=1~ m/s and ~s(0)=-5~ m. Give velocity in m/s and position in metres at 3 s.",double,at(3,2),[10,-2],
  "Use one initial value at each integration.","First ~v=3t^2-6t+1~. A second integration gives ~s=t^3-3t^2+t-5~.",
  "At 3 s, ~v=27-18+1=10~ m/s and ~s=27-27+3-5=-2~ m.","ordered");
ask("Combine a later velocity with an initial position","For ~a=2t~ m/s², the readings are ~v(1)=4~ m/s and ~s(0)=2~ m. Find the position at 3 s in metres.",double,at(3,3),20,
  "Use the reading at 1 s to determine the starting velocity.","Write ~v=t^2+C~. At 1 s, ~4=1+C~, so ~v=t^2+3~.",
  "The position is ~t^3/3+3t+2~. At 3 s it is ~9+9+2=20~ m.");
ask("Reconstruct the start from a single frame","A video frame at 2 s shows ~v=2~ m/s and ~s=9~ m. The acceleration is constantly −2 m/s². Give the starting velocity in m/s and starting position in metres.",double,at(0,4),[6,1],
  "Substitute the time of the frame into both rules.","From ~v=-2t+u~ we get ~2=-4+u~, giving ~u=6~. Then ~s=-t^2+6t+c~.",
  "At 2 s, ~9=-4+12+c~, so ~c=1~ m. The starting velocity was 6 m/s.","ordered");
ask("Integrate the constant term in velocity","Given ~a=12t-6~ m/s², ~v(0)=-2~ m/s and ~s(1)=6~ m, give the positions at 0 and 2 s, in metres.",double,at(2,5),[9,9],
  "The −2 in the velocity must also be integrated.","Use ~v=6t^2-6t-2~ and then ~s=2t^3-3t^2-2t+c~. The reading gives ~6=2-3-2+c~, hence ~c=9~.",
  "The positions are ~s(0)=9~ and ~s(2)=16-12-4+9=9~ m. Equal positions do not imply zero velocity.","ordered");
ask("Experiment with the initial readings","A cart has ~a=2~ m/s², ~v(0)=3~ m/s and ~s(0)=1~ m. In separate trials change one initial reading at a time. Select every true statement at 3 s.",double,at(3,6),"Raising v(0) by 2 m/s raises s(3) by 6 m.|Raising s(0) by 2 m leaves v(3) unchanged.",
  "Try both adjustment buttons while watching the position graph.","The original rules are ~v=2t+3~ and ~s=t^2+3t+1~. Adding 2 to the starting velocity adds ~2t~ to the position.",
  "At 3 s the first change adds 6 m. Adding 2 to the starting position adds 2 m throughout, with no change to velocity.",
  ["Raising v(0) by 2 m/s raises s(3) by 6 m.","Raising s(0) by 2 m leaves v(3) unchanged.","Raising s(0) by 2 m raises s(3) by 6 m."]);

section("Use definite integrals for changes",undefined,12,[22,23,24,27],
  "The integral of velocity from p to q gives ~s(q)-s(p)~. The integral of acceleration gives ~v(q)-v(p)~. A constant cancels when subtracting endpoint values. Keep the sign of each contribution. If you know the final reading, subtract the forward change to obtain the earlier reading.",
  ["A reversal during the interval","For ~v=6-3t~, the change from 1 to 4 s is ~[6t-3t^2/2]_1^4=0-9/2=-9/2~ m. The particle reverses at 2 s. The signed change remains valid because it combines rightward and leftward motion."]);
ask("Combine forward and backward motion","With ~v=8-4t~ m/s and ~s(1)=5~ m, give the signed change from 1 to 4 s and then the position at 4 s in metres.",change,at(4,1),[-6,-1],
  "The velocity changes sign, so part of the integral is negative.","Use ~[8t-2t^2]_1^4=0-6=-6~ m for the signed change.",
  "Add this to the earlier reading to get ~s(4)=5-6=-1~ m.","ordered");
ask("Interpret a zero integral of acceleration","From 1 to 3 s the acceleration is ~a=6t-12~ m/s² and ~v(1)=-3~ m/s. Which statement is true?",change,at(3,2,0),"The two endpoint velocities are equal.",
  "Compare the integral over the full interval with that over its first second.","The velocity change is ~[3t^2-12t]_1^3=-9-(-9)=0~. Hence ~v(3)=v(1)=-3~ m/s.",
  "At 2 s the velocity is ~-3+(-12+9)=-6~ m/s. It varies even though the endpoint values agree.",
  ["The particle is at rest throughout.","The two endpoint velocities are equal.","The acceleration is zero throughout."]);
ask("Use a final position to find an earlier one","Suppose ~v=3t^2-6t-3~ m/s and ~s(4)=12~ m. Give the integral of v from 4 to 1 s, then the position at 1 s, in metres.",change,at(1,3),[-9,3],
  "Check which time is the upper limit.","A primitive is ~F=t^3-3t^2-3t~. The integral is ~F(1)-F(4)=-5-4=-9~ m.",
  "Thus ~s(1)=12-9=3~ m. Integrating forward would give the opposite change.","ordered");
ask("Use a final velocity to work back","A particle has ~a=2-2t~ m/s² and ~v(4)=-5~ m/s. Give the forward velocity change from 1 to 4 s and the velocity at 1 s, in m/s.",change,at(1,4,0),[-9,4],
  "The forward change equals the later velocity minus the earlier velocity.","Use ~[2t-t^2]_1^4=-8-1=-9~ m/s. Thus ~-5-v(1)=-9~.",
  "Rearranging gives ~v(1)=4~ m/s. Moving backwards on the clock adds 9 m/s.","ordered");
ask("Find an average from a change","The rule is ~v=3t^2-6t+2~ m/s and ~s(1)=-3~ m. From 1 to 4 s give the average velocity in m/s and the final position in metres.",change,at(4,5),[8,21],
  "Divide the change of position by the elapsed time.","A primitive of v is ~t^3-3t^2+2t~. Its values at 1 and 4 s are 0 and 24. The change is 24 m.",
  "Average velocity is ~24/(4-1)=8~ m/s. The final position is ~-3+24=21~ m.","ordered");
ask("Compare two signed integrals","For ~a=4t-8~ m/s², ~v(1)=3~ m/s and ~s(1)=10~ m, give the velocity change in m/s and the position change in metres from 1 to 4 s.",change,at(4,6),[6,9],
  "The two changes come from integrating different functions.","The change in velocity is ~[2t^2-8t]_1^4=6~ m/s. Use the velocity reading to get ~v=2t^2-8t+9~.",
  "The change of position is ~[2t^3/3-4t^2+9t]_1^4=42-60+27=9~ m. This gives ~s(4)=19~ m.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Write the units beside each reading. Choose a velocity condition for the first integral of acceleration and a position condition for the next. Verify the final position rule by differentiating twice.",
  ["Check both conditions","For ~s=t^3+2t+5~, differentiating gives ~v=3t^2+2~ and ~a=6t~. The rule matches both ~s(0)=5~ and ~v(1)=5~. Checking the acceleration alone would leave two unknown constants."]);
ask("Reconstruct a journey through O","The velocity is ~v=6-2t~ m/s and the particle passes O at 2 s. Find its initial position and its position at 5 s, in metres.",later,at(5,6),[-8,-3],
  "Passing O sets the position at 2 s equal to zero.","The position is ~s=6t-t^2+c~. Thus ~0=12-4+c~, giving ~c=-8~ m.",
  "At 5 s, ~s=30-25-8=-3~ m.","ordered");
ask("Use both conditions with a linear acceleration","Given ~a=6t-2~ m/s², ~v(1)=7~ m/s and ~s(0)=-4~ m, calculate the velocity in m/s and the position in metres at 2 s.",double,at(2,7),[14,12],
  "Use the non-zero time in the velocity condition.","The velocity is ~v=3t^2-2t+6~ because ~7=3-2+6~. The position is ~s=t^3-t^2+6t-4~.",
  "Substituting 2 gives ~v=12-4+6=14~ m/s and ~s=8-4+12-4=12~ m.","ordered");
ask("Find the highest position on a lift track","A test lift moves vertically with up positive, ~a=-6~ m/s², ~v(1)=3~ m/s and ~s(2)=8~ m. Give the time in seconds and the height in metres at its highest point.",double,at(1.5,8),["3/2","35/4"],
  "Find both motion rules and test the sign of the velocity.","The velocity is ~v=9-6t~ and the position is ~s=9t-3t^2+2~. The velocity changes from positive to negative at ~t=3/2~ s.",
  "The maximum height is ~9(3/2)-3(9/4)+2=35/4~ m.","ordered");

export const amMotionIntegralsDeck=assemble(additionalLessons[115],groups,cards,{model:double,seed:at(3,6)},{
  hook:"Two carts have identical acceleration. How can they be six metres apart after three seconds if they started side by side?",
  objective:"Integrate velocity and acceleration, use observations to fix the constants and calculate signed changes over time.",
  success:"I can explain which observation fixes each constant and distinguish a change from the final reading.",
  codes:"0606 · 14.14 · Recovering motion by integration",
  homework:"Find ~s(3)~ for ~v=2t^2-1~ with ~s(0)=4~. Find ~v(0)~ for ~a=8-2t~ with ~v(3)=5~. Recover ~s(t)~ for ~a=6t+2~, ~v(1)=3~ and ~s(2)=5~. Use SI units.",
  examples,notes:[
    ["Velocity","Integrate acceleration and apply the velocity condition."],
    ["Position","Integrate velocity and apply the position condition."],
    ["Constants","A constant in velocity gives a term proportional to time in position."],
    ["Limits","Subtract the value at the lower limit from the value at the upper limit."],
    ["Units","Integrating m/s² over seconds gives m/s. Integrating m/s over seconds gives metres."]
  ]
});
