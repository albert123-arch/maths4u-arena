import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data";

section("Read a pair of bars",reader,12,[1,2,4,5,6,8,10],"Read a key and a shared scale. Transfer each pair of bars into the correct row of a table.",
  ["The order in the key","For a music survey, solid means drums and striped means keys. A pair of bars at 15 and 10 means 15 chose drums and 10 chose keys. The difference is five. Add the counts only if every vote belongs to just one group."]);
ask("Why two bars?","Each box contains red and blue discs. We want to compare the red count with the blue count in each box. Which drawing gives both counts a shared baseline?","s7SurveyBars",[1,0,1,0,0],"Two bars side by side per box",
  "How will you read both heights from zero?","Give every box its own pair and use one scale.","A key identifies the two colours. The baseline is common to both counts.",
  ["One bar for all discs in each box","Two bars side by side per box","One bar for each box with blue stacked above red"]);
ask("Transfer the first row","Box A has a solid red-disc bar reaching 12 and a striped blue-disc bar reaching 8. Give the red count, blue count and row total.","s7SurveyBars",[1,0,1,0,0],[12,8,20],
  "The key gives red first.","Record 12 in the red column and eight in the blue column.","The box holds 20 discs.","ordered");
ask("Read the gap","Box B shows 6 red discs and 14 blue. Give the total and how many more are blue than red.","s7SurveyBars",[1,0,2,0,0],[20,8],
  "A total needs addition. A gap needs subtraction.","The total is 20.","Fourteen minus six gives eight extra blue discs.","ordered");
ask("Read across boxes","Red counts for A, B, C are 12, 6, 10. Blue counts are 8, 14, 16. Give the red total, blue total and overall total.","s7SurveyBars",[1,0,3,0,0],[28,38,66],
  "Follow one pattern through all three pairs.","The solid bars add to 28 and the striped bars to 38.","There are 66 discs. The three row totals also give 20 plus 20 plus 26.","ordered");
ask("Same size, different contents","The red and blue pairs for A, B, C are (12, 8), (6, 14), (10, 16). Give the common total of the two equal-size boxes, then the excess in the largest box.","s7SurveyBars",[1,0,2,0,0],[20,6],
  "Switch to stacks to compare whole boxes.","A and B each have 20 discs.","C has 26, which is six more.","ordered");
ask("A season without draws","Team A won 9 and lost 3. Team B won 7 and lost 5. Give the number played by each in order, then the difference in wins.","s7SurveyBars",[2,0,1,0,0],[12,12,2],
  "Each match is either won or lost.","Both sums give 12 matches.","A has two more wins than B.","ordered");
ask("Match record","Team C's two bars have equal height. The team played 12 matches with no draws. Give wins, losses and percentage won.","s7SurveyBars",[2,0,3,0,0],[6,6,50],
  "Equal bars divide the total equally.","Six wins and six losses make twelve.","Half the matches were won, which is 50%.","ordered");
ask("Build the results table","Three teams each play 12 matches without draws. Team A wins 9, B wins 7 and C wins 6. Give the three loss counts in order.","s7SurveyBars",[2,0,2,0,0],[3,5,6],
  "Every row must reach twelve.","Subtract nine and seven from twelve for three and five losses.","Six wins leave six losses for C.","ordered");
ask("What the key shows","The win and loss counts for teams A, B and C are (9, 3), (7, 5) and (6, 6). Which claims follow?","s7SurveyBars",[2,0,2,0,0],"A won the most.|C lost twice as often as A.",
  "Compare like bars across all three teams.","Nine is the largest win count. Six losses for C are twice A's three.","All the teams played 12 matches, and winning counts do not tell us the score in a match.",
  ["A won the most.","B played the fewest games.","C lost twice as often as A.","A scored nine goals."]);
ask("What cannot be read?","A dual bar chart records matches won and lost by each team. Which information needs a different record?","s7SurveyBars",[2,0,1,0,0],"The order in which the team won its matches",
  "Check whether the bars include dates.","The bars give counts, so you can compare wins and losses.","Many different sequences of games could produce the same two bars.",
  ["The number of wins","The order in which the team won its matches","The difference between wins and losses"]);

section("What does a difference mean?",collect,13,[11,13,14,15,17,19],"Choose comparisons that make sense. Use an equal scale and consider the group size.",
  ["Compare two readings","An air temperature of 9°C in the morning and 17°C at noon gives a rise of 8°C. Showing the readings separately makes sense. Stacking them to suggest a total temperature of 26°C would be misleading."]);
ask("Temperature difference","Day A has a morning reading of 8°C and a noon reading of 15°C. What is the rise in °C?","s7SurveyBars",[3,0,1,0,0],7,
  "Measure the gap between the two bars.","The noon reading is higher.","Subtract 8 from 15 for a rise of 7°C.");
