import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const main="statistics-averages-and-range",freq="statistics-frequency-tables",stems="statistics-stem-and-leaf";
const grouped="statistics-grouped-data",quart="statistics-quartiles-and-spread",hist="statistics-histograms";
const density="densityTrial";
const parcels="A courier drops off 0, 1, 2, 3 or 4 parcels on 2, 4, 7, 5 and 2 visits respectively. ";
const meetings="For meeting lengths in minutes, the intervals [0, 10), [10, 20), [20, 30), [30, 40) have counts 3, 9, 6, 2. Each left endpoint belongs to its class. ";

section("Choose a centre",main,7,[1,2,4],
  "First choose a useful measure. For combined groups work with totals. For a median order all observations, including repeats.",
  ["Two study groups","Four students read a mean of 9 pages and six read a mean of 14. Their combined total is 36 + 84 = 120 pages, giving a mean of 12 across ten students."]);
ask("A festival queue","Ordinary waits of 4, 5, 5 and 6 min are joined by a festival wait of 45 min. Give the mean and median for all five waits, in minutes.","avExtreme",[45,0],[13,5],
  "Compare the effect of the long wait on the sum and the middle position.","The total is 65 minutes, so the mean is 65 ÷ 5 = 13.","The third ordered time is 5 minutes.","ordered");
ask("A choice of sport","Seven pupils choose swimming, eleven cycling and nine running. Which average describes the most popular sport?","avVotes",[7,11,9],"Mode",
  "The observations are names of sports.","Sports have no numerical scale or natural middle position.","The modal sport is cycling because eleven is the highest frequency.",["Mean","Mode","Median"]);
ask("A trial in the pool","A swimmer averages 18 s for seven lengths. After eight lengths the mean is 19 s. How many seconds did the eighth length take?","avGap",[8,19,18],26,
  "Find the total time before and after the last length.","The total rises from 7 × 18 = 126 to 8 × 19 = 152 seconds.","The extra length took 152 − 126 = 26 seconds.");
ask("Club totals","Twelve visitors borrow a mean of 3 books each. Eight more borrow a mean of 5. Find the mean for all twenty visitors.","avPool",[12,3,8,5],3.8,
  "The two groups have different sizes.","The total number of books is 12 × 3 + 8 × 5 = 76.","The combined mean is 76 ÷ 20 = 3.8 books.");

section("Count every observation",freq,7,[5,7],
  "Use the sum of frequencies for the sample size and the sum of products for the total. Read median positions using running counts.",
  ["A distribution of marks","Marks 0, 1, 2 with counts 1, 2, 5 give 8 marks in the list and a total score of 12. Positions 4 and 5 both contain 2, so the median is 2 even though the mean is 1.5."]);
ask("Trips and parcels",parcels+"Give the number of visits and the total number of parcels, in that order.","frqRows",[2,4,7,5,2,0],[20,41],
  "A zero-parcel visit is still a visit.","The five counts add to 20 visits.","Multiplying by the parcel counts gives 0 + 4 + 14 + 15 + 8 = 41 parcels.","ordered");
ask("Mean load",parcels+"Find the exact mean per visit.","frqRows",[2,4,7,5,2,1],2.05,
  "Include both visits with zero parcels.","The products sum to 41 and there are 20 visits.","The mean is 41 ÷ 20 = 2.05 parcels per visit.");
ask("A middle pair","Points of 0, 5, 10, 15 and 20 have counts 2, 3, 5, 7 and 3. Find the median score.","frqRanks",[2,3,5,7,3,0],12.5,
  "Track the tenth and eleventh positions separately.","The running totals are 2, 5, 10, 17 and 20. Positions 10 and 11 hold 10 and 15.","The median is (10 + 15) ÷ 2 = 12.5 points.");
ask("A missing frequency","The frequencies of 0, 1, 2, 3 and 4 are 3, 4, 1, 2 and k respectively. The mean is 2. Find k.","frqTrial",[3,4,1,2,1,2],4,
  "Adding k entries changes both sides of the mean equation.","There are 10 + k entries. Their sum is 12 + 4k, so 12 + 4k = 20 + 2k.","This gives 2k = 8 and k = 4. The check is 28 ÷ 14 = 2.");

section("Read stems and retain the units",stems,5,[9,10],
  "A key sets the place value of each leaf. When a stem appears twice, read the 0–4 row before the 5–9 row.",
  ["Use a decimal key","With 4 | 1 representing 4.1 kg, the row 4 | 1 3 3 9 records four masses. The median of those four is 4.3 kg. Their range is 0.8 kg."]);
