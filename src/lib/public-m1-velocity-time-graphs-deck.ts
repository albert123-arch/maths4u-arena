import {advancedLessons} from "./public-advanced-lessons";
import type {M1VelocityGraphsModel} from "./public-m1-velocity-time-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1VelocityGraphsModel>();
const gradient="m1Gradient",rectangle="m1Rectangle",trapezium="m1Trapezium",cross="m1AxisCrossing",stages="m1JourneyStages";
const start=(...v:number[])=>[...v,0];

section("Read the height and the gradient",undefined,10,[1,2,4,5],
  "On a velocity–time graph the height is signed velocity. The gradient gives acceleration. For a straight segment from velocity u to velocity v, ~a=\\frac{v-u}{\\Delta t}~. A negative acceleration describes a decrease in velocity. To tell whether speed decreases, look at the magnitude of velocity.",
  ["Speed increases below the axis","From 3 s to 7 s a straight segment runs from ~-2~ to ~-10~ metres per second. The acceleration is ~\\frac{-10-(-2)}{7-3}=-2\\,\\mathrm{m\\,s^{-2}}~. The speed increases from 2 to 10 metres per second because the velocity moves further below zero."]);
ask("Find the slope","A straight velocity graph falls from 8 m/s at 0 s to 0 m/s at 8 s. Find the signed acceleration in metres per second squared.",
  gradient,start(4,0,0),-1,"Use final velocity minus initial velocity.",
  "The velocity changes by ~0-8=-8~ metres per second over 8 s.",
  "The gradient is ~\\frac{-8}{8}=-1\\,\\mathrm{m\\,s^{-2}}~.");
ask("Choose the correct time difference","A straight segment of a velocity graph joins the readings 5 m/s at 3 s and 23 m/s at 9 s. Find the acceleration in metres per second squared.",
  gradient,start(5,1,1),3,"Find the horizontal width of this particular segment.",
  "The velocity change is ~23-5=18~ metres per second and the time interval is ~9-3=6~ seconds.",
  "Hence ~a=\\frac{18}{6}=3\\,\\mathrm{m\\,s^{-2}}~.");
ask("Approach zero from below","The velocity rises uniformly from ~-14~ to ~-2~ metres per second in 4 s. Give the signed acceleration in metres per second squared.",
  gradient,start(2,0,1),3,"Subtract the initial negative value with care.",
  "The change is ~-2-(-14)=12~ metres per second.",
  "The acceleration is ~\\frac{12}{4}=3\\,\\mathrm{m\\,s^{-2}}~. Speed decreases because the negative velocity is approaching zero.");
ask("Read the signs together","A straight section of a velocity graph lies below the time axis and slopes downwards throughout. Which statement is correct?",
  gradient,start(7,1,0),"Negative acceleration and increasing speed","The slope and the distance from the axis answer different questions.",
  "The downward slope gives negative acceleration.",
  "Below the axis, a falling graph moves further from zero. The magnitude of velocity therefore increases.",
  ["Negative acceleration and decreasing speed","Positive acceleration and increasing speed","Negative acceleration and increasing speed"]);
ask("Identify the reversal time","Velocity decreases uniformly from 8 m/s at 0 s to ~-8~ m/s at 8 s. When in seconds does the particle change direction?",
  gradient,start(4,1,0),4,"Find the time-axis crossing.",
  "The gradient is ~\\frac{-8-8}{8}=-2\\,\\mathrm{m\\,s^{-2}}~, so ~v=8-2t~.",
  "Solving ~8-2t=0~ gives ~t=4~ seconds. The velocity changes from positive to negative.");

section("Measure a rectangle",undefined,9,[6,8,10],
  "The signed area between the velocity graph and the time axis is displacement. A constant velocity v for time ~\\Delta t~ gives a rectangle with signed area ~v\\Delta t~. Areas below the axis count negatively. A horizontal graph represents rest only when its height is zero.",
  ["Three metres per second backwards","A cart has velocity ~-3\\,\\mathrm{m\\,s^{-1}}~ from 2 s to 9 s. The displacement is ~-3(9-2)=-21\\,\\mathrm m~. As there is no reversal, the distance is 21 m. The acceleration is zero."]);
