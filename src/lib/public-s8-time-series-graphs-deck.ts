import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-tables-charts";

const graph="lower-0862-s8-data-graphs";
const trace="s8SeriesTrace",pair="s8SeriesPair",season="s8QuarterTrend";
const pond="At 08:00, 10:00, 12:00, 14:00, 16:00 and 18:00 a pond gauge reads 8, 12, 18, 16, 22 and 26 cm. ";
const lab="At 0, 1, 4, 6, 8 and 10 hours a sensor reads 14, 18, 24, 24, 20 and 16 °C. ";
const stock="On days 1 to 5 a store records 30, 36, 42, 48 and 54 kg in stock. ";
section("Build a time series",reader,8,[1,2,4,5],
  "Put time on the horizontal axis and the measured variable on the vertical axis. Space equal durations equally. Plot observations in time order and use joins to help describe change.",
  ["Choose a scale","A temperature is 10 °C at 09:00 and 16 °C at 12:00. With 2 cm per hour, the two times must be 6 cm apart on the horizontal axis. Label both axes with units."]);
ask("A changing depth",pond+"Which quantity goes on the horizontal axis of a time series?",trace,[1,1,0,0,1],"Time of day",
  "Read the observations in chronological order.","Depth is the measurement taken at each time.","Time of day goes along the horizontal axis.",["Depth","Time of day","Number of readings"]);
ask("Choose the spacing",pond+"Sketch the graph. Use 1.5 cm on paper for one hour. How many centimetres separate neighbouring observations horizontally?",trace,[1,1,0,0,1],3,
  "Find the elapsed time between two readings.","Readings are two hours apart.","The required spacing is ~2\\times1.5=3~ cm.");
ask("Locate a point",pond+"Which depth in centimetres belongs above 14:00?",trace,[1,3,100,1,1],16,
  "Follow the fourth time to its matching value.","The fourth observation comes just after noon.","The depth at 14:00 is 16 cm.");
ask("A change in direction",pond+"During which two-hour interval does depth decrease?",trace,[1,3,50,1,1],"12:00 to 14:00",
  "Look for a downward segment as time increases.","The change from 18 cm to 16 cm is negative.","The decrease occurs between noon and 14:00.",["10:00 to 12:00","12:00 to 14:00","14:00 to 16:00"]);
ask("Read the whole change",pond+"Find the net increase in centimetres from the first reading to the last.",trace,[1,5,100,1,1],18,
  "Only the two endpoint readings are needed.","The final depth is 26 cm. The initial depth is 8 cm.","The net increase is ~26-8=18~ cm.");
section("Estimate between observations",graph,9,[6,7,9,11],
  "On a straight join, a fraction of the time interval gives the same fraction of the change. An intermediate reading is an estimate. An observation is a value that was actually recorded.",
  ["Read a quarter of a rise","Between 09:00 and 11:00 a depth rises from 5 cm to 13 cm. At 09:30 one quarter of the interval has passed. The estimate is ~5+8/4=7~ cm."]);
ask("Before the second reading",pond+"Use a straight join to estimate the depth in centimetres at 09:00.",trace,[1,1,50,1,1],10,
  "Nine o’clock is halfway between two reading times.","The depth rises 4 cm, so take half the rise.","The estimate is ~8+2=10~ cm.");
ask("A quarter interval",pond+"Estimate the depth in centimetres at 10:30 using a straight segment.",trace,[1,2,25,1,1],13.5,
  "Compare 30 minutes with the full 120 minutes.","One quarter of the 6 cm rise is 1.5 cm.","Add to 12 cm to estimate 13.5 cm.");
ask("During the drop",pond+"Assuming a straight join, estimate the depth in centimetres at 13:30.",trace,[1,3,75,1,1],16.5,
  "Use three quarters of the downward change.","The drop in 90 minutes is estimated as ~2\\times3/4=1.5~ cm.","Subtract this from 18 cm to obtain 16.5 cm.");
ask("Read backwards",pond+"On a straight segment after 14:00 the depth reaches 19 cm. Estimate the hour on the 24-hour clock as a whole number.",trace,[1,4,50,1,1],15,
  "Locate 19 cm between 16 cm and 22 cm.","It is halfway between the two heights.","The midpoint of 14:00 and 16:00 is 15:00.");
