import {additionalLessons} from "./public-additional-lessons";
import type {AmMotionGraphsModel} from "./public-am-motion-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMotionGraphsModel>();
const position="amSketchDisplacement",velocity="amSketchVelocity",speed="amSketchSpeed",distance="amSketchDistance",acceleration="amSketchAcceleration";
const start=(...v:number[])=>[...v,0];

const graph=(k:number,i:number,g:number)=>start(k,i,g);

section("Sketch displacement against time",undefined,9,[1,2,4],
  "One clock can drive five different graphs. Use seconds along every horizontal axis. Start with displacement s in metres from a fixed origin O, taking right as positive. Mark the starting value, the finish, axis crossings and horizontal tangents. Use the sign of velocity to decide where the graph rises or falls. Choose Sketch to try your curve and Compare to check its shape.",
  ["A trolley turns before reaching O","For ~s=t^2-4t+6~ from 0 to 4 s, the starting and finishing heights are both 6 m. The velocity ~2t-4~ changes sign at 2 s, when ~s=2~ m. Sketch a smooth U through ~(0,6),(2,2),(4,6)~ above the axis."]);
ask("Place a straight displacement line","Sketch ~s=3t-4~ for ~0\\le t\\le4~. Give the vertical intercept in metres and the gradient in m/s.",position,graph(0,1,0),[-4,3],
  "Use two points to check the slope.","At zero the height is −4 m and at 4 s it is 8 m. Join the points with a straight line.",
  "The gradient is ~[8-(-4)]/4=3~ m/s. The particle travels right even before the line crosses the time axis.","ordered");
ask("Mark a highest position","Sketch the displacement graph ~s=4+6t-t^2~ for ~0\\le t\\le6~. Give the time and displacement at the peak, in seconds and metres.",position,graph(6,2,0),[3,13],
  "Find the zero of the gradient.","The derivative ~v=6-2t~ changes from positive to negative at 3 s. At that time ~s=4+18-9=13~ m.",
  "Sketch a downward parabola from 4 m back to 4 m with a horizontal tangent at ~(3,13)~.","ordered");
ask("Mark a turn and an axis crossing","For ~s=t^2-4t-5~ on ~[0,6]~, sketch the graph and give the time of the turn followed by the time it crosses the axis.",position,graph(4,3,0),[2,5],
  "The two events use different equations.","The derivative ~2t-4~ vanishes at 2 s, where the graph has a minimum at −9 m.",
  "The rule factors as ~(t-5)(t+1)~. Only 5 s is in the interval. The graph crosses the axis on its rising branch.","ordered");
ask("Sketch a flat point without a turn","A cart follows ~s=2(t-2)^3+3~ from 0 to 4 s. Select every feature of its displacement graph.",position,graph(6,4,0),"A horizontal tangent at 2 s|Rising on both sides of 2 s",
  "Test the sign of the derivative either side of 2 s.","Here ~v=6(t-2)^2~. It vanishes at 2 s but is positive on both sides.",
  "The graph rises through ~(2,3)~ with a horizontal tangent. It flattens and then steepens, without turning back.",
  ["A horizontal tangent at 2 s","A local maximum at 2 s","Rising on both sides of 2 s","An axis crossing at 2 s"]);
ask("Sketch a cubic with two turns","Sketch ~s=-t^3+6t^2-9t+5~ for ~0\\le t\\le4~. Give the displacement at the first and second turns in time order.",position,graph(3,5,0),[1,5],
  "Factor the gradient and label the times first.","The velocity is ~-3(t-1)(t-3)~. Its signs are negative, positive and negative. The first turn is a minimum at 1 s and the second a maximum at 3 s.",
  "Evaluate ~s(1)=1~ m and ~s(3)=5~ m. The graph starts at 5 m, falls, rises and ends at 1 m.","ordered");

section("Build a velocity graph from gradients",undefined,10,[6,7,8],
  "Plot the instantaneous gradient of s as the height of v at the same time. A rising displacement graph gives positive velocity. A falling one gives negative velocity. Place a zero on the velocity graph below each stationary point of the displacement graph. Check the signed area under v against the change of s.",
  ["A straight line through zero velocity","For ~s=8-2t+t^2/2~, the gradient is ~v=t-2~. On ~[0,4]~ draw the line through ~(0,-2),(2,0),(4,2)~. Its two triangle areas cancel, consistent with ~s(0)=s(4)=8~."]);
