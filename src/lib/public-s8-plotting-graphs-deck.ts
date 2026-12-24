import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-linear-functions";

section("A table becomes a graph",reader,8,[1,2,4,6,10,13,14],"Draw perpendicular axes from −10 to 10 and mark the origin. Label the horizontal x-axis and vertical y-axis. Use a consistent scale on each. Plot the table before joining its points.",
  ["A check on a rising line","For ~y=2x-1~, inputs ~-2,0,2~ give outputs ~-5,-1,3~. Plot ~(-2,-5),(0,-1),(2,3)~. The middle point should lie on the straight line through the other two."]);
const grid="s8PlotTable",pair="s8PlotPair",test="s8TestPair",trace="s8RateTrace";
const double="For ~y=2x~, ";
ask("Set up the table",double+"give the outputs at ~x=-5~ and ~x=5~ in order.",grid,[2,0,0,1,1,0],[-10,10],
  "Double each signed input.","~2(-5)=-10~.","~2(5)=10~. The two points are at the lower and upper edges of the grid.","ordered");
ask("Intermediate entries",double+"find the outputs at ~x=-3,-1,2~ in order.",grid,[2,0,0,1,1,1],[-6,-2,4],
  "Work from left to right in the table.","Doubling negative inputs gives ~-6~ and ~-2~.","The last value is ~2(2)=4~.","ordered");
ask("The central point",double+"which point is on both axes?",grid,[2,0,0,1,1,2],"The origin (0, 0)",
  "Both coordinates must vanish.","Input zero gives ~y=2(0)=0~.","The origin ~(0,0)~ belongs to this line.",["The origin (0, 0)","The point (0, 2)","The point (2, 0)"]);
ask("Shift the line","Change the rule to ~y=2x+3~. Give the point when ~x=-2~, in x, y order.",grid,[2,3,-2,1,1,1],[-2,-1],
  "Multiply before adding.","~2(-2)+3=-4+3=-1~.","Plot ~(-2,-1)~ by moving left two and down one.","ordered");
ask("Add the constant once","For ~y=2x+3~, what is y when ~x=3~?",grid,[2,3,3,1,1,0],9,
  "Double first.","Doubling 3 gives 6.","Adding 3 gives 9.");
ask("A third point","For ~y=2x+3~, find the ordered pair with ~y=5~.",grid,[2,3,1,1,1,2],[1,5],
  "Work backwards from the output.","Subtract three, then divide by two. ~x=(5-3)/2=1~.","The point is ~(1,5)~.","ordered");
ask("A line below the origin","On ~y=2x-4~, find y when x is zero.",grid,[2,-4,0,1,1,1],-4,
  "The product vanishes.","~2(0)=0~.","The line passes through ~(0,-4)~.");
ask("Choose two plotting points","Give the outputs for ~x=-2~ and ~x=4~ on ~y=2x-4~. Plot both points and draw the line.",grid,[2,-4,0,1,1,1],[-8,4],
  "Substitute both inputs before drawing.","The first output is ~-4-4=-8~.","The second is ~8-4=4~. Plot ~(-2,-8)~ and ~(4,4)~.","ordered");
ask("Between the marks","On ~y=2x-4~, what is the output halfway between the inputs 2 and 3?",grid,[2,-4,2.5,1,1,2],1,
  "Use the midpoint input.","~x=2.5~.","~2(2.5)-4=1~.");
ask("A falling line","For ~y=3-x~, what is y at ~x=-4~?",grid,[-1,3,-4,1,1,1],7,
  "Subtract a negative number.","~3-(-4)=3+4~.","The plotted height is 7.");
ask("Find a missing input","On ~y=3-x~, which x gives ~y=-3~?",grid,[-1,3,4,1,1,2],6,
  "Solve ~3-x=-3~.","The output has fallen six from the value at zero.","Six steps right give ~x=6~.");
