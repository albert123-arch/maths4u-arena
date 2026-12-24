import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-rate-graphs",rules="lower-0862-s7-functions";

section("A reading and a rate",rules,8,[1,3,4,8],"Read the labels and use equal time intervals to work out the rate.",
  ["An empty tray","A machine lays 18 tiles in 6 minutes at a steady rate. Each minute it lays ~18/6=3~ tiles. At 4 minutes it has laid 12 tiles. The height is the total so far. The rate is the change per minute."]);
ask("Watch the line grow","A line starts at (0, 0) and reaches (6, 24). Time is in minutes and height counts pages printed. Printing is steady. Give the page count at minutes 1, 3 and 5.","s7SteadyTrace",[0,4,3,0],[4,12,20],
  "Count the six equal time intervals.","The printer produces ~24/6=4~ pages each minute.","Multiply four by 1, 3 and 5 to obtain 4, 12 and 20.","ordered");
ask("Read in reverse","A belt moves at 6 metres per second. It starts at the zero mark. Give the seconds when the marker reaches 12, 24 and 30 metres.","s7SteadyTrace",[0,6,2,0],[2,4,5],
  "Start on the vertical scale and move to the graph, then down.","Read across from 12 and 24 to find 2 and 4 seconds.","For 30 metres, ~30/6=5~ seconds.","ordered");
ask("Two readings to one rate","A cyclist travels steadily from the start. The time and distance pairs are (2, 10) and (5, 25), in seconds and metres. Give elapsed seconds, metres gained and metres per second between these readings.","s7SteadyTrace",[0,5,5,0],[3,15,5],
  "Both differences must use the same interval.","Subtract the two times to get 3 seconds and the two distances to get 15 metres.","The rate is ~15/3=5~ metres per second.","ordered");
ask("Describe all times","A graph of distance in metres against time in seconds is a straight line from (0, 0) to (6, 48). Enter the expression for distance after t seconds on this interval.","s7SteadyTrace",[0,8,4,0],"8t",
  "Find the increase for one second.","The graph starts at zero and gains ~48/6=8~ metres each second.","For t seconds the distance in metres is ~8t~.","expression");
ask("Halfway between ticks","A robot moves away at 10 cm per second. It starts at 0 cm. Give the distances in cm after 1.5 and 4.5 seconds, then the time in seconds to reach 53 cm.","s7SteadyTrace",[0,10,4,0],[15,45,5.3],
  "A straight segment allows readings between the marked times.","Multiply by 10 to get 15 cm and 45 cm.","Divide 53 by 10 to recover 5.3 seconds.","ordered");
ask("Falling readings","The air temperature is initially 12°C and falls steadily by 3°C each hour. Give the temperatures in °C after two, four and six hours.","s7SteadyTrace",[12,-3,4,0],[6,0,-6],
  "Follow the line below zero.","After two hours the fall is 6°C and after four hours it is 12°C.","The readings are 6°C, 0°C and ~12-18=-6~°C.","ordered");
ask("The tank runs down","A straight segment takes a tank from 30 litres at minute 0 to 6 litres at minute 6. Give the litres lost, the litres lost per minute and the litres remaining after four minutes.","s7SteadyTrace",[30,-4,4,0],[24,4,14],
  "A loss is reported here as a positive amount.","The tank loses 24 litres in six minutes, or four per minute.","After four minutes ~30-16=14~ litres remain.","ordered");
ask("Read a flat section","The height of water in a bowl is 7 cm throughout a six-minute observation. Which conclusions follow from this height graph alone?","s7SteadyTrace",[7,0,4,0],"The plotted line is horizontal|The change in height is zero|The height at minute 3 is 7 cm",
  "The graph measures height. It gives no direct flow readings.","All the readings are 7 cm. Their differences are zero.","The level could stay constant with balanced inflow and outflow.",
  ["The plotted line is horizontal","The bowl is empty","The change in height is zero","No water can be flowing in","The height at minute 3 is 7 cm"]);

section("Out and back",reader,8,[9,12,14,16],"Separate distance from a landmark from total distance travelled. Use the correct units for the slope.",
  ["A walker turns","On a straight path a walker moves 6 m away from a gate and 2 m back towards it. The final distance from the gate is 4 m, but the total length walked is 8 m."]);
