import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ConversionsModel} from "./public-conversions-tools";

const {groups,cards,examples,section,ask}=lessonCards<ConversionsModel>();
const graph="practical-graphs-conversion",rate="practical-graphs-straight-rates";
const road="Use a straight line from (0, 0) to (50, 80), with miles across and kilometres up. ";
section("Count the spaces",graph,8,[1,3,5],"Name the two axes and count intervals on each.",
  ["A point is a pair","A scale shows 0, 12 and 24 minutes along the bottom. Each labelled gap contains four equal spaces. One space means 12 ÷ 4 = 3 minutes. Two spaces past 12 represent 18 minutes."]);
ask("Across the road grid",road+"The grid is ten squares across. How many miles does one square represent?",
  "cvTrace",[1,2,0,0],5,"Use the horizontal axis only.","The 50-mile span has ten equal intervals.","Each interval represents 50 ÷ 10 = 5 miles.");
ask("Up the same grid",road+"The grid is ten squares high. How many kilometres are in one vertical interval?",
  "cvTrace",[1,2,1,0],8,"Start with the vertical span.","Ten equal steps cover 80 km.","One vertical step is 8 km.");
ask("A halfway tick",road+"The grid has ten equal intervals in each direction. A point on the line is three and a half intervals from the left. Give the miles and then the kilometres.",
  "cvTrace",[1,7,0,0],[17.5,28],"Work out both step sizes.","One interval across means 5 miles and one up means 8 km.","The pair is (3.5 × 5, 3.5 × 8) = (17.5, 28).","ordered");
ask("Units in the right order",road+"Which interpretation of the point (20, 32) is correct?",
  "cvTrace",[1,8,0,0],"20 miles represents 32 km","Read the horizontal coordinate first.","The point projects to 20 on the miles axis.","Its vertical coordinate is 32 km.",["32 miles represents 20 km","20 miles represents 32 km","20 miles plus 32 km"]);
ask("Which way first?",road+"You know a distance of 56 km. Which route reads off the miles?",
  "cvTrace",[1,14,1,0],"Right to the line, then down","Locate 56 on the correct scale.","The kilometre scale is on the left. Trace horizontally to the graph.","Drop vertically to read 35 miles.",["Up to the line, then left","Right to the line, then down","Along the diagonal from zero"]);
ask("A new grid", "A time graph has hours across and minutes up. Its top edge is 300 minutes, with ten equal vertical steps. What is the value of one and a half vertical steps in minutes?",
  "cvTrace",[2,3,1,0],45,"Divide before taking the half-step.","One step is 300 ÷ 10 = 30 minutes.","One and a half steps give 30 + 15 = 45 minutes.");

section("Read either way",graph,8,[7,8,10,12],"Interpolate, reverse the reading and keep track of the units.",
  ["Reading between marks","For a model where 5 miles represents 8 km, 10 miles corresponds to 16 km and 15 to 24. Halfway between them, 12.5 miles corresponds to 20 km. Trace back from 20 km to check."]);
ask("A hiking trail",road+"A trail is 32.5 miles long. What distance in km does the model give?",
  "cvTrace",[1,13,0,0],52,"Locate the midpoint between 30 and 35 miles.","Those inputs correspond to 48 and 56 km.","Halfway between them is 52 km.");
ask("Route in reverse",road+"A route is marked 44 km. How many miles does the graph show?",
  "cvTrace",[1,11,1,0],27.5,"Start on the vertical scale.","44 km means 44 ÷ 8 = 5.5 grid steps.","The horizontal reading is 5.5 × 5 = 27.5 miles.");
ask("Find the extra distance",road+"A first stage is 20 miles. The whole route is 60 km. How many kilometres remain?",
  "cvTrace",[1,8,0,0],28,"Convert both distances to kilometres.","The first stage is 20 × 8 ÷ 5 = 32 km.","The remaining length is 60 − 32 = 28 km.");
ask("Workshop duration","A straight hours-to-minutes graph joins (0, 0) to (5, 300). The workshop lasts 135 minutes. Read the duration in decimal hours.",
  "cvTrace",[2,9,1,0],2.25,"The graph rises by 60 minutes each hour.","Trace from 135 to a point one quarter of the way from 2 h to 3 h.","That reads 2.25 h. The decimal part represents 15 minutes.");
