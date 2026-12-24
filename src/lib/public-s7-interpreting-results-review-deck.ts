import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data",averages="lower-0862-s7-averages-range";

section("Check the margins",reader,9,[1,2,3,4,5],"Link two labels to a count and test the totals in two directions.",
  ["A missing walker","Of 24 Red pupils, 15 ride. Nine walk. If 20 walk overall, there must be 11 Blue walkers. A check uses the walk column, where ~9+11=20~."]);
ask("Recover one entry","The Red team has 27 pupils. Eleven ride and everyone else walks. How many Red pupils walk?","s7TravelTable",[16,11,8,10,1,0],16,
  "The row accounts for all Red pupils.","Remove the eleven riders from 27.","Sixteen pupils are Red walkers.");
ask("An independent check","Twenty-six pupils walk to an event. Seventeen of these are Red. The Blue team has 20 pupils. Give the number of Blue walkers and Blue riders.","s7TravelTable",[17,6,9,11,3,0],[9,11],
  "Use the column before the row.","The walk column leaves nine Blue walkers.","The Blue row then gives eleven riders.","ordered");
ask("Use the grand total","There are 55 pupils in two teams. Red has 12 walkers and 13 riders. Blue has 18 walkers. Give Blue's team size, Blue riders and the total number of riders.","s7TravelTable",[12,13,18,12,4,0],[30,12,25],
  "Complete the Red row before finding the Blue total.","There are 25 in Red and 30 in Blue. Subtract 18 to get 12 Blue riders.","The total riders are thirteen plus twelve, or 25.","ordered");
ask("Read the key","Class A has a walking bar at 12 and a riding bar at 18. Give the class size, then the difference between the two counts.","s7SurveyBars",[4,0,1,0,0],[30,6],
  "One bar represents one travel method.","Add both counts for 30 pupils.","The riding bar is taller by six pupils.","ordered");
ask("From dual to stacked","Class B has 16 walkers and 14 riders. If walkers go below riders, give the join and top of the stacked bar.","s7SurveyBars",[4,0,2,0,0],[16,30],
  "The lower segment starts at zero.","The walking part ends at 16.","Add 14 to reach 30. Try stacking the bars to check.","ordered");

section("Counts, shares and displays",collect,14,[6,7,8,9,10,11,12,13,14],"Compare like quantities and explain how a display should answer a particular question.",
  ["A useful label","A bar labelled 18 walkers has a different meaning from a bar labelled 18% walking. Include the unit and the survey size. To turn a count into a share, divide by the number in that group."]);
ask("Reverse a stack","Class C has a stacked travel bar reaching 24, with the walking part ending at 14. Give the numbers who walk and ride, in order.","s7SurveyBars",[4,1,3,0,0],[14,10],
  "The top of the bar includes both parts.","There are 14 walkers.","Subtract 14 from 24 to obtain ten riders.","ordered");
ask("Add three classes","Walker counts are 12, 16, 14 and rider counts are 18, 14, 10. Give the walker total, rider total and number surveyed.","s7SurveyBars",[4,1,1,0,0],[42,42,84],
  "Follow one pattern at a time.","Each travel group totals 42 pupils.","Together they account for 84 pupils.","ordered");
ask("Compare two shares","In A, 12 of 30 walk. In a new sample D, 18 of 60 walk. Give the percentages for A and D, then the gap in percentage points.","s7TravelTable",[12,18,18,42,0,0],[40,30,10],
  "Represent A as Red and D as Blue. Each row has its own total.","Walking accounts for 40% of A and 30% of D.","The difference is ten percentage points even though D has more walkers.","ordered");
ask("Correct a return","A class has 16 walkers and 14 riders. Two originally counted as walkers actually rode. Give the corrected walker count, rider count and total.","s7TravelTable",[16,14,14,10,0,0],[14,16,30],
  "Use the Red row for the class. No pupil has been added.","Subtract two from walkers and add two to riders.","The counts are now 14 and 16. Their total is still 30.","ordered");
ask("Scale a prediction","On a trial day, 12 of 30 pupils walk. If the share stays the same in a group of 90, predict the number who walk and the number who ride.","s7SurveyBars",[4,0,1,0,0],[36,54],
  "The new group is three times as large.","Multiply twelve by three for 36 walkers.","The remaining 54 would ride. This assumes the same proportions.","ordered");
ask("One circle","Pupils each choose one of three sports. Which chart shows each category as an angle in one complete turn?","s7WafflePie",[20,12,8,0,0,0],"A pie chart",
  "The options are separate parts of the same whole.","Each share of the responses occupies the same share of 360°.","A pie chart shows these sectors.",["A line graph","A pie chart","A scatter graph"]);
ask("Two kinds of sales","A stall manager compares sales of fruit and plain cakes at three stalls. Both kinds should be measured from zero within each stall. Which chart fits?","s7SurveyBars",[10,0,1,0,0],"A dual bar chart",
  "Use the key to separate the two series.","A pair of bars compares the heights directly.","The second part of a compound bar would start at the first part's top.",["A dual bar chart","A compound bar chart","One pie per cake"]);
