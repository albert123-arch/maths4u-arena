import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data";

section("Start with a question",reader,13,[1,2,3,4,5,6,8,10],"Choose a display by identifying the data type and the comparison needed.",
  ["Same records, different purposes","To compare the numbers walking and riding in each team, draw dual bars. To show the split within the total for each team, stack the bars. To find an exact count by team and method quickly, keep a two-way table."]);
ask("Club choices","Pupils each select one club. Which chart compares the counts for art, coding and drama using separate lengths from zero?","s7BarScale",[7,5,4,0,0,2,0],"A bar chart with a gap between categories",
  "The club names are categories.","Each bar should show one frequency.","There is no numerical interval between coding and drama, so separate the bars.",
  ["A line joining the clubs","A bar chart with a gap between categories","A scatter graph of pupils' names"]);
ask("Paired readings","For each pupil you record practice time and the number of hits in 20 tries. Which display helps investigate whether longer practice goes with more hits?","s7PlotPairs",[2,3,7,1,0],"A scatter graph with one point for each pupil",
  "Keep both measurements for each person together.","Plot hours horizontally and hits vertically.","A cloud of pairs can reveal a pattern that two separate totals would hide.",
  ["A scatter graph with one point for each pupil","A pie chart of all hours added together","A single tally of the total hits"]);
ask("A whole group","A school wants the shares of 100 pupils choosing three separate travel options to appear as equal cells in a grid. Which display fits?","s7WafflePie",[35,40,25,0,1,0],"A waffle diagram",
  "Every cell should represent the same amount.","A 100-cell waffle can show one pupil in each square.","The three sets of cells form one complete survey.",["A line graph","A waffle diagram","A scatter graph"]);
ask("Snow record","Snow depth is measured at noon for eight consecutive days. Which display shows change through time most directly?","s7PlotPairs",[1,4,9,1,1],"A line graph with days in order",
  "These are repeated measurements of one quantity.","Use equally spaced days and a depth scale in cm.","Join successive recorded points to show change. Values between readings are estimates.",
  ["A line graph with days in order","A pie chart of depths","A Venn diagram of days"]);
ask("Temperature and heating","Each of eight households reports the outside temperature and the time its heater ran. What should one scatter point represent?","s7PlotPairs",[3,1,16,1,0],"One household's two readings",
  "A point needs a pair from the same case.","Use one coordinate for temperature and one for time.","Matching the two readings keeps the household information together.",
  ["One household's two readings","The total heating time for everyone","The eight temperatures in order"]);
ask("Exact counts","A school asks each pupil for a team and one travel method. Which display lets a reader look up the exact number of Blue walkers and both group totals?","s7TravelTable",[7,10,8,9,0,0],"A two-way table with totals",
  "Rows and columns can represent different categories.","Put teams along one side and methods along the other.","The inside cell gives Blue walkers. The margins give the totals.",
  ["A two-way table with totals","A line graph of teams","A single pie showing travel only"]);
ask("Compare two sales lines","Three stalls sell fruit cakes and plain cakes. Which chart compares the two kinds at each stall with both counts measured from zero?","s7SurveyBars",[10,0,2,0,0],"Dual bar chart",
  "Both counts need the same starting level.","A dual chart puts two bars side by side.","Stacking would put one kind above the other.",["Compound bar chart","Dual bar chart","Line graph"]);
ask("Keep pairs together","Practice hours are 1, 2, 3 and the matching scores are 4, 5, 9. Which point belongs to the third pupil, using hours first?","s7PlotPairs",[2,3,5,0,0],"(3, 9)",
  "Follow the same position in both lists.","The third hour value is three. The third score is nine.","Plot at three across and nine up.",["(9, 3)","(3, 5)","(3, 9)"]);
ask("Totals and parts","The manager wants one bar per stall. Its top should show all cakes sold and its sections should show the two kinds. Which chart should be used?","s7SurveyBars",[10,1,2,0,0],"Compound bar chart",
  "The counts can be added because they describe separate sales.","Stack the plain part on the fruit part.","The whole height then gives the combined count.",["Compound bar chart","Scatter graph","Two separate line graphs"]);