ask("A common reading","The rows are 1 | 2 4 4 7, 2 | 0 1 1 1 6 and 3 | 1 5 8 9. The key is 1 | 2 = 1.2 m. Find the mode in metres.","frqStems",[39,1,0],2.1,
  "Count repeats within a stem, then read the key.","The leaf 1 appears three times on stem 2. No other complete value appears three times.","The modal length is 2.1 m.");
ask("Join the split rows","With 3 | 1 = 31, the six rows are 3 | 1 2 4, 3 | 5 5 9, 4 | 0 3 4, 4 | 6 9, 5 | 0 2 and 5 | 5 5 8. Find the median and range.","frqSplit",[1,0,0],[43.5,27],
  "Read all sixteen leaves in order.","Positions 8 and 9 give 43 and 44, so the median is 43.5.","The range is 58 − 31 = 27.","ordered");

section("Extended · estimates and comparisons",grouped,9,[11,13,14],
  "Distinguish an exact count from an estimate obtained by replacing every value with its class midpoint. Compare groups using the original scale.",
  ["A time estimate","Four readings in 0 ≤ t < 10 and six in 10 ≤ t < 20 give a midpoint total of 4 × 5 + 6 × 15 = 110. The estimated mean is 11. The actual values may sit nearer the boundaries."]);
ask("The busiest interval",meetings+"Which is the modal class?","grpMean",[3,9,6,2,0],"10 ≤ t < 20",
  "Compare the counts.","Nine meetings are in the second interval. Every other interval has fewer.","The modal class is 10 ≤ t < 20 minutes.",["0 ≤ t < 10","10 ≤ t < 20","20 ≤ t < 30","30 ≤ t < 40"]);
ask("An endpoint check",meetings+"How many meetings took at least 20 minutes?","grpEnds",[20,0],8,
  "Identify the class containing exactly 20.","The third and fourth intervals cover the requested times.","Their counts sum to 6 + 2 = 8.");
ask("Estimated length",meetings+"Use midpoints to estimate the mean in minutes.","grpMean",[3,9,6,2,0],18.5,
  "Use 5, 15, 25 and 35 as representatives.","The estimated total is 15 + 135 + 150 + 70 = 370 minutes.","Divide by 20 to get an estimated mean of 18.5 minutes.");
ask("What can be exact?",meetings+"Select all facts that can be determined exactly without the original readings.","grpRange",[5,35],"Number under 10 minutes|Number of meetings",
  "A meeting can move within a class without changing the counts.","There are exactly 3 meetings under 10 minutes and exactly 20 meetings in total.","The extremes and the individual lengths could change, altering both the mean and the range.",["Number under 10 minutes","Mean length","Number of meetings","Range of lengths"]);

section("Extended · centre and spread",quart,6,[15,16],
  "Use medians of halves for even samples. Compare the middle halves separately from the spans between the extremes.",
  ["Past waiting times","Groups with five-number summaries 1, 5, 8, 9, 21 and 2, 3, 7, 10, 13 have IQRs of 4 and 7. The second group has the shorter typical wait, yet the first has the smaller central spread."]);
ask("An ordered sample","The ordered volumes in ml are 4, 7, 8, 10, 12, 17, 19, 21. Use medians of halves. Give the median and IQR.","qtRanks",[1,1,2],[11,10.5],
  "Find the three middle pairs.","The median is (10 + 12) ÷ 2 = 11. The two quartiles are 7.5 and 18.","The IQR is 18 − 7.5 = 10.5 ml.","ordered");
ask("Which measure wins?","The five repair times in hours marking the minimum, Q1, median, Q3 and maximum are 2, 4, 7, 9, 24 for A and 5, 6, 8, 9, 13 for B. Select all true statements about the samples.","bpPair",[3,0,0],"A has the shorter median|B has less central spread|B has the smaller maximum",
  "Consider the median, width and ends separately.","The medians are 7 and 8. The IQRs are 5 and 3. Both upper quartiles are 9.","A has the lower median. B has the smaller IQR and a lower maximum of 13.",["A has the shorter median","B has less central spread","A has the larger Q3","B has the smaller maximum"]);
