import {additionalLessons} from "./public-additional-lessons";
import type {AmMotionDistanceModel} from "./public-am-motion-distance-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMotionDistanceModel>();
const track="amTrackJourney",turn="amJourneyTurns",fold="amJourneySpeed",parts="amJourneyParts",mean="amJourneyAverage";
const start=(...v:number[])=>[...v,0];

const finish=(i:number,g=0)=>start(12,i,g);

section("Trace the whole path",undefined,9,[1,2,3],
  "A particle moves along a straight track with right positive. Its position s is measured in metres from a fixed origin O. The change from p to q seconds is ~s(q)-s(p)~ and can be negative. Distance travelled counts every metre, including any retracing. Read the rows of the track in time order and compare the start and finish.",
  ["A trip to a gate and back","A robot starts at −2 m, moves to 5 m, then finishes at 1 m. The changes are ~5-(-2)=7~ m and ~1-5=-4~ m. Its position has changed by 3 m, while the path length is ~7+4=11~ m."]);
ask("Read the starting mark","A trolley starts at −5 m and travels right at 3 m/s for 4 seconds. Give its change of position and its final position, in metres.",track,finish(1),[12,7],
  "First find how far the trolley goes in the positive direction.","The change of position is ~3\\times4=12~ m.",
  "Add the change to the starting coordinate. The final position is ~-5+12=7~ m.","ordered");
ask("Keep a leftward journey positive in length","A robot starts at 8 m with a constant velocity of −2 m/s. Over the first 5 seconds, give its signed change of position and the distance it travels, in metres.",track,finish(2),[-10,10],
  "A journey to the left contributes a negative change.","The signed change is ~(-2)\\times5=-10~ m, giving a final position of −2 m.",
  "The direction is constant, so the distance is the magnitude of the change, 10 m.","ordered");
ask("Return to the same point","A particle starts at O with ~v=4-2t~ m/s for ~0\\le t\\le4~. Select all true statements.",track,finish(3,2),"It returns to O at 4 s.|It travels 8 m.",
  "Use the two triangles on the velocity graph.","The velocity vanishes at 2 s. The first triangle gives a rightward change of ~\\tfrac12(2)(4)=4~ m. The second gives −4 m.",
  "The changes cancel, so the particle returns to O. The two lengths add to 8 m.",
  ["It returns to O at 4 s.","It travels 8 m.","It stays still throughout.","It moves left for the first 2 s."]);
ask("Distinguish a turn from the finish","A cart starts at 5 m and moves with ~v=2t-6~ m/s for 4 seconds. Give its position at the turn and its final position, in metres.",track,finish(4),[-4,-3],
  "A turn occurs when velocity changes sign.","The velocity changes from negative to positive at 3 s. With ~s(0)=5~, integration gives ~s=t^2-6t+5~.",
  "The turn is at ~s(3)=9-18+5=-4~ m. The final position is ~s(4)=16-24+5=-3~ m.","ordered");
ask("Begin the measurement later","A slider starts at 10 m at time zero and moves with ~v=-3~ m/s. For the interval from 1 to 4 s, give the distance travelled and then the final position in metres.",track,finish(5),[9,-2],
  "The measurement lasts three seconds, although the clock finishes at four.","The distance on the chosen interval is ~3(4-1)=9~ m. At 1 s the slider was at 7 m.",
  "It moves left throughout, so the final position is ~7-9=-2~ m.","ordered");

section("Locate genuine reversals",undefined,10,[6,7,9],
  "Start with velocity. Differentiate if the given function is position. Solve ~v=0~, reject times outside the interval and check signs between consecutive zeros. Only an interior change of direction requires you to switch the sign of the integral. A zero at the start or end is already a boundary.",
  ["Check the time window","For ~v=(t-2)(t-6)~ on ~[1,5]~, the only zero inside the window is 2. The signs at 1 and 3 are positive and negative. Make two legs, from 1 to 2 and from 2 to 5."]);
