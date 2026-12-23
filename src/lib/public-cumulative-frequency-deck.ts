import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const cf="statistics-cumulative-frequency",rank="statistics-percentiles-from-graphs",quartiles="statistics-quartiles-and-spread",
  tables="statistics-frequency-tables",grouped="statistics-grouped-data",interpret="statistics-data-and-tables";

section("Build the running totals",tables,5,[1,3],"Use the count strictly below each upper class boundary. The first point has zero height at the start of the first class.",
  ["Fill two rows","A group of trees has heights in [1, 2), [2, 3), [3, 4) metres with counts 4, 9, 7. Start at (1, 0). Plot (2, 4), (3, 13) and (4, 20). Each new class adds its frequency."]);
ask("Journeys before the cut-off","Journey times on route A have frequencies 10, 20, 40, 20, 10 in consecutive ten-minute classes from 0 to 50. Each class includes its lower limit only. Give the running counts below 20 and below 30 minutes.",
  "cfPlot",[1,2,20,0],[30,70],"Keep the count from the previous class each time.",
  "The first two classes give 10 + 20 = 30 journeys below 20.",
  "Adding the third class gives 30 + 40 = 70 below 30.","ordered");
ask("The starting point","A survey of plant heights in cm uses boundaries 20, 25, 30, 35 and 40. All 60 heights lie in [20, 40). Give the coordinates of the first point on the cumulative frequency diagram, horizontal first.",
  "cfPlot",[4,1,0,0],[20,0],"At the first lower boundary no readings have been counted.",
  "The diagram starts at the first possible height, 20 cm.",
  "There are no heights below 20 cm. The starting point is (20, 0).","ordered");
ask("From bars to points","Queue times have densities 2, 4, 3 and 1 in successive five-minute classes from 0. Give the cumulative frequencies at 10 and 15 minutes.",
  "hgBars",[1,2,0,0],[30,45],"Accumulate areas when the display is a histogram.",
  "The first two areas are 5 × 2 and 5 × 4. Their sum is 30.",
  "A further 5 × 3 = 15 gives 45 below 15 minutes.","ordered");
ask("A point above the boundary","The first three time classes on route B are [0, 10), [10, 20), [20, 30) with 5, 15 and 25 journeys. Give the coordinates of the point plotted for the third class.",
  "cfPlot",[2,3,25,0],[30,45],"Use the upper boundary and the running total.",
  "The third class ends at 30 minutes.",
  "The total is 5 + 15 + 25 = 45, giving (30, 45).","ordered");
ask("After a long class","Repair classes have boundaries 0, 4, 12, 24 and 40 minutes and counts 16, 24, 24 and 8. Give the point that belongs at the end of the third class.",
  "cfPlot",[5,3,48,0],[24,64],"Each count is used once, regardless of class width.",
  "The upper boundary of the third class is 24 minutes.",
  "The running frequency is 16 + 24 + 24 = 64. Plot (24, 64).","ordered");

section("Audit a cumulative frequency polygon",cf,5,[6,8],"Join the plotted points in order. A straight join estimates a uniform spread. A falling graph is impossible and a level stretch represents an empty class.",
  ["Undo a running total","If 31 readings are below 8 and 54 below 12, the count from 8 up to 12 is 54 − 31 = 23. The next point must be at least as high as 54."]);
ask("From the final point","A cumulative diagram finishes at (50, 80). The preceding point is (40, 76). Give the total number of journeys and the number from 40 to below 50 minutes.",
  "cfPlot",[3,4,70,0],[80,4],"The last height already includes the earlier classes.",
  "The final cumulative count gives 80 journeys.",
  "Subtracting the preceding height gives 80 − 76 = 4.","ordered");
ask("Recover two class counts","At 25, 30 and 35 cm a plant height diagram gives cumulative counts 12, 32 and 48. Give the frequencies in [25, 30) and [30, 35).",
  "cfBetween",[4,25,75,0],[20,16],"Take consecutive differences of the heights.",
  "The first count is 32 − 12 = 20.",
  "The second is 48 − 32 = 16. Together they give the rise from 12 to 48.","ordered");
ask("An empty interval","A battery diagram has successive points (4, 32) and (6, 32) in hours and counts. Select every valid conclusion.",
  "cfPlot",[7,3,32,0],"No lives are in [4, 6)|There are 32 lives below 6 hours","Ask how much the cumulative count has risen.",
  "The rise is zero, so the interval contains no observations.",
  "The count below 6 is still 32. A battery lasting exactly 6 hours would belong to the next class.",
  ["No lives are in [4, 6)","There are 32 lives below 6 hours","There are 32 lives in [4, 6)","No battery lasted exactly 6 hours"]);