ask("Portion size","A straight conversion line joins 0 kg to 0 g and 1 kg to 1000 g. What mass in grams corresponds to 0.65 kg?",
  "cvTrace",[3,13,0,0],650,"Count tenths and half-tenths.","Six tenths of a kilogram is 600 g.","A further 0.05 kg adds 50 g for a total of 650 g.");
ask("Same picture, different rate","The miles-to-km graph joins (0, 0) to (50, 80). An hours-to-minutes graph joins (0, 0) to (5, 300). Both fill equal rectangular grids diagonally. Select every true statement.",
  "cvTrace",[2,16,0,0],"The rates are 1.6 and 60 respectively|Both lines show direct proportion","Calculate rise per horizontal unit using the labels.","80 ÷ 50 = 1.6 km per mile. 300 ÷ 5 = 60 minutes per hour.","Both straight lines go through the origin. A matching screen angle does not force equal numerical rates.",
  ["The two numerical rates are equal","The rates are 1.6 and 60 respectively","Both lines show direct proportion","The units can be ignored"]);

const money="A is horizontal and B vertical. Both lines start at zero. For 40 A, S pays 50 B and T pays 60 B. There are no fees. ";
section("Compare exchange rates","rates-pay-exchange",10,[13,14,16,18],"Use one input for both offers, then compare the cost of a fixed output.",
  ["Two counters","If 10 P buys 14 Q, one P buys 1.4 Q. At that fixed rate, 35 Q costs 35 ÷ 1.4 = 25 P. For a fair comparison request the same 35 Q from each counter."]);
ask("Counter S",money+"How much B does S pay for 28 A?",
  "cvExchange",[28,0,0],35,"Trace from 28 on the A axis.","S pays 50 ÷ 40 = 1.25 B per A.","Its reading is 28 × 1.25 = 35 B.");
ask("Budget backwards",money+"How much A is needed to obtain 42 B at T?",
  "cvExchange",[28,1,0],28,"Move right from 42 B to the T line.","T pays 60 ÷ 40 = 1.5 B per A.","Read 42 ÷ 1.5 = 28 A.");
ask("A unit of gradient",money+"What is the unit of the gradient?",
  "cvExchange",[16,0,1],"B per A","Divide vertical change by horizontal change.","Vertical changes are measured in B.","Each rise in B is divided by the corresponding change in A.",["A per B","A plus B","B per A"]);
ask("Vertical gap",money+"A traveller changes 34 A. How much extra B does T pay compared with S?",
  "cvExchange",[34,0,1],8.5,"Read the two heights above the same input.","S pays 42.5 B. T pays 51 B.","The vertical separation represents 51 − 42.5 = 8.5 B.");
ask("Target amount",money+"Read the amounts of A needed for 30 B, first at S and then at T.",
  "cvExchange",[24,0,1],[24,20],"A horizontal line through 30 B meets both offers.","S requires 30 ÷ 1.25 = 24 A.","T requires 30 ÷ 1.5 = 20 A.","ordered");
ask("A counter claim",money+"A customer needs a positive amount of B no greater than 50 B. Which statement always holds?",
  "cvExchange",[20,1,1],"T requires less A","Visualise the horizontal line through the target.","The steeper T line reaches each positive target first as you move right.","The required A is smaller at T. The two costs coincide only at zero.",["S requires less A","T requires less A","It depends on the target"]);

const heat="The temperature graph is a straight line through (0, 32) and (20, 68) with °C across and °F up. ";
section("A shifted scale",rate,9,[19,21,23],"Read positive and negative inputs and distinguish a reading from a change.",
  ["A non-zero start","A sensor reads 12 at 0 °C and 27 at 10 °C. Its straight graph rises 15 units per 10 °C. At 4 °C it reads 12 + 4 × 1.5 = 18. Doubling the temperature to 8 °C gives 24."]);
ask("Where zero lands",heat+"What Fahrenheit reading corresponds to 0 °C?",
  "cvHeat",[0,0,0],32,"Look at the first given pair.","The first coordinate of (0, 32) is 0 °C.","Read 32 °F. Zero degrees Celsius is inside this grid, away from its left edge.");
