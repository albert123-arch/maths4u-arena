import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const limits="bounds-error-intervals",calculation="bounds-quotients-decisions";
section("Choose a common unit","mensuration-metric",7,[1,2,4],"Convert lengths, areas and capacities before comparing them.",
  ["A shorter label","A 0.62 m strip loses 15 mm at each end. Work entirely in millimetres. The remaining length is 620 − 2 × 15 = 590 mm."]);
ask("Join two pieces","An uncut ribbon is 2.04 m long. A second ribbon is 685 mm long. Laid end to end without overlap, what length in millimetres do they cover?",
  "umChain",[4,204,-2,0],2725,"Choose millimetres throughout.","2.04 m = 2040 mm.","The total is 2040 + 685 = 2725 mm.");
ask("Cover the worktop","A protective sheet covers 0.37 m². Express this area in cm².",
  "umChain",[6,37,-2,0],3700,"Use two factors of 100.","A square metre contains 100 × 100 = 10 000 cm².","The area is 0.37 × 10 000 = 3700 cm².");
ask("Equal masses","Select every mass equal to 0.072 kg.",
  "umChain",[11,72,-3,0],"72 g|72 000 mg","Use grams first.","0.072 × 1000 = 72 g.","Another factor of 1000 gives 72 000 mg.",["7.2 g","72 g","720 mg","72 000 mg"]);
ask("Bottling juice","A batch contains 4.35 litres of juice. It is poured into full bottles of 275 ml. Give the number of full bottles followed by the unused volume in ml.",
  "umPour",[4350,275,0],[15,225],"Use whole bottles only.","4350 ml contains 15 × 275 = 4125 ml in full bottles.","4350 − 4125 = 225 ml remains, too little to fill a sixteenth.","ordered");

section("Inspect layers","mensuration-prisms",7,[5,7],"Rotate a rectangular block, count unit cubes and convert volume.",
  ["From cubes to capacity","A layer of 3 by 5 cubes has 15 cubes. Four layers give 60. With edges of 10 mm these are cubic centimetres, so the volume is 60 cm³ or 60 ml."]);
const block="A solid block consists of 6 cubes across, 4 deep and 5 layers high. Each cube has edge 5 mm. ";
ask("Inside the block",block+"Rotate the model. How many cubes are there, including hidden ones?",
  "umStack",[6,4,5,5,35],120,"Start with one horizontal layer.","Each layer contains 6 × 4 = 24 cubes.","Five layers contain 5 × 24 = 120 cubes.");
ask("Convert the block",block+"Calculate its volume in cm³.",
  "umStack",[6,4,5,5,60],15,"The edge of each cube is half a centimetre.","The dimensions are 3 cm, 2 cm and 2.5 cm.","The volume is 3 × 2 × 2.5 = 15 cm³.");
ask("An extra layer",block+"One complete layer of the same cubes is added on top. Give the increase in volume and then the new total, both in cm³.",
  "umStack",[6,4,5,5,75],[3,18],"Use the thickness of a single layer.","The layer covers 3 cm by 2 cm and is 0.5 cm thick. It adds 3 cm³.","The original 15 cm³ increases to 18 cm³. The increase is independent of the original height.","ordered");

section("Cross the day boundary","time-elapsed",6,[8,10],"Distinguish clock readings, durations and decimal hours.",
  ["Across midnight","A timer starts at 23:42 and stops at 00:27 the next day. Count 18 minutes to midnight and 27 afterwards. The interval is 45 minutes or 0.75 hours."]);
ask("Late delivery","A van leaves at 23:19 and arrives at 01:07 the following day. Find the journey time in minutes.",
  "tmSpan",[23,19,108,0],108,"Count up to midnight first.","There are 41 minutes before midnight and 67 minutes afterwards.","The journey takes 41 + 67 = 108 minutes.");
ask("Work backwards","A recording lasts 154 minutes and ends at 00:39. Give the starting hour and minute on the previous day using the 24-hour clock.",
  "tmSpan",[0,39,154,1],[22,5],"Go back 39 minutes to midnight.","115 minutes remain to subtract. This is 1 h 55 min.","The start is 22:05. Enter 22 and 5.","ordered");
ask("Billable hours","A machine runs continuously from 21:48 to 00:18 the next day. Give its running time in decimal hours.",
  "tmSpan",[21,48,150,0],2.5,"Find the elapsed minutes before dividing by 60.","132 minutes take you to midnight. Add 18 more to get 150 minutes.","150 ÷ 60 = 2.5 hours.");

section("Match the precision",limits,9,[11,12,14],"Use the stated rounding unit and distinguish boundaries from attainable counts.",
  ["Recover the step","An interval from 31.75 inclusive to 32.25 exclusive has width 0.5 and centre 32. The value was recorded as 32 to the nearest half unit."]);