ask("A falling line","The cumulative counts at 10, 20 and 30 minutes are shown as 10, 30 and 24. The third class actually contains 40 journeys. Select every justified correction.",
  "cfPlot",[1,3,24,0],"Reject the fall from 30 to 24|Plot 70 at 30 minutes","A class count cannot be negative.",
  "The fall would mean a class frequency of −6, which is impossible.",
  "Add the 40 journeys to the previous 30. Replace the third height by 70.",
  ["Plot 40 at 30 minutes","Reject the fall from 30 to 24","Plot 70 at 30 minutes","Move the point to 25 minutes"]);
ask("Repair a missing pair","On route D, 12 journeys take below 10 minutes, the next two ten-minute groups contain 24 and 48 journeys, and 24 more take 30 to below 40. Give the cumulative counts below 30 and 40.",
  "cfPlot",[8,3,48,0],[84,108],"Start with 12 and add one class at a time.",
  "Below 30 minutes the count is 12 + 24 + 48 = 84.",
  "Add 24 once more to reach 108 at 40 minutes.","ordered");

section("Between two journey times",cf,5,[11,14],"Trace upwards from the time axis, read across to the count axis, then subtract. In these questions use straight joins between plotted points.",
  ["Between known limits","A straight line runs from (10, 12) to (20, 38). At 15 the count is halfway between 12 and 38, giving 25. At least 15 but below 20 accounts for an estimated 38 − 25 = 13."]);
ask("Two interior readings","Route A has points (10, 10), (20, 30), (30, 70) and (40, 90). Using straight lines, estimate the counts below 15 minutes and below 35 minutes.",
  "cfBetween",[1,30,70,0],[20,80],"Each threshold is halfway along a segment.",
  "At 15 minutes take the average of 10 and 30, giving 20.",
  "At 35 minutes the average of 70 and 90 is 80.","ordered");
ask("Meeting a time window","On a straight-line diagram, 20 journeys are estimated below 15 minutes and 80 below 35 minutes, out of 100. Which interpretations are sound?",
  "cfBetween",[1,30,70,0],"About 60% are in [15, 35)|About 20 journeys take at least 35 minutes","Use a difference for the window and a complement for the tail.",
  "The estimated window count is 80 − 20 = 60, which is 60% of the sample.",
  "The estimate for at least 35 minutes is 100 − 80 = 20. The graph does not reveal exact times.",
  ["About 60% are in [15, 35)","80 journeys take at least 35 minutes","About 20 journeys take at least 35 minutes","Exactly 20 journeys take 15 minutes"]);
ask("The steepest stretch","The route A polygon runs from (20, 30) to (30, 70). Estimate the frequency below 23 minutes and then the number in [23, 28).",
  "cfBetween",[1,46,56,0],[42,20],"The line rises by 40 over a run of 10.",
  "There are 4 journeys per minute in this estimate. The count below 23 is 30 + 3 × 4 = 42.",
  "The next five minutes add 5 × 4 = 20 journeys.","ordered");
ask("A plant order","The height polygon in cm includes (25, 12), (30, 32), (35, 48). Estimate the numbers below 27 cm and in [27, 32.5) cm using straight joins.",
  "cfBetween",[4,35,62.5,0],[20,20],"The two thresholds are on segments with different slopes.",
  "Below 27 cm, count 12 + 2 × 4 = 20 plants.",
  "At 32.5 cm the reading is halfway from 32 to 48, giving 40. The interval contains about 40 − 20 = 20 plants.","ordered");
ask("A repair deadline","Of 72 repairs, 40 finish before 12 minutes and 64 before 24. Using a straight join, estimate the numbers below 18 minutes and at least 18 minutes.",
  "cfBetween",[5,45,100,0],[52,20],"Read halfway between the two stated counts and use the total.",
  "The halfway reading is (40 + 64) ÷ 2 = 52.",
  "The other 72 − 52 = 20 repairs take at least 18 minutes in the estimate.","ordered");

section("From a sample to a prediction",interpret,3,[18],"Check how observations were selected. A proportion from one sample can estimate a probability for similar future cases.",
  ["Prediction with a condition","A morning sample shows 15 of 60 orders arriving late. The estimate for another similar morning is 0.25. Evening traffic may be different."]);
ask("Check an area estimate","Repair intervals [4, 12) and [12, 24) minutes have densities 3 and 2. Assume a uniform spread. Give the estimated count from 8 to below 18 minutes and the midpoint of the second interval.",
  "hgWindow",[5,20,45,0],[24,18],"Count on each side of 12. A midpoint is a time.",
  "Areas 4 × 3 and 6 × 2 give an estimated 24 repairs.",
  "The midpoint of [12, 24) is (12 + 24) ÷ 2 = 18 minutes.","ordered");