ask("Sectors for votes","A survey of 60 single votes gives results 30, 20 and 10. Which display uses the share of a full turn?","s7WafflePie",[30,20,10,0,0,0],"Pie chart",
  "The categories make one whole.","One vote represents six degrees.","The three sectors are 180°, 120° and 60°, which form a pie chart.",["Venn diagram","Pie chart","Tally chart"]);

section("Group measurements carefully",reader,16,[11,13,14,16,17,18,20,21,22],"Distinguish a counted variable from a measurement. Choose intervals with no gaps or overlaps.",
  ["One boundary, one place","For waits from 0 up to 5 minutes and from 5 up to 10 minutes, a wait of exactly 5 minutes goes into the second group. Include each lower boundary and exclude its upper boundary. Equal-width continuous intervals touch in a frequency diagram."]);
ask("Players on a court","A coach records the number of players on each of five courts. What type of data is the count?","s7BarScale",[5,8,7,5,6,1,0],"Discrete numerical",
  "Could there be 6.3 players on a court?","The possible counts are whole numbers.","There are separate numerical values, so the count is discrete.",["Categorical","Continuous numerical","Discrete numerical"]);
ask("A repeated player count","Courts A to E have 5, 8, 7, 5 and 6 players. In a frequency table of player counts, what frequency belongs beside 5?","s7BarScale",[5,8,7,5,6,1,0],2,
  "Count courts rather than players.","Courts A and D each have five players.","The frequency is two courts.");
ask("Name the vertical axis","A frequency chart groups courts by the number of players present. What label belongs on the vertical frequency axis?","s7BarScale",[2,1,1,1,0,1,0],"Number of courts",
  "What does each observation represent?","The horizontal labels describe numbers of players.","The vertical count says how many courts have that number.",["Number of courts","Player names","Minutes"]);
ask("Measuring water","A bottle can contain 1.2 L, 1.23 L or a value between them. What type of data is the volume?","s7WaitGroups",[0,12,0],"Continuous numerical",
  "Think about measurements between marked readings.","More precise measurements can be made between any two volumes.","Volume is continuous, like the waiting times in the model.",["Discrete numerical","Categorical","Continuous numerical"]);
ask("A boundary in litres","The groups are ~0\\leq v<5~, ~5\\leq v<10~ and ~10\\leq v<15~ litres. Which group includes a bottle holding exactly 10 L?","s7WaitGroups",[1,12,1],"Third group",
  "Check which inequality includes equality.","The second group ends just below ten.","Ten is the lower boundary of the third group.",["First group","Second group","Third group"]);
ask("A frequency diagram","Volumes are measured continuously and grouped into equal intervals of 5 L. How should adjacent bars be drawn?","s7WaitGroups",[1,18,0],"Touching, since the intervals meet",
  "There are no gaps in the possible measurements.","One upper boundary is the next lower boundary.","Equal-width touching bars reflect those continuous groups.",["Touching, since the intervals meet","Separated in alphabetical order","Joined only at their centres by a line"]);
ask("Start an appointment tally","The first six waiting times in minutes are 1.5, 3, 4.5, 5, 7.5 and 8. How many are less than 5 minutes?","s7WaitGroups",[1,6,0],3,
  "Stop before the boundary at five.","The values 1.5, 3 and 4.5 qualify.","The reading of exactly five belongs in the next group.");
ask("At the boundary","Eight waits are 1.5, 3, 4.5, 5, 7.5, 8, 8.5 and 9 minutes. How many are at least 5 but less than 10 minutes?","s7WaitGroups",[1,8,0],5,
  "Include the reading of five.","Exclude the three readings below five.","The five remaining readings are all below ten.");
ask("Two equal readings","A pair of appointments both have waits of exactly 10 minutes. What do they add to the frequency of ~10\\leq t<15~?","s7WaitGroups",[1,10,1],2,
  "Each appointment is a separate observation.","Ten is included at the lower end.","Both appointments count, so the frequency rises by two.");