ask("Check three entries","Give y at ~x=-2,0,3~ on the graph ~y=1-3x~, in order.",grid,[-3,1,0,1,1,1],[7,1,-8],
  "Keep the minus sign with the multiplier.","~1-3(-2)=7~ and ~1-3(0)=1~.","~1-3(3)=-8~. Each step right drops three units.","ordered");
ask("An incorrect row","A table for ~y=1-3x~ lists ~(-1,4),(1,-3),(2,-5)~. Give the corrected output for the one error.",grid,[-3,1,1,1,1,2],-2,
  "Test each entry.","The outputs at −1 and 2 are 4 and −5.","At 1 the output is ~1-3=-2~.");
ask("Compare your lines","Plot ~y=2x+3~ and ~y=2x-4~ on one grid. How many units higher is the first line at every shared input?",pair,[2,3,2,-4,0,1,1],7,
  "Subtract the second output from the first.","~2x+3-(2x-4)=7~.","The vertical difference stays at seven units because both outputs increase by two per step.");

section("Choose scales that show the points",reader,8,[15,16,18,21,22,24],"Separate the units of a coordinate from the number of squares on the page. Count ten small squares from the origin to each edge of the model.",
  ["Different scales","With 2 units horizontally and 5 vertically per square, the point ~(6,-20)~ is three squares right and four down. Changing the scale changes the drawing while the ordered pair stays the same."]);
ask("Count the squares","Each square is 2 units across and 4 up. To plot ~(8,20)~, how many squares right and how many up do you move?",grid,[2,4,8,2,4,1],[4,5],
  "Divide each coordinate by its own scale.","Move ~8/2=4~ squares right.","Move ~20/4=5~ squares up.","ordered");
ask("Fit the full range","For ~y=4x+8~ from ~x=-5~ to 5, choose the smallest positive whole number of y-units per square that fits the line on a grid extending ten squares above and below zero.",grid,[4,8,5,1,2,2],3,
  "Check both endpoint heights.","The heights are ~-12~ and 28. Ten squares have to cover at least 28 units.","Two units per square only reach 20. Three reach 30.");
ask("Read the coordinates","Each square is 3 units across and 5 up. A point is four squares left and three down from the origin. Give its x and y coordinates.",grid,[1,-3,-12,3,5,1],[-12,-15],
  "Left and down are negative directions.","The horizontal move is ~-4(3)=-12~.","The vertical move is ~-3(5)=-15~.","ordered");
ask("Find two endpoint heights","For ~y=5x-6~ on ~-4\\le x\\le6~, give the first and last heights. Pick a vertical scale and sketch the line segment.",grid,[5,-6,0,1,3,2],[-26,24],
  "Use the two specified input limits.","~5(-4)-6=-26~ and ~5(6)-6=24~.","Three units per vertical square cover both heights.","ordered");
ask("Use a half square","A vertical scale uses 4 units per square. How many squares above the x-axis is the point with ~x=3~ on ~y=4x-2~?",grid,[4,-2,3,1,4,1],2.5,
  "Find the output before counting squares.","The output is ~4(3)-2=10~.","The height is ~10/4=2.5~ squares.");
ask("Negative rate, positive start","On ~y=12-4x~, give the points’ heights at inputs −3 and 5. Use 3 y-units per square.",grid,[-4,12,1,1,3,2],[24,-8],
  "Substitute the negative input in brackets.","At ~-3~ the output is ~12+12=24~.","At 5 it is ~12-20=-8~. A non-whole number of squares is allowed.","ordered");
ask("Horizontal stretching","Mark ~(-16,32)~ with 4 units per square on both axes. Then use 2 units per square horizontally. Give the old and new numbers of squares to the left.",grid,[-2,0,-16,4,4,1],[4,8],
  "The coordinate stays at −16.","At first the distance is ~16/4=4~ squares.","Then ~16/2=8~ squares.","ordered");
ask("Which feature survives?","A correctly plotted straight line is redrawn using a larger number of y-units per square. What must stay the same?",grid,[3,-2,3,1,1,2],"The coordinates of each original point",
  "Separate mathematical values from distances on paper.","The rule still assigns the same y to each x.","The picture can look flatter, while an ordered pair still gives the same values.",["The number of squares up to every point","The angle the line makes on the page","The coordinates of each original point"]);
