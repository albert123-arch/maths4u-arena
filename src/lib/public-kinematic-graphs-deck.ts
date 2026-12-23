import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const distance="practical-graphs-distance",speed="practical-graphs-speed",line="practical-graphs-straight-rates",
  average="rates-average-journeys",units="rates-speed-units",gradient="coordinate-grid-gradients";

section("Read the vertical label",distance,3,[1,5],"All the ground journeys here follow a straight route on one side of a base. Vertical readings show distance from the base unless the label specifies total distance travelled. Join consecutive points with straight lines.",
  ["Return to a starting gate","Walk out to a point 3 km from the gate and come back 1 km. You are 2 km from the gate and have travelled 4 km in all."]);
ask("Launch from the harbour","A launch leaves its base at time 0 and moves steadily to 4 km from base at minute 10. It waits until minute 15. Give its distances from base at minutes 5 and 12, in km.",
  "kgTravel",[1,5,0],[2,4],"Read halfway along the first segment and then on the level segment.",
  "Half of the first 10 minutes gives half of 4 km, or 2 km.",
  "The launch stays at 4 km throughout minutes 10 to 15.","ordered");
ask("Read a stop","A launch reaches a pier at minute 10 and leaves at minute 15. A second stop lasts from minute 30 to minute 40. Give the lengths of the two stops in minutes.",
  "kgTravel",[1,12,0],[5,10],"Use the horizontal lengths of the two flat segments.",
  "The first gap is 15 − 10 = 5 minutes.",
  "The second is 40 − 30 = 10 minutes.","ordered");
ask("Between two piers","From minute 15 to minute 30 a launch travels steadily from 4 km to 10 km away from its base. Find the distance travelled on this leg and the distance from base at minute 25, in km.",
  "kgTravel",[1,25,0],[6,8],"At minute 25 the launch has completed ten of the fifteen minutes.",
  "The change is 10 − 4 = 6 km.",
  "Two thirds of the change is 4 km. Add it to the initial 4 to obtain 8 km.","ordered");
ask("Halfway home","A launch travels 10 km out, waits, then returns steadily between minutes 40 and 50. Give its distance from base and total distance travelled at minute 45 in km.",
  "kgTravel",[1,45,0],[5,15],"The return segment is half complete.",
  "It has come back 5 km, so it is 5 km from base.",
  "The outward 10 km and return 5 km give 15 km travelled.","ordered");
ask("An ending at zero","A launch goes from base to a point 10 km away and returns along the same route. At the finish, which statements hold?",
  "kgTravel",[1,50,0],"Distance from base is zero|The launch has travelled 20 km","Switch the vertical label at the final time.",
  "The final position is the base. Its distance from base is zero.",
  "The complete outward and return distances add to 20 km.",
  ["Distance from base is zero","The launch has travelled 20 km","The journey has zero length","The final segment has to be horizontal"]);

section("Read a timetable from a line",distance,2,[9],"Every point has two coordinates. To find a duration subtract its starting time. To find a distance on a return leg use the magnitude of the change.",
  ["A downhill segment","A straight segment from (8, 6) to (18, 2) shows a return of 4 km in 10 minutes when time is in minutes and distance from base in kilometres."]);
ask("A canal stop","A cyclist reaches 3 km from base after 12 minutes and stays there until minute 20. Give the duration of the stop and the distance from base at minute 18.",
  "kgTravel",[2,18,0],[8,3],"Check which coordinate stays fixed.",
  "The pause lasts 20 − 12 = 8 minutes.",
  "The distance coordinate remains 3 km.","ordered");
ask("Beyond the lock","During minutes 20 to 30 a cyclist moves steadily from 3 km to 8 km away. Find the distances from base at minutes 22 and 28 in km.",
  "kgTravel",[2,22,0],[4,7],"The line rises 5 km in 10 minutes.",
  "Two minutes add 1 km, taking the distance to 4 km.",
  "Eight minutes add 4 km, taking it to 7 km.","ordered");
ask("Turning on the path","A distance-from-base graph passes through (20, 3), (30, 8) and (40, 6) with straight joins. Give the time of the turn in minutes and the greatest distance from base during these stages in km.",
  "kgTravel",[2,30,0],[30,8],"Look for the change from increasing to decreasing.",
  "The change of direction is at minute 30.",
  "The height there is 8 km, the maximum on these two stages.","ordered");
ask("Cycle back in stages","A cyclist rides straight out 8 km, then returns to 6 km from base. Give the distance travelled on the return so far and the total travelled in km.",
  "kgTravel",[2,40,1],[2,10],"A decreasing height still represents movement.",
  "The return leg so far measures 8 − 6 = 2 km.",
  "The cumulative distance is 8 + 2 = 10 km.","ordered");
ask("The final twenty minutes","A cyclist is 6 km from home at minute 40 and returns steadily to home by minute 60. Find distances from home at minutes 45 and 55 in km.",
  "kgTravel",[2,45,0],[4.5,1.5],"The distance falls by 6 ÷ 20 km per minute.",
  "After 5 minutes 1.5 km has been covered, leaving 4.5 km.",
  "After 15 minutes 4.5 km has been covered, leaving 1.5 km.","ordered");
