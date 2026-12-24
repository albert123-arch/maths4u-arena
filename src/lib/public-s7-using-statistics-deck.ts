import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-averages-range",tables="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data";

section("Choose a useful average",reader,11,[1,2,4,6,7,9],"Use mode, median and mean for different questions. Describe the spread separately.",
  ["One unusually long visit","Five visits last 5, 6, 6, 7 and 36 minutes. The total of 60 gives a mean of 12. The median of 6 is closer to the four short visits. The range of 31 warns us that the visits differ greatly."]);
ask("Which measure is possible?","A club records pupils' favourite colours. Which of mean, median or mode can name the most popular colour?","s7Describe",[1,0,0,0],"Mode",
  "A colour has no numerical size.","The most frequent category is the mode.","Use the same idea as looking for the tallest stack of equal values on a dot plot.",["Mean","Median","Mode"]);
ask("Five returns","A library records 6, 3, 5, 8 and 3 returns over five mornings. Give the mode, median and range.","s7Describe",[1,0,0,0],[3,5,5],
  "Order the values before pointing to the middle.","The list is 3, 3, 5, 6, 8. Three occurs most often and five is central.","Subtract three from eight for a range of five.","ordered");
ask("A fair share","If 6, 3, 5, 8 and 3 tokens are shared equally among five pupils, how many tokens does each get?","s7Describe",[1,0,0,0],5,
  "A fair share is a mean.","There are 25 tokens altogether.","Divide by five for five each.");
ask("An even number of results","The scores are 8, 4, 6, 10, 6 and 2. Give the two middle values in order after sorting, then the median.","s7Describe",[2,0,0,0],[6,6,6],
  "Six values have two middle positions.","The third and fourth readings in 2, 4, 6, 6, 8, 10 are six and six.","Their mean is six.","ordered");
ask("A long delay","Five waits are 4, 5, 4, 6 and 21 minutes. Which average uses the middle of the ordered list and resists the effect of the long delay?","s7Describe",[3,0,0,0],"Median",
  "Consider what happens if 21 rises to 31.","The ordered middle stays five.","The median is five minutes. The mean would rise from eight to ten.",["Mean","Median","Range"]);
ask("Compare with the long wait","For waits of 4, 5, 4, 6 and 21 minutes, give the mean, median and range in minutes.","s7Describe",[3,0,0,0],[8,5,17],
  "Calculate the total, then use the sorted list.","The sum is 40, so the mean is eight. The middle of 4, 4, 5, 6, 21 is five.","The range is 21 minus four, or 17.","ordered");
ask("Two popular sizes","The six size codes are 3, 6, 3, 7, 6, 5. Give the two modes in increasing order and the median.","s7Describe",[4,0,0,0],[3,6,5.5],
  "Two values tie for the highest frequency.","Both three and six occur twice. Ordered, the values are 3, 3, 5, 6, 6, 7.","The two central values average to 5.5.","ordered");
ask("No variation","Five seedlings are each 7 cm tall. Give their mean, mode and range in cm.","s7Describe",[5,0,0,0],[7,7,0],
  "Compare the largest and smallest values.","The mean and only repeated height are both seven.","All heights coincide, giving a range of zero.","ordered");
ask("All different","A race has times 8, 12, 7, 11, 9 and 13 seconds. Which statement is correct?","s7Describe",[9,0,0,0],"There is no single most frequent time.",
  "Check how many times each value occurs.","Every time occurs once.","No value occurs more frequently than any other. The median is still defined.",
  ["The fastest time is the mode.","There is no single most frequent time.","There is no median."]);

section("Change one reading",reader,10,[10,11,15,16,18],"Investigate the effect of a change. Decide which measure describes consistency and which describes a typical value.",
  ["A change of ten","If one score rises by 10 in a set of five, the total rises by 10 and the mean rises by 2. Whether the median changes depends on the new order."]);
ask("Training scores","The scores are 3, 5, 6, 8 and 8. Give the total, mean and range.","s7Describe",[6,0,0,0],[30,6,5],
  "Add all the values, including both eights.","The total of 30 divided by five gives six.","The range is eight minus three, or five.","ordered");
