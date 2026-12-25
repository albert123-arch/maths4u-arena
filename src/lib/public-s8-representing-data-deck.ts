import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-tables-charts";

const graph="lower-0862-s8-data-graphs",cross="s8RoomGroups",dots="s8RoomPairs",bars="s8FrequencyBars",paired="s7SurveyBars";
const timeline="s8SeriesTrace",pie="s7WafflePie",leaves="s8BuildStem",twins="s8ComparePies";
const rooms=[60,30,0,0],times=[2,2,0,1,1],leaf=[1,0,1,0,22,0];
section("What do we want to know?",reader,10,[1,3,5,7,10],
  "Choose a display from the question you want to answer. Think about categories, measurements, time order, pairs of observations and parts of a whole. Decide which details must remain visible.",
  ["Two pieces of information","For each room record floor area and visitors. A scatter graph shows how the pairs vary. A two-way table answers a different question, such as how many large rooms had few visitors."]);
ask("Two yes or no questions","Twenty rooms are sorted by whether their area reaches 60 m² and whether they have at least 30 visitors. Which display gives one cell for each combination of answers?",cross,rooms,"Carroll diagram",
  "You need a row decision and a column decision.","A two-by-two grid makes four disjoint groups.","Use a Carroll diagram to put each room in exactly one cell.",["Single pie chart","Carroll diagram","Line graph"]);
ask("Record choices as they arrive","Visitors call out one of four routes. You want a quick written mark for each answer, grouped in fives. What should you use first?",bars,[5,7,9,4,0,0],"Tally chart",
  "Each response needs a mark before you know the totals.","A group of five marks can be counted at a glance.","Use a tally chart, then transfer the totals to a frequency table.",["Tally chart","Scatter graph","Time series"]);
ask("Two sets of counts","Three groups record how many pupils walk and how many ride. Which chart places the two counts beside one another for each group?",paired,[4,0,1,0,0],"Dual bar chart",
  "Compare both groups from the same baseline.","Two adjacent bars give the separate frequencies.","A dual bar chart makes this comparison directly.",["Compound bar chart","Dual bar chart","Pie chart"]);
ask("Parts of a total","Three stalls record fruit and plain cakes sold. Which chart shows one total bar per stall divided into the two types?",paired,[10,1,2,0,0],"Compound bar chart",
  "The two counts are disjoint parts of one total.","Stacking the two parts gives a total height for each stall.","Use a compound bar chart.",["Compound bar chart","Scatter graph","Time series"]);
ask("Continuous times","Waiting times are grouped into consecutive five-minute intervals. Which display uses touching bars of equal width with frequency as height?",bars,[7,12,5,1,2,0],"Frequency diagram",
  "Each interval meets the next one at a boundary.","The horizontal scale represents a continuous measurement.","Choose a frequency diagram for the equal-width intervals.",["Venn diagram","Frequency diagram","Pie chart"]);
ask("Through the day","You record temperature at several times. Which display keeps the gaps on a time axis?",timeline,times,"Time series graph",
  "The order and duration between readings are important.","The horizontal position should represent time.","A time series graph preserves the time intervals.",["Time series graph","Frequency table","Stem-and-leaf diagram"]);
ask("A pair for each room","For twenty rooms, which display tests for an association between floor area and visitor count?",dots,[9,0,0,0],"Scatter graph",
  "Each room provides two measurements.","One dot can represent both numbers using horizontal and vertical position.","A scatter graph shows a pattern between paired measurements.",["Pie chart","Scatter graph","Single bar chart"]);
ask("Shares of one vote","Each of 40 learners votes once for a sport. Which chart divides one circle into sectors representing the votes?",pie,[20,12,8,0,0,0],"Pie chart",
  "The shares add to one whole.","A full turn stands for 40 votes.","A pie chart represents each fraction by a sector.",["Pie chart","Time series graph","Carroll diagram"]);
ask("One icon per vote","A poster shows 20 votes for running, 12 for swimming and 8 for cycling. Design a waffle diagram with one cell per vote. How many cells are needed?",pie,[20,12,8,0,1,0],40,
  "Include all three sports.","The counts add to ~20+12+8~.","The diagram needs 40 cells. A key should state one cell per vote.");
ask("Keep exact observations","You want to group two-digit scores by their tens and still recover every original score. Which diagram does that directly?",leaves,leaf,"Stem-and-leaf diagram",
  "The last digit must remain visible for every entry.","Stems group scores by decade while the leaves retain units.","Use an ordered stem-and-leaf diagram with a key.",["Grouped frequency diagram","Pie chart","Stem-and-leaf diagram"]);
