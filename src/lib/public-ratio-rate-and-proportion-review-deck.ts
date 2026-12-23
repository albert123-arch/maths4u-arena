import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const ratio="ratio-simplifying",share="ratio-sharing",rate="rates-average-journeys",
  distance="practical-graphs-distance",speed="practical-graphs-speed",direct="proportion-direct-powers",inverse="proportion-inverse-powers";

section("Select a method",ratio,6,[1,2,3,5],"For a ratio of like measures, match the units. For a rate, retain the two units. State which way the calculation goes before using a scale or a speed.",
  ["Cable order","A 6 m sample costs $27. At $4.50 per metre a 10 m piece costs $45. Comparing the lengths gives 3 : 5, the same ratio as the costs."]);
ask("Concert ribbons","Compare 1.65 m of silk ribbon with 99 cm of cotton ribbon. Give the simplest silk to cotton ratio.",
  "wrParts",[165,99,0],[5,3],"Choose centimetres before reducing.",
  "The lengths are 165 cm and 99 cm.",
  "Divide by 33 to get 5 : 3.","ordered");
ask("Part and whole","A lighting rig has red to blue lights in ratio 4 : 9. There are 36 blue lights. Give the red count and the total number of lights if there are no other colours.",
  "wrParts",[16,36,0],[16,52],"The 36 represents nine parts.",
  "Each part is 4 lights, so 4 parts give 16 red lights.",
  "There are 16 + 36 = 52 lights.","ordered");
ask("A stage plan","A stage drawing has scale 1 : 80. Give the real lengths in metres of lines measuring 45 mm and 85 mm on the plan.",
  "wrDouble",[5,40,9],[3.6,6.8],"Each 5 mm on the plan means 40 cm. Convert to metres at the end.",
  "45 × 80 = 3600 mm, or 3.6 m.",
  "85 × 80 = 6800 mm, or 6.8 m.","ordered");
ask("Fill the dispenser","A water unit dispenses 15 litres in 4 minutes at a constant rate. Find the litres per minute and the time in minutes for 90 litres.",
  "wrDouble",[1,3.75,4],[3.75,24],"Use the rate in litres per minute.",
  "The unit rate is 15 ÷ 4 = 3.75.",
  "For 90 litres divide by 3.75 to obtain 24 minutes.","ordered");
ask("Coach to the venue","A coach covers 126 km in 1 hour 45 minutes. Give the elapsed hours as a decimal and average speed in km/h.",
  "rateTriangle",[2,126,105,0],[1.75,72],"Use a fraction of an hour for the final 45 minutes.",
  "The time is 1 + 45 ÷ 60 = 1.75 hours.",
  "Divide 126 by 1.75 for 72 km/h.","ordered");

section("Which graph is it?",distance,4,[6,7,8],"Read both axis labels. A flat distance graph means stationary on a straight route. A flat line above zero on a speed graph means motion at a steady speed.",
  ["Same duration, different meanings","A flat distance line at 4 km for 8 minutes adds zero distance. A flat speed line at 4 m/s for 8 seconds adds 32 metres."]);
ask("Canal courier","A courier rides away from a base, covering 3 km in 12 minutes, rests until minute 20, then reaches 8 km from base at minute 30. Give the rest duration and the length of the next moving stage in km.",
  "kgTravel",[2,20,0],[8,5],"Subtract times for the first answer and distances for the second.",
  "The stop spans 20 − 12 = 8 minutes.",
  "The next moving stage covers 8 − 3 = 5 km.","ordered");
ask("Extended · sloping speed line","Speed changes uniformly from 7 to 19 m/s in 6 s on a straight track. Find acceleration in m/s² and distance in metres.",
  "kgSpeed",[7,19,6,0,0],[2,78],"Use gradient and area respectively.",
  "The acceleration is (19 − 7) ÷ 6 = 2 m/s².",
  "The area is the mean speed 13 times 6, giving 78 m.","ordered");