ask("Warmest morning","Morning temperatures on A, B and C are 8°C, 11°C and 10°C. Which day has the warmest morning?","s7SurveyBars",[3,0,2,0,0],"Day B",
  "Follow just the morning bars.","The greatest of 8, 11 and 10 is 11.","This occurs on day B.",["Day A","Day B","Day C"]);
ask("Greatest rise","Morning and noon readings are A (8, 15), B (11, 16), C (10, 19) in °C. Which day shows the largest rise?","s7SurveyBars",[3,0,3,0,0],"Day C",
  "The tallest starting bar need not give the largest increase.","The rises are 7°C, 5°C and 9°C.","The largest rise is 9°C on C.",["Day A","Day B","Day C"]);
ask("Question the stack","Why keep morning and noon temperatures side by side instead of stacking them?","s7SurveyBars",[3,0,1,0,0],"Their sum is not a meaningful whole.",
  "Think about what the top of a stack represents.","The readings are taken at different times.","A total of the two temperatures is not the daily temperature. Compare the two heights directly.",
  ["The readings are recorded in the same unit.","Their sum is not a meaningful whole.","Temperatures must always be drawn as circles."]);
ask("Travel survey","Class A has 12 walkers and 18 riders, B has 16 and 14, C has 14 and 10. Which class has the highest number of walkers?","s7SurveyBars",[4,0,2,0,0],"Class B",
  "Read the first bar of each pair.","The walker counts are 12, 16 and 14.","Class B has the largest count.",["Class A","Class B","Class C"]);
ask("Compare shares","In class B, 16 of 30 pupils walk. In class C, 14 of 24 walk. Which class has the greater share walking?","s7SurveyBars",[4,0,3,0,0],"Class C",
  "Compare fractions using a common denominator.","The shares are ~16/30=32/60~ and ~14/24=35/60~.","The share is higher in C despite the smaller count.",["Class B","Class C","The same share"]);
ask("Test a claim","Class A has 12 walkers and 18 riders. Class B has 16 walkers and 14 riders. How many more pupils ride in A than in B?","s7SurveyBars",[4,0,1,0,0],4,
  "Use both striped bars.","Their heights are 18 and 14.","The difference is four pupils.");
ask("One survey is limited","Class C has more walkers than riders on the day of the count. Which conclusion needs more evidence?","s7SurveyBars",[4,0,3,0,0],"Most pupils in C walk every school day.",
  "A one-day count may change.","The comparison describes the day observed.","An everyday claim needs observations across more days.",
  ["The walkers outnumbered riders on that day.","Most pupils in C walk every school day."]);
ask("Record a pair of changes","Temperatures in °C from morning to noon go from 8 to 15, 11 to 16 and 10 to 19. Give the three rises in order and the difference between the largest and smallest rise.","s7SurveyBars",[3,0,3,0,0],[7,5,9,4],
  "Make a column of changes.","Subtract each morning value from its noon value to get seven, five and nine.","The gap between the extremes is four degrees.","ordered");

section("Read a part of a stack",reader,12,[20,21,23,24,26,27,28],"A compound bar puts parts of the same total one above the other. Measure the length of each part.",
  ["The mark at the join","A drink contains 90 mL of juice and 60 mL of water. Draw juice up to 90 and stack water up to 150. The top reading is the combined volume. The water alone measures ~150-90=60~ mL."]);
ask("Mix A","A juice and water bar has a join at 150 mL and ends at 250 mL. Juice is at the bottom. How many mL of water are in the mix?","s7SurveyBars",[5,1,1,0,0],100,
  "The water starts at the join.","The top reads 250 mL including the juice.","The water occupies 250 minus 150, or 100 mL.");
ask("Mix B","The water part of a compound bar starts at 80 mL and ends at 200 mL. Which volume is shown by the length of the water part?","s7SurveyBars",[5,1,2,0,0],"120 mL",
  "Read both ends of the segment.","Subtract 80 from 200.","The water is 120 mL. The 200 mL label is the whole mix.",["80 mL","120 mL","200 mL","280 mL"]);
ask("Mix C","Mix C has 120 mL of juice and 180 mL of water. At what value in mL does its compound bar finish?","s7SurveyBars",[5,1,3,0,0],300,
  "The two parts combine.","The join is at 120 mL.","Add another 180 mL for a total of 300 mL.");
ask("Reading and sport","A pupil spends 4 hours reading and 3 hours playing sport in separate sessions. Reading goes at the bottom. Give the join and top of the compound bar in hours.","s7SurveyBars",[6,1,1,0,0],[4,7],
  "Start at zero and build up.","The first part finishes at four hours.","Three more hours take the bar to seven.","ordered");
