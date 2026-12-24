import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-straight-line-graphs",stories="lower-0862-s7-functions";

section("From table to line",reader,10,[1,3,4,6,7],"Record ordered pairs, choose a scale and check that each plotted point follows the rule.",
  ["A point on a line","For ~y=x-3~, the input 5 gives the output 2. Move right five and up two. The point ~(5,2)~ lies on the graph. Substitution checks a plotted point without relying on the drawing."]);
ask("Double each input","For ~y=2x~, make a table for x equal to −2, −1, 0, 1 and 2. Enter the five outputs in order. Plot them and reveal the line to check.","s7BuildLine",[2,1,0,1,0],[-4,-2,0,2,4],
  "Use the same multiplier on both sides of zero.","Doubling −2 and −1 gives −4 and −2. Zero stays zero.","The last two outputs are 2 and 4. Each step right raises the graph two units.","ordered");
ask("Treble instead","Predict how ~y=3x~ will differ from ~y=2x~. For the trebling rule give y at x equal to −2, 0 and 2, then give the rise for one step right.","s7BuildLine",[3,1,1,2,0],[-6,0,6,3],
  "Keep the same scale when comparing steepness.","Multiplying by three gives −6, 0 and 6.","The rise per step is 3. On the same axes this is steeper than the doubling line.","ordered");
ask("Find true pairs","Which points belong on the graph of ~y=3x~?","s7BuildLine",[3,1,-1,2,0],"(-2, -6)|(0, 0)|(4, 12)",
  "Check the order of the two coordinates.","Triple the first number to get the second. This works at −2, 0 and 4.","The point (3, 1) reverses the coordinates, and (2, 5) needs height 6.",
  ["(-2, -6)","(3, 1)","(0, 0)","(2, 5)","(4, 12)"]);
ask("Correct the height","A point is drawn at ~(3,8)~ for ~y=2x~. Give the correct height, the number of units to move down and the corrected x-coordinate.","s7PointGap",[2,1,3,8,0],[6,2,3],
  "Move vertically at the same x.","The correct height is ~2\\times3=6~. The drawn point is two units too high.","Move down two while keeping x at 3.","ordered");
ask("A steady tap","A tap adds 4 litres a minute to an empty tub. For a graph of volume against time give the volumes in litres at 0, 2 and 4 minutes, then the time in minutes when 12 litres have arrived.","s7GraphDomain",[4,2,1],[0,8,16,3],
  "Start at zero and count equal additions.","Multiply each time by four to obtain 0, 8 and 16 litres.","Divide 12 by four to recover three minutes.","ordered");
ask("Name the tap rule","Another tap adds 5 litres each minute from an empty start. Enter the expression giving the volume y in litres after t minutes.","s7GraphDomain",[5,3,1],"5t",
  "Inspect the point at one minute.","The graph includes (0, 0) and (1, 5).","For t minutes use ~y=5t~.","expression");
ask("Choose a realistic drawing","We buy whole notebooks at $3 each. The shop sells up to five in one purchase. Which graph features make sense for cost against number bought?","s7GraphDomain",[3,2,0],"Separate points at whole inputs|A point at (4, 12)|Zero cost at zero notebooks",
  "Check whether a purchase of half a notebook is allowed.","Each whole notebook costs $3. Four cost $12 and buying none costs nothing.","Only whole inputs from 0 to 5 are possible. Keep the points separate.",
  ["Separate points at whole inputs","A point at (4, 12)","A point at (2.5, 7.5)","Zero cost at zero notebooks","A line extending to negative purchases"]);

section("Shift or multiply",reader,9,[8,10,12,14,16],"Make a second table and check missing coordinates above and below zero.",
  ["A shift stays fixed","On ~y=x+2~, the point at x equal to −4 has height −2. Every point is two units above the graph of ~y=x~ when compared vertically."]);
