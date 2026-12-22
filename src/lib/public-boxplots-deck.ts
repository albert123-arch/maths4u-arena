import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {BoxplotsModel} from "./public-boxplots-tools";

const {groups,cards,examples,section,ask}=lessonCards<BoxplotsModel>();
const spread="statistics-quartiles-and-spread",main="statistics-averages-and-range";
const read="bpProbe",build="bpBuild",twin="bpTwin",pair="bpPair",limit="bpStandard";
const wait="A waiting-time plot in minutes has caps at 3 and 26, box edges at 8 and 18 and a dividing line at 11. ";
const mass="Masses in grams are 3, 5, 7, 9, 13, 14, 18, 25. ";
const hidden="Ten scores are summarised by 1, 5, 10, 16, 24 (minimum, Q1, median, Q3, maximum). ";

section("A five-number picture",spread,9,[1,2,4,5],
  "Use whiskers ending at the minimum and maximum throughout this lesson. The box extends from Q1 to Q3. Its dividing line is the median. Read positions on a linear scale.",
  ["A scale starting at 20","A box starts two small divisions after 20 and ends one division before 40. There are five divisions per 10 units. Each is worth 2, so the edges are at 24 and 38 and the IQR is 14."]);
ask("The dividing line",wait+"What is the median wait in minutes?",read,[1,0,0],11,
  "Find the line inside the box.","The central line is drawn at 11 on the time scale.","The median is 11 minutes. It need not lie halfway along the box.");
ask("Two widths",wait+"Give the IQR and then the range in minutes.",read,[1,8,1],[10,23],
  "Use box edges first and whisker ends second.","The middle half spans 18 − 8 = 10 minutes.","All the waits span 26 − 3 = 23 minutes.","ordered");
ask("A longer section",wait+"How many minutes longer is the right whisker than the left whisker?",read,[1,18,0],3,
  "Measure from each box edge to its cap.","The left whisker spans 8 − 3 = 5. The right spans 26 − 18 = 8.","The difference is 8 − 5 = 3 minutes.");
ask("Half-millimetre ticks","The scale for lengths starts at 50 mm. Five equal divisions lead to 52.5 mm. The median line is 15 divisions from 50. Find the median in mm.",read,[2,0,0],57.5,
  "Work out the value of one interval.","Each step is (52.5 − 50) ÷ 5 = 0.5 mm.","The median is 50 + 15 × 0.5 = 57.5 mm.");
ask("Across freezing","A temperature plot has whisker ends at −12°C and 11°C, edges at −6°C and 4°C and median −1°C. Give its range and IQR, in that order, in degrees Celsius.",read,[3,15,0],[23,10],
  "Move across zero when subtracting a negative temperature.","The full span is 11 − (−12) = 23 degrees.","The box spans 4 − (−6) = 10 degrees.","ordered");

section("Extended · draw the summary",spread,10,[6,7,9,10],
  "For even samples find the median, then the medians of the two equal halves. Mark the scale and unit. Place the median and box, then join its edges to the extremes.",
  ["Eight lengths in cm","For 1, 4, 8, 10, 14, 17, 19, 20 the halves have medians 6 and 18. Draw the box from 6 to 18, mark 12 inside and extend whiskers to 1 and 20."]);
ask("First stroke",mass+"Where should the median line go, in grams?",build,[1,0,0],11,
  "Use positions four and five.","The middle readings are 9 g and 13 g.","Their mean is 11 g, even though no object weighs exactly 11 g.");
ask("Complete the box",mass+"Use medians of halves. Where should the left and right edges go, in grams?",build,[1,1,0],[6,16],
  "Split the eight values into two groups of four.","The lower middle pair gives (5 + 7) ÷ 2 = 6.","The upper middle pair gives (14 + 18) ÷ 2 = 16.","ordered");
ask("Caps for the batch",mass+"The box runs from 6 to 16. Give the left and right whisker lengths, in grams.",build,[1,2,1],[3,9],
  "Use the remaining distances to the extreme values.","The smallest mass is 3 g, so the left length is 6 − 3 = 3 g.","The greatest mass is 25 g, so the right length is 25 − 16 = 9 g.","ordered");