ask("A level graph","Plot ~y=-6~ from input −8 to 8. Give its outputs at the two ends.",grid,[0,-6,0,1,1,1],[-6,-6],
  "There is no x term.","Every input gives the same value −6.","The graph runs horizontally through ~(-8,-6)~ and ~(8,-6)~.","ordered");
ask("A fractional rate","On ~y=x/2+3~, give the outputs at ~x=-6,3,8~ in order.",grid,[.5,3,3,1,1,1],[0,4.5,7],
  "Halve each input before adding three.","~(-6)/2+3=0~ and ~3/2+3=4.5~.","~8/2+3=7~. Plot the half unit accurately.","ordered");
ask("A line with half steps","For ~y=1-x/2~ find the point with input −7. Give x first.",grid,[-.5,1,-7,1,1,2],[-7,4.5],
  "A negative input is halved and then subtracted.","~1-(-7)/2=1+3.5=4.5~.","The point is ~(-7,4.5)~.","ordered");

section("Test a point outside the window",reader,7,[26,27,28,31,32],"Substitute the proposed x into the equation. The point belongs precisely when this gives the proposed y, even if the grid is too small.",
  ["An unseen point","Does ~(30,124)~ lie on ~y=4x+3~? The expected value is ~4(30)+3=123~. The proposed point lies one unit above the line."]);
ask("Proposed and calculated","Check ~(12,41)~ against ~y=3x+4~. Give the required y and the proposed y minus the required y.",test,[3,4,12,41,1,1],[40,1],
  "Use the equation to calculate the required value.","~3(12)+4=40~.","~41-40=1~. The proposed point is one unit high.","ordered");
ask("Outside both axes","The grid runs from −10 to 10 on each axis. Is ~(-24,53)~ on the line ~y=5-2x~?",test,[-2,5,-24,53,1,1],"Yes, substitution gives 53",
  "An unseen point may still belong to the line.","~5-2(-24)=5+48=53~.","This matches the proposed y.",["No, both coordinates are outside","No, the output is −43","Yes, substitution gives 53"]);
ask("Extend the table","On ~y=6-3x~, give the heights for inputs 15 and 25.",grid,[-3,6,15,3,8,2],[-39,-69],
  "Use the same rule beyond the first table.","~6-45=-39~.","~6-75=-69~. An increase of 10 in x lowers y by 30.","ordered");
ask("Find an input off the page","A point has output 85 on ~y=4x-7~. What is its input?",grid,[4,-7,23,3,9,2],23,
  "Undo the subtraction and then divide.","Add 7 to get ~4x=92~.","~x=92/4=23~.");
ask("A negative coordinate far away","On ~y=3x-8~, give the coordinates of the point with ~y=-83~.",grid,[3,-8,-25,3,9,1],[-25,-83],
  "Add eight to the output.","~3x=-83+8=-75~ so ~x=-25~.","The point is ~(-25,-83)~.","ordered");
ask("One below","Which point lies on ~y=-4x+1~?",test,[-4,1,18,-72,2,8],"The point (18, −71)",
  "Keep the same x and test the suggested heights.","~1-4(18)=1-72=-71~.","Only the point with second coordinate −71 fits.",["The point (18, −72)","The point (18, −71)","The point (18, 73)"]);
ask("A very large reading","A display shows ~(50,141)~ as a point on ~y=3x-8~. How many units must you add to its y-coordinate to correct it?",test,[3,-8,50,141,5,10],1,
  "Calculate the height from x alone.","~3(50)-8=142~.","The proposed height is 141. Add one unit.");

section("Repair and extend tables",reader,6,[33,35,37,39],"If the inputs increase by equal amounts, look for equal changes in the outputs. Confirm the repaired entries by substituting into the rule.",
  ["A missing column","A line passes through ~(-2,13)~ and ~(2,1)~. The input zero lies halfway, so its output lies halfway too. The missing value is ~(13+1)/2=7~."]);