ask("A line below zero","Plot ~y=x-4~. Enter the output at −1, 0 and 3, followed by the x-coordinate where the line reaches y equal to zero.","s7BuildLine",[-4,0,0,1,0],[-5,-4,-1,4],
  "Subtract four from every input.","The first three outputs are −5, −4 and −1.","At x equal to 4 the subtraction gives zero.","ordered");
ask("Shifted points","Select every pair from the line ~y=x+3~.","s7BuildLine",[3,0,-2,1,0],"(-5, -2)|(-3, 0)|(2, 5)",
  "Check that the second number is three greater.","Adding three to −5, −3 and 2 gives −2, 0 and 5.","The point (3, 0) uses subtraction and (2, 6) uses a gap of four.",
  ["(-5, -2)","(-3, 0)","(3, 0)","(2, 6)","(2, 5)"]);
ask("A point below","At x equal to −2 a pupil has plotted y equal to −4. On ~y=x+1~, give the correct y and the number of units to move up.","s7PointGap",[1,0,-2,-4,0],[-1,3],
  "Being negative does not settle the direction.","The required height is ~-2+1=-1~.","Moving from −4 to −1 takes three upward units.","ordered");
ask("Change the input instead","Keep the point’s height at 3. Its current x-coordinate is 4. To meet ~y=x+2~, what x is needed and how many units left should it move?","s7PointGap",[2,0,4,3,0],[1,3],
  "Solve for x with y fixed at 3.","Subtract two from three to obtain x equal to 1.","Move from x equal to 4 to x equal to 1, three units left.","ordered");
ask("Downhill table","For ~y=-2x~, enter the heights for x equal to −3, −1, 0 and 2 in order.","s7BuildLine",[-2,1,-2,2,0],[6,2,0,-4],
  "A negative multiplier reverses the sign of a nonzero input.","The first two products give 6 and 2.","Zero is unchanged. At x equal to 2 the output is −4.","ordered");
ask("Walk along the line","A graph follows ~y=-3x~. Choose all true statements.","s7BuildLine",[-3,1,0,3,1],"It passes through the origin|Moving one unit right lowers y by three|The point (−2, 6) belongs",
  "Follow increasing inputs.","At zero the product is zero. Each step right changes the product by −3.","For −2 the product is 6, so the graph is above the axis there.",
  ["It passes through the origin","Moving one unit right lowers y by three","The point (−2, 6) belongs","All outputs are negative"]);
ask("Same input, different signs","At x equal to −3, give the outputs on ~y=2x~ and ~y=-2x~ in order, then the vertical distance between them.","s7LineFamily",[2,2,-2,-3,0],[-6,6,12],
  "Use the same input on both graphs.","Products are −6 and 6.","The vertical distance is ~6-(-6)=12~ units.","ordered");
ask("Count intervals carefully","On ~y=4x~, use one horizontal unit and two vertical units per square. For x equal to 2 give y, the squares above the axis and the squares right of the origin.","s7BuildLine",[4,1,2,2,0],[8,4,2],
  "A y-value need not equal the number of squares.","Multiplying gives y equal to 8. The vertical scale requires ~8/2=4~ squares.","The horizontal scale gives two squares right.","ordered");
ask("Will the points fit?","Plot ~y=5x~ for inputs from −4 to 4. There are five vertical squares available above and below zero. Choose every vertical scale below that fits the entire range.","s7BuildLine",[5,1,3,4,0],"4 per square|5 per square",
  "Find the largest distance from zero on the vertical axis.","The largest height is 20 and the lowest is −20.","Five squares must cover 20 units each way. A step of at least four works.",
  ["1 per square","2 per square","3 per square","4 per square","5 per square"]);

section("Test before you draw",reader,10,[17,19,21,24,27],"Find the required y first. Compare the trial value with it and describe the change needed.",
  ["Signed difference","For ~y=-x~ at x equal to 4 the required height is −4. A dot at ~(4,-1)~ is three units above the graph, since ~-1-(-4)=3~."]);
