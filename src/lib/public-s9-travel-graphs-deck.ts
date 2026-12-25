import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-compound-rates";

const chart="s9Journey";
const trail=(m:number,speed=0)=>[speed,m*5,0,0],road=(h:number)=>[2,h*15,0,0],shuttle=(s:number)=>[3,s,0,0];
const race=(s:number)=>[4,s,0,0],walk=(m:number)=>[5,m*5,0,0],track=(s:number)=>[6,s*6,0,0];
section("One trail, two graphs",reader,10,[1,2,3,5,6],
  "A distance–time gradient measures speed on an outward leg. A speed–time height gives speed directly. The park trail joins (0, 0), (4, 240), (8, 720), (10, 720), (12, 840) in minutes and metres. Draw its two graphs side by side.",
  ["Different meanings","Covering 300 m in 5 minutes at a constant pace gives a rising distance line of gradient 60 m/min. On a speed graph the same motion is a horizontal line at 60 m/min."]);
ask("A rising line","On the park trail a walker covers 240 m in the first 4 minutes at a steady pace. Find the gradient in m/min.",chart,trail(2),60,
  "Use the change in distance per minute.","The rise is 240 m and the run is 4 minutes.","The gradient is 240 ÷ 4 = 60 m/min.");
ask("Level distance","The trail distance stays at 720 m from minute 8 to minute 10. What is the speed in m/min?",chart,trail(9),0,
  "Compare the two distances.","The distance change is 720 − 720 = 0 m.","The speed is 0 ÷ 2 = 0 m/min. The walker stops.");
ask("Height on a speed graph","The speed line is horizontal at 120 m/min from minute 4 to minute 8. What distance is covered during this section in metres?",chart,trail(6,1),480,
  "Use the width and height of the rectangle.","The interval lasts 8 − 4 = 4 minutes.","Distance is 120 × 4 = 480 m.");
ask("Two horizontal lines","Which horizontal segment shows an actual stop?",chart,trail(9,1),"Distance fixed at 720 m",
  "Read the vertical label first.","A horizontal speed segment at 60 m/min shows movement.","A fixed cumulative distance of 720 m means no movement.",["Speed fixed at 60 m/min","Distance fixed at 720 m"]);
ask("Compare the jog","The trail distances are 0, 240 and 720 m at 0, 4 and 8 minutes. How many times as fast is the second stage as the first?",chart,trail(5),2,
  "Compare distance gains over equal times.","The gains are 240 m and 720 − 240 = 480 m.","Their ratio is 480 ÷ 240 = 2.");
ask("Rebuild the finishing distance","At minute 10 the traveller has covered 720 m. The speed is 60 m/min for two more minutes. Find the total distance in metres.",chart,trail(11,1),840,
  "Add the last rectangle to the earlier distance.","The new distance is 60 × 2 = 120 m.","The total is 720 + 120 = 840 m.");
section("Gradients and areas",reader,15,[7,8,9,10,11,13,15,16],
  "On a straight road the graph of distance from home can fall. Its gradient then has a negative sign while speed stays non-negative. On a speed–time graph add the areas under the line to find distance.",
  ["Slow to rest","A bicycle slows uniformly from 8 m/s to rest in 6 seconds. Sketch a straight line from (0, 8) to (6, 0). The triangular area gives 6 × 8 ÷ 2 = 24 m travelled."]);
ask("Drive away","On the road graph the car goes from home to 80 km away in 2 hours along a straight road. What is its outward speed in km/h?",chart,road(1),40,
  "Use the first rising segment.","The gradient is 80 km divided by 2 hours.","The speed is 40 km/h.");
ask("Read the return","The car remains 80 km away from hour 2 to hour 3, then reaches home at hour 4. Give the return speed in km/h.",chart,road(3.4),80,
  "Only the last hour is spent driving back.","The change is −80 km in one hour.","The gradient is −80 km/h. Its magnitude gives a speed of 80 km/h.");
ask("Compare the legs","The car takes 2 hours to travel 80 km out, then 1 hour for the same distance back. How many km/h faster is the return?",chart,road(4),40,
  "Find each speed separately.","Outward speed is 40 km/h. Return speed is 80 km/h.","The difference is 80 − 40 = 40 km/h.");
