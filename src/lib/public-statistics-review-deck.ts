import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const data="statistics-data-and-tables",freq="statistics-frequency-tables",averages="statistics-averages-and-range";
const stem="statistics-stem-and-leaf",grouped="statistics-grouped-data",bars="statistics-bar-charts-and-pictograms",pie="statistics-pie-charts";
const voting="A youth club asks all 60 members to vote on a weekend trip. There are 24 yes votes, 16 no votes and 20 missing replies. ";
const sessions="Morning art sessions have 18 people indoors and 12 outdoors. Afternoon sessions have 6 indoors and 14 outdoors. Each person attends once. ";
const game="Sixteen scores are 2, 0, 1, 3, 2, 2, 4, 1, 2, 0, 3, 4, 2, 1, 3 and 2. ";

// 1–10
section("Start with a clear question",data,6,[2,4,5],"Identify the kind of data and decide what missing answers allow you to conclude.",
  ["Test both extremes","Of 45 people, 17 agree, 15 disagree and 13 do not reply. Between 17 and 30 people could agree. An overall majority is possible but has not been established."]);
ask("The label on a bag","A travel bag carries a route code, a mass in kilograms and a count of handles. Which field is categorical even when it contains only digits?","dataField",[2],"Route code",
  "Ask whether subtracting two values has a useful meaning.","A code identifies a route. A count and a mass measure quantities.","The route code is a label. An average of the route codes would not describe a route.",["Route code","Mass","Count of handles"]);
ask("Choose two measurements","A coach records a runner’s bib number, race time, distance covered and number of completed laps. Which two underlying variables are continuous?","dataScale",[2,44],"Race time|Distance",
  "Consider the underlying quantity before a reading is rounded.","A bib number is a label. Completed laps form a count.","Time and distance can take intermediate values, so both are continuous.",["Bib number","Race time","Distance","Completed laps"]);
ask("A weekend question","A club asks whether members want a weekend trip and a new sports hall. Why is a single yes or no response hard to interpret?","surveyEdit",[6,3],"Two proposals are combined",
  "Imagine favouring the trip but opposing the building project.","One answer cannot express both views independently.","Ask two neutral questions so each proposal has its own response.",["Two proposals are combined","All surveys must give four options","The answers should be measurements"]);
ask("Among the replies",voting+"What percentage of those who replied chose yes?","dataReplies",[24,16,20,0],60,
  "Exclude the missing replies from this denominator.","There are 40 replies and 24 of them support the trip.","The percentage among respondents is ~100\\times24/40=60\\%~.");
ask("How many more votes?",voting+"At least how many of the missing replies must be yes for a strict majority of all members to support the trip?","dataReplies",[24,16,20,1],7,
  "A strict majority is greater than half.","More than 30 of the 60 members must support the trip, so the target is 31.","The club needs at least ~31-24=7~ more yes votes.");

section("Read the right total",data,6,[7,9],"Construct the table, compare its rows and count a union without duplication.",
  ["Check for overlap","Of 20 people, 9 work indoors and 8 work in the morning. Four are in both groups. The number in at least one of these groups is ~9+8-4=13~."]);
ask("A missing cell","Of 50 artists, 24 are indoors. Eighteen of the indoor artists attend in the morning. How many attend indoors in the afternoon?","dataTwoWay",[18,12,0,14],6,
  "Split the indoor column into the two sessions.","The morning accounts for 18 of the 24 indoor places.","The remaining ~24-18=6~ are afternoon indoor places. Adjust that cell and check the total.");
ask("All afternoon or outdoors",sessions+"How many people attend in the afternoon or work outdoors, including anyone doing both?","dataTwoWay",[18,12,6,14],32,
  "Count all afternoon participants, then only the morning outdoor participants.","There are 20 afternoon participants. Another 12 attend outdoors in the morning.","There are 32 in the union. A second check is ~50-18=32~.");
ask("Of the indoor artists",sessions+"What percentage of the indoor artists attend in the afternoon?","dataTwoWay",[18,12,6,14],25,
  "Count the indoor artists across both sessions.","Six of the 24 indoor artists attend in the afternoon.","This gives ~100\\times6/24=25\\%~.");