ask("Can we use the estimate?","For 80 weekday journeys on one route, 60 took below 30 minutes. Select every valid statement.",
  "cfBetween",[3,0,60,0],"The observed proportion is 0.75|Weekend traffic may have a different distribution","Separate the recorded sample from predictions about other days.",
  "There were 60 such journeys out of 80, a proportion of 0.75.",
  "Different traffic patterns can change the distribution. The sample does not guarantee the next result.",
  ["The observed proportion is 0.75","The next four journeys must include three below 30 minutes","Weekend traffic may have a different distribution","All routes have the same proportion"]);
ask("Plan the next sample","Of 80 route C journeys, 20 take below 20 minutes and 60 take below 30. Give the estimated probability of [20, 30) and the expected number in this interval out of 150 similar journeys.",
  "cfBetween",[3,40,60,0],[0.5,75],"Take the difference before forming a proportion.",
  "There are 60 − 20 = 40 journeys in the interval. The estimate is 40 ÷ 80 = 0.5.",
  "Applying that rate to 150 gives 75 journeys, an expectation rather than a guarantee.","ordered");

section("Read a median",cf,5,[19,23],"On a cumulative frequency polygon, use half the final height. Read horizontally, then vertically down to the measurement scale. Use straight segments here.",
  ["Half of the total","A sample of 90 has points (6, 35) and (9, 65). The median level 45 is one third of the rise. Move one third of 3 units along to estimate a median of 7."]);
ask("Queue midpoint in rank","For 50 waits, the cumulative polygon includes (5, 10) and (10, 30). Give the count level used for the median and the estimated median in minutes.",
  "cfRank",[6,50,0],[25,8.75],"Start from 25 on the count axis. Find the fraction of the rise that is needed.",
  "Half of 50 is 25. The required rise from 10 is 15 out of 20.",
  "Move three quarters of 5 minutes beyond 5. The estimate is 8.75 minutes.","ordered");
ask("Choose a typical plant","A plant height polygon for 60 plants passes through (25, 12) and (30, 32). Give the median level and estimated median height in cm.",
  "cfRank",[4,50,0],[30,29.5],"The line gains 20 plants in 5 cm.",
  "The level is 60 ÷ 2 = 30. The increase needed is 30 − 12 = 18.",
  "Move 18 ÷ 4 = 4.5 cm from 25, giving 29.5 cm.","ordered");
ask("A median beyond an empty interval","A polygon for 80 batteries has points (6, 32) and (8, 64). Which statements are correct for the median estimate?",
  "cfRank",[7,50,0],"Start at count 40|Read 6.5 hours on the horizontal axis","Find where the count first reaches half of 80.",
  "The median level 40 needs a rise of 8 out of 32 on the segment from 6 to 8.",
  "One quarter of two hours is half an hour. The estimate is 6.5 hours.",
  ["Start at count 40","Use a count of 50 in every sample","Read 6.5 hours on the horizontal axis","Use 7 hours because it is the class midpoint"]);
ask("A mean from four bars","Four successive five-minute intervals starting at zero contain 10, 20, 15 and 5 queue times. Give the estimated sum of the waits and the estimated mean in minutes, using class midpoints.",
  "hgBars",[1,3,0,1],[450,9],"Use each frequency as the weight of its midpoint.",
  "The estimated sum is 10 × 2.5 + 20 × 7.5 + 15 × 12.5 + 5 × 17.5 = 450.",
  "Divide by 50, the number of waits, to get a mean of 9 minutes.","ordered");
ask("Two methods in one table","For 50 waits the midpoint total is 450 minutes. The cumulative graph joins (5, 10) to (10, 30). Give the estimated mean and median in that order.",
  "cfRank",[6,50,1],[9,8.75],"Divide the estimated total by 50. Use count 25 for the median.",
  "The estimated mean is 450 ÷ 50 = 9.",
  "The median is 5 + (25 − 10) ÷ 20 × 5 = 8.75 minutes.","ordered");

section("What survives grouping?",grouped,5,[26,29],"Individual readings can move inside a class while its frequency stays fixed. Explain what each method assumes before reporting an estimate.",
  ["An unchanged diagram","Three values inside [4, 6) might be 4.1, 4.2 and 4.3 or 5.6, 5.7 and 5.8. Their combined frequency stays at three. Their actual mean and median both change."]);
ask("Measurement or position?","A pupil reports a median of 36 minutes because a repair sample has size 72. Select the valid responses.",
  "cfRank",[5,50,0],"36 is a count level|The time must be read from the horizontal axis","Check the units of each axis.",
  "The number 36 is half the sample size. It gives the level from which to read.",
  "The horizontal coordinate of the intersection estimates a repair time in minutes.",
  ["36 is a count level","36 minutes must be the mean","The time must be read from the horizontal axis","Use the last point as the median"]);