ask("Read the rectangular area","A particle has constant velocity 3 m/s for 6 s. Find the displacement in metres.",
  rectangle,start(6,0,0),18,"Multiply the signed height by the time interval.",
  "The rectangle has height 3 m/s and width 6 s.",
  "The product is ~3\\times6=18\\,\\mathrm m~.");
ask("Below the time axis","At a steady velocity of ~-6~ m/s for 5 s, find the displacement and then the distance in metres.",
  rectangle,start(5,1,1),[-30,30],"The sign matters for the first answer.",
  "The signed area is ~-6\\times5=-30\\,\\mathrm m~.",
  "The particle moves in one direction. Its distance is the magnitude of this area, 30 m.","ordered");
ask("Add the initial position","At time 4 s a cart is at position 11 m. Its velocity is ~-3~ m/s from 4 to 10 s. Find its position in metres at 10 s.",
  rectangle,start(6,0,1),-7,"Area gives a change in position.",
  "The signed area is ~-3(10-4)=-18\\,\\mathrm m~.",
  "Add this to the starting position to obtain ~11-18=-7\\,\\mathrm m~.");
ask("Find a missing duration","A horizontal line on a velocity graph has height 7.5 m/s. The displacement during this stage is 51 m. Find the stage duration in seconds.",
  rectangle,start(7,1,0),"34/5","Divide the rectangle area by its height.",
  "If the duration is T seconds, then ~7.5T=51~.",
  "Hence ~T=\\frac{51}{7.5}=6.8~ seconds.");
ask("Read a flat segment","A velocity graph is horizontal at ~-4~ m/s from 3 s to 8 s. Give the acceleration in metres per second squared and then the displacement in metres.",
  rectangle,start(5,0,1),[0,-20],"The gradient and signed area describe different quantities.",
  "The height is constant, so the gradient and acceleration are zero.",
  "The displacement is ~-4(8-3)=-20\\,\\mathrm m~. The particle moves throughout.","ordered");

section("Use triangles and trapezia",undefined,10,[11,12,14,15],
  "When velocity varies linearly from u to v over a duration T, the signed area is ~\\frac12(u+v)T~. You can also combine rectangles and triangles. A stage beginning or ending at zero gives a triangle. The formula gives displacement even across a change of sign. For distance, split at that change.",
  ["An accelerating stage","A straight segment rises from 4 m/s to 16 m/s over 5 s. The rectangle contributes ~4\\times5=20\\,\\mathrm m~ and the triangle contributes ~\\frac12\\times5\\times12=30\\,\\mathrm m~. The total is 50 m, also ~\\frac12(4+16)\\times5~."]);
ask("Read a complete trapezium","Velocity increases uniformly from 2 m/s to 6 m/s in 8 s. Calculate the displacement in metres.",
  trapezium,start(8,0,0),32,"Use the mean of the two parallel heights.",
  "The mean velocity is ~\\frac12(2+6)=4~ metres per second.",
  "The displacement is ~4\\times8=32\\,\\mathrm m~.");
ask("Stop from a positive velocity","A straight velocity graph falls from 18 m/s to rest over 7 s. Find the distance travelled in metres.",
  trapezium,start(7,1,0),63,"One parallel side has length zero.",
  "The triangle above the axis has base 7 s and height 18 m/s.",
  "Its area is ~\\frac12\\times7\\times18=63\\,\\mathrm m~. No reversal occurs.");
ask("Use a negative trapezium","A velocity graph is straight between the readings ~-9~ m/s at 5 s and ~-3~ m/s at 13 s. Find the signed displacement in metres over this segment.",
  trapezium,start(8,1,1),-48,"Both heights are negative.",
  "The mean velocity is ~\\frac12(-9-3)=-6~ metres per second.",
  "The elapsed time is 8 s, giving displacement ~-6\\times8=-48\\,\\mathrm m~.");
