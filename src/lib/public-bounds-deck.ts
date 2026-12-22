import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {steps,type BoundsModel} from "./public-bounds-tools";

const {groups,cards,examples,section,ask}=lessonCards<BoundsModel>();
const one="bounds-single-measurements",errors="bounds-error-intervals",both="bounds-sums-products",decisions="bounds-quotients-decisions";
const probe="bdBand",whole="bdIntegers",pair="bdPair",panel="bdPanel",fit="bdFit",digits="bdReliable";
const seed=(n:number,u:number,k=0)=>[Math.round(n/u),steps.indexOf(u)+1,k,0];
const ends="Give the lower then upper bound";
const rule="Halfway cases round upwards. A solid endpoint belongs to the interval. A hollow endpoint is excluded.";
function reading(title:string,prompt:string,n:number,u:number,lo:number,hi:number,why:string){
  ask(title,prompt,probe,seed(n,u),[lo,hi],
    "Identify the last recorded place. "+why,
    "The rounding unit is "+u+". Half of it is "+Number((u/2).toFixed(6))+".",
    "Subtract and add this half-step to "+n+". The interval is "+lo+" ≤ x < "+hi+".","ordered");
}

section("Nearest whole unit",one,4,[1,5],
  rule+" For a measurement rounded to the nearest unit, subtract and add half a unit. The upper bound can be a limit that the actual value never reaches.",
  ["A recorded width","A width of 19 mm to the nearest mm might be 18.5 mm. It cannot be 19.5 mm, which rounds to 20 mm. Write ~18.5\\leq w<19.5~."]);
ask("What does the scale tell us?","A parcel is marked 8 kg to the nearest kilogram. What is the smallest possible mass in kg?",probe,seed(8,1,-5),7.5,
  "Find the halfway point between 7 and 8.","The precision is 1 kg, so take half a kilogram below 8.","The lower endpoint is 7.5 kg. Halfway rounds upwards to 8.");
ask("An open upper end","A rope is 23 m to the nearest metre. Find the upper bound of its length in metres.",probe,seed(23,1,5),23.5,
  "Look halfway to the next metre mark.","The upper limit is 23 + 0.5 = 23.5 m.","Exactly 23.5 m would be reported as 24 m, so this limit is excluded.");
reading("One centimetre marks","A frame is 46 cm wide to the nearest cm. "+ends+" in cm.",46,1,45.5,46.5,"Work in centimetres.");
reading("A steady run","A timer reports 52 s to the nearest second. "+ends+" in seconds.",52,1,51.5,52.5,"The display changes every second.");
ask("Which readings are compatible?","A distance is reported as 15 km to the nearest km. Select every possible actual distance in km.",probe,seed(15,1,4),"14.5|15|15.49",
  "Test both halfway points separately.","The interval is 14.5 ≤ d < 15.5.","The value 14.49 lies below it. Exactly 15.5 rounds to 16.",["14.49","14.5","15","15.49","15.5"]);
ask("A boundary is a limit","A speed is 64 km/h to the nearest km/h. Which statement is true?",probe,seed(64,1,5),"64.5 is the upper bound but cannot be the speed",
  "Consider values arbitrarily close to the upper end.","All speeds in 63.5 ≤ v < 64.5 round to 64.","A value such as 64.499 works. The limit 64.5 itself does not.",["64.49 is the greatest possible speed","64.5 is the upper bound but cannot be the speed","63.5 is excluded"]);

section("Decimal places and written zeros",one,4,[10],
  "The final written decimal place fixes the rounding unit when the number of places is specified. A measurement of 3.0 cm to one decimal place is more precise than 3 cm to the nearest cm.",
  ["Two displays","A result of 5.60 to two decimal places has half-step 0.005. The interval is 5.595 ≤ x < 5.605. For 5.6 to one decimal place the half-step is ten times larger."]);
reading("A tenth of a metre","A pole is recorded as 2.7 m to 1 decimal place. "+ends+" in metres.",2.7,.1,2.65,2.75,"Tenths are 0.1 apart.");
reading("A hundredth of a gram","A specimen has mass 8.43 g to 2 decimal places. "+ends+" in grams.",8.43,.01,8.425,8.435,"The last place is hundredths.");
reading("A thin coating","A coating measures 0.127 mm to 3 decimal places. "+ends+" in mm.",.127,.001,.1265,.1275,"The unit is a thousandth of a millimetre.");
reading("A significant final zero","A reading is 6.30 L to 2 decimal places. "+ends+" in litres.",6.3,.01,6.295,6.305,"The last zero represents hundredths.");
ask("Same number, different precision","One display records 9.4 to 1 decimal place. Another records 9.40 to 2 decimal places. By what factor is the first interval wider?",probe,seed(9.4,.1),10,
  "Compare the interval widths, not the measured values.","The widths are 0.1 and 0.01 respectively.","Their ratio is 0.1 ÷ 0.01 = 10.");