ask("Read an unusual scale","A grid has vertical steps of three units. A dot is two squares above zero at x equal to 3. Give the dot’s y, the correct y for ~y=3x~ and the number of vertical squares the dot must move up.","s7PointGap",[3,1,3,6,0],[6,9,1],
  "Convert the difference back into squares.","Two squares represent six units. The line gives ~3\\times3=9~.","The three-unit gap is one square.","ordered");
ask("A table with zero in the middle","Complete the outputs for ~y=x+4~ at x equal to −5, −4, −3. Give the three outputs and the total rise across the table.","s7BuildLine",[4,0,-4,1,0],[-1,0,1,2],
  "Work left to right.","Addition gives −1, 0 and 1.","From −1 to 1 the total rise is two units.","ordered");
ask("Which axis is crossed?","Choose all true statements for ~y=x-2~.","s7BuildLine",[-2,0,1,1,1],"The y-axis crossing is (0, −2)|The x-axis crossing is (2, 0)|The graph rises from left to right",
  "Set one coordinate to zero at a time.","At x equal to 0 the output is −2. At x equal to 2 the output is 0.","Each one-unit step right raises the output by one.",
  ["The y-axis crossing is (0, −2)","The x-axis crossing is (2, 0)","The graph rises from left to right","The graph goes through (0, 0)"]);
ask("At a positive input","For ~y=3x~ compare the point ~(4,10)~ with the line. Give the line height and the upward correction.","s7PointGap",[3,1,4,10,0],[12,2],
  "Triple four.","The line height is 12.","The dot is two below, so move up two.","ordered");
ask("At a negative input","For ~y=3x~ compare ~(-4,-10)~ with the graph. Give the graph height and the downward correction.","s7PointGap",[3,1,-4,-10,0],[-12,2],
  "Compare the signed heights carefully.","Triple −4 to get −12.","The dot at −10 is higher, so move it down two.","ordered");
ask("Exactly on target","A dot at ~(-3,12)~ is tested against ~y=-4x~. Give the required height and the vertical distance from the line at this input.","s7PointGap",[-4,1,-3,12,0],[12,0],
  "Multiply before comparing.","The product of −4 and −3 is 12.","The required and observed heights agree, so the distance is zero.","ordered");
ask("Point on an axis","A marker is at ~(0,5)~. Give the correct height at this input for ~y=x-3~ and the vertical distance the marker must move down.","s7PointGap",[-3,0,0,5,0],[-3,8],
  "Zero is the input, not the output.","Substitution gives ~0-3=-3~.","A move from 5 to −3 covers eight units.","ordered");
ask("A signed correction","A point at ~(2,1)~ should lie on ~y=-3x~. Give the target y, then the signed change to add to the point’s y-coordinate.","s7PointGap",[-3,1,2,1,0],[-6,-7],
  "Change means target minus current.","The graph requires ~-3\\times2=-6~.","Add ~-6-1=-7~ to move from 1 to −6.","ordered");
ask("Below a falling line","At x equal to −5 the trial point has y equal to 7. For ~y=-2x~ give the target output, then the signed change needed in y.","s7PointGap",[-2,1,-5,7,0],[10,3],
  "A negative times a negative gives a positive.","The target is 10.","Since ~10-7=3~, raise the point by three.","ordered");
ask("Move one point twice","Begin at ~(1,4)~ on ~y=x+3~. Move four units to the left with no change in height. Give the new x, the required height there and the downward move to regain the line.","s7PointGap",[3,0,-3,4,0],[-3,0,4],
  "Update x before calculating y.","The new x is ~1-4=-3~. The line there has height ~-3+3=0~.","The dot is still at height 4, so move down four.","ordered");
ask("Correct the coordinate order","The point ~(2,10)~ lies on ~y=5x~. At x equal to 2 a learner mistakenly uses a height of 2. Give the correct y, the signed change from the mistaken height and the y-value when x is doubled.","s7PointGap",[5,1,2,2,0],[10,8,20],
  "Use the first coordinate as input in each case.","The correct y is 10. The change from 2 to 10 is +8.","At x equal to four the height is 20.","ordered");

