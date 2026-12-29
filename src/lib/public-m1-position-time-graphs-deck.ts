import {advancedLessons} from "./public-advanced-lessons";
import type {M1PositionGraphsModel} from "./public-m1-position-time-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1PositionGraphsModel>();
const origin="m1Origin",trip="m1Return",pause="m1Stopped",average="m1JourneyMean",tangent="m1Tangent";
const start=(...v:number[])=>[...v,0];

section("Choose an origin and a positive direction",undefined,9,[1,3,5],
  "Position s tells you where a particle is relative to an origin on a straight line. Choose the positive direction first. The displacement from A to B is the change in position ~s_B-s_A~. Moving the origin shifts both readings equally. Reversing the positive direction changes the signs. Distance is a non-negative length.",
  ["Two different origins","Take east as positive. A trolley goes from ~s=-7\\,\\mathrm m~ to ~s=5\\,\\mathrm m~. Its displacement is ~5-(-7)=12\\,\\mathrm m~. Move the origin 4 m east. The new readings are ~-11~ and 1 in metres, giving ~1-(-11)=12\\,\\mathrm m~ again."]);
ask("Locate the moving point","A particle starts 3 m left of O and moves 5 m right. With right positive, find its final position in metres relative to O.",
  origin,start(5,0,0),2,"Start with the signed position and add the change.",
  "The initial position is ~-3\\,\\mathrm m~. The displacement is ~+5\\,\\mathrm m~.",
  "The final position is ~-3+5=2\\,\\mathrm m~.");
ask("Cross the origin","A slider moves from position 8 m to position ~-6\\,\\mathrm m~. Find its signed displacement in metres.",
  origin,start(6,0,1),-14,"Subtract the initial position from the final one.",
  "The change in position is ~-6-8~ in metres.",
  "The displacement is ~-14\\,\\mathrm m~. The minus sign indicates the negative direction.");
ask("Shift the reference mark","With right positive, a carriage is at 12 m. The origin is moved 17 m to the right without moving the carriage. Find the new position in metres.",
  origin,start(4,1,0),-5,"The new reference mark lies beyond the carriage.",
  "Subtract the coordinate of the new origin from that of the carriage.",
  "The new reading is ~12-17=-5\\,\\mathrm m~, five metres left of the new origin.");
ask("Reverse the sign convention","A runner goes directly 23 m west. Find the signed displacements in metres with east positive and then with west positive.",
  origin,start(7,1,1),[-23,23],"The journey is the same in both descriptions.",
  "West is negative when east is positive, giving ~-23\\,\\mathrm m~.",
  "With west positive the displacement is ~+23\\,\\mathrm m~. The distance is 23 m either way.","ordered");
ask("Recover the start","A train model finishes at position ~-4\\,\\mathrm m~ after a displacement of ~-15\\,\\mathrm m~. What was its starting position in metres?",
  origin,start(1,0,1),11,"Rearrange final position minus initial position.",
  "If the initial position is a metres, then ~-4-a=-15~.",
  "Hence ~a=-4+15=11~. A move of 15 m in the negative direction confirms the end position.");

section("Accumulate distance through a turn",undefined,10,[6,7,9,10],
  "Displacement uses the endpoints only. To calculate distance, split the motion at each reversal and add the absolute change in position on each leg. Crossing the origin by itself does not mean reversing direction. A stationary interval contributes time but adds no distance.",
  ["One reversal and a crossing","A particle goes directly from ~-5~ to 9 and then back to 2, with positions in metres. Its displacement is ~2-(-5)=7\\,\\mathrm m~. Its distance is ~|9-(-5)|+|2-9|=14+7=21\\,\\mathrm m~. The reversal occurs at 9 m."]);
ask("Return to the starting mark","A trolley starts at ~-2\\,\\mathrm m~, travels directly to 6 m and returns directly to the start. Give its displacement and then distance in metres.",
  trip,start(8,0,0),[0,16],"Compare the endpoint with the start before adding the leg lengths.",
  "The final position equals the initial position, so the displacement is zero.",
  "Each leg is ~6-(-2)=8\\,\\mathrm m~. The total distance is 16 m.","ordered");