ask("A fair comparison",sessions+"By how many percentage points is the outdoor share higher in the afternoon than in the morning?","dataCompare",[12,18,14,6],30,
  "Let yes stand for an outdoor place and compare the two sessions separately.","The morning share is ~12/30=40\\%~. The afternoon share is ~14/20=70\\%~.","Subtract the percentages to get 30 percentage points.");
ask("Changing a booking",sessions+"Two morning participants switch from indoors to outdoors. Enter the new outdoor total and new morning total, in that order.","dataTwoWay",[18,12,6,14],[28,30],
  "Move the two places between columns within the same row.","The outdoor total rises from 26 to 28. The number of morning bookings is unchanged.","The new totals are 28 outdoors and 30 in the morning.","ordered");

section("Scores and frequencies",freq,6,[11,13,15],"Construct a frequency table, read the mode and use the frequencies as weights.",
  ["Do not average the heights","If two pupils score 1 and three score 4, the five pupils earn ~2\\times1+3\\times4=14~ points. Their mean score is ~14/5=2.8~."]);
ask("Finish a table",game+"Count scores of 1, 2 and 3. Give the three frequencies in that order.","orgList",[8,0],[3,6,3],
  "Sort the data or use a tally for each possible score.","On completing the list, scores 0 to 4 have frequencies 2, 3, 6, 3 and 2.","The requested frequencies are 3, 6 and 3. Zero scores are separate observations.","ordered");
ask("A careful tally",game+"How many players scored strictly more than 2 points?","orgList",[16,1],5,
  "Do not include players who scored exactly 2.","Three players scored 3 and two scored 4.","A total of ~3+2=5~ players scored above 2.");
ask("Separate the mode",game+"A pupil writes that the mode is 6. Give the correct modal score, followed by its frequency.","orgList",[16,0],[2,6],
  "Locate the highest frequency and read its score.","Six is the number of observations in the busiest row.","The score in that row is 2, so enter 2 then 6.","ordered");
ask("Split points","A puzzle has four tasks. Each task earns 0, half a point or 1 point. How many different total scores can be achieved?","dataSteps",[4,2],9,
  "Include the zero total.","The totals from 0 to 4 have step size 0.5, giving eight intervals.","There are nine possible totals including both ends. These scores are discrete.");
ask("A missing score",game+"One further player joins. The new mean score of the 17 players is exactly 2. What did the newcomer score?","orgList",[16,1],2,
  "Find the old total using the frequencies and compare it with the required total.","The original points total is ~0+3+12+9+8=32~. The required total is ~17\\times2=34~.","The newcomer earned ~34-32=2~ points.");

const times="Waiting times in minutes are 2, 5, 8, 9, 10, 10, 12, 14, 15, 16, 18, 19, 20, 22, 25 and 29. ";
const pair="Sample A contains 12, 14, 14, 18, 21, 21, 24, 27, 29, 30, 32 and 36. Sample B contains 11, 19, 20, 21, 23, 23, 27, 31, 35 and 39. ";
section("Test a grouping",grouped,6,[16,19],"Account for repeated boundary values and identify what can be estimated after grouping.",
  ["Equality belongs on one side","With intervals ~5\\le t<10~ and ~10\\le t<15~, two records of exactly 10 go in the second interval. The first interval ends just before 10."]);
ask("Transfer at a boundary",times+"The first class changes from ~0\\le t<10~ to ~0<t\\le10~. By how much does its frequency increase?","orgClass",[10,0],2,
  "Check both endpoints and keep repeated entries.","There are no zeros. Two waits are exactly 10 minutes.","Both tens enter the class. Its frequency increases from four to six.");
ask("Equal-width classes",times+"Use width 5 and include each lower endpoint. Give the frequencies for the two classes starting at 10 and 15, in order.","orgClass",[5,0],[4,4],
  "Sort the readings into intervals from 10 up to 15 and from 15 up to 20.","The first contains 10, 10, 12 and 14. The next contains 15, 16, 18 and 19.","Both frequencies are 4. The value 20 belongs to the next class.","ordered");