ask("Switch the launch reading","A launch turns back after moving directly out to 10 km from the harbour. It returns steadily from minute 40 to minute 50. Give the distance from harbour and total travel at minute 43, in km.",
  "kgTravel",[1,43,0],[7,13],"In the first three minutes of the return it covers 3 km.",
  "The distance from harbour falls to 10 − 3 = 7 km.",
  "The cumulative distance rises to 10 + 3 = 13 km.","ordered");

section("Fixed quotient or fixed product?",share,5,[9,11,12],"Compare the output per unit in a direct relationship. For a fixed job shared equally with no delays, compare the product of team size and time.",
  ["A printing order","A printer makes 60 signs in two hours. Twice the time produces twice the number. For a fixed order, twice the number of identical printers halves the time."]);
ask("Badge costs","Nine badges cost $24.75 with no fixed fee. Give the price per badge and the cost for 20 badges in dollars.",
  "wrDouble",[1,2.75,9],[2.75,55],"Compare dollars per badge.",
  "The unit price is 24.75 ÷ 9 = 2.75 dollars.",
  "Twenty badges cost 20 × 2.75 = $55.","ordered");
ask("A scaled recipe","Five snack boxes need 175 g of nuts. Find the amount for 14 boxes and the number of boxes that 630 g can fill.",
  "wrDouble",[1,35,5],[490,18],"One box needs 175 ÷ 5 grams.",
  "Use 35 × 14 = 490 g for fourteen boxes.",
  "There are 630 ÷ 35 = 18 boxes in the larger batch.","ordered");
ask("Setting up the show","Four people set up a hall in 15 hours. The work is divisible and all work at equal rates. Give the total person-hours and the time in hours needed by eight people.",
  "propProduct",[4,15,8,0],[60,7.5],"The total work stays fixed.",
  "The job needs 4 × 15 = 60 person-hours.",
  "Eight people need 60 ÷ 8 = 7.5 hours.","ordered");
ask("Extended · a linear model","Given ~y\\propto x~ and y equal to 28 for x equal to 8, write the formula and give k and the input that produces y equal to 63.",
  "varSolve",[1,8,28,63,0],[3.5,18],"First write ~y=kx~.",
  "The constant is ~28/8=3.5~, so ~y=3.5x~.",
  "Solve ~63=3.5x~ to obtain 18.","ordered");

section("Choose the right part",ratio,4,[13,14,15],"Label original and new quantities. A ratio of two parts uses the sum of the terms only when the whole is known.",
  ["Use the gap","Counts are in ratio 9 : 5 and differ by 20. Four parts represent 20, so the counts are 45 and 25."]);
ask("Reduce a budget","An equipment budget starts at $420. The original to new ratio is 7 : 6. Give the new budget and the reduction in dollars.",
  "rcChange",[420,7,6,1,0],[360,60],"The starting amount represents seven equal parts.",
  "Each part is 420 ÷ 7 = 60 dollars.",
  "Six parts give $360. The fall is one part or $60.","ordered");
ask("A tempting denominator","The ratio of volunteers to paid staff is 7 : 13. Give the percentage of the whole who volunteer, then the number of volunteers when there are 80 staff in total.",
  "wrParts",[7,13,0],[35,28],"Volunteers make up 7 of the 20 parts.",
  "Their percentage is 7 ÷ 20 × 100 = 35%.",
  "With 80 people, one part is 4, giving 28 volunteers.","ordered");
ask("Two work areas","The space for building and painting is shared in ratio 5 : 8. Painting has 36 square metres more. Give the area of each in ratio order, in square metres.",
  "wrShare",[156,5,8,0,0],[60,96],"Find the number of square metres per part from the difference.",
  "Three parts represent 36, so one represents 12.",
  "The areas are 5 × 12 = 60 and 8 × 12 = 96 square metres.","ordered");

section("Check scales and time",rate,5,[16,18,19],"Convert plan dimensions before finding real distances. Check time units again when using gradients and areas.",
  ["One path, two scales","A 6 cm line at 1 : 5000 represents 300 m. Covering this in 75 s gives 4 m/s."]);