ask("Across the origin","For ~y=3x+2~, complete the missing outputs at −4 and 4.",grid,[3,2,0,1,2,1],[-10,14],
  "Compute the two signed products.","~3(-4)+2=-10~.","~3(4)+2=14~. The average height is 2.","ordered");
ask("Two gaps in a falling table","The inputs are −2, 0, 2, 4. A straight line gives 18 at −2 and 6 at 4. Give the missing outputs at 0 and 2.",grid,[-2,14,0,1,2,1],[14,10],
  "There are three equal intervals.","The decrease per interval is ~(18-6)/3=4~.","Successive outputs are 18, 14, 10, 6.","ordered");
ask("Recover both inputs","For ~y=4x+5~, give the inputs that produce −7 and 25 in order.",grid,[4,5,1,1,3,1],[-3,5],
  "Subtract five from each output.","~(-7-5)/4=-3~.","~(25-5)/4=5~.","ordered");
ask("A fractional midpoint","A straight line passes through ~(-3,8)~ and ~(2,-7)~. Give the coordinates halfway between the points.",grid,[-3,-1,-.5,1,1,1],[-.5,.5],
  "Average like coordinates.","The mean input is ~(-3+2)/2=-0.5~.","The mean output is ~(8-7)/2=0.5~.","ordered");
ask("Repair two signs","A table for ~y=-2x-5~ lists heights −11 at −3 and 1 at 3. Give the two correct heights in this order.",grid,[-2,-5,0,1,2,2],[1,-11],
  "Take care multiplying two negatives.","At −3 the height is ~6-5=1~.","At 3 the height is ~-6-5=-11~. The recorded outputs were swapped.","ordered");
ask("Select two convenient inputs","For ~y=1.5x-2~, give the outputs at −6 and 6. Explain why even inputs help.",grid,[1.5,-2,0,1,2,1],[-11,7],
  "Three halves of an even integer is an integer.","~1.5(-6)-2=-9-2=-11~.","~1.5(6)-2=9-2=7~. Both points lie on whole coordinate values.","ordered");
ask("Follow the pattern","A line has outputs 26 and 14 at inputs 3 and 7. Give the next outputs at 11 and 15.",grid,[-3,35,11,2,4,2],[2,-10],
  "Equal input steps give equal output steps.","Every four steps right takes the line down 12.","The next heights are ~14-12=2~ and ~2-12=-10~.","ordered");

section("Read the starting point",reader,7,[40,41,43,44,46,48],"Identify the quantities and their units. A vertical-axis crossing has input zero. A horizontal-axis crossing has output zero. Decide when to stop a graph in context.",
  ["A countdown","A display begins at 42 and falls by 6 each second. The rule ~y=42-6x~ gives ~(0,42)~ at the start and ~(7,0)~ at the end of the countdown."]);
ask("A turning machine","A machine takes 9 minutes to start, then 5 minutes per piece. What is the height of the graph at zero pieces if height is total time including setup?",trace,[5,9,0,1,1],9,
  "Consider setup with no completed pieces.","The variable part is zero at this input.","The fixed part gives 9 minutes.");
ask("Two completion times","The time for x pieces is ~y=5x+9~ minutes. Give the heights at four and seven pieces.",grid,[5,9,4,1,5,1],[29,44],
  "Use the same fixed amount for both readings.","~5(4)+9=29~ minutes.","~5(7)+9=44~ minutes.","ordered");
ask("A deadline on a graph","Using ~y=5x+9~ minutes for x pieces, what is the greatest number of complete pieces in 41 minutes?",grid,[5,9,6,1,5,2],6,
  "Look just below the deadline.","At six pieces the time is 39 minutes.","Seven need 44 minutes, so only six are finished.");