ask("A reading at the upper edge","A scale reports 12.8 g to 1 decimal place. Which of these masses in grams is excluded?",probe,seed(12.8,.1,5),"12.85",
  "The upper limit has an open circle.","From the half-step 0.05 the interval is 12.75 ≤ m < 12.85.","The first three values are inside. Exactly 12.85 rounds up to 12.9.",["12.75","12.8","12.849","12.85"]);

section("Significant figures",one,4,[16],
  "Locate the first non-zero digit, count the specified significant figures and read the place value of the final one. Use half that place value on each side.",
  ["A small distance","For 0.032 m to two significant figures, the digits are 3 and 2. The last place is 0.001 m. The interval is 0.0315 ≤ x < 0.0325."]);
reading("A large harvest","An estimated mass of grain is 4500 kg to 2 significant figures. "+ends+" in kg.",4500,100,4450,4550,"The 5 represents hundreds.");
reading("Three significant digits","A distance is 27 600 m to 3 significant figures. "+ends+" in metres.",27600,100,27550,27650,"The 6 is in the hundreds column.");
reading("Below one","A length is 0.084 cm to 2 significant figures. "+ends+" in cm.",.084,.001,.0835,.0845,"The initial zeros are placeholders.");
reading("A final zero after the decimal","A mass of 0.00620 kg is stated to 3 significant figures. "+ends+" in kg.",.0062,.00001,.006195,.006205,"The significant digits are 6, 2 and the last zero.");
ask("The last retained place","A measured distance is 83.0 m to 3 significant figures. What is its maximum possible absolute rounding error in metres?",probe,seed(83,.1,-5),.05,
  "Locate the place occupied by the last zero.","The unit is 0.1 m. A value exactly halfway below 83 rounds up to 83.","The possible absolute error reaches 0.1 ÷ 2 = 0.05 m.");
ask("A missing precision","A sign gives a distance of 3600 m without specifying the rounding unit. Which conclusion follows?",probe,seed(3600,100),"The unit of rounding is needed",
  "Try 3600 to two and then to three significant figures.","Two significant figures would give a half-step of 50 m. Three would give a half-step of 5 m.","The number alone does not identify a unique error interval.",["The half-step must be 50 m","The half-step must be 5 m","The unit of rounding is needed"]);

section("Other rounding units",one,4,[22],
  "The scale may change in steps of 2, 5, 20 or another amount. Set the unit from the question. The width of the interval equals the step between consecutive recorded values.",
  ["An instrument in steps of five","A reading of 135 to the nearest 5 is halfway between its rounding thresholds 132.5 and 137.5. The unit is 5 and the greatest possible absolute error is 2.5."]);
reading("A two-minute display","An exercise lasts 38 min to the nearest 2 min. "+ends+" in minutes.",38,2,37,39,"Adjacent readings are 36 and 40.");
reading("A kitchen scale","A bag is marked 245 g to the nearest 5 g. "+ends+" in grams.",245,5,242.5,247.5,"The unit is five grams.");
reading("Fuel in a tank","A tank contains 680 L to the nearest 20 L. "+ends+" in litres.",680,20,670,690,"The step between adjacent readings is twenty litres.");
reading("Half-metre intervals","A throw is measured as 7.5 m to the nearest 0.5 m. "+ends+" in metres.",7.5,.5,7.25,7.75,"The scale has two equal steps per metre.");
ask("A mark on a drum","A drum mass is recorded as 1250 kg to the nearest 50 kg. Which actual masses in kg would give this record? Select all that apply.",probe,seed(1250,50,-5),"1225|1269",
  "The neighbouring records are 1200 and 1300.","Half of 50 is 25. Thus 1225 ≤ m < 1275.","The lower endpoint is included. The upper endpoint would be reported as 1300.",["1224","1225","1269","1275"]);
ask("Convert the error","A distance is 3 km to the nearest kilometre. What is the maximum possible absolute error in metres?",probe,seed(3,1,-5),500,
  "Find half a kilometre, then convert the unit.","The greatest possible error in kilometres is 0.5.","A half-kilometre is 500 m. It occurs for an actual distance of 2500 m.");