ask("Find the map scale","A 72 mm line represents 3.6 km. Give the real metres per map millimetre and the denominator of scale 1 : n.",
  "sdRuler",[5,72,50000,0],[50,50000],"Use metres for the first comparison and matching units for the second.",
  "3600 ÷ 72 = 50 m for every map millimetre.",
  "One map millimetre therefore represents 50 000 mm, giving 1 : 50 000.","ordered");
ask("Cycling time","A cyclist covers 36 km in 2 hours 15 minutes. Give the speed in km/h and the minutes for another 12 km at the same speed.",
  "rateTriangle",[2,36,135,0],[16,45],"Convert the first duration to 2.25 hours.",
  "The speed is 36 ÷ 2.25 = 16 km/h.",
  "The extra time is 12 ÷ 16 × 60 = 45 minutes.","ordered");
ask("Two legs of a shuttle","A park shuttle goes 2 km in 8 minutes then 3 km in 6 minutes. Give the simplest ratio of its first speed to its second speed.",
  "kgSlope",[4,2,1],[1,2],"Use the same units on each leg.",
  "The speeds are 0.25 and 0.5 km/min.",
  "Divide both by 0.25 to get 1 : 2.","ordered");
ask("Extended · down to a stop","A cart slows uniformly from 14 m/s to rest in 7 s. Give the signed acceleration in m/s² followed by the distance travelled in metres.",
  "kgSpeed",[14,0,7,0,0],[-2,49],"The gradient is negative but the area is positive.",
  "The acceleration is −14 ÷ 7 = −2 m/s².",
  "The triangular area is 7 × 14 ÷ 2 = 49 m.","ordered");

section("Compare models",direct,6,[20,21,22,24],"For direct variation divide y by the stated factor. For inverse variation multiply y by that factor. Substitute the resulting constant back into the original law.",
  ["A square comparison","Both ~y=2x^2~ and ~y=32/x^2~ pass through (2, 8). At x equal to 4 they predict 32 and 2. One observed pair does not distinguish the laws."]);
ask("An earlier deadline","A fixed job takes 12 equally fast workers 8 days. Find the team size for a 6-day deadline and the number of extra workers required.",
  "propProduct",[12,8,16,0],[16,4],"Keep the 96 worker-days fixed.",
  "Divide 96 by 6 to obtain 16 workers.",
  "The extra number is 16 − 12 = 4.","ordered");
ask("Extended · a direct cube","Given ~p\\propto q^3~, the pair ~q=2~, ~p=40~ is known. Give the constant and p when q equals 3.",
  "varFind",[3,2,40,3,0],[5,135],"The power belongs to the input.",
  "From ~40=8k~, ~k=5~.",
  "Substitute 3 in ~p=5q^3~ to get 135.","ordered");
ask("Extended · a root","The variable y varies directly as the square root of x. Given (16, 30), find the constant and the positive x giving y equal to 45.",
  "varSolve",[4,16,30,45,0],[7.5,36],"Isolate the root, then square.",
  "The constant is ~30/4=7.5~.",
  "The equation ~45=7.5\\sqrt{x}~ gives ~\\sqrt{x}=6~, hence ~x=36~.","ordered");
ask("Recover an amount","An original to revised ratio of 8 : 5 gives a new balance of $135. Give the original balance and reduction, in dollars.",
  "rcChange",[135,8,5,2,0],[216,81],"The five new parts total $135.",
  "Each part is $27. Eight parts give $216.",
  "The reduction is 3 × 27 = $81.","ordered");
ask("Plot a conversion","A machine converts one credit into 3.75 points. A graph runs through the origin. Give the output for 16 credits and the input for 90 points.",
  "propLine",[3.75,16,0,1],[60,24],"Multiply to go from credits to points and divide in reverse.",
  "16 credits give 16 × 3.75 = 60 points.",
  "90 points require 90 ÷ 3.75 = 24 credits.","ordered");

section("Plan a festival",share,8,[25,27,29,31],"Keep a record of which quantity each term represents. If a portion has already been allocated, subtract it before sharing the remainder.",
  ["Share a remainder","Reserve 15 of 135 seats. Splitting the remaining 120 in ratio 3 : 7 gives 36 and 84 seats. Add the reserve to check all 135."]);