ask("Check the graph type","A cycle journey starts and ends at home and reaches a maximum distance of 8 km before returning directly. Select every correct claim.",
  "kgTravel",[2,60,1],"A graph of distance travelled ends at 16 km|A graph of distance from home ends at 0 km","Decide which quantity can decrease.",
  "A complete return gives total distance 8 + 8 = 16 km.",
  "The final distance from the house is zero. A cumulative distance cannot decrease.",
  ["A graph of distance travelled ends at 16 km","A graph of distance from home ends at 0 km","Both graphs must fall on the way home","The cyclist was stationary whenever the line fell"]);

section("Read intermediate positions",line,2,[13],"For each straight stage find what fraction of its time has elapsed. Apply that fraction to the change in distance, then include the starting value.",
  ["A start away from zero","During 12 minutes a taxi moves from 5 to 17 km from the depot. Three minutes into the stage it is 5 + 3 = 8 km from the depot."]);
ask("First rail stop","A train travelling away from the station reaches 18 km after 15 minutes and waits until minute 20. Find the distances from the station in km at minutes 10 and 17, assuming a steady first stage.",
  "kgTravel",[3,10,0],[12,18],"Ten minutes is two thirds of the first stage.",
  "At minute 10 the graph gives 18 × 2 ÷ 3 = 12 km.",
  "At minute 17 it is flat at 18 km.","ordered");
ask("Next rail stop","A train is 18 km from the station at minute 20 and 48 km away at minute 40. Assuming constant speed, find its distance from the station at minute 32 and the time in minutes when it reaches 45 km.",
  "kgTravel",[3,32,0],[36,38],"The increase is 30 km in 20 minutes.",
  "After 12 minutes on this stage the train is 18 + 12 × 1.5 = 36 km away.",
  "It needs 27 ÷ 1.5 = 18 minutes to reach 45 km, so the time is minute 38.","ordered");
ask("Two stops in a park","A park shuttle reaches a picnic area 5 km away at minute 14. It leaves at minute 22 and returns to base at minute 40. Give the stop length and the time spent returning, both in minutes.",
  "kgTravel",[4,20,0],[8,18],"Use minute 22 as the end of the stop and start of the return.",
  "The shuttle waits for 22 − 14 = 8 minutes.",
  "The return takes 40 − 22 = 18 minutes.","ordered");
ask("Returning through a gate","A shuttle travels directly out 5 km. Six minutes into its return it is 2 km from base. Give the return distance so far and the total travelled so far in km.",
  "kgTravel",[4,28,0],[3,8],"Find how far the shuttle has come back from its turning point.",
  "It has travelled 5 − 2 = 3 km towards base.",
  "Adding the outward 5 km gives 8 km travelled.","ordered");

function judge(title:string,prompt:string,model:Model,seed:number[],yes:[string,string],no:[string,string],hint:string,first:string,last:string){
  const choices=cards.length%3===0?[no[0],yes[0],no[1],yes[1]]:cards.length%3===1?[yes[0],no[0],yes[1],no[1]]:[yes[0],no[0],no[1],yes[1]];
  ask(title,prompt+" Select all that apply.",model,seed,yes.join("|"),hint,first,last,choices);
}
section("Build a graph from a journey",distance,4,[18,19],"Put elapsed time on the horizontal axis. Mark the end of each stage, including each stop. A straight join represents steady motion or a constant position.",
  ["Include the rest","A walker reaches 2 km after 25 minutes and waits for 7 minutes. Plot (25, 2) and (32, 2). The second point has time 32, since the clock keeps running during the rest."]);
judge("Choose the right axes","For a journey graph of distance from base against time, which conventions help you plot it correctly?","kgPlot",[1,1,2,0],
  ["Use elapsed minutes horizontally","Use equal spaces for equal time intervals"],["Use kilometres horizontally","Move to a new time only when the vehicle moves"],
  "Think about how a stop would be plotted.","Every stage uses some elapsed time. A stop appears across a horizontal interval.",
  "Keep the time scale uniform and put distance from base on the vertical axis.");
ask("Plot the stop end","A launch reaches a pier 4 km away after 10 minutes, then waits for 5 minutes. Give the coordinates at the end of the stop, time in minutes first.",
  "kgPlot",[1,2,1,0],[15,4],"Only the time changes while the launch is at the pier.",
  "The end time is 10 + 5 = 15 minutes.",
  "The height stays at 4 km. Plot (15, 4).","ordered");
ask("Place the next vertex","A shuttle leaves a point 2 km from base at minute 8. It travels 3 km farther away in 6 minutes. Give the next graph point, time first and distance from base second.",
  "kgPlot",[4,2,3,0],[14,5],"Add the duration and the increase to the previous coordinates.",
  "The next time is minute 8 + 6 = 14.",
  "The new distance is 2 + 3 = 5 km. Plot (14, 5).","ordered");
judge("A return is drawn incorrectly","A student joins the point (30, 8) to (40, 10) for a cyclist who returns 2 km towards home during those ten minutes. Which corrections apply to the distance-from-home graph?","kgPlot",[2,4,10,0],
  ["Plot (40, 6) instead","Draw a descending segment"],["Move the first time to 20","End at height 2"],
  "Distance from home falls on this return.","Subtract 2 km from the starting height of 8 km. The new height is 6 km.",
  "Time moves forwards to 40, so the segment slopes down from left to right.");

section("Read a signed gradient",gradient,4,[20,25],"A slope measures change per unit time. On a straight route the magnitude of the gradient gives speed. A negative gradient indicates motion towards base.",
  ["Check the units","A distance from base drops by 3 km over 12 minutes. The gradient is −0.25 km/min. The speed is 0.25 × 60 = 15 km/h."]);
