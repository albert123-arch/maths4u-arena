import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();

section("Limits of a right triangle","bounds-sums-products",4,[1,4],"Use the measurement intervals before applying a formula. An upper bound can be the limiting value even though the measurement cannot equal it.",
  ["A measured rectangle","The sides round to 4 cm and 7 cm to the nearest centimetre. The smallest area is ~3.5\\times6.5=22.75~ square centimetres."]);
const panel="The perpendicular sides of a right-angled panel measure 6 cm and 8 cm, each to the nearest centimetre. ";
ask("Error interval for the base",panel+"Give the lower and upper bounds of the shorter side in cm.",
  "suBounds",[6,8,1,1],[5.5,6.5],"Use half a centimetre on each side of the recorded value.",
  "The lower end is ~6-0.5=5.5~ and the upper end is ~6+0.5=6.5~.","The interval is ~5.5\\le a<6.5~. The upper end is excluded.","ordered");
ask("Smallest area",panel+"Find the lower bound of the area in square centimetres.",
  "suBounds",[6,8,0,0],20.625,"Both lengths are positive. Choose both lower bounds.",
  "The two minimum lengths are 5.5 and 7.5 cm.","The area is ~5.5\\times7.5/2=20.625~ square centimetres.");
ask("Limit of the square",panel+"Find the upper bound of the square of the hypotenuse in square centimetres.",
  "suBounds",[6,8,2,2],114.5,"Apply Pythagoras using the upper ends.",
  "The squared hypotenuse is the sum of the squared legs.","The limit is ~6.5^2+8.5^2=42.25+72.25=114.5~.");
ask("Lower limit for a length",panel+"Calculate the lower bound of the hypotenuse in cm. Report this value to 3 significant figures.",
  "suBounds",[6,8,0,0],"9.30","Take the square root after adding the two minimum squares.",
  "The exact bound is ~\\sqrt{5.5^2+7.5^2}=\\sqrt{86.5}~ cm.","This is ~9.30053\\ldots~ cm, so write 9.30 cm to 3 significant figures.","precision");

section("A curve meets a line","graphs-functions-graphical-equations",4,[6],"At an intersection the line and the curve have the same height at the same input. Subtract one expression from the other to check the graph.",
  ["Find a level","For ~y=x^2+1~ the line ~y=10~ cuts the curve where ~x^2=9~, giving ~x=-3~ or ~3~."]);
const curve="The curve is ~y=x^2-2x-2~. ";
ask("Identify a plotted point",curve+"Which point on the curve is also on ~y=2x+3~?",
  "ixQuadratic",[2,2,3,0,0],"(-1, 1)","Try the same input in both expressions.",
  "At ~x=-1~ the curve has height ~1+2-2=1~. The line has height ~-2+3=1~.","The point (-1, 1) fits both. A point on only one graph is insufficient.",["(0, 3)","(1, -3)","(-1, 1)","(2, 7)"]);
ask("Find both crossings",curve+"Find both x-coordinates where the curve meets ~y=2x+3~.",
  "ixQuadratic",[2,2,3,2,0],[-1,5],"Make one quadratic equal to zero.",
  "Equating gives ~x^2-4x-5=0~. Factorise as ~(x-5)(x+1)=0~.","The roots are ~-1~ and 5. The corresponding heights on the line are 1 and 13.");
ask("Replace the sloping line",curve+"Find the two x-coordinates of the intersections with ~y=1~.",
  "ixQuadratic",[2,0,1,1,0],[-1,3],"Move the height of the line to the left of the equation.",
  "Solve ~x^2-2x-3=0~ by factorising as ~(x-3)(x+1)=0~.","The two inputs are ~-1~ and 3. Both are two units from the axis ~x=1~.");

section("Test a variation model","proportion-direct-linear",4,[9,12],"In direct proportion the multiplier stays constant. For a square law, divide by the square of the input. In a quotient of measured lengths, consider the numerator and denominator separately.",
  ["Compare changes","If ~y=kx^2~ and ~y=45~ when ~x=3~, then ~k=45/9=5~. Doubling x gives four times the output."]);