ask("Allocate the grant","Divide $960 among three events in ratio 3 : 4 : 5. Give the amounts in dollars, in order.",
  "wrShare",[960,3,4,5,0],[240,320,400],"Each event receives its own number of equal parts.",
  "One part is 960 ÷ 12 = 80 dollars.",
  "The shares are $240, $320 and $400, totalling $960.","ordered");
ask("The smallest share","Three teams share kits in ratio 4 : 7 : 9. The smallest team receives 32 kits. Give the other two shares in increasing order.",
  "wrShare",[160,4,7,9,0],[56,72],"The known share gives the value of four parts.",
  "Each part represents 32 ÷ 4 = 8 kits.",
  "The other teams receive 7 × 8 = 56 and 9 × 8 = 72 kits.","ordered");
ask("Measure the field","A plan of a rectangular field uses 1 : 400. Its sides are 65 mm and 95 mm on the drawing. Find the shorter real side and the real perimeter, in metres.",
  "sdRoom",[65,95,400,0],[26,128],"Scale each side before using the perimeter formula.",
  "The lengths are 65 × 0.4 = 26 m and 95 × 0.4 = 38 m.",
  "The perimeter is 2 × (26 + 38) = 128 m.","ordered");
ask("Keep a reserve","A club has 360 tickets and keeps 30 in reserve. The rest go to two schools in the ratio 5 : 6. Give the two allocations in order.",
  "wrShare",[330,5,6,0,0],[150,180],"Use only the 330 tickets available for allocation.",
  "Each of the eleven parts represents 330 ÷ 11 = 30 tickets.",
  "The schools receive 150 and 180 tickets.","ordered");
ask("An exchange of tickets","Two schools have 150 and 180 tickets. The first gives 15 tickets to the second. Give the new ratio first to second in lowest whole numbers.",
  "wrParts",[135,195,0],[9,13],"The total stays fixed. One count falls and the other rises.",
  "The new counts are 135 and 195, which still sum to 330.",
  "Divide both by 15 to obtain 9 : 13.","ordered");
ask("Combine ratios","Three clubs A, B and C split 270 badges. A : B = 2 : 3 and B : C = 6 : 5. Give all three shares in the order A, B, C.",
  "wrShare",[270,4,6,5,0],[72,108,90],"Make the B term agree in both pairs.",
  "Double 2 : 3 to get 4 : 6. The combined ratio is 4 : 6 : 5.",
  "Each part is 270 ÷ 15 = 18, giving 72, 108 and 90.","ordered");
ask("A revised team","A group has 32 adults and 48 children. Eight adults leave and twelve children join. Compare adults to the whole group afterwards, in simplest integer terms.",
  "wrParts",[24,60,0],[2,7],"Find both new counts, then add for the whole.",
  "There are 24 adults and 60 children. The group size is 84.",
  "Reduce 24 : 84 by dividing by 12 to obtain 2 : 7.","ordered");

section("Extended · a train between platforms",speed,8,[32,34,36,37],"Use a speed graph for a train that accelerates uniformly from rest to 24 m/s in 30 s, travels at 24 m/s for 75 s, then brakes uniformly to rest in 20 s.",
  ["Measure a stage","An increase from 0 to 15 m/s over 10 s has gradient 1.5 m/s² and triangular area 75 m. These quantities use different units."]);
ask("Plot the end of cruising","A train reaches 24 m/s from rest in 30 s, then holds this speed for 75 s. Give the point at the end of the cruise, time in seconds then speed in m/s.",
  "kgStages",[24,30,75,20,0],[105,24],"Plot elapsed time from the beginning of the journey.",
  "The time coordinate is 30 + 75 = 105 s.",
  "The speed is still 24 m/s. Plot (105, 24).","ordered");
ask("Train gradients","A train rises uniformly from rest to 24 m/s in 30 s and eventually drops uniformly to rest in 20 s. Give the two signed accelerations in m/s².",
  "kgStages",[24,30,75,20,0],[0.8,-1.2],"Use final speed minus initial speed on each stage.",
  "The first gradient is 24 ÷ 30 = 0.8 m/s².",
  "The final gradient is −24 ÷ 20 = −1.2 m/s².","ordered");
