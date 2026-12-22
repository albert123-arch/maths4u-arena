import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {RangesModel} from "./public-ranges-tools";

const {groups,cards,examples,section,ask}=lessonCards<RangesModel>();
const main="statistics-averages-and-range",tables="statistics-data-and-tables";
const span="rngSpan",pair="rngPair",move="rngMove",goal="rngGoal";

section("Locate the ends",main,11,[1,2,4],
  "The range is the greatest value minus the least. It is a measure of spread in the original units. A range alone says nothing about how the readings fill the gap.",
  ["Crossing zero","The temperatures at five stops were 4, −3, 2, 9 and −1°C. The distance from −3 to 0 is 3 and from 0 to 9 is 9. The range is ~9-(-3)=12~°C."]);
ask("A change of temperature","Five readings in °C are −6, 2, 4, −3 and 7. What is their range in °C?",span,[-6,2,4,-3,7,0],13,
  "Identify both ends of the interval.","The greatest reading is 7 and the least is −6.","~7-(-6)=7+6=13~°C.");
ask("An interior move","The values are 2, 5, 9, 10 and 15. Replace the 9 by 14. What is the new range?",span,[2,5,9,10,15,0],13,
  "Do the new values change an endpoint?","Both 9 and 14 lie between 2 and 15, so the two ends stay fixed.","The range is still 15 − 2 = 13.");
ask("A range of zero","Five bottles are weighed. Their mean mass is 26 g and the range is zero. What is the lightest mass in grams?",span,[26,26,26,26,26,0],26,
  "What does it mean if the maximum equals the minimum?","All five masses must be identical.","The common mass equals their mean, so even the lightest weighs 26 g.");
ask("Recover an end","The range of five heights is 19 cm. The greatest height is 27 cm. What is the least height in centimetres?",span,[11,13,17,23,27,0],8,
  "Write the difference in the order greatest minus least.","27 − least = 19.","The least height is 27 − 19 = 8 cm. Change the first value in the model to check.");

section("The same centre, different spread",main,10,[5,7,8],
  "When comparing two samples use the same average in both, then compare spreads in context. With time data, faster means a shorter time. A smaller range indicates less variation between the two endpoints.",
  ["Delivery times","Two couriers both have median delivery time 25 minutes. Their ranges are 3 minutes and 12 minutes. Their middle times agree, but the first courier has the smaller observed spread. Five deliveries cannot guarantee tomorrow’s time."]);
ask("Two routes to the pool","The times in minutes are A: 12, 13, 14, 15, 16 and B: 9, 13, 14, 15, 19. Give the two mean times, A first.",pair,[1,0],[14,14],
  "Add each row and divide by its count.","A has total 70 minutes in five journeys. B also has total 70 minutes over five journeys.","Both means are 70 ÷ 5 = 14 minutes.","ordered");
ask("How far apart?","The times, in minutes, are A: 12, 13, 14, 15, 16 and B: 9, 13, 14, 15, 19. Find the two ranges, A first.",pair,[1,0],[4,10],
  "Read the first and last value of each ordered row.","A has range 16 − 12 = 4 minutes.","B has range 19 − 9 = 10 minutes.","ordered");
ask("A careful conclusion","Route A has median 14 min and range 4 min. Route B has median 14 min and range 10 min. Which claim is supported by these samples?",pair,[1,2],"A has the same median and a smaller range",
  "Refer to both a typical time and a measure of spread.","Both medians are 14 minutes. A’s range is 6 minutes smaller.","A is more consistent by this measure in the sample. It need not be faster on every journey.",["A is always faster","A has the same median and a smaller range","B has the higher median"]);
ask("A different shape inside the same span","The scores are A: 2, 6, 7, 8, 12 and B: 2, 2, 7, 12, 12. Select every statement that is true.",pair,[4,0],"Both means are 7|Both ranges are 10|More scores in B are at the two ends",
  "Compare summary values first and then count points at 2 and 12.","Each list sums to 35 with five observations. Both start at 2 and end at 12.","A has two observations at the ends while B has four. The distributions are different despite equal means, medians and ranges.",["Both means are 7","Both ranges are 10","More scores in B are at the two ends","The distributions are identical"]);