const spring="For an ideal spring, extension x is in cm and force F is in newtons. F is directly proportional to x and ~F=12~ when ~x=6~. ";
ask("Select the force law",spring+"Which formula models the force?",
  "suSpring",[6,2,0],"F = 2x","Find the force per centimetre.",
  "Write ~F=kx~. Substitution gives ~12=6k~ so ~k=2~.","Hence ~F=2x~. When extension is zero this gives zero force.",["F = 6x","F = x + 6","F = 12/x","F = 2x"]);
ask("Calibrate the energy",spring+"The stored energy E in joules is proportional to ~x^2~ and equals 0.36 J when ~x=6~. Find k in ~E=kx^2~.",
  "suSpring",[6,2,1],.01,"Use the square of 6 in the denominator.",
  "Substitution gives ~0.36=36k~.","Thus ~k=0.36/36=0.01~ joules per square centimetre.");
ask("Predict a new energy","A spring stores 0.36 J at an extension of 6 cm. Energy varies directly as the square of the extension. How many joules are stored at 9 cm?",
  "suSpring",[9,2,1],.81,"The extension ratio is 9 to 6.",
  "The energy multiplier is ~(9/6)^2=2.25~.","The new energy is ~0.36\\times2.25=0.81~ J.");
ask("Read a change of scale","For a spring, ~F=2x~ and ~E=0.01x^2~. Which changes follow when a positive extension doubles? Select all that apply.",
  "suSpring",[4,2,1],"Force doubles|Energy quadruples","Replace x by twice x in both laws.",
  "Force gains the factor 2. The square in the energy law produces the factor ~2^2=4~.","Force doubles and energy quadruples.",["Force doubles","Force quadruples","Energy doubles","Energy quadruples"]);
ask("Reverse the square law","The energy of a stretched spring is ~E=0.01x^2~ joules for extension x cm. Which extension gives 1.21 J?",
  "suSpring",[5,2,1],"11 cm","Extension is non-negative here.",
  "Divide by 0.01 to give ~x^2=121~.","The positive square root is 11 cm. Substitution gives ~0.01(121)=1.21~.",["1.1 cm","6.05 cm","11 cm","12.1 cm"]);
ask("Transfer · a ratio of measurements",panel+"Find the exact upper bound of the longer leg divided by the shorter leg.",
  "suBounds",[6,8,1,1],"17/11","Move the numerator up and the denominator down.",
  "Use the height limit 8.5 and the base minimum 5.5.","The upper bound is ~8.5/5.5=17/11~. The ratio approaches this value without reaching it.");

section("Opposite angles","geometry-circle-angle-theorems",3,[16],"Check that all four vertices lie on the circle. The two pairs of opposite interior angles each sum to a straight angle.",
  ["Use a diagonal pair","If the angle at P in cyclic PQRS is ~103^\\circ~, its opposite angle at R is ~180^\\circ-103^\\circ=77^\\circ~."]);
const cyclic="A, B, C and D lie in that order on a circle. ";
ask("Complete two opposite pairs",cyclic+"In quadrilateral ABCD the angles at A and B are 68° and 95°. Find C and D in degrees, in that order.",
  "caCyclic",[68,95,0,0],[112,85],"Pair A with C and B with D.",
  "Angle C is ~180^\\circ-68^\\circ=112^\\circ~.","Angle D is ~180^\\circ-95^\\circ=85^\\circ~. The four angles sum to 360°.","ordered");
ask("Give a geometrical reason",cyclic+"Angle B is 95°. Which fact determines the interior angle at D directly?",
  "caCyclic",[68,95,1,0],"Opposite angles in a cyclic quadrilateral sum to 180°","Locate the opposite vertex, not an adjacent one.",
  "B and D are opposite angles of a cyclic quadrilateral.","They add to 180°, making D equal to 85°.",["Opposite angles in any quadrilateral are equal","Opposite angles in a cyclic quadrilateral sum to 180°","Adjacent angles on a circle always sum to 180°"]);
ask("Find the parameter",cyclic+"The interior angles at A and C are ~(3x+10)^\\circ~ and ~(2x+20)^\\circ~. Find x and then the angle at A in degrees.",
  "caCyclic",[100,80,0,1],[30,100],"Equate the sum of the expressions to 180.",
  "The relation ~5x+30=180~ gives ~x=30~.","Substitute into ~3x+10~ to get 100°. The opposite angle is 80°.","ordered");
