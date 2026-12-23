import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const speed="rates-speed-units",average="rates-average-journeys",pump="rates-flow-fuel",
  compound="rates-compound-measures",pay="rates-pay-exchange",time="time-elapsed";
section("Start at one unit",compound,4,[1,2],"A rate compares quantities in different units. Divide by the number of units in the denominator. State what the result measures.",
  ["How fast does a machine pack?","A machine packs 108 items in 9 minutes. Its steady rate is 12 items per minute. At that rate 15 minutes gives 180 items."]);
ask("Tickets at a gate","A scanner checks 84 tickets in 7 minutes at a steady rate. Find the tickets per minute and the number it can check in 18 minutes.",
  "wrDouble",[1,12,7],[12,216],"Use one minute as the top step.",
  "The scanner checks 84 ÷ 7 = 12 tickets per minute.",
  "In 18 minutes it checks 12 × 18 = 216 tickets.","ordered");
ask("Material per metre","A 6 m length of cable has mass 4.5 kg. With constant mass per metre, find the mass of one metre in kg and the length in metres of cable weighing 15 kg.",
  "wrDouble",[1,0.75,6],[0.75,20],"For the second part divide by the mass per metre.",
  "Each metre has mass 4.5 ÷ 6 = 0.75 kg.",
  "A mass of 15 kg corresponds to 15 ÷ 0.75 = 20 m.","ordered");

section("Choose distance, speed or time",speed,10,[3,4,5,7,8],"At constant speed, distance equals speed times time. When speed is in km/h, convert time to hours before multiplying. Divide distance by time for average speed.",
  ["A 45-minute trip","At 64 km/h, 45 minutes is ~45/60=0.75~ hours, giving 48 km. To check, divide 48 by 64 and convert back to 45 minutes."]);
ask("On an open road","A van travels at 72 km/h for 35 minutes. Give the distance travelled in 5 minutes and in 35 minutes, in km.",
  "rateTriangle",[1,72,35,0],[6,42],"Use a twelfth of an hour for five minutes.",
  "In five minutes the van covers 72 ÷ 12 = 6 km.",
  "Seven such intervals give 7 × 6 = 42 km.","ordered");
ask("A river crossing","A boat travels 18 km in 45 minutes. Give the time in hours and the average speed in km/h.",
  "rateTriangle",[2,18,45,0],[0.75,24],"Divide the number of minutes by 60.",
  "The time is 45 ÷ 60 = 0.75 hours.",
  "The speed is 18 ÷ 0.75 = 24 km/h.","ordered");
ask("A cycle ride","A cyclist covers 28 km at a steady 16 km/h. Give the duration in hours as a decimal and then in minutes.",
  "rateTriangle",[3,28,16,0],[1.75,105],"Divide distance by speed to get hours.",
  "The duration is 28 ÷ 16 = 1.75 h.",
  "Multiply by 60 for 105 minutes.","ordered");
ask("Speed limit on a track","A test car runs at 96 km/h. Find the time in minutes for 40 km and the distance in km covered in the next 15 minutes at the same speed.",
  "rateTriangle",[3,40,96,0],[25,24],"The two requests use different forms of the same equation.",
  "The first time is 40 ÷ 96 × 60 = 25 minutes.",
  "In the next quarter-hour it covers 96 ÷ 4 = 24 km.","ordered");
ask("Same route, different speeds","Two vehicles each cover 90 km. Their constant speeds are 60 and 75 km/h. Give the travel times in minutes in the same order.",
  "rateTriangle",[3,90,60,0],[90,72],"Change only the speed for the second trip.",
  "At 60 km/h the trip takes 90 ÷ 60 × 60 = 90 minutes.",
  "At 75 km/h it takes 90 ÷ 75 × 60 = 72 minutes.","ordered");
ask("Divide a long trip","A train moves at 84 km/h for 2 hours 20 minutes. Give the distance in km for the final 20 minutes and for the whole trip.",
  "rateTriangle",[1,84,140,0],[28,196],"Twenty minutes is one third of an hour.",
  "The final 20 minutes contribute 84 ÷ 3 = 28 km.",
  "The first two hours contribute 168 km, giving 196 km in total.","ordered");

section("Flow and fuel",pump,8,[9,11,12,14],"Multiply a flow by elapsed time to obtain the amount transferred. If two flows oppose each other, use a consistent sign for each. Check whether fuel is quoted per km or per 100 km.",
  ["Two taps","An inlet adds 15 litres per minute and an outlet removes 6. The net gain is 9 litres per minute. Over 8 minutes the amount increases by 72 litres."]);