ask("Scale on a ruler","A carved strip is 16.4 cm to the nearest 0.1 cm. Give its lower and upper bounds in millimetres, in that order.",
  "bdBand",[164,5,0,0],[163.5,164.5],"The half-step in cm is 0.05.","The interval is 16.35 ≤ length < 16.45 in cm.","Multiply both limits by 10. The bounds are 163.5 mm and 164.5 mm.","ordered");
ask("Count the visitors","A gallery records 1450 visitors to the nearest 50. Halfway cases round upwards. Find the least and greatest possible numbers of visitors.",
  "bdIntegers",[29,5,0],[1425,1474],"People are counted in whole numbers.","The boundaries are 1450 − 25 and 1450 + 25.","1425 is included, but 1475 rounds up. The greatest possible count is 1474.","ordered");
ask("Read the interval","The mass of a crate satisfies 17.5 ≤ m < 22.5 in kg. Which rounded statement produced that interval?",
  "bdBand",[4,9,0,0],"20 kg to the nearest 5 kg","The width of the interval is the rounding unit.","Its width is 22.5 − 17.5 = 5 kg.","The midpoint is 20 kg, so the record is 20 kg to the nearest 5 kg.",["20 kg to the nearest kg","20 kg to the nearest 5 kg","20 kg to the nearest 10 kg"]);
ask("At the boundary","A result is 0.045 m correct to two significant figures. Select every possible actual value in metres.",
  "bdBand",[45,3,5,0],"0.0445|0.04549","Identify the place of the second significant digit.","The final digit is in the thousandths place, giving a half-step of 0.0005.","The interval is 0.0445 ≤ x < 0.0455. An exact upper endpoint rounds to 0.046.",["0.04449","0.0445","0.04549","0.0455"]);

section("Trace a conversion","practical-graphs-conversion",8,[15,16,18],"Read inverse relationships and decide if an extension is valid.",
  ["Check by reversing","A line through zero pairs 3 units across with 12 up. From a reading of 26 on the vertical axis move across, then down to 6.5. Multiplying by 4 restores 26."]);
const road="A conversion graph uses 5 miles for 8 km, with miles horizontal and kilometres vertical. ";
ask("Unlabelled scale",road+"The point (50, 80) lies ten squares right and ten up from zero. Give the horizontal value per square and then the vertical value per square.",
  "cvTrace",[1,2,0,1],[5,8],"Read the scales separately.","The horizontal step is 50 ÷ 10 = 5 miles.","The vertical step is 80 ÷ 10 = 8 km.","ordered");
ask("Roadside estimate",road+"Read the total in kilometres for two adjoining stages of 12.5 and 25 miles.",
  "cvTrace",[1,15,0,0],60,"Combine the mile readings.","The distance is 37.5 miles. It represents 7.5 groups of 5 miles.","Each group corresponds to 8 km, giving 60 km.");
ask("Return route",road+"A return route is 52 km long. Find its length in miles using this model.",
  "cvTrace",[1,13,1,0],32.5,"Start at 52 on the kilometre axis.","52 ÷ 8 = 6.5 groups.","Read 6.5 × 5 = 32.5 miles.");
ask("A faulty gauge","A linear gauge reads 2 cm for 0 L and 10 cm for a full 24 L tank. A reading of 1 cm is reported. Which conclusion is justified?",
  "cvTank",[1,0],"The reading lies outside the calibrated segment","Find where the measured range begins.","The empty reading is already 2 cm. The extension at 1 cm gives −3 L.","A negative volume is impossible. Check the gauge before giving a volume.",["The tank holds 3 L","The tank holds −3 L","The reading lies outside the calibrated segment"]);

section("Compare costs","money-exchange-rates",7,[19,20,21],"Reverse an exchange and allow for a charge in the correct currency.",
  ["Rebuild the payment","A traveller receives 73 B after a 2 B fee. Before the fee the amount was 75 B. At 1.50 B per A, the starting amount was 75 ÷ 1.50 = 50 A."]);
ask("Workshop fee","A workshop costs 126.75 B. At a fee-free rate of 1 A = 1.30 B, how much is this in A?",
  "cashRate",[12675,1300,1],97.5,"The cost is in the quoted output currency.","Divide 126.75 by 1.30.","The cost is 97.50 A. Check 97.50 × 1.30 = 126.75.");
ask("Recover the cash input","A counter pays 1.45 B per A and deducts 3.50 B after the exchange. A customer receives 170.50 B. How many A did the customer supply?",
  "cashDesk",[120,141,145,350],120,"Reverse the fee before the rate.","Before the fee the payout was 170.50 + 3.50 = 174 B.","174 ÷ 1.45 = 120 A.");