ask("Exterior angle check",cyclic+"On your sketch, extend side BC beyond C to a point E. If angle DAB is 100°, which angle is equal to 100°?",
  "caCyclic",[100,80,0,0],"DCE","The interior angle at C and its adjacent exterior angle form a straight line.",
  "The interior angle BCD equals ~180^\\circ-100^\\circ=80^\\circ~.","The exterior angle DCE is ~180^\\circ-80^\\circ=100^\\circ~.",["BCD","BCE","DCE"]);

section("Test a region","inequalities-graph-regions",4,[19,20],"Find intersections by solving equalities. Then test the original inequalities, including the rules for points on each line.",
  ["Check a point","The point (1, 3) satisfies ~x+y\\le4~ because equality is allowed. It does not satisfy ~x+y<4~."]);
const region="A region satisfies ~x\\ge0~, ~y\\ge x~ and ~x+y\\le4~. ";
ask("Choose the boundary equations",region+"Which pair of equations locates the vertex where the two sloping sides meet?",
  "rgLayer",[5,1,2,3],"y = x and x + y = 4","Use the two boundaries involving both variables.",
  "The vertical boundary has equation ~x=0~.","The sloping sides belong to ~y=x~ and ~x+y=4~. Solve these simultaneously.",["y = x and x + y = 4","x = 0 and y = x","y = 0 and x + y = 4"]);
ask("Solve for the vertex",region+"Find the coordinates where the two sloping boundaries meet. Give x then y.",
  "rgLayer",[5,2,2,3],[2,2],"Put y equal to x in the sum.",
  "Solving ~x+x=4~ gives ~x=2~.","Then ~y=2~. The point also satisfies ~x\\ge0~.","ordered");
ask("Select the lattice points",region+"Select every point in the region, including its boundaries.",
  "rgDots",[5,1,3,0,0],"(0, 4)|(1, 2)|(2, 2)","Check all three inequalities separately.",
  "(0, 4), (1, 2) and (2, 2) each meet all three conditions.","(2, 1) fails ~y\\ge x~ and (2, 3) fails ~x+y\\le4~.",["(0, 4)","(1, 2)","(2, 1)","(2, 2)","(2, 3)"]);

section("Recover a hidden count","prob-trees-without-replacement",5,[22,24],"Name the unknown count. Compare the exact probability with the stated one, then use the context to decide which solutions are possible.",
  ["Start with the denominator","With n red and 3 blue counters, the probability of two blues without replacement is ~3(2)/((n+3)(n+2))~."]);
const bag="A bag contains n red and 4 blue counters. Two are drawn randomly without replacement. ";
ask("The first split",bag+"Which expression is the probability of a blue on the first draw?",
  "suBag",[3,4,6],"4/(n + 4)","Count all the counters before either draw.",
  "Four of the ~n+4~ counters are blue.","The required ratio is ~4/(n+4)~.",["4/n","4/(n + 4)","3/(n + 3)"]);
ask("After one blue",bag+"Given that the first counter is blue, which expression gives the probability of a second blue?",
  "suBag",[4,4,6],"3/(n + 3)","Keep the first blue out.",
  "There are three blues left among ~n+3~ counters.","The second branch has probability ~3/(n+3)~.",["4/(n + 4)","3/(n + 4)","3/(n + 3)"]);
ask("Form an equation",bag+"The probability of two blues is ~1/6~. Which equation follows?",
  "suBag",[2,4,6],"(n + 4)(n + 3) = 72","Multiply the two blue branches, then cross-multiply.",
  "The product is ~12/((n+4)(n+3))~.","Set it equal to ~1/6~. The denominator must be ~6(12)=72~.",["(n + 4)(n + 3) = 72","(n + 4)² = 72","(n + 4)(n + 3) = 12"]);
ask("Reject an impossible answer",bag+"The chance of two blues is ~1/6~. Find n and then the total number of counters.",
  "suBag",[1,4,6],[5,9],"The two consecutive positive factors must multiply to 72.",
  "Expand ~(n+4)(n+3)=72~ to get ~n^2+7n-60=0~, or ~(n+12)(n-5)=0~.","Reject ~-12~ counters. There are 5 red and ~5+4=9~ in total.","ordered");