ask("Which facts remain exact?","A cumulative diagram of 60 plant heights includes the point (30, 32). This was plotted from a class boundary. Select all statements that must be true.",
  "cfBetween",[4,50,100,0],"32 plants are under 30 cm|28 plants are at least 30 cm","Use the definition of a plotted cumulative count.",
  "The boundary count of 32 is recorded directly, leaving 60 − 32 = 28 on the other side.",
  "The plotted boundary gives no individual height, so an exact median cannot be inferred.",
  ["32 plants are under 30 cm","Exactly one plant is 30 cm tall","28 plants are at least 30 cm","The exact median is 29.5 cm"]);
ask("Reason for a midpoint","Heights are grouped from 25 to below 30 cm. What does using 27.5 for this class in a mean calculation imply? Select all correct statements.",
  "cfBetween",[4,25,50,1],"27.5 represents the class|The mean may change if individual heights are known","The table gives only a count between two limits.",
  "The midpoint represents all items from that class in the calculation.",
  "The actual class total can differ. No plant needs to have exactly the midpoint height.",
  ["All plants in this class measure 27.5 cm","27.5 represents the class","The mean may change if individual heights are known","The median is necessarily 27.5 cm"]);
ask("The median class","Route B has 100 journeys. Cumulative counts at 20, 30 and 40 minutes are 20, 45 and 80. Select all supported statements.",
  "cfRank",[2,50,0],"The median level lies between 45 and 80|The estimated median is above 30 minutes","Compare 50 with the heights in the question.",
  "The polygon reaches count 50 on its rise from 45 to 80.",
  "A straight join takes it above 30 minutes but below 40. The class midpoint would be too far along.",
  ["The median level lies between 45 and 80","The estimated median is above 30 minutes","The median must be 35 minutes","The median class contains 80 journeys"]);
ask("Shape inside the class","A straight segment goes from (20, 30) to (30, 70). What does the estimate at 25 minutes depend on?",
  "cfBetween",[1,40,50,0],"An even spread over the class|An estimated 20 of the 40 class members below 25 minutes","Compare a straight segment with a possible cluster close to 30.",
  "The midpoint of a straight segment shares the class rise equally.",
  "That puts 20 of the 40 in the lower half as an estimate. Raw measurements could be clustered differently.",
  ["An even spread over the class","An estimated 20 of the 40 class members below 25 minutes","The exact position of each journey","Every journey lasting 25 minutes"]);
ask("A difference of estimates","A grouped plant table represents 60 plants with a midpoint total of 1790 cm. Its cumulative polygon includes (25, 12) and (30, 32). Give the estimated mean and median to one decimal place.",
  "cfRank",[4,50,1],[29.8,29.5],"Keep the total and the median level separate.",
  "The estimated mean is 1790 ÷ 60, which rounds to 29.8 cm.",
  "At count 30 the line gives 25 + (30 − 12) ÷ 4 = 29.5 cm.","ordered");

section("Measure the middle half",quartiles,7,[30,31,34,36],"Read the 25th and 75th percentiles on the horizontal axis. Subtract the lower value from the upper to find the interquartile range, or IQR.",
  ["Convert ranks into distances","For 120 observations, read at levels 30 and 90. If the graph gives 4.5 km and 8 km, the IQR is 3.5 km. The count difference 60 describes how many observations are in the middle half."]);
ask("Two levels for route C","A survey includes 80 journeys. Give the lower and upper quartile levels on the cumulative count axis.",
  "cfSpread",[3,0,0,0],[20,60],"Split the total into four equal parts.",
  "The lower quartile level is one quarter of 80, or 20.",
  "The upper quartile level is three quarters of 80, or 60.","ordered");
ask("Two values for route C","For 80 journeys, a cumulative polygon includes (20, 20) and (30, 60). Find the lower and upper quartile times in minutes.",
  "cfSpread",[3,0,1,0],[20,30],"Read across from counts 20 and 60.",
  "The first guide meets the polygon at 20 minutes.",
  "The second meets it at 30 minutes. These are the two quartile times.","ordered");
ask("Spread and centre","A route C graph has points (20, 20) and (30, 60), with a total of 80 journeys. Give the estimated median and IQR of the journey times.",
  "cfSpread",[3,1,1,0],[25,10],"For the median trace the halfway height between these two points.",
  "The level 40 is midway, giving a median estimate of 25 minutes.",
  "The quartile times are 20 and 30 minutes, so the IQR is 10 minutes.","ordered");