ask("Compare steepness",pond+"What is the greatest average rise in centimetres per hour over a recorded two-hour interval?",trace,[1,2,100,1,1],3,
  "Compare changes over equal times.","The largest rise is 6 cm in two hours. It occurs twice.","The rate over either interval is ~6/2=3~ cm per hour.");
ask("Identify the evidence",pond+"Which value is an observation rather than an estimate?",trace,[1,3,0,1,1],"18 cm at 12:00",
  "Compare each time with the list of observations.","The gauge is read at even-numbered hours.","Only the noon reading appears in the recorded list.",["10 cm at 09:00","18 cm at 12:00","24 cm at 17:00"]);
section("Allow for unequal intervals",reader,10,[12,14,16,18,19],
  "Plot each measurement at its actual time. Compare rates by dividing change by elapsed time. A large change over a long gap can be slower than a smaller change over a short gap.",
  ["Two rates","A 5 °C rise in two hours averages 2.5 °C per hour. A 4 °C rise in one hour is faster, even though the total rise is smaller."]);
ask("Place the sensor points",lab+"Draw these points on an hourly grid. How many times as wide is the second horizontal interval as the first?",trace,[2,2,0,0,1],3,
  "Compare hours 1 to 4 with hours 0 to 1.","The durations are 3 hours and 1 hour.","The width ratio is ~3/1=3~.");
ask("A flat section",lab+"How many hours separate the two equal highest readings?",trace,[2,3,50,1,1],2,
  "Find the times corresponding to the two 24 °C measurements.","They occur at hours 4 and 6.","The elapsed time is ~6-4=2~ hours.");
ask("Faster warming",lab+"Which interval has the greatest average temperature increase per hour?",trace,[2,1,50,1,1],"Hours 0 to 1",
  "Divide each rise by its duration.","The first rise gives 4 °C per hour. The second gives ~6/3=2~ °C per hour.","The first hour has the greater rate.",["Hours 0 to 1","Hours 1 to 4","Hours 4 to 6"]);
ask("Interpolate at two hours",lab+"Estimate the temperature at hour 2 in °C, using a straight join.",trace,[2,2,0,1,1],20,
  "This time is one third of the way from hour 1 to hour 4.","The total rise is 6 °C, so take 2 °C of it.","Add 2 to 18 to obtain 20 °C.");
ask("An unsupported claim",lab+"Do the readings prove that the temperature stayed exactly at 24 °C for every minute between hours 4 and 6?",trace,[2,3,50,1,1],"No",
  "Separate the plotted measurements from the connecting segment.","The readings at hours 4 and 6 are equal.","The temperature could have risen or fallen and returned between them.",["Yes","No"]);
ask("Late cooling",lab+"Find the average fall in °C per hour from hour 6 to hour 10. Enter a positive value.",trace,[2,5,50,1,1],2,
  "Find the full drop in temperature.","The drop is 8 °C over four hours.","The average fall is 2 °C per hour.");
ask("Net or total movement?",lab+"Find the net change in temperature in °C from hour 0 to hour 10.",trace,[2,5,100,1,1],2,
  "Compare the final measurement with the initial measurement.","The temperature finishes at 16 °C, having started at 14 °C.","The net change is ~16-14=2~ °C.");
ask("Scale audit",lab+"If the six observations are evenly spaced on the page, which pair would have too little horizontal space compared with the one-hour gap?",trace,[2,2,100,0,1],"Hours 1 and 4",
  "Check which of the named pairs has a duration greater than one hour.","Hours 1 and 4 are three hours apart and should be three first-gap widths apart.","The 1 to 4 interval would be compressed.",["Hours 0 and 1","Hours 1 and 4","Neither"]);

const visitors="From Monday to Sunday, visitor counts at A are 18, 24, 20, 26, 34, 30, 22. At B they are 15, 20, 22, 26, 28, 32, 25. ";
section("Test a prediction and compare two lines",graph,12,[20,21,22,24,26,28,29],
  "Make the rule for a prediction explicit and compare it with a later observation. With two series, mark the same time on each line. A change in the larger series need not mean the two series are further apart.",
  ["Check the prediction","A weekly total rises from 45 to 50 to 55. A continuation would suggest 60 next. If the recorded value is 57, the forecast is 3 too high."]);