ask("A grouped proportion",times+"What percentage of these waits are at least 20 minutes?","orgClass",[5,0],25,
  "Combine the two upper classes.","There are four such waits, namely 20, 22, 25 and 29 minutes.","The percentage is ~100\\times4/16=25\\%~.");
ask("A midpoint estimate","The frequencies in successive five-minute classes starting at zero are 1, 3, 4, 4, 2 and 2. Estimate the mean in minutes to two decimal places.","orgMean",[5,0],15.31,
  "Use 2.5 for the first midpoint and add five for each next midpoint.","The weighted sum is ~2.5+22.5+50+70+45+55=245~. There are 16 waits.","The midpoint estimate is ~245/16=15.3125~, or 15.31 minutes.");
ask("What was lost?","A table has only the six class frequencies 1, 3, 4, 4, 2 and 2 in consecutive five-minute intervals. Which quantity can you determine exactly?","orgMean",[5,0],"The total number of waits",
  "Try changing one wait while leaving it in its class.","Different values in the same class may change the mean or the maximum without changing the table.","The sum of the frequencies is always 16. The actual maximum and exact mean need more information.",["The maximum wait","The exact mean","The total number of waits"]);

section("Compare two distributions",stem,6,[21,22,25],"Check each key, sort outwards from the stem and compare medians, ranges and shares.",
  ["Read a left row","If the left leaves are printed 8 5 5 against stem 3, read outwards to obtain 35, 35 and 38 when the leaf is the units digit. Keep the repeated five."]);
ask("Two keys, two scales","The same symbols 3 | 2 are read with two keys. The first key uses 2 | 7 for 27 seconds. The second uses 2 | 7 for 2.7 seconds. Give both readings of 3 | 2 in seconds, in order.","orgStem",[4,12,1],[32,3.2],
  "Identify the place value of a leaf each time.","The first leaf is in units, the second in tenths.","The two readings are 32 seconds and 3.2 seconds.","ordered");
ask("An empty row","Use stems 1, 2, 3 and 4 for 11, 16, 17, 17, 32, 33, 35, 39 and 40. Which stem should have no leaves?","orgStem",[3,9,1],2,
  "Every stem covers a complete decade.","There are four values in the teens and four in the thirties. One value is 40.","Keep the empty stem 2 to show the gap. The value 40 needs a zero leaf.");
ask("How many leaves?",pair+"Draw a back-to-back diagram. How many leaves appear on stem 2 across both sides?","orgPair",[1],10,
  "Count all values from 20 up to 29 in each sample.","A has 21, 21, 24, 27 and 29. B has 20, 21, 23, 23 and 27.","There are ten leaves on that stem. Equal frequencies need not give equal proportions.");
ask("Compare the middles",pair+"Find the median of B minus the median of A.","orgPair",[1],0.5,
  "The two sample sizes give different middle positions.","In A, positions six and seven give ~ (21+24)/2=22.5~. In B, positions five and six both hold 23.","The difference is ~23-22.5=0.5~.");
ask("Compare the spreads",pair+"By how much does the larger range exceed the smaller?","orgPair",[1],4,
  "Use the extremes of each sample separately.","A has range ~36-12=24~. B has range ~39-11=28~.","B’s range is four units larger. A larger range does not by itself determine a larger median.");

section("Check a picture against its data",bars,5,[26,29],"Choose the key before drawing, and preserve the total across three different displays.",
  ["Count whole equivalents","A row of three full symbols and three quarters counts as 3.75 symbols. With a key of 12, that represents ~3.75\\times12=45~ items."]);
ask("A community garden","The three beds supply 30, 45 and 15 seedlings. A square stands for 12 seedlings. Enter the exact symbol counts for the three beds in order.","chartIcons",[12,10,15,5],[2.5,3.75,1.25],
  "Find the value of one quarter-strip.","Each strip stands for three seedlings, so the beds require 10, 15 and 5 strips.","Dividing by four gives 2½, 3¾ and 1¼ squares.","ordered");
