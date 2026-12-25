import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-tables-charts";

const graph="lower-0862-s8-data-graphs",compare="lower-0862-s8-compare-data";
const dot="s8IntervalDot",stem="s8BuildStem",two="s8ComparePies",stats="s8BackToBack";
const travel="Sample journey times in minutes have rows 2 | 5 7 8 9 9, 3 | 0 2 and 4 | 0. The key is 2 | 5 means 25 minutes. ";
const list=[5,0,1,0,29,0];
section("Check the class boundaries",graph,10,[1,2,3],
  "A museum studies visitor journeys, queues and ratings. Act as the reviewer of its first report. Begin by checking which times are included and whether any value is counted twice.",
  ["A cut at five","For a group containing ~0\\le t<5~, the reading 4.9 is included and 5 is excluded. If the next class begins at exactly 5 with a closed endpoint, neither reading is lost."]);
ask("A late arrival","Waiting times are grouped as ~0\\le t<5~, ~5\\le t<10~, ~10\\le t<15~ and ~15\\le t<20~ minutes. Which group includes a time of 10.0 minutes?",dot,[10,0,0],"10 ≤ t < 15",
  "Follow the filled end of each interval.","The second class ends strictly below ten.","The third class includes its lower boundary of 10.",["0 ≤ t < 5","5 ≤ t < 10","10 ≤ t < 15","15 ≤ t < 20"]);
ask("A second convention","A different table includes upper boundaries only. With boundaries 0, 5, 10, 15, 20, which interval includes exactly 15 minutes?",dot,[15,1,0],"10 < t ≤ 15",
  "Find a closed upper end at 15.","A reading of 15 now finishes the interval that starts just above 10.","Choose the interval ~10<t\\le15~.",["5 < t ≤ 10","10 < t ≤ 15","15 < t ≤ 20"]);
ask("Audit a group","The seven recorded waits in minutes are 4.9, 5, 5.1, 7, 9.9, 10, 10.1. Find the frequency of ~5\\le t<10~.",dot,[5,0,1],4,
  "Check both boundary readings individually.","The group contains 5, 5.1, 7 and 9.9.","Its frequency is four.");
section("Recover exact journey times",reader,13,[4,5,6,7],
  "Use the key to turn each leaf back into a time. Preserve duplicates. Give a unit for each summary and check the sample size before making a claim.",
  ["Read repeated digits","With a unit leaf, 1 | 2 2 9 and 2 | 0 represent 12, 12, 19 and 20. The range is 8 and the median is 15.5."]);
ask("Recover the list",travel+"How many visitors are represented?",stem,list,8,
  "Count leaves rather than stems.","The row lengths are 5, 2 and 1.","Eight times were recorded.");
ask("Read a threshold",travel+"How many of these journeys took at least half an hour?",stem,list,3,
  "Convert half an hour to minutes.","The qualifying times are 30, 32 and 40.","Exactly three took at least half an hour.");
ask("A typical journey",travel+"Find the median time in minutes.",stem,list,29,
  "Read positions 4 and 5.","Both central leaves are 9 on stem 2.","Their mean gives 29 minutes.");
ask("The variation",travel+"Find the range in minutes.",stem,list,15,
  "Identify the first and last actual times.","The minimum is 25 minutes and maximum 40 minutes.","The range is ~40-25=15~ minutes.");
ask("Reconstruct the total",travel+"Find the sum in minutes of all the journey times.",stem,list,240,
  "Include both 29s.","The first row totals 138 and the last two total 102.","The whole sum is 240 minutes.");
ask("Compare the summaries",travel+"How many minutes greater is the mean than the median?",stem,list,1,
  "Find the mean of all eight times.","The total of 240 gives mean 30 minutes. The median is 29 minutes.","The difference is one minute.");
section("Challenge the report",compare,13,[10,11,12,13],
  "When the sampling group changes, the total matters. Compare proportions in pie charts and compare both a typical value and the spread for two lists of measurements.",
  ["Different groups","A group with 6 early arrivals in 12 has a 180° sector. Another with 8 in 24 has a 120° sector. The second group has more early arrivals despite a smaller share."]);
ask("A smaller sector","For two tours, 8 of 16 morning visitors and 12 of 30 afternoon visitors arrived by train. Which tour has the larger train sector?",two,[8,5,3,12,10,8,0,0],"Morning",
  "Compare fractions with their own totals.","The morning sector is 180° and the afternoon sector is 144°.","The morning sector is larger.",["Morning","Afternoon","Equal"]);
const sides="Journey times in minutes are A 25, 27, 28, 29, 29, 30, 32, 40 and B 17, 20, 23, 27, 31, 35, 41, 46. ";
ask("Two means",sides+"Find the mean for B in minutes.",stats,[5,6,0,0],30,
  "Check how many times are in group B.","B’s eight values total 240 minutes.","The mean is 30 minutes.");
ask("Two ranges",sides+"Which sample has the smaller range?",stats,[5,6,0,0],"A",
  "Compare the extreme values of each list.","A has range 15 and B has range 29.","A varies less according to range.",["A","B","Equal"]);