ask("Five marks on paper","For 6, 8, 8, 10, 10, 12, 15, 17, 18, 24 use medians of halves. Choose the five numbers to draw.",build,[2,0,0],"6, 8, 11, 17, 24",
  "Each half has an odd number of observations.","Positions 3 and 8 give 8 and 17. Average positions 5 and 6 to obtain 11.","Add the minimum 6 and maximum 24 to those three quartiles.",["6, 8, 10, 17, 24","6, 8, 11, 17, 24","6, 9, 11, 16, 24"]);
ask("Whiskers disappear","For 2, 2, 2, 2, 6, 6, 7, 7, 9, 9, 9, 9 use medians of halves. Which whiskers have zero length?",build,[3,2,0],"Both",
  "Can a quartile equal an extreme?","Q1 is the mean of positions 3 and 4, both 2. Q3 uses positions 9 and 10, both 9.","Each quartile already coincides with its corresponding endpoint.",["Left only","Right only","Both","Neither"]);

section("What the five values conceal",main,7,[11,13],
  "Several data sets can share all five numbers. Try changing values away from the quartile positions. Check the order after every change.",
  ["A different total","In 2, 4, 7, 8, 9, 10, 11, 14, 15, 18 change the second score from 4 to 6. The five plotted values stay fixed, but the mean increases by 2 ÷ 10 = 0.2."]);
ask("Which facts survive?",hidden+"Select all quantities determined by this summary.",twin,[0,0],"Range|Median|IQR",
  "Which quantities need all the values or frequencies?","The extremes give the range. The box gives both the median and IQR.","A total is missing for the mean. Repeated scores are hidden, so the mode is uncertain.",["Range","Mean","Median","Mode","IQR"]);
ask("Same five, different mean","Sample 1 is 1, 2, 5, 6, 8, 12, 13, 16, 18, 24. Sample 2 is 1, 4, 5, 5, 9, 11, 15, 16, 23, 24. By how much does the mean increase?",twin,[0,1],0.8,
  "Compare the totals, then divide by the common sample size.","The totals are 105 and 113. The two samples have ten scores each.","The increase is (113 − 105) ÷ 10 = 0.8 points.");
ask("Position or observation?",hidden+"Which statement about the score 10 is justified?",twin,[1,1],"It can lie between two scores",
  "Think of an even number of observations.","The median averages the fifth and sixth scores. These could be 9 and 11.","Their mean is 10, so the summary does not prove that anyone scored exactly 10.",["It must occur twice","It can lie between two scores","It must be the most common score"]);

const journeys="Journey times (min), in order minimum, Q1, median, Q3, maximum, are A: 3, 9, 12, 15, 27 and B: 6, 10, 14, 18, 22. ";
const quiz="Quiz summaries (minimum, Q1, median, Q3, maximum) are A: 6, 12, 18, 24, 30 and B: 10, 14, 18, 22, 26. ";
const repairs="Repair times (hours) have five-number summaries A: 2, 4, 7, 9, 24 and B: 5, 6, 8, 9, 13. ";

section("Journeys on the same scale",spread,9,[14,15,18],
  "Give evidence about a typical time and a measure of spread separately. State whether you mean the middle half or the entire sample.",
  ["A travel choice","Route P has median 20 min and IQR 6 min. Route Q has median 18 min and IQR 9 min. Q has a shorter typical journey by 2 min. P has a smaller central spread by 3 min. Neither claim compares the maxima."]);
ask("Typical saving",journeys+"How many minutes shorter is the median on A?",pair,[1,0,0],2,
  "Read the line through each box.","The median times are 12 min on A and 14 min on B.","The saving in typical time is 14 − 12 = 2 min.");
ask("Central consistency",journeys+"Calculate the IQR for A then B, in minutes.",pair,[1,1,1],[6,8],
  "Compare the lengths of the boxes.","For A the difference is 15 − 9 = 6.","For B the difference is 18 − 10 = 8.","ordered");
ask("Change the measure",journeys+"By how many minutes does the range for A exceed that for B?",pair,[1,1,0],8,
  "Use the entire span for each journey.","The ranges are 27 − 3 = 24 and 22 − 6 = 16.","A has the larger range by 24 − 16 = 8 min.");
ask("A strict deadline",journeys+"A traveller only accepts routes whose longest observed journey was at most 24 min. Which routes qualify?",pair,[1,0,1],"B only",
  "Check the rightmost caps.","A reaches 27 min. B reaches only 22 min.","Only B stays within the deadline in this sample.",["A only","B only","Both","Neither"]);