section("Whole-number counts",errors,3,[25,28],
  "For counts, first write the rounding interval. Then keep only the integers inside it. A count has a greatest possible integer even when a continuous reading has no greatest value.",
  ["A concert audience","A count of 300 people to the nearest 10 means 295 ≤ n < 305. The smallest count is 295 and the greatest is 304, giving ten choices."]);
ask("Counted tickets","Ticket sales are given as 620 to the nearest 10. Give the least and greatest possible whole counts.",whole,[62,3,0],[615,624],
  "The upper endpoint 625 is excluded.","The interval is 615 ≤ n < 625.","The integers begin at 615 and end at 624.","ordered");
ask("An odd step","A crate contains 85 beads to the nearest 5. Give the smallest and largest possible numbers of beads.",whole,[17,2,0],[83,87],
  "The halfway points are not integers.","The interval is 82.5 ≤ n < 87.5.","The first integer is 83. The last is 87.","ordered");
ask("A crowd estimate","A crowd is recorded as 6300 to the nearest hundred. How many different whole-number counts could this represent?",whole,[63,6,1],100,
  "Count both the first and the last allowed integers.","The possible counts go from 6250 to 6349.","There are 6349 − 6250 + 1 = 100 possibilities.");
ask("Round to an even number","A stock count is 64 to the nearest 2, with halves rounded upwards. Select all possible exact counts.",whole,[32,1,1],"63|64",
  "Take half of the two-unit step.","The interval is 63 ≤ n < 65.","Both 63 and 64 round to 64. The number 65 rounds up to 66.",["62","63","64","65"]);
ask("A transport limit","A depot reports 240 parcels to the nearest 20. How many parcel spaces would guarantee room for the entire consignment?",whole,[12,4,0],249,
  "Take the greatest allowed whole count.","The interval is 230 ≤ n < 250.","At most 249 parcels are possible. That many spaces are sufficient and may be necessary.");
ask("A bound or a maximum?","A page count is recorded as 450 to the nearest 50. Give the upper rounding boundary followed by the greatest possible whole count.",whole,[9,5,0],[475,474],
  "Only the whole count must be attainable.","Half a step is 25 pages, so the upper boundary is 475.","The page count is less than 475 and can be 474.","ordered");

section("Read an interval backwards",errors,4,[31,34],
  "With nearest-unit rounding the recorded value is the midpoint of the error interval. Its width gives the rounding unit. Check the signs at the two ends.",
  ["Recover a record","The interval 78 ≤ x < 82 has width 4 and midpoint 80. The record was 80 to the nearest 4. The lower endpoint rounds into this interval."]);
ask("Recover the display","A recorded value gives 12.35 ≤ x < 12.45. Give the recorded value and then the rounding unit.",probe,seed(12.4,.1),[12.4,.1],
  "Average the endpoints, then subtract them.","The midpoint is (12.35 + 12.45) ÷ 2 = 12.4.","The width is 12.45 − 12.35 = 0.1.","ordered");
ask("Find the scale step","A length in mm satisfies 147.5 ≤ L < 152.5 after rounding. Which unit was used?",probe,seed(150,5),"5 mm",
  "Measure the entire interval.","The width is 152.5 − 147.5 = 5 mm.","That is one complete rounding unit. The maximum error is only half of it.",["2.5 mm","5 mm","10 mm"]);
ask("Read the signs","A length is 6.2 cm to the nearest tenth of a centimetre. Choose the correct inequality.",probe,seed(6.2,.1,5),"6.15 ≤ x < 6.25",
  "A value halfway to the next reading rounds up.","At the lower end 6.15 rounds to 6.2. At the upper end 6.25 rounds to 6.3.","Use an inclusive lower and an exclusive upper endpoint.",["6.15 < x ≤ 6.25","6.1 ≤ x < 6.3","6.15 ≤ x < 6.25","6.15 ≤ x ≤ 6.25"]);
ask("A common true value","One instrument reports 4.2 to the nearest tenth. A second reports 4 to the nearest unit. Select every possible common true value.",probe,seed(4.2,.1),"4.15|4.21",
  "A possible value must be inside both intervals.","The broad interval is 3.5 ≤ x < 4.5. The narrow interval is 4.15 ≤ x < 4.25.","Only 4.15 and 4.21 meet both requirements.",["4.09","4.15","4.21","4.25"]);