ask("The two triangles","A train accelerates uniformly to 24 m/s in 30 s and later brakes uniformly to rest in 20 s. Give the distances in metres while accelerating and braking.",
  "kgStages",[24,30,75,20,0],[360,240],"Use half the base times the height for each area.",
  "The first triangle represents 30 × 24 ÷ 2 = 360 m.",
  "The second represents 20 × 24 ÷ 2 = 240 m.","ordered");
ask("The long rectangle","The acceleration and braking distances are 360 m and 240 m. A train cruises at 24 m/s for 75 seconds between these stages. Give the cruising distance and the total in metres.",
  "kgStages",[24,30,75,20,1],[1800,2400],"Find the rectangular area then add the two remaining distances.",
  "Cruising accounts for 75 × 24 = 1800 m.",
  "The full distance is 360 + 1800 + 240 = 2400 m.","ordered");
ask("Between stations","A train travels 2400 m over speed graph stages lasting 30, 75 and 20 seconds. Give the total time in seconds and average speed in m/s.",
  "kgStages",[24,30,75,20,1],[125,19.2],"The horizontal axis measures the whole duration.",
  "Add 30 + 75 + 20 for 125 s.",
  "The average is 2400 ÷ 125 = 19.2 m/s.","ordered");
ask("Adjust the timetable","An extra 15 seconds at 24 m/s is added to a train trip of 2400 m in 125 seconds. All other stages stay the same. Give the new distance in metres and the new average speed in m/s to one decimal place.",
  "kgStages",[24,30,90,20,0],[2760,19.7],"Only the rectangle gets wider.",
  "The extra 15 × 24 = 360 m gives 2760 m.",
  "The new average is 2760 ÷ 140, which rounds to 19.7 m/s.","ordered");
ask("Compare stage times","Two parts of a train journey last 30 s and 75 s. Give the ratio of these durations, first to second, in simplest whole numbers.",
  "kgStages",[24,30,75,20,0],[2,5],"Compare time widths, without using speeds or areas.",
  "The durations give 30 : 75.",
  "Divide by 15 to get 2 : 5.","ordered");

section("Combine scale and variation",inverse,5,[39,40],"For a plan, convert both side lengths into the real unit first. For inverse variation, identify the power in the denominator before calculating a constant.",
  ["Check the power","For ~y=k/x^3~ with (2, 15), the value of k is 120. The point (4, 1.875) gives the same product ~yx^3~."]);
ask("An outdoor stage","At scale 1 : 150 a stage floor is shown as a rectangle 80 mm by 60 mm. Give the actual width corresponding to 80 mm in metres and the floor area in square metres.",
  "sdRoom",[80,60,150,1],[12,108],"Compute both actual lengths from the scale.",
  "The real sides measure 12 m and 9 m.",
  "Multiplying yields 108 square metres.","ordered");
ask("Extended · an inverse law","A sensor reading y varies inversely as the square of x. It reads 32 when x is 3. Find the constant and the reading when x is 8.",
  "varFind",[7,3,32,8,0],[288,4.5],"Multiply the reading by the square of the input.",
  "The constant is ~32\\times9=288~.",
  "The model is ~y=288/x^2~, giving ~288/64=4.5~.","ordered");

section("Extended · compare speed graphs",speed,4,[41,42,43],"Two different speed profiles can cover the same distance. Compare areas first and gradients separately.",
  ["Different slopes","A steady speed of 8 m/s for 5 s covers 40 m. A uniform rise from 0 to 16 m/s over the same time also covers 40 m, but the gradients are different."]);
ask("Two equal areas","Over 12 seconds, car A travels at 15 m/s. Car B increases speed uniformly from 6 to 24 m/s. Which comparisons are correct?",
  "kgSpeed",[6,24,12,0,1],"Both travel 180 m|B has the greater final speed","Compare a rectangle with a trapezium of the same width.",
  "Car A covers 12 × 15 = 180 m. Car B covers 12 × (6 + 24) ÷ 2 = 180 m.",
  "The final speeds are 15 and 24 m/s. The distances match even though the accelerations differ.",
  ["Both travel 180 m","A has the larger acceleration","B has the greater final speed","B travels 288 m"]);
