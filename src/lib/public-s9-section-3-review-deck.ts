import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-sequencing";

const square="s9SquareExtras",series="s9DifferenceTable",prices="s9CompoundPath",line="s9ReadLine";
const tiles=(n:number)=>[n,3,0,0],rule=(n:number)=>[n,2,1,0,4,0,0];
const lines="lower-0862-s9-draw-and-read-lines",rates="lower-0862-s9-compound-rates";
section("Square stages",reader,10,[1,2,3,4,5],
  "Stage n of a mosaic has an n by n square of blue tiles and four separate orange markers. The markers stay fixed as the square grows. Use the structure to explain each result.",
  ["Read a pattern","If a square of side n has two extra tiles, the total is ~n^2+2~. The first three totals are 3, 6 and 11. To test a proposed total, remove the extras and look for a square number."]);
ask("Build the fourth stage","A mosaic has a 4 by 4 blue square and four orange markers. How many tiles does the stage contain?",square,tiles(4),20,
  "Count the square first.","There are 4 × 4 = 16 blue tiles.","The four markers bring the count to 20.");
ask("Extend the design","At stages 5 and 6, each square of side n has four extra markers. Give the two totals in order.",square,tiles(5),[29,40],
  "The number of markers stays constant.","Stage 5 contains 25 + 4 tiles.","Stage 6 contains 36 + 4, giving 29 and 40.","ordered");
ask("The general rule","Select the formula for an n by n square with four extra tiles.",series,rule(7),"n² + 4",
  "The extra tiles do not grow with n.","The square contributes n × n.","Adding a constant four gives n² + 4. Check at n = 2 to get 8.",["4n²","(n + 4)²","n² + 4"]);
ask("Which stage?","A square-and-four mosaic contains 173 tiles. Find its stage number.",series,rule(11),13,
  "Subtract the four fixed markers.","The square contains 169 tiles.","Since 13² = 169, the positive stage number is 13.");
ask("Test a suggestion","Can an n by n square with four extra markers use exactly 150 tiles for a positive whole number n?",series,rule(12),"No",
  "Remove the fixed contribution before checking nearby squares.","The square would need 146 tiles. But 12² = 144 and 13² = 169.","No whole stage has a square containing 146 tiles.",["Yes","No"]);
section("Reverse the price changes","lower-0862-s9-compound-percentages",6,[6,7],
  "A percentage acts on the current amount. Multiply in the forward direction. To return to the original price divide by the product of all the multipliers.",
  ["Undo two rises","A price of $363 follows two increases of 10%. Reverse the changes using ~363/(1.1)^2=300~. Check $300 to $330 to $363."]);
ask("Recover the tag","After two successive discounts of 20% a lamp costs $128. What was its original price in dollars?",prices,[160,-20,2,1,0,0,128,0],200,
  "Each discount leaves 80% of the current price.","Reverse one reduction to get 128 ÷ 0.8 = 160 dollars.","Reverse again to get $200. Check 200 × 0.8 × 0.8 = 128.");
ask("Explain the total saving","A lamp receives two successive 20% discounts. What single discount percentage gives the same result?",prices,[200,-20,2,1,0,0,128,0],36,
  "Compare the final price with the initial price.","The fraction remaining is 0.8 × 0.8 = 0.64.","A saving of 1 − 0.64 = 0.36 is a 36% discount.");
section("Length and area","lower-0862-s9-scale-and-area",4,[8],
  "In a true enlargement every length uses the same factor. Compare the change to a perimeter with the change to a count of square units.",
  ["Two directions","Doubling the sides of a 3 cm by 5 cm rectangle changes the perimeter from 16 to 32 cm and the area from 15 to 60 square centimetres."]);
ask("A poster enlarged","A rectangular poster 8 cm by 5 cm is enlarged by factor 3. Give its new perimeter in cm and area in square centimetres, in order.","s9ScaleCard",[8,5,3,3,1,0,0],[78,360],
  "Find both enlarged dimensions first.","They are 24 cm and 15 cm. The perimeter is 2 × (24 + 15) = 78 cm.","The area is 24 × 15 = 360 square centimetres. It has grown by factor 9.","ordered");

section("Identify a straight line",lines,8,[9,10,11],
  "Classify a graph by checking points, gradient and intercept. For ax + by = c with non-zero b, isolate y by dividing the entire rearranged expression by b.",
  ["Read coefficients","From 3x + 2y = 14 obtain 2y = 14 − 3x. Therefore y = 7 − 3x/2. The gradient is −3/2 and the line passes through (0, 7) and (2, 4)."]);
const diagonal=[3,2,12,0,0,0];
ask("Build a table","For 3x + 2y = 12, give the values of y at x = −2, 0 and 4 in that order. Plot the points.",line,diagonal,[9,6,0],
  "Use 2y = 12 − 3x.","The three right sides are 18, 12 and 0.","Divide each by 2. The points (−2, 9), (0, 6) and (4, 0) are collinear.","ordered");