ask("Transfer · a new target","A second bag has 3 blue counters and some red counters. Two draws without replacement are both blue with probability ~1/12~. How many red counters are in this bag?",
  "suBag",[3,3,12],6,"The numerator of the path probability is ~3(2)~.",
  "For total N, ~N(N-1)=6(12)=72~. Consecutive positive factors 9 and 8 give ~N=9~.","Subtract the 3 blues to obtain 6 red counters.");

section("Divide a project budget","ratio-simplifying",3,[27],"A ratio gives relative sizes. A difference in money corresponds to the difference between the part counts, while the whole corresponds to their sum.",
  ["Recover a part","In the ratio 4 to 7 the larger amount exceeds the smaller by 18. Three parts are 18, so one part is 6."]);
ask("A three-way allocation","A workshop divides $180 between paint, timber and fittings in the ratio ~3:4:5~. Give the three amounts in dollars in that order.",
  "wrShare",[180,3,4,5,0],[45,60,75],"Count the parts before dividing.",
  "There are 12 parts. Each part has value ~180/12=15~ dollars.","The shares are ~3(15)=45~, ~4(15)=60~ and ~5(15)=75~ dollars.","ordered");
ask("Work from the difference","Next month the same three categories are in the ratio ~3:4:5~. Fittings cost $44 more than paint. Find one part and then the total spent, in dollars.",
  "wrShare",[120,3,4,5,0],[22,264],"The difference is two parts. Try a whole amount that gives a gap of 44.",
  "The gap of ~5-3=2~ parts is $44, so one part is $22.","The total is ~12(22)=264~ dollars.","ordered");

section("Rates and predictions","rates-speed-units",4,[28,31],"Keep the units on every rate. Decide whether a fixed charge, a percentage or a frequency applies before calculating.",
  ["A fee after conversion","At 1.40 B per A, 50 A gives 70 B before a fee. A fixed charge of 2 B leaves 68 B."]);
ask("Which desk pays more?","Exchange 120 units of A. Desk S pays 1.25 B per A with no charge. Desk T pays 1.29 B per A and then deducts 4 B. Which statement is correct?",
  "cashDesk",[120,125,129,400],"T pays 0.80 B more","Work in B when subtracting the fee.",
  "S pays ~120(1.25)=150~ B. T pays ~120(1.29)-4=150.80~ B.","The difference in favour of T is 0.80 B.",["S pays 4 B more","T pays 0.80 B more","T pays 4.80 B more","The amounts are equal"]);
ask("Two rates at once","A tank initially holds 95 litres. Water enters at 12.5 litres per minute and leaves at 4 litres per minute. Find the net increase per minute, then the volume in litres after 18 minutes. There is no overflow.",
  "rateFlow",[12.5,4,18,95],[8.5,248],"Subtract the outlet rate first.",
  "The net rate is ~12.5-4=8.5~ litres per minute.","In 18 minutes this adds 153 litres. The final volume is ~95+153=248~ litres.","ordered");
ask("A percentage reduction","An order costs $320 before a reduction of 12.5%. Give the saving and then the amount paid, in dollars.",
  "pcAmount",[320,12.5],[40,280],"12.5% is one eighth.",
  "One eighth of 320 is 40 dollars.","Subtract the saving to get ~320-40=280~ dollars.","ordered");
ask("Estimate faulty units","Out of 120 test units, 9 failed inspection. Use the observed rate to estimate the failure probability and the expected number of failures among 800 similar units.",
  "chTally",[9,111],["3/40",60],"An expected number need not equal the observed number in a new sample.",
  "The observed fraction is ~9/120=3/40~.","The expected number is ~800(3/40)=60~.","ordered");

section("Identify a single move","tv-reflections",3,[33],"A reflection places the mirror halfway between a point and its image, perpendicular to their join. A rotation preserves distance to its centre.",
  ["A vertical mirror","The reflection of (2, 3) in ~x=-1~ has the same height. Its x-coordinate is ~2(-1)-2=-4~."]);
ask("The mirror is halfway","Reflection sends (−3, 2) to (5, 2). Which line is the mirror?",
  "pmReflect",[-3,2,0,1,0,1],"x = 1","Find the midpoint of the horizontal joining segment.",
  "The midpoint has x-coordinate ~(-3+5)/2=1~.","The mirror is vertical through this midpoint, so ~x=1~.",["y = 2","x = 2","y = 1","x = 1"]);