ask("Complete a frequency row","For 18 appointments the first four five-minute intervals hold 3, 5, 4 and 4 waits. The last interval from 20 up to 25 minutes contains all remaining waits. What is its frequency?","s7WaitGroups",[1,18,0],2,
  "Total all previous frequencies.","The first four groups contain 16 waits.","Subtract 16 from 18 to get two.");
ask("Compare the intervals","Five-minute groups from zero have frequencies 3, 5, 4, 4, 2. Give the total, the number waiting less than ten minutes and the number waiting at least fifteen minutes.","s7WaitGroups",[1,18,0],[18,8,6],
  "Intervals use the lower boundary, so the fourth group begins at fifteen.","All groups add to 18. The first two give eight.","The last two give six waits of at least fifteen minutes.","ordered");
ask("Make narrower groups","The first three waits are 1.5, 3 and 4.5 minutes. Give the counts in ~0\\leq t<2.5~ and ~2.5\\leq t<5~, then the count after joining those groups.","s7WaitGroups",[0,3,0],[1,2,3],
  "Halving an interval does not halve each frequency automatically.","Only 1.5 is in the first interval. Both 3 and 4.5 are in the second.","Together they cover all three waits.","ordered");
ask("Collect colour choices","Each pupil chooses one favourite colour. What would help you record the answers as they arrive?","s7BarScale",[4,5,7,3,2,1,0],"A tally beside each colour, then a frequency column",
  "The responses are categories.","Make one tally mark for each reply and group in fives.","Check the frequencies add to the number of pupils before drawing bars.",
  ["A tally beside each colour, then a frequency column","An axis of continuous colour measurements","Adding the colour names together"]);

section("Plot and interpret a trend",reader,12,[24,25,26,27,28,30],"Plot measurements in their original pairs and distinguish a measured value from an estimate.",
  ["A guide through the points","Suppose a trend guide passes through (2, 6) and (6, 14). At four hours, halfway across, an estimate is ten hits. A pupil at four hours might actually record eight hits. The point shows the observation and the guide shows a prediction."]);
ask("Place one point","With hours horizontal and successful hits vertical, move the diamond to show 5 hours and 12 hits. What should its height be?","s7PlotPairs",[2,5,7,0,0],12,
  "Read the second member of the pair.","The horizontal coordinate is five.","The height is twelve. Reveal the point to check the match.");
ask("Recover a lost pair","Pupils practising 1 to 8 hours in order score 4, 5, 9, 8, 12, 15, 14 and 18 hits. Give the coordinates of the point with 15 hits, hours first.","s7PlotPairs",[2,6,13,0,0],[6,15],
  "Find the position of 15 in the list.","Fifteen is the sixth value, paired with six hours.","Plot six across and fifteen up.","ordered");
ask("An overall pattern","As practice rises from 1 to 8 hours the hits are 4, 5, 9, 8, 12, 15, 14, 18. Which description fits?","s7PlotPairs",[2,4,8,1,0],"Hits generally rise, with some exceptions.",
  "Look at the cloud as a whole.","The later points are mostly higher than the early points.","At four and seven hours the scores dip. A trend need not hold for every pair.",
  ["Hits always increase.","Hits generally rise, with some exceptions.","There is a steady fall."]);
ask("Choose an estimate","A straight guide for practice passes through (1, 4) and (8, 18). Read the estimated number of hits at 5 hours on this guide.","s7PlotPairs",[2,5,10,1,1],12,
  "The guide rises fourteen over seven hours.","This is two extra hits per hour on the guide.","Four hours after the first point gives ~4+4\\times2=12~ hits.");
ask("Snow depths","Noon snow depths over eight days are 4, 6, 10, 9, 6, 3, 2 and 4 cm. Give the day number with the highest depth, that depth in cm and the decrease by day 7 in cm.","s7PlotPairs",[1,3,10,1,1],[3,10,8],
  "Read day numbers from one.","The maximum of 10 cm occurs on day three.","By day seven the depth is 2 cm, so the drop is 8 cm.","ordered");