ask("Choose two anchors for velocity","Given ~s=2+t^2-6t~ for the first 6 s, sketch the velocity graph. Give the initial velocity in m/s and the time in seconds of its zero.",velocity,graph(6,1,1),[-6,3],
  "Read the gradient of the displacement curve.","The derivative is ~v=2t-6~. At ~t=0~ it gives −6 m/s and it vanishes at 3 s.",
  "Draw the rising line through ~(0,-6),(3,0),(6,6)~. The zero lines up with minimum displacement.","ordered");
ask("Match a journey to a graph","A platform has ~s=7-2t~ m from 0 to 4 s. Which velocity graph matches this motion?",velocity,graph(6,2,1),"A horizontal line at −2 m/s",
  "Each second the position falls by the same amount.","The displacement line has gradient −2 everywhere, even where s passes through zero.",
  "Draw the horizontal velocity line at −2 m/s. The platform continues to the left at constant speed.",
  ["A falling line starting at 7 m/s","A horizontal line at −2 m/s","A horizontal line at 2 m/s"]);
ask("Place the vertex of the velocity parabola","For ~s=t^3-6t^2+9t+5~ on ~[0,4]~, sketch v against t. Give the time and velocity at the minimum of this graph.",velocity,graph(6,3,1),[2,-3],
  "Find the midpoint between the two zeros of v.","Differentiating gives ~v=3(t-1)(t-3)~. The velocity parabola opens upwards and crosses at 1 s and 3 s.",
  "The vertex is at 2 s with ~v(2)=-3~ m/s. Draw a smooth curve from 9 m/s back to 9 m/s.","ordered");
ask("Read gradient and area on the same graph","For ~v=5-2t~ on ~[0,6]~, sketch the line. Give its gradient in m/s², then the signed position change in metres.",velocity,graph(12,4,1),[-2,-6],
  "The graph runs from 5 m/s down to −7 m/s.","The gradient is ~(-7-5)/6=-2~ m/s². The time axis is crossed at ~5/2~ s.",
  "The signed area is ~[5t-t^2]_0^6=30-36=-6~ m. The larger part lies below the axis.","ordered");
ask("Shade the interval of leftward motion","Sketch ~v=t^2-4t+3~ for ~0\\le t\\le4~. Give the endpoints of the interval where the motion is to the left.",velocity,graph(6,5,1),[1,3],
  "Look for the part of the velocity graph below the time axis.","The velocity is ~(t-1)(t-3)~. Draw a parabola with zeros 1 and 3 s and minimum velocity −1 m/s at 2 s.",
  "Its negative part lies between 1 and 3 s. The particle travels left there.","ordered");

section("Reflect to sketch speed",undefined,10,[11,12,13,14],
  "Speed is the magnitude of velocity. Keep the parts of v above the axis and reflect the parts below. Mark the same zeros on both graphs. A crossing with non-zero gradient becomes a corner on the speed graph. A smooth contact can stay smooth. The area under speed is distance travelled.",
  ["A corner at a change of direction","For ~v=4-t~ from 0 to 6 s, the speed graph follows ~4-t~ to ~(4,0)~, then rises as ~t-4~ to ~(6,2)~. The two gradients at the corner are −1 and 1."]);
ask("Draw a V from a straight line","A particle has ~v=3t-6~ for the first 4 s. Sketch speed against time. Give the time at the lowest point and the speed at 4 s.",speed,graph(6,1,2),[2,6],
  "Reflect the part of the line below the time axis.","The initial velocity is −6 m/s, so the speed starts at 6 m/s. The velocity vanishes at 2 s.",
  "Draw straight segments through ~(0,6),(2,0),(4,6)~. The final speed is 6 m/s.","ordered");
ask("Turn a displacement curve into speed","Given ~s=8t-t^2-1~ from 0 to 6 s, sketch speed. Give the time of the corner and the speed at 5 s.",speed,graph(10,2,2),[4,2],
  "Differentiate before reflecting any part of a graph.","The velocity ~8-2t~ crosses zero at 4 s. Speed follows this line to the corner, then follows ~2t-8~.",
  "At 5 s the velocity is −2 m/s, so the speed is 2 m/s. The graph ends at 4 m/s.","ordered");