ask("Compare signed steps","The line 3x + 2y = 12 passes through (0, 6) and (4, 0). Give the gradient in simplest form.",line,diagonal,"-3/2",
  "Subtract in the same direction for both coordinates.","The signed vertical change is −6 and the horizontal change is 4.","The gradient is −6/4 = −3/2.","reduced");
ask("Describe the intercept","Rearrange 3x + 2y = 12 into y = mx + c. What value does c have?",line,diagonal,6,
  "The y-intercept occurs at x = 0.","Setting x to zero leaves 2y = 12.","This gives c = 6. The full rule is y = −3x/2 + 6.");
section("Divide the segment","lower-0862-s9-rigid-moves",4,[12],
  "To divide AB in the ratio p to q, split the signed change from A to B into p + q equal steps. Take p steps starting from A.",
  ["A point one third along","From (−2, 4) to (7, −2) the change is (9, −6). One third of this change is (3, −2). Add it to the starting point to reach (1, 2)."]);
ask("Locate P","A is (−7, 9) and B is (8, −1). P divides AB so that AP to PB is 2 to 3. Give the x and y coordinates of P.","s9DivideLine",[-7,9,8,-1,5,2,0,0],[-1,5],
  "Use two fifths of the change from A to B.","The change is (15, −10). Two fifths is (6, −4).","Add to A to get (−1, 5). The remaining change is (9, −6), three equal steps.","ordered");
section("Estimate an edge","lower-0862-s9-number-types",4,[13],
  "A cube with edge length a has volume a³. Rotate the model and bound the edge by testing nearby cubes. Use a narrower interval when whole-number bounds are too wide.",
  ["Bracket a cube root","For volume 70 cm³, 4.1³ = 68.921 and 4.2³ = 74.088. The edge lies strictly between 4.1 and 4.2 cm."]);
ask("Tenths around a cube root","A cube has volume 180 cm³. Give the two consecutive tenths of a centimetre between which the edge lies, lower first.","s9RootCube",[180,0,30,20,0],[5.6,5.7],
  "First use 5³ = 125 and 6³ = 216. Then compare tenths.","Calculate 5.6³ = 175.616 and 5.7³ = 185.193.","As 180 lies strictly between those volumes, the edge lies between 5.6 and 5.7 cm.","ordered");
section("Spot equivalent graphs",lines,3,[14],
  "Multiplying an entire equation by a non-zero number preserves every solution. Changing only the total usually translates the line.",
  ["Test a multiple","For x + 4y = 5 the doubled equation is 2x + 8y = 10. The alternative 2x + 8y = 5 has the same slope and a different intercept."]);
ask("Classify the pair","How are the graphs of 2x − 3y = 7 and −4x + 6y = −14 related?","s9CrossLines",[2,-3,7,-4,6,-14,0,0],"Same line",
  "Check the ratio between corresponding coefficients and totals.","Multiplying all of the first equation by −2 gives the second.","Both conditions describe exactly the same line.",["Same line","Distinct parallel lines","One intersection"]);

section("Village map","lower-0862-s9-bearings-construction",5,[15,16],
  "Measure clockwise from north at the named starting point. On a scale map use the labelled lengths. Reversing a journey changes the bearing by a half-turn.",
  ["Trace the return","A path of 42 mm at 1 to 25 000 represents 1050 m. If its outward bearing is 310°, the reverse bearing is 130°."]);
ask("Map distance","On a 1 to 50 000 village map, Naro is 64 mm from Lune on a bearing of 238°. How far apart are the villages in kilometres?","sdCompass",[238,64,50000,0],3.2,
  "Convert 64 mm to 6.4 cm.","Each centimetre on the map represents 500 m.","The separation is 6.4 × 500 = 3200 m, or 3.2 km.");
ask("Start at Naro","Naro lies on a bearing of 238° from Lune. Give the three-digit bearing of Lune from Naro.","brReturn",[238,0,1],"058",
  "Measure from the other end of the same line.","The reverse angle is 238° − 180° = 58°.","Write 058° using three digits.","bearing");
section("Fill a fixed volume","lower-0862-s9-ratio-models",3,[17],
  "For a fixed volume the flow rate and time have a fixed product. Add simultaneous independent rates before calculating time.",
  ["Two hoses","A 240 litre tank is supplied by hoses delivering 9 and 7 litres per minute. At the combined rate of 16 litres per minute it takes 15 minutes to fill."]);