ask("Useful graph points","The function ~y=5x+9~ gives minutes for x completed pieces. Which point on the mathematical line represents a possible completion?",grid,[5,9,3,1,3,1],"The point (3, 24)",
  "The first coordinate counts finished pieces.","A negative count is impossible and 2.5 is not a whole count.","Three finished pieces take ~5(3)+9=24~ minutes.",["The point (−1, 4)","The point (2.5, 21.5)","The point (3, 24)"]);
ask("Drain a barrel","A barrel contains 84 L and loses 7 L per minute. At what time, in minutes, does its graph first meet the horizontal axis?","s8DrainRule",[84,7,12,0],12,
  "The horizontal axis represents zero litres.","Solve ~84-7x=0~.","It takes ~84/7=12~ minutes to empty.");
ask("Start and finish","A shrinking candle is modelled by ~y=24-2x~, where x is hours and y is length in cm. Give the initial length and the time to reach zero.",grid,[-2,24,6,2,3,2],[24,12],
  "Set one coordinate at a time to zero.","At ~x=0~, the length is 24 cm.","At ~y=0~, ~2x=24~, so it lasts 12 hours.","ordered");
ask("Interpret an endpoint","A candle model gives ~y=24-2x~ cm until the candle has burned away. What does ~(12,0)~ mean?",grid,[-2,24,12,2,3,2],"No candle remains after 12 hours",
  "Time is horizontal, length vertical.","The time is 12 hours and the height is 0 cm.","The point marks the end of the useful model.",["It starts at 12 cm","It loses 12 cm each hour","No candle remains after 12 hours"]);
ask("Find a starting value","A temperature model ~y=4x-6~ gives degrees Celsius x minutes after heating starts. What temperature does the graph show initially?",grid,[4,-6,0,1,1,2],-6,
  "Set the time to zero.","The temperature increase term is zero.","The initial temperature is ~-6~ degrees Celsius.");
ask("Between whole minutes","For ~y=4x-6~ degrees Celsius give the point where the temperature first reaches zero, in time, temperature order.",grid,[4,-6,1.5,1,1,2],[1.5,0],
  "Set the output to zero.","~4x=6~ gives ~x=1.5~ minutes.","The crossing is ~(1.5,0)~.","ordered");

section("Write and interpret a rule",reader,8,[49,51,53,54,57,59],"Construct a short table for each situation. Choose suitable inputs. Include the starting point when it is meaningful and describe the units.",
  ["From two readings","A plant is 5 cm tall at the start and 17 cm tall after four weeks. A straight-line model gains ~12/4=3~ cm per week and has rule ~y=3x+5~."]);
const cart="A cart costs 6 credits to book and 4 credits per hour, with proportional charges for part hours. ";
ask("Cart hire",cart+"Enter the cost for x hours as an expression in x.",trace,[4,6,2,0,1],"4x+6",
  "Charge for time, then add the booking cost.","The time part is ~4x~.","The full cost is ~4x+6~ credits.","expression");
ask("A time and cost table",cart+"Find the costs for 1.5 and 4.5 hours, in order.",grid,[4,6,1.5,1,3,1],[12,24],
  "Half an hour adds two credits.","~4(1.5)+6=12~ credits.","~4(4.5)+6=24~ credits.","ordered");
ask("Read the hire time",cart+"A customer pays 29 credits. How many hours is that?",grid,[4,6,5.75,1,3,2],5.75,
  "Find where the height is 29.","The time charge is ~29-6=23~.","~23/4=5.75~ hours, or 5 hours 45 minutes.");
ask("Beyond the useful part",cart+"Extend the line as a mathematical graph. Give its horizontal-axis crossing in x, y order.",grid,[4,6,-1.5,1,2,2],[-1.5,0],
  "A negative input can appear on the extended graph.","Solve ~4x+6=0~ to get ~x=-1.5~.","The crossing is ~(-1.5,0)~. It does not describe a real hire.","ordered");