section("Match the data to the task",graph,9,[11,14,15,17],
  "A useful display has a title, labelled axes or a key, and enough information for the comparison. Use a tally or frequency table to check every entry before drawing.",
  ["One set of temperatures","A time series can show when cooling begins. A stem-and-leaf diagram orders the temperatures and retains duplicates, but discards their time order."]);
ask("Time sequence","A sensor records 14, 18, 24, 24, 20 and 16 °C at hours 0, 1, 4, 6, 8 and 10. At which recorded hour is a fall first observed relative to the previous reading?",timeline,times,8,
  "Read along the time axis until a lower observation occurs.","Hours 4 and 6 have equal readings. The next reading is 20 °C.","The first recorded fall is at hour 8.");
ask("A fifth tally","Four route totals in a frequency table are 5, 7, 9 and 4. How many complete groups of five marks can be drawn for route C alone?",bars,[5,7,9,4,0,0],1,
  "The third route contains nine choices.","Nine is five and four more.","There is one complete tally group.");
ask("Reconstruct a row","The key is 2 | 4 means 24. A row reads 2 | 0 4 4 6 7. How many of these values are even?",leaves,leaf,4,
  "Look for every even units digit including zero.","The values are 20, 24, 24, 26 and 27.","The first four are even.");
ask("Survey of counts","The frequencies for 0, 1, 2 and 3 visits are 4, 10, 9 and 2. Make a frequency table. How many people made at least one visit?",bars,[4,10,9,2,1,0],21,
  "Exclude the zero-visit row only.","The included frequencies are 10, 9 and 2.","Their sum is 21 people.");
ask("Plot one dot","A room of floor area 55 m² receives 32 visitors. In a scatter graph with floor area on the horizontal axis, give the coordinates of its point in order.",dots,[9,0,0,0],[55,32],
  "Match each measurement to one axis.","Floor area supplies the first coordinate.","The dot is at (55, 32).","ordered");
ask("One entry per item","The key is 2 | 4 means 24. The rows are 1 | 2 3 9, 2 | 0 4 4 6 7 and 3 | 0 1. How many observations are recorded?",leaves,leaf,10,
  "Count leaves only.","The three leaf counts are 3, 5 and 2.","The total is 10 observations.");
ask("Use the right interval","At hours 1 and 4 the temperatures are 18 °C and 24 °C. A straight segment joins the points. Estimate the temperature at hour 3 in °C.",timeline,times,22,
  "Hour 3 is two thirds of the way across this interval.","Two thirds of the rise of 6 °C is 4 °C.","Add to 18 °C to obtain 22 °C.");

const sets="Twenty rooms are surveyed. Set A contains 10 rooms of at least 60 m². Set B contains 9 rooms with at least 30 visitors. Eight rooms belong to both. ";
section("Organise overlapping groups",reader,10,[18,21,23,24],
  "A Venn diagram makes an overlap visible. A two-way table shows the same four groups as separate cells. In either case check that the regions account for every item exactly once.",
  ["A club survey","In 30 replies, 14 choose chess and 12 choose coding. Five choose both. The union has ~14+12-5=21~ members. The other nine choose neither."]);
ask("Floor area only",sets+"How many belong to A only?",cross,rooms,2,
  "Remove rooms that also have at least 30 visitors.","Set A has ten members, including the eight in both sets.","The number in A only is ~10-8=2~.");
ask("Either condition",sets+"How many meet at least one condition?",cross,rooms,11,
  "Take out one extra count of the intersection.","The sum 19 includes each of the eight shared rooms twice.","The union contains ~19-8=11~ rooms.");
ask("Neither condition",sets+"How many rooms have area below 60 m² and fewer than 30 visitors?",cross,rooms,9,
  "Find how many are outside the union.","There are 11 rooms in one or both sets.","The remaining ~20-11=9~ satisfy neither condition.");
const depth="A stream is 8, 12, 18, 16, 22 and 26 cm deep at 08:00, 10:00, 12:00, 14:00, 16:00 and 18:00. ";
ask("Morning trend",depth+"Draw the time series. How much has the depth increased by noon from the first reading, in cm?",timeline,[1,2,100,1,1],10,
  "Compare noon with 08:00.","The readings are 18 cm and 8 cm.","The increase is 10 cm.");
ask("After noon",depth+"How many recorded depths after noon exceed 20 cm?",timeline,[1,4,100,1,1],2,
  "Compare the last three readings with the threshold.","They are 16, 22 and 26 cm.","The last two exceed 20 cm.");
ask("An estimate",depth+"What should a straight join show at 15:30, in centimetres?",timeline,[1,4,75,1,1],20.5,
  "Locate 15:30 between 14:00 and 16:00.","Three quarters of the change from 16 to 22 cm is 4.5 cm.","The estimate is ~16+4.5=20.5~ cm.");