ask("Find the missing hours","Pupil B's bar reaches 8 hours. The first 2 are reading and the rest sport. Pupil C's reaches 7 with 5 reading. Give sport hours for B then C and their difference.","s7SurveyBars",[6,1,2,0,0],[6,2,4],
  "Subtract the bottom value in each bar.","B plays for six hours. C plays for two hours.","B spends four more hours on sport.","ordered");
ask("Total time","The bottom reading segments for A, B and C are 4, 2 and 5 hours. The tops are at 7, 8 and 7 hours. Give total reading time, sport time and combined time in hours.","s7SurveyBars",[6,1,3,0,0],[11,11,22],
  "The tops already include the lower parts.","Reading totals eleven and the tops total 22.","Sport takes ~22-11=11~ hours. The combined time is 22 hours.","ordered");
ask("A fixed total","A pupil has a 7-hour bar split into 5 reading and 2 sport. One hour moves from reading to sport. Give the new join, top and sport time in hours.","s7SurveyBars",[6,1,3,0,0],[4,7,3],
  "Moving an hour changes the join only.","Reading falls to four and sport rises to three.","The total stays at seven hours.","ordered");
ask("Two kinds of marks","A score bar reaches 25 marks, with 18 from a test at the bottom. B reaches 26 with 14 from the test. Give the task marks for A and B and the gap between the task scores.","s7SurveyBars",[7,1,2,0,0],[7,12,5],
  "Compare the lengths of the upper segments.","A earns seven task marks and B earns twelve.","The difference is five marks even though the totals differ by just one.","ordered");
ask("Three task scores","Test marks are 18, 14 and 20. The combined marks in the same order are 25, 26 and 24. Give the three different task scores in any order.","s7SurveyBars",[7,1,3,0,0],[7,12,4],
  "Subtract each test score from its own combined score.","The differences are ~25-18=7~, ~26-14=12~ and ~24-20=4~.","The upper segments have lengths seven, twelve and four marks.");

section("Choose a chart and check a claim",collect,17,[29,30,31,33,34,36,37,39],"Use a chart for its intended comparison. Decide when a top value, a gap or a share answers the question.",
  ["Counts versus shares","In class P, 16 of 20 pass. In class Q, 18 of 30 pass. Q has the larger pass count. P has the larger pass share, 80% compared with 60%. A chart of counts needs row totals before you compare percentages."]);
ask("Highest test mark","In a score chart, test marks are A 18, B 14 and C 20. Task marks are 7, 12 and 4. Who has the highest test mark?","s7SurveyBars",[7,1,1,0,0],"Pupil C",
  "Compare the joins which mark test scores.","The largest lower part reaches 20.","C leads on the test even though B leads overall.",["Pupil A","Pupil B","Pupil C"]);
ask("Choose the paired view","The task marks form the upper sections of three compound bars. What is a benefit of showing the same data as dual bars?","s7SurveyBars",[7,1,2,0,0],"The task bars all begin at zero.",
  "Switch to the paired display.","The stacked task parts start at different heights.","Putting them side by side makes their own heights directly comparable.",
  ["The task bars all begin at zero.","All pupil totals are then shown by one bar each.","The marks change to percentages."]);
ask("Increase a task score","Pupil B has 14 test marks and 12 task marks. Increase only B's task score by 3. Give the new task score, new combined score and change in the top height.","s7SurveyBars",[7,1,2,0,0],[15,29,3],
  "Set the increase for B to three.","The upper part grows from twelve to fifteen marks.","The total grows from 26 to 29, a change of three.","ordered");
ask("Same target for all","The combined marks for A, B and C are 25, 26 and 24. The target is 30. How many extra marks does each need in order?","s7SurveyBars",[7,1,1,0,0],[5,4,6],
  "Measure the gap between the top of each bar and 30.","A needs five and B needs four.","C needs six marks.","ordered");
ask("Holiday survey","Holiday totals in three districts are 30, 35 and 30. The local parts are 18, 15 and 22. Which district has the largest number of trips away?","s7SurveyBars",[8,1,2,0,0],"District B",
  "Compare the upper segments only.","The trip counts away are 12, 20 and 8.","The greatest is 20 in district B.",["District A","District B","District C"]);
ask("Result rates","Pass and retry counts are A (21, 9), B (16, 4), C (17, 8). Which group has the highest percentage passing?","s7SurveyBars",[9,1,2,0,0],"Group B",
  "Use each whole bar as its own denominator.","The pass fractions are 21 out of 30, 16 out of 20 and 17 out of 25.","The percentages are 70%, 80% and 68%. The highest is B.",["Group A","Group B","Group C"]);