ask("Recover a missing end","A reading to the nearest 0.01 has lower bound 2.715. Find the upper bound.",probe,seed(2.72,.01,-5),2.725,
  "The two endpoints differ by one whole rounding unit.","The recorded value is 2.715 + 0.005 = 2.72.","Adding another 0.005 gives upper bound 2.725.");
ask("Different units, same interval","A panel length is 1.80 m to 2 decimal places. Give the two bounds in centimetres, lower first.",probe,seed(1.8,.01),[179.5,180.5],
  "The half-step is 0.005 metre.","The limits in metres are 1.795 and 1.805.","Multiplying each by 100 gives 179.5 and 180.5 centimetres.","ordered");

const inputs="A and B are independent positive lengths recorded to the nearest cm. ";
section("Extended · totals and differences",both,4,[37,40],
  "For a sum, decreasing either input decreases the result. For A − B, the smallest limit uses the smallest A and the upper limit of B. A required open endpoint makes that limit unattainable.",
  ["The gap between two lengths","For 7.5 ≤ A < 8.5 and 2.5 ≤ B < 3.5, the lower limit of A − B is 7.5 − 3.5 = 4. It is excluded because B cannot equal 3.5. The other end is excluded too, so 4 < A − B < 6."]);
ask("Total length",inputs+"The records are 16 and 9. Give the lower and upper bounds for A + B in cm.",pair,[16,9,1,0],[24,26],
  "Add the two lower endpoints, then the two upper endpoints.","The lower sum is 15.5 + 8.5 = 24.","The upper sum is 16.5 + 9.5 = 26. The total is at least 24 and less than 26.","ordered");
ask("Add a fixed allowance","A ribbon is measured as 75 cm to the nearest cm. Exactly 8 cm is added. Give the new lower and upper bounds in cm.",probe,seed(75,1),[82.5,83.5],
  "An exact addition has no rounding uncertainty.","Before the addition, 74.5 ≤ L < 75.5.","Add 8 to both bounds. The new limits are 82.5 and 83.5.","ordered");
ask("Which inputs reduce the gap?",inputs+"The records are 16 and 9. Which calculation gives the lower bound of A − B?",pair,[16,9,2,0],"15.5 − 9.5",
  "Make the subtracted quantity as large as its limits allow.","The lowest A is 15.5. The upper limit of B is 9.5.","Subtracting gives lower bound 6. This endpoint is excluded.",["15.5 − 8.5","16.5 − 8.5","15.5 − 9.5","16.5 − 9.5"]);
ask("Write the difference interval",inputs+"The records are A = 30 and B = 12. Select the tight interval for D = A − B.",pair,[30,12,2,1],"17 < D < 19",
  "Check whether each endpoint is actually possible.","The lower limit is 29.5 − 12.5 = 17. The upper limit is 30.5 − 11.5 = 19.","Reaching the first requires B = 12.5. Reaching the second requires A = 30.5. Both are excluded.",["17 ≤ D < 19","17 < D < 19","17 < D ≤ 19","18 ≤ D < 19"]);
ask("A negative difference",inputs+"The records are A = 8 and B = 11. Give the lower then upper bound of A − B.",pair,[8,11,2,0],[-4,-2],
  "The lower result is the more negative limit.","The lower limit is 7.5 − 11.5 = −4.","The upper limit is 8.5 − 10.5 = −2.","ordered");
ask("Repeated measurement or same input?","One length L is 12 cm to the nearest cm. What is the width of the interval of possible values of L − L? Both letters mean the very same length.",probe,seed(12,1),0,
  "Can the first L vary without the second L changing?","For a single value L, subtracting it from itself always gives zero.","There is no variation in L − L. Its width is zero.");

section("Extended · products and ratios",both,4,[43,45],
  "For independent positive quantities, the product increases with either factor. A ratio increases with the numerator but decreases with the denominator. Use exact fractions for the limits.",
  ["Positive bounds","If 9 ≤ x < 11 and 4 ≤ y < 6, the product satisfies 36 ≤ xy < 66. The quotient has strict limits 9/6 < x/y < 11/4 because either upper endpoint is excluded."]);
ask("Product of two measurements",inputs+"The records are 8 and 5. Find the lower and upper bounds of AB in square centimetres.",pair,[8,5,3,0],[33.75,46.75],
  "Both lengths are positive.","The lower product is 7.5 × 4.5 = 33.75.","The upper product is 8.5 × 5.5 = 46.75.","ordered");
