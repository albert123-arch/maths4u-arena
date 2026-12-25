import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-compare-data";

const graph="lower-0862-s8-data-graphs",sampling="lower-0862-s8-sampling",both="s8CompareStats",table="s8WeightGroups",dice="s7DiceStats";
const AB=[1,2,0,0,0],CD=[3,4,0,0,0],EF=[5,6,0,0,0];
const times="Two teams have times in seconds. A records 8, 9, 9, 10, 11, 13. B records 3, 7, 9, 11, 13, 17. ";
section("Describe a result",reader,8,[1,2,6],
  "Mean, median and mode describe a centre in different ways. Range measures the distance between extremes. Choose a comparison that answers the question and state what a higher number means in context.",
  ["Different summaries","For 3, 3, 6, 8 the mean is 5, the median is 4.5, the mode is 3 and the range is 5. Equal numerical results need not describe the same feature."]);
ask("A question about consistency","Four summaries are offered. Which one measures spread?",both,AB,"Range",
  "Look for a difference between extreme observations.","Mean, median and mode are measures of central tendency.","Range measures spread.",["Mean","Range","Median","Mode"]);
ask("Compare the means",times+"Find the two means in seconds, A first.",both,AB,[10,10],
  "Compare both totals and sample sizes.","Each team has total 60 seconds across six runs.","Both means are ~60/6=10~ seconds.","ordered");
ask("The middle of A",times+"Find A’s median in seconds.",both,AB,9.5,
  "For six runs use the third and fourth values.","The two central values are 9 and 10.","Their mean is 9.5 seconds.");
ask("The middle of B",times+"How much greater is B’s median than A’s, in seconds?",both,AB,.5,
  "Compare the two central pairs.","B’s median is ~(9+11)/2=10~ and A’s is 9.5.","The difference is 0.5 seconds.");
ask("A repeated time",times+"Which team has a single most frequent time?",both,AB,"Team A",
  "Look at stacked dots on each row.","Time 9 occurs twice for A. B has no repeat.","Only team A has a mode.",["Team A","Team B","Both"]);
ask("Consistency",times+"Give the ranges in seconds, A first.",both,AB,[5,14],
  "Use the highest and lowest times for each team.","For A subtract 8 from 13. For B subtract 3 from 17.","The ranges are 5 and 14 seconds. A is more consistent by this measure.","ordered");
section("A single reading changes",reader,8,[9,10,11],
  "An unusually high reading can move the mean while the median stays fixed. Try changing one observation in the model and explain each change with a calculation.",
  ["Move one point","For five observations, replacing a value by one 15 higher adds 15 to the sum. It increases the mean by ~15/5=3~. The middle value may be unchanged."]);
const changed="The original list is 8, 9, 9, 10, 11, 13. Replace just the final 13 by 25. ";
const raised=[1,1,12,0,0];
ask("A corrected total",changed+"Find the new sum.",both,raised,72,
  "Use the change in the single reading.","The original sum was 60. The new last value adds 12.","The corrected total is 72.");
ask("A corrected average",changed+"Find the new mean.",both,raised,12,
  "The number of readings has not changed.","The new sum is 72.","Divide by six to obtain 12.");
ask("A stable middle",changed+"Find the new median.",both,raised,9.5,
  "Check whether the new value changes either middle position.","The third and fourth readings are still 9 and 10.","The median stays at 9.5.");
ask("Which measures move?",changed+"Select every summary whose numerical value changes.",both,raised,"Mean|Range",
  "Compare the sum, the middle pair, repeated values and the extremes.","The mean increases by 2. The range increases by 12.","The mode and median stay fixed. Only mean and range change.",["Mean","Median","Mode","Range"]);
ask("Report a typical time",changed+"The high reading included a long interruption. Which of the mean or median is less affected here?",both,raised,"Median",
  "Compare each summary before and after the change.","The median does not move, but the mean increases from 10 to 12.","The median is less affected. A report should mention the interruption.",["Mean","Median","Equally affected"]);