ask("Reflect a curved middle section","For ~v=t^2-6t+8~ on ~[0,6]~, sketch speed. Between its two zeros the speed has a local maximum. Give that time and the speed there.",speed,graph(6,3,2),[3,1],
  "The middle of the velocity parabola is below the axis.","The zeros are 2 and 4 s. The middle section has a minimum velocity of −1 m/s at 3 s.",
  "Reflection makes this a local maximum speed of 1 m/s at 3 s. Keep the outer parts of the parabola unchanged.","ordered");
ask("Decide whether a corner is needed","The velocity is ~v=-(t-1)^2~ on ~[0,4]~. Select all true statements about the speed graph and the motion.",speed,graph(3,4,2),"The speed graph is a smooth parabola.|The particle moves left on both sides of 1 s.",
  "The entire velocity graph lies on or below the time axis.","The speed is ~(t-1)^2~. Sketch an upward parabola with a horizontal tangent at ~(1,0)~.",
  "Velocity is negative before and after the pause, so there is no reversal and no corner in the speed graph.",
  ["The speed graph is a smooth parabola.","The speed has a sharp corner at 1 s.","The particle moves left on both sides of 1 s."]);
ask("Read an area after reflection","Sketch the speed for ~v=3-t~ on ~[0,6]~ and calculate the distance in metres from its graph.",speed,graph(12,5,2),9,
  "Mark the zero at 3 s and use both triangles.","The speed graph joins ~(0,3),(3,0),(6,3)~. Each triangle has area ~\\tfrac12(3)(3)=9/2~.",
  "Both areas contribute positively. The distance is 9 m.");

section("Accumulate distance from zero",undefined,12,[16,17,18,20],
  "Let D measure total distance since the clock started. Draw from ~(0,0)~ even when the particle starts away from O. The gradient is speed, so D never falls. A stationary instant gives a horizontal tangent. A flat interval would mean the particle stayed still for the whole interval.",
  ["Two legs without a drop","For ~v=t-2~ on ~[0,4]~, the speed falls from 2 to 0 and rises back to 2. The two triangle areas are each 2 m. Draw D through ~(0,0),(2,2),(4,4)~. It flattens at 2 s and then steepens."]);
ask("Sketch distance while displacement decreases","A vehicle has ~s=4-2t~ from 0 to 4 s. Give the gradient of its distance graph in m/s and its height in metres at 4 s.",distance,graph(12,1,3),[2,8],
  "Distance starts at zero and increases at the speed of the vehicle.","The velocity is −2 m/s, giving constant speed 2 m/s. Hence ~D=2t~.",
  "Draw a line of gradient 2 from ~(0,0)~ to ~(4,8)~. Crossing O does not affect this line.","ordered");
ask("Place the flattening point","For ~v=2t-4~ on ~[0,4]~, give the distance graph heights in metres at 2 s and 4 s.",distance,graph(6,2,3),[4,8],
  "Find the area under speed on each side of the zero.","The speed falls from 4 to 0, then returns to 4 m/s. Each half has area ~\\tfrac12(2)(4)=4~ m.",
  "The distance reaches 4 m at 2 s with zero gradient. It then rises to 8 m at 4 s.","ordered");
ask("Sketch two horizontal tangents","For ~v=(t-1)(t-3)~ on ~[0,4]~, sketch distance. Give its gradient at 2 s in m/s and its final height in metres.",distance,graph(6,3,3),[1,4],
  "Use the speed for the gradient and the signed changes for each leg.","At 2 s, ~v=-1~, so the gradient is 1. A primitive ~t^3/3-2t^2+3t~ gives ~0,4/3,0,4/3~ at 0, 1, 3 and 4 s.",
  "Each leg adds ~4/3~ m. The distance rises to 4 m, with horizontal tangents at 1 and 3 s.","ordered");
ask("Draw a steepening distance curve","Given ~v=-3t~ on ~[0,4]~, sketch distance. Give its height in metres and gradient in m/s at 3 s.",distance,graph(9,4,3),["27/2",9],
  "Use speed throughout the non-negative time interval.","The speed is ~3t~. Integrate from zero to get ~D=3t^2/2~. This upward parabola starts with a horizontal tangent.",
  "At 3 s, ~D=27/2~ m and its gradient is ~3(3)=9~ m/s.","ordered");