ask("Extended · speed from a rise","From minute 10 to 15 a launch is stationary. Its next stage goes from (15, 4) to (30, 10). Give the gradient of this moving segment in km/min and the speed in km/h.",
  "kgSlope",[1,3,0],[0.4,24],"Use only the time of the moving segment.",
  "The gradient is (10 − 4) ÷ (30 − 15) = 0.4 km/min.",
  "Multiply by 60 for 24 km/h.","ordered");
judge("Which rise and run?","A train segment begins at (20, 18) and ends at (40, 48). Times are minutes and distances km. Which quantities form its gradient?","kgSlope",[3,3,0],
  ["A rise of 30 km","A run of 20 minutes"],["A rise of 48 km","A run of 40 minutes"],
  "Use differences of coordinates.","The vertical change is 48 − 18 = 30 km.",
  "The horizontal change is 40 − 20 = 20 minutes. The journey did not start this stage at the origin.");
ask("Returning launch","A launch returns from 10 km away at minute 40 to base at minute 50. Give the signed gradient in km/min and the speed in km/h.",
  "kgSlope",[1,5,1],[-1,60],"The vertical change is negative. Speed is non-negative.",
  "The gradient is (0 − 10) ÷ 10 = −1 km/min.",
  "The magnitude is 1 km/min, equivalent to 60 km/h.","ordered");
ask("Two gradients on the same scale","A shuttle goes from 0 to 2 km in 8 minutes and then from 2 to 5 km in 6 minutes. Give the gradients of the two segments in km/min.",
  "kgSlope",[4,2,1],[0.25,0.5],"Use the changes in each stage.",
  "The first gradient is 2 ÷ 8 = 0.25 km/min.",
  "The second is 3 ÷ 6 = 0.5 km/min.","ordered");
ask("An empty rise","A cyclist waits at the 3 km point from minute 12 to minute 20. Give the gradient in km/min and the duration in minutes.",
  "kgSlope",[2,2,0],[0,8],"No change in distance gives a zero numerator.",
  "The gradient is (3 − 3) ÷ (20 − 12) = 0.",
  "The stop lasts 8 minutes.","ordered");
ask("Compare return legs","A cyclist returns from 8 km away to 6 km away in 10 minutes, then to base in 20 minutes. Give the two signed gradients in km/min.",
  "kgSlope",[2,4,1],[-0.2,-0.3],"For each stage subtract the starting height from the final height.",
  "The first gradient is (6 − 8) ÷ 10 = −0.2.",
  "The second is (0 − 6) ÷ 20 = −0.3. The second return stage is faster.","ordered");

section("Read the story behind the line",distance,3,[28,32],"For a graph with straight segments, changes of slope mark changes of motion. Keep the reference point and both units in view.",
  ["A low line can be fast","A cyclist moving from 1 km to 3 km away in two minutes has a steeper line than one moving from 10 km to 11 km away in the same time. Height alone cannot tell you the speed."]);
judge("The first and third stages","The harbour launch moves from 0 to 4 km in 10 minutes and later from 4 to 10 km in 15 minutes. Which statements hold?","kgSlope",[1,3,1],
  ["The two gradients match","The later stage covers more distance"],["The later stage has twice the speed","The two stages take equal times"],
  "Compare 4 ÷ 10 with 6 ÷ 15.","Both gradients are 0.4 km/min, so the stages have the same speed.",
  "The second of these movements covers 6 km instead of 4 km because it lasts longer.");
judge("A line high on the graph","A launch is 10 km from base throughout minutes 30 to 40. What does this stage indicate?","kgTravel",[1,35,0],
  ["The line is horizontal","The launch waits for ten minutes"],["The speed is 10 km/h","The launch travels 10 km during the stop"],
  "Distinguish the height of the graph from its change.","The distance coordinate stays at 10 km.",
  "There is no change along this straight route over the ten-minute interval.");
judge("Find two visits","The launch first reaches a pier 4 km from home at minute 10. After an outward trip it returns steadily from 10 km at minute 40 to 0 at minute 50. When is it at 4 km?","kgTravel",[1,46,0],
  ["Minute 10","Minute 46"],["Minute 44","Minute 48"],
  "On the return it covers one kilometre per minute.","At minute 10 the launch is already at the pier.",
  "On the return it travels 6 km in six minutes before reaching the same distance from home, at minute 46.");
judge("Match the station times","A train reaches 18 km at minute 15, waits five minutes and then moves for 20 minutes to 48 km. Which points must appear on the graph?","kgPlot",[3,3,30,0],
  ["(20, 18)","(40, 48)"],["(15, 23)","(35, 48)"],
  "The pause increases the time before the next moving stage starts.","At minute 20 the train is still at 18 km.",
  "Another 20 minutes places the next point at (40, 48).");
judge("Mark a faster stage","A train covers 18 km in 15 minutes, waits and then covers 30 km in 20 minutes. Which statements describe the two moving stages?","kgSlope",[3,3,0],
  ["The second moving stage is faster","Its gradient is 1.5 km/min"],["The first speed is 18 km/min","Equal distances are travelled"],
  "Divide each change of distance by its duration.","The first gradient is 18 ÷ 15 = 1.2 km/min.",
  "The next moving gradient is 30 ÷ 20 = 1.5 km/min, so the speed is greater.");