ask("A claim about both routes",journeys+"Select every conclusion supported by these samples.",pair,[1,0,0],"A has a lower median|B has a smaller range",
  "Look for absolutes such as every and for the choice of spread.","The medians are 12 and 14. The ranges are 24 and 16, while the IQRs are 6 and 8.","A wins on median and IQR. A time of 27 on A exceeds even the longest time on B.",["A has a lower median","B has a smaller IQR","Every A journey is quicker","B has a smaller range"]);

section("Equal centres and different spreads",main,7,[19,21],
  "A narrower box represents a smaller IQR. Neither the width nor the height of a box gives the number of people in a group.",
  ["Clubs with equal medians","If the medians are both 15 and the boxes run from 10 to 21 and from 13 to 17, their widths are 11 and 4 points. The second club has less central variation. The sizes of the clubs are unknown."]);
ask("Shared features",quiz+"Select all the features that are equal.",pair,[2,0,0],"Median|Midpoint of the extremes",
  "Work with the five values in each row.","Both medians are 18. The midpoints (6 + 30) ÷ 2 and (10 + 26) ÷ 2 are also 18.","The ranges are 24 and 16. The IQRs are 12 and 8, so neither spread agrees.",["Range","Median","IQR","Midpoint of the extremes"]);
ask("Relative width",quiz+"Write the IQR of B as a fraction of the IQR of A.",pair,[2,0,1],"2/3",
  "Form the quotient of the two widths in the requested order.","The boxes have widths 12 points for A and 8 points for B.","The fraction is 8/12 = 2/3.");
ask("An unjustified head count",quiz+"A student says that the wider box must represent more pupils. Which extra information would settle this?",pair,[2,1,1],"The two sample sizes",
  "Check which quantities measure people and which measure points.","The horizontal axis measures points. The width compares score differences.","Only the sample sizes would tell us which class had more pupils.",["The two ranges","The two sample sizes","The tick spacing"]);
ask("A change of scoring",quiz+"Each pupil earns 5 bonus points, with no cap. Give the new median and new IQR for B, in points.",pair,[2,1,0],[23,8],
  "Translate both edges as well as the median.","The median increases from 18 to 23. The edges become 19 and 27.","The new IQR is 27 − 19 = 8, unchanged.","ordered");
ask("Recover an edge","A quiz box has the same median as B, 18 points. Its IQR is 8 and its right edge is at 22. What is its lower quartile?",pair,[2,0,1],14,
  "Subtract the width from the upper edge.","Q3 − Q1 = 8, with Q3 = 22.","So Q1 = 22 − 8 = 14 points.");

section("Choosing a repair team",spread,6,[24,26],
  "Turn a service requirement into a comparison of named statistics. A claim about past times does not guarantee the next result.",
  ["Two conditions","Choose a service with median at most 9 h and IQR below 4 h. A service with median 8 h and IQR 4 h fails the strict second condition. A service with median 9 h and IQR 3 h meets both."]);
ask("A pair of conditions",repairs+"Which team has median at most 8 h and IQR at most 4 h?",pair,[3,0,0],"Team B",
  "Test both conditions for each team.","A has median 7 and IQR 9 − 4 = 5. B has median 8 and IQR 9 − 6 = 3.","Both pass the median test. Only B passes the IQR test.",["Team A","Team B","Both teams","Neither team"]);
ask("A long upper tail",repairs+"How many more hours does the upper whisker of A span than that of B?",pair,[3,1,0],11,
  "The upper box edges coincide.","For A the length is 24 − 9 = 15. For B it is 13 − 9 = 4.","The difference is 15 − 4 = 11 hours.");
ask("Service promise",repairs+"Team B advertises that every future repair will take at most 13 h. Choose the strongest justified statement.",pair,[3,0,1],"Every sampled B repair met 13 h",
  "Distinguish a sample maximum from a guarantee.","The observed maximum of 13 h bounds every B time in this sample.","A future repair may take longer. The five numbers do not give a guarantee.",["Every future B repair will meet 13 h","Every sampled B repair met 13 h","Half of B repairs took 13 h"]);
ask("Stretch the time axis",repairs+"If every A time doubles during a simulation, give its new median and new IQR in hours.",pair,[3,1,1],[14,10],
  "Doubling a positive time preserves its position in the ordered list.","The new median is 2 × 7 = 14.","The edges double to 8 and 18, so the IQR is 18 − 8 = 10.","ordered");