ask("Find the final height","A straight velocity segment starts at 5 m/s. In the next 6 s its signed area is 54 m. Find the velocity in metres per second at the end of the segment.",
  trapezium,start(6,0,0),13,"Set up the area with an unknown second height.",
  "The equation is ~\\frac12(5+v)\\times6=54~.",
  "Divide by 3 to get ~5+v=18~, giving ~v=13\\,\\mathrm{m\\,s^{-1}}~.");
ask("Compare opposite gradients","Two particles have straight velocity graphs over 8 s. One goes from 2 to 6 m/s, the other from 6 to 2 m/s. Calculate the difference between their displacements in metres.",
  trapezium,start(8,1,0),0,"Compare the areas when the endpoint heights are interchanged.",
  "The first displacement is ~\\frac12(2+6)\\times8=32\\,\\mathrm m~.",
  "The second is ~\\frac12(6+2)\\times8=32\\,\\mathrm m~ too. The difference is zero despite the opposite accelerations.");

section("Split at each change of direction",undefined,11,[16,17,20],
  "Find the instant when the line crosses ~v=0~. Measure the positive and negative parts separately. For displacement add signed areas. For distance add the magnitudes of the separate areas. Touching zero without changing sign does not reverse the motion.",
  ["Unequal triangles","Velocity decreases uniformly from 6 m/s to ~-3~ m/s in 9 s. With gradient ~-1\\,\\mathrm{m\\,s^{-2}}~ it reaches zero at 6 s. The signed triangle areas are 18 m and ~-4.5\\,\\mathrm m~. The displacement is 13.5 m and the distance is 22.5 m."]);
ask("Compare equal triangles","Velocity decreases uniformly from 4 m/s to ~-4~ m/s in 8 s. Give displacement and then distance in metres.",
  cross,start(8,0,0),[0,16],"The graph crosses the time axis halfway through the motion.",
  "Each triangle has area magnitude ~\\frac12\\times4\\times4=8\\,\\mathrm m~.",
  "The displacement is ~8-8=0~. The distance is ~8+8=16\\,\\mathrm m~.","ordered");
ask("Turn near the start","Velocity changes uniformly from 2 m/s to ~-6~ m/s over 8 s. Give the displacement and then the distance in metres.",
  cross,start(8,1,0),[-16,20],"The two triangles have different bases.",
  "The acceleration is ~-1\\,\\mathrm{m\\,s^{-2}}~. Velocity vanishes after 2 s, so the signed areas are ~\\frac12(2)(2)=2~ and ~-\\frac12(6)(6)=-18~ in metres.",
  "The displacement is ~2-18=-16\\,\\mathrm m~ and the distance is ~2+18=20\\,\\mathrm m~.","ordered");
ask("Find the zero crossing","A straight velocity line runs from ~-12~ m/s at 2 s to 8 m/s at 12 s. Give the clock time in seconds at which motion reverses.",
  cross,start(2,1,1),8,"The start of the interval is not the start of the clock.",
  "The gradient is ~\\frac{8-(-12)}{12-2}=2\\,\\mathrm{m\\,s^{-2}}~. Reaching zero takes ~\\frac{12}{2}=6~ seconds.",
  "The clock reads ~2+6=8~ seconds at reversal.");
ask("Return to the initial position","A particle has velocity ~v=5-t~ in metres per second for ~0\\le t\\le12~ seconds. At what positive time in seconds does it first return to its initial position?",
  cross,start(8,0,0),10,"Zero velocity and zero displacement describe different events.",
  "At 5 s the positive triangle has area ~\\frac12(5)(5)=12.5\\,\\mathrm m~.",
  "The negative triangle needs the same area. Its height magnitude equals its duration, so the duration is 5 s. The return is at 10 s.");
ask("Use a signed area summary","A velocity graph encloses 28 m of positive area followed by 13 m of area below the axis. The journey lasts 10 s. Give the average velocity and then the average speed in metres per second.",
  cross,start(7,0,0),["3/2","41/10"],"Find displacement and total distance separately.",
  "The displacement is ~28-13=15\\,\\mathrm m~. The distance is ~28+13=41\\,\\mathrm m~.",
  "Dividing both by 10 s gives average velocity 1.5 m/s and average speed 4.1 m/s.","ordered");