ask("Find two changes of direction","A particle has ~v=t^2-5t+4~ m/s over the first 6 seconds. Give the two reversal times in increasing order.",turn,finish(1),[1,4],
  "Factor the velocity before testing its sign.","The factorisation is ~(t-1)(t-4)~. The zeros are 1 and 4 s.",
  "The velocity is positive before 1 s, negative between 1 and 4 s, and positive afterwards. Both zeros mark turns.","ordered");
ask("Pass through a momentary stop","A particle has ~v=(t-2)^2~ m/s on ~[0,4]~. Give its number of reversals and its total distance in metres.",turn,finish(2),[0,"16/3"],
  "Check the signs either side of the repeated root.","Velocity is non-negative with just one zero at 2 s. The particle continues right after stopping momentarily. There are no reversals.",
  "Use one integral of speed. It gives ~[(t-2)^3/3]_0^4=8/3-(-8/3)=16/3~ m.","ordered");
ask("Count the start only once","Consider ~v=t(t-3)~ m/s from 0 to 6 s. Give the number of instants at rest, including the endpoints, then the number of interior reversals.",turn,finish(3),[2,1],
  "One zero is the start of the observation.","The velocity is zero at 0 and 3 s. These are two stationary instants.",
  "The factor t is positive inside the interval. The sign changes only at 3 s, giving one interior reversal.","ordered");
ask("Exclude a turn before observation","For ~v=t^2-6t+5~ m/s, consider only ~2\\le t\\le6~. Give the time of the reversal in seconds and the velocity at 3 s in m/s.",turn,finish(4),[5,-4],
  "Do both zeros belong to the observed interval?","The zeros of ~(t-1)(t-5)~ are 1 and 5. Only 5 is inside this interval, with the velocity changing from negative to positive.",
  "At 3 s the velocity is ~(3-1)(3-5)=-4~ m/s.","ordered");
ask("Start with the position rule","A shuttle has ~s=-t^3+9t^2-15t+4~ m for ~0\\le t\\le6~. It travels right for ~p<t<q~. Give the endpoints p and q of this full interval.",turn,finish(5),[1,5],
  "A positive position does not guarantee motion to the right.","Differentiate to find ~v=-3t^2+18t-15=-3(t-1)(t-5)~.",
  "The product of the two linear factors is negative between 1 and 5. Multiplication by −3 makes the velocity positive there.","ordered");

section("Turn velocity into speed",undefined,11,[11,12,13,15],
  "Choose Velocity and then Speed in the model. Speed is ~\\lvert v\\rvert~, so reflect any part below the time axis. Integrating velocity gives a signed change. Integrating speed gives the total distance. Split at each reversal before adding the magnitudes. You can also use the area of triangles when the graph is straight.",
  ["Two unequal triangles","With ~v=2t-4~ on ~[0,5]~, the leftward distance is ~\\tfrac12(2)(4)=4~ m. The rightward distance is ~\\tfrac12(3)(6)=9~ m. The signed change is 5 m and the distance is 13 m."]);
ask("Reflect the second triangle","A cart has ~v=6-2t~ m/s from 0 to 6 s. Give the signed change of position and the distance travelled in metres.",fold,finish(1,1),[0,18],
  "Split the graph at the zero of the velocity.","The velocity is zero at 3 s. The positive area is ~\\tfrac12(3)(6)=9~ m and the negative contribution is −9 m.",
  "The change is zero. Reflecting the lower triangle gives total distance ~9+9=18~ m.","ordered");
ask("Measure a short leftward leg","A particle moves with ~v=3t-3~ m/s from 0 to 4 s. Give the leftward distance and the total distance, both as positive lengths in metres.",fold,finish(2,1),["3/2",15],
  "The sign changes after the first second.","Up to 1 s the leftward distance is ~\\tfrac12(1)(3)=3/2~ m. From 1 to 4 s the rightward distance is ~\\tfrac12(3)(9)=27/2~ m.",
  "The path length is ~3/2+27/2=15~ m.","ordered");