ask("Repair a pictogram","One square represents 12 seedlings. Instead of the exact totals 30, 45 and 15 a display uses 3, 4 and 1 whole squares. How many extra seedlings does it show overall?","chartIcons",[12,12,16,4],6,
  "Compare the two grand totals.","The data give ~30+45+15=90~ seedlings. Eight whole squares represent 96.","The display overstates the total by six seedlings.");
ask("A new key","A gardener doubles the key from 12 to 24 seedlings. With exact fractions allowed, what happens to the number of symbols for the same 30 seedlings?","chartIcons",[24,5,4,12],"It halves",
  "Divide the same count by two different keys.","The row used to need 2½ squares. It now needs 1¼ squares.","Doubling the value of each square halves the number required.",["It doubles","It halves","It stays fixed"]);
ask("Switch the survey","A class has 9 bus travellers, 6 walkers and 5 cyclists. Draw a pictogram using four people per symbol and then a pie chart. Give the number of bus symbols followed by the bus angle in degrees.","chartPoll",[9,6,5,1],[2.25,162],
  "The key controls the pictogram. The total number of travellers controls the pie chart.","The bus row requires ~9/4=2.25~ symbols. Nine of the twenty travellers take the bus.","The angle is ~360^\\circ\\times9/20=162^\\circ~. Enter 2.25 then 162.","ordered");
ask("A survey grows","A survey has 9 bus travellers, 6 walkers and 5 cyclists. Five new walkers join. The number of bus travellers stays the same. By how many degrees does the bus sector shrink?","chartPoll",[9,11,5,3],32.4,
  "Use a new sample total but keep the bus frequency fixed.","The original angle was ~360^\\circ\\times9/20=162^\\circ~. Now it is ~360^\\circ\\times9/25=129.6^\\circ~.","The angle falls by ~162^\\circ-129.6^\\circ=32.4^\\circ~.");

section("Audit the comparison",bars,5,[31,34],"Check the scale, baseline and denominator before accepting a claim.",
  ["One extra bar","If a stacked bar has total 45 and its first segment represents 27, the second represents 18. On a paired chart the two bars would start at zero and end at 27 and 18."]);
ask("Twice as popular?","Two activities attract 48 and 56 visitors. A bar chart starts at 40. Enter the apparent height ratio, second to first, and then the true count ratio. Use exact numbers or fractions.","chartAxis",[48,56,40],"2,7/6",
  "Use the visible lengths first and the printed counts second.","The visible lengths are 8 and 16, so their ratio is 2.","The count ratio is ~56/48=7/6~. The second count is only about 17% larger.","ordered");
ask("Fix the comparison","A club compares attendance counts of 48 and 56 by bar lengths. Which single change makes the bar-length ratio equal to the attendance ratio?","chartAxis",[48,56,40],"Start both bars at zero",
  "Try the different starting values.","Changing width or colour does not restore the missing length.","With a zero baseline, the visible lengths are proportional to 48 and 56.",["Make the bars wider","Start both bars at zero","Colour the taller bar red"]);
ask("Session totals","Stacked bars for Monday, Tuesday and Wednesday end at 20, 24 and 32. Their lower segments are 12, 8 and 20. What is the combined total of the upper segments?","chartBars",[4,2,4],36,
  "Find each upper segment by subtraction.","The three segment sizes are 8, 16 and 12.","The upper segments together represent 36 visitors.");
ask("One vote for each visitor","Among 140 visitors, 40% voted for a new café. Among 80 staff, 65% voted for it. Which group supplied more votes in favour, and by how many? Enter the positive difference in votes.","chartShares",[140,40,80,65],4,
  "Multiply each percentage by its own group size.","Visitors supplied 56 votes. Staff supplied 52.","Visitors supplied four more votes despite their smaller percentage.");
ask("A stronger claim","Group A has 18 yes and 12 no votes. Group B has 15 yes and 5 no votes. Which statement is correct?","dataCompare",[18,12,15,5],"B has a larger yes share",
  "Calculate a rate for each group.","A has ~18/30=60\\%~ in favour. B has ~15/20=75\\%~.","B has the higher proportion. A has more individual yes votes.",["The proportions are equal","A has a larger yes share","B has a larger yes share"]);