ask("A quarter turn","The point (4, 1) turns 90° anticlockwise about (1, 1). Choose the new point.",
  "pmTurn",[4,1,1,1,1,0,1],"(1, 4)","Start with the vector from the centre.",
  "The displacement (3, 0) turns to (0, 3).","Add this to the centre (1, 1) to get (1, 4).",["(1, 4)","(1, -2)","(-1, 4)","(-2, 1)"]);

section("Plot and interpret a parabola","graphs-functions-quadratic-plots",4,[34,38],"Use a table to locate points on a smooth curve. Check symmetry about the turning point and distinguish an intercept from a solution at a different height.",
  ["A horizontal cut","The graph ~y=(x-2)^2+1~ meets ~y=5~ when x is two units either side of 2, giving 0 and 4."]);
const parabola="Consider ~y=x^2+2x-8~. ";
ask("Complete the table",parabola+"Give y at ~x=-3~, ~x=-1~ and ~x=1~, in that order.",
  "paTable",[-1,-9,1,-3,1],[-5,-9,-5],"Square each signed input before adding twice the input.",
  "At ~-3~ the value is ~9-6-8=-5~. At ~-1~ the value is ~1-2-8=-9~.","At 1 the value is ~1+2-8=-5~. The equal heights are two units either side of ~-1~.","ordered");
ask("Choose the curve",parabola+"Which description matches its shape and turning point?",
  "paShape",[-1,-9,1,0,1],"Opens up with minimum (-1, -9)","Write the expression as a square plus a constant.",
  "Completing the square gives ~y=(x+1)^2-9~.","The square has minimum zero at ~x=-1~, so the curve opens up from (-1, −9).",["Opens down with maximum (-1, -9)","Opens up with minimum (1, -9)","Opens up with minimum (-1, -9)"]);
ask("Select the symmetry line",parabola+"Which line divides the curve into mirror images?",
  "paMirror",[-1,-9,1,2,1],"x = -1","The axis is vertical through the minimum.",
  "The form ~(x+1)^2-9~ has equal values at equal distances from ~-1~.","Thus the axis is ~x=-1~.",["y = -1","x = -1","x = 1","y = -9"]);
ask("Locate a reflected point",parabola+"A point on the curve has ~x=2~. Give the coordinates of its reflection in the curve's axis, x then y.",
  "paMirror",[-1,-9,1,2,0],[-4,0],"The point is three units to the right of the axis.",
  "Substitution gives ~2^2+2(2)-8=0~. Reflect across ~x=-1~.","Move three units left of the axis to ~x=-4~. The height remains 0.","ordered");
ask("Find two inputs",parabola+"Find both x-values for which ~y=7~.",
  "paTable",[-1,-9,1,3,1],[-5,3],"Read where the curve meets a horizontal line through 7.",
  "Solving ~x^2+2x-15=0~ gives ~(x+5)(x-3)=0~.","The intersections have inputs ~-5~ and 3. Their midpoint is ~-1~.");

section("A journey in three stages","practical-graphs-distance",4,[42],"On a distance-from-home graph, a horizontal segment shows a pause. A downward segment means the traveller is getting closer to home. Speed is the magnitude of the gradient.",
  ["Read the units","A straight segment rises by 8 km in 15 minutes. The speed is ~8/(15/60)=32~ km/h."]);
const ride="A cyclist rides 12 km away from home in 20 minutes, waits 10 minutes, then returns along the same road in 30 minutes. Each moving stage has constant speed. ";
ask("Choose a journey graph",ride+"Which sequence of points gives time in minutes and distance from home in km?",
  "suTrip",[12,20,10,30,0,0],"(0, 0), (20, 12), (30, 12), (60, 0)","Use cumulative times at each change.",
  "At 20 minutes the cyclist is 12 km away. The distance stays 12 km until minute 30.","After 30 further minutes the cyclist reaches home at (60, 0).",["(0, 0), (20, 12), (30, 12), (60, 24)","(0, 0), (20, 12), (40, 12), (60, 0)","(0, 0), (20, 12), (30, 12), (60, 0)"]);