ask("Correct an entry","The last entry in 3, 5, 6, 8, 8 should be 18. Give the corrected mean, median and range.","s7Describe",[6,0,0,0],[8,6,15],
  "Increase the last entry by ten in the model.","The total becomes 40 and the mean is eight. The middle value remains six.","The new range is 18 minus three, or 15.","ordered");
ask("A new middle","Change the last reading of 6, 3, 5, 8, 3 to 13. Give the old median and the new median.","s7Describe",[1,0,0,0],[5,6],
  "Reorder after changing the low value.","The old ordered list has middle five.","Now 3, 5, 6, 8, 13 has middle six.","ordered");
ask("Six sprint times","Times in seconds are 8, 12, 7, 11, 9 and 13. Give mean, median and range in seconds.","s7Describe",[9,0,0,0],[10,10,6],
  "Sort to find the central two values.","The total of 60 gives a mean of ten. The centre of nine and eleven also gives ten.","The range is 13 minus seven, or six.","ordered");
ask("Ten scores","Ten scores are 6, 9, 4, 7, 9, 10, 4, 7, 7 and 5. Give the mean, mode and median.","s7Describe",[10,0,0,0],[6.8,7,7],
  "Look at positions five and six after ordering.","There are 68 points, so the mean is 6.8. Seven appears three times.","The fifth and sixth readings are both seven, giving median seven.","ordered");
ask("Which is more consistent?","Team A scores 1, 0, 2, 4, 3. Team B scores 2, 2, 1, 3, 2. If a smaller range means more consistent, which team is more consistent?","s7Describe",[7,0,0,0],"Team B",
  "Switch from list 7 to list 8.","A has range four and B has range two.","The smaller range belongs to B. Both means are two.",["Team A","Team B","Same consistency"]);
ask("Recover a missing score","Five scores have mean 8. Four are 3, 5, 6 and 8. Give the total needed and the fifth score.","s7Describe",[6,0,0,0],[40,18],
  "Undo division by five.","The required total is 40. The known scores sum to 22.","Subtract to get 18. Test by adding ten to the final eight in the model.","ordered");
ask("Which average for stocking?","A shop records shoe sizes sold. It wants to restock the single size sold most often. Which measure should it use?","s7Describe",[1,0,0,0],"Mode",
  "Choose by number of sales at each size.","The mode gives the most frequent size.","The mean could give a size that no customer actually purchased.",["Median","Mode","Mean"]);
ask("Test a prediction","A pupil predicts that adding ten to the largest value always raises the median. Which list disproves the claim?","s7Describe",[3,0,0,0],"4, 5, 4, 6, 21 with 21 changed to 31",
  "A counterexample must change a largest value and leave the median unchanged.","In 4, 4, 5, 6, 21 the middle is five. It remains five after the change.","The other proposal changes a smallest value, so it does not test the claim.",
  ["4, 5, 4, 6, 21 with 21 changed to 31","6, 3, 5, 8, 3 with the last 3 changed to 13"]);

section("Summarise a frequency table",tables,15,[19,22,23,24,26,28,30],"Use frequency to find the number of readings. Multiply each value by its frequency to find a total and track the middle ranks.",
  ["Books borrowed","One pupil borrows no books, four borrow one each and five borrow two each. The ten pupils borrow ~0+4+10=14~ books. The mean is 1.4 books. Positions 5 and 6 hold one and two books, so the median is 1.5."]);
ask("Count the pupils","For scores 0, 1, 2, 3, 4 the frequencies are 2, 3, 6, 5, 4. Give the number of pupils, the modal score and how many pupils achieved it.","frqRows",[2,3,6,5,4,0],[20,2,6],
  "The score labels and the frequencies play different roles.","The five frequencies sum to 20.","The largest frequency is six. It belongs to score two.","ordered");
ask("Find a contribution","Six pupils scored two marks each. What is their contribution to the total number of marks?","frqRows",[2,3,6,5,4,1],12,
  "Use value times frequency.","Each of six pupils contributes two.","Their combined score is twelve.");