section("Which average answers the question?",tables,11,[9,10,11],
  "Changing the measure can change the ranking. Connect your conclusion to a stated goal. Means include every score. Medians describe the centre of the order.",
  ["A choice of team","The scores 2, 8, 8 have mean 6 and median 8. The scores 7, 7, 7 have both mean and median 7. The second group has the higher mean. The first has the higher median."]);
ask("Compare two games","The scores are A: 3, 6, 9, 9, 13 and B: 7, 8, 8, 10, 12. Give the mean and median of A, then the mean and median of B, in that order.",pair,[2,0],[8,9,9,8],
  "Both lists are already ordered and each contains five scores.","A has total 40, mean 8 and middle value 9.","B has total 45, mean 9 and middle value 8. Enter 8, 9, 9, 8.","ordered");
ask("A prize for consistency","For the scores A: 3, 6, 9, 9, 13 and B: 7, 8, 8, 10, 12, the prize requires both a higher mean and a smaller range. Who qualifies?",pair,[2,1],"B, with mean 9 and range 5",
  "Compare the totals and then compare the two spans.","The means are 8 for A and 9 for B. The ranges are 13 − 3 = 10 and 12 − 7 = 5.","B meets both criteria even though A has the higher median.",["A, with median 9","B, with mean 9 and range 5","Neither"]);
ask("Two repair desks","Minutes per repair are A: 4, 6, 7, 8, 10 and B: 3, 5, 6, 7, 19. Select every true comparison.",pair,[3,0],"B has a lower median|A has a lower mean|A has a smaller range",
  "Check each measure separately. A lower time means a quicker repair.","A has mean 7, median 7 and range 6. B has mean 8, median 6 and range 16.","B’s central repair is quicker. A has the lower mean and narrower spread. These samples do not show that B is always quicker.",["B has a lower median","A has a lower mean","A has a smaller range","B is always faster"]);

section("Change one queue time",main,10,[12,13,14],
  "Make a prediction, move one value and check the prediction. A large value may reverse a comparison of means even when the medians do not move.",
  ["An extra delay","The mean of five queue times is 8 minutes. If one of the times rises by 15 minutes, the total rises by 15. The new mean rises by 15 ÷ 5 = 3 minutes, to 11 minutes."]);
ask("Balance the queues","Queue times in minutes are A: 4, 5, 5, 6, x and B: 5, 6, 6, 6, 7. What value of x makes their means equal?",move,[6,0],10,
  "For equal sample sizes, compare totals.","B sums to 30. The four fixed times in A total 20.","20 + x = 30, so x = 10 minutes.");
ask("A long wait in A","Queue A records 4, 5, 5, 6, 20 minutes. Queue B records 5, 6, 6, 6, 7 minutes. Which comparison is correct?",move,[20,0],"A has a higher mean but a lower median",
  "The totals differ by 10 minutes. The middle values differ by one minute.","A has mean 8 and median 5. B has mean 6 and median 6.","A’s long wait has raised its mean above B’s. Its median is still below B’s.",["B has a higher mean but a lower median","A has a higher mean but a lower median","All four averages are equal"]);
ask("Can the spreads match?","Queue A records 4, 5, 5, 6 and x minutes. Queue B records 5, 6, 6, 6 and 7 minutes. Select all whole numbers x that give equal ranges.",move,[8,0],"4|5|6",
  "Use the existing endpoints in A.","B has range 2. A already spans 4 to 6, a range of 2.","Any x from 4 through 6 leaves that span unchanged. A value outside it increases the range.",["3","4","5","6","7"]);

section("Compare success rates fairly",tables,12,[15,16,17],
  "When counts differ compare fractions with the correct denominators. Set a target before judging the results. A sample can describe these calls but may not represent every day.",
  ["How many met the target?","Desk A answers 6 of 8 calls in time. Desk B answers 7 of 10. The fractions are 75% and 70%. Although B handles more successes, A has the higher success rate."]);