judge("A point at the finish","A train travels away from the start for 60 km and finishes after 60 minutes, including two stops. Which statements follow?","kgTravel",[3,60,0],
  ["Its finish is (60, 60) with minutes first","The distance travelled is 60 km"],["Its speed was constant throughout","It returned to its start"],
  "A single endpoint does not fix every earlier gradient.","Both endpoint coordinates are 60, in different units.",
  "There is no return. Two stops rule out a single constant positive speed.");
judge("Read a pause between stops","The train waits from minute 15 to 20 and again from minute 40 to 50. Its journey lasts 60 minutes. What can you deduce?","kgTravel",[3,45,0],
  ["It waits for 15 minutes altogether","It moves for 45 minutes"],["It waits for 20 minutes","Both stops last five minutes"],
  "Find each waiting time by subtraction.","The two stops last 5 and 10 minutes.",
  "The combined wait is 15 minutes, leaving 60 − 15 = 45 minutes in motion.");

section("Check assumptions",line,3,[36,38],"A graph of distance from the base is different from a map. The shape of the road cannot be inferred from a slope. State when a conclusion relies on the given route.",
  ["What is known?","A horizontal distance-from-base line means a constant distance from base. On the specified straight route that means a stop. Elsewhere, a circular path around the base could keep that distance unchanged."]);
judge("Park timetable","A shuttle reaches 2 km at minute 8, 5 km at minute 14 and stays there until minute 22. Which claims are justified?","kgTravel",[4,18,0],
  ["It takes six minutes from 2 km to 5 km","It waits for eight minutes at 5 km"],["It takes 14 minutes between the two points","It travels 8 km during its stop"],
  "Read the event times in sequence.","The second moving stage lasts 14 − 8 = 6 minutes.",
  "The stop takes 22 − 14 = 8 minutes.");
judge("Which point is missing?","A park shuttle leaves the 5 km point at minute 22, travels 3 km towards home in 6 minutes and returns home at minute 40. Which points should be included?","kgPlot",[4,4,3,0],
  ["(28, 2)","(40, 0)"],["(28, 8)","(40, 10)"],
  "Use distance from home throughout.","At minute 28 the shuttle has 5 − 3 = 2 km left.",
  "When it reaches home the vertical coordinate must be zero.");
judge("Two visits to a landmark","A shuttle passes a gate 2 km from home at minutes 8 and 28. Between these times it reaches 5 km from home, waits and heads straight back. Which claims hold?","kgTravel",[4,28,1],
  ["The visits are 20 minutes apart","The shuttle covers 6 km between visits"],["It waits at the gate for 20 minutes","The journey between visits has length 0 km"],
  "The two positions match, but the vehicle has moved between them.","The visits are separated by 28 − 8 = 20 minutes.",
  "The vehicle goes 3 km farther and 3 km back, travelling 6 km.");
judge("Interpret a steep descent","Distance from base falls from 5 km to 2 km in 6 minutes along a straight route. Which readings are correct?","kgSlope",[4,4,1],
  ["The gradient is −0.5 km/min","The speed is 30 km/h"],["The speed is negative","The road runs downhill"],
  "Read the axes before using the word steep.","The signed gradient is (2 − 5) ÷ 6 = −0.5 km/min.",
  "The speed is its magnitude times 60, or 30 km/h. No height above ground is shown.");
judge("Switch the vertical label","A shuttle goes out to 5 km and back to base, pausing once. Which features belong to the graph of total distance travelled?","kgTravel",[4,40,1],
  ["There is a horizontal section","The graph ends at 10 km"],["The graph ends at zero","The return section slopes down"],
  "Stops add no distance, but return journeys add distance.","The stop gives a horizontal section.",
  "Five kilometres out and five back give 10 km, with no downward segment.");
judge("Spot an impossible sketch","A graph is labelled total distance travelled against elapsed time. Which features are impossible for an ordinary moving vehicle?","kgTravel",[2,40,1],
  ["A fall from 8 km to 6 km","A vertical jump of 2 km at one instant"],["A horizontal interval","A change to a steeper positive slope"],
  "A cumulative distance cannot decrease, and a finite journey takes time.","A fall would remove distance already travelled.",
  "A vertical jump would require motion over a positive distance in zero time. Stops and speed changes are possible.");

section("Extended · calculate stage speeds",average,4,[39,42],"For a single straight stage, speed equals the absolute change in distance from base divided by the duration. For a whole trip add the lengths of all moving stages first.",
  ["A shuttle run","A vehicle covers 6 km out and 6 km back in 30 minutes including a stop. Total distance is 12 km and the average speed is 24 km/h, even though it ends at its starting point."]);
ask("Rail speeds","A train moves 18 km in the first 15 minutes and 30 km in a later 20 minutes. Give the two speeds in km/h.",
  "kgSlope",[3,1,0],[72,90],"Multiply the speeds in km/min by 60.",
  "The first speed is 18 × 60 ÷ 15 = 72 km/h.",
  "The second is 30 × 60 ÷ 20 = 90 km/h.","ordered");
ask("Final rail segment","A train is 48 km from the start at minute 50 and 60 km away at minute 60. Give the speed on this stage and the whole-trip average in km/h, assuming no return travel.",
  "kgSlope",[3,5,1],[72,60],"Use the increase for one stage and the total for the journey.",
  "The last stage covers 12 km in 10 minutes, giving 72 km/h.",
  "The whole journey covers 60 km in an hour, averaging 60 km/h.","ordered");