const scores="Group A has scores 4, 4, 5, 6, 6, 7, 7, 9. Group B has 4, 5, 5, 5, 6, 6, 8, 9. ";
section("Similar summaries, different scores",reader,8,[12,14,17],
  "Two lists may share a mean and a range but differ in the middle. Compare both the individual values and the summaries. A data set can have several modes.",
  ["Check ties","The values 1, 1, 2, 4, 4, 6 have two modes, 1 and 4. Both occur twice. The median is the mean of 2 and 4, which is 3."]);
ask("All the modes",scores+"List all modes of A from smallest to largest.",both,CD,[4,6,7],
  "There is a tie for the greatest frequency.","The numbers 4, 6 and 7 occur twice each. The others occur once.","All three values, 4, 6 and 7, are modes.","ordered");
ask("One clear mode",scores+"Find the mode of B.",both,CD,5,
  "Compare the height of each stack in the second row.","There are three 5s but no other score occurs three times.","The mode is 5.");
ask("Two central pairs",scores+"Enter the medians of A and B in that order.",both,CD,[6,5.5],
  "Use the fourth and fifth observations of each group.","A has 6 and 6. B has 5 and 6.","The medians are 6 and 5.5.","ordered");
ask("Mean score",scores+"Both groups have the same mean. Find it.",both,CD,6,
  "Count all eight scores in each group.","Each list sums to 48.","The mean is ~48/8=6~.");
ask("Possible claim",scores+"Which summaries agree for these two groups?",both,CD,"Mean|Range",
  "Compare the sums and extremes as well as the middle values.","Each group has mean 6 and extremes 4 and 9.","The ranges are both 5. Their medians and modes differ.",["Mean","Median","Modes","Range"]);
ask("Choose the divisor","A table shows the scores 1, 2, 3, 4, 5 with frequencies 2, 2, 4, 1, 1. Which number should divide the total of the scores to find their mean?",table,[2,2,4,1,1,0,0],10,
  "Count people, including everyone with a repeated score.","Add the frequencies to find ~2+2+4+1+1=10~.","Divide by 10, even though there are only five possible scores.");

section("Use every observation",reader,8,[19,21,23],
  "Multiply each value by its frequency and add the products. For the median, use the ordered positions in the expanded list. For the mode, report a score rather than the height of its bar.",
  ["A small table","The scores 1, 2, 3 have frequencies 1, 4, 1. The total score is ~1+8+3=12~ for six observations. The mean is 2."]);
const weighted="Scores 1, 2, 3, 4 and 5 have frequencies 2, 2, 4, 1 and 1 respectively. ";
const freq=[2,2,4,1,1,0,0];
ask("A weighted total",weighted+"Find the sum of the ten scores.",table,freq,27,
  "Each of the four threes contributes three points.","The products in score order are 2, 4, 12, 4 and 5.","Their sum is 27.");
ask("A weighted mean",weighted+"Find the mean score.",table,freq,2.7,
  "Open the full list and check the number of scores.","The products total 27 for ten scores.","The mean is ~27/10=2.7~.");
ask("The modal score",weighted+"Which score is the mode?",table,freq,3,
  "The highest frequency is four.","The value with four entries is 3.","The mode is the score 3.");
ask("Locate the centre",weighted+"Find the median score.",table,freq,3,
  "Locate the fifth and sixth observations in order.","The first four scores are two ones and two twos. The next four are threes.","Both middle observations are 3, giving median 3.");
ask("Compare two means",weighted+"How far below the mean of the five distinct labels is the actual mean?",table,freq,.3,
  "Compare a mean of five labels with a mean of ten scores.","The labels have mean 3. The scores have mean 2.7.","The difference is 0.3.");
ask("Add two top scores",weighted+"Two further scores of 5 are recorded. Give the new sum and count in that order.",table,freq,[37,12],
  "Raise the frequency of 5 by two.","The sum increases by 10 and the count by two.","This gives a sum of 37 from 12 scores.","ordered");
section("Check the meaning of higher",reader,7,[24,26,27],
  "Compare statistics in context. For a waiting time, a smaller typical value can be preferable. Identical ranges do not imply matching data.",
  ["Neither measure decides alone","Queue P has median 6 minutes and range 3 minutes. Queue Q has median 4 and range 10. Q has a lower typical wait. P has the smaller spread by range."]);