ask("Include the stop","A car goes 80 km out in 2 hours, stops for 1 hour and returns 80 km in 1 hour. Find the average speed over all 4 hours in km/h.",chart,road(2.4),40,
  "The distance travelled includes both legs.","Total distance is 160 km. Total time includes the stop.","The average speed is 160 ÷ 4 = 40 km/h, even though the final distance from home is zero.");
ask("Shuttle · speed up","A shuttle increases speed uniformly from 0 to 12 m/s in 10 s. Find the distance covered in metres.",chart,shuttle(5),60,
  "The region under the speed graph is a triangle.","The base is 10 s and the height is 12 m/s.","Its area is 10 × 12 ÷ 2 = 60 m.");
ask("Shuttle · cruise","The shuttle moves at 12 m/s from second 10 to second 40. How many metres does it cover while cruising?",chart,shuttle(25),360,
  "Use the interval length, not the end time.","The rectangle has width 40 − 10 = 30 s.","Its area is 30 × 12 = 360 m.");
ask("Shuttle · brake","The shuttle slows uniformly from 12 m/s at 40 s to rest at 60 s. Find the braking distance in metres.",chart,shuttle(50),120,
  "Measure the width of the final triangle.","The base is 20 s and the initial height is 12 m/s.","Its area is 20 × 12 ÷ 2 = 120 m.");
ask("Shuttle · halfway through braking","Speed falls uniformly from 12 m/s at 40 s to 0 at 60 s. Find the speed at 50 s in m/s.",chart,shuttle(50),6,
  "The time is midway through a straight segment.","Half the speed change has occurred.","The height is 12 − 6 = 6 m/s.");
ask("Shuttle · whole route","Join the speed–time points (0, 0), (10, 12), (40, 12), (60, 0) in seconds and m/s. Give the whole distance in metres.",chart,shuttle(60),540,
  "Split the region into two triangles and one rectangle.","The areas are 60 m, 360 m and 120 m.","Add to get 540 m.");
ask("Shuttle · mean speed","The shuttle covers 540 m in 60 seconds. Give the average speed in m/s.",chart,shuttle(30),9,
  "Divide total distance by total time.","Using the maximum speed would ignore the changes at both ends.","The mean speed is 540 ÷ 60 = 9 m/s.");

section("Overtaking and meeting",reader,17,[17,19,21,22,24,26,28,30,31],
  "Two people travel from the same start along the same path. Compare their graph heights at a shared time to find a lead. An intersection means the same distance at the same time. Compare gradients separately to decide who moves faster.",
  ["Catch a lead","A cyclist moving at 5 m/s has a 30 m lead. A second cyclist rides at 7 m/s. Each second the gap shrinks by 2 m. They meet after 30 ÷ 2 = 15 s, having travelled different distances during those seconds."]);
ask("Aria’s pace","Aria runs steadily from 0 to 240 m in 60 seconds. What is her speed in m/s?",chart,race(20),4,
  "Use the solid graph.","The rise is 240 m over 60 seconds.","This gives 240 ÷ 60 = 4 m/s.");
ask("Bo starts later","Bo stays at the start for 10 seconds, then runs steadily to 250 m at 60 seconds. How many seconds does Bo spend moving?",chart,race(10),50,
  "Exclude the flat segment.","Bo starts moving at second 10.","The running time is 60 − 10 = 50 seconds.");
ask("Bo’s running speed","Bo covers 250 m between seconds 10 and 60 at constant speed. Give the running speed in m/s.",chart,race(35),5,
  "Use the gradient of the dashed rising segment.","The run lasts 50 seconds.","The speed is 250 ÷ 50 = 5 m/s.");
ask("Initial lead","Aria runs at 4 m/s from the start. Bo waits 10 seconds before running. How many metres is Aria ahead when Bo starts?",chart,race(10),40,
  "Read both distances at second 10.","Aria has run 4 × 10 = 40 m. Bo has run zero metres.","The gap is 40 m.");
ask("At thirty seconds","Aria runs at 4 m/s. Bo starts 10 seconds later at 5 m/s. Give the distances Aria then Bo have run at second 30 in metres.",chart,race(30),[120,100],
  "Use each runner’s moving time.","Aria has run for 30 s and Bo for 20 s.","Aria covers 120 m and Bo covers 100 m.","ordered");
ask("Catch time","Bo starts at 10 s, 40 m behind Aria. They run at 5 m/s and 4 m/s respectively. At what time in seconds on the original clock does Bo catch Aria?",chart,race(45),50,
  "Find the closing speed and include the delay.","Bo gains 1 m each second and needs 40 seconds to close the gap.","Bo starts at second 10, so the graphs cross at second 50.");