ask("Which story works?","A line shows distance from a gate on a straight path. It rises from 0 to 4 in two minutes, stays at 4 for two minutes and returns steadily to zero in two more. Which story fits?","s7IntervalStory",[1,2,4,0],"Walk out, wait, then walk back",
  "The final height of zero means the person is at the gate.","The outward trip and the return each take two minutes.","The middle section has fixed distance, so a wait on this straight path fits.",
  ["Walk away faster and faster","Walk out, wait, then walk back","Wait at the gate for the first two minutes","Keep walking away for six minutes"]);
ask("Delivery route","On a straight road a rider moves away from a depot at 3 km per hour for two hours and waits an hour. Give the distances from the depot after 1 and 2 hours, then the distance after the wait.","s7SteadyTrace",[0,3,2,0],[3,6,6],
  "Use the model for the moving part only.","One hour gives 3 km and two give 6 km.","Waiting adds no distance, so the rider stays 6 km from the depot.","ordered");
ask("A second section","At minute 2 a cart is 2 m from a wall. At minute 4 it is 8 m from the wall. It moves steadily straight away between these times. Give its change in distance, the rate in metres per minute and its distance at minute 3.","s7IntervalStory",[2,2,4,0],[6,3,5],
  "Find the length of the interval first.","The increase is ~8-2=6~ metres over two minutes, or 3 metres per minute.","One minute after the first reading the cart is 5 metres away.","ordered");
ask("Which stretch is faster?","A marker travels in a straight line. Its distance from the start rises steadily from 0 to 2 m in two seconds and then from 2 to 8 m over the next two seconds. Give the two speeds in m/s and the factor by which the speed increases.","s7IntervalStory",[2,0,4,0],[1,3,3],
  "Use the distance gained in each two-second interval.","The first speed is ~2/2=1~. The second is ~6/2=3~.","The second speed is three times the first.","ordered");
ask("Trace a short walk","A child walks straight from a gate to a tree 4 m away in two seconds. After waiting two seconds, the child returns at the same speed. Give the speed in m/s, distance from the gate after five seconds and total metres walked in six seconds.","s7IntervalStory",[1,4,5,0],[2,2,8],
  "At second 5 the child has been walking back for one second.","The speed is ~4/2=2~ m/s. Returning for one second leaves 2 m.","The walk covers ~4+4=8~ metres in total.","ordered");
ask("Returning to a post","A cart starts 6 metres from a post and travels towards it at 1 metre per second. Write the expression for the distance in metres from the post after t seconds, up to arrival.","s7SteadyTrace",[6,-1,3,0],"6-t",
  "Start with the initial distance and subtract the distance travelled.","The graph starts at (0, 6) and goes down one unit each second.","The expression ~6-t~ gives zero at the arrival time of 6 seconds.","expression");
ask("A lift below ground","A lift starts 8 metres below street level and rises 3 metres each second. Give the signed heights in metres after 1, 3 and 5 seconds.","s7SteadyTrace",[-8,3,3,0],[-5,1,7],
  "Set street level to zero.","Begin at −8 and add 3, 9 or 15.","This gives −5, 1 and 7 metres relative to street level.","ordered");
ask("Meet the ground","A lift starts at height −10 m and rises steadily at 4 m/s. Give the time to reach zero in seconds and the height in metres after six seconds.","s7SteadyTrace",[-10,4,2,0],[2.5,14],
  "The first ten metres are below ground.","Ten metres at four metres per second take 2.5 seconds.","After six seconds the height is ~-10+24=14~ m.","ordered");

section("Follow each section",reader,7,[17,20,22,23],"Use a different calculation for each section. Test descriptions against particular points.",
  ["A turning point","Depth rises from 2 to 8 cm in three minutes, then falls to 6 cm. It gained 6 cm and lost 2 cm. Its overall change was a rise of 4 cm."]);