ask("Is the limiting area attained?",inputs+"The records are 10 and 4. Which product can actually occur?",pair,[10,4,3,1],"9.5 × 3.5",
  "Check which input pairs are permitted.","The lower values 9.5 and 3.5 are both included.","The lower product is possible. Every other option uses an excluded upper endpoint.",["9.5 × 3.5","10.5 × 3.5","9.5 × 4.5","10.5 × 4.5"]);
ask("A quotient below",inputs+"A is recorded as 12 and B as 4. Give the exact lower bound of A divided by B.",pair,[12,4,4,0],"23/9",
  "Use the lower numerator with the upper denominator.","The limit is 11.5 ÷ 4.5.","Multiply numerator and denominator by two to obtain 23/9.");
ask("A quotient above",inputs+"A is recorded as 12 and B as 4. Give the exact upper bound of A divided by B.",pair,[12,4,4,1],"25/7",
  "Use the upper numerator with the lower denominator.","The largest limiting numerator is 12.5. The smallest denominator is 3.5.","The upper bound is 12.5 ÷ 3.5 = 25/7.");
ask("Same readings, different lengths",inputs+"Both readings are 5. Give the exact lower and upper bounds for A/B.",pair,[5,5,4,0],"9/11,11/9",
  "The two lengths are independent despite their identical records.","The lower limit is 4.5/5.5 = 9/11.","The upper limit is 5.5/4.5 = 11/9. Neither limit is reached.","ordered");
ask("A positive multiplier","A value V satisfies 6.5 ≤ V < 7.5. Give the lower and upper bounds of 4V, where 4 is exact.",probe,seed(7,1),[26,30],
  "Multiplying by a positive constant keeps the order.","Multiply 6.5 by 4 to get 26.","Multiply 7.5 by 4 to get 30. The interval is 26 ≤ 4V < 30.","ordered");

const card="A rectangular card measures 18 cm by 6 cm, each to the nearest cm. ";
section("Extended · vary a rectangle",both,4,[51],
  "Substitute limiting dimensions into the formula before rounding any result. A square uses the same length twice. A rectangle can have independently measured sides.",
  ["A narrow strip","For a strip 4 cm by 2 cm to the nearest cm the lower perimeter is 2(3.5 + 1.5) = 10 cm. The lower area is 3.5 × 1.5 = 5.25 cm²."]);
ask("A frame for the card",card+"Give the lower and upper bounds of the perimeter in cm.",panel,[18,6,1],[46,50],
  "Use P = 2(length + width).","The lower value is 2(17.5 + 5.5) = 46.","The upper limit is 2(18.5 + 6.5) = 50.","ordered");
ask("The smallest area",card+"What is the least possible area in square centimetres?",panel,[18,6,0],96.25,
  "The smallest values of both sides can occur together.","Multiply the lower endpoints 17.5 and 5.5.","Their product is 96.25 cm².");
ask("The upper area",card+"Find the upper bound of its area in square centimetres.",panel,[18,6,2],120.25,
  "Use the limiting length and width.","Multiply 18.5 by 6.5.","The upper bound is 120.25 cm². Every actual area is smaller.");
ask("A square tile","The side of a square tile is recorded as 9 cm to the nearest cm. Give the lower and upper bounds of its area in cm².",panel,[9,9,1],[72.25,90.25],
  "Both dimensions represent the same side length.","The smallest square area is ~8.5^2=72.25~.","The upper limit is ~9.5^2=90.25~.","ordered");
ask("Half a rectangle","A right triangle has perpendicular sides 12 cm and 7 cm, each to the nearest cm. Use half of the enclosing rectangle to find the upper area bound in cm².",panel,[12,7,2],46.875,
  "Use the upper lengths before halving the product.","The enclosing rectangle has upper area bound 12.5 × 7.5 = 93.75 cm².","The triangle’s upper bound is 93.75 ÷ 2 = 46.875 cm².");
ask("A fixed width","A rectangular label is exactly 4 cm wide. Its length is 15 cm to the nearest cm. Give the lower and upper bounds of its area in cm².",probe,seed(15,1),[58,62],
  "Do not vary the exact dimension.","The length is at least 14.5 cm and less than 15.5 cm.","Multiplying both endpoints by 4 gives 58 and 62 cm².","ordered");