ask("Width of a delivery window","Out of 120 journeys on route D, the first and third quartile times are estimated as 17.5 and 32.5 minutes. Give the approximate number of journeys in the middle half and the time span of that half.",
  "cfSpread",[8,0,1,0],[60,15],"Use half the count and the difference of the times.",
  "Half of 120 gives about 60 journeys.",
  "The span is 32.5 − 17.5 = 15 minutes.","ordered");
ask("Read both slopes","Route A has a total of 100 and points (10, 10), (20, 30), (30, 70), (40, 90). Estimate the lower and upper quartile times using straight joins.",
  "cfSpread",[1,0,0,0],[17.5,32.5],"Levels 25 and 75 both lie on segments rising by two journeys per minute.",
  "The first required rise is 15, so move 7.5 minutes beyond 10 to get 17.5.",
  "At the other end, rise 5 from count 70. Move 2.5 minutes beyond 30 to get 32.5.","ordered");
ask("Battery quartiles","For 80 batteries, straight sections include (2, 8) to (4, 32) and (6, 32) to (8, 64). Estimate the lower and upper quartile lives in hours.",
  "cfSpread",[7,0,1,0],[3,7.75],"Locate counts 20 and 60 separately.",
  "The first level is halfway from 8 to 32, giving 3 hours.",
  "The second requires 28 of the rise of 32. The time is 6 + 2 × 28 ÷ 32 = 7.75 hours.","ordered");
ask("The middle battery lives","A survey of 80 batteries gives estimated quartiles 3 hours and 7.75 hours. Give the IQR in hours and the approximate percentage of lives between the quartiles.",
  "cfSpread",[7,0,1,0],[4.75,50],"Subtract the two times and compare the percentile labels.",
  "The IQR is 7.75 − 3 = 4.75 hours.",
  "The interval from the 25th to the 75th percentile covers about 50%.","ordered");
ask("Work backwards from the spread","Route A has a lower quartile of 17.5 minutes and an IQR of 15 minutes. In 100 journeys estimate the upper quartile time and the number beyond it.",
  "cfSpread",[1,0,0,0],[32.5,25],"The IQR is the distance from the lower to the upper quartile.",
  "Add 15 to 17.5 to get 32.5 minutes.",
  "The top quarter contains about 25 of the 100 journeys.","ordered");

section("Percentiles and cut-offs",rank,6,[38,41,43],"For percentile p start at p% of the sample size. A cut-off for the highest p% is found using the complementary percentage.",
  ["Keep the largest 15%","Of 200 readings the largest 15% account for 30. Read from height 170, the 85th percentile level, to find their approximate lower cut-off."]);
ask("The 80th percentile","For route C there are 80 journeys. The polygon joins (30, 60) and (40, 76). Give the count level of the 80th percentile and its estimated time in minutes.",
  "cfRank",[3,80,0],[64,32.5],"Multiply 80 by 0.8. Locate this height on the line.",
  "The level is 64. This is 4 of the 16 journeys in the interval.",
  "One quarter of 10 minutes beyond 30 gives 32.5 minutes.","ordered");
ask("The longest tenth","A battery sample contains 80 readings. The last straight section goes from (8, 64) to (10, 80). Estimate the minimum life in hours for the longest-lasting 10% and give the size of this group.",
  "cfRank",[7,90,0],[9,8],"Start from the 90th percentile level.",
  "The level 72 is halfway from 64 to 80, so the estimated cut-off is 9 hours.",
  "Ten percent of 80 is 8 batteries.","ordered");
ask("A short journey offer","A travel company wants the quickest 20% of 120 journeys on route D. The cumulative graph joins (10, 12) and (20, 36). Give the required count and the estimated cut-off time.",
  "cfRank",[8,20,0],[24,15],"One fifth of the total gives the required height.",
  "The count is 24 out of 120.",
  "It is halfway from 12 to 36. Read halfway along from 10 to 20, giving 15 minutes.","ordered");
ask("Height as a percentile","A height diagram shows 48 of 60 plants below 35 cm. Give the percentile represented by this boundary and the number at least 35 cm tall.",
  "cfRank",[4,80,0],[80,12],"Convert 48 to a percentage of 60.",
  "The fraction 48 ÷ 60 is 0.8. The height corresponds to the 80th percentile.",
  "There are 60 − 48 = 12 plants at least this tall.","ordered");
ask("Where to draw the guide","A repair survey has 72 entries. You need the cut-off for the slowest quarter. Which instructions are appropriate?",
  "cfRank",[5,75,0],"Use the 75th percentile|Start from count 54","The slowest repairs are at the upper end of the time axis.",
  "The three faster quarters account for 75% of the total.",
  "The corresponding count is 0.75 × 72 = 54. Read across from there and down to time.",
  ["Use the 75th percentile","Start from count 54","Start from count 75","Read at one quarter of the time axis"]);