ask("Keep a fractional turn time","A trolley moves with ~v=4t-10~ m/s over the first 6 seconds. Give the reversal time in seconds and the total distance in metres.",fold,finish(3),["5/2",37],
  "Solve the velocity equation without rounding.","The turn time is ~t=10/4=5/2~ s. The leftward triangle has area ~\\tfrac12(5/2)(10)=25/2~ m.",
  "At 6 s the speed is 14 m/s. The rightward triangle has area ~\\tfrac12(7/2)(14)=49/2~ m. The total is 37 m.","ordered");
ask("Read a later window on the graph","For ~v=2-t~ m/s from 1 to 5 s, calculate the signed position change and the total distance in metres.",fold,finish(4,1),[-4,5],
  "Find both triangle bases using the actual time window.","The velocity changes sign at 2 s. The contributions are ~\\tfrac12(1)(1)=1/2~ m and ~-\\tfrac12(3)(3)=-9/2~ m.",
  "The signed sum is −4 m. Adding the two magnitudes gives 5 m.","ordered");
ask("Avoid splitting at the origin","A slider has ~s=t^2-6t+8~ m over the first 6 seconds. Give the time of its only turn in seconds and the total distance in metres.",fold,finish(5),[3,18],
  "Separate the zeros of displacement from the zeros of velocity.","The slider passes O at 2 and 4 s. The derivative ~v=2t-6~ changes sign only at 3 s.",
  "The positions at 0, 3 and 6 s are 8, −1 and 8 m. The lengths are 9 m and 9 m, giving 18 m.","ordered");

section("Add three legs in order",undefined,12,[16,17,18,20],
  "If there are two reversals, list four times in order. Evaluate the position or a primitive of velocity at all four times, subtract consecutive readings and add the three lengths. Another check uses the rightward distance R and leftward distance L. The path length is ~R+L~ and the change of position is ~R-L~.",
  ["Three readings after the start","Suppose the positions at the start, both turns and the finish are 2, 8, −3 and 1 m. The legs are ~+6,-11,+4~ m. The net change is −1 m, while the total distance is 21 m. Check that ~R=10~ and ~L=11~."]);
ask("Keep the middle leg","For ~v=3(t-1)(t-3)~ m/s over ~0\\le t\\le4~, give the signed change of position and the total distance in metres.",parts,finish(1,2),[4,12],
  "Evaluate one primitive at 0, 1, 3 and 4 s.","The velocity changes sign at 1 and 3 s. A primitive is ~F=t^3-6t^2+9t~. The four readings are ~0,4,0,4~.",
  "The three changes are 4, −4 and 4 m. Their sum is 4 m and the sum of the lengths is 12 m.","ordered");
ask("Combine the two rightward legs","A particle moves with ~v=t^2-6t+8~ m/s on ~[0,6]~. Give the total rightward distance followed by the whole distance in metres.",parts,finish(2),["40/3","44/3"],
  "Use the signs of the factors ~t-2~ and ~t-4~.","The particle moves right, left, then right. A primitive ~t^3/3-3t^2+8t~ gives ~0,20/3,16/3,12~ at 0, 2, 4 and 6 s.",
  "The outer legs each cover ~20/3~ m. The middle leg covers ~4/3~ m. Thus the rightward total is ~40/3~ m and the whole distance is ~44/3~ m.","ordered");
ask("Calculate directly from four positions","A rail vehicle has ~s=-2t^3+15t^2-24t+9~ m on ~[0,6]~. Give its final position and the total distance in metres.",parts,finish(3,2),[-27,90],
  "Differentiate to locate the turns, then use the original rule.","The velocity is ~-6(t-1)(t-4)~, with turns at 1 and 4 s. The positions at 0, 1, 4 and 6 s are 9, −2, 25 and −27 m.",
  "The final coordinate is −27 m. The leg lengths are ~11,27,52~ m, which sum to 90 m.","ordered");