ask("Measure the pause","A walker’s distances from camp along a straight path at hours 0 through 6 are 6, 5, 4, 4, 2, 0, 0 km on a graph with straight joins. Give the start and end times of the first pause, then its duration, all in hours.","s7IntervalStory",[3,2,3,0],[2,3,1],
  "Look for consecutive equal readings.","The first equal readings are 4 and 4, at hours 2 and 3.","The interval lasts ~3-2=1~ hour.","ordered");
ask("Read a faster descent","A cable car’s heights in metres at seconds 0 to 6 are 6, 5, 4, 4, 2, 0, 0. Give the metres lost per second from 0 to 2 and from 3 to 5, then the factor comparing the second rate with the first.","s7IntervalStory",[3,3,5,0],[1,2,2],
  "Treat the sizes of both falls as positive.","The first drop is 2 m over two seconds. The second is 4 m over two seconds.","The rates are 1 and 2 m/s, so the later descent is twice as fast.","ordered");
ask("Same start and finish?","A temperature graph gives readings 1, 3, 5, 4, 3, 3, 5 in °C at hours 0 through 6. Give the first hour when 5°C is reached, the lowest temperature after that hour and the overall change across all six hours.","s7IntervalStory",[4,2,6,0],[2,3,4],
  "Check the earliest maximum and then look to its right.","The reading first reaches 5 at hour 2. It drops to 3 at hours 4 and 5.","The overall rise is ~5-1=4~°C.","ordered");
ask("Flat twice","On a distance graph for a straight return journey, the readings at minutes 0 to 6 are 6, 5, 4, 4, 2, 0, 0 metres. The segments are straight. Give the total minutes stopped, the minutes moving and the total distance walked.","s7IntervalStory",[3,0,6,0],[2,4,6],
  "Look for two separate waits.","Minutes 2 to 3 and 5 to 6 are level, leaving four moving minutes.","All movement is towards the start point of the distance scale. Six metres are covered.","ordered");
ask("Departure after a wait","The distance in metres from a bench is 4, 4, 2, 0, 1, 2, 3 at seconds 0 through 6, with straight segments. Give the first second at the bench, the speed in m/s from second 1 to 3 and the speed from second 3 to 6.","s7IntervalStory",[6,1,3,0],[3,2,1],
  "A zero distance means the bench has been reached.","At second 3 the reading is zero. The approach covers 4 metres in 2 seconds.","The speeds are 2 m/s towards the bench and 1 m/s away.","ordered");
ask("A nonzero start","The water in a tank is 7 cm deep initially. With a steady rise of 2 cm each minute, give the initial depth, the increase during five minutes and the final depth in cm.","s7SteadyTrace",[7,2,5,0],[7,10,17],
  "Count only the added water when calculating the change.","In five minutes the surface rises 10 cm.","The initial 7 cm and the rise together give 17 cm.","ordered");
ask("What does the intercept mean?","A graph of money saved against weeks includes (0, 12) and (6, 30) and has a constant rate. Choose each correct interpretation.","s7SteadyTrace",[12,3,6,0],"The starting amount was $12|The gain was $3 each week|The gain over the six weeks was $18",
  "Compare the amount at week zero with the amount at week six.","The gain is ~30-12=18~ dollars in six weeks.","The rate is $3 per week. The initial $12 is included in the final $30.",
  ["The starting amount was $12","The gain was $5 each week","The gain was $3 each week","The gain over the six weeks was $18"]);

section("Separate the start from the change",rules,9,[24,26,29,32,36],"Recover a missing initial reading and compare steady rates, even when the graphs start at different heights.",
  ["Work backwards","At minute 4 a reservoir gauge reads 21 cm. It has risen steadily by 3 cm per minute. Four steps back remove 12 cm, so it started at 9 cm."]);
ask("Work back to zero","A straight-line graph passes through (2, 13) and (5, 25). Give the rise per step, the value at zero and the value at 6.","s7SteadyTrace",[5,4,2,0],[4,5,29],
  "Use the three steps between the points.","The rise per step is ~12/3=4~. Going back two steps removes eight from 13.","It starts at 5. One step beyond 25 gives 29.","ordered");