section("Build a graph in stages",undefined,13,[21,22,25,27],
  "Mark clock times at each change in acceleration. Plot the velocity at each marked time and join successive points by straight lines for constant acceleration. Constant velocity gives a horizontal segment. Rest gives a segment on the time axis. Calculate the area of each stage separately.",
  ["A short delivery run","A cart accelerates uniformly from rest to 8 m/s in 4 s, cruises for 3 s and slows uniformly to rest in 2 s. Plot the points ~(0,0),(4,8),(7,8),(9,0)~ in seconds and metres per second. The three areas are ~16,24,8~ metres, so the distance is 48 m."]);
ask("Sketch a start, cruise and stop","A cart reaches 6 m/s uniformly from rest in 2 s, cruises for 2 s, brakes uniformly to rest in 2 s and waits 2 s. Sketch its velocity graph and find the total distance in metres.",
  stages,start(8,0,0),24,"Mark the times 0, 2, 4, 6 and 8 seconds.",
  "Plot successive velocities ~0,6,6,0,0~ in metres per second. The moving stages form a triangle, a rectangle and a triangle.",
  "Their areas are ~6+12+6=24\\,\\mathrm m~. The wait adds no distance.");
ask("Continue the same negative acceleration","A cart reaches 6 m/s uniformly from rest in 2 s, holds that velocity until 4 s and then accelerates at ~-3\\,\\mathrm{m\\,s^{-2}}~ until 8 s. Find its final velocity in metres per second and its displacement in metres.",
  stages,start(8,1,0),[-6,18],"Continue the sloping line through the time axis at 6 s.",
  "At 8 s the velocity is ~6-3(8-4)=-6\\,\\mathrm{m\\,s^{-1}}~.",
  "The first two areas sum to ~6+12=18~ m. The last two triangles cancel, so the displacement is 18 m.","ordered");
ask("Read the middle section","A velocity graph rises to ~9\\,\\mathrm{m\\,s^{-1}}~ at 3 s, stays horizontal until 7 s, then falls. Find the acceleration in metres per second squared and displacement in metres during the horizontal stage alone.",
  stages,start(3,0,0),[0,36],"The stage lasts four seconds.",
  "The horizontal line has zero gradient, so acceleration is zero.",
  "Its area is ~9(7-3)=36\\,\\mathrm m~.","ordered");
ask("Find an unknown cruise time","A runner speeds up uniformly from rest to 10 m/s in 4 s, travels at this speed for T seconds, then slows uniformly to rest in 2 s. The total distance is 150 m. Find T in seconds.",
  stages,start(4,0,0),12,"Remove the two triangular areas from the total.",
  "The triangles contribute ~\\frac12(4)(10)+\\frac12(2)(10)=30\\,\\mathrm m~.",
  "The cruise distance is ~150-30=120\\,\\mathrm m~, so ~T=\\frac{120}{10}=12~ seconds.");
ask("Reconstruct a peak velocity","A velocity graph is a triangle above the axis, starting and ending at rest over a total of 14 s. The journey covers 98 m. Find the peak velocity in metres per second.",
  stages,start(2,0,0),14,"The peak time does not affect the total triangular area for a fixed height.",
  "Write ~\\frac12\\times14\\times V=98~ for peak velocity V.",
  "The equation gives ~7V=98~, so ~V=14\\,\\mathrm{m\\,s^{-1}}~.");
ask("Check a sketched reversal","Build the graph with velocity readings ~0,6,6,-3,0~ m/s at times ~0,2,4,6,8~ s. Join successive points by straight lines. Find the time in seconds when the direction changes.",
  stages,start(5,1,0),"16/3","The change of direction is between 4 s and 6 s. Use the graph builder below the model.",
  "During this interval the gradient is ~\\frac{-3-6}{2}=-\\frac92~ in metres per second squared.",
  "The velocity falls from 6 to zero in ~6\\div\\frac92=\\frac43~ seconds. The clock reads ~4+\\frac43=\\frac{16}{3}~ seconds.");