ask("Rebuild the two-way table",sets+"Use the table to list counts for both, A only, B only and neither in that order.",cross,[60,30,1,0],[8,2,1,9],
  "The intersection goes in the first cell only.","A only is 2 and B only is 1. Together with the eight shared rooms this accounts for 11.","The last cell contains nine. The counts 8, 2, 1, 9 total twenty.","ordered");
section("Compare numbers and shares",reader,8,[25,27,29,30],
  "A display that compares actual totals may answer a different question from a display that compares percentages. For an infographic, state the source, the total and the meaning of every symbol.",
  ["Two groups","A group with 12 successes in 30 trials has more successes than a group with 10 in 20. Their percentages are 40% and 50%. The second group has the higher success rate."]);
const travel="Classes A, B and C record walkers and riders respectively as (12, 18), (16, 14) and (14, 10). ";
ask("A dual chart",travel+"Which class has the greatest number of walkers?",paired,[4,0,1,0,0],"B",
  "Use the first bar of each pair.","The walking counts are 12, 16 and 14.","Class B has 16 walkers, the largest count.",["A","B","C"]);
ask("A compound chart",travel+"Which class has the shortest complete stacked bar?",paired,[4,1,1,0,0],"C",
  "Combine both parts at each position.","The totals are 30, 30 and 24.","Class C has the smallest total.",["A","B","C"]);
ask("The first pie",travel+"Find the walking angle for class B in degrees.",twins,[16,14,0,14,10,0,0,0],192,
  "Class B contains 30 pupils.","A pupil in B represents 12°.","The walking sector measures ~16\\times12°=192°~.");
ask("The second pie",travel+"Find the walking angle for class C in degrees.",twins,[16,14,0,14,10,0,0,0],210,
  "Use C’s own total.","Each of its 24 pupils represents 15°.","The angle is ~14\\times15°=210°~.");
ask("An infographic test","A reading poster gives 30 of 40 ten-year-olds, 36 of 60 eleven-year-olds and 50 of 100 twelve-year-olds as reading for fun. Which age group has the highest percentage?", "s7EvidencePoster",[1,0,0,0],"Age 10",
  "Check the sample size behind each count.","The corresponding percentages are 75%, 60% and 50%.","The ten-year-olds have the greatest proportion.",["Age 10","Age 11","Age 12"]);
ask("Check a headline",travel+"A report says B has both the greatest number and greatest proportion of walkers. Is the whole claim justified?",twins,[16,14,0,14,10,0,0,0],"No",
  "Compare the headcounts and pie angles for B and C.","B has more walkers but C’s angle of 210° exceeds B’s 192°.","B leads only on count, so the claim fails.",["Yes","No"]);
section("Keep the individual values",reader,8,[31,33,36],
  "Draw a stem-and-leaf diagram with a key. Check for lost repeats and zeros. A diagram with every observation lets you count values above a cut even when it passes through a row.",
  ["Recover a count","With unit leaves, 4 | 0 1 1 8 means 40, 41, 41 and 48. Exactly three values are greater than 40."]);
const row="Use key 2 | 8 means 28. The rows are 2 | 8, 3 | 0 2 4 7 7 7 9 and 4 | 0 1 5. ";
const score=[2,0,1,0,35,0];
ask("The number of scores",row+"How many scores are represented?",leaves,score,11,
  "Count each leaf including both zero leaves.","There are one, seven and three leaves.","The total is eleven.");
ask("A frequency from leaves",row+"How many values are exactly 37?",leaves,score,3,
  "Read stem 3 only.","There are three copies of 7 in that row.","The frequency of 37 is three.");
ask("Within a row",row+"How many values satisfy ~32\\le x<39~?",leaves,score,5,
  "Include 32 but stop before 39.","The qualifying values are 32, 34, 37, 37 and 37.","The count is five.");
ask("At or above the cut",row+"How many values are at least 39?",leaves,score,4,
  "Include the last leaf of the thirties.","There is one qualifying score on stem 3 and three on stem 4.","Altogether four scores qualify.");
ask("Fraction represented",row+"What fraction of scores lie in the thirties?",leaves,score,"7/11",
  "Compare the length of the middle row with the whole list.","Seven values have stem 3.","There are 11 values, giving ~7/11~.");
ask("A new score",row+"One additional score of 35 is added. How many leaves will stem 3 now have?",leaves,score,8,
  "Insert a leaf 5 after the 4.","The previous count on stem 3 was seven.","Adding one gives eight leaves.");

section("Test a pattern",graph,9,[39,40,42,43],
  "Use pairs from the same units of observation. Describe the general direction and identify points that do not follow the pattern. An association alone does not establish cause.",
  ["Pairs stay together","For rooms of 25, 40 and 50 m² with 12, 19 and 26 visitors, plot (25, 12), (40, 19) and (50, 26). The points rise overall. Sorting each column independently would risk losing the original pairs."]);