ask("Cooling drink","At minute 1 a drink is at 24°C and at minute 5 it is at 8°C. Assume a steady fall from minute 0 to minute 6. Give the fall per minute, the initial temperature and the temperature after six minutes.","s7SteadyTrace",[28,-4,5,0],[4,28,4],
  "Count four gaps from minute 1 to minute 5.","A fall of 16 over four minutes gives four per minute. Go back one step from 24 to reach 28.","One step after minute 5 gives 4°C.","ordered");
ask("Rate or average reading?","A balance starts at 15 g and increases to 45 g in six seconds at a steady rate. Give the mass gained, the gain per second and the mass at second 3.","s7SteadyTrace",[15,5,3,0],[30,5,30],
  "Subtract the starting mass before you divide.","The change is 30 g and the rate is 5 g per second.","After three seconds another 15 g has been added, so 30 g is displayed.","ordered");
ask("Missing end of a scale","A plant is 8 cm high at week 0 and 14 cm at week 3. Continue the straight-line model to week 6. Give the rate in cm per week and the heights at weeks 4 and 6.","s7SteadyTrace",[8,2,4,0],[2,16,20],
  "The growth is spread evenly over three weeks in the model.","Six centimetres in three weeks means 2 cm per week.","Add 2 and then 6 to the week 3 height, giving 16 cm and 20 cm.","ordered");
ask("Fuel left","A boat starts with 30 litres of fuel and uses 5 litres each hour. Give the litres left after 2.5 hours, the time in hours when only 5 litres remain and when it runs out.","s7SteadyTrace",[30,-5,5,0],[17.5,5,6],
  "A reading of 5 litres means 25 litres have been used.","At 2.5 hours it has used 12.5 litres, leaving 17.5.","At 5 hours it has 5 litres. At 6 hours it reaches zero.","ordered");
ask("Compare two charging leads","Device A starts at 20% charge and gains 4 percentage points per minute. B starts at 8% and gains 7 points per minute. Give their percentages after three minutes in order and the minute they first agree.","s7SteadyTrace",[20,4,3,0],[32,29,4],
  "B closes the starting gap by three points per minute. Try each rule in the lab.","After three minutes A reads 32% and B reads 29%.","The initial gap is 12 points. At minute 4 both have reached 36%.","ordered");
ask("A negative intercept","A sensor reading rises steadily from −8 at time 0 to 10 at time 6. Give the change, the change per step and the reading at time 2.","s7SteadyTrace",[-8,3,2,0],[18,3,-2],
  "Count up to zero and then beyond.","The change is ~10-(-8)=18~, so each step adds 3.","At time 2 it reads ~-8+6=-2~.","ordered");
ask("Find two times","A line starts at 6 and rises by 4 per step. Give the input for output 14, the input for output 26 and the number of steps between those readings.","s7SteadyTrace",[6,4,2,0],[2,5,3],
  "Subtract the starting value before dividing.","The gains are 8 and 20. Dividing by four gives inputs 2 and 5.","There are three steps from 2 to 5.","ordered");
ask("Is this a conversion graph?","A graph begins at (0, 9) and rises by one for each step right. Which stories could it show?","s7SteadyTrace",[9,1,4,0],"A tank begins with 9 litres and gains 1 litre per minute|A child aged 9 grows one year older each birthday",
  "Test each story at input zero.","Both the tank and the age start at nine and gain one per step.","A conversion between lengths maps zero to zero. A constant temperature does not increase.",
  ["A tank begins with 9 litres and gains 1 litre per minute","Metres converted into centimetres","A child aged 9 grows one year older each birthday","A constant temperature of 9°C"]);
ask("Borrowing a bike","A bike hire graph has a starting charge of $4 and then rises by $1 per hour. Give the charges for 2 and 6 hours in dollars, then the hours bought for $9.","s7SteadyTrace",[4,1,2,0],[6,10,5],
  "The opening charge occurs once.","Adding 4 to 2 and 6 gives $6 and $10.","Subtract 4 from 9 to get five hours.","ordered");
ask("Two hire schemes","Plan A costs $1 per hour plus a $6 fee. Plan B costs $3 per hour. Give the dollar costs for two hours, A then B, and the hours giving an equal bill.","s7SteadyTrace",[6,1,2,0],[8,6,3],
  "B gains two dollars on A each hour.","At two hours the bills are $8 and $6.","After three hours B has caught up by $6. Both bills are $9.","ordered");