section("Choose a useful scale",stories,8,[28,29,32,34],"Connect a rate or a fixed difference to a graph and select suitable labels and intervals.",
  ["Space on the page","If the largest value is 28 and seven squares are available, four units per square fits. Five per square also fits. A scale must be equally spaced and clearly labelled."]);
ask("A wide range","Plot ~y=-5x~ from x equal to −3 to x equal to 3. State the smallest y, the largest y and the least whole number of vertical units per square if zero has five squares on each side.","s7BuildLine",[-5,1,2,3,0],[-15,15,3],
  "Check both ends of the range.","The two output extremes are −15 and 15.","Divide 15 by five to get three units per square.","ordered");
ask("Read a pair from the scale","A point is four squares left and two squares up from the origin. Each horizontal square is one unit and each vertical square is four units. Which statements are true?","s7BuildLine",[-2,1,-3,4,0],"The point is (−4, 8)|It lies on y = −2x",
  "Convert both square counts into units.","The horizontal move is −4 and the vertical move is 8.","Since ~-2(-4)=8~, the point lies on the falling line.",
  ["The point is (−4, 8)","The point is (−4, 2)","It lies on y = 2x","It lies on y = −2x"]);
ask("Minutes and metres","A belt carries a parcel 6 metres each minute. Give the distances in metres after 1, 2.5 and 5 minutes.","s7GraphDomain",[6,2.5,1],[6,15,30],
  "Lengths between whole-minute marks are meaningful.","One minute gives 6 m. Two and a half give ~6\\times2.5=15~ m.","Five minutes give 30 m.","ordered");
ask("A graph for packs","A pack holds eight cards. Input is the number of complete packs. Give the y-coordinates for 0, 3 and 5 packs and the number of plotted points for whole inputs from 0 through 5 inclusive.","s7GraphDomain",[8,3,0],[0,24,40,6],
  "Remember the starting point.","Multiplication by eight gives 0, 24 and 40 cards.","The six allowed inputs are 0, 1, 2, 3, 4 and 5.","ordered");
ask("Recover a rate rule","A straight line through the origin contains the points ~(2,8)~ and ~(5,20)~. Enter an expression for the output y in terms of x.","s7BuildLine",[4,1,3,4,0],"4x",
  "Compare each output with its nonzero input.","The ratios are ~8/2=4~ and ~20/5=4~.","The constant-rate rule is ~y=4x~.","expression");
ask("Read backwards along a rate","On a graph of cost against length, 4 metres cost $28 and the line goes through zero. Give the price per metre in dollars, the length in metres for $21 and the cost in dollars for 4.5 metres.","s7GraphDomain",[7,4.5,1],[7,3,31.5],
  "Use the equal price for each metre.","Divide 28 by four to get $7 per metre. Divide 21 by seven to get 3 m.","The cost is ~4.5\\times7=31.5~ dollars.","ordered");
ask("Double and treble","For positive x, what is always true about ~y=2x~ and ~y=3x~?","s7LineFamily",[2,2,3,3,0],"The trebling line is higher|The vertical gap equals x|Both outputs increase when x increases",
  "Subtract the two expressions.","The difference ~3x-2x=x~ is positive here.","Both multipliers are positive, so both outputs rise. The gap grows with x.",
  ["The trebling line is higher","The vertical gap equals x","Both outputs increase when x increases","The two lines stay a fixed distance apart"]);

section("Compare two families",reader,10,[35,36,39,41,43,45],"Predict which features stay fixed for different multipliers and different shifts. Check with contrasting inputs.",
  ["Look at zero and one","For ~y=x+4~ and ~y=x-1~ the heights at zero differ by 5. At one they still differ by 5. Each line rises one for each step right. They are parallel."]);
