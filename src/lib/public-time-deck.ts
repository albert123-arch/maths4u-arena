import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {TimeModel} from "./public-time-tools";

const {groups,cards,examples,section,ask}=lessonCards<TimeModel|"localTime">();
const clocks="time-clocks",units="time-units",elapsed="time-elapsed",tables="time-timetables";
const speed="rates-speed-units",average="rates-average-journeys",pay="rates-pay-exchange";
const face="tmFace",span="tmSpan",trip="tmTrip",work="tmPay",rail="tmTrain",zone="localTime";

section("Read the hands",clocks,7,[1,3,4],
  "Read the shorter hand for hours and the longer hand for minutes. The hour hand moves between numerals. Use the time of day to choose between the two possible 24-hour readings.",
  ["An evening reading","At 7:40 pm the minute hand points to 8. The hour hand has travelled two thirds of the way from 7 to 8. Adding 12 to the hour gives 19:40."]);
ask("The hour hand moves","In the afternoon the long hand points to 9. The short hand is between 2 and 3, nearer 3. Choose the 24-hour reading.",face,[885,0],"14:45",
  "Read the last hour passed by the short hand.","The long hand shows 9 × 5 = 45 minutes. The hour is still 2.","The time is 2:45 pm, written 14:45.",["02:45","14:45","15:45","14:09"]);
ask("Just after midnight","What is 00:05 on a 12-hour clock?",face,[5,0],"12:05 am",
  "The first hour of the day starts at midnight.","00:00 is midnight. Five minutes later is still before noon.","Write 12:05 am.",["12:05 pm","1:05 am","12:05 am","5:00 am"]);
ask("Crossing noon","A bell rings five minutes after 11:57 am. Choose its 24-hour time.",face,[717,0],"12:02",
  "Advance the hands through 12.","Three minutes reach noon. Two minutes remain.","Noon is 12:00, so the bell rings at 12:02.",["00:02","11:62","12:02","13:02"]);
ask("Two identical faces","The hands show twenty past six. Select both possible readings on a 24-hour clock.",face,[380,0],"06:20|18:20",
  "The clock face repeats after twelve hours.","Twenty past six is 06:20 in the morning.","The evening reading is 18:20. The hand positions are the same.",["06:20","06:40","18:20","20:06"]);

section("Exchange sixty at a time",units,6,[5,7,8],
  "Time uses groups of sixty. To convert a decimal part of an hour into minutes, multiply it by 60. A decimal fraction of a minute converts to seconds in the same way.",
  ["A practice session","A session of 1.35 h lasts 1 h and 0.35 × 60 = 21 min. It ends at 10:21 if it starts at 09:00."]);
ask("Convert a decimal duration","A workshop lasts 2.4 hours. Give the number of whole hours followed by the remaining minutes.",span,[9,0,144,0],[2,24],
  "Convert only the 0.4 hour part.","The duration contains two complete hours.","The rest is 0.4 × 60 = 24 minutes.","ordered");
ask("Minutes into hours","Express a journey time of 2 h 45 min in hours as a decimal.",span,[8,0,165,0],2.75,
  "Use the fraction of an hour represented by 45 minutes.","The fraction is 45/60 = 0.75.","Add the two hours to get 2.75 hours.");
ask("Two exchanges","A laboratory timer shows 1 h 8 min 35 s. How many seconds have passed?",span,[0,0,68,0],4115,
  "Convert the hours and minutes before including the final seconds.","The 68 full minutes contribute 68 × 60 = 4080 seconds.","Adding the remaining 35 seconds gives 4115.");
ask("A longer event","A festival runs for 2 days 7 h 15 min without interruption. Give its duration in minutes.",span,[0,0,435,0],3315,
  "Include both full days before the final part shown in the lab.","Two full days contain 48 × 60 = 2880 minutes. The remaining 7 h 15 min gives 435 minutes.","The total is 2880 + 435 = 3315 minutes.");

section("Keep the date with the time",elapsed,7,[9,10,12],
  "To pass midnight, split the interval at 00:00. For a missing start count backwards from the finish. Where separate boxes are given, enter hour then minute as numbers.",
  ["A night shift","From 21:52 to 01:08 the next day, allow 2 h 8 min to midnight and another 1 h 8 min after it. The shift lasts 3 h 16 min."]);