ask("An unusually high temperature","Temperatures of 5, 7, 7, 8, 9, 10, 10, 11, 12, 14, 14 and 18°C include a faulty last value. Replace 18 by 31. By how many degrees do the range and IQR increase, respectively?","qtEnds",[5,18,0,8],[13,0],
  "Check which ordered positions have changed.","Only position 12 changes. The range rises from 13 to 26 degrees.","The quartile pairs stay at positions 3 and 4, and 9 and 10. The IQR increases by zero.","ordered");

const survey="Waiting times in minutes have counts 20, 30, 15 in the intervals 0 ≤ t < 5, 5 ≤ t < 15, 15 ≤ t < 30. ";
section("Extended · build by area",hist,8,[18,19],
  "In a histogram use adjoining bars on a continuous scale. Label the vertical axis Frequency density. Each bar has height equal to its frequency divided by its class width.",
  ["Double width","A class from 0 to 4 contains 12 observations. Draw height 12 ÷ 4 = 3. A neighbouring class from 4 to 12 with the same count has height 12 ÷ 8 = 1.5. Both bars have area 12."]);
ask("Set all three heights",survey+"Build the histogram in the lab. Enter the three frequency densities in time order.",density,[1,0,0,0,0],[4,3,1],
  "Use the difference between consecutive boundaries as each width.","The widths are 5, 10 and 15 minutes. Divide the counts by these widths.","The heights are 20 ÷ 5 = 4, 30 ÷ 10 = 3 and 15 ÷ 15 = 1.","ordered");
ask("Height versus count",survey+"Which bar is tallest and which represents the most people?",density,[1,4,3,1,0],"First tallest, second most people",
  "Distinguish a rate per minute from a number of people.","The first bar has density 4, compared with 3 and 1. Its area is 20.","The second bar is lower but wider. Its area of 30 is greatest.",["First for both","First tallest, second most people","Second for both","Third tallest, first most people"]);
ask("A lost frequency","A histogram bar covers 15 ≤ t < 30 minutes and has density 1. The first two bars have total frequency 50. Find the total sample size.",density,[1,4,3,1,1],65,
  "Recover the last count from the rectangle.","The last bar has width 30 − 15 = 15, so it represents 15 × 1 = 15 people.","The total sample contains 50 + 15 = 65 people.");

section("Exam-style · recover missing information",freq,6,[21,22,23],
  "Start with a total or a known position. Check your reconstructed data against every condition in the question.",
  ["Check a proposed list","Five scores have mean 8 and median 9. The list 4, 6, 9, 10, 11 fits because the total is 40 and position three holds 9. A different list with total 40 may fail the median test."]);
ask("A reconstructed list","Five scores are 3, 6, 7, 7 and a missing positive integer. The mean is 7. Find the missing score, then give the mode. The fifth value in the lab is a trial.","avOrder",[3,6,7,7,8,-1,0],[12,7],
  "Recover the sum before deciding the mode.","The five scores total 35. The four given scores total 23, leaving 12.","The ordered list is 3, 6, 7, 7, 12. Only 7 occurs twice.","ordered");
ask("Tickets at a desk","At 16 desks, the numbers of spare tickets are 0, 1, 2, 3 or 4. The respective counts are 1, a, 6, b, 2 and the mean is 2.1875. Find a and b in that order. Replace the trial counts in the lab.","frqRows",[1,4,6,3,2,0],[3,4],
  "Use the number of desks and the number of tickets.","The counts give a + b = 7. The ticket total gives a + 3b = 35 − 20 = 15.","Subtract to obtain 2b = 8, so b = 4 and a = 3. The counts now add to 16.","ordered");
ask("Before and after a correction","Thirteen pupils have mean mark 21. The fourteenth pupil’s mark was recorded as 21 and then corrected to 28. Find the corrected mean.","avPool",[13,21,1,28],21.5,
  "Only the total changes.","The old total was 14 × 21 = 294. Add 28 − 21 = 7.","The corrected mean is 301 ÷ 14 = 21.5.");

const clinic="A clinic recorded 21, 18, 24 waits in the intervals 0 ≤ t < 6, 6 ≤ t < 18, 18 ≤ t < 30 minutes. ";
section("Exam-style · a clinic report",hist,7,[24,25,27],
  "Draw the histogram and use its areas to check the table. State which results can be found exactly and which rely on estimated times.",
  ["A missing width","A histogram bar with density 2.5 represents 30 people. Its width is 30 ÷ 2.5 = 12 minutes. If it starts at 8 minutes it ends at 20."]);