ask("Final margin","At 60 seconds Aria is 240 m from the start and Bo is 250 m from it along the same path. How many metres is Bo ahead?",chart,race(60),10,
  "The clock time is the same for both readings.","Read the dashed height minus the solid height.","Bo leads by 250 − 240 = 10 m.");
ask("Uma’s first stage","Uma walks 480 m in the first 6 minutes at constant speed. Find her pace in m/min.",chart,walk(3),80,
  "Follow the solid line.","The change in distance is 480 m over 6 minutes.","Her speed is 480 ÷ 6 = 80 m/min.");
ask("Vic’s steady walk","Vic walks steadily for 12 minutes and covers 720 m. Find the distance in metres after 6 minutes.",chart,walk(6),360,
  "Six minutes is half the full time.","A constant pace gives half the full distance.","Vic walks 720 ÷ 2 = 360 m.");
ask("Pause by the pond","Uma remains at 480 m from minute 6 until minute 9. For how many minutes is she stationary?",chart,walk(7),3,
  "Read the endpoints of the horizontal segment.","It begins at 6 and ends at 9.","The pause lasts 9 − 6 = 3 minutes.");
ask("Meet at the pond","Vic travels at 60 m/min while Uma rests at 480 m from minute 6 to minute 9. At which minute does Vic reach her?",chart,walk(8),8,
  "Use Vic’s time to reach the fixed height.","Vic reaches 480 m after 480 ÷ 60 = 8 minutes.","Minute 8 lies within the stop, so this is a meeting.");
ask("End of the pause","At minute 9 Uma is at 480 m. Vic has walked steadily at 60 m/min since the start. How far in metres is Vic ahead?",chart,walk(9),60,
  "Compare the two distances at minute 9.","Vic is at 9 × 60 = 540 m.","The difference is 540 − 480 = 60 m.");
ask("Uma restarts","From minute 9 to minute 12 Uma moves steadily from 480 m to 720 m. What is her speed in m/min?",chart,walk(10),80,
  "Use the distance gained, not the final distance.","The rise is 720 − 480 = 240 m over 3 minutes.","The gradient is 240 ÷ 3 = 80 m/min.");
ask("Second meeting","At minute 9 Vic leads by 60 m. Uma now walks at 80 m/min and Vic at 60 m/min. At what minute will they meet again?",chart,walk(11),12,
  "Use the relative speed.","Uma gains 20 m per minute, taking 60 ÷ 20 = 3 minutes.","The second meeting is at minute 9 + 3 = 12.");
ask("Compare averages","Both walkers finish 720 m in 12 minutes. Uma stops for 3 minutes and Vic never stops. Compare their average speeds including stops.",chart,walk(12),"Equal",
  "Use all the time for each person.","Each average is 720 ÷ 12 = 60 m/min.","The means are equal even though their moving speeds differ.",["Uma higher","Vic higher","Equal"]);

section("Speed at an instant",reader,11,[32,33,35,37,38,39],
  "On the track test the distance in metres is the square of the time in seconds from 0 to 10 s. A line joining two points on the curve gives an average rate. To estimate speed at one instant, use the gradient of the tangent there.",
  ["Choose points on the tangent","A tangent passes through (3, 10) and (7, 34) in seconds and metres. Its gradient is (34 − 10)/(7 − 3) = 6 m/s. These points lie on the tangent and need not be points of the curve."]);
ask("Read the track","A cart travels a distance in metres given by the square of the time in seconds. Where is it at 6 s, in metres from the start?",chart,track(6),36,
  "Use the graph height or the square rule.","At 6 seconds the distance is ~6^2~ metres.","The height is 36 m.");
ask("Estimate at 6 seconds","At 6 s a tangent to the track graph passes through (4, 12) and (8, 60) in seconds and metres. Estimate the speed in m/s.",chart,track(6),12,
  "Use the rise and run of the straight tangent.","The rise is 60 − 12 = 48 m over 8 − 4 = 4 seconds.","The speed estimate is 48 ÷ 4 = 12 m/s.");
ask("A shorter interval","The cart travels 25 m in the first 5 seconds and has reached 49 m by 7 seconds. Find its average speed from 5 to 7 s in m/s.",chart,track(6),12,
  "Use the changes between 5 s and 7 s.","The cart covers 49 − 25 = 24 m in 2 s.","The mean speed is 24 ÷ 2 = 12 m/s. For this curve it matches the midpoint tangent.");