ask("A late screening","A film starts at 22:48 and ends at 00:31 next day. Find its duration in minutes.",span,[22,48,100,0],103,
  "Calculate the time to midnight, then add the second part. Adjust the trial duration.","The first interval is 1 h 12 min, which is 72 minutes.","The total is 72 + 31 = 103 minutes.");
ask("Arrival tomorrow","A coach leaves at 23:36 and travels for 2 h 49 min. Give the next day’s arrival hour on the 24-hour clock, then the minutes.",span,[23,36,169,0],[2,25],
  "Subtract the time needed to reach midnight.","There are 24 minutes until midnight. Subtract 24 from 169 to leave 145 minutes.","The coach arrives at 02:25, so enter 2 then 25.","ordered");
ask("Work back a day","An overnight recording ends at 01:18 on Friday after 3 h 40 min. When did it start?",span,[1,18,220,1],"Thursday 21:38",
  "Return to the start of Friday first.","Move back 78 minutes to midnight. Another 142 minutes remain to subtract.","Two hours 22 minutes before midnight is 21:38 on Thursday.",["Friday 21:38","Thursday 21:38","Thursday 22:38","Friday 04:58"]);
ask("A leap-year broadcast","A broadcast starts at 23:55 on 28 February in a leap year and ends at 00:17 on 1 March. How many minutes does it last? The lab shows the two short parts around midnight.",span,[23,55,22,0],1462,
  "Which complete calendar day lies between those dates?","There are five minutes before the start of 29 February. That full day adds 24 × 60 = 1440 minutes.","Add seventeen minutes on 1 March to give 5 + 1440 + 17 = 1462 minutes.");

section("Count the right minutes",speed,8,[13,15,16],
  "Convert minutes to hours before calculating a speed in km/h. The average speed for a whole journey uses total distance and all elapsed time, including stops.",
  ["One pause","A 96 km journey includes 1 h 20 min moving and 10 min stationary. The overall time is 1.5 h, giving 64 km/h. The moving average is 96 ÷ (80/60) = 72 km/h."]);
ask("Driving time","A van travels 154 km in 2 h 12 min without a stop. Calculate its average speed in km/h.",trip,[154,132,0],70,
  "Convert the 12 minutes to a fraction of an hour.","The time is 2 + 12/60 = 2.2 hours.","The average speed is 154 ÷ 2.2 = 70 km/h.");
ask("How long on the road?","A runner covers 15 km at an average speed of 12 km/h. Find the running time in minutes.",trip,[15,60,0],75,
  "Use time = distance ÷ speed. Test the trial moving time.","The time is 15 ÷ 12 = 1.25 h.","Multiplying by 60 gives 75 minutes.");
ask("Include the stop","A 150 km journey takes 2 h 5 min of driving and a 25 min break. Find the average speed when moving, then the overall average speed, in km/h.",trip,[150,125,25],[72,60],
  "The distance is the same for both calculations.","The moving speed is 150 ÷ (125/60) = 72 km/h.","The whole journey takes 150 minutes. The average is 150 ÷ 2.5 = 60 km/h.","ordered");
ask("Two different speeds","A coach travels 60 km at 40 km/h and a further 60 km at 60 km/h. There is no break. Find the overall average speed in km/h.",trip,[120,120,0],48,
  "Find the time for each part separately. Replace the trial time with the total.","The times are 60 ÷ 40 = 1.5 h and 60 ÷ 60 = 1 h.","The average speed is 120 ÷ 2.5 = 48 km/h. The two speeds apply for different lengths of time.");

section("From a time sheet to pay",pay,6,[17,19],
  "Start with the time on site. Remove only unpaid breaks. Convert the paid minutes to hours exactly, then multiply by the rate. Round the final amount to cents if needed.",
  ["Record a shift","From 08:15 to 15:45 is 450 minutes. After an unpaid half-hour, 420 minutes remain. At $14 per hour the pay is 7 × 14 = $98."]);