const slot="An insert fits if its width is at most the gap. Both widths are independently rounded to the nearest mm. ";
section("Extended · possible or guaranteed?",decisions,4,[55,56],
  "For a guaranteed fit compare the limiting largest insert with the smallest gap. For a possible fit try a small insert and a large gap. Check equality at the limits.",
  ["Overlapping tolerances","An insert is at least 7.8 mm but below 8.2 mm. A gap is at least 8.0 mm but below 8.4 mm. Some inserts fit all gaps. A width of 8.1 mm fails in a gap of 8.0 mm, so a fit cannot be guaranteed."]);
const outcomes=["Always fits","May fit but not guaranteed","Never fits"];
ask("Touching intervals",slot+"The insert reads 23 mm and the gap reads 24 mm. What follows?",fit,[23,24,1],"Always fits",
  "Compare the two endpoints at 23.5 mm.","The insert is strictly narrower than 23.5 mm. The gap is at least 23.5 mm.","Every possible insert therefore fits every possible gap.",outcomes);
ask("Matching labels",slot+"Both readings are 23 mm. What follows?",fit,[23,23,1],"May fit but not guaranteed",
  "Choose two different widths inside the same interval.","Both widths lie in [22.5, 23.5). An insert of 22.7 fits a gap of 23.1.","An insert of 23.1 fails in a gap of 22.7. Both cases agree with the records.",outcomes);
ask("Reversed intervals",slot+"The insert reads 24 mm and the gap reads 23 mm. What follows?",fit,[24,23,1],"Never fits",
  "Can the gap reach 23.5 mm?","The gap must be below 23.5 mm. The insert is at least 23.5 mm.","Even the narrowest possible insert is too wide.",outcomes);
ask("Guaranteed clearance",slot+"The insert reads 18 mm and the gap 21 mm. Give the lower bound of the gap minus the insert, in mm.",fit,[18,21,1],2,
  "Subtract the largest limiting insert from the smallest gap.","The smallest gap is 20.5. The upper bound for the insert is 18.5.","The difference has lower bound 20.5 − 18.5 = 2 mm. The clearance is strictly greater than 2 mm.");
ask("Choose a catalogue size","An insert measures 32 mm to the nearest millimetre. Gaps are supplied at a nominal whole number of mm with actual width from 1 mm below nominal to just under 1 mm above it. Find the smallest nominal gap guaranteeing a fit.",fit,[32,33,2],34,
  "Compare the smallest gap with the limiting width 32.5 mm.","For a nominal gap g the minimum is g − 1. To guarantee a fit require g − 1 ≥ 32.5.","This requires g ≥ 33.5, so the first whole choice is 34 mm.");
ask("A stock check","A warehouse reports 340 cartons to the nearest 10. A lorry holds 347 cartons. Select the conclusion supported by the count.",whole,[34,3,0],"One trip is guaranteed to suffice",
  "Compare both possible extremes with capacity.","The possible whole counts run from 335 to 344.","Every possible count fits on one trip.",["One trip is guaranteed to suffice","Two trips are always needed","The lorry cannot carry 340 cartons"]);

section("Extended · rates and gradients",decisions,5,[63,65],
  "For a positive rate or gradient, the upper limit uses the greatest numerator and the least denominator. If a quantity is specified as exact, keep it fixed.",
  ["Climb per kilometre","A climb of 80 m to the nearest 10 m is spread over exactly 4 km. The climb rate is at least 75/4 = 18.75 m per km and below 85/4 = 21.25 m per km."]);
ask("Speed limit calculation","A distance is 80 km to the nearest kilometre. The time is 2 h to the nearest hour. Find the exact upper bound of the speed in km/h.",pair,[80,2,4,1],"161/3",
  "The least possible time is positive.","The upper distance limit is 80.5 km and the lower time limit is 1.5 h.","The upper speed bound is 80.5/1.5 = 161/3 km/h.");
ask("A minimum rate?","A pump delivers 20 L to the nearest litre in 4 min to the nearest minute. Find the lower bound of the rate in litres per minute.",pair,[20,4,4,0],"13/3",
  "Use as much time as the limits allow.","Take 19.5 as the lower volume and 4.5 as the upper time limit.","The lower bound is 19.5/4.5 = 13/3 litres per minute.");
ask("A line through the origin","A point in the first quadrant has coordinates recorded as (8, 12) to the nearest unit. Give the lower and upper bounds of the gradient from the origin.",pair,[12,8,4,0],"23/17,5/3",
  "The vertical change is the numerator.","The lower limit is 11.5/8.5 = 23/17.","The upper limit is 12.5/7.5 = 5/3.","ordered");