ask("Read the pause",ride+"Give the time in minutes from departure to the start of the return, then the distance from home in km at minute 25.",
  "suTrip",[12,20,10,30,25,0],[30,12],"Look for the end and height of the flat part.",
  "The return starts after ~20+10=30~ minutes.","At minute 25 the cyclist is still waiting, 12 km from home.","ordered");
ask("Compare the speeds",ride+"Calculate the outward and return speeds in km/h, in that order.",
  "suTrip",[12,20,10,30,20,0],[36,24],"Convert the two moving times separately into hours.",
  "Outward, 12 km in one third of an hour gives 36 km/h.","Returning, 12 km in half an hour gives 24 km/h. Both speeds are positive.","ordered");
ask("Locate the cyclist",ride+"At minute 45 give the distance from home and then the total distance travelled, both in km.",
  "suTrip",[12,20,10,30,45,0],[6,18],"The cyclist is halfway through the return. Toggle the distance display.",
  "The return has lasted 15 of 30 minutes, so the cyclist has come back 6 km and is 6 km from home.","Total distance is ~12+6=18~ km.","ordered");
ask("Explain the change of slope",ride+"What does the negative gradient on the final section of the distance-from-home graph show?",
  "suTrip",[12,20,10,30,52,0],"The distance from home is decreasing","Compare the vertical coordinate at two nearby times.",
  "Each minute the distance from home falls by 0.4 km.","The speed is 0.4 km per minute towards home. The accumulated distance is still increasing.",["The cyclist is stationary","The distance from home is decreasing","The accumulated distance is decreasing"]);

section("Time, quantities and payment","money-totals-and-change",3,[44],"Use minutes for durations and cents for exact money calculations. Return to the unit requested at the end.",
  ["A time check","A start at 23:40 followed by 55 minutes gives 00:35 the next day. Count 20 minutes to midnight and 35 after it."]);
ask("An evening finish","An equipment hire starts at 18:47 and lasts 98 minutes. Give the finish hour on a 24-hour clock, then the number of minutes past that hour.",
  "tmSpan",[18,47,98,0],[20,25],"Count 13 minutes to 19:00 first.",
  "There are ~98-13=85~ minutes remaining at 19:00.","That is 1 hour and 25 minutes, so the finish is 20:25.","ordered");
ask("Balance the equipment order","A club orders 16 lights at $4.75 each and pays $6.80 for delivery. Give the cost before delivery and then the final bill, both in dollars.",
  "cashTill",[16,475,680,100],[76,82.8],"Multiply the item cost before adding delivery.",
  "Sixteen items cost ~16(4.75)=76~ dollars.","Add $6.80 once to obtain $82.80.","ordered");
ask("Convert the hire charge","A hire costs 84 units of currency A. The rate is 1 A to 1.35 B. Find the price in B and then the change in B from a payment of 150 B. There is no fee.",
  "cashRate",[8400,1350,0],[113.4,36.6],"Multiply the price in A by the rate in B per A.",
  "The converted charge is ~84(1.35)=113.40~ B.","Change is ~150-113.40=36.60~ B.","ordered");

section("Two tangents from a point","geometry-circle-chords-tangents",4,[48,50],"Mark the right angle between a radius and a tangent at the point of contact. Joining the external point to the centre forms two congruent right triangles.",
  ["Use a contact radius","If the radius is 5 cm and the tangent is 12 cm, the distance from the external point to the centre is ~\\sqrt{5^2+12^2}=13~ cm."]);
const contact="From a point P outside a circle with centre O, PA and PB are tangents at A and B. ";
ask("Mark the right angles",contact+"Find angles OAP and OBP in degrees, in that order.",
  "csAngle",[76,1,0],[90,90],"Where does each radius meet a tangent?",
  "OA is perpendicular to the tangent PA at A.","OB is perpendicular to PB at B. Both contact angles are 90°.","ordered");
ask("Find the central angle",contact+"Angle APB is 76°. Find the smaller angle AOB in degrees.",
  "csAngle",[76,1,1],104,"Use quadrilateral OAPB.",
  "The two contact angles total 180°. The remaining angles therefore sum to 180°.","The angle at O is ~180^\\circ-76^\\circ=104^\\circ~.");