ask("Distinguish a pause from a flat interval","A particle moves with ~s=t^3-3t^2+3t+2~ for 4 s. Which statement describes the distance graph near 1 s?",distance,graph(3,5,3),"It rises on both sides of a horizontal tangent.",
  "Examine the zero of the speed.","The velocity ~3(t-1)^2~ is non-negative and vanishes only at 1 s. Here ~D=s-2~.",
  "Draw D through ~(1,1)~ with gradient zero at that one instant. D rises before and after the pause.",
  ["It falls for a short time.","It has a flat section lasting a second.","It rises on both sides of a horizontal tangent."]);
ask("Compare final heights","A cart has ~s=2+6t-3t^2/2~ on ~[0,4]~. Sketch displacement and distance separately. Give the final displacement and final distance in metres.",distance,graph(12,6,3),[2,12],
  "The two graphs begin at different heights.","The velocity ~6-3t~ changes sign at 2 s. The positions at 0, 2 and 4 s are 2, 8 and 2 m.",
  "The displacement returns to 2 m. The two 6 m legs make the final distance 12 m.","ordered");

section("Connect acceleration with the other graphs",undefined,11,[22,23,24,27],
  "The acceleration graph shows the gradient of velocity, in m/s². The integral of acceleration gives the signed change in velocity. Check whether a horizontal tangent on v lines up with a zero of a. Compare the signs of a and v to identify where a particle speeds up or slows down.",
  ["A constant slope","With ~v=2-3t~, the velocity graph is a straight line of gradient −3. Draw acceleration as a horizontal line at −3 m/s². Over 2 s the signed area is −6 m/s, which takes the velocity from 2 to −4 m/s."]);
ask("Choose the height of a constant graph","Given ~s=3t^2-8t+1~ on ~[0,4]~, sketch acceleration. Give its constant height in m/s² and the velocity at 2 s in m/s.",acceleration,graph(6,1,4),[6,4],
  "Find both derivatives before sketching.","The velocity is ~6t-8~ and its gradient is 6. Draw acceleration as a horizontal line at 6 m/s².",
  "At 2 s the velocity is ~12-8=4~ m/s. The area under acceleration has added 12 m/s to the initial velocity.","ordered");
ask("Locate a velocity peak from acceleration","For ~s=-t^3+6t^2~ on ~[0,4]~, sketch velocity and acceleration. Give the time and velocity at the peak of the velocity graph.",acceleration,graph(6,2,4),[2,12],
  "Find the change from positive to negative acceleration.","Here ~v=-3t^2+12t~ and ~a=12-6t~. Draw acceleration as a line through 12, 0 and −12 at 0, 2 and 4 s.",
  "The velocity peaks at 2 s with ~v=-12+24=12~ m/s. Its graph is a downward parabola with zeros at 0 and 4 s.","ordered");
ask("Measure a velocity change on an acceleration sketch","A particle has ~v=2t^2-8t+6~ on ~[0,4]~. Sketch a against t and find the signed change of velocity from 1 to 4 s in m/s.",acceleration,graph(12,3,4),6,
  "Subtract the triangle below the time axis from the one above.","The acceleration is ~4t-8~. It is −4 at 1 s, zero at 2 s and 8 at 4 s. The two signed areas are ~-\\tfrac12(1)(4)=-2~ and ~\\tfrac12(2)(8)=8~.",
  "The change is ~-2+8=6~ m/s, agreeing with ~v(4)-v(1)=6-0~.");
ask("Match a reversing trolley","The velocity is ~v=7-2t~ for ~0\\le t\\le6~. Select every true statement.",acceleration,graph(10,4,4),"Acceleration stays at −2 m/s².|Speed rises after 3.5 s.",
  "Think of the gradient of velocity and the height of speed.","The velocity graph is a falling straight line with constant gradient −2. It crosses the axis at ~7/2~ s.",
  "The speed graph then rises because the velocity becomes more negative. The acceleration line remains below the axis.",
  ["Acceleration stays at −2 m/s².","Acceleration changes sign at the turn.","Speed rises after 3.5 s.","Distance decreases after 3.5 s."]);