ask("Pass the start on the way back","A particle travels directly from 0 to 8 m and then directly to ~-4\\,\\mathrm m~. Give its signed displacement and its distance in metres.",
  trip,start(8,1,1),[-4,20],"The second leg goes beyond the starting point.",
  "The displacement is ~-4-0=-4\\,\\mathrm m~.",
  "The second leg has length ~|{-4}-8|=12\\,\\mathrm m~. The total is ~8+12=20\\,\\mathrm m~.","ordered");
ask("Track several turns","A cart moves along a rail through positions 3, 11, 5 and 9 metres in that order, moving directly between each pair. Find the distance travelled in metres.",
  trip,start(7,0,1),18,"Add three non-negative leg lengths.",
  "The successive changes are ~8,-6,4~ in metres.",
  "The distance is ~8+6+4=18\\,\\mathrm m~. The net displacement would be only 6 m.");
ask("Find the turning position","A robot starts at 2 m, travels to a mark beyond 7 m, then reverses and stops at 7 m. Its total distance is 17 m. Find the position of the turning mark in metres.",
  trip,start(4,0,0),13,"Let the unknown furthest position be x metres.",
  "The two leg lengths are ~x-2~ and ~x-7~. Hence ~2x-9=17~.",
  "Solving gives ~x=13~. The lengths 11 m and 6 m add to 17 m.");
ask("Separate the two directions","A particle covers 46 m along a straight line. Its displacement is ~-10\\,\\mathrm m~. Find the distance travelled in the positive direction and then the distance in the negative direction, in metres.",
  trip,start(7,1,0),[18,28],"Use the sum for total distance and the difference for displacement.",
  "If the two distances are p and n metres, then ~p+n=46~ and ~p-n=-10~.",
  "Adding gives ~2p=36~. Hence ~p=18~ and ~n=28~.","ordered");

section("Read straight segments and stops",undefined,11,[11,12,13,15],
  "On a position–time graph the vertical coordinate is position and the gradient is velocity. For a straight segment use ~v=\\frac{s_2-s_1}{t_2-t_1}~. A horizontal segment means rest. Negative position and negative velocity have different meanings. At a sharp corner the two one-sided gradients can disagree.",
  ["Above the axis and moving back","A straight segment joins ~t=2~ s, ~s=14~ m to ~t=8~ s, ~s=5~ m. The velocity is ~\\frac{5-14}{8-2}=-1.5\\,\\mathrm{m\\,s^{-1}}~. Position remains positive, but the particle moves towards smaller readings."]);
ask("Find the first gradient","A straight position graph runs from 2 m at 0 s to 6 m at 2 s. Give the signed velocity in metres per second during this segment.",
  pause,start(1,0,0),2,"Find the change in height per second.",
  "The position increases by ~6-2=4\\,\\mathrm m~ in 2 s.",
  "The gradient is ~\\frac42=2\\,\\mathrm{m\\,s^{-1}}~.");
ask("Measure the pause","A position–time graph is horizontal at 6 m from time 2 s until time 5 s. How many seconds is the particle stationary during this interval?",
  pause,start(3,0,0),3,"Read the horizontal width of the segment.",
  "The gradient is zero throughout the flat segment, so the velocity is zero.",
  "The duration is ~5-2=3~ seconds. The 6 m reading gives its location.");
ask("Move while the position is negative","A straight graph joins position ~-11\\,\\mathrm m~ at 3 s to position ~-2\\,\\mathrm m~ at 6 s. Find the signed velocity in metres per second.",
  pause,start(7,1,0),3,"Check whether the graph rises or falls.",
  "The position increases by ~-2-(-11)=9\\,\\mathrm m~ over 3 s.",
  "The gradient is ~\\frac93=3\\,\\mathrm{m\\,s^{-1}}~ despite the negative position readings.");