ask("Fill a garden tank","A tap delivers 54 litres in 6 minutes. Give its rate in litres per minute and the amount delivered in 25 minutes at that rate.",
  "wrDouble",[1,9,6],[9,225],"First find a one-minute step.",
  "The rate is 54 ÷ 6 = 9 litres per minute.",
  "The volume supplied in 25 minutes is 25 × 9 = 225 litres.","ordered");
ask("Water already present","A container initially holds 75 litres. At 12.5 litres per minute, find how many litres are added in 14 minutes and the final volume in litres.",
  "rateFlow",[12.5,0,14,75],[175,250],"Keep the initial volume separate from the change.",
  "The increase is 12.5 × 14 = 175 litres.",
  "The final amount is 75 + 175 = 250 litres.","ordered");
ask("Fill with a leak","A tank holds 32 litres. An inlet supplies 18 litres per minute while 5 litres per minute leak out. Find the net gain per minute in litres and the amount after 16 minutes in litres.",
  "rateFlow",[18,5,16,32],[13,240],"Subtract the leak rate before multiplying by time.",
  "The gain is 18 − 5 = 13 litres per minute.",
  "The final volume is 32 + 13 × 16 = 240 litres.","ordered");
ask("Drain safely","There are 180 litres initially. An inlet adds 4 litres per minute and an outlet can remove 16 litres per minute while water remains. Find the minutes until empty and the volume after 20 minutes in litres.",
  "rateFlow",[4,16,20,180],[15,0],"A volume cannot be negative. The outlet can remove the incoming water once the tank is empty.",
  "The loss rate is 12 litres per minute. Emptying takes 180 ÷ 12 = 15 minutes.",
  "The outlet can keep up with the inlet. At 20 minutes the volume remains zero.","ordered");
ask("Fuel per litre","A van travels 252 km on 18 litres. At the same consumption rate, give the kilometres per litre and the fuel in litres needed for 350 km.",
  "wrDouble",[1,14,18],[14,25],"Use distance per litre, then divide the new distance by that rate.",
  "The van travels 252 ÷ 18 = 14 km per litre.",
  "A 350 km journey needs 350 ÷ 14 = 25 litres.","ordered");
ask("Consumption per hundred","A car uses 6.5 litres per 100 km. Give the litres needed for 300 km, then the distance in km possible with 26 litres.",
  "wrDouble",[100,6.5,3],[19.5,400],"Each block of 100 km costs 6.5 litres.",
  "Three blocks require 3 × 6.5 = 19.5 litres.",
  "26 litres gives 26 ÷ 6.5 = 4 blocks, or 400 km.","ordered");

section("Rates beyond travel",compound,5,[15,16,17],"The word per identifies the denominator. Density is mass per unit volume. Population density counts people per unit area.",
  ["A density check","A 20 ml liquid sample has mass 26 g. Its density is 1.3 g/ml. With the same liquid, 60 ml has mass 78 g."]);
ask("Mass of a liquid","A 40 ml sample has mass 34 g. Give its density in g/ml and the mass of 120 ml of the same liquid in grams.",
  "wrDouble",[20,17,2],[0.85,102],"Use the ratio of mass to volume.",
  "The density is 34 ÷ 40 = 0.85 g/ml.",
  "Multiply by 120 to obtain 102 g.","ordered");
ask("People per square kilometre","A district of 18 square kilometres has 2700 residents. Give the population density and the number of residents in a 12 square kilometre district at the same density.",
  "wrDouble",[1,150,18],[150,1800],"The density is measured in people per square kilometre.",
  "There are 2700 ÷ 18 = 150 people per square kilometre.",
  "At this density 12 square kilometres has 150 × 12 = 1800 residents.","ordered");
ask("Data transfer","A device sends 96 MB in 12 seconds at a constant rate. Find its rate in MB per second and the time in seconds to send 260 MB.",
  "wrDouble",[1,8,12],[8,32.5],"Use time in seconds throughout.",
  "The device sends 96 ÷ 12 = 8 MB per second.",
  "The new transfer takes 260 ÷ 8 = 32.5 seconds.","ordered");

section("Pay and exchange",pay,4,[18,19],"Decide what one unit buys or earns. State the direction of an exchange before multiplying or dividing.",
  ["A fixed exchange","If one token buys 3.5 credits, 8 tokens buy 28 credits. To recover the number of tokens from the credits, divide by 3.5."]);
ask("Hourly pay","A guide earns $105 for 7 hours at a fixed hourly rate. Give the hourly rate in dollars and the earnings for 9.5 hours in dollars.",
  "wrDouble",[0.5,7.5,14],[15,142.5],"One step on the model represents half an hour.",
  "The rate is 105 ÷ 7 = 15 dollars per hour.",
  "For 9.5 hours the guide earns 9.5 × 15 = $142.50.","ordered");