ask("Moving time on the railway","A train travels 60 km in an hour including stops of 5 and 10 minutes. Find its moving time in minutes and average speed while moving in km/h.",
  "kgTravel",[3,60,1],[45,80],"Remove both stops from the elapsed time.",
  "The moving time is 60 − 5 − 10 = 45 minutes.",
  "That is 0.75 hours, giving 60 ÷ 0.75 = 80 km/h.","ordered");
ask("Launch average","A launch takes 50 minutes for a direct 10 km outward trip and return to base, including stops. Give total distance in km and the whole-trip average speed in km/h.",
  "kgTravel",[1,50,1],[20,24],"Use both directions in the distance total.",
  "The outward and return lengths total 20 km.",
  "The average is 20 × 60 ÷ 50 = 24 km/h.","ordered");
judge("A misleading mean","The launch moves outwards at 24 km/h for 25 minutes and back at 60 km/h for 10 minutes, with 15 minutes stopped. Which statements hold?","kgTravel",[1,50,1],
  ["The two moving distances are equal","The whole-trip average is below 42 km/h"],["The whole-trip average is 42 km/h","The moving times are equal"],
  "Find each distance before deciding how to average.","The two distances are 24 × 25 ÷ 60 = 10 km and 60 × 10 ÷ 60 = 10 km.",
  "The 50 minutes include the stops. The average is 20 × 60 ÷ 50 = 24 km/h.");

section("Extended · test the whole interval",average,4,[45,49],"Read every change of direction inside the requested interval. Add distances travelled on either side of the turn. Include any stationary time for an elapsed average.",
  ["Cross a turn","A bus travels from 6 km to 9 km from the depot, then back to 5 km from the depot. It covers 3 + 4 = 7 km. The change of position is only −1 km."]);
ask("Canal approach","A cyclist reaches the 3 km point in 12 minutes, pauses and covers 5 km more in 10 minutes. Give the two moving stage speeds in km/h.",
  "kgSlope",[2,3,0],[15,30],"Each speed uses its own moving time.",
  "The first speed is 3 × 60 ÷ 12 = 15 km/h.",
  "The second is 5 × 60 ÷ 10 = 30 km/h.","ordered");
ask("Around the turn","At minutes 20, 30 and 40 the cyclist is 3, 8 and 6 km from base. There is no other change of direction. Find the distance travelled between minutes 20 and 40 and the average speed in km/h on that interval.",
  "kgTravel",[2,40,1],[7,21],"The turning point separates an outward 5 km from a return section.",
  "Add 8 − 3 and 8 − 6 to obtain 7 km.",
  "The duration is 20 minutes, so the average is 7 × 3 = 21 km/h.","ordered");
ask("Complete the cycle trip","A cyclist rides straight out to 8 km from home, then straight back. The trip takes 60 minutes including one 8-minute stop. Find the whole-trip average speed in km/h and the moving time in minutes.",
  "kgTravel",[2,60,1],[16,52],"The trip lasts exactly one hour.",
  "Total distance 16 km in one hour gives an average of 16 km/h.",
  "Excluding the stop leaves 60 − 8 = 52 moving minutes.","ordered");
ask("One part of the shuttle route","On the way back a shuttle travels 3 km in 6 minutes, then 2 km in 12 minutes. Give the first return speed and the final return speed in km/h.",
  "kgSlope",[4,5,0],[30,10],"Convert both durations to fractions of an hour.",
  "The first return stage takes one tenth of an hour, giving 30 km/h.",
  "The last takes one fifth of an hour, giving 10 km/h.","ordered");
ask("Return average","A shuttle covers 5 km on the return trip, from minute 22 to minute 40. Give the duration in minutes and the return average speed in km/h to one decimal place.",
  "kgTravel",[4,40,1],[18,16.7],"Use the full return time even though the gradient changes.",
  "The time is 40 − 22 = 18 minutes.",
  "The speed is 5 × 60 ÷ 18, which rounds to 16.7 km/h.","ordered");
ask("Park service average","A park service covers 10 km in 40 minutes with an 8-minute stop. Give the average speed for the whole journey, then for time in motion only, in km/h.",
  "kgTravel",[4,40,1],[15,18.75],"The same distance is divided by two different times.",
  "The elapsed average is 10 × 60 ÷ 40 = 15 km/h.",
  "The moving time is 32 minutes, so the moving average is 10 × 60 ÷ 32 = 18.75 km/h.","ordered");

section("A vertical journey",distance,2,[52],"Read height above ground from the vertical axis. A fall in height indicates descent. Include descent when counting total vertical distance.",
  ["Return to the ground","A drone ascends 40 m and descends 15 m. Its height is now 25 m. Its vertical travel totals 55 m."]);
judge("A hover","A drone rises vertically from 0 to 60 m over the first 10 seconds and stays at 60 m until second 20. Which statements are correct?","kgHeight",[15,0],
  ["The hover lasts ten seconds","The first vertical speed is 6 m/s"],["It rises another 60 m while hovering","It reaches the ground at second 20"],
  "Check the slope before and during the hover.","In the first 10 s the height gains 60 m, so the speed is 6 m/s.",
  "From 10 to 20 seconds the graph stays level, giving a ten-second hover.");