ask("A cold morning",heat+"Convert −10 °C to °F.",
  "cvHeat",[-2,0,0],14,"Move half a 20-degree Celsius span left from zero.","A 20 °C increase adds 68 − 32 = 36 Fahrenheit degrees.","A 10 °C decrease subtracts 18. The reading is 32 − 18 = 14 °F.");
ask("A warm room",heat+"Which Celsius reading gives 77 °F?",
  "cvHeat",[5,1,0],25,"Take the rise above 32 °F first.","The graph rises 36 ÷ 20 = 1.8 Fahrenheit degrees per Celsius degree.","The input is (77 − 32) ÷ 1.8 = 25 °C.");
ask("Change only",heat+"The temperature increases from −5 °C to 15 °C. By how many Fahrenheit degrees does it rise?",
  "cvHeat",[3,0,0],36,"The Celsius change is 20 degrees.","Each 20-degree Celsius increase adds the same amount on this straight graph.","The increase is 68 − 32 = 36 Fahrenheit degrees.");
ask("Test direct proportion",heat+"Why is the Fahrenheit reading not directly proportional to the Celsius reading?",
  "cvHeat",[0,0,1],"The line misses (0, 0)","Test the origin using the conversion.","When the input is 0 the output is 32.","Direct proportion requires zero output at zero input as well as a constant rate.",["The line rises","The line misses (0, 0)","The graph has negative labels"]);
ask("Which rule?",heat+"Choose the equation with the right increase and starting reading.",
  "cvHeat",[8,0,1],"F = 1.8C + 32","Find the change for one more degree Celsius.","The gradient is (68 − 32) ÷ 20 = 1.8.","At C = 0 the reading must be 32, so F = 1.8C + 32.",["F = 1.8C","F = 32C + 1.8","F = 1.8C + 32","F = (C − 32) ÷ 1.8"]);

const cable="A uniform cable has mass 6 kg per 4 m. Use length across and mass up. ";
section("Build the conversion line",graph,11,[25,26,27,28],"Choose scales, plot points and check a reading against the drawn line.",
  ["Make the data fit","A grid has ten squares in each direction. For data reaching 30 seconds and 45 litres, steps of 3 seconds and 5 litres give axes ending at 30 and 50. Plot (12, 20) four spaces along and four spaces up."]);
ask("A grid that fits",cable+"Draw the graph up to 20 m on a grid ten squares across and ten high. Select all step pairs that fit the full data.",
  "cvBuild",[1,2,20,30,0],"2 m and 3 kg|4 m and 5 kg","First calculate the mass at 20 m.","20 m has mass 5 × 6 = 30 kg. The axes must reach at least 20 m and 30 kg.","Each square must cover at least 2 m across and 3 kg up. Both suitable options meet both conditions.",["1 m and 4 kg","2 m and 3 kg","4 m and 5 kg","3 m and 2 kg"]);
ask("Place three points",cable+"Complete the mass row in kg for lengths 4, 12 and 20 m, in order. Set steps to 2 m and 3 kg and place each point in the lab.",
  "cvBuild",[2,3,4,0,0],[6,18,30],"Count four-metre sections.","The lengths contain 1, 3 and 5 sections respectively.","Multiplying by 6 gives 6 kg, 18 kg and 30 kg. The points are (4, 6), (12, 18) and (20, 30).","ordered");
ask("Repair the plotted point",cable+"A point was marked at (8, 15). Keep the length fixed. How many kilograms must you move down to correct it?",
  "cvBuild",[2,3,8,15,0],3,"Compare the plotted mass with two equal cable sections.","The mass should be 2 × 6 = 12 kg.","Move down 15 − 12 = 3 kg, one vertical grid step on this scale.");
ask("Draw and read",cable+"On paper or with Pen, join (0, 0), (4, 6), (16, 24) and (20, 30) with one straight line. Read the length in metres for 21 kg. Show the model line to check.",
  "cvBuild",[2,3,16,24,0],14,"Trace right from 21 kg before turning down.","Seven vertical steps of 3 kg meet the line seven horizontal steps from zero.","Each horizontal step is 2 m. The reading is 14 m, which gives 14 × 1.5 = 21 kg.");