ask("Between measurements","At noon on day 2 the snow is 6 cm deep and at noon on day 3 it is 10 cm. Use a straight line between readings to estimate the depth halfway between them in cm.","s7PlotPairs",[1,2,6,1,1],8,
  "Half the time interval gives half the change on a straight line.","The increase is four centimetres over the full interval.","Add two to six to estimate 8 cm. The actual depth at that time was not measured.");
ask("A limit of a line","A straight segment joins two snow-depth readings taken a day apart. Which claim would need extra measurements?","s7PlotPairs",[1,4,9,1,1],"The depth changed at a constant rate all day.",
  "A graph cannot supply every unobserved reading.","The recorded endpoints show the net change.","The line is a model between readings. The snow might have melted and fallen again.",
  ["The endpoints show the two noon depths.","The depth changed at a constant rate all day."]);

section("Check what a display can support",collect,13,[31,32,34,36,38,39,40],"Choose a sample, compare shares and state how much trust to put in an estimate.",
  ["A sample is part of the story","A class poll can describe its respondents. A prediction about a school should include pupils from all years. Even a clear pattern in a scatter graph does not prove why the pattern occurs."]);
ask("Single or multiple votes?","A pupil plans a waffle chart of favourite reading formats, with one cell per person. Which survey question gives suitable data?","s7WafflePie",[19,16,15,0,1,0],"Choose your single favourite format.",
  "A pupil must fit exactly one cell.","Offer one clear set of options including other.","A multiple-choice list allowing several ticks could count a person twice.",
  ["Tick every format you have ever used.","Choose your single favourite format.","How many pages did you read?"]);
ask("A share from the key","A waffle uses 50 equal cells and 16 represent audio books. What percentage is that?","s7WafflePie",[19,16,15,1,1,0],32,
  "One of fifty cells represents two percent.","Sixteen cells represent ~16/50~ of the whole.","Multiply by 100 for 32%.");
ask("Match the angle","A survey records 15 of 50 replies for e-books. What angle in degrees should the pie sector use?","s7WafflePie",[19,16,15,2,0,0],108,
  "Convert the count to a share of the survey.","The share is 30%.","Thirty percent of 360° is 108°.");
ask("Size of a sample","Two samples have 20 and 100 replies. Both show 45% choosing print. Give the two print counts and the change in percentage points in the smaller poll if one more of its existing respondents switches to print.","chartShares",[20,45,100,45],[9,45,5],
  "The totals stay at 20 and 100.","The two counts are nine and 45.","One person out of twenty represents five percentage points.","ordered");
ask("Equal votes, different shares","In class A, 12 of 20 vote for a trip. In class B, 12 of 40 do. Which chart would show a larger angle for the trip vote?","chartShares",[20,60,40,30],"Class A",
  "Compare each count with its own total.","A has 60% in favour and B has 30%.","Class A's sector has twice the angle.",["Class A","Class B","Both angles are equal"]);
ask("Population matters","Two pie charts both show a 90° sector for cycling. Which extra information is essential to compare cyclist counts?","s7WafflePie",[10,17,13,0,0,0],"The total responses for each chart",
  "A right angle identifies a share.","Cyclists make up one quarter of each group.","The counts depend on how many people each whole circle represents.",
  ["The colour of each sector","The diameter of each circle","The total responses for each chart"]);
ask("Beware of overlapping groups","A survey asks everyone to list all clubs attended. Which display can show how many belong to both art and drama?","peVenn",[8,6,7,9,2],"A Venn diagram with an overlap",
  "Some pupils belong to two clubs.","A pupil in both clubs belongs to the common region.","A pie of pupils needs separate groups, so two overlapping totals cannot directly be its sectors.",
  ["A Venn diagram with an overlap","One pie sector per club using the full club totals","A line through two club names"]);