ask("Equal centres",sides+"Choose all summaries that agree exactly.",stats,[5,6,0,0],"Mean|Median",
  "Compare middle pairs and totals. Check repeats as well.","Each sample has mean 30 and median 29. A alone has a repeated time.","The means and medians agree. The ranges and modes do not.",["Mean","Median","Range","Mode"]);

section("Test a second data source",graph,12,[14,15,16,17],
  "Check how much each chart can tell you. Test a projection against later data and use paired measurements to challenge a prediction. Record a reason why the proposed rule might fail.",
  ["A cautious conclusion","If a visitor centre had 100, 110 and 120 bookings on three consecutive days, a rise of ten suggests 130 next. A change of opening hours or a holiday could alter the pattern."]);
ask("A paired measurement","The survey records room areas and visitors as (22, 12), (35, 20), (48, 28) and (60, 34). In order to see the relationship, which graph should the report use?","s8RoomPairs",[11,0,0,0],"Scatter graph",
  "Each room has a numerical pair.","Plot area on one axis and visitors on the other.","A scatter graph keeps each pair together.",["Pie chart","Scatter graph","Compound bar chart"]);
ask("A prediction error","Room area is measured in m². A prediction of one visitor for every 2 m² is tested on a room of area 80 m² with 42 actual visitors. Find the absolute error.","s8RoomPairs",[17,0,0,0],2,
  "Use the stated relationship to predict the count first.","The forecast is ~80/2=40~ visitors.","The absolute error is ~42-40=2~ visitors.");
ask("A weekly pattern","Site B records daily totals of 15, 20, 22, 26, 28, 32 and 25 from Monday to Sunday. What is the change from Saturday to Sunday? Use a negative number for a fall.","s8SeriesPair",[1,6,1,0],-7,
  "Read days 6 and 7.","Saturday has 32 visits and Sunday has 25.","The change is ~25-32=-7~ visits.");
ask("A forecast that can be tested","In two consecutive years, bookings in quarter 4 were 20 and 23. If the same annual change continues, predict the next quarter 4 count.","s8QuarterTrend",[8,4,23,1],26,
  "Compare matching quarters.","The increase was three bookings.","Another rise of three gives 26. Reveal the next year to test the forecast.");
section("Check the headline",compare,6,[18,19],
  "An average needs a total and a count. When a table is shortened, keep enough information to recover both quantities. Check any claim about all visitors against the way the sample was selected.",
  ["Treat frequencies as counts","A rating of 2 occurs once and 5 occurs four times. The five ratings total 22. The mean is 4.4. Giving the two labels equal weight would be misleading."]);
ask("Mean rating","The museum receives ratings 1 to 5 with frequencies 1, 1, 2, 4 and 2. Find the mean rating.","s8WeightGroups",[1,1,2,4,2,0,0],3.5,
  "Write the five products of score and count.","The sum is ~1+2+6+16+10=35~.","There are ten ratings, so the mean is 3.5.");
ask("Only Sunday","The report uses Sunday responses only and claims that they represent every day of the week. Which step would improve the evidence most?","s8SeriesPair",[1,7,1,0],"Sample on different days",
  "Think about who can attend on different days.","More responses on Sunday still exclude weekday-only visitors.","Including different days improves coverage.",["Double the Sunday sample","Sample on different days","Remove low ratings"]);
section("Exit check",graph,6,[20,21,22],"Check the denominator of a share, the endpoint of a class and the meaning of a time interval.");
ask("Exit · A fraction","A 135° sector represents bus users among 48 visitors. How many came by bus?","s8UndoSector",[48,360,135,0],18,
  "Find the share of the full turn.","The sector is ~135/360=3/8~ of the circle.","Three eighths of 48 gives 18 visitors.");
ask("Exit · A boundary","A summary uses ~10<t\\le15~ minutes. Which of 10 and 15 belongs to the group?",dot,[15,1,0],"15 only",
  "Look for the equality mark.","Ten must be exceeded, while 15 can be reached.","Only 15 belongs.",["10 only","15 only","Both","Neither"]);
ask("Exit · One interval","A display temperature rises from 18 °C after one hour to 24 °C after four hours. Find the average rise per hour in °C.","s8SeriesTrace",[2,2,50,1,1],2,
  "Check the elapsed time between the readings.","The 6 °C rise takes three hours.","The rate is ~6/3=2~ °C per hour.");

export const resultsReview8Deck=assemble(lowerLessons[170],groups,cards,{model:stats,seed:[5,6,0,0]},{
  hook:"A museum report says two tours have the same typical journey time. What could it be missing?",
  objective:"Check class boundaries, extract individual observations, compare samples and evaluate chart-based claims and forecasts.",
  success:"I can use a diagram to justify a calculation and say what information a claim still needs.",
  codes:"8Ss.03 · 8Ss.04 · 8Ss.05",
  homework:"Write a short museum report comparing the two journey samples. Include a back-to-back diagram and a statement about both centre and spread. Name a further measurement that would help explain the difference.",
  examples,notes:[
    ["Grouping","Count an endpoint exactly once."],
    ["Leaves","Use the key and include every repeat."],
    ["Shares","Use the correct whole for each angle."],
    ["Variation","Similar means can conceal different ranges."],
    ["Evidence","State the sample and test predictions against new information."]
  ]
});