ask("Interpret a translated line","The rule ~y=x+5~ links the mass of seeds x in grams and the total mass y including a packet. Which statements fit?","s7BuildLine",[5,0,0,2,0],"The empty packet weighs 5 g|An extra gram of seeds adds 1 g to the total",
  "Test an input of zero and then an input of one.","The mass at zero is 5 g. At one gram it is 6 g.","A difference of five grams remains at every allowed input.",
  ["The total is five times the seed mass","The empty packet weighs 5 g","An extra gram of seeds adds 1 g to the total","Negative seed masses are allowed"]);
ask("Parallel or crossing?","Compare ~y=x+2~ and ~y=x-3~. Choose every correct statement.","s7LineFamily",[1,2,-3,1,0],"They are parallel|The first is five units higher at every x|Both rise one unit per step right",
  "Subtract the second height from the first.","The difference ~x+2-(x-3)=5~ is constant.","The rises are the same, so the two distinct lines are parallel.",
  ["They are parallel","They cross at the origin","The first is five units higher at every x","Both rise one unit per step right"]);
ask("Check the sign","Which line is parallel to ~y=x+1~ and is four units lower when compared vertically?","s7LineFamily",[1,1,-3,0,0],"y = x − 3",
  "Keep the coefficient of x unchanged.","The starting height on the vertical axis is 1.","Subtracting four gives −3, so use ~y=x-3~.",
  ["y = x − 4","y = x − 3","y = 4x","y = x + 5"]);
ask("Origins","Which rules below produce graphs that go through the origin?","s7LineFamily",[2,-4,1,0,0],"y = −4x|y = x|y = 0",
  "Substitute x equal to zero.","Each multiple of zero is zero, even with a negative multiplier.","The rule ~y=0~ gives zero at every input. A nonzero addition gives a nonzero output at zero.",
  ["y = x + 1","y = −4x","y = x","y = x − 2","y = 0"]);
ask("Change sides at zero","Compare A, ~y=2x~, with B, ~y=4x~. Select every true claim.","s7LineFamily",[2,2,4,-2,0],"A is higher at x = −2|B is higher at x = 1|They meet at zero",
  "Test both negative and positive inputs.","At −2, the heights are −4 and −8. At 1 they are 2 and 4.","A is higher on the left and B on the right. The heights coincide at zero.",
  ["A is higher at x = −2","B is higher at x = 1","They meet at zero","B is always higher"]);
ask("Which falls faster?","A follows ~y=-x~ and B follows ~y=-3x~. Which claims agree with the graphs?","s7LineFamily",[2,-1,-3,2,0],"B falls three units for one step right|A is higher when x is positive",
  "Compare the changes for a one-unit input step.","A falls by one and B by three.","At positive inputs B is more negative. Both have height zero at the origin.",
  ["B falls three units for one step right","A is higher when x is positive","B rises to the right","The lines never meet"]);
ask("Make a general statement","Consider all rules of the form ~y=x+c~, where c is a fixed number. Which features are shared by every graph in the family?","s7LineFamily",[1,-4,3,2,0],"A rise of one per unit right|A constant difference between output and input",
  "Vary the fixed addition and compare neighbouring heights.","The difference ~y-x~ stays equal to c on each graph.","Changing x by one adds one to y. The height at zero depends on c.",
  ["A rise of one per unit right","A constant difference between output and input","A crossing at (0, 0)","Positive outputs only"]);
ask("A whole family through zero","For ~y=mx~, which statements are true for every fixed number m, including zero?","s7LineFamily",[2,0,3,1,0],"The origin belongs|The height at x = 1 equals m|Doubling x doubles y",
  "Check zero, one and twice a general input.","The outputs at zero and one are 0 and m.","At twice the input, ~m(2x)=2(mx)~. A negative m makes a falling graph.",
  ["The origin belongs","Every line rises to the right","The height at x = 1 equals m","Doubling x doubles y"]);