ask("Use the chord",contact+"Angle APB is 76°. Find angle OAB in degrees.",
  "csAngle",[76,1,1],38,"The radii make triangle OAB isosceles.",
  "Angle AOB is 104°. Equal radii OA and OB give equal base angles.","Each base angle is ~(180^\\circ-104^\\circ)/2=38^\\circ~.");
ask("Recover the tangent length",contact+"In another construction ~OP=17~ cm and ~OA=8~ cm. Find PB in cm, then angle APO in degrees to 1 decimal place.",
  "csTangent",[8,15,1,1],[15,28.1],"Use right triangle OAP and the equality of the tangents.",
  "~PA=\\sqrt{17^2-8^2}=15~ cm. The two tangents from P have equal length, so PB is also 15 cm.","In OAP, ~\\sin(\\angle APO)=8/17~. Its inverse sine gives ~28.072\\ldots^\\circ~, which rounds to 28.1°.","ordered");

section("Solve, then check the original","equations-quadratic",4,[52,54],"When a product is zero at least one factor is zero. When a common factor cancels in a fraction, retain every input excluded by the original denominator.",
  ["A missing input","The fraction ~(x^2-16)/(x-4)~ simplifies to ~x+4~ for ~x\\ne4~. The cancellation does not make the original value at 4 possible."]);
ask("Test an expansion","Which expression is equal to ~(x+3)(x-5)~ for all x?",
  "faCross",[1,3,1,-5,0],"x² − 2x − 15","Keep both cross products.",
  "Multiplication gives ~x^2-5x+3x-15~.","Combining the two middle terms gives ~x^2-2x-15~.",["x² + 2x − 15","x² − 8x + 15","x² − 15","x² − 2x − 15"]);
ask("Find both zeros","Solve ~x^2-2x-15=0~. Give both real solutions.",
  "qfCurve",[1,-2,-15,0],[-3,5],"Find two numbers with product −15 and sum −2.",
  "The factorisation is ~(x+3)(x-5)=0~.","A zero factor gives ~x=-3~ or ~x=5~.");
ask("Move the constant first","Solve ~x(x+4)=12~. Give both possible values of x.",
  "qfBranches",[1,4,-12,0],[2,-6],"The product is not yet equal to zero.",
  "Rearrange to ~x^2+4x-12=0~. Factorise as ~(x-2)(x+6)=0~.","The roots 2 and −6 both give a product of 12 in the original equation.");
ask("Keep both exclusions","Simplify ~\\frac{(x-2)(x+5)}{(x-2)(x+1)}~. Which answer includes all restrictions?",
  "arCancel",[-2,5,1,2],"(x + 5)/(x + 1), excluding 2 and −1","List the zeros of the original denominator before cancelling.",
  "The denominator is zero at 2 and −1. Both are forbidden.","Cancelling the shared factor gives ~(x+5)/(x+1)~ only for the remaining inputs.",["(x + 5)/(x + 1), excluding only −1","(x + 5)/(x − 2), excluding only 2","(x + 5)/(x + 1), excluding 2 and −1"]);

section("Images and order","tv-extended-constructions",3,[58],"Use displacements from the centre for an enlargement. When two transformations act in sequence, the first image is the input to the second.",
  ["A negative factor","With centre (1, 1), the displacement to (3, 2) is (2, 1). Multiplying by −2 gives (−4, −2), so the image is (−3, −1)."]);
ask("Choose the signed scale factor","An enlargement with centre (2, 1) sends A(4, 4) to A′(−2, −5). Choose the scale factor.",
  "fmSigned",[4,4,2,1,2,1,0,1],"−2","Compare the two vectors from the centre.",
  "The original displacement is (2, 3). The new one is (−4, −6).","Each component has been multiplied by −2. The point lies on the opposite ray.",["2","−2","−0.5","0.5"]);
ask("Reverse an enlargement","A drawing is enlarged with scale factor −2 about (2, 1). Which single move returns every image point to its original position?",
  "fmSigned",[-2,-5,2,1,.5,1,0,1],"Scale by −0.5 about (2, 1)","The two scale factors must multiply to 1.",
  "Keep the same centre and multiply each image displacement by the reciprocal.","The reciprocal of −2 is −0.5. Their product is 1.",["Scale by 0.5 about (2, 1)","Scale by −0.5 about (2, 1)","Scale by −2 about (0, 0)"]);