ask("Within five minutes","Desk A responds in 5, 6, 7, 8, 9 minutes. Desk B responds in 4, 4, 6, 11, 12, 13, 13 minutes. What fraction of B’s calls are answered in at most five minutes?",goal,[5],"2/7",
  "Use only the B row and count every call.","The two 4-minute calls are within the target. There are seven calls altogether.","The fraction is 2/7.");
ask("A different target","Response times are A: 5, 6, 7, 8, 9 and B: 4, 4, 6, 11, 12, 13, 13 minutes. Which desk has the higher fraction within five minutes, and which within nine minutes, including the endpoints?",goal,[5],"B at five minutes, A at nine",
  "Count the points on or to the left of each target.","At five minutes the fractions are 1/5 for A and 2/7 for B. With denominator 35 these are 7/35 and 10/35, so B’s fraction is larger.","At nine minutes all 5 of A’s calls qualify, against 3 of B’s 7. A now has the higher fraction.",["A for both targets","B for both targets","B at five minutes, A at nine","A at five minutes, B at nine"]);
ask("A limit on the evidence","The two desks were timed on one quiet morning. Which action would best support a comparison of their usual response times?",goal,[9],"Sample both desks across comparable busy and quiet periods",
  "Think about the times and types of calls included.","One quiet morning might not reflect other days or levels of demand.","Use comparable periods with a range of demand and the same timing rule. Keep slow calls in the sample.",["Remove the two slowest calls at each desk","Sample both desks across comparable busy and quiet periods","Compare only the first call at each desk"]);

section("Exit · justify a decision",main,6,[18,19,20],
  "Give a numerical comparison, name the statistic and keep the conclusion within the evidence. Check the direction of the comparison when smaller values are preferred.");
ask("Exit · from minimum to maximum","Measurements in mm relative to a mark are −8, −7, 0, 3 and 9. Find their range in millimetres.",span,[-8,-7,0,3,9,0],17,
  "The least reading is negative.","The greatest reading is 9 mm above the mark. The least is 8 mm below it.","The distance is ~9-(-8)=17~ mm.");
ask("Exit · compare the medians","Sample A has scores 3, 6, 9, 9, 13 and B has scores 7, 8, 8, 10, 12. By how many points is A’s median greater than B’s?",pair,[2,0],1,
  "Both lists contain five ordered values.","A’s third value is 9. B’s third value is 8.","A’s median exceeds B’s by 9 − 8 = 1 point.");
ask("Exit · explain the choice","Journey A has mean 14 minutes and range 4 minutes. Journey B has mean 14 minutes and range 10 minutes. For a traveller choosing the smaller observed spread at the same mean, which is the best answer?",pair,[1,1],"A, with a range 6 minutes smaller",
  "Use the traveller’s stated preference.","The means are equal. Compare the range of 4 minutes with 10 minutes.","The observed range is 10 − 4 = 6 minutes smaller on A. There is no guarantee about an individual future trip.",["A, with a range 6 minutes smaller","B, because a larger range means a lower mean","A, because every future journey must be shorter"]);

export const rangesDeck=assemble(course[60],groups,cards,{model:pair,seed:[4,0]},{
  hook:"Can two teams have the same mean, median and range while their scores look very different? Locate the repeats on the two dot plots.",
  objective:"Compare two samples using a typical value and the range. Relate the comparison to a purpose and recognise limits on what the data can show.",
  success:"I can calculate a range across zero, explain why averages may rank groups differently and use rates to compare unequal sample sizes.",
  codes:"C9.2 / E9.2 · C9.3 / E9.3",
  homework:"Create two sets of five journey times with median 12 minutes. Give one set twice the range of the other. Compare the means as well. Explain which service you would choose and name a limitation of the data.",
  examples,
  notes:[
    ["Range","Subtract the smallest reading from the largest. Include negative signs. The result is in the same units as the readings."],
    ["Centre","Compare the same statistic in each group. Means use all the values. Medians depend on the central position or pair."],
    ["Consistency","A smaller range describes a smaller observed spread between endpoints. It does not describe every gap inside the sample."],
    ["Targets","At most includes equality. Divide the successful count in each group by that group’s own sample size."],
    ["Scope","Compare typical value and spread in context. A small or unrepresentative sample may be a poor guide to future results."]
  ]
});