const week="Daily loans from Monday to Saturday are 12, 18, 15, 15, 24 and 21. ";
section("A sensible conclusion",averages,5,[37,39],"Use the order of the observations and a suitable summary to test a news story.",
  ["Compare blocks fairly","In three days a stall sold 72 tickets. In two more days it sold 54 tickets. The second daily mean is larger because ~54/2=27~ and ~72/3=24~."]);
ask("Early and late",week+"Compare the mean of the last three days with the mean of the first three. How much higher is the later mean?","chartTime",[1,6,1],5,
  "Sum the first three observations separately from the other three.","The groups total 45 and 60 loans. Divide each total by three.","The daily means are 15 and 20, so the increase is five loans per day.");
ask("Mean or median?",week+"Give the mean and then the median of the six daily counts.","chartTime",[1,6,0],[17.5,16.5],
  "Use all readings for the mean. Order the six observations for the median.","The sum is 105, giving a mean of 17.5. In order the counts are 12, 15, 15, 18, 21 and 24.","The median is halfway between 15 and 18, so enter 17.5 then 16.5.","ordered");
ask("A percentage change",week+"Find the percentage change from Thursday to Saturday, using Thursday as the baseline.","chartTime",[4,6,1],40,
  "Read the two endpoints only.","The count rises from 15 to 21, an increase of six.","The percentage increase is ~100\\times6/15=40\\%~.");
ask("A tempting prediction",week+"A pupil predicts 27 on Sunday by adding the average rise from Thursday to Saturday to Saturday’s figure. What would that rule actually predict?","chartTime",[4,6,1],24,
  "Count the intervals from Thursday to Saturday.","The rise of six occurred across two days, giving three per day.","The rule predicts ~21+3=24~. Its prediction is not an observation.");
ask("What can be reported?",week+"Which two statements follow from these six readings alone?","chartTime",[2,6,1],"The range is 12|Exactly three days exceed 15",
  "Test each statement against the list, including repeated values.","The largest count is 24 and the smallest is 12. The counts above 15 are 18, 24 and 21.","The range is 12 and exactly three counts exceed 15. Neither a cause nor next week’s pattern is given.",["The range is 12","A new app caused the peak","Exactly three days exceed 15","Next week will be busier"]);

// 41–46 · Two independent challenges, written for Arena.
const heights="The bars for scores 0, 1, 2, 3 and 4 are respectively 1, 3, 6, 4 and 2 grid steps tall. ";
section("Challenge · Recover the scale",freq,5,[41,43],"Find a missing scale from the total number of players. Use the same scale to check a claim about the scores.",
  ["Recover one grid step","If three bars have heights 2, 5 and 1 grid steps and represent 32 players, the eight steps represent 32. Each step stands for four players."]);
ask("Start with the head count",heights+"There are 80 players altogether. Rebuild the frequency axis. How many players does a single grid step represent?","chartScores",[1,2],5,
  "Count the total height of all five bars in grid steps.","The heights total ~1+3+6+4+2=16~ steps. All 80 players are included once.","One step represents ~80/16=5~ players. Set this scale in the model.");
ask("Who reached the target?",heights+"There are 80 players. How many score at least 3 points?","chartScores",[5,3],30,
  "Both 3 and 4 qualify. Use the number of players in each step.","Each step represents five players. The two relevant bars are four and two steps tall.","The count is ~(4+2)\\times5=30~ players.");
ask("The team’s total",heights+"There are 80 players. Find the total points scored by all players.","chartScores",[5,0],175,
  "Multiply each score by the number of players achieving it.","The frequencies are 5, 15, 30, 20 and 10. Check that they add to 80.","The total points are ~0+15+2\\times30+3\\times20+4\\times10=175~. The first five players add no points.");

const vote="A pie chart of 90 votes has three sectors. The sector for A exceeds B by 48°. The sector for C is 120°. ";
section("Challenge · Recover the votes",pie,5,[44,45,46],"Turn a difference of angles into a difference of counts, then recover both frequencies.",
  ["Use the gap","If two sectors differ by 36° in a survey of 70, the gap is a tenth of the circle, so the counts differ by seven."]);