ask("Use two turns after a delayed start","An observer records ~v=-3(t-2)(t-5)~ m/s from 1 to 7 s. Find the total distance over that observation in metres.",parts,finish(4),45,
  "The first leg begins at 1 s.","The turns are at 2 and 5 s. A primitive is ~-t^3+21t^2/2-30t~. At 1, 2, 5 and 7 s its values are ~-41/2,-26,-25/2,-77/2~.",
  "The lengths are ~11/2,27/2,26~ m. Adding them gives 45 m.");
ask("Reconstruct rightward and leftward distances","For ~v=3(t-1)(t-5)~ over the first 6 s, the total distance is 46 m and the net change is −18 m. Give the rightward distance and then the leftward distance as positive lengths.",parts,finish(5,2),[14,32],
  "Add and subtract the two equations for R and L.","Solve ~R+L=46~ and ~R-L=-18~. Adding gives ~2R=28~, hence ~R=14~ m.",
  "Then ~L=46-14=32~ m. The middle leg is the longer leftward journey.","ordered");
ask("Use consecutive stationary times","The velocity is ~v=-2t^2+12t-16~ m/s. Find the distance in metres travelled from 2 to 4 s, when the particle is at rest at both endpoints.",parts,finish(6),"8/3",
  "Look for any further zero inside the interval.","The factorisation ~-2(t-2)(t-4)~ gives positive velocity throughout the interior. A single integral gives the distance.",
  "Use ~[-2t^3/3+6t^2-16t]_2^4=-32/3-(-40/3)=8/3~ m.");

section("Compare average speed and average velocity",undefined,11,[22,23,24,26],
  "Divide total distance by elapsed time for average speed. Divide the signed change in position by the same elapsed time for average velocity. Their magnitudes agree if all motion is in one direction. If there is motion in both directions, average speed is greater than the magnitude of average velocity.",
  ["One timing gate","A runner goes 12 m right and 8 m left in 5 s. Average speed is ~(12+8)/5=4~ m/s. Average velocity is ~(12-8)/5=4/5~ m/s. The runner ends to the right of the start."]);
ask("Average a return journey","With ~v=8-4t~ m/s over the first 4 s, give average velocity and then average speed in m/s.",mean,finish(1,2),[0,4],
  "The two triangles have equal area.","The velocity vanishes at 2 s. Each leg has length ~\\tfrac12(2)(8)=8~ m. The position change is zero and the total distance is 16 m.",
  "Divide each by 4 s. The average velocity is zero and the average speed is 4 m/s.","ordered");
ask("Keep the direction of the average velocity","For ~v=t-4~ m/s over ~[0,6]~, give the average velocity and then the average speed in m/s.",mean,finish(2,2),[-1,"5/3"],
  "Find the two positive lengths before combining them.","The leftward triangle gives ~\\tfrac12(4)(4)=8~ m. The rightward one gives ~\\tfrac12(2)(2)=2~ m.",
  "Average velocity is ~(-8+2)/6=-1~ m/s. Average speed is ~(8+2)/6=5/3~ m/s.","ordered");
ask("Use elapsed time as the denominator","A particle has ~v=5-t~ m/s. Find its average speed in m/s from 2 to 6 s.",mean,finish(3,1),"5/4",
  "Subtract the start time from the finish time.","The particle reverses at 5 s. The distances before and after the turn are ~9/2~ m and ~1/2~ m.",
  "The total is 5 m and the duration is ~6-2=4~ s. The average speed is ~5/4~ m/s.");
ask("Compare magnitudes on one leg","The velocity is ~v=-2t-1~ m/s on ~[0,3]~. Which pair gives average velocity first and average speed second, in m/s?",mean,finish(4,2),"−4 and 4",
  "The velocity is negative everywhere in this interval.","The signed change is ~[-t^2-t]_0^3=-12~ m. The distance is 12 m because the motion is always to the left.",
  "Divide by 3 to get −4 m/s and 4 m/s. The magnitudes agree.",
  ["4 and 4","−4 and 4","−4 and −4","−12 and 12"]);