ask("A fixed horizontal run","A ramp rises by 9 cm to the nearest cm over an exactly measured horizontal run of 60 cm. Find the lower gradient bound.",probe,seed(9,1),"17/120",
  "Use a rise in the same units as the horizontal run.","The smallest rise is 8.5 cm. The run is exactly 60 cm.","The lower gradient is 8.5/60 = 17/120.");
ask("Could the rate exceed five?","A quantity A recorded as 24 and a time B recorded as 5 are both rounded to the nearest unit. Can A/B exceed 5?",pair,[24,5,4,1],"Yes, for example 24 divided by 4.6",
  "A single permitted example can establish possibility.","The values A = 24 and B = 4.6 would give the two records.","Since 5 × 4.6 = 23, the rate 24/4.6 exceeds 5.",["No, because 24/5 is below 5","Yes, for example 24 divided by 4.6","Yes, for example 25 divided by 4"]);

section("Extended · which digits are reliable?",decisions,5,[68,70],
  "A rounded answer is guaranteed only when the entire interval rounds to it. Check whether the interval crosses a rounding threshold. An excluded endpoint right on a threshold needs care.",
  ["At the boundary","If 2.45 ≤ x < 2.55, every possible value rounds to 2.5 to one decimal place. Allowing x = 2.55 would introduce the alternative 2.6."]);
ask("A result near six","A calculation gives 5.81 ≤ x < 6.17. To which whole number must x round?",digits,[599,18,0],6,
  "Locate the two neighbouring half-integers.","All possible values lie between 5.5 and 6.5.","The nearest integer is always 6.");
ask("A changing last digit","For 5.81 ≤ x < 6.17, give the smallest and largest possible results when rounding to one decimal place.",digits,[599,18,1],[5.8,6.2],
  "Try the lower end and a value just below the upper end.","At 5.81 the rounded result is 5.8. A possible value such as 6.16 rounds to 6.2.","No smaller or larger tenth is possible.","ordered");
ask("An excluded threshold","If 8.35 ≤ x < 8.45, give the unique value to which x rounds to one decimal place.",digits,[840,5,1],8.4,
  "Does the interval contain 8.45?","The lower endpoint rounds up to 8.4. Values below 8.45 and at least 8.35 all round to 8.4.","The excluded endpoint cannot force a different answer.");
ask("Crossing a threshold","For 8.36 ≤ x < 8.46 which tenths are possible after rounding? Select all.",digits,[841,5,1],"8.4|8.5",
  "The value 8.45 now belongs to the interval.","A value of 8.40 rounds to 8.4. A value of 8.45 rounds up to 8.5.","The interval contains no value that rounds to 8.3 or 8.6.",["8.3","8.4","8.5","8.6"]);
ask("Report the finest guaranteed value","A result satisfies 12.47 ≤ x < 12.53. Which is the finest of these guaranteed reports?",digits,[1250,3,1],"12.5 to one decimal place",
  "Test the boundaries for tenths, then hundredths.","The interval fits inside 12.45 ≤ x < 12.55, giving 12.5 to one decimal place.","The values 12.48 and 12.52 are both possible and differ at two decimal places.",["13 to the nearest unit","12.5 to one decimal place","12.50 to two decimal places"]);

section("Extended · apply a bound",decisions,5,[71,74],
  "Establish what is fixed before combining measurements. In a decreasing expression the larger input gives the lower limit. Round only after checking the full interval.",
  ["A supplementary angle","An angle of 72° to the nearest degree lies in [71.5°, 72.5°). Subtracting from 180° reverses the order. The other angle is greater than 107.5° and at most 108.5°."]);
ask("A third angle","Two angles of a triangle are measured as 62° and 47°, both to the nearest degree. Give the lower and upper bounds for the third angle in degrees.",pair,[62,47,1,1],[70,72],
  "Subtract the sum of the first two angles from 180°.","The sum is at least 61.5 + 46.5 = 108 and below 62.5 + 47.5 = 110.","Thus the third angle is greater than 70° and at most 72°. The limits are 70 and 72.","ordered");
ask("A diagonal without a root","The legs of a right triangle are recorded as 6 cm and 8 cm to the nearest cm. Find the lower bound of the square of the hypotenuse, in cm².",panel,[6,8,0],86.5,
  "Use the lower lengths of the enclosing rectangle in Pythagoras’ theorem.","Both positive legs can be as small as 5.5 and 7.5 cm.","The squared length has lower bound ~5.5^2+7.5^2=30.25+56.25=86.5~.");