ask("Travel tokens","At a fixed exchange rate, 8 travel tokens buy 30 credits. Give the credits per token and the number of tokens needed for 90 credits.",
  "wrDouble",[1,3.75,8],[3.75,24],"Use credits divided by tokens, then reverse the operation.",
  "Each token buys 30 ÷ 8 = 3.75 credits.",
  "To obtain 90 credits exchange 90 ÷ 3.75 = 24 tokens.","ordered");

section("Convert speed units",speed,4,[20,21],"For km/h to m/s multiply by 1000 and divide by 3600. This is division by 3.6. In the other direction multiply by 3.6.",
  ["Cross a line","At 36 km/h the speed in m/s is 36 ÷ 3.6 = 10. Passing a point 65 m away takes 65 ÷ 10 = 6.5 seconds."]);
ask("A short sprint","A runner moves at 7.5 m/s for 24 seconds. Give the speed in km/h and the distance in metres.",
  "rateUnits",[7.5,1,24],[27,180],"Convert the speed for the first part. Keep seconds and metres for the second.",
  "The speed is 7.5 × 3.6 = 27 km/h.",
  "The distance is 7.5 × 24 = 180 m.","ordered");
ask("Road markings","A car travelling at 81 km/h passes two markers 12 seconds apart. Find the speed in m/s and the distance between markers in metres.",
  "rateUnits",[81,0,12],[22.5,270],"Use one second as the unit of time.",
  "The speed is 81 ÷ 3.6 = 22.5 m/s.",
  "The markers are 22.5 × 12 = 270 m apart.","ordered");

section("Read the clock",time,6,[22,23,24],"Work out an elapsed duration before using a speed formula. Across midnight, add the time up to midnight and the time after it.",
  ["Evening service","A service from 23:40 to 00:25 the following day takes 20 + 25 = 45 minutes. For a 36 km journey the average speed is 36 ÷ 0.75 = 48 km/h."]);
ask("The morning shuttle","A shuttle departs at 07:48 and arrives at 09:03 the same day after travelling 85 km. Give the duration in minutes and the average speed in km/h.",
  "tmSpan",[7,48,75,0],[75,68],"Count to 08:00, then to 09:03.",
  "The journey takes 12 + 63 = 75 minutes, or 1.25 hours.",
  "The average speed is 85 ÷ 1.25 = 68 km/h.","ordered");
ask("Night train","A train covers 186 km between 22:35 and 01:05 the next day. Give the total minutes and average speed in km/h.",
  "tmSpan",[22,35,150,0],[150,74.4],"Find each side of midnight separately.",
  "There are 85 minutes before midnight and 65 after, totalling 150 minutes or 2.5 hours.",
  "The average speed is 186 ÷ 2.5 = 74.4 km/h.","ordered");
ask("Latest departure","A bus must arrive at 14:10 after covering 108 km at an average of 72 km/h. Give the duration in minutes and the departure as a four-digit 24-hour time without a colon.",
  "tmSpan",[14,10,90,1],[90,1240],"Calculate the duration and work backwards from the arrival.",
  "The journey takes 108 ÷ 72 = 1.5 hours, or 90 minutes.",
  "Subtract 90 minutes from 14:10 to obtain 12:40. Enter 1240.","ordered");

section("Include the whole journey",average,7,[25,26,27],"Use total distance divided by total elapsed time. Stops count towards elapsed time. For a moving average use only the time spent moving.",
  ["A rest on a ride","A 24 km ride takes 90 minutes including a 10-minute stop. The whole-trip average is 16 km/h. The moving average is 24 ÷ (80/60) = 18 km/h."]);
ask("A ferry stop","A ferry travels 15 km in 30 minutes, waits for 15 minutes, then travels 27 km in 45 minutes. Find total elapsed minutes and average speed in km/h including the wait.",
  "rateJourney",[15,30,15,27,45],[90,28],"The wait has zero distance but positive time.",
  "The duration is 30 + 15 + 45 = 90 minutes. The distance is 42 km.",
  "The average is 42 ÷ 1.5 = 28 km/h.","ordered");
ask("Two definitions of average","A cyclist rides 12 km in 30 minutes, rests for 15 minutes and then rides 18 km in 45 minutes. Give the moving average and the whole-trip average in km/h.",
  "rateJourney",[12,30,15,18,45],[24,20],"The numerator is 30 km in both calculations.",
  "Moving time is 75 minutes. The moving average is 30 ÷ 1.25 = 24 km/h.",
  "The entire journey takes 90 minutes, so its average is 30 ÷ 1.5 = 20 km/h.","ordered");
ask("Equal distances, unequal times","An outward trip of 60 km is driven at 40 km/h and the return 60 km at 60 km/h. There is no pause. Give the total minutes and the average speed in km/h.",
  "rateJourney",[60,90,0,60,60],[150,48],"The slower speed applies for longer. Find both times.",
  "The times are 1.5 hours and 1 hour, totalling 150 minutes.",
  "The average speed is 120 ÷ 2.5 = 48 km/h. The simple mean 50 gives the two durations equal weight.","ordered");