ask("Cake stall","The A bar in a cake chart reaches 25. The bottom 16 are fruit cakes and the rest are plain. How many are plain?","s7SurveyBars",[10,1,1,0,0],9,
  "Count only the part above 16.","The 25 at the top includes both kinds.","The difference is nine plain cakes.");
ask("Equal totals","Cake stall B sells 12 fruit and 18 plain cakes. C sells 20 fruit and 10 plain cakes. What does the chart show? Select every correct statement.","s7SurveyBars",[10,1,3,0,0],"B and C have equal totals.|B sells eight more plain cakes than C.",
  "Compare tops, then subtract joins.","Both totals are 30. The fruit counts differ by eight.","The plain counts also differ by eight, in the opposite direction.",
  ["B and C have equal totals.","The two kinds are equally popular within C.","B sells eight more plain cakes than C.","C sells ten more fruit cakes than B."]);
ask("A sales prediction","Three stalls sell 16, 12 and 20 fruit cakes in a morning. Each stall plans to bake exactly 15 next time. Which statement is justified?","s7SurveyBars",[10,0,1,0,0],"If demand repeats, A and C would each need more than 15.",
  "A prediction must say what it assumes.","A and C sold more than 15. B sold fewer.","This is evidence for planning if demand repeats. It does not prove tomorrow's sales.",
  ["All stalls will sell exactly 15 next time.","If demand repeats, A and C would each need more than 15.","Stall B definitely needs 20 fruit cakes next time."]);
ask("A misleading drawing","A fruit bar reaches 12 and a plain bar reaches 18 for the same stall. A pupil stacks the plain part from 12 up to 18. By how many cakes is the resulting total too small?","s7SurveyBars",[10,0,2,0,0],12,
  "Compare the incorrect top with the correct sum.","The top should be at 30, since the plain part has length 18.","The drawn top at 18 falls short by twelve cakes.");
ask("Check a headline","Fruit and plain totals for stalls A, B and C are (16, 9), (12, 18), (20, 10). A headline says more fruit than plain cakes sold overall. How many more fruit cakes were sold?","s7SurveyBars",[10,0,3,0,0],11,
  "Check the headline with two complete column sums.","Fruit sales total 48. Plain sales total 37.","Fruit sales exceed plain sales by eleven cakes.");

section("Exit · read both ends",reader,6,[40,41,42],"Choose a comparison, recover a part and check a claim with totals.");
ask("Exit · compare a pair","A box holds 10 red and 16 blue discs. Give the difference in counts and the total number of discs.","s7SurveyBars",[1,0,3,0,0],[6,26],
  "Subtract for the gap and add for the whole.","The blue count exceeds the red count by six.","Together there are 26 discs.","ordered");
ask("Exit · recover a part","A compound bar has juice up to 120 mL and a total of 300 mL. Give the water volume in mL and the percentage of the drink that is water.","s7SurveyBars",[5,1,3,0,0],[180,60],
  "First obtain the length of the water segment.","Subtract 120 from 300 for 180 mL.","The share ~180/300=3/5~ is 60%.","ordered");
ask("Exit · choose a display","A coach wants to see both the total matches played by each team and the split into wins and losses, with no draws. Which chart puts the total at the top of one bar per team?","s7SurveyBars",[2,0,3,0,0],"Compound bar chart",
  "The two parts must make a whole.","Wins and losses account for every match.","Stack them for one column per team whose top shows the total.",
  ["Dual bar chart","Compound bar chart","A line through the win counts"]);

export const pairedChartsDeck=assemble(lowerLessons[82],groups,cards,{model:"s7SurveyBars",seed:[1,0,1,0,0]},{
  hook:"Two stalls have the same total sales. Must their bars look identical? Compare pairs, then stack the parts without changing a single count.",
  objective:"Read and construct dual and compound bar charts and justify which chart supports a given comparison.",
  success:"I can transfer between bars and a table, subtract two boundaries to find a segment and explain when a stack makes sense.",
  codes:"7Ss.03 · 7Ss.05",
  homework:"Invent two counts for each of three stalls. Draw a dual and a compound bar chart with a key and labelled scale. Write one comparison best read from each, and a prediction that needs another day's data.",
  examples,notes:[
    ["Dual","Two bars per group share a baseline. Compare heights using the key."],
    ["Compound","Stack separate parts of a whole. The top gives the total."],
    ["Segment","Subtract the lower reading from the upper reading."],
    ["Comparison","A larger count can be a smaller share. Check group totals."],
    ["Suitability","Stack only quantities that can be added meaningfully."]
  ]
});