ask("A falling trend","At temperatures from 1 to 8°C in order, heater hours are 16, 13, 14, 11, 9, 7, 8 and 4. What is the general pattern?","s7PlotPairs",[3,4,11,1,0],"Higher temperatures tend to go with fewer heater hours.",
  "Compare the early points with the later ones.","The cloud slopes down overall.","The small increases do not remove the overall downward pattern.",
  ["Hours rise with temperature.","Higher temperatures tend to go with fewer heater hours.","Every increase of 1°C removes exactly two hours."]);
ask("No useful guide","Travel times for locker numbers 1 to 8 are 7, 16, 4, 13, 9, 6, 15 and 5 minutes. Which conclusion is reasonable?","s7PlotPairs",[4,5,9,1,0],"Locker number gives no clear guide to travel time here.",
  "Look for a consistent upward or downward direction.","Both short and long times appear at low and high numbers.","A locker label is a poor basis for predicting a journey time.",
  ["A larger locker number always means a shorter journey.","Locker number gives no clear guide to travel time here.","Locker 9 must have a time of 9 minutes."]);
ask("Outside the observed range","Practice records cover 1 to 8 hours and a maximum possible score of 20. Extending a guide to 12 hours gives 26 hits. What should you report?","s7PlotPairs",[2,8,18,1,1],"The estimate lies outside the data and exceeds the possible score.",
  "Check both the horizontal range and the scoring limit.","Twelve hours is beyond the observed data.","Twenty tries cannot produce 26 hits. Do not use this extended line for the prediction.",
  ["The pupil will score 26.","The estimate lies outside the data and exceeds the possible score.","The pupil must score exactly 20."]);

section("Exit · explain the display",reader,6,[41,42,43],"Check the variable, the interval and what a trend can mean.");
ask("Exit · draw a time record","A tank's water level is measured every hour for a day. Which graph shows the sequence of changes most directly?","s7PlotPairs",[1,5,6,1,1],"A line graph in time order",
  "The readings come from one tank at successive times.","Put the times in order as in the daily snow example.","A line graph shows how the level changes from one reading to the next.",
  ["A pie chart of the readings","A line graph in time order","A Venn diagram of hours"]);
ask("Exit · a class boundary","In the list 1.5, 3, 4.5, 5, 7.5, 8, 8.5, 9, 10 and 10 minutes, how many observations belong to ~5\\leq t<10~?","s7WaitGroups",[1,10,1],5,
  "Check each endpoint and count the readings on or above the lower boundary.","The group includes 5, 7.5, 8, 8.5 and 9.","Both tens and the first three readings are outside. The count is five.");
ask("Exit · predicted and actual","The practice guide predicts 14 hits at six hours. A pupil records 15. Give the actual point as a pair with hours first, then the number of hits above the guide.","s7PlotPairs",[2,6,14,0,1],[6,15,1],
  "The height of the observed point is the actual score.","The point is (6, 15).","Subtract 14 from 15 to get one hit above the guide.","ordered");

export const representDataDeck=assemble(lowerLessons[85],groups,cards,{model:"s7PlotPairs",seed:[2,4,10,0,1]},{
  hook:"Eight points can show a changing depth over time or eight different pupils. Should you join the points in both cases?",
  objective:"Choose and justify a representation, group continuous measurements, plot paired observations and assess predictions.",
  success:"I can explain the axes, read an interval boundary correctly and separate an observed value from an estimate.",
  codes:"7Ss.03 · 7Ss.05 · 7Ss.01 · 7Ss.02",
  homework:"Create eight fictional pairs of measurements. Draw a scatter graph, describe its pattern and explain one prediction it cannot support. Then choose a suitable display for eight daily readings from a single instrument.",
  examples,notes:[
    ["Categories","Use a tally for recording, a table for exact counts and separate bars for comparison."],
    ["Continuous values","State the interval rule. Use equal-width touching bars for the equal intervals in this lesson."],
    ["Time","Plot readings in time order. A straight segment gives an estimate between observations."],
    ["Pairs","Use the two readings from one case as the coordinates of a point."],
    ["Trend","A pattern may guide an estimate within the data. It cannot establish a cause."],
    ["Shares","Report the group totals and how the sample was selected."]
  ]
});