ask("Compare a zero of acceleration with rest","For ~s=t^3-9t^2+24t+2~ on ~[0,6]~, give the time in seconds when the acceleration graph crosses the axis and the velocity there in m/s.",acceleration,graph(6,5,4),[3,-3],
  "The slope of a velocity graph can vanish away from the time axis.","The derivatives are ~v=3t^2-18t+24~ and ~a=6t-18~. Sketch the acceleration line through ~(0,-18),(3,0),(6,18)~.",
  "At 3 s the velocity is ~27-54+24=-3~ m/s. The velocity has a minimum while the particle moves left.","ordered");
ask("Match two reversals to one acceleration zero","For ~v=-2t^2+8t-6~ over the first 4 seconds, give the number of reversals and then the number of zeros of acceleration.",acceleration,graph(6,6,4),[2,1],
  "Locate where the velocity crosses the axis and where its tangent is horizontal.","The velocity ~-2(t-1)(t-3)~ changes sign at 1 and 3 s. Draw its parabola with a peak at 2 s.",
  "The acceleration ~8-4t~ crosses zero just once, at 2 s. The two reversals correspond to zeros of velocity.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Use a common time scale and label the vertical axis of each sketch. Check zeros, turning points and endpoints before joining them. Draw the five graphs for the final journey and check them one at a time.",
  ["Check a proposed set of graphs","For a constant velocity of −3 m/s, displacement falls with gradient −3 and distance rises with gradient 3. Velocity and speed are horizontal at −3 and 3 respectively. Acceleration lies on the time axis."]);
ask("Mark a lowest point","Sketch ~s=2t^2-4t-6~ over the first 4 s. Give the time in seconds and the displacement in metres at the minimum.",position,graph(3,6,0),[1,-8],
  "Use the zero of the velocity.","The velocity is ~4t-4~. It changes from negative to positive at 1 s. Substitution gives ~s(1)=2-4-6=-8~ m.",
  "Draw the upward curve from −6 m down to −8 m, then through zero at 3 s and up to 10 m.","ordered");
ask("Check a journey with a return","A particle has ~v=2t-3~ and ~s(0)=5~. Sketch speed and distance up to 3 s. Give the distance travelled and the position at 3 s, in metres.",speed,graph(12,6,2),["9/2",5],
  "The velocity changes sign halfway through the interval.","The speed graph joins ~(0,3),(3/2,0),(3,3)~. Each triangle has area ~9/4~ m. The distance graph rises through ~9/4~ m at the turn and reaches ~9/2~ m.",
  "The signed areas cancel. The particle returns to its starting position, 5 m.","ordered");
ask("Connect all five sketches","For ~s=2t^3-21t^2+60t+2~ from 0 to 6 s, draw all five graphs. Give the speed when acceleration is zero in m/s and the distance travelled by 6 s in metres.",acceleration,graph(7,7,4),["27/2",90],
  "Align the turns of displacement with the zeros of velocity. Mark the vertex of velocity separately.","The velocity ~6(t-2)(t-5)~ crosses at 2 and 5 s. Acceleration ~12t-42~ vanishes at ~7/2~ s, where ~v=-27/2~ m/s. Reflect the negative arc for speed.",
  "Displacement runs through 2, 54, 27 and 38 m at 0, 2, 5 and 6 s. Draw distance rising through 0, 52, 79 and 90 m, with horizontal tangents at 2 and 5 s. The requested speed is ~27/2~ m/s.","ordered");

export const amMotionGraphsDeck=assemble(additionalLessons[117],groups,cards,{model:position,seed:graph(6,2,0)},{
  hook:"A train reverses at a signal. Which of its five motion graphs can fall, and which must keep rising or stay level?",
  objective:"Sketch and interpret displacement, distance, velocity, speed and acceleration against time for the same journey.",
  success:"I can label axes, match the five graphs using gradients and areas and explain where each graph rises, falls or flattens.",
  codes:"0606 · 14.15 · Sketching motion graphs",
  homework:"Draw all five graphs on the same time scale for ~s=6-3t~, ~s=t^2-2t+4~ and ~s=t^3-6t^2+9t-2~ on ~0\\le t\\le4~. Mark each reversal and check the final distance by integrating speed.",
  examples,notes:[
    ["Displacement","The height gives position relative to O. The gradient gives velocity."],
    ["Velocity","Read acceleration from its gradient and signed change of position from its area."],
    ["Speed","Reflect the parts of velocity below the time axis."],
    ["Distance","Start at zero. The gradient equals speed and cannot be negative."],
    ["Acceleration","Its signed area gives a change of velocity."]
  ]
});