ask("A pipe opens","One pipe fills an empty tank in 30 minutes at 16 litres per minute. A second pipe supplies 8 litres per minute. How long in minutes do both together take to fill it from empty?","s9FixedJob",[16,30,24,1,0],20,
  "Find the volume from the first pipe alone.","The tank holds 16 × 30 = 480 litres. Both pipes supply 24 litres each minute.","The time is 480 ÷ 24 = 20 minutes. This assumes no leaks or changes in flow.");
const house="s9HousePrices",interval=(start:number,end:number)=>[start,end,216,252,0];
section("Interpret a price record",rates,7,[18,19,20,21,22],
  "The recorded values at years 0 to 4 are 200, 240, 216, 252 and 270 thousand dollars. Plot the five points. The joining lines help compare the readings. They are not evidence of the exact values between observations.",
  ["Change, rate or percentage?","A value grows from 120 to 156 thousand dollars in 3 years. The change is 36 thousand dollars, the mean rate is 12 thousand dollars per year and the total percentage increase is 36/120 × 100 = 30%."]);
ask("Locate the fall","The year-end readings from year 0 to year 4 are 200, 240, 216, 252 and 270 thousand dollars. Give the start and end years of the only decline.",house,interval(0,4),[1,2],
  "Look at consecutive observations.","Only the change from 240 to 216 is negative.","The fall is from year 1 to year 2.","ordered");
ask("Measure the fall","A recorded price falls from $240 000 at year 1 to $216 000 at year 2. Give the size of the fall in dollars.",house,interval(1,2),24000,
  "A fall size is positive.","The drop on the graph is 240 − 216 = 24 thousand.","This is $24 000.");
ask("Relative fall","A price drops from $240 000 to $216 000. What percentage of its initial value has it lost?",house,interval(1,2),10,
  "Compare the fall with $240 000.","The loss is $24 000, which is 24/240 of the initial value.","The percentage loss is 10%.");
ask("Average over two years","From year 2 to year 4 the price rises from 216 to 270 thousand dollars. Find the average increase in dollars per year.",house,interval(2,4),27000,
  "Divide the total increase by the length of the interval.","The increase is $54 000 in 2 years.","The mean rate is $27 000 per year. The two individual annual increases need not be equal.");
ask("Challenge a reading","Only annual prices are recorded. The joining segment reaches $234 000 halfway between years 2 and 3. How should this figure be described?",house,interval(2,3),"An estimate",
  "Compare the point with the dates of the observations.","The midpoint of 216 and 252 is 234 thousand dollars.","This is an estimate assuming a constant rate between observations. It was not recorded.",["An observed annual price","An estimate","A guaranteed sale price"]);
section("Exit check",reader,6,[23,24,25],"Use the structure of a pattern, the scale of an area and the units of a rate.");
ask("Exit · Next stage","A square of side n with four extra markers contains 85 tiles. How many tiles are in the next stage?",square,tiles(9),104,
  "Remove the four markers and identify the side length.","The square has 81 tiles, so its side is 9.","The next stage has 10² + 4 = 104 tiles.");
ask("Exit · Scale","A rectangle is enlarged by length factor 4. By what factor does its area increase?","s9ScaleCard",[4,3,4,4,1,0,0],16,
  "The same factor applies in both directions.","Both length and width are multiplied by 4.","Their product is multiplied by 4 × 4 = 16.");
ask("Exit · Net change","The original price is 200 thousand dollars. Four years later it is 270 thousand dollars. Find the percentage increase over the whole period.",house,interval(0,4),35,
  "Use the two endpoints and the original price.","The rise is 70 thousand dollars. Divide by 200 thousand.","The percentage increase is 70/200 × 100 = 35%. This is for all four years together.");
export const sectionThree9Deck=assemble(lowerLessons[245],groups,cards,{model:house,seed:interval(0,4)},{
  hook:"Which information stays the same when a diagram grows, a journey reverses or a graph is redrawn?",
  objective:"Connect patterns, percentage changes, scale, graphs, geometric reasoning and compound measures in a mixed review.",
  success:"I can choose a representation, justify the calculation and distinguish an exact result from an estimate.",
  codes:"9As.02 · 9Nf.05 · 9Gp.07 · 9As.05 · 9Gp.02 · 9Ni.04 · 9As.06 · 9Gp.01 · 9Nf.07 · 9As.07 · TWM.05, TWM.06, TWM.07",
  homework:"Create a three-question review. Include a square pattern, a scaled route and a price graph with a fall and recovery. Supply a checked solution and explain one tempting error for each task.",
  examples,notes:[
    ["Structure","Check the formula against the design and more than one stage."],
    ["Change","Apply percentage factors to the current amount. Reverse them by division."],
    ["Scale","Distinguish lengths, areas and volumes before choosing a power."],
    ["Graphs","Identify the axes, the intercept and the signed rate."],
    ["Evidence","Distinguish recorded values, estimates and mathematical bounds."]
  ]
});