ask("At the halfway time","Car B increases speed uniformly from 6 to 24 m/s in 12 seconds. Give its speed in m/s after 6 seconds and the distance covered up to that time in metres.",
  "kgLink",[6,24,12,0,50],[15,63],"Use the mean of the two given speeds to read the halfway speed.",
  "After 6 seconds the speed is 15 m/s.",
  "The first half covers (6 + 15) × 6 ÷ 2 = 63 m.","ordered");
ask("Two vehicles line up","Car A travels at 15 m/s for 12 s. Car B rises uniformly from 6 to 24 m/s over those 12 s. They start level and move in the same direction. Give A’s lead at 6 s and the separation at 12 s, in metres.",
  "kgLink",[6,24,12,0,50],[27,0],"Compare areas up to each time, not just the speeds at those instants.",
  "At 6 s the distances are 90 m and 63 m, so A leads by 27 m.",
  "At 12 s both have travelled 180 m. The separation is zero.","ordered");

section("Independent check",share,5,[44,45,46],"Check a share, a scale and a time-weighted average.");
ask("Exit · three events","A fund of $540 goes to three events in ratio 2 : 3 : 5. Give the amounts in dollars in the stated order.",
  "wrShare",[540,2,3,5,0],[108,162,270],"Work out one tenth of the fund.",
  "The ratio terms sum to 10, so one part is $54.",
  "The shares are $108, $162 and $270. They add to $540.","ordered");
ask("Exit · walking map","A 1 : 12 000 map shows a walk as 65 mm. Give the real distance in metres and the minutes needed at 60 m per minute.",
  "sdRuler",[0,65,12000,0],[780,13],"Convert the measured map length before using the rate.",
  "The distance is 65 × 12 000 ÷ 1000 = 780 m.",
  "At 60 m per minute this takes 780 ÷ 60 = 13 minutes.","ordered");
ask("Exit · two bus stages","A bus covers 18 km in 24 minutes, waits for 6 minutes, then covers 22 km in 30 minutes. Give the full average in km/h and the minutes spent moving.",
  "rateJourney",[18,24,6,22,30],[40,54],"The average includes all elapsed minutes.",
  "The total distance is 40 km in 60 minutes. The average is 40 km/h.",
  "The two moving stages take 24 + 30 = 54 minutes.","ordered");

export const ratioReviewDeck=assemble(course[121],groups,cards,{model:"kgStages",seed:[24,30,75,20,0]},{
  hook:"Two cars finish level with different speeds. Can you prove when the slower starter was farthest behind?",
  objective:"Choose a ratio, rate, scale, variation law or graph method and connect the calculation to the units in the problem.",
  success:"I can defend the denominator I chose, check a share by recombining it and explain what the gradient or area means.",
  codes:"C1.11 / E1.11 · C1.12 / E1.12 · C4.3 / E4.3 · C2.9 / E2.9 · E2.8 · E2.9",
  homework:"Design a three-stage speed graph and a constant-speed journey with the same duration and distance. For Core, use a table of journey times and compare averages. For Extended, justify equal distances by areas and explain when the gap is greatest.",
  examples,notes:[
    ["Core route","Use Q1–6, Q8–11, Q13–18, Q20, Q23–31, Q38–39 and Q44–46. Read the scales before deciding what to calculate."],
    ["Ratios","For a total, divide by the sum of the parts. For a known gap, use the difference. Label a change original to new."],
    ["Rates","Divide total distance by total time. Keep stops when the question asks for the full average."],
    ["Scale","For a plan at 1 : n, multiply a drawing length by n in matching units. Convert both dimensions before finding area."],
    ["Extended · variation","For ~y=kx^n~ use ~k=y/x^n~. For ~y=k/x^n~ use ~k=yx^n~. Check with the known input."],
    ["Extended · motion","Use speed–time gradient for acceleration and area for distance. For cars travelling in the same direction, the gap grows while the leading car is faster and begins to shrink when the other car becomes faster."]
  ]
});