ask("A whole class total","Scores 0 to 4 have frequencies 2, 3, 6, 5, 4 respectively. Find the sum of all scores.","frqRows",[2,3,6,5,4,0],46,
  "Make a product for every score row.","The products are 0, 3, 12, 15 and 16.","Adding gives 46 marks for the class.");
ask("An average score","For scores 0 to 4 with frequencies 2, 3, 6, 5, 4, give the total marks and the mean score.","frqRows",[2,3,6,5,4,0],[46,2.3],
  "Include pupils scoring zero in the number of pupils.","The total marks are 46 and the frequencies add to 20.","The mean is ~46\\div20=2.3~.","ordered");
ask("Track the middle ranks","Scores 0 to 4 have frequencies 2, 3, 6, 5, 4. Give the two middle positions, counting from one, and the median score.","frqRows",[2,3,6,5,4,0],[10,11,2],
  "A total of 20 readings gives two middle positions.","The first five positions contain zeros and ones. Positions six to eleven contain twos.","Both positions ten and eleven have score two. The median is two.","ordered");
ask("Between two values","For values 0, 5, 10, 15, 20 the frequencies are 2, 4, 3, 2, 1. Give the values in positions 6 and 7 and the median.","frqRanks",[2,4,3,2,1,0],[5,10,7.5],
  "Run a count through the table.","Two zeros and four fives bring us to position six. Position seven holds ten.","The mean of five and ten is 7.5.","ordered");
ask("A zero frequency","Values 0 to 4 have frequencies 0, 4, 7, 3, 0. What is the range of the observed values?","frqRows",[0,4,7,3,0,0],2,
  "Do values with no observations count towards the range?","The smallest value present is one and the largest is three.","The range is two.");
ask("An extra zero","A group has a total of 30 points over ten scores. A new pupil scores zero. Which quantity stays exactly the same?","frqRows",[0,0,2,6,2,0],"The sum of the scores",
  "Add one reading at zero in the model.","The sum remains 30 while the number of scores becomes eleven.","The mean falls because the total is shared among more pupils.",["The mean","The number of scores","The sum of the scores"]);
ask("Locate the mode","Scores of 0, 1, 2, 3 and 4 have frequencies 1, 6, 9, 12 and 7. Find the mode.","frqRows",[1,6,9,12,7,0],3,
  "Look for the value with the greatest frequency.","The greatest frequency is 12.","It belongs to score three, so the mode is three.");
ask("A longer record","For 0 to 4 goals per match the frequencies are 4, 8, 12, 10, 6. Give the number of matches, total goals and mean goals per match.","frqRows",[4,8,12,10,6,0],[40,86,2.15],
  "Use the number of matches as the divisor.","There are 40 matches. The goals total ~8+24+30+24=86~.","Dividing 86 by 40 gives 2.15 goals per match.","ordered");
ask("Use a cumulative count","Values 0 to 4 have frequencies 4, 8, 12, 10, 6. Give the number at most one, the number at most two and the median.","frqRows",[4,8,12,10,6,0],[12,24,2],
  "Count up to and including the named value.","There are twelve at most one and 24 at most two.","Ranks 20 and 21 both lie in the twos. The median is two.","ordered");
ask("A missing row","Scores 0 to 4 have frequencies 2, 4, 5, 3 and a missing count. There are 20 pupils. Give the missing count, contribution of score 4 and the mean.","frqRows",[2,4,5,3,0,0],[6,24,2.35],
  "Subtract the known frequencies first, then replace the trial zero for score four.","The known counts total 14. Six pupils scored four, contributing 24.","The marks sum to ~4+10+9+24=47~. Divide by 20 for 2.35.","ordered");
ask("Read the divisor","A table has five score labels and represents 40 pupils. To find the mean from the total score, what should you divide by?","frqRows",[4,8,12,10,6,0],40,
  "The mean is a share per pupil.","Each frequency counts pupils represented by the row.","The frequencies add to 40. The number of different labels is not the divisor.");
ask("A sensible check","A frequency table of scores from 0 to 4 gives a calculated mean of 5.2. What must be true?","frqRows",[1,6,9,12,7,1],"The result needs checking because it exceeds every possible score.",
  "Think about the largest possible total if everyone scores four.","A mean of scores between zero and four must be in that interval.","Recheck the products and divide by the total frequency.",
  ["There must be more than five pupils.","The result needs checking because it exceeds every possible score.","A mean can be any positive number."]);