judge("Return from the peak","After rising directly to 120 m the drone descends steadily from 120 m at 35 s to 90 m at 45 s. Which claims hold?","kgHeight",[45,0],
  ["The height gradient is −3 m/s","The total vertical travel by 45 s is 150 m"],["Its speed is −3 m/s","It has travelled only 90 m in all"],
  "The signed rate of height change differs from the total length of the path.","The change is −30 m in 10 seconds, giving −3 m/s.",
  "The 120 m ascent and 30 m descent give 150 m of vertical travel.");
judge("Extended · the final descent","A drone descends steadily from 90 m at second 45 to ground level at second 60. Which results describe this final stage?","kgHeight",[55,0],
  ["The descent speed is 6 m/s","The height at 55 s is 30 m"],["The descent speed is 2 m/s","The height at 55 s is 60 m"],
  "Divide the drop by 15 seconds.","The downward speed is 90 ÷ 15 = 6 m/s.",
  "Ten seconds after the descent starts, the height is 90 − 60 = 30 m.");

section("Extended · acceleration and distance",speed,6,[53,54,56],"On a speed–time graph for straight motion without a reversal, the signed gradient gives acceleration. Distance is area under the graph. Use seconds with m/s.",
  ["A uniform increase","Speed rises steadily from 4 to 16 m/s in 6 s. The acceleration is 2 m/s². The distance is the trapezium area ~\\frac12(4+16)\\times6=60~ m."]);
ask("A start from rest","A cart accelerates uniformly from rest to 18 m/s in 6 s. Give its acceleration in m/s² and its distance in metres.",
  "kgSpeed",[0,18,6,0,0],[3,54],"Find the slope and the triangle area separately.",
  "The acceleration is 18 ÷ 6 = 3 m/s².",
  "The distance is half of 6 × 18, giving 54 m.","ordered");
ask("Braking to rest","A vehicle slows uniformly from 20 m/s to rest in 8 seconds. Give its signed acceleration in m/s² and the stopping distance in metres.",
  "kgSpeed",[20,0,8,0,1],[-2.5,80],"The slope is negative while the shaded area stays positive.",
  "The acceleration is (0 − 20) ÷ 8 = −2.5 m/s².",
  "The triangular area is 8 × 20 ÷ 2 = 80 m.","ordered");
ask("A cruise segment","A van moves at a steady 15 m/s for 24 seconds. Give the acceleration in m/s² and distance in metres.",
  "kgSpeed",[15,15,24,0,0],[0,360],"A horizontal speed line still has area.",
  "There is no change in speed, giving zero acceleration.",
  "The rectangular area is 24 × 15 = 360 m.","ordered");
ask("A rolling start","Speed increases linearly from 6 to 22 m/s over 8 seconds without a change of direction. Give the acceleration in m/s² and distance in metres.",
  "kgSpeed",[6,22,8,0,0],[2,112],"Split the area at 6 m/s.",
  "The increase of 16 m/s over 8 s gives 2 m/s².",
  "The rectangle is 48 m and the triangle is 64 m. Together they give 112 m.","ordered");
ask("Gentle braking","A speed line falls steadily from 24 to 9 m/s in 10 seconds. Give the magnitude of the deceleration in m/s² and the distance in metres.",
  "kgSpeed",[24,9,10,0,1],[1.5,165],"Use a positive magnitude for deceleration.",
  "The speed drops by 15 m/s in 10 s, a deceleration of 1.5 m/s².",
  "The area is half of (24 + 9) × 10 = 165 m.","ordered");

section("Extended · a complete speed profile",speed,4,[58,60],"Divide the graph at changes of gradient. Add triangle, rectangle and trapezium areas. Divide the sum by elapsed time to obtain average speed.",
  ["A speed plateau","A vehicle accelerates uniformly to 8 m/s in 4 s, holds 8 m/s for 6 s and stops uniformly in 2 s. The areas are 16, 48 and 8 metres, for a total of 72 m."]);
ask("Two sloping stages","From rest, a vehicle reaches 12 m/s in 4 seconds, maintains it for 10 seconds, then stops in 6 seconds. Both slopes are straight. Give the distances in metres during acceleration and braking.",
  "kgStages",[12,4,10,6,0],[24,36],"The two triangles have equal height and different bases.",
  "The first distance is 4 × 12 ÷ 2 = 24 m.",
  "The final distance is 6 × 12 ÷ 2 = 36 m.","ordered");
ask("Cruise and total","A speed graph rises uniformly from 0 to 12 m/s in 4 s, stays at 12 m/s for 10 s and falls uniformly to zero in 6 s. Give the cruising distance and total distance in metres.",
  "kgStages",[12,4,10,6,1],[120,180],"Add the rectangle and both triangles.",
  "The plateau area is 12 × 10 = 120 m.",
  "The triangles add 24 + 36 = 60 m, giving 180 m.","ordered");
ask("Overall speed","A vehicle accelerates uniformly from rest to 16 m/s in 8 s, cruises for 12 s and slows uniformly to rest in 4 s. Find total distance in metres and average speed in m/s.",
  "kgStages",[16,8,12,4,0],[288,12],"The elapsed time is the sum of all three durations.",
  "The areas are 64, 192 and 32 m, totalling 288 m.",
  "Over 24 seconds the average is 288 ÷ 24 = 12 m/s.","ordered");