ask("Same change, different starts","Gauge A starts at 3 and gauge B at 11. Both add 2 every minute. Give their readings after five minutes, then the positive gap after six minutes.","s7SteadyTrace",[3,2,5,0],[13,21,8],
  "An equal gain leaves the original gap unchanged.","After adding 10 the gauges read 13 and 21.","Their gap remains ~11-3=8~ at every time.","ordered");
ask("When does doubling work?","One graph uses ~y=4x~, the other ~y=x+4~. Select every true claim for positive inputs.","s7SteadyTrace",[4,1,4,0],"Doubling x doubles the first output|The second starts at 4 when extended to x = 0|The first rises by 4 per step",
  "Try x equal to 1 and 2.","The first outputs are 4 and 8. The second outputs are 5 and 6.","The fixed 4 in the second rule is added just once. The first gains 4 per input step.",
  ["Doubling x doubles the first output","Doubling x doubles the second output","The second starts at 4 when extended to x = 0","The first rises by 4 per step"]);
ask("Two timers","The first timer starts at 12 seconds and advances by one second each second. The second starts at zero and advances three times as fast. Give their readings after five seconds in order, then their shared reading after six seconds.","s7SteadyTrace",[12,1,5,0],[17,15,18],
  "Only one timer starts at zero.","At five seconds the displays are ~12+5=17~ and ~3\\times5=15~.","At six seconds both show 18.","ordered");

section("Choose labels and tell a story",reader,7,[38,39,42,43],"Describe the shape so a partner could redraw it. Challenge a proposed story with a particular reading.",
  ["One picture, several meanings","A falling line may mean a cooler room or less water in a tank. If it crosses below zero, a temperature in °C is possible. A volume remaining in litres is impossible below zero."]);
ask("How far did it drop?","At each hour from 0 to 6 a reading is recorded. The values are 0, 4, 6, 7, 7, 6, 4. Give the largest increase in one hour, the first hour of the maximum reading and the total fall from the maximum to the final reading.","s7IntervalStory",[5,3,6,0],[4,3,3],
  "Compare neighbouring values and find the first 7.","The changes begin with +4, +2, +1. The value first reaches 7 at hour 3.","The fall from 7 to 4 is 3.","ordered");
ask("Could these be totals?","A graph rises, stays level, then falls. Time increases to the right. Choose every vertical label that could fit.","s7IntervalStory",[5,2,6,0],"Water depth in a pond|Temperature of a drink|Distance from a gate",
  "A label must allow decreases.","A pond can drain, a drink can cool and a walker can come back.","A cumulative count of arrivals or total distance travelled cannot decrease.",
  ["Water depth in a pond","Total steps taken so far","Temperature of a drink","Distance from a gate","Total arrivals since opening"]);
ask("A reading below zero","A graph falls from 8 to −4 at a steady rate over six hours. Which quantity could be plotted against time?","s7SteadyTrace",[8,-2,5,0],"Air temperature in °C",
  "Test the value at hour 6.","At the end the reading is −4.","Temperature in °C can be below zero. Length, volume and a count cannot be negative.",
  ["Water remaining in litres","Air temperature in °C","Height of a growing plant from its base","Number of pupils in a room"]);
ask("Describe it to a partner","A line joins (0, 0), (2, 4), (4, 4) and (6, 0) in order. Which instructions reproduce it?","s7IntervalStory",[1,0,6,0],"Rise two per step for two steps, stay level for two, fall two per step for two",
  "Use the horizontal length of each part.","There are three parts of length two. The rises are +4, 0 and −4.","Divide each change by two to get +2, 0 and −2 per step.",
  ["Rise four per step twice, wait, fall four per step twice","Rise two per step for two steps, stay level for two, fall two per step for two","Rise two per step, then fall immediately for four steps"]);
ask("Equal readings hide a change","A graph joins the readings 1, 3, 5, 4, 3, 3, 5 at whole seconds 0 to 6. Between seconds 1 and 4, give the overall change, the highest reading and the sum of the sizes of all changes.","s7IntervalStory",[4,1,4,0],[0,5,4],
  "Track the values between the endpoints.","The readings start and end at 3, but reach 5 between them.","The changes have sizes 2, 1 and 1, making 4 in total.","ordered");