ask("A real restriction",cart+"Which graph best represents the bill for a booking from zero up to four hours?",grid,[4,6,2,1,3,2],"A segment from (0, 6) to (4, 22)",
  "Use both limits and allow part hours.","The endpoints have heights 6 and 22.","Every intermediate time is possible, so use a segment between these points.",["Five separate dots","A segment from (0, 6) to (4, 22)","The full infinite line"]);
const tape="A strip of tape is 48 m long. A feeder uses 3 m each minute. ";
ask("Tape rule",tape+"Enter the remaining length in metres after x minutes while the feeder is running.",grid,[-3,48,4,2,5,2],"48-3x",
  "Each minute removes the same length.","The length used is ~3x~ m.","The amount remaining is ~48-3x~ m.","expression");
ask("End of the reel",tape+"Give the amount left after ten minutes and the time in minutes when it runs out.",grid,[-3,48,10,2,5,2],[18,16],
  "Use zero output for the last reading.","At ten minutes, ~48-3(10)=18~ m remain.","At ~48/3=16~ minutes the reel is empty.","ordered");
ask("Read a fraction of the roll",tape+"After how many minutes is exactly one quarter of the original length left?",grid,[-3,48,12,2,5,2],12,
  "One quarter is 12 metres.","The feeder must use ~48-12=36~ m.","This takes ~36/3=12~ minutes.");
const coach="A coach quote is 34 credits for 4 passengers and 54 for 8. There is one fixed fee and a constant charge per passenger. ";
ask("Recover two charges",coach+"Give the charge per passenger and then the fixed fee.",trace,[5,14,4,1,1],[5,14],
  "Compare the change in cost with the change in passengers.","The rate is ~(54-34)/(8-4)=5~.","The fixed fee is ~34-4(5)=14~.","ordered");
ask("Quotes for other sizes",coach+"Enter the payment as an expression in the number x of passengers.",trace,[5,14,8,1,0],"5x+14",
  "Find the change per passenger.","Four more passengers cost 20 more, so each contributes 5.","The fixed part is ~34-20=14~. The rule is ~5x+14~.","expression");
ask("Test more points",coach+"Give the charges for one and ten passengers.",grid,[5,14,5,1,7,1],[19,64],
  "Use the same rate outside the given readings.","The charge is ~5x+14~. For one it is 19.","For ten it is ~50+14=64~.","ordered");

section("Compare and check crossings",reader,10,[60,61,62,63,65,66,68],"At a crossing of two graphs, both equations give the same y for the same x. At an axis crossing, one coordinate is zero.",
  ["A shared point","For ~y=2x+4~ and ~y=10-x~, the two outputs agree at x equal to 2. Check both equations. Each gives 8, so the shared point is ~(2,8)~."]);
const gyms="Booking A costs ~3x+12~ credits and B costs ~5x+4~ credits for x sessions. ";
ask("Compare at a fixed input",gyms+"Give A’s and B’s charges for two sessions.",pair,[3,12,5,4,2,1,3],[18,14],
  "Use one vertical guide at two.","~3(2)+12=18~.","~5(2)+4=14~. B costs less.","ordered");
ask("An intersection",gyms+"Give the coordinates of the intersection as sessions, cost.",pair,[3,12,5,4,4,1,3],[4,24],
  "The starting gap is eight credits and closes by two per session.","Solve ~3x+12=5x+4~ to get ~2x=8~.","At four sessions both charges are 24 credits.","ordered");
ask("Beyond the crossing",gyms+"Which plan costs less for any whole number of sessions above the crossing?",pair,[3,12,5,4,6,1,5],"A, because each extra session costs less",
  "Begin where the payments match.","From four sessions onwards A adds 3 while B adds 5 per extra session.","A is lower after the tie and the gap grows by two per session.",["A, because each extra session costs less","B, because its starting charge is lower","The plans remain equal"]);
ask("Both axes","Give the x-coordinate of the x-axis crossing and then the y-coordinate of the y-axis crossing for ~y=2x+8~.",grid,[2,8,-2,1,2,2],[-4,8],
  "Set y to zero first, then x.","~2x+8=0~ gives ~x=-4~.","At ~x=0~ the height is 8.","ordered");