ask("A time limit for repairs","A repair polygon joins (12, 40) and (24, 64) for 72 repairs. Which statements describe its 75th percentile?",
  "cfRank",[5,75,1],"The estimate is 19 minutes|About 18 repairs take at least this long","Locate 54 on the vertical axis. Find how much extra time raises the line by 14.",
  "The segment rises by two per minute, so the crossing is at 12 + 14 ÷ 2 = 19.",
  "The upper quarter contains about 72 − 54 = 18 repairs.",
  ["The estimate is 19 minutes","About 18 repairs take at least this long","The time must be 18 minutes","75 repairs are below the limit"]);

section("Explain the reading",rank,4,[44,47],"A percentile gives a position relative to the sample. On a straight join a fractional height is a model estimate. Use the first crossing if the graph is level.",
  ["A fractional level","For 30 observations the 65th percentile uses the height 19.5. Keep this value for the construction and round the final estimate as required."]);
ask("A fractional count level","There are 50 waiting times. Which steps correctly locate the 85th percentile on a cumulative frequency polygon?",
  "cfRank",[6,85,0],"Use level 42.5|Read a time from the horizontal scale","A point on a drawn segment can have a non-integer coordinate.",
  "Use 50 × 0.85 = 42.5 as the guide height.",
  "Read across and down. Rounding the level first can change the estimate.",
  ["Use level 42.5","Round the guide up to 43 before reading","Read a time from the horizontal scale","Use 85 minutes as the answer"]);
ask("Across a flat interval","A battery polygon reaches 32 at 4 hours, stays there up to 6 hours and ends at count 80. For a percentile on a level stretch use the first crossing. Which statements follow?",
  "cfRank",[7,40,0],"The 40th percentile level is 32|The first crossing is at 4 hours","Find 40% of the total and move along from the left.",
  "The required level is 0.4 × 80 = 32.",
  "The crossing rule selects 4 hours. Levels on a flat stretch need a stated convention.",
  ["The 40th percentile level is 32","The first crossing is at 4 hours","The first crossing is at 6 hours","Every battery lasted at least 4 hours"]);
ask("The percentile of a time","On route B the point (40, 80) is plotted for a sample of 100. Which interpretations are supported?",
  "cfBetween",[2,80,100,0],"80% took less than 40 minutes|One fifth took at least 40 minutes","Identify the measurement and the cumulative count before converting to percentages.",
  "At 40 minutes the diagram records 80 of 100 journeys below the boundary.",
  "The remaining 20 out of 100 took 40 minutes or longer.",
  ["80% took less than 40 minutes","One fifth took at least 40 minutes","80 minutes is the median","Exactly 20 journeys lasted 40 minutes"]);
ask("From both ends","For route B there are 100 journeys. Points (20, 20), (40, 80), (50, 100) appear on the polygon. Give the 20th percentile and estimate the 90th percentile in minutes.",
  "cfRank",[2,90,0],[20,45],"Use 20 and 90 as count levels. Only one needs interpolation.",
  "The 20th percentile occurs at the plotted point for 20 minutes.",
  "Count 90 is halfway from 80 to 100. The corresponding time is 45 minutes.","ordered");

section("Compare two distributions",interpret,5,[48,49,51],"Compare typical values and spread using the same percentile on each graph. When totals differ, work on a percentage scale or calculate separate levels.",
  ["Different totals","For totals 40 and 90 the median levels are 20 and 45. A common count of 20 compares the median of one with a much lower percentile of the other."]);
ask("Which route is faster?","For 100 journeys on each route, A has an estimated median of 25 minutes. Route B reaches count 45 at 30 minutes and count 80 at 40. Select all supported conclusions.",
  "cfCompare",[1,50,0],"A has the lower median|B reaches its median after 30 minutes","The common level for the median is 50.",
  "On B, 50 lies above 45, so the estimate is over 30 minutes.",
  "A has a lower typical time by this measure. This comparison does not order every single journey.",
  ["A has the lower median","B reaches its median after 30 minutes","Every journey on A is quicker","Both have median 25 minutes"]);
ask("Different numbers of journeys","Route A is sampled 100 times and C is sampled 80 times. Which methods compare the medians correctly?",
  "cfCompare",[2,50,0],"Read at 50 on A and 40 on C|Read both at 50% after rescaling","Take half of the sample size for each line.",
  "The correct levels in counts are 100 ÷ 2 = 50 and 80 ÷ 2 = 40.",
  "On a percentage axis the two levels both become 50%.",
  ["Read both at count 50","Read at 50 on A and 40 on C","Read both at 50% after rescaling","Use the same count because time is measured in minutes"]);