section("Extended · link the two graphs",speed,5,[61,62],"On a distance-travelled graph, the gradient is speed. On a speed graph, accumulated area is distance travelled. A falling speed can still add distance.",
  ["Same trip, two readings","At a constant 5 m/s a horizontal speed line covers 40 m in 8 s. The corresponding distance graph rises at 5 metres per second."]);
ask("A speed halfway up","A cart accelerates steadily from rest to 20 m/s in 10 seconds. Give the speed in m/s and the distance travelled in metres at 5 seconds.",
  "kgLink",[0,20,10,0,50],[10,25],"Use only the triangular area before the five-second line.",
  "Halfway in time the speed is half of 20, or 10 m/s.",
  "The shaded triangle has area 5 × 10 ÷ 2 = 25 m.","ordered");
judge("What the curves say","A speed–time graph falls in a straight line from 16 m/s to zero in 8 s. Which statements describe the graph of total distance travelled?","kgLink",[16,0,8,0,50],
  ["It rises with decreasing gradient","It is horizontal at the instant of stopping"],["It falls towards the starting distance","It becomes steeper as the speed drops"],
  "At any instant the gradient of distance travelled equals speed.","The speed is positive before stopping, so distance continues to increase.",
  "The gradient steadily reduces to zero. At the stop the tangent is horizontal.");
ask("How much is left?","Speed decreases uniformly from 16 m/s to rest in 8 s. Find the distance travelled during the first 4 s and then during the last 4 s, in metres.",
  "kgLink",[16,0,8,0,50],[48,16],"The speed at 4 seconds is 8 m/s.",
  "The first area is (16 + 8) × 4 ÷ 2 = 48 m.",
  "The last area is 8 × 4 ÷ 2 = 16 m. The total is 64 m.","ordered");
ask("A pair of rising lines","A speed graph rises uniformly from 4 to 12 m/s over 8 s. Give the speed in m/s and the distance from the start in metres at 2 s, with no reversal.",
  "kgLink",[4,12,8,0,25],[6,10],"At a quarter of the elapsed time, add a quarter of the speed increase.",
  "The speed is 4 + 8 ÷ 4 = 6 m/s.",
  "The first two seconds cover (4 + 6) × 2 ÷ 2 = 10 m.","ordered");

section("Interpret changes in time units",units,4,[67,68],"Read the time unit before using any gradient or area. With speed in m/s and time in minutes, convert every horizontal interval to seconds.",
  ["Two minutes of motion","A constant 8 m/s for 2 minutes covers 8 × 120 = 960 m. Multiplying by 2 without converting would miss the factor of 60."]);
ask("Read both units","A commuter travels at 12 m/s for 3 minutes. Give the duration in seconds and the distance in metres.",
  "kgSpeed",[12,12,3,1,0],[180,2160],"Convert minutes to seconds first.",
  "Three minutes is 3 × 60 = 180 seconds.",
  "Distance is 12 × 180 = 2160 m.","ordered");
judge("Two graphs at constant speed","An object moves along a straight track at 8 m/s for 2 minutes. Which statements describe the two graphs?","kgLink",[8,8,2,1,50],
  ["The speed graph is horizontal","The distance graph is a rising straight line"],["The distance graph is horizontal","The distance after a minute is 8 m"],
  "Speed stays fixed and distance increases by the same amount every second.","A constant speed gives a horizontal speed graph.",
  "Each minute adds 8 × 60 = 480 m. This gives the distance graph a constant positive gradient.");
ask("A mixed-scale ramp","A cyclist speeds up uniformly from 5 to 11 m/s over 2 minutes. Calculate the acceleration in m/s² and the distance in metres.",
  "kgSpeed",[5,11,2,1,1],[0.05,960],"The increase in speed takes 120 seconds.",
  "Acceleration is 6 ÷ 120 = 0.05 m/s².",
  "The mean speed for this straight ramp is 8 m/s. The distance is 8 × 120 = 960 m.","ordered");
ask("A long deceleration","A train slows uniformly from 30 to 12 m/s in 3 minutes. Give the signed acceleration in m/s² and distance in kilometres.",
  "kgSpeed",[30,12,3,1,0],[-0.1,3.78],"Use seconds in the slope calculation and convert metres at the end.",
  "The change is −18 m/s over 180 s, giving −0.1 m/s².",
  "Area is 21 × 180 = 3780 m, or 3.78 km.","ordered");

section("Extended · design a speed profile",speed,5,[69,74],"A required distance fixes a required area. Subtract known stage areas to find a missing one. Test your resulting duration or speed on the graph.",
  ["Choose a cruise time","An accelerating stage contributes 50 m and a braking stage 30 m. A target of 280 m needs 200 m more. At 10 m/s the cruise takes 20 s."]);
ask("The missing plateau","A trolley accelerates uniformly to 10 m/s from rest in 4 s and brakes uniformly to rest in 6 s. The entire trip covers 250 m. Find the distance at the steady 10 m/s in metres and the duration of that cruise in seconds.",
  "kgStages",[10,4,12,6,0],[200,20],"Remove the two triangular areas first.",
  "The triangles cover 20 + 30 = 50 m, leaving 250 − 50 = 200 m.",
  "The constant stage lasts 200 ÷ 10 = 20 s.","ordered");