ask("One crossing or none?","How many times does the graph of ~y=5~ meet the x-axis?",grid,[0,5,0,1,1,2],0,
  "A horizontal line stays at the same height.","Every point on this line has y equal to five.","The x-axis requires y equal to zero. There are no crossings.");
ask("A negative crossing","Find the point where ~y=-3x-12~ meets the x-axis.",grid,[-3,-12,-4,1,2,2],[-4,0],
  "Set the output equal to zero.","~3x=-12~ gives ~x=-4~.","The point is ~(-4,0)~.","ordered");
ask("A fractional crossing","Find the point where ~y=5-2x~ meets the x-axis.",grid,[-2,5,2.5,1,1,2],[2.5,0],
  "The horizontal-axis height is zero.","Solve ~2x=5~.","Plot ~(2.5,0)~ halfway between 2 and 3 on the x-axis.","ordered");
ask("Through both axes at once","Which rule gives a line through the origin?",grid,[-3,0,0,1,1,2],"y = −3x",
  "Test zero in each rule.","The three outputs at zero are 3, 0 and −3.","Only ~y=-3x~ contains ~(0,0)~.",["y = x + 3","y = −3x","y = −3"]);
ask("Reverse the evidence","A line crosses the y-axis at 9 and the x-axis at 3. Give its outputs at inputs 1 and 4.",grid,[-3,9,1,1,2,2],[6,-3],
  "Three steps right take the height down nine.","The output falls by three per step. At 1 it is ~9-3=6~.","At 4 it is ~9-12=-3~.","ordered");

section("Exit · table, test and compare",reader,6,[69,70,71],"Construct a table, test a point and locate a crossing.");
ask("Exit · plot three points","Give the outputs for ~x=-2,0,4~ on ~y=3-2x~ and plot all three points.",grid,[-2,3,0,1,1,1],[7,3,-5],
  "Substitute the three inputs in order.","The negative input gives ~3+4=7~. Zero gives 3.","At four the output is ~3-8=-5~.","ordered");
ask("Exit · correct a point","A student plots ~(18,60)~ on ~y=3x+5~. Give the corrected point keeping x fixed.",test,[3,5,18,60,2,6],[18,59],
  "Evaluate the rule at 18.","~3(18)+5=59~.","Move down one unit to ~(18,59)~.","ordered");
ask("Exit · a shared point","Find the common point of ~y=4x-3~ and ~y=2x+7~.",pair,[4,-3,2,7,4,1,2],[5,17],
  "Set the two formulae equal.","~4x-3=2x+7~ gives ~2x=10~.","At ~x=5~, both outputs equal 17.","ordered");

export const plotting8Deck=assemble(lowerLessons[138],groups,cards,{model:grid,seed:[2,3,0,1,1,0]},{
  hook:"A point lies outside the graph on your paper. How can you tell whether it belongs to the line without drawing a larger grid?",
  objective:"Construct tables of values, choose suitable scales and plot straight lines. Use equations to check points and interpret intersections in context.",
  success:"I can plot ordered pairs on labelled axes, explain what changes with the scale and verify a crossing using both rules.",
  codes:"8As.05 · 8As.04 · TWM.05",
  homework:"Draw a grid with labelled axes. Tabulate and plot y = 3x, y = 3x + 4 and y = 3x − 2 for x from −3 to 3. Choose a vertical scale that fits every point. Explain one feature they share and one difference. Test an extra point outside the grid.",
  examples,notes:[
    ["Axes","Label the axes and origin. Choose equal intervals along each axis."],
    ["Table","Substitute several x values. Plot x horizontally and y vertically."],
    ["Check","Use a third point to test a line drawn through two points."],
    ["Axes crossings","Set x to zero to find the vertical-axis crossing. Set y to zero for a horizontal-axis crossing."],
    ["Meaning","A real situation may require separate points, a limited segment or non-negative inputs."]
  ]
});