ask("An earlier tangent","The tangent at 3 seconds passes through (2, 3) and (5, 21). Find the speed it indicates in m/s.",chart,track(3),6,
  "Divide the change in height by the time interval.","The vertical change is 18 m and the horizontal change is 3 s.","The gradient gives 6 m/s.");
ask("Mean from the start","The cart travels 36 m in 6 seconds. How much greater is its speed of 12 m/s at 6 s than its mean since the start, in m/s?",chart,track(6),6,
  "Calculate the mean over all six seconds.","The mean is 36 ÷ 6 = 6 m/s.","The instantaneous speed exceeds it by 12 − 6 = 6 m/s.");
ask("Evaluate an argument","At 8 s a cart has covered 64 m. A learner claims 64 ÷ 8 must be its speed at that instant. What has the learner actually found?",chart,track(8),"Mean speed from the start",
  "Consider which two points were used.","The calculation uses the origin and (8, 64) on the curve.","This chord gives the mean over eight seconds. Use the tangent for the speed at 8 s.",["Mean speed from the start","Speed at 8 s","Distance still to go"]);
ask("Sketch from words","From home a driver heads away at 40 km/h for 2 hours, parks for an hour and returns at 80 km/h. Sketch distance from home against time. Give the times in hours at which the horizontal section begins and ends.",chart,road(2.6),[2,3],
  "Draw a rising line, a flat segment and a falling line.","The car reaches 80 km at hour 2.","It parks until hour 3 and reaches home at hour 4. The requested times are 2 and 3.","ordered");
ask("Reconstruct the speed plot","A walker covers 240 m in 4 min, then 480 m in 4 min, rests for 2 min and covers 120 m in 2 min. Assume a steady speed on each stage. Give the four speed heights in m/min.",chart,trail(3,1),[60,120,0,60],
  "Divide each stage distance by its own time.","The first two speeds are 240/4 and 480/4. A rest has speed zero.","The last speed is 120/2. Draw successive levels at 60, 120, 0 and 60.","ordered");
section("Exit check",reader,7,[40,41,42],"Interpret a gradient, an area and a comparison of journeys.");
ask("Exit · Homeward","A graph of distance from home falls from 80 km to 40 km in half an hour along a direct road. Give the speed in km/h.",chart,road(3.4),80,
  "Use the magnitude of the change.","The car covers 40 km in 0.5 h.","The speed is 40 ÷ 0.5 = 80 km/h.");
ask("Exit · First forty seconds","The shuttle speeds up uniformly from rest to 12 m/s in 10 s and maintains 12 m/s for 30 s. Find its distance in metres by 40 s.",chart,shuttle(40),420,
  "Add a triangle and a rectangle.","The first area is 10 × 12 ÷ 2 = 60 m.","Add 30 × 12 = 360 m to give 420 m.");
ask("Exit · At the crossing","Aria and Bo start from the same point on the same track. At 50 s their distance graphs cross. The gradients are 4 and 5 m/s. What must be equal there?",chart,race(50),"Distance travelled",
  "Read the vertical coordinate of an intersection.","Both runners reach the same distance at 50 s.","The speeds differ because the gradients differ.",["Distance travelled","Speed","Time spent moving"]);
export const travel9Deck=assemble(lowerLessons[243],groups,cards,{model:chart,seed:race(30)},{
  hook:"Can two people be at the same point and be moving at different speeds?",
  objective:"Draw and interpret travel graphs, compare journeys and estimate speed using a tangent.",
  success:"I can distinguish graph heights, gradients and areas, use the right units and reconstruct a trip from its description.",
  codes:"9As.07 · TWM.07",
  homework:"Describe an outward trip, a stop and a faster return. Give speeds and times. Ask a partner to sketch distance from home and speed against time, then check that the total distance agrees on both graphs.",
  examples,notes:[
    ["Labels","Read what each axis measures before interpreting a shape."],
    ["Gradient","Use distance change divided by elapsed time. Speed is non-negative."],
    ["Area","Area under a speed–time graph gives distance with compatible units."],
    ["Meeting","Compare positions at the same time on the same path."],
    ["Tangent","Estimate instantaneous speed from a straight line touching the curve locally."]
  ]
});