ask("An unequal first class",clinic+"Choose heights for the three bars, in order. Adjust each by half a unit in the lab.",density,[3,2,2,2,0],[3.5,1.5,2],
  "Read both boundaries before dividing.","The three widths are 6, 12 and 12. Divide each frequency by its own width.","The heights are 21 ÷ 6 = 3.5, 18 ÷ 12 = 1.5 and 24 ÷ 12 = 2.","ordered");
ask("A missing axis label","A bar starting at 6 min has frequency density 1.5 and represents 18 people. At what time in minutes does it end?",density,[3,3.5,1.5,2,0],18,
  "Find the width first.","The width is 18 ÷ 1.5 = 12 minutes.","Add the starting time to obtain 6 + 12 = 18 minutes.");
ask("A mean from the report",clinic+"Use the class midpoints to estimate the mean in minutes. Give the unrounded result as a fraction.",density,[3,3.5,1.5,2,1],"95/7",
  "Use frequencies as weights. The heights alone do not count people.","The midpoint total is 21 × 3 + 18 × 12 + 24 × 24 = 855.","The estimated mean is 855 ÷ 63 = 95/7 minutes.");
ask("An exact statement",clinic+"Select all statements guaranteed by the table.",density,[3,3.5,1.5,2,1],"Exactly 39 waits are under 18 min|The median lies in the second class",
  "Find the central position and check where each class ends.","There are 63 waits. The first two intervals contain 21 + 18 = 39. Position 32 is in the second interval.","The median class and count are fixed. The individual times and their exact mean are unknown.",["Exactly 39 waits are under 18 min","The median is exactly 12 min","The median lies in the second class","The mean is exactly 95/7 min"]);

section("Exit · work independently",main,5,[28,29,30],
  "Use totals, named measures and labelled units. Check the last diagram by multiplying each width by its height.");
ask("Exit · catch the zero","The numbers of mistakes 0, 1, 2, 3, 4 occur with frequencies 5, 4, 3, 2, 1 respectively. Give the median then the mean.","frqRows",[5,4,3,2,1,0],"1,4/3",
  "Include all fifteen scripts.","The eighth script in order has one mistake. The total is 4 + 6 + 6 + 4 = 20.","The mean is 20 ÷ 15 = 4/3 mistakes.","ordered");
ask("Exit · compare the boxes","Two classes have quiz summaries A: 6, 12, 18, 24, 30 and B: 10, 14, 18, 22, 26. Find the difference between the medians and then the positive difference between the IQRs.","bpPair",[2,0,0],[0,4],
  "The centre lines agree. Check the box widths.","Both medians are 18, giving difference 0. The IQRs are 24 − 12 = 12 and 22 − 14 = 8.","The difference between the IQRs is 4 points.","ordered");
ask("Exit · check by area","Three adjoining histogram bars have widths of 10 minutes and heights of 2, 4 and 3. How many observations do they represent altogether?",density,[2,2,4,3,0],90,
  "Frequency density is measured per minute.","The areas are 10 × 2, 10 × 4 and 10 × 3.","Adding gives 20 + 40 + 30 = 90 observations.");

export const averagesReviewDeck=assemble(course[65],groups,cards,{model:density,seed:[1,2,2,2,0]},{
  hook:"A report says the tallest bar always represents the largest number of people. Can you build a counterexample?",
  objective:"Choose a measure, recover missing data, compare samples and use frequency density to draw and audit a histogram.",
  success:"I can justify each conclusion with a calculation and identify when grouped information only permits an estimate.",
  codes:"C9.1–C9.4 / E9.1–E9.4 · E9.7",
  homework:"Measure 20 waiting times. Use three touching intervals of different widths covering every result. Draw a histogram and recover all counts from its areas. Compare the midpoint estimate with the original mean.",
  examples,
  notes:[
    ["Choose a measure","Use a mean to share a total, a median for the middle and a mode for the most frequent value or category."],
    ["Read the display","Use the stem key and retain repeated leaves. In a frequency table add the counts, including those attached to the value zero."],
    ["Compare","Identify the typical value and the spread. IQR measures the middle half. Range uses the two extremes."],
    ["Estimate","Multiply each midpoint by its frequency. Divide the estimated total by the sample size and state the assumption."],
    ["Histogram","Frequency density = frequency ÷ width. Use adjoining intervals and a continuous horizontal scale. The sum of the bar areas recovers the sample size."]
  ]
});