ask("Average a three-leg run","For ~v=3t^2-9t+6~ m/s over the first 4 seconds, give average velocity and then average speed in m/s.",mean,finish(5,2),[4,"17/4"],
  "Include the short return between the two turns.","The turns are at 1 and 2 s. A primitive ~t^3-9t^2/2+6t~ gives ~0,5/2,2,16~ at the four boundaries.",
  "The change is 16 m. The distance is ~5/2+1/2+14=17~ m. Division by 4 gives 4 m/s and ~17/4~ m/s.","ordered");
ask("Recover a hidden leg from an average","A cart starts at 2 m with ~v=2t-2~ m/s. Over 3 s its average speed is ~5/3~ m/s and it finishes at 5 m. How many metres did it travel to the left?",mean,finish(6,2),1,
  "Use the average speed to reconstruct the path length.","Total distance is ~3(5/3)=5~ m, while the net change is ~5-2=3~ m.",
  "Subtract ~R-L=3~ from ~R+L=5~. Then ~2L=2~, so the cart travelled 1 m left.");

section("Exit check",undefined,7,[28,29,30],
  "Mark the actual window on the time axis. Locate changes of direction, compute consecutive signed changes and choose whether to combine signs or lengths. Check that distance is at least the magnitude of the signed change.",
  ["Check a claimed result","A reported change of −9 m and distance of 7 m cannot both be correct. Since the finish is 9 m from the start, even a direct path would require at least 9 m."]);
ask("Measure a journey with a pause","For ~v=t^2-4t+4~ m/s from 1 to 4 s, give the time at which the particle is at rest and its total distance in metres.",turn,finish(6),[2,3],
  "Identify the repeated factor.","The velocity is ~(t-2)^2~. The particle stops at 2 s but never moves left.",
  "The path length is ~[(t-2)^3/3]_1^4=8/3-(-1/3)=3~ m.","ordered");
ask("Finish with unequal triangles","A particle has ~v=5t-10~ m/s for 6 seconds starting at ~t=0~. Give its signed change of position and total distance in metres.",fold,finish(6,1),[30,50],
  "The reversal divides the six seconds into two unequal times.","The turn is at 2 s. The first leg is 10 m left from ~\\tfrac12(2)(10)~. The second is 40 m right from ~\\tfrac12(4)(20)~.",
  "The signed change is ~-10+40=30~ m. The distance is ~10+40=50~ m.","ordered");
ask("Check the average from a position function","For ~s=4t^3-36t^2+81t+2~ m from 0 to 6 s, give the total distance in metres and the average speed in m/s.",mean,finish(7,2),[162,27],
  "Differentiate and factor the velocity. Keep both half-second times.","The derivative ~3(2t-3)(2t-9)~ changes sign at ~3/2~ and ~9/2~ s. At the start, the two turns and the finish the positions are ~2,56,2,56~ m.",
  "Each leg has length 54 m. The distance is ~3(54)=162~ m and the average speed is ~162/6=27~ m/s.","ordered");

export const amMotionDistanceDeck=assemble(additionalLessons[116],groups,cards,{model:track,seed:finish(3)},{
  hook:"A delivery robot returns to its charging point. Its position is unchanged. What should its distance counter show?",
  objective:"Locate reversals, use signed changes to calculate total distance and compare average velocity with average speed.",
  success:"I can justify every split and explain why the length of a journey can exceed the change in position.",
  codes:"0606 · 14.14 · Total distance and reversals",
  homework:"For ~v=9-3t~ on ~[0,5]~, calculate the signed change and total distance in metres. Find the distance for ~s=2t^3-9t^2-24t~ from 0 to 5 s. Given a total distance of 28 m and a change of −8 m in 4 s, find the rightward distance and average speed.",
  examples,notes:[
    ["Position","Subtract the initial coordinate from the final coordinate."],
    ["Reversal","Test the sign of velocity either side of each interior zero."],
    ["Distance","Add the positive lengths of the legs, including any part retraced."],
    ["Graph","The area under the speed graph gives distance."],
    ["Averages","Use the elapsed time for both average velocity and average speed."]
  ]
});