ask("A level speed graph","A graph shows speed in metres per second against time. It stays at 5 for six seconds. Select all correct descriptions.","s7SteadyTrace",[5,0,6,0],"The speed is constant|The object covers 30 metres|The speed does not increase",
  "The vertical label says speed, not distance.","A horizontal line at 5 gives 5 metres every second.","Six such seconds cover 30 metres. The object is moving.",
  ["The object is stationary","The speed is constant","The object covers 30 metres","The speed does not increase"]);
ask("A falling speed graph","A skateboard’s speed drops steadily from 6 m/s to 0 over six seconds. What can you conclude?","s7SteadyTrace",[6,-1,6,0],"It slows down|It reaches zero speed at second 6",
  "Read the vertical quantity first.","The speed gets smaller each second until zero.","Speed alone does not tell us the direction or the final position.",
  ["It slows down","It must turn back","It reaches zero speed at second 6","It must finish where it started"]);
ask("Reject a tempting label","A graph joins (0, 0), (2, 2), (4, 8), (5, 8) and (6, 10). Which pair of labels is impossible?","s7IntervalStory",[2,2,5,0],"Metres and the equivalent number of centimetres",
  "Check whether the second number is always a fixed multiple of the first.","The graph changes steepness and even contains a level part.","A conversion from metres to centimetres must always multiply by 100. The timed stories can change rate.",
  ["Time and distance travelled by a toy car","Metres and the equivalent number of centimetres","Time and total water collected with a changing flow"]);

section("Experiment with a steady tap",reader,9,[46,49,50,51,53],"Relate a rate of filling to the depth graph. Predict when the graph becomes steeper, then turn and fill the model.",
  ["Same tap, different floor areas","A tap delivers 4 cm³ each second. A layer 1 cm deep over 4 cm² holds 4 cm³. Over 8 cm² it holds 8 cm³. One centimetre of rise takes one second in the first chamber and two in the second."]);
ask("Steady rise","A narrow tank starts empty. Its depth increases by 1 cm each second and stops rising when full at 6 cm. Give the depth at seconds 2 and 5 and the time in seconds it first fills.","s7FillingTank",[1,1,2,20],[2,5,6],
  "The two chambers have matching widths.","Each second adds 1 cm of depth, so the readings are 2 and 5 cm.","At second 6 the depth reaches 6 cm.","ordered");
ask("Double the floor area","An empty tank has a constant floor area of 8 cm² and height 6 cm. The tap adds 4 cm³ per second. Give the rise per second in cm, the depth at second 4 and the filling time in seconds.","s7FillingTank",[2,2,4,25],[.5,2,12],
  "A one-centimetre layer needs 8 cm³.","The rise per second is ~4/8=0.5~ cm. Four seconds give 2 cm.","At half a centimetre a second, six centimetres take 12 seconds.","ordered");
ask("Read the join","The lower chamber of a tank has area 4 cm² and the upper has area 8 cm². Both are 3 cm tall. From empty a tap delivers 4 cm³ per second. Give the time to the join, time in the upper part and total time to fill, in seconds.","s7FillingTank",[1,2,3,15],[3,6,9],
  "Find each chamber’s capacity before dividing by the flow.","The lower part holds 12 cm³ and the upper part holds 24 cm³.","Their filling times are 3 and 6 seconds, giving 9 seconds in all.","ordered");
ask("Choose a wide neck","An empty vessel has a narrow lower chamber of constant area and a wider upper chamber, also of constant area. The flow is steady. How does its depth graph look up to the filling time?","s7FillingTank",[1,2,2,35],"Two rising segments, steeper first",
  "Which part needs less water for a centimetre of rise?","The narrow chamber fills to each new centimetre sooner.","The depth rises quickly and then more slowly, without a jump.",
  ["Two rising segments, steeper first","Two rising segments, steeper second","A rise followed by a fall","A sudden jump at the join"]);