ask("Forecast the stock",stock+"Predict the stock in kg on day 6 if each daily increase continues.",trace,[3,4,100,1,0],60,
  "Find the common difference from day to day.","Each increase is 6 kg.","Extending the pattern gives ~54+6=60~ kg.");
ask("Check the delivery",stock+"A sixth reading shows 49 kg. By how many kilograms was the forecast based on the first five days too high?",trace,[3,4,100,1,1],11,
  "Compare the actual stock with a further 6 kg rise.","The prediction was 60 kg.","The error was ~60-49=11~ kg. A sale could have changed the pattern.");
ask("Plot the two sites",visitors+"Sketch both lines and add a key. Which day has the same count at both sites?",pair,[1,1,1,0],"Thursday",
  "Compare the dots for the same day.","Both sites have 26 visitors on day 4.","The fourth day from Monday is Thursday.",["Tuesday","Wednesday","Thursday","Saturday"]);
ask("At site A",visitors+"What is the greatest daily count for A?",pair,[1,5,1,0],34,
  "Track only A from left to right.","The highest dot on A occurs on Friday.","It represents 34 visitors.");
ask("At site B",visitors+"How many days does B have more visitors than A?",pair,[1,3,1,1],3,
  "Select the dates where the dashed series lies above the solid one.","B is higher on Wednesday, Saturday and Sunday.","There are three days. The Thursday tie is excluded.");
ask("Friday gap",visitors+"How many more visitors does A receive on Friday than B?",pair,[1,5,1,0],6,
  "Use the fifth pair of readings.","The Friday values are 34 and 28.","A has ~34-28=6~ more visitors.");
ask("Joint peak",visitors+"Find the largest combined count on any one day.",pair,[1,5,1,1],62,
  "Sum the values in pairs before finding a maximum.","The totals are 33, 44, 42, 52, 62, 62 and 47.","The peak total of 62 occurs twice.");
ask("Opposite changes",visitors+"From Friday to Saturday, give the change at A and then the change at B. Use a minus sign for a fall.",pair,[1,6,1,0],[-4,4],
  "Subtract the Friday reading from the Saturday reading for each site.","For A the change is ~30-34=-4~. For B it is ~32-28=4~.","The changes are −4 and 4 in that order.","ordered");
ask("A crossing",visitors+"The two lines cross between Tuesday and Wednesday. Does this prove that one recorded day in this interval has a tie?",pair,[1,2,1,0],"No",
  "Locate the actual observation points on each side of the crossing.","On Tuesday the counts are 24 and 20. On Wednesday they are 20 and 22.","Neither pair is equal. The crossing is between the daily totals.",["Yes","No"]);
ask("Weekend demand",visitors+"How many more visits are recorded at B than at A across the two weekend days combined?",pair,[1,7,1,1],5,
  "Weekend here means Saturday and Sunday.","B has ~32+25=57~ visits. A has ~30+22=52~.","The difference is five visits.");
const runs="Over weeks 1 to 7, runner A completes 15, 21, 18, 24, 21, 27, 24 km. Runner B completes 18, 19, 20, 21, 22, 23, 24 km. ";
section("Compare two patterns",graph,8,[30,32,33],
  "Look at the overall direction as well as the size of individual changes. A common final value does not mean two series followed the same pattern or covered the same total.",
  ["Changing by turns","Numbers 8, 13, 11, 16, 14 increase by 5 then decrease by 2 repeatedly. Every second observation is 3 higher. A continuation gives 19 next."]);
ask("A stable rate",runs+"Which runner adds the same number of kilometres every week?",pair,[2,1,1,0],"Runner B",
  "Find consecutive differences.","B increases by 1 each time. A alternates between gains and falls.","Only B has constant weekly increases.",["Runner A","Runner B","Both"]);
ask("Repeat the steps",runs+"Assume the alternating changes continue. Predict runner A’s distance in km for week 8.",pair,[2,7,1,0],30,
  "Write down the changes, including their signs.","A alternates between adding 6 and subtracting 3. The last change was −3.","Add 6 to 24 for a prediction of 30 km.");
ask("Same finish, different total",runs+"Find the difference in total kilometres across all seven weeks. Give a non-negative answer.",pair,[2,7,1,1],3,
  "Sum each series separately. Do not just compare week 7.","A runs 150 km and B runs 147 km.","A runs 3 km more over the whole record.");