ask("Translate before rotating","Point (2, 3) moves 3 units right and 2 down, then turns 90° anticlockwise about the origin. Select the final point.",
  "fmTwo",[2,3,3,0,0,1],"(-1, 5)","Write down the intermediate point.",
  "The translation gives (5, 1).","A quarter turn anticlockwise sends ~(x,y)~ to ~(-y,x)~, giving (−1, 5).",["(-1, 5)","(1, -5)","(0, 0)","(5, 1)"]);
ask("Rotate before translating","Point (2, 3) turns 90° anticlockwise about the origin, then moves 3 units right and 2 down. Which point is its image?",
  "fmTwo",[2,3,3,1,0,1],"(0, 0)","Apply the same two instructions in the new order.",
  "Rotation gives (−3, 2). Adding the translation (3, −2) gives (0, 0).","Reversing the order has changed the final point.",["(-1, 5)","(-3, 2)","(-6, 4)","(0, 0)"]);

section("Exit check","graphs-functions-graphical-equations",4,[59,60,61],"Move between measurements, equations and graphs. Check in the original setting before reporting an answer.");
ask("Exit · bound a product","A right triangle has perpendicular sides recorded as 9 cm and 12 cm, each to the nearest centimetre. Find the upper bound of its area in square centimetres.",
  "suBounds",[9,12,1,1],59.375,"Use both upper limits.",
  "The limiting legs are 9.5 cm and 12.5 cm.","The area approaches ~9.5(12.5)/2=59.375~ square centimetres.");
ask("Exit · recover a number","A bag contains 5 blue counters and a positive number of red counters. The probability of two blues in two random draws without replacement is ~2/9~. How many red counters are there?",
  "cpDraw",[3,5,8,0],5,"Try a red count and check BB. For total N the path denominator is ~N(N-1)~.",
  "The equation ~20/(N(N-1))=2/9~ gives ~N(N-1)=90~. Hence ~N=10~.","Subtract 5 blues to find 5 red counters. Check ~5/10\\times4/9=2/9~.");
ask("Exit · intersections","Find both x-coordinates where the curve ~y=x^2~ meets the line ~y=x+6~.",
  "ixQuadratic",[1,1,6,0,0],[-2,3],"Equate the heights.",
  "Rearranging gives ~x^2-x-6=0~, so ~(x-3)(x+2)=0~.","The two inputs are ~-2~ and 3. They give the common heights 4 and 9 respectively.");

export const finalStructuredDeck=assemble(course[135],groups,cards,{model:"suSpring",seed:[6,2,1]},{
  hook:"A graph can show energy, distance or the solutions of an equation. What do the axes tell you about the calculation to make next?",
  objective:"Connect Core and Extended skills across measurement, algebra, geometry, probability, financial arithmetic, journeys and transformations.",
  success:"I can justify each stage of a longer problem, choose an appropriate diagram and check the answer against the original constraints and units.",
  codes:"E1.10–13 · C1.6 · C1.15 · C1.16 / E1.16 · E2.2–3 · E2.5–6 · E2.8 · C2.9 · C2.10 / E2.10 · E4.7–8 · E6.2 · E7.1 · C8.2 / E8.2 · E8.3",
  homework:"Change one measurement, one probability and one transformation centre from this review. Write three new questions. Give a calculation and a diagram check for each, including any impossible answers you rejected.",
  examples,notes:[
    ["Plan a solution","Label each unknown and record its units. Keep exact values until the last step. When a quantity counts objects, check it is a possible whole number."],
    ["Bounds and variation","A rounded length has an interval. Test how the formula responds to changing each input. In direct square proportion, doubling the input multiplies the output by four."],
    ["Graphs and regions","A crossing has equal heights. An inequality may include a boundary or exclude it. A whole region requires every condition at once."],
    ["Probability","Without replacement, the second total falls by one. When the original total is unknown, form an equation using the path probability."],
    ["Rates and journeys","Match the units of each rate. A distance-from-home graph can fall, while total distance travelled cannot decrease."],
    ["Geometry","Mark the contact radius perpendicular to its tangent. For transformations record the centre or mirror and the order of the moves."],
    ["Algebra","Check roots in the original equation. A factor removed from a denominator still rules out any value making that factor zero."]
  ]
});