const games="Three teams A, B and C have wins and losses (9, 3), (7, 5) and (6, 6). ";
ask("Read adjacent bars",games+"How many more games does A win than C?",paired,[2,0,1,0,0],3,
  "Compare the first value from each pair.","A has nine wins and C has six.","The difference is three wins.");
ask("Read a stack",games+"In B’s compound bar the lower piece reaches 7. What height does the entire bar reach?",paired,[2,1,2,0,0],12,
  "Use all games to make the stack.","Team B has seven wins and five losses.","Its combined height is ~7+5=12~.");
ask("Compare the stacks",games+"What fraction of all games recorded for the three teams are wins? Count each recorded result once.",paired,[2,1,3,0,0],"11/18",
  "Pool the three win counts and all the results.","There are 22 wins in 36 recorded results.","The fraction simplifies to ~11/18~.");
const points="Room areas in m² and first-hour visitor counts include (22, 12), (35, 20), (48, 28), (60, 34), (72, 40), (90, 46) and (92, 12). ";
ask("Direction of association",points+"Sketch the points. What is the general association for the first six?",dots,[6,0,0,1],"Positive",
  "Read from smaller to larger areas.","The first six visitor counts increase as the area increases.","The general association is positive.",["Positive","Negative","No visible direction"]);
ask("Check an unusual point",points+"Which room area in m² has an unusually small count compared with other large rooms?",dots,[20,1,0,0],92,
  "Look for a low point on the right.","A 90 m² room has 46 visitors, but a nearby size has only 12.","The point at 92 m² is unusual.");
ask("Avoid an unsupported conclusion",points+"Do these observations alone show that making a room larger will cause more people to visit?",dots,[19,1,0,0],"No",
  "Consider another feature that could influence both measurements.","A popular exhibit might be assigned a larger room. Location could affect attendance.","The plot shows an association but cannot establish the proposed cause.",["Yes","No"]);
ask("A prediction to check","A simple prediction rule is one visitor for every 2 m². The room of 92 m² actually receives 12 visitors. By how many does the prediction exceed the recorded count?",dots,[20,1,1,0],34,
  "Apply the proposed rule before checking the observation.","The predicted count is ~92/2=46~.","The error is ~46-12=34~ visitors. Investigate before using the rule for another room.");
section("Exit check",graph,6,[44,45,46],"Select the display, identify its units and check what it can and cannot show.");
ask("Exit · An overlap","Of 20 rooms, 10 meet the floor area condition, 9 meet the visitor condition and 11 meet at least one. Find the number meeting both.",cross,rooms,8,
  "Compare the sum of the set sizes with the union.","The two counts sum to 19 and the union is 11.","The eight extra counts come from the overlap.");
ask("Exit · A purpose","You must display first-hour visitor count against floor area for each of 20 rooms. Which diagram preserves all twenty pairs and makes the association visible?",dots,[11,1,0,0],"Scatter graph",
  "You need a separate point for each pair.","Use position on one axis for area and the other for visitor count.","A scatter graph keeps the measurements together.",["Pie chart","Scatter graph","Single tally"]);
ask("Exit · Test one record","A room measures 60 m² and has 34 visitors. Sets A and B mean at least 60 m² and at least 30 visitors respectively. Which Venn region contains this room?",cross,[60,30,1,1],"Both",
  "Check the meaning of at least at the boundary.","The area is exactly the required minimum and the visitor count exceeds 30.","Both conditions hold.",["A only","B only","Both","Neither"]);

export const dataDisplays8Deck=assemble(lowerLessons[168],groups,cards,{model:dots,seed:[9,1,0,0]},{
  hook:"Can one group of twenty rooms be shown on a scatter graph, in a table and inside two overlapping circles? Which story does each tell?",
  objective:"Choose a display to suit a statistical question, preserve paired data and interpret counts, proportions and associations.",
  success:"I can switch between a table and a diagram, justify a display choice and identify a conclusion the data cannot support.",
  codes:"8Ss.03 · 8Ss.05",
  homework:"Use the twenty fictional room records in the scatter lab. Plot the points and classify them using thresholds of 50 m² and 25 visitors. Compare a two-way table and a Venn diagram. Give one question that needs the original pairs.",
  examples,notes:[
    ["Categories","Use tallies, frequency tables or bars for counts and sectors for shares."],
    ["Two conditions","Use a Venn diagram or a Carroll diagram. Check the total once."],
    ["Time","Keep actual intervals on the horizontal axis."],
    ["Measurements","Use touching bars for continuous data in equal classes. A stem-and-leaf diagram retains individual digits."],
    ["Pairs","Describe an association on a scatter graph without assuming the cause."]
  ]
});