ask("A more distant prediction",runs+"If both patterns continue exactly, what is the difference in kilometres between the two predicted weekly distances in week 9?",pair,[2,7,1,1],1,
  "Work through both week 8 and week 9 for each runner.","A is predicted to run 30 then 27 km. B is predicted to run 25 then 26 km.","The predicted difference is 1 km.");
const bookings="Bookings for quarters 1 to 4 are 16, 24, 36, 20 in year one and 19, 27, 39, 23 in year two. ";
section("Recognise a seasonal change",graph,7,[34,36,37,38],
  "Compare the same part of the year before using the trend. A rise from one quarter to another might repeat each year. A forecast depends on conditions staying similar.",
  ["Comparing like with like","Spring bookings in three successive years are 32, 36, 40. The seasonal comparison gives an increase of 4 per year even if winter bookings fall below 20."]);
ask("Mark the season",bookings+"Which quarter of each year has the highest number of bookings?",season,[8,3,25,0],3,
  "Group the observations in blocks of four.","The high points are 36 and 39.","Each is in the third quarter of its year.");
ask("Compare the same season",bookings+"How many more bookings occur in the second quarter of year two than the same quarter of year one?",season,[8,2,30,1],3,
  "Use the second value in each block of four.","The matched counts are 24 and 27.","The increase is ~27-24=3~.");
ask("A seasonal forecast",bookings+"If the year-on-year pattern continues, predict bookings for the first quarter of year three.",season,[8,1,20,1],22,
  "Use previous first quarters instead of the most recent fall.","First quarters rose from 16 to 19. Every matched quarter rose by 3.","A further rise of 3 gives 22 bookings.");
ask("Check all four forecasts",bookings+"Year three actually records 22, 30, 42, 26. How many of these four values match the previous year plus 3?",season,[12,1,22,1],4,
  "Compare a full year, one quarter at a time.","Adding 3 to year two gives 22, 30, 42 and 26.","All four forecasts match.");
ask("A change to opening hours",bookings+"The centre will close for repairs in part of next year’s third quarter. Which conclusion is justified?",season,[8,3,42,1],"The pattern may change",
  "Ask whether the same opportunity to book will remain.","The previous increases were recorded under the old opening hours.","The previous pattern may change. The figures do not determine the size of the effect.",["Exactly 42 bookings are certain","The pattern may change","Bookings must double"]);
section("Exit check",graph,6,[39,40,41],"Check a line estimate, a paired reading and a seasonal forecast. Explain what is observed and what is assumed.");
ask("Exit · Estimate",pond+"Estimate the depth at 17:00 in cm from a straight join.",trace,[1,5,50,1,1],24,
  "Use the last two observations.","The midpoint of the interval lies halfway from 22 to 26.","The estimated depth is 24 cm.");
ask("Exit · A combined count",visitors+"Find the combined count at A and B on Sunday.",pair,[1,7,1,0],47,
  "Read the final point on each line.","Sunday has counts of 22 and 25.","There are ~22+25=47~ visits.");
ask("Exit · Predict a peak",bookings+"Year three has 42 bookings in quarter 3. Predict the fourth year’s quarter 3 count if the same annual rise continues.",season,[12,3,45,1],45,
  "Follow the third quarter only.","The sequence is 36, 39, 42.","The prediction is 45 if conditions remain similar.");

export const timeSeries8Deck=assemble(lowerLessons[165],groups,cards,{model:trace,seed:[2,2,50,1,1]},{
  hook:"The temperature rises by 4 degrees in one interval and by 6 in the next. Which rise is faster?",
  objective:"Plot time series with accurate spacing, estimate between points and check short-term or seasonal predictions.",
  success:"I can compare changes per unit of time, distinguish observations from estimates and state the conditions behind a forecast.",
  codes:"8Ss.03 · 8Ss.05",
  homework:"Record two daily measurements for a week at the same time each day, or use the visitor data. Plot both series with a key, describe one change and predict the next reading. Name one factor that could affect the prediction.",
  examples,notes:[
    ["Time axis","Use equal distances for equal durations."],
    ["Change","Final value minus initial value."],
    ["Rate","Divide change by elapsed time."],
    ["Between","A straight join assumes a constant rate between readings."],
    ["Beyond","Compare matching seasons and check forecasts against later observations."]
  ]
});