ask("Peak speed from area","A triangular speed graph starts at rest, reaches its peak at 10 s and returns to rest at 24 s. The area represents 240 m. Find the peak speed in m/s and the initial acceleration in m/s².",
  "kgSpeed",[0,20,10,0,0],[20,2],"Use the full triangle for the peak, then the rising side for the acceleration. The model shows the rise.",
  "Half of 24 times the peak speed is 240. The peak is 20 m/s.",
  "The initial rise is 20 m/s over 10 s, giving 2 m/s².","ordered");
ask("Choose the braking time","A driver travelling at 18 m/s slows uniformly to rest in a distance of 81 m. Find the braking time in seconds and the magnitude of the deceleration in m/s².",
  "kgSpeed",[18,0,8,0,0],[9,2],"Match a triangle of height 18 to area 81.",
  "Each second contributes 9 m on average, so the time is 81 ÷ 9 = 9 s.",
  "The deceleration magnitude is 18 ÷ 9 = 2 m/s².","ordered");
ask("The first half is shorter","Speed rises uniformly from 0 to 24 m/s in 12 s. Give the distances in metres covered during the first and second six-second intervals.",
  "kgLink",[0,24,12,0,50],[36,108],"At halfway the speed is 12 m/s.",
  "The first triangle gives 6 × 12 ÷ 2 = 36 m.",
  "The second trapezium gives (12 + 24) × 6 ÷ 2 = 108 m.","ordered");
ask("Two kinds of change","A runner accelerates uniformly from rest to 8 m/s in 5 seconds, runs at 8 m/s for 20 seconds and stops uniformly in 4 seconds. Give the acceleration on the first stage and the signed acceleration on the last stage, in m/s².",
  "kgStages",[8,5,20,4,0],[1.6,-2],"The two gradients have opposite signs.",
  "The first gradient is 8 ÷ 5 = 1.6 m/s².",
  "The last is (0 − 8) ÷ 4 = −2 m/s².","ordered");
ask("A journey with a stop","A vehicle accelerates uniformly from rest to 12 m/s in 10 s, cruises for 25 s and stops uniformly in 5 s. It then waits 10 s. Find total distance in metres and average speed in m/s including the stop.",
  "kgStages",[12,10,25,5,0],[390,7.8],"The graph shows the moving stages. The wait adds time with zero area.",
  "The areas add to 60 + 300 + 30 = 390 m.",
  "The full time is 40 + 10 = 50 s. The average is 390 ÷ 50 = 7.8 m/s.","ordered");

section("Independent check",distance,5,[75,76,77],"Read a return, plot a missing point and calculate a speed-graph area.");
ask("Exit · the same place twice","A cyclist rides 8 km away from home and returns 2 km along the same path. Give the distance from home and distance travelled, in km.",
  "kgTravel",[2,40,0],[6,10],"The two measurements treat the return differently.",
  "The cyclist is 8 − 2 = 6 km from home.",
  "The total distance travelled is 8 + 2 = 10 km.","ordered");
ask("Exit · the end of a wait","A train reaches 48 km from its starting station after 40 minutes, then waits ten minutes. Give the point on its distance-from-start graph at the end of the stop, minutes first.",
  "kgPlot",[3,4,40,0],[50,48],"During a stop the height remains constant.",
  "The time is 40 + 10 = 50 minutes.",
  "The train is still 48 km away. Plot (50, 48).","ordered");
ask("Exit · Extended · one minute","A straight speed line rises from 9 to 15 m/s in one minute. Give the acceleration in m/s² and the distance covered in metres.",
  "kgSpeed",[9,15,1,1,0],[0.1,720],"Use 60 seconds on the time axis.",
  "The gradient is (15 − 9) ÷ 60 = 0.1 m/s².",
  "The trapezium area is (9 + 15) × 60 ÷ 2 = 720 m.","ordered");

export const kinematicDeck=assemble(course[117],groups,cards,{model:"kgTravel",seed:[1,45,0]},{
  hook:"A launch is getting closer to the harbour while its distance counter keeps increasing. Which line should slope down?",
  objective:"Draw and read travel graphs, distinguish position from total distance and connect gradients, accelerations and areas to a journey.",
  success:"I can explain a stop or a return from the axes, choose the correct time unit and check a speed–time area against the distance graph.",
  codes:"C2.9 / E2.9 · E2.9 · C1.12 / E1.12",
  homework:"Sketch a trip with a stop and a return. Give a table of times and distances from home. Write two questions a partner can answer from it. For Extended, design a speed graph with triangular and rectangular stages that covers exactly 300 m.",
  examples,notes:[
    ["Core route","Use Q1–19, Q21, Q24, Q27–29, Q31–35, Q37–38, Q65–66 and Q75–76 to read scales and construct travel graphs."],
    ["Distance from base","On a straight route on one side of base a falling line shows a return. Total distance travelled does not fall."],
    ["Average","Add distances over all stages and divide by total elapsed time. Distinguish minutes, hours and seconds."],
    ["Extended · gradients","Use change in the vertical variable divided by change in time. On a speed graph ~a=(v-u)/t~ for uniform acceleration. Report deceleration magnitude as a positive amount."],
    ["Extended · area","For a straight speed segment use ~d=\\tfrac12(u+v)t~. A horizontal speed graph still gives positive distance when speed is positive."],
    ["Two graphs","At a chosen time the slope of distance travelled equals speed. Area under the speed graph up to that time equals distance travelled."]
  ]
});