ask("Read a crossing time","A particle moves uniformly from position 12 m at 2 s to position ~-8\\,\\mathrm m~ at 7 s. Find the clock time in seconds when it crosses the origin.",
  pause,start(7,0,1),5,"Calculate how long the particle takes to cover the first 12 m of the segment.",
  "The velocity is ~\\frac{-8-12}{7-2}=-4\\,\\mathrm{m\\,s^{-1}}~.",
  "It takes 3 s to reach zero. The clock already read 2 s, so the crossing time is ~2+3=5~ seconds.");
ask("Interpret a sharp corner","An idealised position graph changes abruptly from a positive straight gradient to a horizontal line at ~t=2~ s. Which statement describes the gradient at exactly that corner?",
  pause,start(2,0,0),"There is no single gradient","Compare the gradients approached from the left and the right.",
  "Immediately before the corner the gradient is positive. Immediately afterwards it is zero.",
  "The two one-sided gradients differ. The idealised graph assigns no single instantaneous velocity at that corner.",
  ["It must equal zero","It is the mean of the two gradients","There is no single gradient"]);

section("Use the whole elapsed time",undefined,10,[16,18,20],
  "Average speed is total distance divided by elapsed time. Average velocity is displacement divided by elapsed time. It equals the gradient of the chord joining the two points on a position–time graph. Include stationary time in both denominators. Neither average is defined over a time interval of length zero.",
  ["Include the stop","A walker travels 36 m east in 12 s, waits for 6 s, then goes 12 m west in 6 s. In 24 s the distance is 48 m and the eastward displacement is 24 m. Average speed is ~2\\,\\mathrm{m\\,s^{-1}}~ and average velocity is ~1\\,\\mathrm{m\\,s^{-1}}~ east."]);
ask("Compare the two averages","A particle moves directly from ~-4\\,\\mathrm m~ to 4 m and back to 0 in a total of 8 s. Give its average velocity and then average speed in metres per second.",
  average,start(8,0,0),["1/2","3/2"],"The chord sees only the endpoints.",
  "The displacement is ~0-(-4)=4\\,\\mathrm m~. Average velocity is ~\\frac48=0.5\\,\\mathrm{m\\,s^{-1}}~.",
  "The two leg lengths total 12 m. Average speed is ~\\frac{12}{8}=1.5\\,\\mathrm{m\\,s^{-1}}~.","ordered");
ask("A journey with a rest","A cart goes 54 m in 9 s, waits for 4 s and moves a further 18 m in the same direction in 3 s. Find its average speed in metres per second over the full trip.",
  average,start(6,0,1),"9/2","Include all three intervals.",
  "The distance is ~54+18=72\\,\\mathrm m~. The elapsed time is ~9+4+3=16\\,\\mathrm s~.",
  "The average speed is ~\\frac{72}{16}=4.5\\,\\mathrm{m\\,s^{-1}}~.");
ask("A level chord","A position graph rises from ~-4\\,\\mathrm m~ to 4 m in 4 s, then falls to ~-4\\,\\mathrm m~ in the next 4 s. Find the average velocity and average speed for all 8 s in metres per second.",
  average,start(8,1,0),[0,2],"A horizontal chord can join the ends of a moving journey.",
  "The displacement is zero. Therefore the average velocity is zero.",
  "The distance is 16 m in 8 s, giving average speed ~2\\,\\mathrm{m\\,s^{-1}}~.","ordered");
ask("Find an unknown final position","At time 3 s a particle is at position 14 m. Over the interval ending at time 11 s its average velocity is ~-2.5\\,\\mathrm{m\\,s^{-1}}~. Find the final position in metres.",
  average,start(7,1,1),-6,"Multiply by the time difference to find the displacement.",
  "The elapsed time is 8 s, so the displacement is ~-2.5\\times8=-20\\,\\mathrm m~.",
  "The final position is ~14-20=-6\\,\\mathrm m~.");