ask("An average of readings","Three lengths are recorded as 4, 5 and 6 cm to the nearest cm. Find the lower and upper bounds of the mean in cm.",probe,seed(5,1),[4.5,5.5],
  "Bound the sum. The divisor three is exact.","The smallest sum is 3.5 + 4.5 + 5.5 = 13.5. The upper sum is 4.5 + 5.5 + 6.5 = 16.5.","Divide each by 3 to get 4.5 ≤ mean < 5.5.","ordered");
ask("Expected successes","A probability is reported as 0.62 to two decimal places. In 500 trials give the lower and upper bounds on the expected number of successes.",probe,seed(.62,.01),[307.5,312.5],
  "An expectation can be fractional.","The probability is at least 0.615 and less than 0.625.","Multiplication by 500 gives expectation at least 307.5 and below 312.5. These limits do not bound the actual outcome count.","ordered");
ask("Can we report ten?","A right triangle has legs recorded as 6 cm and 8 cm to the nearest cm. Does its hypotenuse necessarily round to 10 cm to the nearest cm?",panel,[6,8,0],"No, it could round to 9 cm",
  "Compare the lowest squared length with the square of 9.5.","The possible lower lengths 5.5 and 7.5 give a squared hypotenuse of 86.5. This lies between ~8.5^2~ and ~9.5^2~.","This example rounds to 9 cm. Exactly 6 and 8 would give 10 cm, so the result is not guaranteed.",["Yes, by the 6–8–10 triangle","No, it could round to 9 cm","No, it must round to 11 cm"]);

section("Exit · defend the limits",errors,6,[76,77,78],
  "Check an error interval, a division and a guarantee. For each, explain why a particular endpoint is included or excluded.");
ask("Exit · a precise reading","A mass is recorded as 1.250 kg to three decimal places. Give the lower and upper bounds in kg.",probe,seed(1.25,.001),[1.2495,1.2505],
  "The last zero fixes the precision.","The rounding step is 0.001 kg. Half of it is 0.0005 kg.","Subtracting and adding gives 1.2495 ≤ m < 1.2505.","ordered");
ask("Exit · upper unit price","A total cost of $28 and a mass of 6 kg are each reported to the nearest whole unit. Find the exact upper bound for the price in dollars per kg.",pair,[28,6,4,1],"57/11",
  "Use the highest cost limit and the smallest mass.","Divide 28.5 by 5.5.","The exact upper bound is 57/11 dollars per kg.");
ask("Exit · a reliable tenth","A result lies in 3.16 ≤ x < 3.24. Which value is guaranteed when rounding to one decimal place?",digits,[320,4,1],3.2,
  "Find the two thresholds around 3.2.","The interval lies entirely within 3.15 ≤ x < 3.25.","Every permitted value rounds to 3.2.");

export const boundsDeck=assemble(course[70],groups,cards,{model:probe,seed:seed(15,1,-5)},{
  hook:"A shelf and an opening both measure 23 mm. Can the same two labels describe a perfect fit and a failed fit?",
  objective:"Construct error intervals from stated precision. For Extended calculations, find tight limits and decide what the measurements guarantee.",
  success:"I can justify both endpoint signs, distinguish a bound from a possible maximum and defend how many digits a result supports.",
  codes:"C1.10 / E1.10 · C3.3 / E3.3 · C6.1 / E6.1 · C4.6 / E4.6 · C9.3 / E9.3 · C8.2 / E8.2",
  homework:"Record three lengths to the nearest millimetre. Give each error interval and one value that would round differently. For Extended, use two lengths to bound an area and test whether a chosen tile is guaranteed to cover it.",
  examples,
  notes:[
    ["Core and Extended","For rounding unit u and reading r, use ~r-\\frac{u}{2}\\leq x<r+\\frac{u}{2}~ with halfway values rounded upwards. State the original units."],
    ["Precision","Read the last required decimal place or significant digit. The interval width equals the rounding unit. For integer counts check the first and last allowed integers."],
    ["Extended · combinations","For independent positive inputs, add or multiply lower with lower and upper with upper. For a difference or quotient use opposite ends. Keep exact quantities fixed."],
    ["Endpoints","A limiting calculation requiring an excluded value can give a strict inequality. Repeated appearances of the same variable must describe one value."],
    ["Decisions","Test a guarantee under the least favourable conditions. For reliable digits check every possibility against the rounding thresholds."]
  ]
});