ask("Paid minutes","A worker is on site from 08:35 to 16:50. A 45 min lunch break is unpaid. How many minutes are paid?",work,[8,35,495,45,14],450,
  "Find the total attendance before deducting lunch.","From 08:35 to 16:50 is 8 h 15 min, or 495 minutes.","Subtract 45 to obtain 450 paid minutes.");
ask("The wage for a shift","A worker earns $17 per hour from 08:35 to 16:50 with 45 minutes unpaid. Calculate the pay in dollars.",work,[8,35,495,45,17],127.5,
  "Convert 7 h 30 min to a decimal number of hours.","Subtracting lunch from 495 minutes gives 450 minutes. Divide by 60 to get 7.5 h.","The pay is 17 × 7.5 = $127.50.");
ask("Round at the end","A shift runs from 14:10 to 19:47. An unpaid break lasts 20 min. The wage is $13 per hour. Give the pay in dollars correct to the nearest cent.",work,[14,10,337,20,13],"68.68",
  "Use all the paid minutes before rounding.","The shift is 337 minutes. Pay applies to 317 minutes, so the wage is 317 × 13 ÷ 60 dollars.","This is $68.6833… which rounds to $68.68.","precision");
ask("An overnight job","A job begins at 21:45 and finishes at 03:10 next day. The rate is $18 per hour. One 15-minute break is unpaid. How much is earned in dollars?",work,[21,45,325,15,18],93,
  "Split the interval at midnight.","Before midnight there are 135 minutes, then 190 minutes. After deducting 15 there are 310 paid minutes.","The pay is 310 × 18 ÷ 60 = $93.");

const buses="From the park to the station the bus times are B1 07:10–07:32, B2 07:28–07:53, B3 07:50–08:12 and B4 08:05–08:26. ";
const trains="Station to museum trains run T1 07:40–08:06, T2 08:00–08:27, T3 08:20–08:47 and T4 08:40–09:03. ";
section("Make a connection",tables,7,[21,23,26],
  "Follow one service along a row. The transfer starts when the bus arrives. In this model a passenger ready at the departure minute can board. Count any spare time after the walk.",
  ["The last possible minute","A bus arrives at 09:17. The platform walk takes 8 minutes. A train at 09:25 can be caught with no spare time. A train at 09:24 leaves one minute too early."]);
ask("Read one service",buses+"How many minutes does B2 take?",rail,[2,2,6,0],25,
  "Use both times on the B2 row.","The bus leaves at 07:28 and arrives at 07:53.","The difference is 53 − 28 = 25 minutes.");
ask("Find a gap",trains+"How many minutes after T1 does T3 leave the station?",rail,[1,3,6,0],40,
  "Compare departure times on the same side of the timetable.","T1 leaves at 07:40. T3 leaves at 08:20.","Twenty minutes to 08:00 and twenty more give 40 minutes.");
ask("Time left on the platform","B2 arrives at 07:53. The walk to the platform takes 6 minutes. How many minutes are left before T2 departs at 08:00?",rail,[2,2,6,0],1,
  "Add the walk before comparing the two times.","The passenger is ready at 07:59.","There is one minute before 08:00.");
ask("A borderline connection","B3 arrives at 08:12. The walk takes 8 minutes. "+trains+"If arrival at departure time is allowed, which is the earliest train the passenger can catch?",rail,[3,2,8,0],"T3",
  "Work out when the passenger is ready.","The platform is reached at 08:20, after T1 and T2.","T3 leaves at exactly 08:20. T4 would be later.",["T1","T2","T3","T4"]);
ask("Full journey","A pupil takes B1 at 07:10, reaches the station at 07:32 and catches T1 at 07:40. The train reaches the museum at 08:06. How many minutes pass from the first departure to the final arrival?",rail,[1,1,6,0],56,
  "Include the full transfer interval.","From 07:10 to 08:00 is 50 minutes.","The last 6 minutes bring the total to 56, including the 8-minute transfer.");