section("Test a prediction with two dice",tables,10,[33,34,37,39,41],"Compare a trial record with the numbers of possible ordered pairs. Explain why two samples need not agree.",
  ["Possibilities and observations","Two fair six-sided dice have 36 equally likely ordered outcomes. A sum of 3 occurs with (1, 2) and (2, 1). In a short experiment it might appear more or less often than the two-out-of-36 share suggests."]);
ask("Possible totals","Two standard six-sided dice are rolled and added. Give the smallest possible sum, largest sum and number of possible ordered pairs.","s7DiceStats",[10,7,0],[2,12,36],
  "Pair each value on the first die with all values on the second.","The minimum is 1 plus 1 and the maximum is 6 plus 6.","Six choices for each die give 36 ordered pairs.","ordered");
ask("Compare six and seven","For two standard dice, give the number of ordered pairs making 6, the number making 7 and the number making 12.","s7DiceStats",[10,6,1],[5,6,1],
  "Try each first number and calculate the second number needed.","For six, the first die can show one through five. For seven all six values work.","Only two sixes make twelve.","ordered");
ask("A prediction to test","Which total would you predict to be the most frequent over many rolls of two independent fair dice?","s7DiceStats",[10,7,0],7,
  "Count ordered pairs rather than looking only at a small trial.","Six pairs give seven, the largest number of ways for any sum.","This makes seven the best prediction, but it need not win in a short sample.");
ask("Collect a fair record","Which method gives a trustworthy frequency table for a planned 60 trials of two dice?","s7DiceStats",[10,7,0],"Record every total once, including repeats, for all 60 trials.",
  "Set the stopping point before the experiment.","Every roll matters, including totals already seen.","Stopping when a favourite sum leads or ignoring repeated values changes the sampling rule.",
  ["Stop as soon as seven leads.","Record every total once, including repeats, for all 60 trials.","Keep only totals that have not appeared before."]);
ask("First ten trials","Trial sums are 6, 4, 7, 8, 5, 7, 10, 3, 9 and 7. What is the mode?","s7DiceStats",[10,7,0],7,
  "Tally each sum once per appearance.","Seven appears three times.","All other sums occur fewer times, so the mode is seven.");
ask("A short-run percentage","In the first ten trials the sum 7 appears three times. What percentage of these trials gives 7?","s7DiceStats",[10,7,0],30,
  "Use the number of trials, not 36 possible pairs.","Three out of ten are sevens.","The experimental percentage is 30%.");
ask("Extend the sample","The first ten totals have sum 66 and contain three sevens. Ten more totals are 12, 4, 6, 7, 5, 9, 8, 7, 5, 11. Give the combined number of sevens, percentage of sevens and mean of all 20 totals.","s7DiceStats",[20,7,0],[5,25,7],
  "Add the counts and the sums before dividing.","Two more sevens make five in twenty, or 25%. The new totals add to 74.","The combined sum is 140, giving a mean of seven.","ordered");
ask("Range of the trial","In 20 trials the smallest observed sum was 3 and the largest 12. What is the observed range?","s7DiceStats",[20,3,0],9,
  "A possible sum need not be observed.","Use three as the observed minimum.","Subtract three from twelve for a range of nine.");
ask("Does a larger sample prove it?","The frequency of seven changes from 30% in ten trials to 25% in twenty. Which statement is justified?","s7DiceStats",[20,7,1],"These samples can differ even when the dice are fair.",
  "A trial percentage is not a fixed rule.","Only six of the 36 ordered pairs give seven. A sample can differ from that proportion.","A larger sample can reduce the influence of each roll without giving an exact match.",
  ["Seven must appear on exactly one quarter of all future rolls.","These samples can differ even when the dice are fair.","The change proves that one die is faulty."]);

section("Compare teams fairly",collect,8,[42,43,44,45],"Choose evidence for a sporting claim. Separate performance, consistency and the limits of a sample.",
  ["One number is not the whole comparison","Two teams can have the same mean goals per game but different ranges. A comparison also depends on the matches selected, the opponents and whether the question concerns scoring or winning."]);