const first="Run 1 job times (min) are 2, 3, 5, 6, 8, 10, 12, 15, 16, 19. ";
const second="Run 2 times (min) are 2, 4, 5, 7, 7, 11, 11, 15, 18, 19. ";
section("Experiment · inside a target",main,7,[28,31],
  "Move the limit line and count jobs meeting the target. If the limit is inclusive, count every dot on the line too. Compare results for two runs with identical plots.",
  ["Include or exclude?","Times of 3, 5, 5, 8 minutes include three jobs taking at most 5 minutes, but only one taking less than 5 minutes. Equality matters at a tied value."]);
ask("One deadline, two runs",first+second+"Give the counts taking at most 7 minutes for runs 1 and 2, in that order.",limit,[7,0,0],[4,5],
  "Include the jobs exactly on the line.","In run 1 the first four times are at most 7.","In run 2 the first five qualify because both 7s count.","ordered");
ask("A stricter target",second+"What percentage took less than 7 minutes?",limit,[7,1,1],30,
  "This time exclude both observations at 7.","Only 2, 4 and 5 are strictly below 7.","The percentage is 3 ÷ 10 × 100 = 30%.");
ask("Move the marker",first+"Find the smallest whole-minute limit that at least 70% of jobs met. A job on the limit counts.",limit,[9,0,1],12,
  "Find the seventh time in order.","Seven of the ten jobs are required. The seventh job took 12 min.","A limit of 11 includes just six. The smallest possible limit is 12 min.");
ask("Can the box decide?",first+second+"Both plots show 2, 5, 9, 15, 19. Which quantity could differ between two runs with this summary?",limit,[7,1,0],"Number finished within 7 min",
  "Compare the third, middle and eighth positions with the count near 7.","Both runs have range 17, median 9 and IQR 10.","The runs give four and five times at most 7 minutes. This count is hidden by the summary.",["Median","Range","Number finished within 7 min","IQR"]);

section("Exit · justify your choice",spread,5,[32,33,34],
  "Finish independently. Give the median and spread in their original units and state the condition that matters for your choice.");
ask("Exit · a new drawing","A box for lengths in mm runs from 54 to 60 with median 57.5 and caps at 51 and 64. Find the IQR and range in mm, in that order.",read,[2,15,1],[6,13],
  "The axis can start above zero.","Subtract the box edges to get 60 − 54 = 6.","The distance between caps is 64 − 51 = 13.","ordered");
ask("Exit · reconstruct the middle","Ten masses in grams have ordered values 6, 8, 8, 10, 10, 12, 15, 17, 18, 24. Give the median and IQR using medians of halves.",build,[2,1,0],[11,9],
  "Average the two central values and use the third value of each half.","The central values 10 and 12 give median 11 g.","Q1 = 8 and Q3 = 17. The IQR is 9 g.","ordered");
ask("Exit · two priorities",journeys+"A passenger prioritises the lower median. Another wants the smaller range. Which routes would they choose, respectively?",pair,[1,0,0],"A then B",
  "Match each person to a different measure.","The lower median is 12 min on A, compared with 14 min on B.","The smaller range is 16 min on B, compared with 24 min on A.",["A then A","A then B","B then A","B then B"]);

export const boxplotsDeck=assemble(course[64],groups,cards,{model:build,seed:[1,0,0]},{
  hook:"Two sets of job times have exactly the same box and whiskers. Could one team still complete more jobs within seven minutes?",
  objective:"Use a box plot as a visual tool for five-number summaries and compare centres, spreads and deadlines on a shared scale.",
  success:"I can draw a summary from ordered data, use the median and IQR in context and identify information that the diagram hides.",
  codes:"C9.2 / E9.2 · E9.3",
  homework:"Record ten times for a short task. Draw a box plot. Change two times without changing any plotted position. Compare the means and give a time limit that separates the two success rates.",
  examples,
  notes:[
    ["Scale","Label equal intervals and units. A time scale may start above zero. Read differences using the value of one division."],
    ["Summary","Use the minimum, lower quartile, median, upper quartile and maximum. For these even samples take medians of halves."],
    ["Drawing","Put a line at the median, a box from Q1 to Q3 and whiskers to the extremes. An extreme can coincide with a box edge."],
    ["Comparison","Compare medians for typical values, IQRs for the middle halves and ranges for overall spreads. Support each claim with figures."],
    ["Limits","The mean, sample size and exact number within an arbitrary target generally need extra data. A sample maximum is a past observation."]
  ]
});