ask("Reliability around the middle","Route A has quartile times 17.5, 25, 32.5. Route C has quartile times 20, 25, 30. Which comparisons are justified?",
  "cfCompare",[2,75,1],"The medians match|The middle half is less spread out on C","Subtract the first quartile from the third for each route.",
  "Both median times are 25 minutes.",
  "The IQRs are 15 minutes on A and 10 on C. Extreme times cannot be compared from these quartiles alone.",
  ["The medians match","The middle half is less spread out on C","The maximum on C must be 30","A has the smaller IQR"]);
ask("Two lines become one","Routes A and D have the same class limits. A has counts 10, 20, 40, 20, 10 and D has 12, 24, 48, 24, 12. Which statements are correct?",
  "cfCompare",[3,50,1],"Their percentage polygons coincide|Their cumulative counts differ at 30 minutes","Look for one multiplier relating all the counts.",
  "Every count and the total are multiplied by 1.2, so all cumulative percentages are unchanged.",
  "At 30 minutes A reaches 70 journeys and D reaches 84. The count diagrams differ.",
  ["Both have 100 observations","Their percentage polygons coincide","Their cumulative counts differ at 30 minutes","D has a higher median"]);
ask("Does steeper mean longer?","A cumulative time polygon rises from count 20 to 60 between 20 and 30 minutes. Select every correct interpretation.",
  "cfBetween",[3,40,60,1],"There are 40 times in that interval|The average rise is four observations per minute","Use the difference in heights and the difference in times.",
  "The interval contains 60 − 20 = 40 observations.",
  "The slope is 40 ÷ 10 = 4 observations per minute. It measures concentration in the interval.",
  ["There are 40 times in that interval","The average rise is four observations per minute","Each journey takes four minutes","The median is 40 minutes"]);
ask("A lower curve","At 30 minutes route B has a cumulative frequency of 45 out of 100. Which statements follow?",
  "cfBetween",[2,60,100,0],"55 journeys took at least 30 minutes|The sample median is at least 30 minutes","Read the count below the boundary, then count the remainder.",
  "There are 100 − 45 = 55 journeys at or above 30 minutes.",
  "The middle two journeys in order must both lie at or above 30. Exact times are not recorded.",
  ["55 journeys took at least 30 minutes","The sample median is at least 30 minutes","All journeys took under 30 minutes","45 journeys lasted exactly 30 minutes"]);

section("Test a prediction",cf,5,[54,58,59],"Use exact boundary counts when available. State which readings are estimates and whether the next group is likely to behave like this sample.",
  ["Audit a claim","A graph places roughly 18 of 60 customers below a five-minute wait. A forecast of 30 per 100 assumes similar demand, staffing and service times."]);
ask("A service promise","A polygon for 72 repairs contains (12, 40) and (24, 64). Estimate how many take less than 19 minutes, then give the estimated percentage meeting this promise.",
  "cfBetween",[5,0,47.5,0],[54,75],"The rise from 12 to 24 is two repairs per minute.",
  "At 19 minutes the estimated count is 40 + 7 × 2 = 54.",
  "The percentage is 54 ÷ 72 × 100 = 75%.","ordered");
ask("Read the final quarter","Battery lives at the third quartile are estimated at 7.75 hours in a sample of 80. Select the reasonable interpretations.",
  "cfRank",[7,75,0],"The guide uses count 60|Roughly one quarter last beyond the cut-off","Use three quarters of the count for the reading.",
  "The count is 0.75 × 80 = 60, leaving roughly 20 above.",
  "A reading inside a class is an estimate. Exact counts at this threshold need the raw data.",
  ["The guide uses count 60","Roughly one quarter last beyond the cut-off","Exactly 60 last 7.75 hours","The maximum life is 7.75 hours"]);
ask("Test the queue forecast","A grouped queue diagram for 50 waits shows that 45 were below 15 minutes. Which statements are justified?",
  "cfBetween",[6,0,75,0],"The observed fraction is 0.9|A change in staffing could affect the next sample","Separate a measured frequency from a forecast.",
  "The observed fraction is 45 ÷ 50 = 0.9.",
  "Different staffing may change waiting times. The sample proportion alone cannot guarantee any future count.",
  ["The observed fraction is 0.9","A change in staffing could affect the next sample","Exactly 90 of the next 100 will queue under 15 minutes","All 50 were below 15 minutes"]);