const wait="Queue A records 2, 3, 4, 4, 5, 6 minutes. Queue B records 6, 6, 6, 7, 7, 10 minutes. ";
ask("Both means",wait+"Find both means in minutes, A first.",both,EF,[4,7],
  "There are six waits in each queue.","The sums are 24 and 42 minutes.","Dividing each by six gives 4 and 7 minutes.","ordered");
ask("Both medians",wait+"Enter the medians in minutes for A and B, in order.",both,EF,[4,6.5],
  "Use the central pair from each ordered list.","The pairs are (4, 4) and (6, 7).","The medians are 4 and 6.5 minutes.","ordered");
ask("Do ranges agree?",wait+"Find the absolute difference between their ranges in minutes.",both,EF,0,
  "First compare each maximum with its own minimum.","The ranges are ~6-2=4~ and ~10-6=4~.","They are equal, so their difference is zero.");
ask("A practical decision",wait+"Which queue would you choose to minimise the median waiting time?",both,EF,"Queue A",
  "A lower typical wait is preferable here.","The medians are 4 and 6.5 minutes.","Queue A has the lower median in this sample.",["Queue A","Queue B","No difference"]);
ask("No exceptions?",wait+"Is every recorded wait in A strictly shorter than every recorded wait in B?",both,EF,"No",
  "Compare the longest wait in A with the shortest in B.","Both lists contain a wait of 6 minutes.","Equality is enough to disprove a claim of strictly shorter waits.",["Yes","No"]);
section("Use a sample to check a prediction",graph,10,[29,32,34,37],
  "List the equally likely ordered outcomes for two fair independent dice. Compare the predicted share of a sum with its observed share. Record the number of trials with every result.",
  ["From pairs to predictions","A sum of 3 has two ordered pairs, (1, 2) and (2, 1), out of 36. The expected frequency in 90 trials is ~90\\times2/36=5~. The observed frequency can differ."]);
const ten="The first ten sums of two dice are 6, 4, 7, 8, 5, 7, 10, 3, 9, 7. ";
const twenty=ten+"The next ten are 12, 4, 6, 7, 5, 9, 8, 7, 5, 11. ";
ask("Count a predicted sum","Two fair independent six-sided dice are rolled. How many equally likely ordered pairs have sum 7?",dice,[10,7,0],6,
  "Pair each possible first die with a partner making seven.","The partners for 1 through 6 are 6 through 1.","All six partners are possible, giving six ordered pairs.");
ask("A theoretical share","For two independent fair six-sided dice, find the probability of a sum of 7.",dice,[10,7,1],"1/6",
  "Count six choices for each die.","Six ordered pairs give seven out of 36 equally likely pairs.","The probability is ~6/36=1/6~.");
ask("The first mean",ten+"Find the mean of these ten sums.",dice,[10,7,0],6.6,
  "Use the recorded sums, including repeats.","The sum of all ten results is 66.","The mean is 6.6.");
ask("The first proportion",ten+"What percentage of these totals are 7?",dice,[10,7,0],30,
  "Count how often 7 occurs.","Seven appears three times.","Three in ten gives 30 per cent.");
ask("All twenty results",twenty+"How many of the twenty sums equal 7?",dice,[20,7,0],5,
  "Count the additional sevens separately.","The first list has three and the second has two.","The total frequency is five.");
ask("Update the percentage",twenty+"What percentage of all the recorded sums are 7?",dice,[20,7,0],25,
  "Use the new sample size.","The frequency of 7 is five among twenty.","This gives 25 per cent.");
ask("Update the mean",twenty+"Find the mean of all twenty sums.",dice,[20,6,0],7,
  "Combine the two totals before dividing.","The batches sum to 66 and 74.","The combined mean is ~140/20=7~.");
ask("A comparison with theory",twenty+"Which observed share of sevens is closer to one sixth?",dice,[20,7,1],"All twenty",
  "Compare the two percentages with about 16.7%.","The observed shares are 30% and 25%. Each is above the prediction.","The second share, from all twenty, is closer.",["First ten","All twenty","Equally close"]);