const gauge="A straight tank calibration runs from (2 cm, 0 L) to (10 cm, 24 L). ";
section("Where the rule ends",rate,8,[29,30,31],"Decide where interpolation is justified and where a physical limit applies.",
  ["Valid inputs","A measuring scale on a cylinder is calibrated from 3 to 9 cm. A reading of 7 cm is between these limits. A straight extension to 11 cm cannot certify the volume there."]);
ask("Partial fill",gauge+"Find the volume in litres at 7 cm.",
  "cvTank",[7,0],15,"Measure the increase from the empty reading.","The rate is 24 ÷ (10 − 2) = 3 litres per cm.","The reading is 5 cm above empty, giving 5 × 3 = 15 L.");
ask("Mark a target",gauge+"At which reading in cm should a 12-litre mark be placed?",
  "cvTank",[6,0],6,"Half the capacity is halfway along the segment.","The rise from empty is 12 ÷ 3 = 4 cm.","Start at 2 cm and add 4 cm. Mark 6 cm.");
ask("Beyond the rim",gauge+"The tank is full at 24 L. Extend the rule to 11 cm. What does the calculation mean?",
  "cvTank",[11,0],"27 L is outside this tank’s capacity","Separate the line from the physical tank.","The extended rule gives (11 − 2) × 3 = 27 L.","The calibrated tank holds at most 24 L. The extension does not give a valid tank volume.",["The tank holds 27 L","27 L is outside this tank’s capacity","The tank must contain 11 L"]);

section("Independent check",graph,6,[32,33,34],"Use an inverse reading, interpret a gradient and check the domain.");
ask("Exit · return trip",road+"What distance in miles is equivalent to 68 km in the model?",
  "cvTrace",[1,17,1,0],42.5,"Read the number of eight-kilometre steps.","68 ÷ 8 = 8.5 steps.","Each step across gives 5 miles, so the distance is 42.5 miles.");
ask("Exit · rate of change",heat+"Find the increase in °F for a rise of 15 °C.",
  "cvHeat",[3,0,0],27,"A change uses the slope alone.","Twenty Celsius degrees correspond to a rise of 36 Fahrenheit degrees.","Three quarters of the rise is 27 Fahrenheit degrees.");
ask("Exit · test the range",gauge+"The segment is the entire valid range. Select every valid gauge reading.",
  "cvTank",[1,0],"2 cm|8.5 cm|10 cm","Use the horizontal coordinates of both endpoints.","The input must be at least 2 cm and at most 10 cm.","Both endpoints count and 8.5 lies between them. The readings 1 and 12 fall outside.",["1 cm","2 cm","8.5 cm","10 cm","12 cm"]);

export const conversionsDeck=assemble(course[71],groups,cards,{model:"cvTrace",seed:[1,9,0,1]},{
  hook:"Two identical diagonals can stand for very different conversions. Which labels make the difference?",
  objective:"Read and draw conversion graphs, interpret rates and justify where a prediction applies.",
  success:"I can choose scales, plot an ordered pair, trace either way and explain the meaning of the gradient and intercept.",
  codes:"C2.9 / E2.9 · C1.16 / E1.16 · C1.11 / E1.11 · E2.8",
  homework:"Use a map scale of 2 cm for 7 km. Draw a conversion graph up to 12 cm, read both ways for a new pair and verify by proportion. Explain where the map ends.",
  examples,notes:[
    ["Read a scale","Divide the change between two labels by the number of spaces between them. Name both units."],
    ["Trace both ways","From the horizontal axis move vertically to the graph, then horizontally to read the other scale. Reverse those moves from the vertical axis."],
    ["Draw","Choose uniform scales covering all the data. Label each axis with units, plot ordered pairs and use a ruler where the rate is constant."],
    ["Rate and offset","The gradient is ~\\frac{\\text{change in output}}{\\text{change in input}}~. For direct proportion the straight line passes through (0, 0). A fixed offset changes the starting value."],
    ["Limits","Check what the endpoints mean before extending a line. A computed value can be impossible for the object being measured."]
  ]
});