ask("Start an investigation","Which plan gives the fairest comparison of two teams' scoring this term?","s7Describe",[7,0,0,0],"Record goals in every comparable fixture for each team.",
  "Avoid selecting matches after you know the result.","Use the same period and check that the standard of opponents is similar.","Selecting only wins for one team would distort its scoring average.",
  ["Record only the wins of one team.","Record goals in every comparable fixture for each team.","Ask one supporter to recall a favourite match."]);
ask("Scoring record","In five matches A scores 1, 0, 2, 4, 3. B scores 2, 2, 1, 3, 2. Give the two means in order, then the two ranges in order.","s7Describe",[7,0,0,0],[2,2,4,2],
  "Use lists seven and eight to check the two records.","Both teams score ten in five games, so each mean is two.","A ranges from zero to four. B ranges from one to three. Their ranges are four and two.","ordered");
ask("A missing piece","Team B scores more goals on average than A. What additional record would let you compare the percentage of games each team won?","s7SurveyBars",[2,0,2,0,0],"Wins and total matches played for each team",
  "More goals in total need not mean more wins.","A few high scores can increase the mean even when other games were lost.","Compare wins divided by all matches, including draws.",
  ["The largest number of goals in one match","Wins and total matches played for each team","The colours of their shirts"]);
ask("Predict with care","A team scored 1, 0, 2, 4, 3 goals in five matches. Which conclusion is justified?","s7Describe",[7,0,0,0],"Its mean was two, but the next score need not be two.",
  "Separate the recorded average from an exact forecast.","The five scores sum to ten, giving a mean of two.","Only five matches were observed. More results and information about the next opponents would improve the prediction.",
  ["It must score two in the next match.","Its mean was two, but the next score need not be two.","It can never score above four."]);

section("Exit · explain the statistic",reader,6,[46,47,48],"Find a centre, use a frequency table and defend a comparison.");
ask("Exit · middle and spread","For 3, 5, 6, 8 and 8, give the median and range.","s7Describe",[6,0,0,0],[6,5],
  "The list is already ordered.","The third value is six.","The difference between the ends is five.","ordered");
ask("Exit · frequencies","Scores of 0, 1, 2, 3 and 4 have frequencies 1, 2, 4, 2, 1. Give the number of scores and their mean.","frqRows",[1,2,4,2,1,0],[10,2],
  "Add the counts, then the products.","Ten scores give ~0+2+8+6+4=20~ points.","Divide by ten for a mean of two.","ordered");
ask("Exit · choose the measure","One delay of 90 minutes is added to a long list of short waits. Which measure is usually less affected than the mean and still describes the middle?","s7Describe",[3,0,0,0],"Median",
  "Use the model to try a less extreme long wait.","A very large value increases the sum substantially.","The ordered middle depends on position, making the median a useful summary here.",["Range","Median","Maximum"]);

export const usingStatisticsDeck=assemble(lowerLessons[86],groups,cards,{model:"s7Describe",seed:[3,0,0,0]},{
  hook:"Can two teams have the same mean but different scoring records? Compare their results and decide what you would tell a coach.",
  objective:"Choose and calculate averages and range, summarise frequency tables and evaluate predictions using evidence from trials and teams.",
  success:"I can select a useful average, check a frequency calculation and explain why another sample may differ.",
  codes:"7Ss.04 · 7Ss.05 · 7Ss.03 · 7Ss.01 · 7Ss.02",
  homework:"Record twenty totals from two dice. Compare the first ten and all twenty using a frequency table, mean, mode and range. Explain whether the evidence supports your prediction and why a second sample may differ.",
  examples,notes:[
    ["Mean","Divide the sum of all readings by the number of readings."],
    ["Median","Order the readings. Use the middle value or the mean of the central pair."],
    ["Mode","Find the most frequent value or category. There may be a tie."],
    ["Range","Largest observed value minus smallest observed value measures spread."],
    ["Frequency","Multiply each value by its frequency, add the products and divide by total frequency for the mean."],
    ["Prediction","State the sample size and how the data were chosen. A prediction is not a guarantee."]
  ]
});