ask("A wider base","A tank’s lower area is 8 cm² and upper area 4 cm². Both chambers are 3 cm high. The tap adds 4 cm³ per second from empty. Give the depth in cm at seconds 4, 6 and 8.","s7FillingTank",[2,1,4,20],[2,3,5],
  "After the join, use the time since reaching it.","The first six seconds give 0.5 cm each, so the depths at 4 and 6 seconds are 2 and 3 cm.","Two more seconds in the narrow top add 2 cm, reaching 5 cm.","ordered");
ask("Change the order","Two chambers of equal height but different areas swap positions. A steady tap fills each arrangement from empty. Which facts stay the same?","s7FillingTank",[2,1,5,0],"Total capacity|Time to fill completely|Depth when full",
  "The same two volumes are still needed.","The total volume and total height are unchanged. The flow is unchanged too.","The join can be reached at a different time, and the initial steepness changes.",
  ["Total capacity","Time to fill completely","Initial rate of depth increase","Depth when full","Time to the join"]);
ask("When the line flattens","Water flows at 4 cm³ per second into an open tank that holds 24 cm³. Starting empty it fills at second 6. The tap stays on for two more seconds. Choose all true statements.","s7FillingTank",[1,1,8,0],"The depth stays at its maximum|8 cm³ overflows|The tap has supplied 32 cm³",
  "Separate what enters from what can remain.","Eight seconds supply 32 cm³. The tank can retain 24 cm³.","The surplus 8 cm³ spills. A flat graph of depth does not mean the tap has stopped.",
  ["The depth stays at its maximum","8 cm³ overflows","The tank now holds 32 cm³","The tap has supplied 32 cm³"]);
ask("Design a vessel","The graph of depth against time from a steady tap has a gentle rise first and a rise twice as steep later. Select the model that fits before the vessel is full.","s7FillingTank",[2,1,6,30],"Lower area 8 cm² and upper area 4 cm²",
  "Twice the depth change requires half the area for the same volume.","A wide bottom makes the initial rise slower.","Halving the floor area from 8 to 4 cm² doubles the rise per second.",
  ["Lower area 8 cm² and upper area 4 cm²","Lower area 4 cm² and upper area 8 cm²","Both areas 8 cm²"]);

section("Distance and speed",reader,7,[54,56,59],"Describe when an object speeds up or slows down. Check whether height means speed or distance.",
  ["A high horizontal line","On a speed graph a flat section at 6 m/s means the object covers 6 metres every second. On a distance travelled graph a flat section at 6 metres means no further distance is added."]);
ask("Speeding up","A scooter’s speed in m/s at seconds 0 through 6 is 0, 2, 4, 4, 4, 2, 0 with straight joins. Give the maximum speed, seconds at maximum speed and the decrease in speed each second during the final two seconds.","s7IntervalStory",[1,2,4,0],[4,2,2],
  "The level part starts at second 2 and ends at second 4.","The maximum is 4 m/s, held for two seconds.","A fall from 4 to 0 over two seconds is a decrease of 2 m/s each second.","ordered");
ask("Read the changing speed","A runner’s speed readings at seconds 0 through 6 are 0, 1, 2, 5, 8, 8, 10 m/s. Give the increase in speed over the first two seconds, the increase over the next two and the speed at second 5.","s7IntervalStory",[2,2,4,0],[2,6,8],
  "Read the differences before interpreting the height.","The first change is ~2-0=2~ and the next is ~8-2=6~.","At second 5 the reading is still 8 m/s.","ordered");
ask("How far at steady speed?","A speed graph rises to 4 m/s at second 2 and stays at that speed until second 4. Give the duration of this level section in seconds, the change in speed across it and the metres covered during it.","s7IntervalStory",[1,2,4,0],[2,0,8],
  "A flat speed line above zero still means movement.","The two-second section has no change in speed.","Four metres each second for two seconds gives 8 metres.","ordered");
ask("Slow to a stop","A train slows steadily from 12 m/s to 0 in six seconds. Give the fall in speed each second, its speed after two seconds and the time when it first reaches 4 m/s.","s7SteadyTrace",[12,-2,2,0],[2,8,4],
  "Divide the total fall by six.","The fall per second is ~12/6=2~ m/s. After two seconds the speed is 8 m/s.","A fall of 8 m/s takes four seconds.","ordered");