ask("Recover the original table","For 60 plants, cumulative heights at 20, 25, 30, 35 and 40 cm are 0, 12, 32, 48 and 60. Which entries belong in the original frequency table?",
  "cfBetween",[4,25,75,1],"[25, 30) has 20 plants|[35, 40) has 12 plants","A table entry is the difference between successive heights.",
  "Differences in order are 12, 20, 16, 12.",
  "The second and fourth entries are therefore 20 and 12. They add with the others to 60.",
  ["[25, 30) has 20 plants","[30, 35) has 48 plants","[35, 40) has 12 plants","[20, 25) has 0 plants"]);
ask("A nursery forecast","Of 60 plants, 12 are below 25 cm and 48 below 35 cm. Give the observed proportion in [25, 35) and estimate how many of 250 similar plants will fall in this range.",
  "cfBetween",[4,25,75,0],[0.6,150],"The relevant count is the rise in the polygon.",
  "The count is 48 − 12 = 36, so the proportion is 36 ÷ 60 = 0.6.",
  "With the same conditions, estimate 0.6 × 250 = 150 plants.","ordered");
ask("Two delivery guarantees","Route A reaches its 80th percentile at 35 minutes. For route B, the point (40, 80) comes from 100 journeys. Estimate B’s 80th percentile time and the extra minutes it needs compared with A.",
  "cfCompare",[1,80,1],[40,5],"Use the same cumulative percentage for both routes.",
  "For B, 80% corresponds to count 80, at 40 minutes.",
  "The difference is 40 − 35 = 5 minutes.","ordered");

section("Independent check",cf,5,[60,61,62],"Finish with an upper limit, a two-sided reading and a percentile comparison.");
ask("Exit · plot a battery class","Battery lives have boundaries 0, 2, 4, 6, 8 and 10 hours. Counts are 8, 24, 0, 32 and 16. Give the coordinates of the point for the end of the fourth class.",
  "cfPlot",[7,4,32,0],[8,64],"Include the empty class in the sequence of limits.",
  "The fourth class ends at 8 hours.",
  "The running count is 8 + 24 + 0 + 32 = 64, giving (8, 64).","ordered");
ask("Exit · a booking window","Route C has cumulative counts 4, 20, 60 and 76 at 10, 20, 30 and 40 minutes. Estimate the counts below 15 minutes and in [15, 35) using straight joins.",
  "cfBetween",[3,30,70,0],[12,56],"Both readings are halfway along their respective segments.",
  "The first is (4 + 20) ÷ 2 = 12 and the second is (60 + 76) ÷ 2 = 68.",
  "Subtract 12 from 68 for an estimated 56 journeys in the window.","ordered");
ask("Exit · a common percentile","Route A has 100 journeys and points (10, 10), (20, 30). Route C has 80 and points (10, 4), (20, 20). Estimate the 20th percentile times for A and C in that order.",
  "cfCompare",[2,20,0],[15,17.5],"Use levels 20 and 16, then use straight joins.",
  "On A, count 20 is halfway along the segment, giving 15 minutes.",
  "On C move (16 − 4) ÷ 16 of the way from 10 to 20. This gives 17.5 minutes.","ordered");

export const cumulativeDeck=assemble(course[112],groups,cards,{model:"cfPlot",seed:[1,3,40,0]},{
  hook:"A courier promises to beat a time limit on four journeys out of five. Where would you draw that limit on a graph?",
  objective:"Plot cumulative frequency polygons, reconstruct class frequencies and use threshold, median, quartile and percentile readings to compare samples.",
  success:"I can trace a count to a time and back, justify which readings are estimates and compare samples of different sizes.",
  codes:"Extended · E9.6 · E9.3 · C9.2 / E9.2",
  homework:"Record 20 waiting times or make a realistic sample. Group them in five classes. Draw a cumulative frequency polygon, estimate the median, IQR and 80th percentile, then compare with the ordered raw data. Explain why a new group could give different results.",
  examples,notes:[
    ["Core connections","For interpreting counts and checking predictions use Q17–18, Q25, Q33, Q36, Q50, Q56 and Q58. The graph constructions and readings are Extended."],
    ["Build","Start with zero at the first lower limit. Plot cumulative totals at upper limits. A rising curve may be approximated with straight segments. A horizontal segment means an empty interval."],
    ["Between","Here ~F(x)~ counts readings below x. The count from a up to but excluding b is ~F(b)-F(a)~. Inside a class, linear interpolation assumes an even spread."],
    ["Location","Read at ~pN/100~ for percentile p of N observations. Use 25, 50 and 75 for the lower quartile, median and upper quartile. Compare samples on the same percentage scale."],
    ["Spread","The IQR is ~Q_3-Q_1~ in measurement units. A narrow middle half need not mean a short overall range."],
    ["Estimation","Grouped means use midpoint products. Actual observations can cluster away from a midpoint. A future probability also depends on how representative the sample is."]
  ]
});