ask("Visits by day","The library records its daily visits in order across six consecutive days. Which display best emphasises changes from day to day?","chartTime",[1,6,1],"A time series line graph",
  "The order of observations matters.","Place equally spaced dates horizontally.","A line graph shows changes between successive counts.",["A time series line graph","A pie with no dates","A Venn diagram"]);
ask("Height groups","For measured heights in metres, the first two intervals are ~1.2\\leq h<1.4~ and ~1.4\\leq h<1.6~. Where does 1.40 m belong?","s7WaitGroups",[1,18,1],"Only in the second interval",
  "Use the same boundary rule as in the waiting-time diagram.","The first group excludes 1.40 m and the next group begins there.","Record it once in the second interval.",["In both groups","Only in the first interval","Only in the second interval"]);

section("Read the recipe",collect,10,[15,16,17,18,19],"Read volumes from bars, compare mixtures and test a proposed change.",
  ["Up to the line","A bottle holds 240 mL. The juice reaches the 90 mL mark and water fills the rest. The water segment spans ~240-90=150~ mL. A second bottle with the same ingredients can have a different juice percentage."]);
ask("A measured drink","In drink A the juice segment ends at 150 mL. The whole bar reaches 250 mL. Give the volume of juice and the volume of water in mL.","s7SurveyBars",[5,1,1,0,0],[150,100],
  "Measure the height of each segment.","The juice starts at zero and ends at 150.","The water fills the gap from 150 to 250, a volume of 100 mL.","ordered");
ask("Compare bottle sizes","B contains 80 mL of juice and 120 mL of water. C contains 120 mL of juice and 180 mL of water. Give the two totals in mL, B then C.","s7SurveyBars",[5,0,2,0,0],[200,300],
  "Stack each pair of bars.","B has a total of ~80+120=200~ mL.","C has a total of ~120+180=300~ mL.","ordered");
ask("Which is stronger?","B contains 80 mL of juice in 200 mL of drink. C contains 120 mL in 300 mL. Give the juice percentages for B and C.","s7SurveyBars",[5,1,3,0,0],[40,40],
  "Compare the same amount of each drink.","For every 100 mL of B there are 40 mL of juice.","For every 100 mL of C there are also 40 mL of juice. Both are 40% juice.","ordered");
ask("Top up B","B starts with 80 mL of juice and 120 mL of water. Add 10 mL of water. Where are the join and top of its bar now, in mL, with juice below water?","s7SurveyBars",[5,1,2,0,0],[80,210],
  "Change the second value in B by ten.","The amount of juice is fixed at 80 mL.","The water now makes 130 mL. Together they reach 210 mL.","ordered");
ask("One jug","Pour three original drinks into a jug. Their juice volumes are 150, 80 and 120 mL. Their water volumes are 100, 120 and 180 mL. Give the juice, water and total volumes in mL.","s7SurveyBars",[5,0,1,0,0],[350,400,750],
  "Add each ingredient separately.","The juice totals 350 mL and the water totals 400 mL.","The jug holds 750 mL. Check by adding the three drink totals.","ordered");

section("Parts and pairs",reader,13,[20,21,22,23,24,25,26,27],"Distinguish shares of one total from pairs of measurements on individuals.",
  ["Match the question","In a vote of 40 people, 10 votes occupy one quarter of a pie, an angle of 90°. For a different question about practice and performance, keep each player's time together with that player's score. Plot one point per player."]);
ask("Count directly","Which display lets you read the size of each group by counting equal squares, one square for each pupil?","s7WafflePie",[16,10,14,0,1,0],"A waffle diagram",
  "Look for a display built from cells.","A cell represents one response.","A waffle diagram can show both the counts and the shares.",["A scatter graph","A waffle diagram","A time series"]);
ask("Plot a player","Practice time in hours is on the horizontal axis. Hits in 20 tries are on the vertical axis. A player trained for six hours and hit the target 15 times. Enter the two coordinates in order.","s7PlotPairs",[2,6,10,0,0],[6,15],
  "Place time first.","Move across to six hours.","Move up to 15 hits. The point is ~(6,15)~.","ordered");
ask("Read the trend","At practice times of 1, 2, 3, 4, 5, 6, 7 and 8 hours, different players recorded 4, 5, 9, 8, 12, 15, 14 and 18 hits. What does the scatter graph suggest?","s7PlotPairs",[2,3,9,1,0],"More practice generally goes with more hits",
  "Compare the left and right groups of points.","The points tend to rise, with some exceptions.","A positive association allows exceptions and does not prove cause.",["Each extra hour guarantees two more hits","More practice generally goes with more hits","Hits generally decrease with practice"]);
ask("Test a guide","A guide suggests twice the hours of practice plus two hits. One player practised for seven hours and scored 14 hits. Give the predicted score and the size of the prediction error.","s7PlotPairs",[2,7,16,1,1],[16,2],
  "Compare the point with the guide at seven hours.","The guide predicts ~2\\times7+2=16~ hits.","The observation is two hits below that prediction.","ordered");