ask("Add mixed stages","Velocity is 4 m/s for 3 s, then falls uniformly to ~-2~ m/s over 6 s and stays at ~-2~ m/s for 2 s. Find the displacement and distance in metres.",
  stages,start(8,1,0),[14,26],"Split the sloping section four seconds after it starts.",
  "The signed areas in metres are 12 for the first rectangle, 8 and ~-2~ for the two triangles and ~-4~ for the final rectangle.",
  "The displacement is ~12+8-2-4=14\\,\\mathrm m~. The distance is ~12+8+2+4=26\\,\\mathrm m~.","ordered");

section("Check a velocity graph",undefined,7,[28,29,30],
  "Check that each stage begins at the previous endpoint. Gradients have acceleration units. Areas have length units. If a distance is smaller than the magnitude of the displacement, revisit any crossing of the axis.",
  ["A zero that is not a turn","A graph joins ~(0,4)~ to ~(2,0)~ to ~(5,6)~ by straight segments. Velocity touches zero and stays non-negative. Both triangles count positively, giving distance and displacement ~4+9=13\\,\\mathrm m~."]);
ask("Exit · speed and acceleration","Velocity changes uniformly from ~-3~ to ~-15~ metres per second in 6 s. Find the acceleration in metres per second squared and then the increase in speed in metres per second.",
  gradient,start(7,1,0),[-2,12],"Use signed values for the gradient and magnitudes for speed.",
  "Acceleration is ~\\frac{-15-(-3)}{6}=-2\\,\\mathrm{m\\,s^{-2}}~.",
  "Speed increases from 3 to 15 metres per second. The increase is 12 m/s.","ordered");
ask("Exit · signed triangles","Velocity rises uniformly from ~-4~ to 8 metres per second over 6 s. Find displacement and then distance in metres.",
  cross,start(6,1,1),[12,20],"The first triangle lies below the axis.",
  "With acceleration ~2\\,\\mathrm{m\\,s^{-2}}~, velocity is zero at 2 s. The signed areas are ~-4\\,\\mathrm m~ and ~16\\,\\mathrm m~.",
  "Displacement is ~-4+16=12\\,\\mathrm m~ and distance is ~4+16=20\\,\\mathrm m~.","ordered");
ask("Exit · reconstruct a stage","A vehicle speeds up uniformly from rest to 12 m/s in 3 s, cruises for 4 s and then slows uniformly to rest. It travels 96 m altogether. Find the braking time in seconds.",
  stages,start(6,0,0),5,"Find the area left for the final triangle.",
  "The first triangle and the rectangle give ~18+48=66\\,\\mathrm m~. The remaining area is 30 m.",
  "The final triangle has height 12 m/s, so ~\\frac12(12)T=30~ and ~T=5~ seconds.");

export const m1VelocityGraphsDeck=assemble(advancedLessons.find(l=>l.id==="m1VelocityGraphs")!,groups,cards,{model:cross,seed:start(6,0,0)},{
  hook:"Two shaded triangles have equal areas but lie on opposite sides of the time axis. What can you conclude about the particle’s final position?",
  objective:"Use gradients for acceleration and signed areas for displacement, and sketch multi-stage velocity graphs.",
  success:"I can distinguish acceleration from speed change, split a graph at reversals and recover a missing stage.",
  codes:"9709 Mechanics · 4.2 Kinematics · Velocity and time",
  homework:"A velocity line falls from 15 to 3 m/s in 6 s. Find acceleration and displacement. Find displacement and distance for a uniform change from 8 to minus 6 m/s in 7 s. Sketch a journey from rest to 9 m/s in 3 s, 5 s of cruising and a 4 s stop under uniform braking, then find its total distance.",
  examples,notes:[
    ["Height","Read signed velocity."],
    ["Slope","Divide the change in velocity by the change in time."],
    ["Area","Use signed area for displacement."],
    ["Reversal","Split at a change of sign for distance."],
    ["Stages","Plot clock times and check the joins."]
  ]
});