ask("Which measurement?","A graph is flat at 3 for five seconds. In which situation must the object be moving during that interval?","s7SteadyTrace",[3,0,5,0],"The vertical axis is speed in m/s",
  "Look at the units of the vertical measurement.","A speed of 3 m/s requires movement throughout.","A fixed distance travelled means no extra movement. An unchanged temperature tells us nothing about motion.",
  ["The vertical axis is speed in m/s","The vertical axis is total distance travelled in metres","The vertical axis is temperature in °C"]);
ask("Choose the complete story","A graph of distance from a bench on a straight path joins (0, 4), (1, 4), (3, 0) and (6, 3). Time is in seconds and distance in metres. Which story fits every section?","s7IntervalStory",[6,1,6,0],"Wait, approach at 2 m/s, then move away at 1 m/s",
  "The distance reaches zero at the bench.","First there is no change. Then four metres are covered towards the bench in two seconds.","The final three metres take three seconds moving away.",
  ["Start at the bench and move away","Wait, approach at 2 m/s, then move away at 1 m/s","Wait, approach at 1 m/s, then move away at 2 m/s","Move away, wait, then return"]);

section("Independent check",reader,5,[60,61,62],"Connect a reading to an interval, a story and a prediction.");
ask("Exit · starting value","A straight-line graph passes through (1, 9) and (4, 18). Give the rate per step, the value at zero and the value at 6.","s7SteadyTrace",[6,3,4,0],[3,6,24],
  "The known points are three steps apart.","The rise per step is ~9/3=3~. One step back from 9 gives 6.","Six steps from the start give ~6+18=24~.","ordered");
ask("Exit · two axes","A graph rises, stays level and falls back to zero. Which vertical measurements could fit as time passes?","s7IntervalStory",[1,2,4,0],"Speed of a toy car|Distance from its starting point",
  "Check whether each measurement can fall.","A toy car can slow down to stop. A car can also return to its start.","The total length already travelled and a cumulative count can never fall.",
  ["Speed of a toy car","Total distance travelled so far","Distance from its starting point","Total laps completed so far"]);
ask("Exit · fill and predict","A tank has two chambers, each 3 cm high. The lower area is 4 cm² and the upper is 8 cm². Water enters at 4 cm³ per second from empty. Give the depth after 5 seconds in cm, the volume then in cm³ and the time left until full in seconds.","s7FillingTank",[1,2,5,0],[4,20,4],
  "The first 12 cm³ fill the bottom.","By second 5 the tap has added 20 cm³. The top contains 8 cm³, enough for one further centimetre, so depth is 4 cm.","The 36 cm³ tank still needs 16 cm³. This takes another four seconds.","ordered");

export const graphStoriesDeck=assemble(lowerLessons[56],groups,cards,{model:"s7IntervalStory",seed:[1,0,2,0]},{
  hook:"A line rises, stays flat, then falls. Is a runner resting, travelling at steady speed or doing something else? Choose labels for the axes and defend your story.",
  objective:"Read changes over intervals and explain the shape of a graph using real measurements. Separate the initial value, a single reading and the rate of change.",
  success:"I can describe a graph so a partner could redraw it, test possible labels at specific points and explain a change in steepness.",
  codes:"7As.07 · 7As.04 · TWM.05 · TWM.01",
  homework:"Sketch a graph of a walk on a straight path that includes a pause and a return. Label both axes, mark five readings and give the speed on two sections. Ask a partner to redraw it from your words. Explain why the graph could not show the total distance walked.",
  examples,notes:[
    ["Read","Identify both quantities, their units and the interval between ticks. Read the value at time zero."],
    ["Change","Subtract the earlier reading from the later one. A negative result means the quantity has fallen."],
    ["Rate","Divide the change by the time taken. Compare steepness using the same scales."],
    ["Flat","The plotted quantity is constant. Constant speed above zero still means motion."],
    ["Depth","At a steady flow, a wider chamber needs more water for the same rise. The depth graph becomes less steep."],
    ["Test","Choose a particular reading or interval that would contradict an impossible label."]
  ]
});