ask("Check a proposed summary","A journey on a straight line lasts 10 s and has average speed ~3\\,\\mathrm{m\\,s^{-1}}~. Which displacements in metres are possible? Select all that apply.",
  average,start(4,0,0),"~-30~|~0~|~18~","The magnitude of displacement cannot exceed the distance.",
  "The total distance is 30 m. A displacement of ~-30~ m uses only negative travel. A return trip of 15 m each way gives zero.",
  "Moving 24 m forwards and 6 m back gives 18 m. A displacement of 34 m exceeds the available distance.",
  ["~-30~","~0~","~18~","~34~"]);

section("Follow the tangent on a curve",undefined,13,[21,22,25,27],
  "For a curved position–time graph, the gradient of the tangent at one instant gives the instantaneous velocity. Choose two well-separated points on the tangent. The speed is the magnitude of that velocity. To confirm a change of direction, check that the gradient changes sign.",
  ["Use points on the tangent","The tangent at 5 s passes through the graph-paper coordinates ~(3,11)~ and ~(7,3)~, in seconds and metres. Its gradient is ~\\frac{3-11}{7-3}=-2\\,\\mathrm{m\\,s^{-1}}~. The particle has speed ~2\\,\\mathrm{m\\,s^{-1}}~ and moves in the negative direction."]);
ask("Read a falling tangent","At 2 s the tangent to a position graph passes through ~(0,4)~ and ~(4,-4)~, with coordinates in seconds and metres. Find the signed velocity at 2 s in metres per second.",
  tangent,start(2,0,0),-2,"Use the tangent line even if its other points are away from the curve.",
  "The change along the tangent is ~-4-4=-8\\,\\mathrm m~ over 4 s.",
  "The instantaneous velocity is its gradient, ~\\frac{-8}{4}=-2\\,\\mathrm{m\\,s^{-1}}~.");
ask("Identify a smooth turn","The position graph has a smooth minimum at 4 s. Its gradient is negative just before and positive just after. Give the velocity at 4 s in metres per second.",
  tangent,start(4,0,0),0,"Look at the tangent at the bottom of the curve.",
  "The tangent is horizontal at the smooth minimum, giving gradient zero.",
  "The velocity is zero at that instant. The change of sign confirms a reversal.");
ask("Take the magnitude","The tangent at a particular time passes through ~(2,17)~ and ~(6,3)~, with time in seconds and position in metres. Find the speed at that time in metres per second.",
  tangent,start(7,1,0),"7/2","Use the absolute value of the signed gradient.",
  "The velocity is ~\\frac{3-17}{6-2}=-3.5\\,\\mathrm{m\\,s^{-1}}~.",
  "The speed is the magnitude ~3.5\\,\\mathrm{m\\,s^{-1}}~.");
ask("A stationary instant without a turn","A smooth position graph rises up to time 4 s, has a horizontal tangent at 4 s and keeps rising afterwards. What happens at 4 s?",
  tangent,start(4,0,1),"The particle is instantaneously at rest without reversing","Check the signs on both sides of the horizontal tangent.",
  "A horizontal tangent gives zero instantaneous velocity.",
  "The positive gradients on each side mean motion continues in the same direction. No interval of rest or reversal is implied.",
  ["The particle reverses direction","The particle is instantaneously at rest without reversing","The particle must remain still for one second"]);
ask("Use three points on a curve","A particle has position ~s=\\frac12(t-4)^2-2~ metres for ~0\\le t\\le8~ seconds. The only turn is at 4 s. Find the distance travelled between 2 s and 7 s in metres.",
  tangent,start(7,0,0),"13/2","Evaluate the position at both times and at the minimum.",
  "The readings are ~s(2)=0~, ~s(4)=-2~ and ~s(7)=\\frac52~ in metres.",
  "The two lengths are 2 m and ~\\frac92~ m. Their sum is ~\\frac{13}{2}\\,\\mathrm m~.");
ask("Read a steepening negative graph","At two instants the gradients of a position graph are ~-1.5~ and then ~-4~ in metres per second. Find the increase in speed in metres per second.",
  tangent,start(8,1,1),"5/2","Compare the magnitudes of the gradients.",
  "The speeds are 1.5 and 4 metres per second.",
  "The speed increases by ~4-1.5=2.5\\,\\mathrm{m\\,s^{-1}}~, although the signed velocity decreases.");