ask("A difference in sectors",vote+"How many more votes does A receive than B? The lab starts with three equal groups to adjust.","chartPie",[30,30,30],12,
  "The same conversion factor works for an angle gap.","Each vote represents ~360^\\circ/90=4^\\circ~.","The difference is ~48/4=12~ votes.");
ask("Restore both groups",vote+"Find the counts for A and B, in that order. Adjust the lab to draw the completed chart.","chartPie",[30,30,30],[36,24],
  "Remove the votes for C. Use the sum and difference of A and B.","C has ~120/4=30~ votes, so A and B total 60. A has twelve more than B.","Take 12 from 60 and halve the remainder to find B has 24. A has 36. Their angles are 144° and 96°.","ordered");
ask("A recount",vote+"Three votes recorded for A should have gone to B. By how many degrees does the corrected sector for A now exceed B?","chartPie",[36,24,30],24,
  "One transfer lowers the difference in counts by two votes.","Each vote represents 4°. The original gap was twelve votes. Three transfers reduce it by six.","A lead of six votes represents ~6\\times4^\\circ=24^\\circ~.");

section("Exit check",data,5,[47,48,49],"Check a sample, a stem key and the scale of a circular display without hints.");
ask("Exit · A fair sample","A town wants to estimate the proportion of residents who walk to school or work. Which plan gives all residents the best chance of inclusion?","dataSample",[1,3],"Choose randomly from a complete register",
  "Look for a plan that can include walkers and non-walkers in every area.","A bus queue omits many walkers. One street may be unusually close to a school.","A random sample from a complete register gives every resident a chance of selection.",["Ask one bus queue","Visit only the nearest street","Choose randomly from a complete register"]);
ask("Exit · Read the gap","A stem diagram uses 2 | 7 for 2.7 minutes. Its lowest entry is 1 | 2 and highest entry is 3 | 6. Calculate the range in minutes.","orgStem",[4,12,1],2.4,
  "Decode the smallest and largest readings with the same key.","The two readings are 1.2 and 3.6 minutes.","The range is ~3.6-1.2=2.4~ minutes.");
ask("Exit · Check the angle","Of 72 club members, 11 vote to meet on a Saturday. What is the angle in degrees for this option?","chartTurn",[11,72,0,30],55,
  "Divide 360° by the total number of members.","Each member accounts for five degrees.","The sector measures ~11\\times5^\\circ=55^\\circ~.");

export const statisticsReviewDeck=assemble(course[24],groups,cards,{model:"chartScores",seed:[1,2]},{
  hook:"The labels on a frequency axis have faded. You still know how many people took part. Can you reconstruct the scale from the heights of the bars?",
  objective:"Review collecting, organising and displaying data. Choose a suitable representation, recover missing information and use the data to assess a claim.",
  success:"I can justify my denominator, check a frequency total, draw an accurate display and explain what the evidence does and does not establish.",
  codes:"C9.1 / E9.1 · C9.2 / E9.2 · C9.3 / E9.3 · C9.4 / E9.4",
  homework:"Use the scores in the first challenge. Draw the frequency chart and a pie chart for the same group. Calculate the median score and check it using the cumulative counts. Write a short claim that is true for these players but might fail for the next group.",
  examples,
  notes:[
    ["Collect","Distinguish labels, counts and measurements. Ask one clear question at a time. Check who was selected, who replied and who is missing."],
    ["Organise","Count each response once. Cover every boundary without overlap. In a two-way table check the grand total in two directions."],
    ["Summarise","Find a median in order. Use the frequencies as weights for the mean. With grouped measurements, midpoint calculations usually give estimates."],
    ["Draw","Include a title, units and a consistent scale. Use a key for symbols and stems. Make bars equally wide. In a pie chart, one complete turn represents the whole group."],
    ["Compare","Keep the correct denominator. Record the unit of a difference. Read values and dates before describing a trend."],
    ["Check","Rebuild a missing scale from the total frequency. Convert sector differences using the same degrees per observation. Check the full turn and original sample size."]
  ]
});