ask("The next trial",twenty+"Assume the dice are fair and all rolls independent. Is the next roll guaranteed to move the observed fraction closer to one sixth?",dice,[20,7,1],"No",
  "Try adding another seven.","Another seven would give ~6/21~, above the current ~5/20~.","That moves the fraction further from the prediction, so improvement is not guaranteed.",["Yes","No"]);

section("Who was included?",sampling,5,[40,41],
  "Before making a claim about everyone, check who was observed. A difference between two groups may be real in the records without being a reliable prediction for the next group.",
  ["Equal numbers or equal shares?","Surveying 10 of 20 staff and 10 of 80 members includes half the staff and one eighth of the members. These two groups are sampled at different rates."]);
ask("A summary can hide variation",times+"A coach says equal means show that both teams are equally consistent by range. Is this justified?",both,AB,"No",
  "Compare the distances from fastest to slowest.","The means are 10 but the ranges are 5 and 14 seconds.","The ranges differ, so the conclusion is unsupported.",["Yes","No"]);
ask("Check a prediction",scores+"A new score of 12 is added to B. Will B’s mean still equal A’s original mean?",both,CD,"No",
  "Keep the new score separate from the original group.","B now totals 60 across nine scores. Its mean is ~60/9~.","This exceeds A’s mean of 6.",["Yes","No"]);
ask("Within a group","In an exhibition, 10 of 20 rooms have area at least 60 m². Of these 10 rooms, eight have at least 30 visitors. What percentage of the larger rooms reach that visitor threshold?","s8RoomGroups",[60,30,1,0],80,
  "The question restricts the comparison to the larger rooms.","Eight out of the ten larger rooms reach the threshold.","The percentage is 80%. Using all 20 would answer a different question.");
ask("An uneven sample","A group of 40 is sampled by choosing 10 people. A second group has 120 people. How many should be chosen from the second group for the same sampling fraction?","s8SamplePlan",[40,120,10,10],30,
  "Find the proportion selected from the first group.","Ten of 40 is one quarter.","A quarter of 120 is 30. Selection within each group should also be fair.");
ask("Too broad a claim",wait+"A report says A will always have a smaller mean than B on every later day. Does the sample prove this?",both,EF,"No",
  "Decide which days the observations describe.","A has the lower mean for these recorded waits.","A later day can have different demand or staffing. The word always goes beyond the evidence.",["Yes","No"]);
section("Exit check",reader,6,[43,44,45],"Read a frequency table, compare variation and name the evidence behind your conclusion.");
ask("Exit · Mean from counts","Scores 1, 2, 3, 4 and 5 have frequencies 1, 2, 3, 2 and 2. Find the arithmetic mean.",table,[1,2,3,2,2,0,0],3.2,
  "Multiply each score by its frequency.","The ten scores total ~1+4+9+8+10=32~.","The mean is 3.2.");
ask("Exit · Change in spread",changed+"By how much does the range increase?",both,raised,12,
  "The minimum remains the same.","The old range is 5 and the new range is 17.","The increase is ~17-5=12~.");
ask("Exit · Median gap",wait+"How many minutes lower is the median of A than that of B?",both,EF,2.5,
  "Locate the two middle pairs.","The medians are 4 minutes for A and 6.5 minutes for B.","The gap is ~6.5-4=2.5~ minutes.");

export const usingStats8Deck=assemble(lowerLessons[169],groups,cards,{model:both,seed:AB},{
  hook:"Two teams have the same mean time. Would you be equally confident about predicting their next runs?",
  objective:"Use mean, median, mode and range to compare distributions, examine variation and judge predictions from samples.",
  success:"I can calculate an average from frequencies, test the effect of one changed value and qualify a conclusion about a wider group.",
  codes:"8Ss.04 · 8Ss.05 · 8Ss.01",
  homework:"Make two groups of six whole-number waiting times with the same mean but different ranges. Write a prediction and explain what a new sample might change. Include an example where two groups have the same range but different medians.",
  examples,notes:[
    ["Mean","Divide the sum of value times frequency by the total frequency."],
    ["Median","Order all observations. Use the middle value or the mean of the middle two."],
    ["Mode","Report the most frequent value or values. Check for ties."],
    ["Range","Maximum minus minimum. One changed extreme can affect it."],
    ["Evidence","Distinguish the recorded sample from the wider population."]
  ]
});