ask("Catch the next train","B2 should arrive at 07:53 but is 4 minutes late. The walk to the platform takes 6 minutes. "+trains+"Which is the earliest feasible train?",rail,[2,2,6,4],"T3",
  "Apply the delay to the arrival only.","B2 reaches the station at 07:57. The walk ends at 08:03.","T2 has gone. T3 at 08:20 is the next departure.",["T1","T2","T3","T4"]);

section("Plan against a deadline",tables,7,[27,29,31],
  "Work back from the latest acceptable arrival to the train departure. Allow the platform walk and any delay. Test the next bus to prove that your choice really is the latest.",
  ["An appointment at 10:00","A final walk of 12 minutes means the train must arrive by 09:48. A train arriving at 09:50 is too late even though it reaches the station before the appointment."]);
ask("Last bus for a workshop",buses+"T2 leaves at 08:00 and T3 at 08:20. Only T2 or earlier reaches a workshop on time. Allow 6 minutes to walk. Which is the latest suitable bus?",rail,[3,2,6,0],"B2",
  "Deduct the walk from 08:00.","The bus must arrive by 07:54. B2 arrives at 07:53.","B3 arrives at 08:12 and fails. B2 is the latest possible choice.",["B1","B2","B3","B4"]);
ask("Keep a safety margin",buses+"To catch T2 at 08:00, a traveller needs a 6 min walk and at least 3 min spare. Which is the latest suitable bus?",rail,[2,2,6,0],"B1",
  "Combine the two time requirements.","The traveller needs nine minutes from bus arrival to departure. The latest suitable arrival is 07:51.","B2 reaches the station at 07:53. B1 at 07:32 is the only feasible bus.",["B1","B2","B3","None"]);
ask("Maximum delay","B3 should arrive at 08:12. T3 leaves at 08:20. The platform walk takes 5 minutes. What is the largest delay in whole minutes that still allows boarding exactly at departure or earlier?",rail,[3,3,5,0],3,
  "Start with the full time gap.","The scheduled gap is eight minutes. The walk uses five.","Three minutes of delay give a platform arrival of 08:20. Four minutes would be too much.");
ask("A museum opening","A museum activity starts at 08:55. It takes 9 minutes to walk from the museum station. "+trains+"Which is the latest suitable train?",rail,[2,3,6,0],"T2",
  "Calculate the last possible station arrival.","The train must arrive by 08:46. T3 at 08:47 would leave the visitor one minute late.","T2 reaches the station at 08:27 and is the latest that works.",["T1","T2","T3","T4"]);
ask("Change two services","B4 leaves the park at 08:05 and reaches the station at 08:26. Walking takes 10 minutes. T4 leaves at 08:40 and arrives at 09:03. Give the spare minutes after walking and the total journey time in minutes.",rail,[4,4,10,0],[4,58],
  "Use the departure from the park for the whole journey.","Ready at 08:36, the passenger has four spare minutes.","From 08:05 to 09:03 the whole journey takes 58 minutes.","ordered");
ask("No connection left","B4 should arrive at 08:26. It is delayed 12 minutes. The walk takes 5 minutes and T4 at 08:40 is the last departure. By how many minutes is the train missed?",rail,[4,4,5,12],3,
  "Apply each addition to the bus arrival time.","The bus arrives at 08:38 and the passenger is ready at 08:43.","The last train left three minutes earlier.");

section("Different clocks, one instant",clocks,6,[33,35,37],
  "Use the fixed UTC offsets stated in each question. Subtract the source offset to reach UTC, then add the destination offset. Carry any change of day through the calculation.",
  ["An online meeting","It is 19:10 on Monday at UTC+2. The time at UTC+6 is four hours later, 23:10 on Monday. A meeting two hours later starts at 01:10 on Tuesday in the second location."]);
ask("An early call","At 07:25 in a town using UTC+5, what time is it in another using UTC+2? Give hour then minute on the 24-hour clock.",zone,[7,25,5,2],[4,25],
  "Find the difference between the offsets.","The destination is 2 − 5 = −3 hours relative to the source.","Move back three hours from 07:25 to 04:25.","ordered");