section("Test a journey target",average,6,[28,29,30],"When an average is specified, find the total distance or total time required and subtract the known part. Keep a pause in the time budget.",
  ["A target average","To average 50 km/h for 2 hours, the total must be 100 km. If 35 km has been covered in the first hour, the second hour must cover 65 km."]);
ask("Two equal durations","Two legs take 45 minutes each, the first at 40 km/h and the second at 64 km/h. With no pause, give the total distance in km and the average speed in km/h.",
  "rateJourney",[30,45,0,48,45],[78,52],"Each speed applies for 0.75 hours.",
  "The distances are 30 km and 48 km, giving 78 km.",
  "The total time is 1.5 hours. The average is 78 ÷ 1.5 = 52 km/h. The durations are equal here.","ordered");
ask("Reach the target","A two-hour rail journey must average 70 km/h. The train covers 44 km in the first 48 minutes. With no stop, give the distance still required in km and the average speed needed for the remaining time in km/h.",
  "rateJourney",[44,48,0,96,72],[96,80],"Find the total distance and remaining minutes separately.",
  "The distance target is 140 km, so 140 − 44 = 96 km remain.",
  "The remaining 72 minutes are 1.2 hours. The required speed is 96 ÷ 1.2 = 80 km/h.","ordered");
ask("A fixed arrival","From 10:15 to 12:45 a coach covers 144 km. It spends 15 minutes stationary. Give moving time in minutes and average speed during movement in km/h.",
  "rateJourney",[64,60,15,80,75],[135,64],"Subtract the pause for the moving average only.",
  "The elapsed time is 150 minutes, giving 135 minutes or 2.25 hours of motion.",
  "The moving average is 144 ÷ 2.25 = 64 km/h.","ordered");

section("Independent check",average,6,[31,32,33],"Check the signs of the flows, the units of speed and the total time in a journey.");
ask("Exit · opposing flows","A pool starts with 210 litres. Water enters at 14 litres per minute and leaves at 9.5 litres per minute. Give the increase in 20 minutes and the final volume in litres.",
  "rateFlow",[14,9.5,20,210],[90,300],"Use the difference of the rates.",
  "The net rate is 4.5 litres per minute, so the gain is 4.5 × 20 = 90 litres.",
  "Add the initial 210 to obtain 300 litres.","ordered");
ask("Exit · two speed scales","A vehicle travels at 54 km/h for 18 seconds. Give its speed in m/s and its distance in metres.",
  "rateUnits",[54,0,18],[15,270],"Convert kilometres to metres and hours to seconds.",
  "The speed is 54 000 ÷ 3600 = 15 m/s.",
  "The distance is 15 × 18 = 270 m.","ordered");
ask("Exit · the entire service","A tram travels 9 km in 18 minutes, waits for 6 minutes and covers another 15 km in 24 minutes. Give total elapsed minutes and the average speed in km/h over the entire service.",
  "rateJourney",[9,18,6,15,24],[48,30],"Include the wait in elapsed time.",
  "The time is 18 + 6 + 24 = 48 minutes or 0.8 hours.",
  "The tram covers 24 km, giving 24 ÷ 0.8 = 30 km/h.","ordered");

export const ratesDeck=assemble(course[116],groups,cards,{model:"rateJourney",seed:[60,90,0,60,60]},{
  hook:"A driver covers equal distances at 40 and 60 km/h. Why is the return-trip average below 50 km/h?",
  objective:"Use rates in different contexts, convert speed units and calculate average speeds with and without stops.",
  success:"I can choose the correct numerator and denominator, convert elapsed time and explain which average answers the question.",
  codes:"C1.12 / E1.12 · C1.15 / E1.15",
  homework:"Plan a two-leg journey with a 12-minute break. Give each distance and duration. Calculate the moving and whole-trip average speeds. Change the break so the whole-trip average drops by 10% and check your result.",
  examples,notes:[
    ["Unit rate","The unit after per belongs in the denominator. Divide to get a unit rate and multiply to scale it to a new amount."],
    ["Speed","Use ~d=vt~, ~v=d/t~ or ~t=d/v~ with matching units. For km/h use hours. Write 1 hour 15 minutes as 1.25 hours."],
    ["Conversions","One metre per second is 3.6 kilometres per hour. Divide km/h by 3.6 for m/s."],
    ["Flow","Subtract outflow from inflow while water is available. Check whether a tank becomes empty before the interval ends."],
    ["Average","For a whole journey divide total distance by total elapsed time, including rests. A simple mean of two constant speeds works for two equal moving times with no pause."]
  ]
});