ask("The rival counter","For an input of 120 A, S pays 1.43 B per A with no fee. T pays 1.45 B per A then deducts 3.50 B. How many more B does the better counter pay?",
  "cashDesk",[120,143,145,350],1.1,"Compare the two net amounts.","S pays 171.60 B. T pays 174 − 3.50 = 170.50 B.","S pays 171.60 − 170.50 = 1.10 B more.");

section("Extended · test a claim",calculation,9,[22,23],"Use opposite endpoints and distinguish an upper bound from a possible result.",
  ["Two independent lengths","For 12 ≤ a < 14 and 4 ≤ b < 5, the ratio a/b is greater than 12/5 and less than 14/4. Each endpoint requires an excluded value."]);
ask("Cutting rate","A machine cuts 38 m of fabric in 7 minutes. Both figures are rounded independently to the nearest whole unit. Give exact lower and upper bounds for its rate in metres per minute.",
  "bdPair",[38,7,4,0],"5,77/13","Combine the smallest length with the largest time for the lower bound.","The lower bound is 37.5 ÷ 7.5 = 5. The upper bound is 38.5 ÷ 6.5 = 77/13.","The actual rate is strictly between these limits because 7.5 minutes and 38.5 m are excluded.","ordered");
ask("A guaranteed clearance","A slot reads 36 mm across and a key reads 34 mm across. Both readings are to the nearest mm and vary independently. Which is the tight interval for the clearance c in mm?",
  "bdPair",[36,34,2,0],"1 < c < 3","Clearance is slot width minus key width.","The lower limit is 35.5 − 34.5 = 1. The upper limit is 36.5 − 33.5 = 3.","Both limits use an excluded upper endpoint. Clearance is strictly greater than 1 and strictly less than 3.",["1 ≤ c < 3","1 < c < 3","1 ≤ c ≤ 3","1.5 ≤ c < 2.5"]);

section("Independent check",limits,7,[24,25,26],"Use a unit conversion, recover a rounding unit and bound a unit cost.");
ask("Exit · capacity","A water reserve occupies 0.028 m³. Find its capacity in litres.",
  "umChain",[15,28,-3,0],28,"A cubic metre holds 1000 litres.","Multiply 0.028 by 1000.","The capacity is 28 litres.");
ask("Exit · precision","A record represents the interval 8.725 ≤ x < 8.735. Give the recorded number and then its rounding unit.",
  "bdBand",[873,4,0,0],[8.73,0.01],"Use the midpoint and the width.","The midpoint is (8.725 + 8.735) ÷ 2 = 8.73.","The interval width is 8.735 − 8.725 = 0.01.","ordered");
ask("Exit · Extended unit cost","A delivery costs $46 for 8 kg, rounded independently to the nearest dollar and the nearest kg. Find the exact upper bound for the cost per kg in dollars.",
  "bdPair",[46,8,4,1],"31/5","Use the highest cost limit with the least mass.","The upper cost limit is $46.50. The smallest mass is 7.5 kg.","Divide to get 46.5 ÷ 7.5 = 31/5 dollars per kg. The actual rate is below this bound.");

export const measurementReviewDeck=assemble(course[73],groups,cards,{model:"umStack",seed:[6,4,5,5,40]},{
  hook:"How much of a real object can you reconstruct from a rounded label, a scale and a receipt?",
  objective:"Select a measurement method and justify units, precision, costs and limits across mixed problems.",
  success:"I can reverse a calculation, check a reading against a physical constraint and show whether an endpoint can occur.",
  codes:"C5.1 / E5.1 · C5.4 / E5.4 · C1.15 / E1.15 · C1.10 / E1.10 · C2.9 / E2.9 · C1.16 / E1.16 · C1.8 / E1.8",
  homework:"A batch of 9 kg costs $65, both rounded to the nearest whole unit. Give both measurement intervals. For Extended, calculate the two unit-price limits and justify the endpoint signs.",
  examples,notes:[
    ["Dimensions","Apply a length factor once, an area factor twice and a volume factor three times. Use 1 cm³ = 1 ml and 1 m³ = 1000 L."],
    ["Time","Count in minutes across midnight. Divide the elapsed minutes by 60 for decimal hours."],
    ["Rounding","Halfway cases round upwards. A rounded measurement includes its lower endpoint and excludes its upper endpoint. Check integer constraints separately."],
    ["Graphs and money","Keep the units attached to each axis and exchange rate. Reverse operations in reverse order, including fees."],
    ["Extended","For a positive quotient with independent inputs, use the smallest numerator and upper denominator limit for the lower bound. Reverse both choices for the upper bound."]
  ]
});