ask("A survey of 50","A club records 20 votes for A, 15 for B and 15 for C. There is one vote per person. Give the percentage and pie chart angle in degrees for A.","s7WafflePie",[20,15,15,0,1,0],[40,144],
  "The circle represents all 50 votes.","Twenty out of 50 is 40%.","The angle is ~0.4\\times360=144~ degrees.","ordered");
ask("A missing count","In a survey of 50, sector B has angle 108°. A has 20 votes and the remaining votes are for C. Give the numbers of votes for B and C.","s7WafflePie",[20,15,15,1,0,0],[15,15],
  "Find B's fraction of a full turn.","B has ~108/360~ of 50, or 15 votes.","C has ~50-20-15=15~ votes.","ordered");
ask("Double the replies","Votes for A, B and C change from 20, 15 and 15 to 40, 30 and 30. Give A's new number of waffle cells at one per vote, then A's new pie angle in degrees.","s7WafflePie",[20,15,15,0,1,0],[40,144],
  "Double all three counts in the model.","A now has 40 cells out of 100.","Its share is still 40%, so the sector still measures 144°.","ordered");
ask("Keep the pairs","A pupil wants to see whether time spent practising is linked to target hits. What information should they keep for each player?","s7PlotPairs",[2,5,12,1,0],"Hours and hits for the same player",
  "Every point must describe one person.","Separate totals lose the connection between hours and hits.","Preserve both measurements for each individual.",["Only the total hits for the club","Hours and hits for the same player","Hours in order and hits sorted separately"]);

section("Report a result",averages,8,[28,29],"Use centre and spread together to judge a claim about consistency.",
  ["Compare scores","The lists 3, 5, 7 and 4, 5, 6 have the same mean of five. Their ranges are four and two. The second set has less spread."]);
ask("Report three measures","Six scores are 8, 4, 6, 10, 6 and 2. Give the mean, median and range in that order.","s7Describe",[2,0,0,0],[6,6,8],
  "Find the total, then order the scores.","The sum is 36. Dividing by six gives a mean of six. In order the scores are 2, 4, 6, 6, 8, 10.","Both middle scores are six. The range is ~10-2=8~.","ordered");
ask("A claim about the team","A team scores 8, 4, 6, 10, 6 and 2. Its coach says a mean of six shows that the team always scores close to six. Which response uses evidence about spread?","s7Describe",[2,0,1,0],"Scores span eight points, from two to ten",
  "Look at the least and greatest scores.","The average alone hides low and high scores.","The range of eight shows how far the scores extend.",["Everyone must have scored six","The mean counts the players","Scores span eight points, from two to ten"]);

section("Exit · defend a conclusion",reader,6,[30,31,32],"Check the unit, choose the denominator and explain the limits of the evidence.");
ask("Exit · recover a column","There are 35 riders. Red has 18 riders and Blue has 12 walkers. Give the number of Blue riders and the whole Blue team size.","s7TravelTable",[14,18,12,17,4,0],[17,29],
  "First complete the riders column.","Subtract 18 from 35 to find 17 Blue riders.","Blue has ~17+12=29~ pupils altogether.","ordered");
ask("Exit · a sector","In a poll, 9 of 24 pupils cycle. Find the angle in degrees for cyclists in a pie chart.","s7WafflePie",[9,10,5,0,0,0],135,
  "A full turn represents all 24 pupils.","Each pupil accounts for ~360/24=15~ degrees.","Nine pupils account for ~9\\times15=135~ degrees.");
ask("Exit · a fair conclusion","Eight players chose their own practice times. The scatter graph shows a positive association with hits. Which conclusion is justified?","s7PlotPairs",[2,8,18,1,1],"Players who practised longer tended to score more in this sample",
  "Decide what was measured and what was controlled.","The graph records a trend for these eight players.","Differences in previous experience may also matter. A prediction for every player would be too strong.",["Every player will improve after one more hour","Players who practised longer tended to score more in this sample","Only practice can affect a player's score"]);

export const resultsReviewDeck=assemble(lowerLessons[87],groups,cards,{model:"s7TravelTable",seed:[16,11,8,10,1,0]},{
  hook:"Can a bigger group have more walkers but a smaller percentage walking? Check the class totals before defending your answer.",
  objective:"Recover missing counts, compare paired and stacked bars, interpret proportions and scatter graphs, and use averages with a measure of spread.",
  success:"I can check a total two ways, explain a display and support a conclusion with evidence and a limitation.",
  codes:"7Ss.03 · 7Ss.04 · 7Ss.05",
  homework:"Invent travel counts for two groups of different sizes. Give the larger group more walkers but a smaller percentage walking. Draw a two-way table and paired bars, check each row and column and explain which group has the higher walking rate.",
  examples,notes:[
    ["Two-way table","A missing entry must agree with its row and its column."],
    ["Stacked bar","Subtract the lower boundary from the upper boundary to find a segment's size."],
    ["Share","Divide the count by its own group total. Multiply by 100 for a percentage or 360 for a sector angle in degrees."],
    ["Scatter graph","Keep both measurements from each case together. A trend may have exceptions."],
    ["Summary","Report a measure of centre with the range and say which sample you used."]
  ]
});