ask("Could the rules be identical?","A graph is described by both ~y=x+c~ and ~y=mx~ for every x. Which pair of settings works?","s7LineFamily",[3,1,0,2,0],"c = 0 and m = 1",
  "Use the same height at zero, then at one.","At zero the product is 0, so c must be 0.","At one the addition rule now gives 1, so m must be 1. Both rules give ~y=x~.",
  ["c = 1 and m = 0","c = 0 and m = 1","c = 2 and m = 2","c = 0 and m = 0"]);
ask("Two equal readings","At which of these points do ~y=x-4~ and ~y=-x~ have the same reading?","s7LineFamily",[3,-1,-4,2,0],"(2, −2)",
  "Check both rules at the same input.","At 2 the first rule gives ~2-4=-2~, and the second gives −2.","Solving ~x-4=-x~ gives ~2x=4~, so there is only one meeting.",
  ["(−2, 2)","(2, −2)","(4, 0)","(0, −4)"]);
ask("Compare reward plans","Plan A gives two credits per visit. Plan B gives one credit per visit and four extra credits once on joining. Choose every true claim for a member.","s7LineFamily",[3,2,4,3,0],"B gives four credits at zero visits|Both give eight after four visits|A gives more after five visits",
  "The rules are ~y=2x~ and ~y=x+4~.","At zero visits B gives four. At four visits both give eight.","At five visits A gives ten and B gives nine. A then increases faster.",
  ["B gives four credits at zero visits","Both give eight after four visits","A gives more after five visits","B increases faster per visit"]);

section("Choose a domain and find a meeting",stories,7,[46,49,50,51],"Check if the input is possible in the situation, even when two straight lines intersect.",
  ["An in-between meeting","A graph may show two prices equal at 2.5 units. This can mean 2.5 metres of cloth. If only whole rolls are sold, a purchase of 2.5 rolls is unavailable."]);
ask("Water sold by volume","Water costs $2 per litre and any volume from 0 to 5 litres can be measured. Which drawing fits?","s7GraphDomain",[2,1.5,1],"A continuous segment from (0, 0) to (5, 10)",
  "Check a purchase of half a litre.","Half a litre costs $1. Every intermediate volume is allowed.","Join the points from zero to five litres only.",
  ["A continuous segment from (0, 0) to (5, 10)","Six isolated points only","A segment from (0, 2) to (5, 7)","A line extending to negative volumes"]);
ask("Cost of fabric","A straight segment links (0, 0) to (5, 45), with metres x along the horizontal axis and dollars y on the vertical axis. Enter the expression for y in terms of x.","s7GraphDomain",[9,2.5,1],"9x",
  "Read the price for five metres.","The rate is ~45/5=9~ dollars per metre.","Use ~y=9x~ for lengths between 0 and 5 metres.","expression");
ask("Counting trays","A tray has six spaces and only complete trays can be ordered. Which points represent possible orders if x counts trays and y counts spaces?","s7GraphDomain",[6,2.5,0],"(1, 6)|(4, 24)",
  "Check both the rule and the type of input.","The rule ~y=6x~ gives 6 and 24 spaces for one and four trays.","Half-trays and negative numbers of trays cannot be ordered. Three trays have 18 spaces.",
  ["(1, 6)","(2.5, 15)","(−1, −6)","(4, 24)","(3, 16)"]);
ask("Fixed starter pack","A member receives five cards on joining and one per session attended. Give the expression for the total y after x sessions.","s7BuildLine",[5,0,2,2,0],"x+5",
  "At zero sessions the member already has five cards.","Each extra session adds one, so the difference stays at five.","Use ~y=x+5~ at whole non-negative inputs.","expression");
ask("Between whole visits","Compare A, ~y=3x~, with B, ~y=x+5~, for whole numbers of visits. Select every true statement.","s7LineFamily",[3,3,5,2,0],"The straight lines cross at x = 2.5|There is no whole-visit tie|A leads at three visits",
  "Check the readings at two and three visits.","The equation ~3x=x+5~ gives ~x=2.5~. This is not a whole visit.","At two visits the totals are 6 and 7. At three they are 9 and 8.",
  ["The straight lines cross at x = 2.5","There is no whole-visit tie","A leads at three visits","The plans tie at two visits"]);