ask("Two sides of midnight","A webcast begins on Monday at 22:40 in UTC+1. When does it start for someone in UTC+5?",zone,[22,40,1,5],"Tuesday 02:40",
  "The second clock is four hours ahead.","From 22:40 to midnight takes 1 h 20 min.","Adding the remaining 2 h 40 min gives 02:40 on Tuesday.",["Monday 18:40","Monday 02:40","Tuesday 02:40","Tuesday 03:40"]);
ask("A half-hour offset","At 18:50 in UTC+5:30, what time is it in UTC+2? Give hour then minute.",zone,[18,50,5.5,2],[15,20],
  "The offset +5:30 means five and a half hours.","Subtract 5 h 30 min to get 13:20 UTC.","Add two hours for 15:20 at the destination.","ordered");
ask("The flight duration","A plane leaves at 09:20 in UTC+2 and arrives at 16:05 in UTC+5 on the same date. Find its flight time in minutes.",zone,[9,20,2,5],225,
  "Convert departure to the arrival clock before subtracting.","At take-off the destination clock reads 12:20.","The time from 12:20 to 16:05 is 3 h 45 min, or 225 minutes.");
ask("Return to the previous date","A class meets at 01:10 on Thursday in UTC+3. Choose the simultaneous time in UTC−2.",zone,[1,10,3,-2],"Wednesday 20:10",
  "Subtract the two signed offsets in the correct order.","The clock change is −2 − 3 = −5 hours.","Going back five hours from Thursday 01:10 gives Wednesday 20:10.",["Wednesday 20:10","Wednesday 22:10","Thursday 06:10","Thursday 20:10"]);

section("Exit · make the decision",average,6,[38,39,40],
  "State whether the interval counts a stop, a transfer or a day change. Check that the units match the requested answer.");
ask("Exit · overnight timing","A machine starts at 23:17 and runs until 02:06 the next day. Give its running time in minutes.",span,[23,17,150,0],169,
  "Count to midnight first.","There are 43 minutes to midnight and 126 minutes after it.","The total time is 43 + 126 = 169 minutes.");
ask("Exit · a stop included","A journey covers 98 km in 1 h 30 min of driving plus 15 minutes stopped. Find the overall average speed in km/h.",trip,[98,90,15],56,
  "Use the total elapsed time.","The whole journey takes 105 minutes or 1.75 hours.","The speed is 98 ÷ 1.75 = 56 km/h.");
ask("Exit · the latest connection",buses+"You need T3 at 08:20. Each bus is 2 minutes late and the walk takes 7 minutes. Which is the latest bus that works?",rail,[3,3,7,2],"B2",
  "Work back nine minutes from the train departure.","The scheduled bus arrival must be no later than 08:11. B3 at 08:12 misses by one minute.","B2 at 07:53 works, so it is the latest feasible bus.",["B1","B2","B3","B4"]);

export const timeDeck=assemble(course[69],groups,cards,{model:face,seed:[717,0]},{
  hook:"A bus reaches the station before the train leaves. Is that enough to be sure of catching it?",
  objective:"Read clocks, calculate durations and use time, rates and timetable constraints to justify a decision.",
  success:"I can keep track of dates, convert minutes into fractions of an hour and test a connection including delays and walking time.",
  codes:"C1.15 / E1.15 · C1.12 / E1.12 · C1.16 / E1.16",
  homework:"Design two morning buses and two connecting trains. Set a walking time and an arrival deadline. Calculate the latest possible departure and explain how a five-minute delay changes the plan.",
  examples,
  notes:[
    ["Clocks","00:00 is midnight and 12:00 is noon. The hour hand advances gradually. The minute hand travels 6° each minute."],
    ["Units","60 seconds form one minute, 60 minutes one hour, 24 hours one day and 7 days one week. Check calendar dates because months have different lengths."],
    ["Elapsed time","Keep a day label when crossing midnight. Convert minutes to hours by dividing by 60."],
    ["Rates","Use total distance ÷ total elapsed time for overall speed. For wages remove unpaid minutes and round the final payment only."],
    ["Connections","Use the correct departure and arrival column. Allow all walking time and any required margin before checking the next departure."],
    ["Time zones","For fixed offsets, destination time = source time − source offset + destination offset. Adjust the date as needed."]
  ]
});