ask("Compare a chord and a tangent","A curved graph has ~s(1)=2~ and ~s(5)=10~ metres. At 5 s the tangent has gradient ~5\\,\\mathrm{m\\,s^{-1}}~. Give the average velocity from 1 to 5 s and then the instantaneous velocity at 5 s in metres per second.",
  tangent,start(5,0,1),[2,5],"Use the two readings for the first answer and the tangent for the second.",
  "The chord gradient is ~\\frac{10-2}{5-1}=2\\,\\mathrm{m\\,s^{-1}}~.",
  "The stated tangent gradient gives ~5\\,\\mathrm{m\\,s^{-1}}~ at the final instant.","ordered");

section("Check a journey against its graph",undefined,7,[28,29,30],
  "A vertical reading is a position, a change in reading is a displacement and a gradient is a velocity. Give units appropriate to the quantity. Check that the distance is at least the magnitude of displacement and that speed is non-negative.",
  ["A final consistency test","A particle moves directly from 6 m to 1 m and back to 4 m in 4 s. The distance is ~5+3=8\\,\\mathrm m~ and displacement is ~-2\\,\\mathrm m~. Average speed is ~2\\,\\mathrm{m\\,s^{-1}}~ while average velocity is ~-0.5\\,\\mathrm{m\\,s^{-1}}~."]);
ask("Exit · a single reversal","A slider travels directly from position 7 m to ~-5\\,\\mathrm m~ and then to 1 m. Give the displacement and distance in metres.",
  trip,start(6,1,0),[-6,18],"Use the start and finish once, then split the route at the turn.",
  "The displacement is ~1-7=-6\\,\\mathrm m~.",
  "The distances are 12 m and 6 m. Their sum is 18 m.","ordered");
ask("Exit · slope after a stop","A cart is at position 9 m from 2 s to 6 s. A straight line then joins this point to position ~-3\\,\\mathrm m~ at 10 s. Find its velocity at 8 s in metres per second.",
  pause,start(7,0,1),-3,"Use the segment containing 8 s.",
  "The moving part begins at 6 s and falls by 12 m in 4 s.",
  "Its constant velocity is ~\\frac{-12}{4}=-3\\,\\mathrm{m\\,s^{-1}}~.");
ask("Exit · include the wait","A walker travels 18 m right in 6 s, waits for 3 s and then moves 6 m left in 3 s. With right positive, give average velocity and average speed in metres per second for the entire journey.",
  average,start(8,0,1),[1,2],"Use the same total time in both calculations.",
  "The elapsed time is 12 s. The displacement is 12 m right, giving average velocity ~1\\,\\mathrm{m\\,s^{-1}}~.",
  "The distance is 24 m, giving average speed ~2\\,\\mathrm{m\\,s^{-1}}~.","ordered");

export const m1PositionGraphsDeck=assemble(advancedLessons.find(l=>l.id==="m1PositionGraphs")!,groups,cards,{model:origin,seed:start(0,0,0)},{
  hook:"A runner comes back to the start. How can the average velocity be zero after a fast run?",
  objective:"Choose a positive direction, distinguish distance from displacement and read velocity from straight and curved position graphs.",
  success:"I can follow a particle through a stop or a reversal, calculate both averages and distinguish position from gradient.",
  codes:"9709 Mechanics · 4.2 Kinematics · Position and time",
  homework:"Move directly from position 8 m to minus 6 m and then 3 m. Find distance and displacement. Sketch a position graph for 4 m right in 2 s, a 3 s wait and 6 m left in 3 s and find both averages. A tangent passes through the time and position readings (2, 13) and (8, 4) in seconds and metres. Find the velocity and speed.",
  examples,notes:[
    ["Origin","Declare which direction is positive."],
    ["Displacement","Subtract the starting position from the final one."],
    ["Distance","Split at changes of direction."],
    ["Averages","Include waiting in elapsed time."],
    ["Velocity","Read the local gradient."]
  ]
});