ask("Read the crossing","Find where ~y=3x~ meets ~y=x+4~. Give x and y, then the difference between the two outputs at x equal to 3, larger minus smaller.","s7LineFamily",[3,3,4,1,0],[2,6,2],
  "Equal heights mean equal outputs.","Solving ~3x=x+4~ gives ~x=2~. Substitution gives 6.","At 3 the outputs are 9 and 7, a difference of 2.","ordered");
ask("Move the meeting point","Keep ~y=2x~ fixed and change the second line from ~y=x+2~ to ~y=x+5~. What happens to the crossing?","s7LineFamily",[3,2,5,3,0],"It moves three units right|It moves six units up|The new point is (5, 10)",
  "Solve ~2x=x+c~ for each addition.","The old point is (2, 4) and the new one is (5, 10).","Compare first coordinates and then second coordinates. The moves are three right and six up.",
  ["It moves three units right","It moves six units up","It moves three units down","The new point is (5, 10)"]);

section("Independent check",reader,6,[53,54,55],"Plot a table, check a point and explain a meeting.");
ask("Exit · fill three rows","Use ~y=-4x~ for x equal to −2, 0 and 1. Enter the corresponding heights, then the number of squares above zero for the first height on a scale of two units per square.","s7BuildLine",[-4,1,-1,2,0],[8,0,-4,4],
  "Substitute each input and check the sign.","The products are 8, 0 and −4.","An eight-unit rise takes four squares on this scale.","ordered");
ask("Exit · move a dot","A point is at ~(-2,5)~. At the same input on ~y=x+4~ give the correct output and the signed change needed to correct the point’s height.","s7PointGap",[4,0,-2,5,0],[2,-3],
  "Calculate the target before the change.","The required y is ~-2+4=2~.","Add ~2-5=-3~ to the current height.","ordered");
ask("Exit · find a shared point","For ~y=2x~ and ~y=x+3~, give the coordinates of the crossing, then the vertical separation at x equal to −1.","s7LineFamily",[3,2,3,-1,0],[3,6,4],
  "Set the two y-values equal.","The equation ~2x=x+3~ gives ~x=3~ and ~y=6~.","At −1 the heights are −2 and 2, four units apart.","ordered");

export const functionGraphsDeck=assemble(lowerLessons[54],groups,cards,{model:"s7BuildLine",seed:[2,1,0,1,0]},{
  hook:"Two straight lines both pass through zero. Do they have to point in the same direction? Plot the same three inputs using two different multipliers.",
  objective:"Construct tables and straight-line graphs for a fixed rate or a fixed shift. Use equal inputs to compare heights, check points and explain crossings.",
  success:"I can choose scales, plot ordered pairs, test a prediction with a second graph and explain whether intermediate values are possible.",
  codes:"7As.04 · 7As.05 · TWM.02 · TWM.03",
  homework:"On the same axes draw ~y=2x~, ~y=3x~, ~y=x+2~ and ~y=x-2~ for inputs from −3 to 3. Make tables first. Predict which lines are parallel and which meet at the origin. Give one other meeting point and check it by substitution.",
  examples,notes:[
    ["Table","Use x for the horizontal coordinate. Substitute it to get the height y."],
    ["Scale","Use equal intervals along each axis. If the axes have different scales, count units carefully."],
    ["Test","At a given x, a larger y means a higher point, even with negative coordinates."],
    ["Rates","Every graph of ~y=mx~ passes through zero. Moving one unit right changes y by m."],
    ["Shifts","Distinct lines of the form ~y=x+c~ are parallel. Each cuts the vertical axis at its own value of c."],
    ["Context","At a meeting both outputs agree. Check if the shared input is allowed. Use separate dots for whole items."]
  ]
});
